import { send, server, tokens } from './client';
import type { routes } from './endpoints/routes';
import {
	nginxproxymanagerEndpointInputSchemas as inputs,
	nginxproxymanagerEndpointOutputSchemas as outputs,
} from './index';

const ORIGIN = 'https://npm.example.org';
const options = JSON.stringify({
	baseUrl: ORIGIN,
	username: 'robin@example.org',
	key: 'fixture-pass',
});
type Id = keyof typeof routes;
// The stand-in keeps whatever a test or a request puts there, as the server does; what comes out of it goes through the schemas.
type Loose = any;

/** A small Nginx Proxy Manager. Each list holds its records, and `broken` says that nginx takes no change. */
let lists: Record<string, Loose[]>;
let site: Loose;
let me: Loose;
let broken: boolean;
/** Which values nginx cannot work with. */
let bad: (record: Loose) => string | undefined;
/** Answers a request before the stand-in does. */
let first: (at: string, body: Loose) => Response | undefined;
// Each test checks its own body.
let calls: {
	at: string;
	query: URLSearchParams;
	body: Loose;
	token: string | null;
}[];
let logins: Loose[];
let login: () => Response;
const wrote = () =>
	calls
		.filter(({ at }) => !at.startsWith('GET'))
		.map(({ at, body }) => ({ at, body }));
const no = (status: number, message: string) =>
	Response.json({ error: { code: status, message } }, { status });
const run = async (id: Id, args: object = {}) => {
	const result = await send(options, id, inputs[id].parse(args));
	expect(outputs[id].safeParse(result).error).toBeUndefined();
	// Each operation has its own type; the tests look at single fields.
	return result as Loose;
};
const failure = async (
	id: Id,
	args: object = {},
	as = options,
): Promise<Error & { status?: number }> =>
	send(as, id, inputs[id].parse(args)).then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(reason) => {
			// Whoever shows only the body of an error shows our words too.
			expect(reason.message).toContain(reason.body.message);
			return reason;
		},
	);
/** Refused before anything was changed. */
const refused = async (id: Id, args: object, why: string) => {
	const { message, status } = await failure(id, args);
	expect(message).toContain(why);
	expect(message).toContain('Nothing was changed');
	expect(status).toBe(400);
	expect(wrote()).toEqual([]);
};
/** Something was changed, so the error has no status that says otherwise. */
const unclear = async (id: Id, args: object, why: string) => {
	const { message, status } = await failure(id, args);
	expect(message).toContain(why);
	expect(message).not.toContain('Nothing was changed');
	expect(status).toBeUndefined();
	expect(wrote()).not.toEqual([]);
};
const taken = (id: Id, args: object) => inputs[id].safeParse(args).success;

const PROXY = '/nginx/proxy-hosts';
const STREAMS = '/nginx/streams';
const LISTS = '/nginx/access-lists';
const CERTS = '/nginx/certificates';
const REDIRECTIONS = '/nginx/redirection-hosts';
const DEAD = '/nginx/dead-hosts';
const HTTPS = {
	certificate_id: 0,
	ssl_forced: false,
	http2_support: false,
	hsts_enabled: false,
	hsts_subdomains: false,
};
const proxy = (id: number, name: string, more: object = {}) => ({
	id,
	created_on: '2026-12-27 10:00:00',
	modified_on: '2026-12-27 10:00:00',
	owner_user_id: 1,
	domain_names: [name],
	forward_scheme: 'http',
	forward_host: '10.0.0.5',
	forward_port: 8080,
	access_list_id: 0,
	allow_websocket_upgrade: true,
	block_exploits: true,
	caching_enabled: false,
	trust_forwarded_proto: false,
	advanced_config: '',
	locations: [],
	enabled: true,
	meta: {
		nginx_online: true,
		nginx_err: null,
		dns_provider_credentials: 'dns-secret',
	},
	...HTTPS,
	...more,
});
const stream = (id: number, incoming_port: number, more: object = {}) => ({
	id,
	owner_user_id: 1,
	incoming_port,
	forwarding_host: '10.0.0.5',
	forwarding_port: 5432,
	tcp_forwarding: true,
	udp_forwarding: false,
	certificate_id: 0,
	enabled: true,
	meta: { nginx_online: true },
	...more,
});
const people = (id: number, more: object = {}) => ({
	id,
	name: 'Family',
	satisfy_any: false,
	pass_auth: false,
	owner_user_id: 1,
	items: [{ username: 'kim', password: '', hint: 'c****' }],
	clients: [{ address: '10.0.0.0/8', directive: 'allow' }],
	...more,
});
const cert = (id: number, more: object = {}) => ({
	id,
	provider: 'letsencrypt',
	nice_name: 'app.example.org',
	domain_names: ['app.example.org'],
	expires_on: '2027-02-01 10:00:00',
	owner_user_id: 1,
	meta: {},
	...more,
});
const RULE = { directive: 'allow', address: '192.168.1.0/24' };
const NEW = {
	domain_names: ['new.example.org'],
	forward_scheme: 'http',
	forward_host: '10.0.0.9',
	forward_port: 80,
	access_list_id: null,
};
const PEMS = {
	certificate: '-----BEGIN CERTIFICATE-----\nMIIB\n-----END CERTIFICATE-----',
	certificate_key:
		'-----BEGIN PRIVATE KEY-----\nMIIE\n-----END PRIVATE KEY-----',
};
const STUCK =
	'nginx: [emerg] host not found in upstream "gone.example.org" in /data/nginx/stream/3.conf:10';

beforeEach(() => {
	calls = [];
	logins = [];
	tokens.clear();
	broken = false;
	bad = () => undefined;
	first = () => undefined;
	login = () =>
		Response.json({
			token: 'one.two.three',
			expires: new Date(Date.now() + 86_400_000).toISOString(),
		});
	me = {
		id: 1,
		name: 'Robin',
		nickname: 'Robin',
		email: 'robin@example.org',
		roles: ['admin'],
		is_disabled: false,
		permissions: { visibility: 'all', proxy_hosts: 'manage' },
	};
	site = { id: 'default-site', value: 'congratulations', meta: {} };
	lists = {
		[PROXY]: [
			proxy(1, 'npm.example.org', { forward_port: 81 }),
			proxy(2, 'app.example.org', { access_list_id: 3 }),
		],
		[REDIRECTIONS]: [
			{
				...proxy(1, 'old.example.org'),
				forward_domain_name: 'www.example.org',
				forward_http_code: 301,
				preserve_path: true,
			},
		],
		[DEAD]: [proxy(1, 'none.example.org')],
		[STREAMS]: [stream(1, 5432)],
		[LISTS]: [people(3)],
		[CERTS]: [
			cert(4),
			cert(5, {
				provider: 'other',
				nice_name: 'Office',
				domain_names: ['office.example.org'],
				meta: { certificate: true },
			}),
		],
		'/users': [
			me,
			{
				id: 2,
				name: 'Kim',
				nickname: 'Kim',
				email: 'kim@example.org',
				roles: [],
				is_disabled: false,
				permissions: {
					visibility: 'user',
					proxy_hosts: 'view',
					streams: 'hidden',
					meta: null,
				},
			},
		],
		'/audit-log': [
			{
				id: 9,
				created_on: '2026-12-27 10:00:00',
				user_id: 1,
				user: { name: 'Robin' },
				object_type: 'certificate',
				object_id: 4,
				action: 'renewed',
				meta: {
					nice_name: 'app.example.org',
					provider: 'letsencrypt',
					domain_names: ['app.example.org'],
					meta: {
						dns_challenge: true,
						dns_provider: 'cloudflare',
						dns_provider_credentials: 'dns-secret',
					},
				},
			},
			{
				id: 8,
				created_on: '2026-12-27 09:00:00',
				user_id: 2,
				object_type: 'user',
				object_id: 2,
				action: 'updated',
				meta: { name: 'Kim', password_changed: true, secret: 'user-secret' },
			},
		],
	};
});

/** What the server gives of a record, with those that belong to it. */
function whole(path: string, record: Loose) {
	const find = (list: string, id: number) =>
		lists[list]!.find((one) => one.id === id) ?? null;
	const uses = (list: string, field: string) =>
		lists[list]!.filter((one) => one[field] === record.id);
	if (path === LISTS)
		return {
			...record,
			proxy_host_count: uses(PROXY, 'access_list_id').length,
		};
	if (path === CERTS)
		return {
			...record,
			proxy_hosts: uses(PROXY, 'certificate_id'),
			redirection_hosts: uses(REDIRECTIONS, 'certificate_id'),
			dead_hosts: uses(DEAD, 'certificate_id'),
			streams: uses(STREAMS, 'certificate_id'),
		};
	return {
		...record,
		certificate: find(CERTS, record.certificate_id),
		access_list: find(LISTS, record.access_list_id),
		owner: { id: 1, name: 'Robin' },
	};
}

/** Tests nginx as the server does: after saving, and as a whole. */
function configure(record: Loose) {
	if (broken) return no(500, 'Internal Error');
	const err = record.enabled === false ? undefined : bad(record);
	record.meta = { ...record.meta, nginx_online: !err, nginx_err: err ?? null };
	return undefined;
}

function answer(method: string, path: string, body: Loose): Response {
	if (path === '/users/me') return Response.json(me);
	if (path === '/version/check')
		return Response.json({
			current: 'v2.17.1',
			latest: 'v2.17.2',
			update_available: true,
		});
	if (path === '/reports/hosts')
		return Response.json({ proxy: 2, redirection: 1, stream: 1, dead: 1 });
	if (path === '/logs/sources')
		return Response.json({
			hosts: {
				proxy: [{ id: 2, label: 'app.example.org' }],
				redirection: [],
				dead: [],
				stream: [],
			},
		});
	if (path === '/logs/tail')
		return Response.json({
			exists: true,
			lines: ['2026-12-27T10:00:00Z INFO start', STUCK],
		});
	if (path === `${CERTS}/dns-providers`)
		return Response.json([
			{
				id: 'cloudflare',
				name: 'Cloudflare',
				credentials: 'dns_cloudflare_api_token=0123',
			},
		]);
	if (path === `${CERTS}/validate`)
		return Response.json({ certificate: { cn: 'office.example.org' } });
	if (path === '/settings/default-site') {
		if (method === 'PUT') site = { ...site, ...body };
		return method === 'PUT' && broken
			? new Response(null)
			: Response.json(site);
	}
	const [, list = '', id, verb] =
		/^(\/nginx\/[a-z-]+|\/[a-z-]+)(?:\/(\d+))?(?:\/([a-z0-9]+))?$/.exec(path) ??
		[];
	const all = lists[list];
	if (!all) return no(404, `Not Found - ${path}`);
	if (!id) {
		if (method === 'GET')
			return Response.json(all.map((one) => whole(list, one)));
		const record = {
			enabled: true,
			...body,
			id: Math.max(0, ...all.map((one) => one.id)) + 1,
			...(list === CERTS
				? {
						expires_on: '2027-03-01 10:00:00',
						domain_names: body.domain_names ?? [],
					}
				: {}),
		};
		all.push(record);
		return (
			(list.startsWith('/nginx') &&
				![LISTS, CERTS].includes(list) &&
				configure(record)) ||
			Response.json(whole(list, record), { status: 201 })
		);
	}
	const record = all.find((one) => one.id === Number(id));
	if (!record) return no(404, `Not Found - ${id}`);
	if (method === 'GET')
		return Response.json(
			verb === '2fa' ? { enabled: true } : whole(list, record),
		);
	if (method === 'DELETE') {
		all.splice(all.indexOf(record), 1);
		return broken ? no(500, 'Internal Error') : Response.json(true);
	}
	if (verb === 'renew') record.expires_on = '2027-04-01 10:00:00';
	else if (verb === 'upload')
		record.meta = { certificate: true, certificate_key: true };
	else if (verb === 'permissions')
		record.permissions = { ...record.permissions, ...body };
	else if (verb) record.enabled = verb === 'enable';
	else if (list === LISTS) {
		// A name is needed for the two switches, and items without a password stay.
		if (body.name)
			Object.assign(record, {
				name: body.name,
				...(body.satisfy_any === undefined
					? {}
					: { satisfy_any: body.satisfy_any }),
				...(body.pass_auth === undefined ? {} : { pass_auth: body.pass_auth }),
			});
		if (body.items)
			record.items = body.items.map(({ username }: Loose) => ({
				username,
				password: '',
				hint: 'x*',
			}));
		if (body.clients) record.clients = body.clients;
		if (broken) return no(500, 'Internal Error');
	} else Object.assign(record, body);
	return (
		(KEEPS.includes(list) && configure(record)) ||
		Response.json(
			list === CERTS && verb === 'upload'
				? { certificate_key: 'the-key' }
				: whole(list, record),
		)
	);
}
const KEEPS = [PROXY, REDIRECTIONS, DEAD, STREAMS];

const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockImplementation(async (input, init) => {
		const url = new URL(String(input));
		const path = url.pathname.replace('/api', '');
		const method = init?.method ?? 'GET';
		if (path === '/tokens') {
			logins.push(JSON.parse(String(init?.body)));
			return login();
		}
		const { body } = init ?? {};
		const sent =
			typeof body === 'string'
				? JSON.parse(body)
				: body instanceof FormData
					? Object.fromEntries(
							await Promise.all(
								[...body].map(
									async ([name, value]) =>
										[
											name,
											typeof value === 'string' ? value : await value.text(),
										] as const,
								),
							),
						)
					: undefined;
		const at = `${method} ${path}`;
		calls.push({
			at,
			query: url.searchParams,
			body: sent,
			token: new Headers(init?.headers).get('Authorization'),
		});
		return first(at, sent) ?? answer(method, path, sent);
	});
// The waits of a restart are not waited for.
jest.spyOn(globalThis, 'setTimeout').mockImplementation(((work: () => void) => {
	queueMicrotask(work);
	return 0;
}) as unknown as typeof setTimeout); // Only the waiting of the client uses it here, which looks at no result.
afterAll(() => mock.mockRestore());

describe('server address', () => {
	it.each([
		['npm.example.org', ORIGIN],
		[`${ORIGIN}/nginx/proxy`, ORIGIN],
		[`${ORIGIN}/api/tokens`, ORIGIN],
		[`${ORIGIN}/login/`, ORIGIN],
		[`${ORIGIN}/audit-log`, ORIGIN],
		[`${ORIGIN}/proxy/`, `${ORIGIN}/proxy`],
		['http://localhost:8181/', 'http://localhost:8181'],
	])('reads %s', (raw, base) => expect(server(raw)).toBe(base));
	it.each([
		'http://npm.example.org',
		'https://a:b@npm.example.org',
		'https://npm.example.org\\@evil.example',
		'ftp://npm.example.org',
		'https://',
	])('refuses %s', (raw) =>
		expect(() => server(raw)).toThrow('Invalid server URL'),
	);
});

describe('signing in', () => {
	it('signs in once for calls that arrive together', async () => {
		await Promise.all([
			run('streams.list'),
			run('server.getCounts'),
			run('account.get'),
		]);
		expect(logins).toEqual([
			{ identity: 'robin@example.org', secret: 'fixture-pass' },
		]);
		expect(new Set(calls.map(({ token }) => token))).toEqual(
			new Set(['Bearer one.two.three']),
		);
	});

	it.each([
		['an old one', 400, 'Token has expired'],
		['one before a new password', 401, 'Token has been revoked'],
		['one that the server cannot read', 500, 'Internal Error'],
	])('signs in again for %s', async (_, status, message) => {
		let left = 1;
		first = () => (left-- > 0 ? no(status, message) : undefined);
		expect(await run('server.getCounts')).toMatchObject({ proxy_hosts: 2 });
		expect(logins).toHaveLength(2);
	});

	it('does not send a change again after a fault', async () => {
		first = (at) =>
			at === `POST ${LISTS}` ? no(500, 'Internal Error') : undefined;
		await unclear(
			'accessLists.create',
			{ name: 'New', satisfy_any: false, rules: [RULE] },
			'Check the outcome',
		);
		expect(wrote()).toHaveLength(1);
	});

	it.each([
		[
			'a wrong password',
			() => no(400, 'Invalid email or password'),
			401,
			'the email or the password was refused',
		],
		[
			'a second factor',
			() => Response.json({ requires_2fa: true, challenge_token: 'x' }),
			401,
			'second factor',
		],
		[
			'a password in front',
			() => new Response('<html>', { status: 401 }),
			401,
			'in front of Nginx Proxy Manager',
		],
		[
			'too many tries',
			() => no(429, 'Too many login attempts'),
			429,
			'try again later',
		],
		[
			'another server',
			() => new Response('<html>'),
			400,
			'no Nginx Proxy Manager at this address',
		],
	])('tells %s', async (_, reply, status, words) => {
		login = reply;
		const error = await failure('account.get');
		expect(error.status).toBe(status);
		expect(error.message).toContain(words);
	});

	it('says when the user is gone', async () => {
		first = () => no(400, 'User cannot be loaded for Token');
		expect(await failure('account.get')).toMatchObject({ status: 401 });
	});

	it('reads again when nginx cuts the connection', async () => {
		let left = 2;
		first = () => {
			if (left-- > 0) throw new TypeError('fetch failed');
			return undefined;
		};
		expect(await run('server.getVersion')).toEqual({
			version: 'v2.17.1',
			latest_version: 'v2.17.2',
			update_available: true,
		});
	});
});

describe('hosts', () => {
	it('shows no secret of a host', async () => {
		lists[PROXY]![1] = proxy(2, 'app.example.org', {
			advanced_config:
				'location / {\n  proxy_set_header Authorization "Bearer own-secret";\n}',
			access_list_id: 3,
		});
		const host = await run('proxyHosts.get', { host_id: 2 });
		expect(host).toMatchObject({
			online: true,
			access_list: 'Family',
			access_list_skipped: true,
		});
		expect(JSON.stringify(host)).not.toMatch(/own-secret|dns-secret/);
	});

	it('tells which host does not work, and why', async () => {
		lists[PROXY]!.push(
			proxy(6, 'bad.example.org', {
				meta: {
					nginx_online: false,
					nginx_err:
						'nginx: [emerg] unknown directive "foo" in /data/nginx/proxy_host/6.conf:20\nnginx: test failed',
				},
			}),
		);
		expect(await run('proxyHosts.list', { online: false })).toMatchObject({
			total: 1,
			hosts: [{ host_id: 6, problem: 'unknown directive "foo"' }],
		});
		expect(
			await run('proxyHosts.list', {
				contains: 'EXAMPLE',
				limit: 1,
				offset: 1,
			}),
		).toMatchObject({ total: 3, hosts: [{ host_id: 2 }] });
	});

	it('makes a host with all values, and none for an access list only when asked', async () => {
		expect(
			taken('proxyHosts.create', { ...NEW, access_list_id: undefined }),
		).toBe(false);
		expect(
			await run('proxyHosts.create', {
				...NEW,
				domain_names: ['New.example.org'],
			}),
		).toMatchObject({
			host_id: 3,
			online: true,
			domain_names: ['new.example.org'],
		});
		expect(wrote()).toEqual([
			{
				at: `POST ${PROXY}`,
				body: {
					...NEW,
					...HTTPS,
					access_list_id: 0,
					allow_websocket_upgrade: true,
					block_exploits: true,
					caching_enabled: false,
					trust_forwarded_proto: false,
					advanced_config: '',
					locations: [],
					meta: {},
				},
			},
		]);
	});

	it.each([
		[{ access_list_id: 8 }, 'no access list 8'],
		[{ certificate_id: 8 }, 'no certificate 8'],
		[{ ssl_forced: true }, 'need a certificate'],
		[{ certificate_id: 4, hsts_enabled: true }, 'needs ssl_forced'],
		[
			{ certificate_id: 4, ssl_forced: true, hsts_subdomains: true },
			'needs hsts_enabled',
		],
		[{ domain_names: ['npm.example.org'] }, 'the address that Corsair uses'],
		[{ advanced_config: 'include /data/keys;' }, 'the directive include'],
	])('refuses a new host with %j', (more, why) =>
		refused('proxyHosts.create', { ...NEW, ...more }, why),
	);

	it('refuses an empty access list and a certificate without files', async () => {
		lists[LISTS]!.push(people(7, { items: [], clients: [] }));
		lists[CERTS]!.push(cert(8, { provider: 'other', meta: {} }));
		await refused(
			'proxyHosts.update',
			{ host_id: 2, access_list_id: 7 },
			'lets everybody in',
		);
		await refused(
			'proxyHosts.update',
			{ host_id: 2, certificate_id: 8 },
			'has no files',
		);
	});

	it('deletes a new host again that nginx refuses', async () => {
		bad = ({ advanced_config }) =>
			advanced_config
				? 'nginx: [emerg] "client_max_body_size" directive invalid value in /data/nginx/proxy_host/3.conf:9'
				: undefined;
		await unclear(
			'proxyHosts.create',
			{ ...NEW, advanced_config: 'client_max_body_size lots;' },
			'directive invalid value. The new proxy host was deleted again',
		);
		expect(lists[PROXY]).toHaveLength(2);
	});

	it('changes only what is given, and sends nothing for the same values', async () => {
		expect(
			await run('proxyHosts.update', {
				host_id: 2,
				forward_port: 8080,
				domain_names: ['APP.example.org'],
				access_list_id: 3,
			}),
		).toMatchObject({ changed: false });
		expect(wrote()).toEqual([]);
		expect(
			await run('proxyHosts.update', { host_id: 2, access_list_id: null }),
		).toMatchObject({ changed: true });
		expect(wrote()).toEqual([
			{
				at: `PUT ${PROXY}/2`,
				body: {
					access_list_id: 0,
					ssl_forced: false,
					http2_support: false,
					hsts_enabled: false,
					hsts_subdomains: false,
				},
			},
		]);
	});

	it('switches HTTPS off with the certificate', async () => {
		Object.assign(lists[PROXY]![1], {
			certificate_id: 4,
			ssl_forced: true,
			http2_support: true,
			hsts_enabled: true,
		});
		expect(
			await run('proxyHosts.update', { host_id: 2, certificate_id: null }),
		).toMatchObject({
			changed: true,
			ssl_forced: false,
			http2_support: false,
			hsts_enabled: false,
		});
	});

	it('says all that goes off with a certificate, and no secret of an old address', async () => {
		Object.assign(lists[PROXY]![1], {
			certificate_id: 4,
			ssl_forced: true,
			http2_support: true,
		});
		first = (at) =>
			at === `GET ${PROXY}/2` && wrote().length
				? no(403, 'Permission Denied')
				: undefined;
		await unclear(
			'proxyHosts.update',
			{ host_id: 2, certificate_id: null },
			'Before: certificate_id 4, ssl_forced true, http2_support true.',
		);
		calls = [];
		lists[REDIRECTIONS]![0].forward_domain_name =
			'www.example.org/a?token=own-secret';
		first = (at) =>
			at === `GET ${REDIRECTIONS}/1` && wrote().length
				? no(403, 'Permission Denied')
				: undefined;
		const { message } = await failure('redirectionHosts.update', {
			host_id: 1,
			forward_domain_name: 'new.example.org',
		});
		expect(message).toContain(
			'Before: forward_domain_name www.example.org/a?[hidden].',
		);
	});

	it('puts the old values back when nginx refuses the new ones', async () => {
		bad = ({ forward_port }) =>
			forward_port === 9 ? 'nginx: [emerg] no' : undefined;
		await unclear(
			'proxyHosts.update',
			{ host_id: 2, forward_port: 9 },
			'The old settings were put back',
		);
		expect(lists[PROXY]![1]).toMatchObject({
			forward_port: 8080,
			meta: { nginx_online: true },
		});
	});

	it('puts them back too when nginx is broken by something else, and names it', async () => {
		broken = true;
		await unclear(
			'proxyHosts.update',
			{ host_id: 2, forward_port: 9 },
			'host not found in upstream "gone.example.org", in stream 3. The old settings were put back',
		);
		expect(lists[PROXY]![1].forward_port).toBe(8080);
		await unclear('proxyHosts.create', NEW, 'was deleted again');
		expect(lists[PROXY]).toHaveLength(2);
		first = (at) =>
			at === `POST ${PROXY}` ? no(500, 'Internal Error') : undefined;
		await unclear('proxyHosts.create', NEW, 'The list shows no new one');
		expect(
			(
				await failure('proxyHosts.disable', {
					host_id: 2,
					domain_name: 'app.example.org',
				})
			).message,
		).toContain('It was switched on again');
		await unclear(
			'proxyHosts.delete',
			{ host_id: 2, domain_name: 'app.example.org' },
			'can go on working',
		);
	});

	it('says so when the old values cannot be put back', async () => {
		bad = ({ forward_port, meta }) =>
			forward_port === 9 || meta.was
				? ((meta.was = true), 'nginx: [emerg] no')
				: undefined;
		lists[PROXY]![1].meta = { nginx_online: true };
		first = (at) => {
			if (at === `PUT ${PROXY}/2` && lists[PROXY]![1].forward_port === 9)
				return Response.json({});
			return undefined;
		};
		await unclear(
			'proxyHosts.update',
			{ host_id: 2, forward_port: 9 },
			'could not be put back. Check the outcome before retrying. Before: forward_port 8080.',
		);
	});

	it('says what the values were when it could not see how a change ended', async () => {
		const args = {
			host_id: 2,
			forward_host: '10.0.0.9',
			advanced_config: 'gzip on;',
		};
		const BEFORE =
			'Before: forward_host 10.0.0.5, advanced_config as in auditLog.list.';
		first = (at) =>
			at === `GET ${PROXY}/2` && wrote().length
				? no(403, 'Permission Denied')
				: undefined;
		await unclear(
			'proxyHosts.update',
			args,
			`the new values could not be read: this user may not do it. account.get shows what the user may do. Check the outcome before retrying. ${BEFORE}`,
		);
		lists[PROXY]![1] = proxy(2, 'app.example.org');
		first = (at) => {
			if (at === `PUT ${PROXY}/2`) throw new TypeError('fetch failed');
			return undefined;
		};
		await unclear(
			'proxyHosts.update',
			args,
			`no answer from the server. Check the outcome before retrying. ${BEFORE}`,
		);
		first = (at) =>
			at === `PUT ${PROXY}/2` ? no(403, 'Permission Denied') : undefined;
		const refusal = await failure('proxyHosts.update', args);
		expect([refusal.status, refusal.message.includes('Before')]).toEqual([
			403,
			false,
		]);
	});

	it('leaves alone what somebody else has changed meanwhile', async () => {
		const other = {
			path: '/a',
			forward_scheme: 'http',
			forward_host: '10.0.0.7',
			forward_port: 1,
			forward_path: '',
			advanced_config: '',
		};
		let left = 1;
		first = (at) => {
			if (at === `GET ${PROXY}` && left-- > 0)
				queueMicrotask(() => (lists[PROXY]![1].locations = [other]));
			return undefined;
		};
		await refused(
			'proxyHosts.saveLocation',
			{
				host_id: 2,
				path: '/b',
				forward_scheme: 'http',
				forward_host: '10.0.0.8',
				forward_port: 2,
			},
			'somebody else changed the paths',
		);
		first = (at) => {
			if (at !== `PUT ${PROXY}/2`) return undefined;
			Object.assign(lists[PROXY]![1], { forward_port: 10 });
			return no(500, 'Internal Error');
		};
		await unclear(
			'proxyHosts.update',
			{ host_id: 2, forward_port: 9 },
			'somebody else changed the same values',
		);
		expect(lists[PROXY]![1]).toMatchObject({
			forward_port: 10,
			locations: [other],
		});
		expect(wrote()).toHaveLength(1);
	});

	it('leaves alone what somebody else has changed while the log was read', async () => {
		first = (at) => {
			if (at.startsWith('GET /logs/tail'))
				Object.assign(lists[PROXY]![1], { forward_port: 10 });
			if (at !== `PUT ${PROXY}/2`) return undefined;
			Object.assign(lists[PROXY]![1], { forward_port: 9 });
			return no(500, 'Internal Error');
		};
		await unclear(
			'proxyHosts.update',
			{ host_id: 2, forward_port: 9 },
			'somebody else changed the same values',
		);
		expect(lists[PROXY]![1]).toMatchObject({ forward_port: 10 });
		expect(wrote()).toHaveLength(1);
	});

	it('says which paths an access list does not hold for', async () => {
		Object.assign(lists[PROXY]![1], {
			access_list_id: 0,
			advanced_config: 'location /open { return 200; }',
		});
		expect(
			await run('proxyHosts.update', { host_id: 2, access_list_id: 3 }),
		).toMatchObject({
			changed: true,
			access_list: 'Family',
			access_list_open_paths: ['/open'],
		});
		for (const place of [
			'/',
			'= /',
			'^~ /',
			'~ ^/',
			'~* "^/(?:a|b)?$"',
			'~ \\A/\\z',
			'"~" "^/$"',
			'~^/$',
		]) {
			Object.assign(lists[PROXY]![1], {
				access_list_id: 0,
				advanced_config: `gzip on;\nlocation ${place} {\n  return 200;\n}`,
			});
			calls = [];
			await refused(
				'proxyHosts.update',
				{ host_id: 2, access_list_id: 3 },
				'an access list does not hold there',
			);
		}
	});

	it.each([
		'proxyHosts.disable',
		'proxyHosts.delete',
		'proxyHosts.update',
		'proxyHosts.saveLocation',
	] as const)('does not cut its own way with %s', (id) =>
		refused(
			id,
			{
				host_id: 1,
				...(id.endsWith('update')
					? { forward_port: 82 }
					: id.endsWith('Location')
						? { path: '/', forward_port: 82 }
						: { domain_name: 'npm.example.org' }),
			},
			'Corsair itself comes through it',
		),
	);

	it('knows its own way through a name with *', async () => {
		lists[PROXY]![0].domain_names = ['*.example.org'];
		await refused(
			'proxyHosts.disable',
			{ host_id: 1, domain_name: '*.example.org' },
			'Corsair itself',
		);
		// A dot at the end of a name changes nothing.
		const dotted = JSON.stringify({
			...JSON.parse(options),
			baseUrl: `${ORIGIN}.`,
		});
		expect(
			(
				await failure(
					'proxyHosts.disable',
					{ host_id: 1, domain_name: '*.example.org' },
					dotted,
				)
			).message,
		).toContain('Corsair itself');
		expect(
			(
				await failure(
					'certificates.request',
					{
						domain_names: ['*.example.org'],
						dns: { provider: 'cloudflare', credentials: 'x' },
					},
					dotted,
				)
			).message,
		).toContain('offline meanwhile');
		await refused(
			'redirectionHosts.create',
			{
				domain_names: ['npm.example.org'],
				forward_scheme: 'https',
				forward_domain_name: 'x.org',
				forward_http_code: 302,
				preserve_path: false,
			},
			'the address that Corsair uses',
		);
		lists[DEAD]![0] = proxy(1, 'npm.example.org', { enabled: false });
		await refused(
			'notFoundHosts.enable',
			{ host_id: 1, domain_name: 'npm.example.org' },
			'the address that Corsair uses',
		);
		expect(
			await run('notFoundHosts.create', { domain_names: ['*.org'] }),
		).toMatchObject({ online: true });
	});

	it('keeps directives that only the page can set', async () => {
		lists[PROXY]![1].advanced_config = 'location /x { return 403; }';
		await refused(
			'proxyHosts.update',
			{ host_id: 2, advanced_config: '' },
			'Change them there',
		);
		await refused(
			'proxyHosts.update',
			{ host_id: 2, advanced_config: 'gzip on;' },
			'Change them there',
		);
		expect(
			await run('proxyHosts.update', { host_id: 2, forward_port: 81 }),
		).toMatchObject({
			changed: true,
			advanced_config: 'location /x { return 403; }',
		});
	});

	it('changes one path and keeps the others whole', async () => {
		const other = {
			path: '/a',
			forward_scheme: 'http',
			forward_host: '10.0.0.7',
			forward_port: 1,
			forward_path: '',
			advanced_config: 'proxy_set_header X-Key abc;',
			access_list_id: 3,
		};
		lists[PROXY]![1].locations = [other];
		await refused(
			'proxyHosts.saveLocation',
			{ host_id: 2, path: '/b', forward_port: 2 },
			'this path is new',
		);
		expect(
			await run('proxyHosts.saveLocation', {
				host_id: 2,
				path: '/b',
				forward_scheme: 'https',
				forward_host: '10.0.0.8',
				forward_port: 2,
			}),
		).toMatchObject({
			changed: true,
			locations: [
				{ path: '/a', advanced_config: 'proxy_set_header X-Key [hidden];' },
				{ path: '/b' },
			],
		});
		expect(
			await run('proxyHosts.saveLocation', {
				host_id: 2,
				path: '/a',
				forward_port: 5,
				access_list_id: null,
			}),
		).toMatchObject({ changed: true });
		expect(lists[PROXY]![1].locations[0]).toEqual({
			...other,
			forward_port: 5,
			access_list_id: 0,
		});
		expect(
			await run('proxyHosts.deleteLocation', { host_id: 2, path: '/b' }),
		).toMatchObject({ changed: true, locations: [{ path: '/a' }] });
		expect(
			(await failure('proxyHosts.deleteLocation', { host_id: 2, path: '/b' }))
				.message,
		).toContain('no rule for this path');
	});

	it('switches off and on once', async () => {
		const OLD = { host_id: 1, domain_name: 'Old.example.org.' };
		expect(await run('redirectionHosts.enable', OLD)).toMatchObject({
			changed: false,
		});
		expect(wrote()).toEqual([]);
		expect(await run('redirectionHosts.disable', OLD)).toMatchObject({
			changed: true,
			enabled: false,
		});
		bad = () => 'nginx: [emerg] no';
		expect((await failure('redirectionHosts.enable', OLD)).message).toContain(
			'It was switched off again',
		);
		expect(lists[REDIRECTIONS]![0].enabled).toBe(false);
	});

	it('does not take a deletion for done that the list does not show', async () => {
		first = (at) =>
			at === `DELETE ${DEAD}/1` ? Response.json(true) : undefined;
		expect(
			(
				await failure('notFoundHosts.delete', {
					host_id: 1,
					domain_name: 'none.example.org',
				})
			).message,
		).toContain('it is still there');
		first = () => undefined;
		expect(
			await run('notFoundHosts.delete', {
				host_id: 1,
				domain_name: 'none.example.org',
			}),
		).toBeNull();
	});

	it('refuses values that would end a directive', () => {
		for (const forward_host of [
			'a b',
			'a;',
			'http://a',
			'a/b',
			'a:80',
			'$x',
			'::1',
		])
			expect(taken('proxyHosts.create', { ...NEW, forward_host })).toBe(false);
		for (const forward_host of ['10.0.0.1', 'my_app', 'app.lan', '[fd00::1]'])
			expect(taken('proxyHosts.create', { ...NEW, forward_host })).toBe(true);
		for (const domain_names of [
			[],
			['a b'],
			['https://a.org'],
			['a..b'],
			['*'],
			['a.*.b'],
			['ä.org'],
		])
			expect(taken('proxyHosts.create', { ...NEW, domain_names })).toBe(false);
		for (const domain_names of [
			['a.org'],
			['*.a.org'],
			['www.a.*'],
			['xn--4ca.org'],
			['localhost'],
		])
			expect(taken('proxyHosts.create', { ...NEW, domain_names })).toBe(true);
		for (const path of ['', '= ', '/a b', '/a;', '/{x}', '/a\n'])
			expect(taken('proxyHosts.deleteLocation', { host_id: 1, path })).toBe(
				false,
			);
		for (const path of ['/', '/api', '= /a', '~* \\.png$', '^~ /b', '"/a b"'])
			expect(taken('proxyHosts.deleteLocation', { host_id: 1, path })).toBe(
				true,
			);
		for (const forward_domain_name of [
			'https://a.org',
			'a.org/ b',
			'a.org;',
			'a.org/$x',
		])
			expect(
				taken('redirectionHosts.update', { host_id: 1, forward_domain_name }),
			).toBe(false);
		for (const forward_domain_name of [
			'a.org',
			'a.org:8443/b?c=d',
			'localhost',
		])
			expect(
				taken('redirectionHosts.update', { host_id: 1, forward_domain_name }),
			).toBe(true);
		expect(taken('proxyHosts.update', { host_id: 1 })).toBe(false);
	});
});

describe('what everybody may get to', () => {
	const PATH = {
		host_id: 2,
		path: '/admin',
		forward_scheme: 'http',
		forward_host: '10.0.0.8',
		forward_port: 2,
	};

	it('takes no caching together with an access list, because the copies have no lock', async () => {
		await refused(
			'proxyHosts.update',
			{ host_id: 2, caching_enabled: true },
			'to EVERYBODY',
		);
		await refused(
			'proxyHosts.create',
			{ ...NEW, access_list_id: 3, caching_enabled: true },
			'to EVERYBODY',
		);
		Object.assign(lists[PROXY]![1], {
			access_list_id: 0,
			caching_enabled: true,
		});
		await refused(
			'proxyHosts.update',
			{ host_id: 2, access_list_id: 3 },
			'to EVERYBODY',
		);
		await refused(
			'proxyHosts.saveLocation',
			{ ...PATH, path: '~ ^/admin', access_list_id: 3 },
			'to EVERYBODY',
		);
		// Below a usual path the copies follow the list of the path.
		expect(
			await run('proxyHosts.saveLocation', { ...PATH, access_list_id: 3 }),
		).toMatchObject({ changed: true });
	});

	it('shows a host that has both already, and lets caching go', async () => {
		lists[PROXY]![1].caching_enabled = true;
		expect(
			(await run('proxyHosts.get', { host_id: 2 })).access_list_open_paths,
		).toEqual([expect.stringContaining('css|js|jpe?g')]);
		const host = await run('proxyHosts.update', {
			host_id: 2,
			caching_enabled: false,
		});
		expect([host.changed, host.access_list_open_paths]).toEqual([
			true,
			undefined,
		]);
	});

	it('opens a path only when that is said', async () => {
		lists[PROXY]![1].access_list_id = 0;
		await refused('proxyHosts.saveLocation', PATH, 'EVERYBODY');
		expect(
			await run('proxyHosts.saveLocation', { ...PATH, access_list_id: null }),
		).toMatchObject({ changed: true });
		calls = [];
		await refused(
			'proxyHosts.saveLocation',
			{ ...PATH, forward_port: 3 },
			'EVERYBODY',
		);
		expect(
			await run('proxyHosts.saveLocation', { ...PATH, access_list_id: 3 }),
		).toMatchObject({ changed: true });
		calls = [];
		await refused(
			'proxyHosts.deleteLocation',
			{ host_id: 2, path: '/admin' },
			'EVERYBODY',
		);
		expect(
			await run('proxyHosts.deleteLocation', {
				host_id: 2,
				path: '/admin',
				everybody: true,
			}),
		).toMatchObject({ changed: true });
	});

	it('switches an open host on only when that is said', async () => {
		const APP = { host_id: 2, domain_name: 'app.example.org' };
		Object.assign(lists[PROXY]![1], { access_list_id: 0, enabled: false });
		await refused(
			'proxyHosts.enable',
			APP,
			'no access list holds for / of this host',
		);
		Object.assign(lists[PROXY]![1], {
			access_list_id: 3,
			advanced_config: 'location /open { return 200; }',
		});
		await refused(
			'proxyHosts.enable',
			APP,
			'no access list holds for /open of this host',
		);
		expect(
			await run('proxyHosts.enable', { ...APP, everybody: true }),
		).toMatchObject({ changed: true, enabled: true });
		Object.assign(lists[PROXY]![1], { advanced_config: '', enabled: false });
		expect(await run('proxyHosts.enable', APP)).toMatchObject({
			changed: true,
			enabled: true,
		});
	});

	it('switches a host on only when every path of it has a list or that is said', async () => {
		const APP = { host_id: 2, domain_name: 'app.example.org' };
		const path = (one: string, access_list_id?: number) => ({
			path: one,
			forward_scheme: 'http',
			forward_host: '10.0.0.7',
			forward_port: 1,
			forward_path: '',
			advanced_config: '',
			access_list_id,
		});
		Object.assign(lists[PROXY]![1], {
			access_list_id: 0,
			enabled: false,
			locations: [path('/', 3), path('/open'), path('/shut', 3)],
			advanced_config: 'location /own { return 200; }',
		});
		await refused(
			'proxyHosts.enable',
			APP,
			'no access list holds for /own and /open of this host',
		);
		expect(
			(await run('proxyHosts.get', { host_id: 2 })).access_list_open_paths,
		).toEqual(['/own', '/open']);
		expect(
			await run('proxyHosts.enable', { ...APP, everybody: true }),
		).toMatchObject({ changed: true, enabled: true });
		// Without a list of its own, a path has that of the host.
		Object.assign(lists[PROXY]![1], {
			access_list_id: 3,
			enabled: false,
			advanced_config: '',
		});
		expect(await run('proxyHosts.enable', APP)).toMatchObject({
			changed: true,
			enabled: true,
		});
	});

	it('looks at the rules of the lists before a host goes online', async () => {
		const APP = { host_id: 2, domain_name: 'app.example.org' };
		const halves = ['0.0.0.0/1', '128.0.0.0/1'].map((address) => ({
			directive: 'allow',
			address,
		}));
		const deny = [{ directive: 'deny', address: '10.0.0.1' }];
		lists[LISTS]!.push(
			people(7, { items: [], clients: halves }),
			people(8, { items: [], clients: deny }),
			people(9, { items: [], clients: [] }),
		);
		for (const at of ['host', 'path'])
			for (const [id, why] of [
				[7, 'let every address in'],
				[8, 'let nobody in'],
				[9, 'lets everybody in'],
			] as const) {
				calls = [];
				Object.assign(lists[PROXY]![1], {
					enabled: false,
					access_list_id: at === 'host' ? id : 3,
					locations: at === 'host' ? [] : [{ path: '/a', access_list_id: id }],
				});
				await refused('proxyHosts.enable', APP, why);
				// Nobody means to switch on what nobody gets into.
				if (id === 8)
					await refused('proxyHosts.enable', { ...APP, everybody: true }, why);
				else
					expect(
						await run('proxyHosts.enable', { ...APP, everybody: true }),
					).toMatchObject({ enabled: true });
			}
		// A user without the permission for lists still gets the one of the host, with the host.
		calls = [];
		Object.assign(lists[PROXY]![1], {
			enabled: false,
			access_list_id: 3,
			locations: [],
		});
		first = (at) =>
			at.startsWith(`GET ${LISTS}`) ? no(403, 'Permission Denied') : undefined;
		expect(await run('proxyHosts.enable', APP)).toMatchObject({
			changed: true,
			enabled: true,
		});
	});

	it('gives a host no list that nobody can open', async () => {
		lists[LISTS]!.push(
			people(8, {
				items: [],
				clients: [{ directive: 'deny', address: '10.0.0.1' }],
			}),
		);
		await refused(
			'proxyHosts.update',
			{ host_id: 2, access_list_id: 8 },
			'access list 8 let nobody in',
		);
		await refused(
			'proxyHosts.saveLocation',
			{ ...PATH, access_list_id: 8 },
			'access list 8 let nobody in',
		);
		// With satisfy_any, the password is enough.
		lists[LISTS]!.push(
			people(9, {
				satisfy_any: true,
				clients: [{ directive: 'deny', address: '10.0.0.1' }],
			}),
		);
		expect(
			await run('proxyHosts.update', { host_id: 2, access_list_id: 9 }),
		).toMatchObject({ changed: true });
	});

	it('switches nothing on that leads to its own page', async () => {
		const APP = { host_id: 2, domain_name: 'app.example.org', everybody: true };
		const why = 'is the page of Nginx Proxy Manager itself';
		Object.assign(lists[PROXY]![1], {
			enabled: false,
			forward_host: '127.0.0.1',
			forward_port: 81,
		});
		await refused('proxyHosts.enable', APP, why);
		Object.assign(lists[PROXY]![1], {
			forward_host: '10.0.0.5',
			locations: [
				{ path: '/npm', forward_host: 'localhost/api', forward_port: '3000' },
			],
		});
		await refused('proxyHosts.enable', APP, why);
		Object.assign(lists[STREAMS]![0], {
			enabled: false,
			forwarding_host: '::1',
			forwarding_port: 3000,
		});
		await refused('streams.enable', { stream_id: 1, incoming_port: 5432 }, why);
		Object.assign(lists[STREAMS]![0], { forwarding_port: 3001 });
		expect(
			await run('streams.enable', { stream_id: 1, incoming_port: 5432 }),
		).toMatchObject({ changed: true });
	});

	it.each([
		['127.0.0.1', 81],
		['127.9.9.9', 3000],
		['0.0.0.0', 81],
		['[::1]', 81],
		['LocalHost', 3000],
	])('makes no second way to its own page over %s:%s', async (host, port) => {
		const why = 'is the page of Nginx Proxy Manager itself';
		await refused(
			'proxyHosts.create',
			{ ...NEW, forward_host: host, forward_port: port },
			why,
		);
		await refused(
			'proxyHosts.saveLocation',
			{ ...PATH, forward_host: host, forward_port: port },
			why,
		);
		const forwarding_host = host.replace(/[[\]]/g, '');
		await refused(
			'streams.create',
			{
				incoming_port: 6000,
				forwarding_host,
				forwarding_port: port,
				tcp_forwarding: true,
				udp_forwarding: false,
			},
			why,
		);
		await refused(
			'streams.update',
			{ stream_id: 1, forwarding_host, forwarding_port: port },
			why,
		);
		lists[PROXY]![1].forward_host = host;
		await refused('proxyHosts.update', { host_id: 2, forward_port: port }, why);
		expect(
			await run('proxyHosts.update', { host_id: 2, forward_port: 8123 }),
		).toMatchObject({ changed: true });
	});

	it('does not delete a list that the path of a host out of sight could use', async () => {
		lists[LISTS]!.push(people(7));
		me.roles = [];
		me.permissions.visibility = 'user';
		await refused(
			'accessLists.delete',
			{ list_id: 7, name: 'Family' },
			'does not see all proxy hosts',
		);
		me.permissions.visibility = 'all';
		// The right to see everything says nothing about proxy hosts, which can be hidden all the same.
		lists[PROXY]![1].locations = [{ path: '/a', access_list_id: 7 }];
		first = (at) =>
			at === `GET ${PROXY}` ? no(403, 'Permission Denied') : undefined;
		await refused(
			'accessLists.delete',
			{ list_id: 7, name: 'Family' },
			'does not see all proxy hosts',
		);
		first = () => undefined;
		await refused(
			'accessLists.delete',
			{ list_id: 7, name: 'Family' },
			'proxy host 2 uses this access list',
		);
		lists[PROXY]![1].locations = [];
		expect(
			await run('accessLists.delete', { list_id: 7, name: 'Family' }),
		).toBeNull();
	});

	it('takes no rules that let every address in together', async () => {
		const halves = ['0.0.0.0/1', '128.0.0.0/1'].map((address) => ({
			directive: 'allow',
			address,
		}));
		const why = 'let every address in';
		await refused('accessLists.setRules', { list_id: 3, rules: halves }, why);
		await refused(
			'accessLists.create',
			{ name: 'New', satisfy_any: false, rules: halves },
			why,
		);
		// A deny before them is a limit.
		expect(
			await run('accessLists.setRules', {
				list_id: 3,
				rules: [{ directive: 'deny', address: '10.0.0.0/8' }, ...halves],
			}),
		).toMatchObject({ changed: true });
		calls = [];
		lists[LISTS]!.push(
			people(7, { clients: halves, satisfy_any: true }),
			people(8, { clients: halves }),
			people(9, { clients: halves, items: [] }),
		);
		await refused('proxyHosts.update', { host_id: 2, access_list_id: 7 }, why);
		await refused('proxyHosts.update', { host_id: 2, access_list_id: 9 }, why);
		await refused('accessLists.update', { list_id: 8, satisfy_any: true }, why);
		// Here a password is needed all the same.
		expect(
			await run('proxyHosts.update', { host_id: 2, access_list_id: 8 }),
		).toMatchObject({ changed: true });
	});
});

describe('the name beside the number', () => {
	it.each([
		...(['proxyHosts', 'redirectionHosts', 'notFoundHosts'] as const).flatMap(
			(group) =>
				(['enable', 'disable', 'delete'] as const).map(
					(verb) =>
						[
							`${group}.${verb}`,
							{ host_id: group === 'proxyHosts' ? 2 : 1 },
							{ domain_name: 'other.example.org' },
						] as const,
				),
		),
		...(['enable', 'disable', 'delete'] as const).map(
			(verb) =>
				[`streams.${verb}`, { stream_id: 1 }, { incoming_port: 22 }] as const,
		),
		['accessLists.delete', { list_id: 3 }, { name: 'Friends' }],
		['certificates.delete', { certificate_id: 5 }, { name: 'Shop' }],
		['users.delete', { user_id: 2 }, { email: 'sam@example.org' }],
	] as [Id, object, object][])('has to fit in %s', async (id, key, other) => {
		expect(taken(id, key)).toBe(false);
		const [[field, given]] = Object.entries(other) as [
			[string, string | number],
		];
		await refused(
			id,
			{ ...key, ...other },
			`the record with this id has another ${field === 'email' ? 'email' : field === 'incoming_port' ? 'port' : 'name'} than the one given. ${id.split('.')[0]}.get shows it. Nothing was changed.`,
		);
		// It can be that of a person.
		const { message } = await failure(id, { ...key, ...other });
		for (const value of [
			given,
			'kim@example.org',
			'example.org',
			'Family',
			'Office',
			'5432',
		])
			expect(message).not.toContain(String(value));
	});

	it('may be any name of a certificate', async () => {
		lists[CERTS]!.push(
			cert(6, {
				nice_name: 'Both',
				domain_names: ['a.example.org', 'b.example.org'],
			}),
			cert(7, { nice_name: 'Both', domain_names: ['a.example.org'] }),
		);
		expect(
			await run('certificates.delete', {
				certificate_id: 6,
				name: 'B.example.org',
			}),
		).toBeNull();
		expect(
			await run('certificates.delete', { certificate_id: 7, name: 'Both' }),
		).toBeNull();
	});
});

describe('streams', () => {
	const ADD = {
		incoming_port: 6000,
		forwarding_host: '10.0.0.9',
		forwarding_port: 22,
		tcp_forwarding: true,
		udp_forwarding: false,
	};
	it.each([
		[{ incoming_port: 443 }, 'belongs to Nginx Proxy Manager'],
		[{ incoming_port: 5432 }, 'stream 1 uses port 5432'],
		[{ tcp_forwarding: false }, 'give tcp_forwarding or udp_forwarding'],
		[
			{ tcp_forwarding: false, udp_forwarding: true, certificate_id: 4 },
			'for TCP only',
		],
	])('refuses a new one with %j', (more, why) =>
		refused('streams.create', { ...ADD, ...more }, why),
	);

	it('takes the same port for the other protocol', async () => {
		expect(
			await run('streams.create', {
				...ADD,
				incoming_port: 5432,
				tcp_forwarding: false,
				udp_forwarding: true,
			}),
		).toMatchObject({ stream_id: 2, online: true });
		expect(
			await run('streams.update', { stream_id: 2, forwarding_port: 53 }),
		).toMatchObject({ changed: true, udp_forwarding: true });
		await run('streams.disable', { stream_id: 1, incoming_port: 5432 });
		await run('streams.update', { stream_id: 2, tcp_forwarding: true });
		expect(
			(await failure('streams.enable', { stream_id: 1, incoming_port: 5432 }))
				.message,
		).toContain('stream 2 uses port 5432');
	});

	it('leaves the port alone that Corsair comes through', async () => {
		const as = JSON.stringify({
			baseUrl: `${ORIGIN}:5432`,
			username: 'robin@example.org',
			key: 'x',
		});
		for (const id of ['streams.disable', 'streams.delete'] as const)
			expect(
				(await failure(id, { stream_id: 1, incoming_port: 5432 }, as)).message,
			).toContain('Corsair itself');
		expect(
			(
				await failure(
					'streams.create',
					{
						...ADD,
						incoming_port: 5432,
						tcp_forwarding: false,
						udp_forwarding: true,
					},
					as,
				)
			).message,
		).toContain('in the address that Corsair uses');
		lists[STREAMS]![0].certificate_id = 5;
		expect(
			(
				await failure(
					'certificates.replaceCustom',
					{ certificate_id: 5, ...PEMS },
					as,
				)
			).message,
		).toContain('Corsair itself');
		expect(wrote()).toEqual([]);
	});
});

describe('access lists', () => {
	it('gives names, never passwords or hints', async () => {
		expect(await run('accessLists.get', { list_id: 3 })).toMatchObject({
			users: ['kim'],
			rules: [{ directive: 'allow', address: '10.0.0.0/8' }],
			proxy_hosts: [{ host_id: 2 }],
		});
		expect(JSON.stringify(await run('accessLists.list'))).not.toContain(
			'c****',
		);
	});

	it.each([
		[
			{ rules: [{ directive: 'deny', address: '10.0.0.1' }] },
			'nobody could get in',
		],
		[
			{
				rules: [
					{ directive: 'deny', address: '10.0.0.0/8' },
					{ directive: 'allow', address: '10.1.0.0/16' },
				],
			},
			'nobody could get in',
		],
		[
			{
				users: [
					{ username: 'kim', password: 'longer than 8' },
					{ username: 'kim', password: 'longer than 8' },
				],
			},
			'there twice',
		],
	])('refuses a new one with %j', (more, why) =>
		refused(
			'accessLists.create',
			{ name: 'New', satisfy_any: false, ...more },
			why,
		),
	);

	it('refuses one that lets everybody in', () => {
		expect(
			taken('accessLists.create', { name: 'New', satisfy_any: true }),
		).toBe(false);
		for (const address of [
			'all',
			'0.0.0.0/0',
			'::/0',
			'10.0.0.0/33',
			'300.1.1.1',
			'10.0.0.1; allow all',
		])
			expect(
				taken('accessLists.setRules', {
					list_id: 3,
					rules: [{ directive: 'allow', address }],
				}),
			).toBe(false);
		for (const address of ['10.0.0.1', '10.0.0.0/8', 'fd00::/8', '::1'])
			expect(
				taken('accessLists.setRules', {
					list_id: 3,
					rules: [{ directive: 'allow', address }],
				}),
			).toBe(true);
	});

	it('keeps the other users when one gets a password', async () => {
		expect(
			await run('accessLists.saveUser', {
				list_id: 3,
				username: 'lee',
				password: 'longer than 8',
			}),
		).toEqual({ list_id: 3, username: 'lee', added: true });
		expect(wrote()).toEqual([
			{
				at: `PUT ${LISTS}/3`,
				body: {
					items: [
						{ username: 'kim', password: '' },
						{ username: 'lee', password: 'longer than 8' },
					],
				},
			},
		]);
		expect(
			await run('accessLists.removeUser', { list_id: 3, username: 'kim' }),
		).toMatchObject({ changed: true, users: ['lee'] });
	});

	it('sends the name with the switches, without which the server leaves them out', async () => {
		expect(
			await run('accessLists.update', { list_id: 3, satisfy_any: true }),
		).toMatchObject({ changed: true, satisfy_any: true });
		expect(wrote()[0]!.body).toEqual({ name: 'Family', satisfy_any: true });
		expect(
			await run('accessLists.update', { list_id: 3, name: 'Family' }),
		).toMatchObject({ changed: false });
	});

	it('does not let the last lock go', async () => {
		lists[LISTS]![0].clients = [];
		await refused(
			'accessLists.removeUser',
			{ list_id: 3, username: 'kim' },
			'lets everybody in',
		);
		await refused(
			'accessLists.removeUser',
			{ list_id: 3, username: 'sam' },
			'no such user',
		);
		lists[LISTS]![0] = people(3, { items: [] });
		await refused(
			'accessLists.setRules',
			{ list_id: 3, rules: [] },
			'lets everybody in',
		);
		lists[LISTS]![0] = people(3, {
			satisfy_any: true,
			clients: [{ directive: 'deny', address: '10.0.0.1' }],
		});
		await refused(
			'accessLists.update',
			{ list_id: 3, satisfy_any: false },
			'nobody could get in',
		);
	});

	it('leaves the list alone that Corsair comes through, and one of hosts that it cannot see', async () => {
		lists[PROXY]![0].locations = [{ path: '/api', access_list_id: 3 }];
		await refused(
			'accessLists.setRules',
			{ list_id: 3, rules: [RULE] },
			'Corsair itself',
		);
		lists[PROXY]![0].locations = [];
		first = (at) =>
			at === `GET ${PROXY}` ? no(403, 'Permission Denied') : undefined;
		await refused(
			'accessLists.setRules',
			{ list_id: 3, rules: [RULE] },
			'may not see',
		);
		expect(await run('accessLists.get', { list_id: 3 })).toMatchObject({
			hidden_proxy_hosts: 1,
		});
	});

	it('is not deleted while a host or a path uses it', async () => {
		await refused(
			'accessLists.delete',
			{ list_id: 3, name: 'Family' },
			'proxy host 2 uses this access list',
		);
		Object.assign(lists[PROXY]![1], {
			access_list_id: 0,
			locations: [{ path: '/a', access_list_id: 3 }],
		});
		await refused(
			'accessLists.delete',
			{ list_id: 3, name: 'Family' },
			'proxy host 2 uses this access list',
		);
		lists[PROXY]![1].locations = [];
		expect(
			await run('accessLists.delete', { list_id: 3, name: 'Family' }),
		).toBeNull();
	});

	it('says that a saved change does not hold yet', async () => {
		broken = true;
		await unclear(
			'accessLists.setRules',
			{ list_id: 3, rules: [RULE] },
			'in stream 3, so the hosts can still go by the old values',
		);
	});
});

describe('certificates', () => {
	it('asks for one with a DNS record, and never shows the login', async () => {
		const made = await run('certificates.request', {
			domain_names: ['*.Example.org'],
			key_type: 'ecdsa',
			dns: {
				provider: 'cloudflare',
				credentials: 'dns_cloudflare_api_token=mine',
				propagation_seconds: 5,
			},
		});
		expect(wrote()).toEqual([
			{
				at: `POST ${CERTS}`,
				body: {
					provider: 'letsencrypt',
					domain_names: ['*.example.org'],
					meta: {
						key_type: 'ecdsa',
						dns_challenge: true,
						dns_provider: 'cloudflare',
						dns_provider_credentials: 'dns_cloudflare_api_token=mine',
						propagation_seconds: 5,
					},
				},
			},
		]);
		expect(made).toMatchObject({
			from: 'lets_encrypt',
			dns_provider: 'cloudflare',
			in_use: false,
		});
		expect(JSON.stringify(made)).not.toContain('=mine');
	});

	it.each([
		[{ domain_names: ['*.example.org'] }, 'needs dns'],
		[{ domain_names: ['www.example.*'] }, 'at its end'],
		[{ domain_names: ['npm.example.org'] }, 'offline meanwhile'],
		[
			{
				domain_names: ['a.org'],
				dns: { provider: 'nobody', credentials: 'x' },
			},
			'no such DNS provider',
		],
		[
			{
				domain_names: ['a.org'],
				dns: {
					provider: 'cloudflare',
					credentials: 'dns_cloudflare_api_token=0123',
				},
			},
			'of the example',
		],
	])('refuses to ask for %j', (args, why) =>
		refused('certificates.request', args, why),
	);

	it.each([
		[
			"Let's Encrypt could not reach this server over HTTP (port 80) for the challenge. secret-path",
			'could not reach this server on port 80',
		],
		[
			"Let's Encrypt rate limit reached. Wait before retrying",
			'gives no more certificates',
		],
		[
			'Some challenges have failed. /data/secret-path',
			'logs.read with source certificates shows why',
		],
	])('tells in its own words why there is none: %s', async (said, words) => {
		first = (at) => (at.startsWith('POST') ? no(400, said) : undefined);
		const { message } = await failure('certificates.request', {
			domain_names: ['a.org'],
		});
		expect(message).toContain(words);
		expect(message).not.toContain('secret-path');
	});

	it('goes on looking for a certificate that takes longer than an answer may', async () => {
		const ASK = {
			domain_names: ['b.example.org', 'a.example.org'],
			dns: {
				provider: 'cloudflare',
				credentials: 'x',
				propagation_seconds: 600,
			},
		};
		const NOW = '2026-12-28 10:00:00';
		let looks = 0;
		let ends: () => void = () => undefined;
		let gone: () => Response = () => {
			throw new TypeError('fetch failed');
		};
		first = (at) => {
			if (at === `POST ${CERTS}`) {
				// The server puts it into its list first, and goes on when nobody waits any more.
				lists[CERTS]!.push(
					cert(6, {
						domain_names: ['a.example.org', 'b.example.org'],
						created_on: NOW,
						expires_on: NOW,
					}),
				);
				return gone();
			}
			if (at === `GET ${CERTS}` && lists[CERTS]!.length > 2 && ++looks === 4)
				ends();
			return undefined;
		};
		ends = () => (lists[CERTS]!.at(-1)!.expires_on = '2027-03-28 10:00:00');
		expect(await run('certificates.request', ASK)).toMatchObject({
			certificate_id: 6,
			expires_on: '2027-03-28 10:00:00',
		});
		expect([looks, wrote().length]).toEqual([4, 1]);
		// A proxy in front that waits less says 504.
		lists[CERTS]!.pop();
		looks = 0;
		gone = () => new Response('<html>', { status: 504 });
		ends = () => lists[CERTS]!.pop();
		await unclear(
			'certificates.request',
			ASK,
			"so Let's Encrypt gave none. logs.read with source certificates",
		);
		// It ends ten minutes and five minutes after the start.
		const start = Date.now();
		looks = 0;
		const clock = jest
			.spyOn(Date, 'now')
			.mockImplementation(() => start + looks * 100_000);
		ends = () => undefined;
		await unclear(
			'certificates.request',
			ASK,
			'certificate 6 is still being asked for',
		);
		clock.mockRestore();
		expect(looks).toBe(10);
	});

	it('renews only what can be renewed', async () => {
		expect(
			await run('certificates.renew', { certificate_id: 4 }),
		).toMatchObject({ changed: true, expires_on: '2027-04-01 10:00:00' });
		calls = [];
		await refused(
			'certificates.renew',
			{ certificate_id: 5 },
			'can be renewed',
		);
	});

	it('saves one of your own, and deletes the empty entry when its files are refused', async () => {
		expect(
			await run('certificates.addCustom', { name: 'Shop', ...PEMS }),
		).toMatchObject({ certificate_id: 6, from: 'custom' });
		expect(wrote().map(({ at }) => at)).toEqual([
			`POST ${CERTS}/validate`,
			`POST ${CERTS}`,
			`POST ${CERTS}/6/upload`,
		]);
		expect(wrote()[2]!.body).toEqual({
			certificate: `${PEMS.certificate}\n`,
			certificate_key: `${PEMS.certificate_key}\n`,
		});
		first = (at) =>
			at.endsWith('/upload')
				? no(400, 'Certificate does not match the Certificate Key')
				: undefined;
		await unclear(
			'certificates.addCustom',
			{ name: 'Shop', ...PEMS },
			'the key does not belong to the certificate. The new certificate was deleted again',
		);
		first = (at) =>
			at.endsWith('/validate')
				? no(400, 'Certificate does not match the Certificate Key')
				: undefined;
		expect(
			(await failure('certificates.addCustom', { name: 'Shop', ...PEMS }))
				.status,
		).toBe(400);
		expect(lists[CERTS]).toHaveLength(3);
	});

	it('makes nginx read new files, and leaves an old intermediate certificate alone', async () => {
		lists[PROXY]!.push(proxy(6, 'office.example.org', { certificate_id: 5 }));
		expect(
			await run('certificates.replaceCustom', { certificate_id: 5, ...PEMS }),
		).toMatchObject({ changed: true, in_use: true });
		expect(wrote().at(-1)).toEqual({
			at: `PUT ${PROXY}/6`,
			body: { certificate_id: 5 },
		});
		calls = [];
		first = (at) =>
			at === `PUT ${PROXY}/6` ? no(403, 'Permission Denied') : undefined;
		await unclear(
			'certificates.replaceCustom',
			{ certificate_id: 5, ...PEMS },
			'nginx shows the old one',
		);
		// The server says yes and takes the host offline.
		calls = [];
		first = () => undefined;
		bad = ({ certificate_id }) =>
			certificate_id === 5
				? 'nginx: [emerg] unknown directive "foo" in /data/nginx/proxy_host/6.conf:20'
				: undefined;
		await unclear(
			'certificates.replaceCustom',
			{ certificate_id: 5, ...PEMS },
			'proxy host 6 is offline, because nginx refuses it: unknown directive "foo". The new files are saved. Check the outcome',
		);
		// Another host that works serves it all the same.
		lists[PROXY]!.push(proxy(7, 'office2.example.org', { certificate_id: 5 }));
		bad = ({ id }) => (id === 6 ? 'nginx: [emerg] no' : undefined);
		expect(
			await run('certificates.replaceCustom', { certificate_id: 5, ...PEMS }),
		).toMatchObject({ changed: true });
		lists[PROXY]!.pop();
		bad = () => undefined;
		// Somebody gives the host another certificate during the upload.
		calls = [];
		first = (at) => {
			if (at.endsWith('/upload')) lists[PROXY]!.at(-1)!.certificate_id = 4;
			return undefined;
		};
		expect(
			await run('certificates.replaceCustom', { certificate_id: 5, ...PEMS }),
		).toMatchObject({ changed: true });
		expect([
			wrote().some(({ at }) => at.startsWith('PUT')),
			lists[PROXY]!.at(-1)!.certificate_id,
		]).toEqual([false, 4]);
		calls = [];
		lists[CERTS]![1].meta = {
			certificate: true,
			intermediate_certificate: true,
		};
		await refused(
			'certificates.replaceCustom',
			{ certificate_id: 5, ...PEMS },
			'Give intermediate_certificate too',
		);
		await refused(
			'certificates.replaceCustom',
			{ certificate_id: 4, ...PEMS },
			"is from Let's Encrypt",
		);
	});

	it('is not deleted while something uses it', async () => {
		lists[STREAMS]![0].certificate_id = 4;
		await refused(
			'certificates.delete',
			{ certificate_id: 4, name: 'app.example.org' },
			'still uses this certificate',
		);
		lists[STREAMS]![0].certificate_id = 0;
		expect(
			await run('certificates.delete', {
				certificate_id: 4,
				name: 'app.example.org',
			}),
		).toBeNull();
	});

	it('finds those that end soon', async () => {
		lists[CERTS]![0].expires_on = '2020-01-01 10:00:00';
		lists[CERTS]![1].expires_on = '2999-01-01 10:00:00';
		expect(
			await run('certificates.list', { expires_within_days: 30 }),
		).toMatchObject({ total: 1, certificates: [{ certificate_id: 4 }] });
	});
});

describe('default site', () => {
	it('keeps the other value, and sends nothing for the same page', async () => {
		site = { ...site, value: 'html', meta: { html: '<p>Old</p>' } };
		expect(
			await run('defaultSite.set', {
				page: 'redirect',
				redirect_url: 'https://www.example.org/a?b=c',
			}),
		).toEqual({ page: 'redirect', changed: true });
		expect(site.meta).toEqual({
			html: '<p>Old</p>',
			redirect: 'https://www.example.org/a?b=c',
		});
		expect(
			await run('defaultSite.set', {
				page: 'redirect',
				redirect_url: 'https://www.example.org/a?b=c',
			}),
		).toMatchObject({ changed: false });
		expect(wrote()).toHaveLength(1);
	});

	it('refuses an address that would stop the server', () => {
		for (const redirect_url of [
			'https://a.org/ b',
			'https://a.org/;',
			'https://a.org/{x}',
			'https://a.org/$x',
			'https://a.org/#b',
			'https://a.org/"',
			'javascript:alert(1)',
			'a.org',
		])
			expect(taken('defaultSite.set', { page: 'redirect', redirect_url })).toBe(
				false,
			);
		expect(taken('defaultSite.set', { page: 'redirect' })).toBe(false);
		expect(taken('defaultSite.set', { page: '404', html: 'x' })).toBe(false);
	});

	it('waits for the server when nginx could not take it', async () => {
		broken = true;
		let left = 2;
		first = (at) =>
			at === 'GET /settings/default-site' && wrote().length && left-- > 0
				? new Response('<html>', { status: 502 })
				: undefined;
		await unclear(
			'defaultSite.set',
			{ page: '404' },
			'in stream 3. So visitors see the usual page',
		);
	});
});

describe('users', () => {
	it('leaves its own user alone, except for the name', async () => {
		for (const more of [
			{ admin: false },
			{ is_disabled: true },
			{ email: 'new@example.org' },
		])
			await refused(
				'users.update',
				{ user_id: 1, ...more },
				'Corsair signs in with',
			);
		await refused(
			'users.delete',
			{ user_id: 1, email: 'robin@example.org' },
			'Corsair signs in with',
		);
		await refused(
			'users.setPermissions',
			{ user_id: 1, streams: 'view' },
			'Corsair signs in with',
		);
		expect(
			await run('users.update', { user_id: 1, name: 'Robin Lee' }),
		).toMatchObject({ changed: true });
	});

	it('writes the email in small letters, with which alone the user can sign in', async () => {
		expect(
			await run('users.update', {
				user_id: 2,
				email: 'Kim.Lee@Example.org',
				admin: true,
			}),
		).toMatchObject({
			changed: true,
			email: 'kim.lee@example.org',
			admin: true,
		});
		expect(wrote()[0]!.body).toEqual({
			email: 'kim.lee@example.org',
			roles: ['admin'],
		});
		lists['/users']!.push({ ...lists['/users']![1], id: 3 });
		await run('users.update', { user_id: 2, admin: false });
		expect(wrote()[1]!.body).toEqual({ roles: [] });
		expect(await run('users.get', { user_id: 2 })).toMatchObject({
			two_factor: true,
			admin: false,
		});
	});

	it('changes single permissions, and tells when they do not count', async () => {
		expect(
			await run('users.setPermissions', {
				user_id: 2,
				streams: 'view',
				proxy_host_ids: [2, 1, 2],
			}),
		).toMatchObject({
			changed: true,
			permissions: {
				streams: 'view',
				proxy_hosts: 'view',
				proxy_host_ids: [2, 1],
			},
		});
		expect(
			await run('users.setPermissions', {
				user_id: 2,
				streams: 'view',
				proxy_host_ids: [1, 2],
			}),
		).toMatchObject({ changed: false });
		calls = [];
		await refused(
			'users.setPermissions',
			{ user_id: 2, proxy_host_ids: [77] },
			'no proxy host 77',
		);
		lists['/users']![1].roles = ['admin'];
		await refused(
			'users.setPermissions',
			{ user_id: 2, streams: 'view' },
			'is an admin',
		);
	});

	it('does not become the only admin', async () => {
		const [, kim] = lists['/users']!;
		kim.roles = ['admin'];
		const why = 'would be the only admin left';
		for (const more of [{ admin: false }, { is_disabled: true }])
			await refused('users.update', { user_id: 2, ...more }, why);
		await refused(
			'users.delete',
			{ user_id: 2, email: 'kim@example.org' },
			why,
		);
		lists['/users']!.push({ ...kim, id: 3, is_disabled: true });
		await refused('users.update', { user_id: 2, admin: false }, why);
		lists['/users']![2].is_disabled = false;
		expect(
			await run('users.update', { user_id: 2, admin: false }),
		).toMatchObject({ changed: true, admin: false });
	});

	it('deletes a user', async () =>
		expect(
			await run('users.delete', { user_id: 2, email: 'Kim@example.org' }),
		).toBeNull());
});

it('knows a record by its own id, also when the id is given as text', async () => {
	const as = async (id: Id, args: object) =>
		send(options, id, args as Loose).then(
			() => 'done',
			({ message }: Error) => message,
		);
	expect(
		await as('users.delete', { user_id: '1', email: 'robin@example.org' }),
	).toContain('Corsair signs in with');
	expect(await as('users.update', { user_id: '1', admin: false })).toContain(
		'Corsair signs in with',
	);
	expect(
		await as('users.setPermissions', { user_id: '1', streams: 'view' }),
	).toContain('Corsair signs in with');
	expect(
		await as('accessLists.delete', { list_id: '3', name: 'Family' }),
	).toContain('proxy host 2 uses this access list');
	lists[PROXY]![0].locations = [{ path: '/api', access_list_id: '3' }];
	expect(
		await as('accessLists.setRules', { list_id: '3', rules: [RULE] }),
	).toContain('Corsair itself');
	expect(wrote()).toEqual([]);
	lists[LISTS]!.push(people(7));
	first = (at) => (at.startsWith('DELETE') ? Response.json(true) : undefined);
	for (const [id, args] of [
		['certificates.delete', { certificate_id: '4', name: 'app.example.org' }],
		['accessLists.delete', { list_id: '7', name: 'Family' }],
		['users.delete', { user_id: '2', email: 'kim@example.org' }],
		['notFoundHosts.delete', { host_id: '1', domain_name: 'none.example.org' }],
	] as const)
		expect(await as(id, args)).toContain('still there');
});

describe('changes and logs', () => {
	it('gives only what is known of a change', async () => {
		expect(await run('auditLog.list', { object_type: 'certificate' })).toEqual({
			changes: [
				{
					entry_id: 9,
					at: '2026-12-27 10:00:00',
					action: 'renewed',
					object_type: 'certificate',
					object_id: 4,
					object: 'app.example.org',
					user_id: 1,
					user: 'Robin',
				},
			],
		});
		const [one, two] = [
			await run('auditLog.get', { entry_id: 9 }),
			await run('auditLog.get', { entry_id: 8 }),
		];
		// The server keeps what was sent, also an id as text.
		for (const [kept, shown] of [
			['4', 4],
			[4, 4],
			['0', undefined],
			['new', undefined],
		]) {
			lists['/audit-log']!.push({
				id: 7,
				created_on: '2026-12-27 08:00:00',
				user_id: 1,
				object_type: 'dead-host',
				object_id: 1,
				action: 'created',
				meta: {
					domain_names: ['a.example.org'],
					certificate_id: kept,
					access_list_id: '3',
				},
			});
			expect(
				(await run('auditLog.get', { entry_id: 7 })).values.certificate_id,
			).toBe(shown);
			lists['/audit-log']!.pop();
		}
		expect(one.values).toEqual({
			name: 'app.example.org',
			from: 'lets_encrypt',
			domain_names: ['app.example.org'],
			dns_provider: 'cloudflare',
		});
		expect(two.values).toEqual({ name: 'Kim' });
	});

	it('hides secrets before it looks for a text', async () => {
		first = (at) =>
			at === 'GET /logs/tail'
				? Response.json({
						exists: true,
						lines: [
							'GET https app.example.org "/a?token=abc" [Client 10.0.0.1]',
							'Writing Custom Certificate: {"certificate_key":"-----BEGIN PRIVATE KEY-----\\nMIIE"}',
						],
					})
				: undefined;
		expect(
			await run('logs.read', { source: 'proxy_host', host_id: 2 }),
		).toEqual({
			exists: true,
			lines: [
				'GET https app.example.org "/a?[hidden]" [Client 10.0.0.1]',
				'Writing Custom Certificate: {"certificate_key":[hidden]',
			],
		});
		expect(Object.fromEntries(calls.at(-1)!.query)).toEqual({
			type: 'host',
			host_type: 'proxy',
			host_id: '2',
			channel: 'access',
			lines: '100',
		});
		expect(
			await run('logs.read', { source: 'system', contains: 'MIIE' }),
		).toEqual({ exists: true, lines: [] });
	});

	it('shows no key when the lines begin or end in the middle of one', async () => {
		const part = 'MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC7'.slice(
			0,
			48,
		);
		let lines = [part, 'c2hvcnQ=', '-----END PRIVATE KEY-----', 'ready'];
		first = (at) =>
			at === 'GET /logs/tail'
				? Response.json({ exists: true, lines })
				: undefined;
		expect((await run('logs.read', { source: 'system' })).lines).toEqual([
			'[hidden]',
			'[hidden]',
			'[hidden]',
			'ready',
		]);
		lines = ['ready', part, part];
		expect((await run('logs.read', { source: 'system' })).lines).toEqual([
			'ready',
			'[hidden]',
			'[hidden]',
		]);
	});

	it('names the logs, and refuses one that is not there', async () => {
		expect(await run('logs.listSources')).toEqual({
			sources: [
				{ source: 'system' },
				{ source: 'certificates' },
				{ source: 'proxy_host', host_id: 2, name: 'app.example.org' },
			],
		});
		await refusedRead(
			'logs.read',
			{ source: 'proxy_host', host_id: 9 },
			'no such host',
		);
		await refusedRead(
			'logs.read',
			{ source: 'certificates', level: 'warn' },
			'for system only',
		);
		await refusedRead(
			'logs.read',
			{ source: 'system', channel: 'error' },
			'of a host or a stream only',
		);
		expect(taken('logs.read', { source: 'proxy_host' })).toBe(false);
		expect(taken('logs.read', { source: 'system', host_id: 1 })).toBe(false);
	});
});
const refusedRead = async (id: Id, args: object, why: string) =>
	expect((await failure(id, args)).message).toContain(why);
