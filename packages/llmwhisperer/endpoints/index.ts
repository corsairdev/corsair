import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { LlmwhispererContext } from '..';
import {
	defined,
	documentUrl,
	llmwhispererRequest,
	projectDetail,
	projectHighlights,
	projectOk,
	projectStatus,
	projectText,
	projectUsage,
	projectUsageStats,
	projectWebhook,
	projectWhisper,
	webhookName,
	whisperHash,
} from '../client';
import {
	DetailOutput,
	EmptyInput,
	HashInput,
	HighlightInput,
	HighlightOutput,
	StatusOutput,
	SuccessOutput,
	TextOutput,
	UsageOutput,
	UsageStatsInput,
	UsageStatsOutput,
	WebhookNameInput,
	WebhookOutput,
	WebhookWriteInput,
	WhisperInput,
	WhisperOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	LlmwhispererContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: LlmwhispererContext,
	args: Omit<Parameters<typeof llmwhispererRequest<T>>[0], 'key' | 'baseUrl'>,
): Promise<T> {
	return llmwhispererRequest<T>({
		...args,
		key: ctx.key,
		baseUrl: ctx.options?.baseUrl,
	});
}

const getUsage: Endpoint<typeof EmptyInput, typeof UsageOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/v2/get-usage-info',
	});
	return UsageOutput.parse(projectUsage(body));
};

const usageStats: Endpoint<
	typeof UsageStatsInput,
	typeof UsageStatsOutput
> = async (ctx, raw) => {
	const parsed = UsageStatsInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/v2/usage',
		query: {
			tag: parsed.tag,
			from_date: parsed.from_date,
			to_date: parsed.to_date,
		},
	});
	return UsageStatsOutput.parse(projectUsageStats(body));
};

const startWhisper: Endpoint<
	typeof WhisperInput,
	typeof WhisperOutput
> = async (ctx, raw) => {
	const parsed = WhisperInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'POST',
		path: '/api/v2/whisper',
		query: {
			url_in_post: 'true',
			mode: parsed.mode,
			output_mode: parsed.output_mode,
			tag: parsed.tag,
			use_webhook: parsed.webhook_name
				? webhookName(parsed.webhook_name)
				: undefined,
			add_line_nos:
				parsed.add_line_nos === undefined
					? undefined
					: String(parsed.add_line_nos),
		},
		body: documentUrl(parsed.url),
		mediaType: 'text/plain',
	});
	return WhisperOutput.parse(projectWhisper(body));
};

const whisperStatus: Endpoint<typeof HashInput, typeof StatusOutput> = async (
	ctx,
	raw,
) => {
	const parsed = HashInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/v2/whisper-status',
		query: { whisper_hash: whisperHash(parsed.whisper_hash) },
	});
	return StatusOutput.parse(projectStatus(body));
};

const whisperDetail: Endpoint<typeof HashInput, typeof DetailOutput> = async (
	ctx,
	raw,
) => {
	const parsed = HashInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/v2/whisper-detail',
		query: { whisper_hash: whisperHash(parsed.whisper_hash) },
	});
	return DetailOutput.parse(projectDetail(body));
};

const whisperText: Endpoint<typeof HashInput, typeof TextOutput> = async (
	ctx,
	raw,
) => {
	const parsed = HashInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/v2/whisper-retrieve',
		query: { whisper_hash: whisperHash(parsed.whisper_hash) },
	});
	return TextOutput.parse(projectText(body));
};

const highlights: Endpoint<
	typeof HighlightInput,
	typeof HighlightOutput
> = async (ctx, raw) => {
	const parsed = HighlightInput.parse(raw);
	if (!/^[0-9][0-9,-]{0,40}$/.test(parsed.lines)) {
		throw new Error('llmwhisperer: invalid lines');
	}
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/v2/highlights',
		query: {
			whisper_hash: whisperHash(parsed.whisper_hash),
			lines: parsed.lines,
		},
	});
	return HighlightOutput.parse(projectHighlights(body));
};

const registerWebhook: Endpoint<
	typeof WebhookWriteInput,
	typeof SuccessOutput
> = async (ctx, raw) => {
	const parsed = WebhookWriteInput.parse(raw);
	await call(ctx, {
		method: 'POST',
		path: '/api/v2/whisper-manage-callback',
		body: defined({
			url: documentUrl(parsed.url),
			webhook_name: webhookName(parsed.webhook_name),
			auth_token: parsed.auth_token ?? '',
		}),
	});
	return SuccessOutput.parse(projectOk());
};

const getWebhook: Endpoint<
	typeof WebhookNameInput,
	typeof WebhookOutput
> = async (ctx, raw) => {
	const parsed = WebhookNameInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/api/v2/whisper-manage-callback',
		query: { webhook_name: webhookName(parsed.webhook_name) },
	});
	return WebhookOutput.parse(projectWebhook(body));
};

const updateWebhook: Endpoint<
	typeof WebhookWriteInput,
	typeof SuccessOutput
> = async (ctx, raw) => {
	const parsed = WebhookWriteInput.parse(raw);
	await call(ctx, {
		method: 'PUT',
		path: '/api/v2/whisper-manage-callback',
		body: defined({
			url: documentUrl(parsed.url),
			webhook_name: webhookName(parsed.webhook_name),
			auth_token: parsed.auth_token ?? '',
		}),
	});
	return SuccessOutput.parse(projectOk());
};

const deleteWebhook: Endpoint<
	typeof WebhookNameInput,
	typeof SuccessOutput
> = async (ctx, raw) => {
	const parsed = WebhookNameInput.parse(raw);
	await call(ctx, {
		method: 'DELETE',
		path: '/api/v2/whisper-manage-callback',
		query: { webhook_name: webhookName(parsed.webhook_name) },
	});
	return SuccessOutput.parse(projectOk());
};

export const llmwhispererEndpointsNested = {
	usage: { get: getUsage, stats: usageStats },
	whisper: {
		start: startWhisper,
		status: whisperStatus,
		detail: whisperDetail,
		text: whisperText,
	},
	highlights: { get: highlights },
	webhooks: {
		register: registerWebhook,
		get: getWebhook,
		update: updateWebhook,
		delete: deleteWebhook,
	},
} as const;
