import { z } from 'zod';
import { exact } from '../numbers';
import { fixed } from '../pattern';
import { masked } from '../secret';

// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

const id = z.number().int().min(1).max(2147483647);
const guid = z.guid();
const ids = z.array(guid).max(100);
const slug = z
	.string()
	.max(255)
	.regex(/^[-a-zA-Z0-9_]+$/, 'Only letters, digits, - and _');
const deviceId = z
	.string()
	.max(64)
	.regex(/^[0-9a-zA-Z-]+$/);
const moment = z.iso.datetime({ offset: true });
const duration = z
	.string()
	.min(1)
	.max(200)
	.refine(
		(text) =>
			text
				.split(';')
				.every((part) =>
					/^(weeks|days|hours|minutes|seconds)=\d{1,6}$/.test(part),
				),
		'Give a length such as hours=1 or days=1;hours=12',
	);
const userPath = z
	.string()
	.min(1)
	.max(255)
	.refine(
		(path) => path.split('/').every((part) => part.trim() !== ''),
		'Leave out a slash at the start and the end',
	);
/** Words to look for. With these signs authentik reads a query in a language of its own, which reaches values the replies hide. */
const words = z
	.string()
	.trim()
	.min(1)
	.max(200)
	.regex(/^[^"=~<>(]*$/, 'Give plain words, without the signs " = ~ < > and (');
/** Values with names people choose themselves. */
const attributes = z
	.record(z.string().min(1).max(255), z.json())
	.refine(
		(values) => !masked(values),
		'A value in square brackets stands for one that is not shown. Give a new one, or leave the name on the top level out: then it stays as it is',
	)
	.refine(exact, 'Give whole numbers over 15 digits as text');
const launchUrl = z
	.string()
	.max(5000)
	.regex(/^https?:\/\/[^\s/]\S*$/, 'Give an address that starts with https://');
const permission = z
	.string()
	.max(200)
	.regex(/^[a-z_]+\.[a-z0-9_]+$/, 'Give it as authentik_core.view_user');
const record = z.strictObject({
	model: z
		.string()
		.max(200)
		.regex(/^[a-z_]+\.[a-z0-9_]+$/)
		.describe('Kind of record, such as authentik_core.application'),
	id: z
		.string()
		.min(1)
		.max(255)
		.describe(
			'Its id. For an application this is not the slug, but the id roles.listPermissions and the address in authentik show',
		),
});
const redirects = z
	.array(
		z
			.strictObject({
				url: z
					.string()
					.min(1)
					.max(2000)
					.regex(/^\S+$/)
					.describe('Address, or a regular expression for the whole address'),
				matching: z
					.enum(['strict', 'regex'])
					.optional()
					.describe(
						'strict for exactly this address, regex for a pattern. Left out, strict',
					),
				type: z
					.enum(['authorization', 'logout'])
					.optional()
					.describe(
						'After signing in or after signing out. Left out, authorization',
					),
			})
			.refine(
				({ url, matching }) => matching !== 'regex' || fixed(url),
				'This pattern could fit the address of somebody else, and a sign-in could be stolen with one. Write out the end of the host with \\. for each dot, and a slash after it. In front of it [a-z0-9-]+ can stand for a changing part: https://[a-z0-9-]+\\.example\\.org/callback. Under a domain many people share, such as vercel.app or co.uk, your own name has to stand there too. Give other hosts as entries of their own',
			)
			.refine(
				({ url, matching }) =>
					matching === 'regex' || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(url),
				'Give the whole address, such as https://wiki.example.org/callback',
			),
	)
	.max(100);
const grantType = z.enum([
	'authorization_code',
	'implicit',
	'hybrid',
	'refresh_token',
	'client_credentials',
	'password',
	'urn:ietf:params:oauth:grant-type:device_code',
	'urn:ietf:params:oauth:grant-type:token-exchange',
]);
const eventAction = z.enum([
	'login',
	'login_failed',
	'logout',
	'user_write',
	'user_offboarded',
	'user_expiration_warning',
	'suspicious_request',
	'password_set',
	'authenticator_locked',
	'authenticator_unlocked',
	'required_action_completed',
	'secret_view',
	'secret_rotate',
	'invitation_used',
	'authorize_application',
	'source_linked',
	'impersonation_started',
	'impersonation_ended',
	'flow_execution',
	'policy_execution',
	'policy_exception',
	'property_mapping_exception',
	'system_task_execution',
	'system_task_exception',
	'system_exception',
	'configuration_error',
	'configuration_warning',
	'model_created',
	'model_updated',
	'model_deleted',
	'email_sent',
	'update_available',
	'export_ready',
	'review_initiated',
	'review_overdue',
	'review_attested',
	'review_completed',
	'access_request_created',
	'access_request_approved',
	'access_request_denied',
	'access_request_revoked',
]);
// What each kind of provider has. Any of it can be missing, and a value authentik adds later still gets through.
const line = z.string().nullish();
const yesNo = z.boolean().nullish();
const lines = z.array(z.string()).nullish();
const providerFlows = { authorizationFlowId: line, invalidationFlowId: line };
const oauth2Settings = z.looseObject({
	clientType: line,
	clientId: line,
	grantTypes: lines,
	accessTokenValidity: line,
	refreshTokenValidity: line,
	subject: line,
	issuerMode: line,
	mappingIds: lines,
	logoutUrl: line,
	signingKeyId: line,
	redirectUris: z
		.array(z.looseObject({ url: line, matching: line, type: line }))
		.nullish(),
	...providerFlows,
});
const samlSettings = z.looseObject({
	acsUrl: line,
	audience: line,
	issuer: line,
	binding: line,
	logoutUrl: line,
	signAssertion: yesNo,
	signResponse: yesNo,
	mappingIds: lines,
	nameIdMappingId: line,
	signingKeyId: line,
	addresses: z
		.looseObject({
			issuer: line,
			ssoRedirect: line,
			ssoPost: line,
			ssoInit: line,
			sloRedirect: line,
			sloPost: line,
		})
		.nullish(),
	...providerFlows,
});
const proxySettings = z.looseObject({
	mode: line,
	externalUrl: line,
	internalUrl: line,
	cookieDomain: line,
	checkCertificate: yesNo,
	openPaths: line,
	accessTokenValidity: line,
	...providerFlows,
});
/** providers.get shows every kind. LDAP and SCIM providers are only read here. */
const providerSettings = z.looseObject({
	...oauth2Settings.shape,
	...samlSettings.shape,
	...proxySettings.shape,
	baseDn: line,
	bindMode: line,
	searchMode: line,
	codeWithPassword: yesNo,
	compatibility: line,
	tryOnly: yesNo,
	groupMappingIds: lines,
});

export const authentikEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'server.getVersion': z.strictObject({}),
	'server.getLicense': z.strictObject({}),
	'users.list': z.strictObject({
		search: words
			.optional()
			.describe('Words in username, name or email address'),
		username: z.string().min(1).max(150).optional().describe('Exact username'),
		email: z.email().max(254).optional().describe('Exact email address'),
		groupId: guid
			.optional()
			.describe('Only direct members of this group, from groups.list'),
		roleId: guid
			.optional()
			.describe('Only users who have this role themselves, from roles.list'),
		active: z
			.boolean()
			.optional()
			.describe('true for active users, false for disabled ones'),
		superuser: z
			.boolean()
			.optional()
			.describe(
				'true for direct members of a group with full rights. People who have them through a parent group are left out: is_superuser in each user counts them too',
			),
		type: z
			.enum([
				'internal',
				'external',
				'service_account',
				'internal_service_account',
			])
			.optional()
			.describe('Kind of user'),
		pathPrefix: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only users in folders that start with this'),
		neverSignedIn: z
			.boolean()
			.optional()
			.describe('true for users who never signed in, false for the others'),
		lastLoginBefore: moment
			.optional()
			.describe('Only users whose last sign-in was before this time'),
		joinedAfter: moment.optional().describe('Only users added after this time'),
		sort: z
			.enum([
				'username',
				'-username',
				'name',
				'-name',
				'last_login',
				'-last_login',
				'date_joined',
				'-date_joined',
			])
			.optional()
			.describe('Order, with - for the other way round. Left out, by username'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'users.create': z.strictObject({
		username: z.string().min(1).max(150).describe('Username'),
		name: z.string().min(1).max(255).describe('Name people see'),
		email: z.email().max(254).optional().describe('Email address'),
		type: z
			.enum(['internal', 'external', 'service_account'])
			.optional()
			.describe(
				'internal for your own people, external for customers and guests, service_account for programs. Left out, internal',
			),
		path: userPath
			.optional()
			.describe(
				'Folder the user is in, such as users or customers/acme. Left out, users',
			),
		groupIds: ids
			.optional()
			.describe('Groups to put the user in, from groups.list'),
		attributes: attributes
			.optional()
			.describe('Values of your own, such as {"department":"Sales"}'),
	}),
	'users.get': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'users.update': z
		.strictObject({
			userId: id.describe('Id of the user, from users.list'),
			username: z.string().min(1).max(150).optional().describe('Username'),
			name: z.string().min(1).max(255).optional().describe('Name people see'),
			email: z
				.union([z.email().max(254), z.literal('')])
				.optional()
				.describe('Email address. An empty text removes it'),
			path: userPath
				.optional()
				.describe('Folder the user is in, such as users or customers/acme'),
			attributes: attributes
				.optional()
				.describe(
					'Values to add or change, by their names on the top level, each whole. null removes one, the others stay',
				),
		})
		.refine(
			({ userId, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'users.disable': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'users.enable': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'users.delete': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
		deleteSyncedAccounts: z
			.boolean()
			.optional()
			.describe(
				'true to go on although the account is deleted in other systems too, or when the token cannot see whether that happens',
			),
	}),
	'users.setPassword': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
		password: z
			.string()
			.min(12)
			.max(1000)
			.describe('New password, at least 12 characters'),
	}),
	'users.sendRecoveryEmail': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
		emailStageId: guid
			.optional()
			.describe(
				'Email stage whose text and mail server to use, from stages.list. Left out, the only one there is',
			),
		validFor: duration
			.optional()
			.describe(
				'How long the link works, such as hours=2. Left out, the time set in authentik',
			),
	}),
	'users.listPaths': z.strictObject({}),
	'users.createServiceAccount': z
		.strictObject({
			name: z.string().min(1).max(150).describe('Username of the account'),
			createGroup: z
				.boolean()
				.optional()
				.describe(
					'Also make a group with the same name and put the account in it. Left out, false',
				),
			expiring: z
				.boolean()
				.optional()
				.describe('Whether the app password ends one day. Left out, true'),
			expires: moment
				.optional()
				.describe('When it ends. Left out, after 360 days'),
		})
		.refine(
			({ expiring, expires }) => expiring !== false || expires === undefined,
			'expires only goes with an expiring password',
		),
	'users.listDevices': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'users.deleteDevice': z.strictObject({
		kind: z
			.enum(['duo', 'email', 'endpoint', 'sms', 'static', 'totp', 'webauthn'])
			.describe('Kind of device, from users.listDevices'),
		deviceId: deviceId.describe('Id of the device, from users.listDevices'),
		userId: id.describe('Id of the user, from users.list'),
	}),
	'sessions.list': z.strictObject({
		username: z
			.string()
			.min(1)
			.max(150)
			.optional()
			.describe('Only sessions of this user'),
		search: words
			.optional()
			.describe('Words in username, IP address or browser'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'sessions.end': z.strictObject({
		sessionId: guid.describe('Id of the session, from sessions.list'),
	}),
	'sessions.endAll': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'consents.list': z.strictObject({
		userId: id.optional().describe('Only of this user'),
		application: slug
			.optional()
			.describe('Only for this application, by its slug'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'consents.revoke': z.strictObject({
		consentId: id.describe('Id of the consent, from consents.list'),
	}),
	'grants.list': z.strictObject({
		kind: z
			.enum(['access', 'refresh'])
			.describe(
				'access for short access tokens, refresh for the ones an application renews them with',
			),
		userId: id.optional().describe('Only of this user'),
		providerId: id.optional().describe('Only of this provider'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'grants.revoke': z.strictObject({
		kind: z
			.enum(['access', 'refresh'])
			.describe(
				'access for short access tokens, refresh for the ones an application renews them with',
			),
		grantId: id.describe('Id of the grant, from grants.list'),
	}),
	'groups.list': z.strictObject({
		search: words.optional().describe('Words in the name'),
		name: z.string().min(1).max(255).optional().describe('Exact name'),
		userId: id
			.optional()
			.describe('Only groups this user is a direct member of'),
		superuser: z
			.boolean()
			.optional()
			.describe('true for groups that give full rights themselves'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'groups.create': z.strictObject({
		name: z.string().min(1).max(255).describe('Name'),
		attributes: attributes
			.optional()
			.describe('Values of your own, which members get too'),
	}),
	'groups.get': z.strictObject({
		groupId: guid.describe('Id of the group, from groups.list'),
	}),
	'groups.update': z
		.strictObject({
			groupId: guid.describe('Id of the group, from groups.list'),
			name: z.string().min(1).max(255).optional().describe('Name'),
			parentIds: ids
				.optional()
				.describe(
					'All groups it should be in. An empty list takes it out of all',
				),
			roleIds: ids
				.optional()
				.describe(
					'All roles it should give, from roles.list. An empty list removes them',
				),
			attributes: attributes
				.optional()
				.describe(
					'Values to add or change, by their names on the top level, each whole. null removes one, the others stay',
				),
			deleteSyncedAccounts: z
				.boolean()
				.optional()
				.describe(
					'true to go on although people who lose access lose their account in a SCIM app too, or when the token cannot see whether that happens',
				),
		})
		.refine(
			({ groupId, deleteSyncedAccounts, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'groups.delete': z.strictObject({
		groupId: guid.describe('Id of the group, from groups.list'),
		deleteSyncedAccounts: z
			.boolean()
			.optional()
			.describe(
				'true to go on although the group or accounts are deleted in other systems too, or when the token cannot see whether that happens',
			),
	}),
	'groups.addMember': z.strictObject({
		groupId: guid.describe('Id of the group, from groups.list'),
		userId: id.describe('Id of the user, from users.list'),
	}),
	'groups.removeMember': z.strictObject({
		groupId: guid.describe('Id of the group, from groups.list'),
		userId: id.describe('Id of the user, from users.list'),
	}),
	'roles.list': z
		.strictObject({
			search: words.optional().describe('Words in the name'),
			userId: id.optional().describe('Only roles of this user'),
			groupId: guid.optional().describe('Only roles of this group'),
			inherited: z
				.boolean()
				.optional()
				.describe('With userId or groupId: also roles that come from groups'),
			page: z
				.number()
				.int()
				.min(1)
				.max(1000000)
				.optional()
				.describe('Page number, from 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Records on one page. Left out, 25. The server may allow fewer',
				),
		})
		.refine(
			({ inherited, userId, groupId }) =>
				!inherited || userId !== undefined || groupId !== undefined,
			'inherited goes with userId or groupId',
		)
		.refine(
			({ userId, groupId }) => userId === undefined || groupId === undefined,
			'Give userId or groupId, not both',
		),
	'roles.create': z.strictObject({
		name: z.string().min(1).max(150).describe('Name'),
	}),
	'roles.get': z.strictObject({
		roleId: guid.describe('Id of the role, from roles.list'),
	}),
	'roles.rename': z.strictObject({
		roleId: guid.describe('Id of the role, from roles.list'),
		name: z.string().min(1).max(150).describe('Name'),
	}),
	'roles.delete': z.strictObject({
		roleId: guid.describe('Id of the role, from roles.list'),
	}),
	'roles.addMember': z.strictObject({
		roleId: guid.describe('Id of the role, from roles.list'),
		userId: id.describe('Id of the user, from users.list'),
	}),
	'roles.removeMember': z.strictObject({
		roleId: guid.describe('Id of the role, from roles.list'),
		userId: id.describe('Id of the user, from users.list'),
	}),
	'roles.listPermissions': z.strictObject({
		roleId: guid.describe('Id of the role, from roles.list'),
		onSingleObjects: z
			.boolean()
			.optional()
			.describe(
				'true for rights on single records. Left out, rights that count everywhere',
			),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'permissions.list': z.strictObject({
		search: words
			.optional()
			.describe('Words in the name of the right, such as password'),
		model: z
			.string()
			.regex(/^[a-z_]+$/)
			.max(100)
			.optional()
			.describe(
				'Only rights for this kind of record, such as user or application',
			),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'roles.addPermission': z.strictObject({
		roleId: guid.describe('Id of the role, from roles.list'),
		permission: permission.describe(
			'Right, such as authentik_core.view_user, from permissions.list',
		),
		object: record
			.optional()
			.describe('Only for this record. Left out, for all'),
	}),
	'roles.removePermission': z.strictObject({
		roleId: guid.describe('Id of the role, from roles.list'),
		permission: permission.describe('Right, from roles.listPermissions'),
		object: record
			.optional()
			.describe(
				'Only for this record. Left out, the right that counts everywhere',
			),
	}),
	'applications.list': z.strictObject({
		search: words
			.optional()
			.describe('Words in name, slug, description, publisher or heading'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'applications.create': z.strictObject({
		name: z.string().min(1).max(255).describe('Name people see'),
		slug: slug.describe('Short name for addresses'),
		match: z
			.enum(['any', 'all'])
			.optional()
			.describe(
				'Whether one access rule is enough or all have to let the user in. Left out, any',
			),
		providerId: id
			.optional()
			.describe(
				'Provider that signs people in to it, not used by another application',
			),
		launchUrl: launchUrl
			.optional()
			.describe(
				'Address it opens at. %(username)s and the like stand for values of the user. Left out, worked out from the provider',
			),
		group: z
			.string()
			.max(255)
			.optional()
			.describe('Heading it stands under on the page of applications'),
		description: z.string().max(5000).optional().describe('Description'),
		publisher: z.string().max(255).optional().describe('Who makes it'),
		openInNewTab: z.boolean().optional().describe('Open it in a new tab'),
		hidden: z
			.boolean()
			.optional()
			.describe('Keep it off the page of applications. It still works'),
	}),
	'applications.get': z.strictObject({
		application: slug.describe(
			'Slug of the application, from applications.list',
		),
	}),
	'applications.update': z
		.strictObject({
			application: slug.describe(
				'Slug of the application, from applications.list',
			),
			name: z.string().min(1).max(255).optional().describe('Name people see'),
			slug: slug.optional().describe('New short name'),
			match: z
				.enum(['any', 'all'])
				.optional()
				.describe(
					'Whether one access rule is enough or all have to let the user in',
				),
			providerId: id
				.nullable()
				.optional()
				.describe(
					'Provider that signs people in to it. null takes it off, which stops the sign-in',
				),
			launchUrl: z
				.union([launchUrl, z.literal('')])
				.optional()
				.describe(
					'Address it opens at. An empty text has it worked out from the provider',
				),
			group: z
				.string()
				.max(255)
				.optional()
				.describe('Heading it stands under on the page of applications'),
			description: z.string().max(5000).optional().describe('Description'),
			publisher: z.string().max(255).optional().describe('Who makes it'),
			openInNewTab: z.boolean().optional().describe('Open it in a new tab'),
			hidden: z
				.boolean()
				.optional()
				.describe('Keep it off the page of applications. It still works'),
			deleteSyncedAccounts: z
				.boolean()
				.optional()
				.describe(
					'true to go on although people who lose access lose their account in a SCIM app too',
				),
		})
		.refine(
			({ application, deleteSyncedAccounts, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'applications.delete': z.strictObject({
		application: slug.describe(
			'Slug of the application, from applications.list',
		),
	}),
	'applications.checkAccess': z.strictObject({
		application: slug.describe(
			'Slug of the application, from applications.list',
		),
		userId: id.describe('Id of the user, from users.list'),
	}),
	'applications.listForUser': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
		search: words.optional().describe('Words in name, slug or description'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'applications.listAccess': z.strictObject({
		application: slug.describe(
			'Slug of the application, from applications.list',
		),
	}),
	'applications.addAccess': z
		.strictObject({
			application: slug.describe(
				'Slug of the application, from applications.list',
			),
			groupId: guid
				.optional()
				.describe('Members of this group and of groups below it'),
			userId: id.optional().describe('This user'),
			policyId: guid.optional().describe('Whoever this policy lets in'),
			negate: z
				.boolean()
				.optional()
				.describe(
					'Turn the rule around, so it lets in everybody it would keep out. Left out, false',
				),
			order: z
				.number()
				.int()
				.min(0)
				.max(1000000)
				.optional()
				.describe(
					'Place among the rules, lowest first. Left out, after the last one',
				),
			deleteSyncedAccounts: z
				.boolean()
				.optional()
				.describe(
					'true to go on although people who lose access lose their account in a SCIM app too',
				),
		})
		.refine(
			({ groupId, userId, policyId }) =>
				[groupId, userId, policyId].filter((one) => one !== undefined)
					.length === 1,
			'Give one of groupId, userId and policyId',
		),
	'applications.updateAccess': z
		.strictObject({
			accessId: guid.describe('Id of the rule, from applications.listAccess'),
			application: slug.describe(
				'Slug of the application, from applications.list',
			),
			enabled: z.boolean().optional().describe('false switches the rule off'),
			negate: z
				.boolean()
				.optional()
				.describe(
					'Turn the rule around, so it lets in everybody it would keep out',
				),
			order: z
				.number()
				.int()
				.min(0)
				.max(1000000)
				.optional()
				.describe('Place among the rules, lowest first'),
			allowEverybody: z
				.boolean()
				.optional()
				.describe('Go on when no active rule is left'),
			deleteSyncedAccounts: z
				.boolean()
				.optional()
				.describe(
					'true to go on although people who lose access lose their account in a SCIM app too',
				),
		})
		.refine(
			({ enabled, negate, order }) =>
				enabled !== undefined || negate !== undefined || order !== undefined,
			'Give something to change',
		),
	'applications.removeAccess': z.strictObject({
		accessId: guid.describe('Id of the rule, from applications.listAccess'),
		application: slug.describe(
			'Slug of the application, from applications.list',
		),
		allowEverybody: z
			.boolean()
			.optional()
			.describe('Go on when no active rule is left'),
		deleteSyncedAccounts: z
			.boolean()
			.optional()
			.describe(
				'true to go on although people who lose access lose their account in a SCIM app too',
			),
	}),
	'providers.list': z.strictObject({
		search: words.optional().describe('Words in the name'),
		unused: z
			.boolean()
			.optional()
			.describe(
				'true for providers without an application, false for the others',
			),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'providers.get': z.strictObject({
		providerId: id.describe('Id of the provider, from providers.list'),
	}),
	'providers.delete': z.strictObject({
		providerId: id.describe('Id of the provider, from providers.list'),
	}),
	'providers.createOAuth2': z.strictObject({
		name: z.string().min(1).max(255).describe('Name'),
		redirectUris: redirects.describe(
			'Addresses the application may send people back to',
		),
		clientType: z
			.enum(['confidential', 'public'])
			.optional()
			.describe(
				'confidential for applications that can keep a secret, public for apps in the browser or on a phone, which use PKCE. Left out, confidential',
			),
		grantTypes: z
			.array(grantType)
			.min(1)
			.max(8)
			.optional()
			.describe(
				'Ways to get a token. Left out, authorization_code and refresh_token',
			),
		accessTokenValidity: duration
			.optional()
			.describe('How long access tokens work, such as hours=1'),
		refreshTokenValidity: duration
			.optional()
			.describe('How long refresh tokens work, such as days=30'),
		subject: z
			.enum([
				'hashed_user_id',
				'user_id',
				'user_uuid',
				'user_username',
				'user_email',
				'user_upn',
			])
			.optional()
			.describe(
				'What the application knows a user by. A change makes it take people for new ones',
			),
		mappingIds: ids
			.optional()
			.describe(
				'Scopes, as ids from mappings.list with kind oauth2. Left out, openid, email and profile. offline_access is needed for refresh tokens',
			),
		logoutUrl: z
			.url({ protocol: /^https?$/ })
			.optional()
			.describe(
				'Address of the application that authentik tells when somebody signs out',
			),
		signingKeyId: guid
			.optional()
			.describe(
				'Certificate that signs the tokens, from certificates.list. Left out, the only one with a private key',
			),
		authorizationFlowId: guid
			.optional()
			.describe(
				'Flow people pass on the way to the application, from flows.list with designation authorization. Left out, the default one that does not ask for consent',
			),
		invalidationFlowId: guid
			.optional()
			.describe(
				'Flow for signing out, with designation invalidation. Left out, the default one',
			),
	}),
	'providers.updateOAuth2': z
		.strictObject({
			providerId: id.describe('Id of the provider, from providers.list'),
			name: z.string().min(1).max(255).optional().describe('Name'),
			redirectUris: redirects
				.optional()
				.describe(
					'Addresses the application may send people back to. Replaces all of them: providers.get shows the present ones in the same form',
				),
			clientType: z
				.enum(['confidential', 'public'])
				.optional()
				.describe(
					'confidential for applications that can keep a secret, public for apps in the browser or on a phone, which use PKCE',
				),
			grantTypes: z
				.array(grantType)
				.min(1)
				.max(8)
				.optional()
				.describe('Ways to get a token, all it should have'),
			accessTokenValidity: duration
				.optional()
				.describe('How long access tokens work, such as hours=1'),
			refreshTokenValidity: duration
				.optional()
				.describe('How long refresh tokens work, such as days=30'),
			subject: z
				.enum([
					'hashed_user_id',
					'user_id',
					'user_uuid',
					'user_username',
					'user_email',
					'user_upn',
				])
				.optional()
				.describe(
					'What the application knows a user by. A change makes it take people for new ones',
				),
			mappingIds: ids
				.optional()
				.describe(
					'All scopes it should have, as ids from mappings.list with kind oauth2',
				),
			logoutUrl: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe(
					'Address of the application that authentik tells when somebody signs out',
				),
			signingKeyId: guid
				.optional()
				.describe(
					'Certificate that signs the tokens. Applications that keep the old one have to read it again',
				),
			authorizationFlowId: guid
				.optional()
				.describe(
					'Flow people pass on the way to the application, with designation authorization',
				),
			invalidationFlowId: guid
				.optional()
				.describe('Flow for signing out, with designation invalidation'),
		})
		.refine(
			({ providerId, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'providers.createSaml': z.strictObject({
		name: z.string().min(1).max(255).describe('Name'),
		acsUrl: z
			.url({ protocol: /^https?$/ })
			.describe('ACS address of the application'),
		audience: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Who the answer is for, mostly the entity id of the application',
			),
		logoutUrl: z
			.url({ protocol: /^https?$/ })
			.optional()
			.describe('Address of the application for signing out'),
		binding: z
			.enum(['redirect', 'post'])
			.optional()
			.describe('How the answer gets to the application. Left out, redirect'),
		issuer: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Name authentik gives itself. Left out, its own address for the application',
			),
		signAssertion: z
			.boolean()
			.optional()
			.describe('Sign the assertion. Left out, true'),
		signResponse: z
			.boolean()
			.optional()
			.describe('Sign the whole answer. Left out, false'),
		mappingIds: ids
			.optional()
			.describe(
				'Attributes to send, as ids from mappings.list with kind saml. Left out, the ones that come with authentik',
			),
		nameIdMappingId: guid
			.nullable()
			.optional()
			.describe(
				'Mapping for the NameID. Left out or null, what the application asks for',
			),
		signingKeyId: guid
			.optional()
			.describe(
				'Certificate that signs, from certificates.list. Left out, the only one with a private key',
			),
		authorizationFlowId: guid
			.optional()
			.describe(
				'Flow people pass on the way to the application, from flows.list with designation authorization. Left out, the default one that does not ask for consent',
			),
		invalidationFlowId: guid
			.optional()
			.describe(
				'Flow for signing out, with designation invalidation. Left out, the default one',
			),
	}),
	'providers.updateSaml': z
		.strictObject({
			providerId: id.describe('Id of the provider, from providers.list'),
			name: z.string().min(1).max(255).optional().describe('Name'),
			acsUrl: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('ACS address of the application'),
			audience: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Who the answer is for, mostly the entity id of the application',
				),
			logoutUrl: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('Address of the application for signing out'),
			binding: z
				.enum(['redirect', 'post'])
				.optional()
				.describe('How the answer gets to the application'),
			issuer: z
				.string()
				.max(255)
				.optional()
				.describe('Name authentik gives itself'),
			signAssertion: z.boolean().optional().describe('Sign the assertion'),
			signResponse: z.boolean().optional().describe('Sign the whole answer'),
			mappingIds: ids
				.optional()
				.describe(
					'All attributes it should send, as ids from mappings.list with kind saml',
				),
			nameIdMappingId: guid
				.nullable()
				.optional()
				.describe(
					'Mapping for the NameID. null for what the application asks for',
				),
			signingKeyId: guid
				.optional()
				.describe(
					'Certificate that signs. The application has to know the new one first',
				),
			authorizationFlowId: guid
				.optional()
				.describe(
					'Flow people pass on the way to the application, with designation authorization',
				),
			invalidationFlowId: guid
				.optional()
				.describe('Flow for signing out, with designation invalidation'),
		})
		.refine(
			({ providerId, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'providers.createProxy': z
		.strictObject({
			name: z.string().min(1).max(255).describe('Name'),
			mode: z
				.enum(['proxy', 'forward_single', 'forward_domain'])
				.describe(
					'proxy when authentik passes the pages on, forward_single when nginx, Traefik or the like asks authentik for one application, forward_domain for a whole domain',
				),
			externalUrl: z
				.url({ protocol: /^https?$/ })
				.describe('Address people open'),
			internalUrl: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe(
					'Address of the application inside your network, for mode proxy',
				),
			cookieDomain: z
				.string()
				.min(1)
				.max(253)
				.optional()
				.describe(
					'For forward_domain: the domain the sign-in counts for, such as example.org',
				),
			checkCertificate: z
				.boolean()
				.optional()
				.describe(
					'Check the certificate of the inside address. Left out, true',
				),
			openPaths: z
				.string()
				.max(5000)
				.optional()
				.describe(
					'Regular expressions, one on each line, for addresses anybody may open without signing in',
				),
			accessTokenValidity: duration
				.optional()
				.describe('How long a sign-in counts, such as hours=1'),
			authorizationFlowId: guid
				.optional()
				.describe(
					'Flow people pass on the way to the application, from flows.list with designation authorization. Left out, the default one that does not ask for consent',
				),
			invalidationFlowId: guid
				.optional()
				.describe(
					'Flow for signing out, with designation invalidation. Left out, the default one',
				),
		})
		.refine(
			({ mode, internalUrl }) =>
				(mode === 'proxy') === (internalUrl !== undefined),
			'Mode proxy needs internalUrl, and only mode proxy',
		)
		.refine(
			({ mode, cookieDomain }) =>
				(mode === 'forward_domain') === (cookieDomain !== undefined),
			'forward_domain needs cookieDomain, and only forward_domain',
		),
	'providers.updateProxy': z
		.strictObject({
			providerId: id.describe('Id of the provider, from providers.list'),
			name: z.string().min(1).max(255).optional().describe('Name'),
			externalUrl: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('Address people open'),
			internalUrl: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe(
					'Address of the application inside your network, for mode proxy',
				),
			cookieDomain: z
				.string()
				.min(1)
				.max(253)
				.optional()
				.describe(
					'For forward_domain: the domain the sign-in counts for, such as example.org',
				),
			checkCertificate: z
				.boolean()
				.optional()
				.describe('Check the certificate of the inside address'),
			openPaths: z
				.string()
				.max(5000)
				.optional()
				.describe(
					'Regular expressions, one on each line, for addresses anybody may open without signing in',
				),
			accessTokenValidity: duration
				.optional()
				.describe('How long a sign-in counts, such as hours=1'),
			authorizationFlowId: guid
				.optional()
				.describe(
					'Flow people pass on the way to the application, with designation authorization',
				),
			invalidationFlowId: guid
				.optional()
				.describe('Flow for signing out, with designation invalidation'),
		})
		.refine(
			({ providerId, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'providers.getSetupUrls': z.strictObject({
		providerId: id.describe('Id of the provider, from providers.list'),
	}),
	'providers.previewClaims': z.strictObject({
		protocol: z.enum(['oauth2', 'saml']).describe('Kind of the provider'),
		providerId: id.describe('Id of the provider, from providers.list'),
		userId: id.describe('Id of the user, from users.list'),
	}),
	'providers.getSamlMetadata': z.strictObject({
		providerId: id.describe('Id of the provider, from providers.list'),
	}),
	'providers.getSyncStatus': z.strictObject({
		protocol: z
			.enum(['scim', 'google_workspace', 'microsoft_entra'])
			.describe(
				'Kind of the provider. All but scim need an Enterprise license',
			),
		providerId: id.describe('Id of the provider, from providers.list'),
	}),
	'providers.syncObject': z
		.strictObject({
			protocol: z
				.enum(['scim', 'google_workspace', 'microsoft_entra'])
				.describe(
					'Kind of the provider. All but scim need an Enterprise license',
				),
			providerId: id.describe('Id of the provider, from providers.list'),
			userId: id.optional().describe('Id of the user, from users.list'),
			groupId: guid.optional().describe('Id of the group, from groups.list'),
		})
		.refine(
			({ userId, groupId }) =>
				(userId === undefined) !== (groupId === undefined),
			'Give userId or groupId',
		),
	'events.list': z.strictObject({
		action: eventAction
			.optional()
			.describe(
				'Only this kind of event. Those about access requests and reviews only come up with an Enterprise license',
			),
		username: z
			.string()
			.min(1)
			.max(150)
			.optional()
			.describe('Only what this user did'),
		clientIp: z
			.union([z.ipv4(), z.ipv6()])
			.optional()
			.describe('Only from this IP address'),
		application: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('Only sign-ins to the application with this name'),
		sort: z
			.enum(['created', '-created'])
			.optional()
			.describe('Left out, newest first'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'events.get': z.strictObject({
		eventId: guid.describe('Id of the event, from events.list'),
	}),
	'events.getVolume': z.strictObject({
		action: eventAction
			.optional()
			.describe(
				'Only this kind of event. Those about access requests and reviews only come up with an Enterprise license',
			),
		username: z
			.string()
			.min(1)
			.max(150)
			.optional()
			.describe('Only what this user did'),
		clientIp: z
			.union([z.ipv4(), z.ipv6()])
			.optional()
			.describe('Only from this IP address'),
		days: z
			.number()
			.int()
			.min(1)
			.max(90)
			.optional()
			.describe('How many days to look back. Left out, 7'),
	}),
	'events.getTopApplications': z.strictObject({
		top: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many. Left out, 15'),
	}),
	'notifications.list': z.strictObject({
		unread: z
			.boolean()
			.optional()
			.describe('true for unread ones, false for the others'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'notifications.markAllRead': z.strictObject({}),
	'notificationRules.list': z.strictObject({
		search: words.optional().describe('Words in the name'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'notificationRules.create': z
		.strictObject({
			name: z.string().min(1).max(255).describe('Name'),
			action: eventAction.optional().describe('Kind of event to tell about'),
			clientIp: z
				.union([z.ipv4(), z.ipv6()])
				.optional()
				.describe('Only from this IP address'),
			groupId: guid.optional().describe('Group whose members are told'),
			notifyActor: z
				.boolean()
				.optional()
				.describe('Also tell the user who caused the event. Left out, false'),
			transportIds: ids
				.optional()
				.describe(
					'Ways to tell, from notificationTransports.list. Left out, only inside authentik',
				),
			severity: z
				.enum(['notice', 'warning', 'alert'])
				.optional()
				.describe('How serious it is. Left out, notice'),
		})
		.refine(
			({ action, clientIp }) => action !== undefined || clientIp !== undefined,
			'Give action or clientIp',
		)
		.refine(
			({ groupId, notifyActor }) => groupId !== undefined || notifyActor,
			'Say who is told: groupId or notifyActor',
		),
	'notificationRules.get': z.strictObject({
		ruleId: guid.describe('Id of the rule, from notificationRules.list'),
	}),
	'notificationRules.update': z
		.strictObject({
			ruleId: guid.describe('Id of the rule, from notificationRules.list'),
			name: z.string().min(1).max(255).optional().describe('Name'),
			groupId: guid
				.nullable()
				.optional()
				.describe('Group whose members are told. null for none'),
			notifyActor: z
				.boolean()
				.optional()
				.describe('Also tell the user who caused the event'),
			transportIds: ids.optional().describe('All ways to tell it should use'),
			severity: z
				.enum(['notice', 'warning', 'alert'])
				.optional()
				.describe('How serious it is'),
		})
		.refine(
			({ ruleId, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'notificationRules.delete': z.strictObject({
		ruleId: guid.describe('Id of the rule, from notificationRules.list'),
	}),
	'notificationTransports.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'notificationTransports.test': z.strictObject({
		transportId: guid.describe(
			'Id of the transport, from notificationTransports.list',
		),
	}),
	'invitations.list': z.strictObject({
		search: words.optional().describe('Words in the name or who made it'),
		flow: slug
			.optional()
			.describe('Only for this enrollment flow, by its slug'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'invitations.getLink': z.strictObject({
		name: slug.describe('Name of the invitation, from invitations.list'),
	}),
	'invitations.create': z.strictObject({
		name: slug.describe('Name, only letters, digits, - and _'),
		flow: slug.describe(
			'Slug of the enrollment flow, from flows.list with designation enrollment. It needs an invitation stage',
		),
		expires: moment.describe('Until when it works'),
		singleUse: z
			.boolean()
			.optional()
			.describe('Whether it ends after one use. Left out, true'),
		data: attributes
			.optional()
			.describe(
				'Values the account gets and the guest cannot change, such as {"email":"sam@example.org"}',
			),
	}),
	'invitations.sendEmail': z.strictObject({
		name: slug.describe('Name of the invitation, from invitations.list'),
		to: z
			.array(z.email())
			.min(1)
			.max(50)
			.describe('Email addresses. Each gets a mail of their own'),
		cc: z
			.array(z.email())
			.min(1)
			.max(20)
			.optional()
			.describe('Who gets a copy of each mail, with the link'),
	}),
	'invitations.delete': z.strictObject({
		name: slug.describe('Name of the invitation, from invitations.list'),
	}),
	'flows.list': z.strictObject({
		search: words.optional().describe('Words in name, slug or title'),
		designation: z
			.enum([
				'authentication',
				'authorization',
				'invalidation',
				'enrollment',
				'unenrollment',
				'recovery',
				'stage_configuration',
			])
			.optional()
			.describe('What the flow is for'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'flows.get': z.strictObject({
		flow: slug.describe('Slug of the flow, from flows.list'),
	}),
	'flows.listStages': z.strictObject({
		flow: slug.describe('Slug of the flow, from flows.list'),
	}),
	'stages.list': z
		.strictObject({
			search: words.optional().describe('Words in the name'),
			kind: z
				.string()
				.regex(/^[a-z_]+$/)
				.max(100)
				.optional()
				.describe(
					'Only this kind, such as email, password, identification or invitation',
				),
			page: z
				.number()
				.int()
				.min(1)
				.max(1000000)
				.optional()
				.describe('Page number, from 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Records on one page. Left out, 25. The server may allow fewer',
				),
		})
		.refine(
			({ kind, page }) => kind === undefined || page === undefined,
			'With kind all matching stages come at once, without pages',
		),
	'policies.list': z.strictObject({
		search: words.optional().describe('Words in the name'),
		unused: z
			.boolean()
			.optional()
			.describe('true for policies nothing uses, false for the others'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'policies.get': z.strictObject({
		policyId: guid.describe('Id of the policy, from policies.list'),
	}),
	'policies.test': z.strictObject({
		policyId: guid.describe('Id of the policy, from policies.list'),
		userId: id.describe('Id of the user, from users.list'),
		context: attributes
			.optional()
			.describe(
				'Values the policy can read, such as {"prompt_data":{"password":"example"}}',
			),
	}),
	'reputation.list': z.strictObject({
		identifier: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('Exact username or email address as typed at sign-in'),
		ip: z.union([z.ipv4(), z.ipv6()]).optional().describe('Exact IP address'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'reputation.reset': z.strictObject({
		scoreId: guid.describe('Id of the score, from reputation.list'),
	}),
	'mappings.list': z.strictObject({
		search: words.optional().describe('Words in the name'),
		kind: z
			.enum([
				'oauth2',
				'saml',
				'scim',
				'google_workspace',
				'microsoft_entra',
				'rac',
				'radius',
				'ldap_source',
			])
			.optional()
			.describe(
				'Only those for this kind of provider, or for LDAP sources. oauth2 are scopes',
			),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'mappings.get': z.strictObject({
		mappingId: guid.describe('Id of the mapping, from mappings.list'),
	}),
	'mappings.test': z.strictObject({
		mappingId: guid.describe('Id of the mapping, from mappings.list'),
		userId: id.optional().describe('Id of the user, from users.list'),
		groupId: guid.optional().describe('Id of the group, from groups.list'),
		context: attributes.optional().describe('Values the mapping can read'),
	}),
	'sources.list': z.strictObject({
		search: words.optional().describe('Words in name or slug'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'sources.get': z.strictObject({
		source: slug.describe('Slug of the source, from sources.list'),
	}),
	'sources.getSyncStatus': z.strictObject({
		protocol: z.enum(['ldap', 'kerberos']).describe('Kind of the source'),
		source: slug.describe('Slug of the source, from sources.list'),
	}),
	'certificates.list': z.strictObject({
		search: words.optional().describe('Words in the name'),
		hasPrivateKey: z
			.boolean()
			.optional()
			.describe('true for those that can sign'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'certificates.get': z.strictObject({
		certificateId: guid.describe(
			'Id of the certificate, from certificates.list',
		),
	}),
	'certificates.delete': z.strictObject({
		certificateId: guid.describe(
			'Id of the certificate, from certificates.list',
		),
	}),
	'certificates.generate': z.strictObject({
		name: z.string().min(1).max(64).describe('Name, also the common name'),
		altNames: z
			.array(
				z
					.string()
					.regex(/^[^,\s]+$/)
					.max(253),
			)
			.min(1)
			.max(50)
			.optional()
			.describe('Host names it is for'),
		days: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe('How many days it is valid'),
		algorithm: z
			.enum(['rsa', 'ecdsa', 'ed25519', 'ed448'])
			.optional()
			.describe('Kind of key. Left out, rsa. SAML only takes rsa and ecdsa'),
	}),
	'brands.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'outposts.list': z.strictObject({
		search: words.optional().describe('Words in the name'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'outposts.getHealth': z.strictObject({
		outpostId: guid.describe('Id of the outpost, from outposts.list'),
	}),
	'outposts.addProvider': z.strictObject({
		outpostId: guid.describe('Id of the outpost, from outposts.list'),
		providerId: id.describe('Id of the provider, from providers.list'),
	}),
	'outposts.removeProvider': z.strictObject({
		outpostId: guid.describe('Id of the outpost, from outposts.list'),
		providerId: id.describe('Id of the provider, from providers.list'),
	}),
	'blueprints.list': z.strictObject({
		search: words.optional().describe('Words in name or path'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'blueprints.apply': z.strictObject({
		blueprintId: guid.describe('Id of the blueprint, from blueprints.list'),
	}),
	'tasks.list': z.strictObject({
		status: z
			.enum([
				'queued',
				'running',
				'done',
				'info',
				'warning',
				'error',
				'rejected',
			])
			.optional()
			.describe('Only with this outcome'),
		name: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('Exact name, such as authentik.stages.email.tasks.send_mail'),
		search: words.optional().describe('Words in the name'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'tasks.get': z.strictObject({
		taskId: guid.describe('Id of the task, from tasks.list'),
	}),
	'tasks.getSummary': z.strictObject({}),
	'tasks.retry': z.strictObject({
		taskId: guid.describe('Id of the task, from tasks.list'),
	}),
	'schedules.list': z.strictObject({
		search: words.optional().describe('Words in the name'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'schedules.run': z.strictObject({
		scheduleId: guid.describe('Id of the schedule, from schedules.list'),
	}),
	'tokens.list': z.strictObject({
		username: z
			.string()
			.min(1)
			.max(150)
			.optional()
			.describe('Only of this user'),
		kind: z
			.enum(['api', 'app_password', 'recovery', 'verification'])
			.optional()
			.describe('Kind of token'),
		search: words
			.optional()
			.describe('Words in identifier, username or description'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records on one page. Left out, 25. The server may allow fewer',
			),
	}),
	'tokens.create': z.strictObject({
		identifier: slug.describe(
			'Name of the token, only letters, digits, - and _',
		),
		userId: id.describe('User it acts as, from users.list'),
		kind: z
			.enum(['api', 'app_password'])
			.describe(
				'api for the API of authentik, app_password to sign in where a browser cannot, such as LDAP',
			),
		description: z.string().max(1000).optional().describe('What it is for'),
		expiring: z
			.boolean()
			.optional()
			.describe(
				'Whether it ends one day. Left out, true, after the time set in authentik',
			),
	}),
	'tokens.delete': z.strictObject({
		token: slug.describe('Identifier of the token, from tokens.list'),
	}),
};

export const authentikEndpointOutputSchemas = {
	'account.get': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			username: text.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			type: text.nullish(),
			is_superuser: z.boolean(),
			groups: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			roles: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			permissions: z.array(z.string()).nullish(),
		}),
	}),
	'server.getVersion': z.looseObject({
		version: text.nullish(),
		latest: text.nullish(),
		outdated: flag.nullish(),
		outpost_outdated: flag.nullish(),
	}),
	'server.getLicense': z.looseObject({
		status: text.nullish(),
		internal_users: count.nullish(),
		external_users: count.nullish(),
		latest_valid: text.nullish(),
		flags: z.array(z.string()).nullish(),
	}),
	'users.list': z.looseObject({
		users: z.array(
			z.looseObject({
				id: z.number(),
				url: z.string(),
				username: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
				type: text.nullish(),
				path: text.nullish(),
				is_active: flag.nullish(),
				is_superuser: flag.nullish(),
				last_login: text.nullish(),
				date_joined: text.nullish(),
				password_locked: flag.nullish(),
				groups: z
					.array(z.looseObject({ id: z.string(), name: text.nullish() }))
					.nullish(),
				roles: z
					.array(z.looseObject({ id: z.string(), name: text.nullish() }))
					.nullish(),
				attributes: open.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'users.create': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			url: z.string(),
			username: text.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			type: text.nullish(),
			path: text.nullish(),
			is_active: flag.nullish(),
			is_superuser: flag.nullish(),
			last_login: text.nullish(),
			date_joined: text.nullish(),
			password_locked: flag.nullish(),
			groups: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			roles: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			attributes: open.nullish(),
		}),
	}),
	'users.get': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			url: z.string(),
			username: text.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			type: text.nullish(),
			path: text.nullish(),
			is_active: flag.nullish(),
			is_superuser: flag.nullish(),
			last_login: text.nullish(),
			date_joined: text.nullish(),
			password_locked: flag.nullish(),
			groups: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			roles: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			attributes: open.nullish(),
		}),
	}),
	'users.update': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			url: z.string(),
			username: text.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			type: text.nullish(),
			path: text.nullish(),
			is_active: flag.nullish(),
			is_superuser: flag.nullish(),
			last_login: text.nullish(),
			date_joined: text.nullish(),
			password_locked: flag.nullish(),
			groups: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			roles: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			attributes: open.nullish(),
		}),
	}),
	'users.disable': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			url: z.string(),
			username: text.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			type: text.nullish(),
			path: text.nullish(),
			is_active: flag.nullish(),
			is_superuser: flag.nullish(),
			last_login: text.nullish(),
			date_joined: text.nullish(),
			password_locked: flag.nullish(),
			groups: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			roles: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			attributes: open.nullish(),
		}),
	}),
	'users.enable': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			url: z.string(),
			username: text.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			type: text.nullish(),
			path: text.nullish(),
			is_active: flag.nullish(),
			is_superuser: flag.nullish(),
			last_login: text.nullish(),
			date_joined: text.nullish(),
			password_locked: flag.nullish(),
			groups: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			roles: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			attributes: open.nullish(),
		}),
	}),
	'users.delete': z.looseObject({ deleted: z.literal(true) }),
	'users.setPassword': z.looseObject({ done: z.literal(true) }),
	'users.sendRecoveryEmail': z.looseObject({ done: z.literal(true) }),
	'users.listPaths': z.looseObject({ paths: z.array(z.string()) }),
	'users.createServiceAccount': z.looseObject({
		user: z.looseObject({ id: z.number(), username: text.nullish() }),
		groupId: text.nullish(),
		passwordPage: z.string(),
	}),
	'users.listDevices': z.looseObject({
		devices: z.array(
			z.looseObject({
				id: z.string(),
				kind: z.string(),
				name: text.nullish(),
				confirmed: flag.nullish(),
				created: text.nullish(),
				last_used: text.nullish(),
				details: text.nullish(),
			}),
		),
	}),
	'users.deleteDevice': z.looseObject({ deleted: z.literal(true) }),
	'sessions.list': z.looseObject({
		sessions: z.array(
			z.looseObject({
				id: z.string(),
				userId: count.nullish(),
				ip: text.nullish(),
				city: text.nullish(),
				country: text.nullish(),
				network: text.nullish(),
				browser: text.nullish(),
				system: text.nullish(),
				last_used: text.nullish(),
				expires: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'sessions.end': z.looseObject({ done: z.literal(true) }),
	'sessions.endAll': z.looseObject({ ended: z.number() }),
	'consents.list': z.looseObject({
		consents: z.array(
			z.looseObject({
				id: z.number(),
				user: z
					.looseObject({
						id: z.number(),
						username: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				application: z
					.looseObject({ slug: text.nullish(), name: text.nullish() })
					.nullish(),
				permissions: text.nullish(),
				expires: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'consents.revoke': z.looseObject({ done: z.literal(true) }),
	'grants.list': z.looseObject({
		grants: z.array(
			z.looseObject({
				id: z.number(),
				user: z
					.looseObject({
						id: z.number(),
						username: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				provider: z
					.looseObject({ id: count.nullish(), name: text.nullish() })
					.nullish(),
				application: text.nullish(),
				scopes: z.array(z.string()).nullish(),
				expires: text.nullish(),
				revoked: flag.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'grants.revoke': z.looseObject({ done: z.literal(true) }),
	'groups.list': z.looseObject({
		groups: z.array(
			z.looseObject({
				id: z.string(),
				url: z.string(),
				name: text.nullish(),
				is_superuser: flag.nullish(),
				parentIds: z.array(z.string()).nullish(),
				childIds: z.array(z.string()).nullish(),
				roles: z
					.array(z.looseObject({ id: z.string(), name: text.nullish() }))
					.nullish(),
				member_count: count.nullish(),
				members: z
					.array(
						z.looseObject({
							id: z.number(),
							username: text.nullish(),
							name: text.nullish(),
							email: text.nullish(),
						}),
					)
					.nullish(),
				attributes: open.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'groups.create': z.looseObject({
		group: z.looseObject({
			id: z.string(),
			url: z.string(),
			name: text.nullish(),
			is_superuser: flag.nullish(),
			parentIds: z.array(z.string()).nullish(),
			childIds: z.array(z.string()).nullish(),
			roles: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			member_count: count.nullish(),
			members: z
				.array(
					z.looseObject({
						id: z.number(),
						username: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					}),
				)
				.nullish(),
			attributes: open.nullish(),
		}),
	}),
	'groups.get': z.looseObject({
		group: z.looseObject({
			id: z.string(),
			url: z.string(),
			name: text.nullish(),
			is_superuser: flag.nullish(),
			parentIds: z.array(z.string()).nullish(),
			childIds: z.array(z.string()).nullish(),
			roles: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			member_count: count.nullish(),
			members: z
				.array(
					z.looseObject({
						id: z.number(),
						username: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					}),
				)
				.nullish(),
			attributes: open.nullish(),
		}),
	}),
	'groups.update': z.looseObject({
		group: z.looseObject({
			id: z.string(),
			url: z.string(),
			name: text.nullish(),
			is_superuser: flag.nullish(),
			parentIds: z.array(z.string()).nullish(),
			childIds: z.array(z.string()).nullish(),
			roles: z
				.array(z.looseObject({ id: z.string(), name: text.nullish() }))
				.nullish(),
			member_count: count.nullish(),
			members: z
				.array(
					z.looseObject({
						id: z.number(),
						username: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					}),
				)
				.nullish(),
			attributes: open.nullish(),
		}),
	}),
	'groups.delete': z.looseObject({ deleted: z.literal(true) }),
	'groups.addMember': z.looseObject({ done: z.literal(true) }),
	'groups.removeMember': z.looseObject({ done: z.literal(true) }),
	'roles.list': z.looseObject({
		roles: z.array(
			z.looseObject({ id: z.string(), url: z.string(), name: text.nullish() }),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'roles.create': z.looseObject({
		role: z.looseObject({
			id: z.string(),
			url: z.string(),
			name: text.nullish(),
		}),
	}),
	'roles.get': z.looseObject({
		role: z.looseObject({
			id: z.string(),
			url: z.string(),
			name: text.nullish(),
		}),
	}),
	'roles.rename': z.looseObject({
		role: z.looseObject({
			id: z.string(),
			url: z.string(),
			name: text.nullish(),
		}),
	}),
	'roles.delete': z.looseObject({ deleted: z.literal(true) }),
	'roles.addMember': z.looseObject({ done: z.literal(true) }),
	'roles.removeMember': z.looseObject({ done: z.literal(true) }),
	'roles.listPermissions': z.looseObject({
		permissions: z.array(
			z.looseObject({
				permission: z.string(),
				name: text.nullish(),
				object: z
					.looseObject({
						model: z.string(),
						id: z.string(),
						name: text.nullish(),
					})
					.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'permissions.list': z.looseObject({
		permissions: z.array(
			z.looseObject({
				permission: z.string(),
				name: text.nullish(),
				object: z
					.looseObject({
						model: z.string(),
						id: z.string(),
						name: text.nullish(),
					})
					.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'roles.addPermission': z.looseObject({ done: z.literal(true) }),
	'roles.removePermission': z.looseObject({ done: z.literal(true) }),
	'applications.list': z.looseObject({
		applications: z.array(
			z.looseObject({
				slug: z.string(),
				url: z.string(),
				name: text.nullish(),
				launchUrl: text.nullish(),
				opens_at: text.nullish(),
				provider: z
					.looseObject({
						id: z.number(),
						name: text.nullish(),
						kind: text.nullish(),
					})
					.nullish(),
				group: text.nullish(),
				description: text.nullish(),
				publisher: text.nullish(),
				match: text.nullish(),
				hidden: flag.nullish(),
				openInNewTab: flag.nullish(),
				syncProviders: z
					.array(
						z.looseObject({
							id: z.number(),
							name: text.nullish(),
							kind: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'applications.create': z.looseObject({
		application: z.looseObject({
			slug: z.string(),
			url: z.string(),
			name: text.nullish(),
			launchUrl: text.nullish(),
			opens_at: text.nullish(),
			provider: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					kind: text.nullish(),
				})
				.nullish(),
			group: text.nullish(),
			description: text.nullish(),
			publisher: text.nullish(),
			match: text.nullish(),
			hidden: flag.nullish(),
			openInNewTab: flag.nullish(),
			syncProviders: z
				.array(
					z.looseObject({
						id: z.number(),
						name: text.nullish(),
						kind: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'applications.get': z.looseObject({
		application: z.looseObject({
			slug: z.string(),
			url: z.string(),
			name: text.nullish(),
			launchUrl: text.nullish(),
			opens_at: text.nullish(),
			provider: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					kind: text.nullish(),
				})
				.nullish(),
			group: text.nullish(),
			description: text.nullish(),
			publisher: text.nullish(),
			match: text.nullish(),
			hidden: flag.nullish(),
			openInNewTab: flag.nullish(),
			syncProviders: z
				.array(
					z.looseObject({
						id: z.number(),
						name: text.nullish(),
						kind: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'applications.update': z.looseObject({
		application: z.looseObject({
			slug: z.string(),
			url: z.string(),
			name: text.nullish(),
			launchUrl: text.nullish(),
			opens_at: text.nullish(),
			provider: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					kind: text.nullish(),
				})
				.nullish(),
			group: text.nullish(),
			description: text.nullish(),
			publisher: text.nullish(),
			match: text.nullish(),
			hidden: flag.nullish(),
			openInNewTab: flag.nullish(),
			syncProviders: z
				.array(
					z.looseObject({
						id: z.number(),
						name: text.nullish(),
						kind: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'applications.delete': z.looseObject({ deleted: z.literal(true) }),
	'applications.checkAccess': z.looseObject({
		passing: z.boolean(),
		messages: z.array(z.string()).nullish(),
		log: z.array(z.string()).nullish(),
	}),
	'applications.listForUser': z.looseObject({
		applications: z.array(
			z.looseObject({
				slug: z.string(),
				url: z.string(),
				name: text.nullish(),
				launchUrl: text.nullish(),
				opens_at: text.nullish(),
				provider: z
					.looseObject({
						id: z.number(),
						name: text.nullish(),
						kind: text.nullish(),
					})
					.nullish(),
				group: text.nullish(),
				description: text.nullish(),
				publisher: text.nullish(),
				match: text.nullish(),
				hidden: flag.nullish(),
				openInNewTab: flag.nullish(),
				syncProviders: z
					.array(
						z.looseObject({
							id: z.number(),
							name: text.nullish(),
							kind: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'applications.listAccess': z.looseObject({
		match: text.nullish(),
		rules: z.array(
			z.looseObject({
				id: z.string(),
				kind: z.string(),
				group: z
					.looseObject({ id: z.string(), name: text.nullish() })
					.nullish(),
				user: z
					.looseObject({
						id: z.number(),
						username: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				policy: z
					.looseObject({ id: z.string(), name: text.nullish() })
					.nullish(),
				enabled: flag.nullish(),
				negate: flag.nullish(),
				dry_run: flag.nullish(),
				order: count.nullish(),
				timeout: count.nullish(),
				failure_result: flag.nullish(),
				expiring: flag.nullish(),
				expires: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'applications.addAccess': z.looseObject({
		rule: z.looseObject({
			id: z.string(),
			kind: z.string(),
			group: z.looseObject({ id: z.string(), name: text.nullish() }).nullish(),
			user: z
				.looseObject({
					id: z.number(),
					username: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			policy: z.looseObject({ id: z.string(), name: text.nullish() }).nullish(),
			enabled: flag.nullish(),
			negate: flag.nullish(),
			dry_run: flag.nullish(),
			order: count.nullish(),
			timeout: count.nullish(),
			failure_result: flag.nullish(),
			expiring: flag.nullish(),
			expires: text.nullish(),
		}),
	}),
	'applications.updateAccess': z.looseObject({
		rule: z.looseObject({
			id: z.string(),
			kind: z.string(),
			group: z.looseObject({ id: z.string(), name: text.nullish() }).nullish(),
			user: z
				.looseObject({
					id: z.number(),
					username: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			policy: z.looseObject({ id: z.string(), name: text.nullish() }).nullish(),
			enabled: flag.nullish(),
			negate: flag.nullish(),
			dry_run: flag.nullish(),
			order: count.nullish(),
			timeout: count.nullish(),
			failure_result: flag.nullish(),
			expiring: flag.nullish(),
			expires: text.nullish(),
		}),
	}),
	'applications.removeAccess': z.looseObject({ deleted: z.literal(true) }),
	'providers.list': z.looseObject({
		providers: z.array(
			z.looseObject({
				id: z.number(),
				url: z.string(),
				name: text.nullish(),
				kind: text.nullish(),
				application: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'providers.get': z.looseObject({
		provider: z.looseObject({
			id: z.number(),
			url: z.string(),
			name: text.nullish(),
			kind: text.nullish(),
			application: text.nullish(),
			settings: providerSettings.nullish(),
		}),
	}),
	'providers.delete': z.looseObject({ deleted: z.literal(true) }),
	'providers.createOAuth2': z.looseObject({
		provider: z.looseObject({
			id: z.number(),
			url: z.string(),
			name: text.nullish(),
			kind: text.nullish(),
			application: text.nullish(),
			settings: oauth2Settings.nullish(),
		}),
	}),
	'providers.updateOAuth2': z.looseObject({
		provider: z.looseObject({
			id: z.number(),
			url: z.string(),
			name: text.nullish(),
			kind: text.nullish(),
			application: text.nullish(),
			settings: oauth2Settings.nullish(),
		}),
	}),
	'providers.createSaml': z.looseObject({
		provider: z.looseObject({
			id: z.number(),
			url: z.string(),
			name: text.nullish(),
			kind: text.nullish(),
			application: text.nullish(),
			settings: samlSettings.nullish(),
		}),
	}),
	'providers.updateSaml': z.looseObject({
		provider: z.looseObject({
			id: z.number(),
			url: z.string(),
			name: text.nullish(),
			kind: text.nullish(),
			application: text.nullish(),
			settings: samlSettings.nullish(),
		}),
	}),
	'providers.createProxy': z.looseObject({
		provider: z.looseObject({
			id: z.number(),
			url: z.string(),
			name: text.nullish(),
			kind: text.nullish(),
			application: text.nullish(),
			settings: proxySettings.nullish(),
		}),
	}),
	'providers.updateProxy': z.looseObject({
		provider: z.looseObject({
			id: z.number(),
			url: z.string(),
			name: text.nullish(),
			kind: text.nullish(),
			application: text.nullish(),
			settings: proxySettings.nullish(),
		}),
	}),
	'providers.getSetupUrls': z.looseObject({
		issuer: text.nullish(),
		authorize: text.nullish(),
		token: text.nullish(),
		user_info: text.nullish(),
		provider_info: text.nullish(),
		logout: text.nullish(),
		jwks: text.nullish(),
	}),
	'providers.previewClaims': z.looseObject({ claims: z.looseObject({}) }),
	'providers.getSamlMetadata': z.looseObject({ metadata: z.string() }),
	'providers.getSyncStatus': z.looseObject({
		is_running: flag.nullish(),
		last_successful_sync: text.nullish(),
		last_sync_status: text.nullish(),
	}),
	'providers.syncObject': z.looseObject({ messages: z.array(z.string()) }),
	'events.list': z.looseObject({
		events: z.array(
			z.looseObject({
				id: z.string(),
				action: text.nullish(),
				app: text.nullish(),
				user: z
					.looseObject({
						id: count.nullish(),
						username: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				client_ip: text.nullish(),
				created: text.nullish(),
				request: z
					.looseObject({
						method: text.nullish(),
						path: text.nullish(),
						user_agent: text.nullish(),
					})
					.nullish(),
				context: open.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'events.get': z.looseObject({
		event: z.looseObject({
			id: z.string(),
			action: text.nullish(),
			app: text.nullish(),
			user: z
				.looseObject({
					id: count.nullish(),
					username: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			client_ip: text.nullish(),
			created: text.nullish(),
			request: z
				.looseObject({
					method: text.nullish(),
					path: text.nullish(),
					user_agent: text.nullish(),
				})
				.nullish(),
			context: open.nullish(),
		}),
	}),
	'events.getVolume': z.looseObject({
		volume: z.array(
			z.looseObject({
				time: text.nullish(),
				action: text.nullish(),
				count: count.nullish(),
			}),
		),
	}),
	'events.getTopApplications': z.looseObject({
		applications: z.array(
			z.looseObject({
				name: text.nullish(),
				sign_ins: count.nullish(),
				users: count.nullish(),
			}),
		),
	}),
	'notifications.list': z.looseObject({
		notifications: z.array(
			z.looseObject({
				id: z.string(),
				severity: text.nullish(),
				text: text.nullish(),
				read: flag.nullish(),
				created: text.nullish(),
				eventId: text.nullish(),
				action: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'notifications.markAllRead': z.looseObject({ done: z.literal(true) }),
	'notificationRules.list': z.looseObject({
		rules: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				severity: text.nullish(),
				transportIds: z.array(z.string()).nullish(),
				group: z
					.looseObject({ id: z.string(), name: text.nullish() })
					.nullish(),
				notifyActor: flag.nullish(),
				matches: z
					.array(
						z.looseObject({
							policy: z.string(),
							action: text.nullish(),
							clientIp: text.nullish(),
							app: text.nullish(),
							model: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'notificationRules.create': z.looseObject({
		rule: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			severity: text.nullish(),
			transportIds: z.array(z.string()).nullish(),
			group: z.looseObject({ id: z.string(), name: text.nullish() }).nullish(),
			notifyActor: flag.nullish(),
			matches: z
				.array(
					z.looseObject({
						policy: z.string(),
						action: text.nullish(),
						clientIp: text.nullish(),
						app: text.nullish(),
						model: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'notificationRules.get': z.looseObject({
		rule: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			severity: text.nullish(),
			transportIds: z.array(z.string()).nullish(),
			group: z.looseObject({ id: z.string(), name: text.nullish() }).nullish(),
			notifyActor: flag.nullish(),
			matches: z
				.array(
					z.looseObject({
						policy: z.string(),
						action: text.nullish(),
						clientIp: text.nullish(),
						app: text.nullish(),
						model: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'notificationRules.update': z.looseObject({
		rule: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			severity: text.nullish(),
			transportIds: z.array(z.string()).nullish(),
			group: z.looseObject({ id: z.string(), name: text.nullish() }).nullish(),
			notifyActor: flag.nullish(),
			matches: z
				.array(
					z.looseObject({
						policy: z.string(),
						action: text.nullish(),
						clientIp: text.nullish(),
						app: text.nullish(),
						model: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'notificationRules.delete': z.looseObject({
		deleted: z.literal(true),
		note: z.string().optional(),
	}),
	'notificationTransports.list': z.looseObject({
		transports: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				mode: text.nullish(),
				send_once: flag.nullish(),
				email_subject_prefix: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'notificationTransports.test': z.looseObject({
		sent: z.literal(true),
		status: text.nullish(),
	}),
	'invitations.list': z.looseObject({
		invitations: z.array(
			z.looseObject({
				name: text.nullish(),
				flow: text.nullish(),
				expires: text.nullish(),
				singleUse: flag.nullish(),
				data: open.nullish(),
				created_by: z
					.looseObject({
						id: z.number(),
						username: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'invitations.getLink': z.looseObject({
		link: z.string(),
		expires: text.nullish(),
		singleUse: flag.nullish(),
	}),
	'invitations.create': z.looseObject({
		invitation: z.looseObject({
			name: text.nullish(),
			flow: text.nullish(),
			expires: text.nullish(),
			singleUse: flag.nullish(),
			data: open.nullish(),
			created_by: z
				.looseObject({
					id: z.number(),
					username: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'invitations.sendEmail': z.looseObject({ done: z.literal(true) }),
	'invitations.delete': z.looseObject({ deleted: z.literal(true) }),
	'flows.list': z.looseObject({
		flows: z.array(
			z.looseObject({
				id: z.string(),
				slug: z.string(),
				url: z.string(),
				name: text.nullish(),
				title: text.nullish(),
				designation: text.nullish(),
				authentication: text.nullish(),
				denied_action: text.nullish(),
				stage_count: count.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'flows.get': z.looseObject({
		flow: z.looseObject({
			id: z.string(),
			slug: z.string(),
			url: z.string(),
			name: text.nullish(),
			title: text.nullish(),
			designation: text.nullish(),
			authentication: text.nullish(),
			denied_action: text.nullish(),
			stage_count: count.nullish(),
		}),
	}),
	'flows.listStages': z.looseObject({
		stages: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				kind: text.nullish(),
				order: count.nullish(),
				match: text.nullish(),
				on_invalid: text.nullish(),
				policies: z.array(
					z.looseObject({
						id: z.string(),
						kind: z.string(),
						group: z
							.looseObject({ id: z.string(), name: text.nullish() })
							.nullish(),
						user: z
							.looseObject({
								id: z.number(),
								username: text.nullish(),
								name: text.nullish(),
								email: text.nullish(),
							})
							.nullish(),
						policy: z
							.looseObject({ id: z.string(), name: text.nullish() })
							.nullish(),
						enabled: flag.nullish(),
						negate: flag.nullish(),
						dry_run: flag.nullish(),
						order: count.nullish(),
						timeout: count.nullish(),
						failure_result: flag.nullish(),
						expiring: flag.nullish(),
						expires: text.nullish(),
					}),
				),
			}),
		),
	}),
	'stages.list': z.looseObject({
		stages: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				kind: text.nullish(),
				flows: z.array(z.string()).nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'policies.list': z.looseObject({
		policies: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				kind: text.nullish(),
				bound_to: count.nullish(),
				created: text.nullish(),
				last_updated: text.nullish(),
				settings: z.looseObject({}).nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'policies.get': z.looseObject({
		policy: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			kind: text.nullish(),
			bound_to: count.nullish(),
			created: text.nullish(),
			last_updated: text.nullish(),
			settings: z.looseObject({}).nullish(),
		}),
	}),
	'policies.test': z.looseObject({
		passing: z.boolean(),
		messages: z.array(z.string()).nullish(),
		log: z.array(z.string()).nullish(),
	}),
	'reputation.list': z.looseObject({
		scores: z.array(
			z.looseObject({
				id: z.string(),
				identifier: text.nullish(),
				ip: text.nullish(),
				score: count.nullish(),
				country: text.nullish(),
				network: text.nullish(),
				updated: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'reputation.reset': z.looseObject({ done: z.literal(true) }),
	'mappings.list': z.looseObject({
		mappings: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				kind: text.nullish(),
				scope: text.nullish(),
				managed: text.nullish(),
				expression: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'mappings.get': z.looseObject({
		mapping: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			kind: text.nullish(),
			scope: text.nullish(),
			managed: text.nullish(),
			expression: text.nullish(),
		}),
	}),
	'mappings.test': z.looseObject({
		successful: z.boolean(),
		result: open.nullish(),
		error: text.nullish(),
	}),
	'sources.list': z.looseObject({
		sources: z.array(
			z.looseObject({
				id: z.string(),
				slug: z.string(),
				name: text.nullish(),
				kind: text.nullish(),
				enabled: flag.nullish(),
				user_matching_mode: text.nullish(),
				user_path_template: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'sources.get': z.looseObject({
		source: z.looseObject({
			id: z.string(),
			slug: z.string(),
			name: text.nullish(),
			kind: text.nullish(),
			enabled: flag.nullish(),
			user_matching_mode: text.nullish(),
			user_path_template: text.nullish(),
		}),
	}),
	'sources.getSyncStatus': z.looseObject({
		is_running: flag.nullish(),
		last_successful_sync: text.nullish(),
		last_sync_status: text.nullish(),
	}),
	'certificates.list': z.looseObject({
		certificates: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				subject: text.nullish(),
				expires: text.nullish(),
				key_type: text.nullish(),
				has_private_key: flag.nullish(),
				fingerprint_sha256: text.nullish(),
				managed: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'certificates.get': z.looseObject({
		certificate: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			subject: text.nullish(),
			expires: text.nullish(),
			key_type: text.nullish(),
			has_private_key: flag.nullish(),
			fingerprint_sha256: text.nullish(),
			managed: text.nullish(),
		}),
		pem: z.string(),
		used_by: z.array(z.string()),
	}),
	'certificates.delete': z.looseObject({ deleted: z.literal(true) }),
	'certificates.generate': z.looseObject({
		certificate: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			subject: text.nullish(),
			expires: text.nullish(),
			key_type: text.nullish(),
			has_private_key: flag.nullish(),
			fingerprint_sha256: text.nullish(),
			managed: text.nullish(),
		}),
	}),
	'brands.list': z.looseObject({
		brands: z.array(
			z.looseObject({
				id: z.string(),
				domain: text.nullish(),
				default: flag.nullish(),
				title: text.nullish(),
				logo: text.nullish(),
				flows: z.record(z.string(), z.string()).nullish(),
				certificateId: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'outposts.list': z.looseObject({
		outposts: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				type: text.nullish(),
				providers: z
					.array(z.looseObject({ id: z.number(), name: text.nullish() }))
					.nullish(),
				managed: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'outposts.getHealth': z.looseObject({
		copies: z.array(
			z.looseObject({
				host: text.nullish(),
				last_seen: text.nullish(),
				version: text.nullish(),
				version_should: text.nullish(),
				version_outdated: flag.nullish(),
			}),
		),
	}),
	'outposts.addProvider': z.looseObject({
		outpost: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			type: text.nullish(),
			providers: z
				.array(z.looseObject({ id: z.number(), name: text.nullish() }))
				.nullish(),
			managed: text.nullish(),
		}),
	}),
	'outposts.removeProvider': z.looseObject({
		outpost: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			type: text.nullish(),
			providers: z
				.array(z.looseObject({ id: z.number(), name: text.nullish() }))
				.nullish(),
			managed: text.nullish(),
		}),
	}),
	'blueprints.list': z.looseObject({
		blueprints: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				path: text.nullish(),
				status: text.nullish(),
				enabled: flag.nullish(),
				last_applied: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'blueprints.apply': z.looseObject({
		blueprint: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			path: text.nullish(),
			status: text.nullish(),
			enabled: flag.nullish(),
			last_applied: text.nullish(),
		}),
	}),
	'tasks.list': z.looseObject({
		tasks: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				description: text.nullish(),
				state: text.nullish(),
				status: text.nullish(),
				updated: text.nullish(),
				retries: count.nullish(),
				eta: text.nullish(),
				log: z
					.array(
						z.looseObject({
							time: text.nullish(),
							level: text.nullish(),
							text: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'tasks.get': z.looseObject({
		task: z.looseObject({
			id: z.string(),
			name: text.nullish(),
			description: text.nullish(),
			state: text.nullish(),
			status: text.nullish(),
			updated: text.nullish(),
			retries: count.nullish(),
			eta: text.nullish(),
			log: z
				.array(
					z.looseObject({
						time: text.nullish(),
						level: text.nullish(),
						text: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'tasks.getSummary': z.looseObject({
		queued: count.nullish(),
		running: count.nullish(),
		done: count.nullish(),
		info: count.nullish(),
		warning: count.nullish(),
		error: count.nullish(),
		rejected: count.nullish(),
	}),
	'tasks.retry': z.looseObject({ done: z.literal(true) }),
	'schedules.list': z.looseObject({
		schedules: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				description: text.nullish(),
				crontab: text.nullish(),
				paused: flag.nullish(),
				next_run: text.nullish(),
				last_status: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'schedules.run': z.looseObject({ done: z.literal(true) }),
	'tokens.list': z.looseObject({
		tokens: z.array(
			z.looseObject({
				identifier: z.string(),
				kind: text.nullish(),
				description: text.nullish(),
				user: z
					.looseObject({
						id: z.number(),
						username: text.nullish(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				expires: text.nullish(),
				expiring: flag.nullish(),
				managed: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		pages: count.nullish(),
	}),
	'tokens.create': z.looseObject({
		token: z.looseObject({
			identifier: z.string(),
			kind: text.nullish(),
			description: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					username: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			expires: text.nullish(),
			expiring: flag.nullish(),
			managed: text.nullish(),
		}),
		tokenPage: z.string(),
	}),
	'tokens.delete': z.looseObject({ deleted: z.literal(true) }),
};
