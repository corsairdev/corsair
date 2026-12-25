import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|[\\/%?#;\s\u0000-\u001f\u007f]|\[set\]/i.test(String(value)),
		'Not a valid id',
	);
/** A name in a path. It can have a space or a sign in it, but cannot leave its part. */
const pathName = z
	.string()
	.min(1)
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]|\[set\]/i.test(value),
		'Not a valid name',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the server owner defines: fields of records and settings of the server.
const open = z.json();
// Named values the server owner defines.
const map = z.record(z.string(), z.json());

const recordReply = z.looseObject({
	id: id.nullish(),
	collectionId: id.nullish(),
	collectionName: text.nullish(),
	expand: open.nullish(),
});
const fieldReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	system: flag.nullish(),
	required: flag.nullish(),
	hidden: flag.nullish(),
	presentable: flag.nullish(),
});
const collectionReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	system: flag.nullish(),
	listRule: text.nullish(),
	viewRule: text.nullish(),
	createRule: text.nullish(),
	updateRule: text.nullish(),
	deleteRule: text.nullish(),
	authRule: text.nullish(),
	manageRule: text.nullish(),
	fields: z.array(fieldReply).nullish(),
	viewQuery: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	indexes: z.array(text).nullish(),
});
const templateReply = z.looseObject({
	type: text.nullish(),
	listRule: text.nullish(),
	viewRule: text.nullish(),
	createRule: text.nullish(),
	updateRule: text.nullish(),
	deleteRule: text.nullish(),
	fields: z.array(map).nullish(),
});
const logReply = z.looseObject({
	id: id.nullish(),
	created: text.nullish(),
	message: text.nullish(),
	level: count.nullish(),
	data: map.nullish(),
});

export const pocketbaseEndpointInputSchemas = {
	'records.list': z.strictObject({
		collection: segment.describe(
			'Name or id of the collection, from collections.list.',
		),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Rows on a page, at most 1000. The server gives 30 without it.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Fields to sort by, such as -created,name. A minus sorts downwards, @random mixes them.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				"What to match, such as status = 'open' && created >= '2026-12-01'. ~ means contains, ?= means any of a list, && and || combine.",
			),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma-separated relation fields to fetch with the record, up to 6 levels deep, such as client,items.product. They come back under expand.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
		skipTotal: z
			.boolean()
			.optional()
			.describe(
				'Skip counting. It is faster, and totalItems and totalPages come back as -1.',
			),
	}),
	'records.create': z.strictObject({
		collection: segment.describe(
			'Name or id of the collection, from collections.list.',
		),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma-separated relation fields to fetch with the record, up to 6 levels deep, such as client,items.product. They come back under expand.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
		data: map.describe(
			'Values by field name. collections.get shows the fields.',
		),
		files: z
			.record(z.string(), z.union([FileInputSchema, z.array(FileInputSchema)]))
			.optional()
			.describe('Files by file field, one file or a list.'),
	}),
	'accounts.create': z.strictObject({
		collection: segment.describe(
			'Name or id of an auth collection, such as users.',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
		email: z.string().optional().describe('Email address to sign in with.'),
		password: z
			.string()
			.describe(
				'New password, at least 8 characters unless the collection says otherwise.',
			),
		verified: z
			.boolean()
			.optional()
			.describe('Whether the email address counts as confirmed.'),
		emailVisibility: z
			.boolean()
			.optional()
			.describe(
				'Whether others who may read the account see its email address.',
			),
		data: map
			.optional()
			.describe('Values by field name. collections.get shows the fields.'),
	}),
	'records.get': z.strictObject({
		collection: segment.describe(
			'Name or id of the collection, from collections.list.',
		),
		id: segment.describe('Id of the record, from records.list.'),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma-separated relation fields to fetch with the record, up to 6 levels deep, such as client,items.product. They come back under expand.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
	}),
	'records.update': z.strictObject({
		collection: segment.describe(
			'Name or id of the collection, from collections.list.',
		),
		id: segment.describe('Id of the record, from records.list.'),
		expand: z
			.string()
			.optional()
			.describe(
				'Comma-separated relation fields to fetch with the record, up to 6 levels deep, such as client,items.product. They come back under expand.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
		data: map.describe(
			'Values by field name. collections.get shows the fields.',
		),
	}),
	'records.updateFiles': z
		.strictObject({
			collection: segment.describe(
				'Name or id of the collection, from collections.list.',
			),
			id: segment.describe('Id of the record, from records.list.'),
			expand: z
				.string()
				.optional()
				.describe(
					'Comma-separated relation fields to fetch with the record, up to 6 levels deep, such as client,items.product. They come back under expand.',
				),
			fields: z
				.string()
				.optional()
				.describe(
					'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
				),
			add: z
				.record(
					z.string(),
					z.union([FileInputSchema, z.array(FileInputSchema)]),
				)
				.optional()
				.describe(
					'Files by file field. In a field for one file the new one takes the place of the old one, and in a field for more it is added.',
				),
			remove: z
				.record(z.string(), z.array(z.string()))
				.optional()
				.describe('Names of files to delete, by file field.'),
		})
		.refine(
			(value) =>
				Object.keys(value.add ?? {}).length +
					Object.keys(value.remove ?? {}).length >
				0,
			'Give files to add or to remove',
		),
	'accounts.update': z
		.strictObject({
			collection: segment.describe(
				'Name or id of an auth collection, such as users.',
			),
			id: segment.describe('Id of the account, from records.list.'),
			fields: z
				.string()
				.optional()
				.describe(
					'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
				),
			email: z.string().optional().describe('Email address to sign in with.'),
			password: z
				.string()
				.optional()
				.describe(
					'New password, at least 8 characters unless the collection says otherwise.',
				),
			verified: z
				.boolean()
				.optional()
				.describe('Whether the email address counts as confirmed.'),
			emailVisibility: z
				.boolean()
				.optional()
				.describe(
					'Whether others who may read the account see its email address.',
				),
		})
		.refine(
			({ email, password, verified, emailVisibility }) =>
				[email, password, verified, emailVisibility].some(
					(v) => v !== undefined,
				),
			'Give at least one value to change',
		),
	'records.delete': z.strictObject({
		collection: segment.describe(
			'Name or id of the collection, from collections.list.',
		),
		id: segment.describe('Id of the record, from records.list.'),
	}),
	'records.batch': z
		.strictObject({
			requests: z
				.array(
					z.strictObject({
						method: z.enum(['POST', 'PUT', 'PATCH', 'DELETE']),
						url: z.string(),
						body: map.optional(),
					}),
				)
				.min(1)
				.describe(
					'The calls, in order. The server takes 50 unless its settings say otherwise.',
				),
		})
		.refine(
			(value) =>
				value.requests.every(
					({ url }) =>
						/^\/api\/collections\/[^_/\\?#%\s][^/\\?#%\s]*\/records(\/[^/\\?#%\s]+)?(\?[^#]*)?$/.test(
							url,
						) && !/\/\.{1,2}(\/|$|\?)/.test(url),
				),
			'Each url is a path of records, such as /api/collections/clients/records, and not of a collection that starts with _',
		),
	'files.download': z.strictObject({
		collection: segment.describe('Name or id of the collection.'),
		recordId: segment.describe('Id of the record.'),
		filename: segment.describe(
			'Name of the file, as the field of the record gives it.',
		),
		thumb: z
			.string()
			.optional()
			.describe(
				'A smaller picture: 100x100 cuts to the size, 100x100f fits it, 0x300 keeps the ratio. The field has to list the size, or the whole picture comes back.',
			),
	}),
	'accounts.getSignInMethods': z.strictObject({
		collection: segment.describe(
			'Name or id of an auth collection, such as users.',
		),
	}),
	'accounts.createToken': z.strictObject({
		collection: segment.describe(
			'Name or id of an auth collection, such as users.',
		),
		id: segment.describe('Id of the account, from records.list.'),
		duration: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Seconds the token works. The time set in the collection counts without it.',
			),
	}),
	'accounts.sendPasswordReset': z.strictObject({
		collection: segment.describe(
			'Name or id of an auth collection, such as users.',
		),
		email: z.string().describe('Email address of the account.'),
	}),
	'accounts.sendVerification': z.strictObject({
		collection: segment.describe(
			'Name or id of an auth collection, such as users.',
		),
		email: z.string().describe('Email address of the account.'),
	}),
	'accounts.sendCode': z.strictObject({
		collection: segment.describe(
			'Name or id of an auth collection, such as users.',
		),
		email: z.string().describe('Email address of the account.'),
	}),
	'collections.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Rows on a page, at most 1000. The server gives 30 without it.',
			),
		sort: z
			.string()
			.optional()
			.describe('Fields to sort by, such as name or -created.'),
		filter: z
			.string()
			.optional()
			.describe('What to match, such as type = "auth" or name ~ "client".'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
		skipTotal: z
			.boolean()
			.optional()
			.describe(
				'Skip counting. It is faster, and totalItems and totalPages come back as -1.',
			),
	}),
	'collections.create': z.strictObject({
		name: z.string().describe('Letters, digits and underscores.'),
		type: z
			.enum(['base', 'auth'])
			.describe('base holds records, auth holds accounts that sign in.'),
		fields: z
			.array(map)
			.optional()
			.describe(
				'Fields, each with name, type (text, number, bool, email, url, editor, date, autodate, select, file, relation, json, geoPoint) and its settings. An id field is added. created and updated are not, so add two autodate fields for them.',
			),
		indexes: z
			.array(
				z
					.string()
					.regex(
						/^\s*CREATE\s+(UNIQUE\s+)?INDEX\s[^;]+$/i,
						'Has to be one CREATE INDEX statement without a semicolon',
					),
			)
			.optional()
			.describe(
				'CREATE INDEX statements. Each is one statement without a semicolon.',
			),
	}),
	'collections.createView': z.strictObject({
		name: z.string().describe('Letters, digits and underscores.'),
		viewQuery: z
			.string()
			.describe(
				'SELECT statement. It has to give an id, such as SELECT id, name FROM clients.',
			),
	}),
	'collections.get': z.strictObject({
		collection: segment.describe(
			'Name or id of the collection, from collections.list.',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
	}),
	'collections.update': z
		.strictObject({
			collection: segment.describe(
				'Name or id of the collection, from collections.list.',
			),
			name: z.string().optional(),
			fields: z
				.array(map)
				.optional()
				.describe(
					'All fields the collection should have, as collections.get shows them.',
				),
			indexes: z
				.array(
					z
						.string()
						.regex(
							/^\s*CREATE\s+(UNIQUE\s+)?INDEX\s[^;]+$/i,
							'Has to be one CREATE INDEX statement without a semicolon',
						),
				)
				.optional()
				.describe(
					'All CREATE INDEX statements it should have. Each is one statement without a semicolon.',
				),
			listRule: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Who can list records. null means only superusers, an empty text means everyone.',
				),
			viewRule: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Who can read one record. null means only superusers, an empty text means everyone.',
				),
			createRule: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Who can create records. null means only superusers, an empty text means everyone.',
				),
			updateRule: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Who can change records. null means only superusers, an empty text means everyone.',
				),
			deleteRule: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Who can delete records. null means only superusers, an empty text means everyone.',
				),
			viewQuery: z.string().optional().describe('SELECT statement of a view.'),
			options: z
				.strictObject({
					authRule: z.string().nullable().optional(),
					manageRule: z.string().nullable().optional(),
					authAlert: z
						.strictObject({
							enabled: z.boolean().optional(),
							emailTemplate: z
								.strictObject({
									subject: z.string().optional(),
									body: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					oauth2: z
						.strictObject({
							enabled: z.boolean().optional(),
							providers: z
								.array(
									z.strictObject({
										pkce: z.boolean().nullable().optional(),
										extra: map.nullable().optional(),
										name: z.string(),
										clientId: id.optional(),
										clientSecret: z.string().optional(),
										authURL: z.string().optional(),
										tokenURL: z.string().optional(),
										userInfoURL: z.string().optional(),
										displayName: z.string().optional(),
									}),
								)
								.optional(),
							mappedFields: z
								.strictObject({
									id: z.string().optional(),
									name: z.string().optional(),
									username: z.string().optional(),
									avatarURL: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					passwordAuth: z
						.strictObject({
							enabled: z.boolean().optional(),
							identityFields: z.array(z.string()).optional(),
						})
						.optional(),
					mfa: z
						.strictObject({
							enabled: z.boolean().optional(),
							duration: z.number().int().optional(),
							rule: z.string().optional(),
						})
						.optional(),
					otp: z
						.strictObject({
							enabled: z.boolean().optional(),
							duration: z.number().int().optional(),
							length: z.number().int().optional(),
							emailTemplate: z
								.strictObject({
									subject: z.string().optional(),
									body: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					authToken: z
						.strictObject({
							secret: z.string().optional(),
							duration: z.number().int().optional(),
						})
						.optional(),
					passwordResetToken: z
						.strictObject({
							secret: z.string().optional(),
							duration: z.number().int().optional(),
						})
						.optional(),
					emailChangeToken: z
						.strictObject({
							secret: z.string().optional(),
							duration: z.number().int().optional(),
						})
						.optional(),
					verificationToken: z
						.strictObject({
							secret: z.string().optional(),
							duration: z.number().int().optional(),
						})
						.optional(),
					fileToken: z
						.strictObject({
							secret: z.string().optional(),
							duration: z.number().int().optional(),
						})
						.optional(),
					verificationTemplate: z
						.strictObject({
							subject: z.string().optional(),
							body: z.string().optional(),
						})
						.optional(),
					resetPasswordTemplate: z
						.strictObject({
							subject: z.string().optional(),
							body: z.string().optional(),
						})
						.optional(),
					confirmEmailChangeTemplate: z
						.strictObject({
							subject: z.string().optional(),
							body: z.string().optional(),
						})
						.optional(),
				})
				.optional()
				.describe(
					'Settings of an auth collection. oauth2.providers is a complete list: a provider that is left out is gone. The client secret of one that stays is kept when it is not given.',
				),
		})
		.refine(
			({ collection: _, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'collections.delete': z.strictObject({
		collection: segment.describe(
			'Name or id of the collection, from collections.list.',
		),
	}),
	'collections.truncate': z.strictObject({
		collection: segment.describe(
			'Name or id of the collection, from collections.list.',
		),
	}),
	'collections.import': z.strictObject({
		collections: z
			.array(
				z.looseObject({
					indexes: z
						.array(
							z
								.string()
								.regex(
									/^\s*CREATE\s+(UNIQUE\s+)?INDEX\s[^;]+$/i,
									'Has to be one CREATE INDEX statement without a semicolon',
								),
						)
						.optional(),
				}),
			)
			.min(1)
			.describe('The collections, each with name, type and fields.'),
		deleteMissing: z.boolean().describe('Delete what is not in the list.'),
	}),
	'collections.getTemplates': z.strictObject({}),
	'collections.listProviders': z.strictObject({}),
	'settings.get': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
	}),
	'settings.update': z
		.strictObject({
			meta: z
				.strictObject({
					appName: z.string().optional(),
					appURL: z.string().optional(),
					senderName: z.string().optional(),
					senderAddress: z.string().optional(),
					hideControls: z.boolean().optional(),
					accentColor: z.string().optional(),
				})
				.optional()
				.describe('appURL is the address in the links of emails.'),
			smtp: z
				.strictObject({
					enabled: z.boolean().optional(),
					host: z.string().optional(),
					port: z.number().int().optional(),
					username: z.string().optional(),
					password: z.string().optional(),
					tls: z.boolean().optional(),
					authMethod: z.string().optional(),
					localName: z.string().optional(),
				})
				.optional()
				.describe('The mail server.'),
			s3: z
				.strictObject({
					enabled: z.boolean().optional(),
					bucket: z.string().optional(),
					region: z.string().optional(),
					endpoint: z.string().optional(),
					accessKey: z.string().optional(),
					secret: z.string().optional(),
					forcePathStyle: z.boolean().optional(),
				})
				.optional()
				.describe(
					'Storage of files. Files that are already uploaded do not move, so copy them first or they can not be found.',
				),
			backups: z
				.strictObject({
					cron: z.string().optional(),
					cronMaxKeep: z.number().int().optional(),
					s3: z
						.strictObject({
							enabled: z.boolean().optional(),
							bucket: z.string().optional(),
							region: z.string().optional(),
							endpoint: z.string().optional(),
							accessKey: z.string().optional(),
							secret: z.string().optional(),
							forcePathStyle: z.boolean().optional(),
						})
						.optional(),
				})
				.optional()
				.describe(
					'cron makes backups by itself, and cronMaxKeep says how many stay.',
				),
			logs: z
				.strictObject({
					maxDays: z.number().int().optional(),
					minLevel: z.number().int().optional(),
					logIP: z.boolean().optional(),
					logAuthId: z.boolean().optional(),
					maxDataSize: z.number().int().optional(),
				})
				.optional()
				.describe('maxDays 0 keeps no logs.'),
			batch: z
				.strictObject({
					enabled: z.boolean().optional(),
					maxRequests: z.number().int().optional(),
					timeout: z.number().int().optional(),
					maxBodySize: z.number().int().optional(),
				})
				.optional()
				.describe('timeout is in seconds, maxBodySize in bytes.'),
			rateLimits: z
				.strictObject({
					enabled: z.boolean().optional(),
					rules: z
						.array(
							z.strictObject({
								label: z.string(),
								audience: z.string().optional(),
								duration: z.number().int(),
								maxRequests: z.number().int(),
							}),
						)
						.optional(),
					excludedIPs: z.array(z.string()).optional(),
				})
				.optional()
				.describe('rules is a complete list.'),
			trustedProxy: z
				.strictObject({
					headers: z.array(z.string()).optional(),
					useLeftmostIP: z.boolean().optional(),
				})
				.optional()
				.describe('How the address of a visitor is found.'),
			superuserIPs: z
				.array(z.string())
				.optional()
				.describe(
					'Addresses superusers may come from. A list without the address of this connection shuts it out.',
				),
		})
		.refine(
			(value) => Object.values(value).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'settings.testStorage': z.strictObject({
		filesystem: z
			.enum(['storage', 'backups'])
			.describe('storage for files of records, backups for backups.'),
	}),
	'settings.sendTestEmail': z.strictObject({
		email: z.string().describe('Who gets it.'),
		template: z.enum([
			'verification',
			'password-reset',
			'email-change',
			'otp',
			'login-alert',
		]),
		collection: z
			.string()
			.optional()
			.describe(
				'Auth collection whose template it is, _superusers without it.',
			),
	}),
	'backups.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
	}),
	'backups.create': z.strictObject({
		name: z
			.string()
			.regex(/^[a-z0-9_-]+\.zip$/)
			.optional()
			.describe(
				'File name in lowercase letters, digits, - and _, ending in .zip. The server makes one up without it.',
			),
	}),
	'backups.upload': z.strictObject({
		file: FileInputSchema.describe(
			'A .zip backup of PocketBase, up to 100 MB. Its name has to be new and in lowercase letters, digits, - and _.',
		),
	}),
	'backups.delete': z.strictObject({
		key: segment.describe('File name of the backup, from backups.list.'),
	}),
	'backups.restore': z.strictObject({
		key: segment.describe('File name of the backup, from backups.list.'),
	}),
	'crons.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
	}),
	'crons.run': z.strictObject({
		id: pathName.describe('Id of the job, from crons.list.'),
	}),
	'logs.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Rows on a page, at most 1000. The server gives 30 without it.',
			),
		sort: z
			.string()
			.optional()
			.describe('Fields to sort by, such as -created or level.'),
		filter: z
			.string()
			.optional()
			.describe('What to match, such as level > 0 or data.status >= 400.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
		skipTotal: z
			.boolean()
			.optional()
			.describe(
				'Skip counting. It is faster, and totalItems and totalPages come back as -1.',
			),
	}),
	'logs.clear': z.strictObject({}),
	'logs.get': z.strictObject({
		id: segment.describe('Id of the entry, from logs.list.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
	}),
	'logs.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe('What to match, such as level > 0 or data.status >= 400.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated fields to return, such as id,name or ,expand.client.name. All of them without it. A single record always has its id.',
			),
	}),
	'sql.run': z.strictObject({
		query: z
			.string()
			.max(5000)
			.describe('SQLite statement, at most 5000 characters.'),
	}),
	'server.getHealth': z.strictObject({}),
};

export const pocketbaseEndpointOutputSchemas = {
	'records.list': z.looseObject({
		page: count.nullish(),
		perPage: count.nullish(),
		totalItems: count.nullish(),
		totalPages: count.nullish(),
		items: z.array(recordReply),
	}),
	'records.create': z.looseObject({
		id: id,
		collectionId: id.nullish(),
		collectionName: text.nullish(),
		expand: open.nullish(),
	}),
	'accounts.create': z.looseObject({
		id: id,
		collectionId: id.nullish(),
		collectionName: text.nullish(),
		expand: open.nullish(),
	}),
	'records.get': z.looseObject({
		id: id,
		collectionId: id.nullish(),
		collectionName: text.nullish(),
		expand: open.nullish(),
	}),
	'records.update': z.looseObject({
		id: id,
		collectionId: id.nullish(),
		collectionName: text.nullish(),
		expand: open.nullish(),
	}),
	'records.updateFiles': z.looseObject({
		id: id,
		collectionId: id.nullish(),
		collectionName: text.nullish(),
		expand: open.nullish(),
	}),
	'accounts.update': z.looseObject({
		id: id,
		collectionId: id.nullish(),
		collectionName: text.nullish(),
		expand: open.nullish(),
	}),
	'records.delete': z.null(),
	'records.batch': z
		.array(z.looseObject({ status: count.nullish(), body: map.nullish() }))
		.min(1),
	'files.download': FileOutputSchema,
	'accounts.getSignInMethods': z.looseObject({
		password: z.looseObject({
			enabled: flag.nullish(),
			identityFields: z.array(text).nullish(),
		}),
		oauth2: z
			.looseObject({
				enabled: flag.nullish(),
				providers: z
					.array(
						z.looseObject({
							name: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		mfa: z
			.looseObject({ enabled: flag.nullish(), duration: count.nullish() })
			.nullish(),
		otp: z
			.looseObject({ enabled: flag.nullish(), duration: count.nullish() })
			.nullish(),
	}),
	'accounts.createToken': z.looseObject({ token: text, record: recordReply }),
	'accounts.sendPasswordReset': z.null(),
	'accounts.sendVerification': z.null(),
	'accounts.sendCode': z.looseObject({ otpId: id }),
	'collections.list': z.looseObject({
		page: count.nullish(),
		perPage: count.nullish(),
		totalItems: count.nullish(),
		totalPages: count.nullish(),
		items: z.array(collectionReply),
	}),
	'collections.create': z.looseObject({
		id: id,
		name: text.nullish(),
		type: text.nullish(),
		system: flag.nullish(),
		listRule: text.nullish(),
		viewRule: text.nullish(),
		createRule: text.nullish(),
		updateRule: text.nullish(),
		deleteRule: text.nullish(),
		authRule: text.nullish(),
		manageRule: text.nullish(),
		fields: z.array(fieldReply).nullish(),
		viewQuery: text.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		indexes: z.array(text).nullish(),
	}),
	'collections.createView': z.looseObject({
		id: id,
		name: text.nullish(),
		type: text.nullish(),
		system: flag.nullish(),
		listRule: text.nullish(),
		viewRule: text.nullish(),
		createRule: text.nullish(),
		updateRule: text.nullish(),
		deleteRule: text.nullish(),
		authRule: text.nullish(),
		manageRule: text.nullish(),
		fields: z.array(fieldReply).nullish(),
		viewQuery: text.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		indexes: z.array(text).nullish(),
	}),
	'collections.get': z.looseObject({
		id: id,
		name: text.nullish(),
		type: text.nullish(),
		system: flag.nullish(),
		listRule: text.nullish(),
		viewRule: text.nullish(),
		createRule: text.nullish(),
		updateRule: text.nullish(),
		deleteRule: text.nullish(),
		authRule: text.nullish(),
		manageRule: text.nullish(),
		fields: z.array(fieldReply).nullish(),
		viewQuery: text.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		indexes: z.array(text).nullish(),
	}),
	'collections.update': z.looseObject({
		id: id,
		name: text.nullish(),
		type: text.nullish(),
		system: flag.nullish(),
		listRule: text.nullish(),
		viewRule: text.nullish(),
		createRule: text.nullish(),
		updateRule: text.nullish(),
		deleteRule: text.nullish(),
		authRule: text.nullish(),
		manageRule: text.nullish(),
		fields: z.array(fieldReply).nullish(),
		viewQuery: text.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		indexes: z.array(text).nullish(),
	}),
	'collections.delete': z.null(),
	'collections.truncate': z.null(),
	'collections.import': z.null(),
	'collections.getTemplates': z.looseObject({
		base: templateReply,
		auth: templateReply,
		view: templateReply,
	}),
	'collections.listProviders': z.array(
		z.looseObject({ name: text.nullish(), displayName: text.nullish() }),
	),
	'settings.get': z.looseObject({
		meta: map.nullish(),
		smtp: map.nullish(),
		s3: map.nullish(),
		backups: map.nullish(),
		logs: map.nullish(),
		batch: map.nullish(),
		rateLimits: map.nullish(),
		trustedProxy: map.nullish(),
		superuserIPs: z.array(text).nullish(),
	}),
	'settings.update': z.looseObject({
		meta: map,
		smtp: map.nullish(),
		s3: map.nullish(),
		backups: map.nullish(),
		logs: map.nullish(),
		batch: map.nullish(),
		rateLimits: map.nullish(),
		trustedProxy: map.nullish(),
		superuserIPs: z.array(text).nullish(),
	}),
	'settings.testStorage': z.null(),
	'settings.sendTestEmail': z.null(),
	'backups.list': z.array(
		z.looseObject({
			key: text.nullish(),
			modified: text.nullish(),
			size: count.nullish(),
		}),
	),
	'backups.create': z.null(),
	'backups.upload': z.null(),
	'backups.delete': z.null(),
	'backups.restore': z.null(),
	'crons.list': z.array(
		z.looseObject({ id: id.nullish(), expression: text.nullish() }),
	),
	'crons.run': z.null(),
	'logs.list': z.looseObject({
		page: count.nullish(),
		perPage: count.nullish(),
		totalItems: count.nullish(),
		totalPages: count.nullish(),
		items: z.array(logReply),
	}),
	'logs.clear': z.null(),
	'logs.get': z.looseObject({
		id: id,
		created: text.nullish(),
		message: text.nullish(),
		level: count.nullish(),
		data: map.nullish(),
	}),
	'logs.count': z.array(
		z.looseObject({ date: text.nullish(), total: count.nullish() }),
	),
	'sql.run': z.looseObject({
		execTime: count.nullish(),
		affectedRows: count.nullish(),
		columns: z.array(
			z.looseObject({
				name: text.nullish(),
				type: text.nullish(),
				nullable: flag.nullish(),
			}),
		),
		rows: z.array(z.array(text.nullable())),
	}),
	'server.getHealth': z.looseObject({
		code: count,
		message: text.nullish(),
		data: map.nullish(),
	}),
};
