# AdGuard Home for Corsair

Look after the DNS filter of your own network: see what was blocked and for whom, pause protection for a while, write your own rules, subscribe to blocklists, block services such as TikTok, give devices settings of their own, and manage DNS rewrites, upstream servers and DHCP.

## Connect

Use the address, the username and the password that you open AdGuard Home with in a browser, such as https://adguard.example.org. AdGuard Home has no API keys. Corsair has to reach your own server over HTTPS, with a certificate it can check. For Corsair Cloud, that means from the internet, so an AdGuard Home at home needs an address there, for example through a tunnel or an HTTPS proxy. Keep port 53 closed to the internet: only the web address has to be reachable.

Install `@corsair-dev/adguardhome` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { adguardhome } from '@corsair-dev/adguardhome';

const corsair = createCorsair({
  plugins: [
    adguardhome({
      baseUrl: process.env.ADGUARDHOME_BASE_URL,
      username: process.env.ADGUARDHOME_USERNAME,
      key: process.env.ADGUARDHOME_API_KEY,
    }),
  ],
});

const result = await corsair.adguardhome.api.stats.get({"recent_hours": 24, "top": 10});
```

## Good to know

Made for AdGuard Home 1.0.1 and later, tested on 1.0.3. The login can do all that the web page can, and there is no narrower one, so keep the address private and the password long. After five wrong tries AdGuard Home shuts the caller out for 15 minutes. Queries and statistics show which sites each person on the network visits: treat them as personal data. AdGuard Home answers most changes with nothing, so each change is read again and the reply shows the values as they are now, with changed false when they were so already. Only emptying the DNS cache, the query log and the statistics is not read again. Many settings are sent back whole, so a change someone else makes at that very moment can be undone. The login and the values after a ? in the address of a list or an upstream server are shown as [hidden], and so is an unusual path of an upstream server. In dns.updateSettings, clients.update and dns.testUpstreams, an address that was read with [hidden] in it stands for the saved one. Fields without a value are left out of a reply. Certificates and updates of the program are left to AdGuard Home itself.

[AdGuard Home API reference](https://github.com/AdguardTeam/AdGuardHome/tree/master/openapi)
