# @corsair-dev/kobotoolbox

Manage KoboToolbox projects and deployments, read submissions, and monitor REST Services.

## Install

```bash
pnpm add @corsair-dev/kobotoolbox
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.create` | `kobotoolbox.api.assets.create` | `destructive` | Create a KoboToolbox asset from settings or clone an existing asset by UID. |
| `assets.delete` | `kobotoolbox.api.assets.delete` | `destructive` | Permanently delete the specified asset and its associated project data. |
| `assets.get` | `kobotoolbox.api.assets.get` | `read` | Read project metadata, deployment information, and available asset links. |
| `assets.getContent` | `kobotoolbox.api.assets.getContent` | `read` | Read the form content of one asset by UID. |
| `assets.getCounts` | `kobotoolbox.api.assets.getCounts` | `read` | Get counts of projects and other asset types accessible to the current account. |
| `assets.list` | `kobotoolbox.api.assets.list` | `read` | List projects and other accessible assets. Use the documented q filter and start/limit for pagination. |
| `assets.listMinimal` | `kobotoolbox.api.assets.listMinimal` | `read` | List only the basic asset identifiers and display fields using start/limit pagination. |
| `assets.update` | `kobotoolbox.api.assets.update` | `destructive` | Update an asset name or form content. Content changes can affect future deployments. |
| `deployments.create` | `kobotoolbox.api.deployments.create` | `destructive` | Deploy the asset and set its active status for collection. |
| `deployments.get` | `kobotoolbox.api.deployments.get` | `read` | Read the currently deployed asset version and whether collection is active. |
| `deployments.update` | `kobotoolbox.api.deployments.update` | `destructive` | Change the deployed version or activate or archive the deployment. |
| `exports.delete` | `kobotoolbox.api.exports.delete` | `destructive` | Delete an export job record and remove access to its generated file. |
| `exports.get` | `kobotoolbox.api.exports.get` | `read` | Read the status and metadata of a specific asynchronous export. |
| `exports.list` | `kobotoolbox.api.exports.list` | `read` | List asynchronous export jobs for the asset and their metadata. |
| `exportSettings.delete` | `kobotoolbox.api.exportSettings.delete` | `destructive` | Remove a saved export configuration. Existing integrations using its synchronous export URL can stop working. |
| `exportSettings.get` | `kobotoolbox.api.exportSettings.get` | `read` | Read a saved export configuration by UID. |
| `exportSettings.list` | `kobotoolbox.api.exportSettings.list` | `read` | List saved export settings for one asset. |
| `organizations.get` | `kobotoolbox.api.organizations.get` | `read` | Read organization metadata by its UID. |
| `organizations.list` | `kobotoolbox.api.organizations.list` | `read` | List organizations accessible to the authenticated KoboToolbox account. |
| `organizations.listAssets` | `kobotoolbox.api.organizations.listAssets` | `read` | List the assets visible to the account within the specified organization. |
| `restServices.delete` | `kobotoolbox.api.restServices.delete` | `destructive` | Permanently remove a REST Service and stop its future submission delivery. |
| `restServices.get` | `kobotoolbox.api.restServices.get` | `read` | Read the status of a submission forwarding service without its credentials, headers or destination. |
| `restServices.list` | `kobotoolbox.api.restServices.list` | `read` | List configured submission forwarding services. Stored credentials, headers and destinations are omitted. |
| `restServices.setActive` | `kobotoolbox.api.restServices.setActive` | `destructive` | Enable or disable a configured service. When enabled, new submissions can be delivered to its configured destination. |
| `submissions.delete` | `kobotoolbox.api.submissions.delete` | `destructive` | Permanently remove the specified submission from the asset. Use its numeric submission ID. |
| `submissions.duplicate` | `kobotoolbox.api.submissions.duplicate` | `destructive` | Create a new submission from an existing one. The copy can count against submission limits and trigger REST Services. Use its numeric submission ID. |
| `submissions.get` | `kobotoolbox.api.submissions.get` | `read` | Read an individual submission by numeric ID or documented UUID. |
| `submissions.list` | `kobotoolbox.api.submissions.list` | `read` | Read a page of submissions. Use JSON-encoded query, sort, and fields parameters with start and limit; custom form fields are returned with their question names. |
| `validation.clear` | `kobotoolbox.api.validation.clear` | `destructive` | Clear the validation status attached to a single submission. |
| `validation.get` | `kobotoolbox.api.validation.get` | `read` | Read the current validation status for a submission. |
| `validation.update` | `kobotoolbox.api.validation.update` | `destructive` | Set an individual submission to approved, not approved, or on hold. |
| `versions.get` | `kobotoolbox.api.versions.get` | `read` | Read one version of the asset using its version UID. |
| `versions.list` | `kobotoolbox.api.versions.list` | `read` | List the versions of an asset using start/limit pagination. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kobotoolbox

## License

Apache-2.0
