<h1><a href="https://github.com/SanderHill/WatchYourLAN-plus">
    <img src="https://raw.githubusercontent.com/SanderHill/WatchYourLAN-plus/main/assets/logo.png" width="20" />
</a>WatchYourLAN-plus</h1>

[![Docker](https://github.com/SanderHill/WatchYourLAN-plus/actions/workflows/docker.yml/badge.svg)](https://github.com/SanderHill/WatchYourLAN-plus/actions/workflows/docker.yml)
[![Docker Image Size](https://img.shields.io/docker/image-size/sandervdh76/watchyourlan-plus/latest)](https://hub.docker.com/r/sandervdh76/watchyourlan-plus)

Lightweight network IP scanner with web GUI. This is a fork of [WatchYourLAN](https://github.com/aceberg/WatchYourLAN) by [aceberg](https://github.com/aceberg), continued from release 2.1.4. Features:
- Send notification when new host is found
- Monitor hosts online/offline history
- Keep a list of all hosts in the network
- Send data to `InfluxDB2` or `Prometheus` to make a `Grafana` dashboard

![Host list](https://raw.githubusercontent.com/SanderHill/WatchYourLAN-plus/main/assets/plus-hosts.jpg)

## What is different from the original

- Filters for interface, status, connection and MAC type can be combined. They are remembered between visits and stay active while sorting and searching
- New hosts are marked and stay on top, the rest is sorted by IP. First seen and last seen are shown
- Static IP addresses from your router are shown, with a warning when a host uses another address ([docs](https://github.com/SanderHill/WatchYourLAN-plus/blob/main/docs/STATIC_IP.md))
- Select all hosts in the current view and mark them as known or unknown, or delete them
- Private (random) MAC addresses, as used by phones and tablets, are labelled and can be filtered
- The History page also works when opened directly or refreshed
- Browsers load the new version right after an update
- Updated Go modules, npm packages and base images
- The Docker image is built from source, including the frontend, for `amd64` and `arm64`

The configuration, database and API are the same as in 2.1.4. To switch from the original, keep your data folder and change the image to `sandervdh76/watchyourlan-plus`. Make a backup of the data folder first.

## More screenshots

<details>
  <summary>Expand</summary>

![Filter on private MAC addresses](https://raw.githubusercontent.com/SanderHill/WatchYourLAN-plus/main/assets/plus-private-mac.jpg)
![History](https://raw.githubusercontent.com/SanderHill/WatchYourLAN-plus/main/assets/plus-history.jpg)
</details>

## Quick start

<details>
  <summary>Expand</summary>

Replace `$YOURTIMEZONE` with correct time zone and `$YOURIFACE` with network interface you want to scan. Network mode must be `host`. Set `$DOCKERDATAPATH` for container to save data:

```sh
docker run --name wyl \
	-e "IFACES=$YOURIFACE" \
	-e "TZ=$YOURTIMEZONE" \
	--network="host" \
	-v $DOCKERDATAPATH/wyl:/data/WatchYourLAN \
    sandervdh76/watchyourlan-plus
```
Or use [docker-compose.yml](https://github.com/SanderHill/WatchYourLAN-plus/blob/main/docker-compose.yml). Web GUI should be at http://localhost:8840

`latest` follows the `main` branch.

</details>

## Auth

<details>
  <summary>Expand</summary>

**WatchYourLAN-plus** does not have built-in auth option. But you can use it with SSO tools like Authelia, or [ForAuth](https://github.com/aceberg/ForAuth), a simple auth app by aceberg.
Here is an example [docker-compose-auth.yml](https://github.com/SanderHill/WatchYourLAN-plus/blob/main/docker-compose-auth.yml).

> :warning:  **WARNING!**
> Please, don't forget that WYL needs `host` network mode to work. So, WYL port will be exposed in this setup. You need to limit access to it with firewall or other measures.

</details>

## Build from source

<details>
  <summary>Expand</summary>

With Docker:
```sh
docker build -t watchyourlan-plus https://github.com/SanderHill/WatchYourLAN-plus.git
```
Without Docker you need Node 24, Go 1.27 and, to run it, `arp-scan` and `tzdata`:
```sh
cd frontend && npm ci && make build
cd ../backend && CGO_ENABLED=0 go build -o WatchYourLAN ./cmd/WatchYourLAN
```

The `.deb`, `.rpm` and `.apk` packages, the `deb` repo and the AUR, Umbrel and YunoHost apps all install the original WatchYourLAN, not this fork.

</details>

## Config
<details>
  <summary>Expand</summary>

Configuration can be done through config file, GUI or environment variables. Variable names is `config_v2.yaml` file are the same, but in lowcase.

### Basic config
| Variable  | Description | Default |
| --------  | ----------- | ------- |
| TZ | Set your timezone for correct time | |
| HOST | Listen address | 0.0.0.0 |
| PORT   | Port for web GUI | 8840 |
| THEME | Any theme name from https://bootswatch.com in lowcase or [additional](https://github.com/aceberg/aceberg-bootswatch-fork) | sand |
| COLOR | Background color: light or dark | dark |
| NODEPATH | Path to local node modules |  |
| SHOUTRRR_URL | WatchYourLAN uses [Shoutrrr](https://github.com/nicholas-fedor/shoutrrr) to send notifications. It is already integrated, just needs a correct URL. Examples for Discord, Email, Gotify, Matrix, Ntfy, Pushover, Slack, Telegram, Generic Webhook and etc are [here](https://shoutrrr.nickfedor.com/) | |

### Scan settings
| Variable  | Description | Default |
| --------  | ----------- | ------- |
| IFACES | Interfaces to scan. Could be one or more, separated by space. See [docs/VLAN_ARP_SCAN.md](https://github.com/SanderHill/WatchYourLAN-plus/blob/main/docs/VLAN_ARP_SCAN.md). | |
| TIMEOUT | Time between scans (seconds) | 120 |
| ARP_ARGS | Arguments for `arp-scan`. Enable `debug` log level to see resulting command. (Example: `-r 1`). See [docs/VLAN_ARP_SCAN.md](https://github.com/SanderHill/WatchYourLAN-plus/blob/main/docs/VLAN_ARP_SCAN.md). | |
| ARP_STRS ARP_STRS_JOINED | See [docs/VLAN_ARP_SCAN.md](https://github.com/SanderHill/WatchYourLAN-plus/blob/main/docs/VLAN_ARP_SCAN.md). | |
| LOG_LEVEL | Log level: `debug`, `info`, `warn` or `error` | info |
| TRIM_HIST | Remove history after (hours) | 48 |
| HIST_IN_DB | DEPRECATED since 2.1.3. Now History is always stored in DB. Use TRIM_HIST to reduce DB size |  |
| USE_DB | Either `sqlite` or `postgres` | sqlite |
| PG_CONNECT | Address to connect to PostgreSQL. (Example: `postgres://username:password@192.168.0.1:5432/dbname?sslmode=disable`). Full list of URL parameters [here](https://pkg.go.dev/github.com/lib/pq#hdr-Connection_String_Parameters) | |

### InfluxDB2 config
This config matches Grafana's config for InfluxDB data source

| Variable  | Description | Default | Example |
| --------  | ----------- | ------- | ------- |
| INFLUX_ENABLE | Enable export to InfluxDB2 | false | true |
| INFLUX_SKIP_TLS | Skip TLS Verify | false | true |
| INFLUX_ADDR | Address:port of InfluxDB2 server | | https://192.168.2.3:8086/ |
| INFLUX_BUCKET | InfluxDB2 bucket | | test |
| INFLUX_ORG | InfluxDB2 org | | home |
| INFLUX_TOKEN | Secret token, generated by InfluxDB2 | | |

### Prometheus config
This config configures the Prometheus data source

| Variable  | Description | Default | Example |
| --------  | ----------- | ------- | ------- |
| PROMETHEUS_ENABLE | Enable the Prometheus `/metrics` endpoint | false | true |

</details> 

## Config file

<details>
  <summary>Expand</summary>

Config file name is `config_v2.yaml`. Example:

```yaml
arp_args: ""
color: dark
host: 0.0.0.0
ifaces: enp4s0
influx_addr: ""
influx_bucket: ""
influx_enable: false
influx_org: ""
influx_skip_tls: false
influx_token: ""
log_level: info
nodepath: ""
pg_connect: ""
port: "8840"
prometheus_enable: false
shoutrrr_url: "gotify://192.168.0.1:8083/AwQqpAae.rrl5Ob/?title=Unknown host detected&DisableTLS=yes"
theme: sand
timeout: 60
trim_hist: 48
use_db: sqlite
```

</details> 

## Options

<details>
  <summary>Expand</summary>

| Key  | Description | Default | 
| --------  | ----------- | ------- | 
| -d | Path to config dir | /data/WatchYourLAN | 
| -n | Path to node modules (see below) | |

</details> 

## Local network only
<details>
  <summary>Expand</summary>

By default, this app pulls themes, icons and fonts from the internet. But, in some cases, it may be useful to have an independent from global network setup. aceberg provides a separate [image](https://github.com/aceberg/my-dockerfiles/tree/main/node-bootstrap) with all necessary modules and fonts.
Run with Docker:
```sh
docker run --name node-bootstrap          \
    -p 8850:8850                          \
    aceberg/node-bootstrap
```
```sh
docker run --name wyl \
	-e "IFACES=$YOURIFACE" \
	-e "TZ=$YOURTIMEZONE" \
	--network="host" \
	-v $DOCKERDATAPATH/wyl:/data/WatchYourLAN \
    sandervdh76/watchyourlan-plus -n "http://$YOUR_IP:8850"
```
Or use [docker-compose](https://github.com/SanderHill/WatchYourLAN-plus/blob/main/docker-compose.yml)

</details> 

## API & Integrations

<details>
  <summary>Expand</summary>

- [docs/API.md](https://github.com/SanderHill/WatchYourLAN-plus/blob/main/docs/API.md), or `/swagger/index.html` in the app
- [Python API client](https://github.com/drwahl/py-watchyourlanclient) by [drwahl](https://github.com/drwahl), made for the original

</details>

## Thanks

- [aceberg](https://github.com/aceberg), who created [WatchYourLAN](https://github.com/aceberg/WatchYourLAN). If you like the app, consider a [donation to aceberg](https://github.com/aceberg#donate)
- All go packages listed in [dependencies](https://github.com/SanderHill/WatchYourLAN-plus/network/dependencies)
- Favicon and logo: [Access point icons created by Freepik - Flaticon](https://www.flaticon.com/free-icons/access-point)
- [Bootstrap](https://getbootstrap.com/)
- Themes: [Free themes for Bootstrap](https://bootswatch.com)

## License

[MIT](https://github.com/SanderHill/WatchYourLAN-plus/blob/main/LICENSE), copyright aceberg
