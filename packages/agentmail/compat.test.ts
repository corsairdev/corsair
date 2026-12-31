import type {
	AgentMailEndpointInputs,
	AgentMailEndpointOutputs,
	AgentMailEndpoints,
	AgentMailMessage,
	AgentMailMessageSummary,
	AgentMailWebhookOutputs,
	AgentMailWebhookPayload,
	AgentMailWebhooks,
	MessageReceivedEvent,
	MessagesSendResponse,
} from './index';

// Code written for the three-operation version. `tsc` checks this file, so a
// name or a field that stops fitting fails the build.
const input: AgentMailEndpointInputs['messagesList'] = {
	inbox_id: 'a@agentmail.to',
	labels: ['unread'],
};
const sent: MessagesSendResponse = { message_id: '<m@x>', thread_id: 't' };
const payload: AgentMailWebhookPayload = {
	type: 'event',
	event_type: 'message.received',
	event_id: 'evt_1',
};

function subjects(list: AgentMailEndpointOutputs['messagesList']): string[] {
	return list.messages.map((message: AgentMailMessageSummary) => {
		const id: string = message.message_id;
		const labels: string[] = message.labels;
		const subject: string | undefined = message.subject;
		return subject ?? `${id} ${labels.join()}`;
	});
}
function body(message: AgentMailMessage): string {
	return message.extracted_text ?? message.text ?? message.message_id;
}
function sender(event: MessageReceivedEvent): string {
	return event.message.from;
}
type Kept = [
	AgentMailEndpoints['messagesGet'],
	AgentMailWebhooks['messageReceived'],
	AgentMailWebhookOutputs['messageReceived'],
];

it('keeps the types of the three-operation version', () => {
	const kept: Kept | undefined = undefined;
	expect(kept).toBeUndefined();
	expect(input.labels).toEqual(['unread']);
	expect(sent.message_id).toBe('<m@x>');
	expect(payload.event_id).toBe('evt_1');
	const message = {
		inbox_id: 'a@agentmail.to',
		thread_id: 't',
		message_id: '<m@x>',
		labels: ['unread'],
		timestamp: '2026-12-31T00:00:00Z',
		from: 'b@example.com',
		to: ['a@agentmail.to'],
		size: 1,
		updated_at: '2026-12-31T00:00:00Z',
		created_at: '2026-12-31T00:00:00Z',
	} as AgentMailMessage;
	expect(subjects({ count: 1, limit: 1, messages: [message] })).toEqual([
		'<m@x> unread',
	]);
	expect(body(message)).toBe('<m@x>');
	expect(sender({ message } as MessageReceivedEvent)).toBe('b@example.com');
});
