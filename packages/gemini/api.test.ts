import 'dotenv/config';
import { createCorsair } from 'corsair/core';
import { GeminiEndpointOutputSchemas as Out } from './endpoints/types';
import { gemini } from './index';

const key = process.env.GEMINI_API_KEY;
// Paid: a few cents for the image, the speech and a 3-second 360p video.
const paid = Boolean(key) && process.env.GEMINI_LIVE_PAID === '1';
if (!key) {
	console.warn('GEMINI_API_KEY is not set: skipping the live Gemini tests.');
} else if (!paid) {
	console.warn('GEMINI_LIVE_PAID is not 1: skipping the paid Gemini tests.');
}

const { api } = createCorsair({
	plugins: [gemini({ key: key ?? 'none' })],
}).gemini;
const ask = (text: string) => [{ role: 'user' as const, parts: [{ text }] }];
const contents = ask('What is 2 + 2? Reply with the number only.');

beforeEach(() => {
	// No database: an operation's event is not stored, and core says so.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

(key ? describe : describe.skip)('Gemini, live and free', () => {
	it('models', async () => {
		const { models } = Out.listModels.parse(
			await api.models.listModels({ pageSize: 1000 }),
		);
		const names = models.map((m) => m.name);
		// Every model the plugin names has to exist.
		const schema = await import('./schema/models');
		for (const id of [
			...schema.GEMINI_TEXT_MODELS,
			...schema.GEMINI_EMBEDDING_MODELS,
			...schema.GEMINI_IMAGE_MODELS,
			...schema.GEMINI_VIDEO_MODELS,
			...schema.GEMINI_SPEECH_MODELS,
		]) {
			expect(names).toContain(`models/${id}`);
		}
		const one = Out.getModel.parse(
			await api.models.getModel({ model: names[0]! }),
		);
		expect(one.name).toBe(names[0]);
	});

	it('countTokens, alone and as a whole request', async () => {
		const alone = Out.countTokens.parse(
			await api.content.countTokens({ contents }),
		);
		const whole = await api.content.countTokens({
			contents,
			systemInstruction: { parts: [{ text: 'Be terse and polite.' }] },
		});
		expect(alone.totalTokens).toBeGreaterThan(0);
		expect(whole.totalTokens).toBeGreaterThan(0);
	});

	it('voices and files', async () => {
		const { voices } = Out.listVoices.parse(
			await api.audio.listVoices({
				gender: ['male'],
				language_code: ['en-US', 'en-GB'],
				page_size: 5,
			}),
		);
		expect(voices).toHaveLength(5);
		expect(voices.every((v) => v.gender === 'male')).toBe(true);
		Out.listFiles.parse(await api.files.list({}));
	});

	it('refuses a wrong key', async () => {
		const wrong = createCorsair({ plugins: [gemini({ key: 'nope' })] });
		await expect(wrong.gemini.api.models.listModels({})).rejects.toThrow(
			/API key not valid/i,
		);
	});
});

(paid ? describe : describe.skip)('Gemini, live and paid', () => {
	it('generateContent, with search', async () => {
		const out = Out.generateContent.parse(
			await api.content.generateContent({ contents }),
		);
		expect(out.text).toContain('4');
		const searched = await api.content.generateContent({
			contents: ask('What is the newest stable TypeScript?'),
			tools: [{ googleSearch: {} }],
		});
		expect(searched.candidates?.length).toBeGreaterThan(0);
	}, 120_000);

	it('embeddings from both models', async () => {
		// The default model ignores a setting sent in the wrong place without an
		// error, so check what came back, not only that something did.
		const plain = await api.content.embedContent({ content: contents[0]! });
		const document = Out.embedContent.parse(
			await api.content.embedContent({
				content: contents[0]!,
				taskType: 'RETRIEVAL_DOCUMENT',
				outputDimensionality: 768,
			}),
		);
		expect(plain.embedding.values).toHaveLength(3072);
		expect(document.embedding.values).toHaveLength(768);
		expect(document.embedding.values[0]).not.toBeCloseTo(
			plain.embedding.values[0]!,
			5,
		);
		const many = Out.batchEmbedContents.parse(
			await api.content.batchEmbedContents({
				model: 'gemini-embedding-2',
				contents: [contents[0]!, contents[0]!],
				outputDimensionality: 768,
			}),
		);
		expect(many.embeddings.map((e) => e.values.length)).toEqual([768, 768]);
	}, 60_000);

	it('interactions: in the background, read, continued, deleted', async () => {
		const started = Out.createInteraction.parse(
			await api.interactions.create({
				model: 'gemini-3.8-flash',
				input: 'What is 2 + 2? Reply with the number only.',
				background: true,
			}),
		);
		const id = started.id!;
		let now = started;
		while (now.status === 'in_progress') {
			await new Promise((resolve) => setTimeout(resolve, 1_000));
			now = Out.getInteraction.parse(await api.interactions.get({ id }));
		}
		expect(now.text).toContain('4');
		const next = await api.interactions.create({
			model: 'gemini-3.8-flash',
			input: 'Add 3 to that. Reply with the number only.',
			previous_interaction_id: id,
		});
		expect(next.text).toContain('7');
		await api.interactions.delete({ id: next.id! });
		await api.interactions.delete({ id });
		await expect(api.interactions.get({ id })).rejects.toThrow();
	}, 120_000);

	it('decisions of all three kinds', async () => {
		const { answers, usage } = Out.createDecision.parse(
			await api.decisions.create({
				input: 'The blue mug I ordered arrived cracked.',
				questions: {
					damaged: { type: 'noul', instructions: 'Did it arrive damaged?' },
					team: {
						type: 'choice',
						instructions: 'Which team handles it?',
						criteria: { returns: 'Broken items', billing: 'Payments' },
					},
					anger: {
						type: 'score',
						instructions: 'How angry is the writer?',
						criteria: ['calm', 'annoyed', 'furious'],
					},
				},
			}),
		);
		expect(answers.damaged?.noul).toBeGreaterThan(0.8);
		expect(answers.team?.choice).toBe('returns');
		expect(answers.anger?.score).toBeLessThan(1.5);
		expect(usage?.total_input_tokens).toBeGreaterThan(0);
	}, 60_000);

	it('an image', async () => {
		const out = Out.generateImage.parse(
			await api.images.generateImage({ prompt: 'A plain blue square' }),
		);
		expect(out.images).toHaveLength(1);
	}, 300_000);

	it('speech', async () => {
		const out = Out.generateSpeech.parse(
			await api.audio.generateSpeech({ text: 'Hello.', style: 'calm' }),
		);
		const wav = Buffer.from(out.contentBase64 ?? '', 'base64');
		expect(wav.subarray(0, 4).toString()).toBe('RIFF');
	}, 120_000);

	it('a file: uploaded, read by the model, deleted', async () => {
		const file = Out.uploadFile.parse(
			await api.files.upload({
				file: {
					base64: Buffer.from('{"code word":"heron"}').toString('base64'),
					filename: 'note.json',
					contentType: 'application/json',
				},
			}),
		);
		const out = await api.content.generateContent({
			contents: [
				{
					role: 'user',
					parts: [
						{ fileData: { fileUri: file.uri!, mimeType: 'application/json' } },
						{ text: 'What is the code word?' },
					],
				},
			],
		});
		expect(out.text?.toLowerCase()).toContain('heron');
		await api.files.delete({ name: file.name });
	}, 120_000);

	it('a video', async () => {
		const started = Out.generateVideos.parse(
			await api.videos.generateVideos({
				prompt: 'A marble rolling along a wooden track',
				durationSeconds: 3,
				resolution: '360p',
			}),
		);
		const out = Out.waitForVideo.parse(
			await api.videos.waitForVideo({ interactionId: started.interactionId }),
		);
		expect(out.error).toBeUndefined();
		const mp4 = Buffer.from(
			out.data?.video_file?.contentBase64 ?? '',
			'base64',
		);
		expect(mp4.subarray(4, 8).toString()).toBe('ftyp');
	}, 360_000);
});
