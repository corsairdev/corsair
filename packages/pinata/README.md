# @corsair-dev/pinata

Manage public and private IPFS files, groups, pins, gateways, and API keys.

## Install

```bash
pnpm add @corsair-dev/pinata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `files.createDownloadUrl` | `pinata.api.files.createDownloadUrl` | `destructive` | Create Download Link. |
| `files.createUploadUrl` | `pinata.api.files.createUploadUrl` | `destructive` | Create Signed Upload URL. |
| `files.delete` | `pinata.api.files.delete` | `destructive` | Delete File by ID from Pinata. |
| `files.get` | `pinata.api.files.get` | `read` | Get File by ID from Pinata. |
| `files.getUploadLimits` | `pinata.api.files.getUploadLimits` | `read` | Get file upload limits for the connected workspace. |
| `files.list` | `pinata.api.files.list` | `read` | List Files from Pinata. |
| `files.update` | `pinata.api.files.update` | `write` | Update File from Pinata. |
| `files.upload` | `pinata.api.files.upload` | `write` | Upload a File from Pinata. |
| `gatewayAnalytics.getTimeSeries` | `pinata.api.gatewayAnalytics.getTimeSeries` | `read` | Time Interval Gateway Analytics. |
| `gatewayAnalytics.listTop` | `pinata.api.gatewayAnalytics.listTop` | `read` | Top Gateway Analytics. |
| `gatewayDomains.checkAvailability` | `pinata.api.gatewayDomains.checkAvailability` | `read` | Gateway Domain Available. |
| `gatewayDomains.create` | `pinata.api.gatewayDomains.create` | `write` | Create Custom Domain for Gateway. |
| `gatewayDomains.delete` | `pinata.api.gatewayDomains.delete` | `destructive` | Delete Gateway Custom Domain. |
| `gatewayDomains.get` | `pinata.api.gatewayDomains.get` | `read` | Gateway Custom Domain Details. |
| `gatewayKeys.create` | `pinata.api.gatewayKeys.create` | `destructive` | Create Gateway Key Restriction. |
| `gatewayKeys.revoke` | `pinata.api.gatewayKeys.revoke` | `destructive` | `org:gateways:write`. |
| `gatewayPlugins.getMarketplace` | `pinata.api.gatewayPlugins.getMarketplace` | `read` | Get Marketplace Plugin Details. |
| `gatewayPlugins.install` | `pinata.api.gatewayPlugins.install` | `destructive` | Install Gateway Plugin. |
| `gatewayPlugins.list` | `pinata.api.gatewayPlugins.list` | `read` | List Gateway Plugins. |
| `gatewayPlugins.listInstalled` | `pinata.api.gatewayPlugins.listInstalled` | `read` | List Installed Plugins for Gateway. |
| `gatewayPlugins.listMarketplace` | `pinata.api.gatewayPlugins.listMarketplace` | `read` | List Marketplace Plugins. |
| `gatewayPlugins.uninstall` | `pinata.api.gatewayPlugins.uninstall` | `destructive` | Uninstall Gateway Plugin. |
| `gatewayRestrictions.addHost` | `pinata.api.gatewayRestrictions.addHost` | `write` | Create Gateway Host Origin Restriction. |
| `gatewayRestrictions.addIp` | `pinata.api.gatewayRestrictions.addIp` | `write` | Create Gateway IP Address Restriction. |
| `gatewayRestrictions.removeHost` | `pinata.api.gatewayRestrictions.removeHost` | `destructive` | Revoke Host Origin Restriction. |
| `gatewayRestrictions.removeIp` | `pinata.api.gatewayRestrictions.removeIp` | `destructive` | Revoke IP Address Restricton. |
| `gateways.create` | `pinata.api.gateways.create` | `destructive` | `org:gateways:write`. |
| `gateways.delete` | `pinata.api.gateways.delete` | `destructive` | `org:gateways:write`. |
| `gateways.get` | `pinata.api.gateways.get` | `read` | Gateway Details from Pinata. |
| `gateways.list` | `pinata.api.gateways.list` | `read` | List Gateways from Pinata. |
| `groups.addFile` | `pinata.api.groups.addFile` | `write` | Add File To Group from Pinata. |
| `groups.create` | `pinata.api.groups.create` | `write` | Create Group from Pinata. |
| `groups.delete` | `pinata.api.groups.delete` | `destructive` | Delete Group from Pinata. |
| `groups.get` | `pinata.api.groups.get` | `read` | Get Group from Pinata. |
| `groups.list` | `pinata.api.groups.list` | `read` | List Groups from Pinata. |
| `groups.removeFile` | `pinata.api.groups.removeFile` | `destructive` | Remove File From Group. |
| `groups.update` | `pinata.api.groups.update` | `write` | Update Group from Pinata. |
| `keys.create` | `pinata.api.keys.create` | `destructive` | Create API Key from Pinata. |
| `keys.list` | `pinata.api.keys.list` | `read` | List API Keys from Pinata. |
| `keys.revoke` | `pinata.api.keys.revoke` | `destructive` | Revoke API Key from Pinata. |
| `pins.cancel` | `pinata.api.pins.cancel` | `destructive` | Cancel Request from Pinata. |
| `pins.create` | `pinata.api.pins.create` | `write` | Pin by CID from Pinata. |
| `pins.list` | `pinata.api.pins.list` | `read` | Query Pin Requests from Pinata. |
| `signatures.create` | `pinata.api.signatures.create` | `write` | Add Signature to CId. |
| `signatures.delete` | `pinata.api.signatures.delete` | `destructive` | Remove Signature from CID. |
| `signatures.get` | `pinata.api.signatures.get` | `read` | Get Signature for a CID. |
| `swaps.create` | `pinata.api.swaps.create` | `destructive` | Add Swap from Pinata. |
| `swaps.delete` | `pinata.api.swaps.delete` | `destructive` | Remove Swap from Pinata. |
| `swaps.listHistory` | `pinata.api.swaps.listHistory` | `read` | Get Swap History from Pinata. |
| `vectors.create` | `pinata.api.vectors.create` | `destructive` | Vectorize a File from Pinata. |
| `vectors.delete` | `pinata.api.vectors.delete` | `destructive` | Delete File Vectors from Pinata. |
| `vectors.search` | `pinata.api.vectors.search` | `read` | Query File Vectors from Pinata. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pinata

## License

Apache-2.0
