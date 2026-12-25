# Portainer for Corsair

Run Docker and Kubernetes through your own Portainer: see containers and why they stopped, read logs, start, stop and recreate containers, deploy and change stacks, look after images, volumes and networks, scale applications, and manage registries, users and access.

## Connect

In Portainer, open My account, and under Access tokens add a token for Corsair. The server address is the one you open Portainer at, such as https://portainer.example.org. Corsair has to reach your own server over HTTPS, with a certificate it can check. For Corsair Cloud, that means from the internet, so a server at home or inside a company network needs a tunnel or an HTTPS proxy.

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

Made for Portainer 2.45 and later, Community or Business Edition. The token can do what its user can, so an administrator token controls every machine behind Portainer: whoever runs a container or a stack there can reach the files of the host. A token of a standard user with access to a few environments is safer. Replies leave out the values of environment variables, passwords of registries, values of secrets and commands of containers, and files of stacks and templates say `<hidden>` for values of variables, secrets and ConfigMaps. A file that cannot be read with certainty shows no value at all, and takes only a whole new file. Other lines of a file, such as comments, commands and labels, are shown as they are and can hold passwords, and so are logs and the output of a command. A change of a stack, a template or an access list reads the current one first and sends it back whole, so do not change the same one in Portainer at that moment. Most operations need an environmentId from environments.list. In a Docker swarm, containers.* reaches the containers on the machine of the environment; use services.* for the rest. The Status of a stack is 1 when it runs, 2 when it is stopped, 3 while it is deployed and 4 when that failed. No operation stops, changes or replaces the container, the swarm service or the Docker stack that Portainer itself runs in, as long as Portainer can tell which container that is. Its agents are not checked: stopping or deleting one cuts the connection to its environment. Building images by themselves, Edge devices, terminals, backups and the settings of Portainer itself are not covered.

[Portainer API reference](https://docs.portainer.io/api/docs)
