// Generated from Transloadit's OpenAPI spec (https://transloadit.com/openapi.json,
// fetched 2026-12-08); transloadit-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type TransloaditJsonValue =
	| null
	| boolean
	| number
	| string
	| TransloaditJsonValue[]
	| { [key: string]: TransloaditJsonValue | undefined };

export const TRANSLOADIT_OPERATION_IDS = [
	'assemblies.cancel',
	'assemblies.create',
	'assemblies.get',
	'assemblies.getStats',
	'assemblies.list',
	'assemblies.replace',
	'assemblies.replay',
	'assets.delete',
	'assets.deleteMany',
	'assets.get',
	'assets.list',
	'assets.move',
	'assets.moveMany',
	'auditLog.list',
	'authKeys.create',
	'authKeys.delete',
	'authKeys.getSecret',
	'authKeys.list',
	'authKeys.listScopes',
	'authKeys.update',
	'billing.getBill',
	'folders.list',
	'notifications.list',
	'notifications.replay',
	'queues.getPriorityStats',
	'queues.listPrioritySlots',
	'storage.move',
	'templateCredentials.create',
	'templateCredentials.delete',
	'templateCredentials.get',
	'templateCredentials.list',
	'templateCredentials.listTypes',
	'templateCredentials.update',
	'templates.create',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.listCronRuns',
	'templates.update',
] as const;

export type TransloaditOperationId = (typeof TRANSLOADIT_OPERATION_IDS)[number];

export type TransloaditExchangesApi2AssemblyStatsRequestWireParamsBearerInput =
	{
		/** Region to include, or `all` for every region. */
		region: string;
		/** Date and time at which the statistics window begins, at most 91 days ago. ISO 8601 is recommended; API2 also preserves date strings accepted by its existing parser. A longer lookback is rejected with the endpoint’s invalid-time error. */
		since: string;
		/** Template ID to include, or `all` for pre-aggregated totals across Templates. Omission, null, an empty string, or `no_template` includes Assemblies created without a Template. */
		template_id?: string | null;
	};

export type TransloaditExchangesApi2BulkDeleteDamAssetsRequestWireParamsBearerInput =
	{
		asset_ids: Array<string>;
	};

export type TransloaditExchangesApi2BulkMoveDamAssetsRequestWireParamsBearerInput =
	{
		asset_ids: Array<string>;
		/** Destination folder ID for all selected assets. Set to `null` to move them to the root. This field is required. */
		destination_folder_id: string | null;
	};

/** Selects the ImageMagick stack for metadata extraction in this Assembly. This does not select the processing stack for Robot Steps. Set `imagemagick_stack` on the relevant Robot Step to select its processing stack. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesImagemagickStackInput =
	string;

/** Controls the size of the payload sent in Assembly notifications. Notification replays reuse filters supplied in the original Assembly request; filters defined only in a Template are not preserved on replay. An empty array (default) sends the complete Assembly Status. Add `"without_params"` so… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesNotificationPayloadInput =
	Array<
		| 'without_params'
		| 'without_result_meta_data'
		| 'without_results'
		| 'without_upload_meta_data'
		| 'without_uploads'
	>;

/** Transloadit can send a Pingback to your server when the Assembly is completed. We’ll send the Assembly Status as a JSON string in the `transloadit` field of an `application/x-www-form-urlencoded` POST request to the URL supplied here. Use `notification_payload` to reduce the payload size (e.g.… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesNotifyUrlInput =
	| string
	| null;

/** Set this to true to minimize the initial Assembly-creation response. A successful response includes only ok and assembly_id; an error response retains error, http_code, message, reason and assembly_id when available. This is response minimization, not access control: anyone with the returned… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesQuietInput =
	boolean;

/** CORS response headers emitted by an Assembly. Set the CORS headers described below inside `response_headers.cors` or at the top level, for example `response_headers: { "cors": { "Access-Control-Allow-Origin": "https://example.com", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" } }`. Names… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesResponseHeadersInput =
	{
		cors?: {
			'Access-Control-Allow-Credentials'?: boolean;
			'Access-Control-Allow-Headers'?: string;
			'Access-Control-Allow-Methods'?: string;
			'Access-Control-Allow-Origin'?: string;
			'Access-Control-Allow-Private-Network'?: boolean;
			'Access-Control-Allow-Public-Network'?: boolean;
			'Access-Control-Expose-Headers'?: string;
			'Access-Control-Max-Age'?: number;
		};
	};

/** Contains Assembly Instructions. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0Input =
	{
		[key: string]:
			| {
					/** The stored asset's stable ID. Without `version_id`, imports its current version even after renaming or moving it. Cannot be combined with `path` or recursive folder imports. */
					asset_id?: TransloaditJsonValue;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The current file or folder location, for example `photos/cat.jpg`. Use either `path` or `asset_id`, not both. Renaming makes an old path stale; overwriting changes what it imports. */
					path: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Whether to import files from subfolders and sub-subfolders when `path` is a folder. By default only the folder's own files are imported. */
					recursive?: boolean | 'false' | 'true' | string;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					robot: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG10ad21c8d2d1d8d9Input;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** The exact retained version of `asset_id` to import. Requires `asset_id`; a missing or deleted version never falls back to the current version. */
					version_id?: TransloaditJsonValue;
			  }
			| {
					/** The stored asset's stable ID. Without `version_id`, imports its current version even after renaming or moving it. Cannot be combined with `path` or recursive folder imports. */
					asset_id: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The current file or folder location, for example `photos/cat.jpg`. Use either `path` or `asset_id`, not both. Renaming makes an old path stale; overwriting changes what it imports. */
					path?: TransloaditJsonValue;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Whether to import files from subfolders and sub-subfolders when `path` is a folder. By default only the folder's own files are imported. */
					recursive?: false | 'false' | string;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					robot: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG10ad21c8d2d1d8d9Input;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** The exact retained version of `asset_id` to import. Requires `asset_id`; a missing or deleted version never falls back to the current version. */
					version_id?: string;
			  }
			| {
					dedupe_images?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7378940e49e29759Input;
					extract?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1583026087dcff66Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					/** Output format for extracted embedded raster images. With `text_method: "docling"`, `auto` and `png` both return rendered PNG figure crops; `original` and `jpg` are unsupported. - `"auto"` and `"original"` preserve the embedded image format where possible. - `"png"` asks Poppler to decode images… */
					image_format?: 'auto' | 'png' | string;
					/** When enabled, the robot also keeps image mask files when Poppler exposes them as separate files. */
					include_image_masks?: false | string;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					keep_page_footers?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7043121b896eeab9Input;
					keep_page_headers?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1c05d49f040caecaInput;
					min_image_bytes?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa9a6760441ba2375Input;
					min_image_height?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe305e75a3589d40fInput;
					min_image_width?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc68807ff9f12f9dbInput;
					/** OCR provider to use when `text_method` is `"ocr"` or `"auto"`. Valid values are `"aws"` and `"gcp"`. */
					ocr_provider?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_range?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG802b146bcc829b64Input;
					/** Password used to unlock encrypted PDFs for native text extraction and embedded image extraction. The other text methods do not support encrypted PDFs. */
					password?: '' | string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					robot: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb7a81d65d7424c37Input;
					text_format?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1382b22da967d909Input;
					text_granularity?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4ebf115f34a41d6aInput;
					/** Controls how text is extracted. - `"native"` extracts selectable PDF text locally with Poppler. This is fast, but returns little or no text for scanned PDFs. - `"docling"` uses Transloadit’s self-hosted parser for layout, tables, figures, and OCR on scanned regions, including mixed… */
					text_method: 'docling';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					dedupe_images?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7378940e49e29759Input;
					extract?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1583026087dcff66Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					image_format?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb5c735966e32d2e8Input;
					include_image_masks?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGecd4972994253f81Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					keep_page_footers?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7043121b896eeab9Input;
					keep_page_headers?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1c05d49f040caecaInput;
					min_image_bytes?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa9a6760441ba2375Input;
					min_image_height?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe305e75a3589d40fInput;
					min_image_width?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc68807ff9f12f9dbInput;
					ocr_provider?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG21785cfd0af835f5Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_range?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG802b146bcc829b64Input;
					/** Password used to unlock encrypted PDFs for native text extraction and embedded image extraction. The other text methods do not support encrypted PDFs. */
					password?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					robot: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb7a81d65d7424c37Input;
					text_format?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1382b22da967d909Input;
					text_granularity?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4ebf115f34a41d6aInput;
					/** Controls how text is extracted. - `"native"` extracts selectable PDF text locally with Poppler. This is fast, but returns little or no text for scanned PDFs. - `"docling"` uses Transloadit’s self-hosted parser for layout, tables, figures, and OCR on scanned regions, including mixed… */
					text_method?: 'native' | string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					dedupe_images?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7378940e49e29759Input;
					/** Selects which assets to extract. Use `["text"]`, `["images"]`, or `["text", "images"]`. */
					extract: 'images' | string | Array<'images' | string>;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					image_format?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb5c735966e32d2e8Input;
					include_image_masks?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGecd4972994253f81Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					keep_page_footers?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7043121b896eeab9Input;
					keep_page_headers?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1c05d49f040caecaInput;
					min_image_bytes?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa9a6760441ba2375Input;
					min_image_height?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe305e75a3589d40fInput;
					min_image_width?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc68807ff9f12f9dbInput;
					ocr_provider?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG21785cfd0af835f5Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_range?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG802b146bcc829b64Input;
					/** Password used to unlock encrypted PDFs for native text extraction and embedded image extraction. The other text methods do not support encrypted PDFs. */
					password?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					robot: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb7a81d65d7424c37Input;
					text_format?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1382b22da967d909Input;
					text_granularity?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4ebf115f34a41d6aInput;
					text_method?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG686682c757123346Input;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					dedupe_images?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7378940e49e29759Input;
					extract?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1583026087dcff66Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					image_format?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb5c735966e32d2e8Input;
					include_image_masks?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGecd4972994253f81Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					keep_page_footers?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7043121b896eeab9Input;
					keep_page_headers?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1c05d49f040caecaInput;
					min_image_bytes?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa9a6760441ba2375Input;
					min_image_height?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe305e75a3589d40fInput;
					min_image_width?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc68807ff9f12f9dbInput;
					ocr_provider: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG21785cfd0af835f5Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Optional comma-separated page selection, such as `"1"`, `"1-3"`, or `"1,3-5"`. Page numbers start at 1. Ranges are clamped to the detected page count. At most 1,000 selected pages are allowed per job. This is supported for native extraction and the self-hosted Docling method. The AWS and GCP OCR… */
					page_range?: string;
					/** Password used to unlock encrypted PDFs for native text extraction and embedded image extraction. The other text methods do not support encrypted PDFs. */
					password?: '' | string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					robot: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb7a81d65d7424c37Input;
					/** Output format for extracted text. Plain text and JSON retain the existing extraction behavior. Markdown and HTML output are in beta and infer basic structure from native text positions and font sizes. With `text_method: "docling"`, all text formats use the self-hosted parser’s reading order and… */
					text_format?: 'html' | 'json' | 'md' | 'txt' | string;
					/** Controls text output grouping for native extraction and the self-hosted Docling method. - `"document"` creates one text result for the selected pages. - `"page"` creates one text result per selected page. Page granularity is supported with `text_method: "native"` or `text_method: "docling"`. */
					text_granularity?: 'document' | string;
					text_method?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG686682c757123346Input;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Whether the original file should be transcoded into a new format if there is an issue with the original file. */
					change_format_if_necessary?: string | (boolean | 'false' | 'true');
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** What should be done with the audio file. A value of `"extract"` means audio artwork will be extracted. A value of `"insert"` means the provided image will be inserted as audio artwork. */
					method?: string | 'extract' | 'insert';
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec0e42dafe4deb33Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This <dfn>Robot</dfn> extracts or inserts cover artwork in audio files. For extraction, it uses the image format embedded within the audio file — most often, this is JPEG. If you need the image in a different format, pipe the result into [🤖/image/resize](/docs/robots/image-resize/). For… */
					robot: '/audio/artwork';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** When concatenating at least two files, a positive value fades out the audio of each input and fades in every input after the first. There is no fade-in at the beginning of the output, but the fade-out is also applied to the last input. The value is a duration in seconds. For example, `0.5` means… */
					audio_fade_seconds?: string | number;
					bitrate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2de7e9f9c3743d60Input;
					/** When set to `true`, this parameter enables crossfading between concatenated audio files using FFmpeg's `acrossfade` filter. This creates a smooth transition where the end of one audio file overlaps and blends with the beginning of the next file. The `audio_fade_seconds` parameter controls the… */
					crossfade?: string | (boolean | 'false' | 'true');
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec0e42dafe4deb33Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3a7ce3f17ecb9520Input;
					/** This Robot can concatenate an almost infinite number of audio files. */
					robot: '/audio/concat';
					sample_rate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7d9a6eb511a9e23fInput;
					sort_by?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe3cb0b675a5829d9Input;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bitrate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2de7e9f9c3743d60Input;
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec0e42dafe4deb33Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3a7ce3f17ecb9520Input;
					/** Splits an audio file into multiple segments based on an array of from/to durations. Each segment produces a separate output file. This is useful for cutting an audio file into parts, for example to insert ads later via [🤖/audio/concat](/docs/robots/audio-concat/). For iPhone videos with spatial… */
					robot: '/audio/split';
					sample_rate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7d9a6eb511a9e23fInput;
					segments:
						| string
						| Array<TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG49ecd5004746e391Input>;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bitrate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2de7e9f9c3743d60Input;
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec0e42dafe4deb33Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3a7ce3f17ecb9520Input;
					/** ## iPhone spatial audio Videos recorded with iPhone spatial audio can contain a stereo AAC track alongside an Apple Positional Audio Codec (APAC) track. When unsupported audio is present, this <dfn>Robot</dfn> keeps one supported audio track by default. Spatial audio is not preserved or… */
					robot: '/audio/encode';
					sample_rate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7d9a6eb511a9e23fInput;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bitrate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2de7e9f9c3743d60Input;
					/** Target duration for the whole process in seconds. The <dfn>Robot</dfn> will loop the input audio file for as long as this target duration is not reached yet. */
					duration?: string | number;
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec0e42dafe4deb33Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/audio/loop';
					sample_rate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7d9a6eb511a9e23fInput;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bitrate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2de7e9f9c3743d60Input;
					/** Duration of the output file compared to the duration of all merged audio files. Can be `"first"` (duration of the first input file), `"shortest"` (duration of the shortest audio file) or `"longest"` for the duration of the longest input file. */
					duration?: string | 'first' | 'longest' | 'shortest';
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Specifies if any input files that do not match the target duration should be looped to match it. Useful for audio merging where your overlay file is typically much shorter than the main audio file. */
					loop?: string | (boolean | 'false' | 'true');
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec0e42dafe4deb33Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/audio/merge';
					sample_rate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7d9a6eb511a9e23fInput;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** Valid values are `"average"` and `"sum"` here. `"average"` means each input is scaled 1/n (n is the number of inputs) or `"sum"` which means each individual audio stays on the same volume, but since we merge tracks 'on top' of each other, this could result in very loud output. */
					volume?: string | 'average' | 'sum';
			  }
			| {
					/** Available when style is `"v1"`. Amplitude scale factor. */
					amplitude_scale?: string | number;
					/** Either a value of `0` or `1`, or `true`/`false`, corresponding to if you want to enable antialiasing to achieve smoother edges in the waveform graph or not. */
					antialiasing?:
						| string
						| (string | 0)
						| (string | 1)
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2453371ad7e37e07Input;
					/** Available when style is `"v1"`. Color for axis labels in "rrggbbaa" format. */
					axis_label_color?: string;
					/** The background color of the resulting image in the "rrggbbaa" format (red, green, blue, alpha), if the format `"image"` was selected. */
					background_color?: string;
					/** Available when style is `"v1"`. Gap between bars in pixels when waveform_style is "bars". */
					bar_gap?: string | number;
					/** Available when style is `"v1"`. Bar style when waveform_style is "bars". */
					bar_style?: string | 'rounded' | 'square';
					/** Available when style is `"v1"`. Width of bars in pixels when waveform_style is "bars". */
					bar_width?: string | number;
					/** Available when style is `"v1"`. Bit depth for waveform data. Can be 8 or 16. */
					bits?: string | (string | 8) | (string | 16);
					/** Available when style is `"v1"`. Border color in "rrggbbaa" format. */
					border_color?: string;
					/** The color used in the center of the gradient. The format is "rrggbbaa" (red, green, blue, alpha). */
					center_color?: string;
					/** Available when style is `"spectrogram"`. Color scheme for the spectrogram visualization. Defaults to `"viridis"`. */
					color_map?:
						| string
						| 'cividis'
						| 'cool'
						| 'fiery'
						| 'fire'
						| 'fruit'
						| 'gray'
						| 'green'
						| 'magma'
						| 'moreland'
						| 'nebulae'
						| 'plasma'
						| 'rainbow'
						| 'terrain'
						| 'viridis';
					/** Available when style is `"v1"`. Color scheme to use. Can be "audition" or "audacity". */
					colors?: string | 'audacity' | 'audition';
					/** Available when style is `"v1"`. PNG compression level: 0 (none) to 9 (best), or -1 (default). Only applicable when format is "image". */
					compression?: string | number;
					/** Available when style is `"v1"`. End time in seconds (0 means end of audio). */
					end?: string | number;
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** The format of the result file. Can be `"image"` or `"json"`. If `"image"` is supplied, a PNG image will be created, otherwise a JSON file. When `style` is `"spectrogram"`, only `"image"` is supported. */
					format?: string | 'image' | 'json';
					/** Available when style is `"spectrogram"`. Maximum frequency in Hz to display. Defaults to half the sample rate (Nyquist frequency). */
					frequency_max?: string | number;
					/** Available when style is `"spectrogram"`. Minimum frequency in Hz to display. Defaults to `0`. */
					frequency_min?: string | number;
					/** Available when style is `"spectrogram"`. Frequency scale for the spectrogram. `"linear"` shows frequencies evenly spaced, `"logarithmic"` emphasizes lower frequencies. Defaults to `"logarithmic"`. */
					frequency_scale?: string | 'linear' | 'logarithmic';
					/** Available when style is `"spectrogram"`. Linear gain factor for spectrogram intensity. Defaults to `1`. */
					gain?: string | number;
					/** The height of the resulting image if the format `"image"` was selected. */
					height?: string | number;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Available when style is `"spectrogram"`. Whether to include a legend showing the frequency and time scales. Defaults to `false`. */
					legend?: string | (boolean | 'false' | 'true');
					/** Available when style is `"v1"`. If set to `true`, renders waveform image without axis labels. */
					no_axis_labels?: string | (boolean | 'false' | 'true');
					/** Available when style is `"spectrogram"`. Orientation of the spectrogram. `"horizontal"` shows time on the x-axis (default), `"vertical"` shows time on the y-axis. */
					orientation?: string | 'horizontal' | 'vertical';
					/** The color used in the outer parts of the gradient. The format is "rrggbbaa" (red, green, blue, alpha). */
					outer_color?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Available when style is `"v1"`. Zoom level in pixels per second. This parameter cannot be used together with `zoom`. */
					pixels_per_second?: string | number;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** We recommend that you use an [🤖/audio/encode](/docs/robots/audio-encode/) <dfn>Step</dfn> prior to your waveform <dfn>Step</dfn> to convert audio files to MP3. This way it is guaranteed that [🤖/audio/waveform](/docs/robots/audio-waveform/) accepts your audio file and you can also down-sample… */
					robot: '/audio/waveform';
					/** Available when style is `"v1"`. If set to `true`, outputs multi-channel waveform data or image files, one per channel. */
					split_channels?: string | (boolean | 'false' | 'true');
					/** Available when style is `"v1"`. Start time in seconds. */
					start?: string | number;
					/** Waveform style version. - `"v0"`: Legacy waveform generation (default). - `"v1"`: Advanced waveform generation with additional parameters. - `"spectrogram"`: Spectrogram visualization showing frequency content over time. For backwards compatibility, numeric values `0` and `1` are also accepted… */
					style?: string | ('spectrogram' | 'v0' | 'v1' | 0 | 1 | '0' | '1');
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** Available when style is `"v1"`. Waveform style. Can be "normal" or "bars". */
					waveform_style?: string | 'bars' | 'normal';
					/** The width of the resulting image if the format `"image"` was selected. */
					width?: string | number;
					/** Available when style is `"v1"`. If set to `true`, renders waveform image with axis labels. */
					with_axis_labels?: string | (boolean | 'false' | 'true');
					/** Available when style is `"v1"`. Zoom level in samples per pixel. This parameter cannot be used together with `pixels_per_second`. */
					zoom?: string | number;
			  }
			| {
					account?: string;
					container?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf8af944713199b44Input;
					/** The pagination page size. */
					files_per_page?: string | number;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					next_page_token?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdfebb5b06b197f23Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The path in your container to the specific file or directory. If the path points to a file, only this file will be imported. For example: `images/avatar.jpg`. If it points to a directory, indicated by a trailing slash (`/`), then files directly inside this directory are imported. For example:… */
					path:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Setting this to `true` will enable importing files from subdirectories and sub-subdirectories (etc.) of the given path. By default, only files directly inside the given directory are imported. */
					recursive?: string | (boolean | 'false' | 'true');
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/azure/import';
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					account?: string;
					/** The cache control header with which to store the file. */
					cache_control?: string;
					container?: string;
					/** The content disposition with which to store the file. By default this will be guessed by Azure. */
					content_disposition?: string;
					/** The content encoding with which to store the file. By default this will be guessed by Azure. */
					content_encoding?: string;
					/** The content language with which to store the file. By default this will be guessed by Azure. */
					content_language?: string;
					/** The content type with which to store the file. By default this will be guessed by Azure. */
					content_type?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf8af944713199b44Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					/** A JavaScript object containing a list of metadata to be set for this file on Azure, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables). */
					metadata?: { [key: string]: string | (string | number | boolean) };
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ec59ddec3044dceInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/azure/store';
					/** Set this to a number to enable shared access signatures for your stored object. This reflects the number of seconds that the signature will be valid for once the object is stored. Enabling this will attach the shared access signature (SAS) to the result URL of your object. */
					sas_expires_in?: string | number;
					/** Set this to a combination of `r` (read), `w` (write) and `d` (delete) for your shared access signatures (SAS) permissions. */
					sas_permissions?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					app_key?: string;
					app_key_id?: string;
					bucket?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG61a7381d7cfe78aeInput;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The path in your bucket to the specific file or directory. If the path points to a file, only this file will be imported. For example: `images/avatar.jpg`. If it points to a directory, indicated by a trailing slash (`/`), then all files that are direct descendants of this directory will be… */
					path:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Setting this to `true` will enable importing files from subdirectories and sub-subdirectories (etc.) of the given path. Please use the pagination parameters `start_file_name` and `files_per_page` wisely here. */
					recursive?: string | (boolean | 'false' | 'true');
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/backblaze/import';
					/** The name of the last file from the previous paging call. This tells the <dfn>Robot</dfn> to ignore all files up to and including this file. */
					start_file_name?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					app_key?: string;
					app_key_id?: string;
					bucket?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG61a7381d7cfe78aeInput;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for this file in your Backblaze B2 Cloud Storage bucket, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables).… */
					headers?: { [key: string]: string };
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ec59ddec3044dceInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/backblaze/store';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb0a7ea0d1807fdbbInput;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The path in your Box to the specific file or directory. If the path points to a file, only this file will be imported. For example: `images/avatar.jpg`. If it points to a directory, indicated by a trailing slash (`/`), then all files that are descendants of this directory are recursively… */
					path:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/box/import';
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					create_sharing_link?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2fa90af27cabe36Input;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb0a7ea0d1807fdbbInput;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ec59ddec3044dceInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/box/store';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bucket?: string;
					/** The region where the bucket is located. */
					bucket_region?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG579b32c9659cec1eInput;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_number?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input;
					path: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG906d68b468db1797Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					recursive?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe757e4e8202c5271Input;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3a7ce3f17ecb9520Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/mega/import';
					secret?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The permissions used for this file. */
					acl?: string | 'private' | 'public-read';
					bucket?: string;
					/** The region where the bucket is located. */
					bucket_region?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG579b32c9659cec1eInput;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for this file in your MEGA S4 Object Storage bucket, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables). Object Metadata can be specified… */
					headers?: { [key: string]: string };
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbd7de8edaf9a5866Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** The URL to the result file will be returned in the <dfn>Assembly Status JSON</dfn>. */
					robot: '/mega/store';
					secret?: string;
					sign_urls_for?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ad339ad3190e29fInput;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					account_type?: string | 'uk' | 'us';
					container?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG06f98948c5cf525cInput;
					data_center?: string;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_number?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input;
					/** The path in your container to the specific file or directory. If the path points to a file, only this file will be imported. For example: `images/avatar.jpg`. If it points to a directory, indicated by a trailing slash (`/`), then all files that are direct descendants of this directory will be… */
					path:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Setting this to `true` will enable importing files from subdirectories and sub-subdirectories (etc.) of the given path. Please use the pagination parameters `page_number` and `files_per_page`wisely here. */
					recursive?: string | (boolean | 'false' | 'true');
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/cloudfiles/import';
					user?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					account_type?: string | 'uk' | 'us';
					container?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG06f98948c5cf525cInput;
					data_center?: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The path at which to store the file. This value can also contain [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables). */
					path?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/cloudfiles/store';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bucket?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4496791df5f3f82aInput;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_number?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input;
					path: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG906d68b468db1797Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					recursive?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe757e4e8202c5271Input;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/cloudflare/import';
					secret?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bucket?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4496791df5f3f82aInput;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for this file in your Cloudflare R2 bucket, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables). Object Metadata can be specified using… */
					headers?: { [key: string]: string };
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbd7de8edaf9a5866Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/cloudflare/store';
					secret?: string;
					/** The session token belonging to the temporary Cloudflare R2 access key ID and secret access key supplied for this upload. It can also be supplied inside Template Credentials. The credentials must remain valid through upload and signed HEAD verification; the Robot does not refresh them. */
					session_token?: string;
					sign_urls_for?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ad339ad3190e29fInput;
					/** The URL prefix used for accessing files from your Cloudflare R2 bucket. This is typically the custom public URL access host set up in your Cloudflare account. */
					url_prefix?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe2bce62cbc74644dInput;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_number?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input;
					/** The path in your bucket to the specific file or directory. If the path points to a file, only this file will be imported. For example: `images/avatar.jpg`. If it points to a directory, indicated by a trailing slash (`/`), then all files that are direct descendants of this directory will be… */
					path:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					recursive?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7855488313e98ad6Input;
					region?: string;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/digitalocean/import';
					secret?: string;
					space?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The permissions used for this file. */
					acl?: string | 'private' | 'public-read';
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe2bce62cbc74644dInput;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for this file on DigitalOcean Spaces, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables).… */
					headers?: { [key: string]: string };
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbd7de8edaf9a5866Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					region?: string;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/digitalocean/store';
					secret?: string;
					sign_urls_for?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ad339ad3190e29fInput;
					space?: string;
					/** The URL prefix used for the returned URL, such as `"https://my.cdn.com/some/path"`. */
					url_prefix?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/document/autorotate';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** The desired format for document conversion. */
					format:
						| string
						| 'ai'
						| 'csv'
						| 'doc'
						| 'docx'
						| 'eps'
						| 'gif'
						| 'html'
						| 'jpeg'
						| 'jpg'
						| 'latex'
						| 'md'
						| 'oda'
						| 'odd'
						| 'odt'
						| 'ott'
						| 'pdf'
						| 'png'
						| 'pot'
						| 'pps'
						| 'ppt'
						| 'pptx'
						| 'ppz'
						| 'ps'
						| 'rtf'
						| 'rtx'
						| 'srt'
						| 'svg'
						| 'text'
						| 'txt'
						| 'vtt'
						| 'xhtml'
						| 'xla'
						| 'xls'
						| 'xlsx'
						| 'xml';
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Markdown can be represented in several [variants](https://www.iana.org/assignments/markdown-variants/markdown-variants.xhtml), so when using this Robot to transform Markdown into HTML please specify which revision is being used. */
					markdown_format?: string | 'commonmark' | 'gfm';
					/** This parameter overhauls your Markdown files styling based on several canned presets. */
					markdown_theme?: string | 'bare' | 'github';
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Display PDF header and footer. Currently this parameter is only supported when converting from `html`. */
					pdf_display_header_footer?: string | (boolean | 'false' | 'true');
					/** HTML template for the PDF print footer. Should use the same format as the `pdf_header_template`. Currently this parameter is only supported when converting from `html`, and requires `pdf_display_header_footer` to be enabled. To change the formatting of the HTML element, the `font-size` must be… */
					pdf_footer_template?: string;
					/** PDF paper format. Values are case-insensitive. Currently this parameter is only supported when converting from `html`. */
					pdf_format?: string | string;
					/** HTML template for the PDF print header. Should be valid HTML markup with following classes used to inject printing values into them: - `date` formatted print date - `title` document title - `url` document location - `pageNumber` current page number - `totalPages` total pages in the document… */
					pdf_header_template?: string;
					/** PDF Paper margins, separated by `,` and with units. We support the following unit values: `px`, `in`, `cm`, `mm`. Currently this parameter is only supported when converting from `html`. */
					pdf_margin?: string;
					/** Print PDF background graphics. Currently this parameter is only supported when converting from `html`. */
					pdf_print_background?: string | (boolean | 'false' | 'true');
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** For HTML-to-PDF output, printing starts once sampled visible frames, their documents, and their fonts have stayed ready for 500 ms. After navigation, PDF readiness has a 30-second cap; a page that does not become ready fails conversion. Hidden frames do not extend the ready interval. Content… */
					robot: '/document/convert';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					/** An array of passwords for the input documents, in case they are encrypted. The order of passwords must match the order of the documents as they are passed to the /document/merge step. This can be achieved via our as-syntax using "document_1", "document_2", etc if provided. See the demos below.… */
					input_passwords?: string | Array<string>;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** If not empty, encrypts the output file and makes it accessible only by typing in this password. */
					output_password?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/document/merge';
					sort_by?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe3cb0b675a5829d9Input;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					format?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf5b09a3286d1c793Input;
					granularity?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc108555fbe785af8Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					provider?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7d3fa6e46bad1a01Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** With this <dfn>Robot</dfn>, you can detect and extract text from PDFs using optical character recognition (OCR). For example, you can use the results to obtain the content of invoices, legal documents or restaurant menus. You can also pass the text down to other <dfn>Robots</dfn> to filter… */
					robot: '/document/ocr';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The PDF version compatibility level. Lower versions have broader compatibility but fewer features. Higher versions support more advanced features but may not open in older PDF readers. - `1.4` - Acrobat 5 compatibility, most widely supported - `1.5` - Acrobat 6 compatibility - `1.6` - Acrobat 7… */
					compatibility?: string | '1.4' | '1.5' | '1.6' | '1.7' | '2.0';
					/** Whether to compress embedded fonts. When enabled, fonts are compressed to reduce file size. */
					compress_fonts?: string | (boolean | 'false' | 'true');
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					/** Target DPI (dots per inch) for embedded images. When specified, this overrides the DPI setting from the preset. Higher DPI values result in better image quality but larger file sizes. Lower values produce smaller files but may result in pixelated images when printed. Common values: - 72 - Screen… */
					image_dpi?: string | number;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Whether to linearize (optimize for Fast Web View) the output PDF. Linearized PDFs can begin displaying in a browser before they are fully downloaded, improving the user experience for web delivery. */
					linearize?: string | (boolean | 'false' | 'true');
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The quality preset to use for optimization. Each preset provides a different balance between file size and quality: - `screen` - Lowest quality, smallest file size. Best for screen viewing only. Images are downsampled to 72 DPI. - `ebook` - Good balance of quality and size. Suitable for most… */
					preset?: string | 'ebook' | 'prepress' | 'printer' | 'screen';
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Whether to strip document metadata (title, author, keywords, etc.) from the PDF. This can provide a small reduction in file size and may be useful for privacy. */
					remove_metadata?: string | (boolean | 'false' | 'true');
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This Robot reduces PDF file sizes. It recompresses images, subsets fonts, and applies various optimizations to reduce file size while maintaining acceptable quality. ## Quality Presets The Robot supports four quality presets that control the trade-off between file size and quality: | Preset |… */
					robot: '/document/optimize';
					/** Whether to subset embedded fonts, keeping only the glyphs that are actually used in the document. This can significantly reduce file size for documents that only use a small portion of a font's character set. */
					subset_fonts?: string | (boolean | 'false' | 'true');
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This <dfn>Robot</dfn> accepts any file, and will read the file using UTF-8 encoding. The result is outputted to `file.meta.content` to be accessed in later <dfn>Steps</dfn>. The <dfn>Robot</dfn> currently only accepts files under 500KB. */
					robot: '/file/read';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The pages to select from the input PDF. Each entry can be a single page number (e.g. `5`) or a range (e.g. `5-10`). Page numbers start at 1. Accepts a positive integer, a comma-separated string, or an array of page numbers and range strings. For example, `"1-3,5,7-9"` selects multiple inclusive… */
					pages?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG78318d4e31d5a16fInput
						| (
								| string
								| Array<TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG78318d4e31d5a16fInput>
						  );
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** By default, this Robot returns one PDF containing the selected pages and keeps the input file name. If `pages` is omitted, that PDF contains every page. Set `split: true` to return separate PDFs. Without `pages`, each page becomes its own PDF. With `pages`, each entry becomes one PDF: `pages:… */
					robot: '/document/split';
					/** Return one PDF per `pages` entry, or one PDF per page when `pages` is omitted. File names include a page or range suffix, such as `document_page_1.pdf` or `document_pages_2-3.pdf`. Split selections and output PDFs are subject to the service’s per-Job file limit. By default, returns one PDF… */
					split?: string | (boolean | 'false' | 'true');
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Change how the alpha channel of the resulting image should work. Valid values are `"Set"` to enable transparency and `"Remove"` to remove transparency. For a list of all valid values please check the ImageMagick documentation [here](http://www.imagemagick.org/script/command-line-options.php#alpha). */
					alpha?: string | 'Remove' | 'Set';
					/** Controls whether or not antialiasing is used to remove jagged edges from text or images in a document. */
					antialiasing?: string | (boolean | 'false' | 'true');
					/** Either the hexadecimal code or [name](https://www.imagemagick.org/script/color.php#color_names) of the color used to fill the background (only used for the pad resize strategy). By default, the background of transparent images is changed to white. For details about how to preserve transparency… */
					background?: string;
					/** Sets the image colorspace. For details about the available values, see the [ImageMagick documentation](https://www.imagemagick.org/script/command-line-options.php#colorspace). Please note that if you were using `"RGB"`, we recommend using `"sRGB"`. ImageMagick might try to find the most… */
					colorspace?:
						| string
						| 'CMY'
						| 'CMYK'
						| 'Gray'
						| 'HCL'
						| 'HCLp'
						| 'HSB'
						| 'HSI'
						| 'HSL'
						| 'HSV'
						| 'HWB'
						| 'Jzazbz'
						| 'LCHab'
						| 'LCHuv'
						| 'LMS'
						| 'Lab'
						| 'Log'
						| 'Luv'
						| 'OHTA'
						| 'OkLCH'
						| 'OkLab'
						| 'RGB'
						| 'Rec601YCbCr'
						| 'Rec709YCbCr'
						| 'Transparent'
						| 'Undefined'
						| 'XYZ'
						| 'YCC'
						| 'YCbCr'
						| 'YDbDr'
						| 'YIQ'
						| 'YPbPr'
						| 'YUV'
						| 'sRGB'
						| 'scRGB'
						| 'xyY';
					/** If your output format is `"gif"` then this parameter sets the number of 100th seconds to pass before the next frame is shown in the animation. Set this to `100` for example to allow 1 second to pass between the frames of the animated gif. If your output format is not `"gif"`, then this parameter… */
					delay?: string | number;
					/** While in-memory quality and file format depth specifies the color resolution, the density of an image is the spatial (space) resolution of the image. That is the density (in pixels per inch) of an image and defines how far apart (or how big) the individual pixels are. It defines the size of the… */
					density?: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** The format of the extracted image(s). If you specify the value `"gif"`, then an animated gif cycling through all pages is created. Please check out [this demo](/demos/document-processing/convert-all-pages-of-a-document-into-an-animated-gif/) to learn more about this. */
					format?: string | 'gif' | 'jpeg' | 'jpg' | 'png';
					/** Height of the new image, in pixels. If not specified, will default to the height of the input image */
					height?: string | number;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					imagemagick_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a053b5eec41dfb8Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The PDF page that you want to convert to an image. By default the value is `null` which means that all pages will be converted into images. */
					page?: (string | number) | null;
					/** A page range to extract, in the format `"start-end"` (e.g., `"1-20"`). Extraction starts from the first page in the range and proceeds sequentially, stopping gracefully when a page does not exist. This is useful for PDFs where the total page count cannot be determined. The start must be at least… */
					page_range?: string | null;
					/** Some PDF documents lie about their dimensions. For instance they'll say they are landscape, but when opened in decent Desktop readers, it's really in portrait mode. This can happen if the document has a cropbox defined. When this option is enabled (by default), the cropbox is leading in… */
					pdf_use_cropbox?: string | (boolean | 'false' | 'true');
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** One of the [available resize strategies](/docs/topics/resize-strategies/). */
					resize_strategy?:
						| string
						| 'crop'
						| 'fillcrop'
						| 'fit'
						| 'min_fit'
						| 'pad'
						| 'stretch';
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** ## Things to keep in mind - If you convert a multi-page PDF file into several images, all result images will be sorted with the first image being the thumbnail of the first document page, etc. - You can also check the `meta.thumb_index` key of each result image to find out which page it… */
					robot: '/document/thumbs';
					/** Selects the PDF rendering stack. Defaults to Ghostscript. Use `"pdfium"` for page-specific or single-page high-DPI PDF rasterization when Ghostscript is too slow or exhausts scratch space, for example with high-resolution CAD, blueprint, or layered real-estate PDFs. This stack uses PDFium via… */
					stack?: string | 'ghostscript' | 'pdfium' | 'vips';
					/** This determines if additional whitespace around the PDF should first be trimmed away before it is converted to an image. If you set this to `true` only the real PDF page contents will be shown in the image. If you need to reflect the PDF's dimensions in your image, it is generally a good idea to… */
					trim_whitespace?: string | (boolean | 'false' | 'true');
					/** Enables high-performance mode for faster document processing. When enabled, Turbo Mode provides two key optimizations: 1. **Parallel page extraction**: For documents with more than 5 pages, multiple processes run in parallel to extract pages simultaneously. The number of parallel processes… */
					turbo?: string | (boolean | 'false' | 'true');
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** Width of the new image, in pixels. If not specified, will default to the width of the input image */
					width?: string | number;
			  }
			| {
					/** The watermark color as a six-digit hexadecimal RGB value. */
					color?: string;
					/** The embedded font used for the watermark. */
					font?: string | 'DejaVu Sans Mono' | 'DejaVu Sans' | 'DejaVu Serif';
					/** The maximum font size in PDF points. Text is reduced to fit within the page margins. */
					font_size?: string | number;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** The inset from the visible page edges, in PDF points, used to position and fit the watermark before applying x_offset and y_offset. */
					margin?: string | number;
					/** The watermark opacity, from 0 (fully transparent) to 1 (fully opaque). */
					opacity?: string | number;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The position within the visible page, accounting for page rotation and cropping. */
					position?:
						| string
						| 'bottom'
						| 'bottom-left'
						| 'bottom-right'
						| 'center'
						| 'left'
						| 'right'
						| 'top'
						| 'top-left'
						| 'top-right';
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Adds text to every page of an existing PDF while retaining the original page content as PDF content. Existing selectable text remains selectable. Page sizes, crop boxes, and page rotation are retained. Text is embedded into the page content. This provides a visible watermark, not copy protection… */
					robot: '/document/watermark';
					/** The counterclockwise rotation of the text in degrees, relative to the visible page. */
					rotation?: string | number;
					/** The text to place on every page. Use Assembly Variables such as `${fields.watermark}` to personalize each request. Newlines create multiple lines of text. Characters must be available in the selected font; unsupported characters return an error. */
					text: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** Horizontal offset from `position`, in PDF points (72 points = 1 inch). Positive values move right, except for right-aligned positions, where they move left. Negative values reverse that direction. Offsets follow the visible page axes, independent of the text rotation. */
					x_offset?: string | number;
					/** Vertical offset from `position`, in PDF points (72 points = 1 inch). Positive values move down, except for bottom-aligned positions, where they move up. Negative values reverse that direction. Offsets follow the visible page axes, independent of the text rotation. */
					y_offset?: string | number;
			  }
			| {
					/** The Dropbox OAuth access token. We recommend using <dfn>Template Credentials</dfn> via `credentials`, but you can use this parameter for dynamic Dropbox credentials. */
					access_token?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa858cea9b4ef2948Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The path in your Dropbox to the specific file or directory. If the path points to a file, only this file will be imported. For example: `images/avatar.jpg`. If it points to a directory, indicated by a trailing slash (`/`), then all files that are descendants of this directory are recursively… */
					path:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** The Dropbox OAuth refresh token. This is optional and can be used together with `access_token` for dynamic Dropbox credentials. */
					refresh_token?: string;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/dropbox/import';
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					create_sharing_link?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2fa90af27cabe36Input;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa858cea9b4ef2948Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ec59ddec3044dceInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/dropbox/store';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** When you want Transloadit to tranform files on the fly, this <dfn>Robot</dfn> can cache and deliver the results close to your end-user, saving on latency and encoding volume. The use of this <dfn>Robot</dfn> is implicit when you use the <code>edgly.net</code> domain. */
					robot: '/edgly/deliver';
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The name of the archive file to be created (without the file extension). */
					archive_name?: string;
					/** Determines how fiercely to try to compress the archive. `-0` is compressionless, which is suitable for media that is already compressed. `-1` is fastest with lowest compression. `-9` is slowest with the highest compression. If you are using `-0` in combination with the `tar` format with `gzip`… */
					compression_level?: string | number;
					/** Determines if the result archive should contain all files in one directory (value for this is `"simple"`) or in subfolders according to the explanation below (value for this is `"advanced"`). The `"relative-path"` option preserves the relative directory structure of the input files. Files with… */
					file_layout?: string | 'advanced' | 'relative-path' | 'simple';
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** The format of the archive to be created. Supported values are `"tar"` and `"zip"`. Note that `"tar"` without setting `gzip` to `true` results in an archive that's not compressed in any way. */
					format?: string | 'tar' | 'zip';
					/** Determines if the result archive should also be gzipped. Gzip compression is only applied if you use the `"tar"` format. */
					gzip?: string | (boolean | 'false' | 'true');
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** This allows you to encrypt all archive contents with a password and thereby protect it against unauthorized use. To unzip the archive, the user will need to provide the password in a text input field prompt. This parameter has no effect if the format parameter is anything other than `"zip"`. */
					password?: string | null;
					/** The path at which each file is to be placed inside the archive. This may include any available [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables). Variables are evaluated per file, allowing templates like `"${file.meta.archive_directory}/${file.name}"` to preserve the… */
					path?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/file/compress';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** Ignore errors during specific phases of processing. Setting this to `["meta"]` will cause the Robot to ignore errors during metadata extraction. Setting this to `["execute"]` will cause the Robot to ignore errors during the main execution phase. Setting this to `true` is equivalent to `["meta",… */
					ignore_errors?: string | (boolean | Array<'execute' | 'meta'>);
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The password to use for decrypting password-protected archives. Supports encrypted ZIP (ZipCrypto and AES), RAR (encrypted), and 7z (AES-256 encrypted) archives. For security, this value should be passed via Template Variables (`${fields.archive_password}`) or Template Credentials rather than… */
					password?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This Robot supports the following archive formats: - ZIP archives (with uncompressed or "deflate"-compressed entries, including password-protected) - 7-Zip archives (including AES-256 encrypted) - RAR archives (including encrypted) - GNU tar format (including GNU long filenames, long link names,… */
					robot: '/file/decompress';
					/** Enables Turbo Mode for `/file/decompress`. This setting defaults to `true`. Set it to `false` to disable Turbo Mode. When enabled, extracted files are emitted as soon as they are available, which can speed up downstream processing for large archives. Turbo Mode also changes usage accounting:… */
					turbo?: string | (boolean | 'false' | 'true');
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Files that match at least one requirement will be accepted, or declined otherwise. If the value is `null`, all files will be accepted. If the array is empty, no files will be accepted. Omit this parameter or set it to `null` when you want the Step to pass every file through. Examples:… */
					accepts?:
						| (
								| string
								| string
								| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG150ae233a307503aInput
						  )
						| null;
					/** Specifies the condition type according to which the members of the `accepts` or `declines` arrays should be evaluated. Can be `"or"` or `"and"`. */
					condition_type?: string | 'and' | 'or';
					/** Files that match at least one requirement will be declined, or accepted otherwise. If the value is `null` or an empty array, no files will be declined. Examples: `[["${file.size}", ">", "1024"]]` `[["${file.size}", ">", "20mb"]]` For numeric comparisons (`<`, `>`, `<=`, `>=`), human-readable… */
					declines?:
						| (
								| string
								| string
								| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG150ae233a307503aInput
						  )
						| null;
					error_msg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4943d4208161ae82Input;
					error_on_decline?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2544cd5ab8948ed4Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Think of this <dfn>Robot</dfn> as an `if/else` condition for building advanced file conversion workflows. With it, you can filter and direct certain uploaded files depending on their metadata. The <dfn>Robot</dfn> has two modes of operation: - Constructing conditions out of arrays with 3 members… */
					robot: '/file/filter';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The hashing algorithm to use. The file hash is exported as `file.meta.hash`. */
					algorithm?:
						| string
						| 'b2'
						| 'md5'
						| 'sha1'
						| 'sha224'
						| 'sha256'
						| 'sha384'
						| 'sha512';
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Specifies which portion of the file to hash. This is useful for fast fingerprinting of large files. - `"full"` (default): Hash the entire file. - `"first"`: Hash only the first N bytes (specified by `partial_size`). - `"last"`: Hash only the last N bytes (specified by `partial_size`). -… */
					partial?: string | 'both' | 'first' | 'full' | 'last';
					/** The number of bytes to hash when using partial hashing. Defaults to `1048576` (1 MB). This parameter is only used when `partial` is set to `"first"`, `"last"`, or `"both"`. */
					partial_size?: string | number;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This <dfn>Robot</dfn> allows you to hash any file as part of the <dfn>Assembly</dfn> execution process. This can be useful for verifying the integrity of a file for example. */
					robot: '/file/hash';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The color used in the center of the artwork's gradient. */
					artwork_center_color?: string;
					/** The color used in the outer parts of the artwork's gradient. */
					artwork_outer_color?: string;
					/** The hexadecimal code of the color used to fill the background (only used for the pad resize strategy). The format is `#rrggbb[aa]` (red, green, blue, alpha). Use `#00000000` for a transparent padding. */
					background?: string;
					/** The duration in seconds of the generated video clip. Only used if the `clip` strategy for video files is applied. Be aware that a longer clip duration also results in a larger file size, which might be undesirable for previews. */
					clip_duration?: string | number;
					/** The animated image format for the generated video clip. Only used if the `clip` strategy for video files is applied. Please consult the [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types) for detailed information about the image formats and their… */
					clip_format?: string | 'apng' | 'avif' | 'gif' | 'webp';
					/** The framerate of the generated video clip. Only used if the `clip` strategy for video files is applied. Be aware that a higher framerate appears smoother but also results in a larger file size, which might be undesirable for previews. */
					clip_framerate?: string | number;
					/** Specifies whether the generated animated image should loop forever (`true`) or stop after playing the animation once (`false`). Only used if the `clip` strategy for video files is applied. */
					clip_loop?: string | (boolean | 'false' | 'true');
					/** The start position in seconds of where the clip is cut. Only used if the `clip` strategy for video files is applied. For large videos, only portions of the file may be imported to improve speed. An offset outside the available media data can prevent clip generation. */
					clip_offset?: string | number;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** The output format for the generated thumbnail image. If a short video clip is generated using the `clip` strategy, its format is defined by `clip_format`. */
					format?: string | 'avif' | 'gif' | 'jpeg' | 'jpg' | 'png' | 'webp';
					/** Height of the thumbnail, in pixels. */
					height?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGd352b0710ec32d2fInput;
					/** The style of the icon generated if the `icon` strategy is applied. The default style, `with-text`, includes an icon showing the file type and a text box below it, whose content can be controlled by the `icon_text_content` parameter and defaults to the file extension (e.g. MP4, JPEG). The… */
					icon_style?: string | 'square' | 'with-text';
					/** The color of the text used in the icon. The format is `#rrggbb[aa]`. Only used if the `icon` strategy is applied. */
					icon_text_color?: string;
					/** The content of the text box in generated icons. Only used if the `icon_style` parameter is set to `with-text`. The default value, `extension`, adds the file extension (e.g. MP4, JPEG) to the icon. The value `none` leaves the text box empty while reserving space for a custom text overlay, for… */
					icon_text_content?: string | 'extension' | 'none';
					/** The font family of the text used in the icon. Only used if the `icon` strategy is applied. [Here](/docs/supported-formats/fonts/) is a list of all supported fonts. */
					icon_text_font?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Specifies whether the generated preview image should be optimized to reduce its file size while maintaining visual quality. If enabled, the image will be optimized using [🤖/image/optimize](/docs/robots/image-optimize/). */
					optimize?: string | (boolean | 'false' | 'true');
					/** Specifies whether conversion speed or compression ratio is prioritized when optimizing images. Only used if `optimize` is enabled. Please see the [🤖/image/optimize documentation](/docs/robots/image-optimize/#priority) for more details. */
					optimize_priority?: string | 'compression-ratio' | 'conversion-speed';
					/** Specifies whether images should be interlaced, which makes the result image load progressively in browsers. Only used if `optimize` is enabled. Please see the [🤖/image/optimize documentation](/docs/robots/image-optimize/#progressive) for more details. */
					optimize_progressive?: string | (boolean | 'false' | 'true');
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Compression quality for still previews, from 1 to 100. When specified, the final image resize encodes directly into the requested format at this quality and strips embedded metadata. Omit it to retain the default encoding behavior. Animated clips use their own encoding settings. If `optimize` is… */
					quality?: string | number;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** To achieve the desired dimensions of the preview thumbnail, the <dfn>Robot</dfn> might have to resize the generated image. This happens, for example, when the dimensions of a frame extracted from a video do not match the chosen `width` and `height` parameters. See the list of available [resize… */
					resize_strategy?:
						| string
						| 'crop'
						| 'fillcrop'
						| 'fit'
						| 'min_fit'
						| 'pad'
						| 'stretch';
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This <dfn>Robot</dfn>'s purpose is to generate a meaningful preview image for any file, in such a way that the resulting thumbnail highlights the file's content. The goal is not to losslessly present the original media in a smaller way. Instead, it is to maximize the chance of a person… */
					robot: '/file/preview';
					/** Definition of the thumbnail generation process per file category. Each key selects a file category and its value is an ordered array of strategies: | File category | Available strategies | |---------------|----------------------| | `audio` | `artwork`, `waveform`, `icon` | | `video` | `artwork`,… */
					strategy?:
						| string
						| {
								archive?: string | Array<string>;
								audio?: string | Array<string>;
								document?: string | Array<string>;
								image?: string | Array<string>;
								unknown?: string | Array<string>;
								video?: string | Array<string>;
								webpage?: string | Array<string>;
						  };
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** The color used in the center of the waveform's gradient. The format is `#rrggbb[aa]` (red, green, blue, alpha). Only used if the `waveform` strategy for audio files is applied. */
					waveform_center_color?: string;
					/** Height of the waveform, in pixels. Only used if the `waveform` strategy for audio files is applied. It can be utilized to ensure that the waveform only takes up a section of the preview thumbnail. */
					waveform_height?: string | number;
					/** The color used in the outer parts of the waveform's gradient. The format is `#rrggbb[aa]` (red, green, blue, alpha). Only used if the `waveform` strategy for audio files is applied. */
					waveform_outer_color?: string;
					/** Width of the waveform, in pixels. Only used if the `waveform` strategy for audio files is applied. It can be utilized to ensure that the waveform only takes up a section of the preview thumbnail. */
					waveform_width?: string | number;
					/** Width of the thumbnail, in pixels. */
					width?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGd352b0710ec32d2fInput;
					/** If set to `false`, smaller images will not be stretched to the desired `width` and `height`. This is useful if you want to retain the original image dimensions and only limit the output to a maximum size. For details about the impact of zooming for your preferred resize strategy, see the list of… */
					zoom?: string | (boolean | 'false' | 'true');
			  }
			| {
					/** An optional duration in seconds that the served file should be cached. When set, this value is used for both the `max-age` (browser cache) and `s-maxage` (shared/CDN cache) directives in the `Cache-Control` header, overriding the defaults. For example, setting `cache_duration` to `43200` would… */
					cache_duration?: string | number;
					/** Serve as an attachment using the input file’s literal filename. Defaults to false. An explicit download_name takes precedence. Does not change the bytes or Range support. */
					download?: string | (boolean | 'false' | 'true');
					/** Serve as an attachment using this Unicode filename. Empty or omitted keeps inline delivery unless download is true. Overrides a Content-Disposition header without changing the bytes or Range support. */
					download_name?: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for a file as we serve it to a CDN/web browser, such as `{ FileURL: "${file.url_name}" }` which will be merged over the defaults, and can include any available [Assembly Variable](/docs/topics/assembly-instructions/#assembly-variables). The… */
					headers?: { [key: string]: string };
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** When you want Transloadit to tranform files on the fly, you can use this <dfn>Robot</dfn> to determine which <dfn>Step</dfn> of a <dfn>Template</dfn> should be served to the end-user (via a CDN), as well as set extra information on the served files, such as headers. This way you can for instance… */
					robot: '/file/serve';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					error_msg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4943d4208161ae82Input;
					error_on_decline?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2544cd5ab8948ed4Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Attempt to repair invalid PDFs with `mutool clean`. This is best-effort and only applies when `verify_to_be` is `"pdf"`. */
					repair_pdf?: string | (boolean | 'false' | 'true');
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/file/verify';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** The type that you want to match against to ensure your file is of this type. For example, `image` will verify whether uploaded files are images. This also works against file media types, in this case `image/png` would also work to match against specifically `png` files. */
					verify_to_be?: string;
			  }
			| {
					error_msg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4943d4208161ae82Input;
					error_on_decline?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2544cd5ab8948ed4Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This <dfn>Robot</dfn> is built on top of [ClamAV](https://www.clamav.net/), the best open source antivirus engine available. We update its signatures on a daily basis. By default, this <dfn>Robot</dfn> excludes all malicious files from further processing without any additional notification. This… */
					robot: '/file/virusscan';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1829a3d9624bc409Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Determines if passive mode should be used for the FTP connection. */
					passive_mode?: string | (boolean | 'false' | 'true');
					password?: string;
					/** The path on your FTP server where to search for files. Files are imported recursively from all sub-directories and sub-sub-directories (and so on) from this path. */
					path:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					/** The port to use for the FTP connection. */
					port?: string | number;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/ftp/import';
					user?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1829a3d9624bc409Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					password?: string;
					/** The path at which the file is to be stored. This can contain any available [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables). Please note that you might need to include your homedir at the beginning of the path. */
					path?: string;
					/** The port to use for the FTP connection. */
					port?: string | number;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/ftp/store';
					/** Determines whether to establish a secure connection to the FTP server using SSL. */
					secure?: string | (boolean | 'false' | 'true');
					/** The SSL URL of the file in the result JSON. The following [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables) are supported. */
					ssl_url_template?: string;
					/** The URL of the file in the result JSON. The following [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables) are supported. */
					url_template?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Create a new [Google service account](https://cloud.google.com/storage/docs/authentication). Choose “JSON” for the key file format and download it to your computer. You will need to upload this file when creating your <dfn>Template Credentials</dfn>. Go back to your Google credentials project… */
					credentials?: string;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					next_page_token?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdfebb5b06b197f23Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The path in your bucket to the specific file or directory. If the path points to a file, only this file will be imported. For example: `images/avatar.jpg`. If it points to a directory, indicated by a trailing slash (`/`), then all files that are direct descendants of this directory will be… */
					path:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Setting this to `true` will enable importing files from subdirectories and sub-subdirectories (etc.) of the given path. Please use the pagination parameters `next_page_token` and `files_per_page` wisely here. */
					recursive?: string | (boolean | 'false' | 'true');
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/google/import';
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The permissions used for this file. */
					acl?:
						| (
								| string
								| 'authenticated-read'
								| 'bucket-owner-full-control'
								| 'private'
								| 'project-private'
								| 'public-read'
						  )
						| null;
					/** The `Cache-Control` header determines how long browsers are allowed to cache your object for. Values specified with this parameter will be added to the object's metadata under the `Cache-Control` header. For more information on valid values, take a look at the [official Google… */
					cache_control?: string;
					/** Create a new [Google service account](https://cloud.google.com/storage/docs/authentication). Choose “JSON” for the key file format and download it to your computer. You will need to upload this file when creating your <dfn>Template Credentials</dfn>. Go back to your Google credentials project… */
					credentials: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The path at which the file is to be stored. This may include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables). */
					path?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3a7ce3f17ecb9520Input;
					/** The URL to the exported file in your Google bucket will be presented in the Transloadit <dfn>Assembly Status</dfn> JSON. This <dfn>Robot</dfn> can also be used to export encoded files to Google's Firebase as demonstrated in [this blogpost](/blog/2018/12/2h-youtube-clone/). */
					robot: '/google/store';
					/** The SSL URL of the file in the result JSON. The following [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables) are supported. */
					ssl_url_template?: string;
					/** The URL of the file in the result JSON. This may include any of the following supported [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables). */
					url_template?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The delay (in milliseconds) applied to allow the page and all of its JavaScript to render before taking the screenshot. */
					delay?: string | number;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** The format of the resulting image. */
					format?: string | 'jpeg' | 'jpg' | 'pdf' | 'png';
					/** Determines if a screenshot of the full page should be taken or not. If set to `true`, the `height` parameter will not have any effect, as heights of websites vary. You can control the size of the resulting image somewhat, though, by setting the `width` parameter. If set to `false`, an image will… */
					fullpage?: string | (boolean | 'false' | 'true');
					/** An object containing optional headers that will be passed along with the original request to the website. For example, this parameter can be used to pass along an authorization token along with the request. */
					headers?: { [key: string]: string };
					/** The screen height that will be used, in pixels. By default this equals the length of the web page in pixels if `fullpage` is set to `true`. If `fullpage` is set to `false`, the height parameter takes effect and defaults to the value `768`. */
					height?: string | number;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Determines whether to preserve a transparent background in HTML pages. Useful if you're generating artwork in HTML that you want to overlay on e.g. a video. The default of `false` fills transparent areas with a white background, for easier reading/printing. This parameter is only used when… */
					omit_background?: string | (boolean | 'false' | 'true');
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** A URL can be provided instead of an input HTML file, to capture a screenshot from the website referenced by the URL. Use [🤖/image/resize](/docs/robots/image-resize/) to resize or crop the screenshot as needed. For HTML-to-PDF output, printing starts once sampled visible frames, their documents,… */
					robot: '/html/convert';
					/** The URL of the web page to be converted. Optional, as you can also upload/import HTML files and pass it to this <dfn>Robot</dfn>. Omit it, or use `null` or an empty string, to convert uploaded HTML instead. */
					url?: string | null;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** The event to wait for before taking the screenshot. Used for loading Javascript, and images. See [Playwright's documentation](https://playwright.dev/docs/api/class-page#page-wait-for-load-state) for more information. */
					wait_until?:
						| string
						| 'commit'
						| 'domcontentloaded'
						| 'load'
						| 'networkidle';
					/** The screen width that will be used, in pixels. Change this to change the dimensions of the resulting image. */
					width?: string | number;
			  }
			| {
					/** Disable the internal retry mechanism, and fail immediately if a resource can't be imported. This can be useful for performance critical applications. */
					fail_fast?: string | (boolean | 'false' | 'true');
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					/** Custom headers to be sent for file import. This is an empty array by default, such that no additional headers except the necessary ones (e.g. Host) are sent. Headers can be specified as: - An array of strings in the format "Header-Name: value" - An array of objects with header names as keys and… */
					headers?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput
						| (string | Array<{ [key: string]: string }>)
						| string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Maximum allowed size in bytes for each imported file. If the remote server reports a larger file size, the import is rejected before the download starts. If the remote server does not report a size upfront, the download is aborted once this limit is exceeded. */
					max_file_size?: string | number;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Allows you to specify one or more byte ranges to import from the file. The server must support range requests for this to work. **Single range**: Use a string like `"0-99"` to import bytes 0-99 (the first 100 bytes). **Multiple ranges**: Use an array like `["0-99", "200-299"]` to import multiple… */
					range?:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					/** The result of this <dfn>Robot</dfn> will carry a field `import_url` in its metadata, which references the URL from which it was imported. Further conversion results that use this file will also carry this `import_url` field. This allows you to match conversion results with the original import… */
					robot: '/http/import';
					/** The URL from which the file to be imported can be retrieved. HTTPS URLs must present a valid certificate trusted by Transloadit and matching the requested hostname. Self-signed, expired, or hostname-mismatched certificates cause `HTTP_IMPORT_FAILURE`. You can also specify an array of URLs or a… */
					url: string | string | (string | Array<string>);
					/** Provides the delimiter that is used to split the URLs in your `url` parameter value. The delimiter must be literal. Only delimiters outside interpolation expressions in the original `url` value separate imports; variable values are never split. */
					url_delimiter?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** Custom request headers. Headers can be specified as an array of strings in the format `"Header-Name: value"`, an array of objects, an object map, or a JSON string that will be parsed into an object/array. Header names must be valid HTTP tokens. Header values may contain horizontal tabs, but… */
					headers?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput
						| (
								| string
								| Array<TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4aed40ec627d7555Input>
						  )
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4aed40ec627d7555Input
						| string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Maximum accepted response size in bytes. The response should normally be a small JSON document. */
					max_response_size?: string | number;
					/** Maximum allowed size in bytes for each result file returned by URL. If the remote server reports a larger file size, the result download is rejected before it starts. If the remote server does not report a size upfront, the download is aborted once this limit is exceeded. */
					max_result_file_size?: string | number;
					/** Maximum number of files that the endpoint may return. */
					max_result_files?: string | number;
					/** HTTP method to use for the request. */
					method?: string | 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT';
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Controls what is sent to your endpoint. - `none`: Send no request body. - `metadata`: Send a JSON body with Assembly metadata, fields, the previous Step, and file metadata. - `file`: Send multipart form data with a `payload` JSON field and the first input file as a `file` part. - `files`: Send… */
					payload?: string | 'file' | 'files' | 'metadata' | 'none';
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Maximum number of seconds to spend downloading each result file returned by URL. */
					result_download_timeout?: string | number;
					/** Calls an HTTP endpoint during the Assembly and expects optional JSON describing zero or more input files or result-file URLs to emit from this Step. Your endpoint must return a 2xx response. An empty body, `[]`, or `{ "files": [] }` means this Step emits no files. You can also return one file… */
					robot: '/http/request';
					/** Maximum number of seconds to wait for the HTTP request. The effective timeout is the lower of this value and Transloadit’s server-side cap. The cap is 30 seconds plus 1 second per MiB sent to your endpoint. */
					timeout?: string | number;
					/** The HTTP or HTTPS endpoint to call. */
					url: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** Format of the generated image. Defaults to PNG when not provided. */
					format?: string | 'gif' | 'png' | 'webp';
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Provider-specific model to use for removing the background. Mostly intended for testing and evaluation. */
					model?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Chooses the best provider based on your request. Select a specific provider to override automatic selection. */
					provider?: string | 'auto' | 'fal' | 'replicate' | 'transloadit';
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/image/bgremove';
					/** Region to select and keep in the image. The other region is removed. */
					select?: string | 'background' | 'foreground';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Which categories of copyrighted content to detect. - `"stock_photo"` — Known stock photography (Shutterstock, Getty, Adobe Stock, etc.) - `"brand_logo"` — Registered brand logos and trademarks - `"artwork"` — Famous artworks and illustrations - `"watermarked"` — Images containing visible… */
					categories?:
						| string
						| Array<
								| string
								| 'all'
								| 'artwork'
								| 'brand_logo'
								| 'stock_photo'
								| 'watermarked'
						  >;
					/** Minimum confidence percentage (0–100) for a match to be considered a copyright concern. Matches below this threshold are still returned in results but not flagged. Higher values reduce false positives but may miss some matches. */
					confidence_threshold?: string | number;
					/** The error message shown to your users (such as by Uppy) when a file is declined and `error_on_decline` is set to `true`. */
					error_msg?: string;
					/** If set to `true` and one or more files match a known stock photo or copyrighted work (above the `confidence_threshold`), the <dfn>Assembly</dfn> will be stopped and marked with an error. Works the same way as `/file/virusscan`'s `error_on_decline`. */
					error_on_decline?: string | (boolean | 'false' | 'true');
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** In what format to return the detection results. - `"json"` returns a JSON file with full match details including `licenses[]`, plus summary fields `flagged`, `max_confidence`, and `confidence_threshold`. - `"meta"` does not return a file, but stores the same data object (including `licenses[]`,… */
					format?: string | 'json' | 'meta';
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Detects known stock photos, brand logos, and watermarked images in uploaded files by performing reverse image lookups against web databases. This is best understood as "stock photo detection" — it identifies whether an uploaded image matches a known copyrighted work in indexed databases (Getty… */
					robot: '/image/copyrightdetect';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Whether to return only explicit or only non-explicit descriptions of the provided image. Explicit descriptions include labels for NSFW content (nudity, violence, etc). If set to `false`, only non-explicit descriptions (such as human or chair) will be returned. If set to `true`, only explicit… */
					explicit_descriptions?: string | (boolean | 'false' | 'true');
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** In what format to return the descriptions. - `"json"` returns a JSON file. - `"meta"` does not return a file, but stores the data inside Transloadit's file object (under `${file.meta.descriptions}`) that's passed around between encoding <dfn>Steps</dfn>, so that you can use the values to burn… */
					format?: string | 'json' | 'meta';
					/** Whether to return a full response (`"full"`) including confidence percentages for each found label, or just a flat list of labels (`"list"`). */
					granularity?: string | 'full' | 'list';
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					provider?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb1f07cd08ec84ee9Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** You can use the labels that we return in your application to automatically classify images. You can also pass the labels down to other <dfn>Robots</dfn> to filter images that contain (or do not contain) certain content. */
					robot: '/image/describe';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** AI enhancement preset used when `engine` is set to `"ai"`: - `restore` — General image restoration. - `face_restore` — Portrait-focused face restoration. AI mode is not intended for image upscaling. For dedicated upscaling, use [🤖/image/upscale](/docs/robots/image-upscale/). */
					ai_preset?: string | 'face_restore' | 'restore';
					/** Noise reduction strength (`0` = none, `10` = maximum). Useful for high-ISO photos. */
					denoise?: string | number;
					/** Enhancement engine to use. - `"classic"` uses ImageMagick-based adjustments and presets. - `"ai"` uses AI restoration models on Replicate (typically higher latency and cost than classic mode). */
					engine?: string | 'ai' | 'classic';
					/** The auto-enhancement mode. `"auto"` applies balanced auto-levels, gamma correction, and subtle sharpening. `"auto_gentle"` is more conservative (good for already-decent photos). `"auto_aggressive"` applies stronger normalization and contrast. `"none"` skips auto-enhance (useful when only… */
					enhance?:
						| string
						| 'auto'
						| 'auto_aggressive'
						| 'auto_gentle'
						| 'none';
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					imagemagick_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a053b5eec41dfb8Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** A named color grading preset to apply. Applied after auto-enhancement. Use `"none"` to skip preset application. Available presets: - `warm` — Warm golden tones - `cool` — Cool blue-shifted tones - `vintage` — Faded retro look with warm shadows - `vivid` — Boosted saturation and contrast -… */
					preset?:
						| string
						| 'bw_classic'
						| 'bw_dramatic'
						| 'cinematic'
						| 'cool'
						| 'fade'
						| 'golden_hour'
						| 'matte'
						| 'noir'
						| 'none'
						| 'pastel'
						| 'teal_orange'
						| 'vintage'
						| 'vivid'
						| 'warm';
					/** Quality of the output image. A value between `1` and `100`. Defaults to `92`. */
					quality?: string | number;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** With this <dfn>Robot</dfn> you can automatically enhance images by adjusting levels, gamma, and sharpness. The selected enhancement mode determines which adjustments are applied. It also supports named photo filter presets (e.g. `warm`, `cool`, `vintage`, `vivid`) for color grading and tone… */
					robot: '/image/enhance';
					/** Additional sharpening amount (`0` = none, `10` = maximum). The `"auto"` enhance mode already applies subtle sharpening; this parameter adds more on top. */
					sharpen?: string | number;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Determine if the detected faces should be extracted. If this option is set to `false`, then the <dfn>Robot</dfn> returns the input image again, but with the coordinates of all detected faces attached to `file.meta.faces` in the result JSON. If this parameter is set to `true`, the… */
					crop?: string | (boolean | 'false' | 'true');
					/** Specifies how much padding is added to the extracted face images if `crop` is set to `true`. Values can be in `px` (pixels) or `%` (percentage of the width and height of the particular face image). */
					crop_padding?: string;
					/** Determines which of the detected faces should be returned. Valid values are: - `"each"` — each face is returned individually. - `"max-confidence"` — only the face with the highest confidence value is returned. - `"max-size"` — only the face with the largest area is returned. - `"group"` — all… */
					faces?:
						| string
						| (string | 'each' | 'group' | 'max-confidence' | 'max-size')
						| (string | number);
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** Determines the output format of the extracted face images if `crop` is set to `true`. The default value `"preserve"` means that the input image format is re-used. */
					format?: string | 'jpg' | 'png' | 'preserve' | 'tiff';
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Specifies the minimum confidence that a detected face must have. Only faces which have a higher confidence value than this threshold will be included in the result. */
					min_confidence?: string | number;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					provider?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb1f07cd08ec84ee9Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** You can specify padding around the extracted faces, tailoring the output for your needs. This <dfn>Robot</dfn> works well together with [🤖/image/resize](/docs/robots/image-resize/) to bring the full power of resized and optimized images to your website or app. <div class="alert alert-note">… */
					robot: '/image/facedetect';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Requested output aspect ratio. For Google models, width/height can also be used and orientation is derived automatically when aspect_ratio is omitted. */
					aspect_ratio?: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** Output format. Defaults depend on model: png for Google and OpenAI models, svg for recraft-v3, jpeg for others. Google may return JPEG bytes in best_effort mode even when png is requested; strict mode encodes PNG locally. */
					format?: string | 'jpeg' | 'jpg' | 'png' | 'svg' | 'webp';
					/** Requested output height in pixels (mainly used by Google and OpenAI image models). */
					height?: string | number;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					/** best_effort normalizes masks and returns the full provider result. strict copies decoded source RGBA outside the hard-thresholded mask and provider RGBA inside, preserving alpha; no feathering or extra AI call. Strict needs matching raster canvases, format png, single-frame 8-bit sRGB… */
					inpainting?: string | 'best_effort' | 'strict';
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** The AI model to use. Defaults to `openai/gpt-image-2.5-flare`. Supported models include `flux-1.1-pro-ultra`, `flux-schnell`, `recraft-v3`, `google/nano-banana`, `google/nano-banana-2`, `google/nano-banana-pro`, `openai/gpt-image-2`, `openai/gpt-image-2.5-flare`, `openai/gpt-image-2.5-sunburst`,… */
					model?: string;
					/** Number of output variants to generate (1-10). */
					num_outputs?: string | number;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Prompt describing the desired image. For inpainting, describe what should appear in the masked/transparent region and that the rest should stay unchanged. */
					prompt: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/image/generate';
					/** Seed for the random number generator. For Google models, use an integer from 0 to 2147483647. Each output increments the seed by 1, so the final output’s seed must also fit this range. A seed does not guarantee identical images. */
					seed?: string | number;
					/** Style of the generated image. */
					style?: string;
					/** Specifies which Step(s) to use as input. For inpainting, select source and mask with upload fields or `use.as` roles. Multiple source selectors fail with “Supply exactly one inpainting source image.” Competing edit selectors, including both edit roles on one input, fail with “Supply exactly one… */
					use?:
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG508eb067732bac33Input
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2d19ac9c8f46804eInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** Requested output width in pixels (mainly used by Google and OpenAI image models). */
					width?: string | number;
			  }
			| {
					/** Enable face enhancement with Real-ESRGAN or face upsampling with CodeFormer. GFPGAN always performs face restoration and ignores this parameter. Defaults to false. */
					face_enhance?: string | (boolean | 'false' | 'true');
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** The AI model to use for image upscaling. Defaults to nightmareai/real-esrgan. Real-ESRGAN inputs exceeding 2,096,704 pixels are resized proportionally before upscaling. */
					model?:
						| string
						| 'nightmareai/real-esrgan'
						| 'sczhou/codeformer'
						| 'tencentarc/gfpgan';
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/image/upscale';
					/** Upscale factor, applied after any input resizing. Defaults to 2. GFPGAN results are resized after restoration to match this factor. */
					scale?: string | (string | 2) | (string | 4);
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					adaptive_filtering?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb3d5294c58f71c85Input;
					/** Either the hexadecimal code or [name](https://www.imagemagick.org/script/color.php#color_names) of the color used to fill the background (only shown with a border > 1). By default, the background of transparent images is changed to white. Set to `none` or `transparent` for a transparent canvas —… */
					background?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf00628e9d299b2a1Input;
					/** An integer value which defines the gap between images on the spritesheet. A value of `10` would cause the images to have the largest gap between them, while a value of `1` would place the images side-by-side. When `effect` is `polaroid-stack`, this value is instead used as canvas padding so the… */
					border?: string | number;
					/** Uniform height for each grid cell in pixels. Only applies when `direction` is `grid`. Images are resized to fit within the cell while preserving aspect ratio. */
					cell_height?: string | number;
					/** Uniform width for each grid cell in pixels. Only applies when `direction` is `grid`. Images are resized to fit within the cell while preserving aspect ratio. */
					cell_width?: string | number;
					/** Number of columns in the grid layout. Only applies when `direction` is `grid`. If omitted, columns are calculated automatically from the number of inputs and requested rows. */
					columns?: string | number;
					/** Area-coverage multiplier for the `polaroid-stack` effect. Controls how large each polaroid is relative to the canvas and consequently how much of the canvas is covered by photos. The default of `1.5` leaves a subtle beige border along some edges. Use `2.0`–`2.5` for edge-to-edge coverage (photos… */
					coverage?: string | number;
					/** Specifies the direction which the images are displayed. Use `grid` to arrange inputs left-to-right and top-to-bottom. Only applies to the default spritesheet layout. Ignored when `effect` is set to `polaroid-stack` or `mosaic`, as those effects use their own layout algorithms. */
					direction?: string | 'grid' | 'horizontal' | 'vertical';
					/** Applies a styled collage layout instead of a plain horizontal or vertical spritesheet. Currently supports `polaroid-stack`, which renders the inputs as overlapping instant photos on a canvas, and `mosaic`, which builds a justified tiled collage. */
					effect?: string | 'mosaic' | 'polaroid-stack';
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** The output format for the modified image. */
					format?: string | 'jpg' | 'png' | 'webp';
					/** The output canvas height in pixels. This is mainly used by styled effects such as `polaroid-stack` and `mosaic`. */
					height?: string | number;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Controls the image compression for JPG, PNG, and WebP images. Please also take a look at [🤖/image/optimize](/docs/robots/image-optimize/). */
					quality?: string | number;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** The final result will be a spritesheet, with the images displayed horizontally, vertically, or in a grid layout. It's recommended to use this Robot with [🤖/image/resize](/docs/robots/image-resize/) so your images are of a similar size before merging them. */
					robot: '/image/merge';
					/** Number of rows in the grid layout. Only applies when `direction` is `grid`. If omitted, rows are calculated automatically from the number of inputs and requested columns. */
					rows?: string | number;
					/** Optional deterministic seed used by styled effects such as `polaroid-stack` and `mosaic`. */
					seed?: string | number;
					/** Whether styled effects such as `polaroid-stack` and `mosaic` may shuffle the input order before laying out the canvas. */
					shuffle?: string | (boolean | 'false' | 'true');
					sort_by?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe3cb0b675a5829d9Input;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** The output canvas width in pixels. This is mainly used by styled effects such as `polaroid-stack` and `mosaic`. */
					width?: string | number;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					format?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf5b09a3286d1c793Input;
					granularity?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc108555fbe785af8Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					provider?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7d3fa6e46bad1a01Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** With this <dfn>Robot</dfn> you can detect and extract text from images using optical character recognition (OCR). For example, you can use the results to obtain the content of traffic signs, name tags, package labels and many more. You can also pass the text down to other <dfn>Robots</dfn> to… */
					robot: '/image/ocr';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** If set to `true` this parameter tries to fix images that would otherwise make the underlying tool error out and thereby break your <dfn>Assemblies</dfn>. This can sometimes result in a larger file size, though. */
					fix_breaking_images?: string | (boolean | 'false' | 'true');
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** When set to `false` (the default), only lossless PNG optimizers are used, disabling pngquant to preserve color accuracy. When set to `true`, pngquant runs first, and its result is used whenever it is smaller than the input. The lossless optimizer selected by `priority` only runs when pngquant… */
					lossy?: string | (boolean | 'false' | 'true');
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Specifies if the image's metadata should be preserved during the optimization, or not. If it is not preserved, the file size is even further reduced. But be aware that this could strip a photographer's copyright information, which for obvious reasons can be frowned upon. */
					preserve_meta_data?: string | (boolean | 'false' | 'true');
					/** Selects the JPEG and PNG optimization tools. The default, `"compression-ratio"`, favors smaller files. For JPEGs, it can use lossy re-encoding at quality 75 when `preserve_meta_data: true`, and for PNGs it uses optipng. Use `"conversion-speed"` for lossless JPEG optimization with jpegoptim and… */
					priority?: string | 'compression-ratio' | 'conversion-speed';
					/** Requests progressive or interlaced output from the selected tools when set to `true`. Browsers can then show an initial low-detail image and refine it as more data arrives. For JPEGs, progressive conversion does not itself require quality loss; the `priority` setting determines whether lossy… */
					progressive?: string | (boolean | 'false' | 'true');
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This <dfn>Robot</dfn> reduces the file size of JPEG, PNG, GIF, WebP and SVG images using format-specific compression tools. Depending on the format and settings, optimization can be lossless or lossy. This <dfn>Robot</dfn> enables you to lower your storage and bandwidth costs, and improves your… */
					robot: '/image/optimize';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					adaptive_filtering?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb3d5294c58f71c85Input;
					/** Gives control of the alpha/matte channel of an image. */
					alpha?:
						| string
						| 'Activate'
						| 'Background'
						| 'Copy'
						| 'Deactivate'
						| 'Extract'
						| 'Off'
						| 'On'
						| 'Opaque'
						| 'Remove'
						| 'Set'
						| 'Shape'
						| 'Transparent';
					/** Either the hexadecimal code or [name](https://www.imagemagick.org/script/color.php#color_names) of the color used to fill the background (used for the `pad` resize strategy). **Note:** By default, the background of transparent images is changed to white. To preserve transparency, set… */
					background?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf00628e9d299b2a1Input;
					/** Specifies gaussian blur, using a value with the form `{radius}x{sigma}`. The radius value specifies the size of area the operator should look at when spreading pixels, and should typically be either `"0"` or at least two times the sigma value. The sigma value is an approximation of how many… */
					blur?: string | null;
					/** Specifies an array of ellipse objects that should be blurred on the image. Each object has the following keys: `x`, `y`, `width`, `height`. If `blur_regions` has a value, then the `blur` parameter is used as the strength of the blur for each region. */
					blur_regions?:
						| (
								| string
								| Array<
										| string
										| {
												height: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7ce7303d76fc3977Input;
												width: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7ce7303d76fc3977Input;
												x: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7ce7303d76fc3977Input;
												y: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7ce7303d76fc3977Input;
										  }
								  >
						  )
						| null;
					/** Increases or decreases the brightness of the image by using a multiplier. For example `1.5` would increase the brightness by 50%, and `0.75` would decrease the brightness by 25%. */
					brightness?: string | number;
					/** Apply the clipping path to other operations in the resize job, if one is present. If set to `true`, it will automatically take the first clipping path. If set to a String it finds a clipping path by that name. */
					clip?:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2453371ad7e37e07Input;
					/** Applies a Color Look-Up Table (CLUT) image to remap the colors of the input image using ImageMagick's `-clut` operator. When enabled, a second input file must be supplied via the `use` parameter with `"as": "clut"`. This operation currently runs via ImageMagick convert stack (not image-resizer… */
					clut?: string | (boolean | 'false' | 'true');
					/** Sets the image colorspace. For details about the available values, see the [ImageMagick documentation](https://www.imagemagick.org/script/command-line-options.php#colorspace). Please note that if you were using `"RGB"`, we recommend using `"sRGB"` instead as of 2014-02-04. ImageMagick might try… */
					colorspace?:
						| string
						| 'CMY'
						| 'CMYK'
						| 'Gray'
						| 'HCL'
						| 'HCLp'
						| 'HSB'
						| 'HSI'
						| 'HSL'
						| 'HSV'
						| 'HWB'
						| 'Jzazbz'
						| 'LCHab'
						| 'LCHuv'
						| 'LMS'
						| 'Lab'
						| 'Log'
						| 'Luv'
						| 'OHTA'
						| 'OkLCH'
						| 'OkLab'
						| 'RGB'
						| 'Rec601YCbCr'
						| 'Rec709YCbCr'
						| 'Transparent'
						| 'Undefined'
						| 'XYZ'
						| 'YCC'
						| 'YCbCr'
						| 'YDbDr'
						| 'YIQ'
						| 'YPbPr'
						| 'YUV'
						| 'sRGB'
						| 'scRGB'
						| 'xyY';
					/** Specifies pixel compression for when the image is written. Compression is disabled by default. Please also take a look at [🤖/image/optimize](/docs/robots/image-optimize/). */
					compress?:
						| (
								| string
								| 'BZip'
								| 'Fax'
								| 'Group4'
								| 'JPEG'
								| 'JPEG2000'
								| 'LZW'
								| 'Lossless'
								| 'None'
								| 'RLE'
								| 'Zip'
						  )
						| null;
					/** Adjusts the contrast of the image. A value of `1` produces no change. Values below `1` decrease contrast, and values above `1` increase it. Start with small adjustments, such as `0.9` or `1.1`. Larger increases can clip shadows and highlights. */
					contrast?: string | number;
					/** Prevents gamma errors [common in many image scaling algorithms](https://www.4p8.com/eric.brasseur/gamma.html). */
					correct_gamma?: string | (boolean | 'false' | 'true');
					/** Specify an object containing coordinates for the top left and bottom right corners of the rectangle to be cropped from the original image(s). The coordinate system is rooted in the top left corner of the image. Values can be integers for absolute pixel values or strings for percentage based… */
					crop?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe4c6080a7bcb1bedInput
						| string;
					/** While in-memory quality and file format depth specifies the color resolution, the density of an image is the spatial (space) resolution of the image. That is the density (in pixels per inch) of an image and defines how far apart (or how big) the individual pixels are. It defines the size of the… */
					density?: string | null;
					/** Flattens all layers onto the specified background to achieve better results from transparent formats to non-transparent formats, as explained in the [ImageMagick documentation](https://www.imagemagick.org/script/command-line-options.php#layers). To preserve animations, GIF files are not… */
					flatten?: string | (boolean | 'false' | 'true');
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** The output format for the modified image. Some of the most important available formats are `"jpg"`, `"png"`, `"gif"`, `"tiff"`, and `"jxl"` for JPEG XL. For a complete list of all formats that we can write to, please check [our supported image formats… */
					format?: string | null;
					/** Use this parameter when dealing with animated GIF files to specify which frame of the GIF is used for the operation. Specify `1` to use the first frame, `2` to use the second, and so on. `null` means all frames. */
					frame?: (string | number) | null;
					/** Sets crop direction for `crop` or `fillcrop` without explicit coordinates. Content-aware `attention` and `entropy` need libvips, `fillcrop`, `width` and `height`. Effects such as `sepia` or `text`, and inputs such as HEIC, can use ImageMagick. It centers these crops and the Assembly reports a… */
					gravity?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4c25a504149e0c79Input
						| (string | 'attention' | 'entropy');
					/** Height of the new image, in pixels. If not specified, will default to the height of the input image. */
					height?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGd352b0710ec32d2fInput;
					/** Changes the hue by rotating the color of the image. The value `100` would produce no change whereas `0` and `200` will negate the colors in the image. */
					hue?: string | number;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					imagemagick_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a053b5eec41dfb8Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Transform the image to black and white. This is a shortcut for setting the colorspace to Gray and type to Bilevel. */
					monochrome?: string | (boolean | 'false' | 'true');
					/** Replace each pixel with its complementary color, effectively negating the image. Especially useful when testing clipping. */
					negate?: string | (boolean | 'false' | 'true');
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Gives control of the alpha/matte channel of an image before applying the clipping path via `clip: true`. */
					preclip_alpha?:
						| string
						| 'Activate'
						| 'Background'
						| 'Copy'
						| 'Deactivate'
						| 'Extract'
						| 'Off'
						| 'On'
						| 'Opaque'
						| 'Remove'
						| 'Set'
						| 'Shape'
						| 'Transparent';
					/** Interlaces the image if set to `true`, which makes the image load progressively in browsers. Instead of rendering the image from top to bottom, the browser will first show a low-res blurry version of the images which is then quickly replaced with the actual image as the data arrives. This… */
					progressive?: string | (boolean | 'false' | 'true');
					/** Controls the image compression for JPG and PNG images. Please also take a look at [🤖/image/optimize](/docs/robots/image-optimize/). */
					quality?: string | number;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** See the list of available [resize strategies](/docs/topics/resize-strategies/). */
					resize_strategy?:
						| string
						| (string | 'crop')
						| (string | 'fillcrop')
						| (string | 'fit')
						| (string | 'min_fit')
						| (string | 'pad')
						| (string | 'stretch');
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** ### RAW conversion update Image stacks `v2.0.11` and `v3.0.2` update RAW decoding. Your RAW conversions will look slightly different, including small color and detail changes. Earlier v2/v3 selections upgrade within the same major version. Other image formats are unchanged. */
					robot: '/image/resize';
					/** Determines whether the image should be rotated. Use any number to specify the rotation angle in degrees (e.g., `90`, `180`, `270`, `360`, or precise values like `2.9`). Use the value `true` or `"auto"` to auto-rotate images that are rotated incorrectly or depend on EXIF rotation settings.… */
					rotation?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2453371ad7e37e07Input
						| (string | 'auto');
					/** Increases or decreases the saturation of the image by using a multiplier. For example `1.5` would increase the saturation by 50%, and `0.75` would decrease the saturation by 25%. */
					saturation?: string | number;
					/** Applies a sepia tone effect in percent. */
					sepia?: (string | number) | null;
					/** Shave pixels from the image edges. The value should be in the format `width` or `width`x`height` to specify the number of pixels to remove from each side. */
					shave?: string | string | (string | number);
					/** Strips all metadata from the image. This is useful to keep thumbnails as small as possible. */
					strip?: string | (boolean | 'false' | 'true');
					/** Text overlays to be applied to the image. Can be either a single text object or an array of text objects. Each text object contains text rules. The following text parameters are intended to be used as properties for your text overlays. Here is an example: ```json "watermarked": { "use":… */
					text?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3f9f0abc2a965f1eInput
						| (
								| string
								| Array<TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3f9f0abc2a965f1eInput>
						  );
					/** Make this color transparent within the image. Example: `"255,255,255"`. */
					transparent?:
						| string
						| (
								| string
								| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input
								| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf00628e9d299b2a1Input
						  )
						| string;
					/** This determines if additional whitespace around the image should first be trimmed away. If you set this to `true` this parameter removes any edges that are exactly the same color as the corner pixels. */
					trim_whitespace?: string | (boolean | 'false' | 'true');
					/** Sets the image color type. For details about the available values, see the [ImageMagick documentation](https://www.imagemagick.org/script/command-line-options.php#type). If you're using `colorspace`, ImageMagick might try to find the most efficient based on the color of an image, and default to… */
					type?:
						| string
						| 'Bilevel'
						| 'ColorSeparation'
						| 'ColorSeparationAlpha'
						| 'Grayscale'
						| 'GrayscaleAlpha'
						| 'Palette'
						| 'PaletteAlpha'
						| 'TrueColor'
						| 'TrueColorAlpha';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** The opacity of the watermark, where `0.0` is fully transparent and `1.0` is fully opaque. For example, a value of `0.5` means the watermark will be 50% transparent, allowing the underlying image to show through. This is useful for subtle branding or when you want the watermark to be less obtrusive. */
					watermark_opacity?: string | number;
					/** The position at which the watermark is placed. The available options are `"center"`, `"top"`, `"bottom"`, `"left"`, and `"right"`. You can also combine options, such as `"bottom-right"`. An array of possible values can also be specified, in which case one value will be selected at random, such… */
					watermark_position?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4c25a504149e0c79Input
						| (
								| string
								| Array<TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4c25a504149e0c79Input>
						  );
					/** When set to `true`, the watermark will be repeated horizontally across the entire width of the image. This is useful for creating tiled watermark patterns that cover the full image and make it more difficult to crop out the watermark. */
					watermark_repeat_x?: string | (boolean | 'false' | 'true');
					/** When set to `true`, the watermark will be repeated vertically across the entire height of the image. This is useful for creating tiled watermark patterns that cover the full image. Can be combined with `watermark_repeat_x` to tile in both directions. */
					watermark_repeat_y?: string | (boolean | 'false' | 'true');
					/** Available values are `"fit"`, `"min_fit"`, `"stretch"` and `"area"`. To explain how the resize strategies work, let's assume our target image size is 800×800 pixels and our watermark image is 400×300 pixels. Let's also assume, the `watermark_size` parameter is set to `"25%"`. For the `"fit"`… */
					watermark_resize_strategy?:
						| string
						| 'area'
						| 'fit'
						| 'min_fit'
						| 'stretch';
					/** The size of the watermark, as a percentage. For example, a value of `"50%"` means that size of the watermark will be 50% of the size of image on which it is placed. The exact sizing depends on `watermark_resize_strategy`, too. With `watermark_repeat_x` or `watermark_repeat_y`, this sizes each… */
					watermark_size?: string;
					/** A URL indicating a PNG image to be overlaid above this image. Please note that you can also [supply the watermark via another Assembly Step](/docs/topics/use-parameter/#supplying-the-watermark-via-an-assembly-step). With watermarking you can add an image onto another image. This is usually used… */
					watermark_url?: string;
					watermark_x_offset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4f7640a8fea2c9b6Input;
					watermark_y_offset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG6721e4d0280e928cInput;
					/** Width of the result in pixels. If not specified, will default to the width of the original. */
					width?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGd352b0710ec32d2fInput;
					/** If this is set to `false`, smaller images will not be stretched to the desired width and height. For details about the impact of zooming for your preferred resize strategy, see the list of available [resize strategies](/docs/topics/resize-strategies/). */
					zoom?: string | (boolean | 'false' | 'true');
			  }
			| {
					/** A key/value map defining the metadata to write into the file. Valid metadata keys can be found [here](https://exiftool.org/TagNames/EXIF.html). For example: `ProcessingSoftware`. */
					data_to_write?: Record<string, TransloaditJsonValue>;
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** **Note:** This <dfn>Robot</dfn> currently accepts images, videos and audio files. */
					robot: '/meta/write';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bucket?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0d27082d0e70e328Input;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_number?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input;
					path: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG906d68b468db1797Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					recursive?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7855488313e98ad6Input;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/minio/import';
					secret?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The permissions used for this file. */
					acl?: string | 'private' | 'public-read';
					bucket?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0d27082d0e70e328Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for this file in your MinIO bucket, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables). Object Metadata can be specified using `x-amz-meta-*`… */
					headers?: { [key: string]: string };
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbd7de8edaf9a5866Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** The URL to the result file will be returned in the <dfn>Assembly Status JSON</dfn>. */
					robot: '/minio/store';
					secret?: string;
					sign_urls_for?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf7e6e11c27a57373Input;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bucket?: string;
					bucket_region?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG394e8baa31b7a300Input;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_number?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input;
					/** The path in your bucket to the specific file or directory. If the path points to a file, only this file will be imported. For example: `images/avatar.jpg`. If it points to a directory, indicated by a trailing slash (`/`), then all files that are direct descendants to this directory will be… */
					path:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Allows you to specify one or more byte ranges to import from the file. S3 must support range requests for this to work. **Single range**: Use a string like `"0-99"` to import bytes 0-99 (the first 100 bytes). **Multiple ranges**: Use an array like `["0-99", "200-299"]` to import multiple… */
					range?:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					recursive?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7855488313e98ad6Input;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					/** If you are new to Amazon S3, see our tutorial on [using your own S3 bucket](/docs/faq/how-to-set-up-an-amazon-s3-bucket/). <span id="minimum-s3-iam-permissions" aria-hidden="true"></span> ## Limit access Use dedicated AWS credentials in your <dfn>Template Credentials</dfn> and grant that IAM… */
					robot: '/s3/import';
					secret?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The ACL used for this file. Supports AWS’s [canned ACLs for objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl). Other S3-compatible providers may support different ACLs. The default remains `"public-read"`, which can conflict with S3 Block Public Access… */
					acl?:
						| string
						| 'authenticated-read'
						| 'aws-exec-read'
						| 'bucket-default'
						| 'bucket-owner-full-control'
						| 'bucket-owner-read'
						| 'private'
						| 'public'
						| 'public-read'
						| 'public-read-write';
					bucket?: string;
					bucket_region?: string;
					/** Calculate and submit the file's checksum in order for S3 to verify its integrity after uploading, which can help with occasional file corruption issues. Enabling this option adds to the overall execution time, as integrity checking can be CPU intensive, especially for larger files. */
					check_integrity?: string | (boolean | 'false' | 'true');
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG394e8baa31b7a300Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for this file on S3, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables). You can find a list of available headers… */
					headers?: { [key: string]: string };
					/** The host of the storage service used. This only needs to be set when the storage service used is not Amazon S3, but has a compatible API (such as hosteurope.de). The default protocol used is HTTP, for anything else the protocol needs to be explicitly specified. For example, prefix the host with… */
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					/** Set to `true` if you use a custom host and run into access denied errors. */
					no_vhost?: string | (boolean | 'false' | 'true');
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbd7de8edaf9a5866Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** If you are new to Amazon S3, see our tutorial on [using your own S3 bucket](/docs/faq/how-to-set-up-an-amazon-s3-bucket/). The URL to the result file in your S3 bucket will be returned in the <dfn>Assembly Status JSON</dfn>. A returned URL does not make a private object public or grant read… */
					robot: '/s3/store';
					secret?: string;
					/** The session token belonging to the temporary access key ID and secret access key supplied for this upload to S3 or a compatible service such as R2. The Robot does not assume a role or refresh these credentials; they must remain valid for the upload. */
					session_token?: string;
					/** This parameter provides signed URLs in the result JSON (in the `signed_url` and `signed_ssl_url` properties). The number that you set this parameter to is the URL expiry time in seconds. If this parameter is not used, no URL signing is done. */
					sign_urls_for?: string | number;
					/** Object tagging allows you to categorize storage. You can associate up to 10 tags with an object. Tags that are associated with an object must have unique tag keys. */
					tags?: { [key: string]: string };
					/** The URL prefix used for the returned URL, such as `"http://my.cdn.com/some/path/"`. */
					url_prefix?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This <dfn>Robot</dfn> allows you to run arbitrary `JavaScript` as part of the <dfn>Assembly</dfn> execution process. The <dfn>Robot</dfn> is invoked automatically when there are <dfn>Assembly Instructions</dfn> containing `${...}`: ```json { "robot": "/image/resize", "width":… */
					robot: '/script/run';
					/** A string of JavaScript to evaluate. It has access to all JavaScript features available in a modern browser environment. The script is expected to return a `JSON.stringify`-able value in the same tick, so no `await` or callbacks are allowed (yet). If the script does not finish within 1000ms it… */
					script: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0cc7dabe8c0ea9b9Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The path on your SFTP server where to search for files. If the path points to a directory, only direct descendants of this directory are imported by default. */
					path: string;
					/** The port to use for the SFTP connection. */
					port?: string | number;
					public_key?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Setting this to `true` will enable importing files from subdirectories and sub-subdirectories (etc.) of the given path. */
					recursive?: string | (boolean | 'false' | 'true');
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/sftp/import';
					user?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0cc7dabe8c0ea9b9Input;
					/** This optional parameter controls how an uploaded file's permission bits are set. You can use any string format that the `chmod` command would accept, such as `"755"`. If you don't specify this option, the file's permission bits aren't changed at all, meaning it's up to your server's… */
					file_chmod?: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ec59ddec3044dceInput;
					/** The port to use for the SFTP connection. */
					port?: string | number;
					public_key?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/sftp/store';
					/** The SSL URL of the file in the result JSON. The following [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables) are supported. */
					ssl_url_template?: string;
					/** The URL of the file in the result JSON. This may include any of the following supported [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables). */
					url_template?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The name of a Template Credential of the AI Providers type that holds your own `elevenlabs_api_key`. Only the `"elevenlabs"` provider uses it. */
					credentials?: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** Output format for the transcription. - `"text"` outputs a plain text file that you can store and process. - `"json"` outputs a JSON file containing timestamped words. When `speaker_labels` is enabled, words can include `speaker` labels and the JSON can also include grouped `segments` by speaker.… */
					format?: string | 'json' | 'meta' | 'srt' | 'text' | 'webvtt';
					/** Both `"full"` and `"list"` currently return the same complete transcription response. `"list"` remains accepted for backward compatibility. */
					granularity?: string | 'full' | 'list';
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** The maximum number of speakers to detect when `speaker_labels` is enabled. */
					max_speakers?: string | number;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Chooses the best provider based on your request. Set this to `"aws"`, `"gcp"`, `"replicate"`, or `"elevenlabs"` to force a specific provider. When set to `"auto"`, Transloadit uses `"replicate"` by default and uses `"aws"` when `speaker_labels` is enabled. If both `speaker_labels` and a nonempty… */
					provider?:
						| string
						| 'auto'
						| 'aws'
						| 'elevenlabs'
						| 'gcp'
						| 'replicate';
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** You can use the text that we return in your application, or you can pass the text down to other <dfn>Robots</dfn> to filter audio or video files that contain (or do not contain) certain content, or burn the text into images or video for example. Another common use case is automatically… */
					robot: '/speech/transcribe';
					/** Sets the spoken language for the `"aws"`, `"gcp"` and `"elevenlabs"` providers. The transcription stays in the spoken language; this parameter does not translate speech. ElevenLabs uses only the language part, such as `"de"` for `"de-DE"`, and detects the language itself when you omit this… */
					source_language?: string;
					/** When enabled, Transloadit asks the transcription provider to distinguish different speakers. JSON and meta output can then include `speaker` labels such as `"speaker_1"` on individual words, plus grouped `segments` by speaker. Text, SRT, and WebVTT output behavior is unchanged. Speaker labels… */
					speaker_labels?: string | (boolean | 'false' | 'true');
					/** Sets the spoken language hint for the `"replicate"` provider. Omit this parameter to detect the spoken language automatically. Set it to the full lowercase English language name, such as `"french"`, when the spoken language is known. Despite its name, this parameter does not translate speech.… */
					target_language?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** Words or phrases to favor during speech recognition, using the spelling you want in the output. For example, `["Transloadit", "Uppy", "tus"]` helps the provider recognize brand and product names. Supply up to 50 distinct terms, each between 1 and 100 characters after trimming surrounding… */
					vocabulary?: string | Array<string>;
			  }
			| {
					bucket?: string;
					/** The region where the bucket is located. */
					bucket_region?: string;
					/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your Supabase bucket, Key, Secret and Bucket region. While we recommend to use… */
					credentials?: string;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_number?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input;
					path: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG906d68b468db1797Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					recursive?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe757e4e8202c5271Input;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					/** The URL to the result file will be returned in the <dfn>Assembly Status JSON</dfn>. */
					robot: '/supabase/import';
					secret?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bucket?: string;
					/** The region where the bucket is located. */
					bucket_region?: string;
					/** The name of your Supabase <dfn>Template Credentials</dfn>, containing the bucket, host, key, secret, and bucket region. You can instead supply those parameters directly in the Step. For generated S3 access-key authentication, use the endpoint and S3 access keys from your Supabase project’s S3… */
					credentials?: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for this file in your Supabase Storage bucket, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables). Object Metadata can be specified using… */
					headers?: { [key: string]: string };
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbd7de8edaf9a5866Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** ## Upload as a Supabase user For [Supabase session-token authentication](https://supabase.com/docs/guides/storage/s3/authentication#session-token), supply your project ref as `key`, your project’s anon key as `secret`, and the user’s access-token JWT as `session_token`. Supabase applies the… */
					robot: '/supabase/store';
					secret?: string;
					/** The user’s Supabase access-token JWT for [session-token authentication](https://supabase.com/docs/guides/storage/s3/authentication#session-token). Use the Supabase project ref as `key` and the project’s anon key as `secret` so Supabase applies that user’s RLS policies. The JWT must remain valid… */
					session_token?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bucket?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG82d3d47d4fb2c6c9Input;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					/** The S3-compatible object storage endpoint for the OpenStack Swift service. This is required when supplying dynamic credentials directly instead of using Template Credentials. */
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_number?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input;
					/** The path in your container to the specific file or directory. If the path points to a file, only this file will be imported. For example: `images/avatar.jpg`. If it points to a directory, indicated by a trailing slash (`/`), then all files that are direct descendants of this directory will be… */
					path:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					recursive?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7855488313e98ad6Input;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/swift/import';
					secret?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The permissions used for this file. */
					acl?: string | 'private' | 'public-read';
					bucket?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG82d3d47d4fb2c6c9Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for this file in your OpenStack Swift container, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables). Object Metadata can be specified using… */
					headers?: { [key: string]: string };
					/** The S3-compatible object storage endpoint for the OpenStack Swift service. This is required when supplying dynamic credentials directly instead of using Template Credentials. */
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbd7de8edaf9a5866Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** The URL to the result file in your OpenStack Swift container will be returned in the <dfn>Assembly Status JSON</dfn>. */
					robot: '/swift/store';
					secret?: string;
					sign_urls_for?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ad339ad3190e29fInput;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The name of a Template Credential of the AI Providers type that holds your own `elevenlabs_api_key`. Only the `"elevenlabs"` provider uses it. */
					credentials?: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Which text to speak. You can also set this to `null` and supply an input text file. */
					prompt?: string | null;
					/** Chooses the best provider based on your request. Select a specific provider to override automatic selection. `"auto"` uses `"aws"` and never selects `"elevenlabs"`. */
					provider?: string | 'auto' | 'aws' | 'elevenlabs' | 'gcp';
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** You can use the audio that we return in your application, or you can pass the audio down to other <dfn>Robots</dfn> to add a voice track to a video for example. Another common use case is making your product accessible to people with a reading disability. */
					robot: '/text/speak';
					/** Supply [Speech Synthesis Markup Language](https://en.wikipedia.org/wiki/Speech_Synthesis_Markup_Language) instead of raw text, in order to gain more control over how your text is voiced, including rests and pronounciations. Please see the supported syntaxes for… */
					ssml?: string | (boolean | 'false' | 'true');
					/** The written language of the document. This will also be the language of the spoken text. The language should be specified in the [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) format, such as `"en-GB"`, `"de-DE"` or `"fr-FR"`. Please consult the list of supported languages and voices. */
					target_language?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** The gender to be used for voice synthesis. Please consult the list of supported languages and voices. */
					voice?:
						| string
						| 'female-1'
						| 'female-2'
						| 'female-3'
						| 'female-child-1'
						| 'male-1'
						| 'male-child-1';
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					provider?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb1f07cd08ec84ee9Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** You can use the text that we return in your application, or you can pass the text down to other <dfn>Robots</dfn> to add a translated subtitle track to a video for example. > [!Note] > **This <dfn>Robot</dfn> accepts only files with a `text/*` MIME-type,** including plain text and Markdown. For… */
					robot: '/text/translate';
					/** The desired language to translate from. By default, both providers will detect this automatically, but there are cases where specifying the source language prevents ambiguities. If the exact language can't be found, a generic variant can be fallen back to. For example, if you specify `"en-US"`,… */
					source_language?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3da1ea2fe6762d9aInput;
					/** The desired language to translate to. If the exact language can't be found, a generic variant can be fallen back to. For example, if you specify `"en-US"`, "en" will be used instead. Please consult the list of supported languages for each provider. */
					target_language?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3da1ea2fe6762d9aInput;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Names of Template Credentials to make available to the Robot. When using your own AI provider keys, you pay the provider directly and Transloadit charges a fee equal to 30% of the provider cost, with a minimum fee of $0.0005 per request. */
					credentials?:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					/** Beta cited-field extraction. Set extract: ["text"] on /document/extract. Connect the source PDF and its unmodified json_layout result in one bundle: use: { steps: [":original", "layout"], bundle_steps: true, group_by_original: true }. For converted documents, replace :original with the PDF… */
					document_fields?:
						| string
						| {
								/** Run a separate model request to assess whether the cited text supports each field. This adds a separately billed model request and is not calibrated confidence. */
								verify?: string | (boolean | 'false' | 'true');
						  };
					/** Beta semantic document segmentation, mutually exclusive with document_fields and schema. Bundle one source PDF and its unchanged full json_layout using the same use configuration as document_fields, with extract: ["text"] on /document/extract. Every original page must occur exactly once in the… */
					document_segments?:
						| string
						| {
								/** Accepted category labels; unknown remains available when none fits. Surrounding whitespace is trimmed; labels must contain 1–100 Unicode code points after trimming. */
								categories?: string | Array<string>;
								/** Export confident page segments as PDFs alongside the JSON manifest. Uncertain boundaries fail before any PDF is exported. */
								export_pdf?: string | (boolean | 'false' | 'true');
								/** Partition original pages or top-level layout block occurrences. Block mode returns source locators without PDF exports. */
								granularity?: string | 'block' | 'page';
						  };
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					format?: string | 'json' | 'meta' | 'text';
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** The MCP servers to use for tool calling. The servers must be reachable from Transloadit's workers, not just from your own network. Use `headers` to pass server-specific auth (for example `Authorization: Bearer <token>`). For Transloadit's MCP server: Bearer tokens minted via `/token` satisfy… */
					mcp_servers?:
						| string
						| Array<
								| string
								| {
										/** Optional allowlist of tool names to expose from this MCP server. If omitted, all tools exposed by the server are available to the model. */
										allowed_tools?: string | Array<string>;
										auth?: string | 'transloadit';
										headers?: { [key: string]: string };
										type: string | 'http' | 'sse';
										url: string;
								  }
						  >;
					/** The prompt, or message history to send to the LLM. */
					messages:
						| string
						| string
						| (
								| string
								| Array<
										| string
										| (
												| (
														| {
																content: string;
																experimental_providerMetadata?: TransloaditJsonValue;
																providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																role: 'system';
														  }
														| {
																content: string;
																experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																providerOptions?: TransloaditJsonValue;
																role: 'system';
														  }
														| {
																content: string;
																experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																providerOptions: null;
																role: 'system';
														  }
												  )
												| (
														| {
																content: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG57151aa7628546cbInput;
																experimental_providerMetadata?: TransloaditJsonValue;
																providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																role: 'user';
														  }
														| {
																content: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG57151aa7628546cbInput;
																experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																providerOptions?: TransloaditJsonValue;
																role: 'user';
														  }
														| {
																content: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG57151aa7628546cbInput;
																experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																providerOptions: null;
																role: 'user';
														  }
												  )
												| (
														| {
																content: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc1064938e28a9216Input;
																experimental_providerMetadata?: TransloaditJsonValue;
																providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																role: 'assistant';
														  }
														| {
																content: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc1064938e28a9216Input;
																experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																providerOptions?: TransloaditJsonValue;
																role: 'assistant';
														  }
														| {
																content: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc1064938e28a9216Input;
																experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																providerOptions: null;
																role: 'assistant';
														  }
												  )
												| (
														| {
																content: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa80fae6e5603c04eInput;
																experimental_providerMetadata?: TransloaditJsonValue;
																providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																role: 'tool';
														  }
														| {
																content: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa80fae6e5603c04eInput;
																experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																providerOptions?: TransloaditJsonValue;
																role: 'tool';
														  }
														| {
																content: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa80fae6e5603c04eInput;
																experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
																providerOptions: null;
																role: 'tool';
														  }
												  )
										  )
								  >
						  );
					/** `auto` keeps the default model for fileless or text-only requests. For PDFs and images from `use`, it prefers compatible customer keys over enabled shared keys. The Robot admits any bundle with at least one text, PDF, PNG, JPEG, GIF, or WebP file and skips unsupported-only bundles. Outside… */
					model?:
						| string
						| (
								| string
								| 'anthropic/claude-4-opus-20250514'
								| 'anthropic/claude-4-sonnet-20250514'
								| 'anthropic/claude-fable-5'
								| 'anthropic/claude-fable-5-1'
								| 'anthropic/claude-opus-4-20250514'
								| 'anthropic/claude-opus-4-5'
								| 'anthropic/claude-opus-4-6'
								| 'anthropic/claude-opus-4-7'
								| 'anthropic/claude-opus-4-8'
								| 'anthropic/claude-opus-5'
								| 'anthropic/claude-opus-5-5'
								| 'anthropic/claude-sonnet-4-20250514'
								| 'anthropic/claude-sonnet-4-5'
								| 'anthropic/claude-sonnet-4-6'
								| 'anthropic/claude-sonnet-5'
								| 'anthropic/claude-sonnet-5-5'
								| 'google/gemini-2.5-pro'
								| 'google/gemini-4-neon'
								| 'moonshot/kimi-k2'
								| 'openai/chatgpt-4o-latest'
								| 'openai/gpt-4.1-2025-04-14'
								| 'openai/gpt-4o-audio-preview'
								| 'openai/gpt-5.2'
								| 'openai/gpt-5.2-2025-12-11'
								| 'openai/gpt-5.2-chat-latest'
								| 'openai/gpt-5.2-pro'
								| 'openai/gpt-5.4'
								| 'openai/gpt-5.4-mini'
								| 'openai/gpt-5.4-nano'
								| 'openai/gpt-5.5'
								| 'openai/gpt-5.6-sol'
								| 'openai/gpt-6-astra'
								| 'openai/gpt-6.1-sol'
								| 'openai/gpt-6.2-astra'
								| 'openai/gpt-6.2-sol'
								| 'openai/gpt-audio'
								| 'openai/gpt-audio-2025-08-28'
								| 'openai/o3-2025-04-16'
						  )
						| (string | 'auto');
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Controls how much effort the model spends on reasoning. Higher values produce more thorough responses but cost more tokens. Applies to reasoning-capable models (OpenAI o-series, GPT-5.x, GPT-6, Anthropic Claude with thinking, and Google Gemini 2.5 Pro and Gemini 4 Neon). On… */
					reasoning_effort?: string | 'high' | 'low' | 'medium' | 'xhigh';
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_messages?: string | 'all' | 'last';
					/** ## Analyze files with an LLM Connect an input Step explicitly with `use`. Text files are read into the conversation automatically. Use PDF, PNG, JPEG, GIF, or WebP. GIFs require a compatible Claude model; for animated GIFs, Claude analyzes only the first frame, so extract frames upstream (for… */
					robot: '/ai/chat';
					/** The JSON Schema that the LLM should output */
					schema?: string;
					/** Set the system/developer prompt, if the model allows it. If this prompt contains literal documentation or code examples with `${...}` syntax, set `interpolate.system_message` to `false`. */
					system_message?: string;
					/** Use Transloadit-provided credentials for testing. Transloadit bills the provider cost plus a 30% markup, with a minimum markup of $0.0005 per request. */
					test_credentials?: string | (boolean | 'false' | 'true');
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bucket?: string;
					/** The region of your Tigris bucket. This is optional as it can often be derived. */
					bucket_region?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8fb621037216d9bdInput;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_number?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input;
					path: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG906d68b468db1797Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					recursive?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7855488313e98ad6Input;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/tigris/import';
					secret?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The permissions used for this file. */
					acl?: string | 'private' | 'public-read';
					bucket?: string;
					/** The region of your Tigris bucket. This is optional as it can often be derived. */
					bucket_region?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8fb621037216d9bdInput;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for this file on Tigris, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables). Object Metadata can be specified using `x-amz-meta-*` headers.… */
					headers?: { [key: string]: string };
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbd7de8edaf9a5866Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/tigris/store';
					secret?: string;
					sign_urls_for?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf7e6e11c27a57373Input;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** When enabled, use the HIPAA-compliant Smart CDN pricing profile for this delivery step (20% lower price factor). When disabled, the non-HIPAA baseline price factor applies. */
					enable_hipaa_compliance?: string | (boolean | 'false' | 'true');
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** When you want Transloadit to transform files on the fly, this <dfn>Robot</dfn> can cache and deliver the results close to your end-user, saving on latency and encoding volume. The use of this <dfn>Robot</dfn> is implicit when you use the <code>tlcdn.com</code> domain. */
					robot: '/tlcdn/deliver';
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Chooses how to handle an existing destination. By default, an occupied path fails. Select `rename` to allocate a different filename, or `overwrite` to create a new version of the existing asset. Always save the returned asset identity, version and final path. */
					conflict_strategy?: string | 'error' | 'overwrite' | 'rename';
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Sets the destination path inside your Transloadit Storage workspace, relative to its root: a filename, or folders and a filename such as `website/hero.jpg`. Folders that do not exist yet are created. Repeated interior slashes are collapsed after variable interpolation. For example,… */
					path?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Leave `result` unset or set it to `true` on this Storage Step. Setting `result: false` here can omit stored entries, including asset and version IDs, from the Assembly Status JSON even though the files are stored. Stored results appear under their producing Step in the Assembly Status JSON, or… */
					result?: string | (boolean | 'false' | 'true');
					/** Stores each input privately in Transloadit Storage. After `ASSEMBLY_COMPLETED`, save the stored result from `results[producingStep][i]` with your application's owner or project record. Keep its `workspace`, `asset_id`, `version_id` and returned `path`. A Step storing `:original` reports in… */
					robot: '/transloadit/store';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Create <dfn>Template Credentials</dfn> for this <dfn>Robot</dfn> in your [Transloadit account](/c/template-credentials/) and use the name of the <dfn>Template Credentials</dfn> as this parameter's value. For this <dfn>Robot</dfn>, use the HTTP template, which allows request headers to be passed… */
					credentials?: string;
					/** The URL of the Tus-compatible server, which you're uploading files to. */
					endpoint: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** Optional extra headers outside of the <dfn>Template Credentials</dfn> can be passed along within this parameter. Although, we recommend to exclusively use <dfn>Template Credentials</dfn>, this may be necessary if you're looking to use dynamic credentials, which isn't a feature supported by… */
					headers?: { [key: string]: string };
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Metadata to pass along to destination. Includes some file info by default. */
					metadata?: { [key: string]: string };
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/tus/store';
					/** The SSL URL of the file in the <dfn>Assembly Status JSON</dfn>. The following [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables) are supported. If this is not specified, the upload URL specified by the destination server will be used instead, as long as it starts with… */
					ssl_url_template?: string;
					/** The URL of the file in the <dfn>Assembly Status JSON</dfn>. The following [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables) are supported. If this is not specified, the upload URL specified by the destination server will be used instead. */
					url_template?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Transloadit handles file uploads by default, so specifying this <dfn>Robot</dfn> is optional. It can still be a good idea to define this <dfn>Robot</dfn>, though. It makes your <dfn>Assembly Instructions</dfn> explicit, and allows you to configure exactly how uploads should be handled. For… */
					robot: '/upload/handle';
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** When set to `true` and using the `"hls"` technique, audio-only input files are treated as alternate audio renditions instead of standalone stream variants. This enables players to offer audio track selection (e.g. for multiple languages). Audio-only files are listed as `#EXT-X-MEDIA:TYPE=AUDIO`… */
					audio_group?: string | (boolean | 'false' | 'true');
					/** Determines whether you want closed caption support when using the `"hls"` technique. */
					closed_captions?: string | (boolean | 'false' | 'true');
					/** Custom FFmpeg options are supported for the `"hls"` and `"cmaf"` techniques. Non-empty custom options are rejected for `"dash"`, the default technique. These options apply to the packaging command, which copies the input streams by default. Set encoding options, such as keyframe intervals, in… */
					ffmpeg?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1a7c5127c7d3ed03Input;
					/** Selects the FFmpeg stack for packaging. Defaults to `"v7.0.0"`. This Robot always uses at least `"v7.0.0"`; older stack selections are upgraded automatically. */
					ffmpeg_stack?: string | (string | 'v6' | 'v7' | 'v8') | string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** This parameter has no effect on this Robot. Set the rendition height in the preceding [🤖/video/encode](/docs/robots/video-encode/) Step. */
					height?: (string | number) | null;
					/** Only used when `technique` is `"cmaf"`. Defines the filename for the generated HLS master playlist. The default is `"playlist.m3u8"`. */
					hls_playlist_name?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The filename for the generated manifest/playlist file. The default is `"playlist.mpd"` if your `technique` is `"dash"`, and `"playlist.m3u8"` if your `technique` is `"hls"`. For `"cmaf"`, this value names the MPEG-Dash manifest and defaults to `"playlist.mpd"`. */
					playlist_name?: string;
					/** This parameter has no effect on this Robot. Set the encoding preset in the preceding [🤖/video/encode](/docs/robots/video-encode/) Step. */
					preset?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf42fef3fe361b5c2Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This <dfn>Robot</dfn> accepts all types of video files and audio files. Do not forget to use <dfn>Step</dfn> bundling in your `use` parameter to make the <dfn>Robot</dfn> work on several input files at once. This <dfn>Robot</dfn> is normally used in combination with… */
					robot: '/video/adaptive';
					/** The duration for each segment in seconds. When omitted, defaults to 4 seconds for MPEG-Dash and CMAF, and 10 seconds for HLS. */
					segment_duration?: string | number;
					/** Determines which streaming technique should be used. Supports `"dash"` for MPEG-Dash, `"hls"` for HTTP Live Streaming and `"cmaf"` for FFmpeg-based CMAF output with both MPEG-Dash and HLS manifests that reference the same fMP4 segments. */
					technique?: string | 'cmaf' | 'dash' | 'hls';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** This parameter has no effect on this Robot. Set the rendition width in the preceding [🤖/video/encode](/docs/robots/video-encode/) Step. */
					width?: (string | number) | null;
			  }
			| {
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** What should be done with the video file. A value of `"extract"` means video artwork will be extracted. A value of `"insert"` means the provided image will be inserted as video artwork. */
					method?: string | 'extract' | 'insert';
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec0e42dafe4deb33Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This <dfn>Robot</dfn> extracts or inserts cover artwork in video files. For extraction, it uses the image format embedded within the video file — most often, this is JPEG. If you need the image in a different format, pipe the result into [🤖/image/resize](/docs/robots/image-resize/). For… */
					robot: '/video/artwork';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** When concatenating at least two files, a positive value fades out the audio of each input and fades in every input after the first. There is no fade-in at the beginning of the output, but the fade-out is also applied to the last input. The value is a duration in seconds. For example, `0.5` means… */
					audio_fade_seconds?: string | number;
					/** When set to `true`, the concatenated video will contain a chapter marker where each input video starts in the output. Each chapter will be titled with the basename of the corresponding input video file. When a `transition` is enabled, the incoming clip’s chapter starts at the beginning of its… */
					chapter_markers?: string | (boolean | 'false' | 'true');
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					height?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1a5b8b84abd316daInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa559d4021185cd51Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** > [!Note] > Input videos may have differing dimensions and streams - the Robot can handle this fine. It will pre-transcode the input videos if necessary before concatenation at no additional cost. It’s possible to concatenate a virtually infinite number of video files using… */
					robot: '/video/concat';
					sort_by?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe3cb0b675a5829d9Input;
					/** Specifies the transition effect to apply between concatenated video clips. - `"none"` (default): No transition effect. Videos are joined end-to-end. - `"crossfade"`: Applies a crossfade transition where the end of one clip gradually blends into the beginning of the next clip. Both video and… */
					transition?: string | 'crossfade' | 'fade_to_black' | 'none';
					/** The duration of the transition effect in seconds. Only applies when `transition` is set to `"crossfade"` or `"fade_to_black"`. For example, a value of `1.0` creates a 1-second transition between clips. The value can be a float for sub-second precision (e.g., `0.5` for 500 milliseconds) and must… */
					transition_duration?: string | number;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** When concatenating at least two files, a positive value fades out the video of each input and fades in every input after the first. There is no fade-in at the beginning of the output, but the fade-out is also applied to the last input. The value is a duration in seconds. For example, `0.5` means… */
					video_fade_seconds?: string | number;
					width?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbe9526c2c56bd078Input;
			  }
			| {
					background?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG23e6ba2c8b86ad0fInput;
					chunk_duration?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG6c28ce3edc6347bdInput;
					crop?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdd60eb8472ebc847Input;
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					font_color?: string;
					font_size?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					height?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1a5b8b84abd316daInput;
					/** Enables hinting for mp4 files, for RTP/RTSP streaming. */
					hint?: string | (boolean | 'false' | 'true');
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa559d4021185cd51Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** See the [available resize strategies](/docs/topics/resize-strategies/). */
					resize_strategy?:
						| string
						| 'crop'
						| 'fillcrop'
						| 'fit'
						| 'min_fit'
						| 'pad'
						| 'stretch';
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** The /video/encode Robot is a versatile tool for video processing that handles transcoding, resizing, and watermarking. It supports various formats including modern standards like HEVC (H.265), and provides features such as presets for common devices, custom FFmpeg parameters for powerusers,… */
					robot: '/video/encode';
					rotate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG502090b1169034f7Input;
					segment?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe18e158a58bfd1cbInput;
					segment_duration?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGd24404f9259aaaeaInput;
					/** The name used for the final segment. Available variables are `${segment_prefix}`, `${segment_number}` and `${segment_id}` (which is a UUIDv4 without dashes). */
					segment_name?: string;
					segment_prefix?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG748d7f0c859d5c95Input;
					/** Delta to apply to segment duration. This is optional and allows fine-tuning of segment boundaries. */
					segment_time_delta?: string | number;
					text_background_color?: string;
					turbo?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb3290413e025afc3Input;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					watermark_duration?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3e501b3ccb82c750Input;
					/** The opacity of the watermark. Valid values are between `0` (invisible) and `1.0` (full visibility). */
					watermark_opacity?: string | number;
					watermark_position?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5599e1a393aa0656Input;
					watermark_resize_strategy?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG92f5fdd02d0840e8Input;
					/** The size of the watermark, as a percentage, such as `"50%"`. How the watermark is resized greatly depends on the `watermark_resize_strategy`. */
					watermark_size?: string;
					/** The delay in seconds from the start of the video for the watermark to appear. By default the watermark is immediately shown. */
					watermark_start_time?: string | number;
					watermark_url?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9e2ca475c049121Input;
					watermark_x_offset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4f7640a8fea2c9b6Input;
					watermark_y_offset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG6721e4d0280e928cInput;
					width?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbe9526c2c56bd078Input;
					zoom?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7aba015db1b551b2Input;
			  }
			| {
					/** Aspect ratio for lightricks/ltx-video without an input image. */
					aspect_ratio?: string;
					/** Unsupported by current models; omit it. */
					camera_motion?: string;
					/** Unsupported by current models; omit it. */
					duration?: string | number;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** Format of the generated video. */
					format?: string | 'mp4';
					/** Frames per second for tencent/hunyuan-video. */
					fps?: string | number;
					/** Pixel height for tencent/hunyuan-video. */
					height?: string | number;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Video model; defaults to minimax/video-01. Unsupported settings return VIDEO_GENERATE_VALIDATION since 2026-11-16. MiniMax outputs are about six seconds. */
					model?: string;
					/** Unsupported by current models; omit it. */
					motion_amount?: string | number;
					/** Content to avoid (lightricks/ltx-video). */
					negative_prompt?: string;
					/** Number of video variants to generate. */
					num_outputs?: string | number;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The prompt describing the desired video content. */
					prompt: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Unsupported by current models; omit it. */
					reference_strength?: string | number;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/video/generate';
					/** Seed for the random number generator. */
					seed?: string | number;
					/** Unsupported by current models; omit it. */
					style?: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** Pixel width for tencent/hunyuan-video. */
					width?: string | number;
			  }
			| {
					/** When merging a video and an audio file, and when merging images and an audio file to generate a video, this is the desired delay in seconds for the audio file to start playing. Imagine you merge a video file without sound and an audio file, but you wish the audio to start playing after 5 seconds… */
					audio_delay?: string | number;
					background?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG23e6ba2c8b86ad0fInput;
					/** When merging images to generate a video or when merging audio and video this is the desired target duration in seconds. The float value can take one decimal digit. If you want all images to be displayed exactly once, then you can set the duration according to this formula: `duration =… */
					duration?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput | null;
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** When merging an image sequence, this is the input frame rate. It defaults to `1/5`, which displays each image for 5 seconds. A value of `5` displays five images per second. For sequences, `image_durations` takes precedence when provided. Use a positive whole number or a fraction such as… */
					framerate?: string | (string | number) | string;
					height?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1a5b8b84abd316daInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					/** When merging images to generate a video this allows you to define how long (in seconds) each image will be shown inside of the video. So if you pass 3 images and define `[2.4, 5.6, 9]` the first image will be shown for 2.4s, the second image for 5.6s and the last one for 9s. The `duration`… */
					image_durations?:
						| string
						| Array<TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput>;
					/** The URL of an image to be merged with the audio or video. When this parameter is provided, the robot will download the image from the URL and merge it with the other media. */
					image_url?: string;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Determines whether the shorter media file should be looped to match the duration of the longer one. For example, if you merge a 1-minute video with a 3-minute audio file and enable this option, the video will play three times in a row to match the audio length. */
					loop?: string | (boolean | 'false' | 'true');
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Play one video over another for an interval. Supply two video inputs with `use`, naming one `base` and the other `overlay` with `as`. Set `bundle_steps` to `true` to process the pair together. The overlay is centered at its original size and clipped to the base picture. Playback starts from the… */
					overlay?:
						| string
						| {
								/** Overlay audio gain. Use `0` to mute it or `1` for its original level. Lower the gain if the mixed audio clips. */
								audio_mix?: string | number;
								/** How long the overlay can play, in seconds. Each stream stops when it runs out. */
								duration: string | number;
								/** Time in seconds for the overlay to fade in from transparent video and silence. */
								fade_in?: string | number;
								/** Time in seconds for the overlay to fade out as the requested interval ends. */
								fade_out?: string | number;
								/** When the overlay starts on the base timeline, in seconds. */
								offset: string | number;
						  };
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa559d4021185cd51Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** Determines whether the audio of the video should be replaced with a provided audio file. */
					replace_audio?: string | (boolean | 'false' | 'true');
					/** If the given width/height parameters are bigger than the input image's dimensions, then the `resize_strategy` determines how the image will be resized to match the provided width/height. See the [available resize strategies](/docs/topics/resize-strategies/). */
					resize_strategy?:
						| string
						| 'crop'
						| 'fillcrop'
						| 'fit'
						| 'min_fit'
						| 'pad'
						| 'stretch';
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** When concatenating videos end-to-end, all inputs must have the same width and height, with or without a `transition`. For joining clips, use [🤖/video/concat](/docs/robots/video-concat/), which pre-transcodes inputs to matching specifications when needed. When both `preset` and `ffmpeg` are… */
					robot: '/video/merge';
					sort_by?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe3cb0b675a5829d9Input;
					/** The type of transition effect to apply between concatenated video clips. Only applies when concatenating multiple videos (using `video_1`, `video_2`, etc. or `pre_roll`/`post_roll` inputs). - `"none"` — No transition effect. Videos are joined end-to-end. - `"crossfade"` — A gradual blend from… */
					transition?: string | 'crossfade' | 'fade_to_black' | 'none';
					/** The duration of the transition effect in seconds. Only applies when `transition` is not `"none"`. Supports float values (e.g., `0.5` for a 500ms transition) and must be greater than `0` whenever transitions are enabled. The applied transition is automatically capped at half of the shorter clip… */
					transition_duration?: string | number;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** Stacks the input media vertically. All streams need to have the same pixel format and width - so consider using a [/video/encode](/docs/robots/video-encode/) <dfn>Step</dfn> before using this parameter to enforce this. */
					vstack?: string | (boolean | 'false' | 'true');
					width?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbe9526c2c56bd078Input;
			  }
			| {
					/** Controls which file is generated. For example, if the parameter is unset, a multivariant playlist referencing the variants is generated. */
					asset?: string;
					/** Specifies from which URL parameter the asset parameter value is taken and which URL parameter to use when generating playlist files. */
					asset_param_name?: string;
					/** Specifies which variants, defined in the variants parameter, are enabled. Non-enabled variants will not be included in the multivariant playlist. */
					enabled_variants?:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/video/ondemand';
					/** The duration of each segment in seconds. */
					segment_duration?: string | number;
					/** When signing URLs is enabled, the URLs in the generated playlist files will be signed. This parameter specifies the duration (in seconds) that the signed URLs will remain valid. For URL Transform requests, child URL expiry is also capped at the incoming URL’s expiry. Use the modern `sig` + `exp`… */
					sign_urls_for?: string | number;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** Defines the variants the video player can choose from. The keys are the names of the variant as they will appear in the generated playlists and URLs. */
					variants: {
						[key: string]:
							| string
							| {
									background?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG23e6ba2c8b86ad0fInput;
									chunk_duration?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG6c28ce3edc6347bdInput;
									crop?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdd60eb8472ebc847Input;
									ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
									ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
									height?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1a5b8b84abd316daInput;
									/** Enables hinting for mp4 files, for RTP/RTSP streaming. */
									hint?: string | (boolean | 'false' | 'true');
									preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa559d4021185cd51Input;
									/** See the [available resize strategies](/docs/topics/resize-strategies/). */
									resize_strategy?:
										| string
										| 'crop'
										| 'fillcrop'
										| 'fit'
										| 'min_fit'
										| 'pad'
										| 'stretch';
									rotate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG502090b1169034f7Input;
									segment?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe18e158a58bfd1cbInput;
									segment_duration?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGd24404f9259aaaeaInput;
									/** The name used for the final segment. Available variables are `${segment_prefix}`, `${segment_number}` and `${segment_id}` (which is a UUIDv4 without dashes). */
									segment_name?: string;
									segment_prefix?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG748d7f0c859d5c95Input;
									/** Delta to apply to segment duration. This is optional and allows fine-tuning of segment boundaries. */
									segment_time_delta?: string | number;
									turbo?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb3290413e025afc3Input;
									watermark_duration?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3e501b3ccb82c750Input;
									/** The opacity of the watermark. Valid values are between `0` (invisible) and `1.0` (full visibility). */
									watermark_opacity?: string | number;
									watermark_position?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5599e1a393aa0656Input;
									watermark_resize_strategy?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG92f5fdd02d0840e8Input;
									/** The size of the watermark, as a percentage, such as `"50%"`. How the watermark is resized greatly depends on the `watermark_resize_strategy`. */
									watermark_size?: string;
									/** The delay in seconds from the start of the video for the watermark to appear. By default the watermark is immediately shown. */
									watermark_start_time?: string | number;
									watermark_url?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9e2ca475c049121Input;
									watermark_x_offset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4f7640a8fea2c9b6Input;
									watermark_y_offset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG6721e4d0280e928cInput;
									width?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbe9526c2c56bd078Input;
									zoom?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7aba015db1b551b2Input;
							  };
					};
			  }
			| {
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					height?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1a5b8b84abd316daInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa559d4021185cd51Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Splits a video into multiple segments based on an array of from/to durations. Each segment produces a separate output file. This is useful for cutting a video into parts, for example to insert ads later via [🤖/video/concat](/docs/robots/video-concat/). For iPhone videos with spatial audio, see… */
					robot: '/video/split';
					segments:
						| string
						| Array<TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG49ecd5004746e391Input>;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					width?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbe9526c2c56bd078Input;
			  }
			| {
					/** Specifies whether the subtitle text should be bold. Only applies to burned subtitles. The default is `false`. With `"style": "social"`, the default is `true`; an explicit `false` overrides the style. */
					bold?: string | (boolean | 'false' | 'true');
					/** The color for the subtitle border. The default is opaque black. Only applies to burned subtitles. Use `"rgb"`, `"rrggbb"`, or `"aarrggbb"` format, optionally prefixed with `#`. Three-digit colors are expanded to six digits. Colors without alpha are fully opaque. For eight-digit colors, the first… */
					border_color?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input
						| string;
					/** Specifies the style of the subtitle. Use the `border_color` parameter to specify the color of the border. */
					border_style?: string | 'box' | 'outline' | 'shadow';
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					/** The font family to use. Also includes boldness and style of the font. The default is Arial. With `"style": "social"`, the default is Poppins, using its ExtraBold weight for JSON captions. An explicit font overrides the style. [Here](/docs/supported-formats/fonts/) is a list of all supported fonts. */
					font?: string;
					/** The color of the subtitle text. Only applies to burned subtitles. Use `"rgb"`, `"rrggbb"`, or `"aarrggbb"` format, optionally prefixed with `#`. Three-digit colors are expanded to six digits. Colors without alpha are fully opaque. For eight-digit colors, the first two digits specify transparency… */
					font_color?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input
						| string;
					/** Specifies the size of the text in the 288-pixel subtitle coordinate space, scaled with the video height. The default is 16. With `"style": "social"`, the default is 54. For social JSON captions, an omitted value scales this default with the shorter side of the video, increases it by 18% for… */
					font_size?: string | number;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					height?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1a5b8b84abd316daInput;
					/** The accent color of the active word in JSON subtitles. Only applies to burned JSON subtitles. With `"style": "social"`, the previous word stays highlighted through short gaps until the next word or caption starts. Without the social style, gaps use `font_color` for the entire caption. Use… */
					highlight_color?:
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input
						| string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Specifies whether the subtitle text should be italic. Only applies to burned subtitles. */
					italic?: string | (boolean | 'false' | 'true');
					/** Specifies if existing subtitles in the input file should be kept or be replaced by the new subtitle. Only used if the subtitles are external. Set this to `true` when chaining multiple `/video/subtitle` Steps to add several subtitle streams (e.g. different languages) to the same video. */
					keep_subtitles?: string | (boolean | 'false' | 'true');
					/** Specifies the language of the subtitle stream using a three-letter language code (e.g. `"eng"`, `"deu"`, `"spa"`). Only used if the subtitles are external. When adding multiple subtitle streams, set a different language for each stream so that video players can offer language selection. */
					language?: (TransloaditJsonValue | string) | null;
					/** The target maximum number of timestamped JSON words shown in a caption. Captions break earlier at sentence-ending punctuation or pauses longer than 0.4 seconds. With `"style": "social"`, a trailing English function word such as “by,” “to,” or “the” moves to the next caption when possible. Short… */
					max_words_per_caption?: string | number;
					/** Specifies a human-readable name for the subtitle track (e.g. `"English"`, `"Deutsch"`, `"Español"`). Only used if the subtitles are external. This name is displayed in video player subtitle menus alongside the language. */
					name?: (TransloaditJsonValue | string) | null;
					/** Specifies the width of the text outline in the 288-pixel subtitle coordinate space, scaled with the video height. Numeric strings such as `"4"` are also accepted. Only applies to burned subtitles with `"outline"` or `"box"` border styles. If omitted or `null`, the default width is used (2 with… */
					outline_width?: (TransloaditJsonValue | (string | number)) | null;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** Specifies the position of the subtitles. With `"style": "social"`, the default bottom position places JSON captions in the lower third, with extra bottom clearance on portrait video. An explicit value overrides the style. */
					position?:
						| string
						| 'bottom'
						| 'bottom-left'
						| 'bottom-right'
						| 'center'
						| 'left'
						| 'right'
						| 'top'
						| 'top-left'
						| 'top-right';
					preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa559d4021185cd51Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** This <dfn>Robot</dfn> supports SRT, VTT, ASS, and the timestamped JSON output of `/speech/transcribe` with `"format": "json"`. Pass the video as `"video"` and the transcript as `"subtitles"` in the `use` parameter. JSON words are grouped into captions and converted to ASS for burned word… */
					robot: '/video/subtitle';
					/** Accent colors per speaker for burned JSON subtitles from `/speech/transcribe` with `speaker_labels`. The first color highlights `speaker_1`, the second `speaker_2`, and so on, repeating when there are more speakers. Words without a speaker use `highlight_color`. Captions always break when the… */
					speaker_colors?:
						| string
						| Array<
								| string
								| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input
								| string
						  >;
					/** Applies a ready-made appearance for burned subtitles: heavy Poppins text, a thick outline, and a soft black shadow. JSON captions render in uppercase in the lower third. By default, JSON font sizing uses the shorter side of the video and fits each caption within the safe width, preferring one… */
					style?: string | 'social';
					/** Determines if subtitles are added as a separate stream to the video (value `"external"`) that then can be switched on and off in your video player, or if they should be burned directly into the video (value `"burned"` or `"burn"`) so that they become part of the video stream. */
					subtitles_type?: string | 'burn' | 'burned' | 'external';
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					width?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbe9526c2c56bd078Input;
			  }
			| {
					/** The background color of the resulting thumbnails in the `"rrggbbaa"` format (red, green, blue, alpha) when used with the `"pad"` resize strategy. The default color is opaque black. */
					background?: string;
					/** The number of thumbnails to be extracted. As some videos have incorrect durations, the actual number of thumbnails generated may be less in rare cases. The maximum number of thumbnails we currently allow is 999. When `smart` is `false`, the thumbnails are taken at regular intervals. For example,… */
					count?: string | number;
					ffmpeg?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput;
					ffmpeg_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** The format of the extracted thumbnail. Supported values are `"jpg"`, `"jpeg"` and `"png"`. Even if you specify the format to be `"jpeg"` the resulting thumbnails will have a `"jpg"` file extension. */
					format?: string | 'jpeg' | 'jpg' | 'png';
					/** The thumbnail height in pixels, capped like `width`. Omit or use `null` for the original height. */
					height?: (string | number) | null;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					/** Specifies the input codec to use when decoding the video. This is useful for videos with special codecs that require specific decoders. */
					input_codec?: string;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** An array of offsets representing seconds of the file duration, such as `[ 2, 45, 120 ]`. Millisecond durations of a file can also be used by using decimal place values. For example, an offset from 1250 milliseconds would be represented with `1.25`. Offsets can also be percentage values such as… */
					offsets?:
						| (
								| string
								| (
										| string
										| Array<TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput>
								  )
								| (string | Array<string>)
						  )
						| null;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** One of the [available resize strategies](/docs/topics/resize-strategies/). */
					resize_strategy?:
						| string
						| 'crop'
						| 'fillcrop'
						| 'fit'
						| 'min_fit'
						| 'pad'
						| 'stretch';
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Set `smart: true` to select strong preview images with AI instead of taking frames only at regular intervals. The Robot scores candidate frames for clarity, brightness, composition, faces, expressions, action, and visual interest, then returns the best `count` frames in chronological order.… */
					robot: '/video/thumbs';
					/** Forces the video to be rotated by the specified degree integer. Currently, only multiples of 90 are supported. We automatically correct the orientation of many videos when the orientation is provided by the camera. This option is only useful for videos requiring rotation because it was not… */
					rotate?:
						| string
						| (string | 0)
						| (string | 90)
						| (string | 180)
						| (string | 270)
						| (string | 360);
					/** When set to `true`, enables AI-powered smart thumbnail selection. Instead of returning thumbnails at regular intervals, the Robot will analyze candidate frames and select the most visually appealing ones. The AI evaluates frames based on: - Visual clarity (avoiding blurry or dark frames) -… */
					smart?: string | (boolean | 'false' | 'true');
					/** The maximum size of the candidate pool when `smart` is `true`. The Robot analyzes up to three candidates per requested thumbnail, capped by this value, but it will never analyze fewer candidates than the requested `count`. A higher number may yield better results but increases processing time… */
					smart_max_candidates?: string | number;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** The width of the thumbnail, in pixels. Omit or use `null` for the original width of the video. */
					width?: (string | number) | null;
			  }
			| {
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf07d7cd738d01fecInput;
					/** The number of files to import per page. Maximum is 100 as per Vimeo API limits. */
					files_per_page?: string | number;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The page number to import from. Vimeo API uses pagination for large result sets. */
					page_number?: string | number;
					/** The Vimeo API path to import from. The most common paths are: - `me/videos`: Your own videos - `me/likes`: Videos you've liked - `me/albums/:album_id/videos`: Videos from a specific album - `me/channels/:channel_id/videos`: Videos from a specific channel - `me/groups/:group_id/videos`: Videos… */
					path?:
						| string
						| string
						| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					/** The quality of the video to import. Use `source` for the original upload. Source availability depends on video permissions, your Vimeo account, the access token’s `video_files` scope, and whether Vimeo has retained the source file. The import fails with an error if the source file is unavailable. */
					rendition?:
						| string
						| '1080p'
						| '240p'
						| '360p'
						| '540p'
						| '720p'
						| 'source';
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/vimeo/import';
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** Controls access permissions for the video. Here are the valid values: - `"anybody"` — anyone can access the video. - `"contacts"` — only those who follow the owner on Vimeo can access the video. - `"disable"` — the video is embeddable, but it's hidden on Vimeo and can't be played. - `"nobody"` —… */
					acl?:
						| string
						| 'anybody'
						| 'contacts'
						| 'disable'
						| 'nobody'
						| 'password'
						| 'unlisted'
						| 'users';
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf07d7cd738d01fecInput;
					/** The description of the video to be displayed on Vimeo. */
					description: string;
					/** Whether or not the video can be downloaded from the Vimeo website. Only set this to `true` if you have unlocked this feature in your Vimeo accounting by upgrading to their "Pro" plan. If you use it while on their Freemium plan, the Vimeo API will return an `"Invalid parameter supplied"` error. */
					downloadable?: string | (boolean | 'false' | 'true');
					/** The ID of the folder to which the video is uploaded. When visiting one of your folders, the URL is similar to `https://vimeo.com/manage/folders/xxxxxxxx`. The folder_id would be `"xxxxxxxx"`. */
					folder_id?: string | null;
					/** Deprecated. Please use `folder_id` instead. The URI of the folder to which the video is uploaded. */
					folder_uri?: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					/** The password to access the video if `acl` is `"password"`. */
					password?: string;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** ## Getting started Create [Template Credentials](https://transloadit.com/c/template-credentials/) using Vimeo OAuth for uploads, or paste your own personal access token. A personal token needs `upload`, `edit`, and `interact` for this <dfn>Robot</dfn>, plus `public`, `private`, and `video_files`… */
					robot: '/vimeo/store';
					/** An array of string IDs of showcases that you want to add the video to. The IDs can be found when browsing Vimeo. For example `https://vimeo.com/manage/showcases/[SHOWCASE_ID]/info`. */
					showcases?: string | Array<string>;
					/** The title of the video to be displayed on Vimeo. */
					title: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					bucket?: string;
					/** The region where the bucket is located. */
					bucket_region?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG295f15cc95b47f51Input;
					files_per_page?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					force_name?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input;
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input;
					import_on_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					page_number?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input;
					path: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG906d68b468db1797Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					recursive?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe757e4e8202c5271Input;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3a7ce3f17ecb9520Input;
					return_file_stubs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput;
					/** Identifier of the [robot](https://transloadit.com/docs/robots/) to execute */
					robot: '/wasabi/import';
					secret?: string;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The permissions used for this file. */
					acl?: string | 'private' | 'public-read';
					bucket?: string;
					/** The region where the bucket is located. */
					bucket_region?: string;
					credentials?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG295f15cc95b47f51Input;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					/** An object containing a list of headers to be set for this file in your Wasabi bucket, such as `{ FileURL: "${file.url_name}" }`. This can also include any available [Assembly Variables](/docs/topics/assembly-instructions/#assembly-variables). Object Metadata can be specified using `x-amz-meta-*`… */
					headers?: { [key: string]: string };
					host?: string;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					key?: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					path?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbd7de8edaf9a5866Input;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** The URL to the result file will be returned in the <dfn>Assembly Status JSON</dfn>. */
					robot: '/wasabi/store';
					secret?: string;
					sign_urls_for?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ad339ad3190e29fInput;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  }
			| {
					/** The category to which this video will be assigned. */
					category: string | string;
					/** The authentication Template credentials used for your YouTube account. You can generate them on the [Template Credentials page](/c/template-credentials/). Simply add the name of your YouTube channel, and you will be redirected to a Google verification page. Accept the presented permissions and… */
					credentials: string;
					/** The description of the video to be displayed on YouTube. This can be up to 5000 characters, including `\n` for new-lines. */
					description: string;
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					/** Tags used to describe the video, separated by commas. These tags will also be displayed on YouTube. */
					keywords: string;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** ## Getting started Since YouTube works with OAuth, you will need to generate [Template Credentials](/c/template-credentials/) to use this <dfn>Robot</dfn>. To change the `title`, `description`, `category`, or `keywords` per video, we recommend to [inject variables into your… */
					robot: '/youtube/store';
					/** The title of the video to be displayed on YouTube. Note that since the YouTube API requires titles to be within 80 characters, longer titles may be truncated. */
					title: string;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
					/** Defines the visibility of the uploaded video. */
					visibility?: string | 'private' | 'public' | 'unlisted';
			  }
			| {
					force_accept?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput;
					ignore_errors?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input;
					interpolate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input;
					output_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput;
					queue?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput;
					result?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input;
					/** Compares exactly one reference image and one candidate image, supplied as inputs named `reference` and `candidate` using `use` aliases. Use single-frame JPEG, PNG, GIF, WebP, or TIFF images with equal dimensions after EXIF orientation and at most 16 million pixels each. The Robot does not resize… */
					robot: '/image/compare';
					/** The per-pixel tolerance from 0 to 1. The Robot converts inputs to 8-bit sRGB with alpha. A pixel is changed when the largest absolute difference of its normalized premultiplied color channels or alpha is greater than this value. Invisible RGB values do not affect the result. A threshold of 0… */
					threshold?: string | number;
					use?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput;
					user_meta?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input;
			  };
	};

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your [Template Credentials](/c/template-credentials/) as this parameter's value. They will contain the values for your Cloud Files Container, User, Key, Account type and Data center.… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG06f98948c5cf525cInput =
	string;

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your SFTP host, user and optional custom public key. While we recommend to use… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0cc7dabe8c0ea9b9Input =
	string;

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your MinIO bucket, Key, Secret and Bucket region. While we recommend to use <dfn>Template… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0d27082d0e70e328Input =
	string;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput =
	| string
	| Array<string>;

/** Whether the results of this Step should be present in the Assembly Status JSON */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0ee8b3049fb21d38Input =
	| string
	| (boolean | 'false' | 'true');

/** Imports files from your Workspace's Transloadit Storage. Select a mutable location with `path`, or a logical asset with `asset_id`. Add `version_id` to pin the exact stored bytes. IDs remain subject to Workspace access and version retention. Assemblies that use `/transloadit/import`, directly or… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG10ad21c8d2d1d8d9Input =
	'/transloadit/import';

/** The pagination page number. For now, in order to not break backwards compatibility in non-recursive imports, this only works when recursive is set to `true`. When doing big imports, make sure no files are added or removed from other scripts within your path, otherwise you might get weird results… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG137d8614cce40d15Input =
	| string
	| number;

/** Output format for extracted text. Plain text and JSON retain the existing extraction behavior. Markdown and HTML output are in beta and infer basic structure from native text positions and font sizes. With `text_method: "docling"`, all text formats use the self-hosted parser’s reading order and… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1382b22da967d909Input =
	| string
	| 'html'
	| 'json'
	| 'json_layout'
	| 'md'
	| 'txt';

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG150ae233a307503aInput =
	| string
	| Array<string | Array<TransloaditJsonValue>>;

/** Selects which assets to extract. Use `["text"]`, `["images"]`, or `["text", "images"]`. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1583026087dcff66Input =
	| string
	| (string | 'images' | 'text')
	| (string | Array<string | 'images' | 'text'>);

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG15f391d4aa4d1d96Input =
	| (
			| string
			| number
			| boolean
			| Array<TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG15f391d4aa4d1d96Input>
			| {
					[
						key: string
					]: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG15f391d4aa4d1d96Input;
			  }
	  )
	| null;

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your FTP host, user and password. While we recommend to use <dfn>Template… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1829a3d9624bc409Input =
	string;

/** Height of the new video, in pixels. If the value is not specified and the `preset` parameter is available, the `preset`'s [supplied height](/docs/presets/video/) will be implemented. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1a5b8b84abd316daInput =
	| (string | number)
	| null;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1a7c5127c7d3ed03Input =
	{
		ac?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		af?: string;
		an?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2453371ad7e37e07Input;
		ar?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		async?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		b?:
			| string
			| (
					| string
					| {
							a?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
							v?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
					  }
			  )
			| string;
		'b:a'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		'b:v'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		bits_per_mb?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		bt?:
			| string
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput
			| string;
		bufsize?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		c?: string;
		'c:a'?: string;
		'c:v'?: string;
		codec?:
			| string
			| {
					a?: string;
					v?: string;
			  };
		'codec:a'?: string;
		'codec:v'?: string;
		coder?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		'cpu-used'?: string;
		crf?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		deadline?: string;
		f?: string;
		'filter:a'?: string;
		'filter:v'?: string;
		filter_complex?: string | string | { [key: string]: string };
		flags?: string;
		g?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		i_qfactor?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		keyint_min?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		level?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		'level:v'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		map?:
			| string
			| string
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;
		maxrate?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		me_range?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		movflags?: string;
		'overshoot-pct'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		partitions?: string;
		pix_fmt?: string;
		preset?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		profile?: string;
		'profile:v'?:
			| string
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput
			| (string | 'baseline' | 'high' | 'main' | 'main10');
		'q:a'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		qcomp?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		qdiff?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		qmax?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		qmin?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		'qscale:a'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		'qscale:v'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		r?:
			| (
					| string
					| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput
					| string
			  )
			| null;
		rc_eq?: string;
		refs?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		'row-mt'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		s?: string;
		sc_threshold?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		shortest?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2453371ad7e37e07Input | null;
		ss?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		'svtav1-params'?:
			| string
			| {
					'enable-qm'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
					'fast-decode'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
					'film-grain-denoise'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
					tune?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
			  };
		sws_flags?: string;
		t?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		threads?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		to?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		transloaditffpreset?: string | 'empty';
		trellis?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		'undershoot-pct'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
		vbr?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input;
		vendor?: string;
		vf?: string;
		vn?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2453371ad7e37e07Input;
		'x264-params'?: string;
		x264opts?: string;
		'x265-params'?:
			| string
			| {
					'b-adapt'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
					'rc-lookahead'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
					'vbv-bufsize'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
					'vbv-maxrate'?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;
			  };
	};

/** Retain recurring header text in native Markdown, HTML and `json_layout` output, and AWS OCR Markdown and HTML output. By default, recurring text in the top 8% of selected pages is omitted when it appears on at least half of the selected pages, with a minimum of two pages. Enable this when… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1c05d49f040caecaInput =
	| string
	| (boolean | 'false' | 'true');

/** OCR provider to use when `text_method` is `"ocr"` or `"auto"`. Valid values are `"aws"` and `"gcp"`. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG21785cfd0af835f5Input =
	| string
	| 'aws'
	| 'gcp';

/** The background color of the resulting video in the `"rrggbbaa"` format (red, green, blue, alpha) when used with the `"pad"` resize strategy. The default color is black. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG23e6ba2c8b86ad0fInput =
	string;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2453371ad7e37e07Input =
	| string
	| (boolean | 'false' | 'true');

/** If this is set to `true` and one or more files are declined, the Assembly will be stopped and marked with an error. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2544cd5ab8948ed4Input =
	| string
	| (boolean | 'false' | 'true');

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your Wasabi bucket, Key, Secret and Bucket region. While we recommend to use… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG295f15cc95b47f51Input =
	string;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2d19ac9c8f46804eInput =
	{
		bundle_steps?: boolean;
		/** Array of field names to filter input files by when using steps. */
		fields?: Array<string>;
		group_by_original?: boolean;
		steps: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG508eb067732bac33Input;
	};

/** Bit rate of the resulting audio file, in bits per second. If not specified will default to the bit rate of the input audio file. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2de7e9f9c3743d60Input =
	| string
	| number;

/** Controls whether Assembly Variables are interpolated for individual instruction fields. By default, most Robot instruction fields interpolate Assembly Variables. Set this to `false` to treat every instruction field as literal text, or set an individual field path to `false` to treat only that… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG314affc094fc9115Input =
	| (boolean | 'false' | 'true')
	| { [key: string]: boolean | 'false' | 'true' };

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input =
	| string
	| string
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput;

/** Adds custom JSON metadata to each emitted file without changing its contents. Nested objects and arrays are supported. Inheritance depends on the Robot. Values merge with existing `user_meta` on the output file; the current Step replaces matching top-level keys. Assign required keys explicitly… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG337385ee0eff7568Input =
	Record<string, TransloaditJsonValue>;

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your S3 `bucket`, `key`, `secret` and `bucket_region`. While we recommend to use… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG394e8baa31b7a300Input =
	string;

/** Whether the results of this Step should be present in the Assembly Status JSON */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3a7ce3f17ecb9520Input =
	| string
	| (boolean | 'false' | 'true');

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3da1ea2fe6762d9aInput =
	| 'af'
	| 'am'
	| 'ar'
	| 'az'
	| 'be'
	| 'bg'
	| 'bn'
	| 'bs'
	| 'ca'
	| 'ceb'
	| 'co'
	| 'cs'
	| 'cy'
	| 'da'
	| 'de'
	| 'el'
	| 'en'
	| 'en-US'
	| 'eo'
	| 'es'
	| 'es-MX'
	| 'et'
	| 'eu'
	| 'fa'
	| 'fa-AF'
	| 'fi'
	| 'fr'
	| 'fr-CA'
	| 'fy'
	| 'ga'
	| 'gd'
	| 'gl'
	| 'gu'
	| 'ha'
	| 'haw'
	| 'he'
	| 'hi'
	| 'hmn'
	| 'hr'
	| 'ht'
	| 'hu'
	| 'hy'
	| 'id'
	| 'ig'
	| 'is'
	| 'it'
	| 'iw'
	| 'ja'
	| 'jv'
	| 'ka'
	| 'kk'
	| 'km'
	| 'kn'
	| 'ko'
	| 'ku'
	| 'ky'
	| 'la'
	| 'lb'
	| 'lo'
	| 'lt'
	| 'lv'
	| 'mg'
	| 'mi'
	| 'mk'
	| 'ml'
	| 'mn'
	| 'mr'
	| 'ms'
	| 'mt'
	| 'my'
	| 'ne'
	| 'nl'
	| 'no'
	| 'ny'
	| 'or'
	| 'pa'
	| 'pl'
	| 'ps'
	| 'pt'
	| 'ro'
	| 'ru'
	| 'rw'
	| 'sd'
	| 'si'
	| 'sk'
	| 'sl'
	| 'sm'
	| 'sn'
	| 'so'
	| 'sq'
	| 'sr'
	| 'st'
	| 'su'
	| 'sv'
	| 'sw'
	| 'ta'
	| 'te'
	| 'tg'
	| 'th'
	| 'tk'
	| 'tl'
	| 'tr'
	| 'tt'
	| 'ug'
	| 'uk'
	| 'ur'
	| 'uz'
	| 'vi'
	| 'xh'
	| 'yi'
	| 'yo'
	| 'zh'
	| 'zh-CN'
	| 'zh-TW'
	| 'zu';

/** The duration in seconds for the watermark to be shown. Can be used together with `watermark_start_time` to create nice effects. The default value is `-1.0`, which means that the watermark is shown for the entire duration of the video. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3e501b3ccb82c750Input =
	| string
	| number;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3f9f0abc2a965f1eInput =
	| string
	| {
			/** The horizontal text alignment. Can be `"left"`, `"center"` and `"right"`. */
			align?: string | 'center' | 'left' | 'right';
			/** The background color behind the text. All hex colors in the form `"#xxxxxx"` are supported, where each x can be `0-9` or `a-f`. Named colors like `"black"`, `"white"`, `"transparent"` etc. are also supported. */
			background_color?:
				| string
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf00628e9d299b2a1Input;
			/** The text color. All hex colors in the form `"#xxxxxx"` are supported, where each x can be `0-9` or `a-f`. Named colors like `"black"`, `"white"`, `"transparent"` etc. are also supported. If you want a transparent text color, use "stroke" instead, otherwise your text will not be visible. */
			color?:
				| string
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf00628e9d299b2a1Input;
			/** The font family to use. Also includes boldness and style of the font. [Here](/docs/supported-formats/fonts/) is a list of all supported fonts. */
			font?: string;
			/** The rotation angle in degrees. */
			rotate?: string | number;
			/** The text size in pixels. */
			size?: string | number;
			/** The stroke's color. All hex colors in the form `"#xxxxxx"` are supported, where each x can be `0-9` or `a-f`. Named colors like `"black"`, `"white"`, `"transparent"` etc. are also supported. */
			stroke_color?:
				| string
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf00628e9d299b2a1Input;
			/** The stroke's width in pixels. */
			stroke_width?: string | number;
			text: string;
			/** The vertical text alignment. Can be `"top"`, `"center"` and `"bottom"`. */
			valign?: string | 'bottom' | 'center' | 'top';
			/** The horizontal offset for the text in pixels that is added (positive integer) or removed (negative integer) from the horizontal alignment. */
			x_offset?: string | number;
			/** The vertical offset for the text in pixels that is added (positive integer) or removed (negative integer) from the vertical alignment. */
			y_offset?: string | number;
	  };

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput =
	| string
	| number;

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your Cloudflare R2 bucket, Key, Secret and Bucket region. While we recommend to use… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4496791df5f3f82aInput =
	string;

/** The error message shown to your users (such as by Uppy) when a file is declined and `error_on_decline` is set to `true`. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4943d4208161ae82Input =
	string;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG49ecd5004746e391Input =
	| string
	| {
			/** Start time of the segment in seconds (e.g. `30`) or as a timecode string (e.g. `"00:00:30.000"`). */
			from:
				| string
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput
				| string;
			/** End time of the segment in seconds (e.g. `60`) or as a timecode string (e.g. `"00:01:00.000"`). */
			to:
				| string
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput
				| string;
	  };

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a053b5eec41dfb8Input =
	| string
	| (string | 'v3')
	| string;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a34834826280651Input =
	| {
			data: string;
			experimental_providerMetadata?: TransloaditJsonValue;
			filename?: string;
			mediaType: string;
			providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			type: 'media';
	  }
	| {
			data: string;
			experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			filename?: string;
			mediaType: string;
			providerOptions?: TransloaditJsonValue;
			type: 'media';
	  }
	| {
			data: string;
			experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			filename?: string;
			mediaType: string;
			providerOptions: null;
			type: 'media';
	  };

/** Setting the queue to 'batch', manually downgrades the priority of jobs for this step to avoid consuming Priority job slots for jobs that don't need zero queue waiting times */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a5cc3720b726f6aInput =
	| string
	| 'batch';

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4aed40ec627d7555Input =
	{
		[key: string]:
			| (
					| string
					| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2453371ad7e37e07Input
					| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG431a8ff795cfc60cInput
					| string
			  )
			| null;
	};

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4c25a504149e0c79Input =
	| string
	| 'bottom'
	| 'bottom-left'
	| 'bottom-right'
	| 'center'
	| 'left'
	| 'right'
	| 'top'
	| 'top-left'
	| 'top-right';

/** Controls text output grouping for native extraction and the self-hosted Docling method. - `"document"` creates one text result for the selected pages. - `"page"` creates one text result per selected page. Page granularity is supported with `text_method: "native"` or `text_method: "docling"`. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4ebf115f34a41d6aInput =
	| string
	| 'document'
	| 'page';

/** The x-offset in number of pixels at which the watermark will be placed in relation to the position it has due to `watermark_position`. Values can be both positive and negative and yield different results depending on the `watermark_position` parameter. Positive values move the watermark closer… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4f7640a8fea2c9b6Input =
	| string
	| number;

/** Forces the video to be rotated by the specified degree integer. Currently, only multiples of `90` are supported. We automatically correct the orientation of many videos when the orientation is provided by the camera. This option is only useful for videos requiring rotation because it was not… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG502090b1169034f7Input =
	| string
	| (string | 0)
	| (string | 90)
	| (string | 180)
	| (string | 270)
	| (string | 360)
	| (string | false);

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG508eb067732bac33Input =
	| string
	| Array<string>
	| Array<{
			as?: string;
			fields?: string;
			name: string;
	  }>;

/** The position at which the watermark is placed. An array of possible values can also be specified, in which case one value will be selected at random, such as `[ "center", "left", "bottom-left", "bottom-right" ]`. This setting puts the watermark in the specified corner. To use a specific pixel… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5599e1a393aa0656Input =
	| string
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4c25a504149e0c79Input
	| (
			| string
			| Array<TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4c25a504149e0c79Input>
	  );

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG57151aa7628546cbInput =
	| string
	| Array<
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdab4205dc542cc89Input
			| (
					| (
							| {
									experimental_providerMetadata?: TransloaditJsonValue;
									image: string | { [key: string]: string };
									mediaType: string;
									mimeType?: TransloaditJsonValue;
									providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
									type: 'image';
							  }
							| {
									experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
									image: string | { [key: string]: string };
									mediaType: string;
									mimeType?: TransloaditJsonValue;
									providerOptions?: TransloaditJsonValue;
									type: 'image';
							  }
							| {
									experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
									image: string | { [key: string]: string };
									mediaType: string;
									mimeType?: TransloaditJsonValue;
									providerOptions: null;
									type: 'image';
							  }
					  )
					| (
							| {
									experimental_providerMetadata?: TransloaditJsonValue;
									image: string | { [key: string]: string };
									mediaType?: TransloaditJsonValue;
									mimeType?: string;
									providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
									type: 'image';
							  }
							| {
									experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
									image: string | { [key: string]: string };
									mediaType?: TransloaditJsonValue;
									mimeType?: string;
									providerOptions?: TransloaditJsonValue;
									type: 'image';
							  }
							| {
									experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
									image: string | { [key: string]: string };
									mediaType?: TransloaditJsonValue;
									mimeType?: string;
									providerOptions: null;
									type: 'image';
							  }
					  )
			  )
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGfd66d9317960540eInput
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a34834826280651Input
	  >;

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your MEGA S4 Object Storage bucket, Key, Secret and Bucket region. While we recommend to… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG579b32c9659cec1eInput =
	string;

/** A parameter object to be passed to FFmpeg. If a preset is used, the options specified are merged on top of the ones from the preset. For available options, see the [FFmpeg documentation](https://ffmpeg.org/ffmpeg-doc.html). Options specified here take precedence over the preset options. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG5fd9b18e2fdf7a5fInput =
	| string
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG1a7c5127c7d3ed03Input;

/** Ignore errors during specific phases of processing. Setting this to `["meta"]` will cause the Robot to ignore errors during metadata extraction. Setting this to `["execute"]` will cause the Robot to ignore errors during the main execution phase. Setting this to `true` is equivalent to `["meta",… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG609435562be9c9c6Input =
	| string
	| (boolean | Array<'execute' | 'meta'>);

/** If set to `true`, the Robot will not yet import the actual files but instead return an empty file stub that includes a URL from where the file can be imported by subsequent Robots. This is useful for cases where subsequent Steps need more control over the import process, such as with… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG60e7714e8bbd1e0aInput =
	| string
	| (boolean | 'false' | 'true');

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your Backblaze Bucket Name, App Key ID, and App Key. To create your credential… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG61a7381d7cfe78aeInput =
	string;

/** The y-offset in number of pixels at which the watermark will be placed in relation to the position it has due to `watermark_position`. Values can be both positive and negative and yield different results depending on the `watermark_position` parameter. Positive values move the watermark closer… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG6721e4d0280e928cInput =
	| string
	| number;

/** Controls how text is extracted. - `"native"` extracts selectable PDF text locally with Poppler. This is fast, but returns little or no text for scanned PDFs. - `"docling"` uses Transloadit’s self-hosted parser for layout, tables, figures, and OCR on scanned regions, including mixed… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG686682c757123346Input =
	| 'auto'
	| 'native'
	| 'ocr'
	| string;

/** Allows you to specify the duration of each chunk when `turbo` is set to `true`. This means you can take advantage of that feature while using fewer <dfn>Priority Job Slots</dfn>. For instance, the longer each chunk is, the fewer <dfn>Encoding Jobs</dfn> will need to be used. Requested durations… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG6c28ce3edc6347bdInput =
	| string
	| number;

/** Retain recurring footer text, including page numbers, in native Markdown, HTML and `json_layout` output, and AWS OCR Markdown and HTML output. By default, recurring text in the bottom 8% of selected pages is omitted when it appears on at least half of the selected pages, with a minimum of two… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7043121b896eeab9Input =
	| string
	| (boolean | 'false' | 'true');

/** When enabled, identical extracted image files are emitted only once. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7378940e49e29759Input =
	| string
	| (boolean | 'false' | 'true');

/** The prefix used for the naming. For example, a prefix of `"segment_"` would produce files named `"segment_0.ts"`, `"segment_1.ts"` and so on. This is optional, and defaults to the base name of the input file. Also see the related `segment_name` parameter. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG748d7f0c859d5c95Input =
	string;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG78318d4e31d5a16fInput =
	| string
	| string
	| (string | number);

/** Setting this to `true` will enable importing files from subdirectories and sub-subdirectories (etc.) of the given path. Please use the pagination parameters `page_number` and `files_per_page` wisely here. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7855488313e98ad6Input =
	| string
	| (boolean | 'false' | 'true');

/** If this is set to `false`, smaller videos will not be stretched to the desired width and height. For details about the impact of zooming for your preferred resize strategy, see the list of available [resize strategies](/docs/topics/resize-strategies/). */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7aba015db1b551b2Input =
	| string
	| (boolean | 'false' | 'true');

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7ce7303d76fc3977Input =
	| string
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGd352b0710ec32d2fInput;

/** Chooses the best provider based on your request. Select a specific provider to override automatic selection. AWS supports detection for the following languages: English, Arabic, Russian, German, French, Italian, Portuguese and Spanish. GCP allows for a wider range of languages, with varying… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7d3fa6e46bad1a01Input =
	| string
	| 'auto'
	| 'aws'
	| 'gcp';

/** Sample rate of the resulting audio file, in Hertz. If not specified will default to the sample rate of the input audio file. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG7d9a6eb511a9e23fInput =
	| string
	| number;

/** Optional comma-separated page selection, such as `"1"`, `"1-3"`, or `"1,3-5"`. Page numbers start at 1. Ranges are clamped to the detected page count. At most 1,000 selected pages are allowed per job. This is supported for native extraction and the self-hosted Docling method. The AWS and GCP OCR… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG802b146bcc829b64Input =
	string;

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your OpenStack Swift container (provided through the `"bucket"` parameter), host, Key and… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG82d3d47d4fb2c6c9Input =
	string;

/** This parameter provides signed URLs in the result JSON (in the `signed_ssl_url` property). The number that you set this parameter to is the URL expiry time in seconds. If this parameter is not used, no URL signing is done. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ad339ad3190e29fInput =
	| string
	| number;

/** The path at which the file is to be stored. This may include any available [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables). */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8ec59ddec3044dceInput =
	string;

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your Tigris bucket, Key, Secret and Bucket region. While we recommend to use… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG8fb621037216d9bdInput =
	string;

/** The path in your bucket to the specific file or directory. If the path points to a file, only this file will be imported. For example: `images/avatar.jpg`. If it points to a directory, indicated by a trailing slash (`/`), then all files that are direct descendants of this directory will be… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG906d68b468db1797Input =
	| string
	| string
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;

/** To explain how the resize strategies work, let's assume our target video size is 800×800 pixels and our watermark image is 400×300 pixels. Let's also assume, the `watermark_size` parameter is set to `"25%"`. For the `"fit"` resize strategy, the watermark is scaled so that the longer side of the… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG92f5fdd02d0840e8Input =
	| string
	| 'area'
	| 'fit'
	| 'stretch';

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c037b1a2b579d27Input =
	| {
			providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			type: 'text';
			value: string;
	  }
	| {
			providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			type: 'json';
			value: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG15f391d4aa4d1d96Input;
	  }
	| {
			providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			reason?: string;
			type: 'execution-denied';
	  }
	| {
			providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			type: 'error-text';
			value: string;
	  }
	| {
			providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			type: 'error-json';
			value: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG15f391d4aa4d1d96Input;
	  }
	| {
			type: 'content';
			value: Array<
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdab4205dc542cc89Input
				| (
						| {
								data: string;
								experimental_providerMetadata?: TransloaditJsonValue;
								mimeType?: TransloaditJsonValue;
								providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
								type: 'image';
						  }
						| {
								data: string;
								experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
								mimeType?: TransloaditJsonValue;
								providerOptions?: TransloaditJsonValue;
								type: 'image';
						  }
						| {
								data: string;
								experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
								mimeType?: TransloaditJsonValue;
								providerOptions: null;
								type: 'image';
						  }
				  )
				| (
						| {
								data: string;
								experimental_providerMetadata?: TransloaditJsonValue;
								mediaType: string;
								providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
								type: 'media';
						  }
						| {
								data: string;
								experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
								mediaType: string;
								providerOptions?: TransloaditJsonValue;
								type: 'media';
						  }
						| {
								data: string;
								experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
								mediaType: string;
								providerOptions: null;
								type: 'media';
						  }
				  )
				| {
						data: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf5d9098ba6719b6eInput;
						filename?: string;
						mediaType: string;
						providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
						type: 'file';
				  }
				| {
						data: string;
						filename?: string;
						mediaType: string;
						providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
						type: 'file-data';
				  }
				| {
						mediaType?: string;
						providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
						type: 'file-url';
						url: string;
				  }
				| {
						fileId: string | { [key: string]: string };
						providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
						type: 'file-id';
				  }
				| {
						providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
						providerReference: { [key: string]: string };
						type: 'file-reference';
				  }
				| {
						data: string;
						mediaType: string;
						providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
						type: 'image-data';
				  }
				| {
						providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
						type: 'image-url';
						url: string;
				  }
				| {
						fileId: string | { [key: string]: string };
						providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
						type: 'image-file-id';
				  }
				| {
						providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
						providerReference: { [key: string]: string };
						type: 'image-file-reference';
				  }
				| {
						providerOptions?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
						type: 'custom';
				  }
			>;
	  };

/** Selects the FFmpeg stack version to use for encoding. We currently recommend using "v7". The exact versions "v6.0.0", "v7.0.0", and "v8.0.0" are legacy values that remain accepted for backward compatibility. Deprecated "v5.x" values are also accepted. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c22c1c713536f99Input =
	| string
	| (string | 'v6' | 'v7' | 'v8')
	| string;

/** Custom name for the imported file(s). By default file names are derived from the source. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa1d9a44f393fbd70Input =
	| (
			| string
			| string
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput
	  )
	| null;

/** Force a Robot to accept a file type it would have ignored. By default, Robots ignore files they are not familiar with. [🤖/video/encode](/docs/robots/video-encode/), for example, will happily ignore input images. With the `force_accept` parameter set to `true`, you can force Robots to accept all… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2a3fa25aa10693fInput =
	| string
	| (boolean | 'false' | 'true');

/** Whether to create a URL to this file for sharing with other people. This will overwrite the file's `"url"` property. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa2fa90af27cabe36Input =
	| string
	| (boolean | 'false' | 'true');

/** Converts a video according to [pre-configured settings](/docs/presets/video/). You can use the value `'empty'` here if you specify your own FFmpeg parameters using the <dfn>Robot</dfn> or do not want Transloadit to set any encoding settings. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa559d4021185cd51Input =
	| string
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf42fef3fe361b5c2Input;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa80fae6e5603c04eInput =
	Array<
		| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGfd8ca7fa135859f0Input
		| {
				approvalId: string;
				approved: boolean;
				providerExecuted?: boolean;
				reason?: string;
				type: 'tool-approval-response';
		  }
	>;

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your Dropbox access token. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa858cea9b4ef2948Input =
	string;

/** Minimum file size in bytes for extracted images. Smaller images are ignored. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGa9a6760441ba2375Input =
	| string
	| number;

/** Create a Box app in the [Box Developer Console](https://app.box.com/developers/console) using **Server Authentication (JWT)**. Generate a public/private keypair for that app. Box will download a JSON config file (with `boxAppSettings` and `appAuth`) that includes your JWT private key material.… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb0a7ea0d1807fdbbInput =
	string;

/** Chooses the best provider based on your request. Select a specific provider to override automatic selection. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb1f07cd08ec84ee9Input =
	| string
	| 'auto'
	| 'aws'
	| 'gcp';

/** Splits the video into multiple chunks so that each chunk can be encoded in parallel before all encoded chunks are stitched back together to form the result video. This comes at the expense of extra Priority Job Slots and may prove to be counter-productive for very small video files. Each video… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb3290413e025afc3Input =
	| string
	| (boolean | 'false' | 'true');

/** Controls the image compression for PNG images. Setting to `true` results in smaller file size, while increasing processing time. It is encouraged to keep this option disabled. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb3d5294c58f71c85Input =
	| string
	| (boolean | 'false' | 'true');

/** Output format for extracted embedded raster images. With `text_method: "docling"`, `auto` and `png` both return rendered PNG figure crops; `original` and `jpg` are unsupported. - `"auto"` and `"original"` preserve the embedded image format where possible. - `"png"` asks Poppler to decode images… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb5c735966e32d2e8Input =
	| string
	| 'auto'
	| 'jpg'
	| 'original'
	| 'png';

/** Extracts native/selectable text and embedded raster image assets from PDF documents. For DOCX files, first use `/document/convert` with `format: "pdf"`, then pass its output to this Robot. Markdown and HTML output are in beta and aim for readable structure, not a pixel-perfect copy. Native… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb7a81d65d7424c37Input =
	'/document/extract';

/** The pagination page size. This only works when recursive is `true` for now, in order to not break backwards compatibility in non-recursive imports. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9517af5481b8d85Input =
	| string
	| number;

/** A URL indicating a PNG image to be overlaid above this image. You can also [supply the watermark via another Assembly Step](/docs/topics/use-parameter/#supplying-the-watermark-via-an-assembly-step). */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGb9e2ca475c049121Input =
	| string
	| (string | '')
	| string;

/** Setting this to `["meta"]` will still import the file on metadata extraction errors. `ignore_errors` is similar, it also ignores the error and makes sure the Robot doesn't stop, but it doesn't import the file. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGba9f83c6c4dac1a9Input =
	| string
	| Array<string | 'meta'>;

/** The path at which the file is to be stored. This may include any available [Assembly variables](/docs/topics/assembly-instructions/#assembly-variables). The path must not be a directory. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbd7de8edaf9a5866Input =
	string;

/** Width of the new video, in pixels. If the value is not specified and the `preset` parameter is available, the `preset`'s [supplied width](/docs/presets/video/) will be implemented. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGbe9526c2c56bd078Input =
	| (string | number)
	| null;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc1064938e28a9216Input =
	| string
	| Array<
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdab4205dc542cc89Input
			| (
					| {
							experimental_providerMetadata?: TransloaditJsonValue;
							kind: string;
							providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							type: 'custom';
					  }
					| {
							experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							kind: string;
							providerOptions?: TransloaditJsonValue;
							type: 'custom';
					  }
					| {
							experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							kind: string;
							providerOptions: null;
							type: 'custom';
					  }
			  )
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGfd66d9317960540eInput
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG4a34834826280651Input
			| (
					| {
							experimental_providerMetadata?: TransloaditJsonValue;
							providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							text: string;
							type: 'reasoning';
					  }
					| {
							experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							providerOptions?: TransloaditJsonValue;
							text: string;
							type: 'reasoning';
					  }
					| {
							experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							providerOptions: null;
							text: string;
							type: 'reasoning';
					  }
			  )
			| (
					| {
							data:
								| {
										data: string;
										type: 'data';
								  }
								| string;
							experimental_providerMetadata?: TransloaditJsonValue;
							mediaType: string;
							providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							type: 'reasoning-file';
					  }
					| {
							data:
								| {
										data: string;
										type: 'data';
								  }
								| string;
							experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							mediaType: string;
							providerOptions?: TransloaditJsonValue;
							type: 'reasoning-file';
					  }
					| {
							data:
								| {
										data: string;
										type: 'data';
								  }
								| string;
							experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							mediaType: string;
							providerOptions: null;
							type: 'reasoning-file';
					  }
			  )
			| (
					| {
							args?: TransloaditJsonValue;
							experimental_providerMetadata?: TransloaditJsonValue;
							input?: TransloaditJsonValue;
							providerExecuted?: boolean;
							providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							toolCallId: string;
							toolName: string;
							type: 'tool-call';
					  }
					| {
							args?: TransloaditJsonValue;
							experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							input?: TransloaditJsonValue;
							providerExecuted?: boolean;
							providerOptions?: TransloaditJsonValue;
							toolCallId: string;
							toolName: string;
							type: 'tool-call';
					  }
					| {
							args?: TransloaditJsonValue;
							experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
							input?: TransloaditJsonValue;
							providerExecuted?: boolean;
							providerOptions: null;
							toolCallId: string;
							toolName: string;
							type: 'tool-call';
					  }
			  )
			| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGfd8ca7fa135859f0Input
			| {
					approvalId: string;
					isAutomatic?: boolean;
					signature?: string;
					toolCallId: string;
					type: 'tool-approval-request';
			  }
	  >;

/** Whether to return a full response including coordinates for the text (`"full"`), or a flat list of the extracted phrases (`"list"`). This parameter has no effect if the `format` parameter is set to `"text"`. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc108555fbe785af8Input =
	| string
	| 'full'
	| 'list';

/** Minimum width in pixels for extracted images. Smaller images are ignored. Set to `0` to disable this filter. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGc68807ff9f12f9dbInput =
	| string
	| number;

/** Specifies which Step(s) to use as input. - You can pick any names for Steps except `":original"` (reserved for user uploads handled by Transloadit) - You can provide several Steps as input with arrays: ```json { "use": [ ":original", "encoded", "resized" ] } ``` - You can also tag input Steps… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGcd7accad2e0ce19aInput =
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG508eb067732bac33Input
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2d19ac9c8f46804eInput;

/** Specifies the length of each HTTP segment. This is optional, and the default value as recommended by Apple is `10`. Do not change this value unless you have a good reason. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGd24404f9259aaaeaInput =
	| string
	| number;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGd352b0710ec32d2fInput =
	| number
	| string;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdab4205dc542cc89Input =
	| {
			experimental_providerMetadata?: TransloaditJsonValue;
			providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			text: string;
			type: 'text';
	  }
	| {
			experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			providerOptions?: TransloaditJsonValue;
			text: string;
			type: 'text';
	  }
	| {
			experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			providerOptions: null;
			text: string;
			type: 'text';
	  };

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input =
	{
		[key: string]: {
			[
				key: string
			]: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG15f391d4aa4d1d96Input;
		};
	};

/** Specify an object containing coordinates for the top left and bottom right corners of the rectangle to be cropped from the original video(s). Values can be integers for absolute pixel values or strings for percentage based values. For example: ```json { "x1": 80, "y1": 100, "x2": "60%", "y2":… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdd60eb8472ebc847Input =
	| string
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe4c6080a7bcb1bedInput
	| string;

/** A string token used for pagination. The returned files of one paginated call have the next page token inside of their meta data, which needs to be used for the subsequent paging call. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdfebb5b06b197f23Input =
	string;

/** Splits the file into multiple parts, to be used for Apple's [HTTP Live Streaming](https://developer.apple.com/resources/http-streaming/). */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe18e158a58bfd1cbInput =
	| string
	| (boolean | 'false' | 'true');

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your [Template Credentials](/c/template-credentials/) as this parameter's value. They will contain the values for your DigitalOcean Space, Key, Secret and Region. While we recommend to… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe2bce62cbc74644dInput =
	string;

/** Minimum height in pixels for extracted images. Smaller images are ignored. Set to `0` to disable this filter. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe305e75a3589d40fInput =
	| string
	| number;

/** Controls how bundled inputs are ordered when no explicit numbered alias for the input type is used. Numbered aliases end with a numeric suffix such as `_1`. The default `"basename"` keeps the legacy natural basename sorting behavior. Set this to `"import_order"` to preserve the order of… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe3cb0b675a5829d9Input =
	| string
	| 'auto'
	| 'basename'
	| 'import_order';

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe4c6080a7bcb1bedInput =
	| string
	| {
			x1?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input | null;
			x2?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input | null;
			y1?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input | null;
			y2?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG3259f4d8205c64c3Input | null;
	  };

/** Setting this to `true` will enable importing files from subfolders and sub-subfolders, etc. of the given path. Please use the pagination parameters `page_number` and `files_per_page` wisely here. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGe757e4e8202c5271Input =
	| string
	| (boolean | 'false' | 'true');

/** Performs conversion using pre-configured settings. If you specify your own FFmpeg parameters using the <dfn>Robot</dfn>'s `ffmpeg` parameter and you have not specified a preset, then the default `mp3` preset is not applied. This is to prevent you from having to override each of the MP3 preset's… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec0e42dafe4deb33Input =
	| string
	| 'aac'
	| 'alac'
	| 'audio/aac'
	| 'audio/alac'
	| 'audio/flac'
	| 'audio/mp3'
	| 'audio/ogg'
	| 'dash-128k-audio'
	| 'dash-128k_audio'
	| 'dash-256k-audio'
	| 'dash-256k_audio'
	| 'dash-32k-audio'
	| 'dash-32k_audio'
	| 'dash-64k-audio'
	| 'dash-64k_audio'
	| 'dash/128k-audio'
	| 'dash/128k_audio'
	| 'dash/256k-audio'
	| 'dash/256k_audio'
	| 'dash/32k-audio'
	| 'dash/32k_audio'
	| 'dash/64k-audio'
	| 'dash/64k_audio'
	| 'dash_128k-audio'
	| 'dash_128k_audio'
	| 'dash_256k-audio'
	| 'dash_256k_audio'
	| 'dash_32k-audio'
	| 'dash_32k_audio'
	| 'dash_64k-audio'
	| 'dash_64k_audio'
	| 'empty'
	| 'flac'
	| 'hg-transformers-audio'
	| 'hg-transformers_audio'
	| 'hg_transformers-audio'
	| 'hg_transformers_audio'
	| 'mp3'
	| 'ogg'
	| 'opus'
	| 'speech'
	| 'wav';

/** Requests CPU-intensive metadata, disabled by default for faster Assemblies. For images, `"has_transparency": true` detects transparency and `"dominant_colors": true` extracts hex colors. Add `"dominant_colors_sampled": true` for faster, approximate colors from downscaled frames. Sampling… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGec868c54dd9cdf8aInput =
	| string
	| {
			[
				key: string
			]: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2453371ad7e37e07Input;
	  }
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG2453371ad7e37e07Input
	| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG0e70c23ad8dd7e0cInput;

/** When enabled, the robot also keeps image mask files when Poppler exposes them as separate files. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGecd4972994253f81Input =
	| string
	| (boolean | 'false' | 'true');

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf00628e9d299b2a1Input =
	| string
	| 'black'
	| 'blue'
	| 'cyan'
	| 'gray'
	| 'green'
	| 'grey'
	| 'magenta'
	| 'none'
	| 'opaque'
	| 'red'
	| 'transparent'
	| 'white'
	| 'yellow';

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your <dfn>Template Credentials</dfn> as this parameter's value. They will contain the values for your Vimeo access token. For /vimeo/import, create your own app at… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf07d7cd738d01fecInput =
	string;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf42fef3fe361b5c2Input =
	| 'aac'
	| 'alac'
	| 'android'
	| 'android-high'
	| 'android-low'
	| 'android_high'
	| 'android_low'
	| 'audio/aac'
	| 'audio/alac'
	| 'audio/flac'
	| 'audio/mp3'
	| 'audio/ogg'
	| 'dash-1080p-video'
	| 'dash-1080p_video'
	| 'dash-128k-audio'
	| 'dash-128k_audio'
	| 'dash-256k-audio'
	| 'dash-256k_audio'
	| 'dash-270p-video'
	| 'dash-270p_video'
	| 'dash-32k-audio'
	| 'dash-32k_audio'
	| 'dash-360p-video'
	| 'dash-360p_video'
	| 'dash-480p-video'
	| 'dash-480p_video'
	| 'dash-540p-video'
	| 'dash-540p_video'
	| 'dash-576p-video'
	| 'dash-576p_video'
	| 'dash-64k-audio'
	| 'dash-64k_audio'
	| 'dash-720p-video'
	| 'dash-720p_video'
	| 'dash/1080p-video'
	| 'dash/1080p_video'
	| 'dash/128k-audio'
	| 'dash/128k_audio'
	| 'dash/256k-audio'
	| 'dash/256k_audio'
	| 'dash/270p-video'
	| 'dash/270p_video'
	| 'dash/32k-audio'
	| 'dash/32k_audio'
	| 'dash/360p-video'
	| 'dash/360p_video'
	| 'dash/480p-video'
	| 'dash/480p_video'
	| 'dash/540p-video'
	| 'dash/540p_video'
	| 'dash/576p-video'
	| 'dash/576p_video'
	| 'dash/64k-audio'
	| 'dash/64k_audio'
	| 'dash/720p-video'
	| 'dash/720p_video'
	| 'dash_1080p-video'
	| 'dash_1080p_video'
	| 'dash_128k-audio'
	| 'dash_128k_audio'
	| 'dash_256k-audio'
	| 'dash_256k_audio'
	| 'dash_270p-video'
	| 'dash_270p_video'
	| 'dash_32k-audio'
	| 'dash_32k_audio'
	| 'dash_360p-video'
	| 'dash_360p_video'
	| 'dash_480p-video'
	| 'dash_480p_video'
	| 'dash_540p-video'
	| 'dash_540p_video'
	| 'dash_576p-video'
	| 'dash_576p_video'
	| 'dash_64k-audio'
	| 'dash_64k_audio'
	| 'dash_720p-video'
	| 'dash_720p_video'
	| 'empty'
	| 'flac'
	| 'flash'
	| 'gif'
	| 'hevc'
	| 'hg-transformers-audio'
	| 'hg-transformers_audio'
	| 'hg_transformers-audio'
	| 'hg_transformers_audio'
	| 'hls-1080p'
	| 'hls-270p'
	| 'hls-360p'
	| 'hls-480p'
	| 'hls-540p'
	| 'hls-576p'
	| 'hls-720p'
	| 'hls/1080p'
	| 'hls/270p'
	| 'hls/360p'
	| 'hls/480p'
	| 'hls/4k'
	| 'hls/540p'
	| 'hls/720p'
	| 'hls_1080p'
	| 'hls_270p'
	| 'hls_360p'
	| 'hls_480p'
	| 'hls_540p'
	| 'hls_576p'
	| 'hls_720p'
	| 'ipad'
	| 'ipad-high'
	| 'ipad-low'
	| 'ipad_high'
	| 'ipad_low'
	| 'iphone'
	| 'iphone-high'
	| 'iphone-low'
	| 'iphone_high'
	| 'iphone_low'
	| 'mp3'
	| 'ogg'
	| 'ogv'
	| 'opus'
	| 'speech'
	| 'vod/1080p'
	| 'vod/270p'
	| 'vod/480p'
	| 'vod/720p'
	| 'vp9'
	| 'vp9-1080p'
	| 'vp9-270p'
	| 'vp9-360p'
	| 'vp9-480p'
	| 'vp9-540p'
	| 'vp9-576p'
	| 'vp9-720p'
	| 'vp9_1080p'
	| 'vp9_270p'
	| 'vp9_360p'
	| 'vp9_480p'
	| 'vp9_540p'
	| 'vp9_576p'
	| 'vp9_720p'
	| 'wav'
	| 'web/mp4-x265/1080p'
	| 'web/mp4-x265/240p'
	| 'web/mp4-x265/360p'
	| 'web/mp4-x265/480p'
	| 'web/mp4-x265/4k'
	| 'web/mp4-x265/720p'
	| 'web/mp4-x265/8k'
	| 'web/mp4/1080p'
	| 'web/mp4/240p'
	| 'web/mp4/360p'
	| 'web/mp4/480p'
	| 'web/mp4/4k'
	| 'web/mp4/540p'
	| 'web/mp4/720p'
	| 'web/mp4/8k'
	| 'web/mp4_x265/1080p'
	| 'web/mp4_x265/240p'
	| 'web/mp4_x265/360p'
	| 'web/mp4_x265/480p'
	| 'web/mp4_x265/4k'
	| 'web/mp4_x265/720p'
	| 'web/mp4_x265/8k'
	| 'web/webm-av1/1080p'
	| 'web/webm-av1/240p'
	| 'web/webm-av1/360p'
	| 'web/webm-av1/480p'
	| 'web/webm-av1/4k'
	| 'web/webm-av1/720p'
	| 'web/webm-av1/8k'
	| 'web/webm/1080p'
	| 'web/webm/240p'
	| 'web/webm/360p'
	| 'web/webm/480p'
	| 'web/webm/4k'
	| 'web/webm/720p'
	| 'web/webm/8k'
	| 'web/webm_av1/1080p'
	| 'web/webm_av1/240p'
	| 'web/webm_av1/360p'
	| 'web/webm_av1/480p'
	| 'web/webm_av1/4k'
	| 'web/webm_av1/720p'
	| 'web/webm_av1/8k'
	| 'webm'
	| 'webm-1080p'
	| 'webm-270p'
	| 'webm-360p'
	| 'webm-480p'
	| 'webm-540p'
	| 'webm-576p'
	| 'webm-720p'
	| 'webm_1080p'
	| 'webm_270p'
	| 'webm_360p'
	| 'webm_480p'
	| 'webm_540p'
	| 'webm_576p'
	| 'webm_720p'
	| 'wmv';

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf525b74faed090c9Input =
	string;

/** In what format to return the extracted text. - `"json"` returns a JSON file. - `"meta"` does not return a file, but stores the data inside Transloadit's file object (under `${file.meta.recognized_text}`, which is an array of strings) that's passed around between encoding <dfn>Steps</dfn>, so… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf5b09a3286d1c793Input =
	| string
	| 'json'
	| 'meta'
	| 'text';

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf5d9098ba6719b6eInput =
	| {
			data: string;
			type: 'data';
	  }
	| {
			reference: { [key: string]: string };
			type: 'reference';
	  }
	| {
			text: string;
			type: 'text';
	  };

/** Ignore errors during specific phases of processing. Setting this to `["meta"]` will cause the Robot to ignore errors during metadata extraction. Setting this to `["execute"]` will cause the Robot to ignore errors during the main execution phase. Setting this to `["import"]` will cause the Robot… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf63936736cd5e614Input =
	| string
	| (boolean | Array<'execute' | 'import' | 'meta'>);

/** This parameter provides signed URLs in the result JSON (in the `signed_ssl_url` property). The number that you set this parameter to is the URL expiry time in seconds. If this parameter is not used, no URL signing is done. */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf7e6e11c27a57373Input =
	| string
	| number;

/** Please create your associated <dfn>Template Credentials</dfn> in your Transloadit account and use the name of your [Template Credentials](/c/template-credentials/) as this parameter's value. They will contain the values for your Azure Container, Account and Key. While we recommend to use… */
export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf8af944713199b44Input =
	string;

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGfd66d9317960540eInput =
	| {
			data:
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf5d9098ba6719b6eInput
				| string
				| { [key: string]: string };
			experimental_providerMetadata?: TransloaditJsonValue;
			filename?: string;
			mediaType: string;
			providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			type: 'file';
	  }
	| {
			data:
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf5d9098ba6719b6eInput
				| string
				| { [key: string]: string };
			experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			filename?: string;
			mediaType: string;
			providerOptions?: TransloaditJsonValue;
			type: 'file';
	  }
	| {
			data:
				| TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGf5d9098ba6719b6eInput
				| string
				| { [key: string]: string };
			experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			filename?: string;
			mediaType: string;
			providerOptions: null;
			type: 'file';
	  };

export type TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGfd8ca7fa135859f0Input =
	| {
			experimental_content?: TransloaditJsonValue;
			experimental_providerMetadata?: TransloaditJsonValue;
			isError?: TransloaditJsonValue;
			output?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c037b1a2b579d27Input;
			providerOptions: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			result?: TransloaditJsonValue;
			toolCallId: string;
			toolName: string;
			type: 'tool-result';
	  }
	| {
			experimental_content?: TransloaditJsonValue;
			experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			isError?: TransloaditJsonValue;
			output?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c037b1a2b579d27Input;
			providerOptions?: TransloaditJsonValue;
			result?: TransloaditJsonValue;
			toolCallId: string;
			toolName: string;
			type: 'tool-result';
	  }
	| {
			experimental_content?: TransloaditJsonValue;
			experimental_providerMetadata?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropGdc2b6241c1875e29Input;
			isError?: TransloaditJsonValue;
			output?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0AdditionalPropG9c037b1a2b579d27Input;
			providerOptions: null;
			result?: TransloaditJsonValue;
			toolCallId: string;
			toolName: string;
			type: 'tool-result';
	  };

export type TransloaditExchangesApi2CreateAssemblyRequestTransportNamedAdditionalFields0SchemaInput =
	string;

/** Parameters used to create an Assembly from direct Steps or a Template. */
export type TransloaditExchangesApi2CreateAssemblyRequestWireParamsBearerInput =
	| {
			/** Set to true to publish real-time Assembly execution-progress events. This is ignored for URL Transform Assemblies. */
			emit_execution_progress?: boolean;
			/** Selects the ExifTool stack for metadata extraction in this Assembly. This does not select the processing stack for Robot Steps. */
			exiftool_stack?: string;
			/** Selects the FFmpeg stack for metadata extraction in this Assembly. This does not select the processing stack for Robot Steps. Set `ffmpeg_stack` on the relevant Robot Step to select its processing stack. */
			ffmpeg_stack?: string;
			/** An object of string keyed values (name -> value) that can be used as Assembly Variables, just like additional form fields can. You can use anything that is JSON stringifyable as a value */
			fields?: Record<string, TransloaditJsonValue>;
			imagemagick_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesImagemagickStackInput;
			/** Selects the MediaInfo stack for metadata extraction in this Assembly. This does not select the processing stack for Robot Steps. */
			mediainfo_stack?: string;
			/** Selects the MPlayer stack for metadata extraction in this Assembly. This does not select the processing stack for Robot Steps. */
			mplayer_stack?: string;
			notification_payload?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesNotificationPayloadInput;
			notify_url?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesNotifyUrlInput;
			quiet?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesQuietInput;
			/** URL to redirect a browser upload to after the upload completes. The Assembly ID and status URL are appended as query parameters while preserving any existing query parameters and fragment. */
			redirect_url?: string;
			response_headers?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesResponseHeadersInput;
			/** Partial Step values merged into the named Steps of the stored Template. Their complete Robot-specific shape is validated after the Template is loaded. */
			steps: {
				[key: string]: {
					robot?:
						| '/ai/chat'
						| '/audio/artwork'
						| '/audio/concat'
						| '/audio/encode'
						| '/audio/loop'
						| '/audio/merge'
						| '/audio/split'
						| '/audio/waveform'
						| '/azure/import'
						| '/azure/store'
						| '/backblaze/import'
						| '/backblaze/store'
						| '/box/import'
						| '/box/store'
						| '/cloudfiles/import'
						| '/cloudfiles/store'
						| '/cloudflare/import'
						| '/cloudflare/store'
						| '/digitalocean/import'
						| '/digitalocean/store'
						| '/document/autorotate'
						| '/document/convert'
						| '/document/extract'
						| '/document/merge'
						| '/document/ocr'
						| '/document/optimize'
						| '/document/split'
						| '/document/thumbs'
						| '/document/watermark'
						| '/dropbox/import'
						| '/dropbox/store'
						| '/edgly/deliver'
						| '/file/compress'
						| '/file/decompress'
						| '/file/filter'
						| '/file/hash'
						| '/file/preview'
						| '/file/read'
						| '/file/serve'
						| '/file/verify'
						| '/file/virusscan'
						| '/ftp/import'
						| '/ftp/store'
						| '/google/import'
						| '/google/store'
						| '/html/convert'
						| '/http/import'
						| '/http/request'
						| '/image/bgremove'
						| '/image/compare'
						| '/image/copyrightdetect'
						| '/image/describe'
						| '/image/enhance'
						| '/image/facedetect'
						| '/image/generate'
						| '/image/merge'
						| '/image/ocr'
						| '/image/optimize'
						| '/image/resize'
						| '/image/upscale'
						| '/mega/import'
						| '/mega/store'
						| '/meta/write'
						| '/minio/import'
						| '/minio/store'
						| '/s3/import'
						| '/s3/store'
						| '/script/run'
						| '/sftp/import'
						| '/sftp/store'
						| '/speech/transcribe'
						| '/supabase/import'
						| '/supabase/store'
						| '/swift/import'
						| '/swift/store'
						| '/text/speak'
						| '/text/translate'
						| '/tigris/import'
						| '/tigris/store'
						| '/tlcdn/deliver'
						| '/transloadit/import'
						| '/transloadit/store'
						| '/tus/store'
						| '/upload/handle'
						| '/video/adaptive'
						| '/video/artwork'
						| '/video/concat'
						| '/video/encode'
						| '/video/generate'
						| '/video/merge'
						| '/video/ondemand'
						| '/video/split'
						| '/video/subtitle'
						| '/video/thumbs'
						| '/vimeo/import'
						| '/vimeo/store'
						| '/wasabi/import'
						| '/wasabi/store'
						| '/youtube/store';
				};
			};
			/** The ID of the Template that contains your Assembly Instructions. If you set `allow_steps_override` to `false` in your Template, then `steps` and `template_id` will be mutually exclusive: you may supply only one of these parameters. */
			template_id: string;
			/** Usage tags recorded on an Assembly. */
			usage_tags?: string;
	  }
	| {
			/** Set to true to publish real-time Assembly execution-progress events. This is ignored for URL Transform Assemblies. */
			emit_execution_progress?: boolean;
			/** Selects the ExifTool stack for metadata extraction in this Assembly. This does not select the processing stack for Robot Steps. */
			exiftool_stack?: string;
			/** Selects the FFmpeg stack for metadata extraction in this Assembly. This does not select the processing stack for Robot Steps. Set `ffmpeg_stack` on the relevant Robot Step to select its processing stack. */
			ffmpeg_stack?: string;
			/** An object of string keyed values (name -> value) that can be used as Assembly Variables, just like additional form fields can. You can use anything that is JSON stringifyable as a value */
			fields?: Record<string, TransloaditJsonValue>;
			imagemagick_stack?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesImagemagickStackInput;
			/** One HTTP(S) URL, or a list of up to 10, that Transloadit downloads as the input files of the Builtin Template selected with `template_id`, instead of your client uploading them. Only Builtin Templates that accept an input file support it, and the request must be signed or Bearer-authenticated.… */
			input_url?: string | Array<string>;
			/** Selects the MediaInfo stack for metadata extraction in this Assembly. This does not select the processing stack for Robot Steps. */
			mediainfo_stack?: string;
			/** Selects the MPlayer stack for metadata extraction in this Assembly. This does not select the processing stack for Robot Steps. */
			mplayer_stack?: string;
			notification_payload?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesNotificationPayloadInput;
			notify_url?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesNotifyUrlInput;
			quiet?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesQuietInput;
			/** URL to redirect a browser upload to after the upload completes. The Assembly ID and status URL are appended as query parameters while preserving any existing query parameters and fragment. */
			redirect_url?: string;
			response_headers?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf0PropertiesResponseHeadersInput;
			/** Contains Assembly Instructions. */
			steps?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0Input;
			/** The ID of the Template that contains your Assembly Instructions. If you set `allow_steps_override` to `false` in your Template, then `steps` and `template_id` will be mutually exclusive: you may supply only one of these parameters. */
			template_id?: string;
			/** Usage tags recorded on an Assembly. */
			usage_tags?: string;
	  };

export type TransloaditExchangesApi2CreateAuthKeyRequestWireParamsBearerInput =
	{
		/** Custom Auth Key value of 32–64 ASCII letters, digits, hyphens, or underscores. API2 generates a random value when omitted; prefer that over choosing a predictable value. Existing Auth Key values remain valid and cannot be changed in place. */
		auth_key?: string;
		/** Whether the generated secret may be revealed once after creation. Defaults to false. The creation response itself includes the secret regardless of this setting; store it securely. */
		can_show_auth_secret?: boolean | 0 | 1;
		/** Human-readable Auth Key description. Characters outside Unicode’s Basic Multilingual Plane, including most emoji, are not supported. */
		description?: string;
		/** Whether this Auth Key can authenticate Smart CDN URLs in addition to ordinary API requests and bearer-token issuance. Each operation still requires its own scope. On creation, omission defaults to false. On update, omission keeps the current value; send false explicitly to disable Smart CDN use. */
		is_allowed_for_smartcdn?: boolean | 0 | 1;
		/** Algorithm for the additional Transloadit-Signature webhook header. The legacy SHA-1 signature form field remains unchanged. Defaults to null (no additional header). On update, omission preserves the current value; null disables the additional header. Independent of API request signing. */
		notification_signature_algo?: 'sha256' | 'sha384' | null;
		/** Comma-separated Auth Key scopes. Duplicate scopes are normalized by API2. */
		scope: string;
		/** Minimum HMAC algorithm for prefixed API request signatures, ordered sha1 < sha256 < sha384 < sha512. A sha256 setting accepts sha256, sha384 and sha512, never sha1 or bare digests. Legacy bare signatures retain their existing exact-algorithm restrictions. A null setting keeps the legacy accepted… */
		signature_algo?: 'sha1' | 'sha256' | 'sha384' | null;
	};

export type TransloaditExchangesApi2CreateTemplateCredentialRequestWireParamsBearerInput =
	{
		/** Key and value pairs for this credential type. Pass a JSON object or a JSON-encoded string that decodes to an object. See [supported credential types](/docs/api/template-credentials-types-get/) for their fields and [updating credentials](/docs/api/template-credentials-credentials-id-put/) for… */
		content: Record<string, TransloaditJsonValue> | string;
		/** Name of the Template Credentials. Must be between 3 and 255 characters and contain only letters, digits, dashes, underscores, and dots. */
		name: string;
		/** The service these credentials belong to. On update, resend the existing type unchanged. To use a different service, create another Template Credential. */
		type:
			| 'ai'
			| 'azure'
			| 'backblaze'
			| 'box'
			| 'cloudflare'
			| 'companion'
			| 'digitalocean'
			| 'dropbox'
			| 'ftp'
			| 'google'
			| 'http'
			| 'mega'
			| 'minio'
			| 'rackspace'
			| 's3'
			| 'sftp'
			| 'supabase'
			| 'swift'
			| 'tigris'
			| 'vimeo'
			| 'wasabi'
			| 'youtube';
	};

export type TransloaditExchangesApi2CreateTemplateRequestWireParamsBearerInput =
	{
		/** Controls how long the Assembly Status is retained for Assemblies created from this Template. */
		assembly_status_expiry?: '1day' | '30days' | '7days' | '90days' | 'NoSave';
		/** ID of an active, unexpired Auth Key belonging to this Workspace, with permission to create Assemblies. Required when enabling the Cron Template preview. The key must permit signing and cannot be an internal key. */
		cron_auth_key_id?: string | null;
		/** New Templates and copies are always created with scheduling disabled, including when this field is true. Enable scheduling through a separate Template update after reviewing its region, schedule, Instructions, and Auth Key. */
		cron_enabled?: boolean;
		/** Maximum simultaneous scheduled runs of this Template. Defaults to 1 on creation; omission on update preserves the saved limit. Ticks at the limit are skipped, not queued. Pending starts and unresolved runs count until completion or the checkpoint-loss timeout. Lost runs release their slot… */
		cron_max_concurrent_runs?: number;
		/** Regional API used for scheduled Assemblies. Required when enabling the Cron Template preview. */
		cron_region?: 'ap-southeast-1' | 'eu-west-1' | 'us-east-1' | null;
		/** Six-field numeric cron expression, evaluated in UTC: second, minute, hour, day of month, month, and weekday. Supports wildcards, comma-separated values, ranges, and steps. Scheduled ticks must be at least 10 seconds apart. Cron Template scheduling is an access-controlled preview. */
		cron_schedule_with_seconds?: string | null;
		/** Name of this Template. Use 3–200 lowercase Latin letters, numbers, or dashes. The name `tmp` and service-reserved names are unavailable. */
		name: string;
		/** Use `1` to require a valid signature when creating Assemblies from this Template with an Auth Key. Valid bearer tokens bypass this signature requirement; their scopes and audience still apply. This setting does not add authentication to Assembly status, cancellation or upload capability URLs.… */
		require_signature_auth?: 0 | 1;
		/** Assembly Instructions stored in this Template. Prefer the structured JSON object; a JSON-encoded string remains accepted for compatibility. */
		template:
			| {
					/** Set this to false in a stored Template to disallow overriding its Steps at runtime. The Template may then be used with `template_id`, or direct `steps` may be supplied without it, but not both. A value supplied only while creating an Assembly does not control this policy. */
					allow_steps_override?: boolean;
					/** Optional authentication and upload constraints for an Assembly. The API key may be omitted for bearer-authenticated requests or when only upload constraints are stored in a Template. */
					auth?: {
						/** ISO 8601 expiration timestamp in the future. Required when a request is signed or requires signature authentication; bearer-authenticated requests may omit it. */
						expires?: string;
						/** Transloadit API key used to authenticate requests */
						key?: string;
						/** Maximum number of input files allowed per Assembly. If the number of uploaded or imported files exceeds this limit, the Assembly will be stopped with an error. This is useful for preventing abuse when Signature Authentication credentials are exposed. */
						max_number_of_files?: number;
						/** Maximum total expected upload size in bytes for the Assembly, including request-body overhead. This is not a per-file limit and does not guarantee rejection before a resumable transfer starts. */
						max_size?: number;
						/** Regular expression matched against a supplied HTTP Referer. Invalid expressions and expressions that exceed the evaluation time limit are rejected. Missing Referer headers pass this check; use Signature Authentication to authenticate requests. */
						referer?: string;
					};
					/** Set to true to publish real-time Assembly execution-progress events. This is ignored for URL Transform Assemblies. */
					emit_execution_progress?: boolean;
					/** Ignored when stored in a Template. To select the ExifTool stack for metadata extraction, set `exiftool_stack` in the top-level Assembly request params instead. */
					exiftool_stack?: string;
					/** Ignored when stored in a Template. To select the FFmpeg stack for metadata extraction, set `ffmpeg_stack` in the top-level Assembly request params instead. */
					ffmpeg_stack?: string;
					/** An object of string keyed values (name -> value) that can be used as Assembly Variables, just like additional form fields can. You can use anything that is JSON stringifyable as a value */
					fields?: Record<string, TransloaditJsonValue>;
					/** Ignored when stored in a Template. To select the ImageMagick stack for metadata extraction, set `imagemagick_stack` in the top-level Assembly request params instead. */
					imagemagick_stack?: string;
					/** Ignored when stored in a Template. To select the MediaInfo stack for metadata extraction, set `mediainfo_stack` in the top-level Assembly request params instead. */
					mediainfo_stack?: string;
					/** Ignored when stored in a Template. To select the MPlayer stack for metadata extraction, set `mplayer_stack` in the top-level Assembly request params instead. */
					mplayer_stack?: string;
					/** Controls the size of the payload sent in Assembly notifications. Notification replays reuse filters supplied in the original Assembly request; filters defined only in a Template are not preserved on replay. An empty array (default) sends the complete Assembly Status. Add `"without_params"` so… */
					notification_payload?: Array<
						| 'without_params'
						| 'without_result_meta_data'
						| 'without_results'
						| 'without_upload_meta_data'
						| 'without_uploads'
					>;
					/** Transloadit can send a Pingback to your server when the Assembly is completed. We’ll send the Assembly Status as a JSON string in the `transloadit` field of an `application/x-www-form-urlencoded` POST request to the URL supplied here. Use `notification_payload` to reduce the payload size (e.g.… */
					notify_url?: string | null;
					/** Set this to true to minimize the initial Assembly-creation response. A successful response includes only ok and assembly_id; an error response retains error, http_code, message, reason and assembly_id when available. This is response minimization, not access control: anyone with the returned… */
					quiet?: boolean;
					/** URL to redirect a browser upload to after the upload completes. The Assembly ID and status URL are appended as query parameters while preserving any existing query parameters and fragment. */
					redirect_url?: string;
					/** CORS response headers emitted by an Assembly. Set the CORS headers described below inside `response_headers.cors` or at the top level, for example `response_headers: { "cors": { "Access-Control-Allow-Origin": "https://example.com", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" } }`. Names… */
					response_headers?: {
						cors?: {
							'Access-Control-Allow-Credentials'?: boolean;
							'Access-Control-Allow-Headers'?: string;
							'Access-Control-Allow-Methods'?: string;
							'Access-Control-Allow-Origin'?: string;
							'Access-Control-Allow-Private-Network'?: boolean;
							'Access-Control-Allow-Public-Network'?: boolean;
							'Access-Control-Expose-Headers'?: string;
							'Access-Control-Max-Age'?: number;
						};
					};
					/** Contains Assembly Instructions. */
					steps?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0Input;
					/** Ignored when stored in a Template. Templates do not inherit Instructions from another Template. Put the Steps directly in this Template and select it using `template_id` in the top-level Assembly request params. */
					template_id?: string;
					/** Usage tags recorded on an Assembly. */
					usage_tags?: string;
			  }
			| string;
		/** Controls how long transcoding results are retained for Assemblies created from this Template. */
		transcoding_result_expiry?: '1day' | 'NoSave';
	};

export type TransloaditExchangesApi2DeleteDamAssetRequestWireParamsBearerInput =
	Record<string, TransloaditJsonValue>;

export type TransloaditExchangesApi2GetBillRequestWireParamsBearerInput =
	Record<string, TransloaditJsonValue>;

export type TransloaditExchangesApi2GetDamAssetRequestWireParamsBearerInput = {
	/** Optional retained version of the selected asset. Omit for the current version. A missing or deleted version returns an error and never falls back to current bytes. */
	version_id?: string;
};

export type TransloaditExchangesApi2GetTemplateCredentialRequestWireParamsBearerInput =
	Record<string, TransloaditJsonValue>;

export type TransloaditExchangesApi2GetTemplateRequestWireParamsBearerInput =
	Record<string, TransloaditJsonValue>;

export type TransloaditExchangesApi2ListAssembliesRequestWireParamsBearerInput =
	{
		/** Restricts results to one Assembly ID. */
		assembly_id?: string;
		/** Specifies the minimum Assembly UTC creation date/time. Only Assemblies after this time are returned. Use the format `Y-m-d H:i:s`. Defaults to seven days before the request. Exact Assembly ID lookups have no default lower bound. */
		fromdate?: string;
		/** Specifies one search expression directly or as a string array whose items are joined with commas. Nonblank rendered expressions must contain at least three characters after trimming. It matches an Assembly ID or six-character ID prefix, a recognized error code, or (when Assembly field search is… */
		keywords?: string | Array<string>;
		/** Specifies the sort direction. Defaults to `desc`. */
		order?: 'asc' | 'desc';
		/** Specifies the current page within the current pagination. Defaults to `1`. The derived offset `(page - 1) * pagesize` must remain a safe integer. */
		page?: number;
		/** Specifies how many Assemblies to return per API request. Defaults to `50`. */
		pagesize?: number;
		/** Restricts results to a region. Omission, a whitespace-only value, or `all` includes every region. */
		region?: string;
		/** Specifies the field used to sort results. Defaults to `created_ts`. */
		sort?: 'created' | 'created_ts' | 'updated';
		/** Restricts results to a Template ID or name. Use `no_template` for Assemblies without a Template. Omission or `all` includes every Template. */
		template_id?: string;
		/** Specifies the maximum Assembly UTC creation date/time. Only Assemblies before this time are returned. Use the format `Y-m-d H:i:s`. */
		todate?: string;
		/** Specifies the types of Assemblies to retrieve. Defaults to `all`. */
		type?:
			| 'all'
			| 'canceled'
			| 'completed'
			| 'executing'
			| 'expired'
			| 'failed'
			| 'fixable'
			| 'problematic'
			| 'request_aborted'
			| 'uploading';
	};

export type TransloaditExchangesApi2ListAuditLogRequestNormalizedParamsPropertiesToAllOf0Input =
	TransloaditJsonValue;

export type TransloaditExchangesApi2ListAuditLogRequestWireParamsBearerInput = {
	/** Return only entries performed by this actor, using the `actor.id` value of an entry, such as an Auth Key ID or a user ID. */
	actor?: string;
	/** Opaque value from a previous response’s `next_cursor`. Send it with the same filters to retrieve the next, older page. Omit it for the newest page. */
	cursor?: string;
	/** Return only entries created at or after this ISO 8601 timestamp, such as `2026-11-01T00:00:00Z`. */
	from?: TransloaditExchangesApi2ListAuditLogRequestNormalizedParamsPropertiesToAllOf0Input;
	/** Maximum number of entries to return. */
	page_size?: number;
	/** Return only entries created before this ISO 8601 timestamp. The timestamp itself is excluded. */
	to?: TransloaditExchangesApi2ListAuditLogRequestNormalizedParamsPropertiesToAllOf0Input;
	/** Return only entries of this event type, such as `auth_key.create`. A resource prefix ending in a dot, such as `auth_key.`, returns all events of that resource. Unknown types are rejected. */
	type?: string;
};

export type TransloaditExchangesApi2ListAuthKeysRequestWireParamsBearerInput =
	Record<string, TransloaditJsonValue>;

export type TransloaditExchangesApi2ListDamAssetsRequestWireParamsBearerInput =
	{
		/** Opaque continuation value from next_cursor in the previous response. Keep the same prefix while paging. Omit for the first page. */
		cursor?: string;
		/** Maximum number of assets per page. Defaults to 100 and accepts up to 500; follow next_cursor until null. */
		limit?: number;
		/** Only list current asset paths starting with this case-sensitive prefix. The empty default includes the whole Workspace; include a trailing slash to select a directory boundary. */
		prefix?: string;
		/** Only list assets whose filename contains this text, ignoring case and accents. Combine it with prefix to search one directory and everything below it. Keep the same search while paging. */
		search?: string;
	};

export type TransloaditExchangesApi2ListDamFoldersRequestWireParamsBearerInput =
	{
		/** Continuation value from next_cursor. Keep the same prefix and search while paging. */
		cursor?: string;
		/** Maximum number of folders per page, from 1 to 500. Defaults to 100. */
		limit?: number;
		/** Only list live folder paths starting with this case-sensitive prefix. Include a trailing slash to select a directory boundary. The default searches the entire Workspace. */
		prefix?: string;
		/** Only list folders whose own name contains this text, ignoring case and accents. Includes empty folders. Ancestor names are not searched. SQL wildcard characters are literal. */
		search?: string;
	};

export type TransloaditExchangesApi2ListPriorityJobSlotsRequestWireParamsBearerInput =
	Record<string, TransloaditJsonValue>;

export type TransloaditExchangesApi2ListTemplateCronRunsRequestWireParamsBearerInput =
	{
		/** Return ticks scheduled before this UTC ISO timestamp. Omit it for the newest page; use the response’s `next_before` value to retrieve the next page within the 30-day history window. */
		before?: TransloaditJsonValue;
	};

export type TransloaditExchangesApi2ListTemplatesRequestWireParamsBearerInput =
	{
		/** Specifies the minimum UTC creation date/time for Workspace Templates. Only Workspace Templates created at or after this time are returned; Builtin Templates are not filtered by creation date. Use a UTC timestamp such as `2026-08-01 00:00:00` (`YYYY-MM-DD HH:mm:ss`). */
		fromdate?: string;
		/** Controls whether Builtin Templates are included. Use `latest` (recommended) or `all`; prefix either with `exclusively-` to return only Builtin Templates. Builtin Templates appear before Workspace Templates in catalog order and share the requested pagination. The sort, order, fromdate and todate… */
		include_builtin?:
			| 'all'
			| 'exclusively-all'
			| 'exclusively-latest'
			| 'latest'
			| 'none';
		/** Filters Workspace Template names using a SQL LIKE pattern surrounded by `%`. Within your value, `%` matches any sequence of characters and `_` matches one character. Prefer a single string. String arrays remain accepted for released clients and are joined with commas into one pattern, not… */
		keywords?: string | Array<string>;
		/** Specifies the sort direction for Workspace Templates. Does not change Builtin Template ordering. Defaults to `desc`. */
		order?: 'asc' | 'desc';
		/** Specifies the current page within the current pagination. Defaults to `1`. */
		page?: number;
		/** Specifies how many Templates to return per API request. Defaults to `850`. */
		pagesize?: number;
		/** Specifies the field used to sort Workspace Templates. Does not change Builtin Template ordering. Defaults to `created`. */
		sort?: 'created' | 'id' | 'last_used' | 'modified' | 'name';
		/** Specifies the maximum UTC creation date/time for Workspace Templates. Only Workspace Templates created at or before this time are returned; Builtin Templates are not filtered by creation date. Use a UTC timestamp such as `2026-08-01 00:00:00` (`YYYY-MM-DD HH:mm:ss`). */
		todate?: string;
	};

export type TransloaditExchangesApi2MoveDamAssetRequestWireParamsBearerInput = {
	/** Destination folder ID. Set to `null` to move the asset to the root. Omit to keep its current folder, for example when only renaming it with `filename`. */
	destination_folder_id?: string | null;
	/** New filename without a folder path. Names are normalized to Unicode NFC and remain case-sensitive. Whitespace-only names, `.` or `..`, slashes, backslashes, control characters, and invalid Unicode are rejected. Other leading or trailing spaces are preserved. The combined destination folder and… */
	filename?: string;
};

export type TransloaditExchangesApi2MoveDamEntryRequestWireParamsBearerInput = {
	/** New Workspace-relative path of the same kind as source. End folder paths with a slash. An occupied destination is refused rather than overwritten or merged. */
	destination: string;
	/** Existing Workspace-relative file or folder path. End folder paths with a slash. The native move preserves asset and version IDs. */
	source: string;
};

export type TransloaditExchangesApi2PriorityJobSlotStatsRequestWireParamsBearerInput =
	{
		/** Selects average or maximum slot usage. Omission or null defaults to average usage. */
		aggregation?: 'avg' | 'max' | null;
		/** Region to include, or `all` for every region. */
		region: string;
		/** Date and time at which the statistics window begins, at most 91 days ago. ISO 8601 is recommended; API2 also preserves date strings accepted by its existing parser. A longer lookback is rejected with the endpoint’s invalid-time error. */
		since: string;
	};

export type TransloaditExchangesApi2ReplayAssemblyNotificationRequestWireParamsBearerInput =
	{
		/** Values available to placeholders in the notification URL used for this replay. Original Assembly field values are not inherited. Resupply any fields needed by the URL template; missing placeholders are replaced with empty strings. */
		fields?: Record<string, TransloaditJsonValue>;
		/** Overrides the original Assembly notification URL for this replay. Omission, null, or an empty string reuses the original URL template, not its previously resolved URL. Field placeholders are evaluated again using only replay-supplied fields. Resupply any required fields or pass the desired… */
		notify_url?: string | null;
		/** Waits for replay execution to finish. Omission defaults to true; false returns immediately after starting it. A successful replay API response does not confirm Webhook delivery, even when true. Check the recorded delivery status and response_code in the Assembly Notification listing. */
		wait?: boolean;
	};

/** A full Assembly step or partial replay step override. Replay keeps this relaxed so credentials and missing robot properties can be merged back from the original Template before normal Assembly validation runs. */
export type TransloaditExchangesApi2ReplayAssemblyRequestNormalizedParamsPropertiesStepsAnyOf1ItemsInput =
	{
		field?: TransloaditJsonValue;
		force_name?: TransloaditJsonValue;
		key?: TransloaditJsonValue;
		output_meta?: TransloaditJsonValue;
		password?: TransloaditJsonValue;
		prompt?: TransloaditJsonValue;
		robot?: string;
		secret?: TransloaditJsonValue;
		url?: TransloaditJsonValue;
		use?: TransloaditJsonValue;
	};

export type TransloaditExchangesApi2ReplayAssemblyRequestWireParamsBearerInput =
	{
		/** Values merged on top of the original Assembly fields and made available as Assembly Variables in the replay. */
		fields?: Record<string, TransloaditJsonValue>;
		/** Overrides the notification URL for the replayed Assembly. An omitted, null, or empty value does not override the inherited URL. By default, or when the original Assembly has no Template, the URL from the original merged Assembly Instructions is reevaluated using the replay’s fields and Assembly… */
		notify_url?: string | null;
		/** Specify `1` to fetch and reparse the Template used by the original Assembly, which is useful if the Template changed in the meantime. Specify `0`, or omit this property, to reuse the original merged Assembly Instructions. */
		reparse_template?: 0 | 1;
		/** Replay step overrides. Object-form steps are the normal Assembly shape; array-form steps are accepted for legacy replay compatibility and normalized before execution. */
		steps?:
			| {
					[
						key: string
					]: TransloaditExchangesApi2ReplayAssemblyRequestNormalizedParamsPropertiesStepsAnyOf1ItemsInput;
			  }
			| Array<TransloaditExchangesApi2ReplayAssemblyRequestNormalizedParamsPropertiesStepsAnyOf1ItemsInput>;
	};

export type TransloaditExchangesApi2UpdateAuthKeyRequestWireParamsBearerInput =
	{
		/** Human-readable Auth Key description. Characters outside Unicode’s Basic Multilingual Plane, including most emoji, are not supported. */
		description?: string;
		/** Whether this Auth Key is active. */
		is_active?: boolean | 0 | 1;
		/** Whether this Auth Key can authenticate Smart CDN URLs in addition to ordinary API requests and bearer-token issuance. Each operation still requires its own scope. On creation, omission defaults to false. On update, omission keeps the current value; send false explicitly to disable Smart CDN use. */
		is_allowed_for_smartcdn?: boolean | 0 | 1;
		/** Algorithm for the additional Transloadit-Signature webhook header. The legacy SHA-1 signature form field remains unchanged. Defaults to null (no additional header). On update, omission preserves the current value; null disables the additional header. Independent of API request signing. */
		notification_signature_algo?: 'sha256' | 'sha384' | null;
		/** Comma-separated Auth Key scopes. Duplicate scopes are normalized by API2. */
		scope?: string;
		/** Minimum HMAC algorithm for prefixed API request signatures, ordered sha1 < sha256 < sha384 < sha512. A sha256 setting accepts sha256, sha384 and sha512, never sha1 or bare digests. Legacy bare signatures retain their existing exact-algorithm restrictions. A null setting keeps the legacy accepted… */
		signature_algo?: 'sha1' | 'sha256' | 'sha384' | null;
	};

export type TransloaditExchangesApi2UpdateTemplateCredentialRequestWireParamsBearerInput =
	{
		/** Omit this field or send `null` to retain all existing content. Key and value pairs for this credential type. Pass a JSON object or a JSON-encoded string that decodes to an object. See [supported credential types](/docs/api/template-credentials-types-get/) for their fields and [updating… */
		content?: (Record<string, TransloaditJsonValue> | string) | null;
		/** Name of the Template Credentials. Must be between 3 and 255 characters and contain only letters, digits, dashes, underscores, and dots. */
		name: string;
		/** The service these credentials belong to. On update, resend the existing type unchanged. To use a different service, create another Template Credential. */
		type:
			| 'ai'
			| 'azure'
			| 'backblaze'
			| 'box'
			| 'cloudflare'
			| 'companion'
			| 'digitalocean'
			| 'dropbox'
			| 'ftp'
			| 'google'
			| 'http'
			| 'mega'
			| 'minio'
			| 'rackspace'
			| 's3'
			| 'sftp'
			| 'supabase'
			| 'swift'
			| 'tigris'
			| 'vimeo'
			| 'wasabi'
			| 'youtube';
	};

export type TransloaditExchangesApi2UpdateTemplateRequestWireParamsBearerInput =
	{
		/** Controls how long the Assembly Status is retained for Assemblies created from this Template. */
		assembly_status_expiry?: '1day' | '30days' | '7days' | '90days' | 'NoSave';
		/** ID of an active, unexpired Auth Key belonging to this Workspace, with permission to create Assemblies. Required when enabling the Cron Template preview. The key must permit signing and cannot be an internal key. */
		cron_auth_key_id?: string | null;
		/** Enables or disables the Cron Template preview. Enabling or editing an active schedule requires the caller to have Assembly creation permission. Omission keeps the current setting while scheduling remains available; an ordinary edit automatically disables scheduling if preview access is… */
		cron_enabled?: boolean;
		/** Maximum simultaneous scheduled runs of this Template. Defaults to 1 on creation; omission on update preserves the saved limit. Ticks at the limit are skipped, not queued. Pending starts and unresolved runs count until completion or the checkpoint-loss timeout. Lost runs release their slot… */
		cron_max_concurrent_runs?: number;
		/** Regional API used for scheduled Assemblies. Required when enabling the Cron Template preview. */
		cron_region?: 'ap-southeast-1' | 'eu-west-1' | 'us-east-1' | null;
		/** Six-field numeric cron expression, evaluated in UTC: second, minute, hour, day of month, month, and weekday. Supports wildcards, comma-separated values, ranges, and steps. Scheduled ticks must be at least 10 seconds apart. Cron Template scheduling is an access-controlled preview. */
		cron_schedule_with_seconds?: string | null;
		/** Name of this Template. Use 3–200 lowercase Latin letters, numbers, or dashes. The name `tmp` and service-reserved names are unavailable. */
		name?: string;
		/** Use `1` to require a valid signature when creating Assemblies from this Template with an Auth Key. Valid bearer tokens bypass this signature requirement; their scopes and audience still apply. This setting does not add authentication to Assembly status, cancellation or upload capability URLs.… */
		require_signature_auth?: 0 | 1;
		/** Assembly Instructions stored in this Template. Prefer the structured JSON object; a JSON-encoded string remains accepted for compatibility. */
		template?:
			| {
					/** Set this to false in a stored Template to disallow overriding its Steps at runtime. The Template may then be used with `template_id`, or direct `steps` may be supplied without it, but not both. A value supplied only while creating an Assembly does not control this policy. */
					allow_steps_override?: boolean;
					/** Optional authentication and upload constraints for an Assembly. The API key may be omitted for bearer-authenticated requests or when only upload constraints are stored in a Template. */
					auth?: {
						/** ISO 8601 expiration timestamp in the future. Required when a request is signed or requires signature authentication; bearer-authenticated requests may omit it. */
						expires?: string;
						/** Transloadit API key used to authenticate requests */
						key?: string;
						/** Maximum number of input files allowed per Assembly. If the number of uploaded or imported files exceeds this limit, the Assembly will be stopped with an error. This is useful for preventing abuse when Signature Authentication credentials are exposed. */
						max_number_of_files?: number;
						/** Maximum total expected upload size in bytes for the Assembly, including request-body overhead. This is not a per-file limit and does not guarantee rejection before a resumable transfer starts. */
						max_size?: number;
						/** Regular expression matched against a supplied HTTP Referer. Invalid expressions and expressions that exceed the evaluation time limit are rejected. Missing Referer headers pass this check; use Signature Authentication to authenticate requests. */
						referer?: string;
					};
					/** Set to true to publish real-time Assembly execution-progress events. This is ignored for URL Transform Assemblies. */
					emit_execution_progress?: boolean;
					/** Ignored when stored in a Template. To select the ExifTool stack for metadata extraction, set `exiftool_stack` in the top-level Assembly request params instead. */
					exiftool_stack?: string;
					/** Ignored when stored in a Template. To select the FFmpeg stack for metadata extraction, set `ffmpeg_stack` in the top-level Assembly request params instead. */
					ffmpeg_stack?: string;
					/** An object of string keyed values (name -> value) that can be used as Assembly Variables, just like additional form fields can. You can use anything that is JSON stringifyable as a value */
					fields?: Record<string, TransloaditJsonValue>;
					/** Ignored when stored in a Template. To select the ImageMagick stack for metadata extraction, set `imagemagick_stack` in the top-level Assembly request params instead. */
					imagemagick_stack?: string;
					/** Ignored when stored in a Template. To select the MediaInfo stack for metadata extraction, set `mediainfo_stack` in the top-level Assembly request params instead. */
					mediainfo_stack?: string;
					/** Ignored when stored in a Template. To select the MPlayer stack for metadata extraction, set `mplayer_stack` in the top-level Assembly request params instead. */
					mplayer_stack?: string;
					/** Controls the size of the payload sent in Assembly notifications. Notification replays reuse filters supplied in the original Assembly request; filters defined only in a Template are not preserved on replay. An empty array (default) sends the complete Assembly Status. Add `"without_params"` so… */
					notification_payload?: Array<
						| 'without_params'
						| 'without_result_meta_data'
						| 'without_results'
						| 'without_upload_meta_data'
						| 'without_uploads'
					>;
					/** Transloadit can send a Pingback to your server when the Assembly is completed. We’ll send the Assembly Status as a JSON string in the `transloadit` field of an `application/x-www-form-urlencoded` POST request to the URL supplied here. Use `notification_payload` to reduce the payload size (e.g.… */
					notify_url?: string | null;
					/** Set this to true to minimize the initial Assembly-creation response. A successful response includes only ok and assembly_id; an error response retains error, http_code, message, reason and assembly_id when available. This is response minimization, not access control: anyone with the returned… */
					quiet?: boolean;
					/** URL to redirect a browser upload to after the upload completes. The Assembly ID and status URL are appended as query parameters while preserving any existing query parameters and fragment. */
					redirect_url?: string;
					/** CORS response headers emitted by an Assembly. Set the CORS headers described below inside `response_headers.cors` or at the top level, for example `response_headers: { "cors": { "Access-Control-Allow-Origin": "https://example.com", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" } }`. Names… */
					response_headers?: {
						cors?: {
							'Access-Control-Allow-Credentials'?: boolean;
							'Access-Control-Allow-Headers'?: string;
							'Access-Control-Allow-Methods'?: string;
							'Access-Control-Allow-Origin'?: string;
							'Access-Control-Allow-Private-Network'?: boolean;
							'Access-Control-Allow-Public-Network'?: boolean;
							'Access-Control-Expose-Headers'?: string;
							'Access-Control-Max-Age'?: number;
						};
					};
					/** Contains Assembly Instructions. */
					steps?: TransloaditExchangesApi2CreateAssemblyRequestNormalizedParamsAnyOf1PropertiesStepsAllOf0Input;
					/** Ignored when stored in a Template. Templates do not inherit Instructions from another Template. Put the Steps directly in this Template and select it using `template_id` in the top-level Assembly request params. */
					template_id?: string;
					/** Usage tags recorded on an Assembly. */
					usage_tags?: string;
			  }
			| string;
		/** Controls how long transcoding results are retained for Assemblies created from this Template. */
		transcoding_result_expiry?: '1day' | 'NoSave';
	};

export type TransloaditExchangesApi2AssemblyStatsResponses0Body = {
	errorStats?: Array<{
		data_from_ts?: number | null;
		error?: string | null;
		num_erroneous_assemblies?: number | null;
	}> | null;
	errorStatsGranularity?: number | null;
	errorStatsTotals?: Array<{
		error?: string | null;
		num_erroneous_assemblies?: number | null;
	}> | null;
	/** Duration of each statistics bucket in seconds. */
	granularity?: number | null;
	ok?: string | null;
	stats?: Array<{
		/** Average execution duration in seconds. */
		avg_execution_duration?: number | null;
		/** Average total input bytes per Assembly. */
		avg_input_file_sizes?: number | null;
		/** Average live queue duration in seconds. */
		avg_live_queue_duration?: number | null;
		/** Average total output bytes per Assembly. */
		avg_output_file_sizes?: number | null;
		/** Average processing speed in megabits per second. */
		avg_processing_speed?: number | null;
		/** Average upload duration in seconds. */
		avg_upload_duration?: number | null;
		/** Average upload speed in megabits per second. */
		avg_upload_speed?: number | null;
		/** Start of the statistics bucket as a Unix timestamp in seconds. */
		data_from_ts?: number | null;
		num_assemblies?: number | null;
		num_bytes?: number | null;
		num_cancelled_assemblies?: number | null;
		num_erroneous_assemblies?: number | null;
		num_files?: number | null;
		num_request_aborted_assemblies?: number | null;
		num_successful_assemblies?: number | null;
		total_bytes_usage?: number | null;
		total_execution_duration?: number | null;
		total_live_queue_duration?: number | null;
		total_num_output_files?: number | null;
		total_num_uploaded_bytes?: number | null;
		total_output_file_sizes?: number | null;
		total_upload_duration?: number | null;
	}> | null;
	totalAssemblies?: number | null;
	totalBytesProcessed?: number | null;
	totalBytesUploaded?: number | null;
	totalExecutionDuration?: number | null;
	totalFilesProcessed?: number | null;
	totalLiveQueueDuration?: number | null;
	totalOutputBytesProcessed?: number | null;
	totalOutputFilesProcessed?: number | null;
	totalUploadDuration?: number | null;
	totalUsage?: number | null;
};

export type TransloaditExchangesApi2BulkDeleteDamAssetsResponses0Body = {
	assets?: Array<{
		/** Case-sensitive, canonical 22-character Base64URL DAM identifier. */
		asset_id?: string | null;
		deleted_at?: TransloaditJsonValue | null;
	}> | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2BulkMoveDamAssetsResponses0Body = {
	assets?: Array<{
		asset?: {
			/** Stable asset ID. It survives native moves and renames; use it without a version to select the current bytes. */
			asset_id?: string | null;
			/** Whether the image has an alpha channel, even if all its pixels are opaque. Present when ThumbHash extraction succeeds; absence means unknown. */
			has_alpha?: boolean | null;
			/** Display height in pixels, after applying EXIF orientation, when known. */
			height?: number | null;
			/** Lowercase MD5 checksum of the stored bytes, when available. */
			md5hash?: string | null;
			/** MIME type of the stored bytes, or null when unknown. */
			mime?: string | null;
			/** Current mutable location relative to the Workspace. A rename makes the previous path stale; overwriting can change the bytes at this path. */
			path?: string | null;
			/** Lowercase SHA-256 checksum of the stored bytes, when available. */
			sha256?: string | null;
			/** Size of the stored file in bytes. */
			size?: number | null;
			/** Base64-encoded ThumbHash of this version’s displayed pixels, when requested with output_meta.thumbhash on its producing Step. This is image data: apply the same access controls as the original. */
			thumbhash?: string | null;
			/** Exact immutable version of this asset. Pair with asset_id to select retained bytes; a missing version never falls back to the current version. */
			version_id?: string | null;
			/** Display width in pixels, after applying EXIF orientation, when known. */
			width?: number | null;
			/** Workspace slug that owns this asset. Authenticate for the same Workspace when reading or managing it. */
			workspace?: string | null;
		} | null;
		/** Case-sensitive, canonical 22-character Base64URL DAM identifier. */
		asset_id?: string | null;
		deleted_at?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		filename?: string | null;
		/** Case-sensitive, canonical 22-character Base64URL DAM identifier. */
		folder_id?: string | null;
		path?: string | null;
		updated_at?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
	}> | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2CreateAuthKeyResponses0Body = {
	auth_key?: {
		auth_key?: string | null;
		auth_secret?: string | null;
		can_show_auth_secret?: boolean | null;
		/** Time the Auth Key was created, as an ISO 8601 timestamp, or null when no creation timestamp is recorded. */
		created?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		description?: string | null;
		id?: string | null;
		is_active?: boolean | null;
		is_allowed_for_smartcdn?: boolean | null;
		/** Approximate last-use time as an ISO 8601 timestamp, or null when no timestamp has been recorded. Usage is tracked asynchronously and persisted in batches, so this value may lag behind requests. It is not an exact audit timestamp, and null does not prove the key has never been used. */
		last_used?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		/** Time the Auth Key settings were last updated, as an ISO 8601 timestamp, or null when no modification timestamp is recorded. Usage tracking is reported separately in `last_used`. */
		modified?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		/** Algorithm for the additional Transloadit-Signature webhook header. The legacy SHA-1 signature form field remains unchanged. Defaults to null (no additional header). On update, omission preserves the current value; null disables the additional header. Independent of API request signing. */
		notification_signature_algo?: string | null;
		scope?: string | null;
		signature_algo?: string | null;
	} | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2CreateTemplateCredentialResponses0Body = {
	credential?: {
		account_id?: string | null;
		content?:
			| (
					| Record<string, TransloaditJsonValue>
					| Array<TransloaditJsonValue>
					| string
					| number
					| boolean
			  )
			| null;
		created?: (number | string) | null;
		deleted?: (number | string) | null;
		id?: string | null;
		modified?: (number | string) | null;
		name?: string | null;
		stringified?: string | null;
		type?: string | null;
	} | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2CreateTemplateResponses0Body = {
	assembly_status_expiry?: string | null;
	content?:
		| (
				| Record<string, TransloaditJsonValue>
				| Array<TransloaditJsonValue>
				| string
				| number
				| boolean
		  )
		| null;
	cron_auth_key_id?: string | null;
	cron_enabled?: boolean | null;
	cron_max_concurrent_runs?: number | null;
	cron_region?: string | null;
	cron_schedule_with_seconds?: string | null;
	id?: string | null;
	message?: string | null;
	name?: string | null;
	ok?: string | null;
	require_signature_auth?: number | null;
	transcoding_result_expiry?: string | null;
};

export type TransloaditExchangesApi2DeleteAuthKeyResponses0Body = {
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2DeleteDamAssetResponses0Body = {
	/** Case-sensitive, canonical 22-character Base64URL DAM identifier. */
	asset_id?: string | null;
	deleted_at?: TransloaditJsonValue | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2DeleteTemplateCredentialResponses0Body = {
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2DeleteTemplateResponses0Body = {
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2GetAssemblyResponses0Body =
	| {
			account_id?: string | null;
			account_name?: string | null;
			account_slug?: string | null;
			api_auth_key_id?: string | null;
			assemblyId?: string | null;
			assembly_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesAssemblyId | null;
			assembly_ssl_url?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesAssemblySslUrl | null;
			/** The unique URL used to query the current status of this Assembly. */
			assembly_url?: string | null;
			build_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesBuildId | null;
			/** The number of bytes that this Assembly expects to be uploaded. */
			bytes_expected?: number | null;
			bytes_received?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesBytesReceived | null;
			bytes_usage?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesBytesUsage | null;
			/** The uploader’s user agent is not exposed; this deprecated field is always `null`. */
			client_agent?: string | null;
			/** The uploader’s IP address is not exposed; this deprecated field is always `null`. */
			client_ip?: string | null;
			/** The uploader’s referrer URL is not exposed; this deprecated field is always `null`. */
			client_referer?: string | null;
			/** The URL to the Companion server that this Assembly may communicate with. */
			companion_url?: string | null;
			cron_input_file_limit?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesCronInputFileLimit | null;
			error?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesError | null;
			executing_jobs?: Array<string> | null;
			/** The time taken by Transloadit to execute this Assembly, in seconds. */
			execution_duration?: number | null;
			execution_start?: string | null;
			expected_tus_uploads?: number | null;
			fields?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesFields | null;
			finished_tus_uploads?: number | null;
			has_dupe_jobs?: boolean | null;
			ignored_error_count?: number | null;
			ignored_errors?: Array<{
				error?: TransloaditJsonValue | null;
				message?: string | null;
				phase?: string | null;
				step?: string | null;
			}> | null;
			info?: {
				retryIn?: number | null;
			} | null;
			instance?: string | null;
			is_infinite?: boolean | null;
			jobs_queue_duration?: number | null;
			last_job_completed?: string | null;
			merged_params?: string | null;
			/** A human-readable message explaining the state of this Assembly. This is not always present. */
			message?: string | null;
			notify_duration?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesNotifyDuration | null;
			notify_error?: string | null;
			notify_response_code?: number | null;
			notify_response_data?: string | null;
			notify_start?: string | null;
			notify_status?: string | null;
			notify_url?: string | null;
			num_input_files?: number | null;
			/** Indicates a [non-error lifecycle](/docs/api/response-codes/#ok-codes) status, including uploading, executing, aborted, and canceled states. Successful processing is indicated by `ASSEMBLY_COMPLETED`. If the Assembly encountered an error, the `error` key below is used instead of this key. */
			ok?: string | null;
			params?: string | null;
			parent_assembly_status?: TransloaditJsonValue | null;
			parent_id?: string | null;
			/** Name of the preceding Step associated with the error, when available. */
			previousStep?: string | null;
			queue_duration?: number | null;
			region?: string | null;
			results?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesResults | null;
			running_jobs?: Array<string> | null;
			/** The date and time at which this Assembly was created. */
			start_date?: string | null;
			started_jobs?: Array<string> | null;
			started_tus_uploads?: number | null;
			/** Name of the Step associated with the error, when available. */
			step?: string | null;
			template?: string | null;
			template_id?: string | null;
			template_name?: string | null;
			transloadit_client?: string | null;
			tus_uploads?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesTusUploads | null;
			/** The URL to the tus server used by this Assembly for [resumable uploads](/docs/api/resumable-uploads/). */
			tus_url?: string | null;
			update_stream_url?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUpdateStreamUrl | null;
			/** Elapsed seconds since the Assembly creation request started, fixed when uploading ends. */
			upload_duration?: number | null;
			upload_meta_data_extracted?: boolean | null;
			uploads?: TransloaditExchangesApi2GetAssemblyResponses0BodyAnyOf0PropertiesUploads | null;
			uppyserver_url?: string | null;
			usage_tags?: string | null;
			virusname?: string | null;
			warnings?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesWarnings | null;
			websocket_url?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesWebsocketUrl | null;
	  }
	| {
			account_id?: string | null;
			account_name?: string | null;
			account_slug?: string | null;
			api_auth_key_id?: string | null;
			assemblyId?: string | null;
			assembly_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesAssemblyId | null;
			assembly_ssl_url?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesAssemblySslUrl | null;
			/** The unique URL used to query the current status of this Assembly. */
			assembly_url?: string | null;
			build_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesBuildId | null;
			/** The number of bytes that this Assembly expects to be uploaded. */
			bytes_expected?: number | null;
			bytes_received?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesBytesReceived | null;
			bytes_usage?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesBytesUsage | null;
			/** The uploader’s user agent is not exposed; this deprecated field is always `null`. */
			client_agent?: string | null;
			/** The uploader’s IP address is not exposed; this deprecated field is always `null`. */
			client_ip?: string | null;
			/** The uploader’s referrer URL is not exposed; this deprecated field is always `null`. */
			client_referer?: string | null;
			/** Optional processing command details for troubleshooting. Diagnostic details may vary; use the `error` code for programmatic error handling. */
			cmd?: (string | Array<string | number>) | null;
			/** The URL to the Companion server that this Assembly may communicate with. */
			companion_url?: string | null;
			cron_input_file_limit?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesCronInputFileLimit | null;
			/** Indicates an [error](/docs/api/response-codes/#error-codes) status. This key is only present if the Assembly failed. New error codes may be added. Handle unrecognized codes as failures and preserve their values for programmatic inspection. */
			error?: string | null;
			executing_jobs?: Array<string> | null;
			/** The time taken by Transloadit to execute this Assembly, in seconds. */
			execution_duration?: number | null;
			execution_start?: string | null;
			/** Optional exit status of a failed processing command. Diagnostic details may vary; use the `error` code for programmatic error handling. */
			exitCode?: number | null;
			/** Optional signal that terminated a processing command. Diagnostic details may vary; use the `error` code for programmatic error handling. */
			exitSignal?: string | null;
			expected_tus_uploads?: number | null;
			fields?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesFields | null;
			file?: string | null;
			finished_tus_uploads?: number | null;
			has_dupe_jobs?: boolean | null;
			headers?: Record<string, TransloaditJsonValue> | null;
			ignored_error_count?: number | null;
			ignored_errors?: Array<{
				error?: TransloaditJsonValue | null;
				message?: string | null;
				phase?: string | null;
				step?: string | null;
			}> | null;
			info?: {
				retryIn?: number | null;
			} | null;
			instance?: string | null;
			is_infinite?: boolean | null;
			is_private_address?: boolean | null;
			jobs_queue_duration?: number | null;
			last_job_completed?: string | null;
			merged_params?: string | null;
			/** A human-readable message explaining the state of this Assembly. This is not always present. */
			message?: string | null;
			name?: string | null;
			notify_duration?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesNotifyDuration | null;
			notify_error?: string | null;
			notify_response_code?: number | null;
			notify_response_data?: string | null;
			notify_start?: string | null;
			notify_status?: string | null;
			notify_url?: string | null;
			numRetries?: number | null;
			num_input_files?: number | null;
			ok?: null;
			params?: string | null;
			parent_assembly_status?: TransloaditJsonValue | null;
			parent_id?: string | null;
			playwright_error_code?: string | null;
			/** Name of the preceding Step associated with the error, when available. */
			previousStep?: string | null;
			queue_duration?: number | null;
			/** Optional diagnostic details. Do not assume this value is a string or display it directly; use `message` for human-readable text. Diagnostic details may vary; use the `error` code for programmatic error handling. */
			reason?:
				| (
						| string
						| number
						| boolean
						| Array<TransloaditJsonValue>
						| Record<string, TransloaditJsonValue>
				  )
				| null;
			region?: string | null;
			response_code?: number | null;
			results?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesResults | null;
			retries?: number | null;
			retryable?: boolean | null;
			running_jobs?: Array<string> | null;
			/** The date and time at which this Assembly was created. */
			start_date?: string | null;
			started_jobs?: Array<string> | null;
			started_tus_uploads?: number | null;
			/** Optional diagnostic output from a processing command, for troubleshooting. Diagnostic details may vary; use the `error` code for programmatic error handling. */
			stderr?: string | null;
			/** Optional standard output from a processing command, for troubleshooting. Diagnostic details may vary; use the `error` code for programmatic error handling. */
			stdout?: string | null;
			/** Name of the Step associated with the error, when available. */
			step?: string | null;
			template?: string | null;
			template_id?: string | null;
			template_name?: string | null;
			transloadit_client?: string | null;
			tus_uploads?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesTusUploads | null;
			/** The URL to the tus server used by this Assembly for [resumable uploads](/docs/api/resumable-uploads/). */
			tus_url?: string | null;
			update_stream_url?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUpdateStreamUrl | null;
			/** Elapsed seconds since the Assembly creation request started, fixed when uploading ends. */
			upload_duration?: number | null;
			upload_meta_data_extracted?: boolean | null;
			uploads?: TransloaditExchangesApi2GetAssemblyResponses0BodyAnyOf0PropertiesUploads | null;
			uppyserver_url?: string | null;
			url?: string | null;
			url_host?: string | null;
			usage_tags?: string | null;
			virusname?: string | null;
			warnings?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesWarnings | null;
			websocket_url?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesWebsocketUrl | null;
	  };

/** An array of files uploaded for this Assembly. For more information, see the [metadata docs](/docs/api/metadata/). */
export type TransloaditExchangesApi2GetAssemblyResponses0BodyAnyOf0PropertiesUploads =
	Array<
		| {
				as?: (string | Array<string>) | null;
				asset_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesAssetId | null;
				/** Numeric revision of the stored asset. Use `version_id`, not this number, to select exact retained bytes. */
				asset_version?: number | null;
				/** The name of the file without the extension. */
				basename?: string | null;
				cost?: number | null;
				exec_time?: number | null;
				ext?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesExt | null;
				/** The name of the form field used to submit this file. */
				field?: string | null;
				from_batch_import?: boolean | null;
				/** Whether this stored image version has an alpha channel, when known. */
				has_alpha?: boolean | null;
				/** A random and unique ID used internally by Transloadit to track the file. */
				id?: string | null;
				import_url?: string | null;
				is_temp_url?: boolean | null;
				is_tus_file?: boolean | null;
				md5hash?: string | null;
				meta?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMeta | null;
				/** The determined MIME type for this file. */
				mime?: string | null;
				name?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesName | null;
				original_basename?: string | null;
				original_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesOriginalId | null;
				original_md5hash?: string | null;
				original_name?: string | null;
				original_path?: string | null;
				queue?: string | null;
				queue_time?: number | null;
				/** Lowercase SHA-256 checksum of the stored bytes, when available. */
				sha256?: string | null;
				/** The size of the file, in bytes. */
				size?: number | null;
				ssl_url?: string | null;
				thumbhash?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesThumbhash | null;
				tus_upload_url?: string | null;
				type?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesType | null;
				url?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesUrl | null;
				user_meta?: Record<string, TransloaditJsonValue> | null;
				version_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesVersionId | null;
				workspace?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesWorkspace | null;
		  }
		| {
				as?: (string | Array<string>) | null;
				asset_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesAssetId | null;
				/** Numeric revision of the stored asset. Use `version_id`, not this number, to select exact retained bytes. */
				asset_version?: number | null;
				/** The name of the file without the extension. */
				basename?: string | null;
				cost?: number | null;
				exec_time?: number | null;
				ext?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesExt | null;
				/** The name of the form field used to submit this file. */
				field?: string | null;
				from_batch_import?: boolean | null;
				/** Whether this stored image version has an alpha channel, when known. */
				has_alpha?: boolean | null;
				id?: TransloaditJsonValue | null;
				import_url?: string | null;
				is_temp_url?: boolean | null;
				is_tus_file?: boolean | null;
				md5hash?: string | null;
				meta?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMeta | null;
				/** The determined MIME type for this file. */
				mime?: string | null;
				name?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesName | null;
				original_basename?: string | null;
				original_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesOriginalId | null;
				original_md5hash?: string | null;
				original_name?: string | null;
				original_path?: string | null;
				queue?: string | null;
				queue_time?: number | null;
				/** Lowercase SHA-256 checksum of the stored bytes, when available. */
				sha256?: string | null;
				/** The size of the file, in bytes. */
				size?: number | null;
				ssl_url?: string | null;
				thumbhash?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesThumbhash | null;
				tus_upload_url?: string | null;
				type?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesType | null;
				url?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesUrl | null;
				user_meta?: Record<string, TransloaditJsonValue> | null;
				version_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesVersionId | null;
				workspace?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesWorkspace | null;
		  }
	>;

export type TransloaditExchangesApi2GetBillResponses0Body =
	| {
			additional_gb?: number | null;
			additional_gb_fee?: number | null;
			address_1?: string | null;
			address_2?: string | null;
			annual_commitment_id?: string | null;
			bill_limit?: number | null;
			city?: string | null;
			company?: string | null;
			country?: string | null;
			country_id?: string | null;
			coupon_discount?: (number | string) | null;
			coupon_discount_percent?: (number | string) | null;
			created?: string | null;
			credit?: (number | string) | null;
			currency?: string | null;
			email?: string | null;
			final_sub_total?: number | null;
			invoice_id?: null;
			invoice_type?: string | null;
			is_prorated?: boolean | null;
			month?: string | null;
			ok?: string | null;
			plan?: TransloaditExchangesApi2GetBillResponses0BodyAnyOf0PropertiesPlan | null;
			po_number?: string | null;
			prepaid_base_fee?: number | null;
			reverse_charge_vat?: boolean | null;
			reward_discount?: (number | string) | null;
			reward_discount_percent?: (number | string) | null;
			robots?: {
				[key: string]: {
					gb?: number | null;
				};
			} | null;
			service_ends_on?: string | null;
			service_starts_on?: string | null;
			signup_discount?: (number | string) | null;
			signup_discount_percent?: (number | string) | null;
			state?: string | null;
			sub_total?: number | null;
			tiers?: TransloaditJsonValue | null;
			to?: string | null;
			to_contact_email_address?: string | null;
			total?: number | null;
			used_gb?: number | null;
			vat?: number | null;
			vat_id?: string | null;
			vat_rate?: number | null;
			zip?: string | null;
	  }
	| {
			additional_gb?: number | null;
			additional_gb_fee?: number | null;
			address_1?: string | null;
			address_2?: string | null;
			annual_commitment_id?: string | null;
			bill_limit?: number | null;
			city?: string | null;
			company?: string | null;
			country?: string | null;
			country_id?: string | null;
			coupon_discount?: (number | string) | null;
			coupon_discount_percent?: (number | string) | null;
			created?: string | null;
			credit?: (number | string) | null;
			currency?: string | null;
			custom_expenses?: TransloaditJsonValue | null;
			email?: string | null;
			final_sub_total?: number | null;
			invoice_id?: (string | number) | null;
			invoice_type?: string | null;
			is_prorated?: boolean | null;
			month?: string | null;
			ok?: string | null;
			plan?: TransloaditExchangesApi2GetBillResponses0BodyAnyOf0PropertiesPlan | null;
			po_number?: string | null;
			prepaid_base_fee?: number | null;
			reverse_charge_vat?: boolean | null;
			reward_discount?: (number | string) | null;
			reward_discount_percent?: (number | string) | null;
			robots?:
				| (
						| string
						| number
						| boolean
						| Array<TransloaditJsonValue>
						| Record<string, TransloaditJsonValue>
				  )
				| null;
			service_ends_on?: string | null;
			service_starts_on?: string | null;
			signup_discount?: (number | string) | null;
			signup_discount_percent?: (number | string) | null;
			state?: string | null;
			sub_total?: number | null;
			tiers?: TransloaditJsonValue | null;
			to?: string | null;
			to_contact_email_address?: string | null;
			total?: number | null;
			used_gb?: number | null;
			vat?: number | null;
			vat_id?: string | null;
			vat_rate?: number | null;
			zip?: string | null;
	  }
	| {
			error?: string | null;
			http_code?: number | null;
			message?: string | null;
			reason?: string | null;
	  };

export type TransloaditExchangesApi2GetBillResponses0BodyAnyOf0PropertiesPlan =
	{
		gb_included?: (number | string) | null;
		gb_limit?: (number | string) | null;
		has_lifetime_limit?: (boolean | number | string) | null;
		id?: string | null;
		price_per_gb?: (number | string) | null;
		price_per_month?: (number | string) | null;
	};

export type TransloaditExchangesApi2GetDamAssetResponses0Body = {
	asset?: {
		/** Stable asset ID. It survives native moves and renames; use it without a version to select the current bytes. */
		asset_id?: string | null;
		/** Whether the image has an alpha channel, even if all its pixels are opaque. Present when ThumbHash extraction succeeds; absence means unknown. */
		has_alpha?: boolean | null;
		/** Display height in pixels, after applying EXIF orientation, when known. */
		height?: number | null;
		/** Lowercase MD5 checksum of the stored bytes, when available. */
		md5hash?: string | null;
		/** MIME type of the stored bytes, or null when unknown. */
		mime?: string | null;
		/** Current mutable location relative to the Workspace. A rename makes the previous path stale; overwriting can change the bytes at this path. */
		path?: string | null;
		/** Lowercase SHA-256 checksum of the stored bytes, when available. */
		sha256?: string | null;
		/** Size of the stored file in bytes. */
		size?: number | null;
		/** Base64-encoded ThumbHash of this version’s displayed pixels, when requested with output_meta.thumbhash on its producing Step. This is image data: apply the same access controls as the original. */
		thumbhash?: string | null;
		/** Exact immutable version of this asset. Pair with asset_id to select retained bytes; a missing version never falls back to the current version. */
		version_id?: string | null;
		/** Display width in pixels, after applying EXIF orientation, when known. */
		width?: number | null;
		/** Workspace slug that owns this asset. Authenticate for the same Workspace when reading or managing it. */
		workspace?: string | null;
	} | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2GetTemplateCredentialResponses0Body = {
	credential?: {
		account_id?: string | null;
		content?:
			| (
					| Record<string, TransloaditJsonValue>
					| Array<TransloaditJsonValue>
					| string
					| number
					| boolean
			  )
			| null;
		created?: (number | string) | null;
		deleted?: (number | string) | null;
		id?: string | null;
		modified?: (number | string) | null;
		name?: string | null;
		stringified?: string | null;
		type?: string | null;
	} | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2GetTemplateResponses0Body = {
	assembly_status_expiry?: string | null;
	content?:
		| (
				| Record<string, TransloaditJsonValue>
				| Array<TransloaditJsonValue>
				| string
				| number
				| boolean
		  )
		| null;
	cron_auth_key_id?: string | null;
	cron_enabled?: boolean | null;
	cron_max_concurrent_runs?: number | null;
	cron_region?: string | null;
	cron_schedule_with_seconds?: string | null;
	id?: string | null;
	message?: string | null;
	name?: string | null;
	ok?: string | null;
	require_signature_auth?: number | null;
	transcoding_result_expiry?: string | null;
};

export type TransloaditExchangesApi2ListAssembliesResponses0Body = {
	count?: number | null;
	items?: Array<{
		account_id?: string | null;
		/** The number of bytes that this Assembly expects to be uploaded. */
		bytes_expected?: number | null;
		/** The number of bytes that have been uploaded to this Assembly so far. This is primarily used by clients to display upload progress. */
		bytes_received?: number | null;
		bytes_usage?: number | null;
		created?: string | null;
		created_ts?: number | null;
		error?: string | null;
		/** The time taken by Transloadit to execute this Assembly, in seconds. */
		execution_duration?: number | null;
		execution_start?: string | null;
		files?: string | null;
		id?: string | null;
		instance?: string | null;
		notify_url?: string | null;
		num_input_files?: number | null;
		ok?: string | null;
		parent_id?: string | null;
		redirect_url?: string | null;
		region?: string | null;
		template_id?: string | null;
		template_name?: string | null;
		/** Elapsed seconds since the Assembly creation request started, fixed when uploading ends. */
		upload_duration?: number | null;
		warning_count?: number | null;
	}> | null;
};

export type TransloaditExchangesApi2ListAssemblyNotificationsResponses0Body = {
	notifications?: Array<{
		/** The workspace identifier, retained under the historical field name `app_id`. */
		app_id?: string | null;
		/** The Assembly whose Notification was delivered. */
		assembly_id?: string | null;
		/** Elapsed delivery time in seconds, including automatic retry attempts and the delays between them. */
		duration?: number | null;
		/** The recorded delivery error, when available. A failed delivery need not include this field; inspect `status` and `response_code` as well. */
		error?: string | null;
		/** The recorded HTTP response status from your Notification URL. A 2xx response acknowledges delivery; this is not the status of the API request that lists or replays Notifications. */
		response_code?: number | null;
		/** The recorded response body from your Notification URL. Long responses are truncated. */
		response_data?: string | null;
		/** When delivery started, as a GMT date string. Automatic retries retain the original start time. */
		start?: string | null;
		/** The delivery state recorded for this Notification, including its automatic retries. */
		status?: string | null;
		/** The URL used to deliver this Notification. */
		url?: string | null;
	}> | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2ListAuditLogResponses0Body = {
	items?: Array<{
		/** Who performed the action. */
		actor?: {
			/** Email address of a user actor who is still a member of the Workspace; null otherwise. */
			email?: string | null;
			/** Auth Key ID or user ID of the actor. */
			id?: string | null;
			/** Human-readable name of the actor, such as an Auth Key’s description at the time, or the name of a user actor who is still a member of the Workspace. */
			label?: string | null;
			type?: string | null;
		} | null;
		/** When the action happened, as a UTC ISO 8601 timestamp. */
		created?: TransloaditJsonValue | null;
		/** Short English description of the event type. */
		description?: string | null;
		/** Stable ID of this entry. */
		id?: string | null;
		/** IP address the request came from. */
		ip?: string | null;
		/** How the action ended, or null when it was not recorded. */
		outcome?: string | null;
		/** ID of the request that performed the action. */
		request_id?: string | null;
		/** What the action applied to. */
		target?: {
			/** ID of the resource the action applied to. */
			id?: string | null;
			/** Kind of resource the action applied to, such as `auth_key`. */
			type?: string | null;
		} | null;
		/** Event type, named `<resource>.<verb>`, such as `auth_key.create`. */
		type?: string | null;
		/** User agent of the request, truncated to 255 characters. */
		user_agent?: string | null;
		/** Whether the action came through the API, the Console or Transloadit itself. */
		via?: string | null;
	}> | null;
	message?: string | null;
	/** Send this value as `cursor` to retrieve the next, older page. Null when there are no older entries. */
	next_cursor?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2ListAuthKeyScopesResponses0Body = {
	message?: string | null;
	ok?: string | null;
	scopes?: Array<string> | null;
};

export type TransloaditExchangesApi2ListAuthKeysResponses0Body = {
	auth_keys?: Array<{
		auth_key?: string | null;
		can_show_auth_secret?: boolean | null;
		/** Time the Auth Key was created, as an ISO 8601 timestamp, or null when no creation timestamp is recorded. */
		created?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		description?: string | null;
		id?: string | null;
		is_active?: boolean | null;
		is_allowed_for_smartcdn?: boolean | null;
		/** Approximate last-use time as an ISO 8601 timestamp, or null when no timestamp has been recorded. Usage is tracked asynchronously and persisted in batches, so this value may lag behind requests. It is not an exact audit timestamp, and null does not prove the key has never been used. */
		last_used?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		/** Time the Auth Key settings were last updated, as an ISO 8601 timestamp, or null when no modification timestamp is recorded. Usage tracking is reported separately in `last_used`. */
		modified?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		/** Algorithm for the additional Transloadit-Signature webhook header. The legacy SHA-1 signature form field remains unchanged. Defaults to null (no additional header). On update, omission preserves the current value; null disables the additional header. Independent of API request signing. */
		notification_signature_algo?: string | null;
		scope?: string | null;
		signature_algo?: string | null;
	}> | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2ListDamAssetsResponses0Body = {
	assets?: Array<{
		/** Stable asset ID. It survives native moves and renames; use it without a version to select the current bytes. */
		asset_id?: string | null;
		/** Whether the image has an alpha channel, even if all its pixels are opaque. Present when ThumbHash extraction succeeds; absence means unknown. */
		has_alpha?: boolean | null;
		/** Display height in pixels, after applying EXIF orientation, when known. */
		height?: number | null;
		/** Lowercase MD5 checksum of the stored bytes, when available. */
		md5hash?: string | null;
		/** MIME type of the stored bytes, or null when unknown. */
		mime?: string | null;
		/** Current mutable location relative to the Workspace. A rename makes the previous path stale; overwriting can change the bytes at this path. */
		path?: string | null;
		/** Lowercase SHA-256 checksum of the stored bytes, when available. */
		sha256?: string | null;
		/** Size of the stored file in bytes. */
		size?: number | null;
		/** Base64-encoded ThumbHash of this version’s displayed pixels, when requested with output_meta.thumbhash on its producing Step. This is image data: apply the same access controls as the original. */
		thumbhash?: string | null;
		/** Exact immutable version of this asset. Pair with asset_id to select retained bytes; a missing version never falls back to the current version. */
		version_id?: string | null;
		/** Display width in pixels, after applying EXIF orientation, when known. */
		width?: number | null;
		/** Workspace slug that owns this asset. Authenticate for the same Workspace when reading or managing it. */
		workspace?: string | null;
	}> | null;
	message?: string | null;
	next_cursor?: string | null;
	ok?: string | null;
	/** Workspace slug that owns this asset. Authenticate for the same Workspace when reading or managing it. */
	workspace?: string | null;
};

export type TransloaditExchangesApi2ListDamFoldersResponses0Body = {
	folders?: Array<{
		path?: string | null;
	}> | null;
	message?: string | null;
	next_cursor?: string | null;
	ok?: string | null;
	workspace?: string | null;
};

export type TransloaditExchangesApi2ListPriorityJobSlotsResponses0Body = {
	message?: string | null;
	ok?: string | null;
	priority_job_slots?: {
		count?: number | null;
		slots?: {
			[key: string]: { [key: string]: { [key: string]: number } };
		} | null;
	} | null;
};

export type TransloaditExchangesApi2ListTemplateCredentialTypesResponses0Body =
	{
		message?: string | null;
		ok?: string | null;
		types?: {
			[key: string]: {
				fields?: {
					[key: string]: {
						requiredOnCreate?: boolean | null;
						requiredOnUpdate?: boolean | null;
					};
				} | null;
				providers?: Array<string> | null;
			};
		} | null;
	};

export type TransloaditExchangesApi2ListTemplateCredentialsResponses0Body = {
	credentials?: Array<{
		account_id?: string | null;
		content?:
			| (
					| Record<string, TransloaditJsonValue>
					| Array<TransloaditJsonValue>
					| string
					| number
					| boolean
			  )
			| null;
		created?: (number | string) | null;
		deleted?: (number | string) | null;
		id?: string | null;
		modified?: (number | string) | null;
		name?: string | null;
		stringified?: string | null;
		type?: string | null;
	}> | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2ListTemplateCronRunsResponses0Body = {
	cron_disabled_reason?: string | null;
	message?: string | null;
	next_before?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
	ok?: string | null;
	runs?: Array<{
		admitted_at?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		assembly_id?: string | null;
		attempts?: number | null;
		completed_at?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		generation?: string | null;
		id?: string | null;
		instructions_hash?: string | null;
		missed_count?: string | null;
		missed_from?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		missed_through?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		outcome?: string | null;
		reason?: string | null;
		recovery_assembly_id?: string | null;
		region?: string | null;
		scheduled_at?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
	}> | null;
	template_id?: string | null;
};

export type TransloaditExchangesApi2ListTemplatesResponses0Body = {
	count?: number | null;
	items?: Array<{
		account_id?: string | null;
		assembly_status_expiry?: string | null;
		builtin_version?: string | null;
		content?:
			| (
					| Record<string, TransloaditJsonValue>
					| Array<TransloaditJsonValue>
					| string
					| number
					| boolean
			  )
			| null;
		created?: TransloaditExchangesApi2ListTemplatesResponses0BodyPropertiesItemsItemsPropertiesCreated | null;
		cron_auth_key_id?: string | null;
		cron_enabled?: boolean | null;
		cron_max_concurrent_runs?: number | null;
		cron_region?: string | null;
		cron_schedule_with_seconds?: string | null;
		deleted?: null;
		description?: string | null;
		encryption_version?: number | null;
		/** Builtin fields as a standalone draft-07 JSON Schema. Validate after merging content.fields defaults. Null means the Builtin has no declared fields schema; absent for Workspace Templates. Conservative projections are marked with x-transloadit-input-fidelity; runtime validation remains authoritative. */
		fields_schema?: Record<string, TransloaditJsonValue> | null;
		id?: string | null;
		json?: null;
		last_used?: TransloaditExchangesApi2ListTemplatesResponses0BodyPropertiesItemsItemsPropertiesCreated | null;
		modified?: TransloaditExchangesApi2ListTemplatesResponses0BodyPropertiesItemsItemsPropertiesCreated | null;
		name?: string | null;
		require_signature_auth?: number | null;
		/** Builtin purpose in one self-contained paragraph: what it does, what it returns and its key fields. Suited to tool lists and directories. Absent for Workspace Templates and for Builtins without a summary. */
		summary?: string | null;
		transcoding_result_expiry?: string | null;
	}> | null;
};

export type TransloaditExchangesApi2ListTemplatesResponses0BodyPropertiesItemsItemsPropertiesCreated =
	TransloaditJsonValue | null;

export type TransloaditExchangesApi2MoveDamAssetResponses0Body = {
	asset?: {
		/** Stable asset ID. It survives native moves and renames; use it without a version to select the current bytes. */
		asset_id?: string | null;
		/** Whether the image has an alpha channel, even if all its pixels are opaque. Present when ThumbHash extraction succeeds; absence means unknown. */
		has_alpha?: boolean | null;
		/** Display height in pixels, after applying EXIF orientation, when known. */
		height?: number | null;
		/** Lowercase MD5 checksum of the stored bytes, when available. */
		md5hash?: string | null;
		/** MIME type of the stored bytes, or null when unknown. */
		mime?: string | null;
		/** Current mutable location relative to the Workspace. A rename makes the previous path stale; overwriting can change the bytes at this path. */
		path?: string | null;
		/** Lowercase SHA-256 checksum of the stored bytes, when available. */
		sha256?: string | null;
		/** Size of the stored file in bytes. */
		size?: number | null;
		/** Base64-encoded ThumbHash of this version’s displayed pixels, when requested with output_meta.thumbhash on its producing Step. This is image data: apply the same access controls as the original. */
		thumbhash?: string | null;
		/** Exact immutable version of this asset. Pair with asset_id to select retained bytes; a missing version never falls back to the current version. */
		version_id?: string | null;
		/** Display width in pixels, after applying EXIF orientation, when known. */
		width?: number | null;
		/** Workspace slug that owns this asset. Authenticate for the same Workspace when reading or managing it. */
		workspace?: string | null;
	} | null;
	/** Case-sensitive, canonical 22-character Base64URL DAM identifier. */
	asset_id?: string | null;
	deleted_at?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
	filename?: string | null;
	/** Case-sensitive, canonical 22-character Base64URL DAM identifier. */
	folder_id?: string | null;
	message?: string | null;
	ok?: string | null;
	path?: string | null;
	updated_at?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
};

export type TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt =
	TransloaditJsonValue;

export type TransloaditExchangesApi2MoveDamEntryResponses0Body = {
	message?: string | null;
	ok?: string | null;
	path?: string | null;
};

export type TransloaditExchangesApi2PriorityJobSlotStatsResponses0Body = {
	aggregation?: string | null;
	avgSlotCount?: number | null;
	/** Duration of each statistics bucket in seconds. */
	granularity?: number | null;
	maxSlotCount?: number | null;
	ok?: string | null;
	stats?: Array<{
		/** Average number of occupied slots during the bucket. */
		avg_slot_count?: number | null;
		/** Start of the statistics bucket as a Unix timestamp in seconds. */
		data_from_ts?: number | null;
		/** Maximum observed slot usage during the bucket. For `region: "all"`, this is the largest sum of regional minute maxima, which can occur at different instants within a minute and exceed the actual simultaneous cross-region peak. */
		max_slot_count?: number | null;
		/** Slot usage selected by the requested aggregation: average or maximum. */
		slot_count?: number | null;
	}> | null;
};

export type TransloaditExchangesApi2ReplayAssemblyNotificationResponses0Body = {
	notification_id?: string | null;
	ok?: string | null;
	success?: boolean | null;
};

export type TransloaditExchangesApi2ReplayAssemblyResponses0Body = {
	assembly_id?: string | null;
	assembly_ssl_url?: string | null;
	assembly_url?: string | null;
	message?: string | null;
	notify_url?: string | null;
	ok?: string | null;
	success?: boolean | null;
};

export type TransloaditExchangesApi2ShowAuthKeySecretResponses0Body = {
	auth_key?: string | null;
	auth_secret?: string | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2UpdateAuthKeyResponses0Body = {
	auth_key?: {
		auth_key?: string | null;
		can_show_auth_secret?: boolean | null;
		/** Time the Auth Key was created, as an ISO 8601 timestamp, or null when no creation timestamp is recorded. */
		created?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		description?: string | null;
		id?: string | null;
		is_active?: boolean | null;
		is_allowed_for_smartcdn?: boolean | null;
		/** Approximate last-use time as an ISO 8601 timestamp, or null when no timestamp has been recorded. Usage is tracked asynchronously and persisted in batches, so this value may lag behind requests. It is not an exact audit timestamp, and null does not prove the key has never been used. */
		last_used?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		/** Time the Auth Key settings were last updated, as an ISO 8601 timestamp, or null when no modification timestamp is recorded. Usage tracking is reported separately in `last_used`. */
		modified?: TransloaditExchangesApi2MoveDamAssetResponses0BodyPropertiesUpdatedAt | null;
		/** Algorithm for the additional Transloadit-Signature webhook header. The legacy SHA-1 signature form field remains unchanged. Defaults to null (no additional header). On update, omission preserves the current value; null disables the additional header. Independent of API request signing. */
		notification_signature_algo?: string | null;
		scope?: string | null;
		signature_algo?: string | null;
	} | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2UpdateTemplateCredentialResponses0Body = {
	credential?: {
		account_id?: string | null;
		content?:
			| (
					| Record<string, TransloaditJsonValue>
					| Array<TransloaditJsonValue>
					| string
					| number
					| boolean
			  )
			| null;
		created?: (number | string) | null;
		deleted?: (number | string) | null;
		id?: string | null;
		modified?: (number | string) | null;
		name?: string | null;
		stringified?: string | null;
		type?: string | null;
	} | null;
	message?: string | null;
	ok?: string | null;
};

export type TransloaditExchangesApi2UpdateTemplateResponses0Body = {
	assembly_status_expiry?: string | null;
	content?:
		| (
				| Record<string, TransloaditJsonValue>
				| Array<TransloaditJsonValue>
				| string
				| number
				| boolean
		  )
		| null;
	cron_auth_key_id?: string | null;
	cron_enabled?: boolean | null;
	cron_max_concurrent_runs?: number | null;
	cron_region?: string | null;
	cron_schedule_with_seconds?: string | null;
	id?: string | null;
	message?: string | null;
	name?: string | null;
	ok?: string | null;
	require_signature_auth?: number | null;
	transcoding_result_expiry?: string | null;
};

/** The unique ID of this Assembly. You can store this in a database when an Assembly is created, and use it to match incoming Notifications. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesAssemblyId =
	string;

/** The unique URL used to query the current status of this Assembly, but ready to be used over SSL/HTTPS. All API requests that are sent to the `assembly_url` can also be sent to the `assembly_ssl_url`. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesAssemblySslUrl =
	| string
	| null;

/** Optional build identifier for support troubleshooting. Treat it as opaque; it may change between Assemblies. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesBuildId =
	string;

/** The number of bytes that have been uploaded to this Assembly so far. This is primarily used by clients to display upload progress. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesBytesReceived =
	number;

/** The total number of bytes that this Assembly processed that count towards your usage bill. The sum of `bytes_usage` of all of your Assemblies equal your total monthly usage. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesBytesUsage =
	| number
	| null;

/** Effective maximum number of input files for a scheduled Assembly. Automatic crash recovery retains this limit, including when saved Instructions are disabled. Ordinary Assemblies omit this field. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesCronInputFileLimit =
	number;

/** Indicates an [error](/docs/api/response-codes/#error-codes) status. This key is only present if the Assembly failed. New error codes may be added. Handle unrecognized codes as failures and preserve their values for programmatic inspection. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesError =
	TransloaditJsonValue;

/** A key/value map of additional form fields for integrations that cannot use `<form>` encapsulation, such as Uppy. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesFields =
	Record<string, TransloaditJsonValue>;

/** Elapsed delivery time in seconds, including automatic retry attempts and the delays between them. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesNotifyDuration =
	| number
	| null;

/** The result files that Transloadit has produced so far. Each key is the name of the Step that produced a file. Storage Robots do not produce files, so their Step names are omitted. When an `error` occurs, this object may contain partial results. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesResults =
	{
		[key: string]: Array<{
			as?: (string | Array<string>) | null;
			asset_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesAssetId | null;
			/** Numeric revision of the stored asset. Use `version_id`, not this number, to select exact retained bytes. */
			asset_version?: number | null;
			/** The name of the file without the extension. */
			basename?: string | null;
			cost?: number | null;
			duration?: number | null;
			duration_human?: string | null;
			execTime?: number | null;
			exec_time?: number | null;
			ext?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesExt | null;
			/** The name of the form field used to submit this file. */
			field?: string | null;
			filepath?: string | null;
			forcedFileExt?: string | null;
			from_batch_import?: boolean | null;
			/** Whether this stored image version has an alpha channel, when known. */
			has_alpha?: boolean | null;
			height?: number | null;
			hls_url?: string | null;
			/** A random and unique ID used internally by Transloadit to track the file. */
			id?: string | null;
			import_url?: string | null;
			ios_url?: string | null;
			is_temp_url?: boolean | null;
			is_tus_file?: boolean | null;
			md5hash?: string | null;
			/** An object containing additional metadata extracted from the file, as shown below. Repeated date tags can be returned as lists of their original values. Check the value’s type before using it as a single timestamp. */
			meta?: {
				album?: (string | number) | null;
				/** The aperture setting for this image, such as `5.7`. */
				aperture?: number | null;
				archive_directory?: string | null;
				artist?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesArtist | null;
				/** The aspect ratio of the image, which is its width divided by its height. Will be 0 if for some reason the image height is 0. */
				aspect_ratio?: (number | string) | null;
				/** The audio bit rate in bits per second across all channels, such as `128000`. */
				audio_bitrate?: number | null;
				audio_channel_layout?: string | null;
				/** The number of audio channels, typically `2` for stereo. */
				audio_channels?: number | null;
				/** The audio codec, such as `"faad"`. See the [supported audio codecs](/docs/supported-formats/). */
				audio_codec?: string | null;
				audio_profile?: string | null;
				audio_sample_format?: string | null;
				/** The audio sample rate in hertz, such as `44100`. */
				audio_samplerate?: number | null;
				/** The author that took the image. Some cameras populate this field as opposed to `creator`. */
				author?: (string | number) | null;
				average_color?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesAverageColor | null;
				/** Band information recorded in the media metadata. String and numeric metadata values are preserved; check the type before using string methods. */
				band?: (string | number) | null;
				bandwidth?: number | null;
				beats_per_minute?: number | null;
				bit_depth?: number | null;
				/** The character count stored in an Office document’s properties. */
				character_count?: number | null;
				character_count_with_spaces?: number | null;
				city?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCity | null;
				closed_captions?: boolean | null;
				cmd?: (string | Array<string | number>) | null;
				codecs?: string | null;
				colorprimaries?: string | null;
				colorspace?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesColorspace | null;
				colortransfer?: string | null;
				/** The comment extracted from the media metadata, returned as a URL-encoded string. Numeric tags are converted to strings. */
				comment?: string | null;
				copyright?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCopyright | null;
				copyright_notice?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG0c39ad2546925cff | null;
				country?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCountry | null;
				country_code?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCountryCode | null;
				create_date?: ((string | number) | Array<string | number>) | null;
				creator?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCreator | null;
				date_file_created?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG3b71878f416d9bc6 | null;
				date_file_modified?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG8cf328eb3b1bc155 | null;
				date_recorded?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesDateRecorded | null;
				/** A description of this image, such as `"This tree is very old."`. */
				description?: (string | number) | null;
				descriptions?: Array<
					| string
					| {
							confidence?: number | null;
							name?: string | null;
					  }
				> | null;
				/** The name of the device that recorded the media, such as `"iPhone 3GS"`. */
				device_name?: (string | number) | null;
				/** The software version of the device that recorded the media, such as `"3.1.2"`. */
				device_software?: (string | number) | null;
				device_vendor?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesDeviceVendor | null;
				disc?: (string | number) | null;
				dominant_colors?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG2441d47ae8dfe95d | null;
				/** The length of the audio file in seconds. */
				duration?: number | null;
				encoder?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesEncoder | null;
				encoding_level?: string | null;
				encoding_profile?: string | null;
				ends_at?: string | null;
				exitCode?: number | null;
				exitSignal?: string | null;
				/** The exposure compensation for this image, such as `"+4/3"`. */
				exposure_compensation?: (number | string) | null;
				exposure_mode?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesExposureMode | null;
				/** The exposure time for this image, such as `"1/30"`. */
				exposure_time?: (number | string) | null;
				/** The f-number for this image, such as `5.6`. */
				f_number?: number | null;
				faces?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFaces | null;
				field_order?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFieldOrder | null;
				flash?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFlash | null;
				focal_length?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFocalLength | null;
				/** The number of frames in an animated GIF file. This is `1` by default for all other image types. */
				frame_count?: number | null;
				/** The frame rate of the video, such as `29.5`. */
				framerate?: number | null;
				genre?: (string | number) | null;
				/** Whether the original image has an alpha channel, including fully opaque alpha-channel images. Returned together with thumbhash; absence means unknown. */
				has_alpha?: boolean | null;
				has_alpha_channel?: boolean | null;
				has_artwork?: boolean | null;
				/** Is `true` if the image contains a clipping path, `false` otherwise. */
				has_clipping_path?: boolean | null;
				has_transparency?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieGfe651f08269ae845 | null;
				/** The height of the media in pixels. */
				height?: number | null;
				image_compare?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesImageCompare | null;
				interlace_detection?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieGae4c4678537e3255 | null;
				interlaced?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesInterlaced | null;
				/** The ISO value for this image, such as `800`. */
				iso?: number | null;
				keywords?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesKeywords | null;
				/** The latitude at which the media was recorded, such as `52.5374`. */
				latitude?: number | null;
				/** The light value for this image, such as `6.9`. */
				light_value?: number | null;
				line_count?: number | null;
				location?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesLocation | null;
				/** The longitude at which the media was recorded, such as `13.4034`. */
				longitude?: number | null;
				lyrics?: string | null;
				mean_volume?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesMeanVolume | null;
				metering_mode?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesMeteringMode | null;
				modify_date?: ((string | number) | Array<string | number>) | null;
				num_audio_streams?: number | null;
				num_subtitles?: number | null;
				num_video_streams?: number | null;
				orientation?: (string | number) | null;
				overall_bitrate?: number | null;
				/** The number of pages. For Office documents, this comes from the file’s stored properties. */
				page_count?: number | null;
				page_size?: string | null;
				paragraph_count?: number | null;
				performer?: string | null;
				pixel_format?: string | null;
				previousStep?: string | null;
				producer?: string | null;
				reason?: string | null;
				recognized_text?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG1595925cd0cc894a | null;
				reference_count?: number | null;
				relative_path?: string | null;
				resolution?: string | null;
				/** The rights metadata extracted from the file. Original scalar values are preserved; check the type before using string methods. */
				rights?: (string | number | boolean) | null;
				rotation?: number | null;
				/** Whether the format of the video supports seeking, such as `true`. */
				seekable?: boolean | null;
				segment_index?: number | null;
				/** The shutter speed for this image, such as `"1/32"`. */
				shutter_speed?: (number | string) | null;
				starts_at?: string | null;
				/** The state in which this image was taken, such as `"Berlin"`. */
				state?: (string | number) | null;
				stderr?: string | null;
				stdout?: string | null;
				step?: string | null;
				storage_url?: string | null;
				streams?: {
					audio?: Array<TransloaditJsonValue> | null;
					subtitle?: Array<TransloaditJsonValue> | null;
					video?: Array<TransloaditJsonValue> | null;
				} | null;
				svgViewBoxHeight?: number | null;
				svgViewBoxWidth?: number | null;
				/** The index of the current thumbnail starting at 0. This key is only present for results of [🤖/video/thumbs](/docs/robots/video-thumbs/). */
				thumb_index?: number | null;
				thumb_offset?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesThumbOffset | null;
				thumbhash?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesThumbhash | null;
				time_base?: string | null;
				/** The title of this image, such as `"Tree"`. */
				title?: (string | number) | null;
				track?: (string | number) | null;
				turbo?: boolean | null;
				version_id?: string | null;
				/** The video bit rate of the video, such as `500000`. */
				video_bitrate?: number | null;
				/** The video codec of the video, such as `"ffh264"`. */
				video_codec?: string | null;
				white_balance?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesWhiteBalance | null;
				/** The width of the media in pixels. For video whose display ratio differs from its pixel ratio, this is the intended display width. */
				width?: number | null;
				/** The word count stored in an Office document’s properties. */
				word_count?: number | null;
				xp_comment?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesXpComment | null;
				xp_keywords?: (string | number) | null;
				xp_subject?: (string | number) | null;
				xp_title?: (string | number) | null;
				year?: (string | number) | null;
			} | null;
			/** The determined MIME type for this file. */
			mime?: string | null;
			name?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesName | null;
			original_basename?: string | null;
			original_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesOriginalId | null;
			original_md5hash?: string | null;
			original_name?: string | null;
			original_path?: string | null;
			path?: string | null;
			playlists?: Array<{
				content?: string | null;
				meta?: {
					aspect_ratio?: number | null;
					audio_channels?: number | null;
					audio_codec?: string | null;
					audio_samplerate?: number | null;
					date_file_modified?: string | null;
					duration?: number | null;
					encoding_level?: string | null;
					encoding_profile?: string | null;
					framerate?: number | null;
					has_alpha_channel?: boolean | null;
					has_artwork?: boolean | null;
					height?: number | null;
					num_audio_streams?: number | null;
					overall_bitrate?: number | null;
					relative_path?: string | null;
					seekable?: boolean | null;
					version_id?: string | null;
					video_codec?: string | null;
					width?: number | null;
				} | null;
				name?: (string | number) | null;
				relative_path?: string | null;
				stream?: string | null;
			}> | null;
			preview?: string | null;
			queue?: string | null;
			queueTime?: number | null;
			queue_time?: number | null;
			remote_path?: string | null;
			/** Lowercase SHA-256 checksum of the stored bytes, when available. */
			sha256?: string | null;
			signed_ssl_url?: string | null;
			signed_url?: string | null;
			/** The size of the file, in bytes. */
			size?: number | null;
			size_human?: string | null;
			ssl_url?: string | null;
			streaming_url?: string | null;
			thumbhash?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesThumbhash | null;
			tus_upload_url?: string | null;
			type?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesType | null;
			url?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesUrl | null;
			user_meta?: Record<string, TransloaditJsonValue> | null;
			version_id?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesVersionId | null;
			vimeo?: {
				title?: string | null;
				uri?: string | null;
			} | null;
			width?: number | null;
			workspace?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesWorkspace | null;
		}>;
	};

export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesTusUploads =
	Array<{
		fieldname?: string | null;
		filename?: string | null;
		finished?: boolean | null;
		offset?: number | null;
		size?: number | null;
		upload_url?: string | null;
		user_meta?: Record<string, TransloaditJsonValue> | null;
	}>;

/** The URL to a server-sent events stream from which you can get realtime status updates of this Assembly. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUpdateStreamUrl =
	| string
	| null;

/** Stable identity of a file stored by `/transloadit/store`. Retain this with its Workspace and `version_id`; the ordinary file `id` is not a Storage asset ID. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesAssetId =
	string;

/** The extension of the file. May be `null` when an extension has not been determined, or an empty string for a name without an extension. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesExt =
	| string
	| null;

/** An object containing additional metadata extracted from the file, as shown below. Repeated date tags can be returned as lists of their original values. Check the value’s type before using it as a single timestamp. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMeta =
	{
		album?: (string | number) | null;
		/** The aperture setting for this image, such as `5.7`. */
		aperture?: number | null;
		archive_directory?: string | null;
		artist?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesArtist | null;
		/** The aspect ratio of the image, which is its width divided by its height. Will be 0 if for some reason the image height is 0. */
		aspect_ratio?: (number | string) | null;
		/** The audio bit rate in bits per second across all channels, such as `128000`. */
		audio_bitrate?: number | null;
		audio_channel_layout?: string | null;
		/** The number of audio channels, typically `2` for stereo. */
		audio_channels?: number | null;
		/** The audio codec, such as `"faad"`. See the [supported audio codecs](/docs/supported-formats/). */
		audio_codec?: string | null;
		audio_profile?: string | null;
		audio_sample_format?: string | null;
		/** The audio sample rate in hertz, such as `44100`. */
		audio_samplerate?: number | null;
		/** The author that took the image. Some cameras populate this field as opposed to `creator`. */
		author?: (string | number) | null;
		average_color?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesAverageColor | null;
		/** Band information recorded in the media metadata. String and numeric metadata values are preserved; check the type before using string methods. */
		band?: (string | number) | null;
		bandwidth?: number | null;
		beats_per_minute?: number | null;
		bit_depth?: number | null;
		/** The character count stored in an Office document’s properties. */
		character_count?: number | null;
		character_count_with_spaces?: number | null;
		city?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCity | null;
		closed_captions?: boolean | null;
		cmd?: (string | Array<string | number>) | null;
		codecs?: string | null;
		colorprimaries?: string | null;
		colorspace?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesColorspace | null;
		colortransfer?: string | null;
		/** The comment extracted from the media metadata, returned as a URL-encoded string. Numeric tags are converted to strings. */
		comment?: string | null;
		copyright?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCopyright | null;
		copyright_notice?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG0c39ad2546925cff | null;
		country?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCountry | null;
		country_code?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCountryCode | null;
		create_date?: ((string | number) | Array<string | number>) | null;
		creator?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCreator | null;
		date_file_created?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG3b71878f416d9bc6 | null;
		date_file_modified?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG8cf328eb3b1bc155 | null;
		date_recorded?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesDateRecorded | null;
		/** A description of this image, such as `"This tree is very old."`. */
		description?: (string | number) | null;
		descriptions?: Array<
			| string
			| {
					confidence?: number | null;
					name?: string | null;
			  }
		> | null;
		/** The name of the device that recorded the media, such as `"iPhone 3GS"`. */
		device_name?: (string | number) | null;
		/** The software version of the device that recorded the media, such as `"3.1.2"`. */
		device_software?: (string | number) | null;
		device_vendor?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesDeviceVendor | null;
		disc?: (string | number) | null;
		dominant_colors?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG2441d47ae8dfe95d | null;
		/** The length of the audio file in seconds. */
		duration?: number | null;
		encoder?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesEncoder | null;
		encoding_level?: string | null;
		encoding_profile?: string | null;
		ends_at?: string | null;
		exitCode?: number | null;
		exitSignal?: string | null;
		/** The exposure compensation for this image, such as `"+4/3"`. */
		exposure_compensation?: (number | string) | null;
		exposure_mode?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesExposureMode | null;
		/** The exposure time for this image, such as `"1/30"`. */
		exposure_time?: (number | string) | null;
		/** The f-number for this image, such as `5.6`. */
		f_number?: number | null;
		faces?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFaces | null;
		field_order?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFieldOrder | null;
		flash?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFlash | null;
		focal_length?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFocalLength | null;
		/** The number of frames in an animated GIF file. This is `1` by default for all other image types. */
		frame_count?: number | null;
		/** The frame rate of the video, such as `29.5`. */
		framerate?: number | null;
		genre?: (string | number) | null;
		/** Whether the original image has an alpha channel, including fully opaque alpha-channel images. Returned together with thumbhash; absence means unknown. */
		has_alpha?: boolean | null;
		has_alpha_channel?: boolean | null;
		has_artwork?: boolean | null;
		/** Is `true` if the image contains a clipping path, `false` otherwise. */
		has_clipping_path?: boolean | null;
		has_transparency?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieGfe651f08269ae845 | null;
		/** The height of the media in pixels. */
		height?: number | null;
		image_compare?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesImageCompare | null;
		interlace_detection?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieGae4c4678537e3255 | null;
		interlaced?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesInterlaced | null;
		/** The ISO value for this image, such as `800`. */
		iso?: number | null;
		keywords?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesKeywords | null;
		/** The latitude at which the media was recorded, such as `52.5374`. */
		latitude?: number | null;
		/** The light value for this image, such as `6.9`. */
		light_value?: number | null;
		line_count?: number | null;
		location?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesLocation | null;
		/** The longitude at which the media was recorded, such as `13.4034`. */
		longitude?: number | null;
		lyrics?: string | null;
		mean_volume?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesMeanVolume | null;
		metering_mode?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesMeteringMode | null;
		modify_date?: ((string | number) | Array<string | number>) | null;
		num_audio_streams?: number | null;
		num_subtitles?: number | null;
		num_video_streams?: number | null;
		orientation?: (string | number) | null;
		overall_bitrate?: number | null;
		/** The number of pages. For Office documents, this comes from the file’s stored properties. */
		page_count?: number | null;
		page_size?: string | null;
		paragraph_count?: number | null;
		performer?: string | null;
		pixel_format?: string | null;
		previousStep?: string | null;
		producer?: string | null;
		reason?: string | null;
		recognized_text?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG1595925cd0cc894a | null;
		reference_count?: number | null;
		relative_path?: string | null;
		resolution?: string | null;
		/** The rights metadata extracted from the file. Original scalar values are preserved; check the type before using string methods. */
		rights?: (string | number | boolean) | null;
		rotation?: number | null;
		/** Whether the format of the video supports seeking, such as `true`. */
		seekable?: boolean | null;
		segment_index?: number | null;
		/** The shutter speed for this image, such as `"1/32"`. */
		shutter_speed?: (number | string) | null;
		starts_at?: string | null;
		/** The state in which this image was taken, such as `"Berlin"`. */
		state?: (string | number) | null;
		stderr?: string | null;
		stdout?: string | null;
		step?: string | null;
		storage_url?: string | null;
		streams?: {
			audio?: Array<TransloaditJsonValue> | null;
			subtitle?: Array<TransloaditJsonValue> | null;
			video?: Array<TransloaditJsonValue> | null;
		} | null;
		svgViewBoxHeight?: number | null;
		svgViewBoxWidth?: number | null;
		/** The index of the current thumbnail starting at 0. This key is only present for results of [🤖/video/thumbs](/docs/robots/video-thumbs/). */
		thumb_index?: number | null;
		thumb_offset?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesThumbOffset | null;
		thumbhash?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesThumbhash | null;
		time_base?: string | null;
		/** The title of this image, such as `"Tree"`. */
		title?: (string | number) | null;
		track?: (string | number) | null;
		turbo?: boolean | null;
		version_id?: string | null;
		/** The video bit rate of the video, such as `500000`. */
		video_bitrate?: number | null;
		/** The video codec of the video, such as `"ffh264"`. */
		video_codec?: string | null;
		white_balance?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesWhiteBalance | null;
		/** The width of the media in pixels. For video whose display ratio differs from its pixel ratio, this is the intended display width. */
		width?: number | null;
		/** The word count stored in an Office document’s properties. */
		word_count?: number | null;
		xp_comment?: TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesXpComment | null;
		xp_keywords?: (string | number) | null;
		xp_subject?: (string | number) | null;
		xp_title?: (string | number) | null;
		year?: (string | number) | null;
	};

/** The copyright notice metadata extracted from the file. Original scalar values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG0c39ad2546925cff =
	| (string | number | boolean)
	| null;

export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG1595925cd0cc894a =
	| Array<string>
	| Array<{
			boundingPolygon?: Array<{
				x?: number | null;
				y?: number | null;
			}> | null;
			text?: string | null;
			type?: string | null;
	  }>;

/** Returns an array of up to 10 dominant image colors as hexadecimal values. Omit `output_meta.dominant_colors` to skip this extraction. Supplying the property, including `false`, requests extraction and can incur additional usage charges when colors are returned. Also setting… */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG2441d47ae8dfe95d =
	Array<string> | null;

/** The creation timestamp reported by the media metadata, when available. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG3b71878f416d9bc6 =
	| ((string | number) | Array<string | number>)
	| null;

/** The modification timestamp reported by the file-system or embedded media metadata. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieG8cf328eb3b1bc155 =
	| ((string | number) | Array<string | number>)
	| null;

/** Diagnostic details from Transloadit’s interlace detector. This object can include `sampled_frames`, `tff`, `bff`, `progressive`, `undetermined`, `confidence`, `method`, and `ffprobe_field_order`. Set `output_meta.interlaced` to `true` to request detection. This key may be present as `null` when… */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieGae4c4678537e3255 =
	{
		bff?: number | null;
		confidence?: number | null;
		ffprobe_field_order?: string | null;
		method?: string | null;
		progressive?: number | null;
		sampled_frames?: number | null;
		tff?: number | null;
		undetermined?: number | null;
	} | null;

/** Whether the image has transparent areas. Set `output_meta.has_transparency` to `true` to request transparency inspection. Known-false values, such as `false` for JPEG images, can be returned even when this option is omitted or `false`. Setting `output_meta` itself to `false` skips additional… */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertieGfe651f08269ae845 =
	| boolean
	| null;

/** Artist information recorded in the media metadata. Repeated tags are returned as a list. Numeric-looking names and the words `true` and `false` can arrive as JSON numbers or booleans, including inside lists. Check the type before using string methods or iterating a list. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesArtist =
	| ((string | number | boolean) | Array<string | number | boolean>)
	| null;

/** Not to be confused with dominant color, that counts a single most occurring pixel color and has limited use cases. The average color is calculated by first scaling the input image to 1 pixel. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesAverageColor =
	| string
	| null;

/** The city in which this image was taken, such as `"Berlin"`. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCity =
	| (string | number)
	| null;

/** The detected media colorspace, such as `"sRGB"` or `"Gray"`. Video colorspace is available when detected while metadata extraction is enabled; it does not require `output_meta.colorspace: true`. Setting `output_meta: false` disables metadata extraction. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesColorspace =
	| string
	| null;

/** The copyright metadata field. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCopyright =
	| (
			| string
			| number
			| {
					confidence_threshold?: number | null;
					flagged?: boolean | null;
					licenses?: Array<TransloaditJsonValue> | null;
					max_confidence?: number | null;
			  }
	  )
	| null;

/** The country in which this image was taken, such as `"Germany"`. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCountry =
	| (string | number)
	| null;

/** The country code recorded in the image metadata, such as `"de"` or `528`. String and numeric values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCountryCode =
	| (string | number)
	| null;

/** The creator metadata extracted from the file. Original scalar values, including lists of these values, are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesCreator =
	| ((string | number | boolean) | Array<string | number | boolean>)
	| null;

/** The date and time at which the media was recorded. A single valid string timestamp is normalized to `YYYY/MM/DD HH:MM:SS`. When a time zone is present, it is converted to UTC/GMT and ends in `GMT`. Unparseable string timestamps become `null`. Numeric timestamps and repeated date-tag lists keep… */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesDateRecorded =
	| ((string | number) | Array<string | number>)
	| null;

/** The manufacturer of the device that recorded the media, such as `"Apple"`. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesDeviceVendor =
	| (string | number)
	| null;

/** Encoder information recorded in the audio metadata. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesEncoder =
	| (string | number)
	| null;

/** The exposure mode for this image, such as `"Auto"`. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesExposureMode =
	| (string | number)
	| null;

export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFaces =
	Array<{
		confidence?: number | null;
		height?: number | null;
		width?: number | null;
		x1?: number | null;
		x2?: number | null;
		y1?: number | null;
		y2?: number | null;
	}> | null;

/** The field order reported by FFprobe, such as `"tt"`, `"bb"`, `"tb"`, `"bt"`, or `"progressive"`. Set `output_meta.interlaced` to `true` to request the detection that populates this diagnostic field. This key may be present as `null` when detection was not requested or the field order was… */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFieldOrder =
	| string
	| null;

/** The flash settings for this image, such as `"Off, Did not fire"`. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFlash =
	| (string | number)
	| null;

/** The focal length for this image, such as `"55.0 mm"`. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesFocalLength =
	| (string | number)
	| null;

/** The result of /image/compare: dimensions, changed and total pixel counts, difference fraction, and applied threshold. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesImageCompare =
	{
		changed_pixels?: number | null;
		difference_fraction?: number | null;
		height?: number | null;
		threshold?: number | null;
		total_pixels?: number | null;
		width?: number | null;
	};

/** Whether the video appears to use interlaced scanning: `true` for interlaced videos or `false` for progressive videos. Set `output_meta.interlaced` to `true` to request detection. This key may be present as `null` when detection was not requested or when requested detection was inconclusive.… */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesInterlaced =
	| boolean
	| null;

/** Keywords extracted from the file’s metadata: a string, a finite number, or an array whose entries can be strings, finite numbers, or booleans. For example, `["tree", "nature"]`. The field may be absent or `null`. Check its type before iterating; array entries are not necessarily strings. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesKeywords =
	| (string | number | Array<string | number | boolean>)
	| null;

/** The location at which this image was taken, which is usually the street, such as `"Zingster Str. 32"`. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesLocation =
	| (string | number)
	| null;

/** The mean volume of the audio file. Set `output_meta.mean_volume` to `true` to request measurement. This key may be present as `null` when measurement was not requested or the value was unavailable. Field presence alone does not show that measurement ran. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesMeanVolume =
	| number
	| null;

/** The metering mode for this image, such as `"Multi-segment"`. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesMeteringMode =
	| (string | number)
	| null;

/** The offset for the current thumbnail, in seconds. This key is only present for results of [🤖/video/thumbs](/docs/robots/video-thumbs/). */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesThumbOffset =
	| (number | string)
	| null;

/** Base64-encoded ThumbHash of the EXIF-oriented image. Request output_meta.thumbhash on the producing Step. Omitted when not requested, unsupported, over 40 megapixels, or extraction fails. Treat the hash as private image data when the original is private. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesThumbhash =
	string;

/** The white balance setting for this image, such as `"Manual"`. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesWhiteBalance =
	| (string | number)
	| null;

/** The Windows XP comment recorded in the image metadata. String and numeric metadata values are preserved; check the type before using string methods. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesMetaPropertiesXpComment =
	| (string | number)
	| null;

/** The name of the file. Transloadit will change the extension used for this field if the file undergoes processing into a different format. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesName =
	| string
	| null;

/** The unique ID of the original upload file from which this file was generated. This is useful to determine which file of a multi-file upload was used to generate a given file, after several Steps of processing. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesOriginalId =
	| string
	| Array<string | null>;

/** Base64-encoded ThumbHash retained with this stored image version, when available. Protect this image data with the same access controls as the original. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesThumbhash =
	string;

/** An abstract category describing the file. Known values are `"audio"`, `"document"`, `"image"`, `"office"`, `"pdf"`, `"swf"`, `"video"`, `"xls"`, or `null` when no category was detected. Consumers should accept other strings so future categories remain compatible. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesType =
	| string
	| null;

/** A URL from which the file can be downloaded, or `null` when no delivery URL is available. Temporary URLs on our servers expire after a few hours; export files to storage for later use. `/transloadit/store` gives `url`/`ssl_url` a signed Smart CDN URL, or `null` without a key. Keep the returned… */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesUrl =
	| string
	| null;

/** Immutable version ID returned after Storage finalizes the result. Import with `asset_id` and this `version_id` to retain the same bytes after a move or overwrite, subject to retention and access. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesVersionId =
	string;

/** Workspace slug that owns this stored result. Authenticate for this Workspace when importing or managing it. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesUploadsItemsAnyOf0PropertiesWorkspace =
	string;

export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesWarnings =
	Array<{
		action?: {
			message?: string | null;
			text?: string | null;
			type?: string | null;
		} | null;
		/** Identifies a warning, so clients can recognize it without parsing `msg`. Only some warnings have one: `PLAN_WATERMARK_APPLIED` and `PLAN_MEDIA_TRIM_APPLIED` for the notices about the plan watermark and plan media trim. New codes may be added; treat unknown ones like warnings without a code. */
		code?: string | null;
		level?: string | null;
		/** The plan media duration limit applied to this run, in seconds. Present on new `PLAN_MEDIA_TRIM_APPLIED` notices. Older notices omit it; use their `msg` rather than guessing a duration from the current plan. */
		media_trim_duration_seconds?: number | null;
		msg?: string | null;
	}>;

/** The URL to a Websocket (uses Socket.IO) server from which you can get realtime status updates of this Assembly. */
export type TransloaditWebhooksAssemblyNotificationPayloadAnyOf0PropertiesWebsocketUrl =
	| string
	| null;

export type TransloaditOperationInputs = {
	'assemblies.cancel': {
		assemblyId: string;
	};
	'assemblies.create': {
		/** When using resumable uploads, it specifies the number of files that will be uploaded. More details are provided in [Resumable Uploads](https://transloadit.com/docs/api/resumable-uploads/). */
		num_expected_upload_files?: TransloaditExchangesApi2CreateAssemblyRequestTransportNamedAdditionalFields0SchemaInput;
		params: TransloaditExchangesApi2CreateAssemblyRequestWireParamsBearerInput;
		/** Legacy alias for `num_expected_upload_files`, retained for compatibility with older SDKs. */
		tus_num_expected_upload_files?: TransloaditExchangesApi2CreateAssemblyRequestTransportNamedAdditionalFields0SchemaInput;
		/** Local media files to upload with this Assembly. */
		files?: Array<FileInput>;
	};
	'assemblies.get': {
		assemblyId: string;
	};
	'assemblies.getStats': {
		params: TransloaditExchangesApi2AssemblyStatsRequestWireParamsBearerInput;
	};
	'assemblies.list': {
		params?: TransloaditExchangesApi2ListAssembliesRequestWireParamsBearerInput;
	};
	'assemblies.replace': {
		assemblyId: string;
		/** When using resumable uploads, it specifies the number of files that will be uploaded. More details are provided in [Resumable Uploads](https://transloadit.com/docs/api/resumable-uploads/). */
		num_expected_upload_files?: TransloaditExchangesApi2CreateAssemblyRequestTransportNamedAdditionalFields0SchemaInput;
		params: TransloaditExchangesApi2CreateAssemblyRequestWireParamsBearerInput;
		/** Legacy alias for `num_expected_upload_files`, retained for compatibility with older SDKs. */
		tus_num_expected_upload_files?: TransloaditExchangesApi2CreateAssemblyRequestTransportNamedAdditionalFields0SchemaInput;
		/** Local media files to upload with this Assembly. */
		files?: Array<FileInput>;
	};
	'assemblies.replay': {
		assemblyId: string;
		params: TransloaditExchangesApi2ReplayAssemblyRequestWireParamsBearerInput;
	};
	'assets.delete': {
		assetId: string;
		params: TransloaditExchangesApi2DeleteDamAssetRequestWireParamsBearerInput;
	};
	'assets.deleteMany': {
		params: TransloaditExchangesApi2BulkDeleteDamAssetsRequestWireParamsBearerInput;
	};
	'assets.get': {
		assetId: string;
		params?: TransloaditExchangesApi2GetDamAssetRequestWireParamsBearerInput;
	};
	'assets.list': {
		params?: TransloaditExchangesApi2ListDamAssetsRequestWireParamsBearerInput;
	};
	'assets.move': {
		assetId: string;
		params: TransloaditExchangesApi2MoveDamAssetRequestWireParamsBearerInput;
	};
	'assets.moveMany': {
		params: TransloaditExchangesApi2BulkMoveDamAssetsRequestWireParamsBearerInput;
	};
	'auditLog.list': {
		params?: TransloaditExchangesApi2ListAuditLogRequestWireParamsBearerInput;
	};
	'authKeys.create': {
		params: TransloaditExchangesApi2CreateAuthKeyRequestWireParamsBearerInput;
	};
	'authKeys.delete': {
		authKeyId: string;
		params: TransloaditExchangesApi2ListAuthKeysRequestWireParamsBearerInput;
	};
	'authKeys.getSecret': {
		authKeyId: string;
		params: TransloaditExchangesApi2ListAuthKeysRequestWireParamsBearerInput;
	};
	'authKeys.list': {
		params?: TransloaditExchangesApi2ListAuthKeysRequestWireParamsBearerInput;
	};
	'authKeys.listScopes': {
		params?: TransloaditExchangesApi2ListAuthKeysRequestWireParamsBearerInput;
	};
	'authKeys.update': {
		authKeyId: string;
		params: TransloaditExchangesApi2UpdateAuthKeyRequestWireParamsBearerInput;
	};
	'billing.getBill': {
		billYearMonth: string;
		params?: TransloaditExchangesApi2GetBillRequestWireParamsBearerInput;
	};
	'folders.list': {
		params?: TransloaditExchangesApi2ListDamFoldersRequestWireParamsBearerInput;
	};
	'notifications.list': {
		assemblyId: string;
	};
	'notifications.replay': {
		assemblyId: string;
		params: TransloaditExchangesApi2ReplayAssemblyNotificationRequestWireParamsBearerInput;
	};
	'queues.getPriorityStats': {
		params: TransloaditExchangesApi2PriorityJobSlotStatsRequestWireParamsBearerInput;
	};
	'queues.listPrioritySlots': {
		params?: TransloaditExchangesApi2ListPriorityJobSlotsRequestWireParamsBearerInput;
	};
	'storage.move': {
		params: TransloaditExchangesApi2MoveDamEntryRequestWireParamsBearerInput;
	};
	'templateCredentials.create': {
		params: TransloaditExchangesApi2CreateTemplateCredentialRequestWireParamsBearerInput;
	};
	'templateCredentials.delete': {
		templateCredentialId: string;
		params: TransloaditExchangesApi2GetTemplateCredentialRequestWireParamsBearerInput;
	};
	'templateCredentials.get': {
		templateCredentialId: string;
		params?: TransloaditExchangesApi2GetTemplateCredentialRequestWireParamsBearerInput;
	};
	'templateCredentials.list': {
		params?: TransloaditExchangesApi2GetTemplateCredentialRequestWireParamsBearerInput;
	};
	'templateCredentials.listTypes': {
		params?: TransloaditExchangesApi2GetTemplateCredentialRequestWireParamsBearerInput;
	};
	'templateCredentials.update': {
		templateCredentialId: string;
		params: TransloaditExchangesApi2UpdateTemplateCredentialRequestWireParamsBearerInput;
	};
	'templates.create': {
		params: TransloaditExchangesApi2CreateTemplateRequestWireParamsBearerInput;
	};
	'templates.delete': {
		templateIdOrName: string;
		params: TransloaditExchangesApi2GetTemplateRequestWireParamsBearerInput;
	};
	'templates.get': {
		templateIdOrName: string;
		params?: TransloaditExchangesApi2GetTemplateRequestWireParamsBearerInput;
	};
	'templates.list': {
		params?: TransloaditExchangesApi2ListTemplatesRequestWireParamsBearerInput;
	};
	'templates.listCronRuns': {
		templateIdOrName: string;
		params?: TransloaditExchangesApi2ListTemplateCronRunsRequestWireParamsBearerInput;
	};
	'templates.update': {
		templateIdOrName: string;
		params: TransloaditExchangesApi2UpdateTemplateRequestWireParamsBearerInput;
	};
};

export type TransloaditOperationOutputs = {
	'assemblies.cancel': TransloaditExchangesApi2GetAssemblyResponses0Body;
	'assemblies.create': TransloaditExchangesApi2GetAssemblyResponses0Body;
	'assemblies.get': TransloaditExchangesApi2GetAssemblyResponses0Body;
	'assemblies.getStats': TransloaditExchangesApi2AssemblyStatsResponses0Body;
	'assemblies.list': TransloaditExchangesApi2ListAssembliesResponses0Body;
	'assemblies.replace': TransloaditExchangesApi2GetAssemblyResponses0Body;
	'assemblies.replay': TransloaditExchangesApi2ReplayAssemblyResponses0Body;
	'assets.delete': TransloaditExchangesApi2DeleteDamAssetResponses0Body;
	'assets.deleteMany': TransloaditExchangesApi2BulkDeleteDamAssetsResponses0Body;
	'assets.get': TransloaditExchangesApi2GetDamAssetResponses0Body;
	'assets.list': TransloaditExchangesApi2ListDamAssetsResponses0Body;
	'assets.move': TransloaditExchangesApi2MoveDamAssetResponses0Body;
	'assets.moveMany': TransloaditExchangesApi2BulkMoveDamAssetsResponses0Body;
	'auditLog.list': TransloaditExchangesApi2ListAuditLogResponses0Body;
	'authKeys.create': TransloaditExchangesApi2CreateAuthKeyResponses0Body;
	'authKeys.delete': TransloaditExchangesApi2DeleteAuthKeyResponses0Body;
	'authKeys.getSecret': TransloaditExchangesApi2ShowAuthKeySecretResponses0Body;
	'authKeys.list': TransloaditExchangesApi2ListAuthKeysResponses0Body;
	'authKeys.listScopes': TransloaditExchangesApi2ListAuthKeyScopesResponses0Body;
	'authKeys.update': TransloaditExchangesApi2UpdateAuthKeyResponses0Body;
	'billing.getBill': TransloaditExchangesApi2GetBillResponses0Body;
	'folders.list': TransloaditExchangesApi2ListDamFoldersResponses0Body;
	'notifications.list': TransloaditExchangesApi2ListAssemblyNotificationsResponses0Body;
	'notifications.replay': TransloaditExchangesApi2ReplayAssemblyNotificationResponses0Body;
	'queues.getPriorityStats': TransloaditExchangesApi2PriorityJobSlotStatsResponses0Body;
	'queues.listPrioritySlots': TransloaditExchangesApi2ListPriorityJobSlotsResponses0Body;
	'storage.move': TransloaditExchangesApi2MoveDamEntryResponses0Body;
	'templateCredentials.create': TransloaditExchangesApi2CreateTemplateCredentialResponses0Body;
	'templateCredentials.delete': TransloaditExchangesApi2DeleteTemplateCredentialResponses0Body;
	'templateCredentials.get': TransloaditExchangesApi2GetTemplateCredentialResponses0Body;
	'templateCredentials.list': TransloaditExchangesApi2ListTemplateCredentialsResponses0Body;
	'templateCredentials.listTypes': TransloaditExchangesApi2ListTemplateCredentialTypesResponses0Body;
	'templateCredentials.update': TransloaditExchangesApi2UpdateTemplateCredentialResponses0Body;
	'templates.create': TransloaditExchangesApi2CreateTemplateResponses0Body;
	'templates.delete': TransloaditExchangesApi2DeleteTemplateResponses0Body;
	'templates.get': TransloaditExchangesApi2GetTemplateResponses0Body;
	'templates.list': TransloaditExchangesApi2ListTemplatesResponses0Body;
	'templates.listCronRuns': TransloaditExchangesApi2ListTemplateCronRunsResponses0Body;
	'templates.update': TransloaditExchangesApi2UpdateTemplateResponses0Body;
};
