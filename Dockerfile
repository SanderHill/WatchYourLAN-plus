FROM --platform=$BUILDPLATFORM tonistiigi/xx AS xx

FROM --platform=$BUILDPLATFORM node:24-alpine AS frontend

WORKDIR /src/frontend

COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

COPY frontend/ .
RUN npm run build


FROM --platform=$BUILDPLATFORM golang:1.27-alpine AS builder

COPY --from=xx / /

WORKDIR /src

COPY backend/go.mod backend/go.sum ./
RUN go mod download

COPY backend/ .
COPY --from=frontend /src/frontend/dist/ ./internal/web/public/

ARG TARGETPLATFORM
RUN CGO_ENABLED=0 xx-go build -ldflags='-w -s' -o /WatchYourLAN ./cmd/WatchYourLAN


# The vendor list that comes with arp-scan is years old, use the current one from the IEEE
FROM --platform=$BUILDPLATFORM alpine:3.25 AS vendors

WORKDIR /oui

ADD https://standards-oui.ieee.org/oui/oui.csv \
    https://standards-oui.ieee.org/oui28/mam.csv \
    https://standards-oui.ieee.org/oui36/oui36.csv \
    https://standards-oui.ieee.org/iab/iab.csv ./
# "Registry,Prefix,Name,Address" to "Prefix<TAB>Name", an incomplete download stops the build
RUN cat *.csv | tr '\t' ' ' \
    | sed -nE 's/^(MA-[LMS]|IAB),([0-9A-F]+),("(([^"]|"")*)"|([^,]*)),.*/\2\t\4\6/p' \
    | sed 's/""/"/g; s/ *$//' | awk -F '\t' '$2 != "" && !seen[$1]++' > ieee-oui.txt \
    && [ "$(wc -l < ieee-oui.txt)" -gt 50000 ]


FROM alpine:3.25

WORKDIR /app

RUN apk add --no-cache arp-scan tzdata \
    && mkdir /data

COPY --from=vendors /oui/ieee-oui.txt /usr/share/arp-scan/
COPY --from=builder /WatchYourLAN /app/

ENTRYPOINT ["./WatchYourLAN"]
