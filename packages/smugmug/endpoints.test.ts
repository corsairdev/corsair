import { logEventFromContext } from 'corsair/core';
import * as client from './client';
import { Album, Image, Node, Profile, User } from './endpoints';
import type { SmugMugContext } from './index';
import { smugmug, smugmugEndpointSchemas } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

jest.mock('./client', () => {
	const actual = jest.requireActual('./client');
	return {
		...actual,
		makeSmugMugRequest: jest.fn(),
		makeSmugMugUpload: jest.fn(),
	};
});

const mockedRequest = jest.mocked(client.makeSmugMugRequest);
const mockedUpload = jest.mocked(client.makeSmugMugUpload);
const mockedLog = jest.mocked(logEventFromContext);
const key = JSON.stringify({
	consumerKey: 'consumer',
	consumerSecret: 'consumer-secret',
	accessToken: 'access',
	accessTokenSecret: 'access-secret',
});
const ctx: SmugMugContext = {
	endpoints: {},
	$getAccountId: () => Promise.resolve('test-account'),
	key,
	options: {},
	keys: {
		get_dek: () => Promise.resolve('test-dek'),
		issue_new_dek: () => Promise.resolve('test-dek'),
		get_api_key: () => Promise.resolve(key),
		set_api_key: () => Promise.resolve(),
		get_webhook_signature: () => Promise.resolve(null),
		set_webhook_signature: () => Promise.resolve(),
	},
	db: {},
};
const response = {
	Response: { Uri: '/api/v2/test' },
	Code: 200,
	Message: 'Ok',
};

beforeEach(() => {
	mockedRequest.mockReset().mockResolvedValue(response);
	mockedUpload.mockReset().mockResolvedValue({
		stat: 'ok',
		method: 'smugmug.images.upload',
		Image: {
			ImageUri: '/api/v2/image/img-1',
			AlbumImageUri: '/api/v2/album/album-1/image/img-1',
			StatusImageReplaceUri: null,
			URL: 'https://photos.example.test/image',
		},
	});
	mockedLog.mockReset();
});

afterEach(() => jest.restoreAllMocks());

describe('documented request routes', () => {
	it('uses exact user, node, album, image, and profile methods, paths, query and body', async () => {
		await User.get(ctx, { nickname: 'ada' });
		await User.rootNode(ctx, { nickname: 'ada' });
		await User.albums(ctx, { nickname: 'ada', count: 10, start: 1 });
		await User.recentImages(ctx, { nickname: 'ada', count: 8, start: 9 });
		await Node.get(ctx, { nodeId: 'node-1' });
		await Node.children(ctx, { nodeId: 'node-1', count: 20, start: 1 });
		await Node.create(ctx, {
			nodeId: 'node-1',
			Type: 'Album',
			Name: 'New album',
			Privacy: 'Public',
		});
		await Node.update(ctx, { nodeId: 'node-1', Name: 'Updated node' });
		await Node.delete(ctx, { nodeId: 'node-1' });
		await Album.get(ctx, { albumKey: 'album-1' });
		await Album.images(ctx, { albumKey: 'album-1', count: 15, start: 16 });
		await Album.update(ctx, { albumKey: 'album-1', Name: 'Updated album' });
		await Album.delete(ctx, { albumKey: 'album-1' });
		await Image.get(ctx, { imageKey: 'image-1' });
		await Image.metadata(ctx, { imageKey: 'image-1' });
		await Image.sizes(ctx, { imageKey: 'image-1' });
		await Image.sizeDetails(ctx, { imageKey: 'image-1' });
		await Image.update(ctx, { imageKey: 'image-1', Caption: 'New caption' });
		await Image.delete(ctx, { imageKey: 'image-1' });
		await Profile.get(ctx, { nickname: 'ada' });
		await Profile.update(ctx, { nickname: 'ada', BioText: 'A short bio' });

		expect(mockedRequest.mock.calls.map(([, options]) => options)).toEqual([
			{ method: 'GET', path: '/api/v2/user/ada' },
			{ method: 'GET', path: '/api/v2/user/ada!rootnode' },
			{
				method: 'GET',
				path: '/api/v2/user/ada!albums',
				query: { count: 10, start: 1 },
			},
			{
				method: 'GET',
				path: '/api/v2/user/ada!recentimages',
				query: { count: 8, start: 9 },
			},
			{ method: 'GET', path: '/api/v2/node/node-1' },
			{
				method: 'GET',
				path: '/api/v2/node/node-1!children',
				query: { count: 20, start: 1 },
			},
			{
				method: 'POST',
				path: '/api/v2/node/node-1!children',
				body: { Type: 'Album', Name: 'New album', Privacy: 'Public' },
			},
			{
				method: 'PATCH',
				path: '/api/v2/node/node-1',
				body: { Name: 'Updated node' },
			},
			{ method: 'DELETE', path: '/api/v2/node/node-1' },
			{ method: 'GET', path: '/api/v2/album/album-1' },
			{
				method: 'GET',
				path: '/api/v2/album/album-1!images',
				query: { count: 15, start: 16 },
			},
			{
				method: 'PATCH',
				path: '/api/v2/album/album-1',
				body: { Name: 'Updated album' },
			},
			{ method: 'DELETE', path: '/api/v2/album/album-1' },
			{ method: 'GET', path: '/api/v2/image/image-1' },
			{ method: 'GET', path: '/api/v2/image/image-1!metadata' },
			{ method: 'GET', path: '/api/v2/image/image-1!sizes' },
			{ method: 'GET', path: '/api/v2/image/image-1!sizedetails' },
			{
				method: 'PATCH',
				path: '/api/v2/image/image-1',
				body: { Caption: 'New caption' },
			},
			{ method: 'DELETE', path: '/api/v2/image/image-1' },
			{ method: 'GET', path: '/api/v2/user/ada!profile' },
			{
				method: 'PATCH',
				path: '/api/v2/user/ada!profile',
				body: { BioText: 'A short bio' },
			},
		]);
		expect(mockedRequest).toHaveBeenCalledTimes(21);
		expect(mockedLog).toHaveBeenCalledTimes(21);
		expect(await Node.delete(ctx, { nodeId: 'node-2' })).toEqual(response);
	});

	it('uploads bytes with a separate host call and does not log file or metadata', async () => {
		const input = {
			fileBase64: 'aGVsbG8=',
			contentType: 'image/jpeg',
			fileName: 'private.jpg',
			albumUri: '/api/v2/album/album-1',
			caption: 'private caption',
		};
		await Image.upload(ctx, input);
		expect(mockedUpload).toHaveBeenCalledWith(key, input);
		expect(mockedLog).toHaveBeenCalledWith(
			ctx,
			'smugmug.image.upload',
			{},
			'completed',
		);
		expect(JSON.stringify(mockedLog.mock.calls)).not.toContain(
			'private caption',
		);
		expect(JSON.stringify(mockedLog.mock.calls)).not.toContain('aGVsbG8=');
	});

	it('rejects unknown fields and invalid identifiers before network I/O', async () => {
		const withUnknownField = { nickname: 'ada', password: 'nope' };
		await expect(User.get(ctx, withUnknownField)).rejects.toThrow();
		await expect(Node.get(ctx, { nodeId: '../private' })).rejects.toThrow();
		await expect(Album.update(ctx, { albumKey: 'album-1' })).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLog).not.toHaveBeenCalled();
	});

	it('keeps endpoint groups, schema registrations, and metadata synchronized', () => {
		const plugin = smugmug();
		const endpointIds = Object.keys(smugmugEndpointSchemas).sort();
		expect(endpointIds).toHaveLength(22);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(
			endpointIds,
		);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(endpointIds);
		expect(plugin.webhooks).toEqual({});
	});
});
