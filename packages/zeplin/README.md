# @corsair-dev/zeplin

Manage Zeplin projects, screens, notes, styleguides, design tokens, and webhooks.

## Install

```bash
pnpm add @corsair-dev/zeplin
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aliens.list` | `zeplin.api.aliens.list` | `read` | List all aliens in the organization. |
| `annotations.create` | `zeplin.api.annotations.create` | `write` | Create an annotation on the screen. |
| `annotations.delete` | `zeplin.api.annotations.delete` | `destructive` | Delete an annotation on the screen. |
| `annotations.get` | `zeplin.api.annotations.get` | `read` | Get a screen annotation by id. |
| `annotations.list` | `zeplin.api.annotations.list` | `read` | List all annotations in the screen. |
| `annotations.update` | `zeplin.api.annotations.update` | `write` | Update an annotation on the screen. |
| `billing.get` | `zeplin.api.billing.get` | `read` | Get total and used seat count in the organization. |
| `comments.create` | `zeplin.api.comments.create` | `destructive` | Create comment on the screen note. |
| `comments.delete` | `zeplin.api.comments.delete` | `destructive` | Delete a comment on the screen note. |
| `comments.update` | `zeplin.api.comments.update` | `destructive` | Update comments on the screen note. |
| `connectors.get` | `zeplin.api.connectors.get` | `read` | Get details of the project flow board connector. |
| `connectors.list` | `zeplin.api.connectors.list` | `read` | List all connectors of the flow board in a project. |
| `flowBoards.get` | `zeplin.api.flowBoards.get` | `read` | Get flow board details related to a project. |
| `flowBoards.list` | `zeplin.api.flowBoards.list` | `read` | List all flow boards in a project. |
| `groups.list` | `zeplin.api.groups.list` | `read` | List all flow board groups in a project. |
| `nodes.get` | `zeplin.api.nodes.get` | `read` | Get details of the project flow board node. |
| `nodes.list` | `zeplin.api.nodes.list` | `read` | List all nodes of the flow board in a project. |
| `notes.create` | `zeplin.api.notes.create` | `destructive` | Create a note on the screen. |
| `notes.delete` | `zeplin.api.notes.delete` | `destructive` | Delete a note on the screen. |
| `notes.get` | `zeplin.api.notes.get` | `read` | Get a screen note by id. |
| `notes.list` | `zeplin.api.notes.list` | `read` | List all notes in the screen. |
| `notes.update` | `zeplin.api.notes.update` | `destructive` | Update a note on the screen. |
| `noteTypes.list` | `zeplin.api.noteTypes.list` | `read` | List all annotation note types in the project. |
| `notifications.get` | `zeplin.api.notifications.get` | `read` | Get a notification by id. |
| `notifications.list` | `zeplin.api.notifications.list` | `read` | List all notifications of the user. |
| `notifications.update` | `zeplin.api.notifications.update` | `write` | Update a notification for the user. |
| `notifications.updateMany` | `zeplin.api.notifications.updateMany` | `write` | Updates all user notifications unless `type` or `id` parameter is given. If `type` parameter is provided, updates notifications with matching type. Similarly, updates notifications with matching identifiers if `id` parameter is provided. `type` and `id` should not be used in conjunction. |
| `organizationMembers.delete` | `zeplin.api.organizationMembers.delete` | `destructive` | Remove a member from organization. *Only organization admins (or higher) can remove members using personal access tokens. OAuth applications are not allowed.*. |
| `organizationMembers.invite` | `zeplin.api.organizationMembers.invite` | `destructive` | Invite a new organization member. *Only organization admins (or higher) can invite members using personal access tokens. OAuth applications are not allowed.* A personal access token belonging to an organization admin is required. |
| `organizationMembers.list` | `zeplin.api.organizationMembers.list` | `read` | List all members in the organization. |
| `organizationMembers.update` | `zeplin.api.organizationMembers.update` | `destructive` | Update an organization member's role, access restriction, and tags. *Only organization admins (or higher) can update members using personal access tokens. OAuth applications are not allowed.*. |
| `organizations.get` | `zeplin.api.organizations.get` | `read` | Get details of the organization. |
| `organizations.list` | `zeplin.api.organizations.list` | `read` | List all organizations that user is a member of. |
| `organizationWebhooks.create` | `zeplin.api.organizationWebhooks.create` | `destructive` | Create a webhook for the organization Wildcard `"*"` can be used for `project_ids` and `styleguide_ids` to receive events for all projects and styleguides that you own. You'll also automatically subscribe to the new ones you create in the future. Note: Users that have authorized the app before webhooks release must re-authorize the app to create webhooks. Use the subscription signing secret configured for this Corsair account. |
| `organizationWebhooks.delete` | `zeplin.api.organizationWebhooks.delete` | `destructive` | Delete a webhook by id. |
| `organizationWebhooks.get` | `zeplin.api.organizationWebhooks.get` | `read` | Get a webhook by id. |
| `organizationWebhooks.list` | `zeplin.api.organizationWebhooks.list` | `read` | List all webhooks of organization Note: Zeplin apps can only list the webhook that are created by them. To list all webhooks created by any app or without app, personal access token is needed. |
| `organizationWebhooks.update` | `zeplin.api.organizationWebhooks.update` | `destructive` | Update a webhook for the organization Use the subscription signing secret configured for this Corsair account. |
| `projectColors.create` | `zeplin.api.projectColors.create` | `write` | Create a color in the project's local styleguide. |
| `projectColors.list` | `zeplin.api.projectColors.list` | `read` | This endpoint returns all of the colors in a project. You need to be a member of the project or a member of the organization that owns the project. Returns `Not Found` response otherwise. |
| `projectComponents.get` | `zeplin.api.projectComponents.get` | `read` | Get a project component by id. |
| `projectComponents.getLatestVersion` | `zeplin.api.projectComponents.getLatestVersion` | `read` | Get latest version of the component in a project. |
| `projectComponents.list` | `zeplin.api.projectComponents.list` | `read` | List all components of a project. |
| `projectComponents.update` | `zeplin.api.projectComponents.update` | `write` | Update a component's description in a project. |
| `projectComponentSections.list` | `zeplin.api.projectComponentSections.list` | `read` | List all component sections of the project. |
| `projectConnectedComponents.list` | `zeplin.api.projectConnectedComponents.list` | `read` | List all connected components of a project. |
| `projectDesignTokens.get` | `zeplin.api.projectDesignTokens.get` | `read` | Fetch all design tokens of the project. |
| `projectMembers.delete` | `zeplin.api.projectMembers.delete` | `destructive` | Remove a member from the project. |
| `projectMembers.invite` | `zeplin.api.projectMembers.invite` | `destructive` | Invite a member to the project. |
| `projectMembers.list` | `zeplin.api.projectMembers.list` | `read` | List all members of the project. |
| `projectPages.list` | `zeplin.api.projectPages.list` | `read` | List all pages of the project. |
| `projects.get` | `zeplin.api.projects.get` | `read` | Get a project by id. |
| `projects.list` | `zeplin.api.projects.list` | `read` | List all projects that user is a member of. |
| `projects.listByOrganization` | `zeplin.api.projects.listByOrganization` | `read` | List all projects that belong to the organization. |
| `projects.listByOrganizationMember` | `zeplin.api.projects.listByOrganizationMember` | `read` | Get a list of projects that an organization member is a part of. |
| `projects.listByStyleguide` | `zeplin.api.projects.listByStyleguide` | `read` | List all projects linked to the styleguide. |
| `projects.listByUser` | `zeplin.api.projects.listByUser` | `read` | List all projects that belong to the current user. |
| `projects.update` | `zeplin.api.projects.update` | `destructive` | Update a project's name and description. |
| `projectSpacingSections.list` | `zeplin.api.projectSpacingSections.list` | `read` | List all spacing sections of the project. |
| `projectSpacingTokens.list` | `zeplin.api.projectSpacingTokens.list` | `read` | List all spacing tokens of the project. |
| `projectTextStyles.list` | `zeplin.api.projectTextStyles.list` | `read` | List all text styles in the project's local styleguide. |
| `projectTextStyles.update` | `zeplin.api.projectTextStyles.update` | `write` | Update a text style in the project's local styleguide. |
| `projectVariableCollections.list` | `zeplin.api.projectVariableCollections.list` | `read` | This endpoint returns all of the color variables in a project You need to be a member of the project or a member of the organization that owns the project. Returns `Not Found` response otherwise. |
| `projectWebhooks.create` | `zeplin.api.projectWebhooks.create` | `destructive` | Create a webhook for the project Note: Users that have authorized the app before webhooks release must re-authorize the app to create webhooks. Use the subscription signing secret configured for this Corsair account. |
| `projectWebhooks.delete` | `zeplin.api.projectWebhooks.delete` | `destructive` | Delete a webhook by id. |
| `projectWebhooks.get` | `zeplin.api.projectWebhooks.get` | `read` | Get a webhook by id. |
| `projectWebhooks.list` | `zeplin.api.projectWebhooks.list` | `read` | List all webhooks of the project Note: Zeplin apps can only list the webhook that are created by them. To list all webhooks created by any app or without app, personal access token is needed. |
| `projectWebhooks.update` | `zeplin.api.projectWebhooks.update` | `destructive` | Update a webhook for the project Use the subscription signing secret configured for this Corsair account. |
| `screenComponents.list` | `zeplin.api.screenComponents.list` | `read` | List all components in the screen. |
| `screens.create` | `zeplin.api.screens.create` | `write` | Create a new screen in the project. |
| `screens.get` | `zeplin.api.screens.get` | `read` | Get a single screen by id. |
| `screens.list` | `zeplin.api.screens.list` | `read` | List all screens of the project. |
| `screens.update` | `zeplin.api.screens.update` | `write` | Update a screen's description. |
| `screenSections.get` | `zeplin.api.screenSections.get` | `read` | Get a screen section by id. |
| `screenSections.list` | `zeplin.api.screenSections.list` | `read` | List all screen sections of the project. |
| `screenVariants.get` | `zeplin.api.screenVariants.get` | `read` | Get a screen variant by id. |
| `screenVariants.list` | `zeplin.api.screenVariants.list` | `read` | List all screen variants of the project. |
| `styleguideColors.create` | `zeplin.api.styleguideColors.create` | `write` | Create a color in the styleguide's local styleguide. |
| `styleguideColors.list` | `zeplin.api.styleguideColors.list` | `read` | Returns colors in a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access. |
| `styleguideColors.update` | `zeplin.api.styleguideColors.update` | `write` | Update a color in the styleguide. |
| `styleguideComponents.get` | `zeplin.api.styleguideComponents.get` | `read` | Returns the component in a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access. |
| `styleguideComponents.getLatestVersion` | `zeplin.api.styleguideComponents.getLatestVersion` | `read` | Returns the latest version of the component in a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access. |
| `styleguideComponents.list` | `zeplin.api.styleguideComponents.list` | `read` | Returns components in a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access. |
| `styleguideComponents.update` | `zeplin.api.styleguideComponents.update` | `write` | Update a component's description in a styleguide. |
| `styleguideComponentSections.list` | `zeplin.api.styleguideComponentSections.list` | `read` | Returns the component sections of a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access. |
| `styleguideConnectedComponents.list` | `zeplin.api.styleguideConnectedComponents.list` | `read` | List all connected components of a project. |
| `styleguideDesignTokens.get` | `zeplin.api.styleguideDesignTokens.get` | `read` | Fetch all design tokens of the styleguide. |
| `styleguideMembers.delete` | `zeplin.api.styleguideMembers.delete` | `destructive` | Remove a member from the styleguide. |
| `styleguideMembers.invite` | `zeplin.api.styleguideMembers.invite` | `destructive` | Invite a member to the styleguide. |
| `styleguideMembers.list` | `zeplin.api.styleguideMembers.list` | `read` | Returns members of a styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access. |
| `styleguidePages.list` | `zeplin.api.styleguidePages.list` | `read` | List all pages of the styleguide. |
| `styleguides.get` | `zeplin.api.styleguides.get` | `read` | Returns a single styleguide that user has access. User is considered eligible to access a styleguide if any of the following conditions is met: * User is a member of the styleguide * User is a member of the organization that the styleguide belongs to * User is a member of a project which is linked to the styleguide (using `linked_project` parameter) * User is a member of a project and the styleguide is an ancestor of the project's linked styleguide (using `linked_project` parameter) * User is a member of a styleguide that the styleguide is one of its ancestors (using `linked_styleguide` parameter). |
| `styleguides.list` | `zeplin.api.styleguides.list` | `read` | Lists all styleguides user is a member of unless `linked_project` or `linked_styleguide` parameter is given. If `linked_project` parameter is provided, lists styleguide linked to the given project and its ancestors. Returns error if the project referenced with `linked_project` is not accessible. Simiarly, lists styleguide linked to the given styleguide and its ancestors if `linked_styleguide` parameter is provided. Returns error if the styleguide referenced with `linked_styleguide` is not accessible. `linked_project` and `linked_styleguide` should not be used in conjunction. Also, styleguides can be filtered by workspace using the `workspace` parameter. `workspace` parameter is ignored when `linked_project` or `linked_styleguide` parameter is provided. |
| `styleguides.listByOrganization` | `zeplin.api.styleguides.listByOrganization` | `read` | List all styleguides that belong to the organization. |
| `styleguides.listByOrganizationMember` | `zeplin.api.styleguides.listByOrganizationMember` | `read` | Get a list of styleguides that an organization member is a part of. |
| `styleguides.listByUser` | `zeplin.api.styleguides.listByUser` | `read` | List all styleguides that belong to the current user. |
| `styleguides.update` | `zeplin.api.styleguides.update` | `destructive` | Update a styleguide's name and description. |
| `styleguideSpacingSections.list` | `zeplin.api.styleguideSpacingSections.list` | `read` | List all spacing sections of the styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access. |
| `styleguideSpacingTokens.list` | `zeplin.api.styleguideSpacingTokens.list` | `read` | List all spacing tokens of the styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access. |
| `styleguideTextStyles.list` | `zeplin.api.styleguideTextStyles.list` | `read` | Returns the text styles of the styleguide that user has access. See Styleguide docs for more details about how `linked_project` and `linked_styleguide` parameters can be used to retrieve resources from styleguides that user is eligible to access. |
| `styleguideTextStyles.update` | `zeplin.api.styleguideTextStyles.update` | `write` | Update a text style in the styleguide. |
| `styleguideVariableCollections.list` | `zeplin.api.styleguideVariableCollections.list` | `read` | This endpoint returns all of the color variables in a styleguide You need to be a member of the styleguide or a member of the organization that owns the styleguide. Returns `Not Found` response otherwise. |
| `styleguideWebhooks.create` | `zeplin.api.styleguideWebhooks.create` | `destructive` | Create a webhook for the styleguide Note: Users that have authorized the app before webhooks release must re-authorize the app to create webhooks. Use the subscription signing secret configured for this Corsair account. |
| `styleguideWebhooks.delete` | `zeplin.api.styleguideWebhooks.delete` | `destructive` | Delete a webhook by id. |
| `styleguideWebhooks.get` | `zeplin.api.styleguideWebhooks.get` | `read` | Get a webhook by id. |
| `styleguideWebhooks.list` | `zeplin.api.styleguideWebhooks.list` | `read` | List all webhooks of the styleguide Note: Zeplin apps can only list the webhook that are created by them. To list all webhooks created by any app or without app, personal access token is needed. |
| `styleguideWebhooks.update` | `zeplin.api.styleguideWebhooks.update` | `destructive` | Update a webhook for the styleguide Use the subscription signing secret configured for this Corsair account. |
| `users.getCurrent` | `zeplin.api.users.getCurrent` | `read` | Get current user's details. |
| `userWebhooks.create` | `zeplin.api.userWebhooks.create` | `destructive` | Create a webhook for the user Wildcard `"*"` can be used for `project_ids` and `styleguide_ids` to receive events for all projects and styleguides that you own. You'll also automatically subscribe to the new ones you create in the future. Note: Users that have authorized the app before webhooks release must re-authorize the app to create webhooks. Use the subscription signing secret configured for this Corsair account. |
| `userWebhooks.delete` | `zeplin.api.userWebhooks.delete` | `destructive` | Delete a webhook by id. |
| `userWebhooks.get` | `zeplin.api.userWebhooks.get` | `read` | Get a webhook by id. |
| `userWebhooks.list` | `zeplin.api.userWebhooks.list` | `read` | List all webhooks of the user Note: Zeplin apps can only list the webhook that are created by them. To list all webhooks created by any app or without app, personal access token is needed. |
| `userWebhooks.update` | `zeplin.api.userWebhooks.update` | `destructive` | Update a webhook for the user Use the subscription signing secret configured for this Corsair account. |
| `versions.create` | `zeplin.api.versions.create` | `write` | Create a new screen version in the project. |
| `versions.get` | `zeplin.api.versions.get` | `read` | Get details of the screen version. |
| `versions.getLatest` | `zeplin.api.versions.getLatest` | `read` | Get details of the latest version. |
| `versions.list` | `zeplin.api.versions.list` | `read` | List all versions of the screen in a project. |
| `workflowStatuses.list` | `zeplin.api.workflowStatuses.list` | `read` | List all workflow statuses that belong to the organization. |

## Auth

Use `managed` for one-click sign-in when enabled in Hub, `oauth_2` for your own app, or `api_key` (the default) for an existing token. Register `https://auth.corsair.dev/oauth/callback` for Hub sign-in with your own app.

For `oauth_2`, register an app under Profile → Developer. Zeplin has no named scopes. Each refresh replaces both tokens. Webhook lists only include subscriptions created by the app.

Zeplin requires an organization admin’s personal access token for `organizationMembers.invite`, `organizationMembers.update` and `organizationMembers.delete`. Use `api_key` for these operations.

## Webhooks

Handles 22 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zeplin

## License

Apache-2.0
