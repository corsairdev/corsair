import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { WorkatoContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		WorkatoContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Workato input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		// An error-only envelope is not a successful result, even with HTTP 200.
		if (
			!result.success ||
			(result.data &&
				typeof result.data === 'object' &&
				'error' in result.data &&
				Object.keys(result.data).length === 1 &&
				result.data.error != null)
		)
			throw new Error(
				'Unexpected Workato response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const segment = z
	.string()
	.min(1)
	.refine((v) => !['.', '..'].includes(v) && !/[\/\\\x00-\x1f]/.test(v));

const lookupCriteria = z
	.record(z.string().min(1), z.string())
	.refine((by) => Object.keys(by).length > 0);
function lookupQuery(by: Record<string, string> = {}) {
	return Object.fromEntries(
		Object.entries(by).map(([column, value]) => ['by[' + column + ']', value]),
	);
}
const rowData = z.record(z.string(), z.json());
const operations = {
	'users.getDetails': operation(
		'Get details',
		'read',
		z.strictObject({}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			avatar_url: z.string().nullish(),
			recipes_count: z.number().nullish(),
			interested_applications: z.array(z.json()).nullish(),
			last_seen: z.string().nullish(),
			contact_phone: z.json().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			active_recipes_count: z.number().nullish(),
			root_folder_id: z.number().nullish(),
			plan_id: z.string().nullish(),
			current_billing_period_start: z.string().nullish(),
			current_billing_period_end: z.string().nullish(),
			team_name: z.string().nullish(),
			environment_name: z.string().nullish(),
		}),
		(a) => ({ path: `/api/users/me` }),
	),
	'accountProperties.listPropertiesByPrefix': operation(
		'List properties by prefix',
		'read',
		z.strictObject({ prefix: z.string() }),
		z.record(z.string(), z.string()),
		(a) => ({ path: `/api/properties`, query: { prefix: a['prefix'] } }),
	),
	'agentStudio.listGenies': operation(
		'List genies',
		'read',
		z.strictObject({
			folder_id: z.string().optional(),
			project_id: z.string().optional(),
			state: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.array(
			z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				state: z.string().nullish(),
				folder_id: z.number().nullish(),
				instructions: z.string().nullish(),
				ai_provider: z.string().nullish(),
				chat_interface: z.string().nullish(),
				channel_mode: z.string().nullish(),
				channel_scope: z.string().nullish(),
				response_mode: z.string().nullish(),
				channel_whitelist: z.array(z.json()).nullish(),
				triggers: z
					.array(
						z.looseObject({
							id: z.string(),
							platform: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
							shared_account_id: z.number().nullish(),
							custom_oauth_key_id: z.number().nullish(),
							channel_mode: z.string().nullish(),
							channel_scope: z.string().nullish(),
							response_mode: z.string().nullish(),
							channel_whitelist: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				skills_count: z.number().nullish(),
				knowledge_bases_count: z.number().nullish(),
				user_groups_count: z.number().nullish(),
				active_recipes_count: z.number().nullish(),
				inactive_skills_count: z.number().nullish(),
				code_interpreter_enabled: z.boolean().nullish(),
				logo_url: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/api/agentic/genies`,
			query: {
				folder_id: a['folder_id'],
				project_id: a['project_id'],
				state: a['state'],
				page: a['page'],
				per_page: a['per_page'],
			},
		}),
	),
	'agentStudio.listGenieClients': operation(
		'List genie clients',
		'read',
		z.strictObject({ genie_id: z.string().optional() }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					client_id: z.string().nullish(),
					client_name: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					base_host: z.string().nullish(),
					activated_at: z.json().nullish(),
					ip_allow_list: z.array(z.json()).nullish(),
					genie_ids: z.array(z.string()).nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/agentic/genies/clients`,
			query: { genie_id: a['genie_id'] },
		}),
	),
	'agentStudio.getAGenieClient': operation(
		'Get a genie client',
		'read',
		z.strictObject({ client_id: segment }),
		z.looseObject({
			data: z.looseObject({
				client_id: z.string().nullish(),
				client_name: z.string().nullish(),
				status: z.string(),
				type: z.string().nullish(),
				base_host: z.string().nullish(),
				activated_at: z.json().nullish(),
				ip_allow_list: z.array(z.json()).nullish(),
				genie_ids: z.array(z.string()).nullish(),
			}),
		}),
		(a) => ({
			path: `/api/agentic/genies/clients/${encodeURIComponent(a['client_id'])}`,
		}),
	),
	'agentStudio.listChatInterfaceTriggers': operation(
		'List chat interface triggers',
		'read',
		z.strictObject({
			genie_id: segment,
			query: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
					connection_id: z.number().nullish(),
					channel_mode: z.string().nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['genie_id'])}/interfaces`,
			query: { query: a['query'], page: a['page'], per_page: a['per_page'] },
		}),
	),
	'agentStudio.listConversations': operation(
		'List conversations',
		'read',
		z.strictObject({
			genie_id: segment,
			'page[after]': z.string().optional(),
			'page[size]': z.int().optional(),
			from: z.string().optional(),
			to: z.string().optional(),
			app_type: z.string().optional(),
			trigger_id: z.string().optional(),
			identity_user_id: z.string().optional(),
			'feedback[]': z.array(z.string()).optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					topic: z.string().nullish(),
					created_at: z.number().nullish(),
					last_message_at: z.number().nullish(),
					started_by: z
						.looseObject({ user_id: z.string().nullish() })
						.nullish(),
					started_via: z.string().nullish(),
					app_type: z.string().nullish(),
					chat_type: z.string().nullish(),
					genie_version: z.number().nullish(),
					test_conversation: z.boolean().nullish(),
					conversation_origin: z.string().nullish(),
					trigger_id: z.string().nullish(),
					trigger_name: z.string().nullish(),
					genie_id: z.string().nullish(),
					genie_handle: z.string().nullish(),
					genie_name: z.string().nullish(),
					workspace_id: z.number().nullish(),
					environment_id: z.number().nullish(),
					environment_type: z.string().nullish(),
				}),
			),
			next_cursor: z.json().nullish(),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['genie_id'])}/conversations`,
			query: {
				'page[after]': a['page[after]'],
				'page[size]': a['page[size]'],
				from: a['from'],
				to: a['to'],
				app_type: a['app_type'],
				trigger_id: a['trigger_id'],
				identity_user_id: a['identity_user_id'],
				'feedback[]': a['feedback[]'],
			},
		}),
	),
	'agentStudio.getAConversation': operation(
		'Get a conversation',
		'read',
		z.strictObject({ genie_id: segment, conversation_id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				topic: z.string().nullish(),
				created_at: z.number().nullish(),
				last_message_at: z.number().nullish(),
				started_by: z.looseObject({ user_id: z.string().nullish() }).nullish(),
				started_via: z.string().nullish(),
				app_type: z.string().nullish(),
				chat_type: z.string().nullish(),
				genie_version: z.number().nullish(),
				totals: z
					.looseObject({
						errors: z.looseObject({ count: z.number().nullish() }).nullish(),
						skill_calls: z
							.looseObject({ count: z.number().nullish() })
							.nullish(),
						kb_calls: z.looseObject({ count: z.number().nullish() }).nullish(),
						feedback: z
							.looseObject({
								positive: z
									.looseObject({
										count: z.json().nullish(),
										comments: z.json().nullish(),
									})
									.nullish(),
								negative: z
									.looseObject({
										count: z.json().nullish(),
										comments: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				test_conversation: z.boolean().nullish(),
				conversation_origin: z.string().nullish(),
				trigger_id: z.string().nullish(),
				trigger_name: z.string().nullish(),
				genie_id: z.string().nullish(),
				genie_handle: z.string().nullish(),
				genie_name: z.string().nullish(),
				workspace_id: z.number().nullish(),
				environment_id: z.number().nullish(),
				environment_type: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['genie_id'])}/conversations/${encodeURIComponent(a['conversation_id'])}`,
		}),
	),
	'agentStudio.listConversationEvents': operation(
		'List conversation events',
		'read',
		z.strictObject({
			genie_id: segment,
			conversation_id: segment,
			'page[after]': z.string().optional(),
			'page[size]': z.int().optional(),
			order: z.string().optional(),
			'include_event_types[]': z.array(z.string()).optional(),
			genie_run_id: z.string().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					event_id: z.string().nullish(),
					event_type: z.string().nullish(),
					date_time: z.string().nullish(),
					workspace_id: z.number().nullish(),
					environment_id: z.number().nullish(),
					conversation_id: z.string().nullish(),
					genie_run_id: z.string().nullish(),
					identity_user_id: z.string().nullish(),
					genie_handle: z.string().nullish(),
					chat_type: z.string().nullish(),
					request_id: z.string().nullish(),
					app_type: z.string().nullish(),
					data: z.string(),
				}),
			),
			next_cursor: z.json().nullish(),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['genie_id'])}/conversations/${encodeURIComponent(a['conversation_id'])}/events`,
			query: {
				'page[after]': a['page[after]'],
				'page[size]': a['page[size]'],
				order: a['order'],
				'include_event_types[]': a['include_event_types[]'],
				genie_run_id: a['genie_run_id'],
			},
		}),
	),
	'agentStudio.getAGenieGuardrail': operation(
		'Get a genie guardrail',
		'read',
		z.strictObject({ genie_id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string().nullable(),
				policies: z
					.array(
						z.looseObject({
							id: z.string(),
							policy_type: z.string().nullish(),
							configuration: z
								.looseObject({ filters: z.json().nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['genie_id'])}/guardrails`,
		}),
	),
	'agentStudio.listAvailablePIIEntityTypes': operation(
		'List available PII entity types',
		'read',
		z.strictObject({}),
		z.looseObject({ data: z.array(z.string()) }),
		(a) => ({ path: `/api/agentic/genies/guardrails/policies/pii_entities` }),
	),
	'agentStudio.listKnowledgeBases': operation(
		'List knowledge bases',
		'read',
		z.strictObject({
			folder_id: z.string().optional(),
			project_id: z.string().optional(),
			query: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
			sort_term: z.string().optional(),
			'genie_ids[]': z.array(z.string()).optional(),
		}),
		z.array(
			z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				folder_id: z.string().nullish(),
				project_id: z.string().nullish(),
				genies: z
					.array(z.looseObject({ id: z.string(), name: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			path: `/api/agentic/knowledge_bases`,
			query: {
				folder_id: a['folder_id'],
				project_id: a['project_id'],
				query: a['query'],
				page: a['page'],
				per_page: a['per_page'],
				sort_term: a['sort_term'],
				'genie_ids[]': a['genie_ids[]'],
			},
		}),
	),
	'agentStudio.getAKnowledgeBaseByID': operation(
		'Get a knowledge base by ID',
		'read',
		z.strictObject({ id: segment }),
		z.array(
			z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				folder_id: z.string().nullish(),
				project_id: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/api/agentic/knowledge_bases/${encodeURIComponent(a['id'])}`,
		}),
	),
	'agentStudio.getKnowledgeBaseDataSources': operation(
		'Get knowledge base data sources',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			knowledge_base_id: z.string().nullish(),
			data_sources: z
				.looseObject({
					zendesk_articles: z.boolean().nullish(),
					internal_docs: z.boolean().nullish(),
					slack_channels: z.boolean().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/agentic/knowledge_bases/${encodeURIComponent(a['id'])}/data_sources`,
		}),
	),
	'agentStudio.getKnowledgeBaseRecipes': operation(
		'Get knowledge base recipes',
		'read',
		z.strictObject({
			id: segment,
			query: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
			sort_term: z.string().optional(),
		}),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				knowledge_base_id: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/api/agentic/knowledge_bases/${encodeURIComponent(a['id'])}/recipes`,
			query: {
				query: a['query'],
				page: a['page'],
				per_page: a['per_page'],
				sort_term: a['sort_term'],
			},
		}),
	),
	'agentStudio.listSkills': operation(
		'List skills',
		'read',
		z.strictObject({
			folder_id: z.string().optional(),
			project_id: z.string().optional(),
			query: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
			sort_term: z.string().optional(),
			'genie_ids[]': z.array(z.string()).optional(),
		}),
		z.array(
			z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z.string().nullish(),
				description: z.string().nullish(),
				type: z.string().nullish(),
				folder_id: z.string().nullish(),
				project_id: z.string().nullish(),
				genies: z
					.array(z.looseObject({ id: z.string(), name: z.string().nullish() }))
					.nullish(),
			}),
		),
		(a) => ({
			path: `/api/agentic/skills`,
			query: {
				folder_id: a['folder_id'],
				project_id: a['project_id'],
				query: a['query'],
				page: a['page'],
				per_page: a['per_page'],
				sort_term: a['sort_term'],
				'genie_ids[]': a['genie_ids[]'],
			},
		}),
	),
	'agentStudio.getASkillByID': operation(
		'Get a skill by ID',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			name: z.string(),
			description: z.string().nullish(),
			recipe_id: z.number().nullish(),
			folder_id: z.string().nullish(),
			project_id: z.string().nullish(),
		}),
		(a) => ({ path: `/api/agentic/skills/${encodeURIComponent(a['id'])}` }),
	),
	'apiClientApis.listDeveloperAPIClients': operation(
		'List Developer API clients',
		'read',
		z.strictObject({ per_page: z.int().optional(), page: z.int().optional() }),
		z.looseObject({
			result: z.looseObject({
				count: z.number().nullish(),
				items: z.array(
					z.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						api_privilege_group_id: z.number().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						all_folders: z.boolean().nullish(),
						folder_ids: z.array(z.json()).nullish(),
						environment_name: z.string().nullish(),
						environment_id: z.number().nullish(),
						ip_allow_list: z.string().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: `/api/developer_api_clients`,
			query: { per_page: a['per_page'], page: a['page'] },
		}),
	),
	'apiClientApis.getADeveloperAPIClientByID': operation(
		'Get a Developer API client by ID',
		'read',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({
			result: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				api_privilege_group_id: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				all_folders: z.boolean().nullish(),
				environment_name: z.string().nullish(),
				environment_id: z.number().nullish(),
				user: z
					.looseObject({ id: z.number(), name: z.string().nullish() })
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/developer_api_clients/${encodeURIComponent(a['id'])}`,
		}),
	),
	'apiConnectors.listConnectorMetadata': operation(
		'List connector metadata',
		'read',
		z.strictObject({ applications: z.string() }),
		z.looseObject({
			items: z.array(
				z.looseObject({
					name: z.string(),
					title: z.string().nullish(),
					categories: z.array(z.string()).nullish(),
					oauth: z.boolean().nullish(),
					deprecated: z.boolean().nullish(),
					secondary: z.boolean().nullish(),
					triggers: z
						.array(
							z.looseObject({
								name: z.json(),
								title: z.json().nullish(),
								deprecated: z.json().nullish(),
								bulk: z.json().nullish(),
								batch: z.json().nullish(),
							}),
						)
						.nullish(),
					actions: z
						.array(
							z.looseObject({
								name: z.json(),
								title: z.json().nullish(),
								deprecated: z.json().nullish(),
								bulk: z.json().nullish(),
								batch: z.json().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/integrations`,
			query: { applications: a['applications'] },
		}),
	),
	'apiPlatform.listAPICollections': operation(
		'List API collections',
		'read',
		z.strictObject({ per_page: z.int().optional(), page: z.int().optional() }),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				version: z.string().nullish(),
				url: z.string().nullish(),
				api_spec_url: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				project_id: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/api/api_collections`,
			query: { per_page: a['per_page'], page: a['page'] },
		}),
	),
	'apiPlatform.getAPICollectionOpenAPISpecification': operation(
		'Get API collection OpenAPI specification',
		'read',
		z.strictObject({
			api_collection_id: segment,
			oas_ver: z.string().optional(),
			invocable: z.boolean().optional(),
		}),
		z.looseObject({
			openapi: z.string().nullish(),
			info: z
				.looseObject({
					title: z.string().nullish(),
					version: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			servers: z.array(z.looseObject({ url: z.string().nullish() })).nullish(),
			tags: z
				.array(
					z.looseObject({
						name: z.string(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			paths: z.record(z.string(), z.json()).nullish(),
			components: z
				.looseObject({
					securitySchemes: z
						.looseObject({
							oauth2: z
								.looseObject({
									type: z.string().nullish(),
									description: z.string().nullish(),
									name: z.string(),
									in: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			security: z.array(z.record(z.string(), z.json())).nullish(),
		}),
		(a) => ({
			path: `/api/api_collections/${encodeURIComponent(a['api_collection_id'])}/openapi`,
			query: { oas_ver: a['oas_ver'], invocable: a['invocable'] },
		}),
	),
	'apiPlatform.listAPIEndpoints': operation(
		'List API endpoints',
		'read',
		z.strictObject({
			api_collection_id: z.string().optional(),
			per_page: z.int().optional(),
			page: z.int().optional(),
		}),
		z.array(
			z.looseObject({
				id: z.number(),
				api_collection_id: z.number().nullish(),
				flow_id: z.number().nullish(),
				name: z.string().nullish(),
				method: z.string().nullish(),
				url: z.string().nullish(),
				legacy_url: z.json().nullish(),
				base_path: z.string().nullish(),
				path: z.string().nullish(),
				active: z.boolean().nullish(),
				legacy: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/api/api_endpoints`,
			query: {
				api_collection_id: a['api_collection_id'],
				per_page: a['per_page'],
				page: a['page'],
			},
		}),
	),
	'apiPlatform.getAPIEndpointOpenAPISpecification': operation(
		'Get API endpoint OpenAPI specification',
		'read',
		z.strictObject({
			api_endpoint_id: segment,
			oas_ver: z.string().optional(),
			invocable: z.boolean().optional(),
		}),
		z.looseObject({
			openapi: z.string().nullish(),
			info: z
				.looseObject({
					title: z.string().nullish(),
					version: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			servers: z.array(z.looseObject({ url: z.string().nullish() })).nullish(),
			tags: z
				.array(
					z.looseObject({
						name: z.string(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			paths: z.record(z.string(), z.json()).nullish(),
			components: z
				.looseObject({
					securitySchemes: z
						.looseObject({
							oauth2: z
								.looseObject({
									type: z.string().nullish(),
									description: z.string().nullish(),
									name: z.string(),
									in: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			security: z.array(z.record(z.string(), z.json())).nullish(),
		}),
		(a) => ({
			path: `/api/api_endpoints/${encodeURIComponent(a['api_endpoint_id'])}/openapi`,
			query: { oas_ver: a['oas_ver'], invocable: a['invocable'] },
		}),
	),
	'apiPlatform.listAPIClients': operation(
		'List API clients',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				project_id: z.string().nullish(),
			}),
		),
		(a) => ({ path: `/api/api_clients` }),
	),
	'apiPlatform.listAPIClientsV2': operation(
		'List API clients (v2)',
		'read',
		z.strictObject({
			project_id: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
			cert_bundle_ids: z.array(z.json()).optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					logo: z.string().nullish(),
					logo_2x: z.string().nullish(),
					is_legacy: z.boolean().nullish(),
					api_policies: z
						.array(z.looseObject({ id: z.json(), name: z.json().nullish() }))
						.nullish(),
					api_collections: z
						.array(z.looseObject({ id: z.json(), name: z.json().nullish() }))
						.nullish(),
				}),
			),
			count: z.number().nullish(),
			page: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/v2/api_clients`,
			query: {
				project_id: a['project_id'],
				page: a['page'],
				per_page: a['per_page'],
				cert_bundle_ids: a['cert_bundle_ids'],
			},
		}),
	),
	'apiPlatform.getAPIClient': operation(
		'Get API client',
		'read',
		z.strictObject({ api_client_id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_legacy: z.boolean().nullish(),
				email: z.string().nullish(),
				auth_type: z.string().nullish(),
				api_collections: z
					.array(z.looseObject({ id: z.number(), name: z.string().nullish() }))
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/v2/api_clients/${encodeURIComponent(a['api_client_id'])}`,
		}),
	),
	'apiPlatform.listAccessProfiles': operation(
		'List access profiles',
		'read',
		z.strictObject({
			api_client_id: z.string().optional(),
			per_page: z.int().optional(),
			page: z.int().optional(),
		}),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				api_client_id: z.number().nullish(),
				api_collection_ids: z.array(z.number()).nullish(),
				active: z.boolean().nullish(),
				auth_type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/api/api_access_profiles`,
			query: {
				api_client_id: a['api_client_id'],
				per_page: a['per_page'],
				page: a['page'],
			},
		}),
	),
	'apiPlatform.listAPIKeys': operation(
		'List API keys',
		'read',
		z.strictObject({ api_client_id: segment }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					auth_type: z.string().nullish(),
					ip_allow_list: z.array(z.json()).nullish(),
					ip_deny_list: z.array(z.string()).nullish(),
					active: z.boolean().nullish(),
					active_since: z.string().nullish(),
				}),
			),
			count: z.number().nullish(),
			page: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/v2/api_clients/${encodeURIComponent(a['api_client_id'])}/api_keys`,
		}),
	),
	'apiPlatform.listAPIPortals': operation(
		'List API portals',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					user_id: z.number().nullish(),
					name: z.string().nullish(),
					subdomain: z.string().nullish(),
					brand_color: z.string().nullish(),
					api_collection_ids: z.array(z.number()).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					logo: z.string().nullish(),
					logo_2x: z.string().nullish(),
				}),
			),
			count: z.number().nullish(),
			page: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({ path: `/api/v2/api_portals` }),
	),
	'apiPlatform.listCertificateBundles': operation(
		'List certificate bundles',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					cert_count: z.number().nullish(),
					leaf_ca_cn: z.string().nullish(),
					expires_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					client_count: z.number().nullish(),
				}),
			),
			count: z.number().nullish(),
			page: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({ path: `/api/cert_bundles` }),
	),
	'collaboratorGroups.listCollaboratorGroups': operation(
		'List collaborator groups',
		'read',
		z.strictObject({
			name: z.string().optional(),
			'page[number]': z.int().optional(),
			'page[size]': z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					description: z.json().nullish(),
					members_count: z.number().nullish(),
					system: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/user_groups`,
			query: {
				name: a['name'],
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'collaboratorGroups.getCollaboratorGroupDetails': operation(
		'Get collaborator group details',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				members_count: z.number().nullish(),
				system: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/user_groups/${encodeURIComponent(a['id'])}` }),
	),
	'collaboratorGroups.listCollaboratorGroupMembers': operation(
		'List collaborator group members',
		'read',
		z.strictObject({
			id: segment,
			text: z.string().optional(),
			'page[number]': z.int().optional(),
			'page[size]': z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					user_id: z.number().nullish(),
					member_invitation_id: z.json().nullish(),
					name: z.string(),
					email: z.string().nullish(),
					type: z.string().nullish(),
					avatar_url: z.string().nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/user_groups/${encodeURIComponent(a['id'])}/members`,
			query: {
				text: a['text'],
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'collaboratorGroups.listACollaboratorGroupSProjectGrants': operation(
		"List a collaborator group's project grants",
		'read',
		z.strictObject({
			id: segment,
			'page[number]': z.int().optional(),
			'page[size]': z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					project: z
						.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							environment: z
								.looseObject({ id: z.json(), type: z.json().nullish() })
								.nullish(),
						})
						.nullish(),
					project_role: z
						.looseObject({ id: z.string(), name: z.string().nullish() })
						.nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/user_groups/${encodeURIComponent(a['id'])}/project_grants`,
			query: {
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'connections.listConnections': operation(
		'List connections',
		'read',
		z.strictObject({
			folder_id: z.string().optional(),
			parent_id: z.string().optional(),
			project_id: z.string().optional(),
			external_id: z.string().optional(),
			include_runtime_connections: z.string().optional(),
			'includes[]': z.array(z.string()).optional(),
			updated_after: z.string().optional(),
		}),
		z.array(
			z.looseObject({
				application: z.string().nullish(),
				id: z.number(),
				name: z.string().nullish(),
				description: z.json().nullish(),
				authorized_at: z.string().nullish(),
				authorization_status: z.string().nullish(),
				authorization_error: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				external_id: z.json().nullish(),
				folder_id: z.number().nullish(),
				connection_lost_at: z.json().nullish(),
				connection_lost_reason: z.json().nullish(),
				parent_id: z.json().nullish(),
				project_id: z.number().nullish(),
				on_prem_group_id: z.json().nullish(),
				tags: z.array(z.string()).nullish(),
			}),
		),
		(a) => ({
			path: `/api/connections`,
			query: {
				folder_id: a['folder_id'],
				parent_id: a['parent_id'],
				project_id: a['project_id'],
				external_id: a['external_id'],
				include_runtime_connections: a['include_runtime_connections'],
				'includes[]': a['includes[]'],
				updated_after: a['updated_after'],
			},
		}),
	),
	'connections.getPicklistValues': operation(
		'Get picklist values',
		'read',
		z.strictObject({
			connection_id: segment,
			body: z.strictObject({
				pick_list_name: z.string(),
				pick_list_params: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({ result: z.array(z.array(z.string())) }),
		(a) => ({
			path: `/api/connections/${encodeURIComponent(a['connection_id'])}/pick_list`,
			method: 'POST',
			body: a.body,
		}),
	),
	'crossWorkspaceSharing.listOutgoingGrants': operation(
		'List outgoing grants',
		'read',
		z.strictObject({
			name: z.string().optional(),
			sort: z.string().optional(),
			'page[number]': z.int().optional(),
			'page[size]': z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					handle: z.string().nullish(),
					name: z.string(),
					description: z.string().nullish(),
					created_by: z.looseObject({ name: z.string() }).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					environments: z
						.array(
							z.looseObject({
								source_environment_id: z.json().nullish(),
								source_environment_type: z.json().nullish(),
								target_environments: z.json().nullish(),
								assets: z.json().nullish(),
							}),
						)
						.nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/cross_workspace/grants`,
			query: {
				name: a['name'],
				sort: a['sort'],
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'crossWorkspaceSharing.getAnOutgoingGrant': operation(
		'Get an outgoing grant',
		'read',
		z.strictObject({ handle: segment }),
		z.looseObject({
			data: z.looseObject({
				handle: z.string().nullish(),
				name: z.string(),
				description: z.string().nullish(),
				created_by: z.looseObject({ name: z.string() }).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				environments: z
					.array(
						z.looseObject({
							source_environment_id: z.number().nullish(),
							source_environment_type: z.string().nullish(),
							target_environments: z.array(z.json()).nullish(),
							assets: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/cross_workspace/grants/${encodeURIComponent(a['handle'])}`,
		}),
	),
	'crossWorkspaceSharing.listIncomingGrants': operation(
		'List incoming grants',
		'read',
		z.strictObject({
			'page[number]': z.int().optional(),
			'page[size]': z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					handle: z.string().nullish(),
					name: z.string(),
					description: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					source_workspace: z
						.looseObject({ id: z.number(), name: z.string().nullish() })
						.nullish(),
					source_environments: z
						.array(
							z.looseObject({
								id: z.json(),
								type: z.json().nullish(),
								has_assets: z.json().nullish(),
							}),
						)
						.nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/cross_workspace/incoming_grants`,
			query: {
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'crossWorkspaceSharing.getAnIncomingGrant': operation(
		'Get an incoming grant',
		'read',
		z.strictObject({ handle: segment }),
		z.looseObject({
			data: z.looseObject({
				handle: z.string().nullish(),
				name: z.string(),
				description: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				source_workspace: z
					.looseObject({ id: z.number(), name: z.string().nullish() })
					.nullish(),
				source_environments: z
					.array(
						z.looseObject({
							id: z.number(),
							type: z.string().nullish(),
							assets: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/cross_workspace/incoming_grants/${encodeURIComponent(a['handle'])}`,
		}),
	),
	'crossWorkspaceSharing.listSourceEnvironments': operation(
		'List source environments',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					type: z.string().nullish(),
					name: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ path: `/api/cross_workspace/source_environments` }),
	),
	'crossWorkspaceSharing.listTargetEnvironments': operation(
		'List target environments',
		'read',
		z.strictObject({ source_environment_id: z.int() }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					type: z.string().nullish(),
					workspace_id: z.number().nullish(),
					workspace_name: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/cross_workspace/target_environments`,
			query: { source_environment_id: a['source_environment_id'] },
		}),
	),
	'dataPipelines.listDataPipelines': operation(
		'List data pipelines',
		'read',
		z.strictObject({
			folder_id: z.int().optional(),
			since_id: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.looseObject({
			items: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					handle: z.string().nullish(),
					folder_id: z.number().nullish(),
					user_id: z.number().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					source_provider: z.string().nullish(),
					source_shared_account_id: z.number().nullish(),
					source_config: z.record(z.string(), z.json()).nullish(),
					destination_provider: z.string().nullish(),
					destination_shared_account_id: z.number().nullish(),
					destination_config: z.record(z.string(), z.json()).nullish(),
					running: z.boolean().nullish(),
					last_run_at: z.string().nullish(),
					stopped_at: z.json().nullish(),
					last_synced_at: z.string().nullish(),
					next_sync_at: z.string().nullish(),
					successful_object_runs_count: z.number().nullish(),
					failed_object_runs_count: z.number().nullish(),
					current_sync: z
						.looseObject({
							started_at: z.string().nullish(),
							successful_object_runs_count: z.number().nullish(),
							failed_object_runs_count: z.number().nullish(),
							total_object_runs_count: z.number().nullish(),
						})
						.nullish(),
					last_sync: z
						.looseObject({
							started_at: z.string().nullish(),
							completed_at: z.string().nullish(),
							successful_object_runs_count: z.number().nullish(),
							failed_object_runs_count: z.number().nullish(),
							total_object_runs_count: z.number().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/data_pipelines`,
			query: {
				folder_id: a['folder_id'],
				since_id: a['since_id'],
				per_page: a['per_page'],
			},
		}),
	),
	'dataPipelines.getADataPipeline': operation(
		'Get a data pipeline',
		'read',
		z.strictObject({ data_pipeline_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			handle: z.string().nullish(),
			folder_id: z.number().nullish(),
			user_id: z.number().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			source_provider: z.string().nullish(),
			source_shared_account_id: z.number().nullish(),
			source_config: z.record(z.string(), z.json()).nullish(),
			destination_provider: z.string().nullish(),
			destination_shared_account_id: z.number().nullish(),
			destination_config: z.record(z.string(), z.json()).nullish(),
			running: z.boolean().nullish(),
			last_run_at: z.string().nullish(),
			stopped_at: z.json().nullish(),
			last_synced_at: z.string().nullish(),
			next_sync_at: z.string().nullish(),
			successful_object_runs_count: z.number().nullish(),
			failed_object_runs_count: z.number().nullish(),
			current_sync: z
				.looseObject({
					started_at: z.string().nullish(),
					successful_object_runs_count: z.number().nullish(),
					failed_object_runs_count: z.number().nullish(),
					total_object_runs_count: z.number().nullish(),
				})
				.nullish(),
			last_sync: z
				.looseObject({
					started_at: z.string().nullish(),
					completed_at: z.string().nullish(),
					successful_object_runs_count: z.number().nullish(),
					failed_object_runs_count: z.number().nullish(),
					total_object_runs_count: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/data_pipelines/${encodeURIComponent(a['data_pipeline_id'])}`,
		}),
	),
	'dataPipelines.listSourceProviders': operation(
		'List source providers',
		'read',
		z.strictObject({}),
		z.looseObject({
			items: z.array(
				z.looseObject({
					name: z.string(),
					connectionless: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({ path: `/api/data_pipelines/sources` }),
	),
	'dataPipelines.listDestinationProviders': operation(
		'List destination providers',
		'read',
		z.strictObject({}),
		z.looseObject({
			items: z.array(
				z.looseObject({
					name: z.string(),
					connectionless: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({ path: `/api/data_pipelines/destinations` }),
	),
	'dataPipelines.listSourceObjects': operation(
		'List source objects',
		'read',
		z.strictObject({
			body: z.strictObject({
				shared_account_id: z.int(),
				extension: z.record(z.string(), z.json()).optional(),
				filter: z.string().optional(),
			}),
		}),
		z.looseObject({
			items: z.array(
				z.looseObject({
					name: z.string(),
					namespace: z.json().nullish(),
					label: z.string().nullish(),
					workato_type: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/data_pipelines/source_objects`,
			method: 'POST',
			body: a.body,
		}),
	),
	'dataPipelines.listSourceObjectFields': operation(
		'List source object fields',
		'read',
		z.strictObject({
			body: z.strictObject({
				shared_account_id: z.int(),
				object_name: z.string(),
				object_namespace: z.string().optional(),
				extension: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			fields: z
				.array(
					z.looseObject({
						name: z.string(),
						label: z.string().nullish(),
						type: z.string().nullish(),
						workato_type: z.string().nullish(),
						primary_key: z.boolean().nullish(),
						cursor_field: z.boolean().nullish(),
						is_deleted_field: z.boolean().nullish(),
						masking_available: z.boolean().nullish(),
						must_sync: z.boolean().nullish(),
						eligible_for: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
			supported_sync_modes: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/api/data_pipelines/source_object_fields`,
			method: 'POST',
			body: a.body,
		}),
	),
	'dataPipelines.listPipelineObjects': operation(
		'List pipeline objects',
		'read',
		z.strictObject({
			data_pipeline_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			sort_by: z.string().optional(),
			object_label: z.string().optional(),
			run_last_state: z.string().optional(),
		}),
		z.looseObject({
			items: z.array(
				z.looseObject({
					object_namespace: z.json().nullish(),
					object_name: z.string().nullish(),
					object_label: z.string().nullish(),
					run_last_state: z.string().nullish(),
					updated_at: z.string().nullish(),
					resync_requested: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/data_pipelines/${encodeURIComponent(a['data_pipeline_id'])}/objects`,
			query: {
				limit: a['limit'],
				offset: a['offset'],
				sort_by: a['sort_by'],
				object_label: a['object_label'],
				run_last_state: a['run_last_state'],
			},
		}),
	),
	'dataPipelines.listPipelineRuns': operation(
		'List pipeline runs',
		'read',
		z.strictObject({
			data_pipeline_id: z.int().positive(),
			object_name: z.string().optional(),
			object_namespace: z.string().optional(),
			limit: z.int().optional(),
			offset_object_run_id: z.string().optional(),
		}),
		z.looseObject({
			items: z.array(
				z.looseObject({
					id: z.string(),
					object_namespace: z.json().nullish(),
					object_name: z.string().nullish(),
					state: z.string().nullish(),
					created_at: z.string().nullish(),
					started_at: z.string().nullish(),
					completed_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					loaded_count: z.number().nullish(),
					updated_count: z.number().nullish(),
					inserted_count: z.number().nullish(),
					extracted_count: z.number().nullish(),
					run_type: z.string().nullish(),
					sync_type2: z.string().nullish(),
				}),
			),
			next_page_cursor: z.string().nullish(),
			has_more_pages: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/data_pipelines/${encodeURIComponent(a['data_pipeline_id'])}/runs`,
			query: {
				object_name: a['object_name'],
				object_namespace: a['object_namespace'],
				limit: a['limit'],
				offset_object_run_id: a['offset_object_run_id'],
			},
		}),
	),
	'dataPipelines.getAPipelineRun': operation(
		'Get a pipeline run',
		'read',
		z.strictObject({ data_pipeline_id: z.int().positive(), run_id: segment }),
		z.looseObject({
			id: z.string(),
			object_namespace: z.json().nullish(),
			object_name: z.string().nullish(),
			state: z.string().nullish(),
			created_at: z.string().nullish(),
			started_at: z.string().nullish(),
			completed_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			loaded_count: z.number().nullish(),
			updated_count: z.number().nullish(),
			inserted_count: z.number().nullish(),
			extracted_count: z.number().nullish(),
			run_type: z.string().nullish(),
			sync_type2: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/data_pipelines/${encodeURIComponent(a['data_pipeline_id'])}/runs/${encodeURIComponent(a['run_id'])}`,
		}),
	),
	'dataTables.listDataTables': operation(
		'List data tables',
		'read',
		z.strictObject({ page: z.int().optional() }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					schema: z
						.array(
							z.looseObject({
								type: z.json().nullish(),
								name: z.json(),
								optional: z.json().nullish(),
								field_id: z.json().nullish(),
								hint: z.json().nullish(),
								metadata: z.json().nullish(),
								multivalue: z.json().nullish(),
							}),
						)
						.nullish(),
					folder_id: z.number().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ path: `/api/data_tables`, query: { page: a['page'] } }),
	),
	'dataTables.getDataTableByID': operation(
		'Get data table by ID',
		'read',
		z.strictObject({ data_table_id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				schema: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							name: z.string(),
							optional: z.boolean().nullish(),
							field_id: z.string().nullish(),
							metadata: z.record(z.string(), z.json()).nullish(),
							multivalue: z.boolean().nullish(),
						}),
					)
					.nullish(),
				folder_id: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/data_tables/${encodeURIComponent(a['data_table_id'])}`,
		}),
	),
	'environmentManagement.listTags': operation(
		'List tags',
		'read',
		z.strictObject({
			page: z.number().optional(),
			per_page: z.number().optional(),
			'q[title_or_description_cont]': z.string().optional(),
			'q[handle_in]': z.array(z.string()).optional(),
			'q[author_id_eq]': z.number().optional(),
			'q[recipe_id_eq]': z.number().optional(),
			'q[connection_id_eq]': z.number().optional(),
			'q[only_assigned]': z.boolean().optional(),
			sort_by: z.string().optional(),
			sort_direction: z.string().optional(),
			'includes[]': z.array(z.string()).optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				tags: z
					.array(
						z.looseObject({
							handle: z.string().nullish(),
							title: z.string().nullish(),
							description: z.string().nullish(),
							color: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							author: z
								.looseObject({
									id: z.json(),
									name: z.json().nullish(),
									avatar_url: z.json().nullish(),
								})
								.nullish(),
							assignment_count: z.number().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/tags`,
			query: {
				page: a['page'],
				per_page: a['per_page'],
				'q[title_or_description_cont]': a['q[title_or_description_cont]'],
				'q[handle_in]': a['q[handle_in]'],
				'q[author_id_eq]': a['q[author_id_eq]'],
				'q[recipe_id_eq]': a['q[recipe_id_eq]'],
				'q[connection_id_eq]': a['q[connection_id_eq]'],
				'q[only_assigned]': a['q[only_assigned]'],
				sort_by: a['sort_by'],
				sort_direction: a['sort_direction'],
				'includes[]': a['includes[]'],
			},
		}),
	),
	'environmentRoles.listEnvironmentRoles': operation(
		'List environment roles',
		'read',
		z.strictObject({
			name: z.string().optional(),
			'page[number]': z.int().optional(),
			'page[size]': z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					members_count: z.number().nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/environment_roles`,
			query: {
				name: a['name'],
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'environmentRoles.getEnvironmentRoleDetails': operation(
		'Get environment role details',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				config: z
					.looseObject({
						team: z.looseObject({ privileges: z.string().nullish() }).nullish(),
					})
					.nullish(),
				members_count: z.number().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/environment_roles/${encodeURIComponent(a['id'])}` }),
	),
	'eventStreams.listTopics': operation(
		'List topics',
		'read',
		z.strictObject({
			name: z.string().optional(),
			sort: z.string().optional(),
			include_schema: z.boolean().optional(),
		}),
		z.looseObject({
			count: z.number().nullish(),
			data: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					folder_id: z.number().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					retention: z.number().nullish(),
					schema: z
						.array(
							z.looseObject({
								control_type: z.json().nullish(),
								label: z.json().nullish(),
								name: z.json(),
								optional: z.json().nullish(),
								type: z.json().nullish(),
							}),
						)
						.nullish(),
					description: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/event_streams/topics`,
			query: {
				name: a['name'],
				sort: a['sort'],
				include_schema: a['include_schema'],
			},
		}),
	),
	'eventStreams.getTopicByID': operation(
		'Get topic by ID',
		'read',
		z.strictObject({ topic_id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				folder_id: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				retention: z.number().nullish(),
				schema: z
					.array(
						z.looseObject({
							control_type: z.string().nullish(),
							label: z.string().nullish(),
							name: z.string(),
							optional: z.boolean().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				description: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/event_streams/topics/${encodeURIComponent(a['topic_id'])}`,
		}),
	),
	'folders.listFolders': operation(
		'List folders',
		'read',
		z.strictObject({
			parent_id: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
			with_nested_folders: z.boolean().optional(),
			updated_after: z.string().optional(),
		}),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				parent_id: z.number().nullish(),
				is_project: z.boolean().nullish(),
				project_id: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/api/folders`,
			query: {
				parent_id: a['parent_id'],
				page: a['page'],
				per_page: a['per_page'],
				with_nested_folders: a['with_nested_folders'],
				updated_after: a['updated_after'],
			},
		}),
	),
	'folders.listProjects': operation(
		'List projects',
		'read',
		z.strictObject({
			page: z.int().optional(),
			per_page: z.int().optional(),
			updated_after: z.string().optional(),
		}),
		z.array(
			z.looseObject({
				id: z.number(),
				description: z.string().nullish(),
				folder_id: z.number().nullish(),
				name: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/api/projects`,
			query: {
				page: a['page'],
				per_page: a['per_page'],
				updated_after: a['updated_after'],
			},
		}),
	),
	'folders.getAFolder': operation(
		'Get a folder',
		'read',
		z.strictObject({ folder_id: segment }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			parent_id: z.number().nullish(),
			project_id: z.number().nullish(),
			is_project: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({ path: `/api/folders/${encodeURIComponent(a['folder_id'])}` }),
	),
	'insights.listInsightsSchemaTables': operation(
		'List Insights schema tables',
		'read',
		z.strictObject({ catalog: z.string().optional() }),
		z.looseObject({
			data: z.looseObject({
				tables: z
					.array(
						z.looseObject({
							catalog: z.string().nullish(),
							schema: z.string().nullish(),
							table: z.string().nullish(),
							label: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/insights/v1/tables`,
			query: { catalog: a['catalog'] },
		}),
	),
	'insights.getInsightsTableColumns': operation(
		'Get Insights table columns',
		'read',
		z.strictObject({ body: z.strictObject({ tables: z.array(z.json()) }) }),
		z.looseObject({
			data: z.looseObject({
				tables: z
					.array(
						z.looseObject({
							catalog: z.string().nullish(),
							schema: z.string().nullish(),
							table: z.string().nullish(),
							label: z.string().nullish(),
							columns: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				not_found: z.array(z.string()).nullish(),
			}),
		}),
		(a) => ({ path: `/api/insights/v1/schema`, method: 'POST', body: a.body }),
	),
	'jobs.listJobsFromARecipe': operation(
		'List jobs from a recipe',
		'read',
		z.strictObject({
			recipe_id: z.int().positive(),
			offset_job_id: z.string().optional(),
			prev: z.boolean().optional(),
			status: z.string().optional(),
			rerun_only: z.boolean().optional(),
			offset_run_id: z.int().optional(),
			failed: z.boolean().optional(),
		}),
		z.looseObject({
			job_succeeded_count: z.number().nullish(),
			job_failed_count: z.number().nullish(),
			job_count: z.number().nullish(),
			job_scope_count: z.number().nullish(),
			items: z.array(
				z.looseObject({
					id: z.string(),
					completed_at: z.string().nullish(),
					started_at: z.string().nullish(),
					title: z.string().nullish(),
					is_poll_error: z.boolean().nullish(),
					error: z.json().nullish(),
					is_error: z.boolean().nullish(),
					status: z.string().nullish(),
					calling_recipe_id: z.json().nullish(),
					calling_job_id: z.json().nullish(),
					recipe_id: z.number().nullish(),
					root_recipe_id: z.json().nullish(),
					root_job_id: z.json().nullish(),
					master_job_id: z.string().nullish(),
					job_correlation_id: z.json().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/jobs`,
			query: {
				offset_job_id: a['offset_job_id'],
				prev: a['prev'],
				status: a['status'],
				rerun_only: a['rerun_only'],
				offset_run_id: a['offset_run_id'],
				failed: a['failed'],
			},
		}),
	),
	'jobs.getAJob': operation(
		'Get a job',
		'read',
		z.strictObject({ recipe_id: z.int().positive(), job_id: segment }),
		z.looseObject({
			id: z.string(),
			handle: z.string().nullish(),
			started_at: z.string().nullish(),
			completed_at: z.string().nullish(),
			recipe_id: z.number().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			lines: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/jobs/${encodeURIComponent(a['job_id'])}`,
		}),
	),
	'lookupTables.listLookupTables': operation(
		'List lookup tables',
		'read',
		z.strictObject({ page: z.int().optional(), per_page: z.int().optional() }),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				schema: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				project_id: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/api/lookup_tables`,
			query: { page: a['page'], per_page: a['per_page'] },
		}),
	),
	'lookupTables.listRows': operation(
		'List rows',
		'read',
		z.strictObject({
			lookup_table_id: z.int().positive(),
			by: lookupCriteria.optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.array(
			z.looseObject({
				id: z.number(),
				data: rowData.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/api/lookup_tables/${encodeURIComponent(a['lookup_table_id'])}/rows`,
			query: { ...lookupQuery(a.by), page: a['page'], per_page: a['per_page'] },
		}),
	),
	'lookupTables.lookupARow': operation(
		'Lookup a row',
		'read',
		z.strictObject({ lookup_table_id: z.int().positive(), by: lookupCriteria }),
		z.looseObject({
			id: z.number(),
			data: rowData.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/lookup_tables/${encodeURIComponent(a['lookup_table_id'])}/lookup`,
			query: lookupQuery(a.by),
		}),
	),
	'lookupTables.getARow': operation(
		'Get a row',
		'read',
		z.strictObject({
			lookup_table_id: z.int().positive(),
			row_id: z.int().positive(),
		}),
		z.looseObject({
			id: z.number(),
			data: rowData.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/lookup_tables/${encodeURIComponent(a['lookup_table_id'])}/rows/${encodeURIComponent(a['row_id'])}`,
		}),
	),
	'mcpServers.listMCPServers': operation(
		'List MCP servers',
		'read',
		z.strictObject({
			project_id: z.number().optional(),
			folder_id: z.number().optional(),
			authentication_method: z.string().optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					folder_id: z.number().nullish(),
					project_id: z.number().nullish(),
					authentication_method: z.string().nullish(),
					tools_count: z.number().nullish(),
				}),
			),
			count: z.number().nullish(),
			page: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers`,
			query: {
				project_id: a['project_id'],
				folder_id: a['folder_id'],
				authentication_method: a['authentication_method'],
				page: a['page'],
				per_page: a['per_page'],
			},
		}),
	),
	'mcpServers.getMCPServerDetails': operation(
		'Get MCP server details',
		'read',
		z.strictObject({ handle: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				asset_type: z.string().nullish(),
				logo_url: z.string().nullish(),
				tools_count: z.number().nullish(),
				mcp_url: z.string().nullish(),
				auth_type: z.string().nullish(),
				idp_user_group_ids: z.array(z.json()).nullish(),
				api_collection: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['handle'])}`,
		}),
	),
	'mcpServers.getServerPolicyConfiguration': operation(
		'Get server policy configuration',
		'read',
		z.strictObject({ mcp_server_handle: segment }),
		z.looseObject({
			id: z.number(),
			mcp_server_id: z.number().nullish(),
			rate_limits: z
				.looseObject({ per_minute: z.number().nullish() })
				.nullish(),
			quota_limits: z.looseObject({ per_day: z.number().nullish() }).nullish(),
			ip_allow_list: z.array(z.string()).nullish(),
			ip_deny_list: z.array(z.json()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['mcp_server_handle'])}/server_policies`,
		}),
	),
	'mcpServers.listToolsForAnMCPServer': operation(
		'List tools for an MCP server',
		'read',
		z.strictObject({
			mcp_server_handle: segment,
			vua_required: z.boolean().optional(),
			search: z.string().optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					trigger_application: z.string().nullish(),
					action_applications: z.array(z.string()).nullish(),
					flow_id: z.number().nullish(),
					vua_required: z.boolean().nullish(),
				}),
			),
			count: z.number().nullish(),
			page: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['mcp_server_handle'])}/tools`,
			query: {
				vua_required: a['vua_required'],
				search: a['search'],
				page: a['page'],
				per_page: a['per_page'],
			},
		}),
	),
	'mcpServers.listIdentityProviderUserGroups': operation(
		'List identity provider user groups',
		'read',
		z.strictObject({
			page: z.number().optional(),
			per_page: z.number().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					users_count: z.number().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			count: z.number().nullish(),
			page: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/mcp/user_groups`,
			query: { page: a['page'], per_page: a['per_page'] },
		}),
	),
	'mcpServers.listMCPAccessAssignments': operation(
		'List MCP access assignments',
		'read',
		z.strictObject({
			mcp_server_handle: segment,
			identity_type: z.string(),
			search: z.string().optional(),
			order: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					idp_user_id: z.json().nullish(),
					idp_user_group_id: z.string().nullish(),
					all_tools: z.boolean().nullish(),
					tool_ids: z.array(z.number()).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			count: z.number().nullish(),
			page: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['mcp_server_handle'])}/access_assignments`,
			query: {
				identity_type: a['identity_type'],
				search: a['search'],
				order: a['order'],
				page: a['page'],
				per_page: a['per_page'],
			},
		}),
	),
	'mcpServers.getAnMCPAccessAssignment': operation(
		'Get an MCP access assignment',
		'read',
		z.strictObject({ mcp_server_handle: segment, id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				idp_user_id: z.json().nullish(),
				idp_user_group_id: z.string().nullish(),
				all_tools: z.boolean().nullish(),
				tool_ids: z.array(z.number()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['mcp_server_handle'])}/access_assignments/${encodeURIComponent(a['id'])}`,
		}),
	),
	'onPrem.listOnPremGroups': operation(
		'List on-prem groups',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				in_use: z.boolean().nullish(),
				use_managed_connection: z.boolean().nullish(),
				config_version: z.number().nullish(),
				logs_enabled: z.boolean().nullish(),
				whitelisted_ips: z.array(z.string()).nullish(),
			}),
		),
		(a) => ({ path: `/api/on_prem_groups` }),
	),
	'onPrem.getOnPremGroupDetails': operation(
		'Get on-prem group details',
		'read',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			in_use: z.boolean().nullish(),
			use_managed_connection: z.boolean().nullish(),
			config_version: z.json().nullish(),
			logs_enabled: z.boolean().nullish(),
			whitelisted_ips: z.array(z.string()).nullish(),
		}),
		(a) => ({ path: `/api/on_prem_groups/${encodeURIComponent(a['id'])}` }),
	),
	'onPrem.getOnPremGroupStatus': operation(
		'Get on-prem group status',
		'read',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({
			agent_count: z.number().nullish(),
			active_agent_count: z.number().nullish(),
			profiles: z
				.array(
					z.looseObject({
						name: z.string(),
						provider: z.string().nullish(),
						type: z.string().nullish(),
						connections: z
							.array(z.looseObject({ id: z.json(), name: z.json().nullish() }))
							.nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/on_prem_groups/${encodeURIComponent(a['id'])}/status`,
		}),
	),
	'onPrem.listOnPremAgents': operation(
		'List on-prem agents',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				id: z.number(),
				on_prem_group_id: z.number().nullish(),
				name: z.string().nullish(),
				cn: z.string().nullish(),
				os: z.string().nullish(),
				installation_method: z.json().nullish(),
				awaiting_setup: z.boolean().nullish(),
				enabled: z.boolean().nullish(),
				last_seen_version: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				state: z.string().nullish(),
				activated: z.boolean().nullish(),
			}),
		),
		(a) => ({ path: `/api/on_prem_agents` }),
	),
	'onPrem.getOnPremAgentDetails': operation(
		'Get on-prem agent details',
		'read',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			on_prem_group_id: z.number().nullish(),
			name: z.string().nullish(),
			cn: z.string().nullish(),
			os: z.string().nullish(),
			installation_method: z.json().nullish(),
			awaiting_setup: z.boolean().nullish(),
			enabled: z.boolean().nullish(),
			last_seen_version: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			state: z.string().nullish(),
			activated: z.boolean().nullish(),
		}),
		(a) => ({ path: `/api/on_prem_agents/${encodeURIComponent(a['id'])}` }),
	),
	'onPrem.getOnPremAgentStatus': operation(
		'Get on-prem agent status',
		'read',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({ active: z.boolean().nullish() }),
		(a) => ({
			path: `/api/on_prem_agents/${encodeURIComponent(a['id'])}/status`,
		}),
	),
	'onPrem.searchForOnPremAgentByCommonName': operation(
		'Search for on-prem agent by common name',
		'read',
		z.strictObject({ cn: z.string().optional() }),
		z.array(
			z.looseObject({
				id: z.number(),
				on_prem_group_id: z.number().nullish(),
				name: z.string().nullish(),
				cn: z.string().nullish(),
				os: z.string().nullish(),
				awaiting_setup: z.boolean().nullish(),
				enabled: z.boolean().nullish(),
			}),
		),
		(a) => ({ path: `/api/on_prem_agents/search`, query: { cn: a['cn'] } }),
	),
	'onPrem.getOnPremAgentActivationCode': operation(
		'Get on-prem agent activation code',
		'read',
		z.strictObject({ id: z.int().positive() }),
		z.array(z.looseObject({ code: z.string().nullish() })),
		(a) => ({
			path: `/api/on_prem_agents/${encodeURIComponent(a['id'])}/activation_code`,
		}),
	),
	'projectGrants.getAProjectGrant': operation(
		'Get a project grant',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				project: z
					.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						environment: z
							.looseObject({ id: z.number(), type: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				project_role: z
					.looseObject({ id: z.string(), name: z.string().nullish() })
					.nullish(),
				user_group: z.json().nullish(),
				user: z
					.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
			}),
		}),
		(a) => ({ path: `/api/project_grants/${encodeURIComponent(a['id'])}` }),
	),
	'projectGrants.listProjectGrants': operation(
		'List project grants',
		'read',
		z.strictObject({
			id: segment,
			'page[number]': z.int().optional(),
			'page[size]': z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					project_role: z
						.looseObject({ id: z.string(), name: z.string().nullish() })
						.nullish(),
					user: z
						.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					user_group: z.json().nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/projects/${encodeURIComponent(a['id'])}/project_grants`,
			query: {
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'projectRoles.listProjectRoles': operation(
		'List project roles',
		'read',
		z.strictObject({
			name: z.string().optional(),
			'page[number]': z.int().optional(),
			'page[size]': z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					members_count: z.number().nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/project_roles`,
			query: {
				name: a['name'],
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'projectRoles.getProjectRoleDetails': operation(
		'Get project role details',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				config: z
					.looseObject({
						recipe: z
							.looseObject({ privileges: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				members_count: z.number().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/project_roles/${encodeURIComponent(a['id'])}` }),
	),
	'projects.getAProjectBuild': operation(
		'Get a project build',
		'read',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			description: z.json().nullish(),
			project_id: z.string().nullish(),
			state: z.string().nullish(),
			performed_by_name: z.string().nullish(),
			download_url: z.string().nullish(),
		}),
		(a) => ({ path: `/api/project_builds/${encodeURIComponent(a['id'])}` }),
	),
	'projects.getADeployment': operation(
		'Get a deployment',
		'read',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			project_build_id: z.number().nullish(),
			environment_type: z.string().nullish(),
			project_id: z.string().nullish(),
			state: z.string().nullish(),
			detailed_state: z.string().nullish(),
			performed_by_name: z.string().nullish(),
			assets: z
				.array(
					z.looseObject({
						id: z.json().nullish(),
						name: z.string(),
						type: z.string().nullish(),
						state: z.string().nullish(),
						folder: z.string().nullish(),
					}),
				)
				.nullish(),
			review_state: z.string().nullish(),
			reviews: z
				.array(
					z.looseObject({
						status: z.string(),
						comment: z.string().nullish(),
						reviewer_name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({ path: `/api/deployments/${encodeURIComponent(a['id'])}` }),
	),
	'projects.listDeployments': operation(
		'List deployments',
		'read',
		z.strictObject({
			project_id: z.string().optional(),
			folder_id: z.string().optional(),
			environment_type: z.string().optional(),
			state: z.string().optional(),
			from: z.json().optional(),
			to: z.json().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.looseObject({
			items: z.array(
				z.looseObject({
					id: z.number(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					project_build_id: z.number().nullish(),
					environment_type: z.string().nullish(),
					project_id: z.string().nullish(),
					state: z.string().nullish(),
					detailed_state: z.string().nullish(),
					performed_by_name: z.string().nullish(),
					assets: z
						.array(
							z.looseObject({
								id: z.json().nullish(),
								name: z.json(),
								type: z.json().nullish(),
								state: z.json().nullish(),
								folder: z.json().nullish(),
							}),
						)
						.nullish(),
					review_state: z.string().nullish(),
					reviews: z
						.array(
							z.looseObject({
								status: z.json(),
								comment: z.json().nullish(),
								reviewer_name: z.json().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/deployments`,
			query: {
				project_id: a['project_id'],
				folder_id: a['folder_id'],
				environment_type: a['environment_type'],
				state: a['state'],
				from: a['from'],
				to: a['to'],
				page: a['page'],
				per_page: a['per_page'],
			},
		}),
	),
	'projects.listEligibleReviewersForADeployment': operation(
		'List eligible reviewers for a deployment',
		'read',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({
			reviewers: z
				.array(
					z.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						avatar_url: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/deployments/${encodeURIComponent(a['id'])}/eligible_reviewers`,
		}),
	),
	'recipeLifecycleManagement.viewAssetsInAFolder': operation(
		'View assets in a folder',
		'read',
		z.strictObject({
			folder_id: z.int().optional(),
			include_test_cases: z.boolean().optional(),
			include_data: z.boolean().optional(),
		}),
		z.looseObject({
			result: z.looseObject({
				assets: z
					.array(
						z.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							version: z.number().nullish(),
							folder: z.string().nullish(),
							absolute_path: z.string().nullish(),
							root_folder: z.boolean().nullish(),
							unreachable: z.boolean().nullish(),
							zip_name: z.string().nullish(),
							checked: z.boolean().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/export_manifests/folder_assets`,
			query: {
				folder_id: a['folder_id'],
				include_test_cases: a['include_test_cases'],
				include_data: a['include_data'],
			},
		}),
	),
	'recipeLifecycleManagement.viewAnExportManifest': operation(
		'View an export manifest',
		'read',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({
			result: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				last_exported_at: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				project_path: z.string().nullish(),
				status: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/export_manifests/${encodeURIComponent(a['id'])}` }),
	),
	'recipeLifecycleManagement.getPackageByID': operation(
		'Get package by ID',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.number(),
			operation_type: z.string().nullish(),
			status: z.string().nullish(),
			export_manifest_id: z.number().nullish(),
			download_url: z.string().nullish(),
		}),
		(a) => ({ path: `/api/packages/${encodeURIComponent(a['id'])}` }),
	),
	'recipes.getRecipeDetails': operation(
		'Get recipe details',
		'read',
		z.strictObject({
			id: z.int().positive(),
			'includes[]': z.array(z.string()).optional(),
		}),
		z.looseObject({
			id: z.number(),
			user_id: z.number().nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			copy_count: z.number().nullish(),
			trigger_application: z.string().nullish(),
			action_applications: z.array(z.string()).nullish(),
			applications: z.array(z.string()).nullish(),
			description: z.string().nullish(),
			project_id: z.number().nullish(),
			parameters_schema: z.array(z.json()).nullish(),
			parameters: z.record(z.string(), z.json()).nullish(),
			folder_id: z.number().nullish(),
			running: z.boolean().nullish(),
			job_succeeded_count: z.number().nullish(),
			job_failed_count: z.number().nullish(),
			lifetime_task_count: z.number().nullish(),
			last_run_at: z.string().nullish(),
			last_job_started_at: z.string().nullish(),
			stopped_at: z.string().nullish(),
			webhook_url: z.string().nullish(),
			stop_cause: z.json().nullish(),
			config: z
				.array(
					z.looseObject({
						keyword: z.string().nullish(),
						name: z.string(),
						provider: z.string().nullish(),
						skip_validation: z.boolean().nullish(),
						account_id: z.json().nullish(),
					}),
				)
				.nullish(),
			trigger_closure: z.json().nullish(),
			code: z.string().nullish(),
			version_no: z.number().nullish(),
			version_author_name: z.string().nullish(),
			version_author_email: z.string().nullish(),
			version_comment: z.string().nullish(),
			author_name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['id'])}`,
			query: { 'includes[]': a['includes[]'] },
		}),
	),
	'recipes.listRecipeJobCounts': operation(
		'List recipe job counts',
		'read',
		z.strictObject({ 'recipe_ids[]': z.array(z.int()) }),
		z.looseObject({
			result: z.looseObject({
				items: z.array(
					z.looseObject({
						recipe_id: z.number().nullish(),
						job_succeeded_count: z.number().nullish(),
						job_failed_count: z.number().nullish(),
					}),
				),
			}),
		}),
		(a) => ({
			path: `/api/recipes/job_counts`,
			query: { 'recipe_ids[]': a['recipe_ids[]'] },
		}),
	),
	'recipes.listRecipesBelongingToAUser': operation(
		'List recipes belonging to a user',
		'read',
		z.strictObject({
			adapter_names_all: z.string().optional(),
			adapter_names_any: z.string().optional(),
			folder_id: z.string().optional(),
			with_subfolders: z.boolean().optional(),
			order: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
			running: z.boolean().optional(),
			since_id: z.int().optional(),
			stopped_after: z.string().optional(),
			stop_cause: z.string().optional(),
			updated_after: z.string().optional(),
			'includes[]': z.array(z.string()).optional(),
			exclude_code: z.boolean().optional(),
		}),
		z.looseObject({
			items: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					running: z.boolean().nullish(),
					code: z.string().nullish(),
					config: z
						.union([z.string(), z.array(z.record(z.string(), z.json()))])
						.nullish(),
				}),
			),
			page: z.number().nullish(),
			count: z.number().nullish(),
			per_page: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/recipes`,
			query: {
				adapter_names_all: a['adapter_names_all'],
				adapter_names_any: a['adapter_names_any'],
				folder_id: a['folder_id'],
				with_subfolders: a['with_subfolders'],
				order: a['order'],
				page: a['page'],
				per_page: a['per_page'],
				running: a['running'],
				since_id: a['since_id'],
				stopped_after: a['stopped_after'],
				stop_cause: a['stop_cause'],
				updated_after: a['updated_after'],
				'includes[]': a['includes[]'],
				exclude_code: a['exclude_code'],
			},
		}),
	),
	'recipes.getRecipeVersions': operation(
		'Get recipe versions',
		'read',
		z.strictObject({
			recipe_id: segment,
			page: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					comment: z.string().nullish(),
					version_no: z.number().nullish(),
					author_name: z.string().nullish(),
					author_email: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/versions`,
			query: { page: a['page'], per_page: a['per_page'] },
		}),
	),
	'recipes.getASpecificRecipeVersion': operation(
		'Get a specific recipe version',
		'read',
		z.strictObject({ recipe_id: segment, id: segment }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					comment: z.string().nullish(),
					version_no: z.number().nullish(),
					author_name: z.string().nullish(),
					author_email: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/versions/${encodeURIComponent(a['id'])}`,
		}),
	),
	'recipes.getRecipeHealth': operation(
		'Get recipe health',
		'read',
		z.strictObject({ recipe_id: z.int().positive() }),
		z.looseObject({
			data: z.looseObject({
				checks: z
					.array(
						z.looseObject({
							rule: z
								.looseObject({
									uuid: z.json().nullish(),
									title: z.json().nullish(),
									category: z.json().nullish(),
									impact: z.json().nullish(),
									effort: z.json().nullish(),
									level: z.json().nullish(),
									is_copilot_reparable: z.json().nullish(),
								})
								.nullish(),
							violations: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				report: z
					.looseObject({
						total_score: z.number().nullish(),
						impact: z
							.looseObject({
								low: z
									.looseObject({
										total: z.json().nullish(),
										broken_rules: z.json().nullish(),
										violations: z.json().nullish(),
										weight: z.json().nullish(),
									})
									.nullish(),
								medium: z
									.looseObject({
										total: z.json().nullish(),
										broken_rules: z.json().nullish(),
										violations: z.json().nullish(),
										weight: z.json().nullish(),
									})
									.nullish(),
								high: z
									.looseObject({
										total: z.json().nullish(),
										broken_rules: z.json().nullish(),
										violations: z.json().nullish(),
										weight: z.json().nullish(),
									})
									.nullish(),
								critical: z
									.looseObject({
										total: z.json().nullish(),
										broken_rules: z.json().nullish(),
										violations: z.json().nullish(),
										weight: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						completed_at: z.string().nullish(),
					})
					.nullish(),
				version: z.number().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/health`,
		}),
	),
	'staticAssets.listResources': operation(
		'List resources',
		'read',
		z.strictObject({ project_name: z.string(), path: z.string() }),
		z.looseObject({
			items: z.array(
				z.looseObject({
					filename: z.string().nullish(),
					updated_by: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/static_assets/files`,
			query: { project_name: a['project_name'], path: a['path'] },
		}),
	),
	'team.getListOfCollaborators': operation(
		'Get list of collaborators',
		'read',
		z.strictObject({ email: z.string().optional() }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					grant_type: z.string().nullish(),
					user_groups: z
						.array(
							z.looseObject({
								id: z.json(),
								name: z.json().nullish(),
								system: z.json().nullish(),
							}),
						)
						.nullish(),
					roles: z
						.array(
							z.looseObject({
								environment_type: z.json().nullish(),
								role_name: z.json().nullish(),
								role_type: z.json().nullish(),
							}),
						)
						.nullish(),
					last_activity_log: z
						.looseObject({
							id: z.number(),
							event_type: z.string().nullish(),
							created_at: z.string().nullish(),
						})
						.nullish(),
					external_id: z.json().nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					time_zone: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			total: z.number().nullish(),
		}),
		(a) => ({ path: `/api/members`, query: { email: a['email'] } }),
	),
	'team.getCollaboratorDetails': operation(
		'Get collaborator details',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				grant_type: z.string().nullish(),
				user_groups: z
					.array(
						z.looseObject({
							id: z.string(),
							name: z.string().nullish(),
							system: z.boolean().nullish(),
						}),
					)
					.nullish(),
				roles: z
					.array(
						z.looseObject({
							environment_type: z.string().nullish(),
							role_name: z.string().nullish(),
							role_type: z.string().nullish(),
						}),
					)
					.nullish(),
				last_activity_log: z
					.looseObject({
						id: z.number(),
						event_type: z.string().nullish(),
						created_at: z.string().nullish(),
					})
					.nullish(),
				external_id: z.json().nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				time_zone: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/members/${encodeURIComponent(a['id'])}` }),
	),
	'team.listACollaboratorSProjectGrants': operation(
		"List a collaborator's project grants",
		'read',
		z.strictObject({
			id: segment,
			'page[number]': z.int().optional(),
			'page[size]': z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					project: z
						.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							environment: z
								.looseObject({ id: z.json(), type: z.json().nullish() })
								.nullish(),
						})
						.nullish(),
					project_role: z
						.looseObject({ id: z.string(), name: z.string().nullish() })
						.nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/members/${encodeURIComponent(a['id'])}/project_grants`,
			query: {
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'team.getCollaboratorPrivileges': operation(
		'Get collaborator privileges',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					environment_type: z.string().nullish(),
					name: z.string(),
					role_type: z.string().nullish(),
					privileges: z
						.looseObject({
							Recipes: z.array(z.json()).nullish(),
							Folders: z.array(z.json()).nullish(),
							Projects: z.array(z.json()).nullish(),
						})
						.nullish(),
				}),
			),
		}),
		(a) => ({ path: `/api/members/${encodeURIComponent(a['id'])}/privileges` }),
	),
	'team.getCollaboratorProjectPrivileges': operation(
		'Get collaborator project privileges',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					environment: z
						.looseObject({ id: z.number(), type: z.string().nullish() })
						.nullish(),
					projects: z.record(z.string(), z.json()).nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/members/${encodeURIComponent(a['id'])}/projects_privileges`,
		}),
	),
	'testAutomation.getTheCurrentStateOfATestCaseRunRequest': operation(
		'Get the current state of a test case run request',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				status: z.string().nullish(),
				user: z.looseObject({ id: z.number() }).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				coverage: z
					.looseObject({
						value: z.number().nullish(),
						total_actions_count: z.number().nullish(),
						total_visited_actions_count: z.number().nullish(),
						recipes: z
							.array(
								z.looseObject({
									id: z.json(),
									version_no: z.json().nullish(),
									coverage: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				results: z
					.array(
						z.looseObject({
							recipe: z
								.looseObject({ id: z.json(), name: z.json().nullish() })
								.nullish(),
							test_case: z
								.looseObject({ id: z.json(), name: z.json().nullish() })
								.nullish(),
							job: z.looseObject({ id: z.json() }).nullish(),
							status: z.string(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/test_cases/run_requests/${encodeURIComponent(a['id'])}`,
		}),
	),
	'workatoIdentityIam.listUsers': operation(
		'List users',
		'read',
		z.strictObject({
			query: z.string().optional(),
			'emails[]': z.array(z.string()).optional(),
			'user_ids[]': z.array(z.string()).optional(),
			name: z.string().optional(),
			'user_group_ids[]': z.array(z.string()).optional(),
			environment_id: z.string().optional(),
			order_by: z.string().optional(),
			order: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					last_signed_in_at: z.string().nullish(),
					created_at: z.string().nullish(),
					environment_ids: z.array(z.string()).nullish(),
					user_groups: z
						.array(
							z.looseObject({
								id: z.json(),
								environment_id: z.json().nullish(),
								name: z.json().nullish(),
							}),
						)
						.nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/iam/users`,
			query: {
				query: a['query'],
				'emails[]': a['emails[]'],
				'user_ids[]': a['user_ids[]'],
				name: a['name'],
				'user_group_ids[]': a['user_group_ids[]'],
				environment_id: a['environment_id'],
				order_by: a['order_by'],
				order: a['order'],
				page: a['page'],
				per_page: a['per_page'],
			},
		}),
	),
	'workatoIdentityIam.getUserByID': operation(
		'Get user by ID',
		'read',
		z.strictObject({ 'user-id': segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				email: z.string().nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				last_signed_in_at: z.string().nullish(),
				created_at: z.string().nullish(),
				environment_ids: z.array(z.string()).nullish(),
				user_groups: z
					.array(
						z.looseObject({
							id: z.string(),
							environment_id: z.string().nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({ path: `/api/iam/users/${encodeURIComponent(a['user-id'])}` }),
	),
	'workatoIdentityIam.listUserGroups': operation(
		'List user groups',
		'read',
		z.strictObject({
			query: z.string().optional(),
			order_by: z.string().optional(),
			order: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					environment_id: z.string().nullish(),
					name: z.string().nullish(),
					users_count: z.number().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/iam/user_groups`,
			query: {
				query: a['query'],
				order_by: a['order_by'],
				order: a['order'],
				page: a['page'],
				per_page: a['per_page'],
			},
		}),
	),
	'workatoIdentityIam.getUserGroupByID': operation(
		'Get user group by ID',
		'read',
		z.strictObject({ 'user-group-id': segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				environment_id: z.string().nullish(),
				name: z.string().nullish(),
				users_count: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/iam/user_groups/${encodeURIComponent(a['user-group-id'])}`,
		}),
	),
	'workatoIdentityIam.listGroupMembers': operation(
		'List group members',
		'read',
		z.strictObject({
			'user-group-id': segment,
			page: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					last_signed_in_at: z.string().nullish(),
					created_at: z.string().nullish(),
					environment_ids: z.array(z.string()).nullish(),
					user_groups: z
						.array(
							z.looseObject({
								id: z.json(),
								environment_id: z.json().nullish(),
								name: z.json().nullish(),
							}),
						)
						.nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/iam/user_groups/${encodeURIComponent(a['user-group-id'])}/members`,
			query: { page: a['page'], per_page: a['per_page'] },
		}),
	),
	'workatoIdentityIam.listAppLinks': operation(
		'List app links',
		'read',
		z.strictObject({
			app_type: z.string().optional(),
			app_user_id: z.string().optional(),
			'app_user_ids[]': z.array(z.string()).optional(),
			user_id: z.string().optional(),
			'user_ids[]': z.array(z.string()).optional(),
			state: z.string().optional(),
			order_by: z.string().optional(),
			order: z.string().optional(),
			page: z.int().optional(),
			per_page: z.int().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					app_type: z.string().nullish(),
					app_user_id: z.string().nullish(),
					user_id: z.string().nullish(),
					state: z.string().nullish(),
					linked_at: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					auth_link: z.json().nullish(),
				}),
			),
			total: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/iam/app_links`,
			query: {
				app_type: a['app_type'],
				app_user_id: a['app_user_id'],
				'app_user_ids[]': a['app_user_ids[]'],
				user_id: a['user_id'],
				'user_ids[]': a['user_ids[]'],
				state: a['state'],
				order_by: a['order_by'],
				order: a['order'],
				page: a['page'],
				per_page: a['per_page'],
			},
		}),
	),
	'workspaceWebSearch.getTheWorkspaceWebSearchSetting': operation(
		'Get the workspace web search setting',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.looseObject({
				enabled: z.boolean().nullish(),
				residency_acknowledged: z.boolean().nullish(),
			}),
		}),
		(a) => ({ path: `/api/agentic/workspace_web_search` }),
	),
	'xchange.listPackages': operation(
		'List packages',
		'read',
		z.strictObject({
			status: z.string().optional(),
			builder_id: z.number().optional(),
			tenant_builder_id: z.number().optional(),
			text: z.string().optional(),
			sort: z.string().optional(),
			'page[number]': z.number().optional(),
			'page[size]': z.number().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					is_own: z.boolean().nullish(),
					is_published: z.boolean().nullish(),
					last_version: z
						.looseObject({
							version: z.string().nullish(),
							status: z.string(),
							release_notes: z.string().nullish(),
							connectors: z.array(z.json()).nullish(),
						})
						.nullish(),
					latest_activity: z
						.looseObject({
							user_id: z.number().nullish(),
							user_name: z.string().nullish(),
							event_type: z.string().nullish(),
							timestamp: z.string().nullish(),
						})
						.nullish(),
				}),
			),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
			total: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/xchange/packages`,
			query: {
				status: a['status'],
				builder_id: a['builder_id'],
				tenant_builder_id: a['tenant_builder_id'],
				text: a['text'],
				sort: a['sort'],
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'xchange.listAPackageSVersions': operation(
		"List a package's versions",
		'read',
		z.strictObject({
			package_id: segment,
			builder_id: z.number().optional(),
			created_at_from: z.string().optional(),
			created_at_to: z.string().optional(),
			exclude_rejected: z.boolean().optional(),
			'page[number]': z.number().optional(),
			'page[size]': z.number().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					version: z.string().nullish(),
					status: z.string().nullish(),
					release_notes: z.string().nullish(),
					created_at: z.string().nullish(),
					last_installed_at: z.string().nullish(),
					installations: z
						.looseObject({
							direct: z.number().nullish(),
							private_library: z.number().nullish(),
							sharing_link: z.number().nullish(),
						})
						.nullish(),
				}),
			),
			max_installations_count: z.number().nullish(),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
				})
				.nullish(),
			total: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/xchange/packages/${encodeURIComponent(a['package_id'])}/versions`,
			query: {
				builder_id: a['builder_id'],
				created_at_from: a['created_at_from'],
				created_at_to: a['created_at_to'],
				exclude_rejected: a['exclude_rejected'],
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'xchange.getAPackageVersion': operation(
		'Get a package version',
		'read',
		z.strictObject({ version_id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				version: z.string().nullish(),
				status: z.string().nullish(),
				builder_id: z.number().nullish(),
				builder: z
					.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						avatar_url: z.string().nullish(),
					})
					.nullish(),
				description: z.string().nullish(),
				release_notes: z.string().nullish(),
				created_at: z.string().nullish(),
				project_handles: z.array(z.string()).nullish(),
				content: z
					.looseObject({
						counters: z.looseObject({ recipe: z.number().nullish() }).nullish(),
						connectors: z.array(z.string()).nullish(),
					})
					.nullish(),
				package: z
					.looseObject({
						id: z.string(),
						name: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
				projects: z
					.array(
						z.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							folder_id: z.number().nullish(),
						}),
					)
					.nullish(),
				installations: z
					.looseObject({
						direct: z.number().nullish(),
						private_library: z.number().nullish(),
						sharing_link: z.number().nullish(),
					})
					.nullish(),
				private_library_publication: z
					.looseObject({
						id: z.string(),
						card_description: z.string().nullish(),
						version: z
							.looseObject({ id: z.string(), version: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				review: z
					.looseObject({
						id: z.string(),
						status: z.string().nullish(),
						comments: z.string().nullish(),
						updated_at: z.string().nullish(),
						author: z
							.looseObject({
								id: z.number(),
								name: z.string().nullish(),
								avatar_url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/xchange/versions/${encodeURIComponent(a['version_id'])}`,
		}),
	),
	'xchange.getVersionCreationStatus': operation(
		'Get version creation status',
		'read',
		z.strictObject({ draft_id: z.int().positive() }),
		z.looseObject({
			data: z.looseObject({
				version_draft_id: z.number().nullish(),
				status: z.string(),
				error_message: z.json().nullish(),
				package_id: z.string().nullish(),
				version_id: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/xchange/versions/${encodeURIComponent(a['draft_id'])}/version_draft`,
		}),
	),
	'xchange.getAVersionZipDownloadURL': operation(
		'Get a version .zip download URL',
		'read',
		z.strictObject({ version_id: segment }),
		z.looseObject({
			data: z.looseObject({
				version_id: z.string().nullish(),
				download_url: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/xchange/packages/versions/${encodeURIComponent(a['version_id'])}/export`,
		}),
	),
	'xchange.listPackageConsumers': operation(
		'List package consumers',
		'read',
		z.strictObject({
			package_id: segment,
			installation_status: z.string().optional(),
			version_id: z.string().optional(),
			text: z.string().optional(),
			'page[number]': z.number().optional(),
			'page[size]': z.number().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					avatar_url: z.string().nullish(),
					external_id: z.string().nullish(),
				}),
			),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
					total: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/xchange/packages/${encodeURIComponent(a['package_id'])}/consumers`,
			query: {
				installation_status: a['installation_status'],
				version_id: a['version_id'],
				text: a['text'],
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'xchange.listDistributionBatches': operation(
		'List distribution batches',
		'read',
		z.strictObject({
			package_id: z.string().optional(),
			version_id: z.string().optional(),
			from: z.json().optional(),
			to: z.json().optional(),
			status: z.string().optional(),
			active: z.boolean().optional(),
			'page[number]': z.number().optional(),
			'page[size]': z.number().optional(),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					version_id: z.string().nullish(),
					version: z.string().nullish(),
					status: z.string().nullish(),
					target_workspaces: z
						.looseObject({
							total: z.number().nullish(),
							pending: z.number().nullish(),
							completed: z.number().nullish(),
							failed: z.number().nullish(),
						})
						.nullish(),
					created_at: z.string().nullish(),
				}),
			),
			page: z
				.looseObject({
					number: z.number().nullish(),
					size: z.number().nullish(),
					total: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/xchange/distributions`,
			query: {
				package_id: a['package_id'],
				version_id: a['version_id'],
				from: a['from'],
				to: a['to'],
				status: a['status'],
				active: a['active'],
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'xchange.getADistributionBatchByID': operation(
		'Get a distribution batch by ID',
		'read',
		z.strictObject({
			id: segment,
			include_details: z.boolean().optional(),
			'page[number]': z.number().optional(),
			'page[size]': z.number().optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				version_id: z.string().nullish(),
				version: z.string().nullish(),
				status: z.string().nullish(),
				target_workspaces: z
					.looseObject({
						total: z.number().nullish(),
						pending: z.number().nullish(),
						completed: z.number().nullish(),
						failed: z.number().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				details: z
					.array(
						z.looseObject({
							id: z.string(),
							environment_id: z.number().nullish(),
							environment_name: z.string().nullish(),
							environment_external_id: z.string().nullish(),
							status: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
			page: z.number().nullish(),
			total: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/xchange/distributions/${encodeURIComponent(a['id'])}`,
			query: {
				include_details: a['include_details'],
				'page[number]': a['page[number]'],
				'page[size]': a['page[size]'],
			},
		}),
	),
	'accountProperties.upsertProperty': operation(
		'Upsert property',
		'write',
		z.strictObject({ body: z.strictObject({ properties: z.json() }) }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({ path: `/api/properties`, method: 'POST', body: a.body }),
	),
	'agentStudio.createAGenie': operation(
		'Create a genie',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				description: z.string(),
				folder_id: z.string(),
				instructions: z.string(),
				ai_model: z.string().optional(),
				ai_provider: z.string().optional(),
				ai_provider_type: z.string().optional(),
				ai_provider_id: z.string().optional(),
				code_interpreter_enabled: z.boolean().optional(),
				shared_account_id: z.int(),
				custom_oauth_key_id: z.int(),
				matrix: z.boolean(),
				channel_mode: z.string().optional(),
				channel_scope: z.string().optional(),
				response_mode: z.string().optional(),
				channel_whitelist: z.string().optional(),
				triggers: z.array(z.json()).optional(),
				web_search_enabled: z.boolean().optional(),
			}),
		}),
		z.looseObject({ id: z.string() }),
		(a) => ({ path: `/api/agentic/genies`, method: 'POST', body: a.body }),
	),
	'agentStudio.deleteAGenie': operation(
		'Delete a genie',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ success: z.string() }),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'agentStudio.startAGenie': operation(
		'Start a genie',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['id'])}/start`,
			method: 'POST',
		}),
	),
	'agentStudio.stopAGenie': operation(
		'Stop a genie',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['id'])}/stop`,
			method: 'POST',
		}),
	),
	'agentStudio.assignASkillToAGenie': operation(
		'Assign a skill to a genie',
		'destructive',
		z.strictObject({
			id: segment,
			body: z
				.strictObject({
					skill_ids: z.array(z.string()).optional(),
					mcp_server_ids: z.array(z.string()).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			skills: z
				.array(z.looseObject({ id: z.string(), name: z.string().nullish() }))
				.nullish(),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['id'])}/assign_skills`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentStudio.removeASkillFromAGenie': operation(
		'Remove a skill from a genie',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ skill_ids: z.array(z.string()) }),
		}),
		z.looseObject({
			skills: z
				.array(z.looseObject({ id: z.string(), name: z.string().nullish() }))
				.nullish(),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['id'])}/remove_skills`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentStudio.assignAKnowledgeBaseToAGenie': operation(
		'Assign a knowledge base to a genie',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ knowledge_base_ids: z.array(z.string()) }),
		}),
		z.looseObject({
			knowledge_bases: z
				.array(z.looseObject({ id: z.string(), name: z.string().nullish() }))
				.nullish(),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['id'])}/assign_knowledge_bases`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentStudio.removeAKnowledgeBaseFromAGenie': operation(
		'Remove a knowledge base from a genie',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ knowledge_base_ids: z.array(z.string()) }),
		}),
		z.looseObject({
			knowledge_bases: z
				.array(z.looseObject({ id: z.string(), name: z.string().nullish() }))
				.nullish(),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['id'])}/remove_knowledge_bases`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentStudio.assignAUserGroupToAGenie': operation(
		'Assign a user group to a genie',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ user_group_ids: z.array(z.string()) }),
		}),
		z.looseObject({
			user_groups: z
				.array(z.looseObject({ id: z.string(), name: z.string().nullish() }))
				.nullish(),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['id'])}/assign_user_groups`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentStudio.removeAUserGroupFromAGenie': operation(
		'Remove a user group from a genie',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ user_group_ids: z.array(z.string()) }),
		}),
		z.looseObject({
			user_groups: z
				.array(z.looseObject({ id: z.string(), name: z.string().nullish() }))
				.nullish(),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['id'])}/remove_user_groups`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentStudio.createOrUpdateAPolicy': operation(
		'Create or update a policy',
		'write',
		z.strictObject({
			id: segment,
			policy_type: segment,
			genie_id: z.string(),
			body: z.strictObject({ configuration: z.record(z.string(), z.json()) }),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				policy_type: z.string().nullish(),
				configuration: z
					.looseObject({
						filters: z
							.array(
								z.looseObject({
									type: z.json().nullish(),
									strength: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/agentic/genies/${encodeURIComponent(a['id'])}/guardrails/policies/${encodeURIComponent(a['policy_type'])}`,
			method: 'PUT',
			query: { genie_id: a['genie_id'] },
			body: a.body,
		}),
	),
	'agentStudio.createAKnowledgeBase': operation(
		'Create a knowledge base',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				description: z.string(),
				folder_id: z.string(),
				source_type: z.string(),
				data_sources: z.string(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			folder_id: z.string().nullish(),
			source_type: z.string().nullish(),
			data_sources: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/agentic/knowledge_bases`,
			method: 'POST',
			body: a.body,
		}),
	),
	'agentStudio.deleteAKnowledgeBase': operation(
		'Delete a knowledge base',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ success: z.string() }),
		(a) => ({
			path: `/api/agentic/knowledge_bases/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'agentStudio.createASkillFromAnExistingRecipe': operation(
		'Create a skill from an existing recipe',
		'destructive',
		z.strictObject({ body: z.strictObject({ recipe_id: z.int() }) }),
		z.looseObject({
			name: z.string(),
			description: z.string().nullish(),
			recipe_id: z.number().nullish(),
			folder_id: z.string().nullish(),
			project_id: z.string().nullish(),
		}),
		(a) => ({ path: `/api/agentic/skills`, method: 'POST', body: a.body }),
	),
	'apiPlatform.createAnAPICollection': operation(
		'Create an API collection',
		'write',
		z.strictObject({
			project_id: z.string(),
			body: z.strictObject({ name: z.string() }),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			version: z.string().nullish(),
			url: z.string().nullish(),
			api_spec_url: z.string().nullish(),
			project_id: z.string().nullish(),
			public_access: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/api_collections`,
			method: 'POST',
			query: { project_id: a['project_id'] },
			body: a.body,
		}),
	),
	'apiPlatform.updateAnAPICollection': operation(
		'Update an API collection',
		'write',
		z.strictObject({
			api_collection_id: segment,
			body: z
				.strictObject({
					name: z.string().optional(),
					proxy_connection_id: z.string().optional(),
					public_access: z.boolean().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			version: z.string().nullish(),
			url: z.string().nullish(),
			api_spec_url: z.string().nullish(),
			project_id: z.string().nullish(),
			public_access: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/api_collections/${encodeURIComponent(a['api_collection_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'apiPlatform.deleteAnAPICollection': operation(
		'Delete an API collection',
		'destructive',
		z.strictObject({ api_collection_id: segment }),
		z.looseObject({ result: z.looseObject({ success: z.literal(true) }) }),
		(a) => ({
			path: `/api/api_collections/${encodeURIComponent(a['api_collection_id'])}`,
			method: 'DELETE',
		}),
	),
	'apiPlatform.createAnAPIEndpoint': operation(
		'Create an API endpoint',
		'write',
		z.strictObject({
			api_collection_id: segment,
			body: z.strictObject({
				name: z.string(),
				method: z.string(),
				path: z.string(),
				description: z.string().optional(),
				flow_id: z.string().optional(),
				use_cache: z.boolean().optional(),
				cache_keys: z.array(z.json()).optional(),
				cache_ttl: z.int().optional(),
				recipe_timeout: z.int().optional(),
				validate_request: z.boolean().optional(),
				validation_formula: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			api_collection_id: z.number().nullish(),
			flow_id: z.number().nullish(),
			name: z.string().nullish(),
			method: z.string().nullish(),
			url: z.string().nullish(),
			legacy_url: z.json().nullish(),
			base_path: z.string().nullish(),
			path: z.string().nullish(),
			active: z.boolean().nullish(),
			legacy: z.boolean().nullish(),
			description: z.string().nullish(),
			use_cache: z.boolean().nullish(),
			cache_keys: z.array(z.json()).nullish(),
			cache_ttl: z.number().nullish(),
			recipe_timeout: z.json().nullish(),
			validate_request: z.boolean().nullish(),
			validation_formula: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/api_collections/${encodeURIComponent(a['api_collection_id'])}/api_endpoints`,
			method: 'POST',
			body: a.body,
		}),
	),
	'apiPlatform.updateAnAPIEndpoint': operation(
		'Update an API endpoint',
		'write',
		z.strictObject({
			api_collection_id: segment,
			api_endpoint_id: segment,
			body: z
				.strictObject({
					name: z.string().optional(),
					method: z.string().optional(),
					path: z.string().optional(),
					description: z.string().optional(),
					flow_id: z.string().optional(),
					use_cache: z.boolean().optional(),
					cache_keys: z.array(z.json()).optional(),
					cache_ttl: z.int().optional(),
					recipe_timeout: z.int().optional(),
					validate_request: z.boolean().optional(),
					validation_formula: z.string().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			id: z.number(),
			api_collection_id: z.number().nullish(),
			flow_id: z.number().nullish(),
			name: z.string().nullish(),
			method: z.string().nullish(),
			url: z.string().nullish(),
			legacy_url: z.json().nullish(),
			base_path: z.string().nullish(),
			path: z.string().nullish(),
			active: z.boolean().nullish(),
			legacy: z.boolean().nullish(),
			description: z.string().nullish(),
			use_cache: z.boolean().nullish(),
			cache_keys: z.array(z.json()).nullish(),
			cache_ttl: z.number().nullish(),
			recipe_timeout: z.json().nullish(),
			validate_request: z.boolean().nullish(),
			validation_formula: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/api_collections/${encodeURIComponent(a['api_collection_id'])}/api_endpoints/${encodeURIComponent(a['api_endpoint_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'apiPlatform.deleteACertificateBundle': operation(
		'Delete a certificate bundle',
		'destructive',
		z.strictObject({ certificate_bundle_id: segment }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/cert_bundles/${encodeURIComponent(a['certificate_bundle_id'])}`,
			method: 'DELETE',
		}),
	),
	'collaboratorGroups.createACollaboratorGroup': operation(
		'Create a collaborator group',
		'write',
		z.strictObject({
			body: z.strictObject({
				user_group: z.strictObject({
					name: z.string(),
					description: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				members_count: z.number().nullish(),
				system: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/user_groups`, method: 'POST', body: a.body }),
	),
	'collaboratorGroups.updateACollaboratorGroup': operation(
		'Update a collaborator group',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				user_group: z.strictObject({
					name: z.string(),
					description: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				members_count: z.number().nullish(),
				system: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/user_groups/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'connections.createAConnection': operation(
		'Create a connection',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string().optional(),
				provider: z.string().optional(),
				parent_id: z.string().optional(),
				folder_id: z.string(),
				external_id: z.string().optional(),
				on_prem_group_id: z.int().optional(),
				shell_connection: z.boolean().optional(),
				input: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			application: z.string().nullish(),
			id: z.number(),
			name: z.string().nullish(),
			description: z.json().nullish(),
			authorized_at: z.string().nullish(),
			authorization_status: z.string().nullish(),
			authorization_error: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			external_id: z.json().nullish(),
			folder_id: z.number().nullish(),
			connection_lost_at: z.json().nullish(),
			connection_lost_reason: z.json().nullish(),
			parent_id: z.json().nullish(),
			project_id: z.number().nullish(),
			on_prem_group_id: z.json().nullish(),
		}),
		(a) => ({ path: `/api/connections`, method: 'POST', body: a.body }),
	),
	'connections.updateAConnection': operation(
		'Update a connection',
		'write',
		z.strictObject({
			connection_id: segment,
			body: z
				.strictObject({
					name: z.string().optional(),
					parent_id: z.string().optional(),
					folder_id: z.string().optional(),
					external_id: z.string().optional(),
					on_prem_group_id: z.int().optional(),
					shell_connection: z.boolean().optional(),
					input: z.record(z.string(), z.json()).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			application: z.string().nullish(),
			id: z.number(),
			name: z.string().nullish(),
			description: z.json().nullish(),
			authorized_at: z.string().nullish(),
			authorization_status: z.string().nullish(),
			authorization_error: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			external_id: z.string().nullish(),
			folder_id: z.number().nullish(),
			connection_lost_at: z.json().nullish(),
			connection_lost_reason: z.json().nullish(),
			parent_id: z.number().nullish(),
			project_id: z.number().nullish(),
			on_prem_group_id: z.json().nullish(),
		}),
		(a) => ({
			path: `/api/connections/${encodeURIComponent(a['connection_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'connections.disconnectAConnection': operation(
		'Disconnect a connection',
		'destructive',
		z.strictObject({
			connection_id: segment,
			body: z.strictObject({ force: z.boolean().optional() }).optional(),
		}),
		z.looseObject({ success: z.literal(true), status: z.string().nullish() }),
		(a) => ({
			path: `/api/connections/${encodeURIComponent(a['connection_id'])}/disconnect`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.deleteAConnection': operation(
		'Delete a connection',
		'destructive',
		z.strictObject({ connection_id: segment }),
		z.looseObject({ success: z.literal(true), status: z.string().nullish() }),
		(a) => ({
			path: `/api/connections/${encodeURIComponent(a['connection_id'])}`,
			method: 'DELETE',
		}),
	),
	'crossWorkspaceSharing.createAGrant': operation(
		'Create a grant',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				description: z.string().optional(),
				environments: z.array(z.json()).optional(),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				handle: z.string().nullish(),
				name: z.string(),
				description: z.string().nullish(),
				created_by: z.looseObject({ name: z.string() }).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				environments: z
					.array(
						z.looseObject({
							source_environment_id: z.number().nullish(),
							source_environment_type: z.string().nullish(),
							target_environments: z.array(z.json()).nullish(),
							assets: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/cross_workspace/grants`,
			method: 'POST',
			body: a.body,
		}),
	),
	'dataPipelines.createADataPipeline': operation(
		'Create a data pipeline',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				source_provider: z.string(),
				source_shared_account_id: z.int(),
				destination_provider: z.string(),
				destination_shared_account_id: z.int(),
				folder_id: z.int().optional(),
				source_config: z.record(z.string(), z.json()).optional(),
				destination_config: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			handle: z.string().nullish(),
			folder_id: z.number().nullish(),
			user_id: z.number().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			source_provider: z.string().nullish(),
			source_shared_account_id: z.number().nullish(),
			source_config: z.record(z.string(), z.json()).nullish(),
			destination_provider: z.string().nullish(),
			destination_shared_account_id: z.number().nullish(),
			destination_config: z.record(z.string(), z.json()).nullish(),
			running: z.boolean().nullish(),
			last_run_at: z.json().nullish(),
			stopped_at: z.json().nullish(),
		}),
		(a) => ({ path: `/api/data_pipelines`, method: 'POST', body: a.body }),
	),
	'dataPipelines.updateADataPipeline': operation(
		'Update a data pipeline',
		'write',
		z.strictObject({
			data_pipeline_id: z.int().positive(),
			body: z
				.strictObject({
					name: z.string().optional(),
					folder_id: z.int().optional(),
					source_config: z.record(z.string(), z.json()).optional(),
					destination_config: z.record(z.string(), z.json()).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			handle: z.string().nullish(),
			folder_id: z.number().nullish(),
			user_id: z.number().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			source_provider: z.string().nullish(),
			source_shared_account_id: z.number().nullish(),
			source_config: z.record(z.string(), z.json()).nullish(),
			destination_provider: z.string().nullish(),
			destination_shared_account_id: z.number().nullish(),
			destination_config: z.record(z.string(), z.json()).nullish(),
			running: z.boolean().nullish(),
			last_run_at: z.string().nullish(),
			stopped_at: z.string().nullish(),
			last_synced_at: z.string().nullish(),
			next_sync_at: z.json().nullish(),
			successful_object_runs_count: z.number().nullish(),
			failed_object_runs_count: z.number().nullish(),
			last_sync: z
				.looseObject({
					started_at: z.string().nullish(),
					completed_at: z.string().nullish(),
					successful_object_runs_count: z.number().nullish(),
					failed_object_runs_count: z.number().nullish(),
					total_object_runs_count: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/data_pipelines/${encodeURIComponent(a['data_pipeline_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'dataPipelines.deleteADataPipeline': operation(
		'Delete a data pipeline',
		'destructive',
		z.strictObject({ data_pipeline_id: z.int().positive() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/data_pipelines/${encodeURIComponent(a['data_pipeline_id'])}`,
			method: 'DELETE',
		}),
	),
	'dataPipelines.startADataPipeline': operation(
		'Start a data pipeline',
		'destructive',
		z.strictObject({ data_pipeline_id: z.int().positive() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/data_pipelines/${encodeURIComponent(a['data_pipeline_id'])}/start`,
			method: 'PUT',
		}),
	),
	'dataPipelines.stopADataPipeline': operation(
		'Stop a data pipeline',
		'destructive',
		z.strictObject({ data_pipeline_id: z.int().positive() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/data_pipelines/${encodeURIComponent(a['data_pipeline_id'])}/stop`,
			method: 'PUT',
		}),
	),
	'dataPipelines.reSyncObjects': operation(
		'Re-sync objects',
		'destructive',
		z.strictObject({
			data_pipeline_id: z.int().positive(),
			body: z.strictObject({ objects: z.array(z.json()) }),
		}),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/data_pipelines/${encodeURIComponent(a['data_pipeline_id'])}/resync`,
			method: 'POST',
			body: a.body,
		}),
	),
	'dataTables.createDataTable': operation(
		'Create data table',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				folder_id: z.int(),
				schema: z.array(z.json()),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				schema: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							name: z.string(),
							optional: z.boolean().nullish(),
							field_id: z.string().nullish(),
							metadata: z.record(z.string(), z.json()).nullish(),
							multivalue: z.boolean().nullish(),
							relation: z
								.looseObject({
									table_id: z.json().nullish(),
									field_id: z.json().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({ path: `/api/data_tables`, method: 'POST', body: a.body }),
	),
	'dataTables.updateDataTable': operation(
		'Update data table',
		'write',
		z.strictObject({
			data_table_id: segment,
			body: z.strictObject({
				name: z.string(),
				folder_id: z.string().optional(),
				schema: z.array(z.json()),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				schema: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							name: z.string(),
							optional: z.boolean().nullish(),
							field_id: z.string().nullish(),
							default_value: z.array(z.json()).nullish(),
							metadata: z.record(z.string(), z.json()).nullish(),
							multivalue: z.boolean().nullish(),
						}),
					)
					.nullish(),
				folder_id: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/data_tables/${encodeURIComponent(a['data_table_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'dataTables.deleteDataTable': operation(
		'Delete data table',
		'destructive',
		z.strictObject({ data_table_id: segment }),
		z.looseObject({ data: z.looseObject({ status: z.string() }) }),
		(a) => ({
			path: `/api/data_tables/${encodeURIComponent(a['data_table_id'])}`,
			method: 'DELETE',
		}),
	),
	'dataTables.truncateDataTable': operation(
		'Truncate data table',
		'destructive',
		z.strictObject({ data_table_id: segment }),
		z.looseObject({ data: z.looseObject({ status: z.string() }) }),
		(a) => ({
			path: `/api/data_tables/${encodeURIComponent(a['data_table_id'])}/truncate`,
			method: 'POST',
		}),
	),
	'environmentManagement.createATag': operation(
		'Create a tag',
		'write',
		z.strictObject({
			body: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				color: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				handle: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				color: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/tags`, method: 'POST', body: a.body }),
	),
	'environmentManagement.updateATag': operation(
		'Update a tag',
		'write',
		z.strictObject({
			handle: segment,
			body: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				color: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				handle: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				color: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/tags/${encodeURIComponent(a['handle'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'environmentRoles.createAnEnvironmentRole': operation(
		'Create an environment role',
		'write',
		z.strictObject({
			body: z.strictObject({
				environment_role: z.strictObject({
					name: z.string(),
					config: z.record(z.string(), z.json()),
					inheritable: z.boolean().optional(),
				}),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				config: z
					.looseObject({
						team: z.looseObject({ privileges: z.string().nullish() }).nullish(),
					})
					.nullish(),
				members_count: z.number().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/environment_roles`, method: 'POST', body: a.body }),
	),
	'environmentRoles.updateAnEnvironmentRole': operation(
		'Update an environment role',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				environment_role: z.strictObject({
					name: z.string(),
					config: z.record(z.string(), z.json()),
					inheritable: z.boolean().optional(),
				}),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				config: z
					.looseObject({
						team: z.looseObject({ privileges: z.string().nullish() }).nullish(),
					})
					.nullish(),
				members_count: z.number().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/environment_roles/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'eventStreams.updateATopic': operation(
		'Update a topic',
		'write',
		z.strictObject({
			topic_id: segment,
			body: z
				.strictObject({
					name: z.string().optional(),
					folder_id: z.number().optional(),
					schema: z.array(z.json()).optional(),
					retention: z.number().optional(),
					description: z.string().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				folder_id: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				retention: z.number().nullish(),
				schema: z
					.array(
						z.looseObject({
							control_type: z.string().nullish(),
							label: z.string().nullish(),
							name: z.string(),
							optional: z.boolean().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				description: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/event_streams/topics/${encodeURIComponent(a['topic_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'eventStreams.purgeATopic': operation(
		'Purge a topic',
		'destructive',
		z.strictObject({ topic_id: segment }),
		z.looseObject({ data: z.looseObject({ status: z.string() }) }),
		(a) => ({
			path: `/api/event_streams/topics/${encodeURIComponent(a['topic_id'])}/purge`,
			method: 'PUT',
		}),
	),
	'eventStreams.deleteATopic': operation(
		'Delete a topic',
		'destructive',
		z.strictObject({ topic_id: segment }),
		z.looseObject({ data: z.looseObject({ status: z.string() }) }),
		(a) => ({
			path: `/api/event_streams/topics/${encodeURIComponent(a['topic_id'])}`,
			method: 'DELETE',
		}),
	),
	'folders.updateAFolder': operation(
		'Update a folder',
		'write',
		z.strictObject({
			folder_id: segment,
			body: z
				.strictObject({
					name: z.string().optional(),
					parent_id: z.string().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			parent_id: z.number().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/folders/${encodeURIComponent(a['folder_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'folders.deleteAFolder': operation(
		'Delete a folder',
		'destructive',
		z.strictObject({ folder_id: segment, force: z.boolean().optional() }),
		z.looseObject({ success: z.string() }),
		(a) => ({
			path: `/api/folders/${encodeURIComponent(a['folder_id'])}`,
			method: 'DELETE',
			query: { force: a['force'] },
		}),
	),
	'folders.deleteAProject': operation(
		'Delete a project',
		'destructive',
		z.strictObject({ project_id: segment }),
		z.looseObject({ success: z.string() }),
		(a) => ({
			path: `/api/projects/${encodeURIComponent(a['project_id'])}`,
			method: 'DELETE',
		}),
	),
	'insights.executeInsightsSQLQuery': operation(
		'Execute Insights SQL query',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				sql: z.string(),
				output_format: z.literal('json').optional(),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				columns: z
					.array(
						z.looseObject({
							qualifier: z.string().nullish(),
							label: z.string().nullish(),
							type: z.string().nullish(),
							hints: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				data: z.array(z.array(z.json())),
				has_more_rows: z.boolean().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/insights/v1/query`,
			method: 'POST',
			body: { ...a.body, output_format: 'json' },
		}),
	),
	'jobs.repeatJobs': operation(
		'Repeat jobs',
		'destructive',
		z.strictObject({
			recipe_id: segment,
			body: z.strictObject({ job_ids: z.array(z.string()) }),
		}),
		z.looseObject({
			results: z
				.array(
					z.looseObject({
						requested_job_id: z.string().nullish(),
						status: z.string(),
						job: z.looseObject({ id: z.string() }).nullish(),
					}),
				)
				.nullish(),
			summary: z
				.looseObject({
					total_requested: z.number().nullish(),
					total_enqueued: z.number().nullish(),
					total_failed: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/repeat_jobs`,
			method: 'POST',
			body: a.body,
		}),
	),
	'jobs.cancelJobs': operation(
		'Cancel jobs',
		'destructive',
		z.strictObject({
			recipe_id: segment,
			body: z.strictObject({ job_ids: z.array(z.string()) }),
		}),
		z.looseObject({
			results: z
				.array(
					z.looseObject({
						requested_job_id: z.string().nullish(),
						status: z.string(),
					}),
				)
				.nullish(),
			summary: z
				.looseObject({
					total_requested: z.number().nullish(),
					total_succeeded: z.number().nullish(),
					total_failed: z.number().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/cancel_jobs`,
			method: 'POST',
			body: a.body,
		}),
	),
	'lookupTables.addARow': operation(
		'Add a row',
		'write',
		z.strictObject({
			lookup_table_id: z.int().positive(),
			body: z.strictObject({ data: rowData }),
		}),
		z.looseObject({
			id: z.number(),
			data: rowData.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/lookup_tables/${encodeURIComponent(a['lookup_table_id'])}/rows`,
			method: 'POST',
			body: a.body,
		}),
	),
	'lookupTables.createANewLookupTable': operation(
		'Create a new lookup table',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				project_id: z.int().optional(),
				schema: z.json(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			schema: z.string().nullish(),
			project_id: z.number().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({ path: `/api/lookup_tables`, method: 'POST', body: a.body }),
	),
	'lookupTables.updateARow': operation(
		'Update a row',
		'write',
		z.strictObject({
			lookup_table_id: z.int().positive(),
			row_id: z.int().positive(),
			body: z.strictObject({ data: rowData }),
		}),
		z.looseObject({
			id: z.number(),
			data: rowData.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/lookup_tables/${encodeURIComponent(a['lookup_table_id'])}/rows/${encodeURIComponent(a['row_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'lookupTables.deleteARow': operation(
		'Delete a row',
		'destructive',
		z.strictObject({
			lookup_table_id: z.int().positive(),
			row_id: z.int().positive(),
		}),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/lookup_tables/${encodeURIComponent(a['lookup_table_id'])}/rows/${encodeURIComponent(a['row_id'])}`,
			method: 'DELETE',
		}),
	),
	'mcpServers.createAnMCPServer': operation(
		'Create an MCP server',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				folder_id: z.number(),
				description: z.string().optional(),
				asset_id: z.number().optional(),
				tools: z.array(z.json()).optional(),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				asset_type: z.string().nullish(),
				logo_url: z.string().nullish(),
				tools_count: z.number().nullish(),
				mcp_url: z.string().nullish(),
				auth_type: z.string().nullish(),
				idp_user_group_ids: z.array(z.json()).nullish(),
				api_collection: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/mcp/mcp_servers`, method: 'POST', body: a.body }),
	),
	'mcpServers.updateAnMCPServer': operation(
		'Update an MCP server',
		'write',
		z.strictObject({
			handle: segment,
			body: z
				.strictObject({
					name: z.string().optional(),
					description: z.string().optional(),
					auth_type: z.string().optional(),
					idp_user_group_ids: z.array(z.string()).optional(),
					folder_id: z.number().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				asset_type: z.string().nullish(),
				logo_url: z.string().nullish(),
				tools_count: z.number().nullish(),
				mcp_url: z.string().nullish(),
				auth_type: z.string().nullish(),
				idp_user_group_ids: z.array(z.json()).nullish(),
				api_collection: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['handle'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'mcpServers.assignToolsToAnMCPServer': operation(
		'Assign tools to an MCP server',
		'destructive',
		z.strictObject({
			handle: segment,
			body: z.strictObject({ tools: z.array(z.json()) }),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				asset_type: z.string().nullish(),
				logo_url: z.string().nullish(),
				tools_count: z.number().nullish(),
				mcp_url: z.string().nullish(),
				auth_type: z.string().nullish(),
				idp_user_group_ids: z.array(z.json()).nullish(),
				api_collection: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['handle'])}/assign_tools`,
			method: 'POST',
			body: a.body,
		}),
	),
	'mcpServers.assignUserGroupsToAnMCPServer': operation(
		'Assign user groups to an MCP server',
		'destructive',
		z.strictObject({
			handle: segment,
			body: z.strictObject({ idp_user_group_ids: z.array(z.string()) }),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				asset_type: z.string().nullish(),
				logo_url: z.string().nullish(),
				tools_count: z.number().nullish(),
				mcp_url: z.string().nullish(),
				auth_type: z.string().nullish(),
				idp_user_group_ids: z.array(z.string()).nullish(),
				api_collection: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['handle'])}/assign_user_groups`,
			method: 'POST',
			body: a.body,
		}),
	),
	'mcpServers.removeUserGroupsFromAnMCPServer': operation(
		'Remove user groups from an MCP server',
		'destructive',
		z.strictObject({
			handle: segment,
			body: z.strictObject({ idp_user_group_ids: z.array(z.string()) }),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				asset_type: z.string().nullish(),
				logo_url: z.string().nullish(),
				tools_count: z.number().nullish(),
				mcp_url: z.string().nullish(),
				auth_type: z.string().nullish(),
				idp_user_group_ids: z.array(z.string()).nullish(),
				api_collection: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['handle'])}/remove_user_groups`,
			method: 'POST',
			body: a.body,
		}),
	),
	'mcpServers.moveMCPServerToADifferentFolder': operation(
		'Move MCP server to a different folder',
		'write',
		z.strictObject({
			handle: segment,
			body: z.strictObject({ folder_id: z.number() }),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				asset_type: z.string().nullish(),
				logo_url: z.string().nullish(),
				tools_count: z.number().nullish(),
				mcp_url: z.string().nullish(),
				auth_type: z.string().nullish(),
				idp_user_group_ids: z.array(z.string()).nullish(),
				api_collection: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['handle'])}/update_folder`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'mcpServers.updateServerPolicyConfiguration': operation(
		'Update server policy configuration',
		'write',
		z.strictObject({
			mcp_server_handle: segment,
			body: z.strictObject({
				mcp_server_policy: z.strictObject({
					rate_limits: z.record(z.string(), z.json()).optional(),
					quota_limits: z.record(z.string(), z.json()).optional(),
					ip_allow_list: z.array(z.string()).optional(),
					ip_deny_list: z.array(z.string()).optional(),
				}),
			}),
		}),
		z.looseObject({
			id: z.number(),
			mcp_server_id: z.number().nullish(),
			rate_limits: z
				.looseObject({ per_minute: z.number().nullish() })
				.nullish(),
			quota_limits: z.looseObject({ per_day: z.number().nullish() }).nullish(),
			ip_allow_list: z.array(z.string()).nullish(),
			ip_deny_list: z.array(z.json()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['mcp_server_handle'])}/server_policies`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'mcpServers.updateToolDescription': operation(
		'Update tool description',
		'write',
		z.strictObject({
			mcp_server_handle: segment,
			id: segment,
			body: z.strictObject({ description: z.string().optional() }).optional(),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			trigger_application: z.string().nullish(),
			action_applications: z.array(z.string()).nullish(),
			flow_id: z.number().nullish(),
			vua_required: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['mcp_server_handle'])}/tools/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'mcpServers.createAnMCPAccessAssignment': operation(
		'Create an MCP access assignment',
		'destructive',
		z.strictObject({
			mcp_server_handle: segment,
			body: z
				.strictObject({
					idp_user_id: z.string().optional(),
					idp_user_group_id: z.string().optional(),
					all_tools: z.boolean().optional(),
					tool_ids: z.array(z.int()).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				idp_user_id: z.json().nullish(),
				idp_user_group_id: z.string().nullish(),
				all_tools: z.boolean().nullish(),
				tool_ids: z.array(z.number()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['mcp_server_handle'])}/access_assignments`,
			method: 'POST',
			body: a.body,
		}),
	),
	'mcpServers.updateAnMCPAccessAssignment': operation(
		'Update an MCP access assignment',
		'destructive',
		z.strictObject({
			mcp_server_handle: segment,
			id: segment,
			body: z
				.strictObject({
					all_tools: z.boolean().optional(),
					tool_ids: z.array(z.int()).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				idp_user_id: z.json().nullish(),
				idp_user_group_id: z.string().nullish(),
				all_tools: z.boolean().nullish(),
				tool_ids: z.array(z.number()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/mcp/mcp_servers/${encodeURIComponent(a['mcp_server_handle'])}/access_assignments/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'projectGrants.updateAProjectGrant': operation(
		'Update a project grant',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				project_grant: z.strictObject({ project_role_id: z.string() }),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				project: z
					.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						environment: z
							.looseObject({ id: z.number(), type: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				project_role: z
					.looseObject({ id: z.string(), name: z.string().nullish() })
					.nullish(),
				user_group: z
					.looseObject({
						id: z.string(),
						name: z.string().nullish(),
						system: z.boolean().nullish(),
					})
					.nullish(),
				user: z.json().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/project_grants/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'projectRoles.createAProjectRole': operation(
		'Create a project role',
		'write',
		z.strictObject({
			body: z.strictObject({
				project_role: z.strictObject({
					name: z.string(),
					config: z.record(z.string(), z.json()),
					inheritable: z.boolean().optional(),
				}),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				config: z
					.looseObject({
						recipe: z
							.looseObject({ privileges: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				members_count: z.number().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/project_roles`, method: 'POST', body: a.body }),
	),
	'projectRoles.updateAProjectRole': operation(
		'Update a project role',
		'write',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				project_role: z.strictObject({
					name: z.string(),
					config: z.record(z.string(), z.json()),
					inheritable: z.boolean().optional(),
				}),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				name: z.string().nullish(),
				config: z
					.looseObject({
						recipe: z
							.looseObject({ privileges: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				members_count: z.number().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/project_roles/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'projects.buildAProject': operation(
		'Build a project',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z
				.strictObject({
					description: z.string().optional(),
					include_test_cases: z.boolean().optional(),
					include_tags: z.boolean().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			id: z.number(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			description: z.string().nullish(),
			project_id: z.string().nullish(),
			state: z.string().nullish(),
			performed_by_name: z.string().nullish(),
			download_url: z.json().nullish(),
		}),
		(a) => ({
			path: `/api/projects/${encodeURIComponent(a['id'])}/build`,
			method: 'POST',
			body: a.body,
		}),
	),
	'projects.deployAProjectBuild': operation(
		'Deploy a project build',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({
				environment_type: z.string(),
				title: z.string().optional(),
				description: z.string().optional(),
				include_tags: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			title: z.json().nullish(),
			description: z.json().nullish(),
			project_build_id: z.number().nullish(),
			environment_type: z.string().nullish(),
			project_id: z.string().nullish(),
			state: z.string().nullish(),
			detailed_state: z.string().nullish(),
			performed_by_name: z.string().nullish(),
			assets: z.json().nullish(),
		}),
		(a) => ({
			path: `/api/project_builds/${encodeURIComponent(a['id'])}/deploy`,
			method: 'POST',
			body: a.body,
		}),
	),
	'projects.deployAProject': operation(
		'Deploy a project',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({
				environment_type: z.string(),
				title: z.string().optional(),
				description: z.string().optional(),
				include_tags: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			title: z.json().nullish(),
			description: z.json().nullish(),
			project_build_id: z.number().nullish(),
			environment_type: z.string().nullish(),
			project_id: z.string().nullish(),
			state: z.string().nullish(),
			performed_by_name: z.string().nullish(),
			assets: z.json().nullish(),
		}),
		(a) => ({
			path: `/api/projects/${encodeURIComponent(a['id'])}/deploy`,
			method: 'POST',
			body: a.body,
		}),
	),
	'projects.assignReviewersToADeployment': operation(
		'Assign reviewers to a deployment',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({ reviewer_ids: z.array(z.string()) }),
		}),
		z.looseObject({
			reviews: z
				.array(
					z.looseObject({
						deployment_id: z.number().nullish(),
						reviewer_id: z.number().nullish(),
						status: z.string(),
						comment: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			authors: z
				.array(
					z.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						avatar_url: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/deployments/${encodeURIComponent(a['id'])}/assign_reviewers`,
			method: 'POST',
			body: a.body,
		}),
	),
	'projects.submitADeploymentForReview': operation(
		'Submit a deployment for review',
		'destructive',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/deployments/${encodeURIComponent(a['id'])}/submit_for_review`,
			method: 'POST',
		}),
	),
	'projects.approveADeployment': operation(
		'Approve a deployment',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({ comment: z.string() }),
		}),
		z.looseObject({
			review: z
				.looseObject({
					deployment_id: z.number().nullish(),
					reviewer_id: z.number().nullish(),
					status: z.string(),
					comment: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/deployments/${encodeURIComponent(a['id'])}/approve`,
			method: 'POST',
			body: a.body,
		}),
	),
	'projects.rejectADeployment': operation(
		'Reject a deployment',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({ comment: z.string() }),
		}),
		z.looseObject({
			review: z
				.looseObject({
					deployment_id: z.number().nullish(),
					reviewer_id: z.number().nullish(),
					status: z.string(),
					comment: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/deployments/${encodeURIComponent(a['id'])}/reject`,
			method: 'POST',
			body: a.body,
		}),
	),
	'projects.reOpenADeploymentForReview': operation(
		'Re-open a deployment for review',
		'destructive',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/deployments/${encodeURIComponent(a['id'])}/reopen`,
			method: 'POST',
		}),
	),
	'projects.updateADeploymentReviewComment': operation(
		'Update a deployment review comment',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({ comment: z.string() }),
		}),
		z.looseObject({
			review: z
				.looseObject({
					deployment_id: z.number().nullish(),
					reviewer_id: z.number().nullish(),
					status: z.string(),
					comment: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		}),
		(a) => ({
			path: `/api/deployments/${encodeURIComponent(a['id'])}/update_review_comment`,
			method: 'POST',
			body: a.body,
		}),
	),
	'projects.deployAnApprovedDeployment': operation(
		'Deploy an approved deployment',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({ include_tags: z.boolean().optional() }).optional(),
		}),
		z.looseObject({
			id: z.number(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			project_build_id: z.number().nullish(),
			environment_type: z.string().nullish(),
			project_id: z.string().nullish(),
			state: z.string().nullish(),
			detailed_state: z.string().nullish(),
			performed_by_name: z.string().nullish(),
			assets: z
				.array(
					z.looseObject({
						id: z.json().nullish(),
						name: z.string(),
						type: z.string().nullish(),
						state: z.string().nullish(),
						folder: z.string().nullish(),
					}),
				)
				.nullish(),
			review_state: z.string().nullish(),
			reviews: z
				.array(
					z.looseObject({
						status: z.string(),
						comment: z.string().nullish(),
						reviewer_name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/api/deployments/${encodeURIComponent(a['id'])}/deploy`,
			method: 'POST',
			body: a.body,
		}),
	),
	'recipeLifecycleManagement.createAnExportManifest': operation(
		'Create an export manifest',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				assets: z.record(z.string(), z.json()),
				id: z.int(),
				type: z.string(),
				checked: z.boolean().optional(),
				version: z.int().optional(),
				folder: z.string().optional(),
				absolute_path: z.string(),
				root_folder: z.boolean().optional(),
				unreachable: z.boolean().optional(),
				zip_name: z.string().optional(),
				folder_id: z.int().optional(),
				auto_generate_assets: z.boolean().optional(),
				include_test_cases: z.boolean().optional(),
				include_data: z.boolean().optional(),
				include_tags: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			result: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				last_exported_at: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				project_path: z.string().nullish(),
				status: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/export_manifests`, method: 'POST', body: a.body }),
	),
	'recipeLifecycleManagement.updateAnExportManifest': operation(
		'Update an export manifest',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({
				name: z.string().optional(),
				assets: z.record(z.string(), z.json()),
				type: z.string(),
				checked: z.boolean().optional(),
				version: z.int().optional(),
				folder: z.string().optional(),
				absolute_path: z.string().optional(),
				root_folder: z.boolean().optional(),
				unreachable: z.boolean().optional(),
				zip_name: z.string().optional(),
				folder_id: z.int().optional(),
				auto_generate_assets: z.boolean().optional(),
				include_test_cases: z.boolean().optional(),
				include_data: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			result: z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				last_exported_at: z.json().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.json().nullish(),
				project_path: z.string().nullish(),
				status: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/export_manifests/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'recipeLifecycleManagement.deleteAnExportManifest': operation(
		'Delete an export manifest',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			result: z.looseObject({
				success: z.literal(true),
				status: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/export_manifests/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'recipeLifecycleManagement.exportAPackageBasedOnAManifest': operation(
		'Export a package based on a manifest',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.number(),
			operation_type: z.string().nullish(),
			status: z.string().nullish(),
			include_tags: z.boolean().nullish(),
			export_manifest_id: z.number().nullish(),
			download_url: z.json().nullish(),
		}),
		(a) => ({
			path: `/api/packages/export/${encodeURIComponent(a['id'])}`,
			method: 'POST',
		}),
	),
	'recipes.createARecipe': operation(
		'Create a recipe',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				recipe: z.strictObject({
					name: z.string().optional(),
					code: z.string(),
					config: z.string().optional(),
					folder_id: z.string(),
					description: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({ success: z.boolean().nullish(), id: z.number() }),
		(a) => ({ path: `/api/recipes`, method: 'POST', body: a.body }),
	),
	'recipes.updateARecipe': operation(
		'Update a recipe',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z
				.strictObject({
					recipe: z
						.strictObject({
							name: z.string().optional(),
							code: z.string().optional(),
							config: z.string().optional(),
							folder_id: z.string().optional(),
							description: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
		}),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'recipes.copyARecipe': operation(
		'Copy a recipe',
		'destructive',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({ folder_id: z.string() }),
		}),
		z.looseObject({
			success: z.literal(true),
			new_flow_id: z.number().nullish(),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['id'])}/copy`,
			method: 'POST',
			body: a.body,
		}),
	),
	'recipes.startARecipe': operation(
		'Start a recipe',
		'destructive',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['id'])}/start`,
			method: 'PUT',
		}),
	),
	'recipes.stopARecipe': operation(
		'Stop a recipe',
		'destructive',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['id'])}/stop`,
			method: 'PUT',
		}),
	),
	'recipes.deleteARecipe': operation(
		'Delete a recipe',
		'destructive',
		z.strictObject({ id: z.int().positive() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'recipes.resetRecipeTrigger': operation(
		'Reset recipe trigger',
		'destructive',
		z.strictObject({ recipe_id: z.int().positive() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/reset_trigger`,
			method: 'POST',
		}),
	),
	'recipes.updateAConnectionForARecipe': operation(
		'Update a connection for a recipe',
		'destructive',
		z.strictObject({
			recipe_id: z.int().positive(),
			body: z.strictObject({
				adapter_name: z.string(),
				connection_id: z.int(),
			}),
		}),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/connect`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'recipes.activateAPollingTriggerForARecipe': operation(
		'Activate a polling trigger for a recipe',
		'destructive',
		z.strictObject({ recipe_id: z.int().positive() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/poll_now`,
			method: 'POST',
		}),
	),
	'recipes.forceAnOnDemandRunOfARecipe': operation(
		'Force an on-demand run of a recipe',
		'destructive',
		z.strictObject({ recipe_id: segment }),
		z.looseObject({
			success: z.literal(true),
			job_handles: z.array(z.string()).nullish(),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/force_run`,
			method: 'POST',
		}),
	),
	'recipes.updateARecipeVersionComment': operation(
		'Update a recipe version comment',
		'destructive',
		z.strictObject({
			recipe_id: segment,
			id: segment,
			body: z.strictObject({ comment: z.string() }),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number(),
					comment: z.string().nullish(),
					version_no: z.number().nullish(),
					author_name: z.string().nullish(),
					author_email: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/versions/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'recipes.startAnalyzingRecipeHealth': operation(
		'Start analyzing recipe health',
		'destructive',
		z.strictObject({ recipe_id: z.int().positive() }),
		z.looseObject({ status: z.string() }),
		(a) => ({
			path: `/api/recipes/${encodeURIComponent(a['recipe_id'])}/health`,
			method: 'POST',
		}),
	),
	'roleMigration.migrateSystemRoles': operation(
		'Migrate system roles',
		'destructive',
		z.strictObject({
			body: z.strictObject({ dry_run: z.boolean().optional() }).optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				environment_roles: z
					.array(
						z.looseObject({
							name: z.string(),
							config: z.record(z.string(), z.json()).nullish(),
						}),
					)
					.nullish(),
				project_roles: z
					.array(
						z.looseObject({
							name: z.string(),
							config: z.record(z.string(), z.json()).nullish(),
						}),
					)
					.nullish(),
				collaborators: z
					.array(
						z.looseObject({
							user_id: z.number().nullish(),
							email: z.string().nullish(),
							name: z.string(),
							roles: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				projects: z
					.array(
						z.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							environment: z.string().nullish(),
							collaborators: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				moderators: z
					.array(
						z.looseObject({
							user_id: z.number().nullish(),
							email: z.string().nullish(),
							name: z.string(),
							environment_role: z.string().nullish(),
							project_role: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/roles_migration/system_roles`,
			method: 'POST',
			body: a.body,
		}),
	),
	'roleMigration.migrateACustomRole': operation(
		'Migrate a custom role',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				privilege_group_id: z.int(),
				environment_role: z.strictObject({
					name: z.string(),
					additional_permissions: z.record(z.string(), z.json()).optional(),
				}),
				project_role: z.strictObject({
					name: z.string(),
					additional_permissions: z.record(z.string(), z.json()).optional(),
				}),
				dry_run: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				environment_roles: z
					.array(
						z.looseObject({
							name: z.string(),
							config: z
								.looseObject({
									lookup_table: z.json().nullish(),
									manage_projects: z.json().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				project_roles: z
					.array(
						z.looseObject({
							name: z.string(),
							config: z
								.looseObject({
									recipe: z.json().nullish(),
									project_administration: z.json().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				collaborators: z
					.array(
						z.looseObject({
							user_id: z.number().nullish(),
							email: z.string().nullish(),
							name: z.string(),
							roles: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				projects: z
					.array(
						z.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							environment: z.string().nullish(),
							collaborators: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				moderators: z
					.array(
						z.looseObject({
							user_id: z.number().nullish(),
							email: z.string().nullish(),
							name: z.string(),
							environment_role: z.string().nullish(),
							project_role: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/roles_migration/custom_role`,
			method: 'POST',
			body: a.body,
		}),
	),
	'roles.updateACustomRole': operation(
		'Update a custom role',
		'write',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({
				all_folders: z.string(),
				folder_ids: z.array(z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			inheritable: z.boolean().nullish(),
			folder_ids: z.array(z.number()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			privileges: z
				.looseObject({ Recipes: z.array(z.string()).nullish() })
				.nullish(),
		}),
		(a) => ({
			path: `/api/roles/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'roles.copyACustomRole': operation(
		'Copy a custom role',
		'write',
		z.strictObject({
			id: z.int().positive(),
			body: z.strictObject({
				name: z.string(),
				folder_ids: z.array(z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			inheritable: z.boolean().nullish(),
			folder_ids: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		(a) => ({
			path: `/api/roles/${encodeURIComponent(a['id'])}/copy`,
			method: 'POST',
			body: a.body,
		}),
	),
	'staticAssets.deleteAResource': operation(
		'Delete a resource',
		'destructive',
		z.strictObject({ project_name: z.string(), path: z.string() }),
		z.looseObject({ success: z.literal(true) }),
		(a) => ({
			path: `/api/static_assets/files`,
			method: 'DELETE',
			query: { project_name: a['project_name'], path: a['path'] },
		}),
	),
	'tagAssignments.manageTagAssignments': operation(
		'Manage tag assignments',
		'destructive',
		z.strictObject({
			body: z
				.strictObject({
					add_tags: z.array(z.string()).optional(),
					remove_tags: z.array(z.string()).optional(),
					recipe_ids: z.array(z.int()).optional(),
					connection_ids: z.array(z.int()).optional(),
				})
				.optional(),
		}),
		z.looseObject({ accepted: z.literal(true) }),
		(a) => ({
			path: '/api/tags_assignments',
			method: 'POST',
			body: a.body,
			emptyOk: true,
		}),
	),
	'testAutomation.runTestCases': operation(
		'Run test cases',
		'destructive',
		z.strictObject({
			body: z
				.strictObject({
					manifest_id: z.int().optional(),
					project_id: z.int().optional(),
					folder_id: z.int().optional(),
					recipe_id: z.int().optional(),
					test_case_ids: z.array(z.string()).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				status: z.string().nullish(),
				user: z.looseObject({ id: z.number() }).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				results: z
					.array(
						z.looseObject({
							recipe: z
								.looseObject({ id: z.json(), name: z.json().nullish() })
								.nullish(),
							test_case: z
								.looseObject({ id: z.json(), name: z.json().nullish() })
								.nullish(),
							job: z.looseObject({ id: z.json() }).nullish(),
							status: z.string(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/test_cases/run_requests`,
			method: 'POST',
			body: a.body,
		}),
	),
	'workatoIdentityIam.createUser': operation(
		'Create user',
		'destructive',
		z.strictObject({ body: z.strictObject({ users: z.array(z.json()) }) }),
		z.looseObject({
			data: z.array(
				z.looseObject({ id: z.string(), invitation_url: z.string().nullish() }),
			),
		}),
		(a) => ({ path: `/api/iam/users`, method: 'POST', body: a.body }),
	),
	'workatoIdentityIam.updateUser': operation(
		'Update user',
		'write',
		z.strictObject({
			'user-id': segment,
			body: z
				.strictObject({
					name: z.string().optional(),
					user_group_ids: z.array(z.string()).optional(),
					environment_types: z.array(z.string()).optional(),
					environment_user_groups: z.array(z.json()).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				email: z.string().nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				last_signed_in_at: z.string().nullish(),
				created_at: z.string().nullish(),
				environment_ids: z.array(z.string()).nullish(),
				user_groups: z
					.array(
						z.looseObject({
							id: z.string(),
							environment_id: z.string().nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/iam/users/${encodeURIComponent(a['user-id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'workatoIdentityIam.deleteUser': operation(
		'Delete user',
		'destructive',
		z.strictObject({ 'user-id': segment }),
		z.looseObject({ data: z.json().nullish() }),
		(a) => ({
			path: `/api/iam/users/${encodeURIComponent(a['user-id'])}`,
			method: 'DELETE',
		}),
	),
	'workatoIdentityIam.addUserToGroup': operation(
		'Add user to group',
		'write',
		z.strictObject({
			'user-id': segment,
			body: z.strictObject({
				user_group_id: z.string(),
				environment_id: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				email: z.string().nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				last_signed_in_at: z.string().nullish(),
				created_at: z.string().nullish(),
				environment_ids: z.array(z.string()).nullish(),
				user_groups: z
					.array(
						z.looseObject({
							id: z.string(),
							environment_id: z.string().nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/iam/users/${encodeURIComponent(a['user-id'])}/add_to_group`,
			method: 'POST',
			body: a.body,
		}),
	),
	'workatoIdentityIam.removeUserFromGroup': operation(
		'Remove user from group',
		'destructive',
		z.strictObject({
			'user-id': segment,
			body: z.strictObject({
				user_group_id: z.string(),
				environment_id: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				email: z.string().nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				last_signed_in_at: z.string().nullish(),
				created_at: z.string().nullish(),
				environment_ids: z.array(z.string()).nullish(),
				user_groups: z.array(z.json()).nullish(),
			}),
		}),
		(a) => ({
			path: `/api/iam/users/${encodeURIComponent(a['user-id'])}/remove_from_group`,
			method: 'POST',
			body: a.body,
		}),
	),
	'workatoIdentityIam.createUserGroup': operation(
		'Create user group',
		'destructive',
		z.strictObject({
			body: z
				.strictObject({
					user_group: z.strictObject({ name: z.string() }).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				environment_id: z.string().nullish(),
				name: z.string().nullish(),
				users_count: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/iam/user_groups`, method: 'POST', body: a.body }),
	),
	'workatoIdentityIam.updateUserGroup': operation(
		'Update user group',
		'write',
		z.strictObject({
			'user-group-id': segment,
			body: z
				.strictObject({
					user_group: z.strictObject({ name: z.string() }).optional(),
				})
				.optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				environment_id: z.string().nullish(),
				name: z.string().nullish(),
				users_count: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/iam/user_groups/${encodeURIComponent(a['user-group-id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'workatoIdentityIam.deleteUserGroup': operation(
		'Delete user group',
		'destructive',
		z.strictObject({ 'user-group-id': segment }),
		z.looseObject({ data: z.json().nullish() }),
		(a) => ({
			path: `/api/iam/user_groups/${encodeURIComponent(a['user-group-id'])}`,
			method: 'DELETE',
		}),
	),
	'workatoIdentityIam.addUsersToGroup': operation(
		'Add users to group',
		'write',
		z.strictObject({
			'user-group-id': segment,
			body: z.strictObject({ user_ids: z.array(z.string()) }),
		}),
		z.looseObject({ data: z.json().nullish() }),
		(a) => ({
			path: `/api/iam/user_groups/${encodeURIComponent(a['user-group-id'])}/add_users`,
			method: 'POST',
			body: a.body,
		}),
	),
	'workatoIdentityIam.removeUsersFromGroup': operation(
		'Remove users from group',
		'destructive',
		z.strictObject({
			'user-group-id': segment,
			body: z.strictObject({ user_ids: z.array(z.string()) }),
		}),
		z.looseObject({ data: z.json().nullish() }),
		(a) => ({
			path: `/api/iam/user_groups/${encodeURIComponent(a['user-group-id'])}/remove_users`,
			method: 'DELETE',
			body: a.body,
		}),
	),
	'workatoIdentityIam.createAppLink': operation(
		'Create app link',
		'write',
		z.strictObject({
			body: z.strictObject({
				app_type: z.string(),
				app_user_id: z.string(),
				user_id: z.string().optional(),
			}),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				app_type: z.string().nullish(),
				app_user_id: z.string().nullish(),
				user_id: z.string().nullish(),
				state: z.string().nullish(),
				linked_at: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				auth_link: z.string().nullish(),
			}),
		}),
		(a) => ({ path: `/api/iam/app_links`, method: 'POST', body: a.body }),
	),
	'workatoIdentityIam.deleteAppLink': operation(
		'Delete app link',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ data: z.json().nullish() }),
		(a) => ({
			path: `/api/iam/app_links/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'workatoIdentityIam.deleteAppLinks': operation(
		'Delete app links',
		'destructive',
		z.strictObject({
			body: z.strictObject({ ids: z.array(z.string()).optional() }).optional(),
		}),
		z.looseObject({ data: z.json().nullish() }),
		(a) => ({ path: `/api/iam/app_links`, method: 'DELETE', body: a.body }),
	),
	'workspaceWebSearch.updateTheWorkspaceWebSearchSetting': operation(
		'Update the workspace web search setting',
		'write',
		z.strictObject({ body: z.strictObject({ enabled: z.boolean() }) }),
		z.looseObject({
			data: z.looseObject({
				enabled: z.boolean().nullish(),
				residency_acknowledged: z.boolean().nullish(),
			}),
		}),
		(a) => ({
			path: `/api/agentic/workspace_web_search`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'xchange.updateAVersionSMetadata': operation(
		"Update a version's metadata",
		'write',
		z.strictObject({
			version_id: segment,
			body: z
				.strictObject({
					version: z.string().optional(),
					description: z.string().optional(),
					release_notes: z.string().optional(),
				})
				.optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				version: z.string().nullish(),
				status: z.string().nullish(),
				builder_id: z.number().nullish(),
				builder: z
					.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						avatar_url: z.string().nullish(),
					})
					.nullish(),
				description: z.string().nullish(),
				release_notes: z.string().nullish(),
				created_at: z.string().nullish(),
				project_handles: z.array(z.string()).nullish(),
				content: z
					.looseObject({
						counters: z.looseObject({ recipe: z.number().nullish() }).nullish(),
						connectors: z.array(z.string()).nullish(),
					})
					.nullish(),
				package: z
					.looseObject({
						id: z.string(),
						name: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
				projects: z
					.array(
						z.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							folder_id: z.number().nullish(),
						}),
					)
					.nullish(),
				installations: z
					.looseObject({
						direct: z.number().nullish(),
						private_library: z.number().nullish(),
						sharing_link: z.number().nullish(),
					})
					.nullish(),
				private_library_publication: z
					.looseObject({
						id: z.string(),
						card_description: z.string().nullish(),
						version: z
							.looseObject({ id: z.string(), version: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				review: z
					.looseObject({
						id: z.string(),
						status: z.string().nullish(),
						comments: z.string().nullish(),
						updated_at: z.string().nullish(),
						author: z
							.looseObject({
								id: z.number(),
								name: z.string().nullish(),
								avatar_url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/xchange/versions/${encodeURIComponent(a['version_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'xchange.approveAPackageVersion': operation(
		'Approve a package version',
		'destructive',
		z.strictObject({
			version_id: segment,
			body: z.strictObject({ comments: z.string() }),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				version: z.string().nullish(),
				status: z.string().nullish(),
				builder_id: z.number().nullish(),
				description: z.string().nullish(),
				release_notes: z.string().nullish(),
				created_at: z.string().nullish(),
				project_handles: z.array(z.string()).nullish(),
				package: z
					.looseObject({
						id: z.string(),
						name: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
				content: z
					.looseObject({
						counters: z.record(z.string(), z.json()).nullish(),
						connectors: z.array(z.json()).nullish(),
					})
					.nullish(),
				projects: z
					.array(
						z.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							folder_id: z.number().nullish(),
						}),
					)
					.nullish(),
				installations: z
					.looseObject({
						direct: z.number().nullish(),
						private_library: z.number().nullish(),
						sharing_link: z.number().nullish(),
					})
					.nullish(),
				review: z
					.looseObject({
						id: z.string(),
						status: z.string().nullish(),
						comments: z.string().nullish(),
						updated_at: z.string().nullish(),
						author: z
							.looseObject({
								id: z.number(),
								name: z.string().nullish(),
								avatar_url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				builder: z
					.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						avatar_url: z.string().nullish(),
					})
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/xchange/versions/${encodeURIComponent(a['version_id'])}/approve`,
			method: 'POST',
			body: a.body,
		}),
	),
	'xchange.publishAVersion': operation(
		'Publish a version',
		'destructive',
		z.strictObject({
			package_id: segment,
			version_id: segment,
			body: z
				.strictObject({ card_description: z.string().optional() })
				.optional(),
		}),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				version: z.string().nullish(),
				status: z.string().nullish(),
				builder_id: z.number().nullish(),
				builder: z
					.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						avatar_url: z.string().nullish(),
					})
					.nullish(),
				description: z.string().nullish(),
				release_notes: z.string().nullish(),
				created_at: z.string().nullish(),
				project_handles: z.array(z.string()).nullish(),
				content: z
					.looseObject({
						counters: z.looseObject({ recipe: z.number().nullish() }).nullish(),
						connectors: z.array(z.string()).nullish(),
					})
					.nullish(),
				package: z
					.looseObject({
						id: z.string(),
						name: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
				projects: z
					.array(
						z.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							folder_id: z.number().nullish(),
						}),
					)
					.nullish(),
				installations: z
					.looseObject({
						direct: z.number().nullish(),
						private_library: z.number().nullish(),
						sharing_link: z.number().nullish(),
					})
					.nullish(),
				private_library_publication: z
					.looseObject({
						id: z.string(),
						card_description: z.string().nullish(),
						version: z
							.looseObject({ id: z.string(), version: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				review: z
					.looseObject({
						id: z.string(),
						status: z.string().nullish(),
						comments: z.string().nullish(),
						updated_at: z.string().nullish(),
						author: z
							.looseObject({
								id: z.number(),
								name: z.string().nullish(),
								avatar_url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/xchange/packages/${encodeURIComponent(a['package_id'])}/versions/${encodeURIComponent(a['version_id'])}/publish`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'xchange.unpublishAVersion': operation(
		'Unpublish a version',
		'destructive',
		z.strictObject({ package_id: segment, version_id: segment }),
		z.looseObject({
			data: z.looseObject({
				id: z.string(),
				version: z.string().nullish(),
				status: z.string().nullish(),
				builder_id: z.number().nullish(),
				builder: z
					.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						avatar_url: z.string().nullish(),
					})
					.nullish(),
				description: z.string().nullish(),
				release_notes: z.string().nullish(),
				created_at: z.string().nullish(),
				project_handles: z.array(z.string()).nullish(),
				content: z
					.looseObject({
						counters: z.looseObject({ recipe: z.number().nullish() }).nullish(),
						connectors: z.array(z.string()).nullish(),
					})
					.nullish(),
				package: z
					.looseObject({
						id: z.string(),
						name: z.string().nullish(),
						description: z.string().nullish(),
					})
					.nullish(),
				projects: z
					.array(
						z.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							folder_id: z.number().nullish(),
						}),
					)
					.nullish(),
				installations: z
					.looseObject({
						direct: z.number().nullish(),
						private_library: z.number().nullish(),
						sharing_link: z.number().nullish(),
					})
					.nullish(),
				review: z
					.looseObject({
						id: z.string(),
						status: z.string().nullish(),
						comments: z.string().nullish(),
						updated_at: z.string().nullish(),
						author: z
							.looseObject({
								id: z.number(),
								name: z.string().nullish(),
								avatar_url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/api/xchange/packages/${encodeURIComponent(a['package_id'])}/versions/${encodeURIComponent(a['version_id'])}/unpublish`,
			method: 'PUT',
		}),
	),
	'xchange.createADistributionBatch': operation(
		'Create a distribution batch',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				version_id: z.string(),
				environment_ids: z.array(z.int()),
			}),
		}),
		z.looseObject({ data: z.looseObject({ id: z.string() }) }),
		(a) => ({
			path: `/api/xchange/distributions`,
			method: 'POST',
			body: a.body,
		}),
	),
	'xchange.retryFailedDistributions': operation(
		'Retry failed distributions',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ data: z.looseObject({ id: z.string() }) }),
		(a) => ({
			path: `/api/xchange/distributions/${encodeURIComponent(a['id'])}/retry_failed`,
			method: 'POST',
		}),
	),
	'folders.createAProjectOrFolder': operation(
		'Create a project or folder',
		'write',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				parent_id: z.string().optional(),
			}),
		}),
		z.looseObject({ id: z.number() }),
		(a) => ({ path: `/api/folders`, method: 'POST', body: a.body }),
	),
};
export const workatoEndpoints = {
	users: { getDetails: operations['users.getDetails'].endpoint },
	accountProperties: {
		listPropertiesByPrefix:
			operations['accountProperties.listPropertiesByPrefix'].endpoint,
		upsertProperty: operations['accountProperties.upsertProperty'].endpoint,
	},
	agentStudio: {
		listGenies: operations['agentStudio.listGenies'].endpoint,
		listGenieClients: operations['agentStudio.listGenieClients'].endpoint,
		getAGenieClient: operations['agentStudio.getAGenieClient'].endpoint,
		listChatInterfaceTriggers:
			operations['agentStudio.listChatInterfaceTriggers'].endpoint,
		listConversations: operations['agentStudio.listConversations'].endpoint,
		getAConversation: operations['agentStudio.getAConversation'].endpoint,
		listConversationEvents:
			operations['agentStudio.listConversationEvents'].endpoint,
		getAGenieGuardrail: operations['agentStudio.getAGenieGuardrail'].endpoint,
		listAvailablePIIEntityTypes:
			operations['agentStudio.listAvailablePIIEntityTypes'].endpoint,
		listKnowledgeBases: operations['agentStudio.listKnowledgeBases'].endpoint,
		getAKnowledgeBaseByID:
			operations['agentStudio.getAKnowledgeBaseByID'].endpoint,
		getKnowledgeBaseDataSources:
			operations['agentStudio.getKnowledgeBaseDataSources'].endpoint,
		getKnowledgeBaseRecipes:
			operations['agentStudio.getKnowledgeBaseRecipes'].endpoint,
		listSkills: operations['agentStudio.listSkills'].endpoint,
		getASkillByID: operations['agentStudio.getASkillByID'].endpoint,
		createAGenie: operations['agentStudio.createAGenie'].endpoint,
		deleteAGenie: operations['agentStudio.deleteAGenie'].endpoint,
		startAGenie: operations['agentStudio.startAGenie'].endpoint,
		stopAGenie: operations['agentStudio.stopAGenie'].endpoint,
		assignASkillToAGenie:
			operations['agentStudio.assignASkillToAGenie'].endpoint,
		removeASkillFromAGenie:
			operations['agentStudio.removeASkillFromAGenie'].endpoint,
		assignAKnowledgeBaseToAGenie:
			operations['agentStudio.assignAKnowledgeBaseToAGenie'].endpoint,
		removeAKnowledgeBaseFromAGenie:
			operations['agentStudio.removeAKnowledgeBaseFromAGenie'].endpoint,
		assignAUserGroupToAGenie:
			operations['agentStudio.assignAUserGroupToAGenie'].endpoint,
		removeAUserGroupFromAGenie:
			operations['agentStudio.removeAUserGroupFromAGenie'].endpoint,
		createOrUpdateAPolicy:
			operations['agentStudio.createOrUpdateAPolicy'].endpoint,
		createAKnowledgeBase:
			operations['agentStudio.createAKnowledgeBase'].endpoint,
		deleteAKnowledgeBase:
			operations['agentStudio.deleteAKnowledgeBase'].endpoint,
		createASkillFromAnExistingRecipe:
			operations['agentStudio.createASkillFromAnExistingRecipe'].endpoint,
	},
	apiClientApis: {
		listDeveloperAPIClients:
			operations['apiClientApis.listDeveloperAPIClients'].endpoint,
		getADeveloperAPIClientByID:
			operations['apiClientApis.getADeveloperAPIClientByID'].endpoint,
	},
	apiConnectors: {
		listConnectorMetadata:
			operations['apiConnectors.listConnectorMetadata'].endpoint,
	},
	apiPlatform: {
		listAPICollections: operations['apiPlatform.listAPICollections'].endpoint,
		getAPICollectionOpenAPISpecification:
			operations['apiPlatform.getAPICollectionOpenAPISpecification'].endpoint,
		listAPIEndpoints: operations['apiPlatform.listAPIEndpoints'].endpoint,
		getAPIEndpointOpenAPISpecification:
			operations['apiPlatform.getAPIEndpointOpenAPISpecification'].endpoint,
		listAPIClients: operations['apiPlatform.listAPIClients'].endpoint,
		listAPIClientsV2: operations['apiPlatform.listAPIClientsV2'].endpoint,
		getAPIClient: operations['apiPlatform.getAPIClient'].endpoint,
		listAccessProfiles: operations['apiPlatform.listAccessProfiles'].endpoint,
		listAPIKeys: operations['apiPlatform.listAPIKeys'].endpoint,
		listAPIPortals: operations['apiPlatform.listAPIPortals'].endpoint,
		listCertificateBundles:
			operations['apiPlatform.listCertificateBundles'].endpoint,
		createAnAPICollection:
			operations['apiPlatform.createAnAPICollection'].endpoint,
		updateAnAPICollection:
			operations['apiPlatform.updateAnAPICollection'].endpoint,
		deleteAnAPICollection:
			operations['apiPlatform.deleteAnAPICollection'].endpoint,
		createAnAPIEndpoint: operations['apiPlatform.createAnAPIEndpoint'].endpoint,
		updateAnAPIEndpoint: operations['apiPlatform.updateAnAPIEndpoint'].endpoint,
		deleteACertificateBundle:
			operations['apiPlatform.deleteACertificateBundle'].endpoint,
	},
	collaboratorGroups: {
		listCollaboratorGroups:
			operations['collaboratorGroups.listCollaboratorGroups'].endpoint,
		getCollaboratorGroupDetails:
			operations['collaboratorGroups.getCollaboratorGroupDetails'].endpoint,
		listCollaboratorGroupMembers:
			operations['collaboratorGroups.listCollaboratorGroupMembers'].endpoint,
		listACollaboratorGroupSProjectGrants:
			operations['collaboratorGroups.listACollaboratorGroupSProjectGrants']
				.endpoint,
		createACollaboratorGroup:
			operations['collaboratorGroups.createACollaboratorGroup'].endpoint,
		updateACollaboratorGroup:
			operations['collaboratorGroups.updateACollaboratorGroup'].endpoint,
	},
	connections: {
		listConnections: operations['connections.listConnections'].endpoint,
		getPicklistValues: operations['connections.getPicklistValues'].endpoint,
		createAConnection: operations['connections.createAConnection'].endpoint,
		updateAConnection: operations['connections.updateAConnection'].endpoint,
		disconnectAConnection:
			operations['connections.disconnectAConnection'].endpoint,
		deleteAConnection: operations['connections.deleteAConnection'].endpoint,
	},
	crossWorkspaceSharing: {
		listOutgoingGrants:
			operations['crossWorkspaceSharing.listOutgoingGrants'].endpoint,
		getAnOutgoingGrant:
			operations['crossWorkspaceSharing.getAnOutgoingGrant'].endpoint,
		listIncomingGrants:
			operations['crossWorkspaceSharing.listIncomingGrants'].endpoint,
		getAnIncomingGrant:
			operations['crossWorkspaceSharing.getAnIncomingGrant'].endpoint,
		listSourceEnvironments:
			operations['crossWorkspaceSharing.listSourceEnvironments'].endpoint,
		listTargetEnvironments:
			operations['crossWorkspaceSharing.listTargetEnvironments'].endpoint,
		createAGrant: operations['crossWorkspaceSharing.createAGrant'].endpoint,
	},
	dataPipelines: {
		listDataPipelines: operations['dataPipelines.listDataPipelines'].endpoint,
		getADataPipeline: operations['dataPipelines.getADataPipeline'].endpoint,
		listSourceProviders:
			operations['dataPipelines.listSourceProviders'].endpoint,
		listDestinationProviders:
			operations['dataPipelines.listDestinationProviders'].endpoint,
		listSourceObjects: operations['dataPipelines.listSourceObjects'].endpoint,
		listSourceObjectFields:
			operations['dataPipelines.listSourceObjectFields'].endpoint,
		listPipelineObjects:
			operations['dataPipelines.listPipelineObjects'].endpoint,
		listPipelineRuns: operations['dataPipelines.listPipelineRuns'].endpoint,
		getAPipelineRun: operations['dataPipelines.getAPipelineRun'].endpoint,
		createADataPipeline:
			operations['dataPipelines.createADataPipeline'].endpoint,
		updateADataPipeline:
			operations['dataPipelines.updateADataPipeline'].endpoint,
		deleteADataPipeline:
			operations['dataPipelines.deleteADataPipeline'].endpoint,
		startADataPipeline: operations['dataPipelines.startADataPipeline'].endpoint,
		stopADataPipeline: operations['dataPipelines.stopADataPipeline'].endpoint,
		reSyncObjects: operations['dataPipelines.reSyncObjects'].endpoint,
	},
	dataTables: {
		listDataTables: operations['dataTables.listDataTables'].endpoint,
		getDataTableByID: operations['dataTables.getDataTableByID'].endpoint,
		createDataTable: operations['dataTables.createDataTable'].endpoint,
		updateDataTable: operations['dataTables.updateDataTable'].endpoint,
		deleteDataTable: operations['dataTables.deleteDataTable'].endpoint,
		truncateDataTable: operations['dataTables.truncateDataTable'].endpoint,
	},
	environmentManagement: {
		listTags: operations['environmentManagement.listTags'].endpoint,
		createATag: operations['environmentManagement.createATag'].endpoint,
		updateATag: operations['environmentManagement.updateATag'].endpoint,
	},
	environmentRoles: {
		listEnvironmentRoles:
			operations['environmentRoles.listEnvironmentRoles'].endpoint,
		getEnvironmentRoleDetails:
			operations['environmentRoles.getEnvironmentRoleDetails'].endpoint,
		createAnEnvironmentRole:
			operations['environmentRoles.createAnEnvironmentRole'].endpoint,
		updateAnEnvironmentRole:
			operations['environmentRoles.updateAnEnvironmentRole'].endpoint,
	},
	eventStreams: {
		listTopics: operations['eventStreams.listTopics'].endpoint,
		getTopicByID: operations['eventStreams.getTopicByID'].endpoint,
		updateATopic: operations['eventStreams.updateATopic'].endpoint,
		purgeATopic: operations['eventStreams.purgeATopic'].endpoint,
		deleteATopic: operations['eventStreams.deleteATopic'].endpoint,
	},
	folders: {
		listFolders: operations['folders.listFolders'].endpoint,
		listProjects: operations['folders.listProjects'].endpoint,
		getAFolder: operations['folders.getAFolder'].endpoint,
		updateAFolder: operations['folders.updateAFolder'].endpoint,
		deleteAFolder: operations['folders.deleteAFolder'].endpoint,
		deleteAProject: operations['folders.deleteAProject'].endpoint,
		createAProjectOrFolder:
			operations['folders.createAProjectOrFolder'].endpoint,
	},
	insights: {
		listInsightsSchemaTables:
			operations['insights.listInsightsSchemaTables'].endpoint,
		getInsightsTableColumns:
			operations['insights.getInsightsTableColumns'].endpoint,
		executeInsightsSQLQuery:
			operations['insights.executeInsightsSQLQuery'].endpoint,
	},
	jobs: {
		listJobsFromARecipe: operations['jobs.listJobsFromARecipe'].endpoint,
		getAJob: operations['jobs.getAJob'].endpoint,
		repeatJobs: operations['jobs.repeatJobs'].endpoint,
		cancelJobs: operations['jobs.cancelJobs'].endpoint,
	},
	lookupTables: {
		listLookupTables: operations['lookupTables.listLookupTables'].endpoint,
		listRows: operations['lookupTables.listRows'].endpoint,
		lookupARow: operations['lookupTables.lookupARow'].endpoint,
		getARow: operations['lookupTables.getARow'].endpoint,
		addARow: operations['lookupTables.addARow'].endpoint,
		createANewLookupTable:
			operations['lookupTables.createANewLookupTable'].endpoint,
		updateARow: operations['lookupTables.updateARow'].endpoint,
		deleteARow: operations['lookupTables.deleteARow'].endpoint,
	},
	mcpServers: {
		listMCPServers: operations['mcpServers.listMCPServers'].endpoint,
		getMCPServerDetails: operations['mcpServers.getMCPServerDetails'].endpoint,
		getServerPolicyConfiguration:
			operations['mcpServers.getServerPolicyConfiguration'].endpoint,
		listToolsForAnMCPServer:
			operations['mcpServers.listToolsForAnMCPServer'].endpoint,
		listIdentityProviderUserGroups:
			operations['mcpServers.listIdentityProviderUserGroups'].endpoint,
		listMCPAccessAssignments:
			operations['mcpServers.listMCPAccessAssignments'].endpoint,
		getAnMCPAccessAssignment:
			operations['mcpServers.getAnMCPAccessAssignment'].endpoint,
		createAnMCPServer: operations['mcpServers.createAnMCPServer'].endpoint,
		updateAnMCPServer: operations['mcpServers.updateAnMCPServer'].endpoint,
		assignToolsToAnMCPServer:
			operations['mcpServers.assignToolsToAnMCPServer'].endpoint,
		assignUserGroupsToAnMCPServer:
			operations['mcpServers.assignUserGroupsToAnMCPServer'].endpoint,
		removeUserGroupsFromAnMCPServer:
			operations['mcpServers.removeUserGroupsFromAnMCPServer'].endpoint,
		moveMCPServerToADifferentFolder:
			operations['mcpServers.moveMCPServerToADifferentFolder'].endpoint,
		updateServerPolicyConfiguration:
			operations['mcpServers.updateServerPolicyConfiguration'].endpoint,
		updateToolDescription:
			operations['mcpServers.updateToolDescription'].endpoint,
		createAnMCPAccessAssignment:
			operations['mcpServers.createAnMCPAccessAssignment'].endpoint,
		updateAnMCPAccessAssignment:
			operations['mcpServers.updateAnMCPAccessAssignment'].endpoint,
	},
	onPrem: {
		listOnPremGroups: operations['onPrem.listOnPremGroups'].endpoint,
		getOnPremGroupDetails: operations['onPrem.getOnPremGroupDetails'].endpoint,
		getOnPremGroupStatus: operations['onPrem.getOnPremGroupStatus'].endpoint,
		listOnPremAgents: operations['onPrem.listOnPremAgents'].endpoint,
		getOnPremAgentDetails: operations['onPrem.getOnPremAgentDetails'].endpoint,
		getOnPremAgentStatus: operations['onPrem.getOnPremAgentStatus'].endpoint,
		searchForOnPremAgentByCommonName:
			operations['onPrem.searchForOnPremAgentByCommonName'].endpoint,
		getOnPremAgentActivationCode:
			operations['onPrem.getOnPremAgentActivationCode'].endpoint,
	},
	projectGrants: {
		getAProjectGrant: operations['projectGrants.getAProjectGrant'].endpoint,
		listProjectGrants: operations['projectGrants.listProjectGrants'].endpoint,
		updateAProjectGrant:
			operations['projectGrants.updateAProjectGrant'].endpoint,
	},
	projectRoles: {
		listProjectRoles: operations['projectRoles.listProjectRoles'].endpoint,
		getProjectRoleDetails:
			operations['projectRoles.getProjectRoleDetails'].endpoint,
		createAProjectRole: operations['projectRoles.createAProjectRole'].endpoint,
		updateAProjectRole: operations['projectRoles.updateAProjectRole'].endpoint,
	},
	projects: {
		getAProjectBuild: operations['projects.getAProjectBuild'].endpoint,
		getADeployment: operations['projects.getADeployment'].endpoint,
		listDeployments: operations['projects.listDeployments'].endpoint,
		listEligibleReviewersForADeployment:
			operations['projects.listEligibleReviewersForADeployment'].endpoint,
		buildAProject: operations['projects.buildAProject'].endpoint,
		deployAProjectBuild: operations['projects.deployAProjectBuild'].endpoint,
		deployAProject: operations['projects.deployAProject'].endpoint,
		assignReviewersToADeployment:
			operations['projects.assignReviewersToADeployment'].endpoint,
		submitADeploymentForReview:
			operations['projects.submitADeploymentForReview'].endpoint,
		approveADeployment: operations['projects.approveADeployment'].endpoint,
		rejectADeployment: operations['projects.rejectADeployment'].endpoint,
		reOpenADeploymentForReview:
			operations['projects.reOpenADeploymentForReview'].endpoint,
		updateADeploymentReviewComment:
			operations['projects.updateADeploymentReviewComment'].endpoint,
		deployAnApprovedDeployment:
			operations['projects.deployAnApprovedDeployment'].endpoint,
	},
	recipeLifecycleManagement: {
		viewAssetsInAFolder:
			operations['recipeLifecycleManagement.viewAssetsInAFolder'].endpoint,
		viewAnExportManifest:
			operations['recipeLifecycleManagement.viewAnExportManifest'].endpoint,
		getPackageByID:
			operations['recipeLifecycleManagement.getPackageByID'].endpoint,
		createAnExportManifest:
			operations['recipeLifecycleManagement.createAnExportManifest'].endpoint,
		updateAnExportManifest:
			operations['recipeLifecycleManagement.updateAnExportManifest'].endpoint,
		deleteAnExportManifest:
			operations['recipeLifecycleManagement.deleteAnExportManifest'].endpoint,
		exportAPackageBasedOnAManifest:
			operations['recipeLifecycleManagement.exportAPackageBasedOnAManifest']
				.endpoint,
	},
	recipes: {
		getRecipeDetails: operations['recipes.getRecipeDetails'].endpoint,
		listRecipeJobCounts: operations['recipes.listRecipeJobCounts'].endpoint,
		listRecipesBelongingToAUser:
			operations['recipes.listRecipesBelongingToAUser'].endpoint,
		getRecipeVersions: operations['recipes.getRecipeVersions'].endpoint,
		getASpecificRecipeVersion:
			operations['recipes.getASpecificRecipeVersion'].endpoint,
		getRecipeHealth: operations['recipes.getRecipeHealth'].endpoint,
		createARecipe: operations['recipes.createARecipe'].endpoint,
		updateARecipe: operations['recipes.updateARecipe'].endpoint,
		copyARecipe: operations['recipes.copyARecipe'].endpoint,
		startARecipe: operations['recipes.startARecipe'].endpoint,
		stopARecipe: operations['recipes.stopARecipe'].endpoint,
		deleteARecipe: operations['recipes.deleteARecipe'].endpoint,
		resetRecipeTrigger: operations['recipes.resetRecipeTrigger'].endpoint,
		updateAConnectionForARecipe:
			operations['recipes.updateAConnectionForARecipe'].endpoint,
		activateAPollingTriggerForARecipe:
			operations['recipes.activateAPollingTriggerForARecipe'].endpoint,
		forceAnOnDemandRunOfARecipe:
			operations['recipes.forceAnOnDemandRunOfARecipe'].endpoint,
		updateARecipeVersionComment:
			operations['recipes.updateARecipeVersionComment'].endpoint,
		startAnalyzingRecipeHealth:
			operations['recipes.startAnalyzingRecipeHealth'].endpoint,
	},
	staticAssets: {
		listResources: operations['staticAssets.listResources'].endpoint,
		deleteAResource: operations['staticAssets.deleteAResource'].endpoint,
	},
	team: {
		getListOfCollaborators: operations['team.getListOfCollaborators'].endpoint,
		getCollaboratorDetails: operations['team.getCollaboratorDetails'].endpoint,
		listACollaboratorSProjectGrants:
			operations['team.listACollaboratorSProjectGrants'].endpoint,
		getCollaboratorPrivileges:
			operations['team.getCollaboratorPrivileges'].endpoint,
		getCollaboratorProjectPrivileges:
			operations['team.getCollaboratorProjectPrivileges'].endpoint,
	},
	testAutomation: {
		getTheCurrentStateOfATestCaseRunRequest:
			operations['testAutomation.getTheCurrentStateOfATestCaseRunRequest']
				.endpoint,
		runTestCases: operations['testAutomation.runTestCases'].endpoint,
	},
	workatoIdentityIam: {
		listUsers: operations['workatoIdentityIam.listUsers'].endpoint,
		getUserByID: operations['workatoIdentityIam.getUserByID'].endpoint,
		listUserGroups: operations['workatoIdentityIam.listUserGroups'].endpoint,
		getUserGroupByID:
			operations['workatoIdentityIam.getUserGroupByID'].endpoint,
		listGroupMembers:
			operations['workatoIdentityIam.listGroupMembers'].endpoint,
		listAppLinks: operations['workatoIdentityIam.listAppLinks'].endpoint,
		createUser: operations['workatoIdentityIam.createUser'].endpoint,
		updateUser: operations['workatoIdentityIam.updateUser'].endpoint,
		deleteUser: operations['workatoIdentityIam.deleteUser'].endpoint,
		addUserToGroup: operations['workatoIdentityIam.addUserToGroup'].endpoint,
		removeUserFromGroup:
			operations['workatoIdentityIam.removeUserFromGroup'].endpoint,
		createUserGroup: operations['workatoIdentityIam.createUserGroup'].endpoint,
		updateUserGroup: operations['workatoIdentityIam.updateUserGroup'].endpoint,
		deleteUserGroup: operations['workatoIdentityIam.deleteUserGroup'].endpoint,
		addUsersToGroup: operations['workatoIdentityIam.addUsersToGroup'].endpoint,
		removeUsersFromGroup:
			operations['workatoIdentityIam.removeUsersFromGroup'].endpoint,
		createAppLink: operations['workatoIdentityIam.createAppLink'].endpoint,
		deleteAppLink: operations['workatoIdentityIam.deleteAppLink'].endpoint,
		deleteAppLinks: operations['workatoIdentityIam.deleteAppLinks'].endpoint,
	},
	workspaceWebSearch: {
		getTheWorkspaceWebSearchSetting:
			operations['workspaceWebSearch.getTheWorkspaceWebSearchSetting'].endpoint,
		updateTheWorkspaceWebSearchSetting:
			operations['workspaceWebSearch.updateTheWorkspaceWebSearchSetting']
				.endpoint,
	},
	xchange: {
		listPackages: operations['xchange.listPackages'].endpoint,
		listAPackageSVersions: operations['xchange.listAPackageSVersions'].endpoint,
		getAPackageVersion: operations['xchange.getAPackageVersion'].endpoint,
		getVersionCreationStatus:
			operations['xchange.getVersionCreationStatus'].endpoint,
		getAVersionZipDownloadURL:
			operations['xchange.getAVersionZipDownloadURL'].endpoint,
		listPackageConsumers: operations['xchange.listPackageConsumers'].endpoint,
		listDistributionBatches:
			operations['xchange.listDistributionBatches'].endpoint,
		getADistributionBatchByID:
			operations['xchange.getADistributionBatchByID'].endpoint,
		updateAVersionSMetadata:
			operations['xchange.updateAVersionSMetadata'].endpoint,
		approveAPackageVersion:
			operations['xchange.approveAPackageVersion'].endpoint,
		publishAVersion: operations['xchange.publishAVersion'].endpoint,
		unpublishAVersion: operations['xchange.unpublishAVersion'].endpoint,
		createADistributionBatch:
			operations['xchange.createADistributionBatch'].endpoint,
		retryFailedDistributions:
			operations['xchange.retryFailedDistributions'].endpoint,
	},
	roleMigration: {
		migrateSystemRoles: operations['roleMigration.migrateSystemRoles'].endpoint,
		migrateACustomRole: operations['roleMigration.migrateACustomRole'].endpoint,
	},
	roles: {
		updateACustomRole: operations['roles.updateACustomRole'].endpoint,
		copyACustomRole: operations['roles.copyACustomRole'].endpoint,
	},
	tagAssignments: {
		manageTagAssignments:
			operations['tagAssignments.manageTagAssignments'].endpoint,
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
export const workatoEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const workatoEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const workatoEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const workatoEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
