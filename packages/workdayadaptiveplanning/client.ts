import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { methods } from './endpoints/methods';
import type { WorkdayAdaptivePlanningJsonValue as JsonValue } from './endpoints/operation-types';

type Operation = keyof typeof methods;
type Method = (typeof methods)[Operation];
type Attributes = Record<string, string | boolean | number | undefined>;
type Input = Record<string, unknown>;

export type AdaptivePlanningResponse = {
	success: boolean;
	status: number;
	output?: JsonValue;
	messages?: JsonValue;
	rowCountSent?: number;
};

type Credentials = {
	token?: string;
	login?: string;
	password?: string;
	instanceCode?: string;
	baseUrl?: string;
};

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function escapeXml(value: string): string {
	if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/u.test(value)) {
		throw new Error('Invalid XML character in Workday Adaptive Planning input');
	}
	return value.replace(
		/[&<>"'\r\n\t]/g,
		(character) =>
			({
				'&': '&amp;',
				'<': '&lt;',
				'>': '&gt;',
				'"': '&quot;',
				"'": '&apos;',
				'\r': '&#13;',
				'\n': '&#10;',
				'\t': '&#9;',
			})[character] ?? character,
	);
}

/** Element and attribute names in this module come from the fixed method definitions. */
function element(tag: string, attrs: Attributes = {}, content = ''): string {
	const fields = Object.entries(attrs)
		.filter(([, value]) => value !== undefined)
		.map(([name, value]) => ` ${name}="${escapeXml(String(value))}"`)
		.join('');
	return content
		? `<${tag}${fields}>${content}</${tag}>`
		: `<${tag}${fields}/>`;
}

function scalarFields(input: Input): Attributes {
	return Object.fromEntries(
		Object.entries(input).filter(
			(entry): entry is [string, string | number | boolean] =>
				typeof entry[1] === 'string' ||
				typeof entry[1] === 'number' ||
				typeof entry[1] === 'boolean',
		),
	);
}

function optionalElement(tag: string, attrs: Attributes): string {
	return Object.values(attrs).some((value) => value !== undefined)
		? element(tag, attrs)
		: '';
}

function list(tag: string, child: string, values: unknown): string {
	if (!Array.isArray(values) || values.length === 0) return '';
	return element(
		tag,
		{},
		values.map((value: Input) => element(child, scalarFields(value))).join(''),
	);
}

function attributes(input: Input): string {
	if (!Array.isArray(input.attributes)) return '';
	return input.attributes
		.map((attribute: Input) => element('attribute', scalarFields(attribute)))
		.join('');
}

function binaryFlag(
	flag: boolean | string | number | undefined,
): number | undefined {
	return flag === undefined ? undefined : Number(flag);
}

export function methodDetails(
	operation: Operation,
	input: Input,
): { content: string; stream?: boolean } {
	const method = methods[operation];
	const fields = scalarFields(input);
	const { versionName, versionId, sheetId, start, end } = fields;
	let content: string;
	switch (method) {
		case 'exportAccounts':
			content =
				optionalElement('include', { versionName }) +
				optionalElement('sheet', { id: sheetId });
			break;
		case 'exportLevels':
			content =
				optionalElement('include', {
					versionID: versionId,
					inaccessibleValues: fields.inaccessibleValues,
				}) + optionalElement('sheet', { id: sheetId });
			break;
		case 'exportDimensions':
			content = optionalElement('include', {
				versionName,
				dimensionIDs: Array.isArray(input.dimensionIds)
					? input.dimensionIds.join(',')
					: undefined,
				dimensionValues: fields.dimensionValues,
			});
			break;
		case 'exportInstances':
			content = optionalElement('include', {
				accessibleInstances: fields.accessibleInstances,
			});
			break;
		case 'exportSheetDefinition':
			content = element(
				fields.kind === 'cube' ? 'cube-sheet' : 'modeled-sheet',
				{ id: sheetId },
			);
			break;
		case 'exportTime':
			content = optionalElement('options', {
				includeAllLocales: binaryFlag(fields.includeAllLocales),
				includeLegacyInformation: binaryFlag(fields.includeLegacyInformation),
			});
			break;
		case 'createAccount':
			content = element(
				'account',
				{ ...fields, isGroup: binaryFlag(fields.isGroup) },
				list('attributes', 'attribute', input.attributes),
			);
			break;
		case 'updateLevels': {
			const { parentId, ...level } = fields;
			content = element(
				'levels',
				{ retainExistingOrder: 1 },
				element(
					'level',
					{ id: parentId },
					element('level', { id: '', ...level }, attributes(input)),
				),
			);
			break;
		}
		case 'updateDimensions': {
			const { dimensionId, ...member } = fields;
			const dimension =
				operation === 'dimensions.createValue'
					? element(
							'dimension',
							{ id: dimensionId },
							element(
								'dimensionValue',
								{ id: '', ...member },
								attributes(input),
							),
						)
					: element('dimension', { id: '', ...member });
			content = element('dimensions', { retainExistingOrder: 1 }, dimension);
			break;
		}
		case 'exportData':
		case 'exportConfigurableModelData': {
			const filters =
				(method === 'exportData'
					? list('accounts', 'account', input.accounts)
					: '') +
				list('levels', 'level', input.levels) +
				optionalElement('timeSpan', { start, end });
			content = element('version', { name: versionName });
			if (method === 'exportConfigurableModelData') {
				content += element('job', {
					jobNumber: fields.jobNumber ?? 0,
					pageNumber: fields.pageNumber ?? 1,
				});
				content += element('modeled-sheet', { name: fields.sheetName });
			}
			if (filters) content += element('filters', {}, filters);
			if (method === 'exportData')
				content += element('format', { useInternalCodes: true });
			break;
		}
		default:
			content = '';
	}
	return {
		content,
		stream:
			method === 'exportData' && fields.stream === true ? true : undefined,
	};
}

const endpointPath = '/api/v40';
const defaultBase = 'https://api.adaptiveplanning.com';
const parser = new XMLParser({
	ignoreAttributes: false,
	attributeNamePrefix: '@',
	parseTagValue: false,
	parseAttributeValue: false,
	trimValues: false,
});

function endpoint(base?: string): URL {
	const url = new URL(base ?? defaultBase);
	const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		(!loopback && url.protocol !== 'https:') ||
		!['http:', 'https:'].includes(url.protocol) ||
		url.username ||
		url.password ||
		url.search ||
		url.hash ||
		url.pathname !== '/'
	) {
		throw new Error(
			'Workday Adaptive Planning baseUrl must be a secure origin without credentials',
		);
	}
	return new URL(endpointPath, url);
}

function parseResponse(xml: string): Input | undefined {
	const markup = xml.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');
	if (
		/<!\s*(?:DOCTYPE|ENTITY)\b/i.test(markup) ||
		XMLValidator.validate(xml) !== true
	)
		return undefined;
	try {
		const data: { response?: Input } = parser.parse(xml);
		return data.response && typeof data.response === 'object'
			? data.response
			: undefined;
	} catch {
		return undefined;
	}
}

const sensitiveField = /(?:token|password|credentials?|secret|api[-_]?key)$/i;

function scrubText(text: string, privateValues: readonly string[]): string {
	return privateValues.reduce(
		(value, candidate) => value.split(candidate).join('[REDACTED]'),
		text,
	);
}

function scrubAnswer(
	value: unknown,
	privateValues: readonly string[],
	depth = 0,
): JsonValue {
	if (depth > 80) return '[REDACTED]';
	if (typeof value === 'string') {
		const masked = value
			.replace(
				/\b(token|password|secret|api[-_]?key)\s*=\s*(["'])([\s\S]*?)\2/gi,
				'$1=$2[REDACTED]$2',
			)
			.replace(
				/<(credentials|token|password|secret)(?:\s[^>]*)?>[\s\S]*?<\/\1>/gi,
				'<$1>[REDACTED]</$1>',
			);
		return scrubText(masked, privateValues);
	}
	if (Array.isArray(value))
		return value.map((item) => scrubAnswer(item, privateValues, depth + 1));
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value).map(([key, child]) => [
				key,
				sensitiveField.test(key)
					? '[REDACTED]'
					: scrubAnswer(child, privateValues, depth + 1),
			]),
		);
	}
	return typeof value === 'boolean' || typeof value === 'number' ? value : null;
}

function privateValues(auth: Credentials): string[] {
	return [auth.token, auth.password, auth.login]
		.flatMap((value) =>
			value && /[\p{L}\p{N}]/u.test(value) ? [value, escapeXml(value)] : [],
		)
		.sort((a, b) => b.length - a.length);
}

function providerReason(messages: unknown): string {
	const record = messages as { message?: unknown } | undefined;
	const nodes = Array.isArray(record?.message)
		? record.message
		: [record?.message];
	for (const node of nodes) {
		if (typeof node === 'string' && node.trim())
			return node.trim().slice(0, 300);
		if (node && typeof node === 'object') {
			const item = node as Record<string, unknown>;
			const key = item['@key'];
			const message = item['#text'];
			const parts = [key, message].filter(
				(value): value is string =>
					typeof value === 'string' && value.trim() !== '',
			);
			if (parts.length > 0) return parts.join(': ').slice(0, 300);
		}
	}
	return 'request failed';
}

const maxBackoffMs = 60_000;

export async function callAdaptivePlanning(
	ctx: { key: string; options: { callerName?: string } },
	method: Method,
	request: { content: string; stream?: boolean },
): Promise<AdaptivePlanningResponse> {
	if (!ctx.key)
		throw new AuthMissingError('workdayadaptiveplanning', 'api_key');
	const auth: Credentials = JSON.parse(ctx.key);
	const url = endpoint(auth.baseUrl);
	const secrets = privateValues(auth);
	const credentials = element('credentials', {
		...(auth.token
			? { token: auth.token }
			: { login: auth.login, password: auth.password }),
		instanceCode: auth.instanceCode,
	});
	const xml =
		'<?xml version="1.0" encoding="UTF-8"?>' +
		element(
			'call',
			{
				method,
				callerName: ctx.options.callerName ?? 'Corsair',
				stream: request.stream,
			},
			credentials + request.content,
		);

	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: 'POST',
			headers: {
				'Content-Type': 'text/xml; charset=utf-8',
				Accept: 'application/xml, text/xml',
			},
			body: xml,
			redirect: 'manual',
			signal: AbortSignal.timeout(120_000),
		});
		const retryHeader = response.headers.get('Retry-After');
		const retryAt =
			retryHeader === null
				? undefined
				: /^\d+$/.test(retryHeader)
					? Number(retryHeader) * 1000
					: Math.max(0, Date.parse(retryHeader) - Date.now());
		const delay =
			retryAt !== undefined && Number.isFinite(retryAt)
				? retryAt
				: 1000 * 2 ** attempt;
		if (
			response.status === 429 &&
			attempt < 3 &&
			waited + delay <= maxBackoffMs
		) {
			await response.body?.cancel();
			waited += delay;
			await new Promise<void>((resolve) => setTimeout(resolve, delay));
			continue;
		}
		const raw = await response.text().catch(() => '');
		const result = parseResponse(raw);
		const streamStatus = result?.status as Record<string, unknown> | undefined;
		const success = result?.['@success'] ?? streamStatus?.['@success'];
		const masks = (value: unknown) => scrubAnswer(value, secrets);
		if (!response.ok || success === 'false' || success === '0') {
			const reason = providerReason(masks(result?.messages))
				.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[REDACTED]')
				.replace(/\+?\d[\d ().-]{7,}\d/g, '[REDACTED]');
			throw new ApiError(
				{ method: 'POST', url: endpointPath, query: { method } },
				{
					url: url.href,
					ok: false,
					status: response.status,
					statusText: '',
					body: { reason },
				},
				`Workday Adaptive Planning ${response.status}: ${reason}`,
				{
					retryAfter:
						retryAt !== undefined && Number.isFinite(retryAt)
							? retryAt
							: undefined,
				},
			);
		}
		if (success !== 'true' && success !== '1') {
			if (method.startsWith('export'))
				throw new Error(
					'Workday Adaptive Planning returned an unrecognized XML response',
				);
			return {
				success: true,
				status: response.status,
				...(raw ? { output: masks(raw) } : {}),
			};
		}
		const rowCount = streamStatus?.['@rowCountSent'];
		return {
			success: true,
			status: response.status,
			...(result?.output === undefined ? {} : { output: masks(result.output) }),
			...(result?.messages === undefined
				? {}
				: { messages: masks(result.messages) }),
			...(typeof rowCount === 'string' && /^\d+$/.test(rowCount)
				? { rowCountSent: Number(rowCount) }
				: {}),
		};
	}
}
