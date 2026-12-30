import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { TimelinesaiContext } from '..';
import {
	projectAccounts,
	projectChats,
	projectFile,
	projectFiles,
	projectMessages,
	projectMessageUid,
	projectWebhook,
	projectWebhooks,
	timelinesDigits,
	timelinesEvent,
	timelinesFileUid,
	timelinesHttpsUrl,
	timelinesMessageUid,
	timelinesPhone,
	timelinesRequest,
	timelinesText,
} from '../client';
import {
	AccountsOutput,
	ChatMessageInput,
	ChatsOutput,
	CreateWebhookInput,
	EmptyInput,
	FileInput,
	FileOutput,
	FilesOutput,
	MessagesInput,
	MessagesOutput,
	OkOutput,
	PageInput,
	PhoneMessageInput,
	SentOutput,
	UpdateWebhookInput,
	WebhookIdInput,
	WebhookOutput,
	WebhooksOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	TimelinesaiContext,
	z.input<I>,
	z.output<O>
>;

const accounts: Endpoint<typeof EmptyInput, typeof AccountsOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await timelinesRequest<unknown>({
		method: 'GET',
		path: '/whatsapp_accounts',
		key: ctx.key,
	});
	return AccountsOutput.parse(projectAccounts(body));
};

const chats: Endpoint<typeof PageInput, typeof ChatsOutput> = async (
	ctx,
	raw,
) => {
	const input = PageInput.parse(raw);
	if (
		input.page !== undefined &&
		(!Number.isInteger(input.page) || input.page < 1)
	) {
		throw new Error('page is invalid');
	}
	const body = await timelinesRequest<unknown>({
		method: 'GET',
		path: '/chats',
		key: ctx.key,
		...(input.page ? { query: { page: String(input.page) } } : {}),
	});
	return ChatsOutput.parse(projectChats(body));
};

const messages: Endpoint<typeof MessagesInput, typeof MessagesOutput> = async (
	ctx,
	raw,
) => {
	const input = MessagesInput.parse(raw);
	const body = await timelinesRequest<unknown>({
		method: 'GET',
		path: `/chats/${timelinesDigits(input.chat_id, 'chat_id')}/messages`,
		key: ctx.key,
		...(input.before_message !== undefined
			? {
					query: {
						before_message: timelinesMessageUid(input.before_message),
					},
				}
			: {}),
	});
	return MessagesOutput.parse(projectMessages(body));
};

const sendChat: Endpoint<typeof ChatMessageInput, typeof SentOutput> = async (
	ctx,
	raw,
) => {
	const input = ChatMessageInput.parse(raw);
	const body = await timelinesRequest<unknown>({
		method: 'POST',
		path: `/chats/${timelinesDigits(input.chat_id, 'chat_id')}/messages`,
		key: ctx.key,
		body: { text: timelinesText(input.text) },
	});
	return SentOutput.parse(projectMessageUid(body));
};

const sendPhone: Endpoint<typeof PhoneMessageInput, typeof SentOutput> = async (
	ctx,
	raw,
) => {
	const input = PhoneMessageInput.parse(raw);
	const body = await timelinesRequest<unknown>({
		method: 'POST',
		path: '/messages',
		key: ctx.key,
		body: {
			phone: timelinesPhone(input.phone),
			text: timelinesText(input.text),
		},
	});
	return SentOutput.parse(projectMessageUid(body));
};

const files: Endpoint<typeof EmptyInput, typeof FilesOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await timelinesRequest<unknown>({
		method: 'GET',
		path: '/files',
		key: ctx.key,
	});
	return FilesOutput.parse(projectFiles(body));
};

const file: Endpoint<typeof FileInput, typeof FileOutput> = async (
	ctx,
	raw,
) => {
	const input = FileInput.parse(raw);
	const body = await timelinesRequest<unknown>({
		method: 'GET',
		path: `/files/${timelinesFileUid(input.file_uid)}`,
		key: ctx.key,
	});
	return FileOutput.parse(projectFile(body));
};

const removeFile: Endpoint<typeof FileInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const input = FileInput.parse(raw);
	await timelinesRequest({
		method: 'DELETE',
		path: `/files/${timelinesFileUid(input.file_uid)}`,
		key: ctx.key,
	});
	return OkOutput.parse({ ok: true });
};

const hooks: Endpoint<typeof EmptyInput, typeof WebhooksOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await timelinesRequest<unknown>({
		method: 'GET',
		path: '/webhooks',
		key: ctx.key,
	});
	return WebhooksOutput.parse(projectWebhooks(body));
};

const hook: Endpoint<typeof WebhookIdInput, typeof WebhookOutput> = async (
	ctx,
	raw,
) => {
	const input = WebhookIdInput.parse(raw);
	const body = await timelinesRequest<unknown>({
		method: 'GET',
		path: `/webhooks/${timelinesDigits(input.webhook_id, 'webhook_id')}`,
		key: ctx.key,
	});
	return WebhookOutput.parse(projectWebhook(body));
};

const createHook: Endpoint<
	typeof CreateWebhookInput,
	typeof WebhookOutput
> = async (ctx, raw) => {
	const input = CreateWebhookInput.parse(raw);
	const body = await timelinesRequest<unknown>({
		method: 'POST',
		path: '/webhooks',
		key: ctx.key,
		body: {
			event_type: timelinesEvent(input.event_type),
			url: timelinesHttpsUrl(input.url),
		},
	});
	return WebhookOutput.parse(projectWebhook(body));
};

const updateHook: Endpoint<
	typeof UpdateWebhookInput,
	typeof WebhookOutput
> = async (ctx, raw) => {
	const input = UpdateWebhookInput.parse(raw);
	const body = await timelinesRequest<unknown>({
		method: 'PUT',
		path: `/webhooks/${timelinesDigits(input.webhook_id, 'webhook_id')}`,
		key: ctx.key,
		body: { enabled: input.enabled },
	});
	return WebhookOutput.parse(projectWebhook(body));
};

const removeHook: Endpoint<typeof WebhookIdInput, typeof OkOutput> = async (
	ctx,
	raw,
) => {
	const input = WebhookIdInput.parse(raw);
	await timelinesRequest({
		method: 'DELETE',
		path: `/webhooks/${timelinesDigits(input.webhook_id, 'webhook_id')}`,
		key: ctx.key,
	});
	return OkOutput.parse({ ok: true });
};

export const timelinesaiEndpointsNested = {
	accounts: { list: accounts },
	chats: { list: chats, messages, send: sendChat },
	messages: { send: sendPhone },
	files: { list: files, get: file, delete: removeFile },
	webhooks: {
		list: hooks,
		get: hook,
		create: createHook,
		update: updateHook,
		delete: removeHook,
	},
} as const;
