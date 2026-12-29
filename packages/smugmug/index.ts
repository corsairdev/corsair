import type {
	AuthTypes,
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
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
import {
	SmugMugEndpointInputSchemas,
	SmugMugEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SmugMugSchema } from './schema';

export type SmugMugPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The API key, or JSON with `consumerKey`, `consumerSecret`, `accessToken` and `accessTokenSecret`, for a single-tenant integration. */
	key?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof smugMugEndpointsNested>;
};

export type SmugMugContext = CorsairPluginContext<
	typeof SmugMugSchema,
	SmugMugPluginOptions
>;

export type SmugMugKeyBuilderContext = KeyBuilderContext<
	SmugMugPluginOptions,
	typeof smugMugAuthConfig
>;
export type SmugMugBoundEndpoints = BindEndpoints<
	typeof smugMugEndpointsNested
>;

const smugMugEndpointsNested = {
	user: {
		get: User.get,
		rootNode: User.rootNode,
		albums: User.albums,
		recentImages: User.recentImages,
		geoMedia: User.geoMedia,
		popularMedia: User.popularMedia,
		imageSearch: User.imageSearch,
		featuredAlbums: User.featuredAlbums,
		topKeywords: User.topKeywords,
		features: User.features,
		siteSettings: User.siteSettings,
		urlPathLookup: User.urlPathLookup,
		bioImage: User.bioImage,
		coverImage: User.coverImage,
		authUser: User.authUser,
		siteUser: User.siteUser,
	},
	search: {
		albums: Search.albums,
		nodes: Search.nodes,
		images: Search.images,
	},
	lookup: {
		nicknameUrlPath: Lookup.nicknameUrlPath,
		webUri: Lookup.webUri,
	},
	catalogSku: {
		get: CatalogSku.get,
		price: CatalogSku.price,
	},
	node: {
		get: Node.get,
		children: Node.children,
		create: Node.create,
		update: Node.update,
		delete: Node.delete,
		parent: Node.parent,
		parents: Node.parents,
		cover: Node.cover,
		highlight: Node.highlight,
		pricelist: Node.pricelist,
	},
	folder: {
		get: Folder.get,
		byId: Folder.byId,
		folders: Folder.folders,
		albums: Folder.albums,
		pages: Folder.pages,
		list: Folder.list,
		albumList: Folder.albumList,
		search: Folder.search,
		parent: Folder.parent,
		parents: Folder.parents,
		size: Folder.size,
		highlight: Folder.highlight,
		create: Folder.create,
		createAlbum: Folder.createAlbum,
		update: Folder.update,
		delete: Folder.delete,
	},
	album: {
		get: Album.get,
		images: Album.images,
		geoMedia: Album.geoMedia,
		popularMedia: Album.popularMedia,
		highlightImage: Album.highlightImage,
		shareUris: Album.shareUris,
		update: Album.update,
		delete: Album.delete,
		prices: Album.prices,
		priceExclusions: Album.priceExclusions,
		downloads: Album.downloads,
		requestDownload: Album.requestDownload,
		cancelDownloads: Album.cancelDownloads,
	},
	albumImage: {
		get: AlbumImage.get,
		update: AlbumImage.update,
		delete: AlbumImage.delete,
		metadata: AlbumImage.metadata,
		shareUris: AlbumImage.shareUris,
		priceExclusions: AlbumImage.priceExclusions,
		download: AlbumImage.download,
	},
	image: {
		get: Image.get,
		metadata: Image.metadata,
		sizes: Image.sizes,
		sizeDetails: Image.sizeDetails,
		largest: Image.largest,
		pointOfInterest: Image.pointOfInterest,
		pointOfInterestCrops: Image.pointOfInterestCrops,
		regions: Image.regions,
		update: Image.update,
		delete: Image.delete,
		upload: Image.upload,
		prices: Image.prices,
		priceExclusions: Image.priceExclusions,
		rotate: Image.rotate,
		crop: Image.crop,
		color: Image.color,
		watermark: Image.watermark,
		removeWatermark: Image.removeWatermark,
		addKeywords: Image.addKeywords,
		removeKeywords: Image.removeKeywords,
	},
	profile: {
		get: Profile.get,
		update: Profile.update,
	},
	comment: {
		get: Comment.get,
		delete: Comment.delete,
		lookupType: Comment.lookupType,
		list: Comment.list,
		create: Comment.create,
	},
	download: { get: Download.get },
	task: { get: Task.get },
	template: { get: Template.get, list: Template.list },
	guide: { get: Guide.get },
	albumTemplate: { get: AlbumTemplate.get },
	watermark: { get: Watermark.get, create: Watermark.create },
	printmark: { get: Printmark.get, create: Printmark.create },
	status: {
		get: Status.get,
		image: Status.image,
		colorTask: Status.colorTask,
		cropTask: Status.cropTask,
		rotateTask: Status.rotateTask,
		watermarkTask: Status.watermarkTask,
	},
	cart: {
		get: Cart.get,
		items: Cart.items,
		coupons: Cart.coupons,
		users: Cart.users,
		changeCurrency: Cart.changeCurrency,
		empty: Cart.empty,
	},
} as const;

export type SmugMugEndpoints = typeof smugMugEndpointsNested;

export const smugmugEndpointSchemas = {
	'user.get': {
		input: SmugMugEndpointInputSchemas.userGet,
		output: SmugMugEndpointOutputSchemas.userGet,
	},
	'user.rootNode': {
		input: SmugMugEndpointInputSchemas.userRootNode,
		output: SmugMugEndpointOutputSchemas.userRootNode,
	},
	'user.albums': {
		input: SmugMugEndpointInputSchemas.userAlbums,
		output: SmugMugEndpointOutputSchemas.userAlbums,
	},
	'user.recentImages': {
		input: SmugMugEndpointInputSchemas.userRecentImages,
		output: SmugMugEndpointOutputSchemas.userRecentImages,
	},
	'user.geoMedia': {
		input: SmugMugEndpointInputSchemas.userGeoMedia,
		output: SmugMugEndpointOutputSchemas.userGeoMedia,
	},
	'user.popularMedia': {
		input: SmugMugEndpointInputSchemas.userPopularMedia,
		output: SmugMugEndpointOutputSchemas.userPopularMedia,
	},
	'user.imageSearch': {
		input: SmugMugEndpointInputSchemas.userImageSearch,
		output: SmugMugEndpointOutputSchemas.userImageSearch,
	},
	'user.featuredAlbums': {
		input: SmugMugEndpointInputSchemas.userFeaturedAlbums,
		output: SmugMugEndpointOutputSchemas.userFeaturedAlbums,
	},
	'user.topKeywords': {
		input: SmugMugEndpointInputSchemas.userTopKeywords,
		output: SmugMugEndpointOutputSchemas.userTopKeywords,
	},
	'user.features': {
		input: SmugMugEndpointInputSchemas.userFeatures,
		output: SmugMugEndpointOutputSchemas.userFeatures,
	},
	'user.siteSettings': {
		input: SmugMugEndpointInputSchemas.userSiteSettings,
		output: SmugMugEndpointOutputSchemas.userSiteSettings,
	},
	'user.urlPathLookup': {
		input: SmugMugEndpointInputSchemas.userUrlPathLookup,
		output: SmugMugEndpointOutputSchemas.userUrlPathLookup,
	},
	'user.bioImage': {
		input: SmugMugEndpointInputSchemas.userBioImage,
		output: SmugMugEndpointOutputSchemas.userBioImage,
	},
	'user.coverImage': {
		input: SmugMugEndpointInputSchemas.userCoverImage,
		output: SmugMugEndpointOutputSchemas.userCoverImage,
	},
	'user.authUser': {
		input: SmugMugEndpointInputSchemas.userAuthUser,
		output: SmugMugEndpointOutputSchemas.userAuthUser,
	},
	'user.siteUser': {
		input: SmugMugEndpointInputSchemas.userSiteUser,
		output: SmugMugEndpointOutputSchemas.userSiteUser,
	},
	'search.albums': {
		input: SmugMugEndpointInputSchemas.albumSearch,
		output: SmugMugEndpointOutputSchemas.albumSearch,
	},
	'search.nodes': {
		input: SmugMugEndpointInputSchemas.nodeSearch,
		output: SmugMugEndpointOutputSchemas.nodeSearch,
	},
	'search.images': {
		input: SmugMugEndpointInputSchemas.imageSearch,
		output: SmugMugEndpointOutputSchemas.imageSearch,
	},
	'lookup.nicknameUrlPath': {
		input: SmugMugEndpointInputSchemas.globalUrlPathLookup,
		output: SmugMugEndpointOutputSchemas.globalUrlPathLookup,
	},
	'lookup.webUri': {
		input: SmugMugEndpointInputSchemas.webUriLookup,
		output: SmugMugEndpointOutputSchemas.webUriLookup,
	},
	'node.get': {
		input: SmugMugEndpointInputSchemas.nodeGet,
		output: SmugMugEndpointOutputSchemas.nodeGet,
	},
	'node.children': {
		input: SmugMugEndpointInputSchemas.nodeChildren,
		output: SmugMugEndpointOutputSchemas.nodeChildren,
	},
	'node.create': {
		input: SmugMugEndpointInputSchemas.nodeCreate,
		output: SmugMugEndpointOutputSchemas.nodeCreate,
	},
	'node.update': {
		input: SmugMugEndpointInputSchemas.nodeUpdate,
		output: SmugMugEndpointOutputSchemas.nodeUpdate,
	},
	'node.delete': {
		input: SmugMugEndpointInputSchemas.nodeDelete,
		output: SmugMugEndpointOutputSchemas.nodeDelete,
	},
	'node.parent': {
		input: SmugMugEndpointInputSchemas.nodeParent,
		output: SmugMugEndpointOutputSchemas.nodeParent,
	},
	'node.parents': {
		input: SmugMugEndpointInputSchemas.nodeParents,
		output: SmugMugEndpointOutputSchemas.nodeParents,
	},
	'node.cover': {
		input: SmugMugEndpointInputSchemas.nodeCover,
		output: SmugMugEndpointOutputSchemas.nodeCover,
	},
	'node.highlight': {
		input: SmugMugEndpointInputSchemas.nodeHighlight,
		output: SmugMugEndpointOutputSchemas.nodeHighlight,
	},
	'node.pricelist': {
		input: SmugMugEndpointInputSchemas.nodePricelist,
		output: SmugMugEndpointOutputSchemas.nodePricelist,
	},
	'folder.get': {
		input: SmugMugEndpointInputSchemas.folderGet,
		output: SmugMugEndpointOutputSchemas.folderGet,
	},
	'folder.byId': {
		input: SmugMugEndpointInputSchemas.folderById,
		output: SmugMugEndpointOutputSchemas.folderById,
	},
	'folder.folders': {
		input: SmugMugEndpointInputSchemas.folderFolders,
		output: SmugMugEndpointOutputSchemas.folderFolders,
	},
	'folder.albums': {
		input: SmugMugEndpointInputSchemas.folderAlbums,
		output: SmugMugEndpointOutputSchemas.folderAlbums,
	},
	'folder.pages': {
		input: SmugMugEndpointInputSchemas.folderPages,
		output: SmugMugEndpointOutputSchemas.folderPages,
	},
	'folder.list': {
		input: SmugMugEndpointInputSchemas.folderList,
		output: SmugMugEndpointOutputSchemas.folderList,
	},
	'folder.albumList': {
		input: SmugMugEndpointInputSchemas.folderAlbumList,
		output: SmugMugEndpointOutputSchemas.folderAlbumList,
	},
	'folder.search': {
		input: SmugMugEndpointInputSchemas.folderSearch,
		output: SmugMugEndpointOutputSchemas.folderSearch,
	},
	'folder.parent': {
		input: SmugMugEndpointInputSchemas.folderParent,
		output: SmugMugEndpointOutputSchemas.folderParent,
	},
	'folder.parents': {
		input: SmugMugEndpointInputSchemas.folderParents,
		output: SmugMugEndpointOutputSchemas.folderParents,
	},
	'folder.size': {
		input: SmugMugEndpointInputSchemas.folderSize,
		output: SmugMugEndpointOutputSchemas.folderSize,
	},
	'folder.highlight': {
		input: SmugMugEndpointInputSchemas.folderHighlight,
		output: SmugMugEndpointOutputSchemas.folderHighlight,
	},
	'folder.create': {
		input: SmugMugEndpointInputSchemas.folderCreate,
		output: SmugMugEndpointOutputSchemas.folderCreate,
	},
	'folder.createAlbum': {
		input: SmugMugEndpointInputSchemas.folderCreateAlbum,
		output: SmugMugEndpointOutputSchemas.folderCreateAlbum,
	},
	'folder.update': {
		input: SmugMugEndpointInputSchemas.folderUpdate,
		output: SmugMugEndpointOutputSchemas.folderUpdate,
	},
	'folder.delete': {
		input: SmugMugEndpointInputSchemas.folderDelete,
		output: SmugMugEndpointOutputSchemas.folderDelete,
	},
	'album.get': {
		input: SmugMugEndpointInputSchemas.albumGet,
		output: SmugMugEndpointOutputSchemas.albumGet,
	},
	'album.images': {
		input: SmugMugEndpointInputSchemas.albumImages,
		output: SmugMugEndpointOutputSchemas.albumImages,
	},
	'album.geoMedia': {
		input: SmugMugEndpointInputSchemas.albumGeoMedia,
		output: SmugMugEndpointOutputSchemas.albumGeoMedia,
	},
	'album.popularMedia': {
		input: SmugMugEndpointInputSchemas.albumPopularMedia,
		output: SmugMugEndpointOutputSchemas.albumPopularMedia,
	},
	'album.highlightImage': {
		input: SmugMugEndpointInputSchemas.albumHighlightImage,
		output: SmugMugEndpointOutputSchemas.albumHighlightImage,
	},
	'album.shareUris': {
		input: SmugMugEndpointInputSchemas.albumShareUris,
		output: SmugMugEndpointOutputSchemas.albumShareUris,
	},
	'album.update': {
		input: SmugMugEndpointInputSchemas.albumUpdate,
		output: SmugMugEndpointOutputSchemas.albumUpdate,
	},
	'album.delete': {
		input: SmugMugEndpointInputSchemas.albumDelete,
		output: SmugMugEndpointOutputSchemas.albumDelete,
	},
	'album.prices': {
		input: SmugMugEndpointInputSchemas.albumPrices,
		output: SmugMugEndpointOutputSchemas.albumPrices,
	},
	'album.priceExclusions': {
		input: SmugMugEndpointInputSchemas.albumPriceExclusions,
		output: SmugMugEndpointOutputSchemas.albumPriceExclusions,
	},
	'album.downloads': {
		input: SmugMugEndpointInputSchemas.albumDownloads,
		output: SmugMugEndpointOutputSchemas.albumDownloads,
	},
	'album.requestDownload': {
		input: SmugMugEndpointInputSchemas.albumRequestDownload,
		output: SmugMugEndpointOutputSchemas.albumRequestDownload,
	},
	'album.cancelDownloads': {
		input: SmugMugEndpointInputSchemas.albumCancelDownloads,
		output: SmugMugEndpointOutputSchemas.albumCancelDownloads,
	},
	'albumImage.get': {
		input: SmugMugEndpointInputSchemas.albumImageGet,
		output: SmugMugEndpointOutputSchemas.albumImageGet,
	},
	'albumImage.update': {
		input: SmugMugEndpointInputSchemas.albumImageUpdate,
		output: SmugMugEndpointOutputSchemas.albumImageUpdate,
	},
	'albumImage.delete': {
		input: SmugMugEndpointInputSchemas.albumImageDelete,
		output: SmugMugEndpointOutputSchemas.albumImageDelete,
	},
	'albumImage.metadata': {
		input: SmugMugEndpointInputSchemas.albumImageMetadata,
		output: SmugMugEndpointOutputSchemas.albumImageMetadata,
	},
	'albumImage.shareUris': {
		input: SmugMugEndpointInputSchemas.albumImageShareUris,
		output: SmugMugEndpointOutputSchemas.albumImageShareUris,
	},
	'albumImage.download': {
		input: SmugMugEndpointInputSchemas.albumImageDownload,
		output: SmugMugEndpointOutputSchemas.albumImageDownload,
	},
	'albumImage.priceExclusions': {
		input: SmugMugEndpointInputSchemas.albumImagePriceExclusions,
		output: SmugMugEndpointOutputSchemas.albumImagePriceExclusions,
	},
	'image.get': {
		input: SmugMugEndpointInputSchemas.imageGet,
		output: SmugMugEndpointOutputSchemas.imageGet,
	},
	'image.metadata': {
		input: SmugMugEndpointInputSchemas.imageMetadata,
		output: SmugMugEndpointOutputSchemas.imageMetadata,
	},
	'image.sizes': {
		input: SmugMugEndpointInputSchemas.imageSizes,
		output: SmugMugEndpointOutputSchemas.imageSizes,
	},
	'image.sizeDetails': {
		input: SmugMugEndpointInputSchemas.imageSizeDetails,
		output: SmugMugEndpointOutputSchemas.imageSizeDetails,
	},
	'image.largest': {
		input: SmugMugEndpointInputSchemas.imageLargest,
		output: SmugMugEndpointOutputSchemas.imageLargest,
	},
	'image.pointOfInterest': {
		input: SmugMugEndpointInputSchemas.imagePointOfInterest,
		output: SmugMugEndpointOutputSchemas.imagePointOfInterest,
	},
	'image.pointOfInterestCrops': {
		input: SmugMugEndpointInputSchemas.imagePointOfInterestCrops,
		output: SmugMugEndpointOutputSchemas.imagePointOfInterestCrops,
	},
	'image.regions': {
		input: SmugMugEndpointInputSchemas.imageRegions,
		output: SmugMugEndpointOutputSchemas.imageRegions,
	},
	'image.update': {
		input: SmugMugEndpointInputSchemas.imageUpdate,
		output: SmugMugEndpointOutputSchemas.imageUpdate,
	},
	'image.delete': {
		input: SmugMugEndpointInputSchemas.imageDelete,
		output: SmugMugEndpointOutputSchemas.imageDelete,
	},
	'image.prices': {
		input: SmugMugEndpointInputSchemas.imagePrices,
		output: SmugMugEndpointOutputSchemas.imagePrices,
	},
	'image.priceExclusions': {
		input: SmugMugEndpointInputSchemas.imagePriceExclusions,
		output: SmugMugEndpointOutputSchemas.imagePriceExclusions,
	},
	'image.rotate': {
		input: SmugMugEndpointInputSchemas.imageRotate,
		output: SmugMugEndpointOutputSchemas.imageRotate,
	},
	'image.crop': {
		input: SmugMugEndpointInputSchemas.imageCrop,
		output: SmugMugEndpointOutputSchemas.imageCrop,
	},
	'image.color': {
		input: SmugMugEndpointInputSchemas.imageColor,
		output: SmugMugEndpointOutputSchemas.imageColor,
	},
	'image.watermark': {
		input: SmugMugEndpointInputSchemas.imageWatermark,
		output: SmugMugEndpointOutputSchemas.imageWatermark,
	},
	'image.removeWatermark': {
		input: SmugMugEndpointInputSchemas.imageRemoveWatermark,
		output: SmugMugEndpointOutputSchemas.imageRemoveWatermark,
	},
	'image.addKeywords': {
		input: SmugMugEndpointInputSchemas.imageAddKeywords,
		output: SmugMugEndpointOutputSchemas.imageAddKeywords,
	},
	'image.removeKeywords': {
		input: SmugMugEndpointInputSchemas.imageRemoveKeywords,
		output: SmugMugEndpointOutputSchemas.imageRemoveKeywords,
	},
	'image.upload': {
		input: SmugMugEndpointInputSchemas.imageUpload,
		output: SmugMugEndpointOutputSchemas.imageUpload,
	},
	'profile.get': {
		input: SmugMugEndpointInputSchemas.profileGet,
		output: SmugMugEndpointOutputSchemas.profileGet,
	},
	'profile.update': {
		input: SmugMugEndpointInputSchemas.profileUpdate,
		output: SmugMugEndpointOutputSchemas.profileUpdate,
	},
	'comment.get': {
		input: SmugMugEndpointInputSchemas.commentGet,
		output: SmugMugEndpointOutputSchemas.commentGet,
	},
	'comment.delete': {
		input: SmugMugEndpointInputSchemas.commentDelete,
		output: SmugMugEndpointOutputSchemas.commentDelete,
	},
	'comment.lookupType': {
		input: SmugMugEndpointInputSchemas.commentLookupType,
		output: SmugMugEndpointOutputSchemas.commentLookupType,
	},
	'comment.list': {
		input: SmugMugEndpointInputSchemas.commentList,
		output: SmugMugEndpointOutputSchemas.commentList,
	},
	'comment.create': {
		input: SmugMugEndpointInputSchemas.commentCreate,
		output: SmugMugEndpointOutputSchemas.commentCreate,
	},
	'download.get': {
		input: SmugMugEndpointInputSchemas.downloadGet,
		output: SmugMugEndpointOutputSchemas.downloadGet,
	},
	'task.get': {
		input: SmugMugEndpointInputSchemas.taskGet,
		output: SmugMugEndpointOutputSchemas.taskGet,
	},
	'catalogSku.get': {
		input: SmugMugEndpointInputSchemas.catalogSkuGet,
		output: SmugMugEndpointOutputSchemas.catalogSkuGet,
	},
	'catalogSku.price': {
		input: SmugMugEndpointInputSchemas.catalogSkuPrice,
		output: SmugMugEndpointOutputSchemas.catalogSkuPrice,
	},
	'template.get': {
		input: SmugMugEndpointInputSchemas.templateGet,
		output: SmugMugEndpointOutputSchemas.templateGet,
	},
	'template.list': {
		input: SmugMugEndpointInputSchemas.templateList,
		output: SmugMugEndpointOutputSchemas.templateList,
	},
	'guide.get': {
		input: SmugMugEndpointInputSchemas.guideGet,
		output: SmugMugEndpointOutputSchemas.guideGet,
	},
	'albumTemplate.get': {
		input: SmugMugEndpointInputSchemas.albumTemplateGet,
		output: SmugMugEndpointOutputSchemas.albumTemplateGet,
	},
	'watermark.get': {
		input: SmugMugEndpointInputSchemas.watermarkGet,
		output: SmugMugEndpointOutputSchemas.watermarkGet,
	},
	'watermark.create': {
		input: SmugMugEndpointInputSchemas.watermarkCreate,
		output: SmugMugEndpointOutputSchemas.watermarkCreate,
	},
	'printmark.get': {
		input: SmugMugEndpointInputSchemas.printmarkGet,
		output: SmugMugEndpointOutputSchemas.printmarkGet,
	},
	'printmark.create': {
		input: SmugMugEndpointInputSchemas.printmarkCreate,
		output: SmugMugEndpointOutputSchemas.printmarkCreate,
	},
	'status.get': {
		input: SmugMugEndpointInputSchemas.statusGet,
		output: SmugMugEndpointOutputSchemas.statusGet,
	},
	'status.image': {
		input: SmugMugEndpointInputSchemas.statusImage,
		output: SmugMugEndpointOutputSchemas.statusImage,
	},
	'status.colorTask': {
		input: SmugMugEndpointInputSchemas.statusColorTask,
		output: SmugMugEndpointOutputSchemas.statusColorTask,
	},
	'status.cropTask': {
		input: SmugMugEndpointInputSchemas.statusCropTask,
		output: SmugMugEndpointOutputSchemas.statusCropTask,
	},
	'status.rotateTask': {
		input: SmugMugEndpointInputSchemas.statusRotateTask,
		output: SmugMugEndpointOutputSchemas.statusRotateTask,
	},
	'status.watermarkTask': {
		input: SmugMugEndpointInputSchemas.statusWatermarkTask,
		output: SmugMugEndpointOutputSchemas.statusWatermarkTask,
	},
	'cart.get': {
		input: SmugMugEndpointInputSchemas.cartGet,
		output: SmugMugEndpointOutputSchemas.cartGet,
	},
	'cart.items': {
		input: SmugMugEndpointInputSchemas.cartItems,
		output: SmugMugEndpointOutputSchemas.cartItems,
	},
	'cart.coupons': {
		input: SmugMugEndpointInputSchemas.cartCoupons,
		output: SmugMugEndpointOutputSchemas.cartCoupons,
	},
	'cart.users': {
		input: SmugMugEndpointInputSchemas.cartUsers,
		output: SmugMugEndpointOutputSchemas.cartUsers,
	},
	'cart.changeCurrency': {
		input: SmugMugEndpointInputSchemas.cartChangeCurrency,
		output: SmugMugEndpointOutputSchemas.cartChangeCurrency,
	},
	'cart.empty': {
		input: SmugMugEndpointInputSchemas.cartEmpty,
		output: SmugMugEndpointOutputSchemas.cartEmpty,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof smugMugEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key';

const smugMugEndpointMeta = {
	'user.get': {
		riskLevel: 'read',
		description: 'Read a public or authorized SmugMug user resource.',
	},
	'user.rootNode': {
		riskLevel: 'read',
		description: 'Read the root node for a SmugMug user.',
	},
	'user.albums': {
		riskLevel: 'read',
		description: 'List a user’s albums with count/start pagination.',
	},
	'user.recentImages': {
		riskLevel: 'read',
		description: 'List a user’s recent images with count/start pagination.',
	},
	'user.geoMedia': {
		riskLevel: 'read',
		description: 'List geotagged user images with media type and sort filters.',
	},
	'user.popularMedia': {
		riskLevel: 'read',
		description: 'List popular user images with an optional media type.',
	},
	'user.imageSearch': {
		riskLevel: 'read',
		description: "Search the photos and videos on one user's site by words.",
	},
	'user.featuredAlbums': {
		riskLevel: 'read',
		description: 'List the albums a user features on their site.',
	},
	'user.topKeywords': {
		riskLevel: 'read',
		description: 'Read the most-used keywords for a user or node.',
	},
	'user.features': {
		riskLevel: 'read',
		description: 'Read the feature flags available to a user account.',
	},
	'user.siteSettings': {
		riskLevel: 'read',
		description: 'Read documented site settings for a user.',
	},
	'user.urlPathLookup': {
		riskLevel: 'read',
		description: 'Resolve a user folder, album, or page by its URL path.',
	},
	'user.bioImage': {
		riskLevel: 'read',
		description: 'Read the user profile bio image.',
	},
	'user.coverImage': {
		riskLevel: 'read',
		description: 'Read the user profile cover image.',
	},
	'user.authUser': {
		riskLevel: 'read',
		description: 'Read the user associated with the current OAuth session.',
	},
	'user.siteUser': {
		riskLevel: 'read',
		description:
			'Read the user associated with the current SmugMug site domain.',
	},
	'node.get': {
		riskLevel: 'read',
		description: 'Read a folder, album, or page node.',
	},
	'node.children': {
		riskLevel: 'read',
		description: 'List a node’s children with count/start pagination.',
	},
	'node.create': {
		riskLevel: 'write',
		description: 'Create a folder, album, or page beneath a node.',
	},
	'node.update': {
		riskLevel: 'write',
		description: 'Update documented mutable node fields.',
	},
	'node.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a node.',
	},
	'node.parent': {
		riskLevel: 'read',
		description: 'Read the parent node for a node.',
	},
	'node.parents': {
		riskLevel: 'read',
		description: 'Read the parent hierarchy for a node.',
	},
	'node.cover': {
		riskLevel: 'read',
		description: 'Read the cover image for a node.',
	},
	'node.highlight': {
		riskLevel: 'read',
		description: 'Read the highlight image for a node.',
	},
	'node.pricelist': {
		riskLevel: 'read',
		description: 'Read the pricelist mapped to a node.',
	},
	'album.get': {
		riskLevel: 'read',
		description: 'Read an album and its settings.',
	},
	'album.images': {
		riskLevel: 'read',
		description: 'List album images with count/start pagination.',
	},
	'album.geoMedia': {
		riskLevel: 'read',
		description: 'List geotagged images in an album.',
	},
	'album.popularMedia': {
		riskLevel: 'read',
		description: 'List popular images in an album.',
	},
	'album.highlightImage': {
		riskLevel: 'read',
		description: 'Read the highlight image for an album.',
	},
	'album.shareUris': {
		riskLevel: 'read',
		description: 'Read slideshow and sharing links for an album.',
	},
	'album.update': {
		riskLevel: 'write',
		description: 'Update documented album settings.',
	},
	'album.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete an album.',
	},
	'image.get': {
		riskLevel: 'read',
		description: 'Read image metadata and links.',
	},
	'image.metadata': {
		riskLevel: 'read',
		description: 'Read the extended metadata recorded for an image.',
	},
	'image.sizes': {
		riskLevel: 'read',
		description: 'Read the available size choices for an image.',
	},
	'image.sizeDetails': {
		riskLevel: 'read',
		description: 'Read the raw media URLs and dimensions for an image.',
	},
	'image.largest': {
		riskLevel: 'read',
		description:
			'Read the largest usable image URL up to an optional documented size.',
	},
	'image.pointOfInterest': {
		riskLevel: 'read',
		description: 'Read the point-of-interest metadata for an image.',
	},
	'image.pointOfInterestCrops': {
		riskLevel: 'read',
		description: 'List point-of-interest crops for an image.',
	},
	'image.regions': {
		riskLevel: 'read',
		description: 'List regions for an image.',
	},
	'image.update': {
		riskLevel: 'write',
		description: 'Update documented image metadata.',
	},
	'image.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete an image.',
	},
	'image.upload': {
		riskLevel: 'write',
		description: 'Upload a photo or video to a SmugMug album.',
	},
	'profile.get': {
		riskLevel: 'read',
		description: 'Read the public profile for a user.',
	},
	'profile.update': {
		riskLevel: 'write',
		description: 'Update a user’s profile biography.',
	},
	'search.albums': {
		riskLevel: 'read',
		description: 'Search albums within a SmugMug Folder, Node, or User URI.',
	},
	'search.nodes': {
		riskLevel: 'read',
		description: 'Search nodes within a SmugMug Folder, Node, or User URI.',
	},
	'search.images': {
		riskLevel: 'read',
		description: 'Search images within a SmugMug URI with documented filters.',
	},
	'lookup.nicknameUrlPath': {
		riskLevel: 'read',
		description: 'Resolve a folder, album, or page by nickname and URL path.',
	},
	'lookup.webUri': {
		riskLevel: 'read',
		description: 'Resolve a folder, album, image, or page from its WebUri.',
	},
	'folder.get': {
		riskLevel: 'read',
		description: 'Read a legacy Folder by its user nickname and UrlName path.',
	},
	'folder.byId': {
		riskLevel: 'read',
		description: 'Read a legacy Folder by its stable FolderID.',
	},
	'folder.folders': {
		riskLevel: 'read',
		description: 'List child folders for a legacy Folder.',
	},
	'folder.albums': {
		riskLevel: 'read',
		description: 'List albums inside a legacy Folder.',
	},
	'folder.pages': {
		riskLevel: 'read',
		description: 'List pages inside a legacy Folder.',
	},
	'folder.list': {
		riskLevel: 'read',
		description: 'Recursively list a user’s legacy Folders.',
	},
	'folder.albumList': {
		riskLevel: 'read',
		description: 'List albums in a legacy Folder hierarchy.',
	},
	'folder.search': {
		riskLevel: 'read',
		description: 'Search legacy Folders by text and sort options.',
	},
	'folder.parent': {
		riskLevel: 'read',
		description: 'Read the parent Folder for a legacy Folder.',
	},
	'folder.parents': {
		riskLevel: 'read',
		description: 'Read ancestor Folders for a legacy Folder.',
	},
	'folder.size': {
		riskLevel: 'read',
		description: 'Read the calculated size of a legacy Folder.',
	},
	'folder.highlight': {
		riskLevel: 'read',
		description: 'Read the highlight image link for a legacy Folder.',
	},
	'folder.create': {
		riskLevel: 'write',
		description: 'Create a legacy Folder with the documented fields.',
	},
	'folder.createAlbum': {
		riskLevel: 'write',
		description:
			'Create an album inside a legacy Folder using the documented request fields.',
	},
	'folder.update': {
		riskLevel: 'write',
		description: 'Update documented mutable fields on a legacy Folder.',
	},
	'folder.delete': {
		riskLevel: 'destructive',
		description: 'Delete a legacy Folder and its folder relationship.',
	},
	'album.prices': {
		riskLevel: 'read',
		description: 'Read the purchasable SKU prices for an album.',
	},
	'album.priceExclusions': {
		riskLevel: 'read',
		description: 'Read the pricelist exclusions for an album.',
	},
	'album.downloads': {
		riskLevel: 'read',
		description: 'Read download requests associated with an album.',
	},
	'album.requestDownload': {
		riskLevel: 'destructive',
		description: 'Request an album download and send its verification email.',
	},
	'album.cancelDownloads': {
		riskLevel: 'destructive',
		description: 'Cancel album download requests.',
	},
	'albumImage.get': {
		riskLevel: 'read',
		description: 'Read an image in a particular album context.',
	},
	'albumImage.update': {
		riskLevel: 'write',
		description: 'Update image metadata through an AlbumImage relationship.',
	},
	'albumImage.delete': {
		riskLevel: 'destructive',
		description:
			'Remove an image from an album without deleting the source image.',
	},
	'albumImage.metadata': {
		riskLevel: 'read',
		description: 'Read metadata for an image in a particular album context.',
	},
	'albumImage.shareUris': {
		riskLevel: 'read',
		description: 'Read album-context share and purchase links for an image.',
	},
	'albumImage.download': {
		riskLevel: 'read',
		description: 'Get the provider-generated download URL for an album image.',
	},
	'albumImage.priceExclusions': {
		riskLevel: 'read',
		description: 'Read the pricelist exclusions for an image in an album.',
	},
	'image.prices': {
		riskLevel: 'read',
		description: 'Read the purchasable SKU prices for an image.',
	},
	'image.priceExclusions': {
		riskLevel: 'read',
		description: 'Read the pricelist exclusions for an image.',
	},
	'image.rotate': {
		riskLevel: 'destructive',
		description:
			'Rotate or flip the original images; SmugMug documents this as irreversible.',
	},
	'image.crop': {
		riskLevel: 'destructive',
		description:
			'Crop original images; SmugMug documents this as irreversible.',
	},
	'image.color': {
		riskLevel: 'destructive',
		description: 'Apply an irreversible color effect to original images.',
	},
	'image.watermark': {
		riskLevel: 'write',
		description: 'Add or remove a documented watermark on selected images.',
	},
	'image.removeWatermark': {
		riskLevel: 'write',
		description:
			'Remove a watermark from the image URIs using the documented DELETE action.',
	},
	'image.addKeywords': {
		riskLevel: 'write',
		description: 'Add keywords to a list of image URIs.',
	},
	'image.removeKeywords': {
		riskLevel: 'write',
		description: 'Remove keywords from a list of image URIs.',
	},
	'comment.get': {
		riskLevel: 'read',
		description: 'Read a comment by its ID.',
	},
	'comment.delete': {
		riskLevel: 'destructive',
		description: 'Delete a comment by its ID.',
	},
	'comment.lookupType': {
		riskLevel: 'read',
		description: 'Look up comments by Album or Image type, ID, and status.',
	},
	'comment.list': {
		riskLevel: 'read',
		description: 'List comments for an Album, Image, or Node.',
	},
	'comment.create': {
		riskLevel: 'destructive',
		description: 'Publish a comment on an Album, Image, or Node.',
	},
	'download.get': {
		riskLevel: 'read',
		description: 'Read a download resource by its ID.',
	},
	'catalogSku.get': {
		riskLevel: 'read',
		description: 'Read a purchasable catalog SKU by ID.',
	},
	'catalogSku.price': {
		riskLevel: 'read',
		description:
			'Calculate the documented catalog SKU price for an image or album.',
	},
	'task.get': {
		riskLevel: 'read',
		description: 'Poll an asynchronous SmugMug API task by task ID.',
	},
	'template.get': {
		riskLevel: 'read',
		description: 'Read a SmugMug site template by ID.',
	},
	'template.list': {
		riskLevel: 'read',
		description: 'List site-wide SmugMug templates.',
	},
	'guide.get': {
		riskLevel: 'read',
		description: 'Read a SmugMug walkthrough guide by ID.',
	},
	'albumTemplate.get': {
		riskLevel: 'read',
		description: 'Read an album template by ID.',
	},
	'watermark.get': {
		riskLevel: 'read',
		description: 'Read a watermark by ID.',
	},
	'watermark.create': {
		riskLevel: 'write',
		description:
			'Create a watermark from the documented image and display settings.',
	},
	'printmark.get': {
		riskLevel: 'read',
		description: 'Read a printmark by ID.',
	},
	'printmark.create': {
		riskLevel: 'write',
		description:
			'Create a printmark from the documented image and print settings.',
	},
	'status.get': {
		riskLevel: 'read',
		description: 'Read the SmugMug API status resource.',
	},
	'status.image': {
		riskLevel: 'read',
		description: 'Read the image task status resource index.',
	},
	'status.colorTask': {
		riskLevel: 'read',
		description: 'Read status for a color image task.',
	},
	'status.cropTask': {
		riskLevel: 'read',
		description: 'Read status for a crop image task.',
	},
	'status.rotateTask': {
		riskLevel: 'read',
		description: 'Read status for a rotate image task.',
	},
	'status.watermarkTask': {
		riskLevel: 'read',
		description: 'Read status for a watermark image task.',
	},
	'cart.get': {
		riskLevel: 'read',
		description: 'Read the current shopping cart summary.',
	},
	'cart.items': {
		riskLevel: 'read',
		description: 'List items in the current shopping cart.',
	},
	'cart.coupons': {
		riskLevel: 'read',
		description: 'List cart coupons in the requested currency.',
	},
	'cart.users': {
		riskLevel: 'read',
		description: 'List users associated with the current shopping cart.',
	},
	'cart.changeCurrency': {
		riskLevel: 'write',
		description: 'Change the currency selected in the current shopping cart.',
	},
	'cart.empty': {
		riskLevel: 'destructive',
		description: 'Remove every item from the current shopping cart.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof smugMugEndpointsNested>;

export const smugMugAuthConfig = {
	api_key: {
		account: ['api_secret', 'access_token', 'access_token_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

type AccountField = (typeof smugMugAuthConfig.api_key.account)[number];

/** The key as the client reads it: the API key alone, all four values, or the JSON an earlier version asked for. */
function storedCredentials(
	apiKey: string,
	account: Partial<Record<AccountField, string>> = {},
): string {
	const consumerKey = apiKey.trim();
	if (consumerKey.startsWith('{')) return consumerKey;
	const fields = smugMugAuthConfig.api_key.account;
	if (fields.every((field) => !account[field]))
		return JSON.stringify({ consumerKey });
	const missing = fields.find((field) => !account[field]);
	if (missing) throw new AuthMissingError('smugmug', missing);
	return JSON.stringify({
		consumerKey,
		consumerSecret: account.api_secret,
		accessToken: account.access_token,
		accessTokenSecret: account.access_token_secret,
	});
}

export type BaseSmugMugPlugin<T extends SmugMugPluginOptions> = CorsairPlugin<
	'smugmug',
	typeof SmugMugSchema,
	typeof smugMugEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType,
	typeof smugMugAuthConfig
>;

export type InternalSmugMugPlugin = BaseSmugMugPlugin<SmugMugPluginOptions>;
export type ExternalSmugMugPlugin<T extends SmugMugPluginOptions> =
	BaseSmugMugPlugin<T>;

export function smugmug<const T extends SmugMugPluginOptions>(
	incomingOptions: SmugMugPluginOptions & T = {} as SmugMugPluginOptions & T,
): ExternalSmugMugPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'smugmug',
		authConfig: smugMugAuthConfig,
		schema: SmugMugSchema,
		options,
		endpoints: smugMugEndpointsNested,
		webhooks: {},
		endpointMeta: smugMugEndpointMeta,
		endpointSchemas: smugmugEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: SmugMugKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return storedCredentials(options.key);
			if (!ctx.keys) throw new AuthMissingError('smugmug', 'api_key');
			const apiKey = await ctx.keys.get_api_key();
			if (!apiKey) throw new AuthMissingError('smugmug', 'api_key');
			return storedCredentials(apiKey, {
				api_secret: await storedValue(() => ctx.keys?.get_api_secret?.()),
				access_token: await storedValue(() => ctx.keys?.get_access_token?.()),
				access_token_secret: await storedValue(() =>
					ctx.keys?.get_access_token_secret?.(),
				),
			});
		},
	} satisfies InternalSmugMugPlugin;
}

export type { SmugMugCredentials } from './client';
export {
	createOAuthAuthorization,
	makeSmugMugRequest,
	makeSmugMugUpload,
	oauthEncode,
	SmugMugCredentialsSchema,
} from './client';
export type {
	SmugMugEndpointInputs,
	SmugMugEndpointOutputs,
} from './endpoints/types';
export {
	SmugMugApiResponseSchema,
	SmugMugDeleteResponseSchema,
	SmugMugUploadResponseSchema,
} from './endpoints/types';
