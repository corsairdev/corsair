import { z } from 'zod';

const id = z
	.string()
	.min(1)
	.max(255)
	.regex(/^[A-Za-z0-9._~-]+$/)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Expected a resource identifier',
	);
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
		Options: z.record(z.string(), z.json()).optional(),
		Request: z.record(z.string(), z.json()).optional(),
		Code: z.number().int(),
		Message: z.string(),
	})
	.strict();

export const SmugMugDeleteResponseSchema = z.union([
	SmugMugApiResponseSchema,
	z.undefined(),
]);

// `unknown` here and below because these look at raw replies, before anything
// about their shape is known.
const isObject = (item: unknown) =>
	typeof item === 'object' && item !== null && !Array.isArray(item);

/**
 * An empty list is only named: SmugMug leaves the list itself out, and its
 * pages too unless they were asked for.
 */
function isEmptyList(Response: Record<string, unknown>, name: string): boolean {
	const { Locator, LocatorType, Pages } = Response;
	if (Locator !== name) return false;
	if (LocatorType !== 'Objects' && LocatorType !== 'List') return false;
	return (
		Pages === undefined ||
		(isObject(Pages) && (Pages as { Total?: unknown }).Total === 0)
	);
}

/**
 * A single record that isn't there: a wrong address, a person without a profile
 * picture. SmugMug answers 200, names the record it looked for, and sends only
 * words about itself. Any record or link beside them is a reply to check.
 */
export function isNothing(reply: unknown): boolean {
	const { data } = SmugMugApiResponseSchema.safeParse(reply);
	return (
		data !== undefined &&
		data.Response.LocatorType === 'Object' &&
		typeof data.Response.Locator === 'string' &&
		Object.values(data.Response).every((value) => typeof value === 'string')
	);
}

// SmugMug describes variable response resources with Locator and LocatorType.
function resourceResponse(expected?: string, collection?: boolean) {
	return SmugMugApiResponseSchema.refine(({ Response }) => {
		const locator = expected ?? Response.Locator;
		const many =
			collection ??
			(Response.LocatorType === 'Objects' || Response.LocatorType === 'List');
		if (typeof locator !== 'string') return false;
		return locator.split(',').some((part) => {
			const name = part.trim();
			const resource = Response[name];
			if (!many) return isObject(resource);
			if (resource === undefined) return isEmptyList(Response, name);
			return Array.isArray(resource) && resource.every(isObject);
		});
	}, 'Missing or invalid SmugMug response resource');
}

const UserGetInputSchema = z.object({ nickname: id }).strict();
const UserRootNodeInputSchema = z.object({ nickname: id }).strict();
const UserListInputSchema = z.object({ nickname: id, ...pagination }).strict();
const UserAlbumsInputSchema = z
	.object({
		nickname: id,
		Order: z
			.enum([
				'Last Updated (Descending)',
				'Last Updated (Ascending)',
				'Date Added (Descending)',
				'Date Added (Ascending)',
			])
			.optional(),
		...pagination,
	})
	.strict();
const UserMediaListInputSchema = z
	.object({
		nickname: id,
		MediaType: z.enum(['All', 'Images', 'Videos']).optional(),
		SortMethod: z.enum(['Popular', 'Oldest', 'Newest']).optional(),
		...pagination,
	})
	.strict();
const UserPopularMediaInputSchema = z
	.object({
		nickname: id,
		MediaType: z.enum(['All', 'Images', 'Videos']).optional(),
		...pagination,
	})
	.strict();
const UserUrlPathLookupInputSchema = z
	.object({ nickname: id, urlpath: z.string() })
	.strict();
const UserTopKeywordsInputSchema = z
	.object({
		nickname: id,
		NodeURI: z.string().optional(),
		NumKeywords: z.number().int().optional(),
	})
	.strict();
const UserActionInputSchema = z.object({ nickname: id }).strict();
const NodeGetInputSchema = z.object({ nodeId: id }).strict();
const NodeListInputSchema = z.object({ nodeId: id, ...pagination }).strict();
const NodeRelatedInputSchema = z.object({ nodeId: id }).strict();
const NodePricelistInputSchema = NodeRelatedInputSchema;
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
		({ nodeId: _nodeId, ...body }) =>
			Object.values(body).some((value) => value !== undefined),
		'At least one mutable field is required',
	);
const AlbumGetInputSchema = z.object({ albumKey: id }).strict();
const AlbumListInputSchema = z.object({ albumKey: id, ...pagination }).strict();
const AlbumMediaListInputSchema = z
	.object({
		albumKey: id,
		MediaType: z.enum(['All', 'Images', 'Videos']).optional(),
		SortMethod: z.enum(['Popular', 'Oldest', 'Newest']).optional(),
		...pagination,
	})
	.strict();
const AlbumPopularMediaInputSchema = z
	.object({
		albumKey: id,
		MediaType: z.enum(['All', 'Images', 'Videos']).optional(),
		...pagination,
	})
	.strict();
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
		({ albumKey: _albumKey, ...body }) =>
			Object.values(body).some((value) => value !== undefined),
		'At least one mutable field is required',
	);
const ImageGetInputSchema = z.object({ imageKey: id }).strict();
const ImageListInputSchema = z.object({ imageKey: id, ...pagination }).strict();
const ImageLargestInputSchema = z
	.object({
		imageKey: id,
		MaxSize: z
			.enum([
				'ImageSizeTiny',
				'ImageSizeThumb',
				'ImageSizeSmall',
				'ImageSizeMedium',
				'ImageSizeLarge',
				'ImageSizeXLarge',
				'ImageSizeX2Large',
				'ImageSizeX3Large',
				'ImageSizeX4Large',
				'ImageSizeX5Large',
				'ImageSize4K',
				'ImageSize5K',
				'ImageSizeOriginal',
			])
			.optional(),
	})
	.strict();
const ImageUpdateInputSchema = z
	.object({
		imageKey: id,
		Title: z.string().optional(),
		Caption: z.string().optional(),
		KeywordsArray: z.array(z.string()).optional(),
		Hidden: z.boolean().optional(),
		Latitude: z.number().optional(),
		Longitude: z.number().optional(),
		Altitude: z.number().optional(),
	})
	.strict()
	.refine(
		({ imageKey: _imageKey, ...body }) =>
			Object.values(body).some((value) => value !== undefined),
		'At least one mutable field is required',
	);
const ProfileGetInputSchema = z.object({ nickname: id }).strict();
const ProfileUpdateInputSchema = z
	.object({ nickname: id, BioText: z.string() })
	.strict();
const queryScope = z.string().min(1);
const searchSortDirection = z.enum(['Ascending', 'Descending']).optional();
const searchSortMethod = z.enum(['Rank', 'LastUpdated']).optional();
const ScopedSearchInputSchema = z
	.object({
		Scope: queryScope,
		Text: z.string().optional(),
		SortMethod: searchSortMethod,
		SortDirection: searchSortDirection,
		...pagination,
	})
	.strict();
const ImageSearchInputSchema = z
	.object({
		Scope: queryScope,
		Text: z.string().min(1).optional(),
		SortMethod: z.enum(['DateTaken', 'DateUploaded', 'Popular']).optional(),
		SortDirection: searchSortDirection,
		Keywords: z
			.union([z.string().min(1), z.array(z.string()).min(1)])
			.optional(),
		Relevance: z.boolean().optional(),
		DateTakenStart: z.string().datetime({ offset: true }).optional(),
		DateTakenEnd: z.string().datetime({ offset: true }).optional(),
		DateUploadedStart: z.string().datetime({ offset: true }).optional(),
		DateUploadedEnd: z.string().datetime({ offset: true }).optional(),
		Type: z.enum(['Image', 'Video']).optional(),
		...pagination,
	})
	.strict();

const FolderPathSchema = z
	.string()
	.refine(
		(value) =>
			value === '' ||
			value
				.split('/')
				.every((part) => part !== '' && part !== '.' && part !== '..'),
		'Folder paths must be slash-separated UrlName segments, without empty, dot, or parent segments',
	);
const FolderLocatorSchema = z
	.object({ nickname: id, folderPath: FolderPathSchema.optional() })
	.strict();
const FolderByIdInputSchema = z.object({ folderId: id }).strict();
const FolderListInputSchema = z
	.object({
		nickname: id,
		folderPath: FolderPathSchema.optional(),
		folderId: z.string().min(5).optional(),
		...pagination,
	})
	.strict();
const FolderSizeInputSchema = z
	.object({
		nickname: id,
		folderPath: FolderPathSchema.optional(),
		depth: z.enum(['1', 'MAX']).optional(),
	})
	.strict();
const FolderSearchInputSchema = z
	.object({
		nickname: id,
		folderPath: FolderPathSchema.optional(),
		Text: z.string().optional(),
		SortMethod: searchSortMethod,
		SortDirection: searchSortDirection,
		...pagination,
	})
	.strict();
const FolderCreateInputSchema = z
	.object({
		nickname: id,
		folderPath: FolderPathSchema.optional(),
		Name: z.string(),
		UrlName: z.string(),
		Privacy: z.enum(['Public', 'Unlisted', 'Private']),
	})
	.strict();
const FolderCreateAlbumInputSchema = z
	.object({
		nickname: id,
		folderPath: FolderPathSchema.optional(),
		NiceName: z.string(),
		Title: z.string(),
		Privacy: z.enum(['Public', 'Unlisted', 'Private']),
	})
	.strict();
const FolderUpdateInputSchema = z
	.object({
		nickname: id,
		folderPath: FolderPathSchema.refine((value) => value.length > 0),
		Name: z.string().optional(),
		UrlName: z.string().optional(),
		Description: z.string().optional(),
		PasswordHint: z.string().optional(),
		Privacy: z.enum(['Public', 'Unlisted', 'Private']).optional(),
		SmugSearchable: z.string().optional(),
		WorldSearchable: z.string().optional(),
	})
	.strict()
	.refine(
		({ nickname: _nickname, folderPath: _folderPath, ...body }) =>
			Object.values(body).some((value) => value !== undefined),
		'At least one mutable field is required',
	);
const FolderDeleteInputSchema = z
	.object({
		nickname: id,
		folderPath: FolderPathSchema.refine((value) => value.length > 0),
	})
	.strict();

const AlbumImageInputSchema = z.object({ albumKey: id, imageKey: id }).strict();
const AlbumImageUpdateInputSchema = z
	.object({
		albumKey: id,
		imageKey: id,
		Title: z.string().optional(),
		Caption: z.string().optional(),
		KeywordsArray: z.array(z.string()).optional(),
		Hidden: z.boolean().optional(),
		Latitude: z.number().optional(),
		Longitude: z.number().optional(),
		Altitude: z.number().optional(),
	})
	.strict()
	.refine(
		({ albumKey: _albumKey, imageKey: _imageKey, ...body }) =>
			Object.values(body).some((value) => value !== undefined),
		'At least one mutable field is required',
	);

const CommentIdSchema = z.string().regex(/^\d+$/);
const CommentReadInputSchema = z
	.object({ commentId: CommentIdSchema })
	.strict();
const CommentLookupInputSchema = z
	.object({
		type: z.enum(['Album', 'Image']),
		typeid: z.number().int().nonnegative(),
		status: z.enum(['All', 'Pending', 'Approved']),
		...pagination,
	})
	.strict();
const CommentParentInputSchema = z
	.object({
		parentType: z.enum(['Album', 'Image', 'Node']),
		parentId: id,
		...pagination,
	})
	.strict();
const CommentCreateInputSchema = z
	.object({
		parentType: z.enum(['Album', 'Image', 'Node']),
		parentId: id,
		Comment: z.string().max(60_000),
		Email: z.email().max(50).optional(),
		Link: z.url().max(255).optional(),
		Name: z.string().max(50).optional(),
		Rating: z.number().int().min(0).max(5).optional(),
		ServiceID: z.number().int().nonnegative().optional(),
		SocialID: z.string().optional(),
	})
	.strict();

const DownloadIdInputSchema = z.object({ downloadId: id }).strict();
const CatalogSkuInputSchema = z.object({ skuId: id }).strict();
const CatalogSkuPriceInputSchema = z
	.object({
		skuId: id,
		Album: z.string().optional(),
		Image: z.string().optional(),
		Currency: z
			.enum([
				'USD',
				'CAD',
				'GBP',
				'EUR',
				'AUD',
				'MXN',
				'JPY',
				'CHF',
				'NZD',
				'NOK',
				'SEK',
				'HKD',
				'INR',
				'SGD',
			])
			.optional(),
		ApplyColorCorrection: z.boolean().optional(),
		PriceType: z.enum(['Base', 'Pro', 'Wholesale']).optional(),
	})
	.strict();
const AlbumDownloadInputSchema = z
	.object({ albumKey: id, ...pagination })
	.strict();
const AlbumRequestDownloadInputSchema = z
	.object({ albumKey: id, Email: z.email().max(255) })
	.strict();
const AlbumCancelDownloadsInputSchema = z.object({ albumKey: id }).strict();
const AlbumImageDownloadInputSchema = AlbumImageInputSchema;

const ApiImageUriSchema = z
	.string()
	.regex(
		/^(?:\/api\/v2\/image\/|https:\/\/api\.smugmug\.com\/api\/v2\/image\/)[A-Za-z0-9._~-]+$/,
	);
const ApiWatermarkUriSchema = z
	.string()
	.regex(
		/^(?:\/api\/v2\/watermark\/|https:\/\/api\.smugmug\.com\/api\/v2\/watermark\/)[A-Za-z0-9._~-]+$/,
	);
const ImageUrisSchema = z
	.string()
	.min(1)
	.refine(
		(value) =>
			value.split(',').every((uri) => ApiImageUriSchema.safeParse(uri).success),
		'Provide a comma-separated list of SmugMug image URIs',
	);
const ImageRotateInputSchema = z
	.object({
		Degrees: z.union([
			z.literal(0),
			z.literal(90),
			z.literal(180),
			z.literal(270),
		]),
		Flip: z.enum(['None', 'Horizontal', 'Vertical']),
		RotateUris: ImageUrisSchema,
	})
	.strict();
const ImageCropInputSchema = z
	.object({
		TopLeftX: z.number().int(),
		TopLeftY: z.number().int(),
		Height: z.number().int(),
		Width: z.number().int(),
		ThumbOnly: z.boolean(),
		CropUris: ImageUrisSchema,
	})
	.strict();
const ImageColorInputSchema = z
	.object({
		Color: z.enum(['Auto', 'Tan', 'Sepia', 'B/W', 'Negative']),
		ColorUris: ImageUrisSchema,
	})
	.strict();
const ImageWatermarkInputSchema = z
	.object({
		Mode: z.enum(['Add', 'Remove']).optional(),
		WatermarkUri: ApiWatermarkUriSchema.optional(),
		WatermarkUris: ImageUrisSchema,
	})
	.strict();
const ImageRemoveWatermarkInputSchema = z
	.object({ WatermarkUris: ImageUrisSchema })
	.strict();
const ImageKeywordsInputSchema = z
	.object({
		Async: z.boolean().optional(),
		ImageUris: z.array(ApiImageUriSchema),
		Keywords: z.string(),
	})
	.strict();

const ImageStatusInputSchema = z.object({ statusId: id }).strict();
const TaskInputSchema = z.object({ taskId: id }).strict();
const TemplateInputSchema = z.object({ templateId: id }).strict();
const AlbumTemplateInputSchema = z.object({ albumTemplateId: id }).strict();
const GuideInputSchema = z.object({ guideId: id }).strict();
const WatermarkIdInputSchema = z.object({ watermarkId: id }).strict();
const PrintmarkIdInputSchema = z.object({ printmarkId: id }).strict();
const WatermarkCreateInputSchema = z
	.object({
		Name: z.string().max(255),
		ImageID: z.number().int(),
		ImageUri: ApiImageUriSchema.optional(),
		Dissolve: z.number().int().min(0).max(100).optional(),
		Pinned: z
			.enum([
				'Center',
				'TopLeft',
				'TopRight',
				'BottomLeft',
				'BottomRight',
				'Tile',
				'Top',
				'Left',
				'Right',
				'Bottom',
			])
			.optional(),
		SmallestSize: z.enum(['Th', 'S', 'M', 'L', 'XL']).optional(),
	})
	.strict();
const PrintmarkCreateInputSchema = z
	.object({
		ImageUri: ApiImageUriSchema.optional(),
		ImageID: z.number().int().optional(),
		ImageKey: z.string().max(254).optional(),
		Name: z.string().max(254).optional(),
		Dissolve: z.number().int().optional(),
		Gap: z.number().int().optional(),
		Location: z.string().max(254).optional(),
		Scale: z.number().int().optional(),
	})
	.strict();

const PriceInputSchema = z
	.object({
		Currency: z
			.enum([
				'USD',
				'CAD',
				'GBP',
				'EUR',
				'AUD',
				'JPY',
				'CHF',
				'NZD',
				'SEK',
				'HKD',
			])
			.optional(),
	})
	.strict();
const PriceByAlbumInputSchema = z
	.object({ albumKey: id, ...PriceInputSchema.shape })
	.strict();
const PriceByImageInputSchema = z
	.object({ imageKey: id, ...PriceInputSchema.shape })
	.strict();
const EmptyInputSchema = z.object({}).strict();
const CartCouponsInputSchema = PriceInputSchema;
const CartChangeCurrencyInputSchema = z
	.object({
		Currency: z.enum([
			'US Dollar',
			'Canadian Dollar',
			'British Pound Sterling',
			'Euro',
			'Australian Dollar',
			'Mexican Peso',
			'Japanese Yen',
			'Swiss Franc',
			'New Zealand Dollar',
			'Norwegian Kroner',
			'Swedish Krona',
			'Hong Kong Dollar',
			'Indian Rupee',
			'Singaporean Dollar',
		]),
	})
	.strict();
const GlobalUrlPathLookupInputSchema = z
	.object({ nickname: z.string().max(25), urlpath: z.string() })
	.strict();
const WebUriLookupInputSchema = z
	.object({ WebUri: z.string().min(1) })
	.strict();
// Fetch accepts byte strings in headers and rejects line breaks and NUL.
const uploadHeader = z
	.string()
	.regex(/^[\t\x20-\x7e\x80-\xff]*$/, 'Unsupported character in upload header');
const UploadInputSchema = z
	.object({
		fileBase64: z
			.string()
			.min(4)
			.max(699_050_668)
			.refine(
				(value) =>
					value.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(value),
				'Invalid base64',
			),
		contentType: z.string().regex(/^(image|video)\/[A-Za-z0-9.+-]+$/),
		fileName: uploadHeader.min(1).max(255),
		albumUri: z.string().regex(/^\/api\/v2\/album\/[A-Za-z0-9._~-]+$/),
		title: uploadHeader.optional(),
		caption: uploadHeader.optional(),
		keywords: z.array(uploadHeader).optional(),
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
	userAlbums: UserAlbumsInputSchema,
	userRecentImages: UserListInputSchema,
	userGeoMedia: UserMediaListInputSchema,
	userPopularMedia: UserPopularMediaInputSchema,
	userTopKeywords: UserTopKeywordsInputSchema,
	userFeatures: UserActionInputSchema,
	userSiteSettings: UserActionInputSchema,
	userUrlPathLookup: UserUrlPathLookupInputSchema,
	userBioImage: UserActionInputSchema,
	userCoverImage: UserActionInputSchema,
	userAuthUser: EmptyInputSchema,
	userSiteUser: EmptyInputSchema,
	globalUrlPathLookup: GlobalUrlPathLookupInputSchema,
	webUriLookup: WebUriLookupInputSchema,
	albumSearch: ScopedSearchInputSchema,
	nodeSearch: ScopedSearchInputSchema,
	imageSearch: ImageSearchInputSchema,
	nodeGet: NodeGetInputSchema,
	nodeChildren: NodeListInputSchema,
	nodeCreate: NodeCreateInputSchema,
	nodeUpdate: NodeUpdateInputSchema,
	nodeDelete: NodeGetInputSchema,
	nodePricelist: NodePricelistInputSchema,
	nodeParent: NodeRelatedInputSchema,
	nodeParents: NodeRelatedInputSchema,
	nodeCover: NodeRelatedInputSchema,
	nodeHighlight: NodeRelatedInputSchema,
	folderGet: FolderLocatorSchema,
	folderById: FolderByIdInputSchema,
	folderFolders: FolderListInputSchema,
	folderAlbums: FolderListInputSchema,
	folderPages: FolderListInputSchema,
	folderList: FolderListInputSchema,
	folderAlbumList: FolderListInputSchema,
	folderSearch: FolderSearchInputSchema,
	folderParent: FolderLocatorSchema,
	folderParents: FolderLocatorSchema,
	folderSize: FolderSizeInputSchema,
	folderHighlight: FolderLocatorSchema,
	folderCreate: FolderCreateInputSchema,
	folderCreateAlbum: FolderCreateAlbumInputSchema,
	folderUpdate: FolderUpdateInputSchema,
	folderDelete: FolderDeleteInputSchema,
	albumGet: AlbumGetInputSchema,
	albumImages: AlbumListInputSchema,
	albumGeoMedia: AlbumMediaListInputSchema,
	albumPopularMedia: AlbumPopularMediaInputSchema,
	albumHighlightImage: AlbumGetInputSchema,
	albumShareUris: AlbumGetInputSchema,
	albumUpdate: AlbumUpdateInputSchema,
	albumDelete: AlbumGetInputSchema,
	albumPrices: PriceByAlbumInputSchema,
	albumPriceExclusions: AlbumGetInputSchema,
	albumDownloads: AlbumDownloadInputSchema,
	albumRequestDownload: AlbumRequestDownloadInputSchema,
	albumCancelDownloads: AlbumCancelDownloadsInputSchema,
	imageGet: ImageGetInputSchema,
	imageMetadata: ImageGetInputSchema,
	imageSizes: ImageGetInputSchema,
	imageSizeDetails: ImageGetInputSchema,
	imageLargest: ImageLargestInputSchema,
	imagePointOfInterest: ImageGetInputSchema,
	imagePointOfInterestCrops: ImageListInputSchema,
	imageRegions: ImageListInputSchema,
	imageUpdate: ImageUpdateInputSchema,
	imageDelete: ImageGetInputSchema,
	imagePrices: PriceByImageInputSchema,
	imagePriceExclusions: ImageGetInputSchema,
	imageRotate: ImageRotateInputSchema,
	imageCrop: ImageCropInputSchema,
	imageColor: ImageColorInputSchema,
	imageWatermark: ImageWatermarkInputSchema,
	imageRemoveWatermark: ImageRemoveWatermarkInputSchema,
	imageAddKeywords: ImageKeywordsInputSchema,
	imageRemoveKeywords: ImageKeywordsInputSchema,
	profileGet: ProfileGetInputSchema,
	profileUpdate: ProfileUpdateInputSchema,
	imageUpload: UploadInputSchema,
	albumImageGet: AlbumImageInputSchema,
	albumImageUpdate: AlbumImageUpdateInputSchema,
	albumImageDelete: AlbumImageInputSchema,
	albumImageMetadata: AlbumImageInputSchema,
	albumImageShareUris: AlbumImageInputSchema,
	albumImageDownload: AlbumImageDownloadInputSchema,
	albumImagePriceExclusions: AlbumImageInputSchema,
	commentGet: CommentReadInputSchema,
	commentDelete: CommentReadInputSchema,
	commentLookupType: CommentLookupInputSchema,
	commentList: CommentParentInputSchema,
	commentCreate: CommentCreateInputSchema,
	downloadGet: DownloadIdInputSchema,
	catalogSkuGet: CatalogSkuInputSchema,
	catalogSkuPrice: CatalogSkuPriceInputSchema,
	taskGet: TaskInputSchema,
	templateGet: TemplateInputSchema,
	templateList: z.object(pagination).strict(),
	albumTemplateGet: AlbumTemplateInputSchema,
	guideGet: GuideInputSchema,
	watermarkGet: WatermarkIdInputSchema,
	watermarkCreate: WatermarkCreateInputSchema,
	printmarkGet: PrintmarkIdInputSchema,
	printmarkCreate: PrintmarkCreateInputSchema,
	statusGet: EmptyInputSchema,
	statusImage: EmptyInputSchema,
	statusColorTask: ImageStatusInputSchema,
	statusCropTask: ImageStatusInputSchema,
	statusRotateTask: ImageStatusInputSchema,
	statusWatermarkTask: ImageStatusInputSchema,
	cartGet: EmptyInputSchema,
	cartItems: z.object(pagination).strict(),
	cartCoupons: CartCouponsInputSchema,
	cartUsers: EmptyInputSchema,
	cartChangeCurrency: CartChangeCurrencyInputSchema,
	cartEmpty: EmptyInputSchema,
} as const;

export const SmugMugEndpointOutputSchemas = {
	userGet: resourceResponse('User', false),
	userRootNode: resourceResponse('RootNode,Node', false),
	userAlbums: resourceResponse('Album', true),
	userRecentImages: resourceResponse('Image', true),
	userGeoMedia: resourceResponse('Image', true),
	userPopularMedia: resourceResponse('Image', true),
	userTopKeywords: resourceResponse('UserTopKeywords', false),
	userFeatures: resourceResponse(),
	userSiteSettings: resourceResponse('SiteSettings', false),
	userUrlPathLookup: resourceResponse(),
	userBioImage: resourceResponse('BioImage', false),
	userCoverImage: resourceResponse('CoverImage', false),
	userAuthUser: resourceResponse('User', false),
	userSiteUser: resourceResponse('User', false),
	globalUrlPathLookup: resourceResponse(),
	webUriLookup: resourceResponse(),
	albumSearch: resourceResponse(),
	nodeSearch: resourceResponse(),
	imageSearch: resourceResponse(),
	nodeGet: resourceResponse('Node', false),
	nodeChildren: resourceResponse('Node', true),
	nodeCreate: resourceResponse(),
	nodeUpdate: resourceResponse(),
	nodeDelete: SmugMugDeleteResponseSchema,
	nodePricelist: resourceResponse(),
	nodeParent: resourceResponse(),
	nodeParents: resourceResponse(),
	nodeCover: resourceResponse(),
	nodeHighlight: resourceResponse(),
	folderGet: resourceResponse('Folder', false),
	folderById: resourceResponse('Folder', false),
	folderFolders: resourceResponse(),
	folderAlbums: resourceResponse(),
	folderPages: resourceResponse(),
	folderList: resourceResponse(),
	folderAlbumList: resourceResponse(),
	folderSearch: resourceResponse(),
	folderParent: resourceResponse(),
	folderParents: resourceResponse(),
	folderSize: resourceResponse(),
	folderHighlight: resourceResponse(),
	folderCreate: resourceResponse(),
	folderCreateAlbum: resourceResponse(),
	folderUpdate: resourceResponse(),
	folderDelete: SmugMugDeleteResponseSchema,
	albumGet: resourceResponse('Album', false),
	albumImages: resourceResponse(),
	albumGeoMedia: resourceResponse(),
	albumPopularMedia: resourceResponse(),
	albumHighlightImage: resourceResponse(),
	albumShareUris: resourceResponse(),
	albumUpdate: resourceResponse(),
	albumDelete: SmugMugDeleteResponseSchema,
	albumPrices: resourceResponse(),
	albumPriceExclusions: resourceResponse(),
	albumDownloads: resourceResponse(),
	albumRequestDownload: resourceResponse(),
	albumCancelDownloads: SmugMugDeleteResponseSchema,
	imageGet: resourceResponse('Image', false),
	imageMetadata: resourceResponse(),
	imageSizes: resourceResponse(),
	imageSizeDetails: resourceResponse(),
	imageLargest: resourceResponse(),
	imagePointOfInterest: resourceResponse(),
	imagePointOfInterestCrops: resourceResponse(),
	imageRegions: resourceResponse(),
	imageUpdate: resourceResponse(),
	imageDelete: SmugMugDeleteResponseSchema,
	imagePrices: resourceResponse(),
	imagePriceExclusions: resourceResponse(),
	imageRotate: resourceResponse(),
	imageCrop: resourceResponse(),
	imageColor: resourceResponse(),
	imageWatermark: resourceResponse(),
	imageRemoveWatermark: resourceResponse(),
	imageAddKeywords: resourceResponse(),
	imageRemoveKeywords: resourceResponse(),
	profileGet: resourceResponse('UserProfile', false),
	profileUpdate: resourceResponse(),
	imageUpload: SmugMugUploadResponseSchema,
	albumImageGet: resourceResponse('AlbumImage', false),
	albumImageUpdate: resourceResponse(),
	albumImageDelete: SmugMugDeleteResponseSchema,
	albumImageMetadata: resourceResponse(),
	albumImageShareUris: resourceResponse(),
	albumImageDownload: resourceResponse(),
	albumImagePriceExclusions: resourceResponse(),
	commentGet: resourceResponse(),
	commentDelete: SmugMugDeleteResponseSchema,
	commentLookupType: resourceResponse(),
	commentList: resourceResponse(),
	commentCreate: resourceResponse(),
	downloadGet: resourceResponse(),
	catalogSkuGet: resourceResponse(),
	catalogSkuPrice: resourceResponse(),
	taskGet: resourceResponse(),
	templateGet: resourceResponse(),
	templateList: resourceResponse(),
	albumTemplateGet: resourceResponse(),
	guideGet: resourceResponse(),
	watermarkGet: resourceResponse(),
	watermarkCreate: resourceResponse(),
	printmarkGet: resourceResponse(),
	printmarkCreate: resourceResponse(),
	// These two answer with links only.
	statusGet: resourceResponse('Uris', false),
	statusImage: resourceResponse('Uris', false),
	statusColorTask: resourceResponse(),
	statusCropTask: resourceResponse(),
	statusRotateTask: resourceResponse(),
	statusWatermarkTask: resourceResponse(),
	cartGet: resourceResponse(),
	cartItems: resourceResponse(),
	cartCoupons: resourceResponse(),
	cartUsers: resourceResponse(),
	cartChangeCurrency: resourceResponse(),
	cartEmpty: resourceResponse(),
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
