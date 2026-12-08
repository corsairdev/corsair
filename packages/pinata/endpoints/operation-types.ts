// Generated from Pinata's OpenAPI spec (https://github.com/PinataCloud/docs/tree/9614bf197c0953fb842d97d54bc1451cdad8d8d5,
// fetched 2026-12-08); pinata-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type PinataJsonValue =
	| null
	| boolean
	| number
	| string
	| PinataJsonValue[]
	| { [key: string]: PinataJsonValue | undefined };

export const PINATA_OPERATION_IDS = [
	'files.createDownloadUrl',
	'files.createUploadUrl',
	'files.delete',
	'files.get',
	'files.list',
	'files.update',
	'files.upload',
	'files.getUploadLimits',
	'gatewayAnalytics.getTimeSeries',
	'gatewayAnalytics.listTop',
	'gatewayDomains.checkAvailability',
	'gatewayDomains.create',
	'gatewayDomains.delete',
	'gatewayDomains.get',
	'gatewayKeys.create',
	'gatewayKeys.revoke',
	'gatewayPlugins.getMarketplace',
	'gatewayPlugins.install',
	'gatewayPlugins.list',
	'gatewayPlugins.listInstalled',
	'gatewayPlugins.listMarketplace',
	'gatewayPlugins.uninstall',
	'gatewayRestrictions.addHost',
	'gatewayRestrictions.addIp',
	'gatewayRestrictions.removeHost',
	'gatewayRestrictions.removeIp',
	'gateways.create',
	'gateways.delete',
	'gateways.get',
	'gateways.list',
	'groups.addFile',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.removeFile',
	'groups.update',
	'keys.create',
	'keys.list',
	'keys.revoke',
	'pins.cancel',
	'pins.create',
	'pins.list',
	'signatures.create',
	'signatures.delete',
	'signatures.get',
	'swaps.create',
	'swaps.delete',
	'swaps.listHistory',
	'vectors.create',
	'vectors.delete',
	'vectors.search',
] as const;

export type PinataOperationId = (typeof PINATA_OPERATION_IDS)[number];

export type PinataOperationInputs = {
	'files.createDownloadUrl': {
		/** The full URL of your file in the format of `https://{yourgatewaydomain}.mypinata.cloud/files/{cid}` */
		url: string;
		/** The unix timestamp that the URL is signed, ie time of request */
		date: number;
		/** How long the URL is valid for in sconds after signing based on the date parameter */
		expires: number;
		/** The URL method, ie `GET` */
		method: string;
	};
	'files.createUploadUrl': {
		/** The unix timestamp that the URL is signed, ie time of request */
		date: number;
		/** How long the URL is valid for in sconds after signing based on the date parameter */
		expires: number;
		/** Restrict the max size of a file upload in `bytes` */
		max_file_size?: number;
		/** Array of allowed mime types for a file upload, includes wildcards `"image/*"` */
		allow_mime_types?: Array<string>;
		/** ID of the group that the file will be uploaded to */
		group_id?: string;
		/** Add additional key value metadata to files upon upload */
		keyvalues?: Record<string, string>;
		/** Name of the file that will be uploaded */
		filename?: string;
		/** UnixFS import profile used to hash the upload made with this URL. See the `cid_version` option on `POST /files`. */
		cid_version?: 'v0' | 'v1' | 'unixfs-v1-2025';
	};
	'files.delete': {
		/** Target a file on either the public or private IPFS network */
		network: 'public' | 'private';
		id: string;
	};
	'files.get': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		id: string;
	};
	'files.list': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** Filter files by name */
		name?: string;
		/** Filter files by group ID, or pass the string "null" to list ungrouped files. */
		group?: string;
		/** Filter files by mime_type */
		mimeType?: string;
		/** Filter files by CID */
		cid?: string;
		/** Return only files that are still waiting for a CID */
		cidPending?: boolean;
		/** Filter by key values in file metadata */
		metadata?: Record<string, PinataJsonValue>;
		/** Limit the number of results */
		limit?: number;
		/** Sort results by creation date with with ASC or DESC */
		order?: 'ASC' | 'DESC';
		/** Paginate using the nextPageToken */
		pageToken?: string;
	};
	'files.update': {
		/** Target a file on either the public or private IPFS network */
		network: 'public' | 'private';
		id: string;
		/** The updated name for a file */
		name?: string;
		/** Stringified key/values metadata */
		keyvalues?: Record<string, PinataJsonValue>;
	};
	'files.upload': {
		/** Determine if the file should be uploaded to either the public or private IPFS network. If not designated it will default to private. */
		network?: 'public' | 'private';
		/** File to upload, up to 50 MiB through Corsair. For larger files, create a signed upload URL with files.createUploadUrl and upload directly to Pinata. */
		file: FileInput;
		/** Add a custom name for the file */
		name?: string;
		/** ID of the group you would like to upload */
		group_id?: string;
		/** Add additional key value metadata to files upon upload */
		keyvalues?: Record<string, string>;
		/** Upload a file as a raw CAR file (only supported for public network) */
		car?: boolean;
		/** UnixFS import profile used to hash the upload. `v1` (default) produces a CIDv1 (`bafy…`) with raw leaves, 256 KiB chunks and up to 174 links per node, matching `ipfs add --cid-version=1`. `v0` produces a legacy CIDv0 (`Qm…`) with dag-pb leaves, matching `ipfs add --cid-version=0`.… */
		cid_version?: 'v0' | 'v1' | 'unixfs-v1-2025';
	};
	'files.getUploadLimits': Record<string, never>;
	'gatewayAnalytics.getTimeSeries': {
		/** Gateway domain to filter by */
		gateway_domain: string;
		/** Start date of aggregation in the format `YYYY-MM-DD` */
		start_date: string;
		/** End date of aggregation in the format `YYYY-MM-DD` */
		end_date: string;
		/** Date interval to view gateway usage by. Must be either `day` or `week.` */
		date_interval: 'day' | 'week';
		/** Sort data by either `requests` or `bandwidth` */
		sort_by?: 'requests' | 'bandwidth';
		/** Filter by CID */
		cid?: string;
		/** Filter by file name */
		file_name?: string;
		/** Filter by user agent */
		user_agent?: string;
		/** Filter by country */
		country?: string;
		/** Filter by region */
		region?: string;
		/** Filter by referer */
		referer?: string;
		/** Filter results by HTTP status code */
		http_status_code?:
			| '200'
			| '206'
			| '301'
			| '302'
			| '304'
			| '307'
			| '308'
			| '404'
			| '499';
		/** Limit the number of results returned, default is 100 */
		limit?: number;
		/** Sort results by either `asc` or `desc` */
		sort_order?: string;
	};
	'gatewayAnalytics.listTop': {
		/** Gateway domain to filter by */
		gateway_domain: string;
		/** Start date of aggregation in the format `YYYY-MM-DD` */
		start_date: string;
		/** End date of aggregation in the format `YYYY-MM-DD` */
		end_date: string;
		/** Attribute to aggregate by: cid, country, region, user_agent, referer, or file_name. */
		by: 'cid' | 'country' | 'region' | 'user_agent' | 'referer' | 'file_name';
		/** Sort data by either `requests` or `bandwidth` */
		sort_by: 'requests' | 'bandwidth';
		/** Filter by CID */
		cid?: string;
		/** Filter by file name */
		file_name?: string;
		/** Filter by user agent */
		user_agent?: string;
		/** Filter by country */
		country?: string;
		/** Filter by region */
		region?: string;
		/** Filter by referer */
		referer?: string;
		/** Filter results by HTTP status code */
		http_status_code?:
			| '200'
			| '206'
			| '301'
			| '302'
			| '304'
			| '307'
			| '308'
			| '404'
			| '499';
		/** Limit the number of results returned, default is 100 */
		limit?: number;
		/** Sort results by either `asc` or `desc` */
		sort_order?: 'asc' | 'desc';
	};
	'gatewayDomains.checkAvailability': {
		domain: string;
	};
	'gatewayDomains.create': {
		/** ID of the target Gateway */
		id: string;
		/** Custom domain for the target Gateway */
		domain: string;
	};
	'gatewayDomains.delete': {
		/** ID of the target Gateway */
		id: string;
		/** ID of the target Custom Domain */
		custom_domain_id: string;
	};
	'gatewayDomains.get': {
		/** ID of the target Gateway */
		id: string;
		/** Custom domain ID of the target Gateway */
		custom_domain_id: string;
	};
	'gatewayKeys.create': {
		/** ID of the target Gateway */
		id: string;
	};
	'gatewayKeys.revoke': {
		/** ID of the target Gateway */
		id: string;
		/** ID of the target Gateway Key */
		access_token_id: string;
	};
	'gatewayPlugins.getMarketplace': {
		id: number;
	};
	'gatewayPlugins.install': {
		gateway_id: string;
		/** ID of the plugin to install to target gateway */
		plugin_id: number;
	};
	'gatewayPlugins.list': Record<string, never>;
	'gatewayPlugins.listInstalled': {
		gateway_id: string;
	};
	'gatewayPlugins.listMarketplace': Record<string, never>;
	'gatewayPlugins.uninstall': {
		gateway_id: string;
		plugin_id: number;
	};
	'gatewayRestrictions.addHost': {
		/** ID of the target Gateway */
		id: string;
		/** Host for target Gateway */
		host: string;
	};
	'gatewayRestrictions.addIp': {
		/** ID of the target Gateway */
		id: string;
		/** IP for the target Gateway */
		ip: string;
	};
	'gatewayRestrictions.removeHost': {
		/** ID of the target Gateway */
		id: string;
		/** ID of the target host restriction */
		host_id: string;
	};
	'gatewayRestrictions.removeIp': {
		/** ID of the target Gateway */
		id: string;
		/** ID of the IP address entry */
		ip_id: string;
	};
	'gateways.create': {
		/** Desired name for Gateway subdomain */
		domain: string;
	};
	'gateways.delete': {
		/** ID of the target Gateway */
		id: string;
	};
	'gateways.get': {
		/** ID of the target Gateway */
		id: string;
	};
	'gateways.list': {
		/** Limits the number of results */
		pageSize?: number;
		/** Paginates through results by offsetting the results */
		page?: number;
	};
	'groups.addFile': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** The ID of the target group */
		id: string;
		/** The ID of the tart file to add to the group */
		file_id: string;
	};
	'groups.create': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** The name of the group you want to create */
		name: string;
		/** Flag if group is public or not */
		is_public?: boolean;
	};
	'groups.delete': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		id: string;
	};
	'groups.get': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		id: string;
	};
	'groups.list': {
		/** Filter groups by name */
		name?: string;
		/** Filters groups by is_public set to true or false */
		isPublic?: boolean;
		/** Limit the number of results */
		limit?: number;
		/** Paginate using the nextPageToken */
		pageToken?: string;
		network: 'public' | 'private';
	};
	'groups.removeFile': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** The ID of the target group */
		id: string;
		/** The ID of the tart file to remove from the group */
		file_id: string;
	};
	'groups.update': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** The ID of the target group */
		id: string;
		/** Updated name for target group */
		name?: string;
		/** Toggle if group is public or not */
		is_public?: boolean;
	};
	'keys.create': {
		/** Name of the API key */
		keyName: string;
		permissions?: {
			/** Provides full access to permissions */
			admin?: boolean;
			/** Provide an array of scopes in the form `org:<RESOURCE>:<PERMISSION>`. Resources include `files`, `groups`, `gateways`, and `analytics`. Permissions are either `read` or `write` (`write` includes `read` permissions) */
			resources?: Array<string>;
			/** ### Legacy endpoints These properties are to be used with [legacy endpoints](/api-reference/endpoint/ipfs/pin-file-to-ipfs), any V3 endpoints should use `resources` instead */
			endpoints?: {
				data?: {
					pinList?: boolean;
					userPinnedDataTotal?: boolean;
				};
				pinning?: {
					hashMetadata?: boolean;
					hashPinPolicy?: boolean;
					pinByHash?: boolean;
					pinFileToIPFS?: boolean;
					pinJSONToIPFS?: boolean;
					pinJobs?: boolean;
					unpin?: boolean;
					userPinPolicy?: boolean;
				};
			};
		};
	};
	'keys.list': {
		/** Returns only API keys that have been revoked */
		revoked?: boolean;
		/** Returns only API keys with a max_uses value set */
		limitedUse?: boolean;
		/** Can only be used in conjunction with limitedUse query set to true. Returns only API keys with max_uses that have hit their use limit. */
		exhausted?: boolean;
		/** Returns API keys that match ilike on the API keys name column */
		name?: string;
		/** Paginate through list of keys by offsetting number of results */
		offset?: number;
	};
	'keys.revoke': {
		key: string;
	};
	'pins.cancel': {
		/** ID of the pin_by_cid request */
		id: string;
	};
	'pins.create': {
		/** CID of the file you want to pin */
		cid: string;
		/** Add a custom name for the file */
		name?: string;
		/** ID of the group you would like to upload */
		group_id?: string;
		/** Add additional key value metadata to files upon upload */
		keyvalues?: Record<string, string>;
		/** An optional array of host node IDs, use `ipfs id` in Kubo to get these */
		host_nodes?: Array<string>;
	};
	'pins.list': {
		/** Change the order of the results by date_queued */
		order?: 'ASC' | 'DESC';
		/** Filter pin by CID status */
		status?:
			| 'prechecking'
			| 'backfilled'
			| 'retreiving'
			| 'expired'
			| 'searching'
			| 'over_free_limit'
			| 'over_max_size'
			| 'invalid_object'
			| 'bad_host_node';
		/** Filter queue by CID */
		cid?: string;
		/** Limit the number of results returned when querying the queue */
		limit?: string;
		/** Paginate through pin by cid request results */
		pageToken?: string;
	};
	'signatures.create': {
		/** Target CID to add a signature to */
		cid: string;
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** Signature for the target CID */
		signature: string;
		/** Wallet address that made the signature */
		address: string;
	};
	'signatures.delete': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** Target CID */
		cid: string;
	};
	'signatures.get': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** Target CID */
		cid: string;
	};
	'swaps.create': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** The target original CID */
		cid: string;
		/** The CID you want to redirect to */
		swapCid: string;
	};
	'swaps.delete': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** Target CID to remove swap */
		cid: string;
	};
	'swaps.listHistory': {
		/** Target either the public or private IPFS network */
		network: 'public' | 'private';
		/** The domain of the gateway that has the Hot Swaps plugin installed */
		domain: string;
		/** The original CID that is in the Gateway path */
		cid: string;
	};
	'vectors.create': {
		file_id: string;
	};
	'vectors.delete': {
		file_id: string;
	};
	'vectors.search': {
		/** ID of the target group */
		group_id: string;
		/** Query string */
		text: string;
	};
};

export type PinataOperationOutputs = {
	'files.createDownloadUrl': {
		/** The signed URL */
		data?: string | null;
	};
	'files.createUploadUrl': {
		data?: string | null;
	};
	'files.delete': {
		/** Pinata accepted the call; it answered with no body. */
		success: true;
	};
	'files.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			cid?: string | null;
			size?: number | null;
			number_of_files?: number | null;
			mime_type?: string | null;
			group_id?: string | null;
			keyvalues?: Record<string, PinataJsonValue> | null;
			created_at?: string | null;
		} | null;
	};
	'files.list': {
		data?: {
			files?: Array<{
				id?: string | null;
				name?: string | null;
				cid?: string | null;
				size?: number | null;
				number_of_files?: number | null;
				mime_type?: string | null;
				group_id?: string | null;
				keyvalues?: Record<string, PinataJsonValue> | null;
				created_at?: string | null;
			}> | null;
			next_page_token?: string | null;
		} | null;
	};
	'files.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			cid?: string | null;
			size?: number | null;
			number_of_files?: number | null;
			mime_type?: string | null;
			group_id?: string | null;
			keyvalues?: Record<string, PinataJsonValue> | null;
			created_at?: string | null;
		} | null;
	};
	'files.upload': {
		data?: {
			id?: string | null;
			name?: string | null;
			cid?: string | null;
			created_at?: string | null;
			size?: number | null;
			number_of_files?: number | null;
			mime_type?: string | null;
			user_id?: string | null;
			group_id?: string | null;
			is_duplicate?: boolean | null;
		} | null;
	};
	'files.getUploadLimits': {
		data?: {
			/** The most files one folder can hold */
			folder_max_files?: number | null;
		} | null;
	};
	'gatewayAnalytics.getTimeSeries': Record<string, PinataJsonValue>;
	'gatewayAnalytics.listTop': Record<string, PinataJsonValue>;
	'gatewayDomains.checkAvailability': Record<string, PinataJsonValue>;
	'gatewayDomains.create': Record<string, PinataJsonValue>;
	'gatewayDomains.delete': Record<string, PinataJsonValue>;
	'gatewayDomains.get': Record<string, PinataJsonValue>;
	'gatewayKeys.create': Record<string, PinataJsonValue>;
	'gatewayKeys.revoke': Record<string, PinataJsonValue>;
	'gatewayPlugins.getMarketplace': {
		data?: {
			id?: number | null;
			name?: string | null;
			description?: string | null;
			image?: string | null;
			tags?: Array<string> | null;
		} | null;
	};
	'gatewayPlugins.install': {
		data?: {
			gateway_id?: string | null;
			plugin_id?: number | null;
		} | null;
	};
	'gatewayPlugins.list': {
		data?: Array<{
			gateway_id?: string | null;
			plugin_id?: number | null;
		}> | null;
	};
	'gatewayPlugins.listInstalled': {
		data?: Array<{
			gateway_id?: string | null;
			plugin_id?: number | null;
		}> | null;
	};
	'gatewayPlugins.listMarketplace': {
		data?: Array<{
			id?: number | null;
			name?: string | null;
			description?: string | null;
			image?: string | null;
			tags?: Array<string> | null;
		}> | null;
	};
	'gatewayPlugins.uninstall': Record<string, PinataJsonValue>;
	'gatewayRestrictions.addHost': Record<string, PinataJsonValue>;
	'gatewayRestrictions.addIp': Record<string, PinataJsonValue>;
	'gatewayRestrictions.removeHost': Record<string, PinataJsonValue>;
	'gatewayRestrictions.removeIp': Record<string, PinataJsonValue>;
	'gateways.create': Record<string, PinataJsonValue>;
	'gateways.delete': Record<string, PinataJsonValue>;
	'gateways.get': Record<string, PinataJsonValue>;
	'gateways.list': Record<string, PinataJsonValue>;
	'groups.addFile': {
		data?: Record<string, PinataJsonValue> | null;
	};
	'groups.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			is_public?: boolean | null;
			created_at?: string | null;
		} | null;
	};
	'groups.delete': Record<string, PinataJsonValue>;
	'groups.get': {
		data?: {
			id?: string | null;
			name?: string | null;
			is_public?: boolean | null;
			created_at?: string | null;
		} | null;
	};
	'groups.list': {
		data?: {
			groups?: Array<{
				id?: string | null;
				name?: string | null;
				is_public?: boolean | null;
				created_at?: string | null;
			}> | null;
			next_page_token?: string | null;
		} | null;
	};
	'groups.removeFile': {
		data?: Record<string, PinataJsonValue> | null;
	};
	'groups.update': {
		data?: {
			id?: string | null;
			name?: string | null;
			is_public?: boolean | null;
			created_at?: string | null;
		} | null;
	};
	'keys.create': {
		JWT?: string | null;
		pinata_api_key?: string | null;
		pinata_api_secret?: string | null;
	};
	'keys.list': Record<string, PinataJsonValue>;
	'keys.revoke': Record<string, PinataJsonValue>;
	'pins.cancel': Record<string, PinataJsonValue>;
	'pins.create': {
		data?: {
			id?: string | null;
			name?: string | null;
			cid?: string | null;
			keyvalues?: Record<string, PinataJsonValue> | null;
			group_id?: string | null;
			status?: string | null;
			date_queued?: string | null;
			hose_nodes?: Array<string> | null;
		} | null;
	};
	'pins.list': {
		data?: {
			jobs?: Array<{
				id?: string | null;
				cid?: string | null;
				name?: string | null;
				status?: string | null;
				keyvalues?: Record<string, PinataJsonValue> | null;
				host_nodes?: Array<string> | null;
				group_id?: string | null;
				date_queued?: string | null;
			}> | null;
			next_page_token?: string | null;
		} | null;
	};
	'signatures.create': {
		data?: {
			cid?: string | null;
			signature?: string | null;
		} | null;
	};
	'signatures.delete': Record<string, PinataJsonValue>;
	'signatures.get': {
		data?: {
			cid?: string | null;
			signature?: string | null;
		} | null;
	};
	'swaps.create': {
		data?: {
			/** The current CID that is being pointed to from the original */
			mapped_cid?: string | null;
			/** The date this CID was updated */
			created_at?: string | null;
		} | null;
	};
	'swaps.delete': Record<string, PinataJsonValue>;
	'swaps.listHistory': {
		data?: Array<{
			/** The current CID that is being pointed to from the original */
			mapped_cid?: string | null;
			/** The date this CID was updated */
			created_at?: string | null;
		}> | null;
	};
	'vectors.create': {
		success?: boolean | null;
	};
	'vectors.delete': {
		success?: boolean | null;
	};
	'vectors.search': {
		data?: {
			count?: number | null;
			matches?: Array<{
				file_id?: string | null;
				cid?: string | null;
				score?: number | null;
			}> | null;
		} | null;
	};
};
