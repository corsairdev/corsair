// Generated from AdobeFirefly's OpenAPI spec (https://raw.githubusercontent.com/AdobeDocs/ffs-firefly-api/756f0aa144b240e95da40017f17a99d199004f94/static/firefly-api.json,
// fetched 2026-12-12); adobefirefly-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type AdobeFireflyJsonValue =
	| null
	| boolean
	| number
	| string
	| AdobeFireflyJsonValue[]
	| { [key: string]: AdobeFireflyJsonValue | undefined };

export const ADOBEFIREFLY_OPERATION_IDS = [
	'images.adaptiveComposite',
	'images.expand',
	'images.fill',
	'images.generate',
	'images.generateComposite',
	'images.generateImage5',
	'images.generateSimilar',
	'images.preciseComposite',
	'images.upscale',
	'jobs.cancel',
	'jobs.get',
	'models.list',
	'storage.uploadImage',
	'videos.generate',
] as const;

export type AdobeFireflyOperationId =
	(typeof ADOBEFIREFLY_OPERATION_IDS)[number];

export type AdobeFireflyAdaptiveObjectInputInput = {
	/** Object image to be composited onto the background. */
	image: AdobeFireflyImageRefInput;
	/** Optional object mask. */
	mask?: AdobeFireflyImageRefInput;
};

/** An enumeration. */
export type AdobeFireflyAlignmentHorizontalInput = 'center' | 'left' | 'right';

/** An enumeration. */
export type AdobeFireflyAlignmentVerticalInput = 'center' | 'top' | 'bottom';

export type AdobeFireflyAspectRatioInput =
	| '1:1'
	| '4:3'
	| '3:4'
	| '16:9'
	| '9:16'
	| 'auto';

export type AdobeFireflyBackgroundInputInput = {
	/** Background image on which the object will be placed. */
	image: AdobeFireflyImageRefInput;
	/** Mask defining where the object should be placed on the background. */
	fillAreaMask: AdobeFireflyImageRefInput;
};

export type AdobeFireflyBaseInputImageV3Input = {
	/** Source image that Firefly expands, fills, uses to generate similar images, or upscales. */
	source: AdobeFireflyPublicBinaryInputV3Input;
};

export type AdobeFireflyBaseInputMaskV3Input = {
	/** Original mask image. */
	source?: AdobeFireflyPublicBinaryInputV3Input;
};

export type AdobeFireflyCameraMotionInput =
	| 'camera pan left'
	| 'camera pan right'
	| 'camera zoom in'
	| 'camera zoom out'
	| 'camera tilt up'
	| 'camera tilt down'
	| 'camera locked down'
	| 'camera handheld';

export type AdobeFireflyClinetoSizeInput = {
	/** The height of the output video. */
	height: number;
	/** The width of the output video. */
	width: number;
};

/** The content class of the image. */
export type AdobeFireflyContentClassV3Input = 'photo' | 'art';

export type AdobeFireflyFireflyModelIdInput = 'firefly_image';

export type AdobeFireflyImageConditionV3Input = {
	/** Details about the timeline placement of the image. */
	placement: AdobeFireflyPlacementStartInput;
	/** The source details of the image. */
	source: AdobeFireflyPublicBinaryInputV3Input;
};

export type AdobeFireflyImageRefInput = {
	source: AdobeFireflyImageSourceInput;
};

/** The image source. Exactly one of `url` or `uploadId` must be provided in the request. */
export type AdobeFireflyImageSourceInput = {
	/** If this object represents a file in our S3 temp storage system, the ID for that file. */
	uploadId?: string;
	/** Pre-signed URL of the image from a supported domain. [See Allowed storage domains](https://github.com/your-repo/your-project/blob/main/src/pages/getting-started/usage-notes/index.md#allowed-storage-domains) for the current list. */
	url?: string;
};

export type AdobeFireflyInputImageV3Input = {
	/** This is a deprecated property. Use <code>mask</code> instead. */
	mask?: AdobeFireflyPublicBinaryInputV3Input;
	/** Source image that Firefly expands, fills, or uses to generate similar images. */
	source: AdobeFireflyPublicBinaryInputV3Input;
};

export type AdobeFireflyInputImageVideoV3Input = {
	/** The details about the keyframe images used for the video generation. */
	conditions?: Array<AdobeFireflyImageConditionV3Input>;
};

export type AdobeFireflyInputMaskV3Input = {
	/** Invert mask is an optional boolen property, use <code>true</code> if you want take an image mask, invert it and apply it. */
	invert?: boolean;
	source: AdobeFireflyPublicBinaryInputV3Input;
};

/** Model-specific payload parameters for V3 generation workflows. */
export type AdobeFireflyModelSpecificPayloadV3Input = {
	/** The locale code (following RFC 5646 format, e.g., 'en-US') will be used to generate content that is more relevant for user's country and language. */
	localeCode?: string;
	/** Controls the prompt reasoning strategy used during image generation. When set to <code>quality</code>, the response includes a populated <code>altText</code> field with a generated description of the image. When set to <code>speed</code>, prompt reasoning is optimized for speed and the… */
	prompt_reasoner?: 'quality' | 'speed';
};

export type AdobeFireflyObjectInputInput = {
	/** Object image to be composited onto the background. */
	image: AdobeFireflyImageRefInput;
};

export type AdobeFireflyOutputSpecInput = {
	/** MIME type for the output image. */
	mediaType?: 'image/png' | 'image/jpeg' | 'image/webp' | 'image/jxl';
};

export type AdobeFireflyPlacementInput = {
	/** Specify horizontal and vertical alignment. Possible values for horizontal=(center|left|right) and for vertical=(center|top|bottom). */
	alignment?: AdobeFireflyPlacementAlignmentInput;
	/** Margin values in target size. */
	inset?: AdobeFireflyPlacementInsetInput;
};

export type AdobeFireflyPlacementAlignmentInput = {
	horizontal?: AdobeFireflyAlignmentHorizontalInput;
	vertical?: AdobeFireflyAlignmentVerticalInput;
};

export type AdobeFireflyPlacementInsetInput = {
	/** The space between bottom edge of the result image and bottom edge of the placed object image. */
	bottom?: number;
	/** The space between left edge of the result image and left edge of the placed object image. */
	left?: number;
	/** The space between right edge of the result image and right edge of the placed object image. */
	right?: number;
	/** The space between top edge of the result image and top edge of the placed object image. */
	top?: number;
};

export type AdobeFireflyPlacementStartInput = {
	/** The position of the image on the timeline for the generated video, 0 being the first frame and 1 being the last frame. */
	position: number;
};

export type AdobeFireflyPublicBinaryInputV3Input = {
	/** The `uploadId` from the storage API response. */
	uploadId?: string;
	/** The pre-signed URL of an uploaded file. Use a URL or an `uploadID` as the source for the image. Firefly only allows these listed domains in the request: <ul> <li><code>amazonaws.com</code></li> <li><code>windows.net</code></li> <li><code>dropboxusercontent.com</code></li>… */
	url?: string;
};

/** Source specification for a reference blob input asset. Input images must meet these requirements: file size must be 10 MB or less; image area must be between 512×512 and 2048×2048 pixels (inclusive); aspect ratio must be between 1:5 and 5:1 (inclusive). */
export type AdobeFireflyReferenceBlobSourceV3Input = {
	/** The ID of an asset previously uploaded to the Firefly Upload Image API. */
	uploadId?: string;
	/** URL of the reference image. */
	url?: string;
};

export type AdobeFireflyReferenceBlobUsageV3Input = 'general';

/** Reference blob for V3 API. Style Guide compliant: The <code>source</code> property specifies the input location, and other properties like <code>usage</code> are peers of <code>source</code>. */
export type AdobeFireflyReferenceBlobV3Input = {
	/** The source location of the reference image. */
	source: AdobeFireflyReferenceBlobSourceV3Input;
	/** The usage of the reference blob. Available options: 'general' for general reference. */
	usage?: AdobeFireflyReferenceBlobUsageV3Input;
};

export type AdobeFireflyShotAngleInput =
	| 'aerial shot'
	| 'eye_level shot'
	| 'high angle shot'
	| 'low angle shot'
	| 'top-down shot';

export type AdobeFireflyShotSizeInput =
	| 'close-up shot'
	| 'extreme close-up'
	| 'medium shot'
	| 'long shot'
	| 'extreme long shot';

export type AdobeFireflySizeInput = {
	height: number;
	width: number;
};

export type AdobeFireflyStructureImageReferenceV3Input = {
	source?: AdobeFireflyPublicBinaryInputV3Input;
};

export type AdobeFireflyStructureReferenceV3Input = {
	imageReference?: AdobeFireflyStructureImageReferenceV3Input;
	/** Control how strictly Firefly adheres to the reference image when it generates the image variations. 0 means no adherence. 100 means full adherence. */
	strength?: number;
};

export type AdobeFireflyStylesImageReferenceV3Input = {
	source?: AdobeFireflyPublicBinaryInputV3Input;
};

export type AdobeFireflyStylesV3Input = {
	imageReference?: AdobeFireflyStylesImageReferenceV3Input;
	/** The style presets. Specify an ID for a style of image to generate. */
	presets?: Array<string>;
	/** How strictly Firefly should adhere to the style you provide. 0 means no adherence. 100 means full adherence. */
	strength?: number;
};

/** Supported upscale factors. Output size equals input size multiplied by this factor. */
export type AdobeFireflyUpsampleFactorInput = 2 | 3 | 4 | 6;

export type AdobeFireflyVideoPromptStyleInput =
	| 'anime'
	| '3d'
	| 'fantasy'
	| 'cinematic'
	| 'claymation'
	| 'line art'
	| 'stop motion'
	| '2d'
	| 'vector art'
	| 'black and white';

export type AdobeFireflyVideoSettingsV3Input = {
	/** The camera motion control. */
	cameraMotion?: AdobeFireflyCameraMotionInput;
	/** The style of the generated video. */
	promptStyle?: AdobeFireflyVideoPromptStyleInput;
	/** The shot angle control. */
	shotAngle?: AdobeFireflyShotAngleInput;
	/** The shot size control. */
	shotSize?: AdobeFireflyShotSizeInput;
};

export type AdobeFireflyAsyncAcceptResponseV3 = {
	/** The URL to cancel the job. */
	cancelUrl?: string | null;
	/** The ID of the job. */
	jobId?: string | null;
	/** The URL to check the status of the job. */
	statusUrl?: string | null;
};

export type AdobeFireflyAsyncJobResponse = {
	/** Current status of the job. */
	status?: string | null;
	/** Job URN identifier. */
	jobId?: string | null;
	/** URL to poll for job status. */
	statusUrl?: string | null;
	/** URL to cancel the job. */
	cancelUrl?: string | null;
};

export type AdobeFireflyAsyncTaskLink = {
	href?: string | null;
};

/** Response type for async requests. */
export type AdobeFireflyAsyncTaskResponse = {
	links?: Record<string, AdobeFireflyAsyncTaskLink> | null;
	progress?: number | null;
};

export type AdobeFireflyBaseModel = {
	/** The name of the base model. */
	name?: string | null;
	/** The version of the base model. */
	version?: string | null;
};

/** Custom Model info. */
export type AdobeFireflyCustomModelFF3pInfo = {
	/** Custom Model version. */
	version?: string | null;
	/** Custom Model name. */
	assetName?: string | null;
	/** The storage amount used. */
	size?: number | null;
	/** An identifier for the specific version of the asset. */
	etag?: string | null;
	/** The training mode of the model. When this is 'subject', the 'conceptId' must be mentioned in the prompt. */
	trainingMode?: string | null;
	/** A unique identifier for the asset. */
	assetId?: string | null;
	/** The media type specific to the asset. */
	mediaType?: string | null;
	createdDate?: string | null;
	modifiedDate?: string | null;
	/** Status for the asset. The 'unpublished' value applies when an asset is published and then subsequently revoked. */
	publishedState?: string | null;
	/** The underlying GenAI model used to train the Custom Model. */
	baseModel?: AdobeFireflyBaseModel | null;
	/** Example string provided by the custom model's trainer. */
	samplePrompt?: string | null;
	/** The asset name provided by the user, mapped from the name of the training set library. */
	displayName?: string | null;
	/** When 'trainingMode' is 'subject', this string specifies the subject for the prompt. */
	conceptId?: string | null;
};

export type AdobeFireflyCustomModelsFF3pInfo = {
	/** List of custom models. */
	custom_models?: Array<AdobeFireflyCustomModelFF3pInfo> | null;
	_links?: AdobeFireflyLinks | null;
	/** Total number of results for the query. */
	total_count?: number | null;
};

/** A single output entry from the job. */
export type AdobeFireflyJobOutput = {
	/** Random seed used for generation. */
	seed?: number | null;
	/** The generated output image. */
	image?: AdobeFireflyPublicBinaryOutput | null;
};

/** Returned when the job is pending, running, failed, cancelled, cancel_pending, or timeout. */
export type AdobeFireflyJobPollPayload = {
	/** Current non-succeeded job status. */
	status?: string | null;
	/** The job ID. */
	jobId?: string | null;
	/** Error code present when status is failed, cancelled, cancel_pending, or timeout. */
	error_code?: string | null;
	/** Human-readable string describing the error or status. */
	message?: string | null;
};

/** Represents the job response, which may be either in progress or completed. */
export type AdobeFireflyJobResponse =
	| AdobeFireflyJobSucceededPayload
	| AdobeFireflyJobPollPayload;

/** Contains output data returned by a successfully completed job. */
export type AdobeFireflyJobResult = {
	/** List of generated outputs. */
	outputs?: Array<AdobeFireflyJobOutput> | null;
};

/** Returned when the job has completed successfully. */
export type AdobeFireflyJobSucceededPayload = {
	/** Indicates that the job has succeeded. */
	status?: string | null;
	/** The job ID. */
	jobId?: string | null;
	/** The result of the completed job. The schema depends on the async operation (for example generation, composite, or upscale). */
	result?:
		| (AdobeFireflyJobResult | AdobeFireflyPreciseUpsamplerResponse)
		| null;
};

/** Standard representation of a hypermedia link. */
export type AdobeFireflyLink = {
	/** Fully qualified URI or relative path for the link. */
	href?: string | null;
	/** Describes the relationship or function of the link (e.g. `next`, `page`, `self`). */
	rel?: string | null;
	/** Indicates whether or not the `href` supports URI template parameters. */
	templated?: boolean | null;
};

/** Collection of hypermedia links for pagination, navigation, etc. */
export type AdobeFireflyLinks = {
	page?: AdobeFireflyLink | null;
	next?: AdobeFireflyLink | null;
};

/** Upscale result. Each item in outputs is a storage reference for an upscaled image. */
export type AdobeFireflyPreciseUpsamplerResponse = {
	/** The list of upscaled images (storage items). */
	outputs?: Array<AdobeFireflyUpscaleBinaryOutput> | null;
	/** The version of the upscale feature. */
	version?: string | null;
};

/** Response for async upscale requests. Use links.result.href to poll for status and links.cancel.href to cancel. */
export type AdobeFireflyPreciseUpscaleAcceptResponseV3 = {
	/** Links to cancel and to fetch the job status or result. */
	links?: Record<string, AdobeFireflyPreciseUpscaleTaskLink> | null;
	/** Progress percentage when available (for example when polling status). */
	progress?: number | null;
};

export type AdobeFireflyPreciseUpscaleTaskLink = {
	/** URL for the cancel or result endpoint. */
	href?: string | null;
};

/** Represents binary output (e.g., image, mesh, etc.) with pre-signed URL or storage ID. */
export type AdobeFireflyPublicBinaryOutput = {
	/** Temporary pre-signed URL to access the output file. */
	url?: string | null;
};

/** Source image. */
export type AdobeFireflyStorageImage = {
	/** ID associated with the asset. The id will be valid for 7 days from the date of creation. */
	id?: string | null;
};

/** Storage response. */
export type AdobeFireflyStorageImageResponse = {
	/** Array of objects containing asset ID. */
	images?: Array<AdobeFireflyStorageImage> | null;
};

/** Reference to output binary (for example an upscaled image). Use id in subsequent API calls or the presigned URL to download. */
export type AdobeFireflyUpscaleBinaryOutput = {
	/** The internal ID for a storage item. */
	id?: string | null;
	/** URL to download the file. Expires in one hour. */
	presignedUrl?: string | null;
	/** Optional ID of the file in ACP. Must be an ACP File asset ID. */
	creativeCloudFileId?: string | null;
	/** Optional ID of the component in ACP. Must be an ACP Component asset ID. */
	creativeCloudComponentId?: string | null;
	/** Optional name for the item (for example for lookup in multipart responses). */
	name?: string | null;
};

export type AdobeFireflyOperationInputs = {
	'images.adaptiveComposite': {
		/** Background image and fill area mask. */
		background: AdobeFireflyBackgroundInputInput;
		/** Object image and optional mask. */
		object: AdobeFireflyAdaptiveObjectInputInput;
		/** Number of output variations to generate. */
		numVariations?: number;
		/** Array of seed image IDs. These reference images help ensure consistent image generation across multiple API calls. If specified alongside numVariations, the number of seeds must equal numVariations. Defaults: 1 variation → [333], 2 → [333, 222], 3 → [333, 222, 111]. */
		seeds?: Array<number>;
		/** Controls how much the object's colors and lighting are adjusted to match the background scene. */
		harmonization?: number;
		/** Controls shadow intensity in the composited result. Lower values reduce shadow. */
		shadowIntensity?: number;
		/** When true, preserves original background details within the masked area during compositing. */
		preserveBackground?: boolean;
		/** Output format specification. */
		output?: AdobeFireflyOutputSpecInput;
	};
	'images.expand': {
		/** The image to expand. Use a URL or an <code>uploadID</code> as the source for the image. Firefly only allows these listed domains for input URLs in the request: <ul> <li><code>amazonaws.com</code></li> <li><code>windows.net</code></li> <li><code>dropboxusercontent.com</code></li>… */
		image: AdobeFireflyInputImageV3Input;
		/** Mask image which will be used to expand the given image. */
		mask?: AdobeFireflyInputMaskV3Input;
		/** Generate this number of variations. <code>numVariations</code> defaults to the number of seed images, or to 1 if you do not specify seeds. */
		numVariations?: number;
		/** The position of the source image after Firefly resizes it. The value describes the horizontal and vertical placement and dimensions of the image in the output. Note you cannot use placement for source images when you also apply a mask image. */
		placement?: AdobeFireflyPlacementInput;
		/** An optional text prompt up to 1024 characters. The longer the prompt the better Firefly performs. */
		prompt?: string;
		/** Array of seed image IDs. These reference images help ensure consistent image generation across multiple API calls. For example, you can use the same seed to generate a similar image with different styles. If specified along with <code>numVariations</code>, the number of seeds must equal… */
		seeds?: Array<number>;
		/** The desired width and height for the final expanded image in pixels. The maximum size for the output images is 3999px by 3999px. */
		size?: AdobeFireflySizeInput;
	};
	'images.fill': {
		/** The image to expand. Use a URL or an <code>uploadID</code> as the source for the image. Firefly only allows these listed domains for input URLs in the request: <ul> <li><code>amazonaws.com</code></li> <li><code>windows.net</code></li> <li><code>dropboxusercontent.com</code></li>… */
		image: AdobeFireflyInputImageV3Input;
		/** Required. Selected areas of a background image that Firefly uses to fill the source image. */
		mask: AdobeFireflyInputMaskV3Input;
		/** An optional text prompt up to 1024 characters. Avoid these characteristics in the generated image. Not supported for Firefly Custom Models on Image Model 3 or Firefly Custom Models on Image Model 4. */
		negativePrompt?: string;
		/** Generate this number of variations. <code>numVariations</code> defaults to the number of seed images, or to 1 if you do not specify seeds. */
		numVariations?: number;
		/** An optional text prompt up to 1024 characters. The longer the prompt the better Firefly performs. */
		prompt?: string;
		/** A hyphen-separated string combining the ISO 639-1 language code and the ISO 3166-1 region, such as en-US. When a locale is set, the prompt will be biased to generate more relevant content for that region. The locale will be auto-detected if not specified based on your profile and the accepted… */
		promptBiasingLocaleCode?: string;
		/** Array of seed image IDs. These reference images help ensure consistent image generation across multiple API calls. For example, you can use the same seed to generate a similar image with different styles. If specified along with <code>numVariations</code>, the number of seeds must equal… */
		seeds?: Array<number>;
		/** The desired width and height for the final expanded image in pixels. The supported sizes for the output images are: <ul> <li>Square (1:1) - width 2048px, height 2048px </li> <li>Square (1:1) - width 1024px, height 1024px </li> <li>Landscape (4:3) - width 2304px, height 1792px </li> <li>Portrait… */
		size?: AdobeFireflySizeInput;
	};
	'images.generate': {
		/** Specify the Firefly model version to use for the image generation. When a custom model is used, a `customModelId` must also be passed in the request body. */
		modelVersion?:
			| 'image3'
			| 'image3_custom'
			| 'image4_standard'
			| 'image4_ultra'
			| 'image4_custom';
		/** Directs the style of a generated image to be photographic or like fine art. */
		contentClass?: AdobeFireflyContentClassV3Input;
		/** Include the specific custom model ID when a custom model type is designated in the `x-model-version` header parameter. */
		customModelId?: string;
		/** A negative prompt of things Firefly will try to avoid generating in the image. Not supported for Firefly Custom Models on Image Model 3 or Firefly Custom Models on Image Model 4. */
		negativePrompt?: string;
		/** The number of variations to generate. <code>numVariations</code> defaults to the number of seed images, or to 1 if you do not specify `seeds`. */
		numVariations?: number;
		/** A text prompt to support the generation of an image. The longer the prompt the better Firefly performs. */
		prompt: string;
		/** A hyphen-separated string combining the ISO 639-1 language code and the ISO 3166-1 region (like en-US). When a locale is set, the prompt will be biased to generate more relevant content for that region. If not specified, the locale will be auto-detected based on your profile and the accepted… */
		promptBiasingLocaleCode?: string;
		/** An array of seed image IDs. These reference images help ensure consistent image generation across multiple API calls. For example, use the same seed to generate a similar image in different styles. If specified along with <code>numVariations</code>, the number of seeds provided must equal… */
		seeds?: Array<number>;
		/** The desired width and height for the final image, in pixels. Supported sizes for the output images with `image3` are: <ul> <li>Square (1:1) - width 2048px, height 2048px </li> <li>Square (1:1) - width 1024px, height 1024px </li> <li>Landscape (4:3) - width 2304px, height 1792px </li>… */
		size?: AdobeFireflySizeInput;
		/** An object with the reference image details for structure. */
		structure?: AdobeFireflyStructureReferenceV3Input;
		/** An object with the reference image details for style. */
		style?: AdobeFireflyStylesV3Input;
		/** Only supported with the model version `image4_custom`. The `default` setting upscales generated images to 2k. The `low_creativity` setting refines the image generation by removing distortions, smoothing textures, and sometimes adding details (like freckles to faces in close-up). This setting is… */
		upsamplerType?: 'default' | 'low_creativity';
		/** Adjust the overall intensity of your photo's characteristics, such as contrast, shadow, and hue. This is not supported with the model version `image4_custom`. */
		visualIntensity?: number;
	};
	'images.generateComposite': {
		contentClass?: AdobeFireflyContentClassV3Input;
		/** The image to expand. Use a URL or an <code>uploadID</code> as the source for the image. Firefly only allows these listed domains for input URLs in the request: <ul> <li><code>amazonaws.com</code></li> <li><code>windows.net</code></li> <li><code>dropboxusercontent.com</code></li>… */
		image: AdobeFireflyInputImageV3Input;
		/** Selected areas of a background image that Firefly uses to fill the source image. */
		mask?: AdobeFireflyBaseInputMaskV3Input;
		/** Generate this number of variations. Defaults to the number of seed images, or to 1 if you do not specify seeds. */
		numVariations?: number;
		/** The position of the source image after Firefly adjusts it. The value describes the horizontal and vertical placement and dimensions of the image in the output. Note you cannot use placement for source images when you also apply a mask image. */
		placement?: AdobeFireflyPlacementInput;
		/** A text prompt up to 1024 characters. The longer the prompt the better Firefly performs. */
		prompt: string;
		/** Array of seed image IDs. These reference images help ensure consistent image generation across multiple API calls. If specified along with <code>numVariations</code>, the number of seeds must equal <code>numVariations</code>. */
		seeds?: Array<number>;
		/** The desired width and height for the final image in pixels. The supported sizes for the output images are: <ul> <li>Square (1:1) - width 2048px, height 2048px </li> <li>Square (1:1) - width 1024px, height 1024px </li> <li>Landscape (4:3) - width 2304px, height 1792px </li> <li>Portrait (3:4) -… */
		size?: AdobeFireflySizeInput;
		style?: AdobeFireflyStylesV3Input;
	};
	'images.generateImage5': {
		/** The model version to use for image generation. */
		modelVersion?: 'image5';
		/** The prompt used to generate the image. The longer the prompt, the better. */
		prompt: string;
		/** The aspect ratio of the requested generations. This controls the size of the generated image. When <code>referenceBlobs</code> is included in the request, this property should be omitted or set to <code>auto</code>. */
		aspectRatio?: AdobeFireflyAspectRatioInput;
		/** The resolution level. */
		resolutionLevel?: '1MP' | '2.4MP' | '4MP';
		/** The specific model to use for image generation. Available options: 'firefly_image' for Firefly Image model. */
		modelId?: AdobeFireflyFireflyModelIdInput;
		/** Additional model-specific parameters for controlling the generation process. */
		modelSpecificPayload?: AdobeFireflyModelSpecificPayloadV3Input;
		/** The number of image variations to generate. Greater than 1 is not supported. Only one image per variation is allowed. For multiple variations, send separate requests. */
		numVariations?: number;
		/** List of reference blobs that will be used as additional input for the generation process. Only one reference image is supported. When this array is not empty, <code>aspectRatio</code> must be omitted or set to <code>auto</code>. [Pre-signed URLs can be used from supported… */
		referenceBlobs?: Array<AdobeFireflyReferenceBlobV3Input>;
		/** The seed value to vary the image generation. Only one seed per variation is allowed. If specified alongside with numVariations, the number of seeds must be equal to numVariations. */
		seeds?: Array<number>;
	};
	'images.generateSimilar': {
		/** Specify the Firefly model version to use for the image generation. */
		modelVersion?: 'image3' | 'image4_standard' | 'image4_ultra';
		/** Firefly will create similar variations. Use a URL or an <code>uploadID</code> as the source for the image. Firefly only allows these listed domains: <ul> <li><code>amazonaws.com</code></li> <li><code>windows.net</code></li> <li><code>dropboxusercontent.com</code></li>… */
		image: AdobeFireflyBaseInputImageV3Input;
		/** Generate this number of variations. <code>numVariations</code> defaults to the number of seed images, or to 1 if you do not specify `seeds`. */
		numVariations?: number;
		/** Array of seed image IDs. These reference images help ensure consistent image generation across multiple API calls. If specified along with <code>numVariations</code>, the number of seeds must equal <code>numVariations</code>. */
		seeds?: Array<number>;
		/** The desired width and height for the final image in pixels. The supported sizes for the output images are: <ul> <li>Square (1:1) - width 2048px, height 2048px </li> <li>Square (1:1) - width 1024px, height 1024px </li> <li>Landscape (4:3) - width 2304px, height 1792px </li> <li>Portrait (3:4) -… */
		size?: AdobeFireflySizeInput;
	};
	'images.preciseComposite': {
		/** Background image and fill area mask specifying object placement. */
		background: AdobeFireflyBackgroundInputInput;
		/** Object image to be placed on the background. */
		object: AdobeFireflyObjectInputInput;
		/** Number of output variations to generate. */
		numVariations?: number;
		/** Random seeds for each variation. Count must match numVariations if both are provided. Defaults: 1 variation → [333], 2 → [333, 222], 3 → [333, 222, 111]. */
		seeds?: Array<number>;
		/** Controls blend between harmonized and original object appearance (0.0 = fully harmonized, 1.0 = original preserved). */
		blend?: number;
		/** Output format specification. */
		output?: AdobeFireflyOutputSpecInput;
	};
	'images.upscale': {
		/** Model version for the upscale operation. Only `precise_upsampler_v1` is supported. Passing `creative_upsampler_v1` will return a 422 validation error. */
		modelVersion?: 'precise_upsampler_v1';
		/** The input image for the upsampler (source uploadId or url). */
		image: AdobeFireflyBaseInputImageV3Input;
		/** The seed for each variation. Provide one seed per output (1–4 seeds). */
		seeds: Array<number>;
		/** The upscale factor (2, 3, 4, or 6). Output dimensions are input dimensions multiplied by this factor. */
		upscaleFactor?: AdobeFireflyUpsampleFactorInput;
	};
	'jobs.cancel': {
		/** The job ID or URN returned in async response links. */
		jobId: string;
	};
	'jobs.get': {
		/** The job ID or URN returned in async response links. */
		jobId: string;
		/** Return a generated file from the completed job. Used only in Corsair. */
		download?: boolean;
		/** Zero-based index of the generated asset to download. Used only in Corsair. */
		output_index?: number;
	};
	'models.list': {
		/** A unique request identifier defined by you. This is used by Adobe Support to trace the request in logs. This header is automatically generated by the server if not explicitly set. */
		requestId?: string;
		/** A sorting option for the response list. For a reverse sort, use `-` (e.g., `-modifiedDate`). Multi-vector sorting is not currently supported. */
		sortBy?:
			| 'assetName'
			| 'createdDate'
			| 'modifiedDate'
			| '-assetName'
			| '-createdDate'
			| '-modifiedDate';
		/** The first result to include in a paginated response. Required if a `limit` is specified. */
		start?: string;
		/** The number of custom models to return in a paginated response. */
		limit?: string;
		/** This filters custom models by published state. */
		publishedState?:
			| 'all'
			| 'ready'
			| 'published'
			| 'unpublished'
			| 'queued'
			| 'training'
			| 'failed'
			| 'cancelled';
	};
	'storage.uploadImage': {
		/** MIME type of the input image. */
		content_type?:
			| 'image/jpeg'
			| 'image/png'
			| 'image/webp'
			| 'image/tiff'
			| 'image/jxl';
		/** The PNG, JPEG, WEBP, TIFF, or JXL image to be stored (binary data). The maximum file size supported for uploading an image is 15MB. */
		file: FileInput;
	};
	'videos.generate': {
		/** Specify the Firefly model version to use for the video generation. */
		modelVersion?: 'video1_standard';
		/** The constant rate factor for encoding video. 0 indicates a lossless generation, with the highest quality and largest file size. 63 indicates the worst quality generation with the smallest file size. The suggested value range is 17-23. */
		bitRateFactor?: number;
		/** The details of the image used as a keyframe for the generated video. Provided images are used as a first frame or final frame to guide the video generation. */
		image?: AdobeFireflyInputImageVideoV3Input;
		/** The prompt used to generate the video. The longer the prompt, the better. */
		prompt?: string;
		/** The seed reference value. Currently only 1 seed is supported. */
		seeds?: Array<number>;
		/** The dimensions of the generated video. Consult the [supported aspect ratios in the usage notes](https://developer.adobe.com/firefly-services/docs/firefly-api/getting-started/usage-notes/#supported-aspect-ratios) for allowed values. */
		sizes?: Array<AdobeFireflyClinetoSizeInput>;
		/** The camera and shot control settings. */
		videoSettings?: AdobeFireflyVideoSettingsV3Input;
	};
};

type DocumentedOutputs = {
	'images.adaptiveComposite': AdobeFireflyAsyncJobResponse;
	'images.expand': AdobeFireflyAsyncAcceptResponseV3;
	'images.fill': AdobeFireflyAsyncAcceptResponseV3;
	'images.generate': AdobeFireflyAsyncAcceptResponseV3;
	'images.generateComposite': AdobeFireflyAsyncAcceptResponseV3;
	'images.generateImage5': AdobeFireflyAsyncTaskResponse;
	'images.generateSimilar': AdobeFireflyAsyncAcceptResponseV3;
	'images.preciseComposite': AdobeFireflyAsyncJobResponse;
	'images.upscale': AdobeFireflyPreciseUpscaleAcceptResponseV3;
	'jobs.cancel': {
		/** AdobeFirefly accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.get': AdobeFireflyJobResponse;
	'models.list': AdobeFireflyCustomModelsFF3pInfo;
	'storage.uploadImage': AdobeFireflyStorageImageResponse;
	'videos.generate': AdobeFireflyAsyncAcceptResponseV3;
};

export type AdobeFireflyOperationOutputs = {
	[Id in keyof DocumentedOutputs]:
		| DocumentedOutputs[Id]
		| (Id extends 'jobs.get' ? FileOutput : never)
		| { ok: true; status: number; response?: unknown };
};
