package static

import (
	"encoding/binary"
	"encoding/hex"
	"net"
	"os"
	"strings"
)

// WithGateway - add the default gateway of this machine. The router sets its own address,
// so that one is not in the list it sends.
func WithGateway(entries []Entry) []Entry {
	if len(entries) == 0 {
		return entries
	}

	// Without these files (not Linux) nothing is added
	route, _ := os.ReadFile("/proc/net/route")
	arp, _ := os.ReadFile("/proc/net/arp")

	return addGateway(entries, string(route), string(arp))
}

func addGateway(entries []Entry, route, arp string) []Entry {
	known := map[string]bool{}
	for _, e := range entries {
		known[e.Mac] = true
	}

	gateways := map[string]bool{}
	for _, line := range strings.Split(route, "\n") {
		f := strings.Fields(line) // Iface Destination Gateway ...
		if len(f) > 2 && f[1] == "00000000" && f[2] != "00000000" {
			if b, err := hex.DecodeString(f[2]); err == nil && len(b) == net.IPv4len {
				ip := make(net.IP, net.IPv4len)
				binary.LittleEndian.PutUint32(ip, binary.BigEndian.Uint32(b))
				gateways[ip.String()] = true
			}
		}
	}

	for _, line := range strings.Split(arp, "\n") {
		f := strings.Fields(line) // IP, type, flags, MAC, mask, device
		if len(f) < 4 || !gateways[f[0]] || f[2] == "0x0" || known[f[3]] {
			continue
		}
		known[f[3]] = true
		entries = append(entries, Entry{Mac: f[3], IP: f[0]})
	}

	return entries
}
