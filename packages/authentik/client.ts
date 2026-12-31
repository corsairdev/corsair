import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { exact } from './numbers';
import { clean, HIDDEN, lost, secrets, veil } from './secret';
import type { Problem, Raw, Route, Target } from './transport';
import { partly, refusal, run } from './transport';

/** Pages of authentik people copy the address from. */
const PAGES =
	/\/(if|api|application|flows|source|static|media|outpost\.goauthentik\.io)(\/.*)?$/;

/** Accepts the address as people copy it, and returns it without a trailing slash or a page of authentik. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw refusal('connection', 400, 'Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw refusal('connection', 400, 'Invalid server URL');
	return url.origin + url.pathname.replace(PAGES, '').replace(/\/+$/, '');
}

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;

/** How this plugin names the settings of a provider, and how authentik does. */
const SETTINGS: Record<string, Record<string, string>> = {
	oauth2: {
		clientType: 'client_type',
		clientId: 'client_id',
		grantTypes: 'grant_types',
		accessTokenValidity: 'access_token_validity',
		refreshTokenValidity: 'refresh_token_validity',
		subject: 'sub_mode',
		issuerMode: 'issuer_mode',
		mappingIds: 'property_mappings',
		logoutUrl: 'logout_uri',
		signingKeyId: 'signing_key',
	},
	saml: {
		acsUrl: 'acs_url',
		audience: 'audience',
		issuer: 'issuer_override',
		binding: 'sp_binding',
		logoutUrl: 'sls_url',
		signAssertion: 'sign_assertion',
		signResponse: 'sign_response',
		mappingIds: 'property_mappings',
		nameIdMappingId: 'name_id_mapping',
		signingKeyId: 'signing_kp',
	},
	proxy: {
		mode: 'mode',
		externalUrl: 'external_host',
		internalUrl: 'internal_host',
		cookieDomain: 'cookie_domain',
		checkCertificate: 'internal_host_ssl_validation',
		openPaths: 'skip_path_regex',
		accessTokenValidity: 'access_token_validity',
	},
	ldap: {
		baseDn: 'base_dn',
		bindMode: 'bind_mode',
		searchMode: 'search_mode',
		codeWithPassword: 'mfa_support',
	},
	scim: {
		compatibility: 'compatibility_mode',
		tryOnly: 'dry_run',
		mappingIds: 'property_mappings',
		groupMappingIds: 'property_mappings_group',
	},
};
const FLOWS = {
	authorizationFlowId: 'authorization_flow',
	invalidationFlowId: 'invalidation_flow',
};
/** The same the other way round. */
const OURS = Object.fromEntries(
	[...Object.values(SETTINGS), FLOWS].flatMap((map) =>
		Object.entries(map).map(([ours, theirs]) => [theirs, ours]),
	),
);

/** What authentik says no with, in our own words. */
const SAYS: [RegExp, string][] = [
	[
		/expired\/invalid license|^Enterprise is required/,
		'this needs a valid Enterprise license of authentik',
	],
	[
		/^You do not have permission/,
		'the user this token belongs to may not do this',
	],
	[
		/matches the given query|^Not found/,
		'there is no such record, or this token cannot see it',
	],
	[/^Invalid page/, 'there is no such page'],
	[/already exists|must be unique/, 'there is one with this value already'],
	[
		/object does not exist|not one of the available choices|^User not found/,
		'there is no record with the id given, or this token cannot see it',
	],
	[/correct format of/, 'give a length of time such as hours=1 or days=30'],
	[
		/^No recovery flow set/,
		'the brand has no recovery flow. An administrator can choose one in authentik under System, Brands',
	],
	[
		/^Recovery flow not applicable/,
		'the recovery flow of the brand is not for this user',
	],
	[
		/does not have an email address/,
		'this user has no email address. users.update adds one',
	],
	[
		/^Email stage not found/,
		'there is no such email stage. See stages.list with kind email',
	],
	[/^Internal host cannot be empty/, 'mode proxy needs an inside address'],
	[
		/^Invalid Regex/,
		'a regular expression in the redirect addresses is not valid',
	],
	[/maximum lifetime/, 'authentik does not allow a token to live that long'],
	[
		/at least one of/,
		'with a certificate chosen, the assertion or the answer has to be signed',
	],
	[
		/key type|Only RSA/i,
		'this kind of key does not work here. SAML takes rsa and ecdsa',
	],
	[/^Enter a valid/, 'the value has the wrong form'],
	[/not a valid choice/, 'this version of authentik does not know the value'],
	[/may not be (blank|null)|field is required/, 'a value is missing'],
];
/** Answers without a text that mean one thing for one operation. */
const ODD: Partial<Record<Id, Record<number, string>>> = {
	'users.setPassword': { 400: 'authentik did not take this password' },
	'policies.test': {
		400: 'there is no such user, or this token cannot see them',
	},
	'tasks.retry': {
		400: 'only a task that failed can run again. See its status in tasks.get',
	},
	'providers.getSamlMetadata': {
		404: 'there is no such SAML provider, or it has no application yet',
	},
	'providers.previewClaims': {
		404: 'there is no such provider of this kind, or this token cannot see it',
	},
};

/** Names authentik gives to what this plugin names otherwise. */
const NAMES: Record<string, string> = {
	user: 'userId',
	for_user: 'userId',
	pk: 'userId',
	group: 'groupId',
	groups_by_pk: 'groupId',
	destination_group: 'groupId',
	groups: 'groupIds',
	parents: 'parentIds',
	roles: 'roleIds',
	roles_by_pk: 'roleId',
	provider: 'providerId',
	policy: 'policyId',
	transports: 'transportIds',
	redirect_uris: 'redirectUris',
	email_stage: 'emailStageId',
	token_duration: 'validFor',
	meta_launch_url: 'launchUrl',
	common_name: 'name',
	subject_alt_name: 'altNames',
	validity_days: 'days',
	client_ip: 'clientIp',
	page_size: 'limit',
};

const texts = (value: Raw): string[] =>
	typeof value === 'string'
		? [value]
		: Object.values(Object(value)).flatMap(texts);

// The body of a failed reply can be anything.
function problem(status: number, body: Raw, id: string): Problem {
	const said = texts(typeof body === 'string' ? undefined : body);
	// authentik answers a token it does not know with 403.
	if (
		said.some((text) => /^Token invalid|^Authentication credentials/.test(text))
	)
		return {
			status: 401,
			text: 'the token was not accepted. It may have ended: make a new API token in authentik',
		};
	const text = SAYS.find(([says]) => said.some((one) => says.test(one)))?.[1];
	return {
		// Before 2026.11 a fault in a change comes out as 405.
		...(status === 405 ? { status: 500 } : {}),
		text: ODD[id as Id]?.[status] ?? text,
		fields: Object.keys(Object(typeof body === 'string' ? undefined : body))
			.filter(
				(name) =>
					/^[a-z_]{1,60}$/.test(name) &&
					!['detail', 'code', 'non_field_errors', 'error'].includes(name),
			)
			.map((name) => NAMES[name] ?? OURS[name] ?? name),
	};
}

const list = (value: Raw): Loose[] =>
	Array.isArray(value) ? value.map(Object) : [];
/** The parts of a record that are there. */
const part = (record: Raw, names: readonly string[]): Loose =>
	Object.fromEntries(
		names
			.filter((name) => Object(record)[name] !== undefined)
			.map((name) => [name, Object(record)[name]]),
	);
const given = (record: Loose): Loose =>
	Object.fromEntries(
		Object.entries(record).filter(([, value]) => value !== undefined),
	);
/** A text of the server without the addresses in it, which can hold keys. */
const plain = (text: Raw) =>
	veil(
		String(text ?? '').replace(
			/\b[a-z][a-z0-9+.-]*:\/\/[^\s"']+/gi,
			'[address]',
		),
	)
		.trim()
		.slice(0, 2000);

const parentsOf = (groups: Loose[]): Raw[] => [
	...new Set(
		groups.flatMap((one): Raw[] =>
			Array.isArray(one.parents) ? one.parents : [],
		),
	),
];

type Query = Record<string, Raw>;
type Shape = (one: Loose) => Loose;

class Call {
	private readonly target: Target;
	/** A request that changes something was accepted. */
	changed = false;

	constructor(
		resolved: string,
		readonly id: Id,
	) {
		const { baseUrl, key } = JSON.parse(resolved);
		this.target = {
			base: server(baseUrl),
			headers: { Authorization: `Bearer ${key}` },
			secrets: [key],
			changed: () => {
				this.changed = true;
			},
		};
	}

	/** Stops before anything has changed. */
	refuse(why: string, status = 400): never {
		throw refusal(this.id, status, `authentik ${this.id}: ${why}.`);
	}

	private async send(
		route: Route,
		path: Loose,
		query: Query,
		body?: Raw,
	): Promise<Raw> {
		return run(
			this.id,
			{ ...route, query: Object.keys(query) },
			this.target,
			{ ...path, ...query, body },
			problem,
		);
	}

	/** The request that does what the operation is for. `path` has the values for its address. */
	async main(
		path: Loose = {},
		{
			query = {},
			body = {},
			at,
		}: { query?: Query; body?: Raw; at?: string } = {},
	) {
		const route: Route = routes[this.id];
		return this.send(
			at ? { ...route, path: at } : route,
			path,
			query,
			route.body && body,
		);
	}

	odd(): never {
		throw new Error(
			`authentik accepted ${this.id}, but its reply has a shape that is not known. Check the outcome before retrying.`,
		);
	}

	/** The same for a change that answers with nothing but its success. */
	async change(path: Loose, body?: Raw, query?: Query) {
		const raw = await this.main(path, { body, query });
		if (
			raw !== null &&
			Object.keys(Object(raw)).length + (Object(raw) === raw ? 0 : 1)
		)
			this.odd();
	}

	/** A record that has to come back from a change. */
	async saved(path: Loose, body: Raw = {}): Promise<Loose> {
		const raw = Object(await this.main(path, { body }));
		if (raw.pk === undefined) this.odd();
		return raw;
	}

	/** A look at the server before or after it. */
	async look(path: string, args: Loose = {}, query: Query = {}): Promise<Raw> {
		return this.send(
			{
				method: 'GET',
				path: `/api/v3${path}`,
				riskLevel: 'read',
				description: '',
			},
			args,
			query,
		);
	}

	/** A second change that belongs to the first. */
	async then(
		method: 'POST' | 'DELETE',
		path: string,
		args: Loose,
		body?: Raw,
	): Promise<Raw> {
		const route: Route = {
			method,
			path: `/api/v3${path}`,
			riskLevel: 'destructive',
			description: '',
		};
		return this.send(
			body === undefined
				? { ...route, empty: true }
				: { ...route, body: 'json', whole: true },
			args,
			{},
			body,
		);
	}

	/** A record that has to be there. */
	async known(
		path: string,
		args: Loose,
		what: string,
		query: Query = {},
	): Promise<Loose> {
		const raw = await this.look(path, args, query).catch((error) => {
			if (error instanceof ApiError && error.status === 404)
				this.refuse(
					`there is no such ${what}, or this token cannot see it`,
					404,
				);
			throw error;
		});
		if (Object(raw).pk === undefined)
			this.refuse(`the ${what} could not be read, so nothing was changed`);
		return Object(raw);
	}

	/** Every record of a list. An odd answer must not look like an empty list. */
	async all(
		path: string,
		args: Loose = {},
		query: Query = {},
		most = 30,
	): Promise<Loose[]> {
		const found: Loose[] = [];
		for (let page = 1; page <= most; page++) {
			const raw = Object(
				await this.look(path, args, { ...query, page, page_size: 100 }),
			);
			if (
				!Array.isArray(raw.results) ||
				Object(raw.pagination) !== raw.pagination
			)
				this.refuse(
					`a list could not be read${this.changed || routes[this.id].riskLevel === 'read' ? '' : ', so nothing was changed'}`,
				);
			found.push(...list(raw.results));
			if (!raw.pagination.next) return found;
		}
		return this.refuse('there are too many records to look through');
	}

	/** The same, where a token that may see none of them has to stop. */
	async seen(
		why: string,
		path: string,
		query: Query = {},
		most?: number,
	): Promise<Loose[]> {
		return this.all(path, {}, query, most).catch((error) => {
			if (error instanceof ApiError && error.status === 403)
				this.refuse(why, 403);
			throw error;
		});
	}

	/** Groups with all groups above them, whose rights and values their members have too. */
	async above(groupIds: Raw[]): Promise<Loose[]> {
		const found = new Map<Raw, Loose>();
		for (let next = groupIds; next.length; ) {
			if (found.size + next.length > 200)
				this.refuse('there are too many groups above it to look through');
			for (const groupId of next)
				found.set(
					groupId,
					await this.known('/core/groups/{groupId}/', { groupId }, 'group', {
						include_users: false,
					}),
				);
			next = parentsOf(
				next.map((groupId) => Object(found.get(groupId))),
			).filter((groupId) => !found.has(groupId));
		}
		return [...found.values()];
	}

	user = (userId: Raw) =>
		this.known('/core/users/{userId}/', { userId }, 'user');
	application = (application: Raw) =>
		this.known(
			'/core/applications/{application}/',
			{ application },
			'application',
		);
	provider = (providerId: Raw) =>
		this.known('/providers/all/{providerId}/', { providerId }, 'provider');

	/** Who the token belongs to. Groups and roles include those that come from a group. */
	async me(): Promise<Loose> {
		const { user } = Object(await this.look('/core/users/me/'));
		if (
			!Number.isInteger(Object(user).pk) ||
			!Array.isArray(user.groups) ||
			!Array.isArray(user.roles)
		)
			this.refuse(
				'the user of the token could not be read, so nothing was changed',
			);
		return user;
	}
	/** Keeps this connection, and the person behind it, from locking themselves out. */
	async other(userId: Raw) {
		if ((await this.me()).pk === userId)
			this.refuse(
				'this is the user the token belongs to, and the connection could end with it. Do this in authentik',
			);
	}

	server = () => this.target.base;
	/** The address of a page for administrators. */
	page = (path: string) => `${this.target.base}/if/admin/#/${path}`;
	/** An address of the server, which it gives without its name where it can. */
	address = (path: Raw) =>
		typeof path === 'string' && path.startsWith('/')
			? `${new URL(this.target.base).origin}${path}`
			: path;
	link = (flow: Raw, invitation: Raw) =>
		`${this.target.base}/if/flow/${flow}/?itoken=${invitation}`;
}

/** What looks for somebody or something that has to be left, and then changes it. */
const GUARDED: Id[] = [
	'users.disable',
	'users.delete',
	'groups.update',
	'groups.delete',
	'groups.removeMember',
	'applications.addAccess',
	'applications.updateAccess',
	'applications.removeAccess',
];
const turns = new Map<string, Promise<void>>();
/** One after the other: two at once would both see that somebody else is left. */
async function inTurn<T>(place: string, work: () => Promise<T>): Promise<T> {
	const mine = (turns.get(place) ?? Promise.resolve()).then(work);
	const ended = mine.then(
		() => undefined,
		() => undefined,
	);
	turns.set(place, ended);
	try {
		return await mine;
	} finally {
		if (turns.get(place) === ended) turns.delete(place);
	}
}

export async function send(
	resolved: string,
	id: Id,
	args: Loose,
): Promise<Raw> {
	const call = new Call(resolved, id);
	const handlers: Record<
		string,
		(call: Call, id: Id, args: Loose) => Promise<Raw>
	> = {
		users,
		sessions,
		consents: sessions,
		grants: sessions,
		groups,
		roles,
		permissions: roles,
		applications,
		providers,
		events,
		notifications: events,
		notificationRules: rules,
		notificationTransports: rules,
		invitations,
		flows,
		stages: flows,
		policies,
		reputation: policies,
		mappings: policies,
		sources: system,
		certificates: system,
		brands: system,
		outposts: system,
		blueprints: system,
		tasks,
		schedules: tasks,
		tokens,
	};
	try {
		const work = () =>
			(handlers[id.slice(0, id.indexOf('.'))] ?? general)(call, id, args);
		return await (GUARDED.includes(id) ? inTurn(call.server(), work) : work());
	} catch (error) {
		throw call.changed ? partly(error) : error;
	}
}

/** One page of records. What is not one goes on as it is, and the output schema refuses it. */
const paged = (raw: Raw, name: string, shape: Shape) => {
	const { results, pagination } = Object(raw);
	const { count, current, total_pages } = Object(pagination);
	return {
		[name]: Array.isArray(results) ? list(results).map(shape) : results,
		total: count,
		page: current,
		pages: total_pages,
	};
};
const every = (raw: Raw, name: string, shape: Shape) => ({
	[name]: Array.isArray(raw) ? list(raw).map(shape) : raw,
});
const pages = ({ page = 1, limit = 25 }: Loose): Query => ({
	page,
	page_size: limit,
});
/** A record under its name. An odd answer goes on as it is, and the output schema refuses it. */
const one = (name: string, raw: Raw, shape: Shape) => ({
	[name]: Object(raw).pk === undefined ? undefined : shape(Object(raw)),
});

const named = (raw: Raw) =>
	Object(raw).pk === undefined
		? undefined
		: { id: String(Object(raw).pk), name: Object(raw).name };
/** The same for what authentik counts, such as providers. */
const numbered = (raw: Raw) =>
	Object(raw).pk === undefined
		? undefined
		: { id: Object(raw).pk, name: Object(raw).name };
const names = (raw: Raw) =>
	list(raw).map((one) => ({ id: String(one.pk), name: one.name }));
const person = (raw: Raw) =>
	Object(raw).pk === undefined
		? undefined
		: { id: Object(raw).pk, ...part(raw, ['username', 'name', 'email']) };
/** What kind of record it is, from the name of its model: authentik_providers_oauth2.oauth2provider. */
const kind = (raw: Raw) => {
	const [, group, name] =
		/^authentik_([a-z]+)_([a-z0-9_]+)\./.exec(
			String(Object(raw).meta_model_name),
		) ?? [];
	return group && name;
};

async function general(call: Call, id: Id): Promise<Raw> {
	const raw = Object(await call.main());
	if (id === 'server.getVersion') {
		const { version_current, version_latest, outdated, outpost_outdated } = raw;
		const latest = Object(version_latest).version ?? version_latest;
		// This stands for: authentik was told not to look.
		return {
			version: version_current,
			latest: latest === '0.0.0' ? undefined : latest,
			outdated,
			outpost_outdated,
		};
	}
	if (id === 'server.getLicense') {
		const { license_flags, latest_valid, ...rest } = raw;
		return {
			...part(rest, ['status', 'internal_users', 'external_users']),
			latest_valid: rest.status === 'unlicensed' ? undefined : latest_valid,
			flags: license_flags,
		};
	}
	const { user } = raw;
	return {
		user:
			Object(user) === user
				? {
						id: user.pk,
						...part(user, [
							'username',
							'name',
							'email',
							'type',
							'is_superuser',
						]),
						groups: names(user.groups),
						roles: names(user.roles),
						permissions: user.system_permissions,
					}
				: user,
	};
}

/** Changes values on the top level and keeps the rest. authentik itself replaces all of them. */
function merged(call: Call, saved: Raw, change: Raw): Raw {
	if (change === undefined) return undefined;
	if (Object(saved) !== saved || Array.isArray(saved))
		call.refuse('the attributes could not be read, so nothing was changed');
	for (const [name, value] of Object.entries(Object(change))) {
		const gone =
			value === null ? undefined : lost(name, Object(saved)[name], value);
		if (gone)
			call.refuse(
				`${gone.slice(0, 80)} is not shown, and this would delete it. Give a value for it too, or remove the whole of ${name.slice(0, 40)} with null first`,
			);
	}
	const all: Loose = { ...Object(saved), ...Object(change) };
	const kept = Object.fromEntries(
		Object.entries(all).filter(([, value]) => value !== null),
	);
	if (!exact(kept))
		call.refuse(
			'the attributes hold a number with more than 15 digits, which would not stay as it is. Change them in authentik',
		);
	return kept;
}

/**
 * Rules for a group or a user go away with it. The last one of an application would leave it open
 * to everybody, without a word from authentik.
 */
async function lastRule(
	call: Call,
	what: 'user' | 'group',
	id: Raw,
): Promise<() => Promise<void>> {
	// authentik has a list of what uses a record, but it leaves out what the token may not see, and fails for a token without full rights.
	const all = await call.seen(
		'this token cannot see access rules, so it cannot tell whether an application would be open to everybody. Its role needs authentik_policies.view_policybinding',
		'/policies/bindings/',
		{},
		50,
	);
	const ours = all.filter((rule) => rule[what] === id);
	const left = (rules: Loose[], target: Raw) =>
		rules.filter((rule) => rule.target === target && active(rule));
	/** Those with an active rule now. */
	const targets = [...new Set(ours.map((rule) => rule.target))].filter(
		(target) => left(all, target).length,
	);
	const name = async (target: Raw) => {
		const apps = targets.length
			? await call
					.all('/core/applications/', {}, { superuser_full_list: true })
					.catch(() => [])
			: [];
		return plain(
			apps.find((app) => app.pk === target)?.name ??
				`something with access rules (${target})`,
		);
	};
	for (const target of targets) {
		if (left(all, target).every((rule) => ours.includes(rule)))
			call.refuse(
				`it is all that keeps ${await name(target)} from being open to everybody. Give that another rule first, such as with applications.addAccess`,
			);
	}
	// authentik has no way to delete only while another rule is there, so a change in the same moment shows afterwards.
	return async () => {
		for (const target of targets) {
			if (
				!left(await call.all('/policies/bindings/', {}, { target }), target)
					.length
			)
				throw new Error(
					`authentik ${call.id}: it is deleted, but another rule of ${await name(target)} went away in the same moment, so everybody can open that now. applications.addAccess closes it again.`,
				);
		}
	};
}

const SYNCS = {
	scim: 'SCIM',
	google_workspace: 'Google Workspace',
	microsoft_entra: 'Microsoft Entra',
};
/** authentik deletes a user or group in the systems it syncs to as well. Who approves has to have seen that. */
async function elsewhere(
	call: Call,
	what: 'user' | 'group',
	id: Raw,
	allowed: Raw,
) {
	if (allowed === true) return;
	const found: string[] = [];
	for (const [kind, called] of Object.entries(SYNCS)) {
		const records = await call.seen(
			`this token cannot see whether this deletes the ${what} in ${called} too. deleteSyncedAccounts true goes on all the same`,
			`/providers/${kind}_${what}s/`,
			what === 'user' ? { user__id: id } : { group__group_uuid: id },
		);
		for (const { provider } of records) {
			const { name = `provider ${provider}`, [`${what}_delete_action`]: does } =
				Object(
					await call
						.look(`/providers/${kind}/{provider}/`, { provider })
						.catch(() => undefined),
				);
			if (does !== 'do_nothing')
				found.push(
					`${plain(name).slice(0, 40)} (${called}${does === 'suspend' ? ', only locked there' : ''})`,
				);
		}
	}
	if (found.length)
		call.refuse(
			`this deletes the ${what} in other systems too, so deleteSyncedAccounts has to be true${what === 'user' ? ' (users.disable keeps the account)' : ''}: ${found.join(', ').slice(0, 300)}`,
		);
}

/** A rule that counts now, also one that ends some day. */
const counts = (raw: Loose) => raw.enabled !== false && raw.dry_run !== true;
const UNSEEN =
	'this token cannot see whether this deletes accounts in a SCIM app. deleteSyncedAccounts true goes on all the same';
/**
 * At the next full sync, a SCIM app deletes the accounts of people who may not open its application
 * any more. Google Workspace and Entra do not look at that. Who approves has to have seen it.
 */
function shutOut(call: Call, scim: Loose[]) {
	if (scim.length)
		call.refuse(
			`people who lose access lose their account in ${scim
				.map(({ name }) => plain(name).slice(0, 40))
				.join(', ')
				.slice(
					0,
					48,
				)} (SCIM) too at the next sync: deleteSyncedAccounts has to be true`,
		);
}
/** The same for people who are no longer in some groups. */
async function leave(call: Call, from: () => Promise<Loose[]>, allowed: Raw) {
	if (allowed === true) return;
	const scim = (await call.seen(UNSEEN, '/providers/scim/')).filter(
		(one) => one.assigned_backchannel_application_slug,
	);
	if (!scim.length) return;
	const groups = await from();
	const rules = (await call.seen(UNSEEN, '/policies/bindings/', {}, 50)).filter(
		(rule) => counts(rule) && groups.some(({ pk }) => pk === rule.group),
	);
	const hit: Loose[] = [];
	for (const one of scim) {
		const { pk } = await call.application(
			one.assigned_backchannel_application_slug,
		);
		if (rules.some((rule) => rule.target === pk)) hit.push(one);
	}
	shutOut(call, hit);
}

type Below = (groupId: Raw, children: Raw[]) => Raw[];
/** All groups whose members may do everything: those with full rights and the ones below them. */
async function powerful(
	call: Call,
	below: Below = (_, children) => children,
): Promise<Set<Raw>> {
	const found = new Set<Raw>();
	let next = await call.seen(
		'this token cannot see who else has full rights',
		'/core/groups/',
		{ is_superuser: true, include_users: false },
	);
	while (next.length) {
		for (const { pk } of next) found.add(pk);
		const ids = new Set(
			next.flatMap(({ pk, children }) =>
				below(
					pk,
					Array.isArray(children)
						? children
						: call.refuse(
								'the groups below one with full rights could not be read, so nothing was changed',
							),
				),
			),
		);
		next = [];
		for (const groupId of ids) {
			if (found.has(groupId)) continue;
			if (found.size + next.length >= 200)
				call.refuse(
					'there are too many groups with full rights to look through',
				);
			next.push(
				await call.known('/core/groups/{groupId}/', { groupId }, 'group', {
					include_users: false,
				}),
			);
		}
	}
	return found;
}
/** Somebody who can sign in, and no program. */
const human = (raw: Loose) =>
	raw.is_active !== false && !String(raw.type).endsWith('service_account');
/** Stops what would leave nobody who can sign in and do everything. */
async function lastOwner(
	call: Call,
	gone: (userId: Raw, groupId: Raw) => boolean,
	below?: Below,
) {
	for (const groupId of await powerful(call, below)) {
		const people = await call.all(
			'/core/users/',
			{},
			{
				groups_by_pk: groupId,
				is_active: true,
				include_groups: false,
				include_roles: false,
			},
		);
		if (people.some((one) => human(one) && !gone(one.pk, groupId))) return;
	}
	call.refuse(
		'nobody who can sign in would have full rights after this. Give them to another person first, or do this in authentik',
	);
}
/** The same for one person, who may have no full rights at all. */
async function keepOwner(call: Call, userId: Raw, group?: Raw) {
	const found = await call.user(userId);
	if (found.is_superuser !== false && human(found))
		await lastOwner(
			call,
			(one, from) => one === userId && (group === undefined || from === group),
		);
}

const user =
	(call: Call) =>
	(raw: Loose): Loose => ({
		id: raw.pk,
		url: call.page(`identity/users/${raw.pk}`),
		...part(raw, [
			'username',
			'name',
			'email',
			'type',
			'path',
			'is_active',
			'is_superuser',
			'last_login',
			'date_joined',
			'last_updated',
			'password_change_date',
			'password_locked',
		]),
		groups: raw.groups_obj ? names(raw.groups_obj) : undefined,
		roles: raw.roles_obj ? names(raw.roles_obj) : undefined,
		attributes: clean(raw.attributes),
	});

async function users(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { userId } = args;
	const path = { userId };
	switch (id) {
		case 'users.list': {
			const {
				search,
				username,
				email,
				groupId,
				roleId,
				active,
				superuser,
				type,
				pathPrefix,
				neverSignedIn,
				lastLoginBefore,
				joinedAfter,
				sort,
			} = args;
			const query = given({
				search,
				username,
				email,
				type,
				groups_by_pk: groupId,
				roles_by_pk: roleId,
				is_active: active,
				is_superuser: superuser,
				path_startswith: pathPrefix,
				last_login__isnull: neverSignedIn,
				last_login__lt: lastLoginBefore,
				date_joined__gt: joinedAfter,
				ordering: sort ?? 'username',
				...pages(args),
			});
			return paged(await call.main({}, { query }), 'users', user(call));
		}
		case 'users.get':
			return one('user', await call.main(path), user(call));
		case 'users.create': {
			const { groupIds, ...rest } = args;
			return {
				user: user(call)(
					await call.saved({}, given({ ...rest, groups: groupIds })),
				),
			};
		}
		case 'users.update': {
			const { userId: _, attributes, ...rest } = args;
			const { attributes: saved } =
				attributes === undefined ? {} : await call.user(userId);
			return {
				user: user(call)(
					await call.saved(
						path,
						given({ ...rest, attributes: merged(call, saved, attributes) }),
					),
				),
			};
		}
		case 'users.disable':
			await call.other(userId);
			await keepOwner(call, userId);
			return { user: user(call)(await call.saved(path, { is_active: false })) };
		case 'users.enable':
			return { user: user(call)(await call.saved(path, { is_active: true })) };
		case 'users.setPassword':
			await call.other(userId);
			await call.change(path, { password: args.password });
			return { done: true };
		case 'users.sendRecoveryEmail': {
			let { emailStageId } = args;
			if (emailStageId === undefined) {
				const stages = await call.all('/stages/email/');
				if (stages.length !== 1)
					call.refuse(
						stages.length
							? `there are several email stages. Give emailStageId, one of ${choices(stages)}`
							: 'there is no email stage. An administrator can add one in authentik',
					);
				emailStageId = stages[0]?.pk;
			}
			await call.change(
				path,
				given({ email_stage: emailStageId, token_duration: args.validFor }),
			);
			return { done: true };
		}
		case 'users.delete': {
			await call.other(userId);
			await keepOwner(call, userId);
			const check = await lastRule(call, 'user', userId);
			await elsewhere(call, 'user', userId, args.deleteSyncedAccounts);
			await call.change(path);
			await check();
			return { deleted: true };
		}
		case 'users.listPaths':
			return part(await call.main(), ['paths']);
		case 'users.createServiceAccount': {
			const { name, createGroup = false, expiring = true, expires } = args;
			// The reply has the app password.
			const { user_pk, username, group_pk } = Object(
				await call.main(
					{},
					{
						body: given({ name, create_group: createGroup, expiring, expires }),
					},
				),
			);
			if (!Number.isInteger(user_pk)) call.odd();
			return {
				user: { id: user_pk, username },
				groupId: group_pk,
				passwordPage: call.page('core/tokens'),
			};
		}
		case 'users.listDevices':
			return devices(await call.main({}, { query: { user: userId } }));
		default: {
			const { kind, deviceId } = args;
			const { devices: found } = devices(
				await call.look('/authenticators/admin/all/', {}, { user: userId }),
			);
			if (
				!list(found).some(
					(device) => device.kind === kind && device.id === deviceId,
				)
			)
				call.refuse('this user has no such device. See users.listDevices', 404);
			await call.change({ kind, deviceId });
			return { deleted: true };
		}
	}
}

/** Names with their ids, to choose from. */
const choices = (records: Loose[]) =>
	records
		.slice(0, 20)
		.map((record) => `${plain(record.name)} (${record.pk})`)
		.join(', ');

const devices = (raw: Raw) =>
	every(raw, 'devices', (device) => ({
		id: String(device.pk),
		kind:
			/authenticator_([a-z]+)/.exec(String(device.meta_model_name))?.[1] ??
			kind(device) ??
			'other',
		...part(device, ['name', 'confirmed', 'created', 'last_used']),
		details: device.extra_description,
	}));

async function sessions(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { userId, kind: token } = args;
	switch (id) {
		case 'sessions.list': {
			const query = given({
				user__username: args.username,
				search: args.search,
				...pages(args),
			});
			return paged(await call.main({}, { query }), 'sessions', (session) => {
				const { user_agent: browser, os } = Object(session.user_agent);
				const version = Object(browser).major;
				return {
					id: session.uuid,
					userId: session.user,
					ip: session.last_ip,
					city: Object(session.geo_ip).city,
					country: Object(session.geo_ip).country,
					network: Object(session.asn).as_org,
					browser: version
						? `${browser.family} ${version}`
						: Object(browser).family,
					system: Object(os).family,
					...part(session, ['last_used', 'expires']),
				};
			});
		}
		case 'sessions.end':
			await call.change({ sessionId: args.sessionId });
			return { done: true };
		case 'sessions.endAll': {
			await call.user(userId);
			const { deleted } = Object(
				await call.main({}, { query: { user_pks: userId } }),
			);
			if (!Number.isInteger(deleted)) call.odd();
			return { ended: deleted };
		}
		case 'consents.list': {
			const application =
				args.application === undefined
					? undefined
					: (await call.application(args.application)).pk;
			return paged(
				await call.main(
					{},
					{ query: given({ user: userId, application, ...pages(args) }) },
				),
				'consents',
				(consent) => ({
					id: consent.pk,
					user: person(consent.user),
					application: part(consent.application, ['slug', 'name']),
					...part(consent, ['permissions', 'expires']),
				}),
			);
		}
		case 'consents.revoke':
			await call.change({ consentId: args.consentId });
			return { done: true };
		case 'grants.list':
			return paged(
				await call.main(
					{ kind: token },
					{
						query: given({
							user: userId,
							provider: args.providerId,
							...pages(args),
						}),
					},
				),
				'grants',
				(grant) => ({
					id: grant.pk,
					user: person(grant.user),
					provider: numbered(grant.provider),
					application: Object(grant.provider).assigned_application_slug,
					scopes: grant.scope,
					...part(grant, ['expires', 'revoked']),
				}),
			);
		default:
			await call.change({ kind: token, grantId: args.grantId });
			return { done: true };
	}
}

const group =
	(call: Call) =>
	(raw: Loose): Loose => ({
		id: raw.pk,
		url: call.page(`identity/groups/${raw.pk}`),
		...part(raw, ['name', 'is_superuser']),
		parentIds: raw.parents,
		childIds: raw.children,
		roles: names(raw.roles_obj),
		member_count: Array.isArray(raw.users) ? raw.users.length : undefined,
		members: Array.isArray(raw.users_obj)
			? raw.users_obj.slice(0, 100).map(person)
			: undefined,
		attributes: clean(raw.attributes),
	});

async function groups(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { groupId, userId } = args;
	const path = { groupId };
	const known = (id: Raw) =>
		call.known('/core/groups/{groupId}/', { groupId: id }, 'group');
	const mine = async (what: string) => {
		if (list((await call.me()).groups).some((one) => one.pk === groupId))
			call.refuse(
				`the user of the token is in this group, and the connection could lose its rights. ${what} in authentik`,
			);
	};
	switch (id) {
		case 'groups.list': {
			const query = given({
				search: args.search,
				name: args.name,
				members_by_pk: userId,
				is_superuser: args.superuser,
				include_users: false,
				ordering: 'name',
				...pages(args),
			});
			return paged(await call.main({}, { query }), 'groups', group(call));
		}
		case 'groups.get':
			return one('group', await call.main(path), group(call));
		case 'groups.create':
			return { group: group(call)(await call.saved({}, args)) };
		case 'groups.update': {
			const { name, parentIds, roleIds, attributes } = args;
			if (parentIds !== undefined || roleIds !== undefined)
				await mine('Change its parents and roles');
			const saved =
				parentIds === undefined && attributes === undefined
					? {}
					: await known(groupId);
			const above = await call.above(Array.isArray(parentIds) ? parentIds : []);
			// authentik takes a circle of groups without a word.
			if (above.some((one) => one.pk === groupId))
				call.refuse('a group cannot be below itself');
			const kept = merged(call, saved.attributes, attributes);
			if (
				Array.isArray(parentIds) &&
				Object.keys(Object(saved.parents)).length &&
				!saved.is_superuser &&
				(await powerful(call)).has(groupId)
			)
				await lastOwner(
					call,
					() => false,
					(one, children) => [
						...children.filter((child) => child !== groupId),
						...(parentIds.includes(one) ? [groupId] : []),
					],
				);
			if (
				Array.isArray(parentIds) &&
				parentsOf([saved]).some((one) => !parentIds.includes(one))
			)
				await leave(
					call,
					async () =>
						(await call.above(parentsOf([saved]))).filter(
							(one) => !above.some(({ pk }) => pk === one.pk),
						),
					args.deleteSyncedAccounts,
				);
			return {
				group: group(call)(
					await call.saved(
						path,
						given({
							name,
							parents: parentIds,
							roles: roleIds,
							attributes: kept,
						}),
					),
				),
			};
		}
		case 'groups.delete': {
			await mine('Delete it');
			const { is_superuser, parents } = await known(groupId);
			if (is_superuser)
				call.refuse(
					'this group gives full rights, and others could be locked out. Delete it in authentik',
				);
			if (
				Object.keys(Object(parents)).length &&
				(await powerful(call)).has(groupId)
			)
				await lastOwner(
					call,
					() => false,
					(_, children) => children.filter((child) => child !== groupId),
				);
			const check = await lastRule(call, 'group', groupId);
			await elsewhere(call, 'group', groupId, args.deleteSyncedAccounts);
			await leave(call, () => call.above([groupId]), args.deleteSyncedAccounts);
			await call.change(path);
			await check();
			return { deleted: true };
		}
		case 'groups.addMember':
			await call.change(path, { pk: userId });
			return { done: true };
		default: {
			await call.other(userId);
			const { users: members } = await known(groupId);
			if (!Array.isArray(members))
				call.refuse('the members could not be read, so nothing was changed');
			if (!members.includes(userId))
				call.refuse('this user is not a direct member of the group', 404);
			await keepOwner(call, userId, groupId);
			await call.change(path, { pk: userId });
			return { done: true };
		}
	}
}

const role =
	(call: Call) =>
	(raw: Loose): Loose => ({
		id: raw.pk,
		url: call.page(`identity/roles/${raw.pk}`),
		name: raw.name,
	});
const permission = (raw: Loose): Loose => ({
	permission: `${raw.app_label}.${raw.codename}`,
	name: raw.name,
	object:
		raw.object_pk === undefined
			? undefined
			: {
					model: `${raw.app_label}.${raw.model}`,
					id: String(raw.object_pk),
					name: raw.object_description,
				},
});

async function roles(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { roleId, userId, groupId, name } = args;
	const path = { roleId };
	const known = () => call.known('/rbac/roles/{roleId}/', path, 'role');
	const mine = async () => {
		if (list((await call.me()).roles).some((one) => one.pk === roleId))
			call.refuse(
				'the user of the token has this role, and the connection could lose its rights. Do this in authentik',
			);
	};
	const [app, codename] = String(args.permission).split('.');
	const object = args.object as { model: string; id: string } | undefined;
	const body = given({
		permissions: [args.permission],
		model: object?.model,
		object_pk: object?.id,
	});
	switch (id) {
		case 'roles.list': {
			const query = given({
				search: args.search,
				users: userId,
				groups: groupId,
				inherited: args.inherited,
				ordering: 'name',
				...pages(args),
			});
			// An unknown user or group gives an empty list.
			if (userId !== undefined) await call.user(userId);
			if (groupId !== undefined)
				await call.known('/core/groups/{groupId}/', { groupId }, 'group');
			return paged(await call.main({}, { query }), 'roles', role(call));
		}
		case 'roles.get':
			return one('role', await call.main(path), role(call));
		case 'roles.create':
		case 'roles.rename':
			return { role: role(call)(await call.saved(path, { name })) };
		case 'roles.delete': {
			await mine();
			if (String((await known()).name).startsWith('ak-managed-role'))
				call.refuse(
					'authentik made this role for one user, such as an outpost, which would stop working without it',
				);
			await call.change(path);
			return { deleted: true };
		}
		case 'roles.addMember':
			await call.change(path, { pk: userId });
			return { done: true };
		case 'roles.removeMember':
			await call.other(userId);
			if (
				!(await call.all('/rbac/roles/', {}, { users: userId })).some(
					(one) => one.pk === roleId,
				)
			)
				call.refuse(
					'this user does not have the role, or has it from a group',
					404,
				);
			await call.change(path, { pk: userId });
			return { done: true };
		case 'roles.listPermissions': {
			await known();
			const query = args.onSingleObjects ? { uuid: roleId } : { role: roleId };
			const at = args.onSingleObjects
				? '/api/v3/rbac/permissions/roles/'
				: undefined;
			return paged(
				await call.main({}, { query: { ...query, ...pages(args) }, at }),
				'permissions',
				permission,
			);
		}
		case 'roles.addPermission': {
			// An unknown right, or one for another kind of record, makes authentik fail with a fault.
			const [found] = await call.all(
				'/rbac/permissions/',
				{},
				{ codename, content_type__app_label: app },
			);
			if (!found)
				call.refuse('there is no such permission. See permissions.list', 404);
			if (object && object.model !== `${found.app_label}.${found.model}`)
				call.refuse(
					`this permission is for a record of the kind ${found.app_label}.${found.model}`,
				);
			if (!list(await call.main(path, { body })).length) call.odd();
			return { done: true };
		}
		case 'roles.removePermission': {
			await mine();
			await known();
			const has = object
				? (
						await call.all('/rbac/permissions/roles/', {}, { uuid: roleId })
					).some(
						(one) =>
							one.codename === codename &&
							String(one.object_pk) === object.id &&
							`${one.app_label}.${one.model}` === object.model,
					)
				: (
						await call.all(
							'/rbac/permissions/',
							{},
							{ role: roleId, codename, content_type__app_label: app },
						)
					).length;
			if (!has)
				call.refuse(
					'the role does not have this permission. See roles.listPermissions',
					404,
				);
			await call.change(path, body);
			return { done: true };
		}
		default:
			return paged(
				await call.main(
					{},
					{
						query: given({
							search: args.search,
							content_type__model: args.model,
							...pages(args),
						}),
					},
				),
				'permissions',
				permission,
			);
	}
}

const application =
	(call: Call) =>
	(raw: Loose): Loose => ({
		slug: raw.slug,
		url: call.page(`core/applications/${raw.slug}`),
		name: raw.name,
		launchUrl: raw.meta_launch_url,
		opens_at: call.address(raw.launch_url),
		provider: raw.provider_obj
			? { ...numbered(raw.provider_obj), kind: kind(raw.provider_obj) }
			: undefined,
		syncProviders: list(raw.backchannel_providers_obj).map((one) => ({
			...numbered(one),
			kind: kind(one),
		})),
		group: raw.group,
		description: raw.meta_description,
		publisher: raw.meta_publisher,
		match: raw.policy_engine_mode,
		hidden: raw.meta_hide,
		openInNewTab: raw.open_in_new_tab,
	});
/** An access rule, or a policy bound to something else. */
const rule = (raw: Loose): Loose => ({
	id: raw.pk,
	kind: raw.group ? 'group' : raw.user ? 'user' : 'policy',
	group: named(raw.group_obj),
	user: person(raw.user_obj),
	policy: named(raw.policy_obj),
	...part(raw, [
		'enabled',
		'negate',
		'dry_run',
		'order',
		'timeout',
		'failure_result',
		'expiring',
		'expires',
	]),
});
/** A rule for a try only is looked at, but does not count. One that ends some day leaves the application open then. */
const active = (raw: Loose) => counts(raw) && raw.expiring !== true;
/** Policies and mappings can put anything into a text, also what the user has and users.get hides (`known`). */
const told = (text: Raw, known: readonly Raw[]) =>
	plain(clean(String(text ?? ''), known));
const tests = (raw: Raw, known: readonly Raw[]) => {
	const { passing, messages, log_messages: log } = Object(raw);
	return {
		passing,
		messages: list(messages).map((text) => told(text, known)),
		log: list(log).map((entry) => told(entry.event, known)),
	};
};

async function applications(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { application: slug, accessId, userId, groupId, policyId } = args;
	const path = { application: slug };
	const {
		name,
		match,
		providerId,
		launchUrl,
		group,
		description,
		publisher,
		openInNewTab,
		hidden,
	} = args;
	const body = given({
		name,
		slug: args.slug,
		provider: providerId,
		meta_launch_url: launchUrl,
		group,
		meta_description: description,
		meta_publisher: publisher,
		open_in_new_tab: openInNewTab,
		meta_hide: hidden,
		policy_engine_mode: match,
	});
	/** For somebody without full rights, authentik answers for themselves and does not say so. */
	const askable = async () => {
		const me = await call.me();
		if (me.pk !== userId && me.is_superuser !== true)
			call.refuse(
				'only a token with full rights can ask this about another user',
				403,
			);
	};
	const rules = async () => {
		const app = await call.application(slug);
		return {
			app,
			rules: await call.all(
				'/policies/bindings/',
				{},
				{ target: app.pk, ordering: 'order' },
			),
		};
	};
	const closes = async (app: Loose) => {
		if (args.deleteSyncedAccounts === true) return;
		const { backchannel_providers_obj: synced } = app;
		if (!Array.isArray(synced))
			call.refuse('the application could not be read, so nothing was changed');
		const scim: Loose[] = [];
		for (const one of list(synced)) {
			// Up to 2026.8 an application does not say of what kind they are.
			const full = kind(one)
				? one
				: await call.provider(one.pk).catch((error) => {
						if (error instanceof ApiError && [403, 404].includes(error.status))
							call.refuse(UNSEEN, 403);
						throw error;
					});
			if (kind(full) === 'scim') scim.push(full);
		}
		shutOut(call, scim);
	};
	/**
	 * Whether a rule that comes or goes next to these can take access from somebody. The first one
	 * shuts out all others. When the last one goes, authentik can be set to let nobody in.
	 */
	const takes = (app: Loose, others: Loose[], comes: boolean) =>
		!others.some(counts) || (app.policy_engine_mode === 'all') === comes;
	/** Changes or removes a rule of this application. Unless allowEverybody is given, an active one stays. */
	const without = async <T>(
		off: boolean,
		change: (found: Loose, same: Loose) => Promise<T>,
		back: (same: Loose, found: Loose) => Promise<Raw>,
	): Promise<T> => {
		const { app, rules: all } = await rules();
		const found =
			all.find((one) => one.pk === accessId) ??
			call.refuse(
				'this application has no such rule. See applications.listAccess',
				404,
			);
		const needed = off && active(found) && !args.allowEverybody;
		if (needed && !all.some((one) => one !== found && active(one)))
			call.refuse(
				`without this rule everybody could open the application${all.some((one) => one.expiring) ? ' once the temporary ones end' : ''}. Add another one first, or say allowEverybody`,
			);
		const now = !off && counts({ ...found, ...part(args, ['enabled']) });
		const turned =
			args.negate !== undefined && args.negate !== (found.negate === true);
		if (
			counts(found) !== now
				? takes(
						app,
						all.filter((one) => one !== found),
						now,
					)
				: now && turned
		)
			await closes(app);
		// authentik fails with a fault when a change does not name them again.
		const same = Object.fromEntries(
			Object.entries(part(found, ['target', 'group', 'user', 'policy'])).filter(
				([, value]) => value,
			),
		);
		const done = await change(found, same);
		// authentik cannot do this only while another rule is there. When that one went away in the same moment, this one comes back.
		if (
			needed &&
			!(await call.all('/policies/bindings/', {}, { target: app.pk })).some(
				active,
			)
		) {
			const { pk } = Object(await back(same, found).catch(() => undefined));
			throw new Error(
				`authentik ${id}: the other active rule went away in the same moment, ${pk === undefined ? 'and this one could not be put back. Everybody can open the application now. applications.addAccess closes it again' : `so this one was put back, as ${pk}. applications.listAccess shows the rules`}.`,
			);
		}
		return done;
	};
	switch (id) {
		case 'applications.list':
			// Up to 2026.8 a list without this only has what the user may open.
			return paged(
				await call.main(
					{},
					{
						query: given({
							search: args.search,
							superuser_full_list: true,
							ordering: 'name',
							...pages(args),
						}),
					},
				),
				'applications',
				application(call),
			);
		case 'applications.get':
			return one('application', await call.main(path), application(call));
		case 'applications.create':
		case 'applications.update':
			if (match === 'all' && id === 'applications.update') {
				const app = await call.application(slug);
				if (app.policy_engine_mode !== 'all') await closes(app);
			}
			return { application: application(call)(await call.saved(path, body)) };
		case 'applications.delete':
			await call.change(path);
			return { deleted: true };
		case 'applications.checkAccess': {
			await askable();
			// A token may ask about its own user without the right to read it. What the texts repeat is not known then.
			const known = await hiddenOf(call, userId).catch((error) => {
				if (error instanceof ApiError && [403, 404].includes(error.status))
					return undefined;
				throw error;
			});
			const { passing, ...texts } = tests(
				await call.main(path, { query: { for_user: userId } }),
				known ?? [],
			);
			return { passing, ...(known && texts) };
		}
		case 'applications.listForUser': {
			await askable();
			const { version_current } = Object(await call.look('/admin/version/'));
			const [year, month] = String(version_current).split('.').map(Number);
			if (!year) call.refuse('the version of authentik could not be read', 502);
			// The list of its own came with 2026.11. Newer versions do not look at for_user in the old one.
			const at =
				year < 2026 || (year === 2026 && Number(month) < 11)
					? '/api/v3/core/applications/'
					: undefined;
			return paged(
				await call.main(
					{},
					{
						query: given({
							for_user: userId,
							search: args.search,
							ordering: 'name',
							...pages(args),
						}),
						at,
					},
				),
				'applications',
				application(call),
			);
		}
		case 'applications.listAccess': {
			const app = await call.application(slug);
			const found = (
				await call.all(
					'/policies/bindings/',
					{},
					{ target: app.pk, ordering: 'order' },
				)
			).map(rule);
			return {
				match: app.policy_engine_mode,
				rules: found,
				total: found.length,
			};
		}
		case 'applications.addAccess': {
			const { app, rules: all } = await rules();
			const same = all.find(
				(one) =>
					one.expiring !== true &&
					((groupId && one.group === groupId) ||
						(userId && one.user === userId) ||
						(policyId && one.policy === policyId)),
			);
			if (same)
				call.refuse(
					`there is a rule for this already, ${same.pk}. applications.updateAccess changes it`,
					409,
				);
			if (takes(app, all, true)) await closes(app);
			const order =
				args.order ?? Math.max(-1, ...all.map((one) => Number(one.order))) + 1;
			return {
				rule: rule(
					await call.saved(
						{},
						given({
							target: app.pk,
							group: groupId,
							user: userId,
							policy: policyId,
							negate: args.negate,
							enabled: true,
							order,
						}),
					),
				),
			};
		}
		case 'applications.updateAccess':
			return without(
				args.enabled === false,
				async (_, same) => ({
					rule: rule(
						await call.saved(
							{ accessId },
							{ ...same, ...part(args, ['enabled', 'negate', 'order']) },
						),
					),
				}),
				// Only what this call changed, so that an edit of somebody else stays.
				(same, found) =>
					call.saved(
						{ accessId },
						{
							...same,
							...part(
								found,
								['enabled', 'negate', 'order'].filter(
									(name) => args[name] !== undefined,
								),
							),
						},
					),
			);
		default:
			return without(
				true,
				async () => {
					await call.change({ accessId });
					return { deleted: true };
				},
				(same, found) =>
					call.then(
						'POST',
						'/policies/bindings/',
						{},
						{
							...same,
							...part(found, [
								'enabled',
								'negate',
								'order',
								'timeout',
								'failure_result',
							]),
						},
					),
			);
	}
}

/** Addresses to put into an application, which authentik works out. */
const SAML_URLS = {
	issuer: 'url_issuer',
	ssoRedirect: 'url_sso_redirect',
	ssoPost: 'url_sso_post',
	ssoInit: 'url_sso_init',
	sloRedirect: 'url_slo_redirect',
	sloPost: 'url_slo_post',
};

const renamed = (raw: Loose, map: Record<string, string>): Loose =>
	Object.fromEntries(
		Object.entries(map)
			.filter(([, theirs]) => raw[theirs] !== undefined)
			.map(([ours, theirs]) => [ours, raw[theirs]]),
	);

function provider(call: Call, raw: Loose): Loose {
	const type = kind(raw);
	const map = type ? SETTINGS[type] : undefined;
	// A list only has what all kinds of provider share.
	const settings =
		map &&
		Object.values(map).some(
			(theirs) => theirs !== 'property_mappings' && raw[theirs] !== undefined,
		)
			? {
					...renamed(raw, map),
					...renamed(raw, FLOWS),
					redirectUris:
						type === 'oauth2'
							? list(raw.redirect_uris).map((uri) => ({
									url: uri.url,
									matching: uri.matching_mode,
									type: uri.redirect_uri_type,
								}))
							: undefined,
					addresses:
						type === 'saml' && raw.url_sso_post !== '-'
							? renamed(raw, SAML_URLS)
							: undefined,
				}
			: undefined;
	return {
		id: raw.pk,
		url: call.page(`core/providers/${raw.pk}`),
		name: raw.name,
		kind: type,
		application:
			raw.assigned_application_slug ??
			raw.assigned_backchannel_application_slug,
		settings,
	};
}

/** What users.get does not show of a user, to leave it out where a mapping passes it on under another name. */
async function hiddenOf(call: Call, userId: Raw): Promise<Raw[]> {
	const { attributes, groups_obj } = await call.user(userId);
	// authentik gives a user what the groups above theirs have, too.
	const groups = async () => {
		const own = list(groups_obj).length
			? await call.all(
					'/core/groups/',
					{},
					{ members_by_pk: userId, include_users: false },
				)
			: [];
		if (list(groups_obj).some(({ pk }) => !own.some((one) => one.pk === pk)))
			call.refuse('some groups are missing', 403);
		return [...own, ...(await call.above(parentsOf(own)))];
	};
	const all = await groups().catch((error) => {
		if (error instanceof ApiError && [403, 404].includes(error.status))
			call.refuse(
				'this token cannot see all groups of the user, so it cannot tell what to hide. Its role needs authentik_core.view_group',
				403,
			);
		throw error;
	});
	return [attributes, ...all.map((one) => one.attributes)].flatMap((one) =>
		secrets(one),
	);
}

async function providers(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { providerId, protocol, userId, groupId } = args;
	const path = given({ providerId, protocol });
	const flow = async (slug: string, field: string) => {
		const [found] = await call.all('/flows/instances/', {}, { slug });
		return (
			found?.pk ??
			call.refuse(
				`this authentik has no flow ${slug}. Give ${field}, from flows.list`,
			)
		);
	};
	/** The settings given, in the words of authentik. */
	const body = (type: string): Loose => ({
		...Object.fromEntries(
			Object.entries({ ...SETTINGS[type], ...FLOWS })
				.filter(([ours]) => args[ours] !== undefined)
				.map(([ours, theirs]) => [theirs, args[ours]]),
		),
		...given({
			name: args.name,
			redirect_uris: Array.isArray(args.redirectUris)
				? args.redirectUris.map(
						({ url, matching = 'strict', type = 'authorization' }) => ({
							url,
							matching_mode: matching,
							redirect_uri_type: type,
						}),
					)
				: undefined,
		}),
	});
	const flows = async () => ({
		authorization_flow:
			args.authorizationFlowId ??
			(await flow(
				'default-provider-authorization-implicit-consent',
				'authorizationFlowId',
			)),
		invalidation_flow:
			args.invalidationFlowId ??
			(await flow('default-provider-invalidation-flow', 'invalidationFlowId')),
	});
	const signer = async () => {
		if (args.signingKeyId !== undefined) return args.signingKeyId;
		const keys = await call.all(
			'/crypto/certificatekeypairs/',
			{},
			{ has_key: true },
		);
		if (keys.length !== 1)
			call.refuse(
				keys.length
					? `there are several certificates. Give signingKeyId, one of ${choices(keys)}`
					: 'there is no certificate with a private key. certificates.generate makes one',
			);
		return keys[0]?.pk;
	};
	/** The mappings authentik chooses on its own page for a new provider. */
	const defaults = async (list: string, wanted: RegExp) => {
		if (args.mappingIds !== undefined) return args.mappingIds;
		const found = (await call.all(list)).filter((mapping) =>
			wanted.test(String(mapping.managed)),
		);
		return found.length
			? found.map((mapping) => mapping.pk)
			: call.refuse(
					'the mappings that come with authentik are not there. Give mappingIds, from mappings.list',
				);
	};
	const made = async (path: Loose, body: Loose) => ({
		provider: provider(call, await call.saved(path, body)),
	});
	/** authentik also takes a proxy provider for an OpenID Connect one, and then changes what it works out itself. */
	const change = async (type: string) => {
		const is = kind(await call.provider(providerId));
		if (is !== type)
			call.refuse(
				`this provider is of the kind ${is ?? 'unknown'}, not ${type}`,
			);
		return made({ providerId }, body(type));
	};
	switch (id) {
		case 'providers.list': {
			const query = given({
				search: args.search,
				application__isnull: args.unused,
				ordering: 'name',
				...pages(args),
			});
			return paged(await call.main({}, { query }), 'providers', (raw) => ({
				...provider(call, raw),
				settings: undefined,
			}));
		}
		case 'providers.get': {
			const raw = Object(await call.main(path));
			const type = kind(raw);
			if (raw.pk === undefined || !type || !(type in SETTINGS))
				return one('provider', raw, (found) => provider(call, found));
			return {
				provider: provider(
					call,
					await call.known(
						'/providers/{type}/{providerId}/',
						{ type, providerId },
						'provider',
					),
				),
			};
		}
		case 'providers.createOAuth2':
			return made(
				{},
				{
					client_type: 'confidential',
					// Without any, authentik lets nobody sign in.
					grant_types: ['authorization_code', 'refresh_token'],
					...(await flows()),
					...body('oauth2'),
					signing_key: await signer(),
					property_mappings: await defaults(
						'/propertymappings/provider/scope/',
						/\/oauth2\/scope-(openid|email|profile)$/,
					),
				},
			);
		case 'providers.createSaml':
			return made(
				{},
				{
					sign_assertion: true,
					...(await flows()),
					...body('saml'),
					signing_kp: await signer(),
					property_mappings: await defaults(
						'/propertymappings/provider/saml/',
						/^goauthentik\.io\/providers\/saml/,
					),
				},
			);
		case 'providers.createProxy':
			return made({}, { ...(await flows()), ...body('proxy') });
		case 'providers.updateOAuth2':
			return change('oauth2');
		case 'providers.updateSaml':
			return change('saml');
		case 'providers.updateProxy':
			return change('proxy');
		case 'providers.getSetupUrls':
			return part(await call.main(path), [
				'issuer',
				'authorize',
				'token',
				'user_info',
				'provider_info',
				'logout',
				'jwks',
			]);
		case 'providers.previewClaims':
			return {
				claims: clean(
					Object(await call.main(path, { query: { for_user: userId } }))
						.preview,
					await hiddenOf(call, userId),
				),
			};
		case 'providers.getSamlMetadata':
			return part(await call.main(path), ['metadata']);
		case 'providers.getSyncStatus':
			return part(await call.main(path), [
				'is_running',
				'last_successful_sync',
				'last_sync_status',
			]);
		case 'providers.syncObject': {
			if (userId !== undefined) await call.user(userId);
			else await call.known('/core/groups/{groupId}/', { groupId }, 'group');
			const { messages } = Object(
				await call.main(path, {
					body: {
						sync_object_model: `authentik.core.models.${userId === undefined ? 'Group' : 'User'}`,
						sync_object_id: String(userId ?? groupId),
						override_dry_run: false,
					},
				}),
			);
			if (!Array.isArray(messages)) call.odd();
			return { messages: list(messages).map((entry) => plain(entry.event)) };
		}
		default:
			await call.change(path);
			return { deleted: true };
	}
}

/** The id of an invitation is the key in its link, and events name the invitation they are about. */
const INVITATION = /(\/invitations\/)[0-9a-f-]{32,36}/gi;

const event = (raw: Loose): Loose => {
	// The text of a mail has the link for a new password or an invitation in it.
	const {
		http_request,
		body: _,
		invitation_uuid: __,
		model,
		...rest
	} = Object(raw.context);
	const context = given({
		model:
			Object(model).model_name === 'invitation'
				? { ...model, pk: HIDDEN }
				: model,
		...rest,
	});
	const { pk, username, email } = Object(raw.user);
	return {
		id: raw.pk,
		...part(raw, ['action', 'app', 'client_ip', 'created']),
		user: { id: pk, username, email },
		// The rest of an address can hold a code that signs somebody in.
		request: http_request && {
			...part(http_request, ['method', 'user_agent']),
			path: String(http_request.path ?? '').replace(INVITATION, `$1${HIDDEN}`),
		},
		context: clean(context),
	};
};

async function events(call: Call, id: Id, args: Loose): Promise<Raw> {
	const filter = given({
		action: args.action,
		username: args.username,
		client_ip: args.clientIp,
	});
	switch (id) {
		case 'events.list': {
			const query = given({
				...filter,
				context_authorized_app: args.application,
				ordering: args.sort ?? '-created',
				...pages(args),
			});
			return paged(await call.main({}, { query }), 'events', event);
		}
		case 'events.get':
			return one('event', await call.main({ eventId: args.eventId }), event);
		case 'events.getVolume':
			return every(
				await call.main(
					{},
					{ query: { ...filter, history_days: args.days ?? 7 } },
				),
				'volume',
				(step) => part(step, ['time', 'action', 'count']),
			);
		case 'events.getTopApplications':
			return every(
				await call.main(
					{},
					{ query: { action: 'authorize_application', top_n: args.top ?? 15 } },
				),
				'applications',
				(top) => ({
					name: Object(top.application).name,
					sign_ins: top.counted_events,
					users: top.unique_users,
				}),
			);
		case 'notifications.list': {
			const query = given({
				seen: args.unread === undefined ? undefined : !args.unread,
				ordering: '-created',
				...pages(args),
			});
			return paged(await call.main({}, { query }), 'notifications', (note) => {
				const { pk: eventId, action } = Object(note.event);
				return {
					id: note.pk,
					severity: note.severity,
					// For most events this is the whole event as text, with what events.get leaves out.
					text: String(note.body).startsWith(`${action}: {`)
						? undefined
						: plain(note.body),
					read: note.seen,
					created: note.created,
					eventId,
					action,
				};
			});
		}
		default:
			await call.change({});
			return { done: true };
	}
}

const MATCHER = 'ak-policy-event-matcher-form';

/** Notification rules with the event matchers bound to them. */
async function withMatchers(call: Call, rules: Loose[]): Promise<Loose[]> {
	const bound = rules.length
		? await call.all(
				'/policies/bindings/',
				{},
				{ target_in: rules.map((rule) => rule.pk) },
			)
		: [];
	return rules.map((rule) => withThese(rule, bound));
}
const withThese = (rule: Loose, bound: Loose[]): Loose => ({
	id: rule.pk,
	...part(rule, ['name', 'severity']),
	transportIds: rule.transports,
	group: named(rule.destination_group_obj),
	notifyActor: rule.destination_event_user,
	matches: bound
		.filter(({ target, enabled }) => target === rule.pk && enabled !== false)
		.map(({ policy, policy_obj: matcher }) => ({
			policy: String(Object(matcher).name ?? policy),
			action: Object(matcher).action,
			clientIp: Object(matcher).client_ip,
			app: Object(matcher).app,
			model: Object(matcher).model,
		})),
});

async function rules(call: Call, id: Id, args: Loose): Promise<Raw> {
	const {
		ruleId,
		transportId,
		name,
		action,
		clientIp,
		groupId,
		notifyActor,
		transportIds,
		severity,
	} = args;
	const path = { ruleId };
	const body = given({
		name,
		severity,
		destination_group: groupId,
		destination_event_user: notifyActor,
		transports: transportIds,
	});
	const shown = async (raw: Loose) => ({
		rule: (await withMatchers(call, [raw]))[0],
	});
	switch (id) {
		case 'notificationTransports.list':
			return paged(
				await call.main({}, { query: pages(args) }),
				'transports',
				(way) => ({
					id: way.pk,
					...part(way, ['name', 'mode', 'send_once', 'email_subject_prefix']),
				}),
			);
		case 'notificationTransports.test': {
			const { messages } = Object(await call.main({ transportId }));
			if (!Array.isArray(messages)) call.odd();
			// Up to 2026.8.6 the whole answer of a webhook comes after its status.
			return {
				sent: true,
				status: messages.map(String).find((text) => /^\d{3}$/.test(text)),
			};
		}
		case 'notificationRules.list': {
			const raw = Object(
				await call.main(
					{},
					{
						query: given({
							search: args.search,
							ordering: 'name',
							...pages(args),
						}),
					},
				),
			);
			return {
				...paged(raw, 'rules', (rule) => rule),
				rules: Array.isArray(raw.results)
					? await withMatchers(call, list(raw.results))
					: raw.results,
			};
		}
		case 'notificationRules.get': {
			const raw = Object(await call.main(path));
			return raw.pk === undefined ? { rule: undefined } : shown(raw);
		}
		case 'notificationRules.create': {
			// By itself neither the rule nor the matcher does anything.
			let matcher: Loose | undefined;
			let made: Loose | undefined;
			try {
				matcher = Object(
					await call.then(
						'POST',
						'/policies/event_matcher/',
						{},
						given({ name, action, client_ip: clientIp }),
					),
				) as Loose;
				if (matcher.pk === undefined) call.odd();
				made = await call.saved(
					{},
					{
						severity: 'notice',
						destination_event_user: false,
						transports: [],
						...body,
					},
				);
				const bound = Object(
					await call.then(
						'POST',
						'/policies/bindings/',
						{},
						{ target: made.pk, policy: matcher.pk, order: 0, enabled: true },
					),
				);
				if (bound.pk === undefined) call.odd();
			} catch (error) {
				// Half a rule would only be in the way of the next try. What was refused is not there.
				const refused = error instanceof ApiError && error.status < 500;
				let left = !refused && !made;
				const keep = () => {
					left = true;
				};
				if (made)
					await call
						.then('DELETE', '/events/rules/{id}/', { id: made.pk })
						.catch(keep);
				if (matcher?.pk !== undefined)
					await call
						.then('DELETE', '/policies/all/{id}/', { id: matcher.pk })
						.catch(keep);
				call.changed = left;
				if (!left) throw error;
				throw new Error(
					`authentik ${id}: it did not work, and a part can be left: a notification rule or an event matcher policy, both with the name ${name}. Alone neither does anything. notificationRules.list and policies.list show them, and authentik can delete them. Check the outcome before retrying.`,
				);
			}
			// Not read again: the rule works from here on, and a failed look would say otherwise.
			return {
				rule: withThese(made, [
					{ target: made.pk, policy: matcher.pk, policy_obj: matcher },
				]),
			};
		}
		case 'notificationRules.update':
			return shown(await call.saved(path, body));
		default: {
			const { name: own } = await call.known(
				'/events/rules/{ruleId}/',
				path,
				'notification rule',
			);
			const bound = await call.all(
				'/policies/bindings/',
				{},
				{ target: ruleId },
			);
			await call.change(path);
			for (const { policy, policy_obj: matcher } of bound) {
				const { component, bound_to, name: called } = Object(matcher);
				if (component !== MATCHER || bound_to !== 1 || called !== own) continue;
				const left = await call
					.then('DELETE', '/policies/all/{policy}/', { policy })
					.catch(() => true);
				if (left)
					return {
						deleted: true,
						note: `The rule is gone. Its event matcher ${policy} could not be deleted. It does nothing by itself`,
					};
			}
			return { deleted: true };
		}
	}
}

const invitation = (raw: Loose): Loose => ({
	name: raw.name,
	flow: Object(raw.flow_obj).slug,
	expires: raw.expires,
	singleUse: raw.single_use,
	data: clean(raw.fixed_data),
	created_by: person(raw.created_by),
});

/** The id of an invitation is all somebody needs to use it, so it never comes back. They go by name. */
async function invitations(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { name, flow, expires, singleUse = true, data } = args;
	const PATH = '/stages/invitation/invitations/';
	const only = (found: Loose[]): Loose => {
		if (found.length > 1)
			call.refuse(
				`there are ${found.length} invitations with this name. They can only be told apart in authentik`,
				409,
			);
		return (
			found[0] ??
			call.refuse(
				'there is no invitation with this name. See invitations.list',
				404,
			)
		);
	};
	switch (id) {
		case 'invitations.list':
			return paged(
				await call.main(
					{},
					{
						query: given({
							search: args.search,
							flow__slug: flow,
							...pages(args),
						}),
					},
				),
				'invitations',
				invitation,
			);
		case 'invitations.create': {
			if (Date.parse(String(expires)) <= Date.now())
				call.refuse('expires is over already');
			const { pk, designation } = await call.known(
				'/flows/instances/{flow}/',
				{ flow },
				'flow',
			);
			if (designation !== 'enrollment')
				call.refuse(
					`${flow} is not an enrollment flow. See flows.list with designation enrollment`,
				);
			const stages = await call.all('/stages/invitation/stages/');
			if (
				!stages.some((stage) =>
					list(stage.flow_set).some((one) => one.slug === flow),
				)
			)
				call.refuse(
					`${flow} has no invitation stage, so it would not look at the invitation`,
				);
			if ((await call.all(PATH, {}, { name })).length)
				call.refuse('there is an invitation with this name already', 409);
			return {
				invitation: invitation(
					await call.saved(
						{},
						given({
							name,
							flow: pk,
							expires,
							single_use: singleUse,
							fixed_data: data,
						}),
					),
				),
			};
		}
		case 'invitations.getLink': {
			const { results } = Object(
				await call.main({}, { query: { name, page: 1, page_size: 2 } }),
			);
			if (!Array.isArray(results))
				call.refuse('the list could not be read', 502);
			const { pk, flow_obj, expires: until, single_use } = only(list(results));
			const { slug } = Object(flow_obj);
			if (!slug)
				call.refuse(
					'this invitation is for no certain flow. Its link has to be put together in authentik',
				);
			return {
				link: call.link(slug, pk),
				expires: until,
				singleUse: single_use,
			};
		}
		case 'invitations.sendEmail': {
			const { pk, flow_obj } = only(await call.all(PATH, {}, { name }));
			if (!Object(flow_obj).slug)
				call.refuse(
					'this invitation is for no certain flow, so authentik cannot send it',
				);
			await call.change(
				{ name: pk },
				given({ email_addresses: args.to, cc_addresses: args.cc }),
			);
			return { done: true };
		}
		default:
			await call.change({ name: only(await call.all(PATH, {}, { name })).pk });
			return { deleted: true };
	}
}

const flowOf =
	(call: Call) =>
	(raw: Loose): Loose => ({
		id: raw.pk,
		slug: raw.slug,
		url: call.page(`flow/flows/${raw.slug}`),
		...part(raw, [
			'name',
			'title',
			'designation',
			'authentication',
			'denied_action',
		]),
		stage_count: Array.isArray(raw.stages) ? raw.stages.length : undefined,
	});

async function flows(call: Call, id: Id, args: Loose): Promise<Raw> {
	switch (id) {
		case 'flows.list': {
			const query = given({
				search: args.search,
				designation: args.designation,
				ordering: 'slug',
				...pages(args),
			});
			return paged(await call.main({}, { query }), 'flows', flowOf(call));
		}
		case 'flows.get':
			return one('flow', await call.main({ flow: args.flow }), flowOf(call));
		case 'flows.listStages': {
			const { pk } = await call.known(
				'/flows/instances/{flow}/',
				{ flow: args.flow },
				'flow',
			);
			const steps = await call.all(
				'/flows/bindings/',
				{},
				{ target: pk, ordering: 'order' },
			);
			const bound = steps.length
				? await call.all(
						'/policies/bindings/',
						{},
						{
							target_in: steps.map((step) => step.policybindingmodel_ptr_id),
							ordering: 'order',
						},
					)
				: [];
			return {
				stages: steps.map((step) => ({
					id: String(step.stage),
					name: Object(step.stage_obj).name,
					kind: kind(step.stage_obj),
					order: step.order,
					match: step.policy_engine_mode,
					on_invalid: step.invalid_response_action,
					// They are asked for by the one id of the step, and name it by the other.
					policies: bound
						.filter(
							({ target }) =>
								target === step.pk || target === step.policybindingmodel_ptr_id,
						)
						.map(rule),
				})),
			};
		}
		default: {
			const stage = (raw: Loose) => ({
				id: raw.pk,
				name: raw.name,
				kind: kind(raw),
				flows: list(raw.flow_set).map((flow) => flow.slug),
			});
			const query = given({ search: args.search, ordering: 'name' });
			if (args.kind === undefined)
				return paged(
					await call.main({}, { query: { ...query, ...pages(args) } }),
					'stages',
					stage,
				);
			const stages = (await call.all('/stages/all/', {}, query))
				.map(stage)
				.filter((one) => one.kind === args.kind);
			return { stages, total: stages.length };
		}
	}
}

const policy = (raw: Loose): Loose => ({
	id: raw.pk,
	name: raw.name,
	kind: kind(raw),
	...part(raw, ['bound_to', 'created', 'last_updated']),
});
/** What every policy has. The rest are the settings of its kind. */
const COMMON = [
	'pk',
	'name',
	'component',
	'verbose_name',
	'verbose_name_plural',
	'meta_model_name',
	'bound_to',
	'created',
	'last_updated',
];
const MAPPINGS: Record<string, string> = {
	oauth2: 'provider/scope',
	ldap_source: 'source/ldap',
	...Object.fromEntries(
		[
			'saml',
			'scim',
			'google_workspace',
			'microsoft_entra',
			'rac',
			'radius',
		].map((name) => [name, `provider/${name}`]),
	),
};
const mapping = (raw: Loose): Loose => {
	const from = String(raw.meta_model_name).startsWith('authentik_sources_')
		? '_source'
		: '';
	return {
		id: raw.pk,
		name: raw.name,
		kind: kind(raw) && `${kind(raw)}${from}`,
		managed: raw.managed,
		scope: raw.scope_name,
	};
};

async function policies(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { policyId, mappingId, userId, groupId, context } = args;
	switch (id) {
		case 'policies.list': {
			const query = given({
				search: args.search,
				bindings__isnull: args.unused,
				ordering: 'name',
				...pages(args),
			});
			return paged(await call.main({}, { query }), 'policies', policy);
		}
		case 'policies.get':
			return one('policy', await call.main({ policyId }), (raw) => ({
				...policy(raw),
				settings: clean(
					Object.fromEntries(
						Object.entries(raw).filter(([name]) => !COMMON.includes(name)),
					),
				),
			}));
		case 'policies.test': {
			const known = await hiddenOf(call, userId);
			return tests(
				await call.main(
					{ policyId },
					{ body: { user: userId, context: context ?? {} } },
				),
				known,
			);
		}
		case 'reputation.list': {
			const query = given({
				identifier: args.identifier,
				ip: args.ip,
				ordering: 'score',
				...pages(args),
			});
			return paged(await call.main({}, { query }), 'scores', (score) => ({
				id: score.pk,
				...part(score, ['identifier', 'ip', 'score', 'updated']),
				country: Object(score.ip_geo_data).country,
				network: Object(score.ip_asn_data).as_org,
			}));
		}
		case 'reputation.reset':
			await call.change({ scoreId: args.scoreId });
			return { done: true };
		case 'mappings.list': {
			const at =
				args.kind === undefined
					? undefined
					: `/api/v3/propertymappings/${MAPPINGS[String(args.kind)]}/`;
			return paged(
				await call.main(
					{},
					{
						query: given({
							search: args.search,
							ordering: 'name',
							...pages(args),
						}),
						at,
					},
				),
				'mappings',
				mapping,
			);
		}
		case 'mappings.get':
			return one('mapping', await call.main({ mappingId }), (raw) => ({
				...mapping(raw),
				expression:
					typeof raw.expression === 'string' ? veil(raw.expression) : undefined,
			}));
		default: {
			const known = [
				...(userId === undefined ? [] : await hiddenOf(call, userId)),
				...(groupId === undefined
					? []
					: (await call.above([groupId])).flatMap((one) =>
							secrets(one.attributes),
						)),
			];
			const { successful, result } = Object(
				await call.main(
					{ mappingId },
					{
						body: given({
							user: userId,
							group: groupId,
							context: context ?? {},
						}),
					},
				),
			);
			if (successful === false)
				return { successful, error: told(result, known) };
			try {
				return { successful, result: clean(JSON.parse(String(result)), known) };
			} catch {
				return { successful, result: clean(result, known) };
			}
		}
	}
}

/** Which kind of provider an outpost can serve. */
const SERVES: Record<string, string> = {
	proxy: 'proxy',
	ldap: 'ldap',
	radius: 'radius',
	rac: 'rac',
};

async function system(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { certificateId, outpostId, providerId, search } = args;
	const query = given({ search, ...pages(args) });
	const source = (raw: Loose) => ({
		id: raw.pk,
		kind: kind(raw) ?? 'built_in',
		...part(raw, [
			'slug',
			'name',
			'enabled',
			'user_matching_mode',
			'user_path_template',
		]),
	});
	const certificate = (raw: Loose): Loose => ({
		id: raw.pk,
		name: raw.name,
		subject: raw.cert_subject,
		expires: raw.cert_expiry,
		has_private_key: raw.private_key_available,
		...part(raw, ['key_type', 'fingerprint_sha256', 'managed']),
	});
	const outpost = (raw: Loose): Loose => ({
		id: raw.pk,
		...part(raw, ['name', 'type', 'managed']),
		providers: list(raw.providers_obj).map(numbered),
	});
	const blueprint = (raw: Loose): Loose => ({
		id: raw.pk,
		...part(raw, ['name', 'path', 'status', 'enabled', 'last_applied']),
	});
	const uses = async () => {
		const raw = await call.look(
			'/crypto/certificatekeypairs/{certificateId}/used_by/',
			{ certificateId },
		);
		if (!Array.isArray(raw))
			call.refuse('what uses the certificate could not be read', 502);
		return list(raw).map((use) => plain(use.name));
	};
	switch (id) {
		case 'sources.list':
			return paged(await call.main({}, { query }), 'sources', source);
		case 'sources.get':
			return one('source', await call.main({ source: args.source }), source);
		case 'sources.getSyncStatus':
			return part(
				await call.main({ protocol: args.protocol, source: args.source }),
				['is_running', 'last_successful_sync', 'last_sync_status'],
			);
		case 'certificates.list':
			return paged(
				await call.main(
					{},
					{ query: given({ ...query, has_key: args.hasPrivateKey }) },
				),
				'certificates',
				certificate,
			);
		case 'certificates.get': {
			const raw = await call.main({ certificateId });
			const { data } = Object(
				await call.look(
					'/crypto/certificatekeypairs/{certificateId}/view_certificate/',
					{ certificateId },
				),
			);
			return {
				...one('certificate', raw, certificate),
				pem: data,
				used_by: await uses(),
			};
		}
		case 'certificates.generate': {
			const { name, altNames, days, algorithm = 'rsa' } = args;
			return {
				certificate: certificate(
					await call.saved(
						{},
						given({
							common_name: name,
							subject_alt_name: Array.isArray(altNames)
								? altNames.join(',')
								: undefined,
							validity_days: days,
							alg: algorithm,
						}),
					),
				),
			};
		}
		case 'certificates.delete': {
			if ((await call.me()).is_superuser !== true)
				call.refuse(
					'authentik only tells a token with full rights everything that uses a certificate, so only such a token can delete one here',
					403,
				);
			const used = await uses();
			if (used.length)
				call.refuse(`it is still used by ${used.slice(0, 10).join(', ')}`, 409);
			await call.change({ certificateId });
			return { deleted: true };
		}
		case 'brands.list':
			return paged(await call.main({}, { query }), 'brands', (brand) => ({
				id: brand.brand_uuid,
				...part(brand, ['domain', 'default']),
				title: brand.branding_title,
				logo: call.address(brand.branding_logo),
				flows: Object.fromEntries(
					Object.entries(brand)
						.filter(([name, flow]) => name.startsWith('flow_') && flow)
						.map(([name, flow]) => [name.slice(5), flow]),
				),
				certificateId: brand.web_certificate,
			}));
		case 'outposts.list':
			return paged(await call.main({}, { query }), 'outposts', outpost);
		case 'outposts.getHealth':
			return every(await call.main({ outpostId }), 'copies', (copy) => ({
				host: copy.hostname,
				...part(copy, [
					'last_seen',
					'version',
					'version_should',
					'version_outdated',
				]),
			}));
		case 'outposts.addProvider':
		case 'outposts.removeProvider': {
			const { providers: served, type } = await call.known(
				'/outposts/instances/{outpostId}/',
				{ outpostId },
				'outpost',
			);
			if (!Array.isArray(served))
				call.refuse(
					'the providers of the outpost could not be read, so nothing was changed',
				);
			if (id === 'outposts.removeProvider') {
				if (!served.includes(providerId))
					call.refuse('the outpost does not serve this provider', 404);
				return {
					outpost: outpost(
						await call.saved(
							{ outpostId },
							{ providers: served.filter((one) => one !== providerId) },
						),
					),
				};
			}
			// authentik takes any provider here, and the outpost then does nothing with it.
			const is = kind(await call.provider(providerId));
			if (SERVES[String(type)] !== is)
				call.refuse(
					`this outpost serves ${type} providers, and the provider is of the kind ${is}`,
				);
			return {
				outpost: outpost(
					await call.saved(
						{ outpostId },
						{ providers: [...new Set([...served, providerId])] },
					),
				),
			};
		}
		case 'blueprints.list':
			return paged(
				await call.main({}, { query: { ...query, ordering: 'name' } }),
				'blueprints',
				blueprint,
			);
		default:
			return {
				blueprint: blueprint(
					await call.saved({ blueprintId: args.blueprintId }),
				),
			};
	}
}

const task = (raw: Loose): Loose => ({
	id: raw.message_id,
	name: raw.actor_name,
	description: raw.description,
	state: raw.state,
	status: raw.aggregated_status,
	updated: raw.mtime,
	...part(raw, ['retries', 'eta']),
});

async function tasks(call: Call, id: Id, args: Loose): Promise<Raw> {
	switch (id) {
		case 'tasks.list': {
			const query = given({
				aggregated_status: args.status,
				actor_name: args.name,
				search: args.search,
				ordering: '-mtime',
				...pages(args),
			});
			return paged(await call.main({}, { query }), 'tasks', task);
		}
		case 'tasks.get': {
			const raw = Object(await call.main({ taskId: args.taskId }));
			if (raw.message_id === undefined) return { task: undefined };
			return {
				task: {
					...task(raw),
					log: [...list(raw.previous_logs), ...list(raw.logs)]
						.sort(
							(a, b) =>
								Date.parse(String(a.timestamp)) -
								Date.parse(String(b.timestamp)),
						)
						.slice(-100)
						.map((entry) => ({
							time: entry.timestamp,
							level: entry.log_level,
							text: plain(entry.event),
						})),
				},
			};
		}
		case 'tasks.getSummary':
			return part(await call.main(), [
				'queued',
				'running',
				'done',
				'info',
				'warning',
				'error',
				'rejected',
			]);
		case 'tasks.retry':
			await call.change({ taskId: args.taskId });
			return { done: true };
		case 'schedules.list':
			return paged(
				await call.main(
					{},
					{ query: given({ search: args.search, ...pages(args) }) },
				),
				'schedules',
				(schedule) => ({
					id: schedule.id,
					name: schedule.uid ?? schedule.actor_name,
					...part(schedule, ['description', 'crontab', 'paused', 'next_run']),
					last_status: schedule.last_task_status,
				}),
			);
		default:
			await call.change({ scheduleId: args.scheduleId });
			return { done: true };
	}
}

const token = (raw: Loose): Loose => ({
	identifier: raw.identifier,
	kind: raw.intent,
	user: person(raw.user_obj),
	...part(raw, ['description', 'expiring', 'managed']),
	expires: raw.expiring === false ? undefined : raw.expires,
});

async function tokens(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { token: identifier, kind: intent, userId } = args;
	switch (id) {
		case 'tokens.list':
			return paged(
				await call.main(
					{},
					{
						query: given({
							user__username: args.username,
							intent,
							search: args.search,
							ordering: 'identifier',
							...pages(args),
						}),
					},
				),
				'tokens',
				token,
			);
		case 'tokens.create': {
			const { identifier: name, description, expiring = true } = args;
			const made = await call.saved(
				{},
				given({
					identifier: name,
					user: userId,
					intent,
					description,
					expiring,
				}),
			);
			// authentik gives a token to its maker when they may not make one for others.
			if (made.user !== userId) {
				await call.then('DELETE', '/core/tokens/{name}/', { name });
				call.changed = false;
				call.refuse(
					'the user of this token may only make tokens for itself, so it was deleted again',
					403,
				);
			}
			return { token: token(made), tokenPage: call.page('core/tokens') };
		}
		default: {
			const found = await call.known(
				'/core/tokens/{identifier}/',
				{ identifier },
				'token',
			);
			if (found.managed)
				call.refuse(
					'authentik made this token for itself, such as for an outpost',
				);
			if (found.intent === 'api' && found.user === (await call.me()).pk)
				call.refuse(
					'this may be the token of this connection. Delete it in authentik',
				);
			await call.change({ token: identifier });
			return { deleted: true };
		}
	}
}
