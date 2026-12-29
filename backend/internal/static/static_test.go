package static

import (
	"reflect"
	"testing"
)

func TestParse(t *testing.T) {
	text := "# dhcp-host=00:00:5e:00:53:99,192.168.1.99,off\r\n" +
		"domain-needed\n" +
		"dhcp-host=00:00:5E:00:53:01,192.168.1.1,router\r\n" +
		"  dhcp-host = 00:00:5e:00:53:02 , nas , 192.168.1.2 , 12h # comment\n" +
		"dhcp-host=00:00:5e:00:53:03,00:00:5e:00:53:04,set:iot,192.168.1.3,infinite\n" +
		"dhcp-host=00:00:5e:00:53:05,noaddress\n" +
		"dhcp-host=00:00:5e:00:53:06,[fd00::1],192.168.1.6,six,1440\n" +
		"dhcp-host=id:client,192.168.1.7,seven\n" +
		"dhcp-host=00:00:5e:*:*:*,192.168.1.8\n" +
		"dhcp-host=00:00:5e:00:53:09,ignore\n"

	want := []Entry{
		{"00:00:5e:00:53:01", "192.168.1.1", "router"},
		{"00:00:5e:00:53:02", "192.168.1.2", "nas"},
		{"00:00:5e:00:53:03", "192.168.1.3", ""},
		{"00:00:5e:00:53:04", "192.168.1.3", ""},
		{"00:00:5e:00:53:06", "192.168.1.6", "six"},
	}

	if got := Parse(text); !reflect.DeepEqual(got, want) {
		t.Errorf("got %v, want %v", got, want)
	}
}

func TestSaveLoad(t *testing.T) {
	dir := t.TempDir()

	if got, err := Load(dir); err != nil || len(got) != 0 {
		t.Fatalf("empty: %v %v", got, err)
	}

	want := []Entry{{"00:00:5e:00:53:01", "192.168.1.1", "router"}}
	for range 2 {
		if err := Save(dir, want); err != nil {
			t.Fatal(err)
		}
	}
	if got, err := Load(dir); err != nil || !reflect.DeepEqual(got, want) {
		t.Errorf("got %v %v, want %v", got, err, want)
	}
}
