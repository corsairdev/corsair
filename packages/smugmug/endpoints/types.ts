import { z } from 'zod';

const id = z
	.string()
	.min(1)
	.max(255)
	.regex(/^[A-Za-z0-9._~-]+$/);
const pagination = {
	count: z.number().int().min(1).optional(),
	start: z.number().int().min(1).optional(),
};

/**
 * SmugMug's JSON resources are self-describing and add resource-specific
 * fields/links. The API envelope is stable; its resource payload is therefore
 * validated as JSON rather than falsely constraining fields absent from a
 * particular response level.
 */
export const SmugMugApiResponseSchema = z
	.object({
		Response: z.record(z.string(), z.json()),
		Code: z.number().int(),
		Message: z.string(),
	})
	.strict();

export const SmugMugDeleteResponseSchema = z.union([
	SmugMugApiResponseSchema,
	z.undefined(),
]);

const UserGetInputSchema = z.object({ nickname: id }).strict();
const UserRootNodeInputSchema = z.object({ nickname: id }).strict();
const UserListInputSchema = z.object({ nickname: id, ...pagination }).strict();
const NodeGetInputSchema = z.object({ nodeId: id }).strict();
const NodeListInputSchema = z.object({ nodeId: id, ...pagination }).strict();
const NodeCreateInputSchema = z
	.object({
		nodeId: id,
		Type: z.enum(['Album', 'Folder', 'Page']),
		Name: z.string().min(1).max(254),
		UrlName: z.string().min(1).max(60).optional(),
		Privacy: z.enum(['Public', 'Unlisted', 'Private']).optional(),
		Description: z.string().max(65_535).optional(),
	})
	.strict();
const NodeUpdateInputSchema = z
	.object({
		nodeId: id,
		Name: z.string().min(1).max(254).optional(),
		Description: z.string().max(65_535).optional(),
		PasswordHint: z.string().max(255).optional(),
		Privacy: z.enum(['Public', 'Unlisted', 'Private']).optional(),
		SmugSearchable: z
			.enum(['No', 'Local', 'LocalUser', 'Yes', 'Inherit from User'])
			.optional(),
		WorldSearchable: z
			.enum(['No', 'HomeOnly', 'Yes', 'Inherit from User'])
			.optional(),
	})
	.strict()
	.refine(
		({ nodeId: _nodeId, ...body }) => Object.keys(body).length > 0,
		'At least one mutable field is required',
	);
const AlbumGetInputSchema = z.object({ albumKey: id }).strict();
const AlbumListInputSchema = z.object({ albumKey: id, ...pagination }).strict();
const AlbumUpdateInputSchema = z
	.object({
		albumKey: id,
		Name: z.string().min(1).max(254).optional(),
		Description: z.string().max(65_535).optional(),
		Privacy: z.enum(['Public', 'Unlisted', 'Private']).optional(),
		PasswordHint: z.string().max(255).optional(),
	})
	.strict()
	.refine(
		({ albumKey: _albumKey, ...body }) => Object.keys(body).length > 0,
		'At least one mutable field is required',
	);
const ImageGetInputSchema = z.object({ imageKey: id }).strict();
const ImageUpdateInputSchema = z
	.object({
		imageKey: id,
		Title: z.string().optional(),
		Caption: z.string().optional(),
		KeywordArray: z.array(z.string()).optional(),
		Hidden: z.boolean().optional(),
		Latitude: z.number().min(-90).max(90).optional(),
		Longitude: z.number().min(-180).max(180).optional(),
		Altitude: z.number().int().min(0).optional(),
	})
	.strict()
	.refine(
		({ imageKey: _imageKey, ...body }) => Object.keys(body).length > 0,
		'At least one mutable field is required',
	);
const ProfileGetInputSchema = z.object({ nickname: id }).strict();
const ProfileUpdateInputSchema = z
	.object({ nickname: id, BioText: z.string() })
	.strict();
const UploadInputSchema = z
	.object({
		fileBase64: z
			.string()
			.min(4)
			.max(699_050_668)
			.regex(
				/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/,
			),
		contentType: z.string().regex(/^(image|video)\/[A-Za-z0-9.+-]+$/),
		fileName: z.string().min(1).max(255),
		albumUri: z.string().regex(/^\/api\/v2\/album\/[A-Za-z0-9._~-]+$/),
		title: z.string().optional(),
		caption: z.string().optional(),
		keywords: z.array(z.string()).optional(),
		hidden: z.boolean().optional(),
	})
	.strict();

export const SmugMugUploadResponseSchema = z
	.object({
		stat: z.literal('ok'),
		method: z.literal('smugmug.images.upload'),
		Image: z
			.object({
				ImageUri: z.string().startsWith('/api/v2/'),
				AlbumImageUri: z.string().startsWith('/api/v2/'),
				StatusImageReplaceUri: z.string().startsWith('/api/v2/').nullable(),
				URL: z.string().url(),
			})
			.strict(),
	})
	.strict();

export const SmugMugEndpointInputSchemas = {
	userGet: UserGetInputSchema,
	userRootNode: UserRootNodeInputSchema,
	userAlbums: UserListInputSchema,
	userRecentImages: UserListInputSchema,
	nodeGet: NodeGetInputSchema,
	nodeChildren: NodeListInputSchema,
	nodeCreate: NodeCreateInputSchema,
	nodeUpdate: NodeUpdateInputSchema,
	nodeDelete: NodeGetInputSchema,
	albumGet: AlbumGetInputSchema,
	albumImages: AlbumListInputSchema,
	albumUpdate: AlbumUpdateInputSchema,
	albumDelete: AlbumGetInputSchema,
	imageGet: ImageGetInputSchema,
	imageMetadata: ImageGetInputSchema,
	imageSizes: ImageGetInputSchema,
	imageSizeDetails: ImageGetInputSchema,
	imageUpdate: ImageUpdateInputSchema,
	imageDelete: ImageGetInputSchema,
	profileGet: ProfileGetInputSchema,
	profileUpdate: ProfileUpdateInputSchema,
	imageUpload: UploadInputSchema,
} as const;

export const SmugMugEndpointOutputSchemas = {
	userGet: SmugMugApiResponseSchema,
	userRootNode: SmugMugApiResponseSchema,
	userAlbums: SmugMugApiResponseSchema,
	userRecentImages: SmugMugApiResponseSchema,
	nodeGet: SmugMugApiResponseSchema,
	nodeChildren: SmugMugApiResponseSchema,
	nodeCreate: SmugMugApiResponseSchema,
	nodeUpdate: SmugMugApiResponseSchema,
	nodeDelete: SmugMugDeleteResponseSchema,
	albumGet: SmugMugApiResponseSchema,
	albumImages: SmugMugApiResponseSchema,
	albumUpdate: SmugMugApiResponseSchema,
	albumDelete: SmugMugDeleteResponseSchema,
	imageGet: SmugMugApiResponseSchema,
	imageMetadata: SmugMugApiResponseSchema,
	imageSizes: SmugMugApiResponseSchema,
	imageSizeDetails: SmugMugApiResponseSchema,
	imageUpdate: SmugMugApiResponseSchema,
	imageDelete: SmugMugDeleteResponseSchema,
	profileGet: SmugMugApiResponseSchema,
	profileUpdate: SmugMugApiResponseSchema,
	imageUpload: SmugMugUploadResponseSchema,
} as const;

export type SmugMugEndpointInputs = {
	[K in keyof typeof SmugMugEndpointInputSchemas]: z.infer<
		(typeof SmugMugEndpointInputSchemas)[K]
	>;
};

export type SmugMugEndpointOutputs = {
	[K in keyof typeof SmugMugEndpointOutputSchemas]: z.infer<
		(typeof SmugMugEndpointOutputSchemas)[K]
	>;
};

export type SmugMugApiResponse = z.infer<typeof SmugMugApiResponseSchema>;
export type SmugMugUploadResponse = z.infer<typeof SmugMugUploadResponseSchema>;
