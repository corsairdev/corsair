import {
	SmugMugApiResponseSchema,
	SmugMugDeleteResponseSchema,
	SmugMugEndpointInputSchemas,
	SmugMugEndpointOutputSchemas,
	SmugMugUploadResponseSchema,
} from './endpoints/types';
import { smugmugEndpointSchemas } from './index';

const validInputs = {
	userGet: { nickname: 'ada' },
	userRootNode: { nickname: 'ada' },
	userAlbums: { nickname: 'ada', count: 25, start: 1 },
	userRecentImages: { nickname: 'ada', count: 25, start: 1 },
	userImageSearch: { nickname: 'ada', q: 'surf', Order: 'Newest', count: 5 },
	userFeaturedAlbums: { nickname: 'ada', count: 5 },
	nodeGet: { nodeId: 'node-1' },
	nodeChildren: { nodeId: 'node-1', count: 25, start: 1 },
	nodeCreate: { nodeId: 'node-1', Type: 'Album', Name: 'New album' },
	nodeUpdate: { nodeId: 'node-1', Name: 'Renamed' },
	nodeDelete: { nodeId: 'node-1' },
	albumGet: { albumKey: 'album-1' },
	albumImages: { albumKey: 'album-1', count: 25, start: 1 },
	albumUpdate: { albumKey: 'album-1', Name: 'Renamed' },
	albumDelete: { albumKey: 'album-1' },
	imageGet: { imageKey: 'image-1' },
	imageMetadata: { imageKey: 'image-1' },
	imageSizes: { imageKey: 'image-1' },
	imageSizeDetails: { imageKey: 'image-1' },
	imageUpdate: { imageKey: 'image-1', Caption: 'Caption' },
	imageDelete: { imageKey: 'image-1' },
	profileGet: { nickname: 'ada' },
	profileUpdate: { nickname: 'ada', BioText: 'Biography' },
	imageUpload: {
		fileBase64: 'aGVsbG8=',
		contentType: 'image/jpeg',
		fileName: 'photo.jpg',
		albumUri: '/api/v2/album/album-1',
	},
} as const;

describe('SmugMug endpoint schemas', () => {
	it('accepts large base64 uploads and rejects unsupported header characters and empty changes', () => {
		const upload = validInputs.imageUpload;
		expect(
			SmugMugEndpointInputSchemas.imageUpload.safeParse({
				...upload,
				fileBase64: 'AQID'.repeat(2_100_000),
			}).success,
		).toBe(true);
		expect(
			SmugMugEndpointInputSchemas.imageUpload.safeParse({
				...upload,
				fileName: '東京.jpg',
			}).success,
		).toBe(false);
		expect(
			SmugMugEndpointInputSchemas.albumUpdate.safeParse({
				albumKey: 'album',
				Name: undefined,
			}).success,
		).toBe(false);
		expect(
			SmugMugEndpointInputSchemas.albumGet.safeParse({ albumKey: '..' })
				.success,
		).toBe(false);
	});
	it('accepts representative inputs and registers all 118 documented operations', () => {
		expect(
			SmugMugEndpointInputSchemas.userGet.parse(validInputs.userGet),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.userRootNode.parse(validInputs.userRootNode),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.userAlbums.parse(validInputs.userAlbums),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.userRecentImages.parse(
				validInputs.userRecentImages,
			),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.nodeGet.parse(validInputs.nodeGet),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.nodeChildren.parse(validInputs.nodeChildren),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.nodeCreate.parse(validInputs.nodeCreate),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.nodeUpdate.parse(validInputs.nodeUpdate),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.nodeDelete.parse(validInputs.nodeDelete),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.albumGet.parse(validInputs.albumGet),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.albumImages.parse(validInputs.albumImages),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.albumUpdate.parse(validInputs.albumUpdate),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.albumDelete.parse(validInputs.albumDelete),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.imageGet.parse(validInputs.imageGet),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.imageMetadata.parse(
				validInputs.imageMetadata,
			),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.imageSizes.parse(validInputs.imageSizes),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.imageSizeDetails.parse(
				validInputs.imageSizeDetails,
			),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.imageUpdate.parse(validInputs.imageUpdate),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.imageDelete.parse(validInputs.imageDelete),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.profileGet.parse(validInputs.profileGet),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.profileUpdate.parse(
				validInputs.profileUpdate,
			),
		).toBeDefined();
		expect(
			SmugMugEndpointInputSchemas.imageUpload.parse(validInputs.imageUpload),
		).toBeDefined();
		expect(Object.keys(smugmugEndpointSchemas)).toHaveLength(118);
	});

	it('rejects unknown request properties and invalid provider constraints', () => {
		expect(() =>
			SmugMugEndpointInputSchemas.userGet.parse({
				nickname: 'ada',
				extra: true,
			}),
		).toThrow();
		expect(() =>
			SmugMugEndpointInputSchemas.nodeCreate.parse({
				nodeId: 'x',
				Type: 'Video',
				Name: 'x',
			}),
		).toThrow();
		expect(() =>
			SmugMugEndpointInputSchemas.nodeChildren.parse({ nodeId: 'x', count: 0 }),
		).toThrow();
		expect(() =>
			SmugMugEndpointInputSchemas.imageUpdate.parse({ imageKey: 'x' }),
		).toThrow();
		expect(() =>
			SmugMugEndpointInputSchemas.imageUpload.parse({
				fileBase64: 'not-base64',
				contentType: 'text/plain',
				fileName: 'photo.jpg',
				albumUri: '/api/v2/album/album-1',
				callback: 'https://example.test',
			}),
		).toThrow();
	});

	it('validates the stable API envelope while preserving changing resource JSON', () => {
		const payload = {
			Response: {
				Node: [{ NodeID: 'node-1', Uri: '/api/v2/node/node-1' }],
				Pages: {
					Total: 3,
					Start: 1,
					Count: 1,
					NextPage: '/api/v2/node/x!children?start=2',
				},
				Uris: { ChildNodes: { Uri: '/api/v2/node/node-1!children' } },
			},
			Code: 200,
			Message: 'Ok',
		};
		expect(SmugMugApiResponseSchema.parse(payload)).toEqual(payload);
		expect(() =>
			SmugMugApiResponseSchema.parse({
				Response: {},
				Code: '200',
				Message: 'Ok',
			}),
		).toThrow();
		expect(() =>
			SmugMugApiResponseSchema.parse({ ...payload, unexpected: true }),
		).toThrow();
		expect(
			SmugMugEndpointOutputSchemas.userGet.safeParse(payload).success,
		).toBe(false);
		expect(
			SmugMugEndpointOutputSchemas.userGet.safeParse({
				...payload,
				Request: {},
				Options: {},
				Response: { User: { NickName: 'ada' } },
			}).success,
		).toBe(true);
	});

	it('normalizes the provider’s 204 delete response and validates upload output', () => {
		expect(SmugMugDeleteResponseSchema.parse(undefined)).toBeUndefined();
		const upload = {
			stat: 'ok',
			method: 'smugmug.images.upload',
			Image: {
				ImageUri: '/api/v2/image/img-1',
				AlbumImageUri: '/api/v2/album/album-1/image/img-1',
				StatusImageReplaceUri: null,
				URL: 'https://photos.example.test/image',
			},
		};
		expect(SmugMugUploadResponseSchema.parse(upload)).toEqual(upload);
		expect(() =>
			SmugMugUploadResponseSchema.parse({ ...upload, stat: 'failed' }),
		).toThrow();
	});

	// Replies recorded from the live API on 2026-12-29, cut to what is checked.
	const reply = (Response: Record<string, unknown>) => ({
		Response: { Uri: '/api/v2/test', ...Response },
		Code: 200,
		Message: 'Ok',
	});
	const accepts = (
		op: keyof typeof SmugMugEndpointOutputSchemas,
		Response: Record<string, unknown>,
	) => SmugMugEndpointOutputSchemas[op].safeParse(reply(Response)).success;

	it('takes an empty list as SmugMug sends it: named, without the list', () => {
		const named = { Locator: 'Image', LocatorType: 'Objects' };
		expect(accepts('userImageSearch', named)).toBe(true);
		expect(
			accepts('userImageSearch', { ...named, Pages: { Total: 0, Start: 1 } }),
		).toBe(true);
		expect(
			accepts('imagePointOfInterestCrops', {
				Locator: 'PointOfInterestCrops',
				LocatorType: 'List',
			}),
		).toBe(true);
		// A list that says it has entries, or another resource's list, is not empty.
		expect(
			accepts('userImageSearch', { ...named, Pages: { Total: 3, Start: 1 } }),
		).toBe(false);
		expect(
			accepts('userImageSearch', { Locator: 'Album', LocatorType: 'Objects' }),
		).toBe(false);
	});

	it('takes the other forms SmugMug answers in', () => {
		expect(
			accepts('userRootNode', {
				Locator: 'RootNode',
				LocatorType: 'Object',
				RootNode: { NodeID: 'zx4Fx' },
			}),
		).toBe(true);
		expect(
			accepts('folderList', {
				Locator: 'FolderList',
				LocatorType: 'List',
				FolderList: [{ Name: 'Family' }],
			}),
		).toBe(true);
		expect(
			accepts('statusGet', {
				Uris: { StatusImageBase: '/api/v2/status/image' },
			}),
		).toBe(true);
		expect(
			accepts('userRootNode', { Locator: 'RootNode', LocatorType: 'Object' }),
		).toBe(false);
	});
});
