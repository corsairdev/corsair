import type { LmntContext } from '..';
import { lmntCall, lmntKey, voiceRow } from '../client';

function voiceId(value: string): string {
	if (!/^[A-Za-z0-9_-]{1,80}$/.test(value))
		throw new Error('voice id is invalid');
	return value;
}

function speechText(value: string): string {
	const text = value.trim();
	if (
		text.length < 1 ||
		text.length > 5000 ||
		/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(text)
	) {
		throw new Error('text is invalid');
	}
	return text;
}

function audioBlob(value: string): Blob {
	const packed = value.replace(/\s/g, '');
	if (!/^[A-Za-z0-9+/=]{16,2000000}$/.test(packed))
		throw new Error('audio is invalid');
	const bytes = Buffer.from(packed, 'base64');
	if (bytes.length < 16 || bytes.length > 1_500_000)
		throw new Error('audio is invalid');
	return new Blob([bytes], { type: 'audio/wav' });
}

async function run(
	ctx: LmntContext,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE',
	url: string,
	extra?: {
		body?: Record<string, unknown>;
		formData?: Record<string, unknown>;
		binary?: boolean;
	},
): Promise<unknown> {
	return lmntCall({ key: lmntKey(ctx.key), method, url, ...extra });
}

export const lmntEndpointsNested = {
	voices: {
		list: async (_input: Record<string, never>, ctx: LmntContext) => {
			const body = await run(ctx, 'GET', '/v1/ai/voice/list');
			const rows = Array.isArray(body) ? body : [];
			return {
				voices: rows
					.flatMap((row) => {
						const voice = voiceRow(row);
						return voice ? [voice] : [];
					})
					.slice(0, 50),
			};
		},
		get: async (input: { voice_id: string }, ctx: LmntContext) => {
			const body = await run(
				ctx,
				'GET',
				`/v1/ai/voice/${voiceId(input.voice_id)}`,
			);
			const voice = voiceRow(body);
			if (!voice) throw new Error('LMNT request failed');
			return voice;
		},
		create: async (
			input: { name: string; enhance: boolean; audio_base64: string },
			ctx: LmntContext,
		) => {
			const name = input.name.trim();
			if (!/^[\p{L}\p{N} ._-]{1,80}$/u.test(name))
				throw new Error('name is invalid');
			const body = await run(ctx, 'POST', '/v1/ai/voice', {
				formData: {
					name,
					enhance: input.enhance ? 'true' : 'false',
					files: audioBlob(input.audio_base64),
				},
			});
			const voice = voiceRow(body);
			if (!voice) throw new Error('LMNT request failed');
			return voice;
		},
		update: async (
			input: { voice_id: string; name: string },
			ctx: LmntContext,
		) => {
			const name = input.name.trim();
			if (!/^[\p{L}\p{N} ._-]{1,80}$/u.test(name))
				throw new Error('name is invalid');
			const body = await run(
				ctx,
				'PUT',
				`/v1/ai/voice/${voiceId(input.voice_id)}`,
				{
					body: { name },
				},
			);
			const voice = voiceRow(body);
			if (!voice) throw new Error('LMNT request failed');
			return voice;
		},
		delete: async (input: { voice_id: string }, ctx: LmntContext) => {
			await run(ctx, 'DELETE', `/v1/ai/voice/${voiceId(input.voice_id)}`);
			return { ok: true };
		},
	},
	speech: {
		synthesize: async (
			input: { voice_id: string; text: string },
			ctx: LmntContext,
		) => {
			const body = await run(ctx, 'POST', '/v1/ai/speech/bytes', {
				body: { voice: voiceId(input.voice_id), text: speechText(input.text) },
				binary: true,
			});
			const bytes =
				body && typeof body === 'object' && 'bytes' in body
					? (body as { bytes?: Uint8Array }).bytes
					: undefined;
			if (!bytes || bytes.length < 1) throw new Error('LMNT request failed');
			return { ok: true };
		},
		detailed: async (
			input: { voice_id: string; text: string },
			ctx: LmntContext,
		) => {
			const body = await run(ctx, 'POST', '/v1/ai/speech', {
				body: {
					voice: voiceId(input.voice_id),
					text: speechText(input.text),
					return_durations: true,
				},
			});
			const row =
				body && typeof body === 'object'
					? (body as Record<string, unknown>)
					: {};
			if (typeof row.audio !== 'string' || row.audio.length < 8)
				throw new Error('LMNT request failed');
			return {
				seed: typeof row.seed === 'number' ? row.seed : 0,
				durations: Array.isArray(row.durations)
					? Math.min(row.durations.length, 500)
					: 0,
			};
		},
	},
	account: {
		get: async (_input: Record<string, never>, ctx: LmntContext) => {
			const body = await run(ctx, 'GET', '/v1/account');
			const row =
				body && typeof body === 'object'
					? (body as Record<string, unknown>)
					: {};
			const plan =
				row.plan && typeof row.plan === 'object'
					? (row.plan as Record<string, unknown>)
					: {};
			const usage =
				row.usage && typeof row.usage === 'object'
					? (row.usage as Record<string, unknown>)
					: {};
			return {
				plan: typeof plan.type === 'string' ? plan.type.slice(0, 40) : '',
				character_limit:
					typeof plan.character_limit === 'number' ? plan.character_limit : 0,
				characters: typeof usage.characters === 'number' ? usage.characters : 0,
			};
		},
	},
} as const;
