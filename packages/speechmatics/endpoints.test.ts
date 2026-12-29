import { AuthMissingError, createCorsair } from 'corsair/core';
import { speechmatics, speechmaticsEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = speechmatics({ key });
const {
	speechmatics: { api },
} = createCorsair({ plugins: [plugin] });
type Case = {
	id: string;
	path: string;
	method: string;
	args: object;
	body: object | null;
	response: object;
	risk: string;
};
const cases = require('./wire-cases.json') as Case[];
function invoke(test: Case) {
	const [group = '', action = ''] = test.id.split('.');
	// Fixture names select different signatures at runtime. The cases check the wire request and result.
	const fn = (
		api as unknown as Record<
			string,
			Record<string, (args: object) => Promise<unknown>>
		>
	)[group]?.[action];
	if (!fn) throw new Error('Unknown operation');
	return fn(test.args);
}
function reply(value: object) {
	return 'audioBase64' in value
		? new Response(Buffer.from(String(value.audioBase64), 'base64'))
		: Response.json(value);
}
it('covers every operation', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(speechmaticsEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://asr.api.speechmatics.com' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ Authorization: 'Bearer fixture', Accept: 'application/json' },
	});
	expect(
		init?.body
			? JSON.parse(String((init.body as FormData).get('config')))
			: null,
	).toEqual(test.body);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof speechmaticsEndpointSchemas]
			?.riskLevel,
	).toBe(test.risk);
});
it.each(cases)(
	'$id rejects malformed and empty successes without replay',
	async (test) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null))
			.mockResolvedValueOnce(Response.json({ error: 'bad' }));
		await expect(invoke(test)).rejects.toThrow();
		await expect(invoke(test)).rejects.toThrow();
		expect(fetcher).toHaveBeenCalledTimes(2);
	},
);
it('exercises the live smoke through storage', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(cases[0]!.response));
	await smoke(key);
	expect(fetcher.mock.calls[0]?.[1]?.headers).toEqual({
		Authorization: 'Bearer fixture',
		Accept: 'application/json',
	});
});
for (const storage of [true, false]) {
	it.each([
		['default', true],
		['other', false],
		['default', undefined],
		['default', false],
	] as const)(
		'isolates %s explicit=%s with storage ' + storage,
		async (tenantId, hasExplicitAccount) => {
			// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
			const build = plugin.keyBuilder!;
			const ctx = {
				tenantId,
				...(hasExplicitAccount === undefined ? {} : { hasExplicitAccount }),
				keys: storage ? { get_api_key: async () => '' } : undefined,
			};
			const result = build(
				ctx as unknown as Parameters<typeof build>[0],
				'endpoint',
			);
			if (tenantId === 'default' && hasExplicitAccount === false)
				await expect(result).resolves.toBe(key);
			else await expect(result).rejects.toBeInstanceOf(AuthMissingError);
		},
	);
}
it.each([true, false])(
	'prefers stored credentials with explicit=%s',
	async (hasExplicitAccount) => {
		const build = plugin.keyBuilder!;
		await expect(
			build(
				{
					tenantId: 'default',
					hasExplicitAccount,
					keys: { get_api_key: async () => 'stored' },
				} as unknown as Parameters<typeof build>[0],
				'endpoint',
			),
		).resolves.toBe('stored');
	},
);
it.each(['7234', '!@!!'])(
	'omits sensitive provider echoes for %s',
	async (value) => {
		const {
			speechmatics: { api: client },
		} = createCorsair({ plugins: [speechmatics({ key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.jobs
			.list({ limit: 5, include_deleted: false })
			.catch((e: unknown) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 7000 });
		expect(JSON.stringify(error) + String(error)).not.toContain(value);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it.each([302, 503, 0])(
	'never follows redirects or retries ambiguous writes (%i)',
	async (status) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		if (status)
			fetcher.mockResolvedValueOnce(
				new Response(null, {
					status,
					headers: { Location: 'https://example.org' },
				}),
			);
		else fetcher.mockRejectedValueOnce(new Error('private'));
		await expect(invoke(cases.at(-1)!)).rejects.toThrow(/before resubmitting/);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('rejects unknown inputs without sending them', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		invoke({ ...cases[0]!, args: { ...cases[0]!.args, extra: '' } }),
	).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it('sends local bytes and never adds a fetch URL for file jobs', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'job1' }));
	await api.jobs.submit({
		audioBase64: 'AAH/',
		filename: 'clip.wav',
		transcription_config: { language: 'en' },
	});
	const body = fetcher.mock.calls[0]?.[1]?.body as FormData;
	const file = body.get('data_file') as File;
	expect(file.name).toBe('clip.wav');
	expect([...new Uint8Array(await file.arrayBuffer())]).toEqual([0, 1, 255]);
	expect(JSON.parse(String(body.get('config')))).toEqual({
		type: 'transcription',
		transcription_config: { language: 'en' },
	});
});

it('preserves spoken and written word timings for enhanced entities', async () => {
	const fixture = cases.find((c) => c.id === 'transcripts.get')!;
	const word = (content: string, start_time: number, end_time: number) => ({
		type: 'word',
		start_time,
		end_time,
		alternatives: [
			{ content, confidence: 0.95, language: 'en', speaker: 'S1' },
		],
	});
	const entity = {
		type: 'entity',
		start_time: 0,
		end_time: 1,
		entity_class: 'number',
		spoken_form: [word('twenty', 0, 0.6), word('two', 0.6, 1)],
		written_form: [word('22', 0, 1)],
	};
	const transcript = { ...fixture.response, results: [entity] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(transcript));
	await expect(invoke(fixture)).resolves.toEqual(transcript);
	wire.mockResolvedValueOnce(
		reply({
			...fixture.response,
			results: [
				{
					...entity,
					spoken_form: [{ ...word('two', 0, 1), start_time: 'invalid' }],
				},
			],
		}),
	);
	await expect(invoke(fixture)).rejects.toThrow();
});
