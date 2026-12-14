import { z } from 'zod';

export const EmptyInput = z.object({});
export const PageInput = z.object({ page: z.number().optional() });
export const ChatInput = z.object({ chat_id: z.string() });
export const MessagesInput = z.object({
	chat_id: z.string(),
	/** Uid of the oldest message already read; returns older messages. */
	before_message: z.string().optional(),
});
export const FileInput = z.object({ file_uid: z.string() });
export const WebhookIdInput = z.object({ webhook_id: z.string() });
export const CreateWebhookInput = z.object({
	event_type: z.string(),
	url: z.string(),
});
export const UpdateWebhookInput = z.object({
	webhook_id: z.string(),
	enabled: z.boolean(),
});
export const ChatMessageInput = z.object({
	chat_id: z.string(),
	text: z.string(),
});
export const PhoneMessageInput = z.object({
	phone: z.string(),
	text: z.string(),
});

const Chat = z.object({
	id: z.string(),
	name: z.string().optional(),
	is_group: z.boolean().optional(),
});
const Message = z.object({
	uid: z.string(),
	from_me: z.boolean().optional(),
	timestamp: z.string().optional(),
});
const File = z.object({
	uid: z.string(),
	filename: z.string().optional(),
	size: z.number().optional(),
	mime_type: z.string().optional(),
});
const Account = z.object({
	status: z.string().optional(),
	account_name: z.string().optional(),
});
const Hook = z.object({
	id: z.string(),
	event_type: z.string().optional(),
	enabled: z.boolean().optional(),
});

export const ChatsOutput = z.object({
	chats: z.array(Chat),
	has_more_pages: z.boolean().optional(),
});
export const MessagesOutput = z.object({
	messages: z.array(Message),
	has_more_pages: z.boolean().optional(),
});
export const FilesOutput = z.object({ files: z.array(File) });
export const FileOutput = z.object({
	uid: z.string().optional(),
	filename: z.string().optional(),
	size: z.number().optional(),
	mime_type: z.string().optional(),
});
export const AccountsOutput = z.object({ accounts: z.array(Account) });
export const WebhooksOutput = z.object({ webhooks: z.array(Hook) });
export const WebhookOutput = z.object({
	id: z.string().optional(),
	event_type: z.string().optional(),
	enabled: z.boolean().optional(),
});
export const SentOutput = z.object({ message_uid: z.string().optional() });
export const OkOutput = z.object({ ok: z.literal(true) });

export const EndpointInputSchemas = {
	'accounts.list': EmptyInput,
	'chats.list': PageInput,
	'chats.messages': MessagesInput,
	'chats.send': ChatMessageInput,
	'messages.send': PhoneMessageInput,
	'files.list': EmptyInput,
	'files.get': FileInput,
	'files.delete': FileInput,
	'webhooks.list': EmptyInput,
	'webhooks.get': WebhookIdInput,
	'webhooks.create': CreateWebhookInput,
	'webhooks.update': UpdateWebhookInput,
	'webhooks.delete': WebhookIdInput,
};

export const EndpointOutputSchemas = {
	'accounts.list': AccountsOutput,
	'chats.list': ChatsOutput,
	'chats.messages': MessagesOutput,
	'chats.send': SentOutput,
	'messages.send': SentOutput,
	'files.list': FilesOutput,
	'files.get': FileOutput,
	'files.delete': OkOutput,
	'webhooks.list': WebhooksOutput,
	'webhooks.get': WebhookOutput,
	'webhooks.create': WebhookOutput,
	'webhooks.update': WebhookOutput,
	'webhooks.delete': OkOutput,
};
