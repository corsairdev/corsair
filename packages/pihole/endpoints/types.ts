import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Pi-hole takes a hidden part of an address for real, and would then ask for the wrong list. */
const source = z
	.url({ protocol: /^https?$/ })
	.max(2048)
	.refine(
		(value) => !value.includes('[hidden]'),
		'Give the whole address, without [hidden]',
	);
const ip = z.union([z.ipv4(), z.ipv6()]);
const host = z
	.string()
	.regex(
		/^[A-Za-z0-9_]([A-Za-z0-9_.-]{0,251}[A-Za-z0-9_])?$/,
		'Give a name such as nas.home.example',
	);
const upstream = z
	.string()
	.regex(
		/^[A-Za-z0-9:][A-Za-z0-9.:%_-]{0,252}(#[1-9]\d{0,4})?$/,
		'Give an address such as 9.9.9.9 or 127.0.0.1#5335',
	);
const mac = z
	.string()
	.regex(
		/^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/,
		'Give a MAC address such as 00:20:e0:3b:13:af',
	);
const lease = z
	.string()
	.regex(/^([1-9]\d{0,8}[smhdw]?|infinite)$/, 'Give a time such as 24h');
const when = z.iso.datetime({ offset: true });
const line = z
	.string()
	.max(1000)
	.regex(/^[^\n\r]*$/, 'Give one line');
const entry = z
	.string()
	.min(1)
	.max(1024)
	.regex(/^[^\n\r]+$/, 'Give one line');

export const piholeEndpointInputSchemas = {
	'blocking.get': z.strictObject({}),
	'blocking.enable': z.strictObject({}),
	'blocking.disable': z.strictObject({
		seconds: z
			.number()
			.int()
			.min(1)
			.max(31536000)
			.nullable()
			.describe(
				'How long. Blocking then comes back by itself, unless Pi-hole restarts before that. null switches it off until blocking.enable',
			),
	}),
	'domains.list': z.strictObject({
		type: z
			.enum(['deny', 'allow'])
			.optional()
			.describe('Only allowed or only denied ones'),
		kind: z
			.enum(['exact', 'regex'])
			.optional()
			.describe('Only domains or only regular expressions'),
		contains: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this text in the domain or the comment'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many. 200 if left out'),
	}),
	'domains.add': z
		.strictObject({
			type: z
				.enum(['deny', 'allow'])
				.describe('Whether it is a denied or an allowed one'),
			kind: z
				.enum(['exact', 'regex'])
				.describe(
					'exact is one domain, without its subdomains. regex is a regular expression. It fits any part of a name unless it has ^ and $: ads also fits downloads.example',
				),
			domains: z
				.array(
					z
						.string()
						.min(1)
						.max(1024)
						.regex(/^[^\n\r]+$/, 'Give one line'),
				)
				.min(1)
				.max(100)
				.describe(
					'Domains, or regular expressions for kind regex. An expression can block or open everything, so show it to the person before you add it. One that is sure to fit every name is refused, but the check does not find each of them. If Pi-hole finds one invalid, none is added',
				),
			comment: line.optional().describe('Your own note'),
			groups: z
				.array(z.number().int().min(0))
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Ids of the groups it is for. If left out, only Default. An empty list means nobody. groups.list shows them, 0 is Default',
				),
			enabled: z.boolean().optional().describe('false saves it switched off'),
		})
		.refine(
			(v) =>
				v.kind !== 'exact' || v.domains.every((domain) => !/\s/.test(domain)),
			'A domain has no spaces. Only a regular expression can have them',
		),
	'domains.update': z
		.strictObject({
			type: z
				.enum(['deny', 'allow'])
				.describe('Whether it is a denied or an allowed one'),
			kind: z
				.enum(['exact', 'regex'])
				.describe(
					'exact is one domain, without its subdomains. regex is a regular expression. It fits any part of a name unless it has ^ and $: ads also fits downloads.example',
				),
			domain: z
				.string()
				.min(1)
				.max(1024)
				.regex(/^[^\n\r]+$/, 'Give one line')
				.describe('The domain or regular expression as domains.list shows it'),
			enabled: z
				.boolean()
				.optional()
				.describe('false switches it off and keeps it'),
			comment: line
				.nullable()
				.optional()
				.describe('Your own note. null takes it away'),
			groups: z
				.array(z.number().int().min(0))
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Ids of the groups it is for from now on, in the place of the present ones. An empty list means nobody. groups.list shows them, 0 is Default',
				),
		})
		.refine(
			({ type: _0, kind: _1, domain: _2, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) => v.kind !== 'exact' || !/\s/.test(v.domain),
			'A domain has no spaces. Only a regular expression can have them',
		),
	'domains.move': z
		.strictObject({
			type: z
				.enum(['deny', 'allow'])
				.describe('Whether it is a denied or an allowed one'),
			kind: z
				.enum(['exact', 'regex'])
				.describe(
					'exact is one domain, without its subdomains. regex is a regular expression. It fits any part of a name unless it has ^ and $: ads also fits downloads.example',
				),
			domain: z
				.string()
				.min(1)
				.max(1024)
				.regex(/^[^\n\r]+$/, 'Give one line')
				.describe('The domain or regular expression as domains.list shows it'),
			to: z.enum(['allow', 'deny']).describe('Where it goes'),
		})
		.refine(
			(v) => v.kind !== 'exact' || !/\s/.test(v.domain),
			'A domain has no spaces. Only a regular expression can have them',
		)
		.refine((v) => v.to !== v.type, 'It is there already'),
	'domains.delete': z
		.strictObject({
			type: z
				.enum(['deny', 'allow'])
				.describe('Whether it is a denied or an allowed one'),
			kind: z
				.enum(['exact', 'regex'])
				.describe(
					'exact is one domain, without its subdomains. regex is a regular expression. It fits any part of a name unless it has ^ and $: ads also fits downloads.example',
				),
			domain: z
				.string()
				.min(1)
				.max(1024)
				.regex(/^[^\n\r]+$/, 'Give one line')
				.describe('The domain or regular expression as domains.list shows it'),
		})
		.refine(
			(v) => v.kind !== 'exact' || !/\s/.test(v.domain),
			'A domain has no spaces. Only a regular expression can have them',
		),
	'lists.list': z.strictObject({
		type: z
			.enum(['block', 'allow'])
			.optional()
			.describe('Only blocklists or only allowlists'),
	}),
	'lists.add': z.strictObject({
		type: z
			.enum(['block', 'allow'])
			.describe(
				'block for a blocklist. The domains of an allow list are never blocked by a list',
			),
		addresses: z
			.array(source)
			.min(1)
			.max(50)
			.describe(
				'Addresses of the lists. The server of Pi-hole reads them itself',
			),
		comment: line.optional().describe('Your own note'),
		groups: z
			.array(z.number().int().min(0))
			.min(0)
			.max(100)
			.optional()
			.describe(
				'Ids of the groups it is for. If left out, only Default. An empty list means nobody. groups.list shows them, 0 is Default',
			),
		enabled: z.boolean().optional().describe('false saves it switched off'),
	}),
	'lists.update': z
		.strictObject({
			listId: z
				.number()
				.int()
				.min(1)
				.describe('Id of the list, from lists.list'),
			enabled: z
				.boolean()
				.optional()
				.describe('false switches it off and keeps it'),
			comment: line
				.nullable()
				.optional()
				.describe('Your own note. null takes it away'),
			groups: z
				.array(z.number().int().min(0))
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Ids of the groups it is for from now on, in the place of the present ones. An empty list means nobody. groups.list shows them, 0 is Default',
				),
		})
		.refine(
			({ listId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'lists.delete': z.strictObject({
		listId: z.number().int().min(1).describe('Id of the list, from lists.list'),
	}),
	'groups.list': z.strictObject({}),
	'groups.add': z.strictObject({
		names: z.array(line.min(1).max(255)).min(1).max(50).describe('Names'),
		comment: line.optional().describe('Your own note'),
		enabled: z.boolean().optional().describe('false saves it switched off'),
	}),
	'groups.update': z
		.strictObject({
			name: line
				.min(1)
				.max(255)
				.describe('Name of the group, from groups.list'),
			newName: line.min(1).max(255).optional().describe('New name'),
			enabled: z
				.boolean()
				.optional()
				.describe(
					'false makes the rules and lists of the group stop working for its clients. Refused for Default, which is the group of all others: see blocking.disable',
				),
			comment: line
				.nullable()
				.optional()
				.describe('Your own note. null takes it away'),
		})
		.refine(
			({ name: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'groups.delete': z.strictObject({
		name: line.min(1).max(255).describe('Name of the group, from groups.list'),
	}),
	'clients.list': z.strictObject({}),
	'clients.add': z.strictObject({
		clients: z
			.array(
				z.string().min(1).max(255).regex(/^\S+$/, 'Give it without spaces'),
			)
			.min(1)
			.max(100)
			.describe(
				'IP addresses, subnets such as 192.168.1.0/24, MAC addresses, host names, or interfaces such as :eth0',
			),
		comment: line.optional().describe('Your own note'),
		groups: z
			.array(z.number().int().min(0))
			.min(0)
			.max(100)
			.optional()
			.describe(
				'Ids of the groups it is in. If left out, only Default. With an empty list it is in no group, and NOTHING is blocked for it, for a subnet not for anybody in it. groups.list shows them, 0 is Default',
			),
	}),
	'clients.listUnconfigured': z.strictObject({
		count: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many. 50 if left out'),
	}),
	'clients.update': z
		.strictObject({
			client: z
				.string()
				.min(1)
				.max(255)
				.regex(/^\S+$/, 'Give it without spaces')
				.describe('The client as clients.list shows it'),
			groups: z
				.array(z.number().int().min(0))
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Ids of the groups it is in from now on, in the place of the present ones. In no group, or only in groups that are off, nothing is blocked for it. groups.list shows them, 0 is Default',
				),
			comment: line
				.nullable()
				.optional()
				.describe('Your own note. null takes it away'),
		})
		.refine(
			({ client: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'clients.delete': z.strictObject({
		client: z
			.string()
			.min(1)
			.max(255)
			.regex(/^\S+$/, 'Give it without spaces')
			.describe('The client as clients.list shows it'),
	}),
	'search.domain': z.strictObject({
		domain: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[^\s/\\%?#]+$/, 'Give a domain or a part of one')
			.describe('The domain or regular expression as domains.list shows it'),
		partial: z
			.boolean()
			.optional()
			.describe('true also finds rules and lists that hold it as a part'),
		N: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many of each kind. 20 if left out'),
	}),
	'queries.list': z
		.strictObject({
			from: when.optional().describe('Only queries from then on'),
			until: when.optional().describe('Only queries before that'),
			domain: z
				.string()
				.min(1)
				.optional()
				.describe('Only this domain. An asterisk stands for any text'),
			client_ip: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only this address of a client. An asterisk stands for any text',
				),
			client_name: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only this name of a client. An asterisk stands for any text',
				),
			upstream: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only this upstream, cache, blocklist or permitted. An asterisk stands for any text',
				),
			type: z.string().min(1).optional().describe('Only this type of record'),
			status: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only this status, such as GRAVITY, DENYLIST, REGEX, FORWARDED or CACHE, from queries.listSuggestions',
				),
			reply: z
				.string()
				.min(1)
				.optional()
				.describe('Only this kind of answer, such as IP, NXDOMAIN or NODATA'),
			dnssec: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only this result of the DNSSEC check, such as SECURE or BOGUS',
				),
			disk: z
				.boolean()
				.optional()
				.describe(
					'true reads the long-term database, for queries older than 24 hours. That can be slow',
				),
			length: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Queries per page. 100 if left out'),
			start: z
				.number()
				.int()
				.min(0)
				.max(100000000)
				.optional()
				.describe(
					'How many to skip. Send the cursor of the first page with it, or new queries shift the pages',
				),
			cursor: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Newest query to begin at, the cursor of the first page'),
		})
		.refine(
			(v) =>
				v.from === undefined ||
				v.until === undefined ||
				Date.parse(v.until) > Date.parse(v.from),
			'until is not after from',
		),
	'queries.listSuggestions': z.strictObject({}),
	'stats.summary': z
		.strictObject({
			from: when
				.optional()
				.describe(
					'Start of the period. Give until too. Reads the long-term database, which can be slow',
				),
			until: when.optional().describe('End of the period'),
		})
		.refine(
			(v) => (v.from === undefined) === (v.until === undefined),
			'Give from and until together',
		)
		.refine(
			(v) =>
				v.from === undefined ||
				v.until === undefined ||
				Date.parse(v.until) > Date.parse(v.from),
			'until is not after from',
		),
	'stats.topDomains': z
		.strictObject({
			blocked: z
				.boolean()
				.optional()
				.describe(
					'true ranks blocked queries, false or left out the allowed ones',
				),
			count: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('How many. 10 if left out'),
			from: when
				.optional()
				.describe(
					'Start of the period. Give until too. Reads the long-term database, which can be slow',
				),
			until: when.optional().describe('End of the period'),
		})
		.refine(
			(v) => (v.from === undefined) === (v.until === undefined),
			'Give from and until together',
		)
		.refine(
			(v) =>
				v.from === undefined ||
				v.until === undefined ||
				Date.parse(v.until) > Date.parse(v.from),
			'until is not after from',
		),
	'stats.topClients': z
		.strictObject({
			blocked: z
				.boolean()
				.optional()
				.describe(
					'true ranks by blocked queries, false or left out by all queries',
				),
			count: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('How many. 10 if left out'),
			from: when
				.optional()
				.describe(
					'Start of the period. Give until too. Reads the long-term database, which can be slow',
				),
			until: when.optional().describe('End of the period'),
		})
		.refine(
			(v) => (v.from === undefined) === (v.until === undefined),
			'Give from and until together',
		)
		.refine(
			(v) =>
				v.from === undefined ||
				v.until === undefined ||
				Date.parse(v.until) > Date.parse(v.from),
			'until is not after from',
		),
	'stats.upstreams': z
		.strictObject({
			from: when
				.optional()
				.describe(
					'Start of the period. Give until too. Reads the long-term database, which can be slow',
				),
			until: when.optional().describe('End of the period'),
		})
		.refine(
			(v) => (v.from === undefined) === (v.until === undefined),
			'Give from and until together',
		)
		.refine(
			(v) =>
				v.from === undefined ||
				v.until === undefined ||
				Date.parse(v.until) > Date.parse(v.from),
			'until is not after from',
		),
	'stats.queryTypes': z
		.strictObject({
			from: when
				.optional()
				.describe(
					'Start of the period. Give until too. Reads the long-term database, which can be slow',
				),
			until: when.optional().describe('End of the period'),
		})
		.refine(
			(v) => (v.from === undefined) === (v.until === undefined),
			'Give from and until together',
		)
		.refine(
			(v) =>
				v.from === undefined ||
				v.until === undefined ||
				Date.parse(v.until) > Date.parse(v.from),
			'until is not after from',
		),
	'stats.recentlyBlocked': z.strictObject({
		count: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many. 1 if left out'),
	}),
	'history.get': z
		.strictObject({
			from: when
				.optional()
				.describe(
					'Start of the period. Give until too. Reads the long-term database, which can be slow',
				),
			until: when.optional().describe('End of the period'),
		})
		.refine(
			(v) => (v.from === undefined) === (v.until === undefined),
			'Give from and until together',
		)
		.refine(
			(v) =>
				v.from === undefined ||
				v.until === undefined ||
				Date.parse(v.until) > Date.parse(v.from),
			'until is not after from',
		),
	'history.byClient': z
		.strictObject({
			from: when
				.optional()
				.describe(
					'Start of the period. Give until too. Reads the long-term database, which can be slow',
				),
			until: when.optional().describe('End of the period'),
			N: z
				.number()
				.int()
				.min(0)
				.max(1000)
				.optional()
				.describe(
					'How many clients, the busiest first. The rest is counted together as others. 0 gives all. If left out, the number in the settings, 10 at first. Without effect for a period',
				),
		})
		.refine(
			(v) => (v.from === undefined) === (v.until === undefined),
			'Give from and until together',
		)
		.refine(
			(v) =>
				v.from === undefined ||
				v.until === undefined ||
				Date.parse(v.until) > Date.parse(v.from),
			'until is not after from',
		),
	'dhcp.listLeases': z.strictObject({}),
	'dhcp.deleteLease': z.strictObject({
		ip: ip.describe('IP address, from dhcp.listLeases'),
	}),
	'dhcp.updateSettings': z
		.strictObject({
			active: z
				.boolean()
				.optional()
				.describe(
					'true makes Pi-hole hand out addresses. Two DHCP servers in one network disturb each other, so switch the one in the router off first. false stops it: if no other DHCP server runs, devices lose their network as their addresses run out, and new ones cannot join',
				),
			start: ip.optional().describe('First address of the range'),
			end: ip.optional().describe('Last address of the range'),
			router: ip.optional().describe('Address of the router'),
			netmask: z
				.union([ip, z.literal('')])
				.optional()
				.describe('Netmask. An empty text takes it from the interface'),
			leaseTime: z
				.union([lease, z.literal('')])
				.optional()
				.describe(
					'How long an address stays given out, such as 24h. An empty text is the default: one hour for IPv4, one day for IPv6',
				),
			ipv6: z
				.boolean()
				.optional()
				.describe('true also gives out IPv6 addresses'),
			rapidCommit: z
				.boolean()
				.optional()
				.describe(
					'true answers in one step. Only for a network with no other DHCP server',
				),
			multiDNS: z
				.boolean()
				.optional()
				.describe(
					'true names Pi-hole several times as DNS server, for devices that add one of their own',
				),
			logging: z.boolean().optional().describe('true logs all DHCP traffic'),
			ignoreUnknownClients: z
				.boolean()
				.optional()
				.describe('true gives addresses only to devices with a fixed one'),
		})
		.refine(
			(v) => Object.values(v).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'dns.updateSettings': z
		.strictObject({
			queryLogging: z
				.boolean()
				.optional()
				.describe(
					'false stops writing queries to the file pihole.log. Statistics and the stored queries go on: settings.setPrivacyLevel limits those',
				),
			dnssec: z
				.boolean()
				.optional()
				.describe('true checks the signatures of answers'),
			blockingMode: z
				.enum(['NULL', 'IP_NODATA_AAAA', 'IP', 'NX', 'NODATA'])
				.optional()
				.describe(
					'What a blocked query gets: NULL is 0.0.0.0 and ::, IP the address of Pi-hole, NX says that there is no such name, NODATA that it has no address',
				),
			blockTTL: z
				.number()
				.int()
				.min(0)
				.max(604800)
				.optional()
				.describe('Seconds that clients keep the answer to a blocked query'),
			domainNeeded: z
				.boolean()
				.optional()
				.describe('true never sends names without a dot upstream'),
			bogusPriv: z
				.boolean()
				.optional()
				.describe(
					'true never sends reverse lookups of private addresses upstream',
				),
			expandHosts: z
				.boolean()
				.optional()
				.describe('true adds the local domain to names without a dot'),
			CNAMEdeepInspect: z
				.boolean()
				.optional()
				.describe(
					'true also blocks a name that leads to a blocked one through CNAME records',
				),
			ignoreLocalhost: z
				.boolean()
				.optional()
				.describe(
					'true leaves the queries of the server itself out of the statistics',
				),
			rateLimitCount: z
				.number()
				.int()
				.min(0)
				.max(4294967295)
				.optional()
				.describe(
					'Queries one client may send in rateLimitInterval before Pi-hole refuses more. 0 is no limit',
				),
			rateLimitInterval: z
				.number()
				.int()
				.min(0)
				.max(4294967295)
				.optional()
				.describe('Seconds that rateLimitCount is counted over. 0 is no limit'),
			cacheSize: z
				.number()
				.int()
				.min(0)
				.max(10000000)
				.optional()
				.describe('Names the cache holds. 0 switches the cache off'),
			mozillaCanary: z
				.boolean()
				.optional()
				.describe(
					'true asks Firefox not to go around Pi-hole with DNS over HTTPS',
				),
			iCloudPrivateRelay: z
				.boolean()
				.optional()
				.describe(
					'true blocks iCloud Private Relay, which goes around Pi-hole',
				),
			designatedResolver: z
				.boolean()
				.optional()
				.describe(
					'true keeps devices from switching to an encrypted DNS server by themselves',
				),
		})
		.refine(
			(v) => Object.values(v).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'settings.setPrivacyLevel': z.strictObject({
		level: z
			.number()
			.int()
			.min(0)
			.max(3)
			.describe(
				'0 keeps everything, 1 hides domains, 2 hides domains and clients, 3 keeps nothing but totals. A lower level than now starts recording more of what people visit. What was recorded before stays',
			),
	}),
	'dhcp.addStaticLease': z
		.strictObject({
			mac: mac.describe('MAC address of the device'),
			ip: ip.optional().describe('Address it always gets'),
			hostname: host.optional().describe('Name it gets'),
			leaseTime: lease
				.optional()
				.describe('How long the address stays given out'),
		})
		.refine(
			(v) => v.ip !== undefined || v.hostname !== undefined,
			'Give an ip, a hostname or both',
		),
	'dhcp.removeStaticLease': z.strictObject({
		entry: entry.describe(
			'The whole entry as hosts of settings.get shows it, section dhcp',
		),
	}),
	'dns.addRecord': z.strictObject({
		ip: ip.describe('IP address the name leads to'),
		hostname: host.describe('Name'),
	}),
	'dns.removeRecord': z.strictObject({
		entry: entry.describe(
			'The whole entry as hosts of settings.get shows it, section dns',
		),
	}),
	'dns.addCname': z
		.strictObject({
			alias: host.describe('New name'),
			target: host.describe(
				'Name it follows. Pi-hole has to know it itself, from a local record or from DHCP',
			),
			ttl: z
				.number()
				.int()
				.min(0)
				.max(604800)
				.optional()
				.describe('Seconds that clients keep the answer'),
		})
		.refine(
			(v) => v.alias.toLowerCase() !== v.target.toLowerCase(),
			'A name cannot follow itself',
		),
	'dns.removeCname': z.strictObject({
		entry: entry.describe(
			'The whole entry as cnameRecords of settings.get shows it, section dns',
		),
	}),
	'dns.addUpstream': z.strictObject({
		upstream: upstream.describe(
			'Address of the server, with # and a port if it is not 53',
		),
	}),
	'dns.removeUpstream': z.strictObject({
		entry: entry.describe(
			'The whole entry as upstreams of settings.get shows it, section dns',
		),
	}),
	'dns.restart': z.strictObject({}),
	'gravity.update': z.strictObject({}),
	'network.listDevices': z.strictObject({
		max_devices: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many devices. 10 if left out'),
		max_addresses: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many addresses for each. 3 if left out'),
	}),
	'network.deleteDevice': z.strictObject({
		deviceId: z
			.number()
			.int()
			.min(1)
			.describe('Id of the device, from network.listDevices'),
	}),
	'network.forgetAll': z.strictObject({}),
	'network.getGateway': z.strictObject({}),
	'network.listInterfaces': z.strictObject({}),
	'network.listRoutes': z.strictObject({}),
	'logs.read': z.strictObject({
		log: z.enum(['dnsmasq', 'ftl', 'webserver']).describe('Which log'),
		nextID: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Only lines since then, the nextID of the reply before'),
	}),
	'logs.flush': z.strictObject({}),
	'messages.list': z.strictObject({}),
	'messages.count': z.strictObject({}),
	'messages.delete': z.strictObject({
		messageId: z
			.number()
			.int()
			.min(1)
			.describe('Id of the warning, from messages.list'),
	}),
	'system.getVersion': z.strictObject({}),
	'system.getLoad': z.strictObject({}),
	'system.getHost': z.strictObject({}),
	'system.getTemperature': z.strictObject({}),
	'system.getStatus': z.strictObject({}),
	'system.getDatabase': z.strictObject({}),
	'system.getMetrics': z.strictObject({}),
	'settings.get': z.strictObject({
		section: z
			.enum([
				'dns',
				'dhcp',
				'database',
				'resolver',
				'ntp',
				'webserver',
				'files',
				'misc',
			])
			.describe(
				'Which settings. dns also holds the upstreams, local records and CNAME records, dhcp the fixed addresses',
			),
	}),
};

export const piholeEndpointOutputSchemas = {
	'blocking.get': z.looseObject({ blocking: text }),
	'blocking.enable': z.looseObject({ blocking: text }),
	'blocking.disable': z.looseObject({ blocking: text }),
	'domains.list': z.looseObject({
		total: count.nullish(),
		domains: z.array(
			z.looseObject({
				domain: text.nullish(),
				unicode: text.nullish(),
				type: text.nullish(),
				kind: text.nullish(),
				groups: z.array(count).nullish(),
				enabled: flag.nullish(),
				id: count.nullish(),
				date_added: text.nullish(),
				date_modified: text.nullish(),
			}),
		),
	}),
	'domains.add': z.looseObject({
		added: z.array(text),
		failed: z.array(
			z.looseObject({ item: text.nullish(), reason: text.nullish() }),
		),
	}),
	'domains.update': z.looseObject({
		domain: text.nullish(),
		unicode: text.nullish(),
		type: text.nullish(),
		kind: text.nullish(),
		comment: text.nullish(),
		groups: z.array(count).nullish(),
		enabled: flag.nullish(),
		id: count,
		date_added: text.nullish(),
		date_modified: text.nullish(),
	}),
	'domains.move': z.looseObject({
		domain: text.nullish(),
		unicode: text.nullish(),
		type: text.nullish(),
		kind: text.nullish(),
		comment: text.nullish(),
		groups: z.array(count).nullish(),
		enabled: flag.nullish(),
		id: count,
		date_added: text.nullish(),
		date_modified: text.nullish(),
	}),
	'domains.delete': z.null(),
	'lists.list': z.looseObject({
		lists: z.array(
			z.looseObject({
				address: text.nullish(),
				comment: text.nullish(),
				groups: z.array(count).nullish(),
				enabled: flag.nullish(),
				id: count.nullish(),
				date_added: text.nullish(),
				date_modified: text.nullish(),
				type: text.nullish(),
				date_updated: text.nullish(),
				number: count.nullish(),
				invalid_domains: count.nullish(),
				abp_entries: count.nullish(),
				status: text.nullish(),
			}),
		),
	}),
	'lists.add': z.looseObject({ added: z.array(text), failed: z.array(open) }),
	'lists.update': z.looseObject({
		address: text.nullish(),
		comment: text.nullish(),
		groups: z.array(count).nullish(),
		enabled: flag.nullish(),
		id: count,
		date_added: text.nullish(),
		date_modified: text.nullish(),
		type: text.nullish(),
		number: count.nullish(),
		invalid_domains: count.nullish(),
		abp_entries: count.nullish(),
		status: text.nullish(),
	}),
	'lists.delete': z.null(),
	'groups.list': z.looseObject({
		groups: z.array(
			z.looseObject({
				name: text.nullish(),
				comment: text.nullish(),
				enabled: flag.nullish(),
				id: count.nullish(),
				date_added: text.nullish(),
				date_modified: text.nullish(),
			}),
		),
	}),
	'groups.add': z.looseObject({
		added: z.array(text),
		failed: z.array(
			z.looseObject({ item: text.nullish(), reason: text.nullish() }),
		),
	}),
	'groups.update': z.looseObject({
		name: text.nullish(),
		comment: text.nullish(),
		enabled: flag.nullish(),
		id: count,
		date_added: text.nullish(),
		date_modified: text.nullish(),
	}),
	'groups.delete': z.null(),
	'clients.list': z.looseObject({
		clients: z.array(
			z.looseObject({
				client: text.nullish(),
				comment: text.nullish(),
				groups: z.array(count).nullish(),
				id: count.nullish(),
				date_added: text.nullish(),
				date_modified: text.nullish(),
			}),
		),
	}),
	'clients.add': z.looseObject({ added: z.array(text), failed: z.array(open) }),
	'clients.listUnconfigured': z.looseObject({
		clients: z.array(
			z.looseObject({
				hwaddr: text.nullish(),
				lastQuery: text.nullish(),
				addresses: text.nullish(),
				macVendor: text.nullish(),
				names: text.nullish(),
			}),
		),
	}),
	'clients.update': z.looseObject({
		client: text.nullish(),
		comment: text.nullish(),
		groups: z.array(count).nullish(),
		id: count,
		date_added: text.nullish(),
		date_modified: text.nullish(),
	}),
	'clients.delete': z.null(),
	'search.domain': z.looseObject({
		domains: z
			.array(
				z.looseObject({
					domain: text.nullish(),
					type: text.nullish(),
					kind: text.nullish(),
					comment: text.nullish(),
					enabled: flag.nullish(),
					id: count.nullish(),
					date_added: text.nullish(),
					date_modified: text.nullish(),
					groups: z.array(count).nullish(),
				}),
			)
			.nullish(),
		gravity: z
			.array(
				z.looseObject({
					domain: text.nullish(),
					type: text.nullish(),
					address: text.nullish(),
					comment: text.nullish(),
					enabled: flag.nullish(),
					id: count.nullish(),
					date_added: text.nullish(),
					date_modified: text.nullish(),
					date_updated: text.nullish(),
					number: count.nullish(),
					invalid_domains: count.nullish(),
					abp_entries: count.nullish(),
					status: text.nullish(),
					groups: z.array(count).nullish(),
				}),
			)
			.nullish(),
		results: z
			.looseObject({
				domains: z
					.looseObject({ exact: count.nullish(), regex: count.nullish() })
					.nullish(),
				gravity: z
					.looseObject({ allow: count.nullish(), block: count.nullish() })
					.nullish(),
				total: count.nullish(),
			})
			.nullish(),
	}),
	'queries.list': z.looseObject({
		queries: z.array(
			z.looseObject({
				id: count.nullish(),
				time: text.nullish(),
				type: text.nullish(),
				status: text.nullish(),
				dnssec: text.nullish(),
				domain: text.nullish(),
				reply: z
					.looseObject({ type: text.nullish(), time: count.nullish() })
					.nullish(),
				client: z
					.looseObject({ ip: text.nullish(), name: text.nullish() })
					.nullish(),
				ede: z.looseObject({ code: count.nullish() }).nullish(),
				upstream: text.nullish(),
				list_id: count.nullish(),
			}),
		),
		cursor: count.nullish(),
		recordsTotal: count.nullish(),
		recordsFiltered: count.nullish(),
		earliest_timestamp: text.nullish(),
		earliest_timestamp_disk: text.nullish(),
	}),
	'queries.listSuggestions': z.looseObject({
		suggestions: z.looseObject({
			domain: z.array(text).nullish(),
			client_ip: z.array(text).nullish(),
			client_name: z.array(text).nullish(),
			upstream: z.array(text).nullish(),
			type: z.array(text).nullish(),
			status: z.array(text).nullish(),
			reply: z.array(text).nullish(),
			dnssec: z.array(text).nullish(),
		}),
	}),
	'stats.summary': z.looseObject({
		queries: z
			.looseObject({
				total: count.nullish(),
				blocked: count.nullish(),
				percent_blocked: count.nullish(),
				unique_domains: count.nullish(),
				forwarded: count.nullish(),
				cached: count.nullish(),
				frequency: count.nullish(),
				types: z.record(z.string(), id).nullish(),
				status: z.record(z.string(), id).nullish(),
				replies: z.record(z.string(), id).nullish(),
			})
			.nullish(),
		clients: z
			.looseObject({ active: count.nullish(), total: count.nullish() })
			.nullish(),
		gravity: z
			.looseObject({
				domains_being_blocked: count.nullish(),
				last_update: text.nullish(),
			})
			.nullish(),
	}),
	'stats.topDomains': z.looseObject({
		domains: z
			.array(z.looseObject({ domain: text.nullish(), count: count.nullish() }))
			.nullish(),
		total_queries: count.nullish(),
		blocked_queries: count.nullish(),
	}),
	'stats.topClients': z.looseObject({
		clients: z
			.array(
				z.looseObject({
					ip: text.nullish(),
					count: count.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
		total_queries: count.nullish(),
		blocked_queries: count.nullish(),
	}),
	'stats.upstreams': z.looseObject({
		upstreams: z
			.array(
				z.looseObject({
					ip: text.nullish(),
					name: text.nullish(),
					port: count.nullish(),
					count: count.nullish(),
					statistics: z
						.looseObject({
							response: count.nullish(),
							variance: count.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		total_queries: count.nullish(),
		forwarded_queries: count.nullish(),
	}),
	'stats.queryTypes': z.looseObject({ types: z.record(z.string(), id) }),
	'stats.recentlyBlocked': z.looseObject({ blocked: z.array(text) }),
	'history.get': z.looseObject({
		history: z.array(
			z.looseObject({
				timestamp: text.nullish(),
				total: count.nullish(),
				cached: count.nullish(),
				blocked: count.nullish(),
				forwarded: count.nullish(),
			}),
		),
	}),
	'history.byClient': z.looseObject({
		history: z
			.array(
				z.looseObject({
					timestamp: text.nullish(),
					data: z.record(z.string(), id).nullish(),
				}),
			)
			.nullish(),
		clients: z
			.record(
				z.string(),
				z.looseObject({ total: count.nullish(), name: text.nullish() }),
			)
			.nullish(),
	}),
	'dhcp.listLeases': z.looseObject({
		leases: z.array(
			z.looseObject({
				hwaddr: text.nullish(),
				ip: text.nullish(),
				name: text.nullish(),
				clientid: text.nullish(),
				expires: text.nullish(),
			}),
		),
	}),
	'dhcp.deleteLease': z.null(),
	'dhcp.updateSettings': z.looseObject({
		active: flag,
		start: text.nullish(),
		end: text.nullish(),
		router: text.nullish(),
		leaseTime: text.nullish(),
		ipv6: flag.nullish(),
		rapidCommit: flag.nullish(),
		multiDNS: flag.nullish(),
		logging: flag.nullish(),
		ignoreUnknownClients: flag.nullish(),
		hosts: z.array(open).nullish(),
	}),
	'dns.updateSettings': z.looseObject({
		upstreams: z.array(text).nullish(),
		CNAMEdeepInspect: flag.nullish(),
		blockESNI: flag.nullish(),
		EDNS0ECS: flag.nullish(),
		ignoreLocalhost: flag.nullish(),
		showDNSSEC: flag.nullish(),
		analyzeOnlyAandAAAA: flag.nullish(),
		piholePTR: text.nullish(),
		replyWhenBusy: text.nullish(),
		blockTTL: count.nullish(),
		hosts: z.array(open).nullish(),
		domainNeeded: flag.nullish(),
		expandHosts: flag.nullish(),
		bogusPriv: flag.nullish(),
		dnssec: flag.nullish(),
		listeningMode: text.nullish(),
		queryLogging: flag.nullish(),
		cnameRecords: z.array(open).nullish(),
		port: count.nullish(),
		localise: flag.nullish(),
		revServers: z.array(open).nullish(),
		domain: z
			.looseObject({ name: text.nullish(), local: flag.nullish() })
			.nullish(),
		cache: z
			.looseObject({
				size: count.nullish(),
				optimizer: count.nullish(),
				upstreamBlockedTTL: count.nullish(),
				rrtype: text.nullish(),
			})
			.nullish(),
		blocking: z.looseObject({
			active: flag.nullish(),
			mode: text.nullish(),
			edns: text.nullish(),
		}),
		specialDomains: z
			.looseObject({
				mozillaCanary: flag.nullish(),
				iCloudPrivateRelay: flag.nullish(),
				designatedResolver: flag.nullish(),
			})
			.nullish(),
		reply: z
			.looseObject({
				host: z
					.looseObject({ force4: flag.nullish(), force6: flag.nullish() })
					.nullish(),
				blocking: z
					.looseObject({ force4: flag.nullish(), force6: flag.nullish() })
					.nullish(),
			})
			.nullish(),
		rateLimit: z
			.looseObject({ count: count.nullish(), interval: count.nullish() })
			.nullish(),
	}),
	'settings.setPrivacyLevel': z.looseObject({ privacylevel: count }),
	'dhcp.addStaticLease': z.looseObject({
		active: flag.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		router: text.nullish(),
		leaseTime: text.nullish(),
		ipv6: flag.nullish(),
		rapidCommit: flag.nullish(),
		multiDNS: flag.nullish(),
		logging: flag.nullish(),
		ignoreUnknownClients: flag.nullish(),
		hosts: z.array(text),
	}),
	'dhcp.removeStaticLease': z.null(),
	'dns.addRecord': z.looseObject({
		upstreams: z.array(text).nullish(),
		CNAMEdeepInspect: flag.nullish(),
		blockESNI: flag.nullish(),
		EDNS0ECS: flag.nullish(),
		ignoreLocalhost: flag.nullish(),
		showDNSSEC: flag.nullish(),
		analyzeOnlyAandAAAA: flag.nullish(),
		piholePTR: text.nullish(),
		replyWhenBusy: text.nullish(),
		blockTTL: count.nullish(),
		hosts: z.array(text),
		domainNeeded: flag.nullish(),
		expandHosts: flag.nullish(),
		bogusPriv: flag.nullish(),
		dnssec: flag.nullish(),
		listeningMode: text.nullish(),
		queryLogging: flag.nullish(),
		cnameRecords: z.array(open).nullish(),
		port: count.nullish(),
		localise: flag.nullish(),
		revServers: z.array(open).nullish(),
		domain: z
			.looseObject({ name: text.nullish(), local: flag.nullish() })
			.nullish(),
		cache: z
			.looseObject({
				size: count.nullish(),
				optimizer: count.nullish(),
				upstreamBlockedTTL: count.nullish(),
				rrtype: text.nullish(),
			})
			.nullish(),
		blocking: z
			.looseObject({
				active: flag.nullish(),
				mode: text.nullish(),
				edns: text.nullish(),
			})
			.nullish(),
		specialDomains: z
			.looseObject({
				mozillaCanary: flag.nullish(),
				iCloudPrivateRelay: flag.nullish(),
				designatedResolver: flag.nullish(),
			})
			.nullish(),
		reply: z
			.looseObject({
				host: z
					.looseObject({ force4: flag.nullish(), force6: flag.nullish() })
					.nullish(),
				blocking: z
					.looseObject({ force4: flag.nullish(), force6: flag.nullish() })
					.nullish(),
			})
			.nullish(),
		rateLimit: z
			.looseObject({ count: count.nullish(), interval: count.nullish() })
			.nullish(),
	}),
	'dns.removeRecord': z.null(),
	'dns.addCname': z.looseObject({
		upstreams: z.array(text).nullish(),
		CNAMEdeepInspect: flag.nullish(),
		blockESNI: flag.nullish(),
		EDNS0ECS: flag.nullish(),
		ignoreLocalhost: flag.nullish(),
		showDNSSEC: flag.nullish(),
		analyzeOnlyAandAAAA: flag.nullish(),
		piholePTR: text.nullish(),
		replyWhenBusy: text.nullish(),
		blockTTL: count.nullish(),
		hosts: z.array(text).nullish(),
		domainNeeded: flag.nullish(),
		expandHosts: flag.nullish(),
		bogusPriv: flag.nullish(),
		dnssec: flag.nullish(),
		listeningMode: text.nullish(),
		queryLogging: flag.nullish(),
		cnameRecords: z.array(text),
		port: count.nullish(),
		localise: flag.nullish(),
		revServers: z.array(open).nullish(),
		domain: z
			.looseObject({ name: text.nullish(), local: flag.nullish() })
			.nullish(),
		cache: z
			.looseObject({
				size: count.nullish(),
				optimizer: count.nullish(),
				upstreamBlockedTTL: count.nullish(),
				rrtype: text.nullish(),
			})
			.nullish(),
		blocking: z
			.looseObject({
				active: flag.nullish(),
				mode: text.nullish(),
				edns: text.nullish(),
			})
			.nullish(),
		specialDomains: z
			.looseObject({
				mozillaCanary: flag.nullish(),
				iCloudPrivateRelay: flag.nullish(),
				designatedResolver: flag.nullish(),
			})
			.nullish(),
		reply: z
			.looseObject({
				host: z
					.looseObject({ force4: flag.nullish(), force6: flag.nullish() })
					.nullish(),
				blocking: z
					.looseObject({ force4: flag.nullish(), force6: flag.nullish() })
					.nullish(),
			})
			.nullish(),
		rateLimit: z
			.looseObject({ count: count.nullish(), interval: count.nullish() })
			.nullish(),
	}),
	'dns.removeCname': z.null(),
	'dns.addUpstream': z.looseObject({
		upstreams: z.array(text),
		CNAMEdeepInspect: flag.nullish(),
		blockESNI: flag.nullish(),
		EDNS0ECS: flag.nullish(),
		ignoreLocalhost: flag.nullish(),
		showDNSSEC: flag.nullish(),
		analyzeOnlyAandAAAA: flag.nullish(),
		piholePTR: text.nullish(),
		replyWhenBusy: text.nullish(),
		blockTTL: count.nullish(),
		hosts: z.array(open).nullish(),
		domainNeeded: flag.nullish(),
		expandHosts: flag.nullish(),
		bogusPriv: flag.nullish(),
		dnssec: flag.nullish(),
		listeningMode: text.nullish(),
		queryLogging: flag.nullish(),
		cnameRecords: z.array(open).nullish(),
		port: count.nullish(),
		localise: flag.nullish(),
		revServers: z.array(open).nullish(),
		domain: z
			.looseObject({ name: text.nullish(), local: flag.nullish() })
			.nullish(),
		cache: z
			.looseObject({
				size: count.nullish(),
				optimizer: count.nullish(),
				upstreamBlockedTTL: count.nullish(),
				rrtype: text.nullish(),
			})
			.nullish(),
		blocking: z
			.looseObject({
				active: flag.nullish(),
				mode: text.nullish(),
				edns: text.nullish(),
			})
			.nullish(),
		specialDomains: z
			.looseObject({
				mozillaCanary: flag.nullish(),
				iCloudPrivateRelay: flag.nullish(),
				designatedResolver: flag.nullish(),
			})
			.nullish(),
		reply: z
			.looseObject({
				host: z
					.looseObject({ force4: flag.nullish(), force6: flag.nullish() })
					.nullish(),
				blocking: z
					.looseObject({ force4: flag.nullish(), force6: flag.nullish() })
					.nullish(),
			})
			.nullish(),
		rateLimit: z
			.looseObject({ count: count.nullish(), interval: count.nullish() })
			.nullish(),
	}),
	'dns.removeUpstream': z.null(),
	'dns.restart': z.null(),
	'gravity.update': z.looseObject({
		lines: z.number(),
		log: z.array(z.string()),
	}),
	'network.listDevices': z.looseObject({
		devices: z.array(
			z.looseObject({
				id: count.nullish(),
				hwaddr: text.nullish(),
				interface: text.nullish(),
				firstSeen: text.nullish(),
				lastQuery: text.nullish(),
				numQueries: count.nullish(),
				macVendor: text.nullish(),
				ips: z
					.array(
						z.looseObject({
							ip: text.nullish(),
							name: text.nullish(),
							lastSeen: text.nullish(),
							nameUpdated: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'network.deleteDevice': z.null(),
	'network.forgetAll': z.null(),
	'network.getGateway': z.looseObject({
		gateway: z.array(
			z.looseObject({
				family: text.nullish(),
				interface: text.nullish(),
				address: text.nullish(),
				local: z.array(text).nullish(),
			}),
		),
	}),
	'network.listInterfaces': z.looseObject({
		interfaces: z.array(
			z.looseObject({
				name: text.nullish(),
				type: text.nullish(),
				state: text.nullish(),
				carrier: flag.nullish(),
				address: text.nullish(),
				stats: z
					.looseObject({
						rx_bytes: z
							.looseObject({ value: count.nullish(), unit: text.nullish() })
							.nullish(),
						tx_bytes: z
							.looseObject({ value: count.nullish(), unit: text.nullish() })
							.nullish(),
						bits: count.nullish(),
					})
					.nullish(),
				addresses: z
					.array(
						z.looseObject({
							family: text.nullish(),
							address: text.nullish(),
							prefixlen: count.nullish(),
							scope: text.nullish(),
						}),
					)
					.nullish(),
				speed: count.nullish(),
			}),
		),
	}),
	'network.listRoutes': z.looseObject({
		routes: z.array(
			z.looseObject({
				table: count.nullish(),
				family: text.nullish(),
				protocol: text.nullish(),
				scope: text.nullish(),
				type: text.nullish(),
				flags: z.array(open).nullish(),
				gateway: text.nullish(),
				oif: text.nullish(),
				dst: text.nullish(),
				prefsrc: text.nullish(),
				priority: count.nullish(),
				pref: count.nullish(),
			}),
		),
	}),
	'logs.read': z.looseObject({
		log: z
			.array(
				z.looseObject({
					timestamp: text.nullish(),
					message: text.nullish(),
					prio: text.nullish(),
				}),
			)
			.nullish(),
		nextID: count.nullish(),
		pid: count.nullish(),
		file: text.nullish(),
	}),
	'logs.flush': z.null(),
	'messages.list': z.looseObject({
		messages: z.array(
			z.looseObject({
				id: count.nullish(),
				timestamp: text.nullish(),
				type: text.nullish(),
				plain: text.nullish(),
			}),
		),
	}),
	'messages.count': z.looseObject({ count: count }),
	'messages.delete': z.null(),
	'system.getVersion': z.looseObject({
		core: z
			.looseObject({
				local: z
					.looseObject({
						version: text.nullish(),
						branch: text.nullish(),
						hash: text.nullish(),
					})
					.nullish(),
				remote: z
					.looseObject({ version: text.nullish(), hash: text.nullish() })
					.nullish(),
			})
			.nullish(),
		web: z
			.looseObject({
				local: z
					.looseObject({
						version: text.nullish(),
						branch: text.nullish(),
						hash: text.nullish(),
					})
					.nullish(),
				remote: z
					.looseObject({ version: text.nullish(), hash: text.nullish() })
					.nullish(),
			})
			.nullish(),
		ftl: z
			.looseObject({
				local: z
					.looseObject({
						hash: text.nullish(),
						branch: text.nullish(),
						version: text.nullish(),
						date: text.nullish(),
					})
					.nullish(),
				remote: z
					.looseObject({ version: text.nullish(), hash: text.nullish() })
					.nullish(),
			})
			.nullish(),
		docker: z
			.looseObject({ local: text.nullish(), remote: text.nullish() })
			.nullish(),
	}),
	'system.getLoad': z.looseObject({
		uptime: count.nullish(),
		memory: z
			.looseObject({
				ram: z
					.looseObject({
						total: count.nullish(),
						free: count.nullish(),
						used: count.nullish(),
						available: count.nullish(),
						'%used': count.nullish(),
					})
					.nullish(),
				swap: z
					.looseObject({
						total: count.nullish(),
						free: count.nullish(),
						used: count.nullish(),
						'%used': count.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		procs: count.nullish(),
		cpu: z
			.looseObject({
				nprocs: count.nullish(),
				'%cpu': count.nullish(),
				load: z
					.looseObject({
						raw: z.array(count).nullish(),
						percent: z.array(count).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		ftl: z
			.looseObject({ '%mem': count.nullish(), '%cpu': count.nullish() })
			.nullish(),
	}),
	'system.getHost': z.looseObject({
		nodename: text.nullish(),
		sysname: text.nullish(),
		release: text.nullish(),
		machine: text.nullish(),
		model: text.nullish(),
	}),
	'system.getTemperature': z.looseObject({
		list: z
			.array(
				z.looseObject({
					name: text.nullish(),
					path: text.nullish(),
					source: text.nullish(),
					temps: z
						.array(
							z.looseObject({
								name: text.nullish(),
								value: count.nullish(),
								sensor: text.nullish(),
								max: count.nullish(),
								crit: count.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		cpu_temp: count.nullish(),
		hot_limit: count.nullish(),
		unit: text.nullish(),
	}),
	'system.getStatus': z.looseObject({
		database: z
			.looseObject({
				gravity: count.nullish(),
				antigravity: count.nullish(),
				groups: count.nullish(),
				lists: count.nullish(),
				clients: count.nullish(),
				domains: z
					.looseObject({
						allowed: z
							.looseObject({ total: count.nullish(), enabled: count.nullish() })
							.nullish(),
						denied: z
							.looseObject({ total: count.nullish(), enabled: count.nullish() })
							.nullish(),
					})
					.nullish(),
				regex: z
					.looseObject({
						allowed: z
							.looseObject({ total: count.nullish(), enabled: count.nullish() })
							.nullish(),
						denied: z
							.looseObject({ total: count.nullish(), enabled: count.nullish() })
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		privacy_level: count.nullish(),
		query_frequency: count.nullish(),
		clients: z
			.looseObject({ total: count.nullish(), active: count.nullish() })
			.nullish(),
		pid: count.nullish(),
		uptime: count.nullish(),
		'%mem': count.nullish(),
		'%cpu': count.nullish(),
		allow_destructive: flag.nullish(),
	}),
	'system.getDatabase': z.looseObject({
		size: count.nullish(),
		atime: text.nullish(),
		mtime: text.nullish(),
		ctime: text.nullish(),
		queries: count.nullish(),
		earliest_timestamp: text.nullish(),
		queries_disk: count.nullish(),
		earliest_timestamp_disk: text.nullish(),
		sqlite_version: text.nullish(),
	}),
	'system.getMetrics': z.looseObject({
		dns: z
			.looseObject({
				cache: z
					.looseObject({
						size: count.nullish(),
						inserted: count.nullish(),
						evicted: count.nullish(),
						expired: count.nullish(),
						immortal: count.nullish(),
						content: z
							.array(
								z.looseObject({
									type: count.nullish(),
									name: text.nullish(),
									count: z
										.looseObject({
											valid: count.nullish(),
											stale: count.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				replies: map.nullish(),
			})
			.nullish(),
		dhcp: z
			.looseObject({
				ack: count.nullish(),
				decline: count.nullish(),
				discover: count.nullish(),
				inform: count.nullish(),
				nak: count.nullish(),
				offer: count.nullish(),
				release: count.nullish(),
				request: count.nullish(),
				noanswer: count.nullish(),
				bootp: count.nullish(),
				pxe: count.nullish(),
				leases: z
					.looseObject({
						allocated_4: count.nullish(),
						pruned_4: count.nullish(),
						allocated_6: count.nullish(),
						pruned_6: count.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'settings.get': map,
};
