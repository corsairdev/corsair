import { AuthMissingError, createCorsair } from 'corsair/core';
import { ideogram, ideogramEndpointSchemas } from './index';
import { smoke } from './smoke';

const key = 'fixture';
const plugin = ideogram({ key });
const {
	ideogram: { api },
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
const multipartFields: Record<string, string[]> = {
	'image.preciseEditAuto': ['image', 'reference_images', 'mask'],
	'image.preciseEditIdeogram46': ['image', 'reference_images', 'mask'],
	'image.preciseEditIdeogram45': ['image', 'reference_images', 'mask'],
	'image.generateAuto': ['images'],
	'image.generateIdeogram46': ['images', 'mask'],
	'image.generateIdeogram45': ['images', 'mask'],
	'image.generateIdeogram3': ['style_reference_images'],
	'image.generateIdeogram3Character': [
		'character_reference_images',
		'character_reference_mask',
		'style_reference_images',
	],
	'image.generateIdeogram3CustomModel': ['style_reference_images'],
	'image.generateGptImage26Flare': ['images', 'mask'],
	'image.generateGptImage26Sunburst': ['images', 'mask'],
	'image.generateGptImage25Flare': ['images', 'mask'],
	'image.generateGptImage25Sunburst': ['images', 'mask'],
	'image.generateGptImage2': ['images', 'mask'],
	'image.generateNanoBanana2': ['images'],
	'image.generateNanoBanana21': ['images'],
	'image.generateNanoBananaPro': ['images'],
	'image.remixAuto': ['image'],
	'image.remixIdeogram46': ['image', 'reference_images'],
	'image.remixIdeogram45': ['image', 'reference_images'],
	'image.remixIdeogram4': ['image'],
	'image.remixIdeogram3': ['image', 'style_reference_images'],
	'image.remixIdeogram3Character': [
		'image',
		'character_reference_images',
		'character_reference_mask',
		'style_reference_images',
	],
	'image.remixIdeogram3CustomModel': ['image', 'style_reference_images'],
	'image.remixIdeogram2a': ['image'],
	'image.remixIdeogram2': ['image'],
	'image.inpaintIdeogram3': ['image', 'mask', 'style_reference_images'],
	'image.inpaintIdeogram3Character': [
		'image',
		'mask',
		'character_reference_images',
		'character_reference_mask',
		'style_reference_images',
	],
	'image.inpaintIdeogram3CustomModel': [
		'image',
		'mask',
		'style_reference_images',
	],
	'image.reframeIdeogram3': ['image', 'style_reference_images'],
	'image.reframeNanoBanana2': ['image'],
	'image.upscaleAuto': ['image'],
	'image.upscaleNanoBananaPro': ['image'],
	'image.upscaleTopazBloom2': ['image'],
	'image.upscaleTopazRedefine': ['image'],
	'image.upscaleTopazStandard2': ['image'],
	'image.upscaleTopazTextRefine': ['image'],
	'image.upscaleTopazWonder35': ['image'],
	'image.upscaleTopazWonder4': ['image'],
	'image.replaceBackgroundIdeogram3': ['image'],
	'image.replaceBackgroundIdeogram45': ['image', 'background_reference'],
	'image.replaceBackgroundGptImage2': ['image'],
	'image.removeBackgroundIdeogram1': ['image'],
	'image.removeObjectIdeogram1': ['image', 'mask'],
	'image.describeIdeogram4': ['image'],
	'image.describeIdeogram3': ['image'],
	'design.layerizeIdeogram3': ['image', 'font_candidate_files'],
	'video.generateAuto': [
		'image',
		'end_image',
		'reference_images',
		'reference_audios',
	],
	'video.generateGeminiOmniFlash12': ['frames', 'reference_images'],
	'video.generateHappyWan': [
		'image',
		'end_image',
		'reference_images',
		'reference_audios',
	],
	'video.generateKling3Standard': ['image', 'end_image'],
	'video.generateKling4': ['frames', 'reference_images'],
	'video.generateMinimaxH3': [
		'image',
		'end_image',
		'reference_images',
		'reference_audios',
	],
	'video.generatePVideo2Pro': [
		'frames',
		'reference_images',
		'reference_audios',
	],
	'video.generateSeedance25': [
		'image',
		'end_image',
		'reference_images',
		'reference_audios',
	],
	'video.generateSeedance25Flash': [
		'frames',
		'reference_images',
		'reference_audios',
	],
	'video.generateSeedance2': [
		'image',
		'end_image',
		'reference_images',
		'reference_audios',
	],
	'threeD.generateAuto': ['image'],
	'threeD.generateHunyuan3d31Pro': [
		'front_image',
		'left_image',
		'right_image',
		'back_image',
		'top_image',
		'bottom_image',
		'left_front_image',
		'right_front_image',
	],
	'threeD.generateHunyuan3d31Rapid': ['image'],
	'threeD.generateMeshy75': ['image', 'additional_views', 'texture_image'],
	'threeD.generateSeed3d3': [
		'front_image',
		'back_image',
		'left_image',
		'right_image',
		'top_image',
		'bottom_image',
	],
	'threeD.generateTripo31': [
		'front_image',
		'left_image',
		'back_image',
		'right_image',
	],
	'svg.generateIdeogramVector1': ['images'],
	'svg.vectorizeIdeogramVector1': ['image'],
	'tool.adResizer': ['image'],
	'tool.colorways': ['image', 'masks'],
	'tool.ghostMannequin': [
		'garment_images',
		'front_image',
		'back_image',
		'left_image',
		'right_image',
		'top_image',
		'bottom_image',
		'output_reference_image',
	],
	'tool.materialSwap': ['image', 'masks', 'materials'],
	'legacy.ideogramV4Generate': [],
	'legacy.ideogramV4AsyncGenerate': [],
	'legacy.ideogramV4GenerateTransparent': [],
	'legacy.ideogramV4AsyncGenerateTransparent': [],
	'legacy.textToImagePImageIdeogram': [],
	'legacy.asyncTextToImagePImageIdeogram': [],
	'legacy.ideogramV3Generate': [
		'style_reference_images',
		'character_reference_images',
		'character_reference_images_mask',
	],
	'legacy.ideogramV3GenerateTransparent': [],
	'legacy.edit': ['images'],
	'legacy.ideogramV4Remix': ['image'],
	'legacy.ideogramV3Inpaint': [
		'image',
		'mask',
		'style_reference_images',
		'character_reference_images',
		'character_reference_images_mask',
	],
	'legacy.ideogramV3Remix': [
		'image',
		'style_reference_images',
		'character_reference_images',
		'character_reference_images_mask',
	],
	'legacy.ideogramV4Describe': ['image_file'],
	'legacy.removeBackground': ['image'],
	'legacy.ideogramV3ReplaceBackground': ['image', 'style_reference_images'],
	'legacy.removeObject': ['image', 'mask'],
	'legacy.layerizeLogos': ['design_image', 'reference_images'],
	'legacy.ideogramV3Reframe': ['image', 'style_reference_images'],
	'legacy.asyncAdResizer': ['image'],
	'legacy.ideogramV3LayerizeText': ['image', 'font_candidate_files'],
	'legacy.postDatasetsDatasetIdUploadAssets': ['files'],
	'legacy.postEdit': ['image_file', 'mask'],
	'legacy.postRemix': ['image_file'],
	'legacy.postReframe': ['image_file'],
	'legacy.postDescribe': ['image_file'],
	'legacy.ideogramV3Edit': [
		'image',
		'mask',
		'style_reference_images',
		'character_reference_images',
		'character_reference_images_mask',
	],
	'legacy.postUpscale': ['image_file'],
};
function invoke(test: Case) {
	const [group = '', action = ''] = test.id.split('.');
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
	if (typeof value !== 'object') return Response.json(value);
	if ('httpStatus' in value)
		return new Response(null, { status: Number(value.httpStatus) });
	if ('text' in value && Object.keys(value).length === 1)
		return new Response(String(value.text));
	return Response.json(value);
}
it('covers every operation', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(ideogramEndpointSchemas).sort(),
	));
it.each(cases)('$id checks wire format, risk and output', async (test) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	await expect(invoke(test)).resolves.toEqual(test.response);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, init] = fetcher.mock.calls[0] ?? [];
	expect(url).toBe('https://api.ideogram.ai' + test.path);
	expect(init).toMatchObject({
		method: test.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(init?.headers).toEqual({
		...{ 'Api-Key': 'fixture' },
		...(test.body && !multipartFields[test.id]
			? {
					'Content-Type':
						typeof test.body === 'string' ? 'text/plain' : 'application/json',
				}
			: {}),
	});
	const files = multipartFields[test.id];
	if (files) {
		expect(init?.body).toBeInstanceOf(FormData);
		const data = init?.body as FormData;
		expect([...new Set(data.keys())].sort()).toEqual(
			Object.keys(test.body ?? {}).sort(),
		);
		for (const [field, value] of Object.entries(test.body ?? {})) {
			const entries = data.getAll(field);
			if (files.includes(field)) {
				const expected = Array.isArray(value) ? value : [value];
				expect(entries).toHaveLength(expected.length);
				for (const [i, part] of entries.entries()) {
					if (typeof part === 'string') throw new Error('Expected file');
					expect(part.name).toEqual(expected[i].filename);
					expect(part.type).toEqual(expected[i].mediaType);
					expect(
						Buffer.from(await part.arrayBuffer()).toString('base64'),
					).toEqual(expected[i].base64);
				}
			} else
				expect(entries).toEqual(
					Array.isArray(value) && value.every((x) => typeof x === 'string')
						? value
						: [
								typeof value === 'object'
									? JSON.stringify(value)
									: String(value),
							],
				);
		}
	} else
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			test.body,
		);
	expect(
		plugin.endpointMeta?.[test.id as keyof typeof ideogramEndpointSchemas]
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
	expect(fetcher.mock.calls[0]?.[1]?.headers).toEqual({ 'Api-Key': 'fixture' });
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
			ideogram: { api: client },
		} = createCorsair({ plugins: [ideogram({ key: value })] });
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('a'.repeat(80000) + value, {
				status: 429,
				statusText: value,
				headers: { 'Retry-After': '7' },
			}),
		);
		const error = await client.models.list({}).catch((e: unknown) => e);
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
it('passes a dry run flag without submitting a second job', async () => {
	const price = {
		object: 'price_quote',
		billing_identifier: 'generate',
		quantity: 1,
		usd_micros: 60000,
		credit_millis: 6000,
		qualifier: 'exact',
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(price));
	const entry = cases.find((x) => x.path === '/v2/image/generate/auto')!;
	await expect(
		invoke({ ...entry, args: { ...entry.args, dry_run: true } }),
	).resolves.toEqual(price);
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://api.ideogram.ai/v2/image/generate/auto?dry_run=true',
	);
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('waits through the workflow deadline and preserves only the timeout job ID', async () => {
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ generation_id: 'gen-1', error: 'private' },
				{ status: 504 },
			),
		);
	await expect(
		invoke(cases.find((t) => t.id === 'image.preciseEditAuto')!),
	).rejects.toMatchObject({
		status: 504,
		body: { generation_id: 'gen-1', error: 'Request failed' },
	});
	expect(timeout).toHaveBeenCalledWith(510000);
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it('refuses a streamed error while accepting image results and price quotes', async () => {
	const test = cases.find((t) => t.id === 'image.removeBackgroundIdeogram1')!;
	const image = {
		data: [{ url: 'https://example.org/img.png', is_image_safe: true }],
	};
	const quote = {
		object: 'price_quote',
		billing_identifier: 'price',
		quantity: 1,
		usd_micros: 1,
		credit_millis: 1,
		qualifier: 'exact',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ status_code: 503, error: 'private' }),
		)
		.mockResolvedValueOnce(Response.json(image))
		.mockResolvedValueOnce(Response.json(quote));
	await expect(invoke(test)).rejects.toMatchObject({
		status: 503,
		body: { error: 'Background removal failed' },
	});
	await expect(invoke(test)).resolves.toEqual(image);
	await expect(
		invoke({ ...test, args: { ...test.args, dry_run: true } }),
	).resolves.toEqual(quote);
});
const asset = { asset_type: 'ASSET', asset_id: 'asset-id' };
it.each([
	['video.generateGeminiOmniFlash12', { video_asset_identifier: asset }],
	['video.generateSeedance25Flash', { video_asset_identifier: asset }],
	['video.generateKling4', { frame_asset_identifiers: [asset] }],
] as const)('%s sends stored identifiers as JSON', async (id, fields) => {
	const test = cases.find((t) => t.id === id)!;
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(test.response));
	const body = { prompt: 'ocean', ...fields };
	await invoke({ ...test, args: { body } });
	const init = fetcher.mock.calls[0]?.[1];
	expect(init?.headers).toMatchObject({ 'Content-Type': 'application/json' });
	expect(JSON.parse(String(init?.body))).toEqual(body);
});
it('applies separate decoded byte limits for video frames and background removal', () => {
	const image = {
		filename: 'frame.png',
		mediaType: 'image/png',
		base64: 'A'.repeat(33333336),
	};
	expect(
		ideogramEndpointSchemas['video.generateSeedance25Flash'].input.safeParse({
			body: { prompt: 'ocean', frames: [image] },
		}).success,
	).toBe(true);
	expect(
		ideogramEndpointSchemas['image.removeBackgroundIdeogram1'].input.safeParse({
			body: { image },
		}).success,
	).toBe(false);
});
