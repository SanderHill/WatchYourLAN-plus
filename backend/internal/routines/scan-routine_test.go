package routines

import "testing"

func TestVendor(t *testing.T) {
	tests := []struct{ old, found, want string }{
		{"(Unknown)", "Example Networks", "Example Networks"},
		{"", "Example Networks", "Example Networks"},
		{"(Unknown)", "(Unknown: locally administered)", "(Unknown: locally administered)"},
		{"Example Networks", "(Unknown)", "Example Networks"},
		{"My own name", "Example Networks", "My own name"},
	}
	for _, tt := range tests {
		if got := vendor(tt.old, tt.found); got != tt.want {
			t.Errorf("vendor(%q, %q) = %q, want %q", tt.old, tt.found, got, tt.want)
		}
	}
}
