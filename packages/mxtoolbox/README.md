# @corsair-dev/mxtoolbox

MXToolbox plugin for Corsair: DNS, email authentication, blacklist and network lookups, monitors and usage.

## Install

```bash
pnpm add @corsair-dev/mxtoolbox
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `lookup.a` | `mxtoolbox.api.lookup.a` | `read` | Look up the A (IPv4) records of a domain. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.aaaa` | `mxtoolbox.api.lookup.aaaa` | `read` | Look up the AAAA (IPv6) records of a domain. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.arin` | `mxtoolbox.api.lookup.arin` | `read` | Look up the ARIN registration (owner, network block) of an IP address. Refused on the Free plan (Command is not allowed). |
| `lookup.asn` | `mxtoolbox.api.lookup.asn` | `read` | Look up the autonomous system (ASN) of a domain or IP address. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.bimi` | `mxtoolbox.api.lookup.bimi` | `read` | Check the BIMI record of a domain. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.blacklist` | `mxtoolbox.api.lookup.blacklist` | `read` | Check whether a domain or IP address is on major email blacklists. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded). |
| `lookup.dkim` | `mxtoolbox.api.lookup.dkim` | `read` | Check the DKIM key of a domain for one selector. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.dmarc` | `mxtoolbox.api.lookup.dmarc` | `read` | Check the DMARC policy record of a domain. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.dns` | `mxtoolbox.api.lookup.dns` | `read` | Run a DNS health check on a domain: name servers, SOA and propagation. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.http` | `mxtoolbox.api.lookup.http` | `read` | Check that a host answers HTTP. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded). |
| `lookup.https` | `mxtoolbox.api.lookup.https` | `read` | Check that a host answers HTTPS and that its certificate is valid. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded). |
| `lookup.mtaSts` | `mxtoolbox.api.lookup.mtaSts` | `read` | Check the MTA-STS (mail transport security) record of a domain. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.mx` | `mxtoolbox.api.lookup.mx` | `read` | Look up the mail servers (MX records) of a domain. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.ping` | `mxtoolbox.api.lookup.ping` | `read` | Ping a host from MXToolbox servers. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded). |
| `lookup.ptr` | `mxtoolbox.api.lookup.ptr` | `read` | Reverse DNS: the host name of an IP address (PTR record). Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.run` | `mxtoolbox.api.lookup.run` | `read` | Run any MXToolbox lookup by command name (a, aaaa, arin, asn, bimi, blacklist, dkim, dmarc, dns, http, https, mta-sts, mx, ping, ptr, smtp, soa, spf, tcp, tlsrpt, trace, txt). DNS commands use the DNS quota, network commands the network quota. dkim takes domain:selector; tcp needs a port. |
| `lookup.smtp` | `mxtoolbox.api.lookup.smtp` | `read` | Connect to the mail server of a host on port 25 and check its banner and response time. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded). |
| `lookup.soa` | `mxtoolbox.api.lookup.soa` | `read` | Read the SOA record of a domain: primary name server and zone serial. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.spf` | `mxtoolbox.api.lookup.spf` | `read` | Check the SPF record of a domain. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.tcp` | `mxtoolbox.api.lookup.tcp` | `read` | Check that a host accepts TCP connections on a port. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded). |
| `lookup.tlsrpt` | `mxtoolbox.api.lookup.tlsrpt` | `read` | Check the TLS-RPT (RFC 8460) record of a domain. Uses one DNS request of the daily quota (Free: 64 a day). |
| `lookup.trace` | `mxtoolbox.api.lookup.trace` | `read` | Traceroute from MXToolbox servers to a host. Uses the daily network quota; a Free key may get HTTP 429 (API limit exceeded). |
| `lookup.txt` | `mxtoolbox.api.lookup.txt` | `read` | List the TXT records of a domain. Uses one DNS request of the daily quota (Free: 64 a day). |
| `monitors.get` | `mxtoolbox.api.monitors.get` | `read` | Get one monitor by MonitorUID with its status, failing checks and tags. |
| `monitors.list` | `mxtoolbox.api.monitors.list` | `read` | List the monitors on the account with their status, failing checks and tags. Filter by command, monitored name or tag. Paid plans only; Free returns an empty list. |
| `monitors.listTags` | `mxtoolbox.api.monitors.listTags` | `read` | List the tags on one monitor. |
| `usage.get` | `mxtoolbox.api.usage.get` | `read` | Read how many DNS and network lookups the account has used today and its daily limits. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mxtoolbox

## License

Apache-2.0
