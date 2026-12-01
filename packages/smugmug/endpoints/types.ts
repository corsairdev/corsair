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
		({ nodeId: _nodeId, ...body }) => Object.keys(body).length > 0,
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
		({ albumKey: _albumKey, ...body }) => Object.keys(body).length > 0,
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
	.max(2048)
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
		Name: z.string().min(1),
		UrlName: z.string().min(1),
		Privacy: z.enum(['Public', 'Unlisted', 'Private']),
	})
	.strict();
const FolderCreateAlbumInputSchema = z
	.object({
		nickname: id,
		folderPath: FolderPathSchema.optional(),
		NiceName: z.string().min(1),
		Title: z.string().min(1),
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
			Object.keys(body).length > 0,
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
		Latitude: z.number().min(-90).max(90).optional(),
		Longitude: z.number().min(-180).max(180).optional(),
		Altitude: z.number().int().min(0).optional(),
	})
	.strict()
	.refine(
		({ albumKey: _albumKey, imageKey: _imageKey, ...body }) =>
			Object.keys(body).length > 0,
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
		Name: z.string().min(1).max(255),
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
	templateList: EmptyInputSchema,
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
	cartItems: EmptyInputSchema,
	cartCoupons: CartCouponsInputSchema,
	cartUsers: EmptyInputSchema,
	cartChangeCurrency: CartChangeCurrencyInputSchema,
	cartEmpty: EmptyInputSchema,
} as const;

export const SmugMugEndpointOutputSchemas = {
	userGet: SmugMugApiResponseSchema,
	userRootNode: SmugMugApiResponseSchema,
	userAlbums: SmugMugApiResponseSchema,
	userRecentImages: SmugMugApiResponseSchema,
	userGeoMedia: SmugMugApiResponseSchema,
	userPopularMedia: SmugMugApiResponseSchema,
	userTopKeywords: SmugMugApiResponseSchema,
	userFeatures: SmugMugApiResponseSchema,
	userSiteSettings: SmugMugApiResponseSchema,
	userUrlPathLookup: SmugMugApiResponseSchema,
	userBioImage: SmugMugApiResponseSchema,
	userCoverImage: SmugMugApiResponseSchema,
	userAuthUser: SmugMugApiResponseSchema,
	userSiteUser: SmugMugApiResponseSchema,
	globalUrlPathLookup: SmugMugApiResponseSchema,
	webUriLookup: SmugMugApiResponseSchema,
	albumSearch: SmugMugApiResponseSchema,
	nodeSearch: SmugMugApiResponseSchema,
	imageSearch: SmugMugApiResponseSchema,
	nodeGet: SmugMugApiResponseSchema,
	nodeChildren: SmugMugApiResponseSchema,
	nodeCreate: SmugMugApiResponseSchema,
	nodeUpdate: SmugMugApiResponseSchema,
	nodeDelete: SmugMugDeleteResponseSchema,
	nodePricelist: SmugMugApiResponseSchema,
	nodeParent: SmugMugApiResponseSchema,
	nodeParents: SmugMugApiResponseSchema,
	nodeCover: SmugMugApiResponseSchema,
	nodeHighlight: SmugMugApiResponseSchema,
	folderGet: SmugMugApiResponseSchema,
	folderById: SmugMugApiResponseSchema,
	folderFolders: SmugMugApiResponseSchema,
	folderAlbums: SmugMugApiResponseSchema,
	folderPages: SmugMugApiResponseSchema,
	folderList: SmugMugApiResponseSchema,
	folderAlbumList: SmugMugApiResponseSchema,
	folderSearch: SmugMugApiResponseSchema,
	folderParent: SmugMugApiResponseSchema,
	folderParents: SmugMugApiResponseSchema,
	folderSize: SmugMugApiResponseSchema,
	folderHighlight: SmugMugApiResponseSchema,
	folderCreate: SmugMugApiResponseSchema,
	folderCreateAlbum: SmugMugApiResponseSchema,
	folderUpdate: SmugMugApiResponseSchema,
	folderDelete: SmugMugDeleteResponseSchema,
	albumGet: SmugMugApiResponseSchema,
	albumImages: SmugMugApiResponseSchema,
	albumGeoMedia: SmugMugApiResponseSchema,
	albumPopularMedia: SmugMugApiResponseSchema,
	albumHighlightImage: SmugMugApiResponseSchema,
	albumShareUris: SmugMugApiResponseSchema,
	albumUpdate: SmugMugApiResponseSchema,
	albumDelete: SmugMugDeleteResponseSchema,
	albumPrices: SmugMugApiResponseSchema,
	albumPriceExclusions: SmugMugApiResponseSchema,
	albumDownloads: SmugMugApiResponseSchema,
	albumRequestDownload: SmugMugApiResponseSchema,
	albumCancelDownloads: SmugMugDeleteResponseSchema,
	imageGet: SmugMugApiResponseSchema,
	imageMetadata: SmugMugApiResponseSchema,
	imageSizes: SmugMugApiResponseSchema,
	imageSizeDetails: SmugMugApiResponseSchema,
	imageLargest: SmugMugApiResponseSchema,
	imagePointOfInterest: SmugMugApiResponseSchema,
	imagePointOfInterestCrops: SmugMugApiResponseSchema,
	imageRegions: SmugMugApiResponseSchema,
	imageUpdate: SmugMugApiResponseSchema,
	imageDelete: SmugMugDeleteResponseSchema,
	imagePrices: SmugMugApiResponseSchema,
	imagePriceExclusions: SmugMugApiResponseSchema,
	imageRotate: SmugMugApiResponseSchema,
	imageCrop: SmugMugApiResponseSchema,
	imageColor: SmugMugApiResponseSchema,
	imageWatermark: SmugMugApiResponseSchema,
	imageRemoveWatermark: SmugMugApiResponseSchema,
	imageAddKeywords: SmugMugApiResponseSchema,
	imageRemoveKeywords: SmugMugApiResponseSchema,
	profileGet: SmugMugApiResponseSchema,
	profileUpdate: SmugMugApiResponseSchema,
	imageUpload: SmugMugUploadResponseSchema,
	albumImageGet: SmugMugApiResponseSchema,
	albumImageUpdate: SmugMugApiResponseSchema,
	albumImageDelete: SmugMugDeleteResponseSchema,
	albumImageMetadata: SmugMugApiResponseSchema,
	albumImageShareUris: SmugMugApiResponseSchema,
	albumImageDownload: SmugMugApiResponseSchema,
	albumImagePriceExclusions: SmugMugApiResponseSchema,
	commentGet: SmugMugApiResponseSchema,
	commentDelete: SmugMugDeleteResponseSchema,
	commentLookupType: SmugMugApiResponseSchema,
	commentList: SmugMugApiResponseSchema,
	commentCreate: SmugMugApiResponseSchema,
	downloadGet: SmugMugApiResponseSchema,
	catalogSkuGet: SmugMugApiResponseSchema,
	catalogSkuPrice: SmugMugApiResponseSchema,
	taskGet: SmugMugApiResponseSchema,
	templateGet: SmugMugApiResponseSchema,
	templateList: SmugMugApiResponseSchema,
	albumTemplateGet: SmugMugApiResponseSchema,
	guideGet: SmugMugApiResponseSchema,
	watermarkGet: SmugMugApiResponseSchema,
	watermarkCreate: SmugMugApiResponseSchema,
	printmarkGet: SmugMugApiResponseSchema,
	printmarkCreate: SmugMugApiResponseSchema,
	statusGet: SmugMugApiResponseSchema,
	statusImage: SmugMugApiResponseSchema,
	statusColorTask: SmugMugApiResponseSchema,
	statusCropTask: SmugMugApiResponseSchema,
	statusRotateTask: SmugMugApiResponseSchema,
	statusWatermarkTask: SmugMugApiResponseSchema,
	cartGet: SmugMugApiResponseSchema,
	cartItems: SmugMugApiResponseSchema,
	cartCoupons: SmugMugApiResponseSchema,
	cartUsers: SmugMugApiResponseSchema,
	cartChangeCurrency: SmugMugApiResponseSchema,
	cartEmpty: SmugMugApiResponseSchema,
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
