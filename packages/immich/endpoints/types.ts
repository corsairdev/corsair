import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const albumsUpdateInput = z.looseObject({
	defaultAssetOrder: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Asset sort order'),
});
const avatarUpdateInput = z.looseObject({
	color: z
		.enum([
			'primary',
			'pink',
			'red',
			'yellow',
			'blue',
			'green',
			'purple',
			'orange',
			'gray',
			'amber',
		])
		.optional()
		.describe('User avatar color'),
});
const castUpdateInput = z.looseObject({
	gCastEnabled: z
		.boolean()
		.optional()
		.describe('Whether Google Cast is enabled'),
});
const downloadUpdateInput = z.looseObject({
	archiveSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Maximum archive size in bytes'),
	includeEmbeddedVideos: z
		.boolean()
		.optional()
		.describe('Whether to include embedded videos in downloads'),
});
const foldersUpdateInput = z.looseObject({
	enabled: z.boolean().optional().describe('Whether folders are enabled'),
	sidebarWeb: z
		.boolean()
		.optional()
		.describe('Whether folders appear in web sidebar'),
});
const memoriesUpdateInput = z.looseObject({
	duration: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Memory duration in seconds'),
	enabled: z.boolean().optional().describe('Whether memories are enabled'),
	sidebarWeb: z
		.boolean()
		.optional()
		.describe('Whether memories appear in web sidebar'),
});
const peopleUpdateInput = z.looseObject({
	enabled: z.boolean().optional().describe('Whether people are enabled'),
	minimumFaces: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('People face threshold'),
	sidebarWeb: z
		.boolean()
		.optional()
		.describe('Whether people appear in web sidebar'),
	updateStrategy: z
		.enum(['self', 'everyone'])
		.optional()
		.describe('Which person records to update when editing a person'),
});
const purchaseUpdateInput = z.looseObject({
	hideBuyButtonUntil: z
		.string()
		.optional()
		.describe('Date until which to hide buy button'),
	showSupportBadge: z
		.boolean()
		.optional()
		.describe('Whether to show support badge'),
});
const ratingsUpdateInput = z.looseObject({
	enabled: z.boolean().optional().describe('Whether ratings are enabled'),
});
const recentlyAddedUpdateInput = z.looseObject({
	sidebarWeb: z
		.boolean()
		.optional()
		.describe('Whether the recently added page appears in the web sidebar'),
});
const sharedLinksUpdateInput = z.looseObject({
	enabled: z.boolean().optional().describe('Whether shared links are enabled'),
	sidebarWeb: z
		.boolean()
		.optional()
		.describe('Whether shared links appear in web sidebar'),
});
const tagsUpdateInput = z.looseObject({
	enabled: z.boolean().optional().describe('Whether tags are enabled'),
	sidebarWeb: z
		.boolean()
		.optional()
		.describe('Whether tags appear in web sidebar'),
});
const albumUserAddInput = z.looseObject({
	role: z
		.enum(['viewer', 'editor'])
		.optional()
		.describe(
			'viewer sees the album, editor also adds and removes items. Without it a new member is an editor.',
		),
	userId: id.describe('User ID'),
});
const assetMetadataUpsertItemInput = z.looseObject({
	key: z.string().describe('Metadata key'),
	value: map.describe('Metadata value (object)'),
});
const assetBulkUploadCheckItemInput = z.looseObject({
	checksum: z.string().describe('Base64 or hex encoded SHA1 hash'),
	id: id.describe(
		'Client-side identifier echoed in the response to match results to inputs (e.g. filename)',
	),
});
const assetMetadataBulkUpsertItemInput = z.looseObject({
	assetId: id.describe('Asset ID'),
	key: z.string().describe('Metadata key'),
	value: map.describe('Metadata value (object)'),
});
const assetMetadataBulkDeleteItemInput = z.looseObject({
	assetId: id.describe('Asset ID'),
	key: z.string().describe('Metadata key'),
});
const cropParametersInput = z.looseObject({
	height: z.number().int().min(1).describe('Height of the crop'),
	width: z.number().int().min(1).describe('Width of the crop'),
	x: z.number().int().min(0).describe('Top-Left X coordinate of crop'),
	y: z.number().int().min(0).describe('Top-Left Y coordinate of crop'),
});
const rotateParametersInput = z.looseObject({
	angle: z.number().int().min(0).max(270).describe('Rotation angle in degrees'),
});
const mirrorParametersInput = z.looseObject({
	axis: z.enum(['horizontal', 'vertical']).describe('Axis to mirror along'),
});
const assetEditActionItemInput = z.looseObject({
	action: z
		.enum(['crop', 'rotate', 'mirror'])
		.describe('Type of edit action to perform'),
	parameters: z
		.union([cropParametersInput, rotateParametersInput, mirrorParametersInput])
		.describe('List of edit actions to apply (crop, rotate, or mirror)'),
});
const duplicateResolveGroupInput = z.looseObject({
	duplicateId: id,
	keepAssetIds: z.array(id).describe('Asset IDs to keep'),
	trashAssetIds: z.array(id).describe('Asset IDs to trash or delete'),
});
const memoryDataInput = z.looseObject({
	personId: id.optional().describe('Person ID (birthday memories)'),
	personName: z
		.string()
		.optional()
		.describe(
			'Name of the person when the memory was created (birthday memories)',
		),
	year: z.number().int().min(1000).max(9999).describe('Year of the memory'),
});
const peopleUpdateItemInput = z.looseObject({
	birthDate: z.string().nullable().optional().describe('Person date of birth'),
	color: z.string().nullable().optional().describe('Person color (hex)'),
	featureFaceAssetId: id
		.optional()
		.describe('Asset ID used for feature face thumbnail'),
	id: id.describe('Person ID'),
	isFavorite: z.boolean().optional().describe('Mark as favorite'),
	isHidden: z.boolean().optional().describe('Person visibility (hidden)'),
	name: z.string().nullable().optional().describe('Person name'),
	userId: id
		.optional()
		.describe('Restrict the update to the person record of this User ID'),
});
const assetFaceUpdateItemInput = z.looseObject({
	assetId: id.describe('Asset ID'),
	personId: id.describe('Person ID'),
	userId: id.optional().describe('User ID'),
});
const idsFilterInput = z.looseObject({
	all: z.array(z.string()).optional(),
	any: z.array(z.string()).optional(),
	none: z.array(z.string()).optional(),
});
const stringFilterInput = z.looseObject({
	eq: z.string().optional(),
	in: z.array(z.string()).optional(),
	ne: z.string().optional(),
	notIn: z.array(z.string()).optional(),
});
const stringFilterNullableInput = z.looseObject({
	eq: z.string().nullable().optional(),
	in: z.array(z.string()).optional(),
	ne: z.string().nullable().optional(),
	notIn: z.array(z.string()).optional(),
});
const dateFilterInput = z.looseObject({
	eq: z.string().optional(),
	gt: z.string().optional(),
	gte: z.string().optional(),
	lt: z.string().optional(),
	lte: z.string().optional(),
	ne: z.string().optional(),
});
const stringPatternFilterInput = z.looseObject({
	endsWith: z.string().optional(),
	eq: z.string().nullable().optional(),
	in: z.array(z.string()).optional(),
	like: z.string().optional(),
	ne: z.string().nullable().optional(),
	notIn: z.array(z.string()).optional(),
	notLike: z.string().optional(),
	startsWith: z.string().optional(),
});
const numberFilterInput = z.looseObject({
	eq: z.number().optional(),
	gt: z.number().optional(),
	gte: z.number().optional(),
	in: z.array(z.number()).optional(),
	lt: z.number().optional(),
	lte: z.number().optional(),
	ne: z.number().optional(),
	notIn: z.array(z.number()).optional(),
});
const boolFilterInput = z.looseObject({ eq: z.boolean() });
const idFilterInput = z.looseObject({
	eq: z.string().optional(),
	ne: z.string().optional(),
});
const idFilterNullableInput = z.looseObject({
	eq: z.string().nullable().optional(),
	ne: z.string().nullable().optional(),
});
const stringSimilarityFilterInput = z.looseObject({ matches: z.string() });
const numberFilterNullableInput = z.looseObject({
	eq: z.number().nullable().optional(),
	gt: z.number().optional(),
	gte: z.number().optional(),
	in: z.array(z.number()).optional(),
	lt: z.number().optional(),
	lte: z.number().optional(),
	ne: z.number().nullable().optional(),
	notIn: z.array(z.number()).optional(),
});
const dateFilterNullableInput = z.looseObject({
	eq: z.string().nullable().optional(),
	gt: z.string().optional(),
	gte: z.string().optional(),
	lt: z.string().optional(),
	lte: z.string().optional(),
	ne: z.string().nullable().optional(),
});
const enumFilterAssetTypeInput = z.looseObject({
	eq: z
		.enum(['IMAGE', 'VIDEO', 'AUDIO', 'OTHER'])
		.optional()
		.describe('Asset type'),
	in: z.array(z.enum(['IMAGE', 'VIDEO', 'AUDIO', 'OTHER'])).optional(),
	ne: z
		.enum(['IMAGE', 'VIDEO', 'AUDIO', 'OTHER'])
		.optional()
		.describe('Asset type'),
	notIn: z.array(z.enum(['IMAGE', 'VIDEO', 'AUDIO', 'OTHER'])).optional(),
});
const enumFilterAssetVisibilityInput = z.looseObject({
	eq: z
		.enum(['archive', 'timeline', 'hidden', 'locked'])
		.optional()
		.describe('Asset visibility'),
	in: z.array(z.enum(['archive', 'timeline', 'hidden', 'locked'])).optional(),
	ne: z
		.enum(['archive', 'timeline', 'hidden', 'locked'])
		.optional()
		.describe('Asset visibility'),
	notIn: z
		.array(z.enum(['archive', 'timeline', 'hidden', 'locked']))
		.optional(),
});
const searchFilterBranchInput = z.looseObject({
	albumIds: idsFilterInput.optional(),
	checksum: stringFilterInput.optional(),
	city: stringFilterNullableInput.optional(),
	country: stringFilterNullableInput.optional(),
	createdAt: dateFilterInput.optional(),
	description: stringPatternFilterInput.optional(),
	encodedVideoPath: stringFilterInput.optional(),
	fileSizeInBytes: numberFilterInput.optional(),
	hasAlbums: boolFilterInput.optional(),
	hasPeople: boolFilterInput.optional(),
	hasTags: boolFilterInput.optional(),
	id: idFilterInput.optional(),
	isEncoded: boolFilterInput.optional(),
	isFavorite: boolFilterInput.optional(),
	isMotion: boolFilterInput.optional(),
	isOffline: boolFilterInput.optional(),
	lensModel: stringFilterNullableInput.optional(),
	libraryId: idFilterNullableInput.optional(),
	make: stringFilterNullableInput.optional(),
	model: stringFilterNullableInput.optional(),
	ocr: stringSimilarityFilterInput.optional(),
	originalFileName: stringPatternFilterInput.optional(),
	originalPath: stringPatternFilterInput.optional(),
	personIds: idsFilterInput.optional(),
	rating: numberFilterNullableInput.optional(),
	state: stringFilterNullableInput.optional(),
	tagIds: idsFilterInput.optional(),
	takenAt: dateFilterInput.optional(),
	trashedAt: dateFilterNullableInput.optional(),
	type: enumFilterAssetTypeInput.optional(),
	updatedAt: dateFilterInput.optional(),
	visibility: enumFilterAssetVisibilityInput.optional(),
});
const searchFilterInput = z.looseObject({
	albumIds: idsFilterInput.optional(),
	checksum: stringFilterInput.optional(),
	city: stringFilterNullableInput.optional(),
	country: stringFilterNullableInput.optional(),
	createdAt: dateFilterInput.optional(),
	description: stringPatternFilterInput.optional(),
	encodedVideoPath: stringFilterInput.optional(),
	fileSizeInBytes: numberFilterInput.optional(),
	hasAlbums: boolFilterInput.optional(),
	hasPeople: boolFilterInput.optional(),
	hasTags: boolFilterInput.optional(),
	id: idFilterInput.optional(),
	isEncoded: boolFilterInput.optional(),
	isFavorite: boolFilterInput.optional(),
	isMotion: boolFilterInput.optional(),
	isOffline: boolFilterInput.optional(),
	lensModel: stringFilterNullableInput.optional(),
	libraryId: idFilterNullableInput.optional(),
	make: stringFilterNullableInput.optional(),
	model: stringFilterNullableInput.optional(),
	ocr: stringSimilarityFilterInput.optional(),
	or: z.array(searchFilterBranchInput).optional(),
	originalFileName: stringPatternFilterInput.optional(),
	originalPath: stringPatternFilterInput.optional(),
	personIds: idsFilterInput.optional(),
	rating: numberFilterNullableInput.optional(),
	state: stringFilterNullableInput.optional(),
	tagIds: idsFilterInput.optional(),
	takenAt: dateFilterInput.optional(),
	trashedAt: dateFilterNullableInput.optional(),
	type: enumFilterAssetTypeInput.optional(),
	updatedAt: dateFilterInput.optional(),
	visibility: enumFilterAssetVisibilityInput.optional(),
});
const searchOrderInput = z.looseObject({
	direction: z.enum(['asc', 'desc']).optional().describe('Asset sort order'),
	field: z
		.enum(['fileCreatedAt', 'localDateTime', 'fileSizeInBytes', 'rating'])
		.optional(),
});
const workflowStepInput = z.looseObject({
	config: map.nullable().describe('Step configuration'),
	enabled: z.boolean().optional().describe('Step is enabled'),
	method: z.string().describe('Step plugin method'),
});
const userResponseReply = z.looseObject({
	avatarColor: text.nullish(),
	email: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	profileChangedAt: text.nullish(),
	profileImagePath: text.nullish(),
});
const activityResponseReply = z.looseObject({
	assetId: id.nullish(),
	comment: text.nullish(),
	createdAt: text.nullish(),
	id: id.nullish(),
	type: text.nullish(),
	user: userResponseReply.nullish(),
});
const activityStatisticsResponseReply = z.looseObject({
	comments: count.nullish(),
	likes: count.nullish(),
});
const adminConfigDatabaseBackupReply = z.looseObject({
	cronExpression: text.nullish(),
	enabled: flag.nullish(),
	keepLastAmount: count.nullish(),
});
const adminConfigBackupsReply = z.looseObject({
	database: adminConfigDatabaseBackupReply.nullish(),
});
const adminConfigFfmpegRealtimeReply = z.looseObject({
	enabled: flag.nullish(),
	resolutions: z.array(count).nullish(),
	videoCodecs: z.array(text).nullish(),
});
const adminConfigFfmpegReply = z.looseObject({
	accel: text.nullish(),
	accelDecode: flag.nullish(),
	acceptedAudioCodecs: z.array(text).nullish(),
	acceptedContainers: z.array(text).nullish(),
	acceptedVideoCodecs: z.array(text).nullish(),
	bframes: count.nullish(),
	cqMode: text.nullish(),
	crf: count.nullish(),
	gopSize: count.nullish(),
	maxBitrate: text.nullish(),
	preferredHwDevice: text.nullish(),
	preset: text.nullish(),
	realtime: adminConfigFfmpegRealtimeReply.nullish(),
	refs: count.nullish(),
	targetAudioCodec: text.nullish(),
	targetResolution: text.nullish(),
	targetVideoCodec: text.nullish(),
	temporalAQ: flag.nullish(),
	threads: count.nullish(),
	tonemap: text.nullish(),
	transcode: text.nullish(),
	twoPass: flag.nullish(),
});
const adminConfigGeneratedFullsizeImageReply = z.looseObject({
	effort: text.nullish(),
	enabled: flag.nullish(),
	format: text.nullish(),
	progressive: flag.nullish(),
	quality: count.nullish(),
});
const adminConfigGeneratedImageReply = z.looseObject({
	effort: text.nullish(),
	format: text.nullish(),
	progressive: flag.nullish(),
	quality: count.nullish(),
	size: count.nullish(),
});
const adminConfigImageReply = z.looseObject({
	colorspace: text.nullish(),
	extractEmbedded: flag.nullish(),
	fullsize: adminConfigGeneratedFullsizeImageReply.nullish(),
	preview: adminConfigGeneratedImageReply.nullish(),
	thumbnail: adminConfigGeneratedImageReply.nullish(),
});
const adminConfigIntegrityChecksumJobReply = z.looseObject({
	cronExpression: text.nullish(),
	enabled: flag.nullish(),
	percentageLimit: count.nullish(),
	timeLimit: count.nullish(),
});
const adminConfigIntegrityJobReply = z.looseObject({
	cronExpression: text.nullish(),
	enabled: flag.nullish(),
});
const adminConfigIntegrityChecksReply = z.looseObject({
	checksumFiles: adminConfigIntegrityChecksumJobReply.nullish(),
	missingFiles: adminConfigIntegrityJobReply.nullish(),
	untrackedFiles: adminConfigIntegrityJobReply.nullish(),
});
const adminConfigJobSettingsReply = z.looseObject({
	concurrency: count.nullish(),
});
const adminConfigJobReply = z.looseObject({
	backgroundTask: adminConfigJobSettingsReply.nullish(),
	editor: adminConfigJobSettingsReply.nullish(),
	faceDetection: adminConfigJobSettingsReply.nullish(),
	integrityCheck: adminConfigJobSettingsReply.nullish(),
	library: adminConfigJobSettingsReply.nullish(),
	metadataExtraction: adminConfigJobSettingsReply.nullish(),
	migration: adminConfigJobSettingsReply.nullish(),
	notifications: adminConfigJobSettingsReply.nullish(),
	ocr: adminConfigJobSettingsReply.nullish(),
	search: adminConfigJobSettingsReply.nullish(),
	sidecar: adminConfigJobSettingsReply.nullish(),
	smartSearch: adminConfigJobSettingsReply.nullish(),
	thumbnailGeneration: adminConfigJobSettingsReply.nullish(),
	videoConversion: adminConfigJobSettingsReply.nullish(),
	workflow: adminConfigJobSettingsReply.nullish(),
});
const adminConfigLibraryScanReply = z.looseObject({
	cronExpression: text.nullish(),
	enabled: flag.nullish(),
});
const adminConfigLibraryWatchReply = z.looseObject({ enabled: flag.nullish() });
const adminConfigLibraryReply = z.looseObject({
	scan: adminConfigLibraryScanReply.nullish(),
	watch: adminConfigLibraryWatchReply.nullish(),
});
const adminConfigLoggingReply = z.looseObject({
	enabled: flag.nullish(),
	level: text.nullish(),
});
const adminConfigMachineLearningAvailabilityChecksReply = z.looseObject({
	enabled: flag.nullish(),
	interval: count.nullish(),
	timeout: count.nullish(),
});
const adminConfigClipReply = z.looseObject({
	enabled: flag.nullish(),
	modelName: text.nullish(),
});
const adminConfigDuplicateDetectionReply = z.looseObject({
	enabled: flag.nullish(),
	maxDistance: count.nullish(),
});
const adminConfigFacialRecognitionReply = z.looseObject({
	enabled: flag.nullish(),
	maxDistance: count.nullish(),
	minFaces: count.nullish(),
	minScore: count.nullish(),
	modelName: text.nullish(),
});
const adminConfigOcrReply = z.looseObject({
	enabled: flag.nullish(),
	maxResolution: count.nullish(),
	minDetectionScore: count.nullish(),
	minRecognitionScore: count.nullish(),
	modelName: text.nullish(),
});
const adminConfigMachineLearningReply = z.looseObject({
	availabilityChecks:
		adminConfigMachineLearningAvailabilityChecksReply.nullish(),
	clip: adminConfigClipReply.nullish(),
	duplicateDetection: adminConfigDuplicateDetectionReply.nullish(),
	enabled: flag.nullish(),
	facialRecognition: adminConfigFacialRecognitionReply.nullish(),
	ocr: adminConfigOcrReply.nullish(),
	urls: z.array(text).nullish(),
});
const adminConfigMapReply = z.looseObject({
	darkStyle: text.nullish(),
	enabled: flag.nullish(),
	lightStyle: text.nullish(),
});
const adminConfigFacesReply = z.looseObject({ import: flag.nullish() });
const adminConfigMetadataReply = z.looseObject({
	faces: adminConfigFacesReply.nullish(),
});
const adminConfigNewVersionCheckReply = z.looseObject({
	channel: text.nullish(),
	enabled: flag.nullish(),
});
const adminConfigNightlyTasksReply = z.looseObject({
	clusterNewFaces: flag.nullish(),
	databaseCleanup: flag.nullish(),
	generateMemories: flag.nullish(),
	missingThumbnails: flag.nullish(),
	removeStaleUploads: flag.nullish(),
	startTime: text.nullish(),
	syncQuotaUsage: flag.nullish(),
});
const adminConfigAppriseReply = z.looseObject({
	configId: id.nullish(),
	enabled: flag.nullish(),
	password: text.nullish(),
	timeout: count.nullish(),
	url: text.nullish(),
	username: text.nullish(),
});
const adminConfigSmtpTransportReply = z.looseObject({
	host: text.nullish(),
	ignoreCert: flag.nullish(),
	password: text.nullish(),
	port: count.nullish(),
	secure: flag.nullish(),
	username: text.nullish(),
});
const adminConfigSmtpReply = z.looseObject({
	enabled: flag.nullish(),
	from: text.nullish(),
	replyTo: text.nullish(),
	transport: adminConfigSmtpTransportReply.nullish(),
});
const adminConfigNotificationsReply = z.looseObject({
	apprise: adminConfigAppriseReply.nullish(),
	smtp: adminConfigSmtpReply.nullish(),
});
const adminConfigOauthReply = z.looseObject({
	accountManagementUrl: text.nullish(),
	allowInsecureRequests: flag.nullish(),
	autoLaunch: flag.nullish(),
	autoRegister: flag.nullish(),
	buttonText: text.nullish(),
	clientId: id.nullish(),
	clientSecret: text.nullish(),
	defaultStorageQuota: count.nullish(),
	enabled: flag.nullish(),
	endSessionEndpoint: text.nullish(),
	issuerUrl: text.nullish(),
	mobileOverrideEnabled: flag.nullish(),
	mobileRedirectUri: text.nullish(),
	profileSigningAlgorithm: text.nullish(),
	prompt: text.nullish(),
	roleClaim: text.nullish(),
	scope: text.nullish(),
	signingAlgorithm: text.nullish(),
	storageLabelClaim: text.nullish(),
	storageQuotaClaim: text.nullish(),
	timeout: count.nullish(),
	tokenEndpointAuthMethod: text.nullish(),
});
const adminConfigPasskeyReply = z.looseObject({
	additionalDomains: z.array(text).nullish(),
	domain: text.nullish(),
	enabled: flag.nullish(),
});
const adminConfigPasswordLoginReply = z.looseObject({
	enabled: flag.nullish(),
});
const adminConfigReverseGeocodingReply = z.looseObject({
	enabled: flag.nullish(),
});
const adminConfigServerReply = z.looseObject({
	externalDomain: text.nullish(),
	loginPageMessage: text.nullish(),
	publicUsers: flag.nullish(),
});
const adminConfigStorageTemplateReply = z.looseObject({
	enabled: flag.nullish(),
	hashVerificationEnabled: flag.nullish(),
	template: text.nullish(),
});
const adminConfigTemplateEmailsReply = z.looseObject({
	albumInviteTemplate: text.nullish(),
	albumUpdateTemplate: text.nullish(),
	welcomeTemplate: text.nullish(),
});
const adminConfigTemplatesReply = z.looseObject({
	email: adminConfigTemplateEmailsReply.nullish(),
});
const adminConfigThemeReply = z.looseObject({ customCss: text.nullish() });
const adminConfigTrashReply = z.looseObject({
	days: count.nullish(),
	enabled: flag.nullish(),
});
const adminConfigUploadReply = z.looseObject({
	maxAge: count.nullish(),
	maxAppendSize: count.nullish(),
	maxSize: count.nullish(),
	minAppendSize: count.nullish(),
	minSize: count.nullish(),
});
const adminConfigUserReply = z.looseObject({ deleteDelay: count.nullish() });
const adminConfigReply = z.looseObject({
	backup: adminConfigBackupsReply.nullish(),
	ffmpeg: adminConfigFfmpegReply.nullish(),
	image: adminConfigImageReply.nullish(),
	integrityChecks: adminConfigIntegrityChecksReply.nullish(),
	job: adminConfigJobReply.nullish(),
	library: adminConfigLibraryReply.nullish(),
	logging: adminConfigLoggingReply.nullish(),
	machineLearning: adminConfigMachineLearningReply.nullish(),
	map: adminConfigMapReply.nullish(),
	metadata: adminConfigMetadataReply.nullish(),
	newVersionCheck: adminConfigNewVersionCheckReply.nullish(),
	nightlyTasks: adminConfigNightlyTasksReply.nullish(),
	notifications: adminConfigNotificationsReply.nullish(),
	oauth: adminConfigOauthReply.nullish(),
	passkey: adminConfigPasskeyReply.nullish(),
	passwordLogin: adminConfigPasswordLoginReply.nullish(),
	reverseGeocoding: adminConfigReverseGeocodingReply.nullish(),
	server: adminConfigServerReply.nullish(),
	storageTemplate: adminConfigStorageTemplateReply.nullish(),
	templates: adminConfigTemplatesReply.nullish(),
	theme: adminConfigThemeReply.nullish(),
	trash: adminConfigTrashReply.nullish(),
	upload: adminConfigUploadReply.nullish(),
	user: adminConfigUserReply.nullish(),
});
const adminConfigFieldSourceReply = z.looseObject({
	source: text.nullish(),
	value: open.nullish(),
});
const adminConfigFieldReply = z.looseObject({
	envName: text.nullish(),
	isEditable: flag.nullish(),
	key: text.nullish(),
	sources: z.array(adminConfigFieldSourceReply).nullish(),
	value: open.nullish(),
});
const storageTemplatePresetReply = z.looseObject({
	preview: text.nullish(),
	template: text.nullish(),
});
const databaseBackupReply = z.looseObject({
	filename: text.nullish(),
	filesize: count.nullish(),
	timezone: text.nullish(),
});
const integrityReportSummaryResponseReply = z.looseObject({
	checksum_mismatch: count.nullish(),
	missing_file: count.nullish(),
	untracked_file: count.nullish(),
});
const userLicenseReply = z.looseObject({ activatedAt: text.nullish() });
const userAdminResponseReply = z.looseObject({
	avatarColor: text.nullish(),
	clusterGroupId: id.nullish(),
	createdAt: text.nullish(),
	deletedAt: text.nullish(),
	email: text.nullish(),
	id: id.nullish(),
	isAdmin: flag.nullish(),
	license: userLicenseReply.nullish(),
	name: text.nullish(),
	oauthId: id.nullish(),
	profileChangedAt: text.nullish(),
	profileImagePath: text.nullish(),
	quotaSizeInBytes: count.nullish(),
	quotaUsageInBytes: count.nullish(),
	shouldChangePassword: flag.nullish(),
	status: text.nullish(),
	storageLabel: text.nullish(),
	updatedAt: text.nullish(),
});
const albumsResponseReply = z.looseObject({
	defaultAssetOrder: text.nullish(),
});
const appriseNotificationsResponseReply = z.looseObject({
	albumInvite: flag.nullish(),
	albumUpdate: flag.nullish(),
	enabled: flag.nullish(),
	tag: text.nullish(),
	urls: z.array(text).nullish(),
	useServerConfig: flag.nullish(),
});
const castResponseReply = z.looseObject({ gCastEnabled: flag.nullish() });
const downloadResponseReply = z.looseObject({
	archiveSize: count.nullish(),
	includeEmbeddedVideos: flag.nullish(),
});
const emailNotificationsResponseReply = z.looseObject({
	albumInvite: flag.nullish(),
	albumUpdate: flag.nullish(),
	enabled: flag.nullish(),
});
const foldersResponseReply = z.looseObject({
	enabled: flag.nullish(),
	sidebarWeb: flag.nullish(),
});
const memoriesResponseReply = z.looseObject({
	duration: count.nullish(),
	enabled: flag.nullish(),
	sidebarWeb: flag.nullish(),
});
const peopleResponseReply = z.looseObject({
	enabled: flag.nullish(),
	minimumFaces: count.nullish(),
	sidebarWeb: flag.nullish(),
	updateStrategy: text.nullish(),
});
const purchaseResponseReply = z.looseObject({
	hideBuyButtonUntil: text.nullish(),
	showSupportBadge: flag.nullish(),
});
const ratingsResponseReply = z.looseObject({ enabled: flag.nullish() });
const recentlyAddedResponseReply = z.looseObject({
	sidebarWeb: flag.nullish(),
});
const sharedLinksResponseReply = z.looseObject({
	enabled: flag.nullish(),
	sidebarWeb: flag.nullish(),
});
const tagsResponseReply = z.looseObject({
	enabled: flag.nullish(),
	sidebarWeb: flag.nullish(),
});
const userPreferencesResponseReply = z.looseObject({
	albums: albumsResponseReply.nullish(),
	appriseNotifications: appriseNotificationsResponseReply.nullish(),
	cast: castResponseReply.nullish(),
	download: downloadResponseReply.nullish(),
	emailNotifications: emailNotificationsResponseReply.nullish(),
	folders: foldersResponseReply.nullish(),
	memories: memoriesResponseReply.nullish(),
	people: peopleResponseReply.nullish(),
	purchase: purchaseResponseReply.nullish(),
	ratings: ratingsResponseReply.nullish(),
	recentlyAdded: recentlyAddedResponseReply.nullish(),
	sharedLinks: sharedLinksResponseReply.nullish(),
	tags: tagsResponseReply.nullish(),
});
const sessionResponseReply = z.looseObject({
	appVersion: text.nullish(),
	createdAt: text.nullish(),
	current: flag.nullish(),
	deviceOS: text.nullish(),
	deviceType: text.nullish(),
	expiresAt: text.nullish(),
	id: id.nullish(),
	isPendingSyncReset: flag.nullish(),
	updatedAt: text.nullish(),
});
const assetStatsResponseReply = z.looseObject({
	images: count.nullish(),
	total: count.nullish(),
	videos: count.nullish(),
});
const albumUserResponseReply = z.looseObject({
	role: text.nullish(),
	user: userResponseReply.nullish(),
});
const contributorCountResponseReply = z.looseObject({
	assetCount: count.nullish(),
	userId: id.nullish(),
});
const albumResponseReply = z.looseObject({
	albumName: text.nullish(),
	albumThumbnailAssetId: id.nullish(),
	albumUsers: z.array(albumUserResponseReply).nullish(),
	assetCount: count.nullish(),
	contributorCounts: z.array(contributorCountResponseReply).nullish(),
	createdAt: text.nullish(),
	description: text.nullish(),
	endDate: text.nullish(),
	hasSharedLink: flag.nullish(),
	id: id.nullish(),
	isActivityEnabled: flag.nullish(),
	isPinned: flag.nullish(),
	lastModifiedAssetTimestamp: text.nullish(),
	order: text.nullish(),
	shared: flag.nullish(),
	startDate: text.nullish(),
	updatedAt: text.nullish(),
});
const albumsAddAssetsResponseReply = z.looseObject({
	error: text.nullish(),
	success: flag.nullish(),
});
const albumStatisticsResponseReply = z.looseObject({
	notShared: count.nullish(),
	owned: count.nullish(),
	shared: count.nullish(),
});
const bulkIdResponseReply = z.looseObject({
	error: text.nullish(),
	errorMessage: text.nullish(),
	id: id.nullish(),
	success: flag.nullish(),
});
const albumContributionResponseReply = z.looseObject({
	assetCount: count.nullish(),
	userId: id.nullish(),
});
const mapMarkerResponseReply = z.looseObject({
	city: text.nullish(),
	country: text.nullish(),
	id: id.nullish(),
	lat: count.nullish(),
	lon: count.nullish(),
	state: text.nullish(),
});
const apiKeyResponseReply = z.looseObject({
	createdAt: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	permissions: z.array(text).nullish(),
	updatedAt: text.nullish(),
});
const assetFileResponseReply = z.looseObject({
	createdAt: text.nullish(),
	id: id.nullish(),
	isEdited: flag.nullish(),
	isProgressive: flag.nullish(),
	isTransparent: flag.nullish(),
	path: text.nullish(),
	type: text.nullish(),
	updatedAt: text.nullish(),
});
const assetBulkUploadCheckResultReply = z.looseObject({
	action: text.nullish(),
	assetId: id.nullish(),
	id: id.nullish(),
	isTrashed: flag.nullish(),
	reason: text.nullish(),
});
const assetMetadataBulkResponseReply = z.looseObject({
	assetId: id.nullish(),
	key: text.nullish(),
	updatedAt: text.nullish(),
	value: map.nullish(),
});
const exifResponseReply = z.looseObject({
	city: text.nullish(),
	country: text.nullish(),
	dateTimeOriginal: text.nullish(),
	description: text.nullish(),
	exifImageHeight: count.nullish(),
	exifImageWidth: count.nullish(),
	exposureTime: text.nullish(),
	fNumber: count.nullish(),
	fileSizeInByte: count.nullish(),
	focalLength: count.nullish(),
	iso: count.nullish(),
	latitude: count.nullish(),
	lensModel: text.nullish(),
	longitude: count.nullish(),
	make: text.nullish(),
	model: text.nullish(),
	modifyDate: text.nullish(),
	orientation: text.nullish(),
	projectionType: text.nullish(),
	rating: count.nullish(),
	state: text.nullish(),
	timeZone: text.nullish(),
});
const personOtherResponseReply = z.looseObject({
	birthDate: text.nullish(),
	name: text.nullish(),
	role: text.nullish(),
	sharedById: id.nullish(),
});
const peopleUserResponseReply = z.looseObject({
	avatarColor: text.nullish(),
	email: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	profileChangedAt: text.nullish(),
	profileImagePath: text.nullish(),
	role: text.nullish(),
});
const personResponseReply = z.looseObject({
	birthDate: text.nullish(),
	color: text.nullish(),
	id: id.nullish(),
	isFavorite: flag.nullish(),
	isHidden: flag.nullish(),
	name: text.nullish(),
	otherPeople: z.array(personOtherResponseReply).nullish(),
	sharedBy: z.array(peopleUserResponseReply).nullish(),
	sharedWith: z.array(peopleUserResponseReply).nullish(),
	thumbnailPath: text.nullish(),
	updatedAt: text.nullish(),
});
const assetStackResponseReply = z.looseObject({
	assetCount: count.nullish(),
	id: id.nullish(),
	primaryAssetId: id.nullish(),
});
const tagResponseReply = z.looseObject({
	color: text.nullish(),
	createdAt: text.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	parentId: id.nullish(),
	updatedAt: text.nullish(),
	value: text.nullish(),
});
const cropParametersReply = z.looseObject({
	height: count.nullish(),
	width: count.nullish(),
	x: count.nullish(),
	y: count.nullish(),
});
const rotateParametersReply = z.looseObject({ angle: count.nullish() });
const mirrorParametersReply = z.looseObject({ axis: text.nullish() });
const assetEditActionItemResponseReply = z.looseObject({
	action: text.nullish(),
	id: id.nullish(),
	parameters: z
		.union([cropParametersReply, rotateParametersReply, mirrorParametersReply])
		.nullish(),
});
const assetMetadataResponseReply = z.looseObject({
	key: text.nullish(),
	updatedAt: text.nullish(),
	value: map.nullish(),
});
const assetOcrResponseReply = z.looseObject({
	assetId: id.nullish(),
	boxScore: count.nullish(),
	id: id.nullish(),
	text: text.nullish(),
	textScore: count.nullish(),
	x1: count.nullish(),
	x2: count.nullish(),
	x3: count.nullish(),
	x4: count.nullish(),
	y1: count.nullish(),
	y2: count.nullish(),
	y3: count.nullish(),
	y4: count.nullish(),
});
const clusterGroupRequestResponseReply = z.looseObject({
	clusterGroupId: id.nullish(),
	createdAt: text.nullish(),
	id: id.nullish(),
	userId: id.nullish(),
});
const userConfigFfmpegRealtimeReply = z.looseObject({
	enabled: flag.nullish(),
	resolutions: z.array(count).nullish(),
	videoCodecs: z.array(text).nullish(),
});
const userConfigFfmpegReply = z.looseObject({
	realtime: userConfigFfmpegRealtimeReply.nullish(),
});
const userConfigGeneratedFullsizeImageReply = z.looseObject({
	enabled: flag.nullish(),
});
const userConfigGeneratedImageReply = z.looseObject({ size: count.nullish() });
const userConfigImageReply = z.looseObject({
	fullsize: userConfigGeneratedFullsizeImageReply.nullish(),
	preview: userConfigGeneratedImageReply.nullish(),
	thumbnail: userConfigGeneratedImageReply.nullish(),
});
const userConfigClipReply = z.looseObject({ enabled: flag.nullish() });
const userConfigDuplicateDetectionReply = z.looseObject({
	enabled: flag.nullish(),
});
const userConfigFacialRecognitionReply = z.looseObject({
	enabled: flag.nullish(),
	minFaces: count.nullish(),
});
const userConfigOcrReply = z.looseObject({ enabled: flag.nullish() });
const userConfigMachineLearningReply = z.looseObject({
	clip: userConfigClipReply.nullish(),
	duplicateDetection: userConfigDuplicateDetectionReply.nullish(),
	enabled: flag.nullish(),
	facialRecognition: userConfigFacialRecognitionReply.nullish(),
	ocr: userConfigOcrReply.nullish(),
});
const userConfigMapReply = z.looseObject({
	darkStyle: text.nullish(),
	enabled: flag.nullish(),
	lightStyle: text.nullish(),
});
const userConfigAppriseReply = z.looseObject({ enabled: flag.nullish() });
const userConfigSmtpReply = z.looseObject({ enabled: flag.nullish() });
const userConfigNotificationsReply = z.looseObject({
	apprise: userConfigAppriseReply.nullish(),
	smtp: userConfigSmtpReply.nullish(),
});
const userConfigOauthReply = z.looseObject({
	accountManagementUrl: text.nullish(),
	autoLaunch: flag.nullish(),
	buttonText: text.nullish(),
	enabled: flag.nullish(),
});
const userConfigPasskeyReply = z.looseObject({ enabled: flag.nullish() });
const userConfigPasswordLoginReply = z.looseObject({ enabled: flag.nullish() });
const userConfigReverseGeocodingReply = z.looseObject({
	enabled: flag.nullish(),
});
const userConfigServerReply = z.looseObject({
	externalDomain: text.nullish(),
	loginPageMessage: text.nullish(),
	publicUsers: flag.nullish(),
});
const userConfigTrashReply = z.looseObject({
	days: count.nullish(),
	enabled: flag.nullish(),
});
const userConfigUserReply = z.looseObject({ deleteDelay: count.nullish() });
const userConfigReply = z.looseObject({
	ffmpeg: userConfigFfmpegReply.nullish(),
	image: userConfigImageReply.nullish(),
	machineLearning: userConfigMachineLearningReply.nullish(),
	map: userConfigMapReply.nullish(),
	notifications: userConfigNotificationsReply.nullish(),
	oauth: userConfigOauthReply.nullish(),
	passkey: userConfigPasskeyReply.nullish(),
	passwordLogin: userConfigPasswordLoginReply.nullish(),
	reverseGeocoding: userConfigReverseGeocodingReply.nullish(),
	server: userConfigServerReply.nullish(),
	trash: userConfigTrashReply.nullish(),
	user: userConfigUserReply.nullish(),
});
const downloadArchiveInfoReply = z.looseObject({
	assetIds: z.array(id).nullish(),
	size: count.nullish(),
});
const assetResponseReply = z.looseObject({
	checksum: text.nullish(),
	createdAt: text.nullish(),
	duplicateId: id.nullish(),
	duration: count.nullish(),
	exifInfo: exifResponseReply.nullish(),
	fileCreatedAt: text.nullish(),
	fileModifiedAt: text.nullish(),
	hasMetadata: flag.nullish(),
	height: count.nullish(),
	id: id.nullish(),
	isArchived: flag.nullish(),
	isEdited: flag.nullish(),
	isFavorite: flag.nullish(),
	isOffline: flag.nullish(),
	isTrashed: flag.nullish(),
	libraryId: id.nullish(),
	livePhotoVideoId: id.nullish(),
	localDateTime: text.nullish(),
	originalFileName: text.nullish(),
	originalMimeType: text.nullish(),
	originalPath: text.nullish(),
	owner: userResponseReply.nullish(),
	ownerId: id.nullish(),
	people: z.array(personResponseReply).nullish(),
	stack: assetStackResponseReply.nullish(),
	tags: z.array(tagResponseReply).nullish(),
	thumbhash: text.nullish(),
	type: text.nullish(),
	updatedAt: text.nullish(),
	visibility: text.nullish(),
	width: count.nullish(),
});
const duplicateResponseReply = z.looseObject({
	assets: z.array(assetResponseReply).nullish(),
	duplicateId: id.nullish(),
	suggestedKeepAssetIds: z.array(id).nullish(),
});
const assetFaceResponseReply = z.looseObject({
	boundingBoxX1: count.nullish(),
	boundingBoxX2: count.nullish(),
	boundingBoxY1: count.nullish(),
	boundingBoxY2: count.nullish(),
	id: id.nullish(),
	imageHeight: count.nullish(),
	imageWidth: count.nullish(),
	person: personResponseReply.nullish(),
	sourceType: text.nullish(),
});
const libraryResponseReply = z.looseObject({
	assetCount: count.nullish(),
	createdAt: text.nullish(),
	exclusionPatterns: z.array(text).nullish(),
	id: id.nullish(),
	importPaths: z.array(text).nullish(),
	name: text.nullish(),
	ownerId: id.nullish(),
	refreshedAt: text.nullish(),
	updatedAt: text.nullish(),
});
const libraryStatsResponseReply = z.looseObject({
	photos: count.nullish(),
	total: count.nullish(),
	usage: count.nullish(),
	videos: count.nullish(),
});
const validateLibraryImportPathResponseReply = z.looseObject({
	importPath: text.nullish(),
	isValid: flag.nullish(),
	message: text.nullish(),
});
const mapReverseGeocodeResponseReply = z.looseObject({
	city: text.nullish(),
	country: text.nullish(),
	state: text.nullish(),
});
const memoryDataReply = z.looseObject({
	personId: id.nullish(),
	personName: text.nullish(),
	year: count.nullish(),
});
const memoryResponseReply = z.looseObject({
	assets: z.array(assetResponseReply).nullish(),
	createdAt: text.nullish(),
	data: memoryDataReply.nullish(),
	deletedAt: text.nullish(),
	hideAt: text.nullish(),
	id: id.nullish(),
	isSaved: flag.nullish(),
	memoryAt: text.nullish(),
	ownerId: id.nullish(),
	seenAt: text.nullish(),
	showAt: text.nullish(),
	type: text.nullish(),
	updatedAt: text.nullish(),
});
const notificationReply = z.looseObject({
	createdAt: text.nullish(),
	data: map.nullish(),
	description: text.nullish(),
	id: id.nullish(),
	level: text.nullish(),
	readAt: text.nullish(),
	title: text.nullish(),
	type: text.nullish(),
});
const partnerResponseReply = z.looseObject({
	avatarColor: text.nullish(),
	email: text.nullish(),
	id: id.nullish(),
	inTimeline: flag.nullish(),
	name: text.nullish(),
	profileChangedAt: text.nullish(),
	profileImagePath: text.nullish(),
});
const pluginMethodResponseReply = z.looseObject({
	description: text.nullish(),
	hostFunctions: flag.nullish(),
	key: text.nullish(),
	name: text.nullish(),
	schema: map.nullish(),
	title: text.nullish(),
	types: z.array(text).nullish(),
	uiHints: z.array(text).nullish(),
});
const pluginResponseReply = z.looseObject({
	author: text.nullish(),
	createdAt: text.nullish(),
	description: text.nullish(),
	id: id.nullish(),
	methods: z.array(pluginMethodResponseReply).nullish(),
	name: text.nullish(),
	title: text.nullish(),
	updatedAt: text.nullish(),
	version: text.nullish(),
});
const pluginTemplateStepResponseReply = z.looseObject({
	config: map.nullish(),
	enabled: flag.nullish(),
	method: text.nullish(),
});
const pluginTemplateResponseReply = z.looseObject({
	description: text.nullish(),
	key: text.nullish(),
	steps: z.array(pluginTemplateStepResponseReply).nullish(),
	title: text.nullish(),
	trigger: text.nullish(),
	uiHints: z.array(text).nullish(),
});
const queueStatisticsReply = z.looseObject({
	active: count.nullish(),
	completed: count.nullish(),
	delayed: count.nullish(),
	failed: count.nullish(),
	paused: count.nullish(),
	waiting: count.nullish(),
});
const queueResponseReply = z.looseObject({
	isPaused: flag.nullish(),
	name: text.nullish(),
	statistics: queueStatisticsReply.nullish(),
});
const queueJobResponseReply = z.looseObject({
	data: map.nullish(),
	id: id.nullish(),
	name: text.nullish(),
	timestamp: count.nullish(),
});
const searchExploreItemReply = z.looseObject({
	data: assetResponseReply.nullish(),
	value: text.nullish(),
});
const searchExploreResponseReply = z.looseObject({
	fieldName: text.nullish(),
	items: z.array(searchExploreItemReply).nullish(),
});
const searchAssetResponseReply = z.looseObject({
	count: count.nullish(),
	items: z.array(assetResponseReply).nullish(),
	nextCursor: text.nullish(),
	nextPage: text.nullish(),
});
const placesResponseReply = z.looseObject({
	admin1name: text.nullish(),
	admin2name: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
	name: text.nullish(),
});
const serverAboutResponseReply = z.looseObject({
	build: text.nullish(),
	buildImage: text.nullish(),
	buildImageUrl: text.nullish(),
	buildUrl: text.nullish(),
	exiftool: text.nullish(),
	ffmpeg: text.nullish(),
	imagemagick: text.nullish(),
	libvips: text.nullish(),
	licensed: flag.nullish(),
	nodejs: text.nullish(),
	repository: text.nullish(),
	repositoryUrl: text.nullish(),
	sourceCommit: text.nullish(),
	sourceRef: text.nullish(),
	sourceUrl: text.nullish(),
	thirdPartyBugFeatureUrl: text.nullish(),
	thirdPartyDocumentationUrl: text.nullish(),
	thirdPartySourceUrl: text.nullish(),
	thirdPartySupportUrl: text.nullish(),
	version: text.nullish(),
	versionUrl: text.nullish(),
});
const usageByUserReply = z.looseObject({
	photos: count.nullish(),
	quotaSizeInBytes: count.nullish(),
	usage: count.nullish(),
	usagePhotos: count.nullish(),
	usageVideos: count.nullish(),
	userId: id.nullish(),
	userName: text.nullish(),
	videos: count.nullish(),
});
const serverStorageResponseReply = z.looseObject({
	diskAvailable: text.nullish(),
	diskAvailableRaw: count.nullish(),
	diskSize: text.nullish(),
	diskSizeRaw: count.nullish(),
	diskUsagePercentage: count.nullish(),
	diskUse: text.nullish(),
	diskUseRaw: count.nullish(),
});
const serverVersionResponseReply = z.looseObject({
	featureLevel: count.nullish(),
	major: count.nullish(),
	minor: count.nullish(),
	patch: count.nullish(),
	prerelease: count.nullish(),
});
const versionCheckStateResponseReply = z.looseObject({
	checkedAt: text.nullish(),
	releaseVersion: text.nullish(),
});
const serverVersionHistoryResponseReply = z.looseObject({
	createdAt: text.nullish(),
	id: id.nullish(),
	version: text.nullish(),
});
const sharedLinkResponseReply = z.looseObject({
	album: albumResponseReply.nullish(),
	allowDownload: flag.nullish(),
	allowUpload: flag.nullish(),
	assets: z.array(assetResponseReply).nullish(),
	createdAt: text.nullish(),
	description: text.nullish(),
	expiresAt: text.nullish(),
	id: id.nullish(),
	key: text.nullish(),
	password: text.nullish(),
	showMetadata: flag.nullish(),
	slug: text.nullish(),
	type: text.nullish(),
	userId: id.nullish(),
});
const assetIdsResponseReply = z.looseObject({
	assetId: id.nullish(),
	error: text.nullish(),
	success: flag.nullish(),
});
const stackResponseReply = z.looseObject({
	assets: z.array(assetResponseReply).nullish(),
	id: id.nullish(),
	primaryAssetId: id.nullish(),
});
const reverseGeocodingStateResponseReply = z.looseObject({
	lastImportFileName: text.nullish(),
	lastUpdate: text.nullish(),
});
const tagsForAssetsResponseReply = z.looseObject({
	assetIds: z.array(id).nullish(),
	tagId: id.nullish(),
});
const createProfileImageResponseReply = z.looseObject({
	profileChangedAt: text.nullish(),
	profileImagePath: text.nullish(),
	userId: id.nullish(),
});
const workflowStepReply = z.looseObject({
	config: map.nullish(),
	enabled: flag.nullish(),
	method: text.nullish(),
});
const workflowResponseReply = z.looseObject({
	createdAt: text.nullish(),
	description: text.nullish(),
	enabled: flag.nullish(),
	id: id.nullish(),
	logging: flag.nullish(),
	name: text.nullish(),
	steps: z.array(workflowStepReply).nullish(),
	trigger: text.nullish(),
	updatedAt: text.nullish(),
});
const workflowTriggerResponseReply = z.looseObject({
	trigger: text.nullish(),
	types: z.array(text).nullish(),
});
const workflowLogEntryReply = z.looseObject({
	at: text.nullish(),
	id: id.nullish(),
	lastStep: z
		.looseObject({ index: count.nullish(), method: text.nullish() })
		.nullish(),
	result: text.nullish(),
	triggerDataId: id.nullish(),
});
const workflowShareStepReply = z.looseObject({
	config: map.nullish(),
	enabled: flag.nullish(),
	method: text.nullish(),
});

export const immichEndpointInputSchemas = {
	'activities.list': z.strictObject({
		albumId: id.describe('Album ID'),
		assetId: id.optional().describe('Asset ID (if activity is for an asset)'),
		level: z.enum(['album', 'asset']).optional().describe('Reaction level'),
		type: z.enum(['comment', 'like']).optional().describe('Reaction type'),
		userId: id.optional().describe('Filter by user ID'),
	}),
	'activities.create': z
		.strictObject({
			albumId: id.describe('Album ID'),
			assetId: id.optional().describe('Asset ID (if activity is for an asset)'),
			comment: z
				.string()
				.optional()
				.describe('Comment text (required if type is comment)'),
			type: z.enum(['comment', 'like']).describe('Reaction type'),
		})
		.refine(
			(value) => value.type !== 'comment' || Boolean(value.comment),
			'A comment needs its text in comment',
		),
	'activities.getStatistics': z.strictObject({
		albumId: id.describe('Album ID'),
		assetId: id.optional().describe('Asset ID (if activity is for an asset)'),
	}),
	'activities.delete': z.strictObject({ id: segment }),
	'adminConfig.get': z.strictObject({}),
	'adminConfig.getDefaults': z.strictObject({}),
	'adminConfig.listFields': z.strictObject({}),
	'adminConfig.getStorageTemplateOptions': z.strictObject({}),
	'adminConfig.previewStorageTemplate': z.strictObject({
		template: z.string().describe('Storage template'),
	}),
	'backups.list': z.strictObject({}),
	'backups.delete': z.strictObject({
		backups: z.array(z.string()).describe('Backup filenames to delete'),
	}),
	'integrity.list': z.strictObject({
		cursor: z.string().optional().describe('Cursor for pagination'),
		limit: z.number().int().optional().describe('Number of items per page'),
		type: z
			.enum(['untracked_file', 'missing_file', 'checksum_mismatch'])
			.describe('Integrity report type'),
	}),
	'integrity.delete': z.strictObject({ id: segment }),
	'integrity.downloadFile': z.strictObject({ id: segment }),
	'integrity.exportCsv': z.strictObject({
		type: segment.describe('Integrity report type'),
	}),
	'integrity.getSummary': z.strictObject({}),
	'adminNotifications.create': z.strictObject({
		data: map.optional().describe('Additional notification data'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('Notification description'),
		level: z
			.enum(['success', 'error', 'warning', 'info'])
			.optional()
			.describe('Notification level'),
		readAt: z
			.string()
			.nullable()
			.optional()
			.describe('Date when notification was read'),
		title: z.string().describe('Notification title'),
		type: z
			.enum([
				'JobFailed',
				'BackupFailed',
				'SystemMessage',
				'AlbumInvite',
				'AlbumUpdate',
				'ClusterGroupRequest',
				'Custom',
			])
			.optional()
			.describe('Notification type'),
		userId: id.describe('User ID to send notification to'),
	}),
	'adminUsers.list': z.strictObject({
		id: id.optional().describe('User ID filter'),
		withDeleted: z.boolean().optional().describe('Include deleted users'),
	}),
	'adminUsers.create': z.strictObject({
		avatarColor: z
			.enum([
				'primary',
				'pink',
				'red',
				'yellow',
				'blue',
				'green',
				'purple',
				'orange',
				'gray',
				'amber',
			])
			.nullable()
			.optional()
			.describe('User avatar color'),
		email: z.string().describe('User email'),
		isAdmin: z.boolean().optional().describe('Grant admin privileges'),
		name: z.string().nullable().describe('User name'),
		notify: z.boolean().optional().describe('Send notification email'),
		password: z
			.string()
			.optional()
			.describe('User password (required unless OAuth is enabled)'),
		pinCode: z.string().nullable().optional().describe('PIN code'),
		quotaSizeInBytes: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Storage quota in bytes'),
		shouldChangePassword: z
			.boolean()
			.optional()
			.describe('Require password change on next login'),
		storageLabel: z.string().nullable().optional().describe('Storage label'),
	}),
	'adminUsers.get': z.strictObject({ id: segment }),
	'adminUsers.update': z
		.strictObject({
			id: segment,
			avatarColor: z
				.enum([
					'primary',
					'pink',
					'red',
					'yellow',
					'blue',
					'green',
					'purple',
					'orange',
					'gray',
					'amber',
				])
				.nullable()
				.optional()
				.describe('User avatar color'),
			email: z.string().optional().describe('User email'),
			isAdmin: z.boolean().optional().describe('Grant admin privileges'),
			name: z.string().nullable().optional().describe('User name'),
			password: z.string().optional().describe('User password'),
			pinCode: z.string().nullable().optional().describe('PIN code'),
			quotaSizeInBytes: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Storage quota in bytes'),
			shouldChangePassword: z
				.boolean()
				.optional()
				.describe('Require password change on next login'),
			storageLabel: z.string().nullable().optional().describe('Storage label'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'adminUsers.delete': z.strictObject({
		id: segment,
		force: z
			.boolean()
			.optional()
			.describe('Force delete even if user has assets'),
	}),
	'adminUsers.getCalendarHeatmap': z.strictObject({
		id: segment,
		from: z.string().optional().describe('Start date in UTC'),
		to: z.string().optional().describe('End date in UTC'),
		type: z
			.enum(['Upload', 'Taken'])
			.optional()
			.describe('Type of calendar heatmap'),
	}),
	'adminUsers.getPreferences': z.strictObject({ id: segment }),
	'adminUsers.updatePreferences': z.strictObject({
		id: segment,
		albums: albumsUpdateInput.optional().describe('Album preferences'),
		avatar: avatarUpdateInput.optional(),
		cast: castUpdateInput.optional(),
		download: downloadUpdateInput.optional(),
		folders: foldersUpdateInput.optional(),
		memories: memoriesUpdateInput.optional(),
		people: peopleUpdateInput.optional(),
		purchase: purchaseUpdateInput.optional(),
		ratings: ratingsUpdateInput.optional(),
		recentlyAdded: recentlyAddedUpdateInput.optional(),
		sharedLinks: sharedLinksUpdateInput.optional(),
		tags: tagsUpdateInput.optional(),
	}),
	'adminUsers.restore': z.strictObject({ id: segment }),
	'adminUsers.listSessions': z.strictObject({ id: segment }),
	'adminUsers.getStatistics': z.strictObject({
		id: segment,
		isFavorite: z.boolean().optional().describe('Filter by favorite status'),
		isTrashed: z.boolean().optional().describe('Filter by trash status'),
		visibility: z
			.enum(['archive', 'timeline', 'hidden', 'locked'])
			.optional()
			.describe('Asset visibility'),
	}),
	'albums.list': z.strictObject({
		assetId: id
			.optional()
			.describe(
				'Filter albums containing this asset ID (ignores other parameters)',
			),
		id: id.optional().describe('Album ID'),
		isOwned: z
			.boolean()
			.optional()
			.describe(
				'Filter by ownership: true = only owned, false = only shared-with-me, undefined = no filter',
			),
		isShared: z
			.boolean()
			.optional()
			.describe(
				'Filter by shared status: true = only shared, false = not shared, undefined = no filter',
			),
		name: z.string().optional().describe('Album name (exact match)'),
	}),
	'albums.create': z.strictObject({
		albumName: z.string().describe('Album name'),
		assetIds: z.array(id).optional().describe('Initial asset IDs'),
		description: z.string().nullable().optional().describe('Album description'),
	}),
	'albums.addAssetsToMany': z.strictObject({
		albumIds: z.array(id).describe('Album IDs'),
		assetIds: z.array(id).describe('Asset IDs'),
	}),
	'albums.getStatistics': z.strictObject({}),
	'albums.get': z.strictObject({ id: segment }),
	'albums.update': z
		.strictObject({
			id: segment,
			albumName: z.string().optional().describe('Album name'),
			albumThumbnailAssetId: id.optional().describe('Album thumbnail asset ID'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Album description'),
			isActivityEnabled: z
				.boolean()
				.optional()
				.describe('Enable activity feed'),
			isPinned: z.boolean().optional().describe('Is album pinned'),
			order: z.enum(['asc', 'desc']).optional().describe('Asset sort order'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'albums.delete': z.strictObject({ id: segment }),
	'albums.addAssets': z.strictObject({
		id: segment,
		ids: z.array(id).describe('IDs to process'),
	}),
	'albums.removeAssets': z.strictObject({
		id: segment,
		ids: z.array(id).describe('IDs to process'),
	}),
	'albums.listContributions': z.strictObject({ id: segment }),
	'albums.listMapMarkers': z.strictObject({ id: segment }),
	'albums.updateUser': z.strictObject({
		id: segment.describe('Album ID'),
		userId: segment.describe('Album user ID'),
		role: z
			.enum(['viewer', 'editor'])
			.describe('viewer sees the album, editor also adds and removes items.'),
	}),
	'albums.removeUser': z.strictObject({
		id: segment.describe('Album ID'),
		userId: segment.describe('Album user ID'),
	}),
	'albums.addUsers': z.strictObject({
		id: segment,
		albumUsers: z.array(albumUserAddInput).describe('Album users to add'),
	}),
	'apiKeys.list': z.strictObject({}),
	'apiKeys.create': z.strictObject({
		name: z.string().optional().describe('API key name'),
		permissions: z
			.array(
				z.enum([
					'all',
					'activity.create',
					'activity.read',
					'activity.update',
					'activity.delete',
					'activity.statistics',
					'apiKey.create',
					'apiKey.read',
					'apiKey.update',
					'apiKey.delete',
					'apiKey.rotate',
					'asset.read',
					'asset.update',
					'asset.delete',
					'asset.statistics',
					'asset.share',
					'asset.view',
					'asset.download',
					'asset.upload',
					'asset.copy',
					'asset.derive',
					'assetFile.read',
					'assetFile.delete',
					'assetFile.download',
					'asset.edit.get',
					'asset.edit.create',
					'asset.edit.delete',
					'album.create',
					'album.read',
					'album.update',
					'album.delete',
					'album.statistics',
					'album.share',
					'album.download',
					'albumAsset.create',
					'albumAsset.delete',
					'albumUser.create',
					'albumUser.update',
					'albumUser.delete',
					'auth.changePassword',
					'authDevice.delete',
					'archive.read',
					'backup.list',
					'backup.download',
					'backup.upload',
					'backup.delete',
					'clusterGroup.read',
					'clusterGroup.leave',
					'clusterGroup.admin',
					'clusterGroupRequest.create',
					'clusterGroupRequest.read',
					'clusterGroupRequest.delete',
					'adminConfig.read',
					'adminConfig.update',
					'userConfig.read',
					'duplicate.read',
					'duplicate.delete',
					'face.create',
					'face.read',
					'face.update',
					'face.delete',
					'folder.read',
					'job.create',
					'job.read',
					'library.create',
					'library.read',
					'library.update',
					'library.delete',
					'library.statistics',
					'timeline.read',
					'timeline.download',
					'maintenance',
					'map.read',
					'map.search',
					'memory.create',
					'memory.read',
					'memory.update',
					'memory.delete',
					'memory.statistics',
					'memoryAsset.create',
					'memoryAsset.delete',
					'notification.create',
					'notification.read',
					'notification.update',
					'notification.delete',
					'partner.create',
					'partner.read',
					'partner.update',
					'partner.delete',
					'passkey.read',
					'passkey.update',
					'passkey.delete',
					'person.create',
					'person.read',
					'person.update',
					'person.delete',
					'person.statistics',
					'person.merge',
					'person.reassign',
					'pinCode.create',
					'pinCode.update',
					'pinCode.delete',
					'plugin.create',
					'plugin.read',
					'plugin.update',
					'plugin.delete',
					'server.about',
					'server.apkLinks',
					'server.storage',
					'server.statistics',
					'server.versionCheck',
					'serverLicense.read',
					'serverLicense.update',
					'serverLicense.delete',
					'session.create',
					'session.read',
					'session.update',
					'session.delete',
					'session.lock',
					'sharedLink.create',
					'sharedLink.read',
					'sharedLink.update',
					'sharedLink.delete',
					'stack.create',
					'stack.read',
					'stack.update',
					'stack.delete',
					'sync.stream',
					'syncCheckpoint.read',
					'syncCheckpoint.update',
					'syncCheckpoint.delete',
					'systemConfig.read',
					'systemConfig.update',
					'systemMetadata.read',
					'systemMetadata.update',
					'tag.create',
					'tag.read',
					'tag.update',
					'tag.delete',
					'tag.asset',
					'user.read',
					'user.update',
					'userLicense.create',
					'userLicense.read',
					'userLicense.update',
					'userLicense.delete',
					'userOnboarding.read',
					'userOnboarding.update',
					'userOnboarding.delete',
					'userPreference.read',
					'userPreference.update',
					'userProfileImage.create',
					'userProfileImage.read',
					'userProfileImage.update',
					'userProfileImage.delete',
					'queue.read',
					'queue.update',
					'queueJob.create',
					'queueJob.read',
					'queueJob.update',
					'queueJob.delete',
					'workflow.create',
					'workflow.read',
					'workflow.update',
					'workflow.delete',
					'workflow.logs',
					'adminUser.create',
					'adminUser.read',
					'adminUser.update',
					'adminUser.delete',
					'adminSession.read',
					'adminAuth.unlinkAll',
				]),
			)
			.describe('List of permissions'),
	}),
	'apiKeys.getCurrent': z.strictObject({}),
	'apiKeys.get': z.strictObject({ id: segment }),
	'apiKeys.update': z
		.strictObject({
			id: segment,
			name: z.string().optional().describe('API key name'),
			permissions: z
				.array(
					z.enum([
						'all',
						'activity.create',
						'activity.read',
						'activity.update',
						'activity.delete',
						'activity.statistics',
						'apiKey.create',
						'apiKey.read',
						'apiKey.update',
						'apiKey.delete',
						'apiKey.rotate',
						'asset.read',
						'asset.update',
						'asset.delete',
						'asset.statistics',
						'asset.share',
						'asset.view',
						'asset.download',
						'asset.upload',
						'asset.copy',
						'asset.derive',
						'assetFile.read',
						'assetFile.delete',
						'assetFile.download',
						'asset.edit.get',
						'asset.edit.create',
						'asset.edit.delete',
						'album.create',
						'album.read',
						'album.update',
						'album.delete',
						'album.statistics',
						'album.share',
						'album.download',
						'albumAsset.create',
						'albumAsset.delete',
						'albumUser.create',
						'albumUser.update',
						'albumUser.delete',
						'auth.changePassword',
						'authDevice.delete',
						'archive.read',
						'backup.list',
						'backup.download',
						'backup.upload',
						'backup.delete',
						'clusterGroup.read',
						'clusterGroup.leave',
						'clusterGroup.admin',
						'clusterGroupRequest.create',
						'clusterGroupRequest.read',
						'clusterGroupRequest.delete',
						'adminConfig.read',
						'adminConfig.update',
						'userConfig.read',
						'duplicate.read',
						'duplicate.delete',
						'face.create',
						'face.read',
						'face.update',
						'face.delete',
						'folder.read',
						'job.create',
						'job.read',
						'library.create',
						'library.read',
						'library.update',
						'library.delete',
						'library.statistics',
						'timeline.read',
						'timeline.download',
						'maintenance',
						'map.read',
						'map.search',
						'memory.create',
						'memory.read',
						'memory.update',
						'memory.delete',
						'memory.statistics',
						'memoryAsset.create',
						'memoryAsset.delete',
						'notification.create',
						'notification.read',
						'notification.update',
						'notification.delete',
						'partner.create',
						'partner.read',
						'partner.update',
						'partner.delete',
						'passkey.read',
						'passkey.update',
						'passkey.delete',
						'person.create',
						'person.read',
						'person.update',
						'person.delete',
						'person.statistics',
						'person.merge',
						'person.reassign',
						'pinCode.create',
						'pinCode.update',
						'pinCode.delete',
						'plugin.create',
						'plugin.read',
						'plugin.update',
						'plugin.delete',
						'server.about',
						'server.apkLinks',
						'server.storage',
						'server.statistics',
						'server.versionCheck',
						'serverLicense.read',
						'serverLicense.update',
						'serverLicense.delete',
						'session.create',
						'session.read',
						'session.update',
						'session.delete',
						'session.lock',
						'sharedLink.create',
						'sharedLink.read',
						'sharedLink.update',
						'sharedLink.delete',
						'stack.create',
						'stack.read',
						'stack.update',
						'stack.delete',
						'sync.stream',
						'syncCheckpoint.read',
						'syncCheckpoint.update',
						'syncCheckpoint.delete',
						'systemConfig.read',
						'systemConfig.update',
						'systemMetadata.read',
						'systemMetadata.update',
						'tag.create',
						'tag.read',
						'tag.update',
						'tag.delete',
						'tag.asset',
						'user.read',
						'user.update',
						'userLicense.create',
						'userLicense.read',
						'userLicense.update',
						'userLicense.delete',
						'userOnboarding.read',
						'userOnboarding.update',
						'userOnboarding.delete',
						'userPreference.read',
						'userPreference.update',
						'userProfileImage.create',
						'userProfileImage.read',
						'userProfileImage.update',
						'userProfileImage.delete',
						'queue.read',
						'queue.update',
						'queueJob.create',
						'queueJob.read',
						'queueJob.update',
						'queueJob.delete',
						'workflow.create',
						'workflow.read',
						'workflow.update',
						'workflow.delete',
						'workflow.logs',
						'adminUser.create',
						'adminUser.read',
						'adminUser.update',
						'adminUser.delete',
						'adminSession.read',
						'adminAuth.unlinkAll',
					]),
				)
				.optional()
				.describe('List of permissions'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'apiKeys.delete': z.strictObject({ id: segment }),
	'apiKeys.rotate': z.strictObject({ id: segment }),
	'assetFiles.list': z.strictObject({
		assetId: id.describe('Asset ID to filter files by'),
		isEdited: z
			.boolean()
			.optional()
			.describe('The file was generated from an edit'),
		isProgressive: z
			.boolean()
			.optional()
			.describe('The file is a progressively encoded JPEG'),
		isTransparent: z.boolean().optional().describe('The file is transparent'),
		type: z
			.enum(['fullsize', 'preview', 'thumbnail', 'sidecar', 'encoded_video'])
			.optional()
			.describe('Filter by type of file'),
	}),
	'assetFiles.get': z.strictObject({ id: segment }),
	'assetFiles.delete': z.strictObject({ id: segment }),
	'assetFiles.download': z.strictObject({ id: segment }),
	'assets.upload': z.strictObject({
		assetData: FileInputSchema.describe('The photo or video, up to 100 MB.'),
		duration: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Duration in milliseconds (for videos)'),
		fileCreatedAt: z
			.string()
			.describe('When it was made, such as 2026-12-24T10:00:00Z.'),
		fileModifiedAt: z
			.string()
			.describe(
				'When the file was last changed, such as 2026-12-24T10:00:00Z.',
			),
		filename: z
			.string()
			.optional()
			.describe(
				'Name to store it under. The name of the file is used without it.',
			),
		isFavorite: z.boolean().optional().describe('Mark as favorite'),
		livePhotoVideoId: id.optional().describe('Live photo video ID'),
		metadata: z
			.array(assetMetadataUpsertItemInput)
			.optional()
			.describe('Asset metadata items'),
		sidecarData: FileInputSchema.optional().describe(
			'An XMP file with metadata for it.',
		),
		visibility: z
			.enum(['timeline', 'archive', 'hidden'])
			.optional()
			.describe(
				'Where it shows: in the timeline, only in the archive, or nowhere.',
			),
	}),
	'assets.updateMany': z
		.strictObject({
			dateTimeOriginal: z
				.string()
				.optional()
				.describe('Original date and time'),
			dateTimeRelative: z
				.number()
				.int()
				.optional()
				.describe('Relative time offset in minutes'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Asset description'),
			duplicateId: id.nullable().optional().describe('Duplicate ID'),
			ids: z.array(id).describe('Asset IDs to update'),
			isFavorite: z.boolean().optional().describe('Mark as favorite'),
			latitude: z
				.number()
				.min(-90)
				.max(90)
				.optional()
				.describe('Latitude coordinate'),
			longitude: z
				.number()
				.min(-180)
				.max(180)
				.optional()
				.describe('Longitude coordinate'),
			rating: z
				.number()
				.int()
				.min(-1)
				.max(5)
				.nullable()
				.optional()
				.describe(
					'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
				),
			timeZone: z.string().optional().describe('Time zone (IANA timezone)'),
			visibility: z
				.enum(['timeline', 'archive', 'hidden'])
				.optional()
				.describe(
					'Where it shows: in the timeline, only in the archive, or nowhere.',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['ids'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				(value.latitude === undefined) === (value.longitude === undefined),
			'Give latitude and longitude together',
		),
	'assets.trash': z.strictObject({
		ids: z.array(id).describe('IDs to process'),
	}),
	'assets.deletePermanently': z.strictObject({
		ids: z.array(id).describe('IDs to process'),
	}),
	'assets.checkUploads': z.strictObject({
		assets: z.array(assetBulkUploadCheckItemInput).describe('Assets to check'),
	}),
	'assets.copyDetails': z.strictObject({
		albums: z
			.boolean()
			.optional()
			.describe(
				'Add the second asset to the albums of the first one, shared albums included. true unless it is false.',
			),
		favorite: z.boolean().optional().describe('Copy favorite status'),
		sharedLinks: z
			.boolean()
			.optional()
			.describe(
				'Show the second asset through the shared links of the first one too. true unless it is false.',
			),
		sidecar: z.boolean().optional().describe('Copy sidecar file'),
		sourceId: id.describe('Source asset ID'),
		stack: z.boolean().optional().describe('Copy stack association'),
		targetId: id.describe('Target asset ID'),
	}),
	'assets.runJob': z.strictObject({
		assetIds: z.array(id).describe('Asset IDs'),
		name: z
			.enum([
				'refresh-faces',
				'refresh-metadata',
				'regenerate-thumbnail',
				'transcode-video',
			])
			.describe('Job name'),
	}),
	'assets.setMetadataMany': z.strictObject({
		items: z
			.array(assetMetadataBulkUpsertItemInput)
			.describe('Metadata items to upsert'),
	}),
	'assets.deleteMetadataMany': z.strictObject({
		items: z
			.array(assetMetadataBulkDeleteItemInput)
			.describe('Metadata items to delete'),
	}),
	'assets.getStatistics': z.strictObject({
		isFavorite: z.boolean().optional().describe('Filter by favorite status'),
		isTrashed: z.boolean().optional().describe('Filter by trash status'),
		visibility: z
			.enum(['archive', 'timeline', 'hidden', 'locked'])
			.optional()
			.describe('Asset visibility'),
	}),
	'assets.get': z.strictObject({ id: segment }),
	'assets.update': z
		.strictObject({
			id: segment,
			dateTimeOriginal: z
				.string()
				.optional()
				.describe('Original date and time'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Asset description'),
			isFavorite: z.boolean().optional().describe('Mark as favorite'),
			latitude: z
				.number()
				.min(-90)
				.max(90)
				.optional()
				.describe('Latitude coordinate'),
			livePhotoVideoId: id
				.nullable()
				.optional()
				.describe('Live photo video ID'),
			longitude: z
				.number()
				.min(-180)
				.max(180)
				.optional()
				.describe('Longitude coordinate'),
			rating: z
				.number()
				.int()
				.min(-1)
				.max(5)
				.nullable()
				.optional()
				.describe(
					'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
				),
			visibility: z
				.enum(['timeline', 'archive', 'hidden'])
				.optional()
				.describe(
					'Where it shows: in the timeline, only in the archive, or nowhere.',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				(value.latitude === undefined) === (value.longitude === undefined),
			'Give latitude and longitude together',
		),
	'assets.getEdits': z.strictObject({ id: segment }),
	'assets.edit': z.strictObject({
		id: segment,
		edits: z
			.array(assetEditActionItemInput)
			.describe('List of edit actions to apply (crop, rotate, or mirror)'),
	}),
	'assets.removeEdits': z.strictObject({ id: segment }),
	'assets.listMetadata': z.strictObject({ id: segment }),
	'assets.setMetadata': z.strictObject({
		id: segment,
		items: z
			.array(assetMetadataUpsertItemInput)
			.describe('Metadata items to upsert'),
	}),
	'assets.getMetadata': z.strictObject({
		id: segment.describe('Asset ID'),
		key: segment.describe('Metadata key'),
	}),
	'assets.deleteMetadata': z.strictObject({
		id: segment.describe('Asset ID'),
		key: segment.describe('Metadata key'),
	}),
	'assets.getText': z.strictObject({ id: segment }),
	'assets.download': z.strictObject({
		id: segment,
		edited: z.boolean().optional().describe('Return edited asset if available'),
	}),
	'assets.getThumbnail': z.strictObject({
		id: segment,
		edited: z.boolean().optional().describe('Return edited asset if available'),
		size: z
			.enum(['preview', 'thumbnail'])
			.optional()
			.describe('preview is large enough to look at, thumbnail is small.'),
	}),
	'assets.getVideo': z.strictObject({ id: segment }),
	'clusterGroups.listMyRequests': z.strictObject({}),
	'clusterGroups.deleteRequest': z.strictObject({ id: segment }),
	'clusterGroups.accept': z.strictObject({ id: segment }),
	'clusterGroups.leave': z.strictObject({ id: segment }),
	'clusterGroups.regeneratePeople': z.strictObject({ id: segment }),
	'clusterGroups.listRequests': z.strictObject({ id: segment }),
	'clusterGroups.invite': z.strictObject({
		id: segment,
		userId: id.describe('User to invite into the cluster group'),
	}),
	'clusterGroups.listUsers': z.strictObject({ id: segment }),
	'server.getSettings': z.strictObject({}),
	'downloads.createArchive': z.strictObject({
		archiveName: z
			.string()
			.optional()
			.describe('The name of the archive to download, without extension'),
		assetIds: z.array(id).describe('Asset IDs'),
		edited: z
			.boolean()
			.optional()
			.describe('Download edited asset if available'),
	}),
	'downloads.plan': z.strictObject({
		albumId: id.optional().describe('Album ID to download'),
		archiveSize: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Archive size limit in bytes'),
		assetIds: z.array(id).optional().describe('Asset IDs to download'),
		userId: id.optional().describe('User ID to download assets from'),
	}),
	'duplicates.list': z.strictObject({}),
	'duplicates.dismissMany': z.strictObject({
		ids: z.array(id).describe('IDs to process'),
	}),
	'duplicates.resolve': z.strictObject({
		groups: z
			.array(duplicateResolveGroupInput)
			.describe('List of duplicate groups to resolve'),
	}),
	'duplicates.dismiss': z.strictObject({ id: segment }),
	'faces.list': z.strictObject({
		id: id.describe('Id of the photo or video, from search.metadata.'),
	}),
	'faces.create': z.strictObject({
		assetId: id.describe('Asset ID'),
		height: z.number().int().describe('Face bounding box height'),
		imageHeight: z.number().int().describe('Image height in pixels'),
		imageWidth: z.number().int().describe('Image width in pixels'),
		personId: id.describe('Person ID'),
		userId: id.optional().describe('User ID'),
		width: z.number().int().describe('Face bounding box width'),
		x: z.number().int().describe('Face bounding box X coordinate'),
		y: z.number().int().describe('Face bounding box Y coordinate'),
	}),
	'faces.delete': z.strictObject({
		id: segment,
		force: z
			.boolean()
			.describe('true deletes the face for good, false only hides it.'),
	}),
	'jobs.run': z.strictObject({
		name: z
			.enum([
				'person-cleanup',
				'tag-cleanup',
				'user-cleanup',
				'memory-cleanup',
				'memory-create',
				'backup-database',
				'integrity-missing-files',
				'integrity-untracked-files',
				'integrity-checksum-mismatch',
				'integrity-missing-files-refresh',
				'integrity-untracked-files-refresh',
				'integrity-checksum-mismatch-refresh',
				'integrity-missing-files-delete-all',
				'integrity-untracked-files-delete-all',
				'integrity-checksum-mismatch-delete-all',
			])
			.describe('Manual job name'),
	}),
	'libraries.list': z.strictObject({}),
	'libraries.create': z.strictObject({
		exclusionPatterns: z
			.array(z.string())
			.optional()
			.describe('Exclusion patterns (max 128)'),
		importPaths: z
			.array(z.string())
			.optional()
			.describe('Import paths (max 128)'),
		name: z.string().optional().describe('Library name'),
		ownerId: id.describe('Owner user ID'),
	}),
	'libraries.get': z.strictObject({ id: segment }),
	'libraries.update': z
		.strictObject({
			id: segment,
			exclusionPatterns: z
				.array(z.string())
				.optional()
				.describe('Exclusion patterns (max 128)'),
			importPaths: z
				.array(z.string())
				.optional()
				.describe('Import paths (max 128)'),
			name: z.string().optional().describe('Library name'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'libraries.delete': z.strictObject({ id: segment }),
	'libraries.scan': z.strictObject({ id: segment }),
	'libraries.getStatistics': z.strictObject({ id: segment }),
	'libraries.validate': z.strictObject({
		id: segment,
		exclusionPatterns: z
			.array(z.string())
			.optional()
			.describe('Exclusion patterns (max 128)'),
		importPaths: z
			.array(z.string())
			.optional()
			.describe('Import paths to validate (max 128)'),
	}),
	'map.listMarkers': z.strictObject({
		fileCreatedAfter: z
			.string()
			.optional()
			.describe('Filter assets created after this date'),
		fileCreatedBefore: z
			.string()
			.optional()
			.describe('Filter assets created before this date'),
		isArchived: z.boolean().optional().describe('Filter by archived status'),
		isFavorite: z.boolean().optional().describe('Filter by favorite status'),
		withPartners: z.boolean().optional().describe('Include partner assets'),
		withSharedAlbums: z
			.boolean()
			.optional()
			.describe('Include shared album assets'),
	}),
	'map.reverseGeocode': z.strictObject({
		lat: z.number().describe('Latitude (-90 to 90)'),
		lon: z.number().describe('Longitude (-180 to 180)'),
	}),
	'memories.list': z.strictObject({
		for: z.string().optional().describe('Filter by date'),
		id: id.optional().describe('Memory ID'),
		isSaved: z.boolean().optional().describe('Filter by saved status'),
		isTrashed: z.boolean().optional().describe('Include trashed memories'),
		isUpcoming: z
			.boolean()
			.optional()
			.describe('Filter by memories that have not been shown yet'),
		order: z.enum(['asc', 'desc', 'random']).optional().describe('Sort order'),
		page: z.number().int().min(1).optional().describe('Page number'),
		size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Number of memories to return'),
		type: z
			.enum(['on_this_day', 'birthday'])
			.optional()
			.describe('Memory type'),
	}),
	'memories.create': z.strictObject({
		assetIds: z
			.array(id)
			.optional()
			.describe('Asset IDs to associate with memory'),
		data: memoryDataInput,
		hideAt: z.string().optional().describe('Date when memory should be hidden'),
		isSaved: z.boolean().optional().describe('Is memory saved'),
		memoryAt: z.string().describe('Memory date'),
		seenAt: z.string().optional().describe('Date when memory was seen'),
		showAt: z.string().optional().describe('Date when memory should be shown'),
		type: z.enum(['on_this_day', 'birthday']).describe('Memory type'),
	}),
	'memories.getStatistics': z.strictObject({
		for: z.string().optional().describe('Filter by date'),
		id: id.optional().describe('Memory ID'),
		isSaved: z.boolean().optional().describe('Filter by saved status'),
		isTrashed: z.boolean().optional().describe('Include trashed memories'),
		isUpcoming: z
			.boolean()
			.optional()
			.describe('Filter by memories that have not been shown yet'),
		order: z.enum(['asc', 'desc', 'random']).optional().describe('Sort order'),
		page: z.number().int().min(1).optional().describe('Page number'),
		size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Number of memories to return'),
		type: z
			.enum(['on_this_day', 'birthday'])
			.optional()
			.describe('Memory type'),
	}),
	'memories.get': z.strictObject({ id: segment }),
	'memories.update': z
		.strictObject({
			id: segment,
			isSaved: z.boolean().optional().describe('Is memory saved'),
			memoryAt: z.string().optional().describe('Memory date'),
			seenAt: z.string().optional().describe('Date when memory was seen'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'memories.delete': z.strictObject({ id: segment }),
	'memories.addAssets': z.strictObject({
		id: segment,
		ids: z.array(id).describe('IDs to process'),
	}),
	'memories.removeAssets': z.strictObject({
		id: segment,
		ids: z.array(id).describe('IDs to process'),
	}),
	'notifications.list': z.strictObject({
		id: id.optional().describe('Filter by notification ID'),
		level: z
			.enum(['success', 'error', 'warning', 'info'])
			.optional()
			.describe('Notification level'),
		type: z
			.enum([
				'JobFailed',
				'BackupFailed',
				'SystemMessage',
				'AlbumInvite',
				'AlbumUpdate',
				'ClusterGroupRequest',
				'Custom',
			])
			.optional()
			.describe('Notification type'),
		unread: z.boolean().optional().describe('Filter by unread status'),
	}),
	'notifications.updateMany': z.strictObject({
		ids: z.array(id).describe('Notification IDs to update'),
		readAt: z.string().nullable().describe('Date when notifications were read'),
	}),
	'notifications.deleteMany': z.strictObject({
		ids: z.array(id).describe('Notification IDs to delete'),
	}),
	'notifications.listAppriseTags': z.strictObject({}),
	'notifications.get': z.strictObject({ id: segment }),
	'notifications.update': z.strictObject({
		id: segment,
		readAt: z.string().nullable().describe('Date when notification was read'),
	}),
	'notifications.delete': z.strictObject({ id: segment }),
	'partners.list': z.strictObject({
		direction: z
			.enum(['shared-by', 'shared-with'])
			.describe('Partner direction'),
	}),
	'partners.create': z.strictObject({
		sharedWithId: id.describe('User ID to share with'),
	}),
	'partners.update': z.strictObject({
		id: segment,
		inTimeline: z.boolean().describe('Show partner assets in timeline'),
	}),
	'partners.remove': z.strictObject({ id: segment }),
	'people.list': z.strictObject({
		closestAssetId: id
			.optional()
			.describe('Closest asset ID for similarity search'),
		closestPersonId: id
			.optional()
			.describe('Closest person ID for similarity search'),
		isFavorite: z.boolean().optional().describe('Filter by favorite status'),
		isHidden: z.boolean().optional().describe('Filter by hidden status'),
		name: z.string().optional().describe('Filter by person name'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		sharedById: id
			.optional()
			.describe('Only include people to which the user gave access'),
		sharedWithId: id
			.optional()
			.describe('Only include people to which the user was given access'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of items per page'),
		withHidden: z.boolean().optional().describe('Include hidden people'),
	}),
	'people.create': z.strictObject({
		birthDate: z
			.string()
			.nullable()
			.optional()
			.describe('Person date of birth'),
		color: z.string().nullable().optional().describe('Person color (hex)'),
		isFavorite: z.boolean().optional().describe('Mark as favorite'),
		isHidden: z.boolean().optional().describe('Person visibility (hidden)'),
		name: z.string().nullable().optional().describe('Person name'),
	}),
	'people.updateMany': z.strictObject({
		people: z.array(peopleUpdateItemInput).describe('People to update'),
	}),
	'people.deleteMany': z.strictObject({
		ids: z.array(id).describe('IDs to process'),
		userId: id.optional(),
	}),
	'people.merge': z.strictObject({
		ids: z.array(id).describe('At least two people. The first one stays.'),
	}),
	'people.listUsers': z.strictObject({
		direction: z
			.enum(['shared-by', 'shared-with'])
			.optional()
			.describe('Sharing direction'),
		personId: id.optional().describe('Person ID'),
		role: z
			.enum(['read', 'write', 'admin'])
			.optional()
			.describe('Role of user'),
		sharedById: id.optional().describe('User ID of the user that gave access'),
		sharedWithId: id
			.optional()
			.describe('User ID of the user that was given access'),
	}),
	'people.shareWithUsers': z
		.strictObject({
			personIds: z
				.array(id)
				.optional()
				.describe('Person IDs, required when type is omitted'),
			role: z
				.enum(['read', 'write', 'admin'])
				.describe('Role that should be applied'),
			sharedWithIds: z
				.array(id)
				.describe('User IDs that should be given access to the person'),
			type: z
				.enum(['everyone'])
				.optional()
				.describe('Which people to update when personIds is omitted'),
		})
		.refine(
			(value) => (value.personIds ?? value.type) !== undefined,
			'Give personIds, or type everyone',
		),
	'people.removeUsers': z.strictObject({
		body: z.array(
			z.looseObject({
				personId: id.describe('Person ID'),
				sharedById: id
					.optional()
					.describe('User ID of the user that gave access to the person'),
				sharedWithId: id.describe(
					'User ID of the user that was given access to the person',
				),
			}),
		),
	}),
	'people.get': z.strictObject({ id: segment }),
	'people.update': z
		.strictObject({
			id: segment,
			birthDate: z
				.string()
				.nullable()
				.optional()
				.describe('Person date of birth'),
			color: z.string().nullable().optional().describe('Person color (hex)'),
			featureFaceAssetId: id
				.optional()
				.describe('Asset ID used for feature face thumbnail'),
			isFavorite: z.boolean().optional().describe('Mark as favorite'),
			isHidden: z.boolean().optional().describe('Person visibility (hidden)'),
			name: z.string().nullable().optional().describe('Person name'),
			userId: id
				.optional()
				.describe('Restrict the update to the person record of this User ID'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'people.delete': z.strictObject({ id: segment, userId: id.optional() }),
	'people.reassignFaces': z.strictObject({
		id: segment,
		data: z.array(assetFaceUpdateItemInput).describe('Face update items'),
	}),
	'people.getStatistics': z.strictObject({ id: segment }),
	'people.getThumbnail': z.strictObject({ id: segment }),
	'plugins.list': z.strictObject({
		description: z.string().optional(),
		enabled: z.boolean().optional().describe('Whether the plugin is enabled'),
		id: id.optional().describe('Plugin ID'),
		name: z.string().optional(),
		title: z.string().optional(),
		version: z.string().optional(),
	}),
	'plugins.listMethods': z.strictObject({
		description: z.string().optional(),
		enabled: z
			.boolean()
			.optional()
			.describe('Whether the plugin method is enabled'),
		id: id.optional().describe('Plugin method ID'),
		name: z.string().optional(),
		pluginName: z.string().optional().describe('Plugin name'),
		pluginVersion: z.string().optional().describe('Plugin version'),
		title: z.string().optional(),
		trigger: z
			.enum([
				'AssetCreate',
				'AssetMetadataExtraction',
				'AssetOcrExtraction',
				'AssetTagged',
			])
			.optional()
			.describe('Workflow trigger'),
		type: z.enum(['AssetV1']).optional().describe('Workflow types'),
	}),
	'plugins.listTemplates': z.strictObject({}),
	'plugins.get': z.strictObject({ id: segment }),
	'queues.list': z.strictObject({}),
	'queues.get': z.strictObject({ name: segment.describe('Queue name') }),
	'queues.update': z.strictObject({
		name: segment.describe('Queue name'),
		isPaused: z.boolean().describe('Whether to pause the queue'),
	}),
	'queues.listJobs': z.strictObject({
		name: segment.describe('Queue name'),
		status: z
			.array(z.enum(['active', 'failed', 'completed', 'delayed', 'waiting']))
			.optional()
			.describe('Filter jobs by status'),
	}),
	'queues.empty': z.strictObject({
		name: segment.describe('Queue name'),
		failed: z
			.boolean()
			.optional()
			.describe('If true, will also remove failed jobs from the queue.'),
	}),
	'search.listCities': z.strictObject({}),
	'search.explore': z.strictObject({}),
	'search.metadata': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('Cursor for the next page of results'),
		filter: searchFilterInput.optional(),
		orderBy: searchOrderInput.optional(),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of results to return'),
		withExif: z.boolean().optional().describe('Include EXIF data in response'),
		withPeople: z
			.boolean()
			.optional()
			.describe('Include people data in response'),
		withStacked: z.boolean().optional().describe('Include stacked assets'),
	}),
	'search.people': z.strictObject({
		name: z.string().describe('Person name to search for'),
		withHidden: z.boolean().optional().describe('Include hidden people'),
	}),
	'search.places': z.strictObject({
		name: z.string().describe('Place name to search for'),
	}),
	'search.random': z.strictObject({
		filter: searchFilterInput.optional(),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of results to return'),
		withExif: z.boolean().optional().describe('Include EXIF data in response'),
		withPeople: z
			.boolean()
			.optional()
			.describe('Include people data in response'),
		withStacked: z.boolean().optional().describe('Include stacked assets'),
	}),
	'search.smart': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('Cursor for the next page of results'),
		filter: searchFilterInput.optional(),
		language: z.string().optional().describe('Search language code'),
		query: z.string().optional().describe('Natural language search query'),
		queryAssetId: id.optional().describe('Asset ID to use as search reference'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of results to return'),
		withExif: z.boolean().optional().describe('Include EXIF data in response'),
	}),
	'search.count': z.strictObject({ filter: searchFilterInput.optional() }),
	'search.suggestions': z.strictObject({
		country: z.string().optional().describe('Filter by country'),
		includeNull: z
			.boolean()
			.optional()
			.describe('Include null values in suggestions'),
		lensModel: z.string().optional().describe('Filter by lens model'),
		make: z.string().optional().describe('Filter by camera make'),
		model: z.string().optional().describe('Filter by camera model'),
		state: z.string().optional().describe('Filter by state/province'),
		type: z
			.enum([
				'country',
				'state',
				'city',
				'camera-make',
				'camera-model',
				'camera-lens-model',
			])
			.describe('Suggestion type'),
	}),
	'server.getAbout': z.strictObject({}),
	'server.listMediaTypes': z.strictObject({}),
	'server.getStatistics': z.strictObject({}),
	'server.getStorage': z.strictObject({}),
	'server.getVersion': z.strictObject({}),
	'server.checkVersion': z.strictObject({}),
	'server.listVersions': z.strictObject({}),
	'sessions.list': z.strictObject({}),
	'sessions.deleteAll': z.strictObject({}),
	'sessions.delete': z.strictObject({ id: segment }),
	'sharedLinks.list': z.strictObject({
		albumId: id.optional().describe('Filter by album ID'),
		id: id.optional().describe('Filter by shared link ID'),
	}),
	'sharedLinks.create': z
		.strictObject({
			albumId: id.optional().describe('Album ID (for album sharing)'),
			allowDownload: z.boolean().optional().describe('Allow downloads'),
			allowUpload: z
				.boolean()
				.optional()
				.describe('Let anyone who has the link add files.'),
			assetIds: z
				.array(id)
				.optional()
				.describe('Asset IDs (for individual assets)'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Link description'),
			expiresAt: z.string().nullable().optional().describe('Expiration date'),
			password: z.string().nullable().optional().describe('Link password'),
			showMetadata: z
				.boolean()
				.optional()
				.describe(
					'Show dates, places and camera data. With false, downloads are off too.',
				),
			slug: z.string().nullable().optional().describe('Custom URL slug'),
			type: z.enum(['ALBUM', 'INDIVIDUAL']).describe('Shared link type'),
		})
		.refine(
			(value) =>
				(value.type === 'ALBUM') === (value.albumId !== undefined) &&
				(value.type === 'INDIVIDUAL') === Boolean(value.assetIds?.length),
			'ALBUM takes albumId, INDIVIDUAL takes assetIds',
		),
	'sharedLinks.get': z.strictObject({ id: segment }),
	'sharedLinks.update': z
		.strictObject({
			id: segment,
			allowDownload: z.boolean().optional().describe('Allow downloads'),
			allowUpload: z
				.boolean()
				.optional()
				.describe('Let anyone who has the link add files.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Link description'),
			expiresAt: z
				.string()
				.nullable()
				.optional()
				.describe('When the link stops working, or null for never.'),
			password: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Password visitors need, or null to open the link without one. Leave it out to keep the one it has.',
				),
			showMetadata: z.boolean().optional().describe('Show metadata'),
			slug: z
				.string()
				.nullable()
				.optional()
				.describe('Name at the end of the address, or null for none.'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'sharedLinks.delete': z.strictObject({ id: segment }),
	'sharedLinks.addAssets': z.strictObject({
		id: segment,
		assetIds: z.array(id).describe('Asset IDs'),
	}),
	'sharedLinks.removeAssets': z.strictObject({
		id: segment,
		assetIds: z.array(id).describe('Asset IDs'),
	}),
	'stacks.list': z.strictObject({
		primaryAssetId: id.optional().describe('Filter by primary asset ID'),
	}),
	'stacks.create': z.strictObject({
		assetIds: z
			.array(id)
			.describe('At least two assets. The first one is on top.'),
	}),
	'stacks.deleteMany': z.strictObject({
		ids: z.array(id).describe('IDs to process'),
	}),
	'stacks.get': z.strictObject({ id: segment }),
	'stacks.update': z
		.strictObject({
			id: segment,
			primaryAssetId: id.optional().describe('Primary asset ID'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'stacks.delete': z.strictObject({ id: segment }),
	'stacks.removeAsset': z.strictObject({ assetId: segment, id: segment }),
	'server.getGeocodingState': z.strictObject({}),
	'tags.list': z.strictObject({}),
	'tags.create': z.strictObject({
		color: z.string().nullable().optional().describe('Tag color (hex)'),
		name: z.string().describe('Tag name'),
		parentId: id.nullable().optional().describe('Parent tag ID'),
	}),
	'tags.upsert': z.strictObject({
		tags: z.array(z.string()).describe('Tag names to upsert'),
	}),
	'tags.addAssetsToMany': z.strictObject({
		assetIds: z.array(id).describe('Asset IDs'),
		tagIds: z.array(id).describe('Tag IDs'),
	}),
	'tags.removeAssetsFromMany': z.strictObject({
		assetIds: z.array(id).describe('Asset IDs'),
		tagIds: z.array(id).describe('Tag IDs'),
	}),
	'tags.listForAssets': z.strictObject({
		assetIds: z.array(id).describe('Asset IDs to retrieve tags for'),
	}),
	'tags.get': z.strictObject({ id: segment }),
	'tags.update': z
		.strictObject({
			id: segment,
			color: z.string().nullable().optional().describe('Tag color (hex)'),
			name: z.string().optional().describe('Tag name'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'tags.delete': z.strictObject({ id: segment }),
	'tags.addAssets': z.strictObject({
		id: segment,
		ids: z.array(id).describe('IDs to process'),
	}),
	'tags.removeAssets': z.strictObject({
		id: segment,
		ids: z.array(id).describe('IDs to process'),
	}),
	'trash.empty': z.strictObject({}),
	'trash.restoreAll': z.strictObject({}),
	'trash.restoreAssets': z.strictObject({
		ids: z.array(id).describe('IDs to process'),
	}),
	'users.list': z.strictObject({}),
	'users.getMe': z.strictObject({}),
	'users.updateMe': z
		.strictObject({
			avatarColor: z
				.enum([
					'primary',
					'pink',
					'red',
					'yellow',
					'blue',
					'green',
					'purple',
					'orange',
					'gray',
					'amber',
				])
				.nullable()
				.optional()
				.describe('User avatar color'),
			name: z.string().nullable().optional().describe('User name'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'users.getCalendarHeatmap': z.strictObject({
		from: z.string().optional().describe('Start date in UTC'),
		to: z.string().optional().describe('End date in UTC'),
		type: z
			.enum(['Upload', 'Taken'])
			.optional()
			.describe('Type of calendar heatmap'),
	}),
	'users.getPreferences': z.strictObject({}),
	'users.updatePreferences': z.strictObject({
		albums: albumsUpdateInput.optional().describe('Album preferences'),
		avatar: avatarUpdateInput.optional(),
		cast: castUpdateInput.optional(),
		download: downloadUpdateInput.optional(),
		folders: foldersUpdateInput.optional(),
		memories: memoriesUpdateInput.optional(),
		people: peopleUpdateInput.optional(),
		purchase: purchaseUpdateInput.optional(),
		ratings: ratingsUpdateInput.optional(),
		recentlyAdded: recentlyAddedUpdateInput.optional(),
		sharedLinks: sharedLinksUpdateInput.optional(),
		tags: tagsUpdateInput.optional(),
	}),
	'users.setProfileImage': z.strictObject({
		file: FileInputSchema.describe('Profile image file'),
	}),
	'users.deleteProfileImage': z.strictObject({}),
	'users.get': z.strictObject({ id: segment }),
	'users.getProfileImage': z.strictObject({ id: segment }),
	'folders.listAssets': z.strictObject({ path: z.string() }),
	'folders.list': z.strictObject({}),
	'workflows.list': z.strictObject({
		description: z.string().optional().describe('Workflow description'),
		enabled: z.boolean().optional().describe('Workflow enabled'),
		id: id.optional().describe('Workflow ID'),
		logging: z.boolean().optional().describe('Workflow logs run results'),
		name: z.string().optional().describe('Workflow name'),
		trigger: z
			.enum([
				'AssetCreate',
				'AssetMetadataExtraction',
				'AssetOcrExtraction',
				'AssetTagged',
			])
			.optional()
			.describe('Workflow trigger type'),
	}),
	'workflows.create': z.strictObject({
		description: z
			.string()
			.nullable()
			.optional()
			.describe('Workflow description'),
		enabled: z.boolean().optional().describe('Workflow enabled'),
		logging: z.boolean().optional().describe('Workflow logs run results'),
		name: z.string().nullable().optional().describe('Workflow name'),
		steps: z.array(workflowStepInput).optional(),
		trigger: z
			.enum([
				'AssetCreate',
				'AssetMetadataExtraction',
				'AssetOcrExtraction',
				'AssetTagged',
			])
			.describe('Workflow trigger type'),
	}),
	'workflows.listTriggers': z.strictObject({}),
	'workflows.get': z.strictObject({ id: segment }),
	'workflows.update': z
		.strictObject({
			id: segment,
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Workflow description'),
			enabled: z.boolean().optional().describe('Workflow enabled'),
			logging: z.boolean().optional().describe('Workflow logs run results'),
			name: z.string().nullable().optional().describe('Workflow name'),
			steps: z.array(workflowStepInput).optional(),
			trigger: z
				.enum([
					'AssetCreate',
					'AssetMetadataExtraction',
					'AssetOcrExtraction',
					'AssetTagged',
				])
				.optional()
				.describe('Workflow trigger type'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => !['id', 'userId'].includes(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'workflows.delete': z.strictObject({ id: segment }),
	'workflows.listLogs': z.strictObject({
		id: segment,
		before: z.string().optional().describe('Filter by runs before a date/time'),
		limit: z.number().int().optional().describe('Maximum number of logs'),
		result: z
			.enum(['completed', 'halted', 'error'])
			.optional()
			.describe('Filter by run result'),
	}),
	'workflows.getTemplate': z.strictObject({ id: segment }),
	'faces.reassign': z.strictObject({
		personId: segment.describe(
			'Id of the person who gets the face, from people.list.',
		),
		id: id.describe('Face ID'),
	}),
};

export const immichEndpointOutputSchemas = {
	'activities.list': z.array(activityResponseReply),
	'activities.create': z.looseObject({
		assetId: id.nullish(),
		comment: text.nullish(),
		createdAt: text.nullish(),
		id: id,
		type: text.nullish(),
		user: userResponseReply.nullish(),
	}),
	'activities.getStatistics': activityStatisticsResponseReply,
	'activities.delete': z.null(),
	'adminConfig.get': adminConfigReply,
	'adminConfig.getDefaults': adminConfigReply,
	'adminConfig.listFields': z.array(adminConfigFieldReply),
	'adminConfig.getStorageTemplateOptions': z.looseObject({
		dayOptions: z.array(text),
		hourOptions: z.array(text),
		minuteOptions: z.array(text),
		monthOptions: z.array(text),
		presets: z.array(storageTemplatePresetReply),
		secondOptions: z.array(text),
		weekOptions: z.array(text),
		yearOptions: z.array(text),
	}),
	'adminConfig.previewStorageTemplate': z.looseObject({ preview: text }),
	'backups.list': z.looseObject({ backups: z.array(databaseBackupReply) }),
	'backups.delete': z.null(),
	'integrity.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				path: text.nullish(),
				type: text.nullish(),
			}),
		),
		nextCursor: text.nullish(),
	}),
	'integrity.delete': z.null(),
	'integrity.downloadFile': FileOutputSchema,
	'integrity.exportCsv': z.string(),
	'integrity.getSummary': integrityReportSummaryResponseReply,
	'adminNotifications.create': z.looseObject({
		createdAt: text.nullish(),
		data: map.nullish(),
		description: text.nullish(),
		id: id,
		level: text.nullish(),
		readAt: text.nullish(),
		title: text.nullish(),
		type: text.nullish(),
	}),
	'adminUsers.list': z.array(userAdminResponseReply),
	'adminUsers.create': z.looseObject({
		avatarColor: text.nullish(),
		clusterGroupId: id.nullish(),
		createdAt: text.nullish(),
		deletedAt: text.nullish(),
		email: text.nullish(),
		id: id,
		isAdmin: flag.nullish(),
		license: userLicenseReply.nullish(),
		name: text.nullish(),
		oauthId: id.nullish(),
		profileChangedAt: text.nullish(),
		profileImagePath: text.nullish(),
		quotaSizeInBytes: count.nullish(),
		quotaUsageInBytes: count.nullish(),
		shouldChangePassword: flag.nullish(),
		status: text.nullish(),
		storageLabel: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'adminUsers.get': z.looseObject({
		avatarColor: text.nullish(),
		clusterGroupId: id.nullish(),
		createdAt: text.nullish(),
		deletedAt: text.nullish(),
		email: text.nullish(),
		id: id,
		isAdmin: flag.nullish(),
		license: userLicenseReply.nullish(),
		name: text.nullish(),
		oauthId: id.nullish(),
		profileChangedAt: text.nullish(),
		profileImagePath: text.nullish(),
		quotaSizeInBytes: count.nullish(),
		quotaUsageInBytes: count.nullish(),
		shouldChangePassword: flag.nullish(),
		status: text.nullish(),
		storageLabel: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'adminUsers.update': z.looseObject({
		avatarColor: text.nullish(),
		clusterGroupId: id.nullish(),
		createdAt: text.nullish(),
		deletedAt: text.nullish(),
		email: text.nullish(),
		id: id,
		isAdmin: flag.nullish(),
		license: userLicenseReply.nullish(),
		name: text.nullish(),
		oauthId: id.nullish(),
		profileChangedAt: text.nullish(),
		profileImagePath: text.nullish(),
		quotaSizeInBytes: count.nullish(),
		quotaUsageInBytes: count.nullish(),
		shouldChangePassword: flag.nullish(),
		status: text.nullish(),
		storageLabel: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'adminUsers.delete': z.looseObject({
		avatarColor: text.nullish(),
		clusterGroupId: id.nullish(),
		createdAt: text.nullish(),
		deletedAt: text.nullish(),
		email: text.nullish(),
		id: id,
		isAdmin: flag.nullish(),
		license: userLicenseReply.nullish(),
		name: text.nullish(),
		oauthId: id.nullish(),
		profileChangedAt: text.nullish(),
		profileImagePath: text.nullish(),
		quotaSizeInBytes: count.nullish(),
		quotaUsageInBytes: count.nullish(),
		shouldChangePassword: flag.nullish(),
		status: text.nullish(),
		storageLabel: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'adminUsers.getCalendarHeatmap': z.looseObject({
		from: text.nullish(),
		series: z.array(
			z.looseObject({ count: count.nullish(), date: text.nullish() }),
		),
		to: text.nullish(),
		totalCount: count.nullish(),
	}),
	'adminUsers.getPreferences': userPreferencesResponseReply,
	'adminUsers.updatePreferences': userPreferencesResponseReply,
	'adminUsers.restore': z.looseObject({
		avatarColor: text.nullish(),
		clusterGroupId: id.nullish(),
		createdAt: text.nullish(),
		deletedAt: text.nullish(),
		email: text.nullish(),
		id: id,
		isAdmin: flag.nullish(),
		license: userLicenseReply.nullish(),
		name: text.nullish(),
		oauthId: id.nullish(),
		profileChangedAt: text.nullish(),
		profileImagePath: text.nullish(),
		quotaSizeInBytes: count.nullish(),
		quotaUsageInBytes: count.nullish(),
		shouldChangePassword: flag.nullish(),
		status: text.nullish(),
		storageLabel: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'adminUsers.listSessions': z.array(sessionResponseReply),
	'adminUsers.getStatistics': assetStatsResponseReply,
	'albums.list': z.array(albumResponseReply),
	'albums.create': z.looseObject({
		albumName: text.nullish(),
		albumThumbnailAssetId: id.nullish(),
		albumUsers: z.array(albumUserResponseReply).nullish(),
		assetCount: count.nullish(),
		contributorCounts: z.array(contributorCountResponseReply).nullish(),
		createdAt: text.nullish(),
		description: text.nullish(),
		endDate: text.nullish(),
		hasSharedLink: flag.nullish(),
		id: id,
		isActivityEnabled: flag.nullish(),
		isPinned: flag.nullish(),
		lastModifiedAssetTimestamp: text.nullish(),
		order: text.nullish(),
		shared: flag.nullish(),
		startDate: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'albums.addAssetsToMany': albumsAddAssetsResponseReply,
	'albums.getStatistics': albumStatisticsResponseReply,
	'albums.get': z.looseObject({
		albumName: text.nullish(),
		albumThumbnailAssetId: id.nullish(),
		albumUsers: z.array(albumUserResponseReply).nullish(),
		assetCount: count.nullish(),
		contributorCounts: z.array(contributorCountResponseReply).nullish(),
		createdAt: text.nullish(),
		description: text.nullish(),
		endDate: text.nullish(),
		hasSharedLink: flag.nullish(),
		id: id,
		isActivityEnabled: flag.nullish(),
		isPinned: flag.nullish(),
		lastModifiedAssetTimestamp: text.nullish(),
		order: text.nullish(),
		shared: flag.nullish(),
		startDate: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'albums.update': z.looseObject({
		albumName: text.nullish(),
		albumThumbnailAssetId: id.nullish(),
		albumUsers: z.array(albumUserResponseReply).nullish(),
		assetCount: count.nullish(),
		contributorCounts: z.array(contributorCountResponseReply).nullish(),
		createdAt: text.nullish(),
		description: text.nullish(),
		endDate: text.nullish(),
		hasSharedLink: flag.nullish(),
		id: id,
		isActivityEnabled: flag.nullish(),
		isPinned: flag.nullish(),
		lastModifiedAssetTimestamp: text.nullish(),
		order: text.nullish(),
		shared: flag.nullish(),
		startDate: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'albums.delete': z.null(),
	'albums.addAssets': z.array(bulkIdResponseReply),
	'albums.removeAssets': z.array(bulkIdResponseReply),
	'albums.listContributions': z.array(albumContributionResponseReply),
	'albums.listMapMarkers': z.array(mapMarkerResponseReply),
	'albums.updateUser': z.null(),
	'albums.removeUser': z.null(),
	'albums.addUsers': z.looseObject({
		albumName: text.nullish(),
		albumThumbnailAssetId: id.nullish(),
		albumUsers: z.array(albumUserResponseReply).nullish(),
		assetCount: count.nullish(),
		contributorCounts: z.array(contributorCountResponseReply).nullish(),
		createdAt: text.nullish(),
		description: text.nullish(),
		endDate: text.nullish(),
		hasSharedLink: flag.nullish(),
		id: id,
		isActivityEnabled: flag.nullish(),
		isPinned: flag.nullish(),
		lastModifiedAssetTimestamp: text.nullish(),
		order: text.nullish(),
		shared: flag.nullish(),
		startDate: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'apiKeys.list': z.array(apiKeyResponseReply),
	'apiKeys.create': z.looseObject({
		apiKey: apiKeyResponseReply.nullish(),
		createdAt: text.nullish(),
		id: id,
		name: text.nullish(),
		permissions: z.array(text).nullish(),
		secret: text,
		updatedAt: text.nullish(),
	}),
	'apiKeys.getCurrent': z.looseObject({
		createdAt: text.nullish(),
		id: id,
		name: text.nullish(),
		permissions: z.array(text).nullish(),
		updatedAt: text.nullish(),
	}),
	'apiKeys.get': z.looseObject({
		createdAt: text.nullish(),
		id: id,
		name: text.nullish(),
		permissions: z.array(text).nullish(),
		updatedAt: text.nullish(),
	}),
	'apiKeys.update': z.looseObject({
		createdAt: text.nullish(),
		id: id,
		name: text.nullish(),
		permissions: z.array(text).nullish(),
		updatedAt: text.nullish(),
	}),
	'apiKeys.delete': z.null(),
	'apiKeys.rotate': z.looseObject({
		apiKey: apiKeyResponseReply.nullish(),
		createdAt: text.nullish(),
		id: id,
		name: text.nullish(),
		permissions: z.array(text).nullish(),
		secret: text,
		updatedAt: text.nullish(),
	}),
	'assetFiles.list': z.array(assetFileResponseReply),
	'assetFiles.get': z.looseObject({
		createdAt: text.nullish(),
		id: id,
		isEdited: flag.nullish(),
		isProgressive: flag.nullish(),
		isTransparent: flag.nullish(),
		path: text.nullish(),
		type: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'assetFiles.delete': z.null(),
	'assetFiles.download': FileOutputSchema,
	'assets.upload': z.looseObject({ id: id, status: text.nullish() }),
	'assets.updateMany': z.null(),
	'assets.trash': z.null(),
	'assets.deletePermanently': z.null(),
	'assets.checkUploads': z.looseObject({
		results: z.array(assetBulkUploadCheckResultReply),
	}),
	'assets.copyDetails': z.null(),
	'assets.runJob': z.null(),
	'assets.setMetadataMany': z.array(assetMetadataBulkResponseReply),
	'assets.deleteMetadataMany': z.null(),
	'assets.getStatistics': assetStatsResponseReply,
	'assets.get': z.looseObject({
		checksum: text.nullish(),
		createdAt: text.nullish(),
		duplicateId: id.nullish(),
		duration: count.nullish(),
		exifInfo: exifResponseReply.nullish(),
		fileCreatedAt: text.nullish(),
		fileModifiedAt: text.nullish(),
		hasMetadata: flag.nullish(),
		height: count.nullish(),
		id: id,
		isArchived: flag.nullish(),
		isEdited: flag.nullish(),
		isFavorite: flag.nullish(),
		isOffline: flag.nullish(),
		isTrashed: flag.nullish(),
		libraryId: id.nullish(),
		livePhotoVideoId: id.nullish(),
		localDateTime: text.nullish(),
		originalFileName: text.nullish(),
		originalMimeType: text.nullish(),
		originalPath: text.nullish(),
		owner: userResponseReply.nullish(),
		ownerId: id.nullish(),
		people: z.array(personResponseReply).nullish(),
		stack: assetStackResponseReply.nullish(),
		tags: z.array(tagResponseReply).nullish(),
		thumbhash: text.nullish(),
		type: text.nullish(),
		updatedAt: text.nullish(),
		visibility: text.nullish(),
		width: count.nullish(),
	}),
	'assets.update': z.looseObject({
		checksum: text.nullish(),
		createdAt: text.nullish(),
		duplicateId: id.nullish(),
		duration: count.nullish(),
		exifInfo: exifResponseReply.nullish(),
		fileCreatedAt: text.nullish(),
		fileModifiedAt: text.nullish(),
		hasMetadata: flag.nullish(),
		height: count.nullish(),
		id: id,
		isArchived: flag.nullish(),
		isEdited: flag.nullish(),
		isFavorite: flag.nullish(),
		isOffline: flag.nullish(),
		isTrashed: flag.nullish(),
		libraryId: id.nullish(),
		livePhotoVideoId: id.nullish(),
		localDateTime: text.nullish(),
		originalFileName: text.nullish(),
		originalMimeType: text.nullish(),
		originalPath: text.nullish(),
		owner: userResponseReply.nullish(),
		ownerId: id.nullish(),
		people: z.array(personResponseReply).nullish(),
		stack: assetStackResponseReply.nullish(),
		tags: z.array(tagResponseReply).nullish(),
		thumbhash: text.nullish(),
		type: text.nullish(),
		updatedAt: text.nullish(),
		visibility: text.nullish(),
		width: count.nullish(),
	}),
	'assets.getEdits': z.looseObject({
		assetId: id.nullish(),
		edits: z.array(assetEditActionItemResponseReply),
	}),
	'assets.edit': z.looseObject({
		assetId: id.nullish(),
		edits: z.array(assetEditActionItemResponseReply),
	}),
	'assets.removeEdits': z.null(),
	'assets.listMetadata': z.array(assetMetadataResponseReply),
	'assets.setMetadata': z.array(assetMetadataResponseReply),
	'assets.getMetadata': assetMetadataResponseReply,
	'assets.deleteMetadata': z.null(),
	'assets.getText': z.array(assetOcrResponseReply),
	'assets.download': FileOutputSchema,
	'assets.getThumbnail': FileOutputSchema,
	'assets.getVideo': FileOutputSchema,
	'clusterGroups.listMyRequests': z.array(clusterGroupRequestResponseReply),
	'clusterGroups.deleteRequest': z.null(),
	'clusterGroups.accept': z.null(),
	'clusterGroups.leave': z.null(),
	'clusterGroups.regeneratePeople': z.null(),
	'clusterGroups.listRequests': z.array(clusterGroupRequestResponseReply),
	'clusterGroups.invite': z.looseObject({
		clusterGroupId: id.nullish(),
		createdAt: text.nullish(),
		id: id,
		userId: id.nullish(),
	}),
	'clusterGroups.listUsers': z.array(userResponseReply),
	'server.getSettings': userConfigReply,
	'downloads.createArchive': FileOutputSchema,
	'downloads.plan': z.looseObject({
		archives: z.array(downloadArchiveInfoReply),
		totalSize: count.nullish(),
	}),
	'duplicates.list': z.array(duplicateResponseReply),
	'duplicates.dismissMany': z.null(),
	'duplicates.resolve': z.array(bulkIdResponseReply),
	'duplicates.dismiss': z.null(),
	'faces.list': z.array(assetFaceResponseReply),
	'faces.create': z.null(),
	'faces.delete': z.null(),
	'jobs.run': z.null(),
	'libraries.list': z.array(libraryResponseReply),
	'libraries.create': z.looseObject({
		assetCount: count.nullish(),
		createdAt: text.nullish(),
		exclusionPatterns: z.array(text).nullish(),
		id: id,
		importPaths: z.array(text).nullish(),
		name: text.nullish(),
		ownerId: id.nullish(),
		refreshedAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'libraries.get': z.looseObject({
		assetCount: count.nullish(),
		createdAt: text.nullish(),
		exclusionPatterns: z.array(text).nullish(),
		id: id,
		importPaths: z.array(text).nullish(),
		name: text.nullish(),
		ownerId: id.nullish(),
		refreshedAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'libraries.update': z.looseObject({
		assetCount: count.nullish(),
		createdAt: text.nullish(),
		exclusionPatterns: z.array(text).nullish(),
		id: id,
		importPaths: z.array(text).nullish(),
		name: text.nullish(),
		ownerId: id.nullish(),
		refreshedAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'libraries.delete': z.null(),
	'libraries.scan': z.null(),
	'libraries.getStatistics': libraryStatsResponseReply,
	'libraries.validate': z.looseObject({
		importPaths: z.array(validateLibraryImportPathResponseReply),
	}),
	'map.listMarkers': z.array(mapMarkerResponseReply),
	'map.reverseGeocode': z.array(mapReverseGeocodeResponseReply),
	'memories.list': z.array(memoryResponseReply),
	'memories.create': z.looseObject({
		assets: z.array(assetResponseReply).nullish(),
		createdAt: text.nullish(),
		data: memoryDataReply.nullish(),
		deletedAt: text.nullish(),
		hideAt: text.nullish(),
		id: id,
		isSaved: flag.nullish(),
		memoryAt: text.nullish(),
		ownerId: id.nullish(),
		seenAt: text.nullish(),
		showAt: text.nullish(),
		type: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'memories.getStatistics': z.looseObject({ total: count }),
	'memories.get': z.looseObject({
		assets: z.array(assetResponseReply).nullish(),
		createdAt: text.nullish(),
		data: memoryDataReply.nullish(),
		deletedAt: text.nullish(),
		hideAt: text.nullish(),
		id: id,
		isSaved: flag.nullish(),
		memoryAt: text.nullish(),
		ownerId: id.nullish(),
		seenAt: text.nullish(),
		showAt: text.nullish(),
		type: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'memories.update': z.looseObject({
		assets: z.array(assetResponseReply).nullish(),
		createdAt: text.nullish(),
		data: memoryDataReply.nullish(),
		deletedAt: text.nullish(),
		hideAt: text.nullish(),
		id: id,
		isSaved: flag.nullish(),
		memoryAt: text.nullish(),
		ownerId: id.nullish(),
		seenAt: text.nullish(),
		showAt: text.nullish(),
		type: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'memories.delete': z.null(),
	'memories.addAssets': z.array(bulkIdResponseReply),
	'memories.removeAssets': z.array(bulkIdResponseReply),
	'notifications.list': z.array(notificationReply),
	'notifications.updateMany': z.null(),
	'notifications.deleteMany': z.null(),
	'notifications.listAppriseTags': z.looseObject({
		enabled: flag.nullish(),
		tags: z.array(text),
	}),
	'notifications.get': z.looseObject({
		createdAt: text.nullish(),
		data: map.nullish(),
		description: text.nullish(),
		id: id,
		level: text.nullish(),
		readAt: text.nullish(),
		title: text.nullish(),
		type: text.nullish(),
	}),
	'notifications.update': z.looseObject({
		createdAt: text.nullish(),
		data: map.nullish(),
		description: text.nullish(),
		id: id,
		level: text.nullish(),
		readAt: text.nullish(),
		title: text.nullish(),
		type: text.nullish(),
	}),
	'notifications.delete': z.null(),
	'partners.list': z.array(partnerResponseReply),
	'partners.create': z.looseObject({
		avatarColor: text.nullish(),
		email: text.nullish(),
		id: id,
		inTimeline: flag.nullish(),
		name: text.nullish(),
		profileChangedAt: text.nullish(),
		profileImagePath: text.nullish(),
	}),
	'partners.update': z.looseObject({
		avatarColor: text.nullish(),
		email: text.nullish(),
		id: id,
		inTimeline: flag.nullish(),
		name: text.nullish(),
		profileChangedAt: text.nullish(),
		profileImagePath: text.nullish(),
	}),
	'partners.remove': z.null(),
	'people.list': z.looseObject({
		hasNextPage: flag.nullish(),
		hidden: count.nullish(),
		people: z.array(personResponseReply),
		total: count.nullish(),
	}),
	'people.create': z.looseObject({
		birthDate: text.nullish(),
		color: text.nullish(),
		id: id,
		isFavorite: flag.nullish(),
		isHidden: flag.nullish(),
		name: text.nullish(),
		otherPeople: z.array(personOtherResponseReply).nullish(),
		sharedBy: z.array(peopleUserResponseReply).nullish(),
		sharedWith: z.array(peopleUserResponseReply).nullish(),
		thumbnailPath: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'people.updateMany': z.array(bulkIdResponseReply),
	'people.deleteMany': z.null(),
	'people.merge': z.array(bulkIdResponseReply),
	'people.listUsers': z.array(
		z.looseObject({
			personId: id.nullish(),
			role: text.nullish(),
			sharedBy: userResponseReply.nullish(),
			sharedById: id.nullish(),
			sharedWith: userResponseReply.nullish(),
			sharedWithId: id.nullish(),
		}),
	),
	'people.shareWithUsers': z.null(),
	'people.removeUsers': z.null(),
	'people.get': z.looseObject({
		birthDate: text.nullish(),
		color: text.nullish(),
		id: id,
		isFavorite: flag.nullish(),
		isHidden: flag.nullish(),
		name: text.nullish(),
		otherPeople: z.array(personOtherResponseReply).nullish(),
		sharedBy: z.array(peopleUserResponseReply).nullish(),
		sharedWith: z.array(peopleUserResponseReply).nullish(),
		thumbnailPath: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'people.update': z.looseObject({
		birthDate: text.nullish(),
		color: text.nullish(),
		id: id,
		isFavorite: flag.nullish(),
		isHidden: flag.nullish(),
		name: text.nullish(),
		otherPeople: z.array(personOtherResponseReply).nullish(),
		sharedBy: z.array(peopleUserResponseReply).nullish(),
		sharedWith: z.array(peopleUserResponseReply).nullish(),
		thumbnailPath: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'people.delete': z.null(),
	'people.reassignFaces': z.array(personResponseReply),
	'people.getStatistics': z.looseObject({ assets: count }),
	'people.getThumbnail': FileOutputSchema,
	'plugins.list': z.array(pluginResponseReply),
	'plugins.listMethods': z.array(pluginMethodResponseReply),
	'plugins.listTemplates': z.array(pluginTemplateResponseReply),
	'plugins.get': z.looseObject({
		author: text.nullish(),
		createdAt: text.nullish(),
		description: text.nullish(),
		id: id,
		methods: z.array(pluginMethodResponseReply).nullish(),
		name: text.nullish(),
		title: text.nullish(),
		updatedAt: text.nullish(),
		version: text.nullish(),
	}),
	'queues.list': z.array(queueResponseReply),
	'queues.get': queueResponseReply,
	'queues.update': queueResponseReply,
	'queues.listJobs': z.array(queueJobResponseReply),
	'queues.empty': z.null(),
	'search.listCities': z.array(assetResponseReply),
	'search.explore': z.array(searchExploreResponseReply),
	'search.metadata': z.looseObject({ assets: searchAssetResponseReply }),
	'search.people': z.array(personResponseReply),
	'search.places': z.array(placesResponseReply),
	'search.random': z.array(assetResponseReply),
	'search.smart': z.looseObject({ assets: searchAssetResponseReply }),
	'search.count': z.looseObject({ total: count }),
	'search.suggestions': z.array(text),
	'server.getAbout': serverAboutResponseReply,
	'server.listMediaTypes': z.looseObject({
		image: z.array(text),
		sidecar: z.array(text),
		video: z.array(text),
	}),
	'server.getStatistics': z.looseObject({
		photos: count.nullish(),
		usage: count.nullish(),
		usageByUser: z.array(usageByUserReply),
		usagePhotos: count.nullish(),
		usageVideos: count.nullish(),
		videos: count.nullish(),
	}),
	'server.getStorage': serverStorageResponseReply,
	'server.getVersion': serverVersionResponseReply,
	'server.checkVersion': versionCheckStateResponseReply,
	'server.listVersions': z.array(serverVersionHistoryResponseReply),
	'sessions.list': z.array(sessionResponseReply),
	'sessions.deleteAll': z.null(),
	'sessions.delete': z.null(),
	'sharedLinks.list': z.array(sharedLinkResponseReply),
	'sharedLinks.create': z.looseObject({
		album: albumResponseReply.nullish(),
		allowDownload: flag.nullish(),
		allowUpload: flag.nullish(),
		assets: z.array(assetResponseReply).nullish(),
		createdAt: text.nullish(),
		description: text.nullish(),
		expiresAt: text.nullish(),
		id: id,
		key: text.nullish(),
		password: text.nullish(),
		showMetadata: flag.nullish(),
		slug: text.nullish(),
		type: text.nullish(),
		userId: id.nullish(),
	}),
	'sharedLinks.get': z.looseObject({
		album: albumResponseReply.nullish(),
		allowDownload: flag.nullish(),
		allowUpload: flag.nullish(),
		assets: z.array(assetResponseReply).nullish(),
		createdAt: text.nullish(),
		description: text.nullish(),
		expiresAt: text.nullish(),
		id: id,
		key: text.nullish(),
		password: text.nullish(),
		showMetadata: flag.nullish(),
		slug: text.nullish(),
		type: text.nullish(),
		userId: id.nullish(),
	}),
	'sharedLinks.update': z.looseObject({
		album: albumResponseReply.nullish(),
		allowDownload: flag.nullish(),
		allowUpload: flag.nullish(),
		assets: z.array(assetResponseReply).nullish(),
		createdAt: text.nullish(),
		description: text.nullish(),
		expiresAt: text.nullish(),
		id: id,
		key: text.nullish(),
		password: text.nullish(),
		showMetadata: flag.nullish(),
		slug: text.nullish(),
		type: text.nullish(),
		userId: id.nullish(),
	}),
	'sharedLinks.delete': z.null(),
	'sharedLinks.addAssets': z.array(assetIdsResponseReply),
	'sharedLinks.removeAssets': z.array(assetIdsResponseReply),
	'stacks.list': z.array(stackResponseReply),
	'stacks.create': z.looseObject({
		assets: z.array(assetResponseReply).nullish(),
		id: id,
		primaryAssetId: id.nullish(),
	}),
	'stacks.deleteMany': z.null(),
	'stacks.get': z.looseObject({
		assets: z.array(assetResponseReply).nullish(),
		id: id,
		primaryAssetId: id.nullish(),
	}),
	'stacks.update': z.looseObject({
		assets: z.array(assetResponseReply).nullish(),
		id: id,
		primaryAssetId: id.nullish(),
	}),
	'stacks.delete': z.null(),
	'stacks.removeAsset': z.null(),
	'server.getGeocodingState': reverseGeocodingStateResponseReply,
	'tags.list': z.array(tagResponseReply),
	'tags.create': z.looseObject({
		color: text.nullish(),
		createdAt: text.nullish(),
		id: id,
		name: text.nullish(),
		parentId: id.nullish(),
		updatedAt: text.nullish(),
		value: text.nullish(),
	}),
	'tags.upsert': z.array(tagResponseReply),
	'tags.addAssetsToMany': z.looseObject({ count: count }),
	'tags.removeAssetsFromMany': z.looseObject({ count: count }),
	'tags.listForAssets': z.array(tagsForAssetsResponseReply),
	'tags.get': z.looseObject({
		color: text.nullish(),
		createdAt: text.nullish(),
		id: id,
		name: text.nullish(),
		parentId: id.nullish(),
		updatedAt: text.nullish(),
		value: text.nullish(),
	}),
	'tags.update': z.looseObject({
		color: text.nullish(),
		createdAt: text.nullish(),
		id: id,
		name: text.nullish(),
		parentId: id.nullish(),
		updatedAt: text.nullish(),
		value: text.nullish(),
	}),
	'tags.delete': z.null(),
	'tags.addAssets': z.array(bulkIdResponseReply),
	'tags.removeAssets': z.array(bulkIdResponseReply),
	'trash.empty': z.looseObject({ count: count }),
	'trash.restoreAll': z.looseObject({ count: count }),
	'trash.restoreAssets': z.looseObject({ count: count }),
	'users.list': z.array(userResponseReply),
	'users.getMe': z.looseObject({
		avatarColor: text.nullish(),
		clusterGroupId: id.nullish(),
		createdAt: text.nullish(),
		deletedAt: text.nullish(),
		email: text.nullish(),
		id: id,
		isAdmin: flag.nullish(),
		license: userLicenseReply.nullish(),
		name: text.nullish(),
		oauthId: id.nullish(),
		profileChangedAt: text.nullish(),
		profileImagePath: text.nullish(),
		quotaSizeInBytes: count.nullish(),
		quotaUsageInBytes: count.nullish(),
		shouldChangePassword: flag.nullish(),
		status: text.nullish(),
		storageLabel: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'users.updateMe': z.looseObject({
		avatarColor: text.nullish(),
		clusterGroupId: id.nullish(),
		createdAt: text.nullish(),
		deletedAt: text.nullish(),
		email: text.nullish(),
		id: id,
		isAdmin: flag.nullish(),
		license: userLicenseReply.nullish(),
		name: text.nullish(),
		oauthId: id.nullish(),
		profileChangedAt: text.nullish(),
		profileImagePath: text.nullish(),
		quotaSizeInBytes: count.nullish(),
		quotaUsageInBytes: count.nullish(),
		shouldChangePassword: flag.nullish(),
		status: text.nullish(),
		storageLabel: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'users.getCalendarHeatmap': z.looseObject({
		from: text.nullish(),
		series: z.array(
			z.looseObject({ count: count.nullish(), date: text.nullish() }),
		),
		to: text.nullish(),
		totalCount: count.nullish(),
	}),
	'users.getPreferences': userPreferencesResponseReply,
	'users.updatePreferences': userPreferencesResponseReply,
	'users.setProfileImage': createProfileImageResponseReply,
	'users.deleteProfileImage': z.null(),
	'users.get': z.looseObject({
		avatarColor: text.nullish(),
		email: text.nullish(),
		id: id,
		name: text.nullish(),
		profileChangedAt: text.nullish(),
		profileImagePath: text.nullish(),
	}),
	'users.getProfileImage': FileOutputSchema,
	'folders.listAssets': z.array(assetResponseReply),
	'folders.list': z.array(text),
	'workflows.list': z.array(workflowResponseReply),
	'workflows.create': z.looseObject({
		createdAt: text.nullish(),
		description: text.nullish(),
		enabled: flag.nullish(),
		id: id,
		logging: flag.nullish(),
		name: text.nullish(),
		steps: z.array(workflowStepReply).nullish(),
		trigger: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'workflows.listTriggers': z.array(workflowTriggerResponseReply),
	'workflows.get': z.looseObject({
		createdAt: text.nullish(),
		description: text.nullish(),
		enabled: flag.nullish(),
		id: id,
		logging: flag.nullish(),
		name: text.nullish(),
		steps: z.array(workflowStepReply).nullish(),
		trigger: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'workflows.update': z.looseObject({
		createdAt: text.nullish(),
		description: text.nullish(),
		enabled: flag.nullish(),
		id: id,
		logging: flag.nullish(),
		name: text.nullish(),
		steps: z.array(workflowStepReply).nullish(),
		trigger: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'workflows.delete': z.null(),
	'workflows.listLogs': z.array(workflowLogEntryReply),
	'workflows.getTemplate': z.looseObject({
		description: text.nullish(),
		name: text.nullish(),
		steps: z.array(workflowShareStepReply),
		trigger: text.nullish(),
	}),
	'faces.reassign': z.looseObject({
		birthDate: text.nullish(),
		color: text.nullish(),
		id: id,
		isFavorite: flag.nullish(),
		isHidden: flag.nullish(),
		name: text.nullish(),
		otherPeople: z.array(personOtherResponseReply).nullish(),
		sharedBy: z.array(peopleUserResponseReply).nullish(),
		sharedWith: z.array(peopleUserResponseReply).nullish(),
		thumbnailPath: text.nullish(),
		updatedAt: text.nullish(),
	}),
};
