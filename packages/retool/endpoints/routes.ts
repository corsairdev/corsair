export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields. */
	tells?: readonly string[];
	/** What a finished change answers: a field by its path, and its value. One of them is enough. */
	says?: Readonly<Record<string, string>>;
	/** The list a finished delete answers with, empty or not. */
	emptied?: string;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** Retool takes a JSON Patch here. The client makes it from the fields. */
	patch?: true;
	/** The reply holds invites. Their sign-up links are left out. */
	invites?: true;
	/** The reply holds connection settings. Only harmless ones are returned. */
	options?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'users.list': {
		method: 'GET',
		path: '/users',
		query: ['email', 'first_name', 'last_name', 'limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List the users of the organization with email, seat, last activity and whether they are active. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{userId}',
		query: ['includeGroups'],
		riskLevel: 'read',
		description: 'Read one user.',
	},
	'users.create': {
		method: 'POST',
		path: '/users',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a user, who can sign in at once and takes a seat, which can cost money. Without seat_type it is the default seat type that the organization has set for people who join by themselves.',
		tells: ['data'],
	},
	'users.update': {
		method: 'PATCH',
		path: '/users/{userId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Change the name or the metadata of a user.',
		patch: true,
		tells: ['data'],
	},
	'users.setAccess': {
		method: 'PATCH',
		path: '/users/{userId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn a user on or off, or change the seat. A user who is off can no longer sign in. Turning one on again can take a paid seat.',
		patch: true,
		tells: ['data'],
	},
	'users.disable': {
		method: 'DELETE',
		path: '/users/{userId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Disable a user, who can no longer sign in. The user is not deleted: users.setAccess turns the account on again.',
		empty: true,
	},
	'users.resetTwoFactor': {
		method: 'PUT',
		path: '/users/reset2fa/{userId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn off every two-factor method of a user. Until they set one up again, only the password or single sign-on protects the account.',
		empty: true,
	},
	'users.logout': {
		method: 'POST',
		path: '/users/{userId}/logout',
		query: [],
		riskLevel: 'destructive',
		description: 'End every Retool session of a user. They can sign in again.',
		tells: ['data'],
	},
	'users.setAttribute': {
		method: 'POST',
		path: '/users/{userId}/user_attributes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set one attribute of a user. Apps can use attributes to decide what someone sees. The attribute has to exist: see userAttributes.list.',
		tells: ['data'],
	},
	'users.deleteAttribute': {
		method: 'DELETE',
		path: '/users/{userId}/user_attributes/{attributeName}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove the value of one attribute from a user. When the attribute has a default value, the user gets that one again.',
		tells: ['data'],
	},
	'groups.list': {
		method: 'GET',
		path: '/groups',
		query: ['name_contains', 'limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List the permission groups with their members and what they can reach. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
		invites: true,
	},
	'groups.get': {
		method: 'GET',
		path: '/groups/{groupId}',
		query: ['excludeDisabledUsers'],
		riskLevel: 'read',
		description: 'Read one permission group.',
		invites: true,
	},
	'groups.create': {
		method: 'POST',
		path: '/groups',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a permission group. Its members get the access you set for every app, resource, workflow and shared query, present and future. All four levels are asked for, because Retool names no default. Every switch you leave out is sent as false.',
		invites: true,
		tells: ['data'],
	},
	'groups.update': {
		method: 'PATCH',
		path: '/groups/{groupId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name of a group or what all its members can reach. Fields you leave out stay.',
		invites: true,
		patch: true,
		tells: ['data'],
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/groups/{groupId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a permission group. Its members lose the access that came from it. They can also see more: a data security policy that limits them through this group no longer does. And workflows that run as the group lose the user they run as, so their runs can fail. Read dataSecurity.listPolicies and workflows.list first and say what is affected.',
		empty: true,
	},
	'groups.addMembers': {
		method: 'POST',
		path: '/groups/{groupId}/members',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add users to a group. For users who are already in it, only is_group_admin changes.',
		invites: true,
		tells: ['data'],
	},
	'groups.removeMember': {
		method: 'DELETE',
		path: '/groups/{groupId}/members/{userId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a user from a group. They lose the access that came from it. A data security policy that limits them through this group no longer does, so they can also see more: read dataSecurity.listPolicies first.',
		invites: true,
		tells: ['data'],
	},
	'groups.addInvites': {
		method: 'POST',
		path: '/groups/{groupId}/user_invites',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add invited people to a group, which they join when they accept.',
		invites: true,
		tells: ['data'],
	},
	'groups.removeInvite': {
		method: 'DELETE',
		path: '/groups/{groupId}/user_invites/{userInviteId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take an invited person out of a group. The invite stays.',
		empty: true,
	},
	'folders.list': {
		method: 'GET',
		path: '/folders',
		query: ['name_contains', 'limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List the folders for apps, workflows, resources and agents. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
	},
	'folders.get': {
		method: 'GET',
		path: '/folders/{folderId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one folder.',
	},
	'folders.create': {
		method: 'POST',
		path: '/folders',
		query: [],
		riskLevel: 'write',
		description: 'Create a folder.',
		tells: ['data'],
	},
	'folders.rename': {
		method: 'PATCH',
		path: '/folders/{folderId}',
		query: [],
		riskLevel: 'write',
		description: 'Give a folder another name.',
		patch: true,
		tells: ['data'],
	},
	'folders.move': {
		method: 'PATCH',
		path: '/folders/{folderId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a folder into another one. Who can open its contents can change with the new place.',
		patch: true,
		tells: ['data'],
	},
	'folders.delete': {
		method: 'DELETE',
		path: '/folders/{folderId}',
		query: ['recursive'],
		riskLevel: 'destructive',
		description:
			'Delete a folder. With recursive true, everything inside it goes too, which Retool supports for app folders only.',
		empty: true,
	},
	'apps.list': {
		method: 'GET',
		path: '/apps',
		query: [
			'using_resource',
			'name_contains',
			'exclude_trashed',
			'limit',
			'next_token',
		],
		riskLevel: 'read',
		description:
			'List apps with folder, address and live release. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
	},
	'apps.get': {
		method: 'GET',
		path: '/apps/{appId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one app.',
	},
	'apps.clone': {
		method: 'POST',
		path: '/apps/cloneApp',
		query: [],
		riskLevel: 'destructive',
		description:
			'Copy an app into a folder. People who can use the folder can open the copy.',
		tells: ['data'],
	},
	'apps.trash': {
		method: 'POST',
		path: '/apps/{appId}/trash',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move an app to the Trash. Nobody can use it, and its public links and shortlinks are removed. An admin can restore the app in Retool.',
		empty: true,
	},
	'apps.delete': {
		method: 'DELETE',
		path: '/apps/{appId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an app. To be able to restore it, use apps.trash.',
		empty: true,
	},
	'spaces.list': {
		method: 'GET',
		path: '/spaces',
		query: [],
		riskLevel: 'read',
		description: 'List the child spaces of this space.',
	},
	'spaces.get': {
		method: 'GET',
		path: '/spaces/{spaceId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one space.',
	},
	'spaces.create': {
		method: 'POST',
		path: '/spaces',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a space with its own users, apps and address. Retool sends its creator an invite unless create_admin_user is true.',
		tells: ['data'],
	},
	'spaces.update': {
		method: 'PUT',
		path: '/spaces/{spaceId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name and the address of a space. Links with the old address stop working. Give both values.',
		tells: ['data'],
	},
	'spaces.delete': {
		method: 'DELETE',
		path: '/spaces/{spaceId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a space with its apps, users and settings.',
		empty: true,
	},
	'spaces.copyElements': {
		method: 'POST',
		path: '/spaces/copyElements',
		query: [],
		riskLevel: 'destructive',
		description:
			'Copy apps, queries, resources and workflows to another space, with everything they depend on.',
		tells: ['data'],
	},
	'userAttributes.list': {
		method: 'GET',
		path: '/user_attributes',
		query: [],
		riskLevel: 'read',
		description: 'List the attributes that users can have.',
	},
	'userAttributes.create': {
		method: 'POST',
		path: '/user_attributes',
		query: [],
		riskLevel: 'write',
		description: 'Create an attribute for users.',
		tells: ['data'],
	},
	'userAttributes.delete': {
		method: 'DELETE',
		path: '/user_attributes/{id}',
		query: ['update_existing_users'],
		riskLevel: 'destructive',
		description:
			'Delete an attribute. With update_existing_users true, its value is also removed from every user.',
		empty: true,
	},
	'userInvites.list': {
		method: 'GET',
		path: '/user_invites',
		query: [],
		riskLevel: 'read',
		description: 'List invites with who they are for and when they expire.',
		invites: true,
	},
	'userInvites.get': {
		method: 'GET',
		path: '/user_invites/{userInviteId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one invite.',
		invites: true,
	},
	'userInvites.create': {
		method: 'POST',
		path: '/user_invites',
		query: [],
		riskLevel: 'destructive',
		description:
			'Invite someone. The reply has their sign-up link, which works for 7 days for anyone who has it. Give it to that person only. It is not shown again. Retool does not say whether it also emails the person. The person takes a seat, internalUser unless seatType says another, which can cost money.',
		tells: ['data'],
	},
	'userInvites.delete': {
		method: 'DELETE',
		path: '/user_invites/{userInviteId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an invite.',
		empty: true,
	},
	'userInvites.setAttribute': {
		method: 'POST',
		path: '/user_invites/{userInviteId}/user_attributes',
		query: [],
		riskLevel: 'destructive',
		description: 'Set one attribute that the person gets when they accept.',
		tells: ['data'],
	},
	'userInvites.deleteAttribute': {
		method: 'DELETE',
		path: '/user_invites/{userInviteId}/user_attributes/{attributeName}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove one attribute from an invite.',
		tells: ['data'],
	},
	'accessRequests.list': {
		method: 'GET',
		path: '/access_requests',
		query: ['status', 'limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List requests to join the organization. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
	},
	'accessRequests.get': {
		method: 'GET',
		path: '/access_requests/{accessRequestId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one request to join.',
	},
	'accessRequests.decide': {
		method: 'PATCH',
		path: '/access_requests/{accessRequestId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve or deny a request to join. Approving lets the person into the organization.',
		patch: true,
		tells: ['data'],
	},
	'accessTokens.list': {
		method: 'GET',
		path: '/access_tokens',
		query: [],
		riskLevel: 'read',
		description:
			'List API tokens with name, scopes and last 4 characters. The tokens themselves are never shown.',
	},
	'accessTokens.get': {
		method: 'GET',
		path: '/access_tokens/{accessTokenId}',
		query: [],
		riskLevel: 'read',
		description: 'Read the name and scopes of one API token.',
	},
	'permissions.getAccessList': {
		method: 'GET',
		path: '/permissions/accessList/{objectType}/{objectId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read which users and groups can reach one app, folder, resource, workflow or agent, and why.',
	},
	'permissions.listObjects': {
		method: 'POST',
		path: '/permissions/listObjects',
		query: [],
		riskLevel: 'read',
		description:
			'List what one group or user can reach. include_inherited_access adds what comes from folders and groups: without it the list can miss access the person has. has_more true means that the list is cut, and this call has no way to read on: say so, and use permissions.getAccessList for a single object.',
	},
	'permissions.grant': {
		method: 'POST',
		path: '/permissions/grant',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give a group or user access to one object. A level that is there already is replaced, also by a lower one. For a folder it also covers everything directly inside it, where it replaces levels too, but not its subfolders.',
		tells: ['data'],
	},
	'permissions.revoke': {
		method: 'POST',
		path: '/permissions/revoke',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take away the access of a group or user to one object. For a folder it also covers everything directly inside it, but not its subfolders. Access from another group stays.',
		emptied: 'data',
	},
	'roles.list': {
		method: 'GET',
		path: '/role_permissions/roles',
		query: [],
		riskLevel: 'read',
		description: 'List roles with their scopes.',
	},
	'roles.create': {
		method: 'POST',
		path: '/role_permissions/roles',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a role. It gives nobody access until roles.grant assigns it.',
		tells: ['id'],
	},
	'roles.update': {
		method: 'PATCH',
		path: '/role_permissions/roles/{roleId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a role. Everyone who has it gets or loses that access at once. A list of scopes replaces the old list. Default roles cannot be changed.',
		tells: ['id'],
	},
	'roles.delete': {
		method: 'DELETE',
		path: '/role_permissions/roles/{roleId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a role with all its grants, at once: everyone who has it loses that access. This cannot be undone. Default roles cannot be deleted. roles.listGrants shows who has it.',
		empty: true,
	},
	'roles.listGrants': {
		method: 'GET',
		path: '/role_permissions/role_grants',
		query: [
			'role_id',
			'user_id',
			'include_group_grants',
			'group_id',
			'limit',
			'next_token',
		],
		riskLevel: 'read',
		description:
			'List who has which role, and on what. A grant without object_type counts for the whole organization. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
	},
	'roles.grant': {
		method: 'POST',
		path: '/role_permissions/role_grants',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give a role to a group, user or invited person. Without object_type and object_id it counts for the whole organization, all present and future objects included.',
		tells: ['id', 'data'],
		mayBeEmpty: true,
	},
	'roles.revokeGrant': {
		method: 'DELETE',
		path: '/role_permissions/role_grants/{roleGrantId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take one role grant away, by its ID from roles.listGrants.',
		empty: true,
	},
	'roles.revokeFromSubject': {
		method: 'POST',
		path: '/role_permissions/remove_role_grants_for_subject/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a role away from a group, user or invited person. To end one grant, use roles.revokeGrant. Without an object, Retool removes every grant of this role for the subject, on all objects, so that needs allGrants true. With an object, its guide says that only the grant on that object ends, while its reference says that grants on objects are deleted as well: read roles.listGrants before and after.',
		empty: true,
	},
	'resources.list': {
		method: 'GET',
		path: '/resources',
		query: ['resource_type', 'name_contains', 'limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List the databases and APIs that apps connect to. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
	},
	'resources.get': {
		method: 'GET',
		path: '/resources/{resourceId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one resource, without its connection settings. resourceConfigurations.list has those.',
	},
	'resources.create': {
		method: 'POST',
		path: '/resources',
		query: [],
		riskLevel: 'destructive',
		description:
			'Connect a database or an API, with its credentials. Groups with access to all resources can query it at once.',
		tells: ['data'],
	},
	'resources.rename': {
		method: 'PATCH',
		path: '/resources/{resourceId}',
		query: [],
		riskLevel: 'write',
		description: 'Give a resource another display name.',
		patch: true,
		tells: ['data'],
	},
	'resources.delete': {
		method: 'DELETE',
		path: '/resources/{resourceId}',
		query: ['deleteUnderlyingDB'],
		riskLevel: 'destructive',
		description:
			'Delete a resource. Apps and workflows that use it stop working. deleteUnderlyingDB true also deletes the database behind it, with its data.',
		empty: true,
	},
	'resourceConfigurations.list': {
		method: 'GET',
		path: '/resource_configurations',
		query: [
			'resource_type',
			'resource_id',
			'environment_id',
			'limit',
			'next_token',
		],
		riskLevel: 'read',
		description:
			'List the connection settings of resources for each environment. Credentials, headers and user names are left out. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
		options: true,
	},
	'resourceConfigurations.get': {
		method: 'GET',
		path: '/resource_configurations/{configurationId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read the connection settings of a resource in one environment. Credentials, headers and user names are left out.',
		options: true,
	},
	'resourceConfigurations.create': {
		method: 'POST',
		path: '/resource_configurations',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add the connection settings of a resource for one more environment, with its credentials.',
		options: true,
		tells: ['data'],
	},
	'resourceConfigurations.replaceOptions': {
		method: 'PATCH',
		path: '/resource_configurations/{configurationId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace all connection settings of a resource in one environment. Reading shows only part of them, so give every setting again, with the credentials. What is missing is gone, and apps can stop working.',
		options: true,
		patch: true,
		tells: ['data'],
	},
	'resourceConfigurations.delete': {
		method: 'DELETE',
		path: '/resource_configurations/{configurationId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete the connection settings of a resource for one environment. Apps can no longer use the resource there.',
		empty: true,
	},
	'resourceConfigurations.listImpactedUsers': {
		method: 'GET',
		path: '/resource_configurations/{configurationId}/users',
		query: ['limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List the users whose data on this resource is limited by data security policies. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
	},
	'environments.list': {
		method: 'GET',
		path: '/environments',
		query: [],
		riskLevel: 'read',
		description: 'List environments, such as staging and production.',
	},
	'environments.get': {
		method: 'GET',
		path: '/environments/{environmentId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one environment.',
	},
	'environments.create': {
		method: 'POST',
		path: '/environments',
		query: [],
		riskLevel: 'write',
		description: 'Create an environment.',
		tells: ['data'],
	},
	'environments.update': {
		method: 'PATCH',
		path: '/environments/{environmentId}',
		query: [],
		riskLevel: 'write',
		description: 'Change the name, description or color of an environment.',
		patch: true,
		tells: ['data'],
	},
	'environments.delete': {
		method: 'DELETE',
		path: '/environments/{environmentId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an environment. Production cannot be deleted. Retool does not say what happens to its connection settings and variable values, so read resourceConfigurations.list and variables.list first.',
		empty: true,
	},
	'variables.list': {
		method: 'GET',
		path: '/configuration_variables',
		query: [],
		riskLevel: 'read',
		description:
			'List configuration variables with a value for each environment. Values of secret ones come back as ---encrypted-on-server---.',
	},
	'variables.get': {
		method: 'GET',
		path: '/configuration_variables/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one configuration variable. Values of a secret one come back as ---encrypted-on-server---.',
	},
	'variables.create': {
		method: 'POST',
		path: '/configuration_variables',
		query: [],
		riskLevel: 'write',
		description:
			'Create a configuration variable that apps and resources can use.',
		tells: ['data'],
	},
	'variables.replace': {
		method: 'PUT',
		path: '/configuration_variables/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a configuration variable with its value for every environment. Apps use the new values. Give all values again, also the secret ones, which a read does not show.',
		tells: ['data'],
	},
	'variables.delete': {
		method: 'DELETE',
		path: '/configuration_variables/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a configuration variable with its values. Apps that use it stop getting a value.',
		empty: true,
	},
	'workflows.list': {
		method: 'GET',
		path: '/workflows',
		query: ['name_contains', 'folder_id', 'limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List workflows with schedule and whether they are on. An admin sees all of them, others only what they can open. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
	},
	'workflows.get': {
		method: 'GET',
		path: '/workflows/{workflowId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one workflow.',
	},
	'workflows.update': {
		method: 'PATCH',
		path: '/workflows/{workflowId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the memory limit of a workflow, or the group it runs as, which decides what its runs can reach. null clears a value. A new group counts at once when the workflow has no published release, otherwise once this version is published. You have to belong to the group.',
		tells: ['data'],
	},
	'workflows.addTrigger': {
		method: 'POST',
		path: '/workflows/{workflowId}/triggers',
		query: [],
		riskLevel: 'write',
		description:
			'Add a schedule or a webhook trigger to a workflow. It starts disabled: someone turns it on in Retool. A workflow has one webhook trigger at most.',
		tells: ['data'],
	},
	'workflows.delete': {
		method: 'DELETE',
		path: '/workflows/{workflowId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a workflow and the results of its runs for good. It does not go to the Trash.',
		empty: true,
	},
	'workflows.getRun': {
		method: 'GET',
		path: '/workflow_run/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read the status of one workflow run and the tasks people have in it.',
	},
	'userTasks.list': {
		method: 'GET',
		path: '/user_tasks',
		query: [
			'assigned_to_users',
			'statuses',
			'workflow_ids',
			'limit',
			'next_token',
			'starting_after',
			'ending_before',
		],
		riskLevel: 'read',
		description:
			'List tasks that workflows wait for people to do. Pass next_token of the reply for the next part, with the same limit. Without limit it returns the first part.',
		lists: 'csv',
	},
	'userTasks.submit': {
		method: 'PATCH',
		path: '/user_tasks/{taskId}/submit',
		query: [],
		riskLevel: 'destructive',
		description:
			'Complete a task in the name of a user. The workflow goes on with the output you give.',
		tells: ['data'],
	},
	'userTasks.cancel': {
		method: 'PATCH',
		path: '/user_tasks/{taskId}/cancel',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cancel a task in the name of a user. Nobody can complete it any more.',
		tells: ['data'],
	},
	'userTasks.reassign': {
		method: 'PATCH',
		path: '/user_tasks/{taskId}/reassign',
		query: [],
		riskLevel: 'destructive',
		description: 'Give a task to other people or groups.',
		tells: ['data'],
	},
	'sourceControl.testConnection': {
		method: 'GET',
		path: '/source_control/test_connection',
		query: [],
		riskLevel: 'read',
		description:
			'Check whether Retool can reach the Git provider. data.success has the answer.',
	},
	'sourceControl.getSettings': {
		method: 'GET',
		path: '/source_control/settings',
		query: [],
		riskLevel: 'read',
		description: 'Read the source control settings.',
	},
	'sourceControl.replaceSettings': {
		method: 'PUT',
		path: '/source_control/settings',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace all source control settings. Read sourceControl.getSettings first and give every one back: Retool overwrites what is there, and sets what is missing to its default, which can let it delete branches by itself. All six switches are asked for.',
		tells: ['data'],
	},
	'sourceControl.testDeploy': {
		method: 'POST',
		path: '/source_control/test_deploy',
		query: [],
		riskLevel: 'read',
		description:
			'Try a commit without making permanent changes, to see whether it can be deployed. data has the answer.',
	},
	'sourceControl.deploy': {
		method: 'POST',
		path: '/source_control/deploy',
		query: [],
		riskLevel: 'destructive',
		description:
			'Deploy the latest changes from Git to this Retool instance. Users get the new apps. It runs in the background: sourceControl.getDeployment shows the outcome. When the reply has no ID, take the newest of sourceControl.listDeployments, and do not deploy again.',
		tells: ['data'],
	},
	'sourceControl.listDeployments': {
		method: 'GET',
		path: '/source_control/deployments',
		query: [],
		riskLevel: 'read',
		description: 'List deployments with their status, newest first.',
	},
	'sourceControl.getDeployment': {
		method: 'GET',
		path: '/source_control/deployment/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read the status of one deployment. PARTIAL_SUCCESS means that some apps failed.',
	},
	'sourceControl.createBranch': {
		method: 'POST',
		path: '/source_control/branches',
		query: [],
		riskLevel: 'write',
		description:
			'Create a Retool branch, empty or with one app, query, workflow or agent.',
		tells: ['data'],
	},
	'sourceControl.resetBranch': {
		method: 'POST',
		path: '/source_control/branches/reset',
		query: [],
		riskLevel: 'destructive',
		description:
			'Throw away the changes that are only on a Retool app branch, and load the branch from Git again.',
		tells: ['data'],
	},
	'releases.list': {
		method: 'GET',
		path: '/source_control/releases/{elementUuid}',
		query: ['elementType'],
		riskLevel: 'read',
		description: 'List the releases of one app or workflow.',
	},
	'releases.create': {
		method: 'POST',
		path: '/source_control/releases/{elementUuid}',
		query: ['elementType'],
		riskLevel: 'destructive',
		description:
			'Create a release of an app or workflow. It pushes a branch to Git, or for a new kind of app a tag. It does not change the version people use.',
		tells: ['data'],
	},
	'manifests.list': {
		method: 'GET',
		path: '/source_control/manifests',
		query: [],
		riskLevel: 'read',
		description:
			'List the release manifests in the Git repository. A manifest says which release of each app an instance uses.',
	},
	'manifests.get': {
		method: 'GET',
		path: '/source_control/manifests/{manifestName}',
		query: [],
		riskLevel: 'read',
		description: 'Read one release manifest.',
	},
	'manifests.replace': {
		method: 'PUT',
		path: '/source_control/manifests/{manifestName}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Push a branch to Git that creates a release manifest or replaces all of it: an app or workflow you do not name is no longer in it. Read manifests.get first. It counts after someone merges the branch.',
		tells: ['data'],
	},
	'manifests.setRelease': {
		method: 'PUT',
		path: '/source_control/manifests/{manifestName}/{elementUuid}',
		query: ['elementType'],
		riskLevel: 'destructive',
		description:
			'Push a branch to Git that sets the release of one app or workflow in a manifest. It counts after someone merges the branch.',
		tells: ['data'],
	},
	'manifests.removeElement': {
		method: 'POST',
		path: '/source_control/manifests/{manifestName}/{elementUuid}/delete',
		query: ['elementType'],
		riskLevel: 'destructive',
		description:
			'Push a branch to Git that takes one app or workflow out of a manifest.',
		tells: ['data'],
	},
	'manifests.delete': {
		method: 'POST',
		path: '/source_control/manifests/{manifestName}/delete',
		query: [],
		riskLevel: 'destructive',
		description: 'Push a branch to Git that deletes a release manifest.',
		tells: ['data'],
	},
	'themes.list': {
		method: 'GET',
		path: '/app_themes',
		query: [],
		riskLevel: 'read',
		description: 'List app themes.',
	},
	'themes.get': {
		method: 'GET',
		path: '/app_themes/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one app theme.',
	},
	'themes.delete': {
		method: 'DELETE',
		path: '/app_themes/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an app theme. Retool does not say what apps that use it look like afterwards.',
		empty: true,
	},
	'usage.listOrganizations': {
		method: 'GET',
		path: '/usage/organizations',
		query: [],
		riskLevel: 'read',
		description:
			'List the organizations whose usage this token can read. A self-hosted Retool needs USAGE_API_TOKEN set for this.',
		lists: 'csv',
	},
	'usage.getSummary': {
		method: 'GET',
		path: '/usage',
		query: ['org_ids', 'start_date', 'end_date'],
		riskLevel: 'read',
		description:
			'Read saves, views and active users of a period, and their growth. A self-hosted Retool needs USAGE_API_TOKEN set for this.',
		lists: 'csv',
	},
	'usage.listApps': {
		method: 'GET',
		path: '/usage/app_summary',
		query: ['org_ids', 'start_date', 'end_date'],
		riskLevel: 'read',
		description:
			'List how often each app was viewed and saved in a period, with the number of editors and viewers. A self-hosted Retool needs USAGE_API_TOKEN set for this.',
		lists: 'csv',
	},
	'usage.getApp': {
		method: 'GET',
		path: '/usage/app_details',
		query: [
			'org_ids',
			'start_date',
			'end_date',
			'app_name',
			'limit',
			'next_token',
		],
		riskLevel: 'read',
		description:
			'Read the views and saves of one app in a period, by user. A self-hosted Retool needs USAGE_API_TOKEN set for this. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
		lists: 'csv',
	},
	'usage.listUsers': {
		method: 'GET',
		path: '/usage/user_summary',
		query: ['org_ids', 'start_date', 'end_date'],
		riskLevel: 'read',
		description:
			'List what each user viewed and edited in a period, with email and last activity. A self-hosted Retool needs USAGE_API_TOKEN set for this.',
		lists: 'csv',
	},
	'usage.getUser': {
		method: 'GET',
		path: '/usage/user_details',
		query: ['org_ids', 'start_date', 'end_date', 'email'],
		riskLevel: 'read',
		description:
			'Read which apps one user viewed and saved in a period. A self-hosted Retool needs USAGE_API_TOKEN set for this.',
		lists: 'csv',
	},
	'usage.listAiTokens': {
		method: 'GET',
		path: '/usage/ai_tokens/byok',
		query: ['org_ids', 'start_date', 'end_date', 'limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List the AI tokens used per day with your own provider keys, by model and user. A self-hosted Retool needs USAGE_API_TOKEN set for this. Pass next_token of the reply for the next part, with the same limit. Without limit it returns 50.',
		lists: 'csv',
	},
	'usage.listAiCredits': {
		method: 'GET',
		path: '/usage/ai_credits',
		query: ['org_ids', 'start_date', 'end_date', 'limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List the Retool AI credits used per day, by model and user. A self-hosted Retool needs USAGE_API_TOKEN set for this. Pass next_token of the reply for the next part, with the same limit. Without limit it returns 50.',
		lists: 'csv',
	},
	'organization.getSettings': {
		method: 'GET',
		path: '/organization/',
		query: [],
		riskLevel: 'read',
		description: 'Read the advanced settings of the organization.',
	},
	'organization.updateSettings': {
		method: 'PATCH',
		path: '/organization/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change settings for everyone in the organization, such as whether two-factor sign-in is required. Fields you leave out stay.',
		patch: true,
		tells: ['data'],
	},
	'organization.logoutEveryone': {
		method: 'POST',
		path: '/organization/invalidate_sessions/',
		query: [],
		riskLevel: 'destructive',
		description:
			'End every session of every user, yours included. Everyone has to sign in again.',
		empty: true,
	},
	'organization.getIpAllowlist': {
		method: 'GET',
		path: '/info/ip_allowlist',
		query: [],
		riskLevel: 'read',
		description:
			'Read the addresses that Retool Cloud connects from, by region, for a firewall.',
	},
	'dataSecurity.listPolicies': {
		method: 'GET',
		path: '/data_security_policies',
		query: ['limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List data security policies with status and groups. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
	},
	'dataSecurity.getPolicy': {
		method: 'GET',
		path: '/data_security_policies/{policyId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one data security policy.',
	},
	'dataSecurity.listPolicyUsers': {
		method: 'GET',
		path: '/data_security_policies/{policyId}/users',
		query: ['limit', 'next_token'],
		riskLevel: 'read',
		description:
			'List the users a policy applies to. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them.',
	},
} as const satisfies Record<string, Route>;
