import type { ApiRequestOptions } from 'corsair/http';
import { request } from 'corsair/http';
import type { PerplexityAiContext } from '../index';
import { perplexityai } from '../index';
import { agentAnswer } from './answer';
import { perplexityAiOperation } from './manifest';
import { outputSchema } from './openapi-schema';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));
const transport = jest.mocked(request);
const plugin = perplexityai();
const { agent } = plugin.endpoints!;
// A context with only what these operations read.
const ctx = {
	key: 'pplx-test-key',
	endpoints: {},
	options: { authType: 'api_key' },
	$getAccountId: async () => 'test-account',
	db: {},
} as unknown as PerplexityAiContext;
// `unknown` values: the tests compare what goes out, and its fields differ per operation.
const sent = () =>
	(transport.mock.calls.at(-1)![1] as ApiRequestOptions).body as Record<
		string,
		unknown
	>;

const page = (id: number, url = `https://example.com/${id}`) => ({
	id,
	title: `Page ${id}`,
	url,
	date: '2026-12-01',
	snippet: 'x'.repeat(5000),
	source: 'web',
});
const message = (text: string) => ({
	type: 'message',
	id: 'msg_1',
	role: 'assistant',
	status: 'completed',
	content: [{ type: 'output_text', text, annotations: [] }],
});
// `unknown` items: each test builds only the fields of a step that agentAnswer reads.
const run = (output: unknown[], extra: object = {}) =>
	({
		id: 'resp_1',
		status: 'completed',
		model: 'openai/gpt-6-luna',
		output,
		usage: { input_tokens: 1, output_tokens: 2, total_tokens: 3 },
		error: null,
		incomplete_details: null,
		...extra,
	}) as Parameters<typeof agentAnswer>[0];

beforeEach(() => {
	transport.mockReset();
	transport.mockResolvedValue(run([], { status: 'queued' }));
});

describe('an answer in short', () => {
	it('keeps the text and the pages it cites, not the search hits', async () => {
		transport.mockResolvedValue(
			run([
				{ type: 'search_results', results: [page(1), page(2)] },
				{ type: 'search_results', results: [page(3)] },
				message('Rust checks ownership [web:3], Zig does not [web:1].'),
			]),
		);
		const answer = await agent.getAnswer(ctx, { id: 'resp_1' });
		expect(answer).toEqual({
			id: 'resp_1',
			status: 'completed',
			answer: 'Rust checks ownership [web:3], Zig does not [web:1].',
			sources: [1, 3].map((id) => ({
				id: `web:${id}`,
				title: `Page ${id}`,
				url: `https://example.com/${id}`,
				date: '2026-12-01',
			})),
			sources_found: 3,
			model: 'openai/gpt-6-luna',
			usage: { input_tokens: 1, output_tokens: 2, total_tokens: 3 },
		});
		expect(outputSchema('agent.getAnswer').safeParse(answer).success).toBe(
			true,
		);
	});

	it('finds the pages a named model links to', () => {
		const short = agentAnswer(
			run([
				{
					type: 'search_results',
					results: [page(1, 'https://example.com/'), page(2), page(3)],
				},
				message('Rust checks ownership ([Page 2](https://example.com/2)).'),
			]),
		);
		expect(short.sources?.map(({ url }) => url)).toEqual([
			'https://example.com/2',
		]);
	});

	it('reads the plain numbers of effort fast', () => {
		const short = agentAnswer(
			run([
				{ type: 'search_results', results: [page(1), page(2), page(3)] },
				message('Canberra is the capital.[2]'),
			]),
		);
		expect(short.sources?.map(({ id }) => id)).toEqual(['web:2']);
		const linked = agentAnswer(
			run([
				{ type: 'search_results', results: [page(1), page(2)] },
				message('See [2](https://example.com/1).'),
			]),
		);
		expect(linked.sources?.map(({ id }) => id)).toEqual(['web:1']);
	});

	it('takes the citations Perplexity attaches to the text', () => {
		const noted = message('Zig has no borrow checker.');
		const [part] = noted.content;
		const short = agentAnswer(
			run([
				{ type: 'search_results', results: [page(1), page(2)] },
				{
					...noted,
					content: [
						{
							...part,
							annotations: [{ type: 'url_citation', url: page(2).url }],
						},
					],
				},
			]),
		);
		expect(short.sources?.map(({ id }) => id)).toEqual(['web:2']);
	});

	it('returns something that is not a run as it came', async () => {
		transport.mockResolvedValue({ detail: 'moved' });
		await expect(agent.getAnswer(ctx, { id: 'resp_1' })).resolves.toEqual({
			detail: 'moved',
		});
	});

	it('keeps the sources of the other searches, and people apart from pages', () => {
		const short = agentAnswer(
			run([
				{ type: 'search_results', results: [page(3)] },
				{
					type: 'people_search_results',
					results: [page(3, 'https://example.com/in/ada')],
				},
				message('Ada leads the team [people:3].'),
			]),
		);
		expect(short.sources).toEqual([
			{
				id: 'people:3',
				title: 'Page 3',
				url: 'https://example.com/in/ada',
				date: '2026-12-01',
			},
		]);
		expect(short.sources_found).toBe(2);
		expect(
			agentAnswer(
				run([
					{
						type: 'finance_results',
						results: [
							{
								category: 'quote',
								content: '1',
								sources: ['https://example.com/quote'],
							},
						],
					},
					{
						type: 'image_search_results',
						results: [
							{ title: 'Tower', origin_url: 'https://example.com/tower' },
						],
					},
					message('It is 1 [finance:1].'),
				]),
			).sources,
		).toEqual([
			{ url: 'https://example.com/quote' },
			{ title: 'Tower', url: 'https://example.com/tower' },
		]);
	});

	it('lists what was found once when nothing is cited', () => {
		const many = Array.from({ length: 80 }, (_, i) => page(i + 1));
		const short = agentAnswer(
			run([
				{ type: 'search_results', results: [...many, page(81, many[0]!.url)] },
				{
					type: 'fetch_url_results',
					contents: [
						{ url: many[0]!.url, title: 'Again', snippet: 'x' },
						{ url: 'https://example.com/read', title: 'Read', snippet: 'x' },
					],
				},
				message('No marks.'),
			]),
		);
		expect(short.sources_found).toBe(81);
		expect(short.sources).toHaveLength(50);
	});

	it('has no answer until the run ends', () => {
		expect(
			agentAnswer(
				run([{ type: 'search_results', results: [page(1)] }, message('Half')], {
					status: 'in_progress',
				}),
			),
		).toMatchObject({
			status: 'in_progress',
			answer: null,
			sources: [],
			sources_found: 1,
		});
	});

	it('hands over the calls a run stopped for, not the ones it made itself', () => {
		const call = (name: string) => ({
			type: 'function_call',
			name,
			call_id: name,
			arguments: '{}',
		});
		const stopped = agentAnswer(run([message('One moment.'), call('mine')]));
		expect(stopped.calls).toEqual([call('mine')]);
		expect(
			agentAnswer(run([call('fetch_url'), message('Done.')])),
		).not.toHaveProperty('calls');
	});

	it('says why a run failed', () => {
		expect(
			agentAnswer(
				run([], { status: 'failed', error: { message: 'Out of steps' } }),
			),
		).toMatchObject({ answer: null, error: { message: 'Out of steps' } });
	});
});

describe('long runs', () => {
	it('starts research in the background, and never otherwise', async () => {
		const started = await agent.research(ctx, { input: 'x' });
		expect(started).toMatchObject({ id: 'resp_1', status: 'queued' });
		expect(sent()).toEqual({
			input: 'x',
			effort: 'medium',
			max_steps: 30,
			background: true,
			store: true,
		});
		await expect(
			agent.research(ctx, { input: 'x', background: false } as never),
		).rejects.toThrow(/unknown field/);
	});

	it('gives a named model the web, unless other tools are named', async () => {
		const model = 'anthropic/claude-sonnet-5-5';
		await agent.research(ctx, { input: 'x', model, max_steps: 5 });
		expect(sent()).toMatchObject({
			model,
			max_steps: 5,
			tools: [{ type: 'web_search' }, { type: 'fetch_url' }],
		});
		expect(sent()).not.toHaveProperty('effort');
		const tools = [{ type: 'finance_search' as const }];
		await agent.research(ctx, { input: 'x', model, tools });
		expect(sent().tools).toEqual(tools);
	});

	it('runs agent.create in the background unless its answer is not kept', async () => {
		await agent.create(ctx, { input: 'x', effort: 'high' });
		expect(sent().background).toBe(true);
		await agent.create(ctx, { input: 'x', effort: 'high', background: false });
		expect(sent().background).toBe(false);
		await agent.create(ctx, { input: 'x', effort: 'high', store: false });
		expect(sent().background).toBe(false);
	});

	it('refuses a background run nobody could read', async () => {
		await expect(
			agent.create(ctx, {
				input: 'x',
				effort: 'high',
				background: true,
				store: false,
			}),
		).rejects.toThrow(/never show its answer/);
		expect(transport).not.toHaveBeenCalled();
	});

	it('keeps its defaults when a field is set to undefined', async () => {
		await agent.research(ctx, { input: 'x', effort: undefined });
		expect(sent()).toMatchObject({ effort: 'medium', max_steps: 30 });
		await agent.create(ctx, {
			input: 'x',
			effort: 'high',
			background: undefined,
		});
		expect(sent().background).toBe(true);
	});

	it('names operations, arguments and states that exist', () => {
		const meta = plugin.endpointMeta!;
		const jobs = Object.entries(meta).flatMap(([id, entry]) =>
			'job' in entry && entry.job ? [[id, entry.job] as const] : [],
		);
		expect(jobs.map(([id]) => id).sort()).toEqual([
			'agent.create',
			'agent.research',
			'batches.create',
		]);
		// A report that ran out of tokens is cut short: not a finished job.
		for (const id of ['agent.create', 'agent.research'] as const)
			expect(meta[id]?.job?.status.failed).toContain('incomplete');
		for (const [, { idPath, status, cancel }] of jobs) {
			expect(idPath).toBe('id');
			expect(perplexityAiOperation(status.op).input.properties).toHaveProperty(
				status.idArg,
			);
			expect(meta[status.op as 'agent.getAnswer']?.riskLevel).toBe('read');
			expect(perplexityAiOperation(cancel!.op).input.properties).toHaveProperty(
				cancel!.idArg,
			);
		}
	});
});
