import { logEventFromContext } from 'corsair/core';
import * as client from './client';
import {
	Album,
	AlbumImage,
	AlbumTemplate,
	Cart,
	CatalogSku,
	Comment,
	Download,
	Folder,
	Guide,
	Image,
	Lookup,
	Node,
	Printmark,
	Profile,
	Search,
	Status,
	Task,
	Template,
	User,
	Watermark,
} from './endpoints';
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
	Response: {
		Locator: 'Resource',
		LocatorType: 'Object',
		Resource: {},
		UserTopKeywords: {},
		SiteSettings: {},
		BioImage: {},
		CoverImage: {},
		User: {},
		Uris: {},
		Node: {},
		Album: {},
		Image: {},
		AlbumImage: {},
		Folder: {},
		UserProfile: {},
		Uri: '/api/v2/test',
	},
	Code: 200,
	Message: 'Ok',
};

beforeEach(() => {
	mockedRequest.mockReset().mockImplementation(async (_key, options) => {
		if (options.path.endsWith('!children'))
			return { ...response, Response: { ...response.Response, Node: [] } };
		if (options.path.endsWith('!albums'))
			return { ...response, Response: { ...response.Response, Album: [] } };
		if (/!(recentimages|popularmedia|geomedia)$/.test(options.path))
			return { ...response, Response: { ...response.Response, Image: [] } };
		return response;
	});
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

	it('covers search, legacy folders, AlbumImages, comments, downloads, commerce, and utilities', async () => {
		await Search.albums(ctx, {
			Scope: '/api/v2/user/ada',
			Text: 'travel',
			SortMethod: 'Rank',
		});
		await Search.nodes(ctx, {
			Scope: '/api/v2/user/ada',
			SortMethod: 'LastUpdated',
			SortDirection: 'Ascending',
		});
		await Search.images(ctx, {
			Scope: '/api/v2/user/ada',
			Keywords: ['bird', 'nest'],
			Relevance: true,
			Type: 'Image',
			SortMethod: 'DateTaken',
			DateTakenStart: '2024-01-01T00:00:00Z',
		});
		await Folder.get(ctx, { nickname: 'ada', folderPath: 'Family/Photos' });
		await Folder.byId(ctx, { folderId: 'folder1' });
		await Folder.folders(ctx, {
			nickname: 'ada',
			folderPath: 'Family',
			folderId: 'folder1',
			count: 10,
			start: 1,
		});
		await Folder.albums(ctx, { nickname: 'ada', folderPath: 'Family' });
		await Folder.pages(ctx, { nickname: 'ada', folderPath: 'Family' });
		await Folder.list(ctx, { nickname: 'ada' });
		await Folder.albumList(ctx, { nickname: 'ada' });
		await Folder.search(ctx, {
			nickname: 'ada',
			folderPath: 'Family',
			Text: 'trip',
			SortMethod: 'Rank',
		});
		await Folder.parent(ctx, { nickname: 'ada', folderPath: 'Family/Photos' });
		await Folder.parents(ctx, { nickname: 'ada', folderPath: 'Family/Photos' });
		await Folder.size(ctx, {
			nickname: 'ada',
			folderPath: 'Family',
			depth: 'MAX',
		});
		await Folder.highlight(ctx, { nickname: 'ada', folderPath: 'Family' });
		await Folder.create(ctx, {
			nickname: 'ada',
			folderPath: 'Family',
			Name: 'New folder',
			UrlName: 'New-folder',
			Privacy: 'Public',
		});
		await Folder.createAlbum(ctx, {
			nickname: 'ada',
			folderPath: 'Family',
			NiceName: 'New-album',
			Title: 'New album',
			Privacy: 'Public',
		});
		await Folder.update(ctx, {
			nickname: 'ada',
			folderPath: 'Family/Photos',
			Description: 'Updated folder',
		});
		await Folder.delete(ctx, { nickname: 'ada', folderPath: 'Family/Photos' });
		await Album.prices(ctx, { albumKey: 'album-1', Currency: 'USD' });
		await Album.priceExclusions(ctx, { albumKey: 'album-1' });
		await Album.downloads(ctx, { albumKey: 'album-1', count: 10, start: 1 });
		await Album.requestDownload(ctx, {
			albumKey: 'album-1',
			Email: 'owner@example.test',
		});
		await Album.cancelDownloads(ctx, { albumKey: 'album-1' });
		await AlbumImage.get(ctx, { albumKey: 'album-1', imageKey: 'image-1-0' });
		await AlbumImage.update(ctx, {
			albumKey: 'album-1',
			imageKey: 'image-1-0',
			Title: 'Updated',
		});
		await AlbumImage.delete(ctx, {
			albumKey: 'album-1',
			imageKey: 'image-1-0',
		});
		await AlbumImage.metadata(ctx, {
			albumKey: 'album-1',
			imageKey: 'image-1-0',
		});
		await AlbumImage.shareUris(ctx, {
			albumKey: 'album-1',
			imageKey: 'image-1-0',
		});
		await AlbumImage.download(ctx, {
			albumKey: 'album-1',
			imageKey: 'image-1-0',
		});
		await Image.prices(ctx, { imageKey: 'image-1', Currency: 'USD' });
		await Image.priceExclusions(ctx, { imageKey: 'image-1' });
		await Image.rotate(ctx, {
			Degrees: 90,
			Flip: 'None',
			RotateUris: '/api/v2/image/image-1',
		});
		await Image.crop(ctx, {
			TopLeftX: 0,
			TopLeftY: 0,
			Height: 100,
			Width: 100,
			ThumbOnly: false,
			CropUris: '/api/v2/image/image-1',
		});
		await Image.color(ctx, {
			Color: 'Sepia',
			ColorUris: '/api/v2/image/image-1',
		});
		await Image.watermark(ctx, {
			Mode: 'Add',
			WatermarkUri: '/api/v2/watermark/watermark-1',
			WatermarkUris: '/api/v2/image/image-1',
		});
		await Image.removeWatermark(ctx, {
			WatermarkUris: '/api/v2/image/image-1',
		});
		await Image.addKeywords(ctx, {
			Async: true,
			ImageUris: ['/api/v2/image/image-1'],
			Keywords: 'bird; nest',
		});
		await Image.removeKeywords(ctx, {
			ImageUris: ['/api/v2/image/image-1'],
			Keywords: 'old keyword',
		});
		await Comment.get(ctx, { commentId: '13193159' });
		await Comment.delete(ctx, { commentId: '13193159' });
		await Comment.lookupType(ctx, {
			type: 'Image',
			typeid: 1,
			status: 'All',
			count: 10,
			start: 1,
		});
		await Comment.list(ctx, {
			parentType: 'Image',
			parentId: 'image-1',
			count: 10,
			start: 1,
		});
		await Comment.create(ctx, {
			parentType: 'Node',
			parentId: 'node-1',
			Comment: 'A new comment',
			Name: 'Guest',
			Rating: 5,
		});
		await Download.get(ctx, { downloadId: 'download-1' });
		await Template.get(ctx, { templateId: '3' });
		await Template.list(ctx, { count: 3, start: 4 });
		await AlbumTemplate.get(ctx, { albumTemplateId: 'template-1' });
		await Guide.get(ctx, { guideId: 'guide-1' });
		await Watermark.get(ctx, { watermarkId: 'watermark-1' });
		await Watermark.create(ctx, {
			Name: 'Logo',
			ImageID: 1,
			Dissolve: 50,
			Pinned: 'Center',
		});
		await Printmark.get(ctx, { printmarkId: 'printmark-1' });
		await Printmark.create(ctx, {
			ImageUri: '/api/v2/image/image-1',
			Name: 'Print',
		});
		await Status.get(ctx, {});
		await Status.image(ctx, {});
		await Status.colorTask(ctx, { statusId: 'task-1' });
		await Status.cropTask(ctx, { statusId: 'task-1' });
		await Status.rotateTask(ctx, { statusId: 'task-1' });
		await Status.watermarkTask(ctx, { statusId: 'task-1' });
		await Cart.get(ctx, {});
		await Cart.items(ctx, { count: 3, start: 4 });
		await Cart.coupons(ctx, { Currency: 'USD' });
		await Cart.users(ctx, {});
		await Cart.changeCurrency(ctx, { Currency: 'US Dollar' });
		await Cart.empty(ctx, {});

		expect(mockedRequest).toHaveBeenCalledTimes(65);
		expect(mockedRequest.mock.calls.map(([, options]) => options)).toEqual([
			{
				method: 'GET',
				path: '/api/v2/album!search',
				query: {
					Scope: '/api/v2/user/ada',
					Text: 'travel',
					SortMethod: 'Rank',
				},
			},
			{
				method: 'GET',
				path: '/api/v2/node!search',
				query: {
					Scope: '/api/v2/user/ada',
					SortMethod: 'LastUpdated',
					SortDirection: 'Ascending',
				},
			},
			{
				method: 'GET',
				path: '/api/v2/image!search',
				query: {
					Scope: '/api/v2/user/ada',
					SortMethod: 'DateTaken',
					Keywords: '["bird","nest"]',
					Relevance: true,
					DateTakenStart: '2024-01-01T00:00:00Z',
					Type: 'Image',
				},
			},
			{ method: 'GET', path: '/api/v2/folder/user/ada/Family/Photos' },
			{ method: 'GET', path: '/api/v2/folder/id/folder1' },
			{
				method: 'GET',
				path: '/api/v2/folder/user/ada/Family!folders',
				query: { FolderID: 'folder1', count: 10, start: 1 },
			},
			{
				method: 'GET',
				path: '/api/v2/folder/user/ada/Family!albums',
				query: {},
			},
			{
				method: 'GET',
				path: '/api/v2/folder/user/ada/Family!pages',
				query: {},
			},
			{ method: 'GET', path: '/api/v2/folder/user/ada!folderlist', query: {} },
			{ method: 'GET', path: '/api/v2/folder/user/ada!albumlist', query: {} },
			{
				method: 'GET',
				path: '/api/v2/folder/user/ada/Family!search',
				query: { Text: 'trip', SortMethod: 'Rank' },
			},
			{ method: 'GET', path: '/api/v2/folder/user/ada/Family/Photos!parent' },
			{ method: 'GET', path: '/api/v2/folder/user/ada/Family/Photos!parents' },
			{
				method: 'GET',
				path: '/api/v2/folder/user/ada/Family!size',
				query: { depth: 'MAX' },
			},
			{ method: 'GET', path: '/api/v2/folder/user/ada/Family!highlightimage' },
			{
				method: 'POST',
				path: '/api/v2/folder/user/ada/Family!folders',
				body: { Name: 'New folder', UrlName: 'New-folder', Privacy: 'Public' },
			},
			{
				method: 'POST',
				path: '/api/v2/folder/user/ada/Family!albums',
				body: { NiceName: 'New-album', Title: 'New album', Privacy: 'Public' },
			},
			{
				method: 'PATCH',
				path: '/api/v2/folder/user/ada/Family/Photos',
				body: { Description: 'Updated folder' },
			},
			{ method: 'DELETE', path: '/api/v2/folder/user/ada/Family/Photos' },
			{
				method: 'GET',
				path: '/api/v2/album/album-1!prices',
				query: { Currency: 'USD' },
			},
			{ method: 'GET', path: '/api/v2/album/album-1!pricelistexclusions' },
			{
				method: 'GET',
				path: '/api/v2/album/album-1!download',
				query: { count: 10, start: 1 },
			},
			{
				method: 'POST',
				path: '/api/v2/album/album-1!download',
				body: { Email: 'owner@example.test' },
			},
			{ method: 'DELETE', path: '/api/v2/album/album-1!download' },
			{ method: 'GET', path: '/api/v2/album/album-1/image/image-1-0' },
			{
				method: 'PATCH',
				path: '/api/v2/album/album-1/image/image-1-0',
				body: { Title: 'Updated' },
			},
			{ method: 'DELETE', path: '/api/v2/album/album-1/image/image-1-0' },
			{ method: 'GET', path: '/api/v2/album/album-1/image/image-1-0!metadata' },
			{
				method: 'GET',
				path: '/api/v2/album/album-1/image/image-1-0!shareuris',
			},
			{ method: 'GET', path: '/api/v2/album/album-1/image/image-1-0!download' },
			{
				method: 'GET',
				path: '/api/v2/image/image-1!prices',
				query: { Currency: 'USD' },
			},
			{ method: 'GET', path: '/api/v2/image/image-1!pricelistexclusions' },
			{
				method: 'POST',
				path: '/api/v2/image!rotate',
				body: {
					Degrees: 90,
					Flip: 'None',
					RotateUris: '/api/v2/image/image-1',
				},
			},
			{
				method: 'POST',
				path: '/api/v2/image!crop',
				body: {
					TopLeftX: 0,
					TopLeftY: 0,
					Height: 100,
					Width: 100,
					ThumbOnly: false,
					CropUris: '/api/v2/image/image-1',
				},
			},
			{
				method: 'POST',
				path: '/api/v2/image!color',
				body: { Color: 'Sepia', ColorUris: '/api/v2/image/image-1' },
			},
			{
				method: 'POST',
				path: '/api/v2/image!watermark',
				body: {
					Mode: 'Add',
					WatermarkUri: '/api/v2/watermark/watermark-1',
					WatermarkUris: '/api/v2/image/image-1',
				},
			},
			{
				method: 'DELETE',
				path: '/api/v2/image!watermark',
				query: { WatermarkUris: '/api/v2/image/image-1' },
			},
			{
				method: 'POST',
				path: '/api/v2/image!addkeywords',
				body: {
					Async: true,
					ImageUris: ['/api/v2/image/image-1'],
					Keywords: 'bird; nest',
				},
			},
			{
				method: 'POST',
				path: '/api/v2/image!removekeywords',
				body: { ImageUris: ['/api/v2/image/image-1'], Keywords: 'old keyword' },
			},
			{ method: 'GET', path: '/api/v2/comment/13193159' },
			{ method: 'DELETE', path: '/api/v2/comment/13193159' },
			{
				method: 'GET',
				path: '/api/v2/comment!lookuptype',
				query: { type: 'Image', typeid: 1, status: 'All', count: 10, start: 1 },
			},
			{
				method: 'GET',
				path: '/api/v2/image/image-1!comments',
				query: { count: 10, start: 1 },
			},
			{
				method: 'POST',
				path: '/api/v2/node/node-1!comments',
				body: { Comment: 'A new comment', Name: 'Guest', Rating: 5 },
			},
			{ method: 'GET', path: '/api/v2/download/download-1' },
			{ method: 'GET', path: '/api/v2/template/3' },
			{
				method: 'GET',
				path: '/api/v2/template!templates',
				query: { count: 3, start: 4 },
			},
			{ method: 'GET', path: '/api/v2/albumtemplate/template-1' },
			{ method: 'GET', path: '/api/v2/guide/guide-1' },
			{ method: 'GET', path: '/api/v2/watermark/watermark-1' },
			{
				method: 'POST',
				path: '/api/v2/watermark',
				body: { Name: 'Logo', ImageID: 1, Dissolve: 50, Pinned: 'Center' },
			},
			{ method: 'GET', path: '/api/v2/printmark/printmark-1' },
			{
				method: 'POST',
				path: '/api/v2/printmark',
				body: { ImageUri: '/api/v2/image/image-1', Name: 'Print' },
			},
			{ method: 'GET', path: '/api/v2/status' },
			{ method: 'GET', path: '/api/v2/status/image' },
			{ method: 'GET', path: '/api/v2/status/image/color/task-1' },
			{ method: 'GET', path: '/api/v2/status/image/crop/task-1' },
			{ method: 'GET', path: '/api/v2/status/image/rotate/task-1' },
			{ method: 'GET', path: '/api/v2/status/image/watermark/task-1' },
			{ method: 'GET', path: '/api/v2/cart' },
			{
				method: 'GET',
				path: '/api/v2/cart!items',
				query: { count: 3, start: 4 },
			},
			{
				method: 'GET',
				path: '/api/v2/cart!coupons',
				query: { Currency: 'USD' },
			},
			{ method: 'GET', path: '/api/v2/cart!users' },
			{
				method: 'POST',
				path: '/api/v2/cart!changecurrency',
				body: { Currency: 'US Dollar' },
			},
			{ method: 'POST', path: '/api/v2/cart!empty' },
		]);
	});

	it('covers documented user and album resource links', async () => {
		await Lookup.nicknameUrlPath(ctx, {
			nickname: 'ada',
			urlpath: '/Family/Photos',
		});
		await Lookup.webUri(ctx, {
			WebUri: 'https://photos.example.test/Family/Photos',
		});
		await User.geoMedia(ctx, {
			nickname: 'ada',
			MediaType: 'Images',
			SortMethod: 'Newest',
			count: 10,
			start: 1,
		});
		await User.popularMedia(ctx, {
			nickname: 'ada',
			MediaType: 'Videos',
			count: 5,
		});
		await User.topKeywords(ctx, {
			nickname: 'ada',
			NodeURI: '/api/v2/node/node-1',
			NumKeywords: 25,
		});
		await User.features(ctx, { nickname: 'ada' });
		await User.siteSettings(ctx, { nickname: 'ada' });
		await User.urlPathLookup(ctx, {
			nickname: 'ada',
			urlpath: '/Family/Photos',
		});
		await User.bioImage(ctx, { nickname: 'ada' });
		await User.coverImage(ctx, { nickname: 'ada' });
		await User.authUser(ctx, {});
		await User.siteUser(ctx, {});
		await Album.geoMedia(ctx, {
			albumKey: 'album-1',
			MediaType: 'All',
			SortMethod: 'Popular',
			count: 5,
		});
		await Album.popularMedia(ctx, {
			albumKey: 'album-1',
			MediaType: 'Images',
			count: 5,
		});
		await Album.highlightImage(ctx, { albumKey: 'album-1' });
		await Album.shareUris(ctx, { albumKey: 'album-1' });
		await Node.parent(ctx, { nodeId: 'node-1' });
		await Node.parents(ctx, { nodeId: 'node-1' });
		await Node.cover(ctx, { nodeId: 'node-1' });
		await Node.highlight(ctx, { nodeId: 'node-1' });
		await Node.pricelist(ctx, { nodeId: 'node-1' });
		await AlbumImage.priceExclusions(ctx, {
			albumKey: 'album-1',
			imageKey: 'image-1-0',
		});
		await Image.largest(ctx, {
			imageKey: 'image-1',
			MaxSize: 'ImageSizeLarge',
		});
		await Image.pointOfInterest(ctx, { imageKey: 'image-1' });
		await Image.pointOfInterestCrops(ctx, {
			imageKey: 'image-1',
			count: 10,
			start: 1,
		});
		await Image.regions(ctx, { imageKey: 'image-1', count: 10, start: 1 });
		await CatalogSku.get(ctx, { skuId: '2535290' });
		await CatalogSku.price(ctx, {
			skuId: '2535290',
			Image: '/api/v2/image/image-1',
			Currency: 'USD',
			PriceType: 'Base',
			ApplyColorCorrection: true,
		});
		await Task.get(ctx, { taskId: 'task-1' });

		expect(mockedRequest).toHaveBeenCalledTimes(29);
		expect(mockedRequest.mock.calls.map(([, options]) => options)).toEqual([
			{
				method: 'GET',
				path: '/api/v2!nicknameurlpathlookup',
				query: { nickname: 'ada', urlpath: '/Family/Photos' },
			},
			{
				method: 'GET',
				path: '/api/v2!weburilookup',
				query: { WebUri: 'https://photos.example.test/Family/Photos' },
			},
			{
				method: 'GET',
				path: '/api/v2/user/ada!geomedia',
				query: {
					MediaType: 'Images',
					SortMethod: 'Newest',
					count: 10,
					start: 1,
				},
			},
			{
				method: 'GET',
				path: '/api/v2/user/ada!popularmedia',
				query: { MediaType: 'Videos', count: 5 },
			},
			{
				method: 'GET',
				path: '/api/v2/user/ada!topkeywords',
				query: { NodeURI: '/api/v2/node/node-1', NumKeywords: 25 },
			},
			{ method: 'GET', path: '/api/v2/user/ada!features' },
			{ method: 'GET', path: '/api/v2/user/ada!sitesettings' },
			{
				method: 'GET',
				path: '/api/v2/user/ada!urlpathlookup',
				query: { urlpath: '/Family/Photos' },
			},
			{ method: 'GET', path: '/api/v2/user/ada!bioimage' },
			{ method: 'GET', path: '/api/v2/user/ada!coverimage' },
			{ method: 'GET', path: '/api/v2!authuser', account: true },
			{ method: 'GET', path: '/api/v2!siteuser' },
			{
				method: 'GET',
				path: '/api/v2/album/album-1!geomedia',
				query: { MediaType: 'All', SortMethod: 'Popular', count: 5 },
			},
			{
				method: 'GET',
				path: '/api/v2/album/album-1!popularmedia',
				query: { MediaType: 'Images', count: 5 },
			},
			{ method: 'GET', path: '/api/v2/album/album-1!highlightimage' },
			{ method: 'GET', path: '/api/v2/album/album-1!shareuris' },
			{ method: 'GET', path: '/api/v2/node/node-1!parent' },
			{ method: 'GET', path: '/api/v2/node/node-1!parents' },
			{ method: 'GET', path: '/api/v2/node/node-1!cover' },
			{ method: 'GET', path: '/api/v2/highlight/node/node-1' },
			{ method: 'GET', path: '/api/v2/node/node-1!pricelist' },
			{
				method: 'GET',
				path: '/api/v2/album/album-1/image/image-1-0!pricelistexclusions',
			},
			{
				method: 'GET',
				path: '/api/v2/image/image-1!largestimage',
				query: { MaxSize: 'ImageSizeLarge' },
			},
			{ method: 'GET', path: '/api/v2/image/image-1!pointofinterest' },
			{
				method: 'GET',
				path: '/api/v2/image/image-1!poicrops',
				query: { count: 10, start: 1 },
			},
			{
				method: 'GET',
				path: '/api/v2/image/image-1!regions',
				query: { count: 10, start: 1 },
			},
			{ method: 'GET', path: '/api/v2/catalog/sku/2535290' },
			{
				method: 'GET',
				path: '/api/v2/catalog/sku/2535290!price',
				query: {
					Image: '/api/v2/image/image-1',
					Currency: 'USD',
					ApplyColorCorrection: true,
					PriceType: 'Base',
				},
			},
			{ method: 'GET', path: '/api/v2/task/task-1' },
		]);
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
		expect(endpointIds).toHaveLength(116);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(
			endpointIds,
		);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(endpointIds);
		expect(plugin.endpoints?.node.parent).toBe(Node.parent);
		expect(plugin.endpoints?.node.parents).toBe(Node.parents);
		expect(plugin.webhooks).toEqual({});
	});
});

// Replies recorded from the live API on 2027-01-02.
describe('a read that finds nothing', () => {
	const nothing = (Locator: string) => ({
		Response: {
			Uri: '/api/v2/test',
			Locator,
			LocatorType: 'Object',
			UriDescription: 'What this read looks for',
			EndpointType: 'Test',
		},
		Code: 200,
		Message: 'Ok',
	});
	const missing = {
		status: 404,
		message: 'SmugMug found nothing there. Check the id, name or address.',
	};

	it.each([
		[
			'lookup.webUri',
			'Folder,Album,Page,AlbumImage',
			() =>
				Lookup.webUri(ctx, { WebUri: 'https://ada.example.test/wrong-name' }),
		],
		[
			'lookup.nicknameUrlPath',
			'Folder,Album,Page',
			() => Lookup.nicknameUrlPath(ctx, { nickname: 'ada', urlpath: '/wrong' }),
		],
		[
			'user.urlPathLookup',
			'Folder,Album,Page',
			() => User.urlPathLookup(ctx, { nickname: 'ada', urlpath: '/wrong' }),
		],
		[
			'user.bioImage',
			'BioImage',
			() => User.bioImage(ctx, { nickname: 'ada' }),
		],
		['node.cover', 'Image', () => Node.cover(ctx, { nodeId: 'node-1' })],
	])('%s says so with a 404', async (_name, locator, read) => {
		mockedRequest.mockResolvedValueOnce(nothing(locator));
		await expect(read()).rejects.toMatchObject(missing);
		expect(mockedLog).not.toHaveBeenCalled();
	});

	it('still refuses a reply that holds something else than it names', async () => {
		const other = nothing('Folder,Album,Page');
		mockedRequest.mockResolvedValueOnce({
			...other,
			Response: { ...other.Response, Uris: {} },
		});
		await expect(
			User.urlPathLookup(ctx, { nickname: 'ada', urlpath: '/wrong' }),
		).rejects.toThrow('Missing or invalid SmugMug response resource');
	});
});
