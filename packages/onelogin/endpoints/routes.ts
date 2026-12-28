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
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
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
	/** A finished change answers with at least one of these fields, by path. */
	tells?: readonly string[];
	/** What a finished change answers: a field by its path, and the pattern of its value. One is enough. */
	says?: Readonly<Record<string, string>>;
	/** What a refusal looks like in a reply that seems fine, by path and value, and what it means. */
	fails?: Readonly<{ when: Readonly<Record<string, string>>; say: string }>;
	/** The list a finished delete answers with, empty or not, by path. */
	emptied?: string;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** Fields of the body that hold a file. The body goes out as a multipart form. */
	files?: readonly string[];
	/** The body goes out as application/x-www-form-urlencoded. Lists are joined by commas. */
	urlencoded?: true;
	/** The page a list is on comes in the headers. They go into the reply, beside the items. */
	paged?: true;
	/** The scopes that allow it, one of them is enough. From the page of the call. */
	scopes: string;
	/** Checks a code. A 401 can be a wrong one, so it is never sent again. This call makes a new one. */
	code?: string;
	/** The reply repeats the list of IDs that was sent, also an empty one. */
	sameIds?: true;
	/** The input field with filters by custom attribute. Each goes out as custom_attributes.<name>. */
	attributes?: string;
	/** The reply is a file. */
	binary?: true;
	/** The name of that file when the vendor gives none. */
	filename?: string;
};

export const routes = {
	'users.list': {
		method: 'GET',
		path: '/api/2/users',
		query: [
			'email',
			'firstname',
			'lastname',
			'username',
			'samaccountname',
			'external_id',
			'directory_id',
			'app_id',
			'user_ids',
			'created_since',
			'created_until',
			'updated_since',
			'updated_until',
			'last_login_since',
			'last_login_until',
			'fields',
			'limit',
			'page',
			'cursor',
		],
		riskLevel: 'read',
		description:
			'List people, or find them by email, name, app or your own ID. A * stands for any text, such as *@example.com. updated_since gives only those who changed.',
		csv: ['user_ids', 'fields'],
		paged: true,
		scopes: 'Read Users, Manage Users, Read All or Manage All',
		attributes: 'custom_attribute',
	},
	'users.get': {
		method: 'GET',
		path: '/api/2/users/{user_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one person with status, group, roles and custom attributes. status 1 is active, 2 suspended, 3 locked, 7 waits for a password.',
		scopes: 'Read Users, Manage Users, Read All or Manage All',
	},
	'users.create': {
		method: 'POST',
		path: '/api/2/users',
		query: ['mappings'],
		riskLevel: 'destructive',
		description:
			'Create a person. OneLogin sends no invitation: users.sendInvite does that, and until they set a password they cannot sign in. Mappings can give them roles, and roles give access to apps.',
		scopes: 'Manage Users or Manage All',
		tells: ['id'],
	},
	'users.update': {
		method: 'PUT',
		path: '/api/2/users/{user_id}',
		query: ['mappings'],
		riskLevel: 'destructive',
		description:
			'Change a person. Fields you leave out stay. Mappings run on every change, so even a new department can give or take roles and with them access to apps. status 2 suspends them, and an app with provisioning can suspend or delete their account there too. A new email address can hand the account over: password resets most likely go there, so make sure that the mailbox is theirs. For roles use users.addRoles and users.removeRoles. Passwords are not taken here: users.sendInvite lets the person set one.',
		scopes: 'Manage Users or Manage All',
		tells: ['id'],
	},
	'users.delete': {
		method: 'DELETE',
		path: '/api/2/users/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a person. They can no longer sign in to any app through OneLogin. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say. It cannot be undone.',
		empty: true,
		scopes: 'Manage Users or Manage All',
	},
	'users.unlock': {
		method: 'POST',
		path: '/api/2/users/{user_id}/unlock',
		query: [],
		riskLevel: 'destructive',
		description: 'Unlock a person who was locked out.',
		says: { message: 'user unlocked' },
		scopes: 'Manage All',
	},
	'users.lock': {
		method: 'PUT',
		path: '/api/1/users/{user_id}/lock_user',
		query: [],
		riskLevel: 'destructive',
		description:
			'Lock a person out for some minutes. 0 locks them for as long as their policy says, or until someone unlocks them when they have no policy.',
		says: { 'status.error': 'false' },
		scopes: 'Manage All',
	},
	'users.logOut': {
		method: 'PUT',
		path: '/api/1/users/{user_id}/logout',
		query: [],
		riskLevel: 'destructive',
		description:
			'End the OneLogin session of a person. Apps they opened before stay open.',
		says: { 'status.error': 'false' },
		scopes: 'Manage Users or Manage All',
	},
	'users.logOutMany': {
		method: 'POST',
		path: '/api/2/users/bulk_logout',
		query: [],
		riskLevel: 'destructive',
		description:
			'End the OneLogin sessions of many people at once. role_id, group_id and status narrow it down together. all true logs out everybody in the account and takes no filter.',
		says: { message: '\\d+ users? logged out|no matching users found' },
		scopes: 'Manage Users or Manage All',
	},
	'users.setState': {
		method: 'PUT',
		path: '/api/1/users/{user_id}/set_state',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the approval of a person: 0 unapproved, 1 approved, 2 rejected, 3 unlicensed. Only this call takes a person out of 3.',
		says: { 'status.error': 'false' },
		scopes: 'Manage All',
	},
	'users.addRoles': {
		method: 'PUT',
		path: '/api/1/users/{user_id}/add_roles',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give a person roles. They get access to every app of these roles at once.',
		says: { 'status.error': 'false' },
		scopes: 'Manage Users or Manage All',
	},
	'users.removeRoles': {
		method: 'PUT',
		path: '/api/1/users/{user_id}/remove_roles',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take roles from a person, and with them the access to their apps. Roles that came from a mapping or from provisioning stay. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say.',
		says: { 'status.error': 'false' },
		scopes: 'Manage All',
	},
	'users.sendInvite': {
		method: 'POST',
		path: '/api/1/invites/send_invite_link',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email a person a link to set their password. The address has to be written with the same capital letters as in OneLogin. personal_email sends it somewhere else: whoever reads that mailbox can take over the account, so make sure that it is theirs.',
		says: { 'status.error': 'false' },
		scopes: 'Manage All',
	},
	'users.listApps': {
		method: 'GET',
		path: '/api/2/users/{user_id}/apps',
		query: ['ignore_visibility'],
		riskLevel: 'read',
		description:
			'List the apps a person can open. ignore_visibility true adds the ones that are hidden in the portal.',
		scopes: 'Read Users, Manage Users, Read All or Manage All',
	},
	'users.listPrivileges': {
		method: 'GET',
		path: '/api/2/users/{user_id}/privileges',
		query: [],
		riskLevel: 'read',
		description:
			'List the admin privileges given to a person directly. This needs the Delegated Administration feature.',
		scopes: 'Read Users, Manage Users, Read All or Manage All',
	},
	'users.listEffectivePrivileges': {
		method: 'GET',
		path: '/api/2/users/{user_id}/delegated_privileges',
		query: [],
		riskLevel: 'read',
		description:
			'List all admin privileges of a person, also the ones that come from roles. This needs the Delegated Administration feature.',
		scopes: 'Read Users, Manage Users, Read All or Manage All',
	},
	'users.listCustomAttributes': {
		method: 'GET',
		path: '/api/2/users/custom_attributes',
		query: [],
		riskLevel: 'read',
		description:
			'List the custom attributes a person can have. The values are in users.get.',
		scopes: 'Read Users, Manage Users, Read All or Manage All',
	},
	'users.getCustomAttribute': {
		method: 'GET',
		path: '/api/2/users/custom_attributes/{attribute_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one custom attribute definition.',
		scopes: 'Read Users, Manage Users, Read All or Manage All',
	},
	'users.createCustomAttribute': {
		method: 'POST',
		path: '/api/2/users/custom_attributes',
		query: [],
		riskLevel: 'write',
		description:
			'Add a custom attribute, so that people can have a value for it.',
		scopes: 'Manage Users or Manage All',
		tells: ['id'],
	},
	'users.updateCustomAttribute': {
		method: 'PUT',
		path: '/api/2/users/custom_attributes/{attribute_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Rename a custom attribute. Mappings and app parameters use the shortname, so changing that can break them.',
		scopes: 'Manage Users or Manage All',
		tells: ['id'],
	},
	'users.deleteCustomAttribute': {
		method: 'DELETE',
		path: '/api/2/users/custom_attributes/{attribute_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a custom attribute with the values of everybody. It cannot be undone.',
		empty: true,
		scopes: 'Manage Users or Manage All',
	},
	'groups.list': {
		method: 'GET',
		path: '/api/2/groups',
		query: ['name', 'policy_id', 'limit', 'page', 'cursor'],
		riskLevel: 'read',
		description:
			'List the groups. A group decides which security policy its members have.',
		paged: true,
		scopes: 'Read All or Manage All',
	},
	'groups.get': {
		method: 'GET',
		path: '/api/2/groups/{group_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one group with its policy, members and admins.',
		scopes: 'Read All or Manage All',
	},
	'groups.create': {
		method: 'POST',
		path: '/api/2/groups',
		query: [],
		riskLevel: 'write',
		description:
			'Create a group without members. users.update puts people into it with group_id.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'groups.update': {
		method: 'PUT',
		path: '/api/2/groups/{group_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Rename a group or give it another security policy, which counts for all members at once. Fields you leave out stay.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/api/2/groups/{group_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a group. The members stay, but lose the policy of the group. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'roles.list': {
		method: 'GET',
		path: '/api/2/roles',
		query: ['name', 'app_id', 'app_name', 'fields', 'limit', 'page', 'cursor'],
		riskLevel: 'read',
		description: 'List the roles. A role gives its members access to its apps.',
		csv: ['fields'],
		paged: true,
		scopes: 'Read Users, Read All or Manage All',
	},
	'roles.get': {
		method: 'GET',
		path: '/api/2/roles/{role_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one role. Its apps, users and admins have calls of their own.',
		scopes: 'Read Users, Read All or Manage All',
	},
	'roles.create': {
		method: 'POST',
		path: '/api/2/roles',
		query: [],
		riskLevel: 'destructive',
		description: 'Create a role. Its users get access to its apps at once.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'roles.rename': {
		method: 'PUT',
		path: '/api/2/roles/{role_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Rename a role. Mappings of other tools that go by the name can stop working.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'roles.delete': {
		method: 'DELETE',
		path: '/api/2/roles/{role_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a role. Its members lose the access it gave them. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'roles.listApps': {
		method: 'GET',
		path: '/api/2/roles/{role_id}/apps',
		query: ['assigned', 'limit', 'page', 'cursor'],
		riskLevel: 'read',
		description:
			'List the apps of a role. assigned false lists the ones it does not have.',
		paged: true,
		scopes: 'Read Users, Read All or Manage All',
	},
	'roles.setApps': {
		method: 'PUT',
		path: '/api/2/roles/{role_id}/apps',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the apps of a role with this list. Apps that are not in it are taken from all members. Read roles.listApps first and send the whole list. An empty list takes all of them away. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say.',
		sameIds: true,
		scopes: 'Manage All',
		tells: ['id'],
	},
	'roles.listUsers': {
		method: 'GET',
		path: '/api/2/roles/{role_id}/users',
		query: ['name', 'include_unassigned', 'limit', 'page', 'cursor'],
		riskLevel: 'read',
		description:
			'List the members of a role. include_unassigned true adds everybody else, with assigned false.',
		paged: true,
		scopes: 'Read Users, Read All or Manage All',
	},
	'roles.addUsers': {
		method: 'POST',
		path: '/api/2/roles/{role_id}/users',
		query: [],
		riskLevel: 'destructive',
		description: 'Add people to a role. They get access to its apps at once.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'roles.removeUsers': {
		method: 'DELETE',
		path: '/api/2/roles/{role_id}/users',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take people out of a role, and with it the access to its apps. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say.',
		empty: true,
		scopes: 'Manage All',
	},
	'roles.listAdmins': {
		method: 'GET',
		path: '/api/2/roles/{role_id}/admins',
		query: ['name', 'include_unassigned', 'limit', 'page', 'cursor'],
		riskLevel: 'read',
		description: 'List the people who may manage a role.',
		paged: true,
		scopes: 'Read Users, Read All or Manage All',
	},
	'roles.addAdmins': {
		method: 'POST',
		path: '/api/2/roles/{role_id}/admins',
		query: [],
		riskLevel: 'destructive',
		description:
			'Let people manage a role: they can add and remove its members.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'roles.removeAdmins': {
		method: 'DELETE',
		path: '/api/2/roles/{role_id}/admins',
		query: [],
		riskLevel: 'destructive',
		description: 'Take the right to manage a role from people.',
		empty: true,
		scopes: 'Manage All',
	},
	'apps.list': {
		method: 'GET',
		path: '/api/2/apps',
		query: ['name', 'connector_id', 'auth_method', 'limit', 'page', 'cursor'],
		riskLevel: 'read',
		description:
			'List the apps of the account. A name can hold *, such as workday*. auth_method: 0 password, 1 OpenID, 2 SAML, 3 API, 4 Google, 6 forms, 7 WS-Fed, 8 OpenID Connect.',
		hide: ['*.sso.client_secret'],
		paged: true,
		scopes: 'Read All or Manage All',
	},
	'apps.get': {
		method: 'GET',
		path: '/api/2/apps/{app_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one app with its sign-in settings, roles and parameters. A client secret is not shown.',
		hide: ['sso.client_secret'],
		scopes: 'Read All or Manage All',
	},
	'apps.create': {
		method: 'POST',
		path: '/api/2/apps',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an app from a connector of connectors.list. Nobody can open it before a role has it. An OpenID Connect app comes back with its client secret, which apps.get does not show again.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'apps.update': {
		method: 'PUT',
		path: '/api/2/apps/{app_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an app. Fields you leave out stay. A wrong redirect address or sign-in setting stops everybody from opening it. A new name under parameters adds a parameter.',
		hide: ['sso.client_secret'],
		scopes: 'Manage All',
		tells: ['id'],
	},
	'apps.delete': {
		method: 'DELETE',
		path: '/api/2/apps/{app_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an app. Nobody can open it through OneLogin any more, and its settings are gone. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'apps.deleteParameter': {
		method: 'DELETE',
		path: '/api/2/apps/{app_id}/parameters/{param_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a parameter that was added to an app. Its value is no longer sent when people sign in. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'apps.listUsers': {
		method: 'GET',
		path: '/api/2/apps/{app_id}/users',
		query: ['limit', 'page', 'cursor'],
		riskLevel: 'read',
		description: 'List the people who can open an app.',
		paged: true,
		scopes: 'Read All or Manage All',
	},
	'connectors.list': {
		method: 'GET',
		path: '/api/2/connectors',
		query: ['name', 'auth_method', 'limit', 'page', 'cursor'],
		riskLevel: 'read',
		description:
			'List the connectors in the catalog of OneLogin, which apps are made from. A name can hold *.',
		paged: true,
		scopes: 'Manage All',
	},
	'appRules.list': {
		method: 'GET',
		path: '/api/2/apps/{app_id}/rules',
		query: ['enabled', 'has_condition_type', 'has_condition'],
		riskLevel: 'read',
		description:
			'List the rules of an app, which set roles, groups or values for its users. Only the ones that are on come back: enabled false lists the ones that are off.',
		scopes: 'Manage All',
	},
	'appRules.get': {
		method: 'GET',
		path: '/api/2/apps/{app_id}/rules/{rule_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read an app rule with its conditions and actions.',
		scopes: 'Manage All',
	},
	'appRules.create': {
		method: 'POST',
		path: '/api/2/apps/{app_id}/rules',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create an app rule. appRules.listConditions and appRules.listActions show what it can look at and do. Rules only run when a person changes or when somebody reapplies the mappings in OneLogin, not at once.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'appRules.update': {
		method: 'PUT',
		path: '/api/2/apps/{app_id}/rules/{rule_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace an app rule. OneLogin needs all of it each time, so read it right before and send it back whole: what somebody else changed since then is overwritten. Rules only run when a person changes or when somebody reapplies the mappings in OneLogin, not at once.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'appRules.delete': {
		method: 'DELETE',
		path: '/api/2/apps/{app_id}/rules/{rule_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an app rule. People can lose what it gave them: the reference does not say. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'appRules.sort': {
		method: 'PUT',
		path: '/api/2/apps/{app_id}/rules/sort',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the order in which they run. Send the IDs of all of them, or OneLogin refuses it.',
		scopes: 'Manage All',
	},
	'appRules.listConditions': {
		method: 'GET',
		path: '/api/2/apps/{app_id}/rules/conditions',
		query: [],
		riskLevel: 'read',
		description: 'List what a condition can look at.',
		scopes: 'Manage All',
	},
	'appRules.listOperators': {
		method: 'GET',
		path: '/api/2/apps/{app_id}/rules/conditions/{source}/operators',
		query: [],
		riskLevel: 'read',
		description: 'List the operators for something a condition can look at.',
		scopes: 'Manage All',
	},
	'appRules.listConditionValues': {
		method: 'GET',
		path: '/api/2/apps/{app_id}/rules/conditions/{source}/values',
		query: [],
		riskLevel: 'read',
		description:
			'List the values for something a condition can look at. Empty when any text will do.',
		scopes: 'Manage All',
	},
	'appRules.listActions': {
		method: 'GET',
		path: '/api/2/apps/{app_id}/rules/actions',
		query: [],
		riskLevel: 'read',
		description: 'List what an action can do.',
		scopes: 'Manage All',
	},
	'appRules.listActionValues': {
		method: 'GET',
		path: '/api/2/apps/{app_id}/rules/actions/{action}/values',
		query: [],
		riskLevel: 'read',
		description: 'List the values an action can set.',
		scopes: 'Manage All',
	},
	'mappings.list': {
		method: 'GET',
		path: '/api/2/mappings',
		query: ['enabled', 'has_condition_type', 'has_condition'],
		riskLevel: 'read',
		description:
			'List the user mappings, which set role, group or status of people by their attributes. Only the ones that are on come back: enabled false lists the ones that are off.',
		scopes: 'Manage All',
	},
	'mappings.get': {
		method: 'GET',
		path: '/api/2/mappings/{mapping_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read a user mapping with its conditions and actions.',
		scopes: 'Manage All',
	},
	'mappings.create': {
		method: 'POST',
		path: '/api/2/mappings',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a user mapping. mappings.listConditions and mappings.listActions show what it can look at and do. It can give or take roles, change the group and, with set_status, suspend everybody it fits, admins too. A new one does nothing at once. A mapping runs when a person is created or changed, or when somebody chooses Reapply Mappings in OneLogin, even weeks later. Create it with enabled false, check some people with mappings.test, then switch it on. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'mappings.update': {
		method: 'PUT',
		path: '/api/2/mappings/{mapping_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a user mapping. OneLogin needs all of it each time, so read it right before and send it back whole: what somebody else changed since then is overwritten. It can give or take roles, change the group and, with set_status, suspend everybody it fits, admins too. A mapping runs when a person is created or changed, or when somebody chooses Reapply Mappings in OneLogin, even weeks later. Do not switch off one that is on to test a change: people can lose what it gave them, and OneLogin does not document when. Test a copy that is off with mappings.test, then update this one. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'mappings.delete': {
		method: 'DELETE',
		path: '/api/2/mappings/{mapping_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a user mapping. People can lose what it gave them: the reference does not say. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'mappings.sort': {
		method: 'PUT',
		path: '/api/2/mappings/sort',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the order in which they run. Send the IDs of all of them, or OneLogin refuses it.',
		scopes: 'Manage All',
	},
	'mappings.listConditions': {
		method: 'GET',
		path: '/api/2/mappings/conditions',
		query: [],
		riskLevel: 'read',
		description: 'List what a condition can look at.',
		scopes: 'Manage All',
	},
	'mappings.listOperators': {
		method: 'GET',
		path: '/api/2/mappings/conditions/{source}/operators',
		query: [],
		riskLevel: 'read',
		description: 'List the operators for something a condition can look at.',
		scopes: 'Manage All',
	},
	'mappings.listConditionValues': {
		method: 'GET',
		path: '/api/2/mappings/conditions/{source}/values',
		query: [],
		riskLevel: 'read',
		description:
			'List the values for something a condition can look at. Empty when any text will do.',
		scopes: 'Manage All',
	},
	'mappings.listActions': {
		method: 'GET',
		path: '/api/2/mappings/actions',
		query: [],
		riskLevel: 'read',
		description: 'List what an action can do.',
		scopes: 'Manage All',
	},
	'mappings.listActionValues': {
		method: 'GET',
		path: '/api/2/mappings/actions/{action}/values',
		query: [],
		riskLevel: 'read',
		description: 'List the values an action can set.',
		scopes: 'Manage All',
	},
	'mappings.test': {
		method: 'POST',
		path: '/api/2/mappings/{mapping_id}/dryrun',
		query: [],
		riskLevel: 'read',
		description:
			'Check for some people whether a saved mapping would apply to them, also one that is off. Nothing is changed.',
		scopes: 'Manage All',
	},
	'policies.list': {
		method: 'GET',
		path: '/api/2/policies',
		query: ['kind', 'name', 'limit', 'page'],
		riskLevel: 'read',
		description:
			'List the security policies, in short. policies.get shows the settings.',
		scopes: 'Read All or Manage All',
	},
	'policies.get': {
		method: 'GET',
		path: '/api/2/policies/{policy_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one security policy with its settings. Settings of the other kind are missing, which does not mean that they are off.',
		scopes: 'Read All or Manage All',
	},
	'policies.create': {
		method: 'POST',
		path: '/api/2/policies',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a security policy. It counts for nobody before a person, a group or an app gets it. These take the second factor away from everybody who has the policy: otp_auth_enabled false, an empty authentication_factor_ids, and ip_addresses, where nobody is asked for one. password_redirect_url sends people to that address to type a new password. This needs the Custom Security Policies feature.',
		tells: ['data.0.id'],
		scopes: 'Manage All',
	},
	'policies.update': {
		method: 'PUT',
		path: '/api/2/policies/{policy_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a security policy for everybody who has it, at once. Fields you leave out stay, but a list you send replaces the saved one. An IP restriction or a factor nobody has can lock people out, so check it first. These take the second factor away from everybody who has the policy: otp_auth_enabled false, an empty authentication_factor_ids, and ip_addresses, where nobody is asked for one. password_redirect_url sends people to that address to type a new password.',
		tells: ['data.0.id'],
		scopes: 'Manage All',
	},
	'policies.setDefault': {
		method: 'PUT',
		path: '/api/2/policies/{policy_id}/set_default',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a user policy the default. It counts at once for everybody without a policy of their own, so a strict one can lock them out, and one without a second factor leaves them with the password alone. Read it first with policies.get.',
		tells: ['data.0.id'],
		scopes: 'Manage All',
	},
	'policies.delete': {
		method: 'DELETE',
		path: '/api/2/policies/{policy_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a security policy. People, groups and apps that had it fall back to the default one. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'mfa.listFactors': {
		method: 'GET',
		path: '/api/2/authentication_factors',
		query: [],
		riskLevel: 'read',
		description:
			'List the kinds of second factor that are set up for the account. Their IDs go into a policy.',
		scopes: 'Read All or Manage All',
	},
	'mfa.listAvailable': {
		method: 'GET',
		path: '/api/2/mfa/users/{user_id}/factors',
		query: [],
		riskLevel: 'read',
		description: 'List the factors a person can still enrol in.',
		scopes: 'Manage All',
	},
	'mfa.listDevices': {
		method: 'GET',
		path: '/api/2/mfa/users/{user_id}/devices',
		query: [],
		riskLevel: 'read',
		description: 'List the factors a person has enrolled in.',
		hide: ['*.factor_data', 'factor_data'],
		scopes: 'Manage Users or Manage All',
	},
	'mfa.enroll': {
		method: 'POST',
		path: '/api/2/mfa/users/{user_id}/registrations',
		query: [],
		riskLevel: 'destructive',
		description:
			'Enrol a person in a factor that gets its code by text message or email. OneLogin sends it, and mfa.confirmEnrollment takes it. Give expires_in 900, because that call can wait for an approval. An authenticator app, OneLogin Protect and a phone call need mfa.enrollAndShow. verified true skips the check that the phone or mailbox is really theirs.',
		hide: ['*.factor_data', 'factor_data'],
		tells: ['id'],
		scopes: 'Manage All',
	},
	'mfa.enrollAndShow': {
		method: 'POST',
		path: '/api/2/mfa/users/{user_id}/registrations',
		query: [],
		riskLevel: 'destructive',
		description:
			'Enrol a person in an authenticator app, OneLogin Protect or a phone call, and show what they need to finish it in factor_data: the address behind the QR code, or the number to type into the phone. Whoever has it can set up the factor in their place, so give it to this person only. mfa.getEnrollment shows when they are done. An authenticator app also needs its first code in mfa.confirmEnrollment.',
		tells: ['id'],
		scopes: 'Manage All',
	},
	'mfa.confirmEnrollment': {
		method: 'PUT',
		path: '/api/2/mfa/users/{user_id}/registrations/{registration_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Finish an enrolment with the code the person got. The factor works from then on. A code is good for 2 minutes unless mfa.enroll said more in expires_in.',
		tells: ['id'],
		code: 'mfa.enroll',
		hide: ['*.factor_data', 'factor_data'],
		scopes: 'Manage All',
	},
	'mfa.getEnrollment': {
		method: 'GET',
		path: '/api/2/mfa/users/{user_id}/registrations/{registration_id}',
		query: [],
		riskLevel: 'read',
		description:
			'See whether a person has confirmed an enrolment by phone call or app. The status goes from pending to accepted.',
		hide: ['*.factor_data', 'factor_data'],
		scopes: 'Manage All',
	},
	'mfa.removeDevice': {
		method: 'DELETE',
		path: '/api/2/mfa/users/{user_id}/devices/{device_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a factor from a person. Without another one they may sign in with the password alone or have to enrol again, as their policy says. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'mfa.sendChallenge': {
		method: 'POST',
		path: '/api/2/mfa/users/{user_id}/verifications',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask a person to prove who they are: OneLogin sends a code or a prompt to their device. A phone call asks them to type a number that is not shown here, so take another device.',
		hide: ['*.factor_data', 'factor_data'],
		tells: ['id'],
		scopes: 'Manage All',
	},
	'mfa.checkCode': {
		method: 'PUT',
		path: '/api/2/mfa/users/{user_id}/verifications/{challenge_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Check the code a person read out after mfa.sendChallenge. A wrong one is refused.',
		code: 'mfa.sendChallenge',
		says: { 'status.error': 'false' },
		scopes: 'Manage All',
	},
	'mfa.getChallenge': {
		method: 'GET',
		path: '/api/2/mfa/users/{user_id}/verifications/{challenge_id}',
		query: [],
		riskLevel: 'read',
		description:
			'See whether a person has answered a prompt or call after mfa.sendChallenge.',
		hide: ['*.factor_data', 'factor_data'],
		scopes: 'Manage All',
	},
	'hardwareTokens.list': {
		method: 'GET',
		path: '/api/2/oath_tokens',
		query: ['limit', 'page', 'cursor'],
		riskLevel: 'read',
		description:
			'List the hardware tokens of the account. Their seeds are never shown.',
		hide: ['*.seed'],
		paged: true,
		scopes: 'Manage Users or Manage All',
	},
	'hardwareTokens.get': {
		method: 'GET',
		path: '/api/2/oath_tokens/{token_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one hardware token.',
		hide: ['seed'],
		scopes: 'Manage All',
	},
	'hardwareTokens.delete': {
		method: 'DELETE',
		path: '/api/2/oath_tokens/{token_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a hardware token. A person who uses it can no longer sign in with it. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'events.list': {
		method: 'GET',
		path: '/api/2/events',
		query: [
			'limit',
			'after_cursor',
			'event_type_id',
			'user_id',
			'app_id',
			'role_id',
			'group_id',
			'directory_id',
			'resource_type_id',
			'client_id',
			'actor_system',
			'resolution',
			'since',
			'until',
			'ip',
			'risk_score_min',
			'risk_score_max',
			'search',
		],
		riskLevel: 'read',
		description:
			'Search what happened in the account, newest first: sign-ins, changes, failures. Filter by type, person, app, time, IP address or risk. A window from since to until can span 365 days.',
		csv: ['event_type_id'],
		scopes: 'Read Users, Manage Users, Read All or Manage All',
	},
	'events.get': {
		method: 'GET',
		path: '/api/2/events/{event_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one event.',
		scopes: 'Read Users, Manage Users, Read All or Manage All',
	},
	'events.listTypes': {
		method: 'GET',
		path: '/api/2/events/types',
		query: [],
		riskLevel: 'read',
		description: 'List the kinds of event with their IDs.',
		scopes: 'Read Users, Manage Users, Read All or Manage All',
	},
	'reports.list': {
		method: 'GET',
		path: '/api/2/reports',
		query: ['limit', 'page', 'cursor'],
		riskLevel: 'read',
		description:
			'List the saved reports of the account. All report calls need an API credential that a super user made.',
		paged: true,
		scopes: 'Read Users, Read All or Manage All',
	},
	'reports.run': {
		method: 'POST',
		path: '/api/2/reports/{report_id}/run',
		query: [],
		riskLevel: 'read',
		description:
			'Run a saved report and read its rows. OneLogin stops after 20 seconds: a large report has to go by email with reports.emailResult.',
		scopes: 'Read Users, Read All or Manage All',
	},
	'reports.emailResult': {
		method: 'POST',
		path: '/api/2/reports/{report_id}/run_background',
		query: [],
		riskLevel: 'destructive',
		description:
			'Run a saved report and have OneLogin email the result as a CSV file to one address. It can hold personal data of everybody, so check the address.',
		tells: ['id'],
		mayBeEmpty: true,
		says: {
			message:
				'(?!.*\\b(?:not|error|fail|unable|denied|invalid)).*(?:report|email|sent|queued|success|accepted|started|running).*',
		},
		scopes: 'Manage All',
	},
	'riskRules.list': {
		method: 'GET',
		path: '/api/2/risk/rules',
		query: [],
		riskLevel: 'read',
		description: 'List the rules for the risk score of a sign-in.',
		scopes: 'Read All or Manage All',
	},
	'riskRules.get': {
		method: 'GET',
		path: '/api/2/risk/rules/{risk_rule_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one risk rule.',
		scopes: 'Read All or Manage All',
	},
	'riskRules.create': {
		method: 'POST',
		path: '/api/2/risk/rules',
		query: [],
		riskLevel: 'destructive',
		description:
			'Raise or lower the risk score of sign-ins from some addresses or countries. A high score can make OneLogin ask for a factor or refuse the sign-in. It can take 10 minutes to count.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'riskRules.update': {
		method: 'PUT',
		path: '/api/2/risk/rules/{risk_rule_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a risk rule. Fields you leave out stay, but filters replaces the saved list. It can take 10 minutes to count.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'riskRules.delete': {
		method: 'DELETE',
		path: '/api/2/risk/rules/{risk_rule_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a risk rule. Sign-ins it stopped can work again. It can take 10 minutes to count. It cannot be undone.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'riskRules.getScores': {
		method: 'GET',
		path: '/api/2/risk/scores',
		query: ['after', 'before'],
		riskLevel: 'read',
		description:
			'Count the sign-ins by risk, from minimal to very high. Without dates it covers the last 30 days, and no more than 90 days back.',
		scopes: 'Read All or Manage All',
	},
	'privileges.list': {
		method: 'GET',
		path: '/api/1/privileges',
		query: [],
		riskLevel: 'read',
		description:
			'List the admin privileges that were defined. This needs the Delegated Administration feature.',
		scopes: 'Read All or Manage All',
	},
	'privileges.get': {
		method: 'GET',
		path: '/api/1/privileges/{privilege_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one admin privilege. This needs the Delegated Administration feature.',
		scopes: 'Read All or Manage All',
	},
	'privileges.create': {
		method: 'POST',
		path: '/api/1/privileges',
		query: [],
		riskLevel: 'destructive',
		description:
			'Define an admin privilege. It gives nobody anything before a role or a person gets it. * as action and scope makes a super user of everybody who does. This needs the Delegated Administration feature.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'privileges.update': {
		method: 'PUT',
		path: '/api/1/privileges/{privilege_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace an admin privilege. Everybody who has it gets the new rights at once. * as action and scope makes them super users. This needs the Delegated Administration feature.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'privileges.delete': {
		method: 'DELETE',
		path: '/api/1/privileges/{privilege_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an admin privilege. Everybody who had it loses the rights. It cannot be undone. This needs the Delegated Administration feature.',
		empty: true,
		scopes: 'Manage All',
	},
	'privileges.listRoles': {
		method: 'GET',
		path: '/api/1/privileges/{privilege_id}/roles',
		query: ['after_cursor'],
		riskLevel: 'read',
		description:
			'List the roles that have an admin privilege, up to 1,000 on a page. afterCursor leads to the next one. This needs the Delegated Administration feature.',
		scopes: 'Read All or Manage All',
	},
	'privileges.addRoles': {
		method: 'POST',
		path: '/api/1/privileges/{privilege_id}/roles',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give an admin privilege to roles, and so to all their members. Read it first with privileges.get: with * as action and scope it makes super users. This needs the Delegated Administration feature.',
		says: { success: 'true' },
		scopes: 'Manage All',
	},
	'privileges.removeRole': {
		method: 'DELETE',
		path: '/api/1/privileges/{privilege_id}/roles/{role_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take an admin privilege from a role and its members. This needs the Delegated Administration feature.',
		empty: true,
		scopes: 'Manage All',
	},
	'privileges.listUsers': {
		method: 'GET',
		path: '/api/1/privileges/{privilege_id}/users',
		query: ['after_cursor'],
		riskLevel: 'read',
		description:
			'List the people that have an admin privilege, up to 1,000 on a page. afterCursor leads to the next one. This needs the Delegated Administration feature.',
		scopes: 'Read All or Manage All',
	},
	'privileges.addUsers': {
		method: 'POST',
		path: '/api/1/privileges/{privilege_id}/users',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give an admin privilege to people. Read it first with privileges.get: with * as action and scope it makes super users. This needs the Delegated Administration feature.',
		says: { success: 'true' },
		scopes: 'Manage All',
	},
	'privileges.removeUser': {
		method: 'DELETE',
		path: '/api/1/privileges/{privilege_id}/users/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take an admin privilege from a person. This needs the Delegated Administration feature.',
		empty: true,
		scopes: 'Manage All',
	},
	'hooks.list': {
		method: 'GET',
		path: '/api/2/hooks',
		query: ['limit', 'page', 'cursor'],
		riskLevel: 'read',
		description:
			'List the Smart Hooks: your own code that OneLogin runs when somebody signs in or is moved over from another directory.',
		paged: true,
		scopes: 'Manage All',
	},
	'hooks.get': {
		method: 'GET',
		path: '/api/2/hooks/{hook_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one Smart Hook with its code in base64.',
		scopes: 'Manage All',
	},
	'hooks.create': {
		method: 'POST',
		path: '/api/2/hooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a pre-authentication Smart Hook. An account can have one. The code decides for each sign-in which policy counts, so it can pick a weaker one and skip the second factor. Code with a fault can stop everybody from signing in, so create it with disabled true and test it.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'hooks.update': {
		method: 'PUT',
		path: '/api/2/hooks/{hook_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a Smart Hook. OneLogin takes the whole hook only, so read it first and send all of it back, conditions and options too. The code decides for each sign-in which policy counts, so it can pick a weaker one and skip the second factor. Code with a fault can stop everybody from signing in, so save it with disabled true and test it.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'hooks.delete': {
		method: 'DELETE',
		path: '/api/2/hooks/{hook_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a Smart Hook with its code. OneLogin only queues it, so the hook can run for some minutes more: hooks.list shows when it is gone. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'hooks.listVariables': {
		method: 'GET',
		path: '/api/2/hooks/envs',
		query: [],
		riskLevel: 'read',
		description:
			'List the variables that Smart Hooks can use. Their values are never shown.',
		scopes: 'Manage All',
	},
	'hooks.createVariable': {
		method: 'POST',
		path: '/api/2/hooks/envs',
		query: [],
		riskLevel: 'write',
		description:
			'Save a variable for Smart Hooks. A hook sees it once its name is in env_vars.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'hooks.setVariable': {
		method: 'PUT',
		path: '/api/2/hooks/envs/{env_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give a variable another value. Every Smart Hook that uses it gets the new one, and the old one is lost.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'hooks.deleteVariable': {
		method: 'DELETE',
		path: '/api/2/hooks/envs/{env_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a variable for all Smart Hooks. Code that reads it can fail, and with it the sign-in. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'authServers.list': {
		method: 'GET',
		path: '/api/2/api_authorizations',
		query: ['name'],
		riskLevel: 'read',
		description: 'List the authorization servers that protect your own APIs.',
		scopes: 'Manage All',
	},
	'authServers.get': {
		method: 'GET',
		path: '/api/2/api_authorizations/{server_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one authorization server.',
		scopes: 'Manage All',
	},
	'authServers.create': {
		method: 'POST',
		path: '/api/2/api_authorizations',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create an authorization server for one of your APIs. No app can get tokens from it before authServers.addClient.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'authServers.update': {
		method: 'PUT',
		path: '/api/2/api_authorizations/{server_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an authorization server. Apps that use another audience or address than the new ones stop working.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'authServers.delete': {
		method: 'DELETE',
		path: '/api/2/api_authorizations/{server_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an authorization server with its scopes, claims and clients. Apps can no longer get tokens from it. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'authServers.listScopes': {
		method: 'GET',
		path: '/api/2/api_authorizations/{server_id}/scopes',
		query: [],
		riskLevel: 'read',
		description: 'List the scopes of an authorization server.',
		scopes: 'Manage All',
	},
	'authServers.addScope': {
		method: 'POST',
		path: '/api/2/api_authorizations/{server_id}/scopes',
		query: [],
		riskLevel: 'write',
		description: 'Add a scope to an authorization server. No app has it yet.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'authServers.updateScope': {
		method: 'PUT',
		path: '/api/2/api_authorizations/{server_id}/scopes/{scope_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Change a scope. Apps that ask for the old value are refused.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'authServers.deleteScope': {
		method: 'DELETE',
		path: '/api/2/api_authorizations/{server_id}/scopes/{scope_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a scope. Apps can no longer ask for it. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'authServers.listClaims': {
		method: 'GET',
		path: '/api/2/api_authorizations/{server_id}/claims',
		query: [],
		riskLevel: 'read',
		description:
			'List the claims that go into the tokens of an authorization server.',
		scopes: 'Manage All',
	},
	'authServers.addClaim': {
		method: 'POST',
		path: '/api/2/api_authorizations/{server_id}/claims',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put a field of a person into every new token, where the receiving app can read it.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'authServers.updateClaim': {
		method: 'PUT',
		path: '/api/2/api_authorizations/{server_id}/claims/{claim_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Change what a claim holds in every new token.',
		scopes: 'Manage All',
		tells: ['id'],
	},
	'authServers.deleteClaim': {
		method: 'DELETE',
		path: '/api/2/api_authorizations/{server_id}/claims/{claim_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a claim out of every new token. Apps that need it can fail. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'authServers.listClients': {
		method: 'GET',
		path: '/api/2/api_authorizations/{server_id}/clients',
		query: [],
		riskLevel: 'read',
		description:
			'List the apps that can get tokens from an authorization server.',
		scopes: 'Manage All',
	},
	'authServers.addClient': {
		method: 'POST',
		path: '/api/2/api_authorizations/{server_id}/clients',
		query: [],
		riskLevel: 'destructive',
		description:
			'Let an OpenID Connect app get tokens for your API, with these scopes.',
		scopes: 'Manage All',
		tells: ['app_id', 'api_auth_id'],
	},
	'authServers.updateClient': {
		method: 'PUT',
		path: '/api/2/api_authorizations/{server_id}/clients/{client_app_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Replace the scopes an app can ask for.',
		scopes: 'Manage All',
		tells: ['app_id', 'api_auth_id'],
	},
	'authServers.removeClient': {
		method: 'DELETE',
		path: '/api/2/api_authorizations/{server_id}/clients/{client_app_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop an app from getting tokens for your API. It cannot be undone.',
		empty: true,
		scopes: 'Manage All',
	},
	'brands.list': {
		method: 'GET',
		path: '/api/2/branding/brands',
		query: [],
		riskLevel: 'read',
		description:
			'List the brands: how sign-in pages, portal and messages look. OneLogin calls this an early preview.',
		scopes: 'Manage All',
	},
	'brands.get': {
		method: 'GET',
		path: '/api/2/branding/brands/{brand_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one brand. OneLogin calls this an early preview.',
		scopes: 'Read All or Manage All',
	},
	'brands.create': {
		method: 'POST',
		path: '/api/2/branding/brands',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a brand. An app gets it with brand_id in apps.update. OneLogin calls this an early preview.',
		tells: ['id'],
		scopes: 'Manage All',
	},
	'brands.update': {
		method: 'PUT',
		path: '/api/2/branding/brands/{brand_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a brand. People see it on the sign-in page at once. Fields you leave out stay. OneLogin calls this an early preview.',
		tells: ['id'],
		scopes: 'Manage All',
	},
	'brands.delete': {
		method: 'DELETE',
		path: '/api/2/branding/brands/{brand_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a brand. Apps that used it get the main one. It cannot be undone. OneLogin calls this an early preview.',
		empty: true,
		scopes: 'Manage All',
	},
	'brands.listApps': {
		method: 'GET',
		path: '/api/2/branding/brands/{brand_id}/apps',
		query: [],
		riskLevel: 'read',
		description:
			'List the apps that use a brand. OneLogin calls this an early preview.',
		scopes: 'Manage All',
	},
	'messageTemplates.list': {
		method: 'GET',
		path: '/api/2/branding/brands/{brand_id}/templates',
		query: [],
		riskLevel: 'read',
		description:
			'List the texts of emails and text messages that OneLogin sends for a brand. master as the brand stands for the main one. OneLogin calls this an early preview.',
		scopes: 'Read All or Manage All',
	},
	'messageTemplates.get': {
		method: 'GET',
		path: '/api/2/branding/brands/{brand_id}/templates/{template_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one message text. OneLogin calls this an early preview.',
		scopes: 'Manage All',
	},
	'messageTemplates.create': {
		method: 'POST',
		path: '/api/2/branding/brands/{brand_id}/templates',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a message text for a brand. OneLogin sends it to people from then on. OneLogin calls this an early preview.',
		tells: ['id'],
		scopes: 'Manage All',
	},
	'messageTemplates.update': {
		method: 'PUT',
		path: '/api/2/branding/brands/{brand_id}/templates/{template_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a message text. OneLogin sends the new one from then on. OneLogin calls this an early preview.',
		tells: ['id'],
		scopes: 'Manage All',
	},
	'messageTemplates.delete': {
		method: 'DELETE',
		path: '/api/2/branding/brands/{brand_id}/templates/{template_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a message text. OneLogin sends its own again. It cannot be undone. OneLogin calls this an early preview.',
		empty: true,
		scopes: 'Manage All',
	},
	'signUpForms.list': {
		method: 'GET',
		path: '/api/2/self_registration_profiles',
		query: ['limit', 'page', 'cursor'],
		riskLevel: 'read',
		description: 'List the forms where people can register themselves.',
		scopes: 'Read Users, Manage Users, Read All or Manage All',
		paged: true,
	},
	'signUpForms.get': {
		method: 'GET',
		path: '/api/2/self_registration_profiles/{profile_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one registration form.',
		scopes: 'Read Users, Manage Users, Read All or Manage All',
	},
	'signUpForms.create': {
		method: 'POST',
		path: '/api/2/self_registration_profiles',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a form where people can register themselves. With enabled true and moderated false, everybody who has the address and can confirm an email gets an account, with the role in default_role_id and its apps.',
		tells: ['id', 'url'],
		scopes: 'Manage Users or Manage All',
	},
	'signUpForms.update': {
		method: 'PUT',
		path: '/api/2/self_registration_profiles/{profile_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a registration form, such as who can register and what they get. With enabled true and moderated false, everybody who has the address and can confirm an email gets an account, with the role in default_role_id and its apps. Fields you leave out stay.',
		tells: ['id', 'url'],
		scopes: 'Manage Users or Manage All',
	},
	'signUpForms.delete': {
		method: 'DELETE',
		path: '/api/2/self_registration_profiles/{profile_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a registration form. People who registered stay. It cannot be undone.',
		empty: true,
		scopes: 'Manage Users or Manage All',
	},
	'signUpForms.addField': {
		method: 'POST',
		path: '/api/2/self_registration_profiles/{profile_id}/self_registration_profile_fields',
		query: [],
		riskLevel: 'write',
		description: 'Ask for a custom attribute in a registration form.',
		tells: ['custom_attribute_id'],
		scopes: 'Manage Users or Manage All',
	},
	'signUpForms.removeField': {
		method: 'DELETE',
		path: '/api/2/self_registration_profiles/{profile_id}/self_registration_fields/{field_id}',
		query: [],
		riskLevel: 'write',
		description: 'Take a custom attribute out of a registration form.',
		empty: true,
		scopes: 'Manage Users or Manage All',
	},
	'childAccounts.list': {
		method: 'GET',
		path: '/api/2/accounts',
		query: [],
		riskLevel: 'read',
		description:
			'List the customer accounts of a reseller. Only resellers can use it.',
		hide: ['*.remotetoken'],
		scopes: 'Read All or Manage All',
	},
	'childAccounts.get': {
		method: 'GET',
		path: '/api/2/accounts/{account_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one customer account of a reseller. Only resellers can use it.',
		hide: ['remotetoken'],
		scopes: 'Read All or Manage All',
	},
	'childAccounts.update': {
		method: 'PUT',
		path: '/api/2/accounts/{account_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name, address or contact details of a customer account. Fields you leave out stay. Only resellers can use it.',
		hide: ['remotetoken', 'api_credential'],
		tells: ['id'],
		scopes: 'Manage All',
	},
	'account.getRateLimit': {
		method: 'GET',
		path: '/auth/rate_limit',
		query: [],
		riskLevel: 'read',
		description:
			'Read how many calls are left in this hour. All connections of the account share 5,000 calls an hour to the older routes.',
		scopes: 'Read All or Manage All',
	},
} as const satisfies Record<string, Route>;
