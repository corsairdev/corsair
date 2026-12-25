import { FileInputSchema } from 'corsair/http'; // https://docs.strapi.io/cms/api/rest
import { z } from 'zod';

// Schemas follow the published JSON models. Open properties hold vendor extensions and customer-defined maps.
const pathId = z.union([
	z
		.string()
		.min(1)
		.refine((v) => !/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(v)),
	z.number().int(),
]);
const identifier = z.union([z.string(), z.number()]);
export const strapiEndpointInputSchemas = {
	'collections.list': z.lazy(() =>
		z.strictObject({
			contentType: z
				.string()
				.regex(/^[a-zA-Z0-9_-]+$/)
				.refine(
					(v) =>
						![
							'upload',
							'users',
							'auth',
							'admin',
							'connect',
							'content-manager',
							'content-type-builder',
							'api-tokens',
							'transfer',
							'users-permissions',
						].includes(v.toLowerCase()),
				),
			locale: z.string().min(1).optional(),
			status: z.enum(['draft', 'published']).optional(),
			fields: z.array(z.string()).optional(),
			populate: z
				.union([
					z.string(),
					z.array(z.string()),
					z.record(z.string(), z.json()),
				])
				.optional(),
			sort: z.union([z.string(), z.array(z.string())]).optional(),
			filters: z.record(z.string(), z.json()).optional(),
			pagination: z
				.union([
					z.strictObject({
						page: z.number().int().positive().optional(),
						pageSize: z.number().int().positive().optional(),
						withCount: z.boolean().optional(),
					}),
					z.strictObject({
						start: z.number().int().nonnegative().optional(),
						limit: z.number().int().positive().optional(),
						withCount: z.boolean().optional(),
					}),
				])
				.optional(),
		}),
	),
	'collections.get': z.lazy(() =>
		z.strictObject({
			contentType: z
				.string()
				.regex(/^[a-zA-Z0-9_-]+$/)
				.refine(
					(v) =>
						![
							'upload',
							'users',
							'auth',
							'admin',
							'connect',
							'content-manager',
							'content-type-builder',
							'api-tokens',
							'transfer',
							'users-permissions',
						].includes(v.toLowerCase()),
				),
			documentId: pathId,
			locale: z.string().min(1).optional(),
			status: z.enum(['draft', 'published']).optional(),
			fields: z.array(z.string()).optional(),
			populate: z
				.union([
					z.string(),
					z.array(z.string()),
					z.record(z.string(), z.json()),
				])
				.optional(),
		}),
	),
	'collections.delete': z.lazy(() =>
		z.strictObject({
			contentType: z
				.string()
				.regex(/^[a-zA-Z0-9_-]+$/)
				.refine(
					(v) =>
						![
							'upload',
							'users',
							'auth',
							'admin',
							'connect',
							'content-manager',
							'content-type-builder',
							'api-tokens',
							'transfer',
							'users-permissions',
						].includes(v.toLowerCase()),
				),
			documentId: pathId,
			locale: z.string().min(1).optional(),
		}),
	),
	'collections.create': z.lazy(() =>
		z.strictObject({
			contentType: z
				.string()
				.regex(/^[a-zA-Z0-9_-]+$/)
				.refine(
					(v) =>
						![
							'upload',
							'users',
							'auth',
							'admin',
							'connect',
							'content-manager',
							'content-type-builder',
							'api-tokens',
							'transfer',
							'users-permissions',
						].includes(v.toLowerCase()),
				),
			locale: z.string().min(1).optional(),
			status: z.enum(['draft', 'published']).optional(),
			fields: z.array(z.string()).optional(),
			populate: z
				.union([
					z.string(),
					z.array(z.string()),
					z.record(z.string(), z.json()),
				])
				.optional(),
			body: z.strictObject({ data: z.record(z.string(), z.json()) }),
		}),
	),
	'collections.update': z.lazy(() =>
		z.strictObject({
			contentType: z
				.string()
				.regex(/^[a-zA-Z0-9_-]+$/)
				.refine(
					(v) =>
						![
							'upload',
							'users',
							'auth',
							'admin',
							'connect',
							'content-manager',
							'content-type-builder',
							'api-tokens',
							'transfer',
							'users-permissions',
						].includes(v.toLowerCase()),
				),
			documentId: pathId,
			locale: z.string().min(1).optional(),
			status: z.enum(['draft', 'published']).optional(),
			fields: z.array(z.string()).optional(),
			populate: z
				.union([
					z.string(),
					z.array(z.string()),
					z.record(z.string(), z.json()),
				])
				.optional(),
			body: z.strictObject({ data: z.record(z.string(), z.json()) }),
		}),
	),
	'singles.get': z.lazy(() =>
		z.strictObject({
			contentType: z
				.string()
				.regex(/^[a-zA-Z0-9_-]+$/)
				.refine(
					(v) =>
						![
							'upload',
							'users',
							'auth',
							'admin',
							'connect',
							'content-manager',
							'content-type-builder',
							'api-tokens',
							'transfer',
							'users-permissions',
						].includes(v.toLowerCase()),
				),
			locale: z.string().min(1).optional(),
			status: z.enum(['draft', 'published']).optional(),
			fields: z.array(z.string()).optional(),
			populate: z
				.union([
					z.string(),
					z.array(z.string()),
					z.record(z.string(), z.json()),
				])
				.optional(),
		}),
	),
	'singles.delete': z.lazy(() =>
		z.strictObject({
			contentType: z
				.string()
				.regex(/^[a-zA-Z0-9_-]+$/)
				.refine(
					(v) =>
						![
							'upload',
							'users',
							'auth',
							'admin',
							'connect',
							'content-manager',
							'content-type-builder',
							'api-tokens',
							'transfer',
							'users-permissions',
						].includes(v.toLowerCase()),
				),
			locale: z.string().min(1).optional(),
		}),
	),
	'singles.upsert': z.lazy(() =>
		z.strictObject({
			contentType: z
				.string()
				.regex(/^[a-zA-Z0-9_-]+$/)
				.refine(
					(v) =>
						![
							'upload',
							'users',
							'auth',
							'admin',
							'connect',
							'content-manager',
							'content-type-builder',
							'api-tokens',
							'transfer',
							'users-permissions',
						].includes(v.toLowerCase()),
				),
			locale: z.string().min(1).optional(),
			status: z.enum(['draft', 'published']).optional(),
			fields: z.array(z.string()).optional(),
			populate: z
				.union([
					z.string(),
					z.array(z.string()),
					z.record(z.string(), z.json()),
				])
				.optional(),
			body: z.strictObject({ data: z.record(z.string(), z.json()) }),
		}),
	),
	'media.list': z.lazy(() =>
		z.strictObject({
			fields: z.array(z.string()).optional(),
			populate: z
				.union([
					z.string(),
					z.array(z.string()),
					z.record(z.string(), z.json()),
				])
				.optional(),
			sort: z.union([z.string(), z.array(z.string())]).optional(),
			filters: z.record(z.string(), z.json()).optional(),
		}),
	),
	'media.listPage': z.lazy(() =>
		z.strictObject({
			sort: z.union([z.string(), z.array(z.string())]).optional(),
			filters: z.record(z.string(), z.json()).optional(),
			pagination: z
				.union([
					z.strictObject({
						page: z.number().int().positive().optional(),
						pageSize: z.number().int().positive().optional(),
						withCount: z.boolean().optional(),
					}),
					z.strictObject({
						start: z.number().int().nonnegative().optional(),
						limit: z.number().int().positive().optional(),
						withCount: z.boolean().optional(),
					}),
				])
				.optional(),
			fields: z.array(z.string()).optional(),
			populate: z
				.union([
					z.string(),
					z.array(z.string()),
					z.record(z.string(), z.json()),
				])
				.optional(),
		}),
	),
	'media.get': z.lazy(() => z.strictObject({ id: pathId })),
	'folders.listPage': z.lazy(() =>
		z.strictObject({
			sort: z.union([z.string(), z.array(z.string())]).optional(),
			filters: z.record(z.string(), z.json()).optional(),
			pagination: z
				.union([
					z.strictObject({
						page: z.number().int().positive().optional(),
						pageSize: z.number().int().positive().optional(),
						withCount: z.boolean().optional(),
					}),
					z.strictObject({
						start: z.number().int().nonnegative().optional(),
						limit: z.number().int().positive().optional(),
						withCount: z.boolean().optional(),
					}),
				])
				.optional(),
		}),
	),
	'folders.get': z.lazy(() => z.strictObject({ id: pathId })),
	'media.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'media.updateInfo': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				fileInfo: z.strictObject({
					name: z.string().min(1).optional(),
					alternativeText: z.string().optional(),
					caption: z.string().optional(),
				}),
			}),
		}),
	),
	'media.upload': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				file: FileInputSchema,
				folder: z.number().int().positive().nullish(),
				fileInfo: z
					.strictObject({
						name: z.string().min(1).optional(),
						alternativeText: z.string().nullish(),
						caption: z.string().nullish(),
					})
					.optional(),
			}),
		}),
	),
	'media.replace': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				file: FileInputSchema,
				fileInfo: z
					.strictObject({
						name: z.string().min(1).optional(),
						alternativeText: z.string().nullish(),
						caption: z.string().nullish(),
					})
					.optional(),
			}),
		}),
	),
	'contentTypes.list': z.lazy(() =>
		z.strictObject({
			kind: z.enum(['collectionType', 'singleType']).optional(),
		}),
	),
	'contentTypes.get': z.lazy(() => z.strictObject({ uid: pathId })),
	'components.list': z.lazy(() => z.strictObject({})),
	'components.get': z.lazy(() => z.strictObject({ uid: pathId })),
	'collections.createDraft': z.lazy(() =>
		z.strictObject({
			contentType: z
				.string()
				.regex(/^[a-zA-Z0-9_-]+$/)
				.refine(
					(v) =>
						![
							'upload',
							'users',
							'auth',
							'admin',
							'connect',
							'content-manager',
							'content-type-builder',
							'api-tokens',
							'transfer',
							'users-permissions',
						].includes(v.toLowerCase()),
				),
			locale: z.string().min(1).optional(),

			fields: z.array(z.string()).optional(),
			populate: z
				.union([
					z.string(),
					z.array(z.string()),
					z.record(z.string(), z.json()),
				])
				.optional(),
			body: z.strictObject({ data: z.record(z.string(), z.json()) }),
		}),
	),
	'collections.saveDraft': z.lazy(() =>
		z.strictObject({
			contentType: z
				.string()
				.regex(/^[a-zA-Z0-9_-]+$/)
				.refine(
					(v) =>
						![
							'upload',
							'users',
							'auth',
							'admin',
							'connect',
							'content-manager',
							'content-type-builder',
							'api-tokens',
							'transfer',
							'users-permissions',
						].includes(v.toLowerCase()),
				),
			documentId: pathId,
			locale: z.string().min(1).optional(),

			fields: z.array(z.string()).optional(),
			populate: z
				.union([
					z.string(),
					z.array(z.string()),
					z.record(z.string(), z.json()),
				])
				.optional(),
			body: z.strictObject({ data: z.record(z.string(), z.json()) }),
		}),
	),
};
export const strapiEndpointOutputSchemas = {
	'collections.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					documentId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					publishedAt: z.string().nullish(),
					locale: z.string().nullish(),
				}),
			),
			meta: z.looseObject({
				pagination: z.looseObject({
					page: z.number().optional(),
					pageSize: z.number().optional(),
					total: z.number().optional(),
					pageCount: z.number().optional(),
					start: z.number().optional(),
					limit: z.number().optional(),
				}),
			}),
		}),
	),
	'collections.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					documentId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					publishedAt: z.string().nullish(),
					locale: z.string().nullish(),
				})
				.nullable(),
			meta: z.looseObject({}).optional(),
		}),
	),
	'collections.delete': z.lazy(() => z.null()),
	'collections.create': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					documentId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					publishedAt: z.string().nullish(),
					locale: z.string().nullish(),
				})
				.nullable(),
			meta: z.looseObject({}).optional(),
		}),
	),
	'collections.update': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					documentId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					publishedAt: z.string().nullish(),
					locale: z.string().nullish(),
				})
				.nullable(),
			meta: z.looseObject({}).optional(),
		}),
	),
	'singles.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					documentId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					publishedAt: z.string().nullish(),
					locale: z.string().nullish(),
				})
				.nullable(),
			meta: z.looseObject({}).optional(),
		}),
	),
	'singles.delete': z.lazy(() => z.null()),
	'singles.upsert': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					documentId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					publishedAt: z.string().nullish(),
					locale: z.string().nullish(),
				})
				.nullable(),
			meta: z.looseObject({}).optional(),
		}),
	),
	'media.list': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				documentId: z.string().nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				mime: z.string().nullish(),
				size: z.number().nullish(),
				alternativeText: z.string().nullish(),
				caption: z.string().nullish(),
			}),
		),
	),
	'media.listPage': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					documentId: z.string().nullish(),
					name: z.string().nullish(),
					url: z.string().nullish(),
					mime: z.string().nullish(),
					size: z.number().nullish(),
					alternativeText: z.string().nullish(),
					caption: z.string().nullish(),
				}),
			),
			meta: z.looseObject({
				pagination: z.looseObject({
					page: z.number().optional(),
					pageSize: z.number().optional(),
					total: z.number().optional(),
					pageCount: z.number().optional(),
					start: z.number().optional(),
					limit: z.number().optional(),
				}),
			}),
		}),
	),
	'media.get': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			documentId: z.string().nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			mime: z.string().nullish(),
			size: z.number().nullish(),
			alternativeText: z.string().nullish(),
			caption: z.string().nullish(),
		}),
	),
	'folders.listPage': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					path: z.string().nullish(),
				}),
			),
			meta: z.looseObject({
				pagination: z.looseObject({
					page: z.number().optional(),
					pageSize: z.number().optional(),
					total: z.number().optional(),
					pageCount: z.number().optional(),
					start: z.number().optional(),
					limit: z.number().optional(),
				}),
			}),
		}),
	),
	'folders.get': z.lazy(() =>
		z.object({
			data: z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				path: z.string().nullish(),
			}),
		}),
	),
	'media.delete': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			documentId: z.string().nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			mime: z.string().nullish(),
			size: z.number().nullish(),
			alternativeText: z.string().nullish(),
			caption: z.string().nullish(),
		}),
	),
	'media.updateInfo': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			documentId: z.string().nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			mime: z.string().nullish(),
			size: z.number().nullish(),
			alternativeText: z.string().nullish(),
			caption: z.string().nullish(),
		}),
	),
	'media.upload': z.lazy(() =>
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				documentId: z.string().nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				mime: z.string().nullish(),
				size: z.number().nullish(),
				alternativeText: z.string().nullish(),
				caption: z.string().nullish(),
			}),
		),
	),
	'media.replace': z.lazy(() =>
		z.looseObject({
			id: identifier.nullish(),
			documentId: z.string().nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			mime: z.string().nullish(),
			size: z.number().nullish(),
			alternativeText: z.string().nullish(),
			caption: z.string().nullish(),
		}),
	),
	'contentTypes.list': z.lazy(() =>
		z.object({
			data: z.array(
				z.looseObject({
					uid: z.string(),
					schema: z.looseObject({
						displayName: z.string().optional(),
						attributes: z.record(
							z.string(),
							z.looseObject({ type: z.string() }),
						),
						pluralName: z.string().optional(),
						singularName: z.string().optional(),
						draftAndPublish: z.boolean().optional(),
					}),
				}),
			),
		}),
	),
	'contentTypes.get': z.lazy(() =>
		z.object({
			data: z.looseObject({
				uid: z.string(),
				schema: z.looseObject({
					displayName: z.string().optional(),
					attributes: z.record(z.string(), z.looseObject({ type: z.string() })),
					pluralName: z.string().optional(),
					singularName: z.string().optional(),
					draftAndPublish: z.boolean().optional(),
				}),
			}),
		}),
	),
	'components.list': z.lazy(() =>
		z.object({
			data: z.array(
				z.looseObject({
					uid: z.string(),
					schema: z.looseObject({
						displayName: z.string().optional(),
						attributes: z.record(
							z.string(),
							z.looseObject({ type: z.string() }),
						),
						pluralName: z.string().optional(),
						singularName: z.string().optional(),
						draftAndPublish: z.boolean().optional(),
					}),
				}),
			),
		}),
	),
	'components.get': z.lazy(() =>
		z.object({
			data: z.looseObject({
				uid: z.string(),
				schema: z.looseObject({
					displayName: z.string().optional(),
					attributes: z.record(z.string(), z.looseObject({ type: z.string() })),
					pluralName: z.string().optional(),
					singularName: z.string().optional(),
					draftAndPublish: z.boolean().optional(),
				}),
			}),
		}),
	),
	'collections.createDraft': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					documentId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					publishedAt: z.string().nullish(),
					locale: z.string().nullish(),
				})
				.nullable(),
			meta: z.looseObject({}).optional(),
			publicationWarning: z.string().optional(),
		}),
	),
	'collections.saveDraft': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					id: identifier.nullish(),
					documentId: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					publishedAt: z.string().nullish(),
					locale: z.string().nullish(),
				})
				.nullable(),
			meta: z.looseObject({}).optional(),
			publicationWarning: z.string().optional(),
		}),
	),
};
