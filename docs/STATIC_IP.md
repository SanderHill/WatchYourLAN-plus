# Static IP addresses

WatchYourLAN-plus can show which hosts have a static IP address on your router, and warn when a host uses another address. It reads the `dhcp-host` lines of a `dnsmasq` configuration:

```
dhcp-host=00:00:5e:00:53:01,192.168.1.10,desktop
```

Lines without a MAC or an IPv4 address are ignored. A MAC with wildcards is ignored too.

The router itself does not have to be in the list: as soon as there is a list, the default gateway of the machine that runs WatchYourLAN-plus counts as static too.

## Send the list

```sh
curl --data-binary @/path/to/dnsmasq.conf http://YOUR_IP:8840/api/static
```

The answer is the number of addresses found. The list replaces the previous one and is saved as `static.json` in the data folder. A file without usable lines is refused, the previous list is kept.

Like the rest of the API, this has no authentication. See [Auth](../README.md#auth).

## Asuswrt-Merlin

Enable custom scripts under *Administration -> System*. Then run this on the router. It sends the list every hour, also after a reboot. Replace `YOUR_IP` first.

```sh
JOB='cru a wyl-static "7 * * * * curl -s -m 20 --data-binary @/jffs/configs/dnsmasq.conf.add http://YOUR_IP:8840/api/static >/dev/null 2>&1"'
S=/jffs/scripts/services-start
[ -f "$S" ] || printf '#!/bin/sh\n' > "$S"
grep -q wyl-static "$S" || { { head -n 1 "$S"; echo "$JOB"; tail -n +2 "$S"; } > "$S.new" && mv "$S.new" "$S"; }
chmod a+rx "$S"
eval "$JOB"
```

Addresses entered in the web interface of the router are not in `dnsmasq.conf.add`.
