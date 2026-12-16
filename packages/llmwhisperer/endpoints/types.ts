import { z } from 'zod';

const hash = z.string().min(1);

export const EmptyInput = z.object({});
export const SuccessOutput = z.object({ success: z.literal(true) });

export const WhisperInput = z.object({
	url: z.string().min(1),
	mode: z.string().min(1).optional(),
	output_mode: z.string().min(1).optional(),
	tag: z.string().min(1).optional(),
	webhook_name: z
		.string()
		.min(1)
		.optional()
		.describe('Registered webhook to call when extraction finishes'),
	add_line_nos: z
		.boolean()
		.optional()
		.describe('Save line metadata so highlights.get works for this document'),
});
export const WhisperOutput = z.object({
	whisper_hash: z.string().optional(),
	status: z.string().optional(),
});

export const HashInput = z.object({ whisper_hash: hash });
export const StatusOutput = z.object({
	status: z.string().optional(),
	message: z.string().optional(),
});
export const DetailOutput = z.object({
	whisper_hash: z.string().optional(),
	mode: z.string().optional(),
	tag: z.string().optional(),
	processed_pages: z.number().optional(),
	requested_pages: z.number().optional(),
	total_pages: z.number().optional(),
	processing_time_in_seconds: z.number().optional(),
});
export const TextOutput = z.object({ text: z.string() });
export const HighlightInput = HashInput.extend({ lines: z.string().min(1) });
export const HighlightOutput = z.object({
	lines: z.array(
		z.object({
			line: z.string(),
			page: z.number().optional(),
			base_y: z.number().optional().describe('Bottom y of the line box'),
			height: z.number().optional(),
			page_height: z.number().optional(),
		}),
	),
});

export const UsageOutput = z.object({
	subscription_plan: z.string().optional(),
	monthly_quota: z.number().optional(),
	daily_quota: z.number().optional(),
	current_page_count: z.number().optional(),
	today_page_count: z.number().optional(),
	overage_page_count: z.number().optional(),
});
export const UsageStatsInput = z.object({
	tag: z.string().min(1),
	from_date: z.string().min(1).optional(),
	to_date: z.string().min(1).optional(),
});
export const UsageStatsOutput = z.object({
	tag: z.string().optional(),
	start_date: z.string().optional(),
	end_date: z.string().optional(),
	usage: z.array(
		z.object({
			pages_processed: z.number().optional(),
			service_type: z.string().optional(),
		}),
	),
});

export const WebhookNameInput = z.object({ webhook_name: z.string().min(1) });
export const WebhookWriteInput = z.object({
	webhook_name: z.string().min(1),
	url: z.string().min(1),
	auth_token: z.string().optional(),
});
export const WebhookOutput = z.object({
	webhook_name: z.string().optional(),
	url: z.string().optional(),
});

export const EndpointInputSchemas = {
	'usage.get': EmptyInput,
	'usage.stats': UsageStatsInput,
	'whisper.start': WhisperInput,
	'whisper.status': HashInput,
	'whisper.detail': HashInput,
	'whisper.text': HashInput,
	'highlights.get': HighlightInput,
	'webhooks.register': WebhookWriteInput,
	'webhooks.get': WebhookNameInput,
	'webhooks.update': WebhookWriteInput,
	'webhooks.delete': WebhookNameInput,
};

export const EndpointOutputSchemas = {
	'usage.get': UsageOutput,
	'usage.stats': UsageStatsOutput,
	'whisper.start': WhisperOutput,
	'whisper.status': StatusOutput,
	'whisper.detail': DetailOutput,
	'whisper.text': TextOutput,
	'highlights.get': HighlightOutput,
	'webhooks.register': SuccessOutput,
	'webhooks.get': WebhookOutput,
	'webhooks.update': SuccessOutput,
	'webhooks.delete': SuccessOutput,
};
