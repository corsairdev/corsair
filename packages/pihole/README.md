# Pi-hole for Corsair

Look after the DNS filter of your own network: see what was blocked and for whom, allow or deny domains, pause blocking for a while, subscribe to lists, and manage groups, clients, local DNS records and fixed addresses.

## Connect

In Pi-hole, open Settings > Web interface / API, switch to Expert and create an app password for Corsair. The server address is the one you open Pi-hole at, such as https://pihole.example.org. Corsair has to reach your own server over HTTPS, with a certificate it can check. For Corsair Cloud, that means from the internet, so a Pi-hole at home needs an address there, for example through a tunnel or an HTTPS proxy. To change settings, local DNS records or DHCP, also switch on webserver.api.app_sudo under Settings > All settings.

Install `@corsair-dev/pihole` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { pihole } from '@corsair-dev/pihole';

const corsair = createCorsair({
  plugins: [
    pihole({
      baseUrl: process.env.PIHOLE_BASE_URL,
      key: process.env.PIHOLE_API_KEY,
    }),
  ],
});

const result = await corsair.pihole.api.stats.topDomains({"blocked": true, "count": 10});
```

## Good to know

Made for Pi-hole 6.0 and later, tested on 6.7 with FTL 6.9 and 6.9.1. An app password can do all that its owner can, and with webserver.api.app_sudo on also change the settings, so keep the server address private and protect it. Each call signs in and signs out again, because Pi-hole allows only 16 sessions at a time. Calls that run together share one. Queries and statistics show which sites each person on the network visits: treat them as personal data. Without a period, statistics cover the last 24 hours. Changes to settings, local records and DHCP restart the DNS server, and the call returns when it is back. While blocking is paused for a number of seconds they are refused, because a restart would lose the pause. A change of a domain, list, group or client reads it first and sends it back whole, so a change someone else makes at that very moment can be undone. Fields without a value are left out of a reply. Passwords, sessions, backups and other settings are not offered.

[Pi-hole API reference](https://docs.pi-hole.net/api/)
