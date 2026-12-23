import { isIPv4 } from 'node:net';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { SaxesParser } from 'saxes';
import { routes } from './endpoints/routes';

function errorCode(text: string) {
	const code = /<Error\b[^>]*\bNumber=["'](\d{1,16})["']/i.exec(text)?.[1];
	return code ? ' ' + code : '';
}

const entities: Record<string, string> = {
	amp: '&',
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
};
// Undoes XML references and form encoding, however they are written. A secret then
// has one spelling to look for. Nothing here can throw and hide the real error.
function plainText(text: string) {
	return text
		.replace(
			/&(?:#x([0-9a-f]+)|#(\d+)|(amp|lt|gt|quot|apos));/gi,
			(_, hex?: string, decimal?: string, name?: string) => {
				if (name) return entities[name.toLowerCase()] ?? '';
				const code = hex ? Number.parseInt(hex, 16) : Number(decimal);
				return code <= 0x10ffff ? String.fromCodePoint(code) : '';
			},
		)
		.replace(/(?:%[0-9a-f]{2})+/gi, (bytes) =>
			Buffer.from(bytes.replaceAll('%', ''), 'hex').toString('utf8'),
		);
}
// Namecheap's own words, so the caller knows what to change. It can repeat what it
// was sent, so the key and a transfer code are removed before the text is cut.
function errorDetail(text: string, secrets: readonly string[]) {
	const said = /<Error\b[^>]*\bNumber=["']\d{1,16}["'][^>]*>([^<]*)/i.exec(
		text,
	)?.[1];
	if (!said) return '';
	let detail = plainText(said);
	// Form encoding writes a space as a plus sign.
	for (const secret of secrets.flatMap((s) => [s, s.replaceAll(' ', '+')])) {
		const escaped = secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		if (escaped)
			detail = detail.replace(
				new RegExp('(?:base64:)?' + escaped, 'gi'),
				'[redacted]',
			);
	}
	return detail
		.replace(/[\s\u0000-\u001f\u007f]+/g, ' ')
		.trim()
		.slice(0, 200)
		.replace(/[.\s]+$/, '');
}
const RETRY_WARNING = 'Check the outcome before retrying.';

// RequestIP is the address Namecheap saw. ClientIP is the one sent as a parameter.
const addressRefusals = new Map([
	['1011150', 'request'],
	['1017150', 'request'],
	['1010105', 'client'],
	['1011105', 'client'],
	['1017105', 'client'],
]);
// Namecheap refuses an unlisted address with the same number range as a bad key.
function addressRefusal(text: string) {
	for (const [, number = '', detail = ''] of text.matchAll(
		/<Error\b[^>]*\bNumber=["'](\d{1,16})["'][^>]*>([^<]*)/gi,
	)) {
		const kind = addressRefusals.get(number);
		if (!kind) continue;
		if (kind === 'client')
			return {
				number,
				message:
					"Namecheap refused the client IP setting because it must be a public IPv4 address on the account's API allowlist (Profile → Tools → API Access)",
			};
		// Only an address is copied. The rest of the text could echo a credential.
		const seen = detail.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/)?.[0];
		return {
			number,
			message:
				'Namecheap refused this call because its IP address' +
				(seen && isIPv4(seen) ? ' ' + seen : '') +
				" isn't on the account's API allowlist (Profile → Tools → API Access)",
		};
	}
	return undefined;
}

// `suffix` ends the error's message. A host may show only the body, so what the
// caller has to know is there too.
function refusal(text: string, secrets: readonly string[], uncertain: boolean) {
	const detail = errorDetail(text, secrets);
	const message = [
		detail && detail + (uncertain ? '.' : ''),
		uncertain && RETRY_WARNING,
	]
		.filter(Boolean)
		.join(' ');
	return {
		body: message ? { message } : undefined,
		suffix:
			errorCode(text) +
			(detail ? ': ' + detail : '') +
			(uncertain ? '. ' + RETRY_WARNING : ''),
	};
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new RangeError('Response too large (25 MiB limit)');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

const commands = {
	'domains.list': ['namecheap.domains.getList', 'DomainGetListResult'],
	'domains.check': ['namecheap.domains.check', 'DomainCheckResult'],
	'domains.get': ['namecheap.domains.getInfo', 'DomainGetInfoResult'],
	'domains.listTlds': ['namecheap.domains.getTldList', 'Tlds'],
	'domains.getRegistrarLock': [
		'namecheap.domains.getRegistrarLock',
		'DomainGetRegistrarLockResult',
	],
	'domains.setRegistrarLock': [
		'namecheap.domains.setRegistrarLock',
		'DomainSetRegistrarLockResult',
	],
	'domains.renew': ['namecheap.domains.renew', 'DomainRenewResult'],
	'dns.getEmailForwarding': [
		'namecheap.domains.dns.getEmailForwarding',
		'DomainDNSGetEmailForwardingResult',
	],
	'dns.listNameservers': [
		'namecheap.domains.dns.getList',
		'DomainDNSGetListResult',
	],
	'dns.getHosts': ['namecheap.domains.dns.getHosts', 'DomainDNSGetHostsResult'],
	'dns.setDefault': [
		'namecheap.domains.dns.setDefault',
		'DomainDNSSetDefaultResult',
	],
	'dns.setCustom': [
		'namecheap.domains.dns.setCustom',
		'DomainDNSSetCustomResult',
	],
	'dns.setHosts': ['namecheap.domains.dns.setHosts', 'DomainDNSSetHostsResult'],
	'ns.create': ['namecheap.domains.ns.create', 'DomainNSCreateResult'],
	'ns.delete': ['namecheap.domains.ns.delete', 'DomainNSDeleteResult'],
	'ns.update': ['namecheap.domains.ns.update', 'DomainNSUpdateResult'],
	'ns.get': ['namecheap.domains.ns.getInfo', 'DomainNSInfoResult'],
	'transfer.getStatus': [
		'namecheap.domains.transfer.getStatus',
		'DomainTransferGetStatusResult',
	],
	'transfer.list': [
		'namecheap.domains.transfer.getList',
		'TransferGetListResult',
	],
	'users.getBalances': ['namecheap.users.getBalances', 'UserGetBalancesResult'],
	'domains.create': ['namecheap.domains.create', 'DomainCreateResult'],
	'dns.setEmailForwarding': [
		'namecheap.domains.dns.setEmailForwarding',
		'DomainDNSSetEmailForwardingResult',
	],
	'domains.getContacts': [
		'namecheap.domains.getContacts',
		'DomainContactsResult',
	],
	'domains.reactivate': [
		'namecheap.domains.reactivate',
		'DomainReactivateResult',
	],
	'domains.setContacts': [
		'namecheap.domains.setContacts',
		'DomainSetContactResult',
	],
	'transfer.create': [
		'namecheap.domains.transfer.create',
		'DomainTransferCreateResult',
	],
	'transfer.updateStatus': [
		'namecheap.domains.transfer.updateStatus',
		'DomainTransferUpdateStatusResult',
	],
	'ssl.activate': ['namecheap.ssl.activate', 'SSLActivateResult'],
	'ssl.create': ['namecheap.ssl.create', 'SSLCreateResult'],
	'ssl.editDcvMethod': [
		'namecheap.ssl.editDCVMethod',
		'SSLEditDCVMethodResult',
	],
	'ssl.listApproverEmails': [
		'namecheap.ssl.getApproverEmailList',
		'GetApproverEmailListResult',
	],
	'ssl.get': ['namecheap.ssl.getInfo', 'SSLGetInfoResult'],
	'ssl.list': ['namecheap.ssl.getList', 'SSLListResult'],
	'ssl.parseCsr': ['namecheap.ssl.parseCSR', 'SSLParseCSRResult'],
	'ssl.purchaseAdditionalSans': [
		'namecheap.ssl.purchasemoresans',
		'SSLPurchaseMoreSansResult',
	],
	'ssl.reissue': ['namecheap.ssl.reissue', 'SSLReissueResult'],
	'ssl.renew': ['namecheap.ssl.renew', 'SSLRenewResult'],
	'ssl.resendApproverEmail': [
		'namecheap.ssl.resendApproverEmail',
		'SSLResendApproverEmailResult',
	],
	'ssl.resendFulfillmentEmail': [
		'namecheap.ssl.resendfulfillmentemail',
		'SSLResendFulfillmentEmailResult',
	],
	'ssl.revoke': [
		'namecheap.ssl.revokecertificate',
		'SSLRevokeCertificateResult',
	],
	'address.create': ['namecheap.users.address.create', 'AddressCreateResult'],
	'address.delete': ['namecheap.users.address.delete', 'AddressDeleteResult'],
	'address.get': ['namecheap.users.address.getInfo', 'GetAddressInfoResult'],
	'address.list': ['namecheap.users.address.getList', 'AddressGetListResult'],
	'address.setDefault': [
		'namecheap.users.address.setDefault',
		'AddressSetDefaultResult',
	],
	'address.update': ['namecheap.users.address.update', 'AddressUpdateResult'],
	'users.getPricing': ['namecheap.users.getPricing', 'UserGetPricingResult'],
	'users.update': ['namecheap.users.update', 'UserUpdateResult'],
	'whoisguard.changeEmailAddress': [
		'namecheap.whoisguard.changeemailaddress',
		'WhoisguardChangeEmailAddressResult',
	],
	'whoisguard.disable': [
		'namecheap.whoisguard.disable',
		'WhoisguardDisableResult',
	],
	'whoisguard.enable': [
		'namecheap.whoisguard.enable',
		'WhoisguardEnableResult',
	],
	'whoisguard.list': [
		'namecheap.whoisguard.getlist',
		'WhoisguardGetListResult',
	],
} as const;
type Element = {
	name: string;
	text: string;
	attributes: Record<string, string>;
	children: Element[];
};
const paidOperations = new Set<keyof typeof routes>([
	'domains.create',
	'domains.renew',
	'domains.reactivate',
	'transfer.create',
	'ssl.create',
	'ssl.renew',
	'ssl.purchaseAdditionalSans',
]);
// A purchase can have a false completion flag while the order is being processed.
function hasOrder(item: Element): boolean {
	return (
		Object.entries(item.attributes).some(([field, raw]) => {
			const value = raw.trim();
			switch (field.toLowerCase()) {
				case 'nonrealtimedomain':
					return /^(true|1)$/i.test(value);
				case 'chargedamount':
					return Number.isFinite(Number(value)) && Number(value) !== 0;
				case 'orderid':
					return value !== '' && !/^0+$/.test(value);
				default:
					return false;
			}
		}) || item.children.some(hasOrder)
	);
}
function parseXML(text: string, command: string, result: string) {
	if (/<!DOCTYPE/i.test(text)) throw new Error('Unexpected XML declaration');
	// Only the command result element and its immediate credential children are private.
	const sensitive = (field: string) => {
		switch (result) {
			case 'DomainGetInfoResult':
			case 'DomainTransferGetStatusResult':
			case 'DomainTransferCreateResult':
				return /^(?:EPPCode|AuthCode|TransferCode)$/i.test(field);
			case 'SSLGetInfoResult':
			case 'SSLActivateResult':
			case 'SSLCreateResult':
				return /^(?:ActivationURL|PrivateKey)$/i.test(field);
			default:
				return false;
		}
	};
	const parser = new SaxesParser();
	const stack: Element[] = [];
	let root: Element | undefined;
	parser.on('opentag', (tag) => {
		if (stack.length > 32) throw new Error('XML too deep');
		const node: Element = {
			name: tag.name,
			attributes: Object.fromEntries(
				Object.entries(tag.attributes).filter(
					([field]) =>
						!(
							tag.name === result &&
							stack.at(-1)?.name === 'CommandResponse' &&
							sensitive(field)
						),
				),
			),
			text: '',
			children: [],
		};
		const parent = stack.at(-1);
		if (parent) parent.children.push(node);
		else root = node;
		stack.push(node);
	});
	const onText = (s: string) => {
		const node = stack.at(-1);
		if (node) node.text += s;
	};
	parser.on('text', onText);
	parser.on('cdata', onText);
	parser.on('closetag', () => {
		const current = stack.pop();
		if (current && stack.at(-1)?.name === result && sensitive(current.name))
			current.text = '[redacted]';
	});
	parser.write(text).close();
	if (root?.name !== 'ApiResponse' || root.attributes.Status !== 'OK')
		throw new Error('Namecheap refused request');
	const envelope = root.children.find(
		(x) =>
			x.name === 'CommandResponse' &&
			x.attributes.Type?.toLowerCase() === command.toLowerCase(),
	);
	if (!envelope) throw new Error('Unexpected command');
	const items = envelope.children.filter(
		(x) => x.name.toLowerCase() === result.toLowerCase(),
	);
	if (!items.length) throw new Error('Missing Namecheap command result');
	const page = envelope.children.find((x) => x.name === 'Paging');
	return {
		result,
		items,
		paging:
			page && Object.fromEntries(page.children.map((x) => [x.name, x.text])),
	};
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Namecheap path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const connection: {
		key: string;
		apiUser: string;
		clientIp: string;
		sandbox?: boolean;
	} = JSON.parse(key);
	key = connection.key;
	const url = new URL(
		(connection.sandbox
			? 'https://api.sandbox.namecheap.com'
			: 'https://api.namecheap.com') + target,
	);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('namecheap', 'api_key');
	const [command, result] = commands[id];
	if (!isIPv4(connection.clientIp))
		throw new Error('Invalid Namecheap client IP');
	headers.set('Accept', 'application/xml');
	headers.set('Content-Type', 'application/x-www-form-urlencoded');
	const form = new URLSearchParams();
	if (
		id === 'transfer.create' &&
		typeof fields.EPPCode === 'string' &&
		!fields.EPPCode.startsWith('base64:') &&
		/[^a-zA-Z0-9]/.test(fields.EPPCode)
	)
		fields.EPPCode = 'base64:' + Buffer.from(fields.EPPCode).toString('base64');
	for (const [k, v] of Object.entries({
		ApiKey: key,
		ApiUser: connection.apiUser,
		UserName: connection.apiUser,
		ClientIp: connection.clientIp,
		Command: command,
	}))
		form.set(k, v);
	if (Array.isArray(fields.records)) {
		fields.records.forEach((record, i) => {
			for (const [name, value] of Object.entries(record))
				if (value !== undefined) form.set(name + (i + 1), String(value));
		});
		fields.records = undefined;
	}
	if (id === 'dns.setEmailForwarding') fields.clearAll = undefined;
	if (Array.isArray(fields.additionalRules)) {
		fields.additionalRules.forEach((pair, i) => {
			form.set('MailBox' + (i + 2), pair.MailBox);
			form.set('ForwardTo' + (i + 2), pair.ForwardTo);
		});
		fields.additionalRules = undefined;
	}
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			form.append(
				k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	// Namecheap takes a transfer code as it is or in base64, and could answer in either.
	const given = typeof args.EPPCode === 'string' ? args.EPPCode : '';
	const code = given.startsWith('base64:')
		? Buffer.from(given.slice(7), 'base64').toString('utf8')
		: given;
	const secrets = [
		key,
		given.replace(/^base64:/, ''),
		code,
		Buffer.from(code).toString('base64'),
	];
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: form.toString(),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Namecheap connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const text = await read(response).catch(() => '');
		const reason = refusal(
			text,
			secrets,
			response.status >= 500 && route.riskLevel !== 'read',
		);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: reason.body,
			},
			'Namecheap ' + id + ' failed (' + response.status + ')' + reason.suffix,
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = await read(response);
		if (/<ApiResponse\b[^>]*\bStatus=["']ERROR["']/i.test(text)) {
			const address = addressRefusal(text);
			if (address)
				throw new ApiError(
					{ method, url: id },
					{
						status: 403,
						ok: false,
						statusText: 'Forbidden',
						url: id,
						body: { message: address.message },
					},
					address.message + ' ' + address.number,
				);
			const uncertain =
				route.riskLevel !== 'read' &&
				(/^(?:[35]\d{6}|402[36]\d{3})$/.test(errorCode(text).trim()) ||
					/unknown exception/i.test(text));
			const status =
				/<Error\b[^>]*Number=["'](?:10111|10101|10171|10174)\d+/i.test(text)
					? 401
					: 400;
			const reason = refusal(text, secrets, uncertain);
			throw new ApiError(
				{ method, url: id },
				{
					status,
					ok: false,
					statusText: 'Rejected',
					url: id,
					body: reason.body,
				},
				'Namecheap rejected ' + id + ' (HTTP 200)' + reason.suffix,
			);
		}
		const parsed = parseXML(text, command, result);
		const paid = paidOperations.has(id);
		if (paid && parsed.items.some(hasOrder)) return parsed;
		if (
			parsed.items.some((item) =>
				Object.entries(item.attributes).some(
					([field, value]) =>
						/^(?:Registered|IsSuccess|Success|Updated|Renew)$/i.test(field) &&
						/^false$/i.test(value),
				),
			)
		) {
			// An answer that says no without a reason. A purchase may still have gone through.
			const reason = refusal('', secrets, paid);
			throw new ApiError(
				{ method, url: id },
				{
					status: 400,
					ok: false,
					statusText: 'Rejected',
					url: id,
					body: reason.body,
				},
				'Namecheap rejected ' + id + ' (HTTP 200)' + reason.suffix,
			);
		}
		return parsed;
	} catch (error) {
		if (error instanceof ApiError || error instanceof RangeError) throw error;
		return undefined;
	}
}
