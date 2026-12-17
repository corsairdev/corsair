import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { Document360Context } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		Document360Context,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Document360 input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Document360 response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const operations = {
	'teams.getAllTeamAccounts': operation(
		'Gets all team accounts',
		'read',
		z.strictObject({
			query: z
				.strictObject({ skip: z.int().optional(), take: z.int().optional() })
				.optional(),
		}),
		z.looseObject({
			result: z
				.array(
					z.looseObject({
						user_id: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						email_id: z.string().nullish(),
						profile_logo_url: z.string().nullish(),
						portal_role: z.string().nullish(),
						last_login_at: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `/v2/Teams`, query: a.query, repeat: true }),
	),
	'aPIReferences.getApiReferenceLogs': operation(
		'Gets all API reference logs',
		'read',
		z.strictObject({
			apiReferenceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					resultsPerPage: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							logs_id: z.string().nullish(),
							user_name: z.string().nullish(),
							user_id: z.string().nullish(),
							title: z.string().nullish(),
							modified_at: z.string().nullish(),
							error_count: z.int().nullish(),
							alerts_count: z.int().nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/APIReferences/${encodeURIComponent(String(a['apiReferenceId']))}/Logs`,
			query: a.query,
			repeat: true,
		}),
	),
	'aPIReferences.getApiReferenceErrorAndWarningLogs': operation(
		'Gets errors and alerts of a log',
		'read',
		z.strictObject({
			apiReferenceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			logId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			api_reference_errors: z
				.array(
					z.looseObject({
						message: z.string().nullish(),
						pointer: z.string().nullish(),
					}),
				)
				.nullish(),
			api_reference_alerts: z
				.array(
					z.looseObject({
						message: z.string().nullish(),
						pointer: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/APIReferences/${encodeURIComponent(String(a['apiReferenceId']))}/Logs/${encodeURIComponent(String(a['logId']))}`,
		}),
	),
	'aPIReferences.getJobStatus': operation(
		'Get the status of a background import or resync.',
		'read',
		z.strictObject({
			backgroundTaskId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						categories_created: z.int().nullish(),
						articles_created: z.int().nullish(),
						api_reference_id: z.string().nullish(),
						errors: z
							.array(
								z.looseObject({
									message: z.string().nullish(),
									pointer: z.string().nullish(),
								}),
							)
							.nullish(),
						alerts: z
							.array(
								z.looseObject({
									message: z.string().nullish(),
									pointer: z.string().nullish(),
								}),
							)
							.nullish(),
						deleted_endpoints: z
							.array(
								z.looseObject({
									method: z.string().nullish(),
									path: z.string().nullish(),
									article_id: z.string().nullish(),
									title: z.string().nullish(),
								}),
							)
							.nullish(),
						background_task_id: z.string().nullish(),
						is_processing: z.boolean().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/APIReferences/jobs/${encodeURIComponent(String(a['backgroundTaskId']))}`,
		}),
	),
	'aPIReferences.addApiDocumentation': operation(
		'Imports the API reference spec file',
		'destructive',
		z
			.strictObject({
				body: z.looseObject({
					ProjectVersionId: z.string().min(1),
					UserId: z.string().min(1),
					ForceImport: z.boolean(),
					Url: z.string().min(1).optional(),
					File: z.string().min(1).optional(),
				}),
			})
			.refine((a) => Boolean(a.body.File || a.body.Url)),
		z.looseObject({
			data: z
				.looseObject({
					categories_created: z.int().nullish(),
					articles_created: z.int().nullish(),
					api_reference_id: z.string().nullish(),
					errors: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								pointer: z.string().nullish(),
							}),
						)
						.nullish(),
					alerts: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								pointer: z.string().nullish(),
							}),
						)
						.nullish(),
					deleted_endpoints: z
						.array(
							z.looseObject({
								method: z.string().nullish(),
								path: z.string().nullish(),
								article_id: z.string().nullish(),
								title: z.string().nullish(),
							}),
						)
						.nullish(),
					background_task_id: z.string().nullish(),
					is_processing: z.boolean().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/APIReferences`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'aPIReferences.resyncApiDocumentation': operation(
		'Resyncs the API reference spec file',
		'destructive',
		z
			.strictObject({
				body: z.looseObject({
					ApiReferenceId: z.string().min(1),
					ProjectVersionId: z.string().min(1),
					UserId: z.string().min(1),
					ForceImport: z.boolean(),
					Url: z.string().min(1).optional(),
					File: z.string().min(1).optional(),
				}),
			})
			.refine((a) => Boolean(a.body.File || a.body.Url)),
		z.looseObject({
			data: z
				.looseObject({
					errors: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								pointer: z.string().nullish(),
							}),
						)
						.nullish(),
					alerts: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								pointer: z.string().nullish(),
							}),
						)
						.nullish(),
					categories_created: z.int().nullish(),
					articles_created: z.int().nullish(),
					deleted_endpoints: z
						.array(
							z.looseObject({
								method: z.string().nullish(),
								path: z.string().nullish(),
								article_id: z.string().nullish(),
								title: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/APIReferences`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'aPIReferences.deleteApiReference': operation(
		'Deletes an API reference',
		'destructive',
		z.strictObject({
			query: z.strictObject({
				projectVersionId: z.string().min(1),
				apiReferenceId: z.string().min(1),
			}),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						api_reference_id: z.string().nullish(),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/APIReferences`,
			query: a.query,
			repeat: true,
		}),
	),
	'aPIReferences.importApiDocumentationAsync': operation(
		'Imports an API reference in the background.',
		'destructive',
		z
			.strictObject({
				body: z.looseObject({
					ProjectVersionId: z.string().min(1),
					UserId: z.string().min(1),
					ForceImport: z.boolean(),
					Url: z.string().min(1).optional(),
					File: z.string().min(1).optional(),
				}),
			})
			.refine((a) => Boolean(a.body.File || a.body.Url)),
		z.looseObject({
			data: z
				.looseObject({
					categories_created: z.int().nullish(),
					articles_created: z.int().nullish(),
					api_reference_id: z.string().nullish(),
					errors: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								pointer: z.string().nullish(),
							}),
						)
						.nullish(),
					alerts: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								pointer: z.string().nullish(),
							}),
						)
						.nullish(),
					deleted_endpoints: z
						.array(
							z.looseObject({
								method: z.string().nullish(),
								path: z.string().nullish(),
								article_id: z.string().nullish(),
								title: z.string().nullish(),
							}),
						)
						.nullish(),
					background_task_id: z.string().nullish(),
					is_processing: z.boolean().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/APIReferences/jobs`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'aPIReferences.resyncApiDocumentationAsync': operation(
		'Resyncs an API reference in the background.',
		'destructive',
		z
			.strictObject({
				body: z.looseObject({
					ApiReferenceId: z.string().min(1),
					ProjectVersionId: z.string().min(1),
					UserId: z.string().min(1),
					ForceImport: z.boolean(),
					Url: z.string().min(1).optional(),
					File: z.string().min(1).optional(),
				}),
			})
			.refine((a) => Boolean(a.body.File || a.body.Url)),
		z.looseObject({
			data: z
				.looseObject({
					categories_created: z.int().nullish(),
					articles_created: z.int().nullish(),
					api_reference_id: z.string().nullish(),
					errors: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								pointer: z.string().nullish(),
							}),
						)
						.nullish(),
					alerts: z
						.array(
							z.looseObject({
								message: z.string().nullish(),
								pointer: z.string().nullish(),
							}),
						)
						.nullish(),
					deleted_endpoints: z
						.array(
							z.looseObject({
								method: z.string().nullish(),
								path: z.string().nullish(),
								article_id: z.string().nullish(),
								title: z.string().nullish(),
							}),
						)
						.nullish(),
					background_task_id: z.string().nullish(),
					is_processing: z.boolean().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/APIReferences/jobs`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'aPIReferences.publishArticles': operation(
		'Publishes an API reference',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				api_reference_id: z.string().min(1),
				project_version_id: z.string().min(1),
				user_id: z.string().min(1),
			}),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/APIReferences/publish`,
			body: a.body,
		}),
	),
	'articles.getByUrl': operation(
		'Gets an article by URL',
		'read',
		z.strictObject({
			query: z.strictObject({
				url: z.string().min(1),
				redirectionMode: z
					.enum(['none', 'redirectOnly', 'redirectWithContent'])
					.optional(),
				isForDisplay: z.boolean().optional(),
				isPublished: z.boolean().optional(),
				appendSASToken: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
						content: z.string().nullish(),
						html_content: z.string().nullish(),
						category_id: z.string().nullish(),
						project_version_id: z.string().nullish(),
						version_number: z.int().nullish(),
						public_version: z.int().nullish(),
						latest_version: z.int().nullish(),
						enable_rtl: z.boolean().nullish(),
						hidden: z.boolean().nullish(),
						status: z.union([z.string(), z.number()]).nullish(),
						order: z.int().nullish(),
						created_by: z.string().nullish(),
						authors: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									first_name: z.string().nullish(),
									last_name: z.string().nullish(),
									email_id: z.string().nullish(),
									profile_logo_url: z.string().nullish(),
								}),
							)
							.nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						slug: z.string().nullish(),
						is_fall_back_content: z.boolean().nullish(),
						stale_status: z
							.looseObject({
								article_stale_status: z
									.union([z.string(), z.number()])
									.nullish(),
								stale_reason: z.string().nullish(),
								expired_at: z.string().nullish(),
								is_from_document_settings: z.boolean().nullish(),
								expire_days: z.int().nullish(),
							})
							.nullish(),
						description: z.string().nullish(),
						category_type: z.union([z.string(), z.number()]).nullish(),
						content_type: z.union([z.string(), z.number()]).nullish(),
						is_shared_article: z.boolean().nullish(),
						translation_option: z.union([z.string(), z.number()]).nullish(),
						url: z.string().nullish(),
						current_workflow_status_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						available_languages: z
							.array(
								z.looseObject({
									lang_code: z.string().nullish(),
									url: z.string().nullish(),
									translation_status: z.json().nullish(),
								}),
							)
							.nullish(),
						settings: z
							.looseObject({
								seo_title: z.string().nullish(),
								description: z.string().nullish(),
								exclude_from_external_search: z.boolean().nullish(),
							})
							.nullish(),
						security_visibility: z.union([z.string(), z.number()]).nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									field_id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.json().nullish(),
									value: z.json().nullish(),
									options: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						custom_fields_data: z.json().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Articles`,
			query: a.query,
			repeat: true,
		}),
	),
	'articles.createArticle': operation(
		'Adds an article to an existing category',
		'write',
		z.strictObject({
			body: z.looseObject({
				title: z.string().min(1),
				content: z.string().min(1).optional(),
				category_id: z.string().min(1).optional(),
				project_version_id: z.string().min(1),
				order: z.int().optional(),
				user_id: z.string().min(1),
				content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					public_version: z.int().nullish(),
					latest_version: z.int().nullish(),
					language_code: z.string().nullish(),
					hidden: z.boolean().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					order: z.int().nullish(),
					slug: z.string().nullish(),
					content_type: z.union([z.string(), z.number()]).nullish(),
					translation_option: z.union([z.string(), z.number()]).nullish(),
					is_shared_article: z.boolean().nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					current_workflow_status_id: z.string().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `/v2/Articles`, body: a.body }),
	),
	'articles.getArticle': operation(
		'Gets an article',
		'read',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					isForDisplay: z.boolean().optional(),
					isPublished: z.boolean().optional(),
					appendSASToken: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
						content: z.string().nullish(),
						html_content: z.string().nullish(),
						category_id: z.string().nullish(),
						project_version_id: z.string().nullish(),
						version_number: z.int().nullish(),
						public_version: z.int().nullish(),
						latest_version: z.int().nullish(),
						enable_rtl: z.boolean().nullish(),
						hidden: z.boolean().nullish(),
						status: z.union([z.string(), z.number()]).nullish(),
						version_type: z.union([z.string(), z.number()]).nullish(),
						order: z.int().nullish(),
						created_by: z.string().nullish(),
						authors: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									first_name: z.string().nullish(),
									last_name: z.string().nullish(),
									user_description: z.string().nullish(),
									unique_user_name: z.string().nullish(),
									email_id: z.string().nullish(),
									profile_logo_url: z.string().nullish(),
									profile_logo_cdn_url: z.string().nullish(),
									is_enterprise_user: z.boolean().nullish(),
								}),
							)
							.nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						slug: z.string().nullish(),
						is_fall_back_content: z.boolean().nullish(),
						description: z.string().nullish(),
						stale_status: z
							.looseObject({
								article_stale_status: z
									.union([z.string(), z.number()])
									.nullish(),
								stale_reason: z.string().nullish(),
								expired_at: z.string().nullish(),
								is_from_document_settings: z.boolean().nullish(),
								expire_days: z.int().nullish(),
							})
							.nullish(),
						category_type: z.union([z.string(), z.number()]).nullish(),
						content_type: z.union([z.string(), z.number()]).nullish(),
						is_shared_article: z.boolean().nullish(),
						translation_option: z.union([z.string(), z.number()]).nullish(),
						url: z.string().nullish(),
						current_workflow_status_id: z.string().nullish(),
						workflow_id: z.string().nullish(),
						available_languages: z
							.array(
								z.looseObject({
									lang_code: z.string().nullish(),
									url: z.string().nullish(),
									translation_status: z.json().nullish(),
								}),
							)
							.nullish(),
						security_visibility: z.union([z.string(), z.number()]).nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									field_id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.json().nullish(),
									value: z.json().nullish(),
									options: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						custom_fields_data: z.json().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'articles.updateArticle': operation(
		'Updates an article with the ID',
		'write',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1).optional(),
				content: z.string().min(1).optional(),
				html_content: z.string().min(1).optional(),
				category_id: z.string().min(1).optional(),
				hidden: z.boolean().optional(),
				version_number: z.int().optional(),
				translation_option: z.string().min(1).optional(),
				source: z.string().min(1).optional(),
				order: z.int().optional(),
				content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					public_version: z.int().nullish(),
					latest_version: z.int().nullish(),
					language_code: z.string().nullish(),
					hidden: z.boolean().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					order: z.int().nullish(),
					slug: z.string().nullish(),
					content_type: z.union([z.string(), z.number()]).nullish(),
					translation_option: z.union([z.string(), z.number()]).nullish(),
					is_shared_article: z.boolean().nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					current_workflow_status_id: z.string().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}`,
			body: a.body,
		}),
	),
	'articles.getArticleSettingsWithLangCode': operation(
		'Gets settings for the article',
		'read',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						slug: z.string().nullish(),
						seo_title: z.string().nullish(),
						description: z.string().nullish(),
						allow_comments: z.boolean().nullish(),
						show_table_of_contents: z.boolean().nullish(),
						show_published_version_log: z.boolean().nullish(),
						project_show_published_version_log: z.boolean().nullish(),
						effective_show_published_version_log: z.boolean().nullish(),
						featured_image_url: z.string().nullish(),
						tags: z.array(z.string()).nullish(),
						status_indicator: z.union([z.string(), z.number()]).nullish(),
						status_indicator_expiry_date: z.string().nullish(),
						exclude_from_search: z.boolean().nullish(),
						exclude_from_ai_search: z.boolean().nullish(),
						exclude_from_external_search: z.boolean().nullish(),
						related_articles: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
									hidden: z.boolean().nullish(),
									slug: z.string().nullish(),
								}),
							)
							.nullish(),
						is_acknowledgement_enabled: z.boolean().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									field_id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.json().nullish(),
									value: z.json().nullish(),
									options: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}/settings`,
		}),
	),
	'articles.updateArticleSettingsWithLangCode': operation(
		'Updates settings for the article',
		'write',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				seo_title: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				allow_comments: z.boolean().optional(),
				show_table_of_contents: z.boolean().optional(),
				show_published_version_log: z.boolean().optional(),
				tags: z.array(z.string()).min(1).optional(),
				status_indicator: z
					.enum(['none', 'new', 'update', 'custom'])
					.optional(),
				status_indicator_expiry_date: z.string().min(1).optional(),
				exclude_from_search: z.boolean().optional(),
				exclude_from_ai_search: z.boolean().optional(),
				related_articles: z.array(z.string()).min(1).optional(),
				content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
				is_acknowledgement_enabled: z.boolean().optional(),
				exclude_from_external_search: z.boolean().optional(),
				custom_fields: z
					.array(
						z.looseObject({
							field_id: z.string().optional(),
							value: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					url: z.string().nullish(),
					slug: z.string().nullish(),
					seo_title: z.string().nullish(),
					description: z.string().nullish(),
					allow_comments: z.boolean().nullish(),
					show_table_of_contents: z.boolean().nullish(),
					show_published_version_log: z.boolean().nullish(),
					project_show_published_version_log: z.boolean().nullish(),
					effective_show_published_version_log: z.boolean().nullish(),
					featured_image_url: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					status_indicator: z.union([z.string(), z.number()]).nullish(),
					status_indicator_expiry_date: z.string().nullish(),
					exclude_from_search: z.boolean().nullish(),
					exclude_from_ai_search: z.boolean().nullish(),
					exclude_from_external_search: z.boolean().nullish(),
					related_articles: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								hidden: z.boolean().nullish(),
								slug: z.string().nullish(),
							}),
						)
						.nullish(),
					is_acknowledgement_enabled: z.boolean().nullish(),
					custom_fields: z
						.array(
							z.looseObject({
								field_id: z.string().nullish(),
								name: z.string().nullish(),
								type: z.json().nullish(),
								value: z.json().nullish(),
								options: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}/settings`,
			body: a.body,
		}),
	),
	'articles.getArticleVersionsWithLangCode': operation(
		'Gets all article versions',
		'read',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							version_number: z.int().nullish(),
							created_by: z.string().nullish(),
							created_at: z.string().nullish(),
							modified_at: z.string().nullish(),
							base_version: z.int().nullish(),
							status: z.union([z.string(), z.number()]).nullish(),
							profile_url: z.string().nullish(),
							comment: z.string().nullish(),
							version_type: z.union([z.string(), z.number()]).nullish(),
							system_backup_ordinal: z.int().nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}/versions`,
		}),
	),
	'articles.getArticleVersionWithLangCode': operation(
		'Gets article by a version number',
		'read',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			versionNumber: z.int(),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					isForDisplay: z.boolean().optional(),
					appendSASToken: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
						content: z.string().nullish(),
						html_content: z.string().nullish(),
						category_id: z.string().nullish(),
						project_version_id: z.string().nullish(),
						version_number: z.int().nullish(),
						public_version: z.int().nullish(),
						latest_version: z.int().nullish(),
						enable_rtl: z.boolean().nullish(),
						hidden: z.boolean().nullish(),
						status: z.union([z.string(), z.number()]).nullish(),
						version_type: z.union([z.string(), z.number()]).nullish(),
						order: z.int().nullish(),
						created_by: z.string().nullish(),
						authors: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									first_name: z.string().nullish(),
									last_name: z.string().nullish(),
									user_description: z.string().nullish(),
									unique_user_name: z.string().nullish(),
									email_id: z.string().nullish(),
									profile_logo_url: z.string().nullish(),
									profile_logo_cdn_url: z.string().nullish(),
									is_enterprise_user: z.boolean().nullish(),
								}),
							)
							.nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						slug: z.string().nullish(),
						is_fall_back_content: z.boolean().nullish(),
						description: z.string().nullish(),
						stale_status: z
							.looseObject({
								article_stale_status: z
									.union([z.string(), z.number()])
									.nullish(),
								stale_reason: z.string().nullish(),
								expired_at: z.string().nullish(),
								is_from_document_settings: z.boolean().nullish(),
								expire_days: z.int().nullish(),
							})
							.nullish(),
						category_type: z.union([z.string(), z.number()]).nullish(),
						content_type: z.union([z.string(), z.number()]).nullish(),
						is_shared_article: z.boolean().nullish(),
						translation_option: z.union([z.string(), z.number()]).nullish(),
						version_created_at: z.string().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									field_id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.json().nullish(),
									value: z.json().nullish(),
									options: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						custom_fields_data: z.json().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}/versions/${encodeURIComponent(String(a['versionNumber']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'articles.getArticleSettings': operation(
		'Gets settings for the article',
		'read',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						slug: z.string().nullish(),
						seo_title: z.string().nullish(),
						description: z.string().nullish(),
						allow_comments: z.boolean().nullish(),
						show_table_of_contents: z.boolean().nullish(),
						show_published_version_log: z.boolean().nullish(),
						project_show_published_version_log: z.boolean().nullish(),
						effective_show_published_version_log: z.boolean().nullish(),
						featured_image_url: z.string().nullish(),
						tags: z.array(z.string()).nullish(),
						status_indicator: z.union([z.string(), z.number()]).nullish(),
						status_indicator_expiry_date: z.string().nullish(),
						exclude_from_search: z.boolean().nullish(),
						exclude_from_ai_search: z.boolean().nullish(),
						exclude_from_external_search: z.boolean().nullish(),
						related_articles: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
									hidden: z.boolean().nullish(),
									slug: z.string().nullish(),
								}),
							)
							.nullish(),
						is_acknowledgement_enabled: z.boolean().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									field_id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.json().nullish(),
									value: z.json().nullish(),
									options: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/settings`,
		}),
	),
	'articles.updateArticleSettings': operation(
		'Updates settings for the article',
		'write',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				seo_title: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				allow_comments: z.boolean().optional(),
				show_table_of_contents: z.boolean().optional(),
				show_published_version_log: z.boolean().optional(),
				tags: z.array(z.string()).min(1).optional(),
				status_indicator: z
					.enum(['none', 'new', 'update', 'custom'])
					.optional(),
				status_indicator_expiry_date: z.string().min(1).optional(),
				exclude_from_search: z.boolean().optional(),
				exclude_from_ai_search: z.boolean().optional(),
				related_articles: z.array(z.string()).min(1).optional(),
				content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
				is_acknowledgement_enabled: z.boolean().optional(),
				exclude_from_external_search: z.boolean().optional(),
				custom_fields: z
					.array(
						z.looseObject({
							field_id: z.string().optional(),
							value: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					url: z.string().nullish(),
					slug: z.string().nullish(),
					seo_title: z.string().nullish(),
					description: z.string().nullish(),
					allow_comments: z.boolean().nullish(),
					show_table_of_contents: z.boolean().nullish(),
					show_published_version_log: z.boolean().nullish(),
					project_show_published_version_log: z.boolean().nullish(),
					effective_show_published_version_log: z.boolean().nullish(),
					featured_image_url: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					status_indicator: z.union([z.string(), z.number()]).nullish(),
					status_indicator_expiry_date: z.string().nullish(),
					exclude_from_search: z.boolean().nullish(),
					exclude_from_ai_search: z.boolean().nullish(),
					exclude_from_external_search: z.boolean().nullish(),
					related_articles: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								hidden: z.boolean().nullish(),
								slug: z.string().nullish(),
							}),
						)
						.nullish(),
					is_acknowledgement_enabled: z.boolean().nullish(),
					custom_fields: z
						.array(
							z.looseObject({
								field_id: z.string().nullish(),
								name: z.string().nullish(),
								type: z.json().nullish(),
								value: z.json().nullish(),
								options: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/settings`,
			body: a.body,
		}),
	),
	'articles.getArticleVersions': operation(
		'Gets all article versions',
		'read',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							version_number: z.int().nullish(),
							created_by: z.string().nullish(),
							created_at: z.string().nullish(),
							modified_at: z.string().nullish(),
							base_version: z.int().nullish(),
							status: z.union([z.string(), z.number()]).nullish(),
							profile_url: z.string().nullish(),
							comment: z.string().nullish(),
							version_type: z.union([z.string(), z.number()]).nullish(),
							system_backup_ordinal: z.int().nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/versions`,
		}),
	),
	'articles.getArticleVersion': operation(
		'Gets article by a version number',
		'read',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			versionNumber: z.int(),
			query: z
				.strictObject({
					isForDisplay: z.boolean().optional(),
					appendSASToken: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
						content: z.string().nullish(),
						html_content: z.string().nullish(),
						category_id: z.string().nullish(),
						project_version_id: z.string().nullish(),
						version_number: z.int().nullish(),
						public_version: z.int().nullish(),
						latest_version: z.int().nullish(),
						enable_rtl: z.boolean().nullish(),
						hidden: z.boolean().nullish(),
						status: z.union([z.string(), z.number()]).nullish(),
						version_type: z.union([z.string(), z.number()]).nullish(),
						order: z.int().nullish(),
						created_by: z.string().nullish(),
						authors: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									first_name: z.string().nullish(),
									last_name: z.string().nullish(),
									user_description: z.string().nullish(),
									unique_user_name: z.string().nullish(),
									email_id: z.string().nullish(),
									profile_logo_url: z.string().nullish(),
									profile_logo_cdn_url: z.string().nullish(),
									is_enterprise_user: z.boolean().nullish(),
								}),
							)
							.nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						slug: z.string().nullish(),
						is_fall_back_content: z.boolean().nullish(),
						description: z.string().nullish(),
						stale_status: z
							.looseObject({
								article_stale_status: z
									.union([z.string(), z.number()])
									.nullish(),
								stale_reason: z.string().nullish(),
								expired_at: z.string().nullish(),
								is_from_document_settings: z.boolean().nullish(),
								expire_days: z.int().nullish(),
							})
							.nullish(),
						category_type: z.union([z.string(), z.number()]).nullish(),
						content_type: z.union([z.string(), z.number()]).nullish(),
						is_shared_article: z.boolean().nullish(),
						translation_option: z.union([z.string(), z.number()]).nullish(),
						version_created_at: z.string().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									field_id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.json().nullish(),
									value: z.json().nullish(),
									options: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						custom_fields_data: z.json().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/versions/${encodeURIComponent(String(a['versionNumber']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'articles.publishArticleWithLangCode': operation(
		'Publishes an article with an id',
		'destructive',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				user_id: z.string().min(1),
				version_number: z.int(),
				publish_message: z.string().min(1).optional(),
				skip_follower_notification: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					public_version: z.int().nullish(),
					latest_version: z.int().nullish(),
					language_code: z.string().nullish(),
					hidden: z.boolean().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					order: z.int().nullish(),
					slug: z.string().nullish(),
					content_type: z.union([z.string(), z.number()]).nullish(),
					translation_option: z.union([z.string(), z.number()]).nullish(),
					is_shared_article: z.boolean().nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					current_workflow_status_id: z.string().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}/publish`,
			body: a.body,
		}),
	),
	'articles.unpublishArticleWithLangCode': operation(
		'Unpublishes an article with an id',
		'destructive',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				user_id: z.string().min(1),
				project_version_id: z.string().min(1),
				version_number: z.int(),
				unpublish_message: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					public_version: z.int().nullish(),
					latest_version: z.int().nullish(),
					language_code: z.string().nullish(),
					hidden: z.boolean().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					order: z.int().nullish(),
					slug: z.string().nullish(),
					content_type: z.union([z.string(), z.number()]).nullish(),
					translation_option: z.union([z.string(), z.number()]).nullish(),
					is_shared_article: z.boolean().nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					current_workflow_status_id: z.string().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}/publish`,
			body: a.body,
		}),
	),
	'articles.publishArticle': operation(
		'Publishes an article with an id',
		'destructive',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				user_id: z.string().min(1),
				version_number: z.int(),
				publish_message: z.string().min(1).optional(),
				skip_follower_notification: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					public_version: z.int().nullish(),
					latest_version: z.int().nullish(),
					language_code: z.string().nullish(),
					hidden: z.boolean().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					order: z.int().nullish(),
					slug: z.string().nullish(),
					content_type: z.union([z.string(), z.number()]).nullish(),
					translation_option: z.union([z.string(), z.number()]).nullish(),
					is_shared_article: z.boolean().nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					current_workflow_status_id: z.string().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/publish`,
			body: a.body,
		}),
	),
	'articles.bulkCreateArticle': operation(
		'Adds multiple articles',
		'destructive',
		z.strictObject({
			body: z
				.array(
					z.looseObject({
						title: z.string(),
						content: z.string().optional(),
						category_id: z.string().optional(),
						project_version_id: z.string(),
						order: z.int().optional(),
						user_id: z.string(),
						content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
					}),
				)
				.min(1),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						article_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.literal(true),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `/v2/Articles/bulkcreate`, body: a.body }),
	),
	'articles.bulkPublishArticle': operation(
		'Publishes multiple articles',
		'destructive',
		z.strictObject({
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.array(
					z.looseObject({
						article_id: z.string(),
						user_id: z.string(),
						version_number: z.int(),
						publish_message: z.string().optional(),
						skip_follower_notification: z.boolean().optional(),
					}),
				)
				.min(1),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						article_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.boolean(),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Articles/bulkpublish/${encodeURIComponent(String(a['langCode']))}`,
			body: a.body,
		}),
	),
	'articles.bulkUnpublishArticle': operation(
		'Unpublishes multiple articles',
		'destructive',
		z.strictObject({
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				articles: z
					.array(
						z.looseObject({ article_id: z.string(), version_number: z.int() }),
					)
					.min(1),
				user_id: z.string().min(1),
				project_version_id: z.string().min(1),
				unpublish_message: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						article_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.literal(true),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Articles/bulkpublish/${encodeURIComponent(String(a['langCode']))}`,
			body: a.body,
		}),
	),
	'articles.updateArticleWorkflowStatus': operation(
		'Update workflow status of the articles',
		'write',
		z.strictObject({
			body: z.looseObject({
				project_version_id: z.string().min(1),
				lang_code: z.string().min(1),
				user_id: z.string().min(1),
				article_ids: z.array(z.string()).min(1),
				workflow_status_info: z.looseObject({
					status_id: z.string().optional(),
					due_date: z.string().optional(),
					comment: z.string().optional(),
					assignee_id: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Articles/update-workflow`,
			body: a.body,
		}),
	),
	'articles.updateArticleDescriptionWithLangCode': operation(
		'Update the article description',
		'write',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ description: z.string().min(1).optional() })
				.optional(),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}/updateDescription`,
			query: a.query,
			repeat: true,
		}),
	),
	'articles.forkArticleVersion': operation(
		'Forks an article with an id',
		'write',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				version_number: z.int(),
				user_id: z.string().min(1),
				lang_code: z.string().min(1),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					version_number: z.int().nullish(),
					created_by: z.string().nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					base_version: z.int().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					profile_url: z.string().nullish(),
					comment: z.string().nullish(),
					version_type: z.union([z.string(), z.number()]).nullish(),
					system_backup_ordinal: z.int().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/fork`,
			body: a.body,
		}),
	),
	'articles.updateArticleDescription': operation(
		'Update the article description',
		'write',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ description: z.string().min(1).optional() })
				.optional(),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/updateDescription`,
			query: a.query,
			repeat: true,
		}),
	),
	'articles.bulkUpdateArticle': operation(
		'Updates multiple articles',
		'destructive',
		z.strictObject({
			body: z
				.array(
					z.looseObject({
						article_id: z.string().optional(),
						lang_code: z.string().optional(),
						title: z.string().optional(),
						content: z.string().optional(),
						html_content: z.string().optional(),
						category_id: z.string().optional(),
						hidden: z.boolean().optional(),
						version_number: z.int().optional(),
						translation_option: z.string().optional(),
						source: z.string().optional(),
						order: z.int().optional(),
						content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
					}),
				)
				.min(1),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						article_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.boolean(),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'PUT', path: `/v2/Articles/bulkupdate`, body: a.body }),
	),
	'articles.delete': operation(
		'Deletes an article with an ID',
		'destructive',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}`,
		}),
	),
	'articles.deleteArticleVersionWithLangCode': operation(
		'Deletes an article version',
		'destructive',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			versionNumber: z.int(),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}/version/${encodeURIComponent(String(a['versionNumber']))}`,
		}),
	),
	'articles.deleteArticleVersion': operation(
		'Deletes an article version',
		'destructive',
		z.strictObject({
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			versionNumber: z.int(),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Articles/${encodeURIComponent(String(a['articleId']))}/version/${encodeURIComponent(String(a['versionNumber']))}`,
		}),
	),
	'articles.bulkDeleteArticles': operation(
		'Deletes multiple articles',
		'destructive',
		z.strictObject({
			query: z.strictObject({ articleIds: z.array(z.string()).min(1) }),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						article_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.literal(true),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Articles/bulkdelete`,
			query: a.query,
			repeat: true,
		}),
	),
	'articles.bulkDeleteArticleVersions': operation(
		'Delete multiple article versions',
		'destructive',
		z.strictObject({
			query: z.strictObject({
				articleId: z.string().min(1),
				langCode: z.string().min(1),
				articleVersionNumbers: z.array(z.int()).min(1),
			}),
		}),
		z.looseObject({
			article_id: z.string().nullish(),
			data: z.string().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Articles/bulkdelete-article-versions`,
			query: a.query,
			repeat: true,
		}),
	),
	'categories.getByUrl': operation(
		'Gets a category by URL',
		'read',
		z.strictObject({
			query: z.strictObject({
				url: z.string().min(1),
				redirectionMode: z
					.enum(['none', 'redirectOnly', 'redirectWithContent'])
					.optional(),
				isForDisplay: z.boolean().optional(),
				isPublished: z.boolean().optional(),
				appendSASToken: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						project_version_id: z.string().nullish(),
						order: z.int().nullish(),
						parent_category_id: z.string().nullish(),
						hidden: z.boolean().nullish(),
						slug: z.string().nullish(),
						content: z.string().nullish(),
						enable_rtl: z.boolean().nullish(),
						html_content: z.string().nullish(),
						version_number: z.int().nullish(),
						category_type: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						status: z.union([z.string(), z.number()]).nullish(),
						content_type: z.union([z.string(), z.number()]).nullish(),
						current_workflow_status_id: z.string().nullish(),
						stale_status: z
							.looseObject({
								article_stale_status: z
									.union([z.string(), z.number()])
									.nullish(),
								stale_reason: z.string().nullish(),
								expired_at: z.string().nullish(),
								is_from_document_settings: z.boolean().nullish(),
								expire_days: z.int().nullish(),
							})
							.nullish(),
						lang_code: z.string().nullish(),
						available_languages: z
							.array(
								z.looseObject({
									lang_code: z.string().nullish(),
									url: z.string().nullish(),
									translation_status: z.json().nullish(),
								}),
							)
							.nullish(),
						settings: z
							.looseObject({
								seo_title: z.string().nullish(),
								description: z.string().nullish(),
								exclude_from_external_search: z.boolean().nullish(),
							})
							.nullish(),
						security_visibility: z.union([z.string(), z.number()]).nullish(),
						authors: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									first_name: z.string().nullish(),
									last_name: z.string().nullish(),
									email_id: z.string().nullish(),
									profile_logo_url: z.string().nullish(),
								}),
							)
							.nullish(),
						articles: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
									public_version: z.int().nullish(),
									latest_version: z.int().nullish(),
									language_code: z.string().nullish(),
									hidden: z.boolean().nullish(),
									status: z.json().nullish(),
									order: z.int().nullish(),
									slug: z.string().nullish(),
									content_type: z.json().nullish(),
									translation_option: z.json().nullish(),
									is_shared_article: z.boolean().nullish(),
									created_at: z.string().nullish(),
									modified_at: z.string().nullish(),
									current_workflow_status_id: z.string().nullish(),
								}),
							)
							.nullish(),
						child_categories: z
							.array(
								z.looseObject({
									articles: z.array(z.json()).nullish(),
									child_categories: z.array(z.json()).nullish(),
									id: z.string().nullish(),
									name: z.string().nullish(),
									description: z.string().nullish(),
									project_version_id: z.string().nullish(),
									order: z.int().nullish(),
									parent_category_id: z.string().nullish(),
									hidden: z.boolean().nullish(),
									icon: z.string().nullish(),
									slug: z.string().nullish(),
									language_code: z.string().nullish(),
									category_type: z.json().nullish(),
									created_at: z.string().nullish(),
									modified_at: z.string().nullish(),
									status: z.json().nullish(),
									content_type: z.json().nullish(),
									current_workflow_status_id: z.string().nullish(),
									workflow_id: z.string().nullish(),
								}),
							)
							.nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									field_id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.json().nullish(),
									value: z.json().nullish(),
									options: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						custom_fields_data: z.json().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Categories`,
			query: a.query,
			repeat: true,
		}),
	),
	'categories.addCategory': operation(
		'Adds a new category',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				project_version_id: z.string().min(1),
				order: z.int().optional(),
				parent_category_id: z.string().min(1).optional(),
				content: z.string().min(1).optional(),
				category_type: z
					.enum(['default', 'customContent', 'linksToArticle'])
					.optional(),
				user_id: z.string().min(1).optional(),
				content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					order: z.int().nullish(),
					icon: z.string().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `/v2/Categories`, body: a.body }),
	),
	'categories.getCategory': operation(
		'Gets a category by ID with its articles and direct child categories metadata',
		'read',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ langCode: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						articles: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
									public_version: z.int().nullish(),
									latest_version: z.int().nullish(),
									language_code: z.string().nullish(),
									hidden: z.boolean().nullish(),
									status: z.json().nullish(),
									order: z.int().nullish(),
									slug: z.string().nullish(),
									content_type: z.json().nullish(),
									translation_option: z.json().nullish(),
									is_shared_article: z.boolean().nullish(),
									created_at: z.string().nullish(),
									modified_at: z.string().nullish(),
									current_workflow_status_id: z.string().nullish(),
								}),
							)
							.nullish(),
						child_categories: z.array(z.json()).nullish(),
						id: z.string().nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						project_version_id: z.string().nullish(),
						order: z.int().nullish(),
						parent_category_id: z.string().nullish(),
						hidden: z.boolean().nullish(),
						icon: z.string().nullish(),
						slug: z.string().nullish(),
						language_code: z.string().nullish(),
						category_type: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						status: z.union([z.string(), z.number()]).nullish(),
						content_type: z.union([z.string(), z.number()]).nullish(),
						current_workflow_status_id: z.string().nullish(),
						workflow_id: z.string().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'categories.updateCategory': operation(
		'Updates a category with the ID',
		'write',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				order: z.int().optional(),
				parent_category_id: z.string().min(1).optional(),
				hidden: z.boolean().optional(),
				icon: z.string().min(1).optional(),
				language: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					order: z.int().nullish(),
					icon: z.string().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}`,
			body: a.body,
		}),
	),
	'categories.deleteCategory': operation(
		'Deletes a category with an ID',
		'destructive',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}`,
		}),
	),
	'categories.getCategorySettingsWithLangCode': operation(
		'Gets settings for the category',
		'read',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						slug: z.string().nullish(),
						seo_title: z.string().nullish(),
						description: z.string().nullish(),
						allow_comments: z.boolean().nullish(),
						show_table_of_contents: z.boolean().nullish(),
						show_published_version_log: z.boolean().nullish(),
						project_show_published_version_log: z.boolean().nullish(),
						effective_show_published_version_log: z.boolean().nullish(),
						featured_image_url: z.string().nullish(),
						tags: z.array(z.string()).nullish(),
						status_indicator: z.union([z.string(), z.number()]).nullish(),
						status_indicator_expiry_date: z.string().nullish(),
						exclude_from_search: z.boolean().nullish(),
						exclude_from_ai_search: z.boolean().nullish(),
						exclude_from_external_search: z.boolean().nullish(),
						related_articles: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
									hidden: z.boolean().nullish(),
									slug: z.string().nullish(),
								}),
							)
							.nullish(),
						content_type: z.union([z.string(), z.number()]).nullish(),
						is_acknowledgement_enabled: z.boolean().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									field_id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.json().nullish(),
									value: z.json().nullish(),
									options: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/${encodeURIComponent(String(a['langCode']))}/settings`,
		}),
	),
	'categories.updateCategorySettingsWithLangCode': operation(
		'Updates settings for the category',
		'write',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				seo_title: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				allow_comments: z.boolean().optional(),
				show_table_of_contents: z.boolean().optional(),
				show_published_version_log: z.boolean().optional(),
				tags: z.array(z.string()).min(1).optional(),
				status_indicator: z
					.enum(['none', 'new', 'update', 'custom'])
					.optional(),
				status_indicator_expiry_date: z.string().min(1).optional(),
				exclude_from_search: z.boolean().optional(),
				exclude_from_ai_search: z.boolean().optional(),
				related_articles: z.array(z.string()).min(1).optional(),
				content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
				is_acknowledgement_enabled: z.boolean().optional(),
				exclude_from_external_search: z.boolean().optional(),
				custom_fields: z
					.array(
						z.looseObject({
							field_id: z.string().optional(),
							value: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					slug: z.string().nullish(),
					seo_title: z.string().nullish(),
					description: z.string().nullish(),
					allow_comments: z.boolean().nullish(),
					show_table_of_contents: z.boolean().nullish(),
					show_published_version_log: z.boolean().nullish(),
					project_show_published_version_log: z.boolean().nullish(),
					effective_show_published_version_log: z.boolean().nullish(),
					featured_image_url: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					status_indicator: z.union([z.string(), z.number()]).nullish(),
					status_indicator_expiry_date: z.string().nullish(),
					exclude_from_search: z.boolean().nullish(),
					exclude_from_ai_search: z.boolean().nullish(),
					exclude_from_external_search: z.boolean().nullish(),
					related_articles: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								hidden: z.boolean().nullish(),
								slug: z.string().nullish(),
							}),
						)
						.nullish(),
					content_type: z.union([z.string(), z.number()]).nullish(),
					is_acknowledgement_enabled: z.boolean().nullish(),
					custom_fields: z
						.array(
							z.looseObject({
								field_id: z.string().nullish(),
								name: z.string().nullish(),
								type: z.json().nullish(),
								value: z.json().nullish(),
								options: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/${encodeURIComponent(String(a['langCode']))}/settings`,
			body: a.body,
		}),
	),
	'categories.getCategoryDataVersionsWithLangCode': operation(
		'Gets category page versions',
		'read',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			versions: z
				.array(
					z.looseObject({
						version_number: z.int().nullish(),
						created_by: z.string().nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						base_version: z.int().nullish(),
						status: z.union([z.string(), z.number()]).nullish(),
						profile_url: z.string().nullish(),
						version_type: z.union([z.string(), z.number()]).nullish(),
						system_backup_ordinal: z.int().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/${encodeURIComponent(String(a['langCode']))}versions`,
		}),
	),
	'categories.getCategoryData': operation(
		'Gets category page content with an ID',
		'read',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					isForDisplay: z.boolean().optional(),
					isPublished: z.boolean().optional(),
					appendSASToken: z.boolean().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			category: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					content: z.string().nullish(),
					html_content: z.string().nullish(),
					block_content: z.string().nullish(),
					parent_category_id: z.string().nullish(),
					project_document_version_id: z.string().nullish(),
					version_number: z.int().nullish(),
					public_version: z.int().nullish(),
					latest_version: z.int().nullish(),
					enable_rtl: z.boolean().nullish(),
					hidden: z.boolean().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					version_type: z.union([z.string(), z.number()]).nullish(),
					created_by: z.string().nullish(),
					authors: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email_id: z.string().nullish(),
								profile_logo_url: z.string().nullish(),
								user_role: z.json().nullish(),
								last_login_at: z.string().nullish(),
								unique_user_name: z.string().nullish(),
								sso_user_type: z.json().nullish(),
								is_sso_user: z.boolean().nullish(),
								is_active: z.boolean().nullish(),
							}),
						)
						.nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					slug: z.string().nullish(),
					is_fall_back_content: z.boolean().nullish(),
					stale_status: z
						.looseObject({
							article_stale_status: z.union([z.string(), z.number()]).nullish(),
							stale_reason: z.string().nullish(),
							expired_at: z.string().nullish(),
							is_from_document_settings: z.boolean().nullish(),
							expire_days: z.int().nullish(),
						})
						.nullish(),
					content_type: z.union([z.string(), z.number()]).nullish(),
					current_workflow_status_id: z.string().nullish(),
					workflow_id: z.string().nullish(),
					is_block_editor: z.boolean().nullish(),
					custom_fields: z
						.array(
							z.looseObject({
								field_id: z.string().nullish(),
								name: z.string().nullish(),
								type: z.json().nullish(),
								value: z.json().nullish(),
								options: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
					custom_fields_data: z.json().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/content/${encodeURIComponent(String(a['langCode']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'categories.updateCategoryContent': operation(
		'Updates a category page content with the ID',
		'write',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1).optional(),
				content: z.string().min(1).optional(),
				html_content: z.string().min(1).optional(),
				block_content: z.string().min(1).optional(),
				version_number: z.int().optional(),
				translation_option: z.string().min(1).optional(),
				source: z.string().min(1).optional(),
				updated_by: z.string().min(1).optional(),
				content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					content: z.string().nullish(),
					html_content: z.string().nullish(),
					block_content: z.string().nullish(),
					category_id: z.string().nullish(),
					project_version_id: z.string().nullish(),
					version_number: z.int().nullish(),
					public_version: z.int().nullish(),
					latest_version: z.int().nullish(),
					enable_rtl: z.boolean().nullish(),
					hidden: z.boolean().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					version_type: z.union([z.string(), z.number()]).nullish(),
					order: z.int().nullish(),
					created_by: z.string().nullish(),
					authors: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email_id: z.string().nullish(),
								profile_logo_url: z.string().nullish(),
								user_role: z.json().nullish(),
								last_login_at: z.string().nullish(),
								unique_user_name: z.string().nullish(),
								sso_user_type: z.json().nullish(),
								is_sso_user: z.boolean().nullish(),
								is_active: z.boolean().nullish(),
							}),
						)
						.nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					slug: z.string().nullish(),
					is_fall_back_content: z.boolean().nullish(),
					current_workflow_status_id: z.string().nullish(),
					workflow_id: z.string().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/content/${encodeURIComponent(String(a['langCode']))}`,
			body: a.body,
		}),
	),
	'categories.getCategorySettings': operation(
		'Gets settings for the category',
		'read',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						slug: z.string().nullish(),
						seo_title: z.string().nullish(),
						description: z.string().nullish(),
						allow_comments: z.boolean().nullish(),
						show_table_of_contents: z.boolean().nullish(),
						show_published_version_log: z.boolean().nullish(),
						project_show_published_version_log: z.boolean().nullish(),
						effective_show_published_version_log: z.boolean().nullish(),
						featured_image_url: z.string().nullish(),
						tags: z.array(z.string()).nullish(),
						status_indicator: z.union([z.string(), z.number()]).nullish(),
						status_indicator_expiry_date: z.string().nullish(),
						exclude_from_search: z.boolean().nullish(),
						exclude_from_ai_search: z.boolean().nullish(),
						exclude_from_external_search: z.boolean().nullish(),
						related_articles: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
									hidden: z.boolean().nullish(),
									slug: z.string().nullish(),
								}),
							)
							.nullish(),
						content_type: z.union([z.string(), z.number()]).nullish(),
						is_acknowledgement_enabled: z.boolean().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									field_id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.json().nullish(),
									value: z.json().nullish(),
									options: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/settings`,
		}),
	),
	'categories.updateCategorySettings': operation(
		'Updates settings for the category',
		'write',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				seo_title: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				allow_comments: z.boolean().optional(),
				show_table_of_contents: z.boolean().optional(),
				show_published_version_log: z.boolean().optional(),
				tags: z.array(z.string()).min(1).optional(),
				status_indicator: z
					.enum(['none', 'new', 'update', 'custom'])
					.optional(),
				status_indicator_expiry_date: z.string().min(1).optional(),
				exclude_from_search: z.boolean().optional(),
				exclude_from_ai_search: z.boolean().optional(),
				related_articles: z.array(z.string()).min(1).optional(),
				content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
				is_acknowledgement_enabled: z.boolean().optional(),
				exclude_from_external_search: z.boolean().optional(),
				custom_fields: z
					.array(
						z.looseObject({
							field_id: z.string().optional(),
							value: z.json().optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					slug: z.string().nullish(),
					seo_title: z.string().nullish(),
					description: z.string().nullish(),
					allow_comments: z.boolean().nullish(),
					show_table_of_contents: z.boolean().nullish(),
					show_published_version_log: z.boolean().nullish(),
					project_show_published_version_log: z.boolean().nullish(),
					effective_show_published_version_log: z.boolean().nullish(),
					featured_image_url: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					status_indicator: z.union([z.string(), z.number()]).nullish(),
					status_indicator_expiry_date: z.string().nullish(),
					exclude_from_search: z.boolean().nullish(),
					exclude_from_ai_search: z.boolean().nullish(),
					exclude_from_external_search: z.boolean().nullish(),
					related_articles: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								hidden: z.boolean().nullish(),
								slug: z.string().nullish(),
							}),
						)
						.nullish(),
					content_type: z.union([z.string(), z.number()]).nullish(),
					is_acknowledgement_enabled: z.boolean().nullish(),
					custom_fields: z
						.array(
							z.looseObject({
								field_id: z.string().nullish(),
								name: z.string().nullish(),
								type: z.json().nullish(),
								value: z.json().nullish(),
								options: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/settings`,
			body: a.body,
		}),
	),
	'categories.getCategoryDataVersions': operation(
		'Gets category page versions',
		'read',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			versions: z
				.array(
					z.looseObject({
						version_number: z.int().nullish(),
						created_by: z.string().nullish(),
						created_at: z.string().nullish(),
						modified_at: z.string().nullish(),
						base_version: z.int().nullish(),
						status: z.union([z.string(), z.number()]).nullish(),
						profile_url: z.string().nullish(),
						version_type: z.union([z.string(), z.number()]).nullish(),
						system_backup_ordinal: z.int().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/versions`,
		}),
	),
	'categories.getCategoryDataByVersionWithLangCode': operation(
		'Gets category page content with an ID',
		'read',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			versionNumber: z.int(),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					isForDisplay: z.boolean().optional(),
					appendSASToken: z.boolean().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			category: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					content: z.string().nullish(),
					html_content: z.string().nullish(),
					block_content: z.string().nullish(),
					parent_category_id: z.string().nullish(),
					project_document_version_id: z.string().nullish(),
					version_number: z.int().nullish(),
					public_version: z.int().nullish(),
					latest_version: z.int().nullish(),
					enable_rtl: z.boolean().nullish(),
					hidden: z.boolean().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					version_type: z.union([z.string(), z.number()]).nullish(),
					created_by: z.string().nullish(),
					authors: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email_id: z.string().nullish(),
								profile_logo_url: z.string().nullish(),
								user_role: z.json().nullish(),
								last_login_at: z.string().nullish(),
								unique_user_name: z.string().nullish(),
								sso_user_type: z.json().nullish(),
								is_sso_user: z.boolean().nullish(),
								is_active: z.boolean().nullish(),
							}),
						)
						.nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					slug: z.string().nullish(),
					is_fall_back_content: z.boolean().nullish(),
					stale_status: z
						.looseObject({
							article_stale_status: z.union([z.string(), z.number()]).nullish(),
							stale_reason: z.string().nullish(),
							expired_at: z.string().nullish(),
							is_from_document_settings: z.boolean().nullish(),
							expire_days: z.int().nullish(),
						})
						.nullish(),
					content_type: z.union([z.string(), z.number()]).nullish(),
					current_workflow_status_id: z.string().nullish(),
					workflow_id: z.string().nullish(),
					is_block_editor: z.boolean().nullish(),
					custom_fields: z
						.array(
							z.looseObject({
								field_id: z.string().nullish(),
								name: z.string().nullish(),
								type: z.json().nullish(),
								value: z.json().nullish(),
								options: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
					custom_fields_data: z.json().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/versions/${encodeURIComponent(String(a['langCode']))}/${encodeURIComponent(String(a['versionNumber']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'categories.getCategoryDataByVersion': operation(
		'Gets category page content with an ID',
		'read',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			versionNumber: z.int(),
			query: z
				.strictObject({
					isForDisplay: z.boolean().optional(),
					appendSASToken: z.boolean().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			category: z
				.looseObject({
					id: z.string().nullish(),
					title: z.string().nullish(),
					content: z.string().nullish(),
					html_content: z.string().nullish(),
					block_content: z.string().nullish(),
					parent_category_id: z.string().nullish(),
					project_document_version_id: z.string().nullish(),
					version_number: z.int().nullish(),
					public_version: z.int().nullish(),
					latest_version: z.int().nullish(),
					enable_rtl: z.boolean().nullish(),
					hidden: z.boolean().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					version_type: z.union([z.string(), z.number()]).nullish(),
					created_by: z.string().nullish(),
					authors: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email_id: z.string().nullish(),
								profile_logo_url: z.string().nullish(),
								user_role: z.json().nullish(),
								last_login_at: z.string().nullish(),
								unique_user_name: z.string().nullish(),
								sso_user_type: z.json().nullish(),
								is_sso_user: z.boolean().nullish(),
								is_active: z.boolean().nullish(),
							}),
						)
						.nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					slug: z.string().nullish(),
					is_fall_back_content: z.boolean().nullish(),
					stale_status: z
						.looseObject({
							article_stale_status: z.union([z.string(), z.number()]).nullish(),
							stale_reason: z.string().nullish(),
							expired_at: z.string().nullish(),
							is_from_document_settings: z.boolean().nullish(),
							expire_days: z.int().nullish(),
						})
						.nullish(),
					content_type: z.union([z.string(), z.number()]).nullish(),
					current_workflow_status_id: z.string().nullish(),
					workflow_id: z.string().nullish(),
					is_block_editor: z.boolean().nullish(),
					custom_fields: z
						.array(
							z.looseObject({
								field_id: z.string().nullish(),
								name: z.string().nullish(),
								type: z.json().nullish(),
								value: z.json().nullish(),
								options: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
					custom_fields_data: z.json().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/versions/${encodeURIComponent(String(a['versionNumber']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'categories.publishCategoryWithLangCode': operation(
		'Publishes a category with an id',
		'destructive',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				user_id: z.string().min(1),
				version_number: z.int(),
				publish_message: z.string().min(1).optional(),
				skip_follower_notification: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						category_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.literal(true),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/${encodeURIComponent(String(a['langCode']))}/publish`,
			body: a.body,
		}),
	),
	'categories.unpublishCategoryWithLangCode': operation(
		'Unpublishes a category with an id',
		'destructive',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				user_id: z.string().min(1),
				project_version_id: z.string().min(1),
				version_number: z.int(),
				unpublish_message: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						category_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.literal(true),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/${encodeURIComponent(String(a['langCode']))}/publish`,
			body: a.body,
		}),
	),
	'categories.publishCategory': operation(
		'Publishes a category with an id',
		'destructive',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				user_id: z.string().min(1),
				version_number: z.int(),
				publish_message: z.string().min(1).optional(),
				skip_follower_notification: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						category_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.literal(true),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/publish`,
			body: a.body,
		}),
	),
	'categories.bulkCreateCategory': operation(
		'Adds multiple categories',
		'destructive',
		z.strictObject({
			body: z
				.array(
					z.looseObject({
						name: z.string(),
						project_version_id: z.string(),
						order: z.int().optional(),
						parent_category_id: z.string().optional(),
						content: z.string().optional(),
						category_type: z
							.enum(['default', 'customContent', 'linksToArticle'])
							.optional(),
						user_id: z.string().optional(),
						content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
					}),
				)
				.min(1),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						category_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.literal(true),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Categories/bulkcreate`,
			body: a.body,
		}),
	),
	'categories.bulkPublishCategories': operation(
		'Publishes multiple categories',
		'destructive',
		z.strictObject({
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.array(
					z.looseObject({
						category_id: z.string(),
						user_id: z.string(),
						version_number: z.int(),
						publish_message: z.string().optional(),
						skip_follower_notification: z.boolean().optional(),
					}),
				)
				.min(1),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						category_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.literal(true),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Categories/bulkpublish/${encodeURIComponent(String(a['langCode']))}`,
			body: a.body,
		}),
	),
	'categories.bulkUnpublishCategories': operation(
		'Unpublishes multiple categories',
		'destructive',
		z.strictObject({
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				categories: z
					.array(
						z.looseObject({ category_id: z.string(), version_number: z.int() }),
					)
					.min(1),
				user_id: z.string().min(1),
				project_version_id: z.string().min(1),
				unpublish_message: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						category_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.literal(true),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Categories/bulkpublish/${encodeURIComponent(String(a['langCode']))}`,
			body: a.body,
		}),
	),
	'categories.updateCategoryWorkflowStatus': operation(
		'Update workflow status of the categories',
		'write',
		z.strictObject({
			body: z.looseObject({
				project_version_id: z.string().min(1),
				lang_code: z.string().min(1),
				user_id: z.string().min(1),
				category_ids: z.array(z.string()).min(1),
				workflow_status_info: z.looseObject({
					status_id: z.string().optional(),
					due_date: z.string().optional(),
					comment: z.string().optional(),
					assignee_id: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Categories/update-workflow`,
			body: a.body,
		}),
	),
	'categories.updateCategoryDescriptionWithLangCode': operation(
		'Updates the category description',
		'write',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ description: z.string().min(1).optional() })
				.optional(),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/${encodeURIComponent(String(a['langCode']))}/updateDescription`,
			query: a.query,
			repeat: true,
		}),
	),
	'categories.forkCategoryVersion': operation(
		'Forks a category page with an id',
		'write',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				version_number: z.int(),
				user_id: z.string().min(1),
				lang_code: z.string().min(1),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					version_number: z.int().nullish(),
					created_by: z.string().nullish(),
					created_at: z.string().nullish(),
					modified_at: z.string().nullish(),
					base_version: z.int().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					profile_url: z.string().nullish(),
					version_type: z.union([z.string(), z.number()]).nullish(),
					system_backup_ordinal: z.int().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/fork`,
			body: a.body,
		}),
	),
	'categories.updateCategoryType': operation(
		'Updates the category type',
		'write',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({
				categoryType: z.enum(['default', 'customContent', 'linksToArticle']),
				userId: z.string().min(1),
			}),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/updateCategoryType`,
			query: a.query,
			repeat: true,
		}),
	),
	'categories.updateCategoryDescription': operation(
		'Updates the category description',
		'write',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ description: z.string().min(1).optional() })
				.optional(),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/updateDescription`,
			query: a.query,
			repeat: true,
		}),
	),
	'categories.bulkUpdateCategoryContent': operation(
		'Updates multiple category page contents',
		'destructive',
		z.strictObject({
			body: z
				.array(
					z.looseObject({
						category_id: z.string().optional(),
						lang_code: z.string().optional(),
						title: z.string().optional(),
						content: z.string().optional(),
						html_content: z.string().optional(),
						block_content: z.string().optional(),
						version_number: z.int().optional(),
						translation_option: z.string().optional(),
						source: z.string().optional(),
						updated_by: z.string().optional(),
						content_type: z.enum(['markdown', 'wysiwyg', 'block']).optional(),
					}),
				)
				.min(1),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.int().nullish(),
						category_id: z.string().nullish(),
						lang_code: z.string().nullish(),
						success: z.boolean(),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Categories/bulkupdateContent`,
			body: a.body,
		}),
	),
	'categories.deleteCategoryVersionWithLangCode': operation(
		'Deletes a category version',
		'destructive',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			versionNumber: z.int(),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/${encodeURIComponent(String(a['langCode']))}/version/${encodeURIComponent(String(a['versionNumber']))}`,
		}),
	),
	'categories.deleteCategoryVersion': operation(
		'Deletes a category version',
		'destructive',
		z.strictObject({
			categoryId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			versionNumber: z.int(),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Categories/${encodeURIComponent(String(a['categoryId']))}/version/${encodeURIComponent(String(a['versionNumber']))}`,
		}),
	),
	'categories.bulkDeleteCategoryVersions': operation(
		'Delete multiple category versions',
		'destructive',
		z.strictObject({
			query: z.strictObject({
				categoryId: z.string().min(1),
				langCode: z.string().min(1),
				categoryVersionNumbers: z.array(z.int()).min(1),
			}),
		}),
		z.looseObject({
			category_id: z.string().nullish(),
			data: z.string().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Categories/bulkdelete-category-versions`,
			query: a.query,
			repeat: true,
		}),
	),
	'customField.getCustomFieldDefinitions': operation(
		'Gets all custom field definitions.',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							field_id: z.string().nullish(),
							name: z.string().nullish(),
							type: z.union([z.string(), z.number()]).nullish(),
							placeholder: z.string().nullish(),
							help_text: z.string().nullish(),
							options: z.array(z.json()).nullish(),
							max_length: z.int().nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({ method: 'GET', path: `/v2/customfields` }),
	),
	'drive.getFolders': operation(
		'Gets folders information',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							title: z.string().nullish(),
							parent_folder_id: z.string().nullish(),
							sub_folders: z.array(z.json()).nullish(),
							items_count: z.int().nullish(),
							updated_by: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_on: z.string().nullish(),
							order: z.int().nullish(),
							is_starred: z.boolean().nullish(),
							folder_color: z.string().nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({ method: 'GET', path: `/v2/Drive/Folders` }),
	),
	'drive.addFolders': operation(
		'Adds a new folder to Drive',
		'write',
		z.strictObject({
			body: z.looseObject({
				title: z.string().min(1).optional(),
				parent_folder_id: z.string().min(1).optional(),
				user_id: z.string().min(1).optional(),
				order: z.int().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					media_folder_id: z.string().nullish(),
					media_folder_title: z.string().nullish(),
					order: z.int().nullish(),
					icon: z.string().nullish(),
					updated_on: z.string().nullish(),
					folder_color: z.string().nullish(),
					is_starred: z.boolean().nullish(),
					updated_by: z.string().nullish(),
					parent_media_folder_id: z.string().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `/v2/Drive/Folders`, body: a.body }),
	),
	'drive.updateFolder': operation(
		'Updates a folder with ID',
		'write',
		z.strictObject({
			query: z.strictObject({ folderId: z.string().min(1) }),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				order: z.int().optional(),
				folder_color: z.string().min(1).optional(),
				is_starred: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			data: z
				.looseObject({
					media_folder_id: z.string().nullish(),
					media_folder_title: z.string().nullish(),
					order: z.int().nullish(),
					icon: z.string().nullish(),
					updated_on: z.string().nullish(),
					folder_color: z.string().nullish(),
					is_starred: z.boolean().nullish(),
					updated_by: z.string().nullish(),
					parent_media_folder_id: z.string().nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Drive/Folders`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'drive.getMediaFolderInfo': operation(
		'Gets folder information by folder ID',
		'read',
		z.strictObject({
			folderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					appendSASToken: z.boolean().optional(),
					pageNo: z.int().optional(),
					take: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
						order: z.int().nullish(),
						parent_folder_id: z.string().nullish(),
						files: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									file_name: z.string().nullish(),
									file_type: z.string().nullish(),
									file_url: z.string().nullish(),
									updated_on: z.string().nullish(),
									updated_by: z.string().nullish(),
									size: z.string().nullish(),
									height: z.string().nullish(),
									width: z.string().nullish(),
									title: z.string().nullish(),
									alternative_text: z.string().nullish(),
									thumbnail_url: z.string().nullish(),
									tags: z.array(z.json()).nullish(),
									is_starred: z.boolean().nullish(),
								}),
							)
							.nullish(),
						icon: z.string().nullish(),
						items_count: z.int().nullish(),
						created_at: z.string().nullish(),
						updated_on: z.string().nullish(),
						updated_by: z.string().nullish(),
						is_starred: z.boolean().nullish(),
						folder_color: z.string().nullish(),
						files_count: z.int().nullish(),
						sub_folders: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									title: z.string().nullish(),
									parent_folder_id: z.string().nullish(),
									sub_folders: z.array(z.json()).nullish(),
									items_count: z.int().nullish(),
									updated_by: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_on: z.string().nullish(),
									order: z.int().nullish(),
									is_starred: z.boolean().nullish(),
									folder_color: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Drive/Folders/${encodeURIComponent(String(a['folderId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'drive.deleteFolder': operation(
		'Deletes a folder',
		'destructive',
		z.strictObject({
			folderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Drive/Folders/${encodeURIComponent(String(a['folderId']))}`,
		}),
	),
	'drive.getMediaFileDetails': operation(
		'Gets file information',
		'read',
		z.strictObject({
			folderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ appendSASToken: z.boolean().optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						file_name: z.string().nullish(),
						file_type: z.string().nullish(),
						file_url: z.string().nullish(),
						updated_on: z.string().nullish(),
						updated_by: z.string().nullish(),
						size: z.string().nullish(),
						height: z.string().nullish(),
						width: z.string().nullish(),
						parent_folder_id: z.string().nullish(),
						title: z.string().nullish(),
						alternative_text: z.string().nullish(),
						tags: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									tag_name: z.string().nullish(),
								}),
							)
							.nullish(),
						thumbnail_url: z.string().nullish(),
						is_starred: z.boolean().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Drive/Folders/${encodeURIComponent(String(a['folderId']))}/${encodeURIComponent(String(a['fileId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'drive.updateFile': operation(
		'Moves a file with file ID',
		'write',
		z.strictObject({
			folderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Drive/Folders/${encodeURIComponent(String(a['folderId']))}/${encodeURIComponent(String(a['fileId']))}`,
		}),
	),
	'drive.deleteFiles': operation(
		'Deletes a file using file ID',
		'destructive',
		z.strictObject({
			folderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			task_id: z.string().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Drive/Folders/${encodeURIComponent(String(a['folderId']))}/${encodeURIComponent(String(a['fileId']))}`,
		}),
	),
	'drive.getTaskStatus': operation(
		'Gets the status of a delete-file operation',
		'read',
		z.strictObject({
			taskId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			task_status: z
				.looseObject({
					task_id: z.string().nullish(),
					is_complete: z.boolean().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Drive/Folders/DeleteFile/Status/${encodeURIComponent(String(a['taskId']))}`,
		}),
	),
	'drive.getMediaFilesInArticle': operation(
		'Gets all media files inserted in the article',
		'read',
		z.strictObject({
			projectVersionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			articleId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ appendSASToken: z.boolean().optional() })
				.optional(),
		}),
		z.looseObject({
			article_id: z.string().nullish(),
			file_urls: z.array(z.string()).nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Drive/MediaFiles/${encodeURIComponent(String(a['projectVersionId']))}/${encodeURIComponent(String(a['articleId']))}/${encodeURIComponent(String(a['langCode']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'drive.searchInDrive': operation(
		'Searches Drive \u2014 files and folders',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					searchKeyword: z.string().min(1).optional(),
					pageNo: z.int().optional(),
					take: z.int().optional(),
					allowImagesOnly: z.boolean().optional(),
					userIds: z.array(z.string()).min(1).optional(),
					filterFromDate: z.string().min(1).optional(),
					filterToDate: z.string().min(1).optional(),
					filterTags: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						all_files: z
							.array(
								z.looseObject({
									id: z.string().nullish(),
									file_name: z.string().nullish(),
									file_type: z.string().nullish(),
									file_url: z.string().nullish(),
									updated_on: z.string().nullish(),
									updated_by: z.string().nullish(),
									size: z.string().nullish(),
									height: z.string().nullish(),
									width: z.string().nullish(),
									title: z.string().nullish(),
									alternative_text: z.string().nullish(),
									is_starred: z.boolean().nullish(),
									parent_folder_id: z.string().nullish(),
									tag_ids: z.array(z.string()).nullish(),
								}),
							)
							.nullish(),
						count: z.int().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Drive/Search`,
			query: a.query,
			repeat: true,
		}),
	),
	'drive.copyFileAndFolder': operation(
		'Copies a file from one folder to another',
		'write',
		z.strictObject({
			folderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Drive/Folders/${encodeURIComponent(String(a['folderId']))}/${encodeURIComponent(String(a['fileId']))}/Copy`,
		}),
	),
	'drive.addFileTags': operation(
		'Adds tags to a file using file ID',
		'write',
		z.strictObject({
			folderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ userId: z.string().min(1) }),
			body: z.array(z.string().min(1)).min(1),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Drive/Folders/${encodeURIComponent(String(a['folderId']))}/${encodeURIComponent(String(a['fileId']))}/Tags`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'drive.deleteTagsInFiles': operation(
		'Deletes tags from a file',
		'destructive',
		z.strictObject({
			folderId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			fileId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ userId: z.string().min(1) }),
			body: z.array(z.string().min(1)).min(1),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Drive/Folders/${encodeURIComponent(String(a['folderId']))}/${encodeURIComponent(String(a['fileId']))}/Tags/Bulkdelete`,
			query: a.query,
			repeat: true,
			body: a.body,
		}),
	),
	'drive.addFiles': operation(
		'Adds files to Drive',
		'write',
		z.strictObject({
			query: z.strictObject({
				DriveFolderId: z.string().min(1),
				UserId: z.string().min(1),
			}),
			body: z.looseObject({
				files: z
					.array(
						z.union([
							z.base64().min(1),
							z.strictObject({
								filename: z
									.string()
									.min(1)
									.regex(/^[^/\\\r\n"]+$/),
								base64: z.base64().min(1),
							}),
						]),
					)
					.min(1),
			}),
		}),
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
						file_name: z.string().nullish(),
						file_type: z.string().nullish(),
						file_url: z.string().nullish(),
						updated_by: z.string().nullish(),
						media_folder_id: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/Drive/Folders/Files`,
			query: a.query,
			repeat: true,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'language.getLanguage': operation(
		'Gets all languages configured for a workspace',
		'read',
		z.strictObject({
			projectVersionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							language_id: z.string().nullish(),
							language_code: z.string().nullish(),
							language_name: z.string().nullish(),
							is_set_as_default: z.boolean().nullish(),
							country_flag_code: z.string().nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Language/${encodeURIComponent(String(a['projectVersionId']))}`,
		}),
	),
	'project.getDocumentByUrl': operation(
		'Gets a document (article or category) by URL path',
		'read',
		z.strictObject({
			query: z.strictObject({
				url: z.string().min(1),
				redirectionMode: z
					.enum(['none', 'redirectOnly', 'redirectWithContent'])
					.optional(),
				isForDisplay: z.boolean().optional(),
				isPublished: z.boolean().optional(),
				appendSASToken: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						document_type: z.string().nullish(),
						category: z
							.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								project_version_id: z.string().nullish(),
								order: z.int().nullish(),
								parent_category_id: z.string().nullish(),
								hidden: z.boolean().nullish(),
								slug: z.string().nullish(),
								content: z.string().nullish(),
								enable_rtl: z.boolean().nullish(),
								html_content: z.string().nullish(),
								version_number: z.int().nullish(),
								category_type: z.union([z.string(), z.number()]).nullish(),
								created_at: z.string().nullish(),
								modified_at: z.string().nullish(),
								status: z.union([z.string(), z.number()]).nullish(),
								content_type: z.union([z.string(), z.number()]).nullish(),
								current_workflow_status_id: z.string().nullish(),
								stale_status: z
									.looseObject({
										article_stale_status: z.json().nullish(),
										stale_reason: z.string().nullish(),
										expired_at: z.string().nullish(),
										is_from_document_settings: z.boolean().nullish(),
										expire_days: z.int().nullish(),
									})
									.nullish(),
								lang_code: z.string().nullish(),
								available_languages: z.array(z.json()).nullish(),
								settings: z
									.looseObject({
										seo_title: z.string().nullish(),
										description: z.string().nullish(),
										exclude_from_external_search: z.boolean().nullish(),
									})
									.nullish(),
								security_visibility: z
									.union([z.string(), z.number()])
									.nullish(),
								authors: z.array(z.json()).nullish(),
								articles: z.array(z.json()).nullish(),
								child_categories: z.array(z.json()).nullish(),
								custom_fields: z.array(z.json()).nullish(),
								custom_fields_data: z.json().nullish(),
							})
							.nullish(),
						article: z
							.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								content: z.string().nullish(),
								html_content: z.string().nullish(),
								category_id: z.string().nullish(),
								project_version_id: z.string().nullish(),
								version_number: z.int().nullish(),
								public_version: z.int().nullish(),
								latest_version: z.int().nullish(),
								enable_rtl: z.boolean().nullish(),
								hidden: z.boolean().nullish(),
								status: z.union([z.string(), z.number()]).nullish(),
								order: z.int().nullish(),
								created_by: z.string().nullish(),
								authors: z.array(z.json()).nullish(),
								created_at: z.string().nullish(),
								modified_at: z.string().nullish(),
								slug: z.string().nullish(),
								is_fall_back_content: z.boolean().nullish(),
								stale_status: z
									.looseObject({
										article_stale_status: z.json().nullish(),
										stale_reason: z.string().nullish(),
										expired_at: z.string().nullish(),
										is_from_document_settings: z.boolean().nullish(),
										expire_days: z.int().nullish(),
									})
									.nullish(),
								description: z.string().nullish(),
								category_type: z.union([z.string(), z.number()]).nullish(),
								content_type: z.union([z.string(), z.number()]).nullish(),
								is_shared_article: z.boolean().nullish(),
								translation_option: z.union([z.string(), z.number()]).nullish(),
								url: z.string().nullish(),
								current_workflow_status_id: z.string().nullish(),
								lang_code: z.string().nullish(),
								available_languages: z.array(z.json()).nullish(),
								settings: z
									.looseObject({
										seo_title: z.string().nullish(),
										description: z.string().nullish(),
										exclude_from_external_search: z.boolean().nullish(),
									})
									.nullish(),
								security_visibility: z
									.union([z.string(), z.number()])
									.nullish(),
								custom_fields: z.array(z.json()).nullish(),
								custom_fields_data: z.json().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Project/Document`,
			query: a.query,
			repeat: true,
		}),
	),
	'project.getExportStatus': operation(
		'Gets the status of an export',
		'read',
		z.strictObject({
			exportId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			status: z.union([z.string(), z.number()]).nullish(),
			download_url: z.string().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Project/Export/${encodeURIComponent(String(a['exportId']))}`,
		}),
	),
	'project.getImportStatus': operation(
		'Gets the status of an import',
		'read',
		z.strictObject({
			importId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			import_documentation_log: z
				.looseObject({
					new_versions: z.int().nullish(),
					categories: z.int().nullish(),
					articles: z.int().nullish(),
					languages: z.string().nullish(),
					messages: z
						.array(
							z.looseObject({
								message_type: z.json().nullish(),
								message: z.string().nullish(),
								cancel_operation: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Project/Import/${encodeURIComponent(String(a['importId']))}`,
		}),
	),
	'project.getAllSchemes': operation(
		'Gets all SSO schemes configured for the project',
		'read',
		z.strictObject({}),
		z.looseObject({
			schemes: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						sso_name: z.string().nullish(),
						project_id: z.string().nullish(),
						scheme_name: z.string().nullish(),
						display_name: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `/v2/Project/Schemes` }),
	),
	'project.getWorkflowStatusesByProjectId': operation(
		'Gets all workflow statuses for a project',
		'read',
		z.strictObject({
			query: z
				.strictObject({ workflowId: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							read_only: z.boolean().nullish(),
							make_comment_mandatory: z.boolean().nullish(),
						}),
					)
					.nullish(),
				workflow_id: z.string().nullish(),
				workflow_name: z.string().nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Project/workflow-statuses`,
			query: a.query,
			repeat: true,
		}),
	),
	'project.getWorkflows': operation(
		'Gets the workflows of a project',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							workflow_id: z.string().nullish(),
							workflow_name: z.string().nullish(),
							is_project_level: z.boolean().nullish(),
							statuses: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({ method: 'GET', path: `/v2/Project/workflows` }),
	),
	'project.export': operation(
		'Starts a new export',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				entity: z.string().min(1).optional(),
				version_id: z.array(z.string()).min(1).optional(),
				selected_languages: z
					.array(
						z.looseObject({
							code: z.string().optional(),
							version_id: z.string().optional(),
						}),
					)
					.min(1)
					.optional(),
				selected_categories: z
					.array(
						z.looseObject({
							language_id: z.string().optional(),
							version_id: z.string().optional(),
						}),
					)
					.min(1)
					.optional(),
				exclude_media_files: z.boolean().optional(),
				filter_by_article_modified_at: z
					.looseObject({
						after: z.string().optional(),
						before: z.string().optional(),
					})
					.optional(),
				export_type: z.enum(['json', 'webHelp']).optional(),
			}),
		}),
		z.looseObject({
			id: z.string().nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `/v2/Project/Export`, body: a.body }),
	),
	'project.import': operation(
		'Imports documentation',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				source_documentation_url: z.string().min(1).optional(),
				publish_article: z.boolean().optional(),
				import_by: z.string().min(1).optional(),
			}),
		}),
		z.looseObject({
			id: z.string().nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `/v2/Project/Import`, body: a.body }),
	),
	'projectVersions.getProjectVersions': operation(
		'Gets the list of workspaces (project versions) in the project',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							version_number: z.number().nullish(),
							base_version_number: z.number().nullish(),
							version_code_name: z.string().nullish(),
							is_main_version: z.boolean().nullish(),
							is_beta: z.boolean().nullish(),
							is_public: z.boolean().nullish(),
							is_deprecated: z.boolean().nullish(),
							created_at: z.string().nullish(),
							modified_at: z.string().nullish(),
							language_versions: z.array(z.json()).nullish(),
							slug: z.string().nullish(),
							order: z.int().nullish(),
							version_type: z.union([z.string(), z.number()]).nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({ method: 'GET', path: `/v2/ProjectVersions` }),
	),
	'projectVersions.searchProjectVersion': operation(
		'Searches for a phrase inside a workspace',
		'read',
		z.strictObject({
			projectVersionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					searchQuery: z.string().min(1).optional(),
					page: z.int().optional(),
					hitsPerPage: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						hits: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									content: z.string().nullish(),
									is_hidden: z.boolean().nullish(),
									tags: z.array(z.string()).nullish(),
									slug: z.string().nullish(),
									version: z.int().nullish(),
									article_id: z.string().nullish(),
									category_id: z.string().nullish(),
									is_category_hidden: z.boolean().nullish(),
									order: z.int().nullish(),
									is_draft: z.boolean().nullish(),
									is_unpublished: z.boolean().nullish(),
									exclude: z.boolean().nullish(),
									breadcrumb: z.string().nullish(),
									is_category: z.boolean().nullish(),
									attachment_ids: z.array(z.json()).nullish(),
									is_deleted: z.boolean().nullish(),
									is_folder_type_category: z.boolean().nullish(),
									updated_on_timestamp: z.number().nullish(),
									is_private: z.boolean().nullish(),
									language_id: z.string().nullish(),
									project_id: z.string().nullish(),
									is_latest_version: z.boolean().nullish(),
									contributors: z.array(z.string()).nullish(),
									is_shared_article: z.int().nullish(),
									lang_code: z.string().nullish(),
									category_unique_id: z.string().nullish(),
									unique_id: z.string().nullish(),
									deleted_by: z.string().nullish(),
									deleted_at: z.string().nullish(),
									is_git_hub_entity: z.boolean().nullish(),
									original_article_id: z.string().nullish(),
									object_id: z.string().nullish(),
									_snippet_result: z.json().nullish(),
									_highlight_result: z.json().nullish(),
								}),
							)
							.nullish(),
						nb_hits: z.int().nullish(),
						page: z.int().nullish(),
						nb_pages: z.int().nullish(),
						hits_per_page: z.int().nullish(),
						processing_time_ms: z.int().nullish(),
						query: z.string().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/ProjectVersions/${encodeURIComponent(String(a['projectVersionId']))}/${encodeURIComponent(String(a['langCode']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'projectVersions.getApiDefinitionId': operation(
		'Gets the list of API references within a workspace',
		'read',
		z.strictObject({
			projectVersionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
							upload_type: z.string().nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/ProjectVersions/${encodeURIComponent(String(a['projectVersionId']))}/apireferences`,
		}),
	),
	'projectVersions.getArticles': operation(
		'Gets the list of articles within a workspace',
		'read',
		z.strictObject({
			projectVersionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					langCode: z.string().min(1).optional(),
					page: z.int().optional(),
					hitsPerPage: z.int().optional(),
					securityVisibility: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							url: z.string().nullish(),
							exclude_from_external_search: z.boolean().nullish(),
							security_visibility: z.union([z.string(), z.number()]).nullish(),
							id: z.string().nullish(),
							title: z.string().nullish(),
							public_version: z.int().nullish(),
							latest_version: z.int().nullish(),
							language_code: z.string().nullish(),
							hidden: z.boolean().nullish(),
							status: z.union([z.string(), z.number()]).nullish(),
							order: z.int().nullish(),
							slug: z.string().nullish(),
							content_type: z.union([z.string(), z.number()]).nullish(),
							translation_option: z.union([z.string(), z.number()]).nullish(),
							is_shared_article: z.boolean().nullish(),
							created_at: z.string().nullish(),
							modified_at: z.string().nullish(),
							current_workflow_status_id: z.string().nullish(),
						}),
					)
					.nullish(),
				pagination: z
					.looseObject({
						page: z.int().nullish(),
						hits_per_page: z.int().nullish(),
						has_more: z.boolean().nullish(),
						result_count: z.int().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/ProjectVersions/${encodeURIComponent(String(a['projectVersionId']))}/articles`,
			query: a.query,
			repeat: true,
		}),
	),
	'projectVersions.getCategories': operation(
		'Gets the category hierarchy within a workspace',
		'read',
		z.strictObject({
			projectVersionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					excludeArticles: z.boolean().optional(),
					langCode: z.string().min(1).optional(),
					includeCategoryDescription: z.boolean().optional(),
					securityVisibility: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							articles: z.array(z.json()).nullish(),
							child_categories: z.array(z.json()).nullish(),
							exclude_from_external_search: z.boolean().nullish(),
							security_visibility: z.union([z.string(), z.number()]).nullish(),
							id: z.string().nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							project_version_id: z.string().nullish(),
							order: z.int().nullish(),
							parent_category_id: z.string().nullish(),
							hidden: z.boolean().nullish(),
							icon: z.string().nullish(),
							slug: z.string().nullish(),
							language_code: z.string().nullish(),
							category_type: z.union([z.string(), z.number()]).nullish(),
							created_at: z.string().nullish(),
							modified_at: z.string().nullish(),
							status: z.union([z.string(), z.number()]).nullish(),
							content_type: z.union([z.string(), z.number()]).nullish(),
							current_workflow_status_id: z.string().nullish(),
							workflow_id: z.string().nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/ProjectVersions/${encodeURIComponent(String(a['projectVersionId']))}/categories`,
			query: a.query,
			repeat: true,
		}),
	),
	'projectVersions.postPublicAISearchAnswerFeedback': operation(
		'Provides feedback for an AI assistive search response',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				entity_id: z.string().min(1).optional(),
				is_liked: z.boolean().optional(),
				comments: z.string().min(1).optional(),
				notify_me_about_changes: z.boolean().optional(),
				feedback_provider_email: z.string().min(1).optional(),
				additional_feedback_info: z
					.looseObject({
						need_more_information: z.boolean().optional(),
						difficult_to_understand: z.boolean().optional(),
						irrelevant_content: z.boolean().optional(),
						incorrect_source_reference: z.boolean().optional(),
						missing_information: z.boolean().optional(),
						dont_like_style: z.boolean().optional(),
						others: z.boolean().optional(),
						comments: z.boolean().optional(),
					})
					.optional(),
				feedback_sub_type: z
					.enum(['aiSearchAnswered', 'aiSearchUnanswered'])
					.optional(),
			}),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			context: z
				.looseObject({
					extension_data: z.json().nullish(),
					caller_reference: z.string().nullish(),
				})
				.nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			feature_explorer_status: z
				.looseObject({
					feature_usage_score: z.number().nullish(),
					section: z.string().nullish(),
					feature_id: z.string().nullish(),
					feature_name: z.string().nullish(),
					advanced_feature_user_role: z.string().nullish(),
					feature_explorer_user_analytics: z
						.looseObject({
							id: z.string().nullish(),
							project_id: z.string().nullish(),
							user_id: z.string().nullish(),
							trophy_status: z
								.looseObject({
									first: z.boolean().nullish(),
									second: z.boolean().nullish(),
									third: z.boolean().nullish(),
									fourth: z.boolean().nullish(),
								})
								.nullish(),
							show_default: z.boolean().nullish(),
							show_advanced_section_popup: z.boolean().nullish(),
							hide_popup: z.boolean().nullish(),
							hide_popup_date: z.string().nullish(),
							is_advanced_section_unlocked: z.boolean().nullish(),
							usage_score: z.number().nullish(),
							features: z.array(z.json()).nullish(),
							is_closed_content_reuse_info: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			custom_page_element: z
				.looseObject({
					element_type: z.string().nullish(),
					element_name: z.string().nullish(),
					element_guid: z.string().nullish(),
					display_name: z.string().nullish(),
					view_styles: z.json().nullish(),
					view_properties: z.json().nullish(),
					editable_properties: z
						.array(
							z.looseObject({
								element_name: z.string().nullish(),
								element_type: z.json().nullish(),
								label: z.string().nullish(),
								value: z.string().nullish(),
								view_form_control: z.json().nullish(),
								editable_properties: z.json().nullish(),
								element_guid: z.string().nullish(),
								children: z.array(z.json()).nullish(),
								edit_component_style_properties: z.json().nullish(),
								edit_component_properties: z.json().nullish(),
							}),
						)
						.nullish(),
					children: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/ProjectVersions/ask-ai-feedback`,
			body: a.body,
		}),
	),
	'projectVersions.getPublicAISearchAnswer': operation(
		'Performs an AI assistive search within a workspace',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				prompt: z.string().min(1).optional(),
				version_id: z.string().min(1).optional(),
				language_code: z.string().min(1).optional(),
				enable_citation: z.boolean().optional(),
				response_tone: z
					.enum([
						'default',
						'professional',
						'friendly',
						'casual',
						'straightforward',
						'confident',
					])
					.optional(),
				response_length: z
					.enum(['default', 'longAndDetailed', 'shortAndConcise'])
					.optional(),
			}),
		}),
		z.looseObject({
			prompt: z.string().nullish(),
			result: z.string().nullish(),
			reference_articles: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						citation_id: z.string().nullish(),
						category_id: z.string().nullish(),
						category_title: z.string().nullish(),
						category_slug: z.string().nullish(),
						version_name: z.string().nullish(),
						version_slug: z.string().nullish(),
						article_id: z.string().nullish(),
						article_title: z.string().nullish(),
						article_slug: z.string().nullish(),
						version_display_name: z.string().nullish(),
						language_code: z.string().nullish(),
						data_source_type: z.union([z.string(), z.number()]).nullish(),
						external_source_link: z.string().nullish(),
						external_source_name: z.string().nullish(),
						external_source_id: z.string().nullish(),
						external_source_record_id: z.string().nullish(),
						external_source_type: z.string().nullish(),
						is_attachment: z.boolean().nullish(),
						attachment_url: z.string().nullish(),
						attachment_title: z.string().nullish(),
						document_url: z.string().nullish(),
					}),
				)
				.nullish(),
			limit_exceeded: z.boolean().nullish(),
			analytics_id: z.string().nullish(),
			remaining_credits: z.int().nullish(),
			extension_data: z.json().nullish(),
			context: z
				.looseObject({
					extension_data: z.json().nullish(),
					caller_reference: z.string().nullish(),
				})
				.nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			feature_explorer_status: z
				.looseObject({
					feature_usage_score: z.number().nullish(),
					section: z.string().nullish(),
					feature_id: z.string().nullish(),
					feature_name: z.string().nullish(),
					advanced_feature_user_role: z.string().nullish(),
					feature_explorer_user_analytics: z
						.looseObject({
							id: z.string().nullish(),
							project_id: z.string().nullish(),
							user_id: z.string().nullish(),
							trophy_status: z
								.looseObject({
									first: z.boolean().nullish(),
									second: z.boolean().nullish(),
									third: z.boolean().nullish(),
									fourth: z.boolean().nullish(),
								})
								.nullish(),
							show_default: z.boolean().nullish(),
							show_advanced_section_popup: z.boolean().nullish(),
							hide_popup: z.boolean().nullish(),
							hide_popup_date: z.string().nullish(),
							is_advanced_section_unlocked: z.boolean().nullish(),
							usage_score: z.number().nullish(),
							features: z.array(z.json()).nullish(),
							is_closed_content_reuse_info: z.boolean().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			custom_page_element: z
				.looseObject({
					element_type: z.string().nullish(),
					element_name: z.string().nullish(),
					element_guid: z.string().nullish(),
					display_name: z.string().nullish(),
					view_styles: z.json().nullish(),
					view_properties: z.json().nullish(),
					editable_properties: z
						.array(
							z.looseObject({
								element_name: z.string().nullish(),
								element_type: z.json().nullish(),
								label: z.string().nullish(),
								value: z.string().nullish(),
								view_form_control: z.json().nullish(),
								editable_properties: z.json().nullish(),
								element_guid: z.string().nullish(),
								children: z.array(z.json()).nullish(),
								edit_component_style_properties: z.json().nullish(),
								edit_component_properties: z.json().nullish(),
							}),
						)
						.nullish(),
					children: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `/v2/ProjectVersions/ask-eddy`,
			body: a.body,
		}),
	),
	'readers.getAllReaders': operation(
		'Gets all available readers from the project',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					offSet: z.int().optional(),
					searchEmail: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				reader_id: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				access_scope: z
					.looseObject({
						access_level: z.union([z.string(), z.number()]).nullish(),
						categories: z
							.array(
								z.looseObject({
									category_id: z.string().nullish(),
									project_version_id: z.string().nullish(),
									language_code: z.string().nullish(),
								}),
							)
							.nullish(),
						project_versions: z.array(z.string()).nullish(),
						languages: z
							.array(
								z.looseObject({
									project_version_id: z.string().nullish(),
									language_code: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				associated_reader_groups: z.array(z.string()).nullish(),
				is_invite_sso_user: z.boolean().nullish(),
				last_login_at: z.string().nullish(),
			})
			.refine((a) => a['reader_id'] != null),
		(a) => ({
			method: 'GET',
			path: `/v2/Readers`,
			query: a.query,
			repeat: true,
		}),
	),
	'readers.addReader': operation(
		'Adds a new reader',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				first_name: z.string().min(1).optional(),
				last_name: z.string().min(1).optional(),
				email_id: z.string().min(1),
				associated_reader_groups: z.array(z.string()).min(1).optional(),
				access_scope: z
					.looseObject({
						access_level: z.enum([
							'none',
							'category',
							'version',
							'project',
							'language',
							'article',
							'workspace',
							'guides',
							'guideCategories',
							'knowledgeBaseDisabled',
						]),
						categories: z
							.array(
								z.looseObject({
									project_version_id: z.string(),
									category_id: z.string(),
									language_code: z.string(),
								}),
							)
							.min(1)
							.optional(),
						project_versions: z.array(z.string()).min(1).optional(),
						languages: z
							.array(
								z.looseObject({
									project_version_id: z.string(),
									language_code: z.string(),
								}),
							)
							.min(1)
							.optional(),
					})
					.optional(),
				is_sso_user: z.boolean().optional(),
				scheme_name: z.string().min(1).optional(),
				skip_sso_invitation_email: z.boolean().optional(),
				invited_by: z.string().min(1),
			}),
		}),
		z.looseObject({
			result: z.string().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `/v2/Readers`, body: a.body }),
	),
	'readers.getAllReaderGroups': operation(
		'Gets all reader groups',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					offSet: z.int().optional(),
					excludeReaders: z.boolean().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			result: z
				.array(
					z.looseObject({
						reader_group_id: z.string().nullish(),
						title: z.string().nullish(),
						description: z.string().nullish(),
						associated_readers: z.array(z.string()).nullish(),
						associated_invited_sso_users: z.array(z.string()).nullish(),
						access_scope: z
							.looseObject({
								access_level: z.json().nullish(),
								categories: z.array(z.json()).nullish(),
								project_versions: z.array(z.string()).nullish(),
								languages: z.array(z.json()).nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Readers/groups`,
			query: a.query,
			repeat: true,
		}),
	),
	'readers.addReaderGroup': operation(
		'Adds a new reader group',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				title: z.string().min(1),
				description: z.string().min(1).optional(),
				associated_readers: z.array(z.string()).min(1).optional(),
				access_scope: z.looseObject({
					access_level: z.enum([
						'none',
						'category',
						'version',
						'project',
						'language',
						'article',
						'workspace',
						'guides',
						'guideCategories',
						'knowledgeBaseDisabled',
					]),
					categories: z
						.array(
							z.looseObject({
								project_version_id: z.string(),
								category_id: z.string(),
								language_code: z.string(),
							}),
						)
						.min(1)
						.optional(),
					project_versions: z.array(z.string()).min(1).optional(),
					languages: z
						.array(
							z.looseObject({
								project_version_id: z.string(),
								language_code: z.string(),
							}),
						)
						.min(1)
						.optional(),
				}),
				associated_invited_sso_users: z.array(z.string()).min(1).optional(),
			}),
		}),
		z.looseObject({
			result: z.string().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `/v2/Readers/groups`, body: a.body }),
	),
	'readers.getReaderGroupById': operation(
		'Gets a reader group via group id',
		'read',
		z.strictObject({
			groupId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ offSet: z.int().optional() }).optional(),
		}),
		z.looseObject({
			result: z
				.looseObject({
					reader_group_id: z.string().nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					associated_readers: z.array(z.string()).nullish(),
					associated_invited_sso_users: z.array(z.string()).nullish(),
					access_scope: z
						.looseObject({
							access_level: z.union([z.string(), z.number()]).nullish(),
							categories: z.array(z.json()).nullish(),
							project_versions: z.array(z.string()).nullish(),
							languages: z.array(z.json()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Readers/groups/${encodeURIComponent(String(a['groupId']))}`,
			query: a.query,
			repeat: true,
		}),
	),
	'readers.updateReaderGroup': operation(
		'Updates a reader group',
		'write',
		z.strictObject({
			groupId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1),
				description: z.string().min(1).optional(),
				associated_readers: z.array(z.string()).min(1).optional(),
				access_scope: z.looseObject({
					access_level: z.enum([
						'none',
						'category',
						'version',
						'project',
						'language',
						'article',
						'workspace',
						'guides',
						'guideCategories',
						'knowledgeBaseDisabled',
					]),
					categories: z
						.array(
							z.looseObject({
								project_version_id: z.string(),
								category_id: z.string(),
								language_code: z.string(),
							}),
						)
						.min(1)
						.optional(),
					project_versions: z.array(z.string()).min(1).optional(),
					languages: z
						.array(
							z.looseObject({
								project_version_id: z.string(),
								language_code: z.string(),
							}),
						)
						.min(1)
						.optional(),
				}),
				associated_invited_sso_users: z.array(z.string()).min(1).optional(),
			}),
		}),
		z.looseObject({
			result: z.boolean().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Readers/groups/${encodeURIComponent(String(a['groupId']))}`,
			body: a.body,
		}),
	),
	'readers.deleteReaderGroup': operation(
		'Deletes a reader group',
		'destructive',
		z.strictObject({
			groupId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Readers/groups/${encodeURIComponent(String(a['groupId']))}`,
		}),
	),
	'readers.updateReader': operation(
		'Updates a reader',
		'write',
		z.strictObject({
			readerId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				first_name: z.string().min(1).optional(),
				last_name: z.string().min(1).optional(),
				associated_reader_groups: z.array(z.string()),
				access_scope: z.looseObject({
					access_level: z.enum([
						'none',
						'category',
						'version',
						'project',
						'language',
						'article',
						'workspace',
						'guides',
						'guideCategories',
						'knowledgeBaseDisabled',
					]),
					categories: z
						.array(
							z.looseObject({
								project_version_id: z.string(),
								category_id: z.string(),
								language_code: z.string(),
							}),
						)
						.min(1)
						.optional(),
					project_versions: z.array(z.string()).min(1).optional(),
					languages: z
						.array(
							z.looseObject({
								project_version_id: z.string(),
								language_code: z.string(),
							}),
						)
						.min(1)
						.optional(),
				}),
				is_invitation_id: z.boolean().optional(),
				sso_user_type: z
					.enum(['normalUser', 'ssoUser', 'ssoUserInvited'])
					.optional(),
			}),
		}),
		z.looseObject({
			result: z.boolean().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Readers/${encodeURIComponent(String(a['readerId']))}`,
			body: a.body,
		}),
	),
	'readers.deleteReader': operation(
		'Deletes a reader from the project',
		'destructive',
		z.strictObject({
			readerId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Readers/${encodeURIComponent(String(a['readerId']))}`,
		}),
	),
	'readers.deleteJWTReaders': operation(
		'Deletes JWT readers from the project',
		'destructive',
		z.strictObject({
			query: z
				.strictObject({ emailIds: z.array(z.string()).min(1).optional() })
				.optional(),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Readers/JWT`,
			query: a.query,
			repeat: true,
		}),
	),
	'teams.addTeamAccount': operation(
		'Adds a new team account',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				email_id: z.string().min(1),
				first_name: z.string().min(1).optional(),
				last_name: z.string().min(1).optional(),
				invited_by: z.string().min(1),
				is_sso_user: z.boolean().optional(),
				scheme_name: z.string().min(1).optional(),
				skip_sso_invitation_email: z.boolean().optional(),
				associated_portal_role_id: z.string().min(1),
				content_permissions: z
					.array(
						z.looseObject({
							associated_content_role_id: z.string(),
							access_scope: z.looseObject({
								access_level: z.json(),
								categories: z.array(z.json()).min(1).optional(),
								project_versions: z.array(z.string()).min(1).optional(),
								languages: z.array(z.json()).min(1).optional(),
							}),
						}),
					)
					.min(1),
				associated_groups: z.array(z.string()).min(1).optional(),
			}),
		}),
		z.looseObject({
			result: z.looseObject({ id: z.string().nullish() }).nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `/v2/Teams`, body: a.body }),
	),
	'teams.getUserById': operation(
		'Gets complete team account details by ID. A reader\'s id, or an id not in the project, gets `success: false` with "The user id {userId} does not exist."',
		'read',
		z.strictObject({
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			result: z
				.looseObject({
					user_id: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email_id: z.string().nullish(),
					profile_logo_url: z.string().nullish(),
					last_login_at: z.string().nullish(),
					portal_role: z
						.looseObject({
							role_id: z.string().nullish(),
							role_name: z.string().nullish(),
						})
						.nullish(),
					content_roles: z
						.array(
							z.looseObject({
								version_access: z.json().nullish(),
								language_access: z.json().nullish(),
								category_access: z.json().nullish(),
								article_access: z.json().nullish(),
								access_scope_level: z.json().nullish(),
								role_id: z.string().nullish(),
								role_name: z.string().nullish(),
							}),
						)
						.nullish(),
					associated_groups: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								title: z.string().nullish(),
								description: z.string().nullish(),
								content_role_infos: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'GET',
			path: `/v2/Teams/${encodeURIComponent(String(a['userId']))}`,
		}),
	),
	'teams.deleteUser': operation(
		'Deletes a team account with an ID. A reader\'s id, or a pending reader invitation\'s id, gets `success: false` with "Invalid Team Account id: {userId}" and nothing is deleted.',
		'destructive',
		z.strictObject({
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.looseObject({
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'DELETE',
			path: `/v2/Teams/${encodeURIComponent(String(a['userId']))}`,
		}),
	),
	'teams.emailExists': operation(
		'Checks if an email already exists in the project',
		'read',
		z.strictObject({
			query: z.strictObject({
				emailId: z.string().min(1),
				isAnSsoUser: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						exists: z.boolean().nullish(),
						user_id: z.string().nullish(),
					})
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Teams/email-exists`,
			query: a.query,
			repeat: true,
		}),
	),
	'teams.getAllUserGroups': operation(
		'Gets all team groups',
		'read',
		z.strictObject({}),
		z.looseObject({
			result: z
				.array(
					z.looseObject({
						group_id: z.string().nullish(),
						title: z.string().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `/v2/Teams/groups` }),
	),
	'teams.getAllRoles': operation(
		'Gets all available roles, including default and custom roles',
		'read',
		z.strictObject({}),
		z.looseObject({
			result: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						title: z.string().nullish(),
						description: z.string().nullish(),
						is_system_role: z.boolean().nullish(),
						role_type: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `/v2/Teams/roles` }),
	),
	'teams.editContentRole': operation(
		'Updates the content roles of an individual team account',
		'destructive',
		z.strictObject({
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				content_permissions: z
					.array(
						z.looseObject({
							associated_content_role_id: z.string(),
							access_scope: z.looseObject({
								access_level: z.json(),
								categories: z.array(z.json()).min(1).optional(),
								project_versions: z.array(z.string()).min(1).optional(),
								languages: z.array(z.json()).min(1).optional(),
							}),
						}),
					)
					.min(1),
				is_invitation_id: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			result: z.boolean().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Teams/${encodeURIComponent(String(a['userId']))}/content`,
			body: a.body,
		}),
	),
	'teams.editUserGroups': operation(
		'Modifies the groups associated with a team account',
		'destructive',
		z.strictObject({
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				associated_groups: z.array(z.string()),
				is_invitation_id: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			result: z.boolean().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Teams/${encodeURIComponent(String(a['userId']))}/groups`,
			body: a.body,
		}),
	),
	'teams.editPortalRole': operation(
		'Updates the portal role of an individual team account',
		'destructive',
		z.strictObject({
			userId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				associated_portal_role_id: z.string().min(1),
				is_invitation_id: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			result: z.boolean().nullish(),
			extension_data: z.json().nullish(),
			success: z.literal(true),
			errors: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						stack_trace: z.string().nullish(),
						description: z.string().nullish(),
						error_code: z.string().nullish(),
						custom_data: z.json().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
						warning_code: z.string().nullish(),
					}),
				)
				.nullish(),
			information: z
				.array(
					z.looseObject({
						extension_data: z.json().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			method: 'PUT',
			path: `/v2/Teams/${encodeURIComponent(String(a['userId']))}/portal`,
			body: a.body,
		}),
	),
	'translations.getArticlesForTranslation': operation(
		'Gets articles by translation status',
		'read',
		z.strictObject({
			projectVersionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			langCode: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					status: z
						.enum(['none', 'needTranslation', 'translated', 'inProgress'])
						.optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							category_id: z.string().nullish(),
						}),
					)
					.nullish(),
				extension_data: z.json().nullish(),
				success: z.literal(true),
				errors: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							stack_trace: z.string().nullish(),
							description: z.string().nullish(),
							error_code: z.string().nullish(),
							custom_data: z.json().nullish(),
						}),
					)
					.nullish(),
				warnings: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
							warning_code: z.string().nullish(),
						}),
					)
					.nullish(),
				information: z
					.array(
						z.looseObject({
							extension_data: z.json().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => 'data' in a || 'result' in a),
		(a) => ({
			method: 'GET',
			path: `/v2/Translations/${encodeURIComponent(String(a['projectVersionId']))}/${encodeURIComponent(String(a['langCode']))}`,
			query: a.query,
			repeat: true,
		}),
	),
};
export const document360Endpoints = {
	teams: {
		getAllTeamAccounts: operations['teams.getAllTeamAccounts'].endpoint,
		addTeamAccount: operations['teams.addTeamAccount'].endpoint,
		getUserById: operations['teams.getUserById'].endpoint,
		deleteUser: operations['teams.deleteUser'].endpoint,
		emailExists: operations['teams.emailExists'].endpoint,
		getAllUserGroups: operations['teams.getAllUserGroups'].endpoint,
		getAllRoles: operations['teams.getAllRoles'].endpoint,
		editContentRole: operations['teams.editContentRole'].endpoint,
		editUserGroups: operations['teams.editUserGroups'].endpoint,
		editPortalRole: operations['teams.editPortalRole'].endpoint,
	},
	aPIReferences: {
		getApiReferenceLogs:
			operations['aPIReferences.getApiReferenceLogs'].endpoint,
		getApiReferenceErrorAndWarningLogs:
			operations['aPIReferences.getApiReferenceErrorAndWarningLogs'].endpoint,
		getJobStatus: operations['aPIReferences.getJobStatus'].endpoint,
		addApiDocumentation:
			operations['aPIReferences.addApiDocumentation'].endpoint,
		resyncApiDocumentation:
			operations['aPIReferences.resyncApiDocumentation'].endpoint,
		deleteApiReference: operations['aPIReferences.deleteApiReference'].endpoint,
		importApiDocumentationAsync:
			operations['aPIReferences.importApiDocumentationAsync'].endpoint,
		resyncApiDocumentationAsync:
			operations['aPIReferences.resyncApiDocumentationAsync'].endpoint,
		publishArticles: operations['aPIReferences.publishArticles'].endpoint,
	},
	articles: {
		getByUrl: operations['articles.getByUrl'].endpoint,
		createArticle: operations['articles.createArticle'].endpoint,
		getArticle: operations['articles.getArticle'].endpoint,
		updateArticle: operations['articles.updateArticle'].endpoint,
		getArticleSettingsWithLangCode:
			operations['articles.getArticleSettingsWithLangCode'].endpoint,
		updateArticleSettingsWithLangCode:
			operations['articles.updateArticleSettingsWithLangCode'].endpoint,
		getArticleVersionsWithLangCode:
			operations['articles.getArticleVersionsWithLangCode'].endpoint,
		getArticleVersionWithLangCode:
			operations['articles.getArticleVersionWithLangCode'].endpoint,
		getArticleSettings: operations['articles.getArticleSettings'].endpoint,
		updateArticleSettings:
			operations['articles.updateArticleSettings'].endpoint,
		getArticleVersions: operations['articles.getArticleVersions'].endpoint,
		getArticleVersion: operations['articles.getArticleVersion'].endpoint,
		publishArticleWithLangCode:
			operations['articles.publishArticleWithLangCode'].endpoint,
		unpublishArticleWithLangCode:
			operations['articles.unpublishArticleWithLangCode'].endpoint,
		publishArticle: operations['articles.publishArticle'].endpoint,
		bulkCreateArticle: operations['articles.bulkCreateArticle'].endpoint,
		bulkPublishArticle: operations['articles.bulkPublishArticle'].endpoint,
		bulkUnpublishArticle: operations['articles.bulkUnpublishArticle'].endpoint,
		updateArticleWorkflowStatus:
			operations['articles.updateArticleWorkflowStatus'].endpoint,
		updateArticleDescriptionWithLangCode:
			operations['articles.updateArticleDescriptionWithLangCode'].endpoint,
		forkArticleVersion: operations['articles.forkArticleVersion'].endpoint,
		updateArticleDescription:
			operations['articles.updateArticleDescription'].endpoint,
		bulkUpdateArticle: operations['articles.bulkUpdateArticle'].endpoint,
		delete: operations['articles.delete'].endpoint,
		deleteArticleVersionWithLangCode:
			operations['articles.deleteArticleVersionWithLangCode'].endpoint,
		deleteArticleVersion: operations['articles.deleteArticleVersion'].endpoint,
		bulkDeleteArticles: operations['articles.bulkDeleteArticles'].endpoint,
		bulkDeleteArticleVersions:
			operations['articles.bulkDeleteArticleVersions'].endpoint,
	},
	categories: {
		getByUrl: operations['categories.getByUrl'].endpoint,
		addCategory: operations['categories.addCategory'].endpoint,
		getCategory: operations['categories.getCategory'].endpoint,
		updateCategory: operations['categories.updateCategory'].endpoint,
		deleteCategory: operations['categories.deleteCategory'].endpoint,
		getCategorySettingsWithLangCode:
			operations['categories.getCategorySettingsWithLangCode'].endpoint,
		updateCategorySettingsWithLangCode:
			operations['categories.updateCategorySettingsWithLangCode'].endpoint,
		getCategoryDataVersionsWithLangCode:
			operations['categories.getCategoryDataVersionsWithLangCode'].endpoint,
		getCategoryData: operations['categories.getCategoryData'].endpoint,
		updateCategoryContent:
			operations['categories.updateCategoryContent'].endpoint,
		getCategorySettings: operations['categories.getCategorySettings'].endpoint,
		updateCategorySettings:
			operations['categories.updateCategorySettings'].endpoint,
		getCategoryDataVersions:
			operations['categories.getCategoryDataVersions'].endpoint,
		getCategoryDataByVersionWithLangCode:
			operations['categories.getCategoryDataByVersionWithLangCode'].endpoint,
		getCategoryDataByVersion:
			operations['categories.getCategoryDataByVersion'].endpoint,
		publishCategoryWithLangCode:
			operations['categories.publishCategoryWithLangCode'].endpoint,
		unpublishCategoryWithLangCode:
			operations['categories.unpublishCategoryWithLangCode'].endpoint,
		publishCategory: operations['categories.publishCategory'].endpoint,
		bulkCreateCategory: operations['categories.bulkCreateCategory'].endpoint,
		bulkPublishCategories:
			operations['categories.bulkPublishCategories'].endpoint,
		bulkUnpublishCategories:
			operations['categories.bulkUnpublishCategories'].endpoint,
		updateCategoryWorkflowStatus:
			operations['categories.updateCategoryWorkflowStatus'].endpoint,
		updateCategoryDescriptionWithLangCode:
			operations['categories.updateCategoryDescriptionWithLangCode'].endpoint,
		forkCategoryVersion: operations['categories.forkCategoryVersion'].endpoint,
		updateCategoryType: operations['categories.updateCategoryType'].endpoint,
		updateCategoryDescription:
			operations['categories.updateCategoryDescription'].endpoint,
		bulkUpdateCategoryContent:
			operations['categories.bulkUpdateCategoryContent'].endpoint,
		deleteCategoryVersionWithLangCode:
			operations['categories.deleteCategoryVersionWithLangCode'].endpoint,
		deleteCategoryVersion:
			operations['categories.deleteCategoryVersion'].endpoint,
		bulkDeleteCategoryVersions:
			operations['categories.bulkDeleteCategoryVersions'].endpoint,
	},
	customField: {
		getCustomFieldDefinitions:
			operations['customField.getCustomFieldDefinitions'].endpoint,
	},
	drive: {
		getFolders: operations['drive.getFolders'].endpoint,
		addFolders: operations['drive.addFolders'].endpoint,
		updateFolder: operations['drive.updateFolder'].endpoint,
		getMediaFolderInfo: operations['drive.getMediaFolderInfo'].endpoint,
		deleteFolder: operations['drive.deleteFolder'].endpoint,
		getMediaFileDetails: operations['drive.getMediaFileDetails'].endpoint,
		updateFile: operations['drive.updateFile'].endpoint,
		deleteFiles: operations['drive.deleteFiles'].endpoint,
		getTaskStatus: operations['drive.getTaskStatus'].endpoint,
		getMediaFilesInArticle: operations['drive.getMediaFilesInArticle'].endpoint,
		searchInDrive: operations['drive.searchInDrive'].endpoint,
		copyFileAndFolder: operations['drive.copyFileAndFolder'].endpoint,
		addFileTags: operations['drive.addFileTags'].endpoint,
		deleteTagsInFiles: operations['drive.deleteTagsInFiles'].endpoint,
		addFiles: operations['drive.addFiles'].endpoint,
	},
	language: { getLanguage: operations['language.getLanguage'].endpoint },
	project: {
		getDocumentByUrl: operations['project.getDocumentByUrl'].endpoint,
		getExportStatus: operations['project.getExportStatus'].endpoint,
		getImportStatus: operations['project.getImportStatus'].endpoint,
		getAllSchemes: operations['project.getAllSchemes'].endpoint,
		getWorkflowStatusesByProjectId:
			operations['project.getWorkflowStatusesByProjectId'].endpoint,
		getWorkflows: operations['project.getWorkflows'].endpoint,
		export: operations['project.export'].endpoint,
		import: operations['project.import'].endpoint,
	},
	projectVersions: {
		getProjectVersions:
			operations['projectVersions.getProjectVersions'].endpoint,
		searchProjectVersion:
			operations['projectVersions.searchProjectVersion'].endpoint,
		getApiDefinitionId:
			operations['projectVersions.getApiDefinitionId'].endpoint,
		getArticles: operations['projectVersions.getArticles'].endpoint,
		getCategories: operations['projectVersions.getCategories'].endpoint,
		postPublicAISearchAnswerFeedback:
			operations['projectVersions.postPublicAISearchAnswerFeedback'].endpoint,
		getPublicAISearchAnswer:
			operations['projectVersions.getPublicAISearchAnswer'].endpoint,
	},
	readers: {
		getAllReaders: operations['readers.getAllReaders'].endpoint,
		addReader: operations['readers.addReader'].endpoint,
		getAllReaderGroups: operations['readers.getAllReaderGroups'].endpoint,
		addReaderGroup: operations['readers.addReaderGroup'].endpoint,
		getReaderGroupById: operations['readers.getReaderGroupById'].endpoint,
		updateReaderGroup: operations['readers.updateReaderGroup'].endpoint,
		deleteReaderGroup: operations['readers.deleteReaderGroup'].endpoint,
		updateReader: operations['readers.updateReader'].endpoint,
		deleteReader: operations['readers.deleteReader'].endpoint,
		deleteJWTReaders: operations['readers.deleteJWTReaders'].endpoint,
	},
	translations: {
		getArticlesForTranslation:
			operations['translations.getArticlesForTranslation'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const document360EndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const document360EndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const document360EndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const document360EndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
