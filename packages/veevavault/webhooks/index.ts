import { createPublicKey, verify } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import {
	credentialsFrom,
	VAULT_VERSION,
	vaultCredentialField,
	vaultOrigin,
} from '../client';
import type { VeevaVaultContext } from '../index';

const spark = z.looseObject({
	vault_host_name: z.string(),
	queue_name: z.string(),
	message_id: z.string(),
	message: z.object({
		items: z.array(z.string()).max(500),
		attributes: z.record(z.string(), z.unknown()),
	}),
});

function safeMessage(value: unknown, depth = 0): boolean {
	if (depth > 20) return false;
	if (typeof value === 'string')
		return !/\b(?:veeva-vault-[A-Za-z0-9-]+|Bearer\s+\S+|eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)\b/i.test(
			value,
		);
	if (Array.isArray(value))
		return value.every((item) => safeMessage(item, depth + 1));
	if (!value || typeof value !== 'object') return true;
	return Object.entries(value).every(
		([key, item]) =>
			!vaultCredentialField.test(key) && safeMessage(item, depth + 1),
	);
}

function parse(body: unknown) {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}

function signingHeaders(headers: RawWebhookRequest['headers']) {
	const prefix = 'x-vaultapisignature-';
	const signatureName = 'x-vaultapi-signaturev2';
	const values = new Map<string, string>();
	for (const [name, supplied] of Object.entries(headers)) {
		const key = name.toLowerCase();
		if (!key.startsWith(prefix) && key !== signatureName) continue;
		const value =
			typeof supplied === 'string'
				? supplied
				: supplied?.length === 1
					? supplied[0]
					: undefined;
		if (!value || /[\r\n]/.test(value) || values.has(key)) return null;
		values.set(key, value.trim());
	}
	return values;
}

export function matchSpark(request: RawWebhookRequest) {
	const payload = parse(request.body);
	return (
		signingHeaders(request.headers)?.has('x-vaultapi-signaturev2') === true &&
		spark.safeParse(payload).success &&
		safeMessage(payload)
	);
}

const message: CorsairWebhook<
	VeevaVaultContext,
	unknown,
	z.output<typeof spark>
> = {
	match: (request) => {
		const payload = parse(request.body);
		return spark.safeParse(payload).success && safeMessage(payload);
	},
	handler: async (ctx, request) => {
		const payload = parse(request.rawBody ?? request.payload);
		const parsed = spark.safeParse(payload);
		if (!parsed.success || !safeMessage(payload)) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Vault Spark message',
			};
		}
		if (request.hubVerified !== true) {
			const config = ctx.key ? credentialsFrom(ctx.key) : undefined;
			const headers = signingHeaders(request.headers);
			const signature = headers?.get('x-vaultapi-signaturev2');
			const certificateId = headers?.get('x-vaultapisignature-certificateid');
			const signedUrl = headers?.get('x-vaultapisignature-url');
			const type = headers?.get('x-vaultapisignature-requesttype');
			const start = Date.parse(
				headers?.get('x-vaultapisignature-requestnotbefore') ?? '',
			);
			const end = Date.parse(
				headers?.get('x-vaultapisignature-requestnotafter') ?? '',
			);
			const now = Date.now();
			if (
				!config?.callbackUrl ||
				!headers ||
				!signature ||
				!/^[A-Za-z0-9+/]+={0,2}$/.test(signature) ||
				!certificateId ||
				!/^[A-Za-z0-9_-]{1,80}$/.test(certificateId) ||
				type !== 'spark_message' ||
				signedUrl !== config.callbackUrl ||
				config.domain !== parsed.data.vault_host_name.toLowerCase() ||
				!Number.isFinite(start) ||
				!Number.isFinite(end) ||
				start > now ||
				end <= now ||
				request.rawBody === undefined
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Vault Spark verification headers',
				};
			}
			const lines = [...headers]
				.filter(([key]) => key.startsWith('x-vaultapisignature-'))
				.sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
				.map(([key, value]) => `${key}:${value}\n`)
				.join('');
			let valid = false;
			try {
				const response = await fetch(
					`${vaultOrigin(config.domain)}/api/${VAULT_VERSION}/services/certificate/${certificateId}`,
					{
						method: 'GET',
						redirect: 'manual',
						signal: AbortSignal.timeout(10_000),
					},
				);
				if (response.status === 404)
					return {
						success: false,
						statusCode: 401,
						error: 'Unknown Vault signing certificate',
					};
				if (!response.ok) throw new Error();
				const publicKey = createPublicKey(await response.text());
				valid = verify(
					'RSA-SHA256',
					Buffer.from(`${lines}${request.rawBody}\n${signedUrl}`),
					publicKey,
					Buffer.from(signature, 'base64'),
				);
			} catch {
				return {
					success: false,
					statusCode: 503,
					error: 'Vault signing certificate is unavailable',
				};
			}
			if (!valid || Date.now() >= end)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Vault Spark signature',
				};
		}
		return { success: true, data: parsed.data };
	},
};
export const veevavaultWebhooks = { events: { sparkMessage: message } };
export const veevavaultWebhookSchemas = {
	'events.sparkMessage': {
		payload: spark,
		description: 'Receives a signed, credential-free Spark message.',
	},
};
