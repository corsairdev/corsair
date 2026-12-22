// https://www.backblaze.com/apidocs/b2-authorize-account
export const routes = {
	'buckets.list': {
		method: 'POST',
		path: '/b2api/v4/b2_list_buckets',
		description: 'List buckets the application key can access.',
		riskLevel: 'read',
		empty: false,
	},
	'buckets.create': {
		method: 'POST',
		path: '/b2api/v4/b2_create_bucket',
		description: 'Create a private B2 bucket.',
		riskLevel: 'write',
		empty: false,
	},
	'buckets.update': {
		method: 'POST',
		path: '/b2api/v4/b2_update_bucket',
		description: 'Update bucket.',
		riskLevel: 'destructive',
		empty: false,
	},
	'buckets.remove': {
		method: 'POST',
		path: '/b2api/v4/b2_delete_bucket',
		description: 'Delete bucket.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.list': {
		method: 'GET',
		path: '/b2api/v4/b2_list_file_names',
		description: 'List file names.',
		riskLevel: 'read',
		empty: false,
	},
	'files.listVersions': {
		method: 'GET',
		path: '/b2api/v4/b2_list_file_versions',
		description: 'List file versions.',
		riskLevel: 'read',
		empty: false,
	},
	'files.listUnfinished': {
		method: 'GET',
		path: '/b2api/v4/b2_list_unfinished_large_files',
		description:
			'List unfinished large uploads in a bucket, optionally filtered by name prefix.',
		riskLevel: 'read',
		empty: false,
	},
	'files.get': {
		method: 'GET',
		path: '/b2api/v4/b2_get_file_info',
		description: 'Read metadata for one file version by file ID.',
		riskLevel: 'read',
		empty: false,
	},
	'files.listParts': {
		method: 'GET',
		path: '/b2api/v4/b2_list_parts',
		description: 'List parts.',
		riskLevel: 'read',
		empty: false,
	},
	'files.removeVersion': {
		method: 'POST',
		path: '/b2api/v4/b2_delete_file_version',
		description: 'Permanently delete a specific file version.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.hide': {
		method: 'POST',
		path: '/b2api/v4/b2_hide_file',
		description:
			'Create a hide marker that makes the current version unavailable by name.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.copy': {
		method: 'POST',
		path: '/b2api/v4/b2_copy_file',
		description: 'Copy file.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.cancelUpload': {
		method: 'POST',
		path: '/b2api/v4/b2_cancel_large_file',
		description: 'Cancel large file.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.setLegalHold': {
		method: 'POST',
		path: '/b2api/v4/b2_update_file_legal_hold',
		description: 'Update file legal hold.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.setRetention': {
		method: 'POST',
		path: '/b2api/v4/b2_update_file_retention',
		description: 'Update file retention.',
		riskLevel: 'destructive',
		empty: false,
	},
	'buckets.getNotificationRules': {
		method: 'GET',
		path: '/b2api/v4/b2_get_bucket_notification_rules',
		description: 'Get bucket notification rules.',
		riskLevel: 'read',
		empty: false,
	},
	'keys.create': {
		method: 'POST',
		path: '/b2api/v4/b2_create_key',
		description: 'Create an application key and return its secret once.',
		riskLevel: 'destructive',
		empty: false,
	},
	'keys.remove': {
		method: 'POST',
		path: '/b2api/v4/b2_delete_key',
		description: 'Delete key.',
		riskLevel: 'destructive',
		empty: false,
	},
	'keys.list': {
		method: 'GET',
		path: '/b2api/v4/b2_list_keys',
		description: 'List application key metadata without key material.',
		riskLevel: 'read',
		empty: false,
	},
	'files.startLargeFile': {
		method: 'POST',
		path: '/b2api/v4/b2_start_large_file',
		description:
			'Start a multipart upload and reserve a file ID for its parts.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.finishLargeFile': {
		method: 'POST',
		path: '/b2api/v4/b2_finish_large_file',
		description:
			'Assemble uploaded parts in the order of their checksums and publish the file.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.copyPart': {
		method: 'POST',
		path: '/b2api/v4/b2_copy_part',
		description:
			'Copy bytes from an existing file into a numbered part of a large upload.',
		riskLevel: 'destructive',
		empty: false,
	},
	'buckets.setNotificationRules': {
		method: 'POST',
		path: '/b2api/v4/b2_set_bucket_notification_rules',
		description:
			'Replace every notification rule. Reads omit signing secrets and custom headers. B2 has no partial edit, so supply the full original configuration.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.upload': {
		method: 'POST',
		path: '/b2api/v4/b2_upload_file',
		description:
			'Upload a file of up to 25 MiB to the bucket, creating a new version.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.uploadPart': {
		method: 'POST',
		path: '/b2api/v4/b2_upload_part',
		description:
			'Upload a numbered part of up to 25 MiB for an unfinished large file.',
		riskLevel: 'destructive',
		empty: false,
	},
	'files.download': {
		method: 'GET',
		path: '/b2api/v4/b2_download_file_by_id',
		description: 'Download up to 25 MiB by file ID as a Corsair file.',
		riskLevel: 'read',
		empty: false,
	},
	'files.downloadByName': {
		method: 'GET',
		path: '/file/{bucketName}/{fileName}',
		description:
			'Download a named object as a Corsair file, keeping folder separators.',
		riskLevel: 'read',
		empty: false,
	},
	'buckets.createPublic': {
		method: 'POST',
		path: '/b2api/v4/b2_create_bucket',
		description:
			'Create a public bucket whose files can be downloaded without credentials.',
		riskLevel: 'destructive',
		empty: false,
	},
} as const;
