package static

import (
	"reflect"
	"testing"
)

func TestAddGateway(t *testing.T) {
	route := "Iface\tDestination\tGateway \tFlags\n" +
		"eth0\t00000000\tFE01A8C0\t0003\n" +
		"eth0\t0001A8C0\t00000000\t0001\n"
	arp := "IP address       HW type     Flags       HW address            Mask     Device\n" +
		"192.168.1.10     0x1         0x2         00:00:5e:00:53:10     *        eth0\n" +
		"192.168.1.254    0x1         0x2         00:00:5e:00:53:fe     *        eth0\n"
	list := []Entry{{"00:00:5e:00:53:01", "192.168.1.1", "desktop"}}
	listed := []Entry{{"00:00:5e:00:53:fe", "192.168.1.253", "router"}}

	tests := []struct {
		name       string
		entries    []Entry
		route, arp string
		want       []Entry
	}{
		{"added", list, route, arp, []Entry{list[0], {"00:00:5e:00:53:fe", "192.168.1.254", ""}}},
		{"already in the list", listed, route, arp, listed},
		{"no MAC known", list, route, "192.168.1.254 0x1 0x0 00:00:00:00:00:00 * eth0\n", list},
		{"no files", list, "", "", list},
	}
	for _, tt := range tests {
		if got := addGateway(tt.entries, tt.route, tt.arp); !reflect.DeepEqual(got, tt.want) {
			t.Errorf("%s: got %v, want %v", tt.name, got, tt.want)
		}
	}
}
