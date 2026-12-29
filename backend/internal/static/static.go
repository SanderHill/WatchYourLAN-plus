// Package static keeps the static IP assignments received from the router
package static

import (
	"encoding/json"
	"errors"
	"io/fs"
	"net"
	"os"
	"path/filepath"
	"regexp"
	"strings"
)

// Entry - one static IP assignment
type Entry struct {
	Mac  string
	IP   string
	Name string
}

const fileName = "static.json"

var leaseTime = regexp.MustCompile(`^(\d+[smhdw]?|infinite|deprecated)$`)

// Parse - read the dhcp-host lines of a dnsmasq configuration, ignore everything else
func Parse(text string) []Entry {
	entries := []Entry{}

	for _, line := range strings.Split(text, "\n") {
		if strings.HasPrefix(strings.TrimSpace(line), "#") {
			continue
		}
		line, _, _ = strings.Cut(line, " #")
		key, value, ok := strings.Cut(line, "=")
		if !ok || strings.TrimSpace(key) != "dhcp-host" {
			continue
		}

		var macs []string
		var ip, name string
		for _, field := range strings.Split(value, ",") {
			field = strings.TrimSpace(field)
			mac, macErr := net.ParseMAC(field)
			addr := net.ParseIP(field)
			switch {
			case macErr == nil:
				macs = append(macs, mac.String())
			case addr != nil && addr.To4() != nil:
				ip = addr.String()
			case field == "" || field == "ignore" || strings.ContainsAny(field, ":*[") || leaseTime.MatchString(field):
				// tags, client IDs, wildcards, IPv6 and lease times
			case name == "":
				name = field
			}
		}

		if ip == "" {
			continue
		}
		for _, mac := range macs {
			entries = append(entries, Entry{Mac: mac, IP: ip, Name: name})
		}
	}

	return entries
}

// Load - read the saved list, empty if nothing was received yet
func Load(dir string) ([]Entry, error) {
	entries := []Entry{}

	data, err := os.ReadFile(filepath.Join(dir, fileName))
	if errors.Is(err, fs.ErrNotExist) {
		return entries, nil
	}
	if err != nil {
		return entries, err
	}
	err = json.Unmarshal(data, &entries)

	return entries, err
}

// Save - replace the saved list in one step, so a failed write keeps the old one
func Save(dir string, entries []Entry) error {
	data, err := json.MarshalIndent(entries, "", "  ")
	if err != nil {
		return err
	}

	tmp, err := os.CreateTemp(dir, fileName+".*")
	if err != nil {
		return err
	}
	defer os.Remove(tmp.Name())

	_, err = tmp.Write(data)
	if closeErr := tmp.Close(); err == nil {
		err = closeErr
	}
	if err != nil {
		return err
	}

	return os.Rename(tmp.Name(), filepath.Join(dir, fileName))
}
