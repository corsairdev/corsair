import { X509Certificate } from 'node:crypto';
import { ApiError } from 'corsair/http';
import type { Group, Loose } from './shapes';
import {
	certificate,
	given,
	holds,
	KINDS,
	list,
	part,
	record,
	state,
	strings,
} from './shapes';
import type { Id, Tools } from './tools';
import { BROWSER, bare, ownPort, wait } from './tools';
import type { Raw, Route } from './transport';
import { NginxProxyManagerAPIError } from './transport';

const PATH = '/nginx/certificates';
const USES = {
	proxyHosts: 'proxy_hosts',
	redirectionHosts: 'redirection_hosts',
	notFoundHosts: 'dead_hosts',
	streams: 'streams',
} as const satisfies Record<Group, string>;
const WITH = { expand: `owner,${Object.values(USES).join(',')}` };

const readOne = (certificate_id: Raw, tools: Tools) =>
	tools.one(`${PATH}/${certificate_id}`, WITH);

/** The names in a certificate. The server keeps only the first one. */
function covers(pem: Raw) {
	try {
		const { subjectAltName, subject } = new X509Certificate(String(pem));
		const found = [...(subjectAltName ?? '').matchAll(/DNS:([^,\s]+)/g)].map(
			([, name]) => name!.toLowerCase(),
		);
		const [, first] = /^CN=(\S+)$/m.exec(subject) ?? [];
		return found.length ? found : first ? [first.toLowerCase()] : undefined;
	} catch {
		// The server checks it with OpenSSL, which has the last word.
		return undefined;
	}
}
const stands = (pattern: string, name: string) =>
	pattern === name ||
	(pattern.startsWith('*.') &&
		pattern.slice(1) === name.slice(name.indexOf('.')));

const FILES = [
	'certificate',
	'certificate_key',
	'intermediate_certificate',
] as const;
const PEM = 'application/x-pem-file';
/** The texts as files, which is how the server takes them. */
const files = (args: Loose) =>
	Object.fromEntries(
		FILES.filter((name) => args[name] !== undefined).map((name) => [
			name,
			{
				base64: Buffer.from(`${String(args[name]).trim()}\n`).toString(
					'base64',
				),
				filename: `${name}.pem`,
				contentType: PEM,
			},
		]),
	);

/** Sends the files. The reply repeats the key, so it goes no further. */
async function upload(
	path: string,
	args: Loose,
	tools: Tools,
	route: Partial<Route> = {},
) {
	await tools.call(files(args), {
		method: 'POST',
		path: `/api${PATH}${path}`,
		body: 'multipart',
		files: FILES,
		whole: false,
		query: [],
		...route,
	});
}

/** Lets the server look at the files, which saves nothing. */
const validate = (args: Loose, tools: Tools) =>
	upload('/validate', args, tools, { riskLevel: 'read' });

/**
 * fetch waits five minutes for an answer at most, and a proxy in front often less. A DNS record can take longer, and the server
 * goes on all the same. Its list has a new certificate from the start, which ends at once until it is there, and goes when there is none.
 */
async function later(names: string[], old: Raw[], until: number, tools: Tools) {
	for (;;) {
		const one = (await tools.rows(PATH)).find(
			({ id, domain_names }) =>
				!old.includes(id) &&
				[...strings(domain_names)].sort().join() === [...names].sort().join(),
		);
		if (!one)
			return tools.unsure(
				"the answer took too long, and certificates.list shows no new certificate, so Let's Encrypt gave none. logs.read with source certificates shows why",
			);
		if (
			Date.parse(String(one.expires_on)) - Date.parse(String(one.created_on)) >
			86_400_000
		)
			return certificate(await readOne(one.id, tools));
		if (Date.now() > until)
			return tools.unsure(
				`certificate ${one.id} is still being asked for. It is there once its expires_on lies ahead, and gone from certificates.list when Let's Encrypt gave none`,
			);
		await wait(10_000);
	}
}

async function request(args: Loose, tools: Tools) {
	const names = [
		...new Set(strings(args.domain_names).map((name) => name.toLowerCase())),
	];
	const { key_type = 'rsa' } = args;
	const { provider, credentials, propagation_seconds } = record(args.dns);
	if (names.some((name) => name.endsWith('.*')))
		tools.stop(
			"Let's Encrypt gives no certificate for a name with * at its end",
		);
	if (!args.dns && names.some((name) => name.includes('*')))
		tools.stop('a name with * needs dns');
	const { host } = await tools.mine();
	if (
		names.some((name) =>
			(host ? strings(host.domain_names) : [tools.address.hostname]).some(
				(mine) => bare(mine) === name,
			),
		)
	)
		tools.stop(
			`one of these names is that of the host that Corsair comes through, which would be offline meanwhile. ${BROWSER}`,
		);
	if (args.dns) {
		const found = (await tools.rows(`${PATH}/dns-providers`)).find(
			(one) => one.id === provider,
		);
		if (!found)
			return tools.stop(
				'there is no such DNS provider. certificates.listDnsProviders shows them',
			);
		if (String(found.credentials).trim() === String(credentials).trim())
			tools.stop('these are the credentials of the example. Give your own');
	}
	const meta = args.dns
		? given({
				key_type,
				dns_challenge: true,
				dns_provider: provider,
				dns_provider_credentials: credentials,
				propagation_seconds,
			})
		: { key_type, dns_challenge: false };
	const old = (await tools.rows(PATH)).map(({ id }) => id);
	const until = Date.now() + 300_000 + Number(propagation_seconds ?? 0) * 1000;
	const { reply, stuck, late } = await tools
		.change('POST', PATH, {
			provider: 'letsencrypt',
			domain_names: names,
			meta,
		})
		.then(
			(done) => ({ ...done, late: false }),
			(error) => {
				if (
					!(
						error instanceof NginxProxyManagerAPIError ||
						(error instanceof ApiError && Number(error.status) > 500)
					)
				)
					throw error;
				return { reply: undefined, stuck: false, late: true };
			},
		);
	if (late) return later(names, old, until, tools);
	if (stuck)
		return tools.unsure(
			`${await tools.stuck()}. certificates.list shows whether there is a new certificate`,
		);
	const { id } = record(reply);
	return id === undefined
		? tools.unsure('it gave no id')
		: certificate(await readOne(id, tools));
}

async function renew(certificate_id: Raw, tools: Tools) {
	const now = await readOne(certificate_id, tools);
	if (now.provider !== 'letsencrypt')
		tools.stop("only a certificate of Let's Encrypt can be renewed");
	const { stuck } = await tools.change(
		'POST',
		`${PATH}/${certificate_id}/renew`,
	);
	const after = await readOne(certificate_id, tools);
	if (stuck) return tools.unsure(await tools.stuck());
	return after.expires_on === now.expires_on
		? tools.unsure('it ends on the same day and hour as before')
		: { ...certificate(after), changed: true };
}

async function add(args: Loose, tools: Tools) {
	const { name, ...pems } = args;
	await validate(pems, tools);
	const { reply } = await tools.change('POST', PATH, {
		provider: 'other',
		nice_name: name,
	});
	const { id } = record(reply);
	if (id === undefined) return tools.unsure('it gave no id');
	try {
		await upload(`/${id}/upload`, pems, tools);
	} catch (error) {
		// Without its files, the new entry would break each host that uses it.
		await tools.change('DELETE', `${PATH}/${id}`);
		if ((await tools.rows(PATH)).some((one) => one.id === id))
			return tools.unsure(
				`its files were refused, and the empty certificate ${id} could not be deleted again`,
			);
		return tools.undone(
			error instanceof ApiError && error.status === 400
				? tools.why(error)
				: 'the files could not be saved',
			'The new certificate was deleted again',
		);
	}
	const now = await readOne(id, tools);
	return { ...certificate(now), covers: covers(args.certificate) };
}

async function replace(args: Loose, tools: Tools) {
	const { certificate_id, ...pems } = args;
	const now = await readOne(certificate_id, tools);
	if (now.provider !== 'other')
		tools.stop(
			"this certificate is from Let's Encrypt, which renews it. certificates.addCustom saves one of your own",
		);
	const { host } = await tools.mine();
	const uses = (Object.keys(USES) as Group[]).flatMap((group) =>
		list(now[USES[group]]).map((one) => ({ group, one })),
	);
	const port = ownPort(tools.address);
	if (
		uses.some(({ group, one }) =>
			group === 'streams'
				? Number(one.incoming_port) === port
				: group === 'proxyHosts' && one.id === host?.id,
		)
	)
		tools.stop(BROWSER);
	if (
		record(now.meta).intermediate_certificate &&
		!pems.intermediate_certificate
	)
		tools.stop(
			'the present one has an intermediate certificate, which would stay and may not fit. Give intermediate_certificate too',
		);
	const covered = covers(pems.certificate);
	const names = uses
		.flatMap(({ one }) => strings(one.domain_names))
		.map((name) => name.toLowerCase());
	const missing = covered
		? names.filter((name) => !covered.some((pattern) => stands(pattern, name)))
		: [];
	if (names.length && missing.length === names.length)
		tools.stop(
			'the new certificate is for none of the names of the hosts that use it',
		);
	await validate(pems, tools);
	await upload(`/${certificate_id}/upload`, pems, tools);
	// The server does not tell nginx. A change of a host that uses it does.
	let [served, barred] = [false, false];
	let offline: string | undefined;
	for (const { group, one } of uses.filter(({ one }) => one.enabled)) {
		if (served) break;
		const path = `${KINDS[group].path}/${one.id}`;
		try {
			// Somebody may have given it another certificate meanwhile, and that one stays.
			const host = await tools.find(path);
			if (!host?.enabled || host.certificate_id !== now.id) continue;
			const { stuck } = await tools.change('PUT', path, {
				certificate_id: now.id,
			});
			if (stuck) return tools.unsure(await tools.stuck());
			const { online, problem } = state(await tools.one(path));
			served = online !== false;
			if (served) continue;
			offline = `${KINDS[group].what} ${one.id} is offline, because nginx refuses it: ${problem}`;
			// One that was offline before says nothing about the new files.
			if (state(host).online !== false) break;
		} catch (error) {
			// A host of somebody else. The next one may do.
			if (
				!(error instanceof ApiError) ||
				![403, 404].includes(Number(error.status))
			)
				throw error;
			barred = true;
		}
	}
	const after = await readOne(certificate_id, tools);
	if (offline && !served)
		return tools.unsure(`${offline}. The new files are saved`);
	if (!served && barred)
		return tools.unsure(
			'this user may not change a host that uses it, so nginx shows the old one until the next change of any host',
		);
	return {
		...certificate(after),
		covers: covered,
		uncovered_names: missing.length ? missing : undefined,
		changed: true,
	};
}

export async function certificates(
	id: Id,
	args: Loose,
	tools: Tools,
): Promise<Raw> {
	const { certificate_id, contains } = args;
	switch (id) {
		case 'certificates.listDnsProviders':
			return {
				providers: (await tools.rows(`${PATH}/dns-providers`))
					.filter((one) => holds(contains, one.id, one.name))
					.map((one) => ({
						provider: one.id,
						name: one.name,
						credentials: one.credentials,
					})),
			};
		case 'certificates.list': {
			const days = args.expires_within_days;
			const until =
				days === undefined ? undefined : Date.now() + Number(days) * 86_400_000;
			const found = (await tools.rows(PATH, WITH)).filter(
				(one) =>
					holds(contains, one.nice_name, ...strings(one.domain_names)) &&
					// The time has no zone, which moves it by some hours at most.
					(until === undefined ||
						Date.parse(`${String(one.expires_on).replace(' ', 'T')}Z`) <=
							until),
			);
			return part('certificates', found.map(certificate), args);
		}
		case 'certificates.get':
			return certificate(await readOne(certificate_id, tools));
		case 'certificates.request':
			return request(args, tools);
		case 'certificates.renew':
			return renew(certificate_id, tools);
		case 'certificates.addCustom':
			return add(args, tools);
		case 'certificates.replaceCustom':
			return replace(args, tools);
		default: {
			const now = certificate(await readOne(certificate_id, tools));
			tools.named('name', args.name, now.name, ...now.domain_names);
			if (now.in_use)
				tools.stop(
					'a host still uses this certificate. Give it another one first, or null. certificates.get shows them',
				);
			await tools.change('DELETE', `${PATH}/${certificate_id}`);
			if ((await tools.rows(PATH)).some((one) => one.id === now.certificate_id))
				return tools.unsure('it is still there');
			return null;
		}
	}
}
