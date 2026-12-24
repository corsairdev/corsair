import { GeminiEndpointOutputSchemas } from './endpoints/types';
import { geminiWith } from './test-utils';

const contents = [{ role: 'user' as const, parts: [{ text: 'hi' }] }];
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47]).toString('base64');

afterEach(() => jest.restoreAllMocks());

describe('content', () => {
	it('uses the default model when none is given', async () => {
		const { api, sent } = geminiWith(() => ({
			totalTokens: 1,
			embedding: { values: [1] },
		}));
		await api.content.generateContent({ contents });
		await api.content.countTokens({ contents });
		await api.content.embedContent({ content: contents[0]! });
		expect(sent.map((s) => s.path)).toEqual([
			'/v1beta/models/gemini-3.5-flash-lite:generateContent',
			'/v1beta/models/gemini-3.5-flash-lite:countTokens',
			'/v1beta/models/gemini-embedding-001:embedContent',
		]);
		expect(sent[0]?.headers.get('x-goog-api-key')).toBe('test-key');
	});

	it('takes a model id the way listModels returns it', async () => {
		const { api, sent } = geminiWith(() => ({ totalTokens: 1 }));
		await api.content.countTokens({
			model: 'models/gemini-3.8-flash',
			contents,
		});
		expect(sent[0]?.path).toBe('/v1beta/models/gemini-3.8-flash:countTokens');
	});

	it('refuses a model id that would change the path', async () => {
		const { api, sent } = geminiWith(() => ({}));
		await expect(
			api.content.countTokens({ model: '../files/abc', contents }),
		).rejects.toThrow('A model id such as');
		expect(sent).toHaveLength(0);
	});

	it('sends tools, thinking and files, and keeps stripFences to itself', async () => {
		const { api, sent } = geminiWith(() => ({
			candidates: [
				{
					content: {
						parts: [
							{ text: 'hidden reasoning', thought: true },
							{ text: '```ts\nconst value = 1;\n```' },
						],
					},
				},
			],
		}));
		const request = {
			contents: [
				{
					role: 'user' as const,
					parts: [
						{ text: 'x' },
						{ fileData: { fileUri: 'https://g/files/a', mimeType: 'a/b' } },
						{ thoughtSignature: 'sig', functionCall: { name: 'f', args: {} } },
						{ videoMetadata: { startOffset: '1s' } },
					],
				},
			],
			tools: [{ googleSearch: {} }, { functionDeclarations: [{ name: 'f' }] }],
			generationConfig: { thinkingConfig: { thinkingLevel: 'LOW' as const } },
			store: false as const,
		};
		const out = await api.content.generateContent({
			...request,
			stripFences: true,
		});
		expect(sent[0]?.body).toEqual(request);
		expect(out.text).toBe('const value = 1;');
	});

	it('will not ask Google to keep a copy', async () => {
		const { api, sent } = geminiWith(() => ({}));
		await expect(
			// unknown: the type refuses it too; an agent's JSON has no types.
			api.content.generateContent({
				contents,
				store: true as unknown as false,
			}),
		).rejects.toThrow();
		expect(sent).toHaveLength(0);
	});

	it('refuses tools that act on other systems', async () => {
		const { api, sent } = geminiWith(() => ({}));
		await expect(
			api.content.generateContent({
				contents,
				// unknown: the type refuses it too; an agent's JSON has no types.
				tools: [{ mcpServers: [{ name: 'x' }] }] as unknown as [],
			}),
		).rejects.toThrow('mcpServers');
		expect(sent).toHaveLength(0);
	});

	it('returns the finish reason when thinking left no room for an answer', async () => {
		const { api } = geminiWith(() => ({
			candidates: [{ content: { role: 'model' }, finishReason: 'MAX_TOKENS' }],
		}));
		const out = await api.content.generateContent({ contents });
		expect(out.text).toBeUndefined();
		expect(out.candidates?.[0]?.finishReason).toBe('MAX_TOKENS');
		GeminiEndpointOutputSchemas.generateContent.parse(out);
	});

	it('counts a whole request when it has a system instruction', async () => {
		const { api, sent } = geminiWith(() => ({ totalTokens: 3 }));
		const systemInstruction = { parts: [{ text: 'be terse' }] };
		await api.content.countTokens({ contents, systemInstruction });
		expect(sent[0]?.body).toEqual({
			generateContentRequest: {
				model: 'models/gemini-3.5-flash-lite',
				contents,
				systemInstruction,
			},
		});
	});

	it('embeds several texts as one vector each', async () => {
		const { api, sent } = geminiWith(() => ({
			embeddings: [{ values: [1] }, { values: [2] }],
		}));
		const out = await api.content.batchEmbedContents({
			model: 'gemini-embedding-2',
			contents: [{ parts: [{ text: 'a' }] }, { parts: [{ text: 'b' }] }],
			outputDimensionality: 768,
		});
		expect(sent[0]?.path).toBe(
			'/v1beta/models/gemini-embedding-2:batchEmbedContents',
		);
		expect(sent[0]?.body).toEqual({
			requests: ['a', 'b'].map((text) => ({
				model: 'models/gemini-embedding-2',
				content: { parts: [{ text }] },
				outputDimensionality: 768,
			})),
		});
		expect(out.embeddings).toHaveLength(2);
	});
});

describe('images', () => {
	it('returns the finished image, not the drafts made while thinking', async () => {
		const { api, sent } = geminiWith(() => ({
			candidates: [
				{
					content: {
						parts: [
							{
								thought: true,
								inlineData: { mimeType: 'image/png', data: 'x' },
							},
							{ inlineData: { mimeType: 'image/png', data: PNG } },
						],
					},
				},
			],
		}));
		const out = await api.images.generateImage({
			prompt: 'a cat',
			referenceImages: [
				{ mimeType: 'image/jpeg', data: 'old' },
				{ base64: PNG, contentType: 'image/png' },
			],
			generationConfig: {
				imageConfig: { aspectRatio: '16:9' },
				responseModalities: ['TEXT'],
			},
		});
		expect(out.images).toEqual([{ mimeType: 'image/png', contentBase64: PNG }]);
		expect(sent[0]?.path).toBe(
			'/v1beta/models/gemini-nano-banana-3:generateContent',
		);
		expect(sent[0]?.body).toEqual({
			contents: [
				{
					role: 'user',
					parts: [
						{ text: 'a cat' },
						{ inlineData: { mimeType: 'image/jpeg', data: 'old' } },
						{ inlineData: { mimeType: 'image/png', data: PNG } },
					],
				},
			],
			generationConfig: {
				imageConfig: { aspectRatio: '16:9' },
				// An image model asked for text alone returns no image.
				responseModalities: ['IMAGE'],
			},
		});
	});
});

describe('decisions', () => {
	const answers = {
		broken: { type: 'noul', noul: 0.99, confidence: 0.99 },
		team: {
			type: 'choice',
			choice: 'returns',
			confidence: 0.9,
			probabilities: { returns: 0.9, billing: 0.1 },
		},
	};
	const questions = {
		broken: { type: 'noul' as const, instructions: 'Is it broken?' },
		team: {
			type: 'choice' as const,
			instructions: 'Which team?',
			criteria: { returns: 'Broken items', billing: '' },
		},
	};

	it('asks several questions at once', async () => {
		const usage = { total_input_tokens: 178 };
		const { api, sent } = geminiWith(() => ({ answers, usage }));
		const out = await api.decisions.create({ input: 'It cracked.', questions });
		expect(sent[0]).toMatchObject({
			method: 'POST',
			path: '/v1beta/decisions',
			body: { model: 'gemini-decision-2', input: 'It cracked.', questions },
		});
		expect(out).toEqual({ answers, usage });
	});

	it('refuses a question Google would', async () => {
		const { api, sent } = geminiWith(() => ({ answers }));
		await expect(
			api.decisions.create({
				input: 'x',
				questions: { 'two words': questions.broken },
			}),
		).rejects.toThrow();
		await expect(
			api.decisions.create({
				input: 'x',
				questions: {
					a: { type: 'score', instructions: 'How bad?', criteria: ['one'] },
				},
			}),
		).rejects.toThrow();
		expect(sent).toHaveLength(0);
	});
});

describe('an image given without a type', () => {
	it('gets the type its bytes say', async () => {
		const { api, sent } = geminiWith(() => ({ candidates: [] }));
		await api.images.generateImage({
			prompt: 'x',
			referenceImages: [{ base64: PNG }],
		});
		expect(JSON.stringify(sent[0]?.body)).toContain('"mimeType":"image/png"');
		await expect(
			api.images.generateImage({
				prompt: 'x',
				referenceImages: [{ base64: Buffer.from('hello').toString('base64') }],
			}),
		).rejects.toThrow('not an image Gemini can read');
		expect(sent).toHaveLength(1);
	});
});

describe('interactions', () => {
	const answer = {
		id: 'v1_abc',
		status: 'completed',
		steps: [
			{ type: 'user_input', content: [{ type: 'text', text: 'hi' }] },
			{ type: 'thought', summary: [{ type: 'text', text: 'hm' }] },
			{
				type: 'model_output',
				content: [
					{ type: 'text', text: 'hel' },
					{ type: 'text', text: 'lo' },
				],
			},
		],
	};

	it('runs one and joins the answer text only', async () => {
		const { api, sent } = geminiWith(() => answer);
		const input = { model: 'gemini-3.8-flash', input: 'hi', background: true };
		const out = await api.interactions.create(input);
		expect(sent[0]).toMatchObject({
			method: 'POST',
			path: '/v1beta/interactions',
			body: input,
		});
		expect(out.text).toBe('hello');
		GeminiEndpointOutputSchemas.createInteraction.parse(out);
	});

	it('reads, cancels and deletes by id', async () => {
		const { api, sent } = geminiWith((s) =>
			s.method === 'DELETE' ? {} : answer,
		);
		expect((await api.interactions.get({ id: 'v1_abc' })).text).toBe('hello');
		await api.interactions.cancel({ id: 'v1_abc' });
		expect(await api.interactions.delete({ id: 'v1_abc' })).toEqual({
			id: 'v1_abc',
			deleted: true,
		});
		expect(sent.map((s) => `${s.method} ${s.path}`)).toEqual([
			'GET /v1beta/interactions/v1_abc',
			'POST /v1beta/interactions/v1_abc/cancel',
			'DELETE /v1beta/interactions/v1_abc',
		]);
	});

	it('sends the token that goes on with an unfinished one', async () => {
		const { api, sent } = geminiWith(() => answer);
		const input = { model: 'm', input: 'x', continuation_token: 'tok' };
		await api.interactions.create(input);
		expect(sent[0]?.body).toEqual(input);
	});

	it('refuses an answer that is not an interaction', async () => {
		const { api } = geminiWith(() => ({ status: 123 }));
		await expect(api.interactions.get({ id: 'v1_abc' })).rejects.toThrow();
	});

	it('needs a model or an agent, and not both', async () => {
		const { api, sent } = geminiWith(() => answer);
		await expect(api.interactions.create({ input: 'x' })).rejects.toThrow(
			'either model or agent',
		);
		await expect(
			api.interactions.create({ input: 'x', model: 'a', agent: 'b' }),
		).rejects.toThrow('either model or agent');
		expect(sent).toHaveLength(0);
	});
});

describe('audio', () => {
	const spoken = {
		status: 'completed',
		model: 'gemini-3.8-flash-lite-tts',
		steps: [
			{
				type: 'model_output',
				content: [{ type: 'audio', mime_type: 'audio/wav', data: PNG }],
			},
		],
	};

	it('returns speech as a file', async () => {
		const { api, sent } = geminiWith(() => spoken);
		const out = await api.audio.generateSpeech({ text: 'Hi', style: 'calm' });
		expect(out).toMatchObject({
			contentBase64: PNG,
			contentType: 'audio/wav',
			filename: 'speech.wav',
			byteLength: 4,
		});
		expect(sent[0]?.body).toEqual({
			model: 'gemini-3.8-flash-lite-tts',
			store: false,
			input: [
				{
					type: 'user_input',
					content: [
						{
							type: 'text',
							text: 'Hi',
							annotations: [{ type: 'speech_metadata', style: 'calm' }],
						},
					],
				},
			],
			response_format: { type: 'audio', mime_type: 'audio/wav' },
			generation_config: { speech_config: [{ voice: 'Kore' }] },
		});
	});

	it('gives each speaker in a dialogue their voice', async () => {
		const { api, sent } = geminiWith(() => spoken);
		const speakers = [{ speaker: 'Joe', voice: 'Kore' }];
		await api.audio.generateSpeech({
			turns: [{ speaker: 'Joe', text: 'Hi' }],
			speakers,
		});
		expect(sent[0]?.body).toMatchObject({
			input: [
				{
					content: [
						{ annotations: [{ type: 'speech_metadata', speaker: 'Joe' }] },
					],
				},
			],
			generation_config: { speech_config: { speakers } },
		});
		await expect(
			api.audio.generateSpeech({
				turns: [{ speaker: 'Ann', text: 'Hi' }],
				speakers,
			}),
		).rejects.toThrow('needs a voice');
	});

	it('says so when no audio came back', async () => {
		const { api } = geminiWith(() => ({
			status: 'failed',
			errors: [{ message: 'blocked' }],
		}));
		await expect(api.audio.generateSpeech({ text: 'Hi' })).rejects.toThrow(
			'Gemini returned no audio (failed): blocked',
		);
	});

	it('repeats a list filter and answers no match with an empty list', async () => {
		const { api, sent } = geminiWith(() => ({}));
		const out = await api.audio.listVoices({
			language_code: ['en-US', 'en-GB'],
			page_size: 5,
		});
		expect(out).toEqual({ voices: [] });
		expect(sent[0]?.path).toBe(
			'/v1beta/voices?language_code=en-US&language_code=en-GB&page_size=5',
		);
	});
});

describe('files', () => {
	const file = {
		name: 'files/abc',
		uri: 'https://g/files/abc',
		state: 'ACTIVE',
	};

	it('uploads in two calls: open, then the bytes', async () => {
		const { api, sent } = geminiWith((_s, count) =>
			count === 1
				? new Response('', {
						headers: {
							'x-goog-upload-url':
								'https://generativelanguage.googleapis.com/upload/v1beta/files?upload_id=1&upload_protocol=resumable',
						},
					})
				: { file },
		);
		const out = await api.files.upload({
			file: { base64: PNG, filename: 'a.png', contentType: 'image/png' },
		});
		expect(out).toEqual(file);
		expect(sent[0]).toMatchObject({
			path: '/upload/v1beta/files',
			body: { file: { display_name: 'a.png' } },
		});
		expect(sent[0]?.headers.get('x-goog-upload-header-content-length')).toBe(
			'4',
		);
		expect(sent[1]?.path).toBe(
			'/upload/v1beta/files?upload_id=1&upload_protocol=resumable',
		);
		expect(sent[0]?.headers.get('x-goog-upload-header-content-type')).toBe(
			'image/png',
		);
		expect((sent[1]?.body as Blob).size).toBe(4);
	});

	it('sends a JSON file as it is', async () => {
		const json = '{"code":"heron"}';
		const { api, sent } = geminiWith((_s, count) =>
			count === 1
				? new Response('', {
						headers: {
							'x-goog-upload-url':
								'https://generativelanguage.googleapis.com/upload/x',
						},
					})
				: { file },
		);
		await api.files.upload({
			file: {
				base64: Buffer.from(json).toString('base64'),
				contentType: 'application/json',
			},
		});
		expect(await (sent[1]?.body as Blob).text()).toBe(json);
		expect(sent[0]?.headers.get('x-goog-upload-header-content-type')).toBe(
			'application/json',
		);
	});

	it('never sends the file or the key to an address outside Google', async () => {
		for (const address of [
			'https://evil.test/up',
			'https://generativelanguage.googleapis.com.evil.test/up',
		]) {
			const { api, sent } = geminiWith(
				() => new Response('', { headers: { 'x-goog-upload-url': address } }),
			);
			await expect(api.files.upload({ file: { base64: PNG } })).rejects.toThrow(
				'did not return an upload address',
			);
			expect(sent).toHaveLength(1);
			jest.restoreAllMocks();
		}
	});

	it('lists, reads and deletes', async () => {
		const { api, sent } = geminiWith((s) =>
			s.path.includes('abc') && s.method === 'GET' ? file : {},
		);
		expect(await api.files.list({ pageSize: 5 })).toEqual({ files: [] });
		expect(await api.files.get({ name: 'files/abc' })).toEqual(file);
		expect(await api.files.delete({ name: 'abc' })).toEqual({
			name: 'files/abc',
			deleted: true,
		});
		expect(sent.map((s) => `${s.method} ${s.path}`)).toEqual([
			'GET /v1beta/files?pageSize=5',
			'GET /v1beta/files/abc',
			'DELETE /v1beta/files/abc',
		]);
	});
});

describe('models', () => {
	it('lists and reads', async () => {
		const { api, sent } = geminiWith(() => ({ name: 'models/m', models: [] }));
		await api.models.listModels({});
		await api.models.getModel({ model: 'models/m' });
		expect(sent.map((s) => s.path)).toEqual([
			'/v1beta/models',
			'/v1beta/models/m',
		]);
	});
});

describe('errors', () => {
	const failing = (status: number, message: string) =>
		geminiWith(() =>
			Response.json({ error: { code: status, message } }, { status }),
		);

	it('does not retry a prepaid project that ran out of money', async () => {
		const { api, sent } = failing(402, 'Your prepayment credits are depleted.');
		await expect(
			api.content.generateContent({ contents }),
		).rejects.toMatchObject({
			status: 402,
			message: expect.stringContaining('prepayment credits are depleted'),
		});
		expect(sent).toHaveLength(1);
	});

	it('does not start a second interaction after a server error', async () => {
		const { api, sent } = failing(503, 'overloaded');
		await expect(
			api.interactions.create({ model: 'm', input: 'x' }),
		).rejects.toMatchObject({ status: 503 });
		await expect(
			api.videos.generateVideos({ prompt: 'x' }),
		).rejects.toMatchObject({ status: 503 });
		expect(sent).toHaveLength(2);
	});

	it('repeats a read and a generateContent that Google was too busy for', async () => {
		const { api, sent } = geminiWith((_s, count) =>
			count % 2
				? Response.json({ error: { message: 'overloaded' } }, { status: 503 })
				: { models: [], candidates: [] },
		);
		await api.models.listModels({});
		await api.content.generateContent({ contents });
		expect(sent).toHaveLength(4);
	});
});
