# @corsair-dev/dbtcloud

Run and manage dbt Cloud jobs, runs and artifacts, and administer projects, environments, connections, users, groups, tokens and webhooks (202 operations).

## Install

```bash
pnpm add @corsair-dev/dbtcloud
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `dbtcloud.api.accounts.get` | `read` | Retrieve an Account. |
| `accounts.list` | `dbtcloud.api.accounts.list` | `read` | List the Accounts that your API Token is authorized to access. |
| `accounts.patch` | `dbtcloud.api.accounts.patch` | `destructive` | Update the account's name and the license type new users get when nothing else decides it (`default_license_type`). Needs approval: Sets the license every new SSO or SCIM user gets when nothing else decides it (`default_license_type`); `developer` makes each one a paid developer seat. |
| `accounts.update` | `dbtcloud.api.accounts.update` | `destructive` | Replace the account's name and the license type new users get when nothing else decides it (`default_license_type`). Needs approval: Sets the license every new SSO or SCIM user gets when nothing else decides it (`default_license_type`); `developer` makes each one a paid developer seat. |
| `adapters.create` | `dbtcloud.api.adapters.create` | `write` | Create a new adapter for a project. The ID from this adapter can be used to create Connections or Credentials when necessary. |
| `adapters.delete` | `dbtcloud.api.adapters.delete` | `destructive` | Delete an adapter. Needs approval: Deletes the adapter. |
| `adapters.get` | `dbtcloud.api.adapters.get` | `read` | Get an adapter by ID. |
| `adapters.getSchema` | `dbtcloud.api.adapters.getSchema` | `read` | Get the settings schema of an adapter version: the fields its connections and credentials take. `salesforce_v0` is in beta and not on every account. |
| `adapters.update` | `dbtcloud.api.adapters.update` | `destructive` | Update an adapter record (the warehouse type and its settings) on a project. Needs approval: Changes the warehouse settings the project's runs connect with. |
| `analyticsCredentials.create` | `dbtcloud.api.analyticsCredentials.create` | `destructive` | Create a new Analytics Credentials. Needs approval: Stores warehouse credentials dbt uses to read query history. |
| `analyticsCredentials.delete` | `dbtcloud.api.analyticsCredentials.delete` | `destructive` | Delete an existing Analytics Credentials. Needs approval: Deletes the stored warehouse credentials. |
| `analyticsCredentials.get` | `dbtcloud.api.analyticsCredentials.get` | `read` | Retrieve details of a specific Analytics Credentials. |
| `analyticsCredentials.list` | `dbtcloud.api.analyticsCredentials.list` | `read` | List all Analytics Credentials. |
| `analyticsCredentials.update` | `dbtcloud.api.analyticsCredentials.update` | `destructive` | Update an existing Analytics Credentials. Needs approval: Changes stored warehouse credentials dbt uses to read query history. |
| `auditLogs.createExport` | `dbtcloud.api.auditLogs.createExport` | `write` | Submit a bulk export request. Note: This API is only available to enterprise customers. |
| `auditLogs.downloadCsv` | `dbtcloud.api.auditLogs.downloadCsv` | `read` | Download recent audit log events as a CSV file (Enterprise accounts). |
| `auditLogs.getExportDownload` | `dbtcloud.api.auditLogs.getExportDownload` | `read` | Download a bulk export of audit log events. Note: This API is only available to enterprise customers. The plugin downloads the file from the signed link dbt answers with and returns it, so the link never reaches the caller. |
| `auditLogs.getExportStatus` | `dbtcloud.api.auditLogs.getExportStatus` | `read` | Check the status of a bulk export request. Note: This API is only available to enterprise customers. |
| `auditLogs.list` | `dbtcloud.api.auditLogs.list` | `read` | Fetch paginated audit log events. Note: This API is only available to enterprise customers. |
| `connections.create` | `dbtcloud.api.connections.create` | `destructive` | Create a new Account Connection. Needs approval: Adds a warehouse connection, with any OAuth client secret or key it holds. |
| `connections.delete` | `dbtcloud.api.connections.delete` | `destructive` | Delete an existing account connection. Needs approval: Deletes the warehouse connection. |
| `connections.get` | `dbtcloud.api.connections.get` | `read` | Retrieve details of a specific Account Connection. |
| `connections.list` | `dbtcloud.api.connections.list` | `read` | List all account connections. |
| `connections.update` | `dbtcloud.api.connections.update` | `destructive` | Update an existing Account Connection. Needs approval: Changes the warehouse connection; a new host gets the credentials stored for it. |
| `credentials.create` | `dbtcloud.api.credentials.create` | `destructive` | Create a new set of credentials to associate with a user or environment. For adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings. `state` 1 is active; 2 marks the credentials deleted. Needs approval: Stores warehouse credentials (password, key or token) for the project. |
| `credentials.delete` | `dbtcloud.api.credentials.delete` | `destructive` | Delete a set of credentials. Needs approval: Deletes the stored warehouse credentials. |
| `credentials.get` | `dbtcloud.api.credentials.get` | `read` | Fetch a specific set of credentials. For adapter credentials (`type: "adapter"`), this endpoint returns non-secret settings in `unencrypted_credential_details`. Non-adapter credential types omit this field. Other project credentials endpoints (List, Create, Update, and Partial Update) return `null` for `unencrypted_credential_details`. |
| `credentials.list` | `dbtcloud.api.credentials.list` | `read` | List the credentials for a given project. For adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. To view non-secret settings in `unencrypted_credential_details`, call Get Credentials for a specific credential ID. |
| `credentials.replace` | `dbtcloud.api.credentials.replace` | `destructive` | Update a set of credentials. For adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings. `state: 2` deletes the credentials. Needs approval: Replaces stored warehouse credentials. |
| `credentials.update` | `dbtcloud.api.credentials.update` | `destructive` | Partially update a set of credentials. For adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings. `state: 2` deletes the credentials. Needs approval: Changes stored warehouse credentials. |
| `discovery.query` | `dbtcloud.api.discovery.query` | `read` | Run a GraphQL query against the dbt Discovery API: models, sources, tests, exposures, lineage and run results of an environment (`environment(id: ...) { applied { models(first: 10) { edges { node { name uniqueId executionInfo { lastRunStatus } } } } } }`). The schema is at https://docs.getdbt.com/docs/dbt-cloud-apis/discovery-schema-environment. The API is read-only (no mutations) and takes a personal access token or a service token with Metadata Only or Semantic Layer Only permission; it is sent to the account's metadata host (`metadata.cloud.getdbt.com`, `metadata.emea.dbt.com`, `ab123.metadata.us1.dbt.com`). |
| `environments.clearSaoCache` | `dbtcloud.api.environments.clearSaoCache` | `write` | Clear the environment SAO (State Aware Orchestration) cache in Redis for the given environment. The next run of the environment's jobs rebuilds every model, and each successful model built counts toward the plan's monthly models-built quota. |
| `environments.create` | `dbtcloud.api.environments.create` | `write` | Create a new Environment. |
| `environments.delete` | `dbtcloud.api.environments.delete` | `destructive` | Delete an Environment. Needs approval: Deletes the environment and its jobs. |
| `environments.get` | `dbtcloud.api.environments.get` | `read` | Retrieve an Environment. |
| `environments.list` | `dbtcloud.api.environments.list` | `read` | List the account's environments (development and deployment), filterable by project and type. |
| `environments.update` | `dbtcloud.api.environments.update` | `destructive` | Replace an Environment. This is a full replace operation — all fields must be provided. Any omitted fields will be reset to their default values (typically null), except enable_dbt_state and enable_dbt_state_model_lock, which keep their current values; send enable_dbt_state: false to turn dbt State off. To avoid unintentionally clearing fields such as credentials_id or connection_id, first retrieve the environment with a GET request and include all current values in the update payload. Needs approval: Can point the environment's runs at other warehouse credentials or another connection. |
| `environmentVariables.create` | `dbtcloud.api.environmentVariables.create` | `write` | Create a project environment variable (name starting `DBT_`) with its project-wide default value. |
| `environmentVariables.createBulk` | `dbtcloud.api.environmentVariables.createBulk` | `destructive` | Create project environment variables: `env_var` is one variable or a list, each keyed by `new_name`, with its project default (`project`) and a value per environment name. Needs approval: A value of null or an empty string deletes the variable's override in that environment. |
| `environmentVariables.delete` | `dbtcloud.api.environmentVariables.delete` | `destructive` | Delete a project environment variable. Needs approval: Deletes the environment variable. |
| `environmentVariables.deleteBulk` | `dbtcloud.api.environmentVariables.deleteBulk` | `destructive` | Delete several project environment variables at once, by id. Needs approval: Deletes the environment variables. |
| `environmentVariables.listForEnvironments` | `dbtcloud.api.environmentVariables.listForEnvironments` | `read` | List the project's environment variables with each environment's value and the project default. Values of `DBT_ENV_SECRET` variables come back masked. |
| `environmentVariables.listForJob` | `dbtcloud.api.environmentVariables.listForJob` | `read` | List the environment variables a job runs with: the job's overrides, its environment's values and the project defaults. |
| `environmentVariables.listForUser` | `dbtcloud.api.environmentVariables.listForUser` | `read` | List the environment variables a user's development credentials override. |
| `environmentVariables.update` | `dbtcloud.api.environmentVariables.update` | `write` | Update a project environment variable's name, default or per-environment values. |
| `environmentVariables.updateBulk` | `dbtcloud.api.environmentVariables.updateBulk` | `destructive` | Update one project environment variable (`env_vars`, keyed by its current `name`): rename it (`new_name`) or set its value per environment name or value id. Needs approval: A value of null or an empty string deletes the variable's override in that environment. |
| `extendedAttributes.create` | `dbtcloud.api.extendedAttributes.create` | `write` | Create a new Extended Attributes record. |
| `extendedAttributes.delete` | `dbtcloud.api.extendedAttributes.delete` | `destructive` | Delete an existing Extended Attributes record. Needs approval: Deletes the extended attributes. |
| `extendedAttributes.get` | `dbtcloud.api.extendedAttributes.get` | `read` | Retrieve an existing Extended Attributes record. |
| `extendedAttributes.update` | `dbtcloud.api.extendedAttributes.update` | `destructive` | Update an existing Extended Attributes record. Needs approval: Changes the profile fields (host, user, schema and others) the environment's runs connect with. |
| `favoriteAssets.list` | `dbtcloud.api.favoriteAssets.list` | `read` | List all Favorite Asset Responses. |
| `githubApplications.create` | `dbtcloud.api.githubApplications.create` | `destructive` | Create a new Github Application. Needs approval: Registers a GitHub app with its private key and client secret. |
| `githubApplications.delete` | `dbtcloud.api.githubApplications.delete` | `destructive` | Delete an existing Github Application. Needs approval: Removes the GitHub app from the account. |
| `githubApplications.get` | `dbtcloud.api.githubApplications.get` | `read` | Retrieve details of a specific Github Application. |
| `githubApplications.list` | `dbtcloud.api.githubApplications.list` | `read` | List all Github Applications. |
| `githubApplications.update` | `dbtcloud.api.githubApplications.update` | `destructive` | Update an existing Github Application. Needs approval: Changes a GitHub app's private key, client secret or URLs. |
| `groups.assignPermissions` | `dbtcloud.api.groups.assignPermissions` | `destructive` | Replace a group's permission sets (each a permission set, optionally limited to projects and environment types). Needs approval: Replaces the group's permissions. |
| `groups.assignUser` | `dbtcloud.api.groups.assignUser` | `destructive` | Set the permission groups of a user in the account. Needs approval: Changes the user's groups, and so their permissions. |
| `groups.create` | `dbtcloud.api.groups.create` | `destructive` | Create a permission group, optionally mapped to SSO groups and assigned to every new user. Needs approval: Creates a permission group; its SSO mappings and permissions decide who gets access. |
| `groups.get` | `dbtcloud.api.groups.get` | `read` | Get a permission group with its permissions and SSO group mappings. |
| `groups.list` | `dbtcloud.api.groups.list` | `read` | List the permission groups of the account. |
| `groups.update` | `dbtcloud.api.groups.update` | `destructive` | Update a permission group's name, SSO mappings or default assignment. Needs approval: Changes who the group covers and what it allows; `state: 2` deletes the group. |
| `invites.create` | `dbtcloud.api.invites.create` | `destructive` | Send email invites to users who you wish to add to this account. Needs approval: Emails invitations that give people access to the account. |
| `invites.get` | `dbtcloud.api.invites.get` | `read` | Get one invitation to the account. |
| `invites.list` | `dbtcloud.api.invites.list` | `read` | List pending invitations to the account. |
| `ipRestrictions.create` | `dbtcloud.api.ipRestrictions.create` | `destructive` | Save net-new ip restriction rule Note: As long as at least one cidr was successfully saved a 2XX will be returned. Check the `extra` key within the response for a list of cidrs that failed to save. Needs approval: Changes which IP addresses can reach the account. |
| `ipRestrictions.delete` | `dbtcloud.api.ipRestrictions.delete` | `destructive` | Delete an IP restriction rule. Needs approval: Removes the IP rule: addresses it covered may lose or gain access. |
| `ipRestrictions.enable` | `dbtcloud.api.ipRestrictions.enable` | `destructive` | Toggle the enablement of the IP restriction feature. Needs approval: Turns IP restrictions on or off for the account. |
| `ipRestrictions.get` | `dbtcloud.api.ipRestrictions.get` | `read` | Get one IP restriction rule with its CIDR ranges. |
| `ipRestrictions.list` | `dbtcloud.api.ipRestrictions.list` | `read` | List the IP restriction rules of the account. |
| `ipRestrictions.update` | `dbtcloud.api.ipRestrictions.update` | `destructive` | Update an existing ip restriction rule Note: As long as at least one cidr was successfully saved a 2XX will be returned. Check the `extra` key within the response for a list of cidrs that failed to save. Needs approval: Changes which IP addresses can reach the account. |
| `ipRestrictions.validateClientIp` | `dbtcloud.api.ipRestrictions.validateClientIp` | `read` | This endpoint returns whether the client ip is acceptable based on the configured ip restriction rules associated to the rule set. |
| `ipRestrictions.validateClientIpWithout` | `dbtcloud.api.ipRestrictions.validateClientIpWithout` | `read` | This endpoint returns whether the client ip is acceptable based on the configured ip restriction rules associated to the rule set - excluding the ip rule id passed into the url. |
| `jobs.create` | `dbtcloud.api.jobs.create` | `destructive` | Create a new job. Needs approval: Sets dbt commands the job runs on the warehouse, on a schedule or when triggered. Each successful model each run builds counts toward the plan's monthly models-built quota. |
| `jobs.delete` | `dbtcloud.api.jobs.delete` | `destructive` | Delete a job. Needs approval: Deletes the job. |
| `jobs.get` | `dbtcloud.api.jobs.get` | `read` | Retrieve the details of a job. |
| `jobs.getLatestArtifact` | `dbtcloud.api.jobs.getLatestArtifact` | `read` | Download an artifact (such as `manifest.json`) of the job's latest run that matches the filters. |
| `jobs.list` | `dbtcloud.api.jobs.list` | `read` | List jobs for the given account. |
| `jobs.listTimezones` | `dbtcloud.api.jobs.listTimezones` | `read` | The IANA timezone names a job schedule may use. |
| `jobs.rerun` | `dbtcloud.api.jobs.rerun` | `destructive` | Use this endpoint to retry a failed run for a job from the point of failure, if the run failed. Otherwise trigger a new run. When this endpoint returns a successful response, a new run will be enqueued for the account. Users can poll the Get run endpoint to poll the run until it completes. After the run has completed, users can use the Get run artifact endpoint to download artifacts generated by the run. Needs approval: Starts a run: the failed run again from its point of failure, else a new run. It rebuilds the job's models on the warehouse, sends the job's notifications and webhooks, and can start jobs that run when it completes. Each successful model the run builds counts toward the plan's monthly models-built quota. |
| `jobs.run` | `dbtcloud.api.jobs.run` | `destructive` | Use this endpoint to kick off a run for a job. When this endpoint returns a successful response, a new run will be enqueued for the account. Users can poll the Get run endpoint to poll the run until it completes. After the run has completed, users can use the Get run artifact endpoint to download artifacts generated by the run. Needs approval: Runs the job's dbt commands on the warehouse; `steps_override` and `schema_override` can run any dbt command or write to another schema. It rebuilds the job's models on the warehouse, sends the job's notifications and webhooks, and can start jobs that run when it completes. Each successful model the run builds counts toward the plan's monthly models-built quota. |
| `jobs.update` | `dbtcloud.api.jobs.update` | `destructive` | Update a job. Needs approval: Changes the dbt commands the job runs on the warehouse, or its schedule. Each successful model each run builds counts toward the plan's monthly models-built quota. |
| `licenseMaps.create` | `dbtcloud.api.licenseMaps.create` | `destructive` | Map SSO groups to a license type (developer, read_only, it or analyst). Needs approval: Maps an SSO group to a license type, which decides what its members can do. |
| `licenseMaps.delete` | `dbtcloud.api.licenseMaps.delete` | `destructive` | Delete a mapping from SSO groups to a license type. Needs approval: Removes the SSO group to license mapping. |
| `licenseMaps.get` | `dbtcloud.api.licenseMaps.get` | `read` | Get one mapping from SSO groups to a license type. |
| `licenseMaps.list` | `dbtcloud.api.licenseMaps.list` | `read` | List the mappings from SSO groups to license types. |
| `licenseMaps.update` | `dbtcloud.api.licenseMaps.update` | `destructive` | Update a mapping from SSO groups to a license type. Needs approval: Changes the license an SSO group maps to. |
| `licenses.list` | `dbtcloud.api.licenses.list` | `read` | List how many licenses of each type the account has and has assigned. |
| `licenses.updatePermissions` | `dbtcloud.api.licenses.updatePermissions` | `destructive` | Change a user's license type and permissions in the account (`id` is the user's permission record). Needs approval: Changes the user's license and permissions in the account. |
| `lineageIntegrations.create` | `dbtcloud.api.lineageIntegrations.create` | `destructive` | Connect a BI tool (Tableau or Power BI) so dbt Explorer shows its dashboards in lineage. Needs approval: Connects a BI tool with its access token; dbt reads it. |
| `lineageIntegrations.delete` | `dbtcloud.api.lineageIntegrations.delete` | `destructive` | Delete a BI lineage integration. Needs approval: Deletes the BI tool integration. |
| `lineageIntegrations.get` | `dbtcloud.api.lineageIntegrations.get` | `read` | Get one BI lineage integration with its settings. |
| `lineageIntegrations.list` | `dbtcloud.api.lineageIntegrations.list` | `read` | List the project's BI lineage integrations (Tableau, Power BI). |
| `lineageIntegrations.listChildCollections` | `dbtcloud.api.lineageIntegrations.listChildCollections` | `read` | List the collections inside one BI tool collection. |
| `lineageIntegrations.listCollections` | `dbtcloud.api.lineageIntegrations.listCollections` | `read` | List the top-level collections (projects, workspaces) the BI tool holds, for choosing which to watch. |
| `lineageIntegrations.update` | `dbtcloud.api.lineageIntegrations.update` | `destructive` | Update a BI lineage integration's name or settings. Needs approval: Changes the BI tool's address or access token. |
| `lineageIntegrations.updateSelections` | `dbtcloud.api.lineageIntegrations.updateSelections` | `write` | Choose which BI tool collections dbt watches for lineage: add some, remove others by identifier. |
| `managedRepositories.create` | `dbtcloud.api.managedRepositories.create` | `write` | Create a new dbt Cloud managed repository. |
| `managedRepositories.download` | `dbtcloud.api.managedRepositories.download` | `read` | Download a dbt-managed repository as a ZIP archive. |
| `migration.getEligibility` | `dbtcloud.api.migration.getEligibility` | `read` | Return ordered eligibility results for 1-100 projects. Unavailable projects have no status. |
| `migrationInventory.commitEnvironmentOverrides` | `dbtcloud.api.migrationInventory.commitEnvironmentOverrides` | `destructive` | Save eligible settings to Latest and deactivate active trials, regardless of run outcomes. Explicit 1-100 environment IDs are atomic and require every environment to have an active trial. all:true with view selects only active Latest trials in bounded slices of up to 1000 environments; skips environments without write capability or Latest availability and returns a continuation cursor. Each slice is atomic. 409 means an explicit trial is inactive; 404 hides unavailable resources; 403 means insufficient token scope; 408 means the selection timed out and nothing changed. Needs approval: Makes the trial environment overrides permanent. |
| `migrationInventory.disableEnvironmentOverrides` | `dbtcloud.api.migrationInventory.disableEnvironmentOverrides` | `write` | Revert environments to their configured versions without changing version pins. Each actual revert records a new migration change; already reverted or never upgraded environments are unchanged. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes. Invalid selections return 400. |
| `migrationInventory.enableEnvironmentOverrides` | `dbtcloud.api.migrationInventory.enableEnvironmentOverrides` | `write` | Upgrade environments to latest. Each actual change records a new migration change; environments already on latest keep their current change. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction, skips environments the actor cannot change, and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes; 409 means an environment no longer has legacy workloads. Invalid selections or unsupported targets return 400. |
| `migrationInventory.getSummary` | `dbtcloud.api.migrationInventory.getSummary` | `read` | Summarize readable inventory for an account or project. The view filters environment_count; compliance covers all readable resources in scope. Pagination and ordering parameters are rejected. include_action_counts adds advisory counts for all matching environments after optional deselections. Returns 404 for an unavailable account or project. |
| `migrationInventory.listEnvironments` | `dbtcloud.api.migrationInventory.listEnvironments` | `read` | List readable environments with legacy workloads or a saved migration override, in ascending ID order. include_summary adds the same scoped summary as GET /summary/ under extra.migration_summary, using the same read permissions. Returns 400 for invalid pagination or ordering and 404 for an unavailable account or project. Write capabilities are advisory: insufficient_permissions blocks changes, and no_legacy_workloads blocks enabling an environment without legacy workloads. |
| `migrationInventory.listJobGroups` | `dbtcloud.api.migrationInventory.listJobGroups` | `read` | Return independently paginated compliant and legacy jobs with all-history last runs and runs attributed to the current migration change. |
| `notifications.create` | `dbtcloud.api.notifications.create` | `destructive` | Create a new Job Notification configuration to trigger notifications for job successes, failures, or cancelations. Notifications can be sent to a dbt Cloud user, an external email address, or a Slack channel. Needs approval: Sends run results to the email address or Slack channel it names. |
| `notifications.delete` | `dbtcloud.api.notifications.delete` | `destructive` | Delete a job notification. Needs approval: Stops the notification. |
| `notifications.get` | `dbtcloud.api.notifications.get` | `read` | Fetch notification configurations. |
| `notifications.list` | `dbtcloud.api.notifications.list` | `read` | List notification configurations. |
| `notifications.unsubscribe` | `dbtcloud.api.notifications.unsubscribe` | `destructive` | Clear out all email notification configurations for the user making the request. Needs approval: Removes every email notification set up for the token's user. |
| `notifications.update` | `dbtcloud.api.notifications.update` | `destructive` | Update an existing Job Notification configuration. Needs approval: Can change where run results go. |
| `oauthConfigurations.create` | `dbtcloud.api.oauthConfigurations.create` | `destructive` | Create a new OAuthConfiguration. Needs approval: Adds an OAuth app (client ID and secret) users sign in to the warehouse with. |
| `oauthConfigurations.delete` | `dbtcloud.api.oauthConfigurations.delete` | `destructive` | Delete an OAuth Configuration. Needs approval: Deletes the OAuth app; users sign in to the warehouse another way. |
| `oauthConfigurations.get` | `dbtcloud.api.oauthConfigurations.get` | `read` | Retrieve an OAuth Configuration. |
| `oauthConfigurations.list` | `dbtcloud.api.oauthConfigurations.list` | `read` | List OAuthConfigurations. |
| `oauthConfigurations.update` | `dbtcloud.api.oauthConfigurations.update` | `destructive` | Update an OAuthConfiguration. Needs approval: Changes the OAuth app users sign in to the warehouse with. |
| `personalAccessTokens.create` | `dbtcloud.api.personalAccessTokens.create` | `destructive` | Create a personal access token for a user, scoped to the account. Needs approval: Creates a personal access token and returns it. |
| `personalAccessTokens.delete` | `dbtcloud.api.personalAccessTokens.delete` | `destructive` | Delete a personal access token. Needs approval: Deletes the personal access token; anything using it stops working. |
| `personalAccessTokens.get` | `dbtcloud.api.personalAccessTokens.get` | `read` | Get one personal access token of a user (its value is removed). |
| `personalAccessTokens.list` | `dbtcloud.api.personalAccessTokens.list` | `read` | List a user's personal access tokens for the account (names and dates; the token values are removed). |
| `personalAccessTokens.rotate` | `dbtcloud.api.personalAccessTokens.rotate` | `destructive` | Rotate a personal access token: dbt issues a new value and the old one stops working. Needs approval: Replaces the personal access token and returns the new one; the old one stops working. |
| `privateEndpoints.create` | `dbtcloud.api.privateEndpoints.create` | `destructive` | Create a new Private Endpoints List Alias View. Needs approval: Adds a private endpoint dbt connects through. |
| `privateEndpoints.delete` | `dbtcloud.api.privateEndpoints.delete` | `destructive` | . Needs approval: Deletes the private endpoint; connections through it stop working. |
| `privateEndpoints.get` | `dbtcloud.api.privateEndpoints.get` | `read` | Retrieve details of a specific Private Endpoint. |
| `privateEndpoints.list` | `dbtcloud.api.privateEndpoints.list` | `read` | List all Private Endpoints. |
| `privateEndpoints.update` | `dbtcloud.api.privateEndpoints.update` | `destructive` | . Needs approval: Changes a private endpoint dbt connects through. |
| `profiles.create` | `dbtcloud.api.profiles.create` | `write` | Create a new profile. Profiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs. |
| `profiles.delete` | `dbtcloud.api.profiles.delete` | `destructive` | Delete an existing profile. The profile must not be assigned to any deployment environments in order to be deleted. Profiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs. Needs approval: Deletes the profile. |
| `profiles.get` | `dbtcloud.api.profiles.get` | `read` | Retrieve a specific profile. Profiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs. |
| `profiles.list` | `dbtcloud.api.profiles.list` | `read` | List profiles. Profiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs. |
| `profiles.update` | `dbtcloud.api.profiles.update` | `destructive` | Update an existing profile. Profiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs. Needs approval: Can swap the connection or warehouse credentials the profile gives the environment's runs. |
| `projects.create` | `dbtcloud.api.projects.create` | `write` | Create a new Project. |
| `projects.delete` | `dbtcloud.api.projects.delete` | `destructive` | Delete Project. Needs approval: Deletes the project with its environments, jobs and run history. |
| `projects.get` | `dbtcloud.api.projects.get` | `read` | Get one project with its connection, repository and settings. |
| `projects.list` | `dbtcloud.api.projects.list` | `read` | List the account's projects, with paging and name filters. |
| `projects.update` | `dbtcloud.api.projects.update` | `destructive` | Update a project's name, description, repository, connection or other settings. Needs approval: Can point the project, and every job in it, at another warehouse connection or Git repository. |
| `repositories.create` | `dbtcloud.api.repositories.create` | `write` | Create a new repository for the given project. |
| `repositories.delete` | `dbtcloud.api.repositories.delete` | `destructive` | Delete a repository. Needs approval: Removes the project's repository. |
| `repositories.get` | `dbtcloud.api.repositories.get` | `read` | Get a repository by ID. |
| `repositories.list` | `dbtcloud.api.repositories.list` | `read` | List repositories for the given project. |
| `repositories.update` | `dbtcloud.api.repositories.update` | `destructive` | Update a repository. Needs approval: Can point the project at another Git repository; its jobs then run that code. |
| `runs.cancel` | `dbtcloud.api.runs.cancel` | `write` | Cancel a queued or running job run. A run that already finished is left as it is. |
| `runs.get` | `dbtcloud.api.runs.get` | `read` | Retrieve details of a run. |
| `runs.getArtifact` | `dbtcloud.api.runs.getArtifact` | `read` | Download one artifact of a completed run, such as `manifest.json`, `run_results.json`, `catalog.json` or `sources.json` (`remainder` is its path; nested paths keep their slashes). Pass `step` for the artifacts of one step. |
| `runs.getFailureDetails` | `dbtcloud.api.runs.getFailureDetails` | `read` | Use this endpoint to get details about a retryable run that has failed. |
| `runs.getStep` | `dbtcloud.api.runs.getStep` | `read` | Retrieve the details of a specific step of a run. |
| `runs.list` | `dbtcloud.api.runs.list` | `read` | List runs for an account. Pass array query parameters, such as `finished_at__range`, `created_at__range`, and `status__in`, as a single URL-encoded JSON array string rather than repeated query parameters. For date ranges, pass two ISO 8601 UTC timestamps (`YYYY-MM-DDTHH:MM:SSZ`). For example, use `curl -G` with `--data-urlencode` to filter runs by `finished_at__range`: ``shell curl -G "https://YOUR_ACCESS_URL/api/v2/accounts/YOUR_ACCOUNT_ID/runs/" \\ --header "Authorization: Token YOUR_TOKEN" \\ --data-urlencode 'finished_at__range=["2026-11-01T00:00:00Z","2026-11-02T00:00:00Z"]' `` |
| `runs.listArtifacts` | `dbtcloud.api.runs.listArtifacts` | `read` | Retrieve the list of artifacts generated for a run. |
| `runs.retry` | `dbtcloud.api.runs.retry` | `destructive` | Use this endpoint to retry a failed run. When this endpoint returns a successful response, a new run will be enqueued. Users can poll the Get Run endpoint until it completes. After the run has completed, users can use the Get Run Artifact endpoint to download artifacts generated by the run. Needs approval: Starts the failed run again from its point of failure. It rebuilds the job's models on the warehouse, sends the job's notifications and webhooks, and can start jobs that run when it completes. Each successful model the run builds counts toward the plan's monthly models-built quota. |
| `scim.getResourceType` | `dbtcloud.api.scim.getResourceType` | `read` | Get Supported SCIM Resource Type Details. |
| `scim.getSchema` | `dbtcloud.api.scim.getSchema` | `read` | Get Supported SCIM Schema Details. |
| `scim.getServiceProviderConfig` | `dbtcloud.api.scim.getServiceProviderConfig` | `read` | Get the SCIM Service Provider Config. |
| `scim.groups.create` | `dbtcloud.api.scim.groups.create` | `destructive` | Create a group via SCIM. Needs approval: Provisions a group and its members. |
| `scim.groups.delete` | `dbtcloud.api.scim.groups.delete` | `destructive` | Delete a group via SCIM. Needs approval: Deletes the group. |
| `scim.groups.get` | `dbtcloud.api.scim.groups.get` | `read` | Get a group via SCIM. |
| `scim.groups.list` | `dbtcloud.api.scim.groups.list` | `read` | List all groups via SCIM. |
| `scim.groups.replace` | `dbtcloud.api.scim.groups.replace` | `destructive` | Update a group via SCIM using PUT. Needs approval: Replaces the group's members. |
| `scim.groups.update` | `dbtcloud.api.scim.groups.update` | `destructive` | Update a group via SCIM using PATCH. Needs approval: Changes the group's members. |
| `scim.listResourceTypes` | `dbtcloud.api.scim.listResourceTypes` | `read` | Get Supported SCIM Resource Types. |
| `scim.listSchemas` | `dbtcloud.api.scim.listSchemas` | `read` | Get Supported SCIM Schemas. |
| `scim.users.create` | `dbtcloud.api.scim.users.create` | `destructive` | Create a user via SCIM. SCIM create and replace user calls are limited to 20 every 5 seconds per account; dbt answers 429 with a Retry-After. Needs approval: Provisions a user into the account. |
| `scim.users.delete` | `dbtcloud.api.scim.users.delete` | `destructive` | Delete a user via SCIM. This endpoint will remove the users license from the account. Needs approval: Removes the user from the account. |
| `scim.users.get` | `dbtcloud.api.scim.users.get` | `read` | Get a user via SCIM. |
| `scim.users.list` | `dbtcloud.api.scim.users.list` | `read` | List all users via SCIM. |
| `scim.users.replace` | `dbtcloud.api.scim.users.replace` | `destructive` | Replace a user via SCIM using PUT. SCIM create and replace user calls are limited to 20 every 5 seconds per account; dbt answers 429 with a Retry-After. Needs approval: Replaces the user's SCIM record, including whether they are active. |
| `scim.users.update` | `dbtcloud.api.scim.users.update` | `destructive` | Update a user attribute(s) via SCIM. Needs approval: Changes the user's SCIM record, including whether they are active. |
| `scimConfig.create` | `dbtcloud.api.scimConfig.create` | `destructive` | Create SCIM configuration for the account. Needs approval: Turns on SCIM provisioning for the account. |
| `scimConfig.createToken` | `dbtcloud.api.scimConfig.createToken` | `destructive` | Create a SCIM token. Needs approval: Creates a SCIM token and returns it. |
| `scimConfig.deleteToken` | `dbtcloud.api.scimConfig.deleteToken` | `destructive` | Delete the specified SCIM token. Needs approval: Deletes the SCIM token; provisioning with it stops. |
| `scimConfig.get` | `dbtcloud.api.scimConfig.get` | `read` | Retrieve the SCIM configuration for the account. |
| `scimConfig.getToken` | `dbtcloud.api.scimConfig.getToken` | `read` | Retrieve the specified SCIM token. |
| `scimConfig.listTokens` | `dbtcloud.api.scimConfig.listTokens` | `read` | Retrieve all SCIM tokens. |
| `semanticLayerCredentials.list` | `dbtcloud.api.semanticLayerCredentials.list` | `read` | List the Semantic Layer credentials of the account and the service tokens that use them. |
| `serviceTokens.create` | `dbtcloud.api.serviceTokens.create` | `destructive` | This endpoint is used to generate a new service token for the account. A personal access token can't create service tokens: dbt answers 400, so call this with a service token that has Account Admin permission. Needs approval: Creates a service token and returns it. |
| `serviceTokens.delete` | `dbtcloud.api.serviceTokens.delete` | `destructive` | Delete a service token. Needs approval: Deletes the service token; anything using it stops working. |
| `serviceTokens.get` | `dbtcloud.api.serviceTokens.get` | `read` | Get one service token with its permissions (its value is removed). |
| `serviceTokens.list` | `dbtcloud.api.serviceTokens.list` | `read` | Lists the tokens the caller can see. With `service_principal_id`, that principal's tokens, or none if the caller can't see it. Without it, a caller who can read service tokens gets the account's tokens as before; anyone else gets the tokens of every principal they can see. |
| `serviceTokens.listPermissions` | `dbtcloud.api.serviceTokens.listPermissions` | `read` | List permissions of a given ServiceToken for an account. |
| `serviceTokens.update` | `dbtcloud.api.serviceTokens.update` | `destructive` | Update a service token's name, state or permission sets. Needs approval: Changes the token's name, state or permissions. |
| `sshTunnels.create` | `dbtcloud.api.sshTunnels.create` | `destructive` | Create a new SSH tunnel to encrypt traffic for a given connection. Needs approval: Adds an SSH tunnel the warehouse connection goes through. |
| `sshTunnels.delete` | `dbtcloud.api.sshTunnels.delete` | `destructive` | Delete an SSH tunnel. Needs approval: Deletes the SSH tunnel; connections through it stop working. |
| `sshTunnels.get` | `dbtcloud.api.sshTunnels.get` | `read` | Retrieve an SSH tunnel. |
| `sshTunnels.list` | `dbtcloud.api.sshTunnels.list` | `read` | List the account's SSH tunnels: host, port, user and the public key to install on the bastion. |
| `sshTunnels.update` | `dbtcloud.api.sshTunnels.update` | `destructive` | Update an SSH tunnel. Needs approval: Changes the SSH host the warehouse connection goes through. |
| `userCredentials.create` | `dbtcloud.api.userCredentials.create` | `destructive` | Associate a set of development credentials with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials. Needs approval: Stores the user's warehouse credentials for a project. |
| `userCredentials.delete` | `dbtcloud.api.userCredentials.delete` | `destructive` | Delete a development credentials / user association. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials. Needs approval: Deletes the user's stored warehouse credentials. |
| `userCredentials.get` | `dbtcloud.api.userCredentials.get` | `read` | Get a development credentials association for a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials. |
| `userCredentials.list` | `dbtcloud.api.userCredentials.list` | `read` | List the development credentials associated with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials. |
| `userCredentials.update` | `dbtcloud.api.userCredentials.update` | `destructive` | Update which development credentials are associated with a specific user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials. Needs approval: Changes the user's stored warehouse credentials. |
| `users.get` | `dbtcloud.api.users.get` | `read` | Get one user of the account with their licenses and permissions. |
| `users.getProfile` | `dbtcloud.api.users.getProfile` | `read` | Get a user's profile (name, email, the accounts they belong to). Pass the token owner's own id. |
| `users.list` | `dbtcloud.api.users.list` | `read` | List users for a given account. |
| `users.updateProfile` | `dbtcloud.api.users.updateProfile` | `write` | Update a user's first and last name. |
| `webhooks.create` | `dbtcloud.api.webhooks.create` | `destructive` | Create a new webhook subscription. Needs approval: Sends run events to the URL it names and returns the webhook's signing secret (hmac_secret). |
| `webhooks.delete` | `dbtcloud.api.webhooks.delete` | `destructive` | Delete a specific subscription. Needs approval: Deletes the webhook; its URL gets no more events. |
| `webhooks.get` | `dbtcloud.api.webhooks.get` | `read` | Get a specific subscription with a subscription id. |
| `webhooks.list` | `dbtcloud.api.webhooks.list` | `read` | Given an account id list all webhook subscriptions. |
| `webhooks.listEventReceipts` | `dbtcloud.api.webhooks.listEventReceipts` | `read` | Get the receipt for a given subscription id and event id. |
| `webhooks.listEvents` | `dbtcloud.api.webhooks.listEvents` | `read` | Get all events for a specific subscription. |
| `webhooks.test` | `dbtcloud.api.webhooks.test` | `write` | Test the client endpoint for a given subscription. |
| `webhooks.update` | `dbtcloud.api.webhooks.update` | `destructive` | Edit a subscription given a subscription id. Needs approval: Can change the URL run events go to. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dbtcloud

## License

Apache-2.0
