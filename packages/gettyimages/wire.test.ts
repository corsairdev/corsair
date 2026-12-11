import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { gettyimages } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(async () => {
		throw new Error('Unmocked Getty media download');
	}),
}));

const origin = 'https://api.gettyimages.com';
const tokenUrl = 'https://authentication.gettyimages.com/oauth2/token';
const key = 'mock-getty-app';
const apiSecret = 'mock-getty-secret';
function app() {
	return createCorsair({ plugins: [gettyimages({ key, apiSecret })] })
		.gettyimages.api;
}
function token() {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			access_token: 'mock-access',
			token_type: 'Bearer',
			expires_in: 1800,
		}),
	);
}
function reply(body: unknown, status = 200) {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(body, { status }));
}
function wire(method: string, path: string, bearer = 'mock-access') {
	const [url, req] = jest.mocked(fetch).mock.lastCall ?? [];
	expect(String(url)).toBe(origin + path);
	const headers = new Headers(req?.headers);
	expect(headers.get('Api-Key')).toBe(key);
	expect(headers.get('Authorization')).toBe(`Bearer ${bearer}`);
	expect(req?.method).toBe(method);
	return req;
}

it('mints the app token once and follows creative image pagination', async () => {
	const api = app();
	token();
	reply({
		result_count: 2,
		images: [{ id: '1359230786', title: 'Mountain landscape' }],
	});
	await expect(
		api.images.searchCreative({
			phrase: 'mountain landscape',
			page: 1,
			page_size: 1,
		}),
	).resolves.toMatchObject({ result_count: 2, images: [{ id: '1359230786' }] });
	const [url, request] = jest.mocked(fetch).mock.calls[0] ?? [];
	expect(url).toBe(tokenUrl);
	expect(request?.method).toBe('POST');
	expect(String(request?.body)).toBe(
		'client_id=mock-getty-app&client_secret=mock-getty-secret&grant_type=client_credentials',
	);
	wire(
		'GET',
		'/v3/search/images/creative?page=1&page_size=1&phrase=mountain+landscape',
	);
	reply({ result_count: 2, images: [{ id: '1298216761' }] });
	await expect(
		api.images.searchCreative({
			phrase: 'mountain landscape',
			page: 2,
			page_size: 1,
		}),
	).resolves.toHaveProperty('images.0.id', '1298216761');
	wire(
		'GET',
		'/v3/search/images/creative?page=2&page_size=1&phrase=mountain+landscape',
	);
	expect(fetch).toHaveBeenCalledTimes(3);
});

it('encodes more than one image and field in the SDK CSV format', async () => {
	token();
	reply({ images: [{ id: '1359230786' }, { id: '1298216761' }] });
	await expect(
		app().images.getMany({
			ids: ['1359230786', '1298216761'],
			fields: ['id', 'title'],
		}),
	).resolves.toHaveProperty('images.1.id', '1298216761');
	wire('GET', '/v3/images?ids=1359230786%2C1298216761&fields=id%2Ctitle');
});

it.each(['', ' ', '-'])(
	'preserves the vendor reason when the sent query is %j',
	async (phrase) => {
		token();
		reply({ message: 'The search phrase is invalid.' }, 400);
		await expect(app().images.searchCreative({ phrase })).rejects.toMatchObject(
			{
				status: 400,
				message: 'Getty Images HTTP 400: The search phrase is invalid.',
			},
		);
	},
);

it('preserves machine-readable token errors without exposing credentials', async () => {
	reply(
		{
			error: 'invalid_client',
			error_description: 'Application mock-getty-secret was rejected.',
		},
		401,
	);
	await expect(
		app().images.searchCreative({ phrase: 'mountain landscape' }),
	).rejects.toMatchObject({
		status: 401,
		message:
			'Getty Images token exchange failed (401): invalid_client: Application [REDACTED] was rejected.',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

describe('user OAuth', () => {
	const database = createTestDatabase();
	const corsair = createCorsair({
		plugins: [gettyimages({ authType: 'oauth_2' })],
		database: database.db,
		multiTenancy: true,
		kek: '0123456789abcdef0123456789abcdef',
	});
	beforeAll(async () => {
		await createIntegrationAndAccount(database.db, 'gettyimages', 'editor');
		await corsair.keys.gettyimages.issue_new_dek();
		await corsair.keys.gettyimages.set_client_id(key);
		await corsair.keys.gettyimages.set_client_secret(apiSecret);
		const { keys } = corsair.withTenant('editor').gettyimages;
		await keys.issue_new_dek();
		await keys.set_access_token('mock-editor');
	});
	afterAll(async () => database.cleanup());
	const api = () => corsair.withTenant('editor').gettyimages.api;

	it('adds multiple assets as a bare JSON array and deletes the same assets by query', async () => {
		reply(
			{ assets_added: [{ asset_id: '1359230786' }], assets_not_added: [] },
			201,
		);
		await expect(
			api().boardAssets.addMany({
				board_id: '78QWvmVUL0uLiz6ysQWqpA',
				body: [{ asset_id: '1359230786' }],
			}),
		).resolves.toHaveProperty('assets_added.0.asset_id', '1359230786');
		expect(
			wire('PUT', '/v3/boards/78QWvmVUL0uLiz6ysQWqpA/assets', 'mock-editor')
				?.body,
		).toBe('[{"asset_id":"1359230786"}]');
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(new Response(null, { status: 200 }));
		await expect(
			api().boardAssets.removeMany({
				board_id: '78QWvmVUL0uLiz6ysQWqpA',
				asset_ids: ['1359230786', '1298216761'],
			}),
		).resolves.toEqual({ ok: true, status: 200 });
		wire(
			'DELETE',
			'/v3/boards/78QWvmVUL0uLiz6ysQWqpA/assets?asset_ids=1359230786%2C1298216761',
			'mock-editor',
		);
	});

	it('follows a 303 license download internally and keeps its signed link private', async () => {
		const href =
			'https://media.gettyimages.com/asset?token=mock-signed-download';
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				new Response(null, { status: 303, headers: { Location: href } }),
			);
		jest.mocked(downloadPublicFile).mockResolvedValueOnce({
			bytes: Uint8Array.from([255, 216, 255, 217]),
			contentType: 'image/jpeg',
			url: href,
			filename: '1359230786.jpg',
		});
		await expect(
			api().images.download({ id: '1359230786', auto_download: true }),
		).resolves.toMatchObject({
			contentType: 'image/jpeg',
			filename: '1359230786.jpg',
			byteLength: 4,
		});
		expect(
			wire(
				'POST',
				'/v3/downloads/images/1359230786?auto_download=true',
				'mock-editor',
			)?.redirect,
		).toBe('manual');
		expect(downloadPublicFile).toHaveBeenCalledWith(href);
	});

	it('reports a CDN failure without replaying the paid download', async () => {
		const href =
			'https://media.gettyimages.com/asset?token=mock-signed-download';
		reply({ uri: href });
		jest
			.mocked(downloadPublicFile)
			.mockRejectedValueOnce(new Error('Could not download the file (403).'));
		await expect(api().images.download({ id: '1359230786' })).resolves.toEqual({
			downloadError: 'Could not download the file (403).',
		});
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('rejects unknown nested board fields with a validation reason', async () => {
		await expect(
			api().boards.create({
				body: { name: 'Creative inspiration', typo: true },
			} as never),
		).rejects.toThrow('Unknown input fields');
		expect(fetch).not.toHaveBeenCalled();
	});
});
