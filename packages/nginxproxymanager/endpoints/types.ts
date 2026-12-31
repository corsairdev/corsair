import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

const LABEL = '[A-Za-z0-9_](?:[A-Za-z0-9_-]{0,61}[A-Za-z0-9_])?';
/** A name that visitors use, also with * for all names below one. */
const domain = z
	.string()
	.max(253)
	.regex(
		new RegExp(`^(?:\\*\\.)?${LABEL}(?:\\.${LABEL})*(?:\\.\\*)?$`),
		'Give a name such as app.example.org or *.example.org. Other letters are written with xn--',
	);
/** Where nginx sends a visitor. It is written into its configuration as it is. */
const target = z
	.string()
	.max(255)
	.regex(
		new RegExp(`^(?:${LABEL}(?:\\.${LABEL})*|\\[[0-9A-Fa-f:.]{2,45}\\])$`),
		'Give a name or an IP address, without http:// and without a port. IPv6 stands in [ ]',
	);
const streamTarget = z.union([
	z.ipv6(),
	z
		.string()
		.max(255)
		.regex(
			new RegExp(`^${LABEL}(?:\\.${LABEL})*$`),
			'Give a name or an IP address, without a port',
		),
]);
const elsewhere = z
	.string()
	.max(1000)
	.regex(
		new RegExp(
			`^${LABEL}(?:\\.${LABEL})*(?::\\d{1,5})?(?:/[^\\s;{}"'#\\\\$*]*)?$`,
		),
		'Give a name such as www.example.org, with a port or a path if you want, but without https://',
	);
const port = z.number().int().min(1).max(65535);
/** The rule of Nginx Proxy Manager for the path of a location: a modifier of nginx if there is one, and the path. */
const path = z
	.string()
	.max(500)
	.regex(
		/^(?!(?:=|~\*?|\^~)$)(?:(?:=|~\*?|\^~) +)?(?:"(?:[^"\\\p{Cc}]|\\[^\p{Cc}])+"|(?:[^\s\p{Cc};{}"'#\\]|\\[^\s\p{Cc}])+)$/u,
		'Give a path such as /api',
	);
const forwardPath = z
	.string()
	.max(500)
	.regex(/^\/[^\s\p{Cc};{}"'#\\$]*$/u, 'Give a path such as /v1/');
const name = z
	.string()
	.max(100)
	.regex(/^\S([^\n\r]*\S)?$/, 'Give one line, without spaces around it');
/** A rule for everybody would make the list useless. */
const address = z
	.union([z.ipv4(), z.cidrv4(), z.ipv6(), z.cidrv6()])
	.refine(
		(value) => !/\/0+$/.test(value),
		'This is every address. Leave the rule out',
	);
const rule = z
	.object({
		directive: z
			.enum(['allow', 'deny'])
			.describe('What happens to visitors from there'),
		address: address.describe('IP address or subnet, such as 192.168.1.0/24'),
	})
	.strict();
const login = z
	.string()
	.max(100)
	.regex(
		/^[^:\s\p{Cc}]([^:\p{Cc}]*[^:\s\p{Cc}])?$/u,
		'Give a name without a colon',
	);
/** The server hands it to a program, which takes a - at the start for an option. */
const password = z
	.string()
	.min(8)
	.max(200)
	.regex(/^[^-\p{Cc}][^\p{Cc}]*$/u, 'Give one line that does not begin with -');
const user = z
	.object({
		username: login.describe('Name to sign in with'),
		password: password.describe('Password, with 8 characters or more'),
	})
	.strict();
/** Text of a certificate or a key, as it stands in a .pem file. */
const pem = (kind: RegExp, words: string) =>
	z
		.string()
		.max(100_000)
		.refine((text) => kind.test(text.trim()), words);
const certificate = pem(
	/^-----BEGIN CERTIFICATE-----\s[^]+-----END CERTIFICATE-----$/,
	'Give the whole text of a certificate in PEM form',
);
const privateKey = pem(
	/^-----BEGIN (?:RSA |EC )?PRIVATE KEY-----\s[^]+-----END (?:RSA |EC )?PRIVATE KEY-----$/,
	'Give the whole text of a key in PEM form, without a passphrase',
);
const dns = z
	.object({
		provider: z
			.string()
			.regex(/^[a-z0-9_-]{1,64}$/, 'Give an id such as cloudflare')
			.describe('Id of the provider, from certificates.listDnsProviders'),
		credentials: z
			.string()
			.min(1)
			.max(10_000)
			.describe(
				'Its login, in the form that certificates.listDnsProviders shows. It is saved on your server for renewals',
			),
		propagation_seconds: z
			.number()
			.int()
			.min(0)
			.max(3600)
			.optional()
			.describe(
				'How long to wait until the record is known everywhere. Hosts with these names are offline for so long. The usual time of the provider if left out',
			),
	})
	.strict();
/** It is written into the configuration of nginx as it is. */
const link = z
	.url({ protocol: /^https?$/ })
	.max(2000)
	.regex(
		/^[^\s;{}"'#\\$]+$/,
		'Give an address without spaces, quotes, #, $ or ;',
	);

export const nginxproxymanagerEndpointInputSchemas = {
	'auditLog.list': z.strictObject({
		action: z
			.enum(['created', 'updated', 'deleted', 'enabled', 'disabled', 'renewed'])
			.optional()
			.describe('Only this kind of change'),
		object_type: z
			.enum([
				'proxy-host',
				'redirection-host',
				'dead-host',
				'stream',
				'access-list',
				'certificate',
				'user',
			])
			.optional()
			.describe('Only changes to this kind of thing'),
		user_id: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.optional()
			.describe('Only what this user did, from users.list'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Most changes to give, 50 if left out'),
	}),
	'auditLog.get': z.strictObject({
		entry_id: segment.describe('Id of the change, from auditLog.list'),
	}),
	'logs.listSources': z.strictObject({}),
	'logs.read': z
		.strictObject({
			source: z
				.enum([
					'system',
					'certificates',
					'proxy_host',
					'redirection_host',
					'not_found_host',
					'stream',
				])
				.describe(
					'system is the server itself, certificates the requests for certificates, and the others one host or stream',
				),
			host_id: z
				.number()
				.int()
				.min(1)
				.max(2147483647)
				.optional()
				.describe(
					'Id of the host or stream. The two logs of the server have none',
				),
			channel: z
				.enum(['access', 'error'])
				.optional()
				.describe(
					'access has a line for each visit, error what went wrong. access if left out. Only for hosts',
				),
			lines: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('How many of the last lines to look at, 100 if left out'),
			contains: z
				.string()
				.min(1)
				.max(200)
				.optional()
				.describe('Only lines with this text, among those'),
			level: z
				.enum(['info', 'warn', 'error', 'debug'])
				.optional()
				.describe('Only this level, for system'),
		})
		.refine(
			({ source, host_id }) =>
				['system', 'certificates'].includes(source) === (host_id === undefined),
			'Give host_id for a host or a stream, and only for these',
		),
	'accessLists.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only those with this text in the name'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most access lists to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'accessLists.create': z
		.strictObject({
			name: name.describe('Name'),
			satisfy_any: z
				.boolean()
				.describe(
					'true lets in who has a password OR comes from an allowed address. false asks for both, if there are users and rules',
				),
			pass_auth: z
				.boolean()
				.optional()
				.describe(
					'true hands the name and the password on to the app behind it. false if left out',
				),
			users: z
				.array(user)
				.max(200)
				.optional()
				.describe('Who gets in with a password'),
			rules: z
				.array(rule)
				.max(500)
				.optional()
				.describe(
					'Rules for addresses. The first one that fits counts, and who fits none is refused',
				),
		})
		.refine(
			({ users, rules }) => users?.length || rules?.length,
			'Give at least one user or rule. An empty list lets everybody in',
		),
	'accessLists.get': z.strictObject({
		list_id: segment.describe('Id of the access list'),
	}),
	'accessLists.update': z
		.strictObject({
			list_id: segment.describe('Id of the access list'),
			name: name.optional().describe('New name'),
			satisfy_any: z
				.boolean()
				.optional()
				.describe(
					'true lets in who has a password OR comes from an allowed address. false asks for both, if there are users and rules',
				),
			pass_auth: z
				.boolean()
				.optional()
				.describe(
					'true hands the name and the password on to the app behind it',
				),
		})
		.refine(
			({ list_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'accessLists.setRules': z.strictObject({
		list_id: segment.describe('Id of the access list'),
		rules: z
			.array(rule)
			.max(500)
			.describe(
				'All rules, in their order. The first one that fits counts, and who fits none is refused. An empty list takes them away, which needs at least one user',
			),
	}),
	'accessLists.saveUser': z.strictObject({
		list_id: segment.describe('Id of the access list'),
		username: login.describe('Name to sign in with'),
		password: password.describe('Password, with 8 characters or more'),
	}),
	'accessLists.removeUser': z.strictObject({
		list_id: segment.describe('Id of the access list'),
		username: login.describe('Name, as accessLists.get shows it'),
	}),
	'accessLists.delete': z.strictObject({
		list_id: segment.describe('Id of the access list'),
		name: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'Its name, as accessLists.list shows it. It is refused when it does not belong to the id',
			),
	}),
	'certificates.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only those with this text in a name'),
		expires_within_days: z
			.number()
			.int()
			.min(0)
			.max(3650)
			.optional()
			.describe('Only those that end in so many days or have ended'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most certificates to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'certificates.request': z.strictObject({
		domain_names: z
			.array(domain)
			.min(1)
			.max(100)
			.describe(
				'Names for it. Without dns they have to lead to this server on port 80. One with needs dns',
			),
		key_type: z
			.enum(['rsa', 'ecdsa'])
			.optional()
			.describe(
				'Kind of key. ecdsa is smaller, rsa also works with very old devices. rsa if left out',
			),
		dns: dns
			.optional()
			.describe(
				'Proves the names with a DNS record, in the place of a visit on port 80. The server then installs a small program for this provider from the internet',
			),
	}),
	'certificates.addCustom': z.strictObject({
		name: name.describe('Name'),
		certificate: certificate.describe('Text of the certificate'),
		certificate_key: privateKey.describe(
			'Text of its private key, without a passphrase',
		),
		intermediate_certificate: certificate
			.optional()
			.describe(
				'Text of the certificates between it and the root, if you got any',
			),
	}),
	'certificates.listDnsProviders': z.strictObject({
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only those with this text in the id or the name'),
	}),
	'certificates.get': z.strictObject({
		certificate_id: segment.describe('Id of the certificate'),
	}),
	'certificates.delete': z.strictObject({
		certificate_id: segment.describe('Id of the certificate'),
		name: z
			.string()
			.min(1)
			.max(5000)
			.describe(
				'Its name, or one of its domain names, as certificates.list shows them. It is refused when it does not belong to the id',
			),
	}),
	'certificates.renew': z.strictObject({
		certificate_id: segment.describe('Id of the certificate'),
	}),
	'certificates.replaceCustom': z.strictObject({
		certificate_id: segment.describe('Id of the certificate'),
		certificate: certificate.describe('Text of the certificate'),
		certificate_key: privateKey.describe(
			'Text of its private key, without a passphrase',
		),
		intermediate_certificate: certificate
			.optional()
			.describe(
				'Text of the certificates between it and the root, if you got any',
			),
	}),
	'proxyHosts.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Only those with this text in a name or in the server they lead to',
			),
		online: z
			.boolean()
			.optional()
			.describe(
				'false gives only those that are switched on but do not work, true only those that work',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most proxy hosts to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'proxyHosts.create': z.strictObject({
		domain_names: z
			.array(domain)
			.min(1)
			.max(100)
			.describe(
				'Names that visitors use. Their DNS records have to lead to this server',
			),
		forward_scheme: z
			.enum(['http', 'https'])
			.describe(
				'How nginx talks to your server, which is http for most apps in a home network',
			),
		forward_host: target.describe(
			'Your server: IP address, or a name that this server can find, such as the name of a container',
		),
		forward_port: port.describe('Port of your server'),
		access_list_id: z
			.number()
			.int()
			.min(1)
			.nullable()
			.describe(
				'Access list that decides who gets in, from accessLists.list. null lets EVERYBODY in who reaches this server',
			),
		certificate_id: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Certificate for HTTPS, from certificates.list. Without one, there is only http://',
			),
		ssl_forced: z
			.boolean()
			.optional()
			.describe(
				'true sends visitors of http:// to https://. It needs a certificate',
			),
		http2_support: z
			.boolean()
			.optional()
			.describe('Whether HTTP/2 is offered. It needs a certificate'),
		hsts_enabled: z
			.boolean()
			.optional()
			.describe(
				'true tells browsers to use only HTTPS for this name for two years, and they remember it. It needs ssl_forced',
			),
		hsts_subdomains: z
			.boolean()
			.optional()
			.describe(
				'The same for all names below it, also those on other servers. It needs hsts_enabled',
			),
		allow_websocket_upgrade: z
			.boolean()
			.optional()
			.describe(
				'Whether WebSockets work, which many apps need, such as Home Assistant. true if left out',
			),
		block_exploits: z
			.boolean()
			.optional()
			.describe(
				'Whether some usual attacks in addresses are blocked. true if left out',
			),
		caching_enabled: z
			.boolean()
			.optional()
			.describe(
				'true keeps copies of pictures, scripts and styles for 30 minutes and gives them to EVERYBODY who asks, also those that your app shows only after a sign-in. Refused together with an access list, which does not hold for them',
			),
		trust_forwarded_proto: z
			.boolean()
			.optional()
			.describe(
				'true believes another proxy in front of this server that says whether a visitor used HTTPS',
			),
		advanced_config: z
			.string()
			.max(10_000)
			.optional()
			.describe(
				'Extra nginx directives for this host, one on each line, each with ; at its end, in the place of the present ones. Only those for sizes, times, buffers and compression are taken, and a few such as proxy_hide_header. An empty text takes them away',
			),
	}),
	'proxyHosts.get': z.strictObject({
		host_id: segment.describe('Id of the host'),
	}),
	'proxyHosts.update': z
		.strictObject({
			host_id: segment.describe('Id of the host'),
			domain_names: z
				.array(domain)
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Names that visitors use. Their DNS records have to lead to this server. They replace the present ones',
				),
			forward_scheme: z
				.enum(['http', 'https'])
				.optional()
				.describe(
					'How nginx talks to your server, which is http for most apps in a home network',
				),
			forward_host: target
				.optional()
				.describe(
					'Your server: IP address, or a name that this server can find, such as the name of a container',
				),
			forward_port: port.optional().describe('Port of your server'),
			access_list_id: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Access list that decides who gets in, from accessLists.list. null takes it away and lets EVERYBODY in',
				),
			certificate_id: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Certificate for HTTPS, from certificates.list. null takes it away, and HTTPS with it',
				),
			ssl_forced: z
				.boolean()
				.optional()
				.describe(
					'true sends visitors of http:// to https://. It needs a certificate',
				),
			http2_support: z
				.boolean()
				.optional()
				.describe('Whether HTTP/2 is offered. It needs a certificate'),
			hsts_enabled: z
				.boolean()
				.optional()
				.describe(
					'true tells browsers to use only HTTPS for this name for two years, and they remember it. It needs ssl_forced',
				),
			hsts_subdomains: z
				.boolean()
				.optional()
				.describe(
					'The same for all names below it, also those on other servers. It needs hsts_enabled',
				),
			allow_websocket_upgrade: z
				.boolean()
				.optional()
				.describe(
					'Whether WebSockets work, which many apps need, such as Home Assistant',
				),
			block_exploits: z
				.boolean()
				.optional()
				.describe('Whether some usual attacks in addresses are blocked'),
			caching_enabled: z
				.boolean()
				.optional()
				.describe(
					'true keeps copies of pictures, scripts and styles for 30 minutes and gives them to EVERYBODY who asks, also those that your app shows only after a sign-in. Refused together with an access list, which does not hold for them',
				),
			trust_forwarded_proto: z
				.boolean()
				.optional()
				.describe(
					'true believes another proxy in front of this server that says whether a visitor used HTTPS',
				),
			advanced_config: z
				.string()
				.max(10_000)
				.optional()
				.describe(
					'Extra nginx directives for this host, one on each line, each with ; at its end, in the place of the present ones. Only those for sizes, times, buffers and compression are taken, and a few such as proxy_hide_header. An empty text takes them away',
				),
		})
		.refine(
			({ host_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'proxyHosts.saveLocation': z
		.strictObject({
			host_id: segment.describe('Id of the host'),
			path: path.describe(
				'The path. Everything below it goes there too. = /path is this one alone, ~ begins a regular expression, and / is all that has no rule of its own',
			),
			forward_scheme: z
				.enum(['http', 'https'])
				.optional()
				.describe(
					'How nginx talks to your server, which is http for most apps in a home network. A new path needs it',
				),
			forward_host: target
				.optional()
				.describe(
					'Your server: IP address, or a name that this server can find, such as the name of a container. A new path needs it',
				),
			forward_port: port
				.optional()
				.describe('Port of your server. A new path needs it'),
			forward_path: forwardPath
				.nullable()
				.optional()
				.describe(
					'Path on your server that takes the place of this one. null keeps the path as it is',
				),
			access_list_id: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Access list that decides who gets in, from accessLists.list. It holds for this path in the place of that of the host. null goes back to that of the host, and lets EVERYBODY in when the host has none',
				),
		})
		.refine(
			({ host_id: _0, path: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'proxyHosts.deleteLocation': z.strictObject({
		host_id: segment.describe('Id of the host'),
		everybody: z
			.literal(true)
			.optional()
			.describe(
				'true says that everybody may get to this path afterwards. Needed when it has an access list and the rest of the host has none',
			),
		path: path.describe(
			'The path, letter by letter as proxyHosts.get shows it',
		),
	}),
	'proxyHosts.delete': z.strictObject({
		host_id: segment.describe('Id of the host'),
		domain_name: z
			.string()
			.min(1)
			.max(253)
			.describe(
				'One of its names, as the list shows it. It is refused when it does not belong to the id',
			),
	}),
	'proxyHosts.enable': z.strictObject({
		host_id: segment.describe('Id of the host'),
		domain_name: z
			.string()
			.min(1)
			.max(253)
			.describe(
				'One of its names, as the list shows it. It is refused when it does not belong to the id',
			),
		everybody: z
			.literal(true)
			.optional()
			.describe(
				'true says that everybody who reaches this server may get in. Needed when the host, or a part of it, has no access list, or one that lets everybody in',
			),
	}),
	'proxyHosts.disable': z.strictObject({
		host_id: segment.describe('Id of the host'),
		domain_name: z
			.string()
			.min(1)
			.max(253)
			.describe(
				'One of its names, as the list shows it. It is refused when it does not belong to the id',
			),
	}),
	'redirectionHosts.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Only those with this text in a name or in the place they lead to',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most redirections to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'redirectionHosts.create': z.strictObject({
		domain_names: z
			.array(domain)
			.min(1)
			.max(100)
			.describe(
				'Names that visitors use. Their DNS records have to lead to this server',
			),
		forward_scheme: z
			.enum(['auto', 'http', 'https'])
			.describe('auto keeps the one that the visitor used'),
		forward_domain_name: elsewhere.describe(
			'Where to send them, such as www.example.org',
		),
		forward_http_code: z
			.union([
				z.literal(301),
				z.literal(302),
				z.literal(303),
				z.literal(307),
				z.literal(308),
			])
			.describe(
				'301 and 308 are for good, and browsers remember them. 302, 303 and 307 are for now',
			),
		preserve_path: z
			.boolean()
			.describe('true keeps the path, so /a leads to /a there'),
		certificate_id: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Certificate for HTTPS, from certificates.list. Without one, only http:// is answered',
			),
		ssl_forced: z
			.boolean()
			.optional()
			.describe(
				'true sends visitors of http:// to https://. It needs a certificate',
			),
		http2_support: z
			.boolean()
			.optional()
			.describe('Whether HTTP/2 is offered. It needs a certificate'),
		hsts_enabled: z
			.boolean()
			.optional()
			.describe(
				'true tells browsers to use only HTTPS for this name for two years, and they remember it. It needs ssl_forced',
			),
		hsts_subdomains: z
			.boolean()
			.optional()
			.describe(
				'The same for all names below it, also those on other servers. It needs hsts_enabled',
			),
		block_exploits: z
			.boolean()
			.optional()
			.describe('Whether some usual attacks in addresses are blocked'),
	}),
	'redirectionHosts.get': z.strictObject({
		host_id: segment.describe('Id of the host'),
	}),
	'redirectionHosts.update': z
		.strictObject({
			host_id: segment.describe('Id of the host'),
			domain_names: z
				.array(domain)
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Names that visitors use. Their DNS records have to lead to this server. They replace the present ones',
				),
			forward_scheme: z
				.enum(['auto', 'http', 'https'])
				.optional()
				.describe('auto keeps the one that the visitor used'),
			forward_domain_name: elsewhere
				.optional()
				.describe('Where to send them, such as www.example.org'),
			forward_http_code: z
				.union([
					z.literal(301),
					z.literal(302),
					z.literal(303),
					z.literal(307),
					z.literal(308),
				])
				.optional()
				.describe(
					'301 and 308 are for good, and browsers remember them. 302, 303 and 307 are for now',
				),
			preserve_path: z
				.boolean()
				.optional()
				.describe('true keeps the path, so /a leads to /a there'),
			certificate_id: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Certificate for HTTPS, from certificates.list. null takes it away, and HTTPS with it',
				),
			ssl_forced: z
				.boolean()
				.optional()
				.describe(
					'true sends visitors of http:// to https://. It needs a certificate',
				),
			http2_support: z
				.boolean()
				.optional()
				.describe('Whether HTTP/2 is offered. It needs a certificate'),
			hsts_enabled: z
				.boolean()
				.optional()
				.describe(
					'true tells browsers to use only HTTPS for this name for two years, and they remember it. It needs ssl_forced',
				),
			hsts_subdomains: z
				.boolean()
				.optional()
				.describe(
					'The same for all names below it, also those on other servers. It needs hsts_enabled',
				),
			block_exploits: z
				.boolean()
				.optional()
				.describe('Whether some usual attacks in addresses are blocked'),
		})
		.refine(
			({ host_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'redirectionHosts.delete': z.strictObject({
		host_id: segment.describe('Id of the host'),
		domain_name: z
			.string()
			.min(1)
			.max(253)
			.describe(
				'One of its names, as the list shows it. It is refused when it does not belong to the id',
			),
	}),
	'redirectionHosts.enable': z.strictObject({
		host_id: segment.describe('Id of the host'),
		domain_name: z
			.string()
			.min(1)
			.max(253)
			.describe(
				'One of its names, as the list shows it. It is refused when it does not belong to the id',
			),
	}),
	'redirectionHosts.disable': z.strictObject({
		host_id: segment.describe('Id of the host'),
		domain_name: z
			.string()
			.min(1)
			.max(253)
			.describe(
				'One of its names, as the list shows it. It is refused when it does not belong to the id',
			),
	}),
	'notFoundHosts.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only those with this text in a name'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most 404 hosts to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'notFoundHosts.create': z.strictObject({
		domain_names: z
			.array(domain)
			.min(1)
			.max(100)
			.describe(
				'Names that visitors use. Their DNS records have to lead to this server',
			),
		certificate_id: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Certificate for HTTPS, from certificates.list. Without one, only http:// is answered',
			),
		ssl_forced: z
			.boolean()
			.optional()
			.describe(
				'true sends visitors of http:// to https://. It needs a certificate',
			),
		http2_support: z
			.boolean()
			.optional()
			.describe('Whether HTTP/2 is offered. It needs a certificate'),
		hsts_enabled: z
			.boolean()
			.optional()
			.describe(
				'true tells browsers to use only HTTPS for this name for two years, and they remember it. It needs ssl_forced',
			),
		hsts_subdomains: z
			.boolean()
			.optional()
			.describe(
				'The same for all names below it, also those on other servers. It needs hsts_enabled',
			),
	}),
	'notFoundHosts.get': z.strictObject({
		host_id: segment.describe('Id of the host'),
	}),
	'notFoundHosts.update': z
		.strictObject({
			host_id: segment.describe('Id of the host'),
			domain_names: z
				.array(domain)
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Names that visitors use. Their DNS records have to lead to this server. They replace the present ones',
				),
			certificate_id: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Certificate for HTTPS, from certificates.list. null takes it away, and HTTPS with it',
				),
			ssl_forced: z
				.boolean()
				.optional()
				.describe(
					'true sends visitors of http:// to https://. It needs a certificate',
				),
			http2_support: z
				.boolean()
				.optional()
				.describe('Whether HTTP/2 is offered. It needs a certificate'),
			hsts_enabled: z
				.boolean()
				.optional()
				.describe(
					'true tells browsers to use only HTTPS for this name for two years, and they remember it. It needs ssl_forced',
				),
			hsts_subdomains: z
				.boolean()
				.optional()
				.describe(
					'The same for all names below it, also those on other servers. It needs hsts_enabled',
				),
		})
		.refine(
			({ host_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'notFoundHosts.delete': z.strictObject({
		host_id: segment.describe('Id of the host'),
		domain_name: z
			.string()
			.min(1)
			.max(253)
			.describe(
				'One of its names, as the list shows it. It is refused when it does not belong to the id',
			),
	}),
	'notFoundHosts.enable': z.strictObject({
		host_id: segment.describe('Id of the host'),
		domain_name: z
			.string()
			.min(1)
			.max(253)
			.describe(
				'One of its names, as the list shows it. It is refused when it does not belong to the id',
			),
	}),
	'notFoundHosts.disable': z.strictObject({
		host_id: segment.describe('Id of the host'),
		domain_name: z
			.string()
			.min(1)
			.max(253)
			.describe(
				'One of its names, as the list shows it. It is refused when it does not belong to the id',
			),
	}),
	'streams.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Only those with this text in a port or in the server they lead to',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most streams to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'streams.create': z.strictObject({
		incoming_port: port.describe(
			'Port to open on this server. 80, 81, 443 and 3000 are its own for TCP',
		),
		forwarding_host: streamTarget.describe(
			'Server to send it to: IP address, or a name that this server can find',
		),
		forwarding_port: port.describe('Port of that server'),
		tcp_forwarding: z.boolean().describe('Whether TCP goes through'),
		udp_forwarding: z.boolean().describe('Whether UDP goes through'),
		certificate_id: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Certificate for HTTPS, from certificates.list. nginx then speaks TLS on this port. For TCP only',
			),
	}),
	'streams.get': z.strictObject({
		stream_id: segment.describe('Id of the stream'),
	}),
	'streams.update': z
		.strictObject({
			stream_id: segment.describe('Id of the stream'),
			incoming_port: port
				.optional()
				.describe(
					'Port to open on this server. 80, 81, 443 and 3000 are its own for TCP',
				),
			forwarding_host: streamTarget
				.optional()
				.describe(
					'Server to send it to: IP address, or a name that this server can find',
				),
			forwarding_port: port.optional().describe('Port of that server'),
			tcp_forwarding: z
				.boolean()
				.optional()
				.describe('Whether TCP goes through'),
			udp_forwarding: z
				.boolean()
				.optional()
				.describe('Whether UDP goes through'),
			certificate_id: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Certificate for HTTPS, from certificates.list. null takes it away, and TLS with it',
				),
		})
		.refine(
			({ stream_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'streams.delete': z.strictObject({
		stream_id: segment.describe('Id of the stream'),
		incoming_port: port.describe(
			'Its port, as streams.list shows it. It is refused when it does not belong to the id',
		),
	}),
	'streams.enable': z.strictObject({
		stream_id: segment.describe('Id of the stream'),
		incoming_port: port.describe(
			'Its port, as streams.list shows it. It is refused when it does not belong to the id',
		),
	}),
	'streams.disable': z.strictObject({
		stream_id: segment.describe('Id of the stream'),
		incoming_port: port.describe(
			'Its port, as streams.list shows it. It is refused when it does not belong to the id',
		),
	}),
	'server.getCounts': z.strictObject({}),
	'server.getVersion': z.strictObject({}),
	'users.list': z.strictObject({
		contains: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only those with this text in the name or the email'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most users to give, 100 if left out'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many to skip'),
	}),
	'users.get': z.strictObject({ user_id: segment.describe('Id of the user') }),
	'users.update': z
		.strictObject({
			user_id: segment.describe('Id of the user'),
			name: name.optional().describe('New full name'),
			nickname: name.optional().describe('New short name'),
			email: z
				.email()
				.optional()
				.describe('New email, which is also the name to sign in with'),
			admin: z
				.boolean()
				.optional()
				.describe(
					'true lets the user change EVERYTHING, also users. false goes by the permissions',
				),
			is_disabled: z
				.boolean()
				.optional()
				.describe('true shuts the user out at once'),
		})
		.refine(
			({ user_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'users.delete': z.strictObject({
		user_id: segment.describe('Id of the user'),
		email: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'Email of the user, as users.list shows it. It is refused when it does not belong to the id',
			),
	}),
	'users.setPermissions': z
		.strictObject({
			user_id: segment.describe('Id of the user'),
			visibility: z
				.enum(['user', 'all'])
				.optional()
				.describe(
					'user shows only what the user has made, and proxy_host_ids. all shows what everybody has made',
				),
			proxy_hosts: z
				.enum(['hidden', 'view', 'manage'])
				.optional()
				.describe(
					'What the user may do with proxy hosts. hidden shows nothing',
				),
			redirection_hosts: z
				.enum(['hidden', 'view', 'manage'])
				.optional()
				.describe(
					'What the user may do with redirections. hidden shows nothing',
				),
			dead_hosts: z
				.enum(['hidden', 'view', 'manage'])
				.optional()
				.describe('What the user may do with 404 hosts. hidden shows nothing'),
			streams: z
				.enum(['hidden', 'view', 'manage'])
				.optional()
				.describe('What the user may do with streams. hidden shows nothing'),
			access_lists: z
				.enum(['hidden', 'view', 'manage'])
				.optional()
				.describe(
					'What the user may do with access lists. hidden shows nothing',
				),
			certificates: z
				.enum(['hidden', 'view', 'manage'])
				.optional()
				.describe(
					'What the user may do with certificates. hidden shows nothing',
				),
			proxy_host_ids: z
				.array(z.number().int().min(1))
				.min(0)
				.max(1000)
				.optional()
				.describe(
					'Proxy hosts of others that the user may see too, or change with proxy_hosts manage. They replace the present ones, and only count with visibility user',
				),
		})
		.refine(
			({ user_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'defaultSite.get': z.strictObject({}),
	'defaultSite.set': z
		.strictObject({
			page: z
				.enum(['congratulations', '404', '444', 'redirect', 'html'])
				.describe(
					'congratulations is the usual page of Nginx Proxy Manager, 404 says not found, 444 closes the connection without an answer, redirect sends visitors to redirect_url, html shows html',
				),
			redirect_url: link
				.optional()
				.describe('Where to send visitors, for redirect'),
			html: z
				.string()
				.min(1)
				.max(200_000)
				.optional()
				.describe('The page, for html. It takes the place of the present one'),
		})
		.refine(
			({ page, redirect_url, html }) =>
				(page === 'redirect') === (redirect_url !== undefined) &&
				(page === 'html') === (html !== undefined),
			'Give redirect_url with redirect, html with html, and neither of them with another page',
		),
	'account.get': z.strictObject({}),
};

export const nginxproxymanagerEndpointOutputSchemas = {
	'auditLog.list': z.looseObject({
		changes: z.array(
			z.looseObject({
				entry_id: count.nullish(),
				at: text.nullish(),
				action: text.nullish(),
				object_type: text.nullish(),
				object_id: count.nullish(),
				object: text.nullish(),
				user_id: count.nullish(),
				user: text.nullish(),
			}),
		),
	}),
	'auditLog.get': z.looseObject({
		entry_id: count.nullish(),
		at: text.nullish(),
		action: text.nullish(),
		object_type: text.nullish(),
		object_id: count.nullish(),
		object: text.nullish(),
		user_id: count.nullish(),
		user: text.nullish(),
		values: z
			.looseObject({
				domain_names: z.array(text).nullish(),
				forward_scheme: text.nullish(),
				forward_host: text.nullish(),
				forward_port: count.nullish(),
				allow_websocket_upgrade: flag.nullish(),
				block_exploits: flag.nullish(),
				caching_enabled: flag.nullish(),
				trust_forwarded_proto: flag.nullish(),
				ssl_forced: flag.nullish(),
				http2_support: flag.nullish(),
				hsts_enabled: flag.nullish(),
				hsts_subdomains: flag.nullish(),
				locations: z
					.array(
						z.looseObject({
							path: text.nullish(),
							forward_scheme: text.nullish(),
							forward_host: text.nullish(),
							forward_port: count.nullish(),
						}),
					)
					.nullish(),
				advanced_config: text.nullish(),
				owner_id: count.nullish(),
				owner: text.nullish(),
				created_on: text.nullish(),
				modified_on: text.nullish(),
				name: text.nullish(),
				nickname: text.nullish(),
				email: text.nullish(),
				admin: flag.nullish(),
				is_disabled: flag.nullish(),
				permissions: z
					.looseObject({
						visibility: text.nullish(),
						proxy_hosts: text.nullish(),
						redirection_hosts: text.nullish(),
						dead_hosts: text.nullish(),
						streams: text.nullish(),
						access_lists: text.nullish(),
						certificates: text.nullish(),
					})
					.nullish(),
				satisfy_any: flag.nullish(),
				pass_auth: flag.nullish(),
				users: z.array(text).nullish(),
				rules: z
					.array(
						z.looseObject({
							directive: text.nullish(),
							address: text.nullish(),
						}),
					)
					.nullish(),
				incoming_port: count.nullish(),
				forwarding_host: text.nullish(),
				forwarding_port: count.nullish(),
				tcp_forwarding: flag.nullish(),
				udp_forwarding: flag.nullish(),
				certificate_id: count.nullish(),
				forward_domain_name: text.nullish(),
				forward_http_code: count.nullish(),
				preserve_path: flag.nullish(),
				from: text.nullish(),
				expires_on: text.nullish(),
				dns_provider: text.nullish(),
				access_list_id: count.nullish(),
			})
			.nullish(),
	}),
	'logs.listSources': z.looseObject({
		sources: z.array(
			z.looseObject({
				source: text.nullish(),
				host_id: count.nullish(),
				name: text.nullish(),
			}),
		),
	}),
	'logs.read': z.looseObject({
		lines: z.array(text).nullish(),
		exists: flag.nullish(),
	}),
	'accessLists.list': z.looseObject({
		total: count.nullish(),
		access_lists: z.array(
			z.looseObject({
				list_id: count.nullish(),
				name: text.nullish(),
				satisfy_any: flag.nullish(),
				pass_auth: flag.nullish(),
				owner_id: count.nullish(),
				owner: text.nullish(),
				created_on: text.nullish(),
				modified_on: text.nullish(),
				users: count.nullish(),
				rules: count.nullish(),
				proxy_hosts: count.nullish(),
			}),
		),
	}),
	'accessLists.create': z.looseObject({
		list_id: count,
		name: text.nullish(),
		satisfy_any: flag.nullish(),
		pass_auth: flag.nullish(),
		users: z.array(text).nullish(),
		rules: z
			.array(
				z.looseObject({ directive: text.nullish(), address: text.nullish() }),
			)
			.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
	}),
	'accessLists.get': z.looseObject({
		list_id: count.nullish(),
		name: text.nullish(),
		satisfy_any: flag.nullish(),
		pass_auth: flag.nullish(),
		users: z.array(text).nullish(),
		rules: z
			.array(
				z.looseObject({ directive: text.nullish(), address: text.nullish() }),
			)
			.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		proxy_hosts: z
			.array(
				z.looseObject({
					host_id: count.nullish(),
					domain_names: z.array(text).nullish(),
				}),
			)
			.nullish(),
		hidden_proxy_hosts: count.nullish(),
	}),
	'accessLists.update': z.looseObject({
		list_id: count.nullish(),
		name: text.nullish(),
		satisfy_any: flag.nullish(),
		pass_auth: flag.nullish(),
		users: z.array(text).nullish(),
		rules: z
			.array(
				z.looseObject({ directive: text.nullish(), address: text.nullish() }),
			)
			.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'accessLists.setRules': z.looseObject({
		list_id: count.nullish(),
		name: text.nullish(),
		satisfy_any: flag.nullish(),
		pass_auth: flag.nullish(),
		users: z.array(text).nullish(),
		rules: z
			.array(
				z.looseObject({ directive: text.nullish(), address: text.nullish() }),
			)
			.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'accessLists.saveUser': z.looseObject({
		list_id: count.nullish(),
		username: text,
		added: flag.nullish(),
	}),
	'accessLists.removeUser': z.looseObject({
		list_id: count.nullish(),
		name: text.nullish(),
		satisfy_any: flag.nullish(),
		pass_auth: flag.nullish(),
		users: z.array(text).nullish(),
		rules: z.array(open).nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'accessLists.delete': z.null(),
	'certificates.list': z.looseObject({
		total: count.nullish(),
		certificates: z.array(
			z.looseObject({
				certificate_id: count.nullish(),
				name: text.nullish(),
				from: text.nullish(),
				domain_names: z.array(text).nullish(),
				expires_on: text.nullish(),
				in_use: flag.nullish(),
				owner_id: count.nullish(),
				owner: text.nullish(),
				created_on: text.nullish(),
				modified_on: text.nullish(),
			}),
		),
	}),
	'certificates.request': z.looseObject({
		certificate_id: count,
		name: text.nullish(),
		from: text.nullish(),
		domain_names: z.array(text).nullish(),
		expires_on: text.nullish(),
		in_use: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		dns_provider: text.nullish(),
	}),
	'certificates.addCustom': z.looseObject({
		certificate_id: count,
		name: text.nullish(),
		from: text.nullish(),
		domain_names: z.array(text).nullish(),
		expires_on: text.nullish(),
		in_use: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		covers: z.array(text).nullish(),
	}),
	'certificates.listDnsProviders': z.looseObject({
		providers: z.array(
			z.looseObject({
				provider: text.nullish(),
				name: text.nullish(),
				credentials: text.nullish(),
			}),
		),
	}),
	'certificates.get': z.looseObject({
		certificate_id: count.nullish(),
		name: text.nullish(),
		from: text.nullish(),
		domain_names: z.array(text).nullish(),
		expires_on: text.nullish(),
		in_use: flag.nullish(),
		proxy_hosts: z
			.array(
				z.looseObject({
					host_id: count.nullish(),
					domain_names: z.array(text).nullish(),
				}),
			)
			.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
	}),
	'certificates.delete': z.null(),
	'certificates.renew': z.looseObject({
		certificate_id: count.nullish(),
		name: text.nullish(),
		from: text.nullish(),
		domain_names: z.array(text).nullish(),
		expires_on: text.nullish(),
		in_use: flag.nullish(),
		proxy_hosts: z
			.array(
				z.looseObject({
					host_id: count.nullish(),
					domain_names: z.array(text).nullish(),
				}),
			)
			.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
		dns_provider: text.nullish(),
	}),
	'certificates.replaceCustom': z.looseObject({
		certificate_id: count.nullish(),
		name: text.nullish(),
		from: text.nullish(),
		domain_names: z.array(text).nullish(),
		expires_on: text.nullish(),
		in_use: flag.nullish(),
		proxy_hosts: z
			.array(
				z.looseObject({
					host_id: count.nullish(),
					domain_names: z.array(text).nullish(),
				}),
			)
			.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		covers: z.array(text).nullish(),
		uncovered_names: z.array(text).nullish(),
		changed: flag,
	}),
	'proxyHosts.list': z.looseObject({
		total: count.nullish(),
		hosts: z.array(
			z.looseObject({
				host_id: count.nullish(),
				domain_names: z.array(text).nullish(),
				enabled: flag.nullish(),
				online: flag.nullish(),
				forward_scheme: text.nullish(),
				forward_host: text.nullish(),
				forward_port: count.nullish(),
				allow_websocket_upgrade: flag.nullish(),
				block_exploits: flag.nullish(),
				caching_enabled: flag.nullish(),
				trust_forwarded_proto: flag.nullish(),
				ssl_forced: flag.nullish(),
				http2_support: flag.nullish(),
				hsts_enabled: flag.nullish(),
				hsts_subdomains: flag.nullish(),
				owner: text.nullish(),
				locations: z.array(text).nullish(),
				has_advanced_config: flag.nullish(),
				access_list_id: count.nullish(),
				access_list: text.nullish(),
			}),
		),
	}),
	'proxyHosts.create': z.looseObject({
		host_id: count,
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		forward_scheme: text.nullish(),
		forward_host: text.nullish(),
		forward_port: count.nullish(),
		access_list_id: count.nullish(),
		access_list: text.nullish(),
		allow_websocket_upgrade: flag.nullish(),
		block_exploits: flag.nullish(),
		caching_enabled: flag.nullish(),
		trust_forwarded_proto: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		locations: z.array(open).nullish(),
		advanced_config: text.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		access_list_open_paths: z.array(text).nullish(),
	}),
	'proxyHosts.get': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		forward_scheme: text.nullish(),
		forward_host: text.nullish(),
		forward_port: count.nullish(),
		access_list_id: count.nullish(),
		access_list: text.nullish(),
		access_list_skipped: flag.nullish(),
		allow_websocket_upgrade: flag.nullish(),
		block_exploits: flag.nullish(),
		caching_enabled: flag.nullish(),
		trust_forwarded_proto: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		locations: z.array(open).nullish(),
		advanced_config: text.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		access_list_open_paths: z.array(text).nullish(),
	}),
	'proxyHosts.update': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		forward_scheme: text.nullish(),
		forward_host: text.nullish(),
		forward_port: count.nullish(),
		allow_websocket_upgrade: flag.nullish(),
		block_exploits: flag.nullish(),
		caching_enabled: flag.nullish(),
		trust_forwarded_proto: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		locations: z
			.array(
				z.looseObject({
					path: text.nullish(),
					forward_scheme: text.nullish(),
					forward_host: text.nullish(),
					forward_port: count.nullish(),
				}),
			)
			.nullish(),
		advanced_config: text.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
		certificate_id: count.nullish(),
		certificate: z
			.looseObject({
				certificate_id: count.nullish(),
				name: text.nullish(),
				expires_on: text.nullish(),
				from: text.nullish(),
			})
			.nullish(),
		uncovered_names: z.array(text).nullish(),
		access_list_id: count.nullish(),
		access_list: text.nullish(),
		access_list_open_paths: z.array(text).nullish(),
		access_list_skipped: flag.nullish(),
	}),
	'proxyHosts.saveLocation': z.looseObject({
		host_id: count.nullish(),
		changed: flag,
		locations: z
			.array(
				z.looseObject({
					path: text.nullish(),
					forward_scheme: text.nullish(),
					forward_host: text.nullish(),
					forward_port: count.nullish(),
					forward_path: text.nullish(),
					access_list_id: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'proxyHosts.deleteLocation': z.looseObject({
		host_id: count.nullish(),
		changed: flag,
		locations: z
			.array(
				z.looseObject({
					path: text.nullish(),
					forward_scheme: text.nullish(),
					forward_host: text.nullish(),
					forward_port: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'proxyHosts.delete': z.null(),
	'proxyHosts.enable': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		forward_scheme: text.nullish(),
		forward_host: text.nullish(),
		forward_port: count.nullish(),
		allow_websocket_upgrade: flag.nullish(),
		block_exploits: flag.nullish(),
		caching_enabled: flag.nullish(),
		trust_forwarded_proto: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		locations: z
			.array(
				z.looseObject({
					path: text.nullish(),
					forward_scheme: text.nullish(),
					forward_host: text.nullish(),
					forward_port: count.nullish(),
				}),
			)
			.nullish(),
		advanced_config: text.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
		access_list_open_paths: z.array(text).nullish(),
	}),
	'proxyHosts.disable': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		forward_scheme: text.nullish(),
		forward_host: text.nullish(),
		forward_port: count.nullish(),
		allow_websocket_upgrade: flag.nullish(),
		block_exploits: flag.nullish(),
		caching_enabled: flag.nullish(),
		trust_forwarded_proto: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		locations: z
			.array(
				z.looseObject({
					path: text.nullish(),
					forward_scheme: text.nullish(),
					forward_host: text.nullish(),
					forward_port: count.nullish(),
				}),
			)
			.nullish(),
		advanced_config: text.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
		access_list_open_paths: z.array(text).nullish(),
	}),
	'redirectionHosts.list': z.looseObject({
		total: count.nullish(),
		hosts: z.array(
			z.looseObject({
				host_id: count.nullish(),
				domain_names: z.array(text).nullish(),
				enabled: flag.nullish(),
				online: flag.nullish(),
				forward_scheme: text.nullish(),
				forward_domain_name: text.nullish(),
				forward_http_code: count.nullish(),
				preserve_path: flag.nullish(),
				block_exploits: flag.nullish(),
				ssl_forced: flag.nullish(),
				http2_support: flag.nullish(),
				hsts_enabled: flag.nullish(),
				hsts_subdomains: flag.nullish(),
				owner: text.nullish(),
			}),
		),
	}),
	'redirectionHosts.create': z.looseObject({
		host_id: count,
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		forward_scheme: text.nullish(),
		forward_domain_name: text.nullish(),
		forward_http_code: count.nullish(),
		preserve_path: flag.nullish(),
		block_exploits: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		certificate_id: count.nullish(),
		certificate: z
			.looseObject({
				certificate_id: count.nullish(),
				name: text.nullish(),
				expires_on: text.nullish(),
				from: text.nullish(),
			})
			.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
	}),
	'redirectionHosts.get': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		forward_scheme: text.nullish(),
		forward_domain_name: text.nullish(),
		forward_http_code: count.nullish(),
		preserve_path: flag.nullish(),
		block_exploits: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
	}),
	'redirectionHosts.update': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		forward_scheme: text.nullish(),
		forward_domain_name: text.nullish(),
		forward_http_code: count.nullish(),
		preserve_path: flag.nullish(),
		block_exploits: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'redirectionHosts.delete': z.null(),
	'redirectionHosts.enable': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		forward_scheme: text.nullish(),
		forward_domain_name: text.nullish(),
		forward_http_code: count.nullish(),
		preserve_path: flag.nullish(),
		block_exploits: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'redirectionHosts.disable': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		forward_scheme: text.nullish(),
		forward_domain_name: text.nullish(),
		forward_http_code: count.nullish(),
		preserve_path: flag.nullish(),
		block_exploits: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'notFoundHosts.list': z.looseObject({
		total: count.nullish(),
		hosts: z.array(
			z.looseObject({
				host_id: count.nullish(),
				domain_names: z.array(text).nullish(),
				enabled: flag.nullish(),
				online: flag.nullish(),
				ssl_forced: flag.nullish(),
				http2_support: flag.nullish(),
				hsts_enabled: flag.nullish(),
				hsts_subdomains: flag.nullish(),
				owner: text.nullish(),
			}),
		),
	}),
	'notFoundHosts.create': z.looseObject({
		host_id: count,
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		certificate_id: count.nullish(),
		certificate: z
			.looseObject({
				certificate_id: count.nullish(),
				name: text.nullish(),
				expires_on: text.nullish(),
				from: text.nullish(),
			})
			.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
	}),
	'notFoundHosts.get': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
	}),
	'notFoundHosts.update': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'notFoundHosts.delete': z.null(),
	'notFoundHosts.enable': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'notFoundHosts.disable': z.looseObject({
		host_id: count.nullish(),
		domain_names: z.array(text).nullish(),
		enabled: flag.nullish(),
		ssl_forced: flag.nullish(),
		http2_support: flag.nullish(),
		hsts_enabled: flag.nullish(),
		hsts_subdomains: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'streams.list': z.looseObject({
		total: count.nullish(),
		streams: z.array(
			z.looseObject({
				stream_id: count.nullish(),
				enabled: flag.nullish(),
				online: flag.nullish(),
				incoming_port: count.nullish(),
				forwarding_host: text.nullish(),
				forwarding_port: count.nullish(),
				tcp_forwarding: flag.nullish(),
				udp_forwarding: flag.nullish(),
				owner: text.nullish(),
			}),
		),
	}),
	'streams.create': z.looseObject({
		stream_id: count,
		enabled: flag.nullish(),
		online: flag.nullish(),
		incoming_port: count.nullish(),
		forwarding_host: text.nullish(),
		forwarding_port: count.nullish(),
		tcp_forwarding: flag.nullish(),
		udp_forwarding: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
	}),
	'streams.get': z.looseObject({
		stream_id: count.nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		incoming_port: count.nullish(),
		forwarding_host: text.nullish(),
		forwarding_port: count.nullish(),
		tcp_forwarding: flag.nullish(),
		udp_forwarding: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
	}),
	'streams.update': z.looseObject({
		stream_id: count.nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		incoming_port: count.nullish(),
		forwarding_host: text.nullish(),
		forwarding_port: count.nullish(),
		tcp_forwarding: flag.nullish(),
		udp_forwarding: flag.nullish(),
		certificate_id: count.nullish(),
		certificate: z
			.looseObject({
				certificate_id: count.nullish(),
				name: text.nullish(),
				expires_on: text.nullish(),
				from: text.nullish(),
			})
			.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'streams.delete': z.null(),
	'streams.enable': z.looseObject({
		stream_id: count.nullish(),
		enabled: flag.nullish(),
		online: flag.nullish(),
		incoming_port: count.nullish(),
		forwarding_host: text.nullish(),
		forwarding_port: count.nullish(),
		tcp_forwarding: flag.nullish(),
		udp_forwarding: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'streams.disable': z.looseObject({
		stream_id: count.nullish(),
		enabled: flag.nullish(),
		incoming_port: count.nullish(),
		forwarding_host: text.nullish(),
		forwarding_port: count.nullish(),
		tcp_forwarding: flag.nullish(),
		udp_forwarding: flag.nullish(),
		owner_id: count.nullish(),
		owner: text.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'server.getCounts': z.looseObject({
		proxy_hosts: count.nullish(),
		redirection_hosts: count.nullish(),
		streams: count.nullish(),
		not_found_hosts: count.nullish(),
	}),
	'server.getVersion': z.looseObject({
		version: text.nullish(),
		latest_version: text.nullish(),
		update_available: flag.nullish(),
	}),
	'users.list': z.looseObject({
		total: count.nullish(),
		users: z.array(
			z.looseObject({
				user_id: count.nullish(),
				name: text.nullish(),
				nickname: text.nullish(),
				email: text.nullish(),
				admin: flag.nullish(),
				is_disabled: flag.nullish(),
				permissions: z
					.looseObject({
						visibility: text.nullish(),
						proxy_hosts: text.nullish(),
						redirection_hosts: text.nullish(),
						dead_hosts: text.nullish(),
						streams: text.nullish(),
						access_lists: text.nullish(),
						certificates: text.nullish(),
					})
					.nullish(),
				created_on: text.nullish(),
				modified_on: text.nullish(),
			}),
		),
	}),
	'users.get': z.looseObject({
		user_id: count.nullish(),
		name: text.nullish(),
		nickname: text.nullish(),
		email: text.nullish(),
		admin: flag.nullish(),
		is_disabled: flag.nullish(),
		permissions: z
			.looseObject({
				visibility: text.nullish(),
				proxy_hosts: text.nullish(),
				redirection_hosts: text.nullish(),
				dead_hosts: text.nullish(),
				streams: text.nullish(),
				access_lists: text.nullish(),
				certificates: text.nullish(),
			})
			.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		two_factor: flag.nullish(),
	}),
	'users.update': z.looseObject({
		user_id: count.nullish(),
		name: text.nullish(),
		nickname: text.nullish(),
		email: text.nullish(),
		admin: flag.nullish(),
		is_disabled: flag.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
		permissions: z
			.looseObject({
				visibility: text.nullish(),
				proxy_hosts: text.nullish(),
				redirection_hosts: text.nullish(),
				dead_hosts: text.nullish(),
				streams: text.nullish(),
				access_lists: text.nullish(),
				certificates: text.nullish(),
			})
			.nullish(),
	}),
	'users.delete': z.null(),
	'users.setPermissions': z.looseObject({
		user_id: count.nullish(),
		name: text.nullish(),
		nickname: text.nullish(),
		email: text.nullish(),
		admin: flag.nullish(),
		is_disabled: flag.nullish(),
		permissions: z
			.looseObject({
				visibility: text.nullish(),
				proxy_hosts: text.nullish(),
				redirection_hosts: text.nullish(),
				dead_hosts: text.nullish(),
				streams: text.nullish(),
				access_lists: text.nullish(),
				certificates: text.nullish(),
				proxy_host_ids: z.array(count).nullish(),
			})
			.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		changed: flag,
	}),
	'defaultSite.get': z.looseObject({
		page: text.nullish(),
		html: text.nullish(),
		redirect_url: text.nullish(),
	}),
	'defaultSite.set': z.looseObject({ page: text.nullish(), changed: flag }),
	'account.get': z.looseObject({
		user_id: count.nullish(),
		name: text.nullish(),
		nickname: text.nullish(),
		email: text.nullish(),
		admin: flag.nullish(),
		is_disabled: flag.nullish(),
		created_on: text.nullish(),
		modified_on: text.nullish(),
		permissions: z
			.looseObject({
				visibility: text.nullish(),
				proxy_hosts: text.nullish(),
				redirection_hosts: text.nullish(),
				dead_hosts: text.nullish(),
				streams: text.nullish(),
				access_lists: text.nullish(),
				certificates: text.nullish(),
				proxy_host_ids: z.array(count).nullish(),
			})
			.nullish(),
	}),
};
