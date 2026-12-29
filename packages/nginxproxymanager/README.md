# Nginx Proxy Manager for Corsair

Look after Nginx Proxy Manager on your own server: put an app in your network online under a name of yours, send names or paths somewhere else, get and renew certificates, decide who gets in with access lists, open ports, and see in the logs why something does not work.

## Connect

Use the address, the email and the password that you open Nginx Proxy Manager with in a browser, such as https://npm.example.org. It has no API keys. Corsair has to reach your own server over HTTPS, with a certificate it can check. For Corsair Cloud, that means from the internet, for example through a proxy host for port 81 or a tunnel. Never open port 81 itself to the internet: it has no HTTPS. An access list with a password in front of the address does not work, and neither does a user with two-factor sign-in, so make a user of its own for Corsair.

Install `@corsair-dev/nginxproxymanager` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { nginxproxymanager } from '@corsair-dev/nginxproxymanager';

const corsair = createCorsair({
  plugins: [
    nginxproxymanager({
      baseUrl: process.env.NGINXPROXYMANAGER_BASE_URL,
      username: process.env.NGINXPROXYMANAGER_USERNAME,
      key: process.env.NGINXPROXYMANAGER_API_KEY,
    }),
  ],
});

const result = await corsair.nginxproxymanager.api.proxyHosts.list({"contains": "example.org"});
```

## Good to know

Made for Nginx Proxy Manager 2.17, tested on 2.17.1. What the login may do depends on its user: an admin can do everything, others what their permissions say. Lists of users, changes and logs need an admin. For looking only, make a user with the permission to view. Nginx Proxy Manager saves a change also when nginx cannot work with it, and then takes the host offline. So each change is checked first and read again, online tells whether nginx took it, and problem why not. Changes to the host, stream, access list, certificate and user that Corsair itself comes through are refused, because they could cut the connection: make them in the browser. nginx directives can be set for proxy hosts only, and only ordinary ones such as client_max_body_size. Passwords, keys and logins of DNS providers are never shown. Fields without a value are left out of a reply. Times are those of the clock of the server.

[Nginx Proxy Manager API reference](https://nginxproxymanager.com/guide/)
