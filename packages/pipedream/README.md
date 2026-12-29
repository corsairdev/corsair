# @corsair-dev/pipedream

Connect your users' app accounts with Pipedream Connect, run prebuilt actions, deploy triggers and proxy API requests (69 operations).

## Install

```bash
pnpm add @corsair-dev/pipedream
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `pipedream.api.accounts.create` | `destructive` | Connect a new account for an external user in the project. Needs approval: Stores an app account's credentials (cfmap_json) for the external user, so the project can act on that account. |
| `accounts.delete` | `pipedream.api.accounts.delete` | `destructive` | Remove a connected account and its associated credentials. Needs approval: Deletes the connected account and its stored credentials; the user must connect it again. |
| `accounts.deleteByApp` | `pipedream.api.accounts.deleteByApp` | `destructive` | Remove all connected accounts for a specific app. Needs approval: Deletes every connected account for the app in the project; each user must connect again. |
| `accounts.list` | `pipedream.api.accounts.list` | `read` | Retrieve all connected accounts for the project with optional filtering. |
| `accounts.listByExternalUser` | `pipedream.api.accounts.listByExternalUser` | `read` | List all connected accounts for a specific external user, unpaginated and newest first. |
| `accounts.retrieve` | `pipedream.api.accounts.retrieve` | `read` | Get the details for a specific connected account. |
| `actions.configureProp` | `pipedream.api.actions.configureProp` | `read` | Configure a prop of an action to retrieve its options or validate its configuration. |
| `actions.list` | `pipedream.api.actions.list` | `read` | Retrieve available actions with optional search and app filtering. |
| `actions.reloadProps` | `pipedream.api.actions.reloadProps` | `read` | Reload the prop definition based on the currently configured props. |
| `actions.retrieve` | `pipedream.api.actions.retrieve` | `read` | Get detailed configuration for a specific action by its key. |
| `actions.run` | `pipedream.api.actions.run` | `destructive` | Execute an action with the provided configuration and return results. Needs approval: Runs a prebuilt action in another app with the external user's connected account; actions can send messages and create, change or delete records there. |
| `appCategories.list` | `pipedream.api.appCategories.list` | `read` | Retrieve all available categories for integrated apps. |
| `appCategories.retrieve` | `pipedream.api.appCategories.retrieve` | `read` | Get details of a specific app category by its ID. |
| `appOverrides.create` | `pipedream.api.appOverrides.create` | `write` | Create an app override with pre-defined custom field values. |
| `appOverrides.delete` | `pipedream.api.appOverrides.delete` | `destructive` | Delete an app override without affecting accounts already connected with it. Needs approval: Deletes the app override; accounts already connected with it keep working. |
| `appOverrides.list` | `pipedream.api.appOverrides.list` | `read` | List the app overrides available to the project, including the parent workspace's. |
| `appOverrides.retrieve` | `pipedream.api.appOverrides.retrieve` | `read` | Get the configuration of a specific app override. |
| `appOverrides.update` | `pipedream.api.appOverrides.update` | `destructive` | Update an app override's name, custom field values, or OAuth client selection. Needs approval: Can switch the custom OAuth client (oauth_app_id) that users connect accounts through with this override, and change its pre-defined field values. |
| `apps.facets` | `pipedream.api.apps.facets` | `read` | Retrieve the available filter values for apps, and how many apps carry each one. |
| `apps.list` | `pipedream.api.apps.list` | `read` | Retrieve all available apps with optional filtering and sorting. |
| `apps.retrieve` | `pipedream.api.apps.retrieve` | `read` | Get detailed information about a specific app by ID or name slug. |
| `components.configureProp` | `pipedream.api.components.configureProp` | `read` | Configure a prop of a component to retrieve its options or validate its configuration. |
| `components.list` | `pipedream.api.components.list` | `read` | Retrieve available components with optional search and app filtering. |
| `components.reloadProps` | `pipedream.api.components.reloadProps` | `read` | Reload the prop definition based on the currently configured props. |
| `components.retrieve` | `pipedream.api.components.retrieve` | `read` | Get detailed configuration for a specific component by its key. |
| `deployedTriggers.delete` | `pipedream.api.deployedTriggers.delete` | `destructive` | Remove a deployed trigger and stop receiving events. Needs approval: Deletes the deployed trigger; its events stop, and deploying it again makes a new trigger. |
| `deployedTriggers.list` | `pipedream.api.deployedTriggers.list` | `read` | Retrieve all deployed triggers for a specific external user. |
| `deployedTriggers.listEvents` | `pipedream.api.deployedTriggers.listEvents` | `read` | Retrieve recent events emitted by a deployed trigger. |
| `deployedTriggers.listWebhooks` | `pipedream.api.deployedTriggers.listWebhooks` | `read` | Get webhook URLs configured to receive trigger events. |
| `deployedTriggers.listWorkflows` | `pipedream.api.deployedTriggers.listWorkflows` | `read` | Get workflows connected to receive events from this trigger. |
| `deployedTriggers.regenerateWebhookSigningKey` | `pipedream.api.deployedTriggers.regenerateWebhookSigningKey` | `destructive` | Regenerate the signing key for a specific webhook on a deployed trigger. Needs approval: Replaces the webhook signing key and returns the new one; deliveries stop verifying with the old one. |
| `deployedTriggers.resetWebhookDeliveryState` | `pipedream.api.deployedTriggers.resetWebhookDeliveryState` | `write` | Reactivate a disabled webhook and clear its delivery failure evidence. |
| `deployedTriggers.retrieve` | `pipedream.api.deployedTriggers.retrieve` | `read` | Get details of a specific deployed trigger by its ID. |
| `deployedTriggers.retrieveWebhook` | `pipedream.api.deployedTriggers.retrieveWebhook` | `read` | Retrieve a specific webhook for a deployed trigger, including its signing key. |
| `deployedTriggers.update` | `pipedream.api.deployedTriggers.update` | `write` | Modify the configuration of a deployed trigger, including active status. |
| `deployedTriggers.updateWebhooks` | `pipedream.api.deployedTriggers.updateWebhooks` | `destructive` | Configure webhook URLs to receive trigger events. `signing_key` is only returned for OAuth-authenticated requests. Needs approval: Changes the URLs that receive the trigger's events (with the app data in them) and returns their signing keys. |
| `deployedTriggers.updateWorkflows` | `pipedream.api.deployedTriggers.updateWorkflows` | `destructive` | Connect or disconnect workflows to receive trigger events. Needs approval: Changes which workflows receive the trigger's events. |
| `fileStash.downloadFile` | `pipedream.api.fileStash.downloadFile` | `read` | Download a file from File Stash. |
| `oauthApps.create` | `pipedream.api.oauthApps.create` | `write` | Register a custom OAuth client for an app. |
| `oauthApps.delete` | `pipedream.api.oauthApps.delete` | `destructive` | Remove a custom OAuth client that is no longer in use. Needs approval: Deletes the custom OAuth client and its stored secret. |
| `oauthApps.list` | `pipedream.api.oauthApps.list` | `read` | List the custom OAuth clients available to the project, including the parent workspace's. |
| `oauthApps.retrieve` | `pipedream.api.oauthApps.retrieve` | `read` | Get the configuration of a specific OAuth client: one of your custom clients, or a Pipedream official client (see an app's `oauth_app_id`) |
| `oauthApps.update` | `pipedream.api.oauthApps.update` | `destructive` | Update a custom OAuth client's credentials or configuration. Needs approval: Can replace the OAuth client ID, secret or scopes that users connect accounts through. |
| `projectEnvironment.deleteWebhook` | `pipedream.api.projectEnvironment.deleteWebhook` | `destructive` | Remove the webhook configured for a project environment. Needs approval: Removes the project's default webhook URL: triggers without their own URL stop delivering events. |
| `projectEnvironment.regenerateWebhookSigningKey` | `pipedream.api.projectEnvironment.regenerateWebhookSigningKey` | `destructive` | Regenerate the signing key for the project environment webhook. Needs approval: Replaces the project webhook's signing key and returns the new one; deliveries stop verifying with the old one. |
| `projectEnvironment.retrieveWebhook` | `pipedream.api.projectEnvironment.retrieveWebhook` | `read` | Retrieve the webhook configured for a project environment. |
| `projectEnvironment.updateWebhook` | `pipedream.api.projectEnvironment.updateWebhook` | `destructive` | Create or update the webhook URL for a project environment. Creating a webhook returns `signing_key`; updating an existing webhook does not. Needs approval: Changes where the project's trigger events go (for every trigger without its own URL), and returns the signing key when it creates the webhook. |
| `projects.create` | `pipedream.api.projects.create` | `write` | Create a new project for the authenticated workspace. |
| `projects.delete` | `pipedream.api.projects.delete` | `destructive` | Delete a project owned by the authenticated workspace. Needs approval: Deletes the project with its connected accounts, users and deployed triggers. |
| `projects.list` | `pipedream.api.projects.list` | `read` | List the projects that are available to the authenticated Connect client. |
| `projects.retrieve` | `pipedream.api.projects.retrieve` | `read` | Get the project details for a specific project. |
| `projects.retrieveInfo` | `pipedream.api.projects.retrieveInfo` | `read` | projects.retrieveInfo. |
| `projects.update` | `pipedream.api.projects.update` | `destructive` | Update project details or application information. Needs approval: Can change which email domains may connect accounts (allowed_email_domains) and the test request for key-based apps. |
| `projects.updateLogo` | `pipedream.api.projects.updateLogo` | `write` | Upload or replace the project logo. |
| `proxy.delete` | `pipedream.api.proxy.delete` | `destructive` | Send a DELETE request to an app's API through Pipedream with the external user's connected account: Pipedream adds the credentials. Needs approval: Sends a DELETE request to the app's API with the external user's credentials; it can delete data there. |
| `proxy.get` | `pipedream.api.proxy.get` | `read` | Send a GET request to an app's API through Pipedream with the external user's connected account: Pipedream adds the credentials. `url` is the full URL (its host must be one the app allows); `params` and `headers` go with it. The answer is the API's own. |
| `proxy.patch` | `pipedream.api.proxy.patch` | `destructive` | Send a PATCH request with a JSON `body` to an app's API through Pipedream with the external user's connected account: Pipedream adds the credentials. Needs approval: Sends a PATCH request to the app's API with the external user's credentials; it can change data there. |
| `proxy.post` | `pipedream.api.proxy.post` | `destructive` | Send a POST request with a JSON `body` to an app's API through Pipedream with the external user's connected account: Pipedream adds the credentials. Needs approval: Sends a POST request to the app's API with the external user's credentials; it can create or change data there. |
| `proxy.put` | `pipedream.api.proxy.put` | `destructive` | Send a PUT request with a JSON `body` to an app's API through Pipedream with the external user's connected account: Pipedream adds the credentials. Needs approval: Sends a PUT request to the app's API with the external user's credentials; it can replace data there. |
| `tokens.create` | `pipedream.api.tokens.create` | `destructive` | Generate a Connect token to use for client-side authentication. Needs approval: Returns a Connect token and Connect Link URL that let whoever holds them connect an account to the external user until the token expires (up to 4 hours). |
| `tokens.validate` | `pipedream.api.tokens.validate` | `read` | Confirm the validity of a Connect token. |
| `triggers.configureProp` | `pipedream.api.triggers.configureProp` | `read` | Configure a prop of a trigger to retrieve its options or validate its configuration. |
| `triggers.deploy` | `pipedream.api.triggers.deploy` | `destructive` | Deploy a trigger to listen for and emit events. Needs approval: Deploys a trigger that sends events from the external user's app account to the given webhook URL or workflow, and returns the webhook signing key. |
| `triggers.list` | `pipedream.api.triggers.list` | `read` | Retrieve available triggers with optional search and app filtering. |
| `triggers.reloadProps` | `pipedream.api.triggers.reloadProps` | `read` | Reload the prop definition based on the currently configured props. |
| `triggers.retrieve` | `pipedream.api.triggers.retrieve` | `read` | Get detailed configuration for a specific trigger by its key. |
| `usage.list` | `pipedream.api.usage.list` | `read` | Retrieve Connect usage records for a time window. |
| `users.deleteExternalUser` | `pipedream.api.users.deleteExternalUser` | `destructive` | Remove an external user and all their associated accounts and resources. Needs approval: Deletes the external user with all their connected accounts and deployed triggers. |
| `users.list` | `pipedream.api.users.list` | `read` | Retrieve all external users for the project. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pipedream

## License

Apache-2.0
