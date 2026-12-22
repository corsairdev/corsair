import { logEventFromContext } from 'corsair/core';
import type { GranolaMcpContext } from '../index';
import { granolaMcpEndpointsNested } from './index';
import type { GranolaMcpEndpointInputs } from './types';
import { MeetingsCreateFromTranscriptInputSchema } from './types';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core') as Record<string, unknown>;
	return { ...actual, logEventFromContext: jest.fn() };
});

const fetchMock = jest.fn<
	Promise<Response>,
	Parameters<typeof globalThis.fetch>
>();

function sseResult(text: string): Response {
	const payload = {
		jsonrpc: '2.0',
		id: 1,
		result: { content: [{ type: 'text', text }] },
	};
	return new Response(`event: message\ndata: ${JSON.stringify(payload)}\n\n`, {
		status: 200,
		headers: { 'content-type': 'text/event-stream' },
	});
}

const ctx = { key: 'token-123' } as never as GranolaMcpContext;

// unknown: each endpoint takes its own input type; the table below pairs
// every operation with a valid input for it.
type AnyEndpoint = (ctx: GranolaMcpContext, input: unknown) => Promise<unknown>;

function endpointAt(path: string): AnyEndpoint {
	const [group, name] = path.split('.') as [string, string];
	const groupMap = granolaMcpEndpointsNested[
		group as keyof typeof granolaMcpEndpointsNested
	] as Record<string, AnyEndpoint>;
	return groupMap[name]!;
}

// Every operation, the Granola tool it must call, a valid input, and an
// input Granola's schema rejects. Fake IDs and text only.
const cases: {
	[K in keyof GranolaMcpEndpointInputs]: {
		tool: string;
		valid: GranolaMcpEndpointInputs[K];
		invalid: unknown;
	};
} = {
	'meetings.list': {
		tool: 'list_meetings',
		valid: {
			time_range: 'last_30_days',
			limit: 10,
			involvement: { captured_by_me: true },
		},
		invalid: { time_range: 'yesterday' },
	},
	'meetings.search': {
		tool: 'search_meetings',
		valid: { query: 'pricing', from_date: '2026-12-01', limit: 5 },
		invalid: { limit: 'five' },
	},
	'meetings.get': {
		tool: 'get_meetings',
		valid: { meeting_ids: ['not_abc123'], attachments: 'count' },
		invalid: { meeting_ids: Array.from({ length: 11 }, (_, i) => `not_${i}`) },
	},
	'meetings.query': {
		tool: 'query_granola_meetings',
		valid: {
			query: 'What did we decide about pricing?',
			document_ids: ['not_abc123'],
		},
		invalid: {},
	},
	'meetings.getTranscript': {
		tool: 'get_meeting_transcript',
		valid: {
			meeting_id: 'not_abc123',
			max_chars: 5000,
			include_timestamps: true,
		},
		invalid: { meeting_id: 'not_abc123', max_chars: 10 },
	},
	'meetings.getAttachment': {
		tool: 'get_meeting_attachment',
		valid: { meeting_id: 'not_abc123', include_images: false },
		invalid: { include_images: 'no' },
	},
	'meetings.generateSummary': {
		tool: 'generate_summary',
		valid: { meeting_id: 'not_abc123', template_id: 'tpl-1' },
		invalid: { meeting_id: 42 },
	},
	'meetings.updateTitle': {
		tool: 'update_meeting_title',
		valid: { meeting_id: 'not_abc123', title: 'Pricing review' },
		invalid: { meeting_id: 'not_abc123' },
	},
	'meetings.updatePrivateNotes': {
		tool: 'update_private_notes',
		valid: {
			meeting_id: 'not_abc123',
			operations: [{ op: 'append', text: '- Follow up on pricing' }],
			purpose: 'notes',
		},
		invalid: { meeting_id: 'not_abc123', operations: [{ op: 'delete' }] },
	},
	'meetings.updateSummary': {
		tool: 'update_summary',
		valid: {
			meeting_id: 'not_abc123',
			operations: [{ op: 'replace', old_text: 'Q1', new_text: 'Q2' }],
		},
		invalid: { meeting_id: 'not_abc123', operations: [] },
	},
	'meetings.createFromTranscript': {
		tool: 'create_meeting_note_from_transcript',
		valid: {
			title: 'Planning call',
			meeting_started_at: '2026-12-01T09:30:00Z',
			transcript: 'Alice [00:00]: Hello.\nBob [00:05]: Hi.',
			attendees: [{ email: 'alice@example.com', name: 'Alice' }],
		},
		invalid: {
			transcript: 'Alice [00:00]: Hello.',
			attendees: [{ email: 'not-an-email' }],
		},
	},
	'transcripts.search': {
		tool: 'search_transcripts',
		valid: { query: 'next steps', limit: 2 },
		invalid: { attendee_emails: 'alice@example.com' },
	},
	'folders.list': {
		tool: 'list_meeting_folders',
		valid: { query: 'customer', limit: 3, offset: 0 },
		invalid: { offset: -1 },
	},
	'folders.create': {
		tool: 'create_folder',
		valid: { title: 'Customer calls', visibility: 'private' },
		invalid: { title: 'Customer calls', visibility: 'public' },
	},
	'folders.update': {
		tool: 'update_folder',
		valid: { folder_id: 'fol_abc123', title: 'Renamed' },
		invalid: { title: 'Renamed' },
	},
	'folders.addNote': {
		tool: 'add_note_to_folder',
		valid: { note_id: 'not_abc123', folder_id: 'fol_abc123' },
		invalid: { note_id: 'not_abc123' },
	},
	'folders.removeNote': {
		tool: 'remove_note_from_folder',
		valid: { note_id: 'not_abc123', folder_id: 'fol_abc123' },
		invalid: { folder_id: 'fol_abc123' },
	},
	'templates.list': {
		tool: 'list_templates',
		valid: { include_instructions: true },
		invalid: { include_instructions: 'yes' },
	},
	'account.getInfo': {
		tool: 'get_account_info',
		valid: {},
		invalid: null,
	},
	'account.getAgentBrief': {
		tool: 'get_agent_brief',
		valid: { fields: ['role_and_scope', 'glossary'] },
		invalid: { fields: 'role' },
	},
};

beforeEach(() => {
	fetchMock.mockReset();
	jest.mocked(logEventFromContext).mockReset();
	globalThis.fetch = fetchMock as typeof globalThis.fetch;
});

describe.each(Object.entries(cases))(
	'%s',
	(operation, { tool, valid, invalid }) => {
		it(`calls the ${tool} tool with the validated input and returns its result`, async () => {
			fetchMock.mockResolvedValueOnce(sseResult('fake reply'));

			const result = await endpointAt(operation)(ctx, valid);

			expect(result).toEqual({
				content: [{ type: 'text', text: 'fake reply' }],
			});
			expect(fetchMock).toHaveBeenCalledTimes(1);
			const body = JSON.parse(String(fetchMock.mock.calls[0]![1]?.body));
			expect(body.params).toEqual({ name: tool, arguments: valid });
		});

		it('records the event without caller content', async () => {
			fetchMock.mockResolvedValueOnce(sseResult('fake reply'));

			await endpointAt(operation)(ctx, valid);

			expect(logEventFromContext).toHaveBeenCalledTimes(1);
			const [, eventType, payload, status] =
				jest.mocked(logEventFromContext).mock.calls[0]!;
			expect(eventType).toBe(`granolamcp.${operation}`);
			expect(status).toBe('completed');
			for (const key of Object.keys(payload as Record<string, unknown>)) {
				expect(['limit', 'offset']).toContain(key);
			}
		});

		it('rejects invalid input before calling Granola', async () => {
			await expect(endpointAt(operation)(ctx, invalid)).rejects.toThrow();
			expect(fetchMock).not.toHaveBeenCalled();
			expect(logEventFromContext).not.toHaveBeenCalled();
		});
	},
);

describe('input passthrough', () => {
	it('forwards a parameter Granola adds later instead of dropping it', async () => {
		fetchMock.mockResolvedValueOnce(sseResult('fake reply'));

		await endpointAt('meetings.search')(ctx, {
			query: 'x',
			future_param: true,
		});

		const body = JSON.parse(String(fetchMock.mock.calls[0]![1]?.body));
		expect(body.params.arguments).toEqual({ query: 'x', future_param: true });
	});
});

it('accepts up to 100,000 characters per transcript part', () => {
	const input = {
		...cases['meetings.createFromTranscript'].valid,
		transcript: 'a'.repeat(100_000),
	};
	expect(MeetingsCreateFromTranscriptInputSchema.safeParse(input).success).toBe(
		true,
	);
	expect(
		MeetingsCreateFromTranscriptInputSchema.safeParse({
			...input,
			transcript: input.transcript + 'a',
		}).success,
	).toBe(false);
});
