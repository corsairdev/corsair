// What the server sends has passed no schema yet; it is checked by the output schema after this.
export type Loose = Record<string, unknown>;
export const record = (value: unknown): Loose =>
	value && typeof value === 'object' && !Array.isArray(value)
		? (value as Loose)
		: {};
export const list = (value: unknown) =>
	Array.isArray(value) ? value.map(record) : [];

const TIME =
	/^(timestamp|time|date_added|date_modified|date_updated|firstSeen|lastQuery|lastSeen|nameUpdated|last_update|earliest_timestamp(_disk)?|[amc]time)$/;
/** Hashes of the passwords, and what only shows that a value is hidden. */
const SECRET = /^(pwhash|app_pwhash|password|totp_secret)$/;
const PRIVATE = /key|token|pass|pwd|secret|auth|sig/i;

/** A name can be written with escapes, such as %74oken. */
const plain = (name: string) =>
	name.replace(/%[0-9a-f]{2}/gi, (code) =>
		String.fromCharCode(Number.parseInt(code.slice(1), 16)),
	);

/** Lists can be fetched with a password or a token in their address. */
function address(text: string) {
	return text
		.replace(/(\bhttps?:\/\/)[^\s/?#@]*@/gi, '$1[hidden]@')
		.replace(/([?&])([^\s=&#]+)=([^\s&#"'<>]*)/g, (whole, sign, name) =>
			PRIVATE.test(plain(name)) || /^sid$/i.test(plain(name))
				? `${sign}${name}=[hidden]`
				: whole,
		)
		.replace(/\bsid=[^\s&;,"']+/gi, 'sid=[hidden]');
}

/** Pi-hole counts in seconds since 1970, and has 0 for never. */
const moment = (value: number) =>
	new Date(Math.round(value * 1000)).toISOString();

function tidy(value: unknown): unknown {
	if (typeof value === 'string') return address(value);
	if (Array.isArray(value)) return value.map(tidy);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name, item]) =>
					item !== null &&
					item !== '' &&
					name !== 'took' &&
					!SECRET.test(name) &&
					!(item === 0 && TIME.test(name)),
			)
			.map(([name, item]) => [
				name,
				// A small number is how long something took.
				typeof item === 'number' && TIME.test(name) && item > 1e8
					? moment(item)
					: tidy(item),
			]),
	);
}

const counted = (value: unknown) =>
	Object.fromEntries(Object.entries(record(value)).filter(([, n]) => n !== 0));
const pick = (value: unknown, ...names: string[]) =>
	Object.fromEntries(
		names.flatMap((name) => {
			const item = record(value)[name];
			return item === undefined ? [] : [[name, item]];
		}),
	);

/** What came of a list when it was last read. */
const READ = [
	'not read yet',
	'read',
	'read, nothing new',
	'unavailable, the last copy is in use',
	'unavailable, and there is no copy',
];
const source = (value: unknown) => {
	const one = record(value);
	return { ...one, status: READ[Number(one.status)] ?? one.status };
};

/** Why Pi-hole left an item out, in our own words. */
const reason = (text: unknown) =>
	/already present|unique/i.test(String(text))
		? 'it is there already'
		: 'Pi-hole did not take it';

/** The reply to an addition shows only the last item, and names the others. */
function added(id: string, reply: Loose) {
	const { success, errors } = record(reply.processed);
	if (!list(success).length && !list(errors).length)
		throw new Error(
			`Pi-hole ${id}: Pi-hole accepted this, but does not say what was added. ${id.split('.')[0]}.list shows it. Check it before retrying.`,
		);
	return {
		added: list(success).map(({ item }) => tidy(item)),
		failed: list(errors).map(({ item, error }) => ({
			item: tidy(item),
			reason: reason(error),
		})),
	};
}

function section(reply: unknown, name: string) {
	return tidy(record(record(reply).config)[name]);
}

/** Leaves out what is empty, and what only the web page of Pi-hole needs. */
export function shape(id: string, reply: unknown, args: Loose = {}): unknown {
	if (id === 'gravity.update') return gravity(reply);
	if (!reply || typeof reply !== 'object') return reply;
	const all = record(reply);
	switch (id) {
		case 'domains.add':
		case 'lists.add':
		case 'groups.add':
		case 'clients.add':
			return added(id, all);
		case 'domains.update':
		case 'domains.move':
			return tidy(list(all.domains)[0]);
		case 'lists.update':
			return tidy(source(list(all.lists)[0]));
		case 'groups.update':
			return tidy(list(all.groups)[0]);
		case 'clients.update':
			return tidy(list(all.clients)[0]);
		case 'domains.list':
			return domains(all, args);
		case 'lists.list':
			return tidy({
				lists: Array.isArray(all.lists)
					? list(all.lists)
							.filter(
								({ type }) => args.type === undefined || type === args.type,
							)
							.map(source)
					: all.lists,
			});
		case 'blocking.get':
		case 'blocking.enable':
		case 'blocking.disable':
			return { blocking: all.blocking, timer: all.timer };
		case 'settings.get':
			return section(reply, String(args.section));
		case 'dns.updateSettings':
		case 'dns.addUpstream':
		case 'dns.addRecord':
		case 'dns.addCname':
			return section(reply, 'dns');
		case 'dhcp.updateSettings':
		case 'dhcp.addStaticLease':
			return section(reply, 'dhcp');
		case 'settings.setPrivacyLevel':
			return pick(section(reply, 'misc'), 'privacylevel');
		case 'stats.summary': {
			const { types, status, replies, ...rest } = record(all.queries);
			return tidy({
				...all,
				...(all.queries !== undefined && {
					queries: {
						...rest,
						types: counted(types),
						status: counted(status),
						replies: counted(replies),
					},
				}),
			});
		}
		case 'stats.queryTypes':
			return { types: all.types && counted(all.types) };
		case 'history.get':
			return tidy({
				history: Array.isArray(all.history)
					? list(all.history).filter(({ total }) => total !== 0)
					: all.history,
			});
		case 'history.byClient':
			return tidy({
				...all,
				history: Array.isArray(all.history)
					? list(all.history)
							.map((slot) => ({ ...slot, data: counted(slot.data) }))
							.filter(({ data }) => Object.keys(data).length)
					: all.history,
			});
		case 'queries.list': {
			const { draw, ...rest } = all;
			return tidy(rest);
		}
		case 'search.domain': {
			const { parameters, ...found } = record(all.search);
			return tidy({
				...found,
				...(Array.isArray(found.gravity) && {
					gravity: list(found.gravity).map(source),
				}),
			});
		}
		case 'dhcp.listLeases':
			return {
				leases: Array.isArray(all.leases)
					? list(all.leases).map(({ expires, ...lease }) => ({
							...record(tidy(lease)),
							expires:
								typeof expires === 'number' && expires > 0
									? moment(expires)
									: 'never',
						}))
					: all.leases,
			};
		case 'network.listInterfaces':
			return tidy({
				interfaces: Array.isArray(all.interfaces)
					? list(all.interfaces).map((one) => ({
							...pick(
								one,
								'name',
								'type',
								'state',
								'speed',
								'carrier',
								'address',
								'stats',
							),
							addresses: list(one.addresses).map((at) =>
								pick(at, 'family', 'address', 'prefixlen', 'scope'),
							),
						}))
					: all.interfaces,
			});
		case 'messages.list':
			return tidy({
				messages: Array.isArray(all.messages)
					? list(all.messages).map(({ html, ...message }) => message)
					: all.messages,
			});
		case 'system.getHost': {
			const { uname, model, dmi } = record(all.host);
			return tidy({
				...pick(uname, 'nodename', 'sysname', 'release', 'machine'),
				model: model ?? record(record(dmi).product).name,
			});
		}
		case 'system.getStatus': {
			const { dnsmasq, ...ftl } = record(all.ftl);
			return tidy(ftl);
		}
		case 'system.getVersion':
			return tidy(all.version);
		case 'system.getLoad':
			return tidy(all.system);
		case 'system.getTemperature':
			return tidy(all.sensors);
		case 'system.getMetrics':
			return tidy(all.metrics);
		case 'system.getDatabase': {
			const { owner, mode, type, ...rest } = all;
			return tidy(rest);
		}
	}
	return tidy(reply);
}

function domains(reply: Loose, args: Loose) {
	if (!Array.isArray(reply.domains)) return { domains: reply.domains };
	const { type, kind, contains, offset = 0, limit = 200 } = args;
	const text = contains === undefined ? '' : String(contains).toLowerCase();
	const found = list(reply.domains).filter(
		(rule) =>
			(type === undefined || rule.type === type) &&
			(kind === undefined || rule.kind === kind) &&
			[rule.domain, rule.unicode, rule.comment].some((value) =>
				String(value ?? '')
					.toLowerCase()
					.includes(text),
			),
	);
	const start = Number(offset);
	return {
		total: found.length,
		domains: found.slice(start, start + Number(limit)).map((rule) => {
			const { unicode, ...rest } = rule;
			return tidy(unicode === rule.domain ? rest : rule);
		}),
	};
}

const LINES = 60;
/** The command writes a text for a terminal, and says good or bad only in there. */
function gravity(reply: unknown) {
	const lines = String(reply ?? '')
		// biome-ignore lint/suspicious/noControlCharactersInRegex: colours of a terminal
		.replace(/\u001b\[[0-9;]*[A-Za-z]/g, '')
		.split(/[\r\n]+/)
		.map((text) => address(text.trim()))
		.filter(Boolean);
	return { lines: lines.length, log: lines.slice(-LINES) };
}
