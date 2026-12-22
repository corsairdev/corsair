// https://www.backblaze.com/apidocs/b2-authorize-account
import { z } from 'zod';

const segment = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);
const bucket = z.looseObject({
	bucketId: z.string(),
	bucketName: z.string().nullish(),
	bucketType: z.string().nullish(),
	revision: numeric.nullish(),
});
const file = z.looseObject({
	fileId: z.string().nullable(),
	fileName: z.string(),
	action: z.string().nullish(),
	contentLength: numeric.nullish(),
	uploadTimestamp: numeric.nullish(),
});

import { FileInputSchema, FileOutputSchema } from 'corsair/http';

const keyMeta = z.looseObject({
	applicationKeyId: z.string(),
	keyName: z.string().nullish(),
	capabilities: z.array(z.string()).nullish(),
	expirationTimestamp: numeric.nullish(),
});
const part = z.looseObject({
	fileId: z.string(),
	partNumber: numeric,
	contentSha1: z.string(),
});

const pathId = z.union([segment, z.number().int()]);
// A missing collection indicates an unexpected response. An empty collection is valid.
function hasCollection(value: unknown, key: string) {
	return Boolean(
		value &&
			typeof value === 'object' &&
			Array.isArray(Reflect.get(value, key)),
	);
}

const download = FileOutputSchema.extend({
	totalSize: z
		.number()
		.int()
		.nonnegative()
		.optional()
		.describe(
			'Complete file size in bytes when Content-Range supplies it. byteLength is the size of this response.',
		),
});
const byteRange = z
	.string()
	.regex(/^bytes=\d+-\d+$/)
	.refine((range) => {
		const [a, b] = range.slice(6).split('-').map(Number);
		return (
			a !== undefined &&
			b !== undefined &&
			Number.isSafeInteger(a) &&
			Number.isSafeInteger(b) &&
			b >= a &&
			b - a < 25 * 1024 * 1024
		);
	}, 'Use an inclusive range of at most 25 MiB');
const bucketSettings = {
	lifecycleRules: z
		.array(
			z.strictObject({
				fileNamePrefix: z.string(),
				daysFromUploadingToHiding: z.number().int().positive().nullish(),
				daysFromHidingToDeleting: z.number().int().positive().nullish(),
				daysFromStartingToCancelingUnfinishedLargeFiles: z
					.number()
					.int()
					.positive()
					.nullish(),
			}),
		)
		.optional(),
	corsRules: z
		.array(
			z.strictObject({
				corsRuleName: z.string(),
				allowedOrigins: z.array(z.string()),
				allowedHeaders: z.array(z.string()).nullish(),
				allowedOperations: z.array(z.string()),
				exposeHeaders: z.array(z.string()).nullish(),
				maxAgeSeconds: z.number().int().nonnegative(),
			}),
		)
		.optional(),
	defaultServerSideEncryption: z
		.union([
			z.strictObject({
				mode: z.literal('SSE-B2'),
				algorithm: z.literal('AES256'),
			}),
			z.strictObject({ mode: z.null(), algorithm: z.null().optional() }),
		])
		.optional(),
};
export const backblazeEndpointInputSchemas = {
	'buckets.list': z.strictObject({
		body: z.strictObject({
			bucketId: z.union([z.string().min(1), z.number().int()]).optional(),
			bucketName: z.string().min(1).optional(),
		}),
	}),
	'buckets.create': z.strictObject({
		body: z.strictObject({
			...bucketSettings,
			bucketName: z.string().min(1),
			bucketType: z.literal('allPrivate'),
			bucketInfo: z.record(z.string(), z.string()).optional(),
		}),
	}),
	'buckets.update': z.strictObject({
		body: z.strictObject({
			...bucketSettings,
			fileLockEnabled: z.boolean().optional(),
			bucketId: z.union([z.string().min(1), z.number().int()]),
			bucketType: z.enum(['allPrivate', 'allPublic']).optional(),
			ifRevisionIs: z.number().int().nonnegative().optional(),
			defaultRetention: z
				.union([
					z.strictObject({ mode: z.null(), period: z.null().optional() }),
					z.strictObject({
						mode: z.enum(['governance', 'compliance']),
						period: z.strictObject({
							unit: z.enum(['days', 'years']),
							duration: z.number().int().positive(),
						}),
					}),
				])
				.optional(),
			bucketInfo: z.record(z.string(), z.string()).optional(),
		}),
	}),
	'buckets.remove': z.strictObject({
		body: z.strictObject({
			bucketId: z.union([z.string().min(1), z.number().int()]),
		}),
	}),
	'files.list': z.strictObject({
		bucketId: z.union([z.string().min(1), z.number().int()]),
		maxFileCount: z.number().int().positive().optional(),
		prefix: z.string().min(1).optional(),
		startFileName: z.string().min(1).optional(),
		delimiter: z.string().min(1).optional(),
	}),
	'files.listVersions': z.strictObject({
		bucketId: z.union([z.string().min(1), z.number().int()]),
		maxFileCount: z.number().int().positive().optional(),
		prefix: z.string().min(1).optional(),
		startFileName: z.string().min(1).optional(),
		delimiter: z.string().min(1).optional(),
		startFileId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'files.listUnfinished': z.strictObject({
		bucketId: z.union([z.string().min(1), z.number().int()]),
		maxFileCount: z.number().int().positive().optional(),
		namePrefix: z.string().min(1).optional(),
		startFileId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'files.get': z.strictObject({
		fileId: z.union([z.string().min(1), z.number().int()]),
	}),
	'files.listParts': z.strictObject({
		fileId: z.union([z.string().min(1), z.number().int()]),
		startPartNumber: z
			.union([z.number().int().positive(), z.string().regex(/^[1-9]\d*$/)])
			.optional(),
		maxPartCount: z.number().int().positive().optional(),
	}),
	'files.removeVersion': z.strictObject({
		body: z.strictObject({
			bypassGovernance: z.boolean().optional(),
			fileName: z.string().min(1),
			fileId: z.union([z.string().min(1), z.number().int()]),
		}),
	}),
	'files.hide': z.strictObject({
		body: z.strictObject({
			bucketId: z.union([z.string().min(1), z.number().int()]),
			fileName: z.string().min(1),
		}),
	}),
	'files.copy': z.strictObject({
		body: z.strictObject({
			sourceFileId: z.union([z.string().min(1), z.number().int()]),
			fileName: z.string().min(1),
			destinationBucketId: z
				.union([z.string().min(1), z.number().int()])
				.optional(),
		}),
	}),
	'files.cancelUpload': z.strictObject({
		body: z.strictObject({
			fileId: z.union([z.string().min(1), z.number().int()]),
		}),
	}),
	'files.setLegalHold': z.strictObject({
		body: z.strictObject({
			fileName: z.string().min(1),
			fileId: z.union([z.string().min(1), z.number().int()]),
			legalHold: z.enum(['on', 'off']),
		}),
	}),
	'files.setRetention': z.strictObject({
		body: z.strictObject({
			fileName: z.string().min(1),
			fileId: z.union([z.string().min(1), z.number().int()]),
			bypassGovernance: z.boolean().optional(),
			fileRetention: z.union([
				z.strictObject({
					mode: z.null(),
					retainUntilTimestamp: z.null().optional(),
				}),
				z.strictObject({
					mode: z.enum(['governance', 'compliance']),
					retainUntilTimestamp: z.number().int().positive(),
				}),
			]),
		}),
	}),
	'buckets.getNotificationRules': z.strictObject({
		bucketId: z.union([z.string().min(1), z.number().int()]),
	}),
	'keys.create': z.strictObject({
		body: z.strictObject({
			keyName: z.string().min(1),
			capabilities: z.array(z.string()).min(1),
			validDurationInSeconds: z.number().int().positive().optional(),
			bucketIds: z.array(z.string()).optional(),
			namePrefix: z.string().optional(),
		}),
	}),
	'keys.remove': z.strictObject({
		body: z.strictObject({
			applicationKeyId: z.union([z.string().min(1), z.number().int()]),
		}),
	}),
	'keys.list': z.strictObject({
		maxKeyCount: z.number().int().positive().optional(),
		startApplicationKeyId: z.union([z.string(), z.number().int()]).optional(),
	}),
	'files.startLargeFile': z.strictObject({
		body: z.strictObject({
			bucketId: z.union([z.string(), z.number().int()]),
			fileName: z.string(),
			contentType: z.string(),
			fileInfo: z.record(z.string(), z.string()).optional(),
		}),
	}),
	'files.finishLargeFile': z.strictObject({
		body: z.strictObject({
			fileId: z.union([z.string(), z.number().int()]),
			partSha1Array: z.array(z.string().regex(/^[a-f0-9]{40}$/i)).min(1),
		}),
	}),
	'files.copyPart': z.strictObject({
		body: z.strictObject({
			sourceFileId: z.union([z.string(), z.number().int()]),
			largeFileId: z.union([z.string(), z.number().int()]),
			partNumber: z.number().int().min(1).max(10000),
			range: z.string().optional(),
		}),
	}),
	'buckets.setNotificationRules': z.strictObject({
		body: z.strictObject({
			bucketId: z.union([z.string(), z.number().int()]),
			eventNotificationRules: z.array(
				z.object({
					name: z.string(),
					isEnabled: z.boolean(),
					eventTypes: z.array(z.string()),
					objectNamePrefix: z.string(),
					targetConfiguration: z.object({
						targetType: z.literal('webhook'),
						url: z.string().url(),
						hmacSha256SigningSecret: z.string().length(32).optional(),
						maxEventsPerBatch: z.number().int().min(1).max(50).optional(),
						customHeaders: z
							.array(z.object({ name: z.string(), value: z.string() }))
							.optional(),
					}),
				}),
			),
		}),
	}),
	'files.upload': z.strictObject({
		bucketId: pathId,
		fileName: z.string().min(1),
		file: FileInputSchema,
	}),
	'files.uploadPart': z.strictObject({
		fileId: pathId,
		partNumber: z.number().int().min(1).max(10000),
		file: FileInputSchema,
	}),
	'files.download': z.strictObject({
		range: byteRange.optional(),
		fileId: z.union([z.string().min(1), z.number().int()]),
	}),
	'files.downloadByName': z.strictObject({
		range: byteRange.optional(),
		bucketName: pathId,
		fileName: z.string().min(1),
	}),
	'buckets.createPublic': z.strictObject({
		body: z.strictObject({
			...bucketSettings,
			fileLockEnabled: z.boolean().optional(),
			bucketName: z.string().min(1),
			bucketType: z.literal('allPublic'),
		}),
	}),
};
export const backblazeEndpointOutputSchemas = {
	'buckets.list': z
		.looseObject({ buckets: z.array(bucket) })
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'buckets'),
			'Expected buckets collection',
		),
	'buckets.create': bucket,
	'buckets.update': bucket,
	'buckets.remove': bucket,
	'files.list': z
		.looseObject({
			files: z.array(file),
			nextFileName: z.string().nullish(),
			nextFileId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'files'),
			'Expected files collection',
		),
	'files.listVersions': z
		.looseObject({
			files: z.array(file),
			nextFileName: z.string().nullish(),
			nextFileId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'files'),
			'Expected files collection',
		),
	'files.listUnfinished': z
		.looseObject({
			files: z.array(file),
			nextFileName: z.string().nullish(),
			nextFileId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'files'),
			'Expected files collection',
		),
	'files.get': file,
	'files.listParts': z
		.looseObject({
			parts: z.array(
				z.looseObject({
					partNumber: numeric,
					contentSha1: z.string().nullish(),
				}),
			),
			nextPartNumber: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'parts'),
			'Expected parts collection',
		),
	'files.removeVersion': file,
	'files.hide': file,
	'files.copy': file,
	'files.cancelUpload': file,
	'files.setLegalHold': file,
	'files.setRetention': file,
	'buckets.getNotificationRules': z.union([
		z.array(
			z.looseObject({
				bucketId: z.union([z.string(), z.number()]),
				eventNotificationRules: z.array(z.json()),
			}),
		),
		z.looseObject({ eventNotificationRules: z.array(z.json()) }),
	]),
	'keys.create': keyMeta.extend({ applicationKey: z.string().optional() }),
	'keys.remove': keyMeta,
	'keys.list': z
		.looseObject({
			keys: z.array(keyMeta),
			nextApplicationKeyId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'keys'),
			'Expected keys collection',
		),
	'files.startLargeFile': file,
	'files.finishLargeFile': file,
	'files.copyPart': part,
	'buckets.setNotificationRules': z.union([
		z.array(
			z.looseObject({
				bucketId: z.union([z.string(), z.number()]),
				eventNotificationRules: z.array(z.json()),
			}),
		),
		z.looseObject({ eventNotificationRules: z.array(z.json()) }),
	]),
	'files.upload': file,
	'files.uploadPart': part,
	'files.download': download,
	'files.downloadByName': download,
	'buckets.createPublic': bucket,
};
