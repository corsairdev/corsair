import { readFileSync } from 'node:fs';
import type { z } from 'zod';
import { endpoints } from './endpoints';

type Value = z.infer<ReturnType<typeof z.json>>;

// VideoAsk's own upload replies: "Create a question uploading media" and "Upload brand logo".
const fixture = JSON.parse(
	readFileSync(__dirname + '/uploads.json', 'utf8'),
) as { question: Record<string, Value>; image: Record<string, Value> };
// The handlers read the key alone from the bound context.
const ctx = { key: 'mock-access' } as never;
const file = {
	base64: Buffer.from('video bytes').toString('base64'),
	filename: 'intro.mp4',
	contentType: 'video/mp4',
};
const mock = () => jest.spyOn(globalThis, 'fetch');
const stored = () => new Response(null, { status: 204 });

it('creates a step, uploads its file and hides the upload form', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json(fixture.question, { status: 201 }))
		.mockResolvedValueOnce(stored());
	const step = await endpoints.questions.createFromFile(ctx, {
		form_id: 'f1',
		file,
		allowed_answer_media_types: ['video'],
	});
	expect(step.question_id).toBe(fixture.question.question_id);
	expect(step).not.toHaveProperty('media_upload');
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://api.videoask.com/questions',
	);
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
		form_id: 'f1',
		allowed_answer_media_types: ['video'],
		media_type: 'video',
		media_mime_type: 'video/mp4',
	});
	const [url, init] = spy.mock.calls[1]!;
	expect(String(url)).toBe(
		'https://videoask-uploads-prod.s3-accelerate.amazonaws.com/',
	);
	expect(new Headers(init?.headers).get('Authorization')).toBeNull();
	const body = init?.body as FormData;
	expect([...body.keys()].at(-1)).toBe('file');
	expect(body.get('key')).toMatch(/^raw\//);
	expect(await (body.get('file') as File).text()).toBe('video bytes');
});
it('says which step was made when its file fails to upload', async () => {
	mock()
		.mockResolvedValueOnce(Response.json(fixture.question, { status: 201 }))
		.mockResolvedValueOnce(new Response('private', { status: 403 }));
	await expect(
		endpoints.questions.createFromFile(ctx, { form_id: 'f1', file }),
	).rejects.toThrow(
		'Step ' + fixture.question.question_id + ' exists without its media',
	);
});
it('names the step when VideoAsk leaves out the upload form', async () => {
	const { media_upload: _, ...step } = fixture.question;
	mock().mockResolvedValueOnce(Response.json(step));
	await expect(
		endpoints.questions.createFromFile(ctx, { form_id: 'f1', file }),
	).rejects.toThrow(
		'Step ' + fixture.question.question_id + ' exists without its media',
	);
});
it('sends a file only to the VideoAsk bucket', async () => {
	const other = JSON.parse(
		JSON.stringify(fixture.question).replace(
			/https:\/\/videoask-uploads-prod[^"]*amazonaws\.com\//g,
			'https://files.example.org/',
		),
	);
	const spy = mock().mockResolvedValueOnce(Response.json(other));
	await expect(
		endpoints.questions.replaceMedia(ctx, { question_id: 'q1', file }),
	).rejects.toThrow('did not reach VideoAsk storage');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('replaces the media of a step', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json(fixture.question))
		.mockResolvedValueOnce(stored());
	await endpoints.questions.replaceMedia(ctx, { question_id: 'q1', file });
	expect(spy.mock.calls[0]![1]?.method).toBe('PATCH');
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://api.videoask.com/questions/q1',
	);
});
it('uploads a brand image and refuses other files', async () => {
	const png = { ...file, filename: 'logo.png', contentType: 'image/png' };
	const spy = mock()
		.mockResolvedValueOnce(Response.json(fixture.image, { status: 201 }))
		.mockResolvedValueOnce(stored());
	expect(
		await endpoints.brands.uploadImage(ctx, {
			file: png,
			organization_id: 'o1',
		}),
	).toEqual({ image_id: fixture.image.image_id });
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({
		extension: 'image/png',
	});
	expect(
		new Headers(spy.mock.calls[0]![1]?.headers).get('organization-id'),
	).toBe('o1');
	await expect(endpoints.brands.uploadImage(ctx, { file })).rejects.toThrow(
		'PNG, JPEG or ICO',
	);
	await expect(
		endpoints.questions.createFromFile(ctx, {
			form_id: 'f1',
			file: { ...file, contentType: 'text/plain' },
		}),
	).rejects.toThrow('video, audio or image');
	expect(spy).toHaveBeenCalledTimes(2);
});
it('keeps text and customer keys unchanged through a read and an edit', async () => {
	const text =
		'https://example.com/reset-password/{{token}}?token=abc and your code is 123456';
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json({
				question_id: 'q1',
				metadata: { text, secret: 'a', token: 'b', webhook_url: 'c' },
			}),
		)
		.mockResolvedValueOnce(Response.json({ question_id: 'q1' }));
	const step = await endpoints.questions.get(ctx, { question_id: 'q1' });
	expect(step.metadata).toEqual({
		text,
		secret: 'a',
		token: 'b',
		webhook_url: 'c',
	});
	await endpoints.questions.update(ctx, {
		question_id: 'q1',
		body: { metadata: { text: String(step.metadata?.text) } },
	});
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual({
		metadata: { text },
	});
});
it('refuses the hidden values it shows for webhooks', async () => {
	const spy = mock();
	await expect(
		endpoints.webhooks.save(ctx, {
			form_id: 'f1',
			tag: 'crm',
			body: {
				url: 'https://example.org/hook',
				event_types: ['form_response'],
				headers: { secret: '***' },
			},
		}),
	).rejects.toThrow('body.headers.secret');
	expect(spy).not.toHaveBeenCalled();
});
it('sends risky settings to their own operations', async () => {
	const spy = mock();
	for (const body of [
		{ are_answers_public: true },
		{ password: 'x' },
		{ expired_at: null },
	])
		await expect(
			// The compiler refuses these too. This checks the schema an agent's call meets.
			endpoints.forms.update(ctx, { form_id: 'f1', body } as never),
		).rejects.toThrow('Invalid VideoAsk forms.update input');
	await expect(
		endpoints.questions.update(ctx, {
			question_id: 'q1',
			body: { metadata: { amount: 5000 } },
		} as never),
	).rejects.toThrow('Invalid VideoAsk questions.update input');
	expect(spy).not.toHaveBeenCalled();
});

it('takes files over https only', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	const file = 'http://files.invalid/x.png';
	for (const upload of [
		() => endpoints.questions.createFromFile(ctx, { form_id: 'f1', file }),
		() => endpoints.questions.replaceMedia(ctx, { question_id: 'q1', file }),
		() => endpoints.brands.uploadImage(ctx, { file }),
	])
		await expect(upload()).rejects.toThrow('must stay on https');
	expect(spy).not.toHaveBeenCalled();
});
