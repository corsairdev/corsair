# Portainer for Corsair

Run Docker and Kubernetes through your own Portainer: see containers and why they stopped, read logs, start, stop and recreate containers, deploy and change stacks, look after images, volumes and networks, scale applications, and manage registries, users and access.

## Connect

In Portainer, open My account, and under Access tokens add a token for Corsair. The server address is the one you open Portainer at, such as https://portainer.example.org. Corsair has to reach your own server over HTTPS from the internet, with a certificate it can check.

Install `@corsair-dev/portainer` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { portainer } from '@corsair-dev/portainer';

const corsair = createCorsair({
  plugins: [
    portainer({
      baseUrl: process.env.PORTAINER_BASE_URL,
      key: process.env.PORTAINER_API_KEY,
    }),
  ],
});

const result = await corsair.portainer.api.containers.getLogs({"environmentId": 1, "containerId": "web", "tail": 50});
```

## Good to know

Made for Portainer 2.45 and later, Community or Business Edition. The token can do what its user can, so an administrator token controls every machine behind Portainer: whoever runs a container or a stack there can reach the files of the host. A token of a standard user with access to a few environments is safer. Values of environment variables, passwords of registries, values of secrets and commands of containers are never shown. Most operations need an environmentId from environments.list. In a Docker swarm, containers.* reaches the containers on the machine of the environment; use services.* for the rest. Building images, Edge devices, terminals, backups and the settings of Portainer itself are not covered.

[Portainer API reference](https://docs.portainer.io/api/docs)
