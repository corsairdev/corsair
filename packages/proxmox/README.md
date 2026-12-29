# Proxmox VE for Corsair

Look after your own Proxmox VE servers: see how virtual machines and containers are, start, stop and make them, change their memory, disks, network and firewall, take snapshots, make and restore backups, and read in the logs why something failed.

## Connect

Make an API token in Proxmox VE under Datacenter, Permissions, API Tokens. Its secret is shown only once. With Privilege Separation the token has no permissions of its own yet: give it some under Permissions, Add, API Token Permission. The role PVEAdmin on the path / is enough for nearly all, PVEAuditor for looking only. Corsair has to reach your server over HTTPS with a certificate it can check, and the one that Proxmox VE comes with is not one. For Corsair Cloud, that means from the internet: use a tunnel or a reverse proxy, or a certificate from Let’s Encrypt, which Proxmox VE can get by itself.

Install `@corsair-dev/proxmox` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { proxmox } from '@corsair-dev/proxmox';

const corsair = createCorsair({
  plugins: [
    proxmox({
      baseUrl: process.env.PROXMOX_BASE_URL,
      username: process.env.PROXMOX_USERNAME,
      key: process.env.PROXMOX_API_KEY,
    }),
  ],
});

const result = await corsair.proxmox.api.guests.list({"status": "running"});
```

## Good to know

Made for Proxmox VE 9, tested on 9.3.1. A guest is a virtual machine or a container, and its id (vmid) is enough: Corsair finds out which one it is and on which node. node is only needed where several nodes could be meant. Most changes are tasks. Corsair waits up to 15 seconds for one: done false means that it goes on, and tasks.get shows how it ends. If the tunnel or the proxy that Corsair comes through runs in a guest of the same server, then stopping that guest, or changing its network, cuts the connection, and you have to start it again yourself. Backup jobs and a fresh look for updates need the permission Sys.Modify on /, and storages.downloadFromUrl needs Sys.AccessNetwork on the node. Of the ready roles only Administrator has them. Things that could cut the connection or shut everybody out are not here: the network, the firewall and the power of a node, users, tokens and permissions. Passwords and keys are never shown. Fields without a value are left out of a reply. Sizes are in bytes where the name says so, and in units of 1024 else.

[Proxmox VE API reference](https://pve.proxmox.com/pve-docs/api-viewer/)
