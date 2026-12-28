# @corsair-dev/linode

Inspect Akamai Cloud instances, regions, plans, images and account events, and manage Block Storage volumes.

## Install

```bash
pnpm add @corsair-dev/linode
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `disks.get` | `linode.api.disks.get` | `read` | Read the capacity, filesystem and state of one instance disk. |
| `disks.list` | `linode.api.disks.list` | `read` | List an instance’s disks, including filesystem, status and capacity. |
| `events.get` | `linode.api.events.get` | `read` | Read one account event by ID and check its current state. |
| `events.list` | `linode.api.events.list` | `read` | List account event states and their resource identifiers. Page and page_size select additional records. |
| `images.get` | `linode.api.images.get` | `read` | Read one image’s metadata, status and size using its namespaced ID. |
| `images.list` | `linode.api.images.list` | `read` | List images available to this account. The result is paginated. |
| `instances.delete` | `linode.api.instances.delete` | `destructive` | Permanently delete a compute instance and its attached disks and configurations. |
| `instances.get` | `linode.api.instances.get` | `read` | Get one compute instance and its status, region, plan and resource specifications. |
| `instances.list` | `linode.api.instances.list` | `read` | List compute instances in the account with plan, state and region. Fetch additional rows with page and page_size. |
| `instances.listVolumes` | `linode.api.instances.listVolumes` | `read` | List Block Storage volumes attached to one instance. |
| `instances.rename` | `linode.api.instances.rename` | `write` | Change the display label of one compute instance. |
| `plans.get` | `linode.api.plans.get` | `read` | Get a compute plan specification and its current prices. |
| `plans.list` | `linode.api.plans.list` | `read` | List plan specifications and current pricing. Use page and page_size for pagination. |
| `regions.get` | `linode.api.regions.get` | `read` | Get one compute region and its supported cloud services. |
| `regions.list` | `linode.api.regions.list` | `read` | List compute regions and their available service capabilities. |
| `tags.delete` | `linode.api.tags.delete` | `destructive` | Remove a tag from the account and all resources that use it. |
| `tags.list` | `linode.api.tags.list` | `read` | List tag labels associated with resources in the current account. |
| `volumes.attach` | `linode.api.volumes.attach` | `destructive` | Attach a volume to a Linode. Choose a boot configuration or use the device’s last configuration. |
| `volumes.delete` | `linode.api.volumes.delete` | `destructive` | Permanently delete an existing Block Storage volume and its contents. |
| `volumes.detach` | `linode.api.volumes.detach` | `destructive` | Detach a volume from its Linode. Applications using the volume can lose access. |
| `volumes.get` | `linode.api.volumes.get` | `read` | Read a volume’s size, region, label, attachment and status. |
| `volumes.list` | `linode.api.volumes.list` | `read` | List Block Storage volumes with page and page_size pagination. |
| `volumes.rename` | `linode.api.volumes.rename` | `write` | Change the display label for an existing Block Storage volume. |
| `volumes.resize` | `linode.api.volumes.resize` | `destructive` | Grow a volume to the requested size in GiB. A larger volume changes storage charges. |

## Auth

A Linode personal access token by default, which reaches only the account that made it. Use `linode({ authType: 'managed' })` to let people sign in with Akamai Cloud through Corsair Hub, or `linode({ authType: 'oauth_2' })` for your own OAuth app.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/linode

## License

Apache-2.0
