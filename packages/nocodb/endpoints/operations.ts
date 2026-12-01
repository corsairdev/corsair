import { z } from 'zod';
import { NocoDBJsonSchema } from './types';

// Request and response validators are derived from NocoDB’s published v3 OpenAPI description.
// Request objects are strict; documented dynamic record fields and provider-defined response values remain JSON.
export const NocoDBOperationDefinitions = {
	workspacesList: {
		method: 'GET',
		path: '/api/v3/meta/workspaces',
		operationId: 'workspaces-list',
		description:
			'List workspaces. Note: Listing and creating workspaces is available on all cloud-hosted plans and on all self-hosted deployments.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z.object({ path: z.object({}).strict() }).strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							title: z.string(),
							org_id: z.string().optional(),
							created_at: z.string(),
							updated_at: z.string(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	workspaceCreate: {
		method: 'POST',
		path: '/api/v3/meta/workspaces',
		operationId: 'workspace-create',
		description:
			'Create workspace. Note: Listing and creating workspaces is available on all cloud-hosted plans and on all self-hosted deployments.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({}).strict(),
				body: z
					.object({ title: z.string(), org_id: z.string().optional() })
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				org_id: z.string().optional(),
				created_at: z.string(),
				updated_at: z.string(),
			})
			.passthrough(),
	},
	workspaceRead: {
		method: 'GET',
		path: '/api/v3/meta/workspaces/{workspaceId}',
		operationId: 'workspace-read',
		description:
			'Get workspace. Note: This endpoint is available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ workspaceId: z.string() }).strict(),
				query: z
					.object({ include: z.array(z.string()).optional() })
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				org_id: z.string().optional(),
				created_at: z.string(),
				updated_at: z.string(),
			})
			.passthrough(),
	},
	workspaceUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/workspaces/{workspaceId}',
		operationId: 'workspace-update',
		description:
			'Update workspace. Note: This endpoint is available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ workspaceId: z.string() }).strict(),
				body: z.object({ title: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				org_id: z.string().optional(),
				created_at: z.string(),
				updated_at: z.string(),
			})
			.passthrough(),
	},
	workspaceDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/workspaces/{workspaceId}',
		operationId: 'workspace-delete',
		description:
			'Delete workspace. Note: This endpoint is available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({ path: z.object({ workspaceId: z.string() }).strict() })
			.strict(),
		outputSchema: z.undefined(),
	},
	basesList: {
		method: 'GET',
		path: '/api/v3/meta/workspaces/{workspaceId}/bases',
		operationId: 'bases-list',
		description: 'List bases',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ workspaceId: z.string() }).strict(),
				query: z
					.object({
						limit: z.number().int().min(1).optional(),
						offset: z.number().int().min(0).optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				list: z
					.array(
						z
							.object({
								id: z.string(),
								title: z.string(),
								meta: z
									.object({ icon_color: z.string().optional() })
									.passthrough(),
								created_at: z.string(),
								updated_at: z.string(),
								workspace_id: z.string(),
								sources: z
									.array(
										z
											.object({
												id: z.string(),
												title: z.string(),
												type: z.string(),
												is_schema_readonly: z.boolean(),
												is_data_readonly: z.boolean(),
												integration_id: z.string(),
											})
											.passthrough(),
									)
									.optional(),
							})
							.passthrough(),
					)
					.optional(),
				pageInfo: z
					.object({
						totalRows: z.number().int(),
						page: z.number().int().optional(),
						pageSize: z.number().int().optional(),
						isFirstPage: z.boolean().optional(),
						isLastPage: z.boolean().optional(),
					})
					.passthrough()
					.optional(),
			})
			.passthrough(),
	},
	baseCreate: {
		method: 'POST',
		path: '/api/v3/meta/workspaces/{workspaceId}/bases',
		operationId: 'base-create',
		description: 'Create base',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ workspaceId: z.string() }).strict(),
				body: z
					.object({
						title: z.string(),
						meta: z
							.object({ icon_color: z.string().optional() })
							.strict()
							.optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				meta: z.object({ icon_color: z.string().optional() }).passthrough(),
				created_at: z.string(),
				updated_at: z.string(),
				workspace_id: z.string(),
				sources: z
					.array(
						z
							.object({
								id: z.string(),
								title: z.string(),
								type: z.string(),
								is_schema_readonly: z.boolean(),
								is_data_readonly: z.boolean(),
								integration_id: z.string(),
							})
							.passthrough(),
					)
					.optional(),
			})
			.passthrough(),
	},
	workspaceMembersRead: {
		method: 'GET',
		path: '/api/v3/meta/workspaces/{workspaceId}',
		operationId: 'workspace-members-read',
		description:
			'List workspace members. - Workspace collaboration APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ workspaceId: z.string() }).strict(),
				query: z.object({ 'include[]': z.literal('members') }).strict(),
			})
			.strict(),
		outputSchema: z.intersection(
			z
				.object({
					id: z.string(),
					title: z.string(),
					created_at: z.string(),
					updated_at: z.string(),
				})
				.passthrough(),
			z
				.object({
					individual_members: z
						.object({
							workspace_members: z.array(
								z
									.object({
										email: z.string(),
										user_id: z.string(),
										created_at: z.string(),
										updated_at: z.string(),
										workspace_role: z.union([
											z.literal('workspace-level-owner'),
											z.literal('workspace-level-creator'),
											z.literal('workspace-level-editor'),
											z.literal('workspace-level-viewer'),
											z.literal('workspace-level-commenter'),
											z.literal('workspace-level-no-access'),
											z.literal('workspace-level-inherit'),
										]),
									})
									.passthrough(),
							),
						})
						.passthrough(),
				})
				.passthrough(),
		),
	},
	workspaceMembersInvite: {
		method: 'POST',
		path: '/api/v3/meta/workspaces/{workspaceId}/members',
		operationId: 'workspace-members-invite',
		description:
			'Add workspace members. Notes: Workspace collaboration APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ workspaceId: z.string() }).strict(),
				body: z.array(
					z.union([
						z
							.object({
								user_id: z.string(),
								workspace_role: z.union([
									z.literal('workspace-level-owner'),
									z.literal('workspace-level-creator'),
									z.literal('workspace-level-editor'),
									z.literal('workspace-level-viewer'),
									z.literal('workspace-level-commenter'),
									z.literal('workspace-level-no-access'),
								]),
							})
							.strict(),
						z
							.object({
								email: z.string(),
								workspace_role: z.union([
									z.literal('workspace-level-owner'),
									z.literal('workspace-level-creator'),
									z.literal('workspace-level-editor'),
									z.literal('workspace-level-viewer'),
									z.literal('workspace-level-commenter'),
									z.literal('workspace-level-no-access'),
								]),
							})
							.strict(),
					]),
				),
			})
			.strict(),
		outputSchema: z.array(
			z
				.object({
					email: z.string(),
					user_id: z.string(),
					created_at: z.string(),
					updated_at: z.string(),
					workspace_role: z.union([
						z.literal('workspace-level-owner'),
						z.literal('workspace-level-creator'),
						z.literal('workspace-level-editor'),
						z.literal('workspace-level-viewer'),
						z.literal('workspace-level-commenter'),
						z.literal('workspace-level-no-access'),
						z.literal('workspace-level-inherit'),
					]),
				})
				.passthrough(),
		),
	},
	workspaceMembersUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/workspaces/{workspaceId}/members',
		operationId: 'workspace-members-update',
		description:
			'Update workspace members. Notes: Workspace collaboration APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ workspaceId: z.string() }).strict(),
				body: z.array(
					z
						.object({
							user_id: z.string(),
							workspace_role: z.union([
								z.literal('workspace-level-owner'),
								z.literal('workspace-level-creator'),
								z.literal('workspace-level-editor'),
								z.literal('workspace-level-viewer'),
								z.literal('workspace-level-commenter'),
								z.literal('workspace-level-no-access'),
							]),
						})
						.strict(),
				),
			})
			.strict(),
		outputSchema: z.array(
			z
				.object({
					email: z.string(),
					user_id: z.string(),
					created_at: z.string(),
					updated_at: z.string(),
					workspace_role: z.union([
						z.literal('workspace-level-owner'),
						z.literal('workspace-level-creator'),
						z.literal('workspace-level-editor'),
						z.literal('workspace-level-viewer'),
						z.literal('workspace-level-commenter'),
						z.literal('workspace-level-no-access'),
						z.literal('workspace-level-inherit'),
					]),
				})
				.passthrough(),
		),
	},
	workspaceMembersDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/workspaces/{workspaceId}/members',
		operationId: 'workspace-members-delete',
		description:
			'Delete workspace members. Notes: Workspace collaboration APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ workspaceId: z.string() }).strict(),
				body: z.array(z.object({ user_id: z.string() }).strict()),
			})
			.strict(),
		outputSchema: z.undefined(),
	},
	baseRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}',
		operationId: 'base-read',
		description: 'Get base meta',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({ path: z.object({ baseId: z.string() }).strict() })
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				meta: z.object({ icon_color: z.string().optional() }).passthrough(),
				created_at: z.string(),
				updated_at: z.string(),
				workspace_id: z.string(),
				sources: z
					.array(
						z
							.object({
								id: z.string(),
								title: z.string(),
								type: z.string(),
								is_schema_readonly: z.boolean(),
								is_data_readonly: z.boolean(),
								integration_id: z.string(),
							})
							.passthrough(),
					)
					.optional(),
			})
			.passthrough(),
	},
	baseUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}',
		operationId: 'base-update',
		description: 'Update base',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string() }).strict(),
				body: z
					.object({
						title: z.string().optional(),
						meta: z
							.object({ icon_color: z.string().optional() })
							.strict()
							.optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				meta: z.object({ icon_color: z.string().optional() }).passthrough(),
				created_at: z.string(),
				updated_at: z.string(),
				workspace_id: z.string(),
				sources: z
					.array(
						z
							.object({
								id: z.string(),
								title: z.string(),
								type: z.string(),
								is_schema_readonly: z.boolean(),
								is_data_readonly: z.boolean(),
								integration_id: z.string(),
							})
							.passthrough(),
					)
					.optional(),
			})
			.passthrough(),
	},
	baseDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}',
		operationId: 'base-delete',
		description: 'Delete base',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({ path: z.object({ baseId: z.string() }).strict() })
			.strict(),
		outputSchema: z.undefined(),
	},
	tablesList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/tables',
		operationId: 'tables-list',
		description: 'List tables',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({ path: z.object({ baseId: z.string() }).strict() })
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							title: z.string(),
							description: z.string().nullable().optional(),
							meta: z
								.object({ icon: z.string().optional() })
								.passthrough()
								.optional(),
							base_id: z.string(),
							source_id: z.string().optional(),
							workspace_id: z.string(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	tableCreate: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/tables',
		operationId: 'table-create',
		description: 'Create table',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string() }).strict(),
				body: z
					.object({
						title: z.string(),
						description: z.string().nullable().optional(),
						meta: z.object({ icon: z.string().optional() }).strict().optional(),
						fields: z
							.array(
								z.intersection(
									z.intersection(
										z.union([
											z
												.object({
													type: z.literal('SingleLineText').optional(),
													options:
														/* NocoDB documents these values as user-defined JSON keys. */ z
															.record(z.string(), NocoDBJsonSchema)
															.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('LongText').optional(),
													options: z
														.object({
															rich_text: z.boolean().optional(),
															generate_text_using_ai: z.boolean().optional(),
															smart_mode: z.boolean().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('PhoneNumber').optional(),
													options: z
														.object({ validate: z.boolean().optional() })
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('URL').optional(),
													options: z
														.object({ validate: z.boolean().optional() })
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Email').optional(),
													options: z
														.object({ validate: z.boolean().optional() })
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Number').optional(),
													options: z
														.object({
															abbreviate: z
																.union([
																	z.literal('none'),
																	z.literal('auto'),
																	z.literal('thousand'),
																	z.literal('million'),
																	z.literal('billion'),
																	z.literal('trillion'),
																])
																.optional(),
															separator: z
																.union([
																	z.literal('locale'),
																	z.literal('none_period'),
																	z.literal('none_comma'),
																	z.literal('comma_period'),
																	z.literal('period_comma'),
																	z.literal('space_period'),
																	z.literal('space_comma'),
																])
																.optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Decimal').optional(),
													options: z
														.object({
															abbreviate: z
																.union([
																	z.literal('none'),
																	z.literal('auto'),
																	z.literal('thousand'),
																	z.literal('million'),
																	z.literal('billion'),
																	z.literal('trillion'),
																])
																.optional(),
															precision: z.number().min(0).max(8).optional(),
															separator: z
																.union([
																	z.literal('locale'),
																	z.literal('none_period'),
																	z.literal('none_comma'),
																	z.literal('comma_period'),
																	z.literal('period_comma'),
																	z.literal('space_period'),
																	z.literal('space_comma'),
																])
																.optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Currency').optional(),
													options: z
														.object({
															abbreviate: z
																.union([
																	z.literal('none'),
																	z.literal('auto'),
																	z.literal('thousand'),
																	z.literal('million'),
																	z.literal('billion'),
																	z.literal('trillion'),
																])
																.optional(),
															currency_locale: z.string().optional(),
															precision: z.number().min(0).max(8).optional(),
															currency_code: z
																.union([
																	z.literal('AED'),
																	z.literal('AFN'),
																	z.literal('ALL'),
																	z.literal('AMD'),
																	z.literal('ANG'),
																	z.literal('AOA'),
																	z.literal('ARS'),
																	z.literal('AUD'),
																	z.literal('AWG'),
																	z.literal('AZN'),
																	z.literal('BAM'),
																	z.literal('BBD'),
																	z.literal('BDT'),
																	z.literal('BGN'),
																	z.literal('BHD'),
																	z.literal('BIF'),
																	z.literal('BMD'),
																	z.literal('BND'),
																	z.literal('BOB'),
																	z.literal('BOV'),
																	z.literal('BRL'),
																	z.literal('BSD'),
																	z.literal('BTN'),
																	z.literal('BWP'),
																	z.literal('BYN'),
																	z.literal('BYR'),
																	z.literal('BZD'),
																	z.literal('CAD'),
																	z.literal('CDF'),
																	z.literal('CHE'),
																	z.literal('CHF'),
																	z.literal('CHW'),
																	z.literal('CLF'),
																	z.literal('CLP'),
																	z.literal('CNY'),
																	z.literal('COP'),
																	z.literal('COU'),
																	z.literal('CRC'),
																	z.literal('CUC'),
																	z.literal('CUP'),
																	z.literal('CVE'),
																	z.literal('CYP'),
																	z.literal('CZK'),
																	z.literal('DJF'),
																	z.literal('DKK'),
																	z.literal('DOP'),
																	z.literal('DZD'),
																	z.literal('EEK'),
																	z.literal('EGP'),
																	z.literal('ERN'),
																	z.literal('ETB'),
																	z.literal('EUR'),
																	z.literal('FJD'),
																	z.literal('FKP'),
																	z.literal('GBP'),
																	z.literal('GEL'),
																	z.literal('GHC'),
																	z.literal('GHS'),
																	z.literal('GIP'),
																	z.literal('GMD'),
																	z.literal('GNF'),
																	z.literal('GTQ'),
																	z.literal('GYD'),
																	z.literal('HKD'),
																	z.literal('HNL'),
																	z.literal('HRK'),
																	z.literal('HTG'),
																	z.literal('HUF'),
																	z.literal('IDR'),
																	z.literal('ILS'),
																	z.literal('INR'),
																	z.literal('IQD'),
																	z.literal('IRR'),
																	z.literal('ISK'),
																	z.literal('JMD'),
																	z.literal('JOD'),
																	z.literal('JPY'),
																	z.literal('KES'),
																	z.literal('KGS'),
																	z.literal('KHR'),
																	z.literal('KMF'),
																	z.literal('KPW'),
																	z.literal('KRW'),
																	z.literal('KWD'),
																	z.literal('KYD'),
																	z.literal('KZT'),
																	z.literal('LAK'),
																	z.literal('LBP'),
																	z.literal('LKR'),
																	z.literal('LRD'),
																	z.literal('LSL'),
																	z.literal('LTL'),
																	z.literal('LVL'),
																	z.literal('LYD'),
																	z.literal('MAD'),
																	z.literal('MDL'),
																	z.literal('MGA'),
																	z.literal('MKD'),
																	z.literal('MMK'),
																	z.literal('MNT'),
																	z.literal('MOP'),
																	z.literal('MRO'),
																	z.literal('MRU'),
																	z.literal('MTL'),
																	z.literal('MUR'),
																	z.literal('MVR'),
																	z.literal('MWK'),
																	z.literal('MXN'),
																	z.literal('MXV'),
																	z.literal('MYR'),
																	z.literal('MZN'),
																	z.literal('NAD'),
																	z.literal('NGN'),
																	z.literal('NIO'),
																	z.literal('NOK'),
																	z.literal('NPR'),
																	z.literal('NZD'),
																	z.literal('OMR'),
																	z.literal('PAB'),
																	z.literal('PEN'),
																	z.literal('PGK'),
																	z.literal('PHP'),
																	z.literal('PKR'),
																	z.literal('PLN'),
																	z.literal('PYG'),
																	z.literal('QAR'),
																	z.literal('ROL'),
																	z.literal('RON'),
																	z.literal('RSD'),
																	z.literal('RUB'),
																	z.literal('RWF'),
																	z.literal('SAR'),
																	z.literal('SBD'),
																	z.literal('SCR'),
																	z.literal('SDD'),
																	z.literal('SDG'),
																	z.literal('SEK'),
																	z.literal('SGD'),
																	z.literal('SHP'),
																	z.literal('SIT'),
																	z.literal('SKK'),
																	z.literal('SLE'),
																	z.literal('SLL'),
																	z.literal('SOS'),
																	z.literal('SRD'),
																	z.literal('SSP'),
																	z.literal('STD'),
																	z.literal('STN'),
																	z.literal('SVC'),
																	z.literal('SYP'),
																	z.literal('SZL'),
																	z.literal('THB'),
																	z.literal('TJS'),
																	z.literal('TMM'),
																	z.literal('TMT'),
																	z.literal('TND'),
																	z.literal('TOP'),
																	z.literal('TRY'),
																	z.literal('TTD'),
																	z.literal('TWD'),
																	z.literal('TZS'),
																	z.literal('UAH'),
																	z.literal('UGX'),
																	z.literal('USD'),
																	z.literal('USN'),
																	z.literal('USS'),
																	z.literal('UYI'),
																	z.literal('UYU'),
																	z.literal('UYW'),
																	z.literal('UZS'),
																	z.literal('VEB'),
																	z.literal('VED'),
																	z.literal('VES'),
																	z.literal('VND'),
																	z.literal('VUV'),
																	z.literal('WST'),
																	z.literal('XAF'),
																	z.literal('XAG'),
																	z.literal('XAU'),
																	z.literal('XBA'),
																	z.literal('XBB'),
																	z.literal('XBC'),
																	z.literal('XBD'),
																	z.literal('XCD'),
																	z.literal('XDR'),
																	z.literal('XFO'),
																	z.literal('XFU'),
																	z.literal('XOF'),
																	z.literal('XPD'),
																	z.literal('XPF'),
																	z.literal('XPT'),
																	z.literal('XSU'),
																	z.literal('XTS'),
																	z.literal('XUA'),
																	z.literal('XXX'),
																	z.literal('YER'),
																	z.literal('ZAR'),
																	z.literal('ZMK'),
																	z.literal('ZMW'),
																	z.literal('ZWD'),
																	z.literal('ZWG'),
																	z.literal('ZWL'),
																])
																.optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Percent').optional(),
													options: z
														.object({
															show_as_progress: z.boolean().optional(),
															shape: z
																.union([z.literal('bar'), z.literal('circle')])
																.optional(),
															precision: z.number().min(0).max(8).optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Duration').optional(),
													options: z
														.object({
															duration_format: z
																.union([
																	z.literal('h:mm'),
																	z.literal('h:mm:ss'),
																	z.literal('h:mm:ss.s'),
																	z.literal('h:mm:ss.ss'),
																	z.literal('h:mm:ss.sss'),
																	z.literal('d h'),
																	z.literal('d h:mm'),
																	z.literal('d h:mm:ss'),
																	z.literal('d h m'),
																	z.literal('d h m s'),
																	z.literal('h:mm:ss.S'),
																	z.literal('h:mm:ss.SS'),
																	z.literal('h:mm:ss.SSS'),
																])
																.optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Date').optional(),
													options: z
														.object({ date_format: z.string().optional() })
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('DateTime').optional(),
													options: z
														.object({
															date_format: z.string().optional(),
															time_format: z.string().optional(),
															'12hr_format': z.boolean().optional(),
															display_timezone: z.boolean().optional(),
															timezone: z.string().optional(),
															use_same_timezone_for_all: z.boolean().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Time').optional(),
													options: z
														.object({ '12hr_format': z.boolean().optional() })
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Year').optional(),
													options:
														/* NocoDB documents these values as user-defined JSON keys. */ z
															.record(z.string(), NocoDBJsonSchema)
															.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('SingleSelect').optional(),
													options: z
														.object({
															choices: z
																.array(
																	z
																		.object({
																			id: z.string().optional(),
																			title: z.string(),
																			color: z.string().optional(),
																		})
																		.strict(),
																)
																.optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('MultiSelect').optional(),
													options: z
														.object({
															choices: z
																.array(
																	z
																		.object({
																			id: z.string().optional(),
																			title: z.string(),
																			color: z.string().optional(),
																		})
																		.strict(),
																)
																.optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Rating').optional(),
													options: z
														.object({
															icon: z
																.union([
																	z.literal('star'),
																	z.literal('heart'),
																	z.literal('circle-filled'),
																	z.literal('thumbs-up'),
																	z.literal('flag'),
																])
																.optional(),
															max_value: z
																.number()
																.int()
																.min(1)
																.max(10)
																.optional(),
															color: z.string().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Checkbox').optional(),
													options: z
														.object({
															icon: z
																.union([
																	z.literal('square'),
																	z.literal('circle-check'),
																	z.literal('circle-filled'),
																	z.literal('star'),
																	z.literal('heart'),
																	z.literal('thumbs-up'),
																	z.literal('flag'),
																])
																.optional(),
															color: z.string().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Attachment').optional(),
													options: z
														.object({
															max_number_of_attachments: z
																.number()
																.int()
																.min(1)
																.optional(),
															max_attachment_size: z
																.number()
																.int()
																.min(1)
																.optional(),
															supported_attachment_mime_types: z
																.array(z.string())
																.optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('JSON').optional(),
													options:
														/* NocoDB documents these values as user-defined JSON keys. */ z
															.record(z.string(), NocoDBJsonSchema)
															.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Geometry').optional(),
													options:
														/* NocoDB documents these values as user-defined JSON keys. */ z
															.record(z.string(), NocoDBJsonSchema)
															.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Links').optional(),
													options: z
														.object({
															relation_type: z.union([
																z.literal('om'),
																z.literal('mo'),
																z.literal('mm'),
																z.literal('oo'),
																z.literal('hm'),
																z.literal('bt'),
															]),
															related_table_id: z.string(),
															related_base_id: z.string().optional(),
															enable_conditions: z.boolean().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Button').optional(),
													options: z
														.union([
															z
																.object({
																	type: z.literal('formula'),
																	formula: z.string(),
																	label: z.string().optional(),
																	icon: z.string().optional(),
																	color: z
																		.union([
																			z.literal('brand'),
																			z.literal('red'),
																			z.literal('green'),
																			z.literal('maroon'),
																			z.literal('blue'),
																			z.literal('orange'),
																			z.literal('pink'),
																			z.literal('purple'),
																			z.literal('yellow'),
																			z.literal('gray'),
																		])
																		.optional(),
																	theme: z
																		.union([
																			z.literal('solid'),
																			z.literal('light'),
																			z.literal('text'),
																		])
																		.optional(),
																})
																.strict(),
															z
																.object({
																	type: z.literal('webhook'),
																	webhook_id: z.string(),
																	button_hook_id: z.string().optional(),
																	label: z.string().optional(),
																	icon: z.string().optional(),
																	color: z
																		.union([
																			z.literal('brand'),
																			z.literal('red'),
																			z.literal('green'),
																			z.literal('maroon'),
																			z.literal('blue'),
																			z.literal('orange'),
																			z.literal('pink'),
																			z.literal('purple'),
																			z.literal('yellow'),
																			z.literal('gray'),
																		])
																		.optional(),
																	theme: z
																		.union([
																			z.literal('solid'),
																			z.literal('light'),
																			z.literal('text'),
																		])
																		.optional(),
																})
																.strict(),
															z
																.object({
																	type: z.literal('ai'),
																	prompt: z.string(),
																	integration_id: z.string(),
																	theme: z
																		.union([
																			z.literal('solid'),
																			z.literal('light'),
																			z.literal('text'),
																		])
																		.optional(),
																	output_column_ids: z.string().optional(),
																	label: z.string().optional(),
																	icon: z.string().optional(),
																	color: z
																		.union([
																			z.literal('brand'),
																			z.literal('red'),
																			z.literal('green'),
																			z.literal('maroon'),
																			z.literal('blue'),
																			z.literal('orange'),
																			z.literal('pink'),
																			z.literal('purple'),
																			z.literal('yellow'),
																			z.literal('gray'),
																		])
																		.optional(),
																})
																.strict(),
															z
																.object({
																	type: z.literal('script'),
																	script_id: z.string(),
																	label: z.string().optional(),
																	icon: z.string().optional(),
																	color: z
																		.union([
																			z.literal('brand'),
																			z.literal('red'),
																			z.literal('green'),
																			z.literal('maroon'),
																			z.literal('blue'),
																			z.literal('orange'),
																			z.literal('pink'),
																			z.literal('purple'),
																			z.literal('yellow'),
																			z.literal('gray'),
																		])
																		.optional(),
																	theme: z
																		.union([
																			z.literal('solid'),
																			z.literal('light'),
																			z.literal('text'),
																		])
																		.optional(),
																})
																.strict(),
															z
																.object({
																	type: z.literal('url'),
																	formula: z.string(),
																	label: z.string().optional(),
																	icon: z.string().optional(),
																	color: z
																		.union([
																			z.literal('brand'),
																			z.literal('red'),
																			z.literal('green'),
																			z.literal('maroon'),
																			z.literal('blue'),
																			z.literal('orange'),
																			z.literal('pink'),
																			z.literal('purple'),
																			z.literal('yellow'),
																			z.literal('gray'),
																		])
																		.optional(),
																	theme: z
																		.union([
																			z.literal('solid'),
																			z.literal('light'),
																			z.literal('text'),
																		])
																		.optional(),
																})
																.strict(),
														])
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('Formula').optional(),
													options: z
														.object({
															formula: z.string().optional(),
															display_type: z.string().nullable().optional(),
															display_column_meta: z
																.object({})
																.strict()
																.optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('CreatedTime').optional(),
													options: z
														.object({
															date_format: z.string().optional(),
															time_format: z.string().optional(),
															'12hr_format': z.boolean().optional(),
															display_timezone: z.boolean().optional(),
															timezone: z.string().optional(),
															use_same_timezone_for_all: z.boolean().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('LastModifiedTime').optional(),
													options: z
														.object({
															date_format: z.string().optional(),
															time_format: z.string().optional(),
															'12hr_format': z.boolean().optional(),
															display_timezone: z.boolean().optional(),
															timezone: z.string().optional(),
															use_same_timezone_for_all: z.boolean().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('CreatedBy').optional(),
													options: z
														.object({
															allow_multiple_users: z.boolean().optional(),
															notify: z.boolean().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('LastModifiedBy').optional(),
													options: z
														.object({
															allow_multiple_users: z.boolean().optional(),
															notify: z.boolean().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('LinkToAnotherRecord').optional(),
													options: z
														.object({
															relation_type: z.union([
																z.literal('om'),
																z.literal('mo'),
																z.literal('mm'),
																z.literal('oo'),
																z.literal('hm'),
																z.literal('bt'),
															]),
															related_table_id: z.string(),
															related_base_id: z.string().optional(),
															enable_conditions: z.boolean().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('User').optional(),
													options: z
														.object({
															allow_multiple_users: z.boolean().optional(),
															notify: z.boolean().optional(),
														})
														.strict()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													type: z.literal('AutoNumber').optional(),
													options:
														/* NocoDB documents these values as user-defined JSON keys. */ z
															.record(z.string(), NocoDBJsonSchema)
															.optional(),
												})
												.passthrough(),
										]),
										z.intersection(
											z.intersection(
												z.intersection(
													z
														.object({
															id: z.string().optional(),
															title: z.string().optional(),
															type: z
																.union([
																	z.literal('SingleLineText'),
																	z.literal('LongText'),
																	z.literal('PhoneNumber'),
																	z.literal('URL'),
																	z.literal('Email'),
																	z.literal('Number'),
																	z.literal('Decimal'),
																	z.literal('Currency'),
																	z.literal('Percent'),
																	z.literal('Duration'),
																	z.literal('Date'),
																	z.literal('DateTime'),
																	z.literal('Time'),
																	z.literal('SingleSelect'),
																	z.literal('MultiSelect'),
																	z.literal('Rating'),
																	z.literal('Checkbox'),
																	z.literal('Attachment'),
																	z.literal('Geometry'),
																	z.literal('Links'),
																	z.literal('Lookup'),
																	z.literal('Rollup'),
																	z.literal('Button'),
																	z.literal('Formula'),
																	z.literal('Barcode'),
																	z.literal('Year'),
																	z.literal('QrCode'),
																	z.literal('CreatedTime'),
																	z.literal('LastModifiedTime'),
																	z.literal('CreatedBy'),
																	z.literal('LastModifiedBy'),
																	z.literal('LinkToAnotherRecord'),
																	z.literal('User'),
																	z.literal('JSON'),
																	z.literal('AutoNumber'),
																])
																.optional(),
															description: z.string().nullable().optional(),
															default_value: z
																.union([z.string(), z.boolean(), z.number()])
																.optional(),
															unique: z.boolean().optional(),
														})
														.passthrough(),
													z
														.object({
															type: z
																.union([
																	z.literal('SingleLineText'),
																	z.literal('LongText'),
																	z.literal('PhoneNumber'),
																	z.literal('URL'),
																	z.literal('Email'),
																	z.literal('Number'),
																	z.literal('Decimal'),
																	z.literal('Currency'),
																	z.literal('Percent'),
																	z.literal('Duration'),
																	z.literal('Date'),
																	z.literal('DateTime'),
																	z.literal('Time'),
																	z.literal('SingleSelect'),
																	z.literal('MultiSelect'),
																	z.literal('Rating'),
																	z.literal('Checkbox'),
																	z.literal('Attachment'),
																	z.literal('Geometry'),
																	z.literal('Links'),
																	z.literal('LinkToAnotherRecord'),
																	z.literal('Button'),
																	z.literal('Formula'),
																	z.literal('Year'),
																	z.literal('CreatedTime'),
																	z.literal('LastModifiedTime'),
																	z.literal('CreatedBy'),
																	z.literal('LastModifiedBy'),
																	z.literal('User'),
																	z.literal('JSON'),
																	z.literal('AutoNumber'),
																])
																.optional(),
														})
														.passthrough(),
												),
												/* NocoDB documents these values as user-defined JSON keys. */ z.record(
													z.string(),
													NocoDBJsonSchema,
												),
											),
											z
												.object({
													id: NocoDBJsonSchema.optional(),
													title: NocoDBJsonSchema.optional(),
													type: NocoDBJsonSchema.optional(),
													description: NocoDBJsonSchema.optional(),
													default_value: NocoDBJsonSchema.optional(),
													unique: NocoDBJsonSchema.optional(),
												})
												.strict(),
										),
									),
									z
										.object({
											type: NocoDBJsonSchema.optional(),
											options: NocoDBJsonSchema.optional(),
											id: NocoDBJsonSchema.optional(),
											title: NocoDBJsonSchema.optional(),
											description: NocoDBJsonSchema.optional(),
											default_value: NocoDBJsonSchema.optional(),
											unique: NocoDBJsonSchema.optional(),
										})
										.strict(),
								),
							)
							.optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				source_id: z.string().optional(),
				base_id: z.string(),
				title: z.string(),
				description: z.string().optional(),
				display_field_id: z.string(),
				workspace_id: z.string(),
				fields: z.array(
					z.intersection(
						z
							.object({
								id: z.string().optional(),
								title: z.string().optional(),
								type: z
									.union([
										z.literal('SingleLineText'),
										z.literal('LongText'),
										z.literal('PhoneNumber'),
										z.literal('URL'),
										z.literal('Email'),
										z.literal('Number'),
										z.literal('Decimal'),
										z.literal('Currency'),
										z.literal('Percent'),
										z.literal('Duration'),
										z.literal('Date'),
										z.literal('DateTime'),
										z.literal('Time'),
										z.literal('SingleSelect'),
										z.literal('MultiSelect'),
										z.literal('Rating'),
										z.literal('Checkbox'),
										z.literal('Attachment'),
										z.literal('Geometry'),
										z.literal('Links'),
										z.literal('Lookup'),
										z.literal('Rollup'),
										z.literal('Button'),
										z.literal('Formula'),
										z.literal('Barcode'),
										z.literal('Year'),
										z.literal('QrCode'),
										z.literal('CreatedTime'),
										z.literal('LastModifiedTime'),
										z.literal('CreatedBy'),
										z.literal('LastModifiedBy'),
										z.literal('LinkToAnotherRecord'),
										z.literal('User'),
										z.literal('JSON'),
										z.literal('AutoNumber'),
									])
									.optional(),
								description: z.string().nullable().optional(),
								default_value: z
									.union([z.string(), z.boolean(), z.number()])
									.optional(),
								unique: z.boolean().optional(),
							})
							.passthrough(),
						z.union([
							z
								.object({ type: z.literal('SingleLineText').optional() })
								.passthrough(),
							z
								.object({
									type: z.literal('LongText').optional(),
									options: z
										.object({
											rich_text: z.boolean().optional(),
											generate_text_using_ai: z.boolean().optional(),
											smart_mode: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('PhoneNumber'),
											z.literal('URL'),
											z.literal('Email'),
										])
										.optional(),
									options: z
										.object({ validate: z.boolean().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([z.literal('Number'), z.literal('Decimal')])
										.optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z.object({ type: z.literal('JSON').optional() }).passthrough(),
							z
								.object({
									type: z.literal('Currency').optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											currency_locale: z.string().optional(),
											precision: z.number().min(0).max(8).optional(),
											currency_code: z
												.union([
													z.literal('AED'),
													z.literal('AFN'),
													z.literal('ALL'),
													z.literal('AMD'),
													z.literal('ANG'),
													z.literal('AOA'),
													z.literal('ARS'),
													z.literal('AUD'),
													z.literal('AWG'),
													z.literal('AZN'),
													z.literal('BAM'),
													z.literal('BBD'),
													z.literal('BDT'),
													z.literal('BGN'),
													z.literal('BHD'),
													z.literal('BIF'),
													z.literal('BMD'),
													z.literal('BND'),
													z.literal('BOB'),
													z.literal('BOV'),
													z.literal('BRL'),
													z.literal('BSD'),
													z.literal('BTN'),
													z.literal('BWP'),
													z.literal('BYN'),
													z.literal('BYR'),
													z.literal('BZD'),
													z.literal('CAD'),
													z.literal('CDF'),
													z.literal('CHE'),
													z.literal('CHF'),
													z.literal('CHW'),
													z.literal('CLF'),
													z.literal('CLP'),
													z.literal('CNY'),
													z.literal('COP'),
													z.literal('COU'),
													z.literal('CRC'),
													z.literal('CUC'),
													z.literal('CUP'),
													z.literal('CVE'),
													z.literal('CYP'),
													z.literal('CZK'),
													z.literal('DJF'),
													z.literal('DKK'),
													z.literal('DOP'),
													z.literal('DZD'),
													z.literal('EEK'),
													z.literal('EGP'),
													z.literal('ERN'),
													z.literal('ETB'),
													z.literal('EUR'),
													z.literal('FJD'),
													z.literal('FKP'),
													z.literal('GBP'),
													z.literal('GEL'),
													z.literal('GHC'),
													z.literal('GHS'),
													z.literal('GIP'),
													z.literal('GMD'),
													z.literal('GNF'),
													z.literal('GTQ'),
													z.literal('GYD'),
													z.literal('HKD'),
													z.literal('HNL'),
													z.literal('HRK'),
													z.literal('HTG'),
													z.literal('HUF'),
													z.literal('IDR'),
													z.literal('ILS'),
													z.literal('INR'),
													z.literal('IQD'),
													z.literal('IRR'),
													z.literal('ISK'),
													z.literal('JMD'),
													z.literal('JOD'),
													z.literal('JPY'),
													z.literal('KES'),
													z.literal('KGS'),
													z.literal('KHR'),
													z.literal('KMF'),
													z.literal('KPW'),
													z.literal('KRW'),
													z.literal('KWD'),
													z.literal('KYD'),
													z.literal('KZT'),
													z.literal('LAK'),
													z.literal('LBP'),
													z.literal('LKR'),
													z.literal('LRD'),
													z.literal('LSL'),
													z.literal('LTL'),
													z.literal('LVL'),
													z.literal('LYD'),
													z.literal('MAD'),
													z.literal('MDL'),
													z.literal('MGA'),
													z.literal('MKD'),
													z.literal('MMK'),
													z.literal('MNT'),
													z.literal('MOP'),
													z.literal('MRO'),
													z.literal('MRU'),
													z.literal('MTL'),
													z.literal('MUR'),
													z.literal('MVR'),
													z.literal('MWK'),
													z.literal('MXN'),
													z.literal('MXV'),
													z.literal('MYR'),
													z.literal('MZN'),
													z.literal('NAD'),
													z.literal('NGN'),
													z.literal('NIO'),
													z.literal('NOK'),
													z.literal('NPR'),
													z.literal('NZD'),
													z.literal('OMR'),
													z.literal('PAB'),
													z.literal('PEN'),
													z.literal('PGK'),
													z.literal('PHP'),
													z.literal('PKR'),
													z.literal('PLN'),
													z.literal('PYG'),
													z.literal('QAR'),
													z.literal('ROL'),
													z.literal('RON'),
													z.literal('RSD'),
													z.literal('RUB'),
													z.literal('RWF'),
													z.literal('SAR'),
													z.literal('SBD'),
													z.literal('SCR'),
													z.literal('SDD'),
													z.literal('SDG'),
													z.literal('SEK'),
													z.literal('SGD'),
													z.literal('SHP'),
													z.literal('SIT'),
													z.literal('SKK'),
													z.literal('SLE'),
													z.literal('SLL'),
													z.literal('SOS'),
													z.literal('SRD'),
													z.literal('SSP'),
													z.literal('STD'),
													z.literal('STN'),
													z.literal('SVC'),
													z.literal('SYP'),
													z.literal('SZL'),
													z.literal('THB'),
													z.literal('TJS'),
													z.literal('TMM'),
													z.literal('TMT'),
													z.literal('TND'),
													z.literal('TOP'),
													z.literal('TRY'),
													z.literal('TTD'),
													z.literal('TWD'),
													z.literal('TZS'),
													z.literal('UAH'),
													z.literal('UGX'),
													z.literal('USD'),
													z.literal('USN'),
													z.literal('USS'),
													z.literal('UYI'),
													z.literal('UYU'),
													z.literal('UYW'),
													z.literal('UZS'),
													z.literal('VEB'),
													z.literal('VED'),
													z.literal('VES'),
													z.literal('VND'),
													z.literal('VUV'),
													z.literal('WST'),
													z.literal('XAF'),
													z.literal('XAG'),
													z.literal('XAU'),
													z.literal('XBA'),
													z.literal('XBB'),
													z.literal('XBC'),
													z.literal('XBD'),
													z.literal('XCD'),
													z.literal('XDR'),
													z.literal('XFO'),
													z.literal('XFU'),
													z.literal('XOF'),
													z.literal('XPD'),
													z.literal('XPF'),
													z.literal('XPT'),
													z.literal('XSU'),
													z.literal('XTS'),
													z.literal('XUA'),
													z.literal('XXX'),
													z.literal('YER'),
													z.literal('ZAR'),
													z.literal('ZMK'),
													z.literal('ZMW'),
													z.literal('ZWD'),
													z.literal('ZWG'),
													z.literal('ZWL'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Percent').optional(),
									options: z
										.object({
											show_as_progress: z.boolean().optional(),
											shape: z
												.union([z.literal('bar'), z.literal('circle')])
												.optional(),
											precision: z.number().min(0).max(8).optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Duration').optional(),
									options: z
										.object({
											duration_format: z
												.union([
													z.literal('h:mm'),
													z.literal('h:mm:ss'),
													z.literal('h:mm:ss.s'),
													z.literal('h:mm:ss.ss'),
													z.literal('h:mm:ss.sss'),
													z.literal('d h'),
													z.literal('d h:mm'),
													z.literal('d h:mm:ss'),
													z.literal('d h m'),
													z.literal('d h m s'),
													z.literal('h:mm:ss.S'),
													z.literal('h:mm:ss.SS'),
													z.literal('h:mm:ss.SSS'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('Date'),
											z.literal('DateTime'),
											z.literal('Time'),
										])
										.optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('SingleSelect'),
											z.literal('MultiSelect'),
										])
										.optional(),
									options: z
										.object({
											choices: z
												.array(
													z
														.object({
															id: z.string().optional(),
															title: z.string(),
															color: z.string().optional(),
														})
														.passthrough(),
												)
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Rating').optional(),
									options: z
										.object({
											icon: z
												.union([
													z.literal('star'),
													z.literal('heart'),
													z.literal('circle-filled'),
													z.literal('thumbs-up'),
													z.literal('flag'),
												])
												.optional(),
											max_value: z.number().int().min(1).max(10).optional(),
											color: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Checkbox').optional(),
									options: z
										.object({
											icon: z
												.union([
													z.literal('square'),
													z.literal('circle-check'),
													z.literal('circle-filled'),
													z.literal('star'),
													z.literal('heart'),
													z.literal('thumbs-up'),
													z.literal('flag'),
												])
												.optional(),
											color: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Barcode').optional(),
									options: z
										.object({
											barcode_format: z.string().optional(),
											barcode_value_field_id: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Formula').optional(),
									options: z
										.object({
											formula: z.string().optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta:
												/* NocoDB documents these values as user-defined JSON keys. */ z
													.record(z.string(), NocoDBJsonSchema)
													.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('User').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Lookup').optional(),
									options: z
										.object({
											related_field_id: z.string(),
											related_table_lookup_field_id: z.string(),
											error: z.string().optional(),
											enable_conditions: z.boolean().optional(),
											lookup_limit: z
												.number()
												.int()
												.min(0)
												.nullable()
												.optional(),
											lookup_limit_type: z
												.union([z.literal('first'), z.literal('last')])
												.optional(),
											use_recursive_evaluation: z.boolean().optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta:
												/* NocoDB documents these values as user-defined JSON keys. */ z
													.record(z.string(), NocoDBJsonSchema)
													.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Links').optional(),
									options: z
										.object({
											relation_type: z.union([
												z.literal('om'),
												z.literal('mo'),
												z.literal('mm'),
												z.literal('oo'),
												z.literal('hm'),
												z.literal('bt'),
											]),
											related_table_id: z.string(),
											related_base_id: z.string().optional(),
											enable_conditions: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LinkToAnotherRecord').optional(),
									options: z
										.object({
											relation_type: z.union([
												z.literal('om'),
												z.literal('mo'),
												z.literal('mm'),
												z.literal('oo'),
												z.literal('hm'),
												z.literal('bt'),
											]),
											related_table_id: z.string(),
											related_base_id: z.string().optional(),
											enable_conditions: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Rollup').optional(),
									options: z
										.object({
											related_field_id: z.string(),
											related_table_rollup_field_id: z.string(),
											rollup_function: z.union([
												z.literal('count'),
												z.literal('countAll'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('sum'),
												z.literal('countDistinct'),
												z.literal('sumDistinct'),
												z.literal('avgDistinct'),
												z.literal('formula'),
											]),
											formula: z.string().optional(),
											error: z.string().optional(),
											precision: z.number().min(0).max(8).optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta:
												/* NocoDB documents these values as user-defined JSON keys. */ z
													.record(z.string(), NocoDBJsonSchema)
													.optional(),
											enable_conditions: z.boolean().optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Button').optional(),
									options: z
										.union([
											z
												.object({
													type: z.literal('formula'),
													formula: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('webhook'),
													webhook_id: z.string(),
													button_hook_id: z.string().optional(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('ai'),
													prompt: z.string(),
													integration_id: z.string(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
													output_column_ids: z.string().optional(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('script'),
													script_id: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('url'),
													formula: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Attachment').optional(),
									options: z
										.object({
											max_number_of_attachments: z
												.number()
												.int()
												.min(1)
												.optional(),
											max_attachment_size: z.number().int().min(1).optional(),
											supported_attachment_mime_types: z
												.array(z.string())
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('QrCode').optional(),
									options: z
										.object({ qr_value_field_id: z.string().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('CreatedTime'),
											z.literal('LastModifiedTime'),
										])
										.optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('CreatedBy').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LastModifiedBy').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('Geometry'),
											z.literal('Year'),
											z.literal('AutoNumber'),
										])
										.optional(),
								})
								.passthrough(),
						]),
					),
				),
				views: z.array(
					z
						.object({
							id: z.string().optional(),
							title: z.string().optional(),
							view_type: z
								.union([
									z.literal('grid'),
									z.literal('gallery'),
									z.literal('kanban'),
									z.literal('calendar'),
									z.literal('form'),
									z.literal('map'),
									z.literal('timeline'),
									z.literal('gantt'),
								])
								.optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	tableRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/tables/{tableId}',
		operationId: 'table-read',
		description: 'Get table schema',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ tableId: z.string(), baseId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				source_id: z.string().optional(),
				base_id: z.string(),
				title: z.string(),
				description: z.string().optional(),
				display_field_id: z.string(),
				workspace_id: z.string(),
				fields: z.array(
					z.intersection(
						z
							.object({
								id: z.string().optional(),
								title: z.string().optional(),
								type: z
									.union([
										z.literal('SingleLineText'),
										z.literal('LongText'),
										z.literal('PhoneNumber'),
										z.literal('URL'),
										z.literal('Email'),
										z.literal('Number'),
										z.literal('Decimal'),
										z.literal('Currency'),
										z.literal('Percent'),
										z.literal('Duration'),
										z.literal('Date'),
										z.literal('DateTime'),
										z.literal('Time'),
										z.literal('SingleSelect'),
										z.literal('MultiSelect'),
										z.literal('Rating'),
										z.literal('Checkbox'),
										z.literal('Attachment'),
										z.literal('Geometry'),
										z.literal('Links'),
										z.literal('Lookup'),
										z.literal('Rollup'),
										z.literal('Button'),
										z.literal('Formula'),
										z.literal('Barcode'),
										z.literal('Year'),
										z.literal('QrCode'),
										z.literal('CreatedTime'),
										z.literal('LastModifiedTime'),
										z.literal('CreatedBy'),
										z.literal('LastModifiedBy'),
										z.literal('LinkToAnotherRecord'),
										z.literal('User'),
										z.literal('JSON'),
										z.literal('AutoNumber'),
									])
									.optional(),
								description: z.string().nullable().optional(),
								default_value: z
									.union([z.string(), z.boolean(), z.number()])
									.optional(),
								unique: z.boolean().optional(),
							})
							.passthrough(),
						z.union([
							z
								.object({ type: z.literal('SingleLineText').optional() })
								.passthrough(),
							z
								.object({
									type: z.literal('LongText').optional(),
									options: z
										.object({
											rich_text: z.boolean().optional(),
											generate_text_using_ai: z.boolean().optional(),
											smart_mode: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('PhoneNumber'),
											z.literal('URL'),
											z.literal('Email'),
										])
										.optional(),
									options: z
										.object({ validate: z.boolean().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([z.literal('Number'), z.literal('Decimal')])
										.optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z.object({ type: z.literal('JSON').optional() }).passthrough(),
							z
								.object({
									type: z.literal('Currency').optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											currency_locale: z.string().optional(),
											precision: z.number().min(0).max(8).optional(),
											currency_code: z
												.union([
													z.literal('AED'),
													z.literal('AFN'),
													z.literal('ALL'),
													z.literal('AMD'),
													z.literal('ANG'),
													z.literal('AOA'),
													z.literal('ARS'),
													z.literal('AUD'),
													z.literal('AWG'),
													z.literal('AZN'),
													z.literal('BAM'),
													z.literal('BBD'),
													z.literal('BDT'),
													z.literal('BGN'),
													z.literal('BHD'),
													z.literal('BIF'),
													z.literal('BMD'),
													z.literal('BND'),
													z.literal('BOB'),
													z.literal('BOV'),
													z.literal('BRL'),
													z.literal('BSD'),
													z.literal('BTN'),
													z.literal('BWP'),
													z.literal('BYN'),
													z.literal('BYR'),
													z.literal('BZD'),
													z.literal('CAD'),
													z.literal('CDF'),
													z.literal('CHE'),
													z.literal('CHF'),
													z.literal('CHW'),
													z.literal('CLF'),
													z.literal('CLP'),
													z.literal('CNY'),
													z.literal('COP'),
													z.literal('COU'),
													z.literal('CRC'),
													z.literal('CUC'),
													z.literal('CUP'),
													z.literal('CVE'),
													z.literal('CYP'),
													z.literal('CZK'),
													z.literal('DJF'),
													z.literal('DKK'),
													z.literal('DOP'),
													z.literal('DZD'),
													z.literal('EEK'),
													z.literal('EGP'),
													z.literal('ERN'),
													z.literal('ETB'),
													z.literal('EUR'),
													z.literal('FJD'),
													z.literal('FKP'),
													z.literal('GBP'),
													z.literal('GEL'),
													z.literal('GHC'),
													z.literal('GHS'),
													z.literal('GIP'),
													z.literal('GMD'),
													z.literal('GNF'),
													z.literal('GTQ'),
													z.literal('GYD'),
													z.literal('HKD'),
													z.literal('HNL'),
													z.literal('HRK'),
													z.literal('HTG'),
													z.literal('HUF'),
													z.literal('IDR'),
													z.literal('ILS'),
													z.literal('INR'),
													z.literal('IQD'),
													z.literal('IRR'),
													z.literal('ISK'),
													z.literal('JMD'),
													z.literal('JOD'),
													z.literal('JPY'),
													z.literal('KES'),
													z.literal('KGS'),
													z.literal('KHR'),
													z.literal('KMF'),
													z.literal('KPW'),
													z.literal('KRW'),
													z.literal('KWD'),
													z.literal('KYD'),
													z.literal('KZT'),
													z.literal('LAK'),
													z.literal('LBP'),
													z.literal('LKR'),
													z.literal('LRD'),
													z.literal('LSL'),
													z.literal('LTL'),
													z.literal('LVL'),
													z.literal('LYD'),
													z.literal('MAD'),
													z.literal('MDL'),
													z.literal('MGA'),
													z.literal('MKD'),
													z.literal('MMK'),
													z.literal('MNT'),
													z.literal('MOP'),
													z.literal('MRO'),
													z.literal('MRU'),
													z.literal('MTL'),
													z.literal('MUR'),
													z.literal('MVR'),
													z.literal('MWK'),
													z.literal('MXN'),
													z.literal('MXV'),
													z.literal('MYR'),
													z.literal('MZN'),
													z.literal('NAD'),
													z.literal('NGN'),
													z.literal('NIO'),
													z.literal('NOK'),
													z.literal('NPR'),
													z.literal('NZD'),
													z.literal('OMR'),
													z.literal('PAB'),
													z.literal('PEN'),
													z.literal('PGK'),
													z.literal('PHP'),
													z.literal('PKR'),
													z.literal('PLN'),
													z.literal('PYG'),
													z.literal('QAR'),
													z.literal('ROL'),
													z.literal('RON'),
													z.literal('RSD'),
													z.literal('RUB'),
													z.literal('RWF'),
													z.literal('SAR'),
													z.literal('SBD'),
													z.literal('SCR'),
													z.literal('SDD'),
													z.literal('SDG'),
													z.literal('SEK'),
													z.literal('SGD'),
													z.literal('SHP'),
													z.literal('SIT'),
													z.literal('SKK'),
													z.literal('SLE'),
													z.literal('SLL'),
													z.literal('SOS'),
													z.literal('SRD'),
													z.literal('SSP'),
													z.literal('STD'),
													z.literal('STN'),
													z.literal('SVC'),
													z.literal('SYP'),
													z.literal('SZL'),
													z.literal('THB'),
													z.literal('TJS'),
													z.literal('TMM'),
													z.literal('TMT'),
													z.literal('TND'),
													z.literal('TOP'),
													z.literal('TRY'),
													z.literal('TTD'),
													z.literal('TWD'),
													z.literal('TZS'),
													z.literal('UAH'),
													z.literal('UGX'),
													z.literal('USD'),
													z.literal('USN'),
													z.literal('USS'),
													z.literal('UYI'),
													z.literal('UYU'),
													z.literal('UYW'),
													z.literal('UZS'),
													z.literal('VEB'),
													z.literal('VED'),
													z.literal('VES'),
													z.literal('VND'),
													z.literal('VUV'),
													z.literal('WST'),
													z.literal('XAF'),
													z.literal('XAG'),
													z.literal('XAU'),
													z.literal('XBA'),
													z.literal('XBB'),
													z.literal('XBC'),
													z.literal('XBD'),
													z.literal('XCD'),
													z.literal('XDR'),
													z.literal('XFO'),
													z.literal('XFU'),
													z.literal('XOF'),
													z.literal('XPD'),
													z.literal('XPF'),
													z.literal('XPT'),
													z.literal('XSU'),
													z.literal('XTS'),
													z.literal('XUA'),
													z.literal('XXX'),
													z.literal('YER'),
													z.literal('ZAR'),
													z.literal('ZMK'),
													z.literal('ZMW'),
													z.literal('ZWD'),
													z.literal('ZWG'),
													z.literal('ZWL'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Percent').optional(),
									options: z
										.object({
											show_as_progress: z.boolean().optional(),
											shape: z
												.union([z.literal('bar'), z.literal('circle')])
												.optional(),
											precision: z.number().min(0).max(8).optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Duration').optional(),
									options: z
										.object({
											duration_format: z
												.union([
													z.literal('h:mm'),
													z.literal('h:mm:ss'),
													z.literal('h:mm:ss.s'),
													z.literal('h:mm:ss.ss'),
													z.literal('h:mm:ss.sss'),
													z.literal('d h'),
													z.literal('d h:mm'),
													z.literal('d h:mm:ss'),
													z.literal('d h m'),
													z.literal('d h m s'),
													z.literal('h:mm:ss.S'),
													z.literal('h:mm:ss.SS'),
													z.literal('h:mm:ss.SSS'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('Date'),
											z.literal('DateTime'),
											z.literal('Time'),
										])
										.optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('SingleSelect'),
											z.literal('MultiSelect'),
										])
										.optional(),
									options: z
										.object({
											choices: z
												.array(
													z
														.object({
															id: z.string().optional(),
															title: z.string(),
															color: z.string().optional(),
														})
														.passthrough(),
												)
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Rating').optional(),
									options: z
										.object({
											icon: z
												.union([
													z.literal('star'),
													z.literal('heart'),
													z.literal('circle-filled'),
													z.literal('thumbs-up'),
													z.literal('flag'),
												])
												.optional(),
											max_value: z.number().int().min(1).max(10).optional(),
											color: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Checkbox').optional(),
									options: z
										.object({
											icon: z
												.union([
													z.literal('square'),
													z.literal('circle-check'),
													z.literal('circle-filled'),
													z.literal('star'),
													z.literal('heart'),
													z.literal('thumbs-up'),
													z.literal('flag'),
												])
												.optional(),
											color: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Barcode').optional(),
									options: z
										.object({
											barcode_format: z.string().optional(),
											barcode_value_field_id: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Formula').optional(),
									options: z
										.object({
											formula: z.string().optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta:
												/* NocoDB documents these values as user-defined JSON keys. */ z
													.record(z.string(), NocoDBJsonSchema)
													.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('User').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Lookup').optional(),
									options: z
										.object({
											related_field_id: z.string(),
											related_table_lookup_field_id: z.string(),
											error: z.string().optional(),
											enable_conditions: z.boolean().optional(),
											lookup_limit: z
												.number()
												.int()
												.min(0)
												.nullable()
												.optional(),
											lookup_limit_type: z
												.union([z.literal('first'), z.literal('last')])
												.optional(),
											use_recursive_evaluation: z.boolean().optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta:
												/* NocoDB documents these values as user-defined JSON keys. */ z
													.record(z.string(), NocoDBJsonSchema)
													.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Links').optional(),
									options: z
										.object({
											relation_type: z.union([
												z.literal('om'),
												z.literal('mo'),
												z.literal('mm'),
												z.literal('oo'),
												z.literal('hm'),
												z.literal('bt'),
											]),
											related_table_id: z.string(),
											related_base_id: z.string().optional(),
											enable_conditions: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LinkToAnotherRecord').optional(),
									options: z
										.object({
											relation_type: z.union([
												z.literal('om'),
												z.literal('mo'),
												z.literal('mm'),
												z.literal('oo'),
												z.literal('hm'),
												z.literal('bt'),
											]),
											related_table_id: z.string(),
											related_base_id: z.string().optional(),
											enable_conditions: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Rollup').optional(),
									options: z
										.object({
											related_field_id: z.string(),
											related_table_rollup_field_id: z.string(),
											rollup_function: z.union([
												z.literal('count'),
												z.literal('countAll'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('sum'),
												z.literal('countDistinct'),
												z.literal('sumDistinct'),
												z.literal('avgDistinct'),
												z.literal('formula'),
											]),
											formula: z.string().optional(),
											error: z.string().optional(),
											precision: z.number().min(0).max(8).optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta:
												/* NocoDB documents these values as user-defined JSON keys. */ z
													.record(z.string(), NocoDBJsonSchema)
													.optional(),
											enable_conditions: z.boolean().optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Button').optional(),
									options: z
										.union([
											z
												.object({
													type: z.literal('formula'),
													formula: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('webhook'),
													webhook_id: z.string(),
													button_hook_id: z.string().optional(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('ai'),
													prompt: z.string(),
													integration_id: z.string(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
													output_column_ids: z.string().optional(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('script'),
													script_id: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('url'),
													formula: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Attachment').optional(),
									options: z
										.object({
											max_number_of_attachments: z
												.number()
												.int()
												.min(1)
												.optional(),
											max_attachment_size: z.number().int().min(1).optional(),
											supported_attachment_mime_types: z
												.array(z.string())
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('QrCode').optional(),
									options: z
										.object({ qr_value_field_id: z.string().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('CreatedTime'),
											z.literal('LastModifiedTime'),
										])
										.optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('CreatedBy').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LastModifiedBy').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('Geometry'),
											z.literal('Year'),
											z.literal('AutoNumber'),
										])
										.optional(),
								})
								.passthrough(),
						]),
					),
				),
				views: z.array(
					z
						.object({
							id: z.string().optional(),
							title: z.string().optional(),
							view_type: z
								.union([
									z.literal('grid'),
									z.literal('gallery'),
									z.literal('kanban'),
									z.literal('calendar'),
									z.literal('form'),
									z.literal('map'),
									z.literal('timeline'),
									z.literal('gantt'),
								])
								.optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	tableUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}/tables/{tableId}',
		operationId: 'table-update',
		description: 'Update table',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ tableId: z.string(), baseId: z.string() }).strict(),
				body: z.union([
					z
						.object({
							title: z.string(),
							description: z.string().nullable().optional(),
							display_field_id: z.string().optional(),
							meta: z
								.object({ icon: z.string().optional() })
								.strict()
								.optional(),
						})
						.strict(),
					z
						.object({
							title: z.string().optional(),
							description: z.string().nullable(),
							display_field_id: z.string().optional(),
							meta: z
								.object({ icon: z.string().optional() })
								.strict()
								.optional(),
						})
						.strict(),
					z
						.object({
							title: z.string().optional(),
							description: z.string().nullable().optional(),
							display_field_id: z.string(),
							meta: z
								.object({ icon: z.string().optional() })
								.strict()
								.optional(),
						})
						.strict(),
					z
						.object({
							title: z.string().optional(),
							description: z.string().nullable().optional(),
							display_field_id: z.string().optional(),
							meta: z.object({ icon: z.string().optional() }).strict(),
						})
						.strict(),
				]),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				source_id: z.string().optional(),
				base_id: z.string(),
				title: z.string(),
				description: z.string().optional(),
				display_field_id: z.string(),
				workspace_id: z.string(),
				fields: z.array(
					z.intersection(
						z
							.object({
								id: z.string().optional(),
								title: z.string().optional(),
								type: z
									.union([
										z.literal('SingleLineText'),
										z.literal('LongText'),
										z.literal('PhoneNumber'),
										z.literal('URL'),
										z.literal('Email'),
										z.literal('Number'),
										z.literal('Decimal'),
										z.literal('Currency'),
										z.literal('Percent'),
										z.literal('Duration'),
										z.literal('Date'),
										z.literal('DateTime'),
										z.literal('Time'),
										z.literal('SingleSelect'),
										z.literal('MultiSelect'),
										z.literal('Rating'),
										z.literal('Checkbox'),
										z.literal('Attachment'),
										z.literal('Geometry'),
										z.literal('Links'),
										z.literal('Lookup'),
										z.literal('Rollup'),
										z.literal('Button'),
										z.literal('Formula'),
										z.literal('Barcode'),
										z.literal('Year'),
										z.literal('QrCode'),
										z.literal('CreatedTime'),
										z.literal('LastModifiedTime'),
										z.literal('CreatedBy'),
										z.literal('LastModifiedBy'),
										z.literal('LinkToAnotherRecord'),
										z.literal('User'),
										z.literal('JSON'),
										z.literal('AutoNumber'),
									])
									.optional(),
								description: z.string().nullable().optional(),
								default_value: z
									.union([z.string(), z.boolean(), z.number()])
									.optional(),
								unique: z.boolean().optional(),
							})
							.passthrough(),
						z.union([
							z
								.object({ type: z.literal('SingleLineText').optional() })
								.passthrough(),
							z
								.object({
									type: z.literal('LongText').optional(),
									options: z
										.object({
											rich_text: z.boolean().optional(),
											generate_text_using_ai: z.boolean().optional(),
											smart_mode: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('PhoneNumber'),
											z.literal('URL'),
											z.literal('Email'),
										])
										.optional(),
									options: z
										.object({ validate: z.boolean().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([z.literal('Number'), z.literal('Decimal')])
										.optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z.object({ type: z.literal('JSON').optional() }).passthrough(),
							z
								.object({
									type: z.literal('Currency').optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											currency_locale: z.string().optional(),
											precision: z.number().min(0).max(8).optional(),
											currency_code: z
												.union([
													z.literal('AED'),
													z.literal('AFN'),
													z.literal('ALL'),
													z.literal('AMD'),
													z.literal('ANG'),
													z.literal('AOA'),
													z.literal('ARS'),
													z.literal('AUD'),
													z.literal('AWG'),
													z.literal('AZN'),
													z.literal('BAM'),
													z.literal('BBD'),
													z.literal('BDT'),
													z.literal('BGN'),
													z.literal('BHD'),
													z.literal('BIF'),
													z.literal('BMD'),
													z.literal('BND'),
													z.literal('BOB'),
													z.literal('BOV'),
													z.literal('BRL'),
													z.literal('BSD'),
													z.literal('BTN'),
													z.literal('BWP'),
													z.literal('BYN'),
													z.literal('BYR'),
													z.literal('BZD'),
													z.literal('CAD'),
													z.literal('CDF'),
													z.literal('CHE'),
													z.literal('CHF'),
													z.literal('CHW'),
													z.literal('CLF'),
													z.literal('CLP'),
													z.literal('CNY'),
													z.literal('COP'),
													z.literal('COU'),
													z.literal('CRC'),
													z.literal('CUC'),
													z.literal('CUP'),
													z.literal('CVE'),
													z.literal('CYP'),
													z.literal('CZK'),
													z.literal('DJF'),
													z.literal('DKK'),
													z.literal('DOP'),
													z.literal('DZD'),
													z.literal('EEK'),
													z.literal('EGP'),
													z.literal('ERN'),
													z.literal('ETB'),
													z.literal('EUR'),
													z.literal('FJD'),
													z.literal('FKP'),
													z.literal('GBP'),
													z.literal('GEL'),
													z.literal('GHC'),
													z.literal('GHS'),
													z.literal('GIP'),
													z.literal('GMD'),
													z.literal('GNF'),
													z.literal('GTQ'),
													z.literal('GYD'),
													z.literal('HKD'),
													z.literal('HNL'),
													z.literal('HRK'),
													z.literal('HTG'),
													z.literal('HUF'),
													z.literal('IDR'),
													z.literal('ILS'),
													z.literal('INR'),
													z.literal('IQD'),
													z.literal('IRR'),
													z.literal('ISK'),
													z.literal('JMD'),
													z.literal('JOD'),
													z.literal('JPY'),
													z.literal('KES'),
													z.literal('KGS'),
													z.literal('KHR'),
													z.literal('KMF'),
													z.literal('KPW'),
													z.literal('KRW'),
													z.literal('KWD'),
													z.literal('KYD'),
													z.literal('KZT'),
													z.literal('LAK'),
													z.literal('LBP'),
													z.literal('LKR'),
													z.literal('LRD'),
													z.literal('LSL'),
													z.literal('LTL'),
													z.literal('LVL'),
													z.literal('LYD'),
													z.literal('MAD'),
													z.literal('MDL'),
													z.literal('MGA'),
													z.literal('MKD'),
													z.literal('MMK'),
													z.literal('MNT'),
													z.literal('MOP'),
													z.literal('MRO'),
													z.literal('MRU'),
													z.literal('MTL'),
													z.literal('MUR'),
													z.literal('MVR'),
													z.literal('MWK'),
													z.literal('MXN'),
													z.literal('MXV'),
													z.literal('MYR'),
													z.literal('MZN'),
													z.literal('NAD'),
													z.literal('NGN'),
													z.literal('NIO'),
													z.literal('NOK'),
													z.literal('NPR'),
													z.literal('NZD'),
													z.literal('OMR'),
													z.literal('PAB'),
													z.literal('PEN'),
													z.literal('PGK'),
													z.literal('PHP'),
													z.literal('PKR'),
													z.literal('PLN'),
													z.literal('PYG'),
													z.literal('QAR'),
													z.literal('ROL'),
													z.literal('RON'),
													z.literal('RSD'),
													z.literal('RUB'),
													z.literal('RWF'),
													z.literal('SAR'),
													z.literal('SBD'),
													z.literal('SCR'),
													z.literal('SDD'),
													z.literal('SDG'),
													z.literal('SEK'),
													z.literal('SGD'),
													z.literal('SHP'),
													z.literal('SIT'),
													z.literal('SKK'),
													z.literal('SLE'),
													z.literal('SLL'),
													z.literal('SOS'),
													z.literal('SRD'),
													z.literal('SSP'),
													z.literal('STD'),
													z.literal('STN'),
													z.literal('SVC'),
													z.literal('SYP'),
													z.literal('SZL'),
													z.literal('THB'),
													z.literal('TJS'),
													z.literal('TMM'),
													z.literal('TMT'),
													z.literal('TND'),
													z.literal('TOP'),
													z.literal('TRY'),
													z.literal('TTD'),
													z.literal('TWD'),
													z.literal('TZS'),
													z.literal('UAH'),
													z.literal('UGX'),
													z.literal('USD'),
													z.literal('USN'),
													z.literal('USS'),
													z.literal('UYI'),
													z.literal('UYU'),
													z.literal('UYW'),
													z.literal('UZS'),
													z.literal('VEB'),
													z.literal('VED'),
													z.literal('VES'),
													z.literal('VND'),
													z.literal('VUV'),
													z.literal('WST'),
													z.literal('XAF'),
													z.literal('XAG'),
													z.literal('XAU'),
													z.literal('XBA'),
													z.literal('XBB'),
													z.literal('XBC'),
													z.literal('XBD'),
													z.literal('XCD'),
													z.literal('XDR'),
													z.literal('XFO'),
													z.literal('XFU'),
													z.literal('XOF'),
													z.literal('XPD'),
													z.literal('XPF'),
													z.literal('XPT'),
													z.literal('XSU'),
													z.literal('XTS'),
													z.literal('XUA'),
													z.literal('XXX'),
													z.literal('YER'),
													z.literal('ZAR'),
													z.literal('ZMK'),
													z.literal('ZMW'),
													z.literal('ZWD'),
													z.literal('ZWG'),
													z.literal('ZWL'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Percent').optional(),
									options: z
										.object({
											show_as_progress: z.boolean().optional(),
											shape: z
												.union([z.literal('bar'), z.literal('circle')])
												.optional(),
											precision: z.number().min(0).max(8).optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Duration').optional(),
									options: z
										.object({
											duration_format: z
												.union([
													z.literal('h:mm'),
													z.literal('h:mm:ss'),
													z.literal('h:mm:ss.s'),
													z.literal('h:mm:ss.ss'),
													z.literal('h:mm:ss.sss'),
													z.literal('d h'),
													z.literal('d h:mm'),
													z.literal('d h:mm:ss'),
													z.literal('d h m'),
													z.literal('d h m s'),
													z.literal('h:mm:ss.S'),
													z.literal('h:mm:ss.SS'),
													z.literal('h:mm:ss.SSS'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('Date'),
											z.literal('DateTime'),
											z.literal('Time'),
										])
										.optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('SingleSelect'),
											z.literal('MultiSelect'),
										])
										.optional(),
									options: z
										.object({
											choices: z
												.array(
													z
														.object({
															id: z.string().optional(),
															title: z.string(),
															color: z.string().optional(),
														})
														.passthrough(),
												)
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Rating').optional(),
									options: z
										.object({
											icon: z
												.union([
													z.literal('star'),
													z.literal('heart'),
													z.literal('circle-filled'),
													z.literal('thumbs-up'),
													z.literal('flag'),
												])
												.optional(),
											max_value: z.number().int().min(1).max(10).optional(),
											color: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Checkbox').optional(),
									options: z
										.object({
											icon: z
												.union([
													z.literal('square'),
													z.literal('circle-check'),
													z.literal('circle-filled'),
													z.literal('star'),
													z.literal('heart'),
													z.literal('thumbs-up'),
													z.literal('flag'),
												])
												.optional(),
											color: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Barcode').optional(),
									options: z
										.object({
											barcode_format: z.string().optional(),
											barcode_value_field_id: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Formula').optional(),
									options: z
										.object({
											formula: z.string().optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta:
												/* NocoDB documents these values as user-defined JSON keys. */ z
													.record(z.string(), NocoDBJsonSchema)
													.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('User').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Lookup').optional(),
									options: z
										.object({
											related_field_id: z.string(),
											related_table_lookup_field_id: z.string(),
											error: z.string().optional(),
											enable_conditions: z.boolean().optional(),
											lookup_limit: z
												.number()
												.int()
												.min(0)
												.nullable()
												.optional(),
											lookup_limit_type: z
												.union([z.literal('first'), z.literal('last')])
												.optional(),
											use_recursive_evaluation: z.boolean().optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta:
												/* NocoDB documents these values as user-defined JSON keys. */ z
													.record(z.string(), NocoDBJsonSchema)
													.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Links').optional(),
									options: z
										.object({
											relation_type: z.union([
												z.literal('om'),
												z.literal('mo'),
												z.literal('mm'),
												z.literal('oo'),
												z.literal('hm'),
												z.literal('bt'),
											]),
											related_table_id: z.string(),
											related_base_id: z.string().optional(),
											enable_conditions: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LinkToAnotherRecord').optional(),
									options: z
										.object({
											relation_type: z.union([
												z.literal('om'),
												z.literal('mo'),
												z.literal('mm'),
												z.literal('oo'),
												z.literal('hm'),
												z.literal('bt'),
											]),
											related_table_id: z.string(),
											related_base_id: z.string().optional(),
											enable_conditions: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Rollup').optional(),
									options: z
										.object({
											related_field_id: z.string(),
											related_table_rollup_field_id: z.string(),
											rollup_function: z.union([
												z.literal('count'),
												z.literal('countAll'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('sum'),
												z.literal('countDistinct'),
												z.literal('sumDistinct'),
												z.literal('avgDistinct'),
												z.literal('formula'),
											]),
											formula: z.string().optional(),
											error: z.string().optional(),
											precision: z.number().min(0).max(8).optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta:
												/* NocoDB documents these values as user-defined JSON keys. */ z
													.record(z.string(), NocoDBJsonSchema)
													.optional(),
											enable_conditions: z.boolean().optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Button').optional(),
									options: z
										.union([
											z
												.object({
													type: z.literal('formula'),
													formula: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('webhook'),
													webhook_id: z.string(),
													button_hook_id: z.string().optional(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('ai'),
													prompt: z.string(),
													integration_id: z.string(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
													output_column_ids: z.string().optional(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('script'),
													script_id: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('url'),
													formula: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Attachment').optional(),
									options: z
										.object({
											max_number_of_attachments: z
												.number()
												.int()
												.min(1)
												.optional(),
											max_attachment_size: z.number().int().min(1).optional(),
											supported_attachment_mime_types: z
												.array(z.string())
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('QrCode').optional(),
									options: z
										.object({ qr_value_field_id: z.string().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('CreatedTime'),
											z.literal('LastModifiedTime'),
										])
										.optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('CreatedBy').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LastModifiedBy').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('Geometry'),
											z.literal('Year'),
											z.literal('AutoNumber'),
										])
										.optional(),
								})
								.passthrough(),
						]),
					),
				),
				views: z.array(
					z
						.object({
							id: z.string().optional(),
							title: z.string().optional(),
							view_type: z
								.union([
									z.literal('grid'),
									z.literal('gallery'),
									z.literal('kanban'),
									z.literal('calendar'),
									z.literal('form'),
									z.literal('map'),
									z.literal('timeline'),
									z.literal('gantt'),
								])
								.optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	tableDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/tables/{tableId}',
		operationId: 'table-delete',
		description: 'Delete table',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), tableId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z.undefined(),
	},
	viewsList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/tables/{tableId}/views',
		operationId: 'views-list',
		description:
			'List views. Note: View APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), tableId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							table_id: z.string().optional(),
							title: z.string(),
							description: z.string().nullable().optional(),
							type: z.union([
								z.literal('grid'),
								z.literal('gallery'),
								z.literal('kanban'),
								z.literal('calendar'),
								z.literal('form'),
								z.literal('map'),
								z.literal('timeline'),
								z.literal('gantt'),
							]),
							lock_type: z.union([
								z.literal('collaborative'),
								z.literal('locked'),
								z.literal('personal'),
							]),
							created_by: z.string(),
							owned_by: z.string().optional(),
							created_at: z.string(),
							updated_at: z.string(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	viewCreate: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/tables/{tableId}/views',
		operationId: 'view-create',
		description:
			'Create view. Note: View APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), tableId: z.string() }).strict(),
				body: z.intersection(
					z.intersection(
						z
							.object({
								title: z.string(),
								type: z.union([
									z.literal('grid'),
									z.literal('gallery'),
									z.literal('kanban'),
									z.literal('calendar'),
									z.literal('map'),
									z.literal('form'),
									z.literal('timeline'),
									z.literal('gantt'),
									z.literal('list'),
								]),
								lock_type: z
									.union([
										z.literal('collaborative'),
										z.literal('locked'),
										z.literal('personal'),
									])
									.optional(),
								description: z.string().optional(),
							})
							.passthrough(),
						z.union([
							z
								.object({
									type: z.literal('grid').optional(),
									options: z
										.object({
											groups: z
												.array(
													z
														.object({
															field_id: z.string(),
															direction: z
																.union([z.literal('asc'), z.literal('desc')])
																.optional(),
														})
														.strict(),
												)
												.max(5)
												.optional(),
											row_height: z
												.union([
													z.literal('short'),
													z.literal('medium'),
													z.literal('tall'),
													z.literal('extra'),
												])
												.optional(),
										})
										.strict()
										.optional(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('gallery').optional(),
									options: z
										.object({ cover_field_id: z.string().optional() })
										.strict()
										.optional(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('kanban').optional(),
									options: z
										.object({
											stack_by: z
												.object({
													field_id: z.string(),
													stack_order: z.array(z.string()).optional(),
												})
												.strict(),
											cover_field_id: z.string().optional(),
										})
										.strict(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('calendar').optional(),
									options: z
										.object({
											date_ranges: z.array(
												z
													.object({
														start_date_field_id: z.string(),
														end_date_field_id: z.string().optional(),
														label: z.string().max(40).optional(),
													})
													.strict(),
											),
										})
										.strict(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('timeline').optional(),
									options: z.intersection(
										z.intersection(
											z
												.object({
													date_ranges: z
														.array(
															z
																.object({
																	start_date_field_id: z.string(),
																	end_date_field_id: z
																		.string()
																		.nullable()
																		.optional(),
																})
																.strict(),
														)
														.min(1)
														.optional(),
												})
												.strict(),
											/* NocoDB documents these values as user-defined JSON keys. */ z.record(
												z.string(),
												NocoDBJsonSchema,
											),
										),
										z
											.object({ date_ranges: NocoDBJsonSchema.optional() })
											.strict(),
									),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('gantt').optional(),
									options: z.intersection(
										z.intersection(
											z
												.object({
													date_dependency: z
														.union([
															z
																.object({
																	dates: z
																		.object({
																			start_field_id: z.string(),
																			end_field_id: z.string(),
																		})
																		.strict()
																		.optional(),
																	duration_field_id: z
																		.string()
																		.nullable()
																		.optional(),
																	dependency: z
																		.object({
																			linkrow_field_id: z.string(),
																			linkrow_role: z.union([
																				z.literal('predecessors'),
																				z.literal('successors'),
																			]),
																			connection_type: z.union([
																				z.literal('end-to-start'),
																				z.literal('end-to-end'),
																				z.literal('start-to-end'),
																				z.literal('start-to-start'),
																			]),
																			buffer_type: z.union([
																				z.literal('flexible'),
																				z.literal('fixed'),
																				z.literal('none'),
																			]),
																			buffer_days: z.number().int().min(0),
																		})
																		.strict()
																		.optional(),
																	include_weekends: z.boolean().optional(),
																	is_active: z.boolean().optional(),
																})
																.strict(),
															z.null(),
														])
														.optional(),
												})
												.strict(),
											/* NocoDB documents these values as user-defined JSON keys. */ z.record(
												z.string(),
												NocoDBJsonSchema,
											),
										),
										z
											.object({ date_dependency: NocoDBJsonSchema.optional() })
											.strict(),
									),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('map').optional(),
									options: z
										.object({ geo_data_field_id: z.string().optional() })
										.strict()
										.optional(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('form').optional(),
									options: z
										.object({
											form_title: z.string().optional(),
											form_description: z.string().optional(),
											thank_you_message: z.string().optional(),
											form_redirect_after_secs: z.number().int().optional(),
											show_submit_another_button: z.boolean().optional(),
											reset_form_after_submit: z.boolean().optional(),
											save_draft_to_browser: z.boolean().optional(),
											form_hide_banner: z.boolean().optional(),
											form_hide_branding: z.boolean().optional(),
											banner: z
												.union([
													z.string(),
													z
														.object({
															url: z.string().optional(),
															path: z.string().optional(),
															title: z.string().optional(),
															mimetype: z.string().optional(),
															size: z.number().optional(),
															icon: z.string().optional(),
															signedUrl: z.string().optional(),
															signedPath: z.string().optional(),
														})
														.strict(),
													z.null(),
												])
												.optional(),
											logo: z
												.union([
													z.string(),
													z
														.object({
															url: z.string().optional(),
															path: z.string().optional(),
															title: z.string().optional(),
															mimetype: z.string().optional(),
															size: z.number().optional(),
															icon: z.string().optional(),
															signedUrl: z.string().optional(),
															signedPath: z.string().optional(),
														})
														.strict(),
													z.null(),
												])
												.optional(),
											form_background_color: z.string().optional(),
											redirect_url: z.string().optional(),
											submit_button_label: z.string().optional(),
											send_response_email_to: z.string().optional(),
											fields_by_id: z
												.record(
													z.string(),
													z
														.object({
															alias: z.string().optional(),
															description: z.string().optional(),
															required: z.boolean().optional(),
															allow_scanner_input: z.boolean().optional(),
															is_list: z.boolean().optional(),
															is_limit_option: z.boolean().optional(),
															validators: z
																.array(
																	z
																		.object({
																			type: z.union([
																				z.literal('minLength'),
																				z.literal('maxLength'),
																				z.literal('startsWith'),
																				z.literal('endsWith'),
																				z.literal('includes'),
																				z.literal('notIncludes'),
																				z.literal('regex'),
																				z.literal('email'),
																				z.literal('businessEmail'),
																				z.literal('phoneNumber'),
																				z.literal('url'),
																				z.literal('min'),
																				z.literal('max'),
																				z.literal('minDate'),
																				z.literal('maxDate'),
																				z.literal('minTime'),
																				z.literal('maxTime'),
																				z.literal('minYear'),
																				z.literal('maxYear'),
																				z.literal('minSelected'),
																				z.literal('maxSelected'),
																				z.literal('fileTypes'),
																				z.literal('fileSize'),
																				z.literal('fileCount'),
																			]),
																			value: z
																				.union([
																					z.string(),
																					z.number(),
																					z.array(NocoDBJsonSchema),
																				])
																				.nullable()
																				.optional(),
																			message: z.string().optional(),
																			regex: z.string().optional(),
																			unit: z
																				.union([
																					z.literal('KB'),
																					z.literal('MB'),
																				])
																				.optional(),
																		})
																		.strict(),
																)
																.optional(),
														})
														.strict(),
												)
												.optional(),
										})
										.strict()
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('list').optional(),
									options: z
										.object({
											levels: z
												.array(
													z
														.object({
															level: z.number(),
															table_id: z.string(),
															link_field_id: z.string().nullable().optional(),
															filters: z
																.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z
																				.union([
																					z.string(),
																					z.number(),
																					z.boolean(),
																				])
																				.nullable()
																				.optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.strict(),
																	z
																		.object({
																			group_operator: z.union([
																				z.literal('AND'),
																				z.literal('OR'),
																			]),
																			filters: z.array(
																				z.union([
																					z
																						.object({
																							id: z.string().optional(),
																							parent_id: z.string().optional(),
																							field_id: z.string(),
																							operator: z.string(),
																							sub_operator: z
																								.string()
																								.nullable()
																								.optional(),
																							value: z
																								.union([
																									z.string(),
																									z.number(),
																									z.boolean(),
																								])
																								.nullable()
																								.optional(),
																							enabled: z.boolean().optional(),
																							timezone: z
																								.string()
																								.nullable()
																								.optional(),
																						})
																						.strict(),
																					z
																						.object({
																							group_operator: z.union([
																								z.literal('AND'),
																								z.literal('OR'),
																							]),
																							filters: z.array(
																								z.union([
																									z
																										.object({
																											id: z.string().optional(),
																											parent_id: z
																												.string()
																												.optional(),
																											field_id: z.string(),
																											operator: z.string(),
																											sub_operator: z
																												.string()
																												.nullable()
																												.optional(),
																											value: z
																												.union([
																													z.string(),
																													z.number(),
																													z.boolean(),
																												])
																												.nullable()
																												.optional(),
																											enabled: z
																												.boolean()
																												.optional(),
																											timezone: z
																												.string()
																												.nullable()
																												.optional(),
																										})
																										.strict(),
																									z
																										.object({
																											group_operator: z.union([
																												z.literal('AND'),
																												z.literal('OR'),
																											]),
																											filters: z.array(
																												z
																													.object({
																														id: z
																															.string()
																															.optional(),
																														parent_id: z
																															.string()
																															.optional(),
																														field_id:
																															z.string(),
																														operator:
																															z.string(),
																														sub_operator: z
																															.string()
																															.nullable()
																															.optional(),
																														value: z
																															.union([
																																z.string(),
																																z.number(),
																																z.boolean(),
																															])
																															.nullable()
																															.optional(),
																														enabled: z
																															.boolean()
																															.optional(),
																														timezone: z
																															.string()
																															.nullable()
																															.optional(),
																													})
																													.strict(),
																											),
																										})
																										.strict(),
																								]),
																							),
																						})
																						.strict(),
																				]),
																			),
																		})
																		.strict(),
																])
																.optional(),
															sorts: z
																.array(
																	z
																		.object({
																			field_id: z.string(),
																			direction: z
																				.union([
																					z.literal('asc'),
																					z.literal('desc'),
																				])
																				.optional(),
																			order_by: z
																				.union([
																					z.literal('alphabetical'),
																					z.literal('option_order'),
																				])
																				.optional(),
																		})
																		.strict(),
																)
																.optional(),
															fields: z
																.array(
																	z
																		.object({
																			field_id: z.string(),
																			show: z.boolean(),
																			width: z.number().int().optional(),
																			aggregation: z
																				.union([
																					z.literal('sum'),
																					z.literal('min'),
																					z.literal('max'),
																					z.literal('avg'),
																					z.literal('median'),
																					z.literal('std_dev'),
																					z.literal('range'),
																					z.literal('count'),
																					z.literal('count_empty'),
																					z.literal('count_filled'),
																					z.literal('count_unique'),
																					z.literal('percent_empty'),
																					z.literal('percent_filled'),
																					z.literal('percent_unique'),
																					z.literal('none'),
																					z.literal('attachment_size'),
																					z.literal('checked'),
																					z.literal('unchecked'),
																					z.literal('percent_checked'),
																					z.literal('percent_unchecked'),
																					z.literal('earliest_date'),
																					z.literal('latest_date'),
																					z.literal('date_range'),
																					z.literal('month_range'),
																				])
																				.optional(),
																		})
																		.strict(),
																)
																.optional(),
														})
														.strict(),
												)
												.optional(),
											show_empty_parents: z.boolean().optional(),
											row_height: z
												.union([
													z.literal('short'),
													z.literal('medium'),
													z.literal('tall'),
													z.literal('extra'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
						]),
					),
					z
						.object({
							title: NocoDBJsonSchema.optional(),
							type: NocoDBJsonSchema.optional(),
							lock_type: NocoDBJsonSchema.optional(),
							description: NocoDBJsonSchema.optional(),
							options: NocoDBJsonSchema.optional(),
							sorts: NocoDBJsonSchema.optional(),
							filters: NocoDBJsonSchema.optional(),
							fields: NocoDBJsonSchema.optional(),
							row_coloring: NocoDBJsonSchema.optional(),
						})
						.strict(),
				),
			})
			.strict(),
		outputSchema: z.intersection(
			z.intersection(
				z.intersection(
					z
						.object({ id: z.string(), table_id: z.string().optional() })
						.passthrough(),
					z
						.object({
							title: z.string(),
							type: z.union([
								z.literal('grid'),
								z.literal('gallery'),
								z.literal('kanban'),
								z.literal('calendar'),
								z.literal('map'),
								z.literal('form'),
								z.literal('timeline'),
								z.literal('gantt'),
								z.literal('list'),
							]),
							lock_type: z
								.union([
									z.literal('collaborative'),
									z.literal('locked'),
									z.literal('personal'),
								])
								.optional(),
							description: z.string().optional(),
						})
						.passthrough(),
				),
				z
					.object({
						created_by: z.string().optional(),
						owned_by: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.passthrough(),
			),
			z.union([
				z
					.object({
						type: z.literal('grid').optional(),
						options: z
							.object({
								groups: z
									.array(
										z
											.object({
												field_id: z.string(),
												direction: z
													.union([z.literal('asc'), z.literal('desc')])
													.optional(),
											})
											.passthrough(),
									)
									.max(5)
									.optional(),
								row_height: z
									.union([
										z.literal('short'),
										z.literal('medium'),
										z.literal('tall'),
										z.literal('extra'),
									])
									.optional(),
							})
							.passthrough()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('gallery').optional(),
						options: z
							.object({ cover_field_id: z.string().optional() })
							.passthrough()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('kanban').optional(),
						options: z
							.object({
								stack_by: z
									.object({
										field_id: z.string(),
										stack_order: z.array(z.string()).optional(),
									})
									.passthrough(),
								cover_field_id: z.string().optional(),
							})
							.passthrough(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('calendar').optional(),
						options: z
							.object({
								date_ranges: z.array(
									z
										.object({
											start_date_field_id: z.string(),
											end_date_field_id: z.string().optional(),
											label: z.string().max(40).optional(),
										})
										.passthrough(),
								),
							})
							.passthrough(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('timeline').optional(),
						options: z
							.object({
								date_ranges: z
									.array(
										z
											.object({
												start_date_field_id: z.string(),
												end_date_field_id: z.string().nullable().optional(),
											})
											.strict(),
									)
									.min(1)
									.optional(),
							})
							.strict(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('gantt').optional(),
						options: z
							.object({
								date_dependency: z
									.union([
										z
											.object({
												dates: z
													.object({
														start_field_id: z.string(),
														end_field_id: z.string(),
													})
													.strict()
													.optional(),
												duration_field_id: z.string().nullable().optional(),
												dependency: z
													.object({
														linkrow_field_id: z.string(),
														linkrow_role: z.union([
															z.literal('predecessors'),
															z.literal('successors'),
														]),
														connection_type: z.union([
															z.literal('end-to-start'),
															z.literal('end-to-end'),
															z.literal('start-to-end'),
															z.literal('start-to-start'),
														]),
														buffer_type: z.union([
															z.literal('flexible'),
															z.literal('fixed'),
															z.literal('none'),
														]),
														buffer_days: z.number().int().min(0),
													})
													.strict()
													.optional(),
												include_weekends: z.boolean().optional(),
												is_active: z.boolean().optional(),
											})
											.strict(),
										z.null(),
									])
									.optional(),
							})
							.strict()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('map').optional(),
						options: z
							.object({ geo_data_field_id: z.string().optional() })
							.strict()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('list').optional(),
						options: z
							.object({
								levels: z
									.array(
										z
											.object({
												level: z.number(),
												table_id: z.string(),
												link_field_id: z.string().nullable().optional(),
												filters: z
													.union([
														z
															.object({
																id: z.string().optional(),
																parent_id: z.string().optional(),
																field_id: z.string(),
																operator: z.string(),
																sub_operator: z.string().nullable().optional(),
																value: z
																	.union([z.string(), z.number(), z.boolean()])
																	.nullable()
																	.optional(),
																enabled: z.boolean().optional(),
																timezone: z.string().nullable().optional(),
															})
															.passthrough(),
														z
															.object({
																group_operator: z.union([
																	z.literal('AND'),
																	z.literal('OR'),
																]),
																filters: z.array(
																	z.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.passthrough(),
																		z
																			.object({
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.passthrough(),
																						z
																							.object({
																								group_operator: z.union([
																									z.literal('AND'),
																									z.literal('OR'),
																								]),
																								filters: z.array(
																									z
																										.object({
																											id: z.string().optional(),
																											parent_id: z
																												.string()
																												.optional(),
																											field_id: z.string(),
																											operator: z.string(),
																											sub_operator: z
																												.string()
																												.nullable()
																												.optional(),
																											value: z
																												.union([
																													z.string(),
																													z.number(),
																													z.boolean(),
																												])
																												.nullable()
																												.optional(),
																											enabled: z
																												.boolean()
																												.optional(),
																											timezone: z
																												.string()
																												.nullable()
																												.optional(),
																										})
																										.passthrough(),
																								),
																							})
																							.passthrough(),
																					]),
																				),
																			})
																			.passthrough(),
																	]),
																),
															})
															.passthrough(),
													])
													.optional(),
												sorts: z
													.array(
														z
															.object({
																field_id: z.string(),
																direction: z
																	.union([z.literal('asc'), z.literal('desc')])
																	.optional(),
																order_by: z
																	.union([
																		z.literal('alphabetical'),
																		z.literal('option_order'),
																	])
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																show: z.boolean(),
																width: z.number().int().optional(),
																aggregation: z
																	.union([
																		z.literal('sum'),
																		z.literal('min'),
																		z.literal('max'),
																		z.literal('avg'),
																		z.literal('median'),
																		z.literal('std_dev'),
																		z.literal('range'),
																		z.literal('count'),
																		z.literal('count_empty'),
																		z.literal('count_filled'),
																		z.literal('count_unique'),
																		z.literal('percent_empty'),
																		z.literal('percent_filled'),
																		z.literal('percent_unique'),
																		z.literal('none'),
																		z.literal('attachment_size'),
																		z.literal('checked'),
																		z.literal('unchecked'),
																		z.literal('percent_checked'),
																		z.literal('percent_unchecked'),
																		z.literal('earliest_date'),
																		z.literal('latest_date'),
																		z.literal('date_range'),
																		z.literal('month_range'),
																	])
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
											})
											.strict(),
									)
									.optional(),
								show_empty_parents: z.boolean().optional(),
								row_height: z
									.union([
										z.literal('short'),
										z.literal('medium'),
										z.literal('tall'),
										z.literal('extra'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
			]),
		),
	},
	fieldCreate: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/tables/{tableId}/fields',
		operationId: 'field-create',
		description: 'Create field',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ tableId: z.string(), baseId: z.string() }).strict(),
				body: z.intersection(
					z.intersection(
						z.union([
							z
								.object({
									type: z.literal('SingleLineText').optional(),
									options:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LongText').optional(),
									options: z
										.object({
											rich_text: z.boolean().optional(),
											generate_text_using_ai: z.boolean().optional(),
											smart_mode: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('PhoneNumber').optional(),
									options: z
										.object({ validate: z.boolean().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('URL').optional(),
									options: z
										.object({ validate: z.boolean().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Email').optional(),
									options: z
										.object({ validate: z.boolean().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Number').optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Decimal').optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											precision: z.number().min(0).max(8).optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Currency').optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											currency_locale: z.string().optional(),
											precision: z.number().min(0).max(8).optional(),
											currency_code: z
												.union([
													z.literal('AED'),
													z.literal('AFN'),
													z.literal('ALL'),
													z.literal('AMD'),
													z.literal('ANG'),
													z.literal('AOA'),
													z.literal('ARS'),
													z.literal('AUD'),
													z.literal('AWG'),
													z.literal('AZN'),
													z.literal('BAM'),
													z.literal('BBD'),
													z.literal('BDT'),
													z.literal('BGN'),
													z.literal('BHD'),
													z.literal('BIF'),
													z.literal('BMD'),
													z.literal('BND'),
													z.literal('BOB'),
													z.literal('BOV'),
													z.literal('BRL'),
													z.literal('BSD'),
													z.literal('BTN'),
													z.literal('BWP'),
													z.literal('BYN'),
													z.literal('BYR'),
													z.literal('BZD'),
													z.literal('CAD'),
													z.literal('CDF'),
													z.literal('CHE'),
													z.literal('CHF'),
													z.literal('CHW'),
													z.literal('CLF'),
													z.literal('CLP'),
													z.literal('CNY'),
													z.literal('COP'),
													z.literal('COU'),
													z.literal('CRC'),
													z.literal('CUC'),
													z.literal('CUP'),
													z.literal('CVE'),
													z.literal('CYP'),
													z.literal('CZK'),
													z.literal('DJF'),
													z.literal('DKK'),
													z.literal('DOP'),
													z.literal('DZD'),
													z.literal('EEK'),
													z.literal('EGP'),
													z.literal('ERN'),
													z.literal('ETB'),
													z.literal('EUR'),
													z.literal('FJD'),
													z.literal('FKP'),
													z.literal('GBP'),
													z.literal('GEL'),
													z.literal('GHC'),
													z.literal('GHS'),
													z.literal('GIP'),
													z.literal('GMD'),
													z.literal('GNF'),
													z.literal('GTQ'),
													z.literal('GYD'),
													z.literal('HKD'),
													z.literal('HNL'),
													z.literal('HRK'),
													z.literal('HTG'),
													z.literal('HUF'),
													z.literal('IDR'),
													z.literal('ILS'),
													z.literal('INR'),
													z.literal('IQD'),
													z.literal('IRR'),
													z.literal('ISK'),
													z.literal('JMD'),
													z.literal('JOD'),
													z.literal('JPY'),
													z.literal('KES'),
													z.literal('KGS'),
													z.literal('KHR'),
													z.literal('KMF'),
													z.literal('KPW'),
													z.literal('KRW'),
													z.literal('KWD'),
													z.literal('KYD'),
													z.literal('KZT'),
													z.literal('LAK'),
													z.literal('LBP'),
													z.literal('LKR'),
													z.literal('LRD'),
													z.literal('LSL'),
													z.literal('LTL'),
													z.literal('LVL'),
													z.literal('LYD'),
													z.literal('MAD'),
													z.literal('MDL'),
													z.literal('MGA'),
													z.literal('MKD'),
													z.literal('MMK'),
													z.literal('MNT'),
													z.literal('MOP'),
													z.literal('MRO'),
													z.literal('MRU'),
													z.literal('MTL'),
													z.literal('MUR'),
													z.literal('MVR'),
													z.literal('MWK'),
													z.literal('MXN'),
													z.literal('MXV'),
													z.literal('MYR'),
													z.literal('MZN'),
													z.literal('NAD'),
													z.literal('NGN'),
													z.literal('NIO'),
													z.literal('NOK'),
													z.literal('NPR'),
													z.literal('NZD'),
													z.literal('OMR'),
													z.literal('PAB'),
													z.literal('PEN'),
													z.literal('PGK'),
													z.literal('PHP'),
													z.literal('PKR'),
													z.literal('PLN'),
													z.literal('PYG'),
													z.literal('QAR'),
													z.literal('ROL'),
													z.literal('RON'),
													z.literal('RSD'),
													z.literal('RUB'),
													z.literal('RWF'),
													z.literal('SAR'),
													z.literal('SBD'),
													z.literal('SCR'),
													z.literal('SDD'),
													z.literal('SDG'),
													z.literal('SEK'),
													z.literal('SGD'),
													z.literal('SHP'),
													z.literal('SIT'),
													z.literal('SKK'),
													z.literal('SLE'),
													z.literal('SLL'),
													z.literal('SOS'),
													z.literal('SRD'),
													z.literal('SSP'),
													z.literal('STD'),
													z.literal('STN'),
													z.literal('SVC'),
													z.literal('SYP'),
													z.literal('SZL'),
													z.literal('THB'),
													z.literal('TJS'),
													z.literal('TMM'),
													z.literal('TMT'),
													z.literal('TND'),
													z.literal('TOP'),
													z.literal('TRY'),
													z.literal('TTD'),
													z.literal('TWD'),
													z.literal('TZS'),
													z.literal('UAH'),
													z.literal('UGX'),
													z.literal('USD'),
													z.literal('USN'),
													z.literal('USS'),
													z.literal('UYI'),
													z.literal('UYU'),
													z.literal('UYW'),
													z.literal('UZS'),
													z.literal('VEB'),
													z.literal('VED'),
													z.literal('VES'),
													z.literal('VND'),
													z.literal('VUV'),
													z.literal('WST'),
													z.literal('XAF'),
													z.literal('XAG'),
													z.literal('XAU'),
													z.literal('XBA'),
													z.literal('XBB'),
													z.literal('XBC'),
													z.literal('XBD'),
													z.literal('XCD'),
													z.literal('XDR'),
													z.literal('XFO'),
													z.literal('XFU'),
													z.literal('XOF'),
													z.literal('XPD'),
													z.literal('XPF'),
													z.literal('XPT'),
													z.literal('XSU'),
													z.literal('XTS'),
													z.literal('XUA'),
													z.literal('XXX'),
													z.literal('YER'),
													z.literal('ZAR'),
													z.literal('ZMK'),
													z.literal('ZMW'),
													z.literal('ZWD'),
													z.literal('ZWG'),
													z.literal('ZWL'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Percent').optional(),
									options: z
										.object({
											show_as_progress: z.boolean().optional(),
											shape: z
												.union([z.literal('bar'), z.literal('circle')])
												.optional(),
											precision: z.number().min(0).max(8).optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Duration').optional(),
									options: z
										.object({
											duration_format: z
												.union([
													z.literal('h:mm'),
													z.literal('h:mm:ss'),
													z.literal('h:mm:ss.s'),
													z.literal('h:mm:ss.ss'),
													z.literal('h:mm:ss.sss'),
													z.literal('d h'),
													z.literal('d h:mm'),
													z.literal('d h:mm:ss'),
													z.literal('d h m'),
													z.literal('d h m s'),
													z.literal('h:mm:ss.S'),
													z.literal('h:mm:ss.SS'),
													z.literal('h:mm:ss.SSS'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Date').optional(),
									options: z
										.object({ date_format: z.string().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('DateTime').optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Time').optional(),
									options: z
										.object({ '12hr_format': z.boolean().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Year').optional(),
									options:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('SingleSelect').optional(),
									options: z
										.object({
											choices: z
												.array(
													z
														.object({
															id: z.string().optional(),
															title: z.string(),
															color: z.string().optional(),
														})
														.strict(),
												)
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('MultiSelect').optional(),
									options: z
										.object({
											choices: z
												.array(
													z
														.object({
															id: z.string().optional(),
															title: z.string(),
															color: z.string().optional(),
														})
														.strict(),
												)
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Rating').optional(),
									options: z
										.object({
											icon: z
												.union([
													z.literal('star'),
													z.literal('heart'),
													z.literal('circle-filled'),
													z.literal('thumbs-up'),
													z.literal('flag'),
												])
												.optional(),
											max_value: z.number().int().min(1).max(10).optional(),
											color: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Checkbox').optional(),
									options: z
										.object({
											icon: z
												.union([
													z.literal('square'),
													z.literal('circle-check'),
													z.literal('circle-filled'),
													z.literal('star'),
													z.literal('heart'),
													z.literal('thumbs-up'),
													z.literal('flag'),
												])
												.optional(),
											color: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Attachment').optional(),
									options: z
										.object({
											max_number_of_attachments: z
												.number()
												.int()
												.min(1)
												.optional(),
											max_attachment_size: z.number().int().min(1).optional(),
											supported_attachment_mime_types: z
												.array(z.string())
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('JSON').optional(),
									options:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Geometry').optional(),
									options:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Links').optional(),
									options: z
										.object({
											relation_type: z.union([
												z.literal('om'),
												z.literal('mo'),
												z.literal('mm'),
												z.literal('oo'),
												z.literal('hm'),
												z.literal('bt'),
											]),
											related_table_id: z.string(),
											related_base_id: z.string().optional(),
											enable_conditions: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Lookup').optional(),
									options: z
										.object({
											related_field_id: z.string(),
											related_table_lookup_field_id: z.string(),
											error: z.string().optional(),
											enable_conditions: z.boolean().optional(),
											lookup_limit: z
												.number()
												.int()
												.min(0)
												.nullable()
												.optional(),
											lookup_limit_type: z
												.union([z.literal('first'), z.literal('last')])
												.optional(),
											use_recursive_evaluation: z.boolean().optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta: z.object({}).strict().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Rollup').optional(),
									options: z
										.object({
											related_field_id: z.string(),
											related_table_rollup_field_id: z.string(),
											rollup_function: z.union([
												z.literal('count'),
												z.literal('countAll'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('sum'),
												z.literal('countDistinct'),
												z.literal('sumDistinct'),
												z.literal('avgDistinct'),
												z.literal('formula'),
											]),
											formula: z.string().optional(),
											error: z.string().optional(),
											precision: z.number().min(0).max(8).optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta: z.object({}).strict().optional(),
											enable_conditions: z.boolean().optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Button').optional(),
									options: z
										.union([
											z
												.object({
													type: z.literal('formula'),
													formula: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('webhook'),
													webhook_id: z.string(),
													button_hook_id: z.string().optional(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('ai'),
													prompt: z.string(),
													integration_id: z.string(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
													output_column_ids: z.string().optional(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('script'),
													script_id: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('url'),
													formula: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Formula').optional(),
									options: z
										.object({
											formula: z.string().optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta: z.object({}).strict().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Barcode').optional(),
									options: z
										.intersection(
											z
												.object({
													barcode_format: z.string().optional(),
													barcode_value_field_id: z.string().optional(),
												})
												.strict(),
											z
												.object({
													barcode_format: NocoDBJsonSchema.optional(),
													barcode_value_field_id: NocoDBJsonSchema.optional(),
												})
												.strict(),
										)
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('QrCode').optional(),
									options: z
										.object({ qr_value_field_id: z.string().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('CreatedTime').optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LastModifiedTime').optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('CreatedBy').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LastModifiedBy').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LinkToAnotherRecord').optional(),
									options: z
										.object({
											relation_type: z.union([
												z.literal('om'),
												z.literal('mo'),
												z.literal('mm'),
												z.literal('oo'),
												z.literal('hm'),
												z.literal('bt'),
											]),
											related_table_id: z.string(),
											related_base_id: z.string().optional(),
											enable_conditions: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('User').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
						]),
						z.intersection(
							z.intersection(
								z
									.object({
										id: z.string().optional(),
										title: z.string().optional(),
										type: z
											.union([
												z.literal('SingleLineText'),
												z.literal('LongText'),
												z.literal('PhoneNumber'),
												z.literal('URL'),
												z.literal('Email'),
												z.literal('Number'),
												z.literal('Decimal'),
												z.literal('Currency'),
												z.literal('Percent'),
												z.literal('Duration'),
												z.literal('Date'),
												z.literal('DateTime'),
												z.literal('Time'),
												z.literal('SingleSelect'),
												z.literal('MultiSelect'),
												z.literal('Rating'),
												z.literal('Checkbox'),
												z.literal('Attachment'),
												z.literal('Geometry'),
												z.literal('Links'),
												z.literal('Lookup'),
												z.literal('Rollup'),
												z.literal('Button'),
												z.literal('Formula'),
												z.literal('Barcode'),
												z.literal('Year'),
												z.literal('QrCode'),
												z.literal('CreatedTime'),
												z.literal('LastModifiedTime'),
												z.literal('CreatedBy'),
												z.literal('LastModifiedBy'),
												z.literal('LinkToAnotherRecord'),
												z.literal('User'),
												z.literal('JSON'),
												z.literal('AutoNumber'),
											])
											.optional(),
										description: z.string().nullable().optional(),
										default_value: z
											.union([z.string(), z.boolean(), z.number()])
											.optional(),
										unique: z.boolean().optional(),
									})
									.passthrough(),
								z.object({}).passthrough(),
							),
							z
								.object({
									id: NocoDBJsonSchema.optional(),
									title: NocoDBJsonSchema.optional(),
									type: NocoDBJsonSchema.optional(),
									description: NocoDBJsonSchema.optional(),
									default_value: NocoDBJsonSchema.optional(),
									unique: NocoDBJsonSchema.optional(),
								})
								.strict(),
						),
					),
					z
						.object({
							type: NocoDBJsonSchema.optional(),
							options: NocoDBJsonSchema.optional(),
							id: NocoDBJsonSchema.optional(),
							title: NocoDBJsonSchema.optional(),
							description: NocoDBJsonSchema.optional(),
							default_value: NocoDBJsonSchema.optional(),
							unique: NocoDBJsonSchema.optional(),
						})
						.strict(),
				),
			})
			.strict(),
		outputSchema: z.intersection(
			z.union([
				z
					.object({
						type: z.literal('SingleLineText').optional(),
						options:
							/* NocoDB documents these values as user-defined JSON keys. */ z
								.record(z.string(), NocoDBJsonSchema)
								.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('LongText').optional(),
						options: z
							.object({
								rich_text: z.boolean().optional(),
								generate_text_using_ai: z.boolean().optional(),
								smart_mode: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('PhoneNumber').optional(),
						options: z
							.object({ validate: z.boolean().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('URL').optional(),
						options: z
							.object({ validate: z.boolean().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Email').optional(),
						options: z
							.object({ validate: z.boolean().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Number').optional(),
						options: z
							.object({
								abbreviate: z
									.union([
										z.literal('none'),
										z.literal('auto'),
										z.literal('thousand'),
										z.literal('million'),
										z.literal('billion'),
										z.literal('trillion'),
									])
									.optional(),
								separator: z
									.union([
										z.literal('locale'),
										z.literal('none_period'),
										z.literal('none_comma'),
										z.literal('comma_period'),
										z.literal('period_comma'),
										z.literal('space_period'),
										z.literal('space_comma'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Decimal').optional(),
						options: z
							.object({
								abbreviate: z
									.union([
										z.literal('none'),
										z.literal('auto'),
										z.literal('thousand'),
										z.literal('million'),
										z.literal('billion'),
										z.literal('trillion'),
									])
									.optional(),
								precision: z.number().min(0).max(8).optional(),
								separator: z
									.union([
										z.literal('locale'),
										z.literal('none_period'),
										z.literal('none_comma'),
										z.literal('comma_period'),
										z.literal('period_comma'),
										z.literal('space_period'),
										z.literal('space_comma'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Currency').optional(),
						options: z
							.object({
								abbreviate: z
									.union([
										z.literal('none'),
										z.literal('auto'),
										z.literal('thousand'),
										z.literal('million'),
										z.literal('billion'),
										z.literal('trillion'),
									])
									.optional(),
								currency_locale: z.string().optional(),
								precision: z.number().min(0).max(8).optional(),
								currency_code: z
									.union([
										z.literal('AED'),
										z.literal('AFN'),
										z.literal('ALL'),
										z.literal('AMD'),
										z.literal('ANG'),
										z.literal('AOA'),
										z.literal('ARS'),
										z.literal('AUD'),
										z.literal('AWG'),
										z.literal('AZN'),
										z.literal('BAM'),
										z.literal('BBD'),
										z.literal('BDT'),
										z.literal('BGN'),
										z.literal('BHD'),
										z.literal('BIF'),
										z.literal('BMD'),
										z.literal('BND'),
										z.literal('BOB'),
										z.literal('BOV'),
										z.literal('BRL'),
										z.literal('BSD'),
										z.literal('BTN'),
										z.literal('BWP'),
										z.literal('BYN'),
										z.literal('BYR'),
										z.literal('BZD'),
										z.literal('CAD'),
										z.literal('CDF'),
										z.literal('CHE'),
										z.literal('CHF'),
										z.literal('CHW'),
										z.literal('CLF'),
										z.literal('CLP'),
										z.literal('CNY'),
										z.literal('COP'),
										z.literal('COU'),
										z.literal('CRC'),
										z.literal('CUC'),
										z.literal('CUP'),
										z.literal('CVE'),
										z.literal('CYP'),
										z.literal('CZK'),
										z.literal('DJF'),
										z.literal('DKK'),
										z.literal('DOP'),
										z.literal('DZD'),
										z.literal('EEK'),
										z.literal('EGP'),
										z.literal('ERN'),
										z.literal('ETB'),
										z.literal('EUR'),
										z.literal('FJD'),
										z.literal('FKP'),
										z.literal('GBP'),
										z.literal('GEL'),
										z.literal('GHC'),
										z.literal('GHS'),
										z.literal('GIP'),
										z.literal('GMD'),
										z.literal('GNF'),
										z.literal('GTQ'),
										z.literal('GYD'),
										z.literal('HKD'),
										z.literal('HNL'),
										z.literal('HRK'),
										z.literal('HTG'),
										z.literal('HUF'),
										z.literal('IDR'),
										z.literal('ILS'),
										z.literal('INR'),
										z.literal('IQD'),
										z.literal('IRR'),
										z.literal('ISK'),
										z.literal('JMD'),
										z.literal('JOD'),
										z.literal('JPY'),
										z.literal('KES'),
										z.literal('KGS'),
										z.literal('KHR'),
										z.literal('KMF'),
										z.literal('KPW'),
										z.literal('KRW'),
										z.literal('KWD'),
										z.literal('KYD'),
										z.literal('KZT'),
										z.literal('LAK'),
										z.literal('LBP'),
										z.literal('LKR'),
										z.literal('LRD'),
										z.literal('LSL'),
										z.literal('LTL'),
										z.literal('LVL'),
										z.literal('LYD'),
										z.literal('MAD'),
										z.literal('MDL'),
										z.literal('MGA'),
										z.literal('MKD'),
										z.literal('MMK'),
										z.literal('MNT'),
										z.literal('MOP'),
										z.literal('MRO'),
										z.literal('MRU'),
										z.literal('MTL'),
										z.literal('MUR'),
										z.literal('MVR'),
										z.literal('MWK'),
										z.literal('MXN'),
										z.literal('MXV'),
										z.literal('MYR'),
										z.literal('MZN'),
										z.literal('NAD'),
										z.literal('NGN'),
										z.literal('NIO'),
										z.literal('NOK'),
										z.literal('NPR'),
										z.literal('NZD'),
										z.literal('OMR'),
										z.literal('PAB'),
										z.literal('PEN'),
										z.literal('PGK'),
										z.literal('PHP'),
										z.literal('PKR'),
										z.literal('PLN'),
										z.literal('PYG'),
										z.literal('QAR'),
										z.literal('ROL'),
										z.literal('RON'),
										z.literal('RSD'),
										z.literal('RUB'),
										z.literal('RWF'),
										z.literal('SAR'),
										z.literal('SBD'),
										z.literal('SCR'),
										z.literal('SDD'),
										z.literal('SDG'),
										z.literal('SEK'),
										z.literal('SGD'),
										z.literal('SHP'),
										z.literal('SIT'),
										z.literal('SKK'),
										z.literal('SLE'),
										z.literal('SLL'),
										z.literal('SOS'),
										z.literal('SRD'),
										z.literal('SSP'),
										z.literal('STD'),
										z.literal('STN'),
										z.literal('SVC'),
										z.literal('SYP'),
										z.literal('SZL'),
										z.literal('THB'),
										z.literal('TJS'),
										z.literal('TMM'),
										z.literal('TMT'),
										z.literal('TND'),
										z.literal('TOP'),
										z.literal('TRY'),
										z.literal('TTD'),
										z.literal('TWD'),
										z.literal('TZS'),
										z.literal('UAH'),
										z.literal('UGX'),
										z.literal('USD'),
										z.literal('USN'),
										z.literal('USS'),
										z.literal('UYI'),
										z.literal('UYU'),
										z.literal('UYW'),
										z.literal('UZS'),
										z.literal('VEB'),
										z.literal('VED'),
										z.literal('VES'),
										z.literal('VND'),
										z.literal('VUV'),
										z.literal('WST'),
										z.literal('XAF'),
										z.literal('XAG'),
										z.literal('XAU'),
										z.literal('XBA'),
										z.literal('XBB'),
										z.literal('XBC'),
										z.literal('XBD'),
										z.literal('XCD'),
										z.literal('XDR'),
										z.literal('XFO'),
										z.literal('XFU'),
										z.literal('XOF'),
										z.literal('XPD'),
										z.literal('XPF'),
										z.literal('XPT'),
										z.literal('XSU'),
										z.literal('XTS'),
										z.literal('XUA'),
										z.literal('XXX'),
										z.literal('YER'),
										z.literal('ZAR'),
										z.literal('ZMK'),
										z.literal('ZMW'),
										z.literal('ZWD'),
										z.literal('ZWG'),
										z.literal('ZWL'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Percent').optional(),
						options: z
							.object({
								show_as_progress: z.boolean().optional(),
								shape: z
									.union([z.literal('bar'), z.literal('circle')])
									.optional(),
								precision: z.number().min(0).max(8).optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Duration').optional(),
						options: z
							.object({
								duration_format: z
									.union([
										z.literal('h:mm'),
										z.literal('h:mm:ss'),
										z.literal('h:mm:ss.s'),
										z.literal('h:mm:ss.ss'),
										z.literal('h:mm:ss.sss'),
										z.literal('d h'),
										z.literal('d h:mm'),
										z.literal('d h:mm:ss'),
										z.literal('d h m'),
										z.literal('d h m s'),
										z.literal('h:mm:ss.S'),
										z.literal('h:mm:ss.SS'),
										z.literal('h:mm:ss.SSS'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Date').optional(),
						options: z
							.object({ date_format: z.string().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('DateTime').optional(),
						options: z
							.object({
								date_format: z.string().optional(),
								time_format: z.string().optional(),
								'12hr_format': z.boolean().optional(),
								display_timezone: z.boolean().optional(),
								timezone: z.string().optional(),
								use_same_timezone_for_all: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Time').optional(),
						options: z
							.object({ '12hr_format': z.boolean().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Year').optional(),
						options:
							/* NocoDB documents these values as user-defined JSON keys. */ z
								.record(z.string(), NocoDBJsonSchema)
								.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('SingleSelect').optional(),
						options: z
							.object({
								choices: z
									.array(
										z
											.object({
												id: z.string().optional(),
												title: z.string(),
												color: z.string().optional(),
											})
											.passthrough(),
									)
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('MultiSelect').optional(),
						options: z
							.object({
								choices: z
									.array(
										z
											.object({
												id: z.string().optional(),
												title: z.string(),
												color: z.string().optional(),
											})
											.passthrough(),
									)
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Rating').optional(),
						options: z
							.object({
								icon: z
									.union([
										z.literal('star'),
										z.literal('heart'),
										z.literal('circle-filled'),
										z.literal('thumbs-up'),
										z.literal('flag'),
									])
									.optional(),
								max_value: z.number().int().min(1).max(10).optional(),
								color: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Checkbox').optional(),
						options: z
							.object({
								icon: z
									.union([
										z.literal('square'),
										z.literal('circle-check'),
										z.literal('circle-filled'),
										z.literal('star'),
										z.literal('heart'),
										z.literal('thumbs-up'),
										z.literal('flag'),
									])
									.optional(),
								color: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Attachment').optional(),
						options: z
							.object({
								max_number_of_attachments: z.number().int().min(1).optional(),
								max_attachment_size: z.number().int().min(1).optional(),
								supported_attachment_mime_types: z.array(z.string()).optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('JSON').optional(),
						options:
							/* NocoDB documents these values as user-defined JSON keys. */ z
								.record(z.string(), NocoDBJsonSchema)
								.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Geometry').optional(),
						options:
							/* NocoDB documents these values as user-defined JSON keys. */ z
								.record(z.string(), NocoDBJsonSchema)
								.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Links').optional(),
						options: z
							.object({
								relation_type: z.union([
									z.literal('om'),
									z.literal('mo'),
									z.literal('mm'),
									z.literal('oo'),
									z.literal('hm'),
									z.literal('bt'),
								]),
								related_table_id: z.string(),
								related_base_id: z.string().optional(),
								enable_conditions: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Lookup').optional(),
						options: z
							.object({
								related_field_id: z.string(),
								related_table_lookup_field_id: z.string(),
								error: z.string().optional(),
								enable_conditions: z.boolean().optional(),
								lookup_limit: z.number().int().min(0).nullable().optional(),
								lookup_limit_type: z
									.union([z.literal('first'), z.literal('last')])
									.optional(),
								use_recursive_evaluation: z.boolean().optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Rollup').optional(),
						options: z
							.object({
								related_field_id: z.string(),
								related_table_rollup_field_id: z.string(),
								rollup_function: z.union([
									z.literal('count'),
									z.literal('countAll'),
									z.literal('min'),
									z.literal('max'),
									z.literal('avg'),
									z.literal('sum'),
									z.literal('countDistinct'),
									z.literal('sumDistinct'),
									z.literal('avgDistinct'),
									z.literal('formula'),
								]),
								formula: z.string().optional(),
								error: z.string().optional(),
								precision: z.number().min(0).max(8).optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
								enable_conditions: z.boolean().optional(),
								separator: z
									.union([
										z.literal('locale'),
										z.literal('none_period'),
										z.literal('none_comma'),
										z.literal('comma_period'),
										z.literal('period_comma'),
										z.literal('space_period'),
										z.literal('space_comma'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Button').optional(),
						options: z
							.union([
								z
									.object({
										type: z.literal('formula'),
										formula: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('webhook'),
										webhook_id: z.string(),
										button_hook_id: z.string().optional(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('ai'),
										prompt: z.string(),
										integration_id: z.string(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
										output_column_ids: z.string().optional(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('script'),
										script_id: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('url'),
										formula: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Formula').optional(),
						options: z
							.object({
								formula: z.string().optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Barcode').optional(),
						options: z
							.object({
								barcode_format: z.string().optional(),
								barcode_value_field_id: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('QrCode').optional(),
						options: z
							.object({ qr_value_field_id: z.string().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('CreatedTime').optional(),
						options: z
							.object({
								date_format: z.string().optional(),
								time_format: z.string().optional(),
								'12hr_format': z.boolean().optional(),
								display_timezone: z.boolean().optional(),
								timezone: z.string().optional(),
								use_same_timezone_for_all: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('LastModifiedTime').optional(),
						options: z
							.object({
								date_format: z.string().optional(),
								time_format: z.string().optional(),
								'12hr_format': z.boolean().optional(),
								display_timezone: z.boolean().optional(),
								timezone: z.string().optional(),
								use_same_timezone_for_all: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('CreatedBy').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('LastModifiedBy').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('LinkToAnotherRecord').optional(),
						options: z
							.object({
								relation_type: z.union([
									z.literal('om'),
									z.literal('mo'),
									z.literal('mm'),
									z.literal('oo'),
									z.literal('hm'),
									z.literal('bt'),
								]),
								related_table_id: z.string(),
								related_base_id: z.string().optional(),
								enable_conditions: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('User').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
			]),
			z.intersection(
				z
					.object({
						id: z.string().optional(),
						title: z.string().optional(),
						type: z
							.union([
								z.literal('SingleLineText'),
								z.literal('LongText'),
								z.literal('PhoneNumber'),
								z.literal('URL'),
								z.literal('Email'),
								z.literal('Number'),
								z.literal('Decimal'),
								z.literal('Currency'),
								z.literal('Percent'),
								z.literal('Duration'),
								z.literal('Date'),
								z.literal('DateTime'),
								z.literal('Time'),
								z.literal('SingleSelect'),
								z.literal('MultiSelect'),
								z.literal('Rating'),
								z.literal('Checkbox'),
								z.literal('Attachment'),
								z.literal('Geometry'),
								z.literal('Links'),
								z.literal('Lookup'),
								z.literal('Rollup'),
								z.literal('Button'),
								z.literal('Formula'),
								z.literal('Barcode'),
								z.literal('Year'),
								z.literal('QrCode'),
								z.literal('CreatedTime'),
								z.literal('LastModifiedTime'),
								z.literal('CreatedBy'),
								z.literal('LastModifiedBy'),
								z.literal('LinkToAnotherRecord'),
								z.literal('User'),
								z.literal('JSON'),
								z.literal('AutoNumber'),
							])
							.optional(),
						description: z.string().nullable().optional(),
						default_value: z
							.union([z.string(), z.boolean(), z.number()])
							.optional(),
						unique: z.boolean().optional(),
					})
					.passthrough(),
				/* NocoDB documents these values as user-defined JSON keys. */ z.record(
					z.string(),
					NocoDBJsonSchema,
				),
			),
		),
	},
	fieldRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/fields/{fieldId}',
		operationId: 'field-read',
		description: 'Get field',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), fieldId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z.intersection(
			z
				.object({
					id: z.string().optional(),
					title: z.string().optional(),
					type: z
						.union([
							z.literal('SingleLineText'),
							z.literal('LongText'),
							z.literal('PhoneNumber'),
							z.literal('URL'),
							z.literal('Email'),
							z.literal('Number'),
							z.literal('Decimal'),
							z.literal('Currency'),
							z.literal('Percent'),
							z.literal('Duration'),
							z.literal('Date'),
							z.literal('DateTime'),
							z.literal('Time'),
							z.literal('SingleSelect'),
							z.literal('MultiSelect'),
							z.literal('Rating'),
							z.literal('Checkbox'),
							z.literal('Attachment'),
							z.literal('Geometry'),
							z.literal('Links'),
							z.literal('Lookup'),
							z.literal('Rollup'),
							z.literal('Button'),
							z.literal('Formula'),
							z.literal('Barcode'),
							z.literal('Year'),
							z.literal('QrCode'),
							z.literal('CreatedTime'),
							z.literal('LastModifiedTime'),
							z.literal('CreatedBy'),
							z.literal('LastModifiedBy'),
							z.literal('LinkToAnotherRecord'),
							z.literal('User'),
							z.literal('JSON'),
							z.literal('AutoNumber'),
						])
						.optional(),
					description: z.string().nullable().optional(),
					default_value: z
						.union([z.string(), z.boolean(), z.number()])
						.optional(),
					unique: z.boolean().optional(),
				})
				.passthrough(),
			z.union([
				z
					.object({ type: z.literal('SingleLineText').optional() })
					.passthrough(),
				z
					.object({
						type: z.literal('LongText').optional(),
						options: z
							.object({
								rich_text: z.boolean().optional(),
								generate_text_using_ai: z.boolean().optional(),
								smart_mode: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([
								z.literal('PhoneNumber'),
								z.literal('URL'),
								z.literal('Email'),
							])
							.optional(),
						options: z
							.object({ validate: z.boolean().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([z.literal('Number'), z.literal('Decimal')])
							.optional(),
						options: z
							.object({
								abbreviate: z
									.union([
										z.literal('none'),
										z.literal('auto'),
										z.literal('thousand'),
										z.literal('million'),
										z.literal('billion'),
										z.literal('trillion'),
									])
									.optional(),
								separator: z
									.union([
										z.literal('locale'),
										z.literal('none_period'),
										z.literal('none_comma'),
										z.literal('comma_period'),
										z.literal('period_comma'),
										z.literal('space_period'),
										z.literal('space_comma'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z.object({ type: z.literal('JSON').optional() }).passthrough(),
				z
					.object({
						type: z.literal('Currency').optional(),
						options: z
							.object({
								abbreviate: z
									.union([
										z.literal('none'),
										z.literal('auto'),
										z.literal('thousand'),
										z.literal('million'),
										z.literal('billion'),
										z.literal('trillion'),
									])
									.optional(),
								currency_locale: z.string().optional(),
								precision: z.number().min(0).max(8).optional(),
								currency_code: z
									.union([
										z.literal('AED'),
										z.literal('AFN'),
										z.literal('ALL'),
										z.literal('AMD'),
										z.literal('ANG'),
										z.literal('AOA'),
										z.literal('ARS'),
										z.literal('AUD'),
										z.literal('AWG'),
										z.literal('AZN'),
										z.literal('BAM'),
										z.literal('BBD'),
										z.literal('BDT'),
										z.literal('BGN'),
										z.literal('BHD'),
										z.literal('BIF'),
										z.literal('BMD'),
										z.literal('BND'),
										z.literal('BOB'),
										z.literal('BOV'),
										z.literal('BRL'),
										z.literal('BSD'),
										z.literal('BTN'),
										z.literal('BWP'),
										z.literal('BYN'),
										z.literal('BYR'),
										z.literal('BZD'),
										z.literal('CAD'),
										z.literal('CDF'),
										z.literal('CHE'),
										z.literal('CHF'),
										z.literal('CHW'),
										z.literal('CLF'),
										z.literal('CLP'),
										z.literal('CNY'),
										z.literal('COP'),
										z.literal('COU'),
										z.literal('CRC'),
										z.literal('CUC'),
										z.literal('CUP'),
										z.literal('CVE'),
										z.literal('CYP'),
										z.literal('CZK'),
										z.literal('DJF'),
										z.literal('DKK'),
										z.literal('DOP'),
										z.literal('DZD'),
										z.literal('EEK'),
										z.literal('EGP'),
										z.literal('ERN'),
										z.literal('ETB'),
										z.literal('EUR'),
										z.literal('FJD'),
										z.literal('FKP'),
										z.literal('GBP'),
										z.literal('GEL'),
										z.literal('GHC'),
										z.literal('GHS'),
										z.literal('GIP'),
										z.literal('GMD'),
										z.literal('GNF'),
										z.literal('GTQ'),
										z.literal('GYD'),
										z.literal('HKD'),
										z.literal('HNL'),
										z.literal('HRK'),
										z.literal('HTG'),
										z.literal('HUF'),
										z.literal('IDR'),
										z.literal('ILS'),
										z.literal('INR'),
										z.literal('IQD'),
										z.literal('IRR'),
										z.literal('ISK'),
										z.literal('JMD'),
										z.literal('JOD'),
										z.literal('JPY'),
										z.literal('KES'),
										z.literal('KGS'),
										z.literal('KHR'),
										z.literal('KMF'),
										z.literal('KPW'),
										z.literal('KRW'),
										z.literal('KWD'),
										z.literal('KYD'),
										z.literal('KZT'),
										z.literal('LAK'),
										z.literal('LBP'),
										z.literal('LKR'),
										z.literal('LRD'),
										z.literal('LSL'),
										z.literal('LTL'),
										z.literal('LVL'),
										z.literal('LYD'),
										z.literal('MAD'),
										z.literal('MDL'),
										z.literal('MGA'),
										z.literal('MKD'),
										z.literal('MMK'),
										z.literal('MNT'),
										z.literal('MOP'),
										z.literal('MRO'),
										z.literal('MRU'),
										z.literal('MTL'),
										z.literal('MUR'),
										z.literal('MVR'),
										z.literal('MWK'),
										z.literal('MXN'),
										z.literal('MXV'),
										z.literal('MYR'),
										z.literal('MZN'),
										z.literal('NAD'),
										z.literal('NGN'),
										z.literal('NIO'),
										z.literal('NOK'),
										z.literal('NPR'),
										z.literal('NZD'),
										z.literal('OMR'),
										z.literal('PAB'),
										z.literal('PEN'),
										z.literal('PGK'),
										z.literal('PHP'),
										z.literal('PKR'),
										z.literal('PLN'),
										z.literal('PYG'),
										z.literal('QAR'),
										z.literal('ROL'),
										z.literal('RON'),
										z.literal('RSD'),
										z.literal('RUB'),
										z.literal('RWF'),
										z.literal('SAR'),
										z.literal('SBD'),
										z.literal('SCR'),
										z.literal('SDD'),
										z.literal('SDG'),
										z.literal('SEK'),
										z.literal('SGD'),
										z.literal('SHP'),
										z.literal('SIT'),
										z.literal('SKK'),
										z.literal('SLE'),
										z.literal('SLL'),
										z.literal('SOS'),
										z.literal('SRD'),
										z.literal('SSP'),
										z.literal('STD'),
										z.literal('STN'),
										z.literal('SVC'),
										z.literal('SYP'),
										z.literal('SZL'),
										z.literal('THB'),
										z.literal('TJS'),
										z.literal('TMM'),
										z.literal('TMT'),
										z.literal('TND'),
										z.literal('TOP'),
										z.literal('TRY'),
										z.literal('TTD'),
										z.literal('TWD'),
										z.literal('TZS'),
										z.literal('UAH'),
										z.literal('UGX'),
										z.literal('USD'),
										z.literal('USN'),
										z.literal('USS'),
										z.literal('UYI'),
										z.literal('UYU'),
										z.literal('UYW'),
										z.literal('UZS'),
										z.literal('VEB'),
										z.literal('VED'),
										z.literal('VES'),
										z.literal('VND'),
										z.literal('VUV'),
										z.literal('WST'),
										z.literal('XAF'),
										z.literal('XAG'),
										z.literal('XAU'),
										z.literal('XBA'),
										z.literal('XBB'),
										z.literal('XBC'),
										z.literal('XBD'),
										z.literal('XCD'),
										z.literal('XDR'),
										z.literal('XFO'),
										z.literal('XFU'),
										z.literal('XOF'),
										z.literal('XPD'),
										z.literal('XPF'),
										z.literal('XPT'),
										z.literal('XSU'),
										z.literal('XTS'),
										z.literal('XUA'),
										z.literal('XXX'),
										z.literal('YER'),
										z.literal('ZAR'),
										z.literal('ZMK'),
										z.literal('ZMW'),
										z.literal('ZWD'),
										z.literal('ZWG'),
										z.literal('ZWL'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Percent').optional(),
						options: z
							.object({
								show_as_progress: z.boolean().optional(),
								shape: z
									.union([z.literal('bar'), z.literal('circle')])
									.optional(),
								precision: z.number().min(0).max(8).optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Duration').optional(),
						options: z
							.object({
								duration_format: z
									.union([
										z.literal('h:mm'),
										z.literal('h:mm:ss'),
										z.literal('h:mm:ss.s'),
										z.literal('h:mm:ss.ss'),
										z.literal('h:mm:ss.sss'),
										z.literal('d h'),
										z.literal('d h:mm'),
										z.literal('d h:mm:ss'),
										z.literal('d h m'),
										z.literal('d h m s'),
										z.literal('h:mm:ss.S'),
										z.literal('h:mm:ss.SS'),
										z.literal('h:mm:ss.SSS'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([
								z.literal('Date'),
								z.literal('DateTime'),
								z.literal('Time'),
							])
							.optional(),
						options: z
							.object({
								date_format: z.string().optional(),
								time_format: z.string().optional(),
								'12hr_format': z.boolean().optional(),
								display_timezone: z.boolean().optional(),
								timezone: z.string().optional(),
								use_same_timezone_for_all: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([z.literal('SingleSelect'), z.literal('MultiSelect')])
							.optional(),
						options: z
							.object({
								choices: z
									.array(
										z
											.object({
												id: z.string().optional(),
												title: z.string(),
												color: z.string().optional(),
											})
											.passthrough(),
									)
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Rating').optional(),
						options: z
							.object({
								icon: z
									.union([
										z.literal('star'),
										z.literal('heart'),
										z.literal('circle-filled'),
										z.literal('thumbs-up'),
										z.literal('flag'),
									])
									.optional(),
								max_value: z.number().int().min(1).max(10).optional(),
								color: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Checkbox').optional(),
						options: z
							.object({
								icon: z
									.union([
										z.literal('square'),
										z.literal('circle-check'),
										z.literal('circle-filled'),
										z.literal('star'),
										z.literal('heart'),
										z.literal('thumbs-up'),
										z.literal('flag'),
									])
									.optional(),
								color: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Barcode').optional(),
						options: z
							.object({
								barcode_format: z.string().optional(),
								barcode_value_field_id: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Formula').optional(),
						options: z
							.object({
								formula: z.string().optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('User').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Lookup').optional(),
						options: z
							.object({
								related_field_id: z.string(),
								related_table_lookup_field_id: z.string(),
								error: z.string().optional(),
								enable_conditions: z.boolean().optional(),
								lookup_limit: z.number().int().min(0).nullable().optional(),
								lookup_limit_type: z
									.union([z.literal('first'), z.literal('last')])
									.optional(),
								use_recursive_evaluation: z.boolean().optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Links').optional(),
						options: z
							.object({
								relation_type: z.union([
									z.literal('om'),
									z.literal('mo'),
									z.literal('mm'),
									z.literal('oo'),
									z.literal('hm'),
									z.literal('bt'),
								]),
								related_table_id: z.string(),
								related_base_id: z.string().optional(),
								enable_conditions: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('LinkToAnotherRecord').optional(),
						options: z
							.object({
								relation_type: z.union([
									z.literal('om'),
									z.literal('mo'),
									z.literal('mm'),
									z.literal('oo'),
									z.literal('hm'),
									z.literal('bt'),
								]),
								related_table_id: z.string(),
								related_base_id: z.string().optional(),
								enable_conditions: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Rollup').optional(),
						options: z
							.object({
								related_field_id: z.string(),
								related_table_rollup_field_id: z.string(),
								rollup_function: z.union([
									z.literal('count'),
									z.literal('countAll'),
									z.literal('min'),
									z.literal('max'),
									z.literal('avg'),
									z.literal('sum'),
									z.literal('countDistinct'),
									z.literal('sumDistinct'),
									z.literal('avgDistinct'),
									z.literal('formula'),
								]),
								formula: z.string().optional(),
								error: z.string().optional(),
								precision: z.number().min(0).max(8).optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
								enable_conditions: z.boolean().optional(),
								separator: z
									.union([
										z.literal('locale'),
										z.literal('none_period'),
										z.literal('none_comma'),
										z.literal('comma_period'),
										z.literal('period_comma'),
										z.literal('space_period'),
										z.literal('space_comma'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Button').optional(),
						options: z
							.union([
								z
									.object({
										type: z.literal('formula'),
										formula: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('webhook'),
										webhook_id: z.string(),
										button_hook_id: z.string().optional(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('ai'),
										prompt: z.string(),
										integration_id: z.string(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
										output_column_ids: z.string().optional(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('script'),
										script_id: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('url'),
										formula: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Attachment').optional(),
						options: z
							.object({
								max_number_of_attachments: z.number().int().min(1).optional(),
								max_attachment_size: z.number().int().min(1).optional(),
								supported_attachment_mime_types: z.array(z.string()).optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('QrCode').optional(),
						options: z
							.object({ qr_value_field_id: z.string().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([z.literal('CreatedTime'), z.literal('LastModifiedTime')])
							.optional(),
						options: z
							.object({
								date_format: z.string().optional(),
								time_format: z.string().optional(),
								'12hr_format': z.boolean().optional(),
								display_timezone: z.boolean().optional(),
								timezone: z.string().optional(),
								use_same_timezone_for_all: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('CreatedBy').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('LastModifiedBy').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([
								z.literal('Geometry'),
								z.literal('Year'),
								z.literal('AutoNumber'),
							])
							.optional(),
					})
					.passthrough(),
			]),
		),
	},
	fieldUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}/fields/{fieldId}',
		operationId: 'field-update',
		description: 'Update field',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), fieldId: z.string() }).strict(),
				body: z.intersection(
					z.intersection(
						z
							.object({
								id: z.string().optional(),
								title: z.string().optional(),
								type: z
									.union([
										z.literal('SingleLineText'),
										z.literal('LongText'),
										z.literal('PhoneNumber'),
										z.literal('URL'),
										z.literal('Email'),
										z.literal('Number'),
										z.literal('Decimal'),
										z.literal('Currency'),
										z.literal('Percent'),
										z.literal('Duration'),
										z.literal('Date'),
										z.literal('DateTime'),
										z.literal('Time'),
										z.literal('SingleSelect'),
										z.literal('MultiSelect'),
										z.literal('Rating'),
										z.literal('Checkbox'),
										z.literal('Attachment'),
										z.literal('Geometry'),
										z.literal('Links'),
										z.literal('Lookup'),
										z.literal('Rollup'),
										z.literal('Button'),
										z.literal('Formula'),
										z.literal('Barcode'),
										z.literal('Year'),
										z.literal('QrCode'),
										z.literal('CreatedTime'),
										z.literal('LastModifiedTime'),
										z.literal('CreatedBy'),
										z.literal('LastModifiedBy'),
										z.literal('LinkToAnotherRecord'),
										z.literal('User'),
										z.literal('JSON'),
										z.literal('AutoNumber'),
									])
									.optional(),
								description: z.string().nullable().optional(),
								default_value: z
									.union([z.string(), z.boolean(), z.number()])
									.optional(),
								unique: z.boolean().optional(),
							})
							.passthrough(),
						z.union([
							z
								.object({
									type: z.literal('SingleLineText').optional(),
									options:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LongText').optional(),
									options: z
										.object({
											rich_text: z.boolean().optional(),
											generate_text_using_ai: z.boolean().optional(),
											smart_mode: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('PhoneNumber'),
											z.literal('URL'),
											z.literal('Email'),
										])
										.optional(),
									options: z
										.object({ validate: z.boolean().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([z.literal('Number'), z.literal('Decimal')])
										.optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z.object({ type: z.literal('JSON').optional() }).passthrough(),
							z
								.object({
									type: z.literal('Currency').optional(),
									options: z
										.object({
											abbreviate: z
												.union([
													z.literal('none'),
													z.literal('auto'),
													z.literal('thousand'),
													z.literal('million'),
													z.literal('billion'),
													z.literal('trillion'),
												])
												.optional(),
											currency_locale: z.string().optional(),
											precision: z.number().min(0).max(8).optional(),
											currency_code: z
												.union([
													z.literal('AED'),
													z.literal('AFN'),
													z.literal('ALL'),
													z.literal('AMD'),
													z.literal('ANG'),
													z.literal('AOA'),
													z.literal('ARS'),
													z.literal('AUD'),
													z.literal('AWG'),
													z.literal('AZN'),
													z.literal('BAM'),
													z.literal('BBD'),
													z.literal('BDT'),
													z.literal('BGN'),
													z.literal('BHD'),
													z.literal('BIF'),
													z.literal('BMD'),
													z.literal('BND'),
													z.literal('BOB'),
													z.literal('BOV'),
													z.literal('BRL'),
													z.literal('BSD'),
													z.literal('BTN'),
													z.literal('BWP'),
													z.literal('BYN'),
													z.literal('BYR'),
													z.literal('BZD'),
													z.literal('CAD'),
													z.literal('CDF'),
													z.literal('CHE'),
													z.literal('CHF'),
													z.literal('CHW'),
													z.literal('CLF'),
													z.literal('CLP'),
													z.literal('CNY'),
													z.literal('COP'),
													z.literal('COU'),
													z.literal('CRC'),
													z.literal('CUC'),
													z.literal('CUP'),
													z.literal('CVE'),
													z.literal('CYP'),
													z.literal('CZK'),
													z.literal('DJF'),
													z.literal('DKK'),
													z.literal('DOP'),
													z.literal('DZD'),
													z.literal('EEK'),
													z.literal('EGP'),
													z.literal('ERN'),
													z.literal('ETB'),
													z.literal('EUR'),
													z.literal('FJD'),
													z.literal('FKP'),
													z.literal('GBP'),
													z.literal('GEL'),
													z.literal('GHC'),
													z.literal('GHS'),
													z.literal('GIP'),
													z.literal('GMD'),
													z.literal('GNF'),
													z.literal('GTQ'),
													z.literal('GYD'),
													z.literal('HKD'),
													z.literal('HNL'),
													z.literal('HRK'),
													z.literal('HTG'),
													z.literal('HUF'),
													z.literal('IDR'),
													z.literal('ILS'),
													z.literal('INR'),
													z.literal('IQD'),
													z.literal('IRR'),
													z.literal('ISK'),
													z.literal('JMD'),
													z.literal('JOD'),
													z.literal('JPY'),
													z.literal('KES'),
													z.literal('KGS'),
													z.literal('KHR'),
													z.literal('KMF'),
													z.literal('KPW'),
													z.literal('KRW'),
													z.literal('KWD'),
													z.literal('KYD'),
													z.literal('KZT'),
													z.literal('LAK'),
													z.literal('LBP'),
													z.literal('LKR'),
													z.literal('LRD'),
													z.literal('LSL'),
													z.literal('LTL'),
													z.literal('LVL'),
													z.literal('LYD'),
													z.literal('MAD'),
													z.literal('MDL'),
													z.literal('MGA'),
													z.literal('MKD'),
													z.literal('MMK'),
													z.literal('MNT'),
													z.literal('MOP'),
													z.literal('MRO'),
													z.literal('MRU'),
													z.literal('MTL'),
													z.literal('MUR'),
													z.literal('MVR'),
													z.literal('MWK'),
													z.literal('MXN'),
													z.literal('MXV'),
													z.literal('MYR'),
													z.literal('MZN'),
													z.literal('NAD'),
													z.literal('NGN'),
													z.literal('NIO'),
													z.literal('NOK'),
													z.literal('NPR'),
													z.literal('NZD'),
													z.literal('OMR'),
													z.literal('PAB'),
													z.literal('PEN'),
													z.literal('PGK'),
													z.literal('PHP'),
													z.literal('PKR'),
													z.literal('PLN'),
													z.literal('PYG'),
													z.literal('QAR'),
													z.literal('ROL'),
													z.literal('RON'),
													z.literal('RSD'),
													z.literal('RUB'),
													z.literal('RWF'),
													z.literal('SAR'),
													z.literal('SBD'),
													z.literal('SCR'),
													z.literal('SDD'),
													z.literal('SDG'),
													z.literal('SEK'),
													z.literal('SGD'),
													z.literal('SHP'),
													z.literal('SIT'),
													z.literal('SKK'),
													z.literal('SLE'),
													z.literal('SLL'),
													z.literal('SOS'),
													z.literal('SRD'),
													z.literal('SSP'),
													z.literal('STD'),
													z.literal('STN'),
													z.literal('SVC'),
													z.literal('SYP'),
													z.literal('SZL'),
													z.literal('THB'),
													z.literal('TJS'),
													z.literal('TMM'),
													z.literal('TMT'),
													z.literal('TND'),
													z.literal('TOP'),
													z.literal('TRY'),
													z.literal('TTD'),
													z.literal('TWD'),
													z.literal('TZS'),
													z.literal('UAH'),
													z.literal('UGX'),
													z.literal('USD'),
													z.literal('USN'),
													z.literal('USS'),
													z.literal('UYI'),
													z.literal('UYU'),
													z.literal('UYW'),
													z.literal('UZS'),
													z.literal('VEB'),
													z.literal('VED'),
													z.literal('VES'),
													z.literal('VND'),
													z.literal('VUV'),
													z.literal('WST'),
													z.literal('XAF'),
													z.literal('XAG'),
													z.literal('XAU'),
													z.literal('XBA'),
													z.literal('XBB'),
													z.literal('XBC'),
													z.literal('XBD'),
													z.literal('XCD'),
													z.literal('XDR'),
													z.literal('XFO'),
													z.literal('XFU'),
													z.literal('XOF'),
													z.literal('XPD'),
													z.literal('XPF'),
													z.literal('XPT'),
													z.literal('XSU'),
													z.literal('XTS'),
													z.literal('XUA'),
													z.literal('XXX'),
													z.literal('YER'),
													z.literal('ZAR'),
													z.literal('ZMK'),
													z.literal('ZMW'),
													z.literal('ZWD'),
													z.literal('ZWG'),
													z.literal('ZWL'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Percent').optional(),
									options: z
										.object({
											show_as_progress: z.boolean().optional(),
											shape: z
												.union([z.literal('bar'), z.literal('circle')])
												.optional(),
											precision: z.number().min(0).max(8).optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Duration').optional(),
									options: z
										.object({
											duration_format: z
												.union([
													z.literal('h:mm'),
													z.literal('h:mm:ss'),
													z.literal('h:mm:ss.s'),
													z.literal('h:mm:ss.ss'),
													z.literal('h:mm:ss.sss'),
													z.literal('d h'),
													z.literal('d h:mm'),
													z.literal('d h:mm:ss'),
													z.literal('d h m'),
													z.literal('d h m s'),
													z.literal('h:mm:ss.S'),
													z.literal('h:mm:ss.SS'),
													z.literal('h:mm:ss.SSS'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('Date'),
											z.literal('DateTime'),
											z.literal('Time'),
										])
										.optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('SingleSelect'),
											z.literal('MultiSelect'),
										])
										.optional(),
									options: z
										.object({
											choices: z
												.array(
													z
														.object({
															id: z.string().optional(),
															title: z.string(),
															color: z.string().optional(),
														})
														.strict(),
												)
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Checkbox').optional(),
									options: z
										.object({
											icon: z
												.union([
													z.literal('square'),
													z.literal('circle-check'),
													z.literal('circle-filled'),
													z.literal('star'),
													z.literal('heart'),
													z.literal('thumbs-up'),
													z.literal('flag'),
												])
												.optional(),
											color: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Rating').optional(),
									options: z
										.object({
											icon: z
												.union([
													z.literal('star'),
													z.literal('heart'),
													z.literal('circle-filled'),
													z.literal('thumbs-up'),
													z.literal('flag'),
												])
												.optional(),
											max_value: z.number().int().min(1).max(10).optional(),
											color: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Barcode').optional(),
									options: z
										.object({
											barcode_format: z.string().optional(),
											barcode_value_field_id: z.string().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Formula').optional(),
									options: z
										.object({
											formula: z.string().optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta: z.object({}).strict().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('User').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Lookup').optional(),
									options: z
										.object({
											related_field_id: z.string(),
											related_table_lookup_field_id: z.string(),
											error: z.string().optional(),
											enable_conditions: z.boolean().optional(),
											lookup_limit: z
												.number()
												.int()
												.min(0)
												.nullable()
												.optional(),
											lookup_limit_type: z
												.union([z.literal('first'), z.literal('last')])
												.optional(),
											use_recursive_evaluation: z.boolean().optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta: z.object({}).strict().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Links').optional(),
									options: z
										.object({
											relation_type: z.union([
												z.literal('om'),
												z.literal('mo'),
												z.literal('mm'),
												z.literal('oo'),
												z.literal('hm'),
												z.literal('bt'),
											]),
											related_table_id: z.string(),
											related_base_id: z.string().optional(),
											enable_conditions: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LinkToAnotherRecord').optional(),
									options: z
										.object({
											relation_type: z.union([
												z.literal('om'),
												z.literal('mo'),
												z.literal('mm'),
												z.literal('oo'),
												z.literal('hm'),
												z.literal('bt'),
											]),
											related_table_id: z.string(),
											related_base_id: z.string().optional(),
											enable_conditions: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Rollup').optional(),
									options: z
										.object({
											related_field_id: z.string(),
											related_table_rollup_field_id: z.string(),
											rollup_function: z.union([
												z.literal('count'),
												z.literal('countAll'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('sum'),
												z.literal('countDistinct'),
												z.literal('sumDistinct'),
												z.literal('avgDistinct'),
												z.literal('formula'),
											]),
											formula: z.string().optional(),
											error: z.string().optional(),
											precision: z.number().min(0).max(8).optional(),
											display_type: z.string().nullable().optional(),
											display_column_meta: z.object({}).strict().optional(),
											enable_conditions: z.boolean().optional(),
											separator: z
												.union([
													z.literal('locale'),
													z.literal('none_period'),
													z.literal('none_comma'),
													z.literal('comma_period'),
													z.literal('period_comma'),
													z.literal('space_period'),
													z.literal('space_comma'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Button').optional(),
									options: z
										.union([
											z
												.object({
													type: z.literal('formula'),
													formula: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('webhook'),
													webhook_id: z.string(),
													button_hook_id: z.string().optional(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('ai'),
													prompt: z.string(),
													integration_id: z.string(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
													output_column_ids: z.string().optional(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('script'),
													script_id: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
											z
												.object({
													type: z.literal('url'),
													formula: z.string(),
													label: z.string().optional(),
													icon: z.string().optional(),
													color: z
														.union([
															z.literal('brand'),
															z.literal('red'),
															z.literal('green'),
															z.literal('maroon'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('pink'),
															z.literal('purple'),
															z.literal('yellow'),
															z.literal('gray'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('solid'),
															z.literal('light'),
															z.literal('text'),
														])
														.optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('Attachment').optional(),
									options: z
										.object({
											max_number_of_attachments: z
												.number()
												.int()
												.min(1)
												.optional(),
											max_attachment_size: z.number().int().min(1).optional(),
											supported_attachment_mime_types: z
												.array(z.string())
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('QrCode').optional(),
									options: z
										.object({ qr_value_field_id: z.string().optional() })
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('CreatedTime'),
											z.literal('LastModifiedTime'),
										])
										.optional(),
									options: z
										.object({
											date_format: z.string().optional(),
											time_format: z.string().optional(),
											'12hr_format': z.boolean().optional(),
											display_timezone: z.boolean().optional(),
											timezone: z.string().optional(),
											use_same_timezone_for_all: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('CreatedBy').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('LastModifiedBy').optional(),
									options: z
										.object({
											allow_multiple_users: z.boolean().optional(),
											notify: z.boolean().optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z
										.union([
											z.literal('Geometry'),
											z.literal('Year'),
											z.literal('AutoNumber'),
										])
										.optional(),
								})
								.passthrough(),
						]),
					),
					z
						.object({
							id: NocoDBJsonSchema.optional(),
							title: NocoDBJsonSchema.optional(),
							type: NocoDBJsonSchema.optional(),
							description: NocoDBJsonSchema.optional(),
							default_value: NocoDBJsonSchema.optional(),
							unique: NocoDBJsonSchema.optional(),
							options: NocoDBJsonSchema.optional(),
						})
						.strict(),
				),
			})
			.strict(),
		outputSchema: z.intersection(
			z.intersection(
				z.union([
					z
						.object({
							type: z.literal('SingleLineText').optional(),
							options:
								/* NocoDB documents these values as user-defined JSON keys. */ z
									.record(z.string(), NocoDBJsonSchema)
									.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('LongText').optional(),
							options: z
								.object({
									rich_text: z.boolean().optional(),
									generate_text_using_ai: z.boolean().optional(),
									smart_mode: z.boolean().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('PhoneNumber').optional(),
							options: z
								.object({ validate: z.boolean().optional() })
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('URL').optional(),
							options: z
								.object({ validate: z.boolean().optional() })
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Email').optional(),
							options: z
								.object({ validate: z.boolean().optional() })
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Number').optional(),
							options: z
								.object({
									abbreviate: z
										.union([
											z.literal('none'),
											z.literal('auto'),
											z.literal('thousand'),
											z.literal('million'),
											z.literal('billion'),
											z.literal('trillion'),
										])
										.optional(),
									separator: z
										.union([
											z.literal('locale'),
											z.literal('none_period'),
											z.literal('none_comma'),
											z.literal('comma_period'),
											z.literal('period_comma'),
											z.literal('space_period'),
											z.literal('space_comma'),
										])
										.optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Decimal').optional(),
							options: z
								.object({
									abbreviate: z
										.union([
											z.literal('none'),
											z.literal('auto'),
											z.literal('thousand'),
											z.literal('million'),
											z.literal('billion'),
											z.literal('trillion'),
										])
										.optional(),
									precision: z.number().min(0).max(8).optional(),
									separator: z
										.union([
											z.literal('locale'),
											z.literal('none_period'),
											z.literal('none_comma'),
											z.literal('comma_period'),
											z.literal('period_comma'),
											z.literal('space_period'),
											z.literal('space_comma'),
										])
										.optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Currency').optional(),
							options: z
								.object({
									abbreviate: z
										.union([
											z.literal('none'),
											z.literal('auto'),
											z.literal('thousand'),
											z.literal('million'),
											z.literal('billion'),
											z.literal('trillion'),
										])
										.optional(),
									currency_locale: z.string().optional(),
									precision: z.number().min(0).max(8).optional(),
									currency_code: z
										.union([
											z.literal('AED'),
											z.literal('AFN'),
											z.literal('ALL'),
											z.literal('AMD'),
											z.literal('ANG'),
											z.literal('AOA'),
											z.literal('ARS'),
											z.literal('AUD'),
											z.literal('AWG'),
											z.literal('AZN'),
											z.literal('BAM'),
											z.literal('BBD'),
											z.literal('BDT'),
											z.literal('BGN'),
											z.literal('BHD'),
											z.literal('BIF'),
											z.literal('BMD'),
											z.literal('BND'),
											z.literal('BOB'),
											z.literal('BOV'),
											z.literal('BRL'),
											z.literal('BSD'),
											z.literal('BTN'),
											z.literal('BWP'),
											z.literal('BYN'),
											z.literal('BYR'),
											z.literal('BZD'),
											z.literal('CAD'),
											z.literal('CDF'),
											z.literal('CHE'),
											z.literal('CHF'),
											z.literal('CHW'),
											z.literal('CLF'),
											z.literal('CLP'),
											z.literal('CNY'),
											z.literal('COP'),
											z.literal('COU'),
											z.literal('CRC'),
											z.literal('CUC'),
											z.literal('CUP'),
											z.literal('CVE'),
											z.literal('CYP'),
											z.literal('CZK'),
											z.literal('DJF'),
											z.literal('DKK'),
											z.literal('DOP'),
											z.literal('DZD'),
											z.literal('EEK'),
											z.literal('EGP'),
											z.literal('ERN'),
											z.literal('ETB'),
											z.literal('EUR'),
											z.literal('FJD'),
											z.literal('FKP'),
											z.literal('GBP'),
											z.literal('GEL'),
											z.literal('GHC'),
											z.literal('GHS'),
											z.literal('GIP'),
											z.literal('GMD'),
											z.literal('GNF'),
											z.literal('GTQ'),
											z.literal('GYD'),
											z.literal('HKD'),
											z.literal('HNL'),
											z.literal('HRK'),
											z.literal('HTG'),
											z.literal('HUF'),
											z.literal('IDR'),
											z.literal('ILS'),
											z.literal('INR'),
											z.literal('IQD'),
											z.literal('IRR'),
											z.literal('ISK'),
											z.literal('JMD'),
											z.literal('JOD'),
											z.literal('JPY'),
											z.literal('KES'),
											z.literal('KGS'),
											z.literal('KHR'),
											z.literal('KMF'),
											z.literal('KPW'),
											z.literal('KRW'),
											z.literal('KWD'),
											z.literal('KYD'),
											z.literal('KZT'),
											z.literal('LAK'),
											z.literal('LBP'),
											z.literal('LKR'),
											z.literal('LRD'),
											z.literal('LSL'),
											z.literal('LTL'),
											z.literal('LVL'),
											z.literal('LYD'),
											z.literal('MAD'),
											z.literal('MDL'),
											z.literal('MGA'),
											z.literal('MKD'),
											z.literal('MMK'),
											z.literal('MNT'),
											z.literal('MOP'),
											z.literal('MRO'),
											z.literal('MRU'),
											z.literal('MTL'),
											z.literal('MUR'),
											z.literal('MVR'),
											z.literal('MWK'),
											z.literal('MXN'),
											z.literal('MXV'),
											z.literal('MYR'),
											z.literal('MZN'),
											z.literal('NAD'),
											z.literal('NGN'),
											z.literal('NIO'),
											z.literal('NOK'),
											z.literal('NPR'),
											z.literal('NZD'),
											z.literal('OMR'),
											z.literal('PAB'),
											z.literal('PEN'),
											z.literal('PGK'),
											z.literal('PHP'),
											z.literal('PKR'),
											z.literal('PLN'),
											z.literal('PYG'),
											z.literal('QAR'),
											z.literal('ROL'),
											z.literal('RON'),
											z.literal('RSD'),
											z.literal('RUB'),
											z.literal('RWF'),
											z.literal('SAR'),
											z.literal('SBD'),
											z.literal('SCR'),
											z.literal('SDD'),
											z.literal('SDG'),
											z.literal('SEK'),
											z.literal('SGD'),
											z.literal('SHP'),
											z.literal('SIT'),
											z.literal('SKK'),
											z.literal('SLE'),
											z.literal('SLL'),
											z.literal('SOS'),
											z.literal('SRD'),
											z.literal('SSP'),
											z.literal('STD'),
											z.literal('STN'),
											z.literal('SVC'),
											z.literal('SYP'),
											z.literal('SZL'),
											z.literal('THB'),
											z.literal('TJS'),
											z.literal('TMM'),
											z.literal('TMT'),
											z.literal('TND'),
											z.literal('TOP'),
											z.literal('TRY'),
											z.literal('TTD'),
											z.literal('TWD'),
											z.literal('TZS'),
											z.literal('UAH'),
											z.literal('UGX'),
											z.literal('USD'),
											z.literal('USN'),
											z.literal('USS'),
											z.literal('UYI'),
											z.literal('UYU'),
											z.literal('UYW'),
											z.literal('UZS'),
											z.literal('VEB'),
											z.literal('VED'),
											z.literal('VES'),
											z.literal('VND'),
											z.literal('VUV'),
											z.literal('WST'),
											z.literal('XAF'),
											z.literal('XAG'),
											z.literal('XAU'),
											z.literal('XBA'),
											z.literal('XBB'),
											z.literal('XBC'),
											z.literal('XBD'),
											z.literal('XCD'),
											z.literal('XDR'),
											z.literal('XFO'),
											z.literal('XFU'),
											z.literal('XOF'),
											z.literal('XPD'),
											z.literal('XPF'),
											z.literal('XPT'),
											z.literal('XSU'),
											z.literal('XTS'),
											z.literal('XUA'),
											z.literal('XXX'),
											z.literal('YER'),
											z.literal('ZAR'),
											z.literal('ZMK'),
											z.literal('ZMW'),
											z.literal('ZWD'),
											z.literal('ZWG'),
											z.literal('ZWL'),
										])
										.optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Percent').optional(),
							options: z
								.object({
									show_as_progress: z.boolean().optional(),
									shape: z
										.union([z.literal('bar'), z.literal('circle')])
										.optional(),
									precision: z.number().min(0).max(8).optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Duration').optional(),
							options: z
								.object({
									duration_format: z
										.union([
											z.literal('h:mm'),
											z.literal('h:mm:ss'),
											z.literal('h:mm:ss.s'),
											z.literal('h:mm:ss.ss'),
											z.literal('h:mm:ss.sss'),
											z.literal('d h'),
											z.literal('d h:mm'),
											z.literal('d h:mm:ss'),
											z.literal('d h m'),
											z.literal('d h m s'),
											z.literal('h:mm:ss.S'),
											z.literal('h:mm:ss.SS'),
											z.literal('h:mm:ss.SSS'),
										])
										.optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Date').optional(),
							options: z
								.object({ date_format: z.string().optional() })
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('DateTime').optional(),
							options: z
								.object({
									date_format: z.string().optional(),
									time_format: z.string().optional(),
									'12hr_format': z.boolean().optional(),
									display_timezone: z.boolean().optional(),
									timezone: z.string().optional(),
									use_same_timezone_for_all: z.boolean().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Time').optional(),
							options: z
								.object({ '12hr_format': z.boolean().optional() })
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Year').optional(),
							options:
								/* NocoDB documents these values as user-defined JSON keys. */ z
									.record(z.string(), NocoDBJsonSchema)
									.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('SingleSelect').optional(),
							options: z
								.object({
									choices: z
										.array(
											z
												.object({
													id: z.string().optional(),
													title: z.string(),
													color: z.string().optional(),
												})
												.passthrough(),
										)
										.optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('MultiSelect').optional(),
							options: z
								.object({
									choices: z
										.array(
											z
												.object({
													id: z.string().optional(),
													title: z.string(),
													color: z.string().optional(),
												})
												.passthrough(),
										)
										.optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Rating').optional(),
							options: z
								.object({
									icon: z
										.union([
											z.literal('star'),
											z.literal('heart'),
											z.literal('circle-filled'),
											z.literal('thumbs-up'),
											z.literal('flag'),
										])
										.optional(),
									max_value: z.number().int().min(1).max(10).optional(),
									color: z.string().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Checkbox').optional(),
							options: z
								.object({
									icon: z
										.union([
											z.literal('square'),
											z.literal('circle-check'),
											z.literal('circle-filled'),
											z.literal('star'),
											z.literal('heart'),
											z.literal('thumbs-up'),
											z.literal('flag'),
										])
										.optional(),
									color: z.string().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Attachment').optional(),
							options: z
								.object({
									max_number_of_attachments: z.number().int().min(1).optional(),
									max_attachment_size: z.number().int().min(1).optional(),
									supported_attachment_mime_types: z
										.array(z.string())
										.optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('JSON').optional(),
							options:
								/* NocoDB documents these values as user-defined JSON keys. */ z
									.record(z.string(), NocoDBJsonSchema)
									.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Geometry').optional(),
							options:
								/* NocoDB documents these values as user-defined JSON keys. */ z
									.record(z.string(), NocoDBJsonSchema)
									.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Links').optional(),
							options: z
								.object({
									relation_type: z.union([
										z.literal('om'),
										z.literal('mo'),
										z.literal('mm'),
										z.literal('oo'),
										z.literal('hm'),
										z.literal('bt'),
									]),
									related_table_id: z.string(),
									related_base_id: z.string().optional(),
									enable_conditions: z.boolean().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Lookup').optional(),
							options: z
								.object({
									related_field_id: z.string(),
									related_table_lookup_field_id: z.string(),
									error: z.string().optional(),
									enable_conditions: z.boolean().optional(),
									lookup_limit: z.number().int().min(0).nullable().optional(),
									lookup_limit_type: z
										.union([z.literal('first'), z.literal('last')])
										.optional(),
									use_recursive_evaluation: z.boolean().optional(),
									display_type: z.string().nullable().optional(),
									display_column_meta:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Rollup').optional(),
							options: z
								.object({
									related_field_id: z.string(),
									related_table_rollup_field_id: z.string(),
									rollup_function: z.union([
										z.literal('count'),
										z.literal('countAll'),
										z.literal('min'),
										z.literal('max'),
										z.literal('avg'),
										z.literal('sum'),
										z.literal('countDistinct'),
										z.literal('sumDistinct'),
										z.literal('avgDistinct'),
										z.literal('formula'),
									]),
									formula: z.string().optional(),
									error: z.string().optional(),
									precision: z.number().min(0).max(8).optional(),
									display_type: z.string().nullable().optional(),
									display_column_meta:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
									enable_conditions: z.boolean().optional(),
									separator: z
										.union([
											z.literal('locale'),
											z.literal('none_period'),
											z.literal('none_comma'),
											z.literal('comma_period'),
											z.literal('period_comma'),
											z.literal('space_period'),
											z.literal('space_comma'),
										])
										.optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Button').optional(),
							options: z
								.union([
									z
										.object({
											type: z.literal('formula'),
											formula: z.string(),
											label: z.string().optional(),
											icon: z.string().optional(),
											color: z
												.union([
													z.literal('brand'),
													z.literal('red'),
													z.literal('green'),
													z.literal('maroon'),
													z.literal('blue'),
													z.literal('orange'),
													z.literal('pink'),
													z.literal('purple'),
													z.literal('yellow'),
													z.literal('gray'),
												])
												.optional(),
											theme: z
												.union([
													z.literal('solid'),
													z.literal('light'),
													z.literal('text'),
												])
												.optional(),
										})
										.strict(),
									z
										.object({
											type: z.literal('webhook'),
											webhook_id: z.string(),
											button_hook_id: z.string().optional(),
											label: z.string().optional(),
											icon: z.string().optional(),
											color: z
												.union([
													z.literal('brand'),
													z.literal('red'),
													z.literal('green'),
													z.literal('maroon'),
													z.literal('blue'),
													z.literal('orange'),
													z.literal('pink'),
													z.literal('purple'),
													z.literal('yellow'),
													z.literal('gray'),
												])
												.optional(),
											theme: z
												.union([
													z.literal('solid'),
													z.literal('light'),
													z.literal('text'),
												])
												.optional(),
										})
										.strict(),
									z
										.object({
											type: z.literal('ai'),
											prompt: z.string(),
											integration_id: z.string(),
											theme: z
												.union([
													z.literal('solid'),
													z.literal('light'),
													z.literal('text'),
												])
												.optional(),
											output_column_ids: z.string().optional(),
											label: z.string().optional(),
											icon: z.string().optional(),
											color: z
												.union([
													z.literal('brand'),
													z.literal('red'),
													z.literal('green'),
													z.literal('maroon'),
													z.literal('blue'),
													z.literal('orange'),
													z.literal('pink'),
													z.literal('purple'),
													z.literal('yellow'),
													z.literal('gray'),
												])
												.optional(),
										})
										.strict(),
									z
										.object({
											type: z.literal('script'),
											script_id: z.string(),
											label: z.string().optional(),
											icon: z.string().optional(),
											color: z
												.union([
													z.literal('brand'),
													z.literal('red'),
													z.literal('green'),
													z.literal('maroon'),
													z.literal('blue'),
													z.literal('orange'),
													z.literal('pink'),
													z.literal('purple'),
													z.literal('yellow'),
													z.literal('gray'),
												])
												.optional(),
											theme: z
												.union([
													z.literal('solid'),
													z.literal('light'),
													z.literal('text'),
												])
												.optional(),
										})
										.strict(),
									z
										.object({
											type: z.literal('url'),
											formula: z.string(),
											label: z.string().optional(),
											icon: z.string().optional(),
											color: z
												.union([
													z.literal('brand'),
													z.literal('red'),
													z.literal('green'),
													z.literal('maroon'),
													z.literal('blue'),
													z.literal('orange'),
													z.literal('pink'),
													z.literal('purple'),
													z.literal('yellow'),
													z.literal('gray'),
												])
												.optional(),
											theme: z
												.union([
													z.literal('solid'),
													z.literal('light'),
													z.literal('text'),
												])
												.optional(),
										})
										.strict(),
								])
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Formula').optional(),
							options: z
								.object({
									formula: z.string().optional(),
									display_type: z.string().nullable().optional(),
									display_column_meta:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('Barcode').optional(),
							options: z
								.object({
									barcode_format: z.string().optional(),
									barcode_value_field_id: z.string().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('QrCode').optional(),
							options: z
								.object({ qr_value_field_id: z.string().optional() })
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('CreatedTime').optional(),
							options: z
								.object({
									date_format: z.string().optional(),
									time_format: z.string().optional(),
									'12hr_format': z.boolean().optional(),
									display_timezone: z.boolean().optional(),
									timezone: z.string().optional(),
									use_same_timezone_for_all: z.boolean().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('LastModifiedTime').optional(),
							options: z
								.object({
									date_format: z.string().optional(),
									time_format: z.string().optional(),
									'12hr_format': z.boolean().optional(),
									display_timezone: z.boolean().optional(),
									timezone: z.string().optional(),
									use_same_timezone_for_all: z.boolean().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('CreatedBy').optional(),
							options: z
								.object({
									allow_multiple_users: z.boolean().optional(),
									notify: z.boolean().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('LastModifiedBy').optional(),
							options: z
								.object({
									allow_multiple_users: z.boolean().optional(),
									notify: z.boolean().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('LinkToAnotherRecord').optional(),
							options: z
								.object({
									relation_type: z.union([
										z.literal('om'),
										z.literal('mo'),
										z.literal('mm'),
										z.literal('oo'),
										z.literal('hm'),
										z.literal('bt'),
									]),
									related_table_id: z.string(),
									related_base_id: z.string().optional(),
									enable_conditions: z.boolean().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
					z
						.object({
							type: z.literal('User').optional(),
							options: z
								.object({
									allow_multiple_users: z.boolean().optional(),
									notify: z.boolean().optional(),
								})
								.strict()
								.optional(),
						})
						.passthrough(),
				]),
				z.intersection(
					z
						.object({
							id: z.string().optional(),
							title: z.string().optional(),
							type: z
								.union([
									z.literal('SingleLineText'),
									z.literal('LongText'),
									z.literal('PhoneNumber'),
									z.literal('URL'),
									z.literal('Email'),
									z.literal('Number'),
									z.literal('Decimal'),
									z.literal('Currency'),
									z.literal('Percent'),
									z.literal('Duration'),
									z.literal('Date'),
									z.literal('DateTime'),
									z.literal('Time'),
									z.literal('SingleSelect'),
									z.literal('MultiSelect'),
									z.literal('Rating'),
									z.literal('Checkbox'),
									z.literal('Attachment'),
									z.literal('Geometry'),
									z.literal('Links'),
									z.literal('Lookup'),
									z.literal('Rollup'),
									z.literal('Button'),
									z.literal('Formula'),
									z.literal('Barcode'),
									z.literal('Year'),
									z.literal('QrCode'),
									z.literal('CreatedTime'),
									z.literal('LastModifiedTime'),
									z.literal('CreatedBy'),
									z.literal('LastModifiedBy'),
									z.literal('LinkToAnotherRecord'),
									z.literal('User'),
									z.literal('JSON'),
									z.literal('AutoNumber'),
								])
								.optional(),
							description: z.string().nullable().optional(),
							default_value: z
								.union([z.string(), z.boolean(), z.number()])
								.optional(),
							unique: z.boolean().optional(),
						})
						.passthrough(),
					/* NocoDB documents these values as user-defined JSON keys. */ z.record(
						z.string(),
						NocoDBJsonSchema,
					),
				),
			),
			z
				.object({
					cleared_rows: z.number().int().optional(),
					cleared_by_choice: z.record(z.string(), z.number().int()).optional(),
					conversion: z
						.object({
							non_empty_before: z.number().int().optional(),
							non_empty_after: z.number().int().optional(),
							cleared_rows: z.number().int().optional(),
						})
						.passthrough()
						.optional(),
					dependents: z
						.array(
							z
								.object({
									id: z.string().optional(),
									title: z.string().optional(),
									table_id: z.string().optional(),
									uidt: z.string().optional(),
								})
								.passthrough(),
						)
						.optional(),
					warnings: z.array(z.string()).optional(),
				})
				.passthrough(),
		),
	},
	fieldDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/fields/{fieldId}',
		operationId: 'field-delete',
		description: 'Delete field',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ fieldId: z.string(), baseId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z.undefined(),
	},
	fieldOptionsCreate: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/fields/{fieldId}/options',
		operationId: 'field-options-create',
		description: 'Add field options',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), fieldId: z.string() }).strict(),
				body: z
					.object({
						choices: z
							.array(
								z
									.object({ title: z.string(), color: z.string().optional() })
									.strict(),
							)
							.min(1),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z.intersection(
			z
				.object({
					id: z.string().optional(),
					title: z.string().optional(),
					type: z
						.union([
							z.literal('SingleLineText'),
							z.literal('LongText'),
							z.literal('PhoneNumber'),
							z.literal('URL'),
							z.literal('Email'),
							z.literal('Number'),
							z.literal('Decimal'),
							z.literal('Currency'),
							z.literal('Percent'),
							z.literal('Duration'),
							z.literal('Date'),
							z.literal('DateTime'),
							z.literal('Time'),
							z.literal('SingleSelect'),
							z.literal('MultiSelect'),
							z.literal('Rating'),
							z.literal('Checkbox'),
							z.literal('Attachment'),
							z.literal('Geometry'),
							z.literal('Links'),
							z.literal('Lookup'),
							z.literal('Rollup'),
							z.literal('Button'),
							z.literal('Formula'),
							z.literal('Barcode'),
							z.literal('Year'),
							z.literal('QrCode'),
							z.literal('CreatedTime'),
							z.literal('LastModifiedTime'),
							z.literal('CreatedBy'),
							z.literal('LastModifiedBy'),
							z.literal('LinkToAnotherRecord'),
							z.literal('User'),
							z.literal('JSON'),
							z.literal('AutoNumber'),
						])
						.optional(),
					description: z.string().nullable().optional(),
					default_value: z
						.union([z.string(), z.boolean(), z.number()])
						.optional(),
					unique: z.boolean().optional(),
				})
				.passthrough(),
			z.union([
				z
					.object({ type: z.literal('SingleLineText').optional() })
					.passthrough(),
				z
					.object({
						type: z.literal('LongText').optional(),
						options: z
							.object({
								rich_text: z.boolean().optional(),
								generate_text_using_ai: z.boolean().optional(),
								smart_mode: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([
								z.literal('PhoneNumber'),
								z.literal('URL'),
								z.literal('Email'),
							])
							.optional(),
						options: z
							.object({ validate: z.boolean().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([z.literal('Number'), z.literal('Decimal')])
							.optional(),
						options: z
							.object({
								abbreviate: z
									.union([
										z.literal('none'),
										z.literal('auto'),
										z.literal('thousand'),
										z.literal('million'),
										z.literal('billion'),
										z.literal('trillion'),
									])
									.optional(),
								separator: z
									.union([
										z.literal('locale'),
										z.literal('none_period'),
										z.literal('none_comma'),
										z.literal('comma_period'),
										z.literal('period_comma'),
										z.literal('space_period'),
										z.literal('space_comma'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z.object({ type: z.literal('JSON').optional() }).passthrough(),
				z
					.object({
						type: z.literal('Currency').optional(),
						options: z
							.object({
								abbreviate: z
									.union([
										z.literal('none'),
										z.literal('auto'),
										z.literal('thousand'),
										z.literal('million'),
										z.literal('billion'),
										z.literal('trillion'),
									])
									.optional(),
								currency_locale: z.string().optional(),
								precision: z.number().min(0).max(8).optional(),
								currency_code: z
									.union([
										z.literal('AED'),
										z.literal('AFN'),
										z.literal('ALL'),
										z.literal('AMD'),
										z.literal('ANG'),
										z.literal('AOA'),
										z.literal('ARS'),
										z.literal('AUD'),
										z.literal('AWG'),
										z.literal('AZN'),
										z.literal('BAM'),
										z.literal('BBD'),
										z.literal('BDT'),
										z.literal('BGN'),
										z.literal('BHD'),
										z.literal('BIF'),
										z.literal('BMD'),
										z.literal('BND'),
										z.literal('BOB'),
										z.literal('BOV'),
										z.literal('BRL'),
										z.literal('BSD'),
										z.literal('BTN'),
										z.literal('BWP'),
										z.literal('BYN'),
										z.literal('BYR'),
										z.literal('BZD'),
										z.literal('CAD'),
										z.literal('CDF'),
										z.literal('CHE'),
										z.literal('CHF'),
										z.literal('CHW'),
										z.literal('CLF'),
										z.literal('CLP'),
										z.literal('CNY'),
										z.literal('COP'),
										z.literal('COU'),
										z.literal('CRC'),
										z.literal('CUC'),
										z.literal('CUP'),
										z.literal('CVE'),
										z.literal('CYP'),
										z.literal('CZK'),
										z.literal('DJF'),
										z.literal('DKK'),
										z.literal('DOP'),
										z.literal('DZD'),
										z.literal('EEK'),
										z.literal('EGP'),
										z.literal('ERN'),
										z.literal('ETB'),
										z.literal('EUR'),
										z.literal('FJD'),
										z.literal('FKP'),
										z.literal('GBP'),
										z.literal('GEL'),
										z.literal('GHC'),
										z.literal('GHS'),
										z.literal('GIP'),
										z.literal('GMD'),
										z.literal('GNF'),
										z.literal('GTQ'),
										z.literal('GYD'),
										z.literal('HKD'),
										z.literal('HNL'),
										z.literal('HRK'),
										z.literal('HTG'),
										z.literal('HUF'),
										z.literal('IDR'),
										z.literal('ILS'),
										z.literal('INR'),
										z.literal('IQD'),
										z.literal('IRR'),
										z.literal('ISK'),
										z.literal('JMD'),
										z.literal('JOD'),
										z.literal('JPY'),
										z.literal('KES'),
										z.literal('KGS'),
										z.literal('KHR'),
										z.literal('KMF'),
										z.literal('KPW'),
										z.literal('KRW'),
										z.literal('KWD'),
										z.literal('KYD'),
										z.literal('KZT'),
										z.literal('LAK'),
										z.literal('LBP'),
										z.literal('LKR'),
										z.literal('LRD'),
										z.literal('LSL'),
										z.literal('LTL'),
										z.literal('LVL'),
										z.literal('LYD'),
										z.literal('MAD'),
										z.literal('MDL'),
										z.literal('MGA'),
										z.literal('MKD'),
										z.literal('MMK'),
										z.literal('MNT'),
										z.literal('MOP'),
										z.literal('MRO'),
										z.literal('MRU'),
										z.literal('MTL'),
										z.literal('MUR'),
										z.literal('MVR'),
										z.literal('MWK'),
										z.literal('MXN'),
										z.literal('MXV'),
										z.literal('MYR'),
										z.literal('MZN'),
										z.literal('NAD'),
										z.literal('NGN'),
										z.literal('NIO'),
										z.literal('NOK'),
										z.literal('NPR'),
										z.literal('NZD'),
										z.literal('OMR'),
										z.literal('PAB'),
										z.literal('PEN'),
										z.literal('PGK'),
										z.literal('PHP'),
										z.literal('PKR'),
										z.literal('PLN'),
										z.literal('PYG'),
										z.literal('QAR'),
										z.literal('ROL'),
										z.literal('RON'),
										z.literal('RSD'),
										z.literal('RUB'),
										z.literal('RWF'),
										z.literal('SAR'),
										z.literal('SBD'),
										z.literal('SCR'),
										z.literal('SDD'),
										z.literal('SDG'),
										z.literal('SEK'),
										z.literal('SGD'),
										z.literal('SHP'),
										z.literal('SIT'),
										z.literal('SKK'),
										z.literal('SLE'),
										z.literal('SLL'),
										z.literal('SOS'),
										z.literal('SRD'),
										z.literal('SSP'),
										z.literal('STD'),
										z.literal('STN'),
										z.literal('SVC'),
										z.literal('SYP'),
										z.literal('SZL'),
										z.literal('THB'),
										z.literal('TJS'),
										z.literal('TMM'),
										z.literal('TMT'),
										z.literal('TND'),
										z.literal('TOP'),
										z.literal('TRY'),
										z.literal('TTD'),
										z.literal('TWD'),
										z.literal('TZS'),
										z.literal('UAH'),
										z.literal('UGX'),
										z.literal('USD'),
										z.literal('USN'),
										z.literal('USS'),
										z.literal('UYI'),
										z.literal('UYU'),
										z.literal('UYW'),
										z.literal('UZS'),
										z.literal('VEB'),
										z.literal('VED'),
										z.literal('VES'),
										z.literal('VND'),
										z.literal('VUV'),
										z.literal('WST'),
										z.literal('XAF'),
										z.literal('XAG'),
										z.literal('XAU'),
										z.literal('XBA'),
										z.literal('XBB'),
										z.literal('XBC'),
										z.literal('XBD'),
										z.literal('XCD'),
										z.literal('XDR'),
										z.literal('XFO'),
										z.literal('XFU'),
										z.literal('XOF'),
										z.literal('XPD'),
										z.literal('XPF'),
										z.literal('XPT'),
										z.literal('XSU'),
										z.literal('XTS'),
										z.literal('XUA'),
										z.literal('XXX'),
										z.literal('YER'),
										z.literal('ZAR'),
										z.literal('ZMK'),
										z.literal('ZMW'),
										z.literal('ZWD'),
										z.literal('ZWG'),
										z.literal('ZWL'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Percent').optional(),
						options: z
							.object({
								show_as_progress: z.boolean().optional(),
								shape: z
									.union([z.literal('bar'), z.literal('circle')])
									.optional(),
								precision: z.number().min(0).max(8).optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Duration').optional(),
						options: z
							.object({
								duration_format: z
									.union([
										z.literal('h:mm'),
										z.literal('h:mm:ss'),
										z.literal('h:mm:ss.s'),
										z.literal('h:mm:ss.ss'),
										z.literal('h:mm:ss.sss'),
										z.literal('d h'),
										z.literal('d h:mm'),
										z.literal('d h:mm:ss'),
										z.literal('d h m'),
										z.literal('d h m s'),
										z.literal('h:mm:ss.S'),
										z.literal('h:mm:ss.SS'),
										z.literal('h:mm:ss.SSS'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([
								z.literal('Date'),
								z.literal('DateTime'),
								z.literal('Time'),
							])
							.optional(),
						options: z
							.object({
								date_format: z.string().optional(),
								time_format: z.string().optional(),
								'12hr_format': z.boolean().optional(),
								display_timezone: z.boolean().optional(),
								timezone: z.string().optional(),
								use_same_timezone_for_all: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([z.literal('SingleSelect'), z.literal('MultiSelect')])
							.optional(),
						options: z
							.object({
								choices: z
									.array(
										z
											.object({
												id: z.string().optional(),
												title: z.string(),
												color: z.string().optional(),
											})
											.passthrough(),
									)
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Rating').optional(),
						options: z
							.object({
								icon: z
									.union([
										z.literal('star'),
										z.literal('heart'),
										z.literal('circle-filled'),
										z.literal('thumbs-up'),
										z.literal('flag'),
									])
									.optional(),
								max_value: z.number().int().min(1).max(10).optional(),
								color: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Checkbox').optional(),
						options: z
							.object({
								icon: z
									.union([
										z.literal('square'),
										z.literal('circle-check'),
										z.literal('circle-filled'),
										z.literal('star'),
										z.literal('heart'),
										z.literal('thumbs-up'),
										z.literal('flag'),
									])
									.optional(),
								color: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Barcode').optional(),
						options: z
							.object({
								barcode_format: z.string().optional(),
								barcode_value_field_id: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Formula').optional(),
						options: z
							.object({
								formula: z.string().optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('User').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Lookup').optional(),
						options: z
							.object({
								related_field_id: z.string(),
								related_table_lookup_field_id: z.string(),
								error: z.string().optional(),
								enable_conditions: z.boolean().optional(),
								lookup_limit: z.number().int().min(0).nullable().optional(),
								lookup_limit_type: z
									.union([z.literal('first'), z.literal('last')])
									.optional(),
								use_recursive_evaluation: z.boolean().optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Links').optional(),
						options: z
							.object({
								relation_type: z.union([
									z.literal('om'),
									z.literal('mo'),
									z.literal('mm'),
									z.literal('oo'),
									z.literal('hm'),
									z.literal('bt'),
								]),
								related_table_id: z.string(),
								related_base_id: z.string().optional(),
								enable_conditions: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('LinkToAnotherRecord').optional(),
						options: z
							.object({
								relation_type: z.union([
									z.literal('om'),
									z.literal('mo'),
									z.literal('mm'),
									z.literal('oo'),
									z.literal('hm'),
									z.literal('bt'),
								]),
								related_table_id: z.string(),
								related_base_id: z.string().optional(),
								enable_conditions: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Rollup').optional(),
						options: z
							.object({
								related_field_id: z.string(),
								related_table_rollup_field_id: z.string(),
								rollup_function: z.union([
									z.literal('count'),
									z.literal('countAll'),
									z.literal('min'),
									z.literal('max'),
									z.literal('avg'),
									z.literal('sum'),
									z.literal('countDistinct'),
									z.literal('sumDistinct'),
									z.literal('avgDistinct'),
									z.literal('formula'),
								]),
								formula: z.string().optional(),
								error: z.string().optional(),
								precision: z.number().min(0).max(8).optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
								enable_conditions: z.boolean().optional(),
								separator: z
									.union([
										z.literal('locale'),
										z.literal('none_period'),
										z.literal('none_comma'),
										z.literal('comma_period'),
										z.literal('period_comma'),
										z.literal('space_period'),
										z.literal('space_comma'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Button').optional(),
						options: z
							.union([
								z
									.object({
										type: z.literal('formula'),
										formula: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('webhook'),
										webhook_id: z.string(),
										button_hook_id: z.string().optional(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('ai'),
										prompt: z.string(),
										integration_id: z.string(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
										output_column_ids: z.string().optional(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('script'),
										script_id: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('url'),
										formula: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Attachment').optional(),
						options: z
							.object({
								max_number_of_attachments: z.number().int().min(1).optional(),
								max_attachment_size: z.number().int().min(1).optional(),
								supported_attachment_mime_types: z.array(z.string()).optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('QrCode').optional(),
						options: z
							.object({ qr_value_field_id: z.string().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([z.literal('CreatedTime'), z.literal('LastModifiedTime')])
							.optional(),
						options: z
							.object({
								date_format: z.string().optional(),
								time_format: z.string().optional(),
								'12hr_format': z.boolean().optional(),
								display_timezone: z.boolean().optional(),
								timezone: z.string().optional(),
								use_same_timezone_for_all: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('CreatedBy').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('LastModifiedBy').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([
								z.literal('Geometry'),
								z.literal('Year'),
								z.literal('AutoNumber'),
							])
							.optional(),
					})
					.passthrough(),
			]),
		),
	},
	fieldOptionsDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/fields/{fieldId}/options',
		operationId: 'field-options-delete',
		description: 'Remove field options',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), fieldId: z.string() }).strict(),
				body: z
					.object({
						choices: z.array(z.object({ title: z.string() }).strict()).min(1),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z.intersection(
			z
				.object({
					id: z.string().optional(),
					title: z.string().optional(),
					type: z
						.union([
							z.literal('SingleLineText'),
							z.literal('LongText'),
							z.literal('PhoneNumber'),
							z.literal('URL'),
							z.literal('Email'),
							z.literal('Number'),
							z.literal('Decimal'),
							z.literal('Currency'),
							z.literal('Percent'),
							z.literal('Duration'),
							z.literal('Date'),
							z.literal('DateTime'),
							z.literal('Time'),
							z.literal('SingleSelect'),
							z.literal('MultiSelect'),
							z.literal('Rating'),
							z.literal('Checkbox'),
							z.literal('Attachment'),
							z.literal('Geometry'),
							z.literal('Links'),
							z.literal('Lookup'),
							z.literal('Rollup'),
							z.literal('Button'),
							z.literal('Formula'),
							z.literal('Barcode'),
							z.literal('Year'),
							z.literal('QrCode'),
							z.literal('CreatedTime'),
							z.literal('LastModifiedTime'),
							z.literal('CreatedBy'),
							z.literal('LastModifiedBy'),
							z.literal('LinkToAnotherRecord'),
							z.literal('User'),
							z.literal('JSON'),
							z.literal('AutoNumber'),
						])
						.optional(),
					description: z.string().nullable().optional(),
					default_value: z
						.union([z.string(), z.boolean(), z.number()])
						.optional(),
					unique: z.boolean().optional(),
				})
				.passthrough(),
			z.union([
				z
					.object({ type: z.literal('SingleLineText').optional() })
					.passthrough(),
				z
					.object({
						type: z.literal('LongText').optional(),
						options: z
							.object({
								rich_text: z.boolean().optional(),
								generate_text_using_ai: z.boolean().optional(),
								smart_mode: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([
								z.literal('PhoneNumber'),
								z.literal('URL'),
								z.literal('Email'),
							])
							.optional(),
						options: z
							.object({ validate: z.boolean().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([z.literal('Number'), z.literal('Decimal')])
							.optional(),
						options: z
							.object({
								abbreviate: z
									.union([
										z.literal('none'),
										z.literal('auto'),
										z.literal('thousand'),
										z.literal('million'),
										z.literal('billion'),
										z.literal('trillion'),
									])
									.optional(),
								separator: z
									.union([
										z.literal('locale'),
										z.literal('none_period'),
										z.literal('none_comma'),
										z.literal('comma_period'),
										z.literal('period_comma'),
										z.literal('space_period'),
										z.literal('space_comma'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z.object({ type: z.literal('JSON').optional() }).passthrough(),
				z
					.object({
						type: z.literal('Currency').optional(),
						options: z
							.object({
								abbreviate: z
									.union([
										z.literal('none'),
										z.literal('auto'),
										z.literal('thousand'),
										z.literal('million'),
										z.literal('billion'),
										z.literal('trillion'),
									])
									.optional(),
								currency_locale: z.string().optional(),
								precision: z.number().min(0).max(8).optional(),
								currency_code: z
									.union([
										z.literal('AED'),
										z.literal('AFN'),
										z.literal('ALL'),
										z.literal('AMD'),
										z.literal('ANG'),
										z.literal('AOA'),
										z.literal('ARS'),
										z.literal('AUD'),
										z.literal('AWG'),
										z.literal('AZN'),
										z.literal('BAM'),
										z.literal('BBD'),
										z.literal('BDT'),
										z.literal('BGN'),
										z.literal('BHD'),
										z.literal('BIF'),
										z.literal('BMD'),
										z.literal('BND'),
										z.literal('BOB'),
										z.literal('BOV'),
										z.literal('BRL'),
										z.literal('BSD'),
										z.literal('BTN'),
										z.literal('BWP'),
										z.literal('BYN'),
										z.literal('BYR'),
										z.literal('BZD'),
										z.literal('CAD'),
										z.literal('CDF'),
										z.literal('CHE'),
										z.literal('CHF'),
										z.literal('CHW'),
										z.literal('CLF'),
										z.literal('CLP'),
										z.literal('CNY'),
										z.literal('COP'),
										z.literal('COU'),
										z.literal('CRC'),
										z.literal('CUC'),
										z.literal('CUP'),
										z.literal('CVE'),
										z.literal('CYP'),
										z.literal('CZK'),
										z.literal('DJF'),
										z.literal('DKK'),
										z.literal('DOP'),
										z.literal('DZD'),
										z.literal('EEK'),
										z.literal('EGP'),
										z.literal('ERN'),
										z.literal('ETB'),
										z.literal('EUR'),
										z.literal('FJD'),
										z.literal('FKP'),
										z.literal('GBP'),
										z.literal('GEL'),
										z.literal('GHC'),
										z.literal('GHS'),
										z.literal('GIP'),
										z.literal('GMD'),
										z.literal('GNF'),
										z.literal('GTQ'),
										z.literal('GYD'),
										z.literal('HKD'),
										z.literal('HNL'),
										z.literal('HRK'),
										z.literal('HTG'),
										z.literal('HUF'),
										z.literal('IDR'),
										z.literal('ILS'),
										z.literal('INR'),
										z.literal('IQD'),
										z.literal('IRR'),
										z.literal('ISK'),
										z.literal('JMD'),
										z.literal('JOD'),
										z.literal('JPY'),
										z.literal('KES'),
										z.literal('KGS'),
										z.literal('KHR'),
										z.literal('KMF'),
										z.literal('KPW'),
										z.literal('KRW'),
										z.literal('KWD'),
										z.literal('KYD'),
										z.literal('KZT'),
										z.literal('LAK'),
										z.literal('LBP'),
										z.literal('LKR'),
										z.literal('LRD'),
										z.literal('LSL'),
										z.literal('LTL'),
										z.literal('LVL'),
										z.literal('LYD'),
										z.literal('MAD'),
										z.literal('MDL'),
										z.literal('MGA'),
										z.literal('MKD'),
										z.literal('MMK'),
										z.literal('MNT'),
										z.literal('MOP'),
										z.literal('MRO'),
										z.literal('MRU'),
										z.literal('MTL'),
										z.literal('MUR'),
										z.literal('MVR'),
										z.literal('MWK'),
										z.literal('MXN'),
										z.literal('MXV'),
										z.literal('MYR'),
										z.literal('MZN'),
										z.literal('NAD'),
										z.literal('NGN'),
										z.literal('NIO'),
										z.literal('NOK'),
										z.literal('NPR'),
										z.literal('NZD'),
										z.literal('OMR'),
										z.literal('PAB'),
										z.literal('PEN'),
										z.literal('PGK'),
										z.literal('PHP'),
										z.literal('PKR'),
										z.literal('PLN'),
										z.literal('PYG'),
										z.literal('QAR'),
										z.literal('ROL'),
										z.literal('RON'),
										z.literal('RSD'),
										z.literal('RUB'),
										z.literal('RWF'),
										z.literal('SAR'),
										z.literal('SBD'),
										z.literal('SCR'),
										z.literal('SDD'),
										z.literal('SDG'),
										z.literal('SEK'),
										z.literal('SGD'),
										z.literal('SHP'),
										z.literal('SIT'),
										z.literal('SKK'),
										z.literal('SLE'),
										z.literal('SLL'),
										z.literal('SOS'),
										z.literal('SRD'),
										z.literal('SSP'),
										z.literal('STD'),
										z.literal('STN'),
										z.literal('SVC'),
										z.literal('SYP'),
										z.literal('SZL'),
										z.literal('THB'),
										z.literal('TJS'),
										z.literal('TMM'),
										z.literal('TMT'),
										z.literal('TND'),
										z.literal('TOP'),
										z.literal('TRY'),
										z.literal('TTD'),
										z.literal('TWD'),
										z.literal('TZS'),
										z.literal('UAH'),
										z.literal('UGX'),
										z.literal('USD'),
										z.literal('USN'),
										z.literal('USS'),
										z.literal('UYI'),
										z.literal('UYU'),
										z.literal('UYW'),
										z.literal('UZS'),
										z.literal('VEB'),
										z.literal('VED'),
										z.literal('VES'),
										z.literal('VND'),
										z.literal('VUV'),
										z.literal('WST'),
										z.literal('XAF'),
										z.literal('XAG'),
										z.literal('XAU'),
										z.literal('XBA'),
										z.literal('XBB'),
										z.literal('XBC'),
										z.literal('XBD'),
										z.literal('XCD'),
										z.literal('XDR'),
										z.literal('XFO'),
										z.literal('XFU'),
										z.literal('XOF'),
										z.literal('XPD'),
										z.literal('XPF'),
										z.literal('XPT'),
										z.literal('XSU'),
										z.literal('XTS'),
										z.literal('XUA'),
										z.literal('XXX'),
										z.literal('YER'),
										z.literal('ZAR'),
										z.literal('ZMK'),
										z.literal('ZMW'),
										z.literal('ZWD'),
										z.literal('ZWG'),
										z.literal('ZWL'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Percent').optional(),
						options: z
							.object({
								show_as_progress: z.boolean().optional(),
								shape: z
									.union([z.literal('bar'), z.literal('circle')])
									.optional(),
								precision: z.number().min(0).max(8).optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Duration').optional(),
						options: z
							.object({
								duration_format: z
									.union([
										z.literal('h:mm'),
										z.literal('h:mm:ss'),
										z.literal('h:mm:ss.s'),
										z.literal('h:mm:ss.ss'),
										z.literal('h:mm:ss.sss'),
										z.literal('d h'),
										z.literal('d h:mm'),
										z.literal('d h:mm:ss'),
										z.literal('d h m'),
										z.literal('d h m s'),
										z.literal('h:mm:ss.S'),
										z.literal('h:mm:ss.SS'),
										z.literal('h:mm:ss.SSS'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([
								z.literal('Date'),
								z.literal('DateTime'),
								z.literal('Time'),
							])
							.optional(),
						options: z
							.object({
								date_format: z.string().optional(),
								time_format: z.string().optional(),
								'12hr_format': z.boolean().optional(),
								display_timezone: z.boolean().optional(),
								timezone: z.string().optional(),
								use_same_timezone_for_all: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([z.literal('SingleSelect'), z.literal('MultiSelect')])
							.optional(),
						options: z
							.object({
								choices: z
									.array(
										z
											.object({
												id: z.string().optional(),
												title: z.string(),
												color: z.string().optional(),
											})
											.passthrough(),
									)
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Rating').optional(),
						options: z
							.object({
								icon: z
									.union([
										z.literal('star'),
										z.literal('heart'),
										z.literal('circle-filled'),
										z.literal('thumbs-up'),
										z.literal('flag'),
									])
									.optional(),
								max_value: z.number().int().min(1).max(10).optional(),
								color: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Checkbox').optional(),
						options: z
							.object({
								icon: z
									.union([
										z.literal('square'),
										z.literal('circle-check'),
										z.literal('circle-filled'),
										z.literal('star'),
										z.literal('heart'),
										z.literal('thumbs-up'),
										z.literal('flag'),
									])
									.optional(),
								color: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Barcode').optional(),
						options: z
							.object({
								barcode_format: z.string().optional(),
								barcode_value_field_id: z.string().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Formula').optional(),
						options: z
							.object({
								formula: z.string().optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('User').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Lookup').optional(),
						options: z
							.object({
								related_field_id: z.string(),
								related_table_lookup_field_id: z.string(),
								error: z.string().optional(),
								enable_conditions: z.boolean().optional(),
								lookup_limit: z.number().int().min(0).nullable().optional(),
								lookup_limit_type: z
									.union([z.literal('first'), z.literal('last')])
									.optional(),
								use_recursive_evaluation: z.boolean().optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Links').optional(),
						options: z
							.object({
								relation_type: z.union([
									z.literal('om'),
									z.literal('mo'),
									z.literal('mm'),
									z.literal('oo'),
									z.literal('hm'),
									z.literal('bt'),
								]),
								related_table_id: z.string(),
								related_base_id: z.string().optional(),
								enable_conditions: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('LinkToAnotherRecord').optional(),
						options: z
							.object({
								relation_type: z.union([
									z.literal('om'),
									z.literal('mo'),
									z.literal('mm'),
									z.literal('oo'),
									z.literal('hm'),
									z.literal('bt'),
								]),
								related_table_id: z.string(),
								related_base_id: z.string().optional(),
								enable_conditions: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Rollup').optional(),
						options: z
							.object({
								related_field_id: z.string(),
								related_table_rollup_field_id: z.string(),
								rollup_function: z.union([
									z.literal('count'),
									z.literal('countAll'),
									z.literal('min'),
									z.literal('max'),
									z.literal('avg'),
									z.literal('sum'),
									z.literal('countDistinct'),
									z.literal('sumDistinct'),
									z.literal('avgDistinct'),
									z.literal('formula'),
								]),
								formula: z.string().optional(),
								error: z.string().optional(),
								precision: z.number().min(0).max(8).optional(),
								display_type: z.string().nullable().optional(),
								display_column_meta:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
								enable_conditions: z.boolean().optional(),
								separator: z
									.union([
										z.literal('locale'),
										z.literal('none_period'),
										z.literal('none_comma'),
										z.literal('comma_period'),
										z.literal('period_comma'),
										z.literal('space_period'),
										z.literal('space_comma'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Button').optional(),
						options: z
							.union([
								z
									.object({
										type: z.literal('formula'),
										formula: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('webhook'),
										webhook_id: z.string(),
										button_hook_id: z.string().optional(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('ai'),
										prompt: z.string(),
										integration_id: z.string(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
										output_column_ids: z.string().optional(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('script'),
										script_id: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
								z
									.object({
										type: z.literal('url'),
										formula: z.string(),
										label: z.string().optional(),
										icon: z.string().optional(),
										color: z
											.union([
												z.literal('brand'),
												z.literal('red'),
												z.literal('green'),
												z.literal('maroon'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('pink'),
												z.literal('purple'),
												z.literal('yellow'),
												z.literal('gray'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('solid'),
												z.literal('light'),
												z.literal('text'),
											])
											.optional(),
									})
									.strict(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('Attachment').optional(),
						options: z
							.object({
								max_number_of_attachments: z.number().int().min(1).optional(),
								max_attachment_size: z.number().int().min(1).optional(),
								supported_attachment_mime_types: z.array(z.string()).optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('QrCode').optional(),
						options: z
							.object({ qr_value_field_id: z.string().optional() })
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([z.literal('CreatedTime'), z.literal('LastModifiedTime')])
							.optional(),
						options: z
							.object({
								date_format: z.string().optional(),
								time_format: z.string().optional(),
								'12hr_format': z.boolean().optional(),
								display_timezone: z.boolean().optional(),
								timezone: z.string().optional(),
								use_same_timezone_for_all: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('CreatedBy').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('LastModifiedBy').optional(),
						options: z
							.object({
								allow_multiple_users: z.boolean().optional(),
								notify: z.boolean().optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z
							.union([
								z.literal('Geometry'),
								z.literal('Year'),
								z.literal('AutoNumber'),
							])
							.optional(),
					})
					.passthrough(),
			]),
		),
	},
	viewRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}',
		operationId: 'view-read',
		description:
			'Get view schema. Note: View APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z.intersection(
			z.intersection(
				z.intersection(
					z
						.object({ id: z.string(), table_id: z.string().optional() })
						.passthrough(),
					z
						.object({
							title: z.string(),
							type: z.union([
								z.literal('grid'),
								z.literal('gallery'),
								z.literal('kanban'),
								z.literal('calendar'),
								z.literal('map'),
								z.literal('form'),
								z.literal('timeline'),
								z.literal('gantt'),
								z.literal('list'),
							]),
							lock_type: z
								.union([
									z.literal('collaborative'),
									z.literal('locked'),
									z.literal('personal'),
								])
								.optional(),
							description: z.string().optional(),
						})
						.passthrough(),
				),
				z
					.object({
						created_by: z.string().optional(),
						owned_by: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.passthrough(),
			),
			z.union([
				z
					.object({
						type: z.literal('grid').optional(),
						options: z
							.object({
								groups: z
									.array(
										z
											.object({
												field_id: z.string(),
												direction: z
													.union([z.literal('asc'), z.literal('desc')])
													.optional(),
											})
											.passthrough(),
									)
									.max(5)
									.optional(),
								row_height: z
									.union([
										z.literal('short'),
										z.literal('medium'),
										z.literal('tall'),
										z.literal('extra'),
									])
									.optional(),
							})
							.passthrough()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('gallery').optional(),
						options: z
							.object({ cover_field_id: z.string().optional() })
							.passthrough()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('kanban').optional(),
						options: z
							.object({
								stack_by: z
									.object({
										field_id: z.string(),
										stack_order: z.array(z.string()).optional(),
									})
									.passthrough(),
								cover_field_id: z.string().optional(),
							})
							.passthrough(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('calendar').optional(),
						options: z
							.object({
								date_ranges: z.array(
									z
										.object({
											start_date_field_id: z.string(),
											end_date_field_id: z.string().optional(),
											label: z.string().max(40).optional(),
										})
										.passthrough(),
								),
							})
							.passthrough(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('timeline').optional(),
						options: z
							.object({
								date_ranges: z
									.array(
										z
											.object({
												start_date_field_id: z.string(),
												end_date_field_id: z.string().nullable().optional(),
											})
											.strict(),
									)
									.min(1)
									.optional(),
							})
							.strict(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('gantt').optional(),
						options: z
							.object({
								date_dependency: z
									.union([
										z
											.object({
												dates: z
													.object({
														start_field_id: z.string(),
														end_field_id: z.string(),
													})
													.strict()
													.optional(),
												duration_field_id: z.string().nullable().optional(),
												dependency: z
													.object({
														linkrow_field_id: z.string(),
														linkrow_role: z.union([
															z.literal('predecessors'),
															z.literal('successors'),
														]),
														connection_type: z.union([
															z.literal('end-to-start'),
															z.literal('end-to-end'),
															z.literal('start-to-end'),
															z.literal('start-to-start'),
														]),
														buffer_type: z.union([
															z.literal('flexible'),
															z.literal('fixed'),
															z.literal('none'),
														]),
														buffer_days: z.number().int().min(0),
													})
													.strict()
													.optional(),
												include_weekends: z.boolean().optional(),
												is_active: z.boolean().optional(),
											})
											.strict(),
										z.null(),
									])
									.optional(),
							})
							.strict()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('map').optional(),
						options: z
							.object({ geo_data_field_id: z.string().optional() })
							.strict()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('list').optional(),
						options: z
							.object({
								levels: z
									.array(
										z
											.object({
												level: z.number(),
												table_id: z.string(),
												link_field_id: z.string().nullable().optional(),
												filters: z
													.union([
														z
															.object({
																id: z.string().optional(),
																parent_id: z.string().optional(),
																field_id: z.string(),
																operator: z.string(),
																sub_operator: z.string().nullable().optional(),
																value: z
																	.union([z.string(), z.number(), z.boolean()])
																	.nullable()
																	.optional(),
																enabled: z.boolean().optional(),
																timezone: z.string().nullable().optional(),
															})
															.passthrough(),
														z
															.object({
																group_operator: z.union([
																	z.literal('AND'),
																	z.literal('OR'),
																]),
																filters: z.array(
																	z.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.passthrough(),
																		z
																			.object({
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.passthrough(),
																						z
																							.object({
																								group_operator: z.union([
																									z.literal('AND'),
																									z.literal('OR'),
																								]),
																								filters: z.array(
																									z
																										.object({
																											id: z.string().optional(),
																											parent_id: z
																												.string()
																												.optional(),
																											field_id: z.string(),
																											operator: z.string(),
																											sub_operator: z
																												.string()
																												.nullable()
																												.optional(),
																											value: z
																												.union([
																													z.string(),
																													z.number(),
																													z.boolean(),
																												])
																												.nullable()
																												.optional(),
																											enabled: z
																												.boolean()
																												.optional(),
																											timezone: z
																												.string()
																												.nullable()
																												.optional(),
																										})
																										.passthrough(),
																								),
																							})
																							.passthrough(),
																					]),
																				),
																			})
																			.passthrough(),
																	]),
																),
															})
															.passthrough(),
													])
													.optional(),
												sorts: z
													.array(
														z
															.object({
																field_id: z.string(),
																direction: z
																	.union([z.literal('asc'), z.literal('desc')])
																	.optional(),
																order_by: z
																	.union([
																		z.literal('alphabetical'),
																		z.literal('option_order'),
																	])
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																show: z.boolean(),
																width: z.number().int().optional(),
																aggregation: z
																	.union([
																		z.literal('sum'),
																		z.literal('min'),
																		z.literal('max'),
																		z.literal('avg'),
																		z.literal('median'),
																		z.literal('std_dev'),
																		z.literal('range'),
																		z.literal('count'),
																		z.literal('count_empty'),
																		z.literal('count_filled'),
																		z.literal('count_unique'),
																		z.literal('percent_empty'),
																		z.literal('percent_filled'),
																		z.literal('percent_unique'),
																		z.literal('none'),
																		z.literal('attachment_size'),
																		z.literal('checked'),
																		z.literal('unchecked'),
																		z.literal('percent_checked'),
																		z.literal('percent_unchecked'),
																		z.literal('earliest_date'),
																		z.literal('latest_date'),
																		z.literal('date_range'),
																		z.literal('month_range'),
																	])
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
											})
											.strict(),
									)
									.optional(),
								show_empty_parents: z.boolean().optional(),
								row_height: z
									.union([
										z.literal('short'),
										z.literal('medium'),
										z.literal('tall'),
										z.literal('extra'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
			]),
		),
	},
	viewUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}',
		operationId: 'view-update',
		description:
			'Update view. Note: View APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
				body: z.intersection(
					z.intersection(
						z
							.object({
								title: z.string().optional(),
								lock_type: z
									.union([
										z.literal('collaborative'),
										z.literal('locked'),
										z.literal('personal'),
									])
									.optional(),
								description: z.string().optional(),
							})
							.passthrough(),
						z.union([
							z
								.object({
									type: z.literal('grid').optional(),
									options: z
										.object({
											groups: z
												.array(
													z
														.object({
															field_id: z.string(),
															direction: z
																.union([z.literal('asc'), z.literal('desc')])
																.optional(),
														})
														.strict(),
												)
												.max(5)
												.optional(),
											row_height: z
												.union([
													z.literal('short'),
													z.literal('medium'),
													z.literal('tall'),
													z.literal('extra'),
												])
												.optional(),
										})
										.strict()
										.optional(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('gallery').optional(),
									options: z
										.object({ cover_field_id: z.string().optional() })
										.strict()
										.optional(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('kanban').optional(),
									options: z
										.object({
											stack_by: z
												.object({
													field_id: z.string(),
													stack_order: z.array(z.string()).optional(),
												})
												.strict(),
											cover_field_id: z.string().optional(),
										})
										.strict()
										.optional(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('calendar').optional(),
									options: z
										.object({
											date_ranges: z.array(
												z
													.object({
														start_date_field_id: z.string(),
														end_date_field_id: z.string().optional(),
														label: z.string().max(40).optional(),
													})
													.strict(),
											),
										})
										.strict()
										.optional(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('timeline').optional(),
									options: z
										.object({
											date_ranges: z
												.array(
													z
														.object({
															start_date_field_id: z.string(),
															end_date_field_id: z
																.string()
																.nullable()
																.optional(),
														})
														.strict(),
												)
												.min(1)
												.optional(),
										})
										.strict()
										.optional(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('gantt').optional(),
									options: z
										.object({
											date_dependency: z
												.union([
													z
														.object({
															dates: z
																.object({
																	start_field_id: z.string(),
																	end_field_id: z.string(),
																})
																.strict()
																.optional(),
															duration_field_id: z
																.string()
																.nullable()
																.optional(),
															dependency: z
																.object({
																	linkrow_field_id: z.string(),
																	linkrow_role: z.union([
																		z.literal('predecessors'),
																		z.literal('successors'),
																	]),
																	connection_type: z.union([
																		z.literal('end-to-start'),
																		z.literal('end-to-end'),
																		z.literal('start-to-end'),
																		z.literal('start-to-start'),
																	]),
																	buffer_type: z.union([
																		z.literal('flexible'),
																		z.literal('fixed'),
																		z.literal('none'),
																	]),
																	buffer_days: z.number().int().min(0),
																})
																.strict()
																.optional(),
															include_weekends: z.boolean().optional(),
															is_active: z.boolean().optional(),
														})
														.strict(),
													z.null(),
												])
												.optional(),
										})
										.strict()
										.optional(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('map').optional(),
									options: z
										.object({ geo_data_field_id: z.string().optional() })
										.strict()
										.optional(),
									sorts: z
										.array(
											z
												.object({
													field_id: z.string(),
													direction: z
														.union([z.literal('asc'), z.literal('desc')])
														.optional(),
													order_by: z
														.union([
															z.literal('alphabetical'),
															z.literal('option_order'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									filters: z
										.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											z
												.object({
													id: z.string(),
													parent_id: z.string().optional(),
													group_operator: z.union([
														z.literal('AND'),
														z.literal('OR'),
													]),
													enabled: z.boolean().optional(),
													filters: z.array(
														z.union([
															z
																.object({
																	id: z.string().optional(),
																	parent_id: z.string().optional(),
																	field_id: z.string(),
																	operator: z.string(),
																	sub_operator: z
																		.string()
																		.nullable()
																		.optional(),
																	value: z
																		.union([
																			z.string(),
																			z.number(),
																			z.boolean(),
																		])
																		.nullable()
																		.optional(),
																	enabled: z.boolean().optional(),
																	timezone: z.string().nullable().optional(),
																})
																.strict(),
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														]),
													),
												})
												.strict(),
										])
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
									row_coloring: z
										.union([
											z
												.object({
													mode: z.literal('filter'),
													conditions: z.array(
														z
															.object({
																apply_as_row_background: z.boolean().optional(),
																color: z.string().optional(),
																filters: z
																	.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.strict(),
																		z
																			.object({
																				id: z.string(),
																				parent_id: z.string().optional(),
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				enabled: z.boolean().optional(),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.strict(),
																						/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																					]),
																				),
																			})
																			.strict(),
																	])
																	.optional(),
															})
															.strict(),
													),
												})
												.strict(),
											z
												.object({
													mode: z.literal('select'),
													field_id: z.string(),
													apply_as_row_background: z.boolean().optional(),
												})
												.strict(),
										])
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('form').optional(),
									options: z
										.object({
											form_title: z.string().optional(),
											form_description: z.string().optional(),
											thank_you_message: z.string().optional(),
											form_redirect_after_secs: z.number().int().optional(),
											show_submit_another_button: z.boolean().optional(),
											reset_form_after_submit: z.boolean().optional(),
											save_draft_to_browser: z.boolean().optional(),
											form_hide_banner: z.boolean().optional(),
											form_hide_branding: z.boolean().optional(),
											banner: z
												.union([
													z.string(),
													z
														.object({
															url: z.string().optional(),
															path: z.string().optional(),
															title: z.string().optional(),
															mimetype: z.string().optional(),
															size: z.number().optional(),
															icon: z.string().optional(),
															signedUrl: z.string().optional(),
															signedPath: z.string().optional(),
														})
														.strict(),
													z.null(),
												])
												.optional(),
											logo: z
												.union([
													z.string(),
													z
														.object({
															url: z.string().optional(),
															path: z.string().optional(),
															title: z.string().optional(),
															mimetype: z.string().optional(),
															size: z.number().optional(),
															icon: z.string().optional(),
															signedUrl: z.string().optional(),
															signedPath: z.string().optional(),
														})
														.strict(),
													z.null(),
												])
												.optional(),
											form_background_color: z.string().optional(),
											redirect_url: z.string().optional(),
											submit_button_label: z.string().optional(),
											send_response_email_to: z.string().optional(),
											fields_by_id: z
												.record(
													z.string(),
													z
														.object({
															alias: z.string().optional(),
															description: z.string().optional(),
															required: z.boolean().optional(),
															allow_scanner_input: z.boolean().optional(),
															is_list: z.boolean().optional(),
															is_limit_option: z.boolean().optional(),
															validators: z
																.array(
																	z
																		.object({
																			type: z.union([
																				z.literal('minLength'),
																				z.literal('maxLength'),
																				z.literal('startsWith'),
																				z.literal('endsWith'),
																				z.literal('includes'),
																				z.literal('notIncludes'),
																				z.literal('regex'),
																				z.literal('email'),
																				z.literal('businessEmail'),
																				z.literal('phoneNumber'),
																				z.literal('url'),
																				z.literal('min'),
																				z.literal('max'),
																				z.literal('minDate'),
																				z.literal('maxDate'),
																				z.literal('minTime'),
																				z.literal('maxTime'),
																				z.literal('minYear'),
																				z.literal('maxYear'),
																				z.literal('minSelected'),
																				z.literal('maxSelected'),
																				z.literal('fileTypes'),
																				z.literal('fileSize'),
																				z.literal('fileCount'),
																			]),
																			value: z
																				.union([
																					z.string(),
																					z.number(),
																					z.array(NocoDBJsonSchema),
																				])
																				.nullable()
																				.optional(),
																			message: z.string().optional(),
																			regex: z.string().optional(),
																			unit: z
																				.union([
																					z.literal('KB'),
																					z.literal('MB'),
																				])
																				.optional(),
																		})
																		.strict(),
																)
																.optional(),
														})
														.strict(),
												)
												.optional(),
										})
										.strict()
										.optional(),
									fields: z
										.array(
											z
												.object({
													field_id: z.string(),
													show: z.boolean(),
													width: z.number().int().optional(),
													aggregation: z
														.union([
															z.literal('sum'),
															z.literal('min'),
															z.literal('max'),
															z.literal('avg'),
															z.literal('median'),
															z.literal('std_dev'),
															z.literal('range'),
															z.literal('count'),
															z.literal('count_empty'),
															z.literal('count_filled'),
															z.literal('count_unique'),
															z.literal('percent_empty'),
															z.literal('percent_filled'),
															z.literal('percent_unique'),
															z.literal('none'),
															z.literal('attachment_size'),
															z.literal('checked'),
															z.literal('unchecked'),
															z.literal('percent_checked'),
															z.literal('percent_unchecked'),
															z.literal('earliest_date'),
															z.literal('latest_date'),
															z.literal('date_range'),
															z.literal('month_range'),
														])
														.optional(),
												})
												.strict(),
										)
										.optional(),
								})
								.passthrough(),
							z
								.object({
									type: z.literal('list').optional(),
									options: z
										.object({
											levels: z
												.array(
													z
														.object({
															level: z.number(),
															table_id: z.string(),
															link_field_id: z.string().nullable().optional(),
															filters: z
																.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z
																				.union([
																					z.string(),
																					z.number(),
																					z.boolean(),
																				])
																				.nullable()
																				.optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.strict(),
																	z
																		.object({
																			group_operator: z.union([
																				z.literal('AND'),
																				z.literal('OR'),
																			]),
																			filters: z.array(
																				z.union([
																					z
																						.object({
																							id: z.string().optional(),
																							parent_id: z.string().optional(),
																							field_id: z.string(),
																							operator: z.string(),
																							sub_operator: z
																								.string()
																								.nullable()
																								.optional(),
																							value: z
																								.union([
																									z.string(),
																									z.number(),
																									z.boolean(),
																								])
																								.nullable()
																								.optional(),
																							enabled: z.boolean().optional(),
																							timezone: z
																								.string()
																								.nullable()
																								.optional(),
																						})
																						.strict(),
																					z
																						.object({
																							group_operator: z.union([
																								z.literal('AND'),
																								z.literal('OR'),
																							]),
																							filters: z.array(
																								z.union([
																									z
																										.object({
																											id: z.string().optional(),
																											parent_id: z
																												.string()
																												.optional(),
																											field_id: z.string(),
																											operator: z.string(),
																											sub_operator: z
																												.string()
																												.nullable()
																												.optional(),
																											value: z
																												.union([
																													z.string(),
																													z.number(),
																													z.boolean(),
																												])
																												.nullable()
																												.optional(),
																											enabled: z
																												.boolean()
																												.optional(),
																											timezone: z
																												.string()
																												.nullable()
																												.optional(),
																										})
																										.strict(),
																									z
																										.object({
																											group_operator: z.union([
																												z.literal('AND'),
																												z.literal('OR'),
																											]),
																											filters: z.array(
																												z
																													.object({
																														id: z
																															.string()
																															.optional(),
																														parent_id: z
																															.string()
																															.optional(),
																														field_id:
																															z.string(),
																														operator:
																															z.string(),
																														sub_operator: z
																															.string()
																															.nullable()
																															.optional(),
																														value: z
																															.union([
																																z.string(),
																																z.number(),
																																z.boolean(),
																															])
																															.nullable()
																															.optional(),
																														enabled: z
																															.boolean()
																															.optional(),
																														timezone: z
																															.string()
																															.nullable()
																															.optional(),
																													})
																													.strict(),
																											),
																										})
																										.strict(),
																								]),
																							),
																						})
																						.strict(),
																				]),
																			),
																		})
																		.strict(),
																])
																.optional(),
															sorts: z
																.array(
																	z
																		.object({
																			field_id: z.string(),
																			direction: z
																				.union([
																					z.literal('asc'),
																					z.literal('desc'),
																				])
																				.optional(),
																			order_by: z
																				.union([
																					z.literal('alphabetical'),
																					z.literal('option_order'),
																				])
																				.optional(),
																		})
																		.strict(),
																)
																.optional(),
															fields: z
																.array(
																	z
																		.object({
																			field_id: z.string(),
																			show: z.boolean(),
																			width: z.number().int().optional(),
																			aggregation: z
																				.union([
																					z.literal('sum'),
																					z.literal('min'),
																					z.literal('max'),
																					z.literal('avg'),
																					z.literal('median'),
																					z.literal('std_dev'),
																					z.literal('range'),
																					z.literal('count'),
																					z.literal('count_empty'),
																					z.literal('count_filled'),
																					z.literal('count_unique'),
																					z.literal('percent_empty'),
																					z.literal('percent_filled'),
																					z.literal('percent_unique'),
																					z.literal('none'),
																					z.literal('attachment_size'),
																					z.literal('checked'),
																					z.literal('unchecked'),
																					z.literal('percent_checked'),
																					z.literal('percent_unchecked'),
																					z.literal('earliest_date'),
																					z.literal('latest_date'),
																					z.literal('date_range'),
																					z.literal('month_range'),
																				])
																				.optional(),
																		})
																		.strict(),
																)
																.optional(),
														})
														.strict(),
												)
												.optional(),
											show_empty_parents: z.boolean().optional(),
											row_height: z
												.union([
													z.literal('short'),
													z.literal('medium'),
													z.literal('tall'),
													z.literal('extra'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
						]),
					),
					z
						.object({
							title: NocoDBJsonSchema.optional(),
							lock_type: NocoDBJsonSchema.optional(),
							description: NocoDBJsonSchema.optional(),
							type: NocoDBJsonSchema.optional(),
							options: NocoDBJsonSchema.optional(),
							sorts: NocoDBJsonSchema.optional(),
							filters: NocoDBJsonSchema.optional(),
							fields: NocoDBJsonSchema.optional(),
							row_coloring: NocoDBJsonSchema.optional(),
						})
						.strict(),
				),
			})
			.strict(),
		outputSchema: z.intersection(
			z.intersection(
				z.intersection(
					z
						.object({ id: z.string(), table_id: z.string().optional() })
						.passthrough(),
					z
						.object({
							title: z.string(),
							type: z.union([
								z.literal('grid'),
								z.literal('gallery'),
								z.literal('kanban'),
								z.literal('calendar'),
								z.literal('map'),
								z.literal('form'),
								z.literal('timeline'),
								z.literal('gantt'),
								z.literal('list'),
							]),
							lock_type: z
								.union([
									z.literal('collaborative'),
									z.literal('locked'),
									z.literal('personal'),
								])
								.optional(),
							description: z.string().optional(),
						})
						.passthrough(),
				),
				z
					.object({
						created_by: z.string().optional(),
						owned_by: z.string().optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.passthrough(),
			),
			z.union([
				z
					.object({
						type: z.literal('grid').optional(),
						options: z
							.object({
								groups: z
									.array(
										z
											.object({
												field_id: z.string(),
												direction: z
													.union([z.literal('asc'), z.literal('desc')])
													.optional(),
											})
											.passthrough(),
									)
									.max(5)
									.optional(),
								row_height: z
									.union([
										z.literal('short'),
										z.literal('medium'),
										z.literal('tall'),
										z.literal('extra'),
									])
									.optional(),
							})
							.passthrough()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('gallery').optional(),
						options: z
							.object({ cover_field_id: z.string().optional() })
							.passthrough()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('kanban').optional(),
						options: z
							.object({
								stack_by: z
									.object({
										field_id: z.string(),
										stack_order: z.array(z.string()).optional(),
									})
									.passthrough(),
								cover_field_id: z.string().optional(),
							})
							.passthrough(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('calendar').optional(),
						options: z
							.object({
								date_ranges: z.array(
									z
										.object({
											start_date_field_id: z.string(),
											end_date_field_id: z.string().optional(),
											label: z.string().max(40).optional(),
										})
										.passthrough(),
								),
							})
							.passthrough(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('timeline').optional(),
						options: z
							.object({
								date_ranges: z
									.array(
										z
											.object({
												start_date_field_id: z.string(),
												end_date_field_id: z.string().nullable().optional(),
											})
											.strict(),
									)
									.min(1)
									.optional(),
							})
							.strict(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('gantt').optional(),
						options: z
							.object({
								date_dependency: z
									.union([
										z
											.object({
												dates: z
													.object({
														start_field_id: z.string(),
														end_field_id: z.string(),
													})
													.strict()
													.optional(),
												duration_field_id: z.string().nullable().optional(),
												dependency: z
													.object({
														linkrow_field_id: z.string(),
														linkrow_role: z.union([
															z.literal('predecessors'),
															z.literal('successors'),
														]),
														connection_type: z.union([
															z.literal('end-to-start'),
															z.literal('end-to-end'),
															z.literal('start-to-end'),
															z.literal('start-to-start'),
														]),
														buffer_type: z.union([
															z.literal('flexible'),
															z.literal('fixed'),
															z.literal('none'),
														]),
														buffer_days: z.number().int().min(0),
													})
													.strict()
													.optional(),
												include_weekends: z.boolean().optional(),
												is_active: z.boolean().optional(),
											})
											.strict(),
										z.null(),
									])
									.optional(),
							})
							.strict()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('map').optional(),
						options: z
							.object({ geo_data_field_id: z.string().optional() })
							.strict()
							.optional(),
						sorts: z
							.array(
								z
									.object({
										field_id: z.string(),
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										order_by: z
											.union([
												z.literal('alphabetical'),
												z.literal('option_order'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						filters: z
							.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								z
									.object({
										id: z.string(),
										parent_id: z.string().optional(),
										group_operator: z.union([
											z.literal('AND'),
											z.literal('OR'),
										]),
										enabled: z.boolean().optional(),
										filters: z.array(
											z.union([
												z
													.object({
														id: z.string().optional(),
														parent_id: z.string().optional(),
														field_id: z.string(),
														operator: z.string(),
														sub_operator: z.string().nullable().optional(),
														value: z.string().nullable().optional(),
														enabled: z.boolean().optional(),
														timezone: z.string().nullable().optional(),
													})
													.passthrough(),
												/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
											]),
										),
									})
									.passthrough(),
							])
							.optional(),
						fields: z
							.array(
								z
									.object({
										field_id: z.string(),
										show: z.boolean(),
										width: z.number().int().optional(),
										aggregation: z
											.union([
												z.literal('sum'),
												z.literal('min'),
												z.literal('max'),
												z.literal('avg'),
												z.literal('median'),
												z.literal('std_dev'),
												z.literal('range'),
												z.literal('count'),
												z.literal('count_empty'),
												z.literal('count_filled'),
												z.literal('count_unique'),
												z.literal('percent_empty'),
												z.literal('percent_filled'),
												z.literal('percent_unique'),
												z.literal('none'),
												z.literal('attachment_size'),
												z.literal('checked'),
												z.literal('unchecked'),
												z.literal('percent_checked'),
												z.literal('percent_unchecked'),
												z.literal('earliest_date'),
												z.literal('latest_date'),
												z.literal('date_range'),
												z.literal('month_range'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						row_coloring: z
							.union([
								z
									.object({
										mode: z.literal('filter'),
										conditions: z.array(
											z
												.object({
													id: z.string().optional(),
													apply_as_row_background: z.boolean().optional(),
													color: z.string().optional(),
													filters: z
														.object({
															id: z.string(),
															parent_id: z.string().optional(),
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															enabled: z.boolean().optional(),
															filters: z.array(
																z.union([
																	z
																		.object({
																			id: z.string().optional(),
																			parent_id: z.string().optional(),
																			field_id: z.string(),
																			operator: z.string(),
																			sub_operator: z
																				.string()
																				.nullable()
																				.optional(),
																			value: z.string().nullable().optional(),
																			enabled: z.boolean().optional(),
																			timezone: z
																				.string()
																				.nullable()
																				.optional(),
																		})
																		.passthrough(),
																	/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																]),
															),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
										),
									})
									.passthrough(),
								z
									.object({
										mode: z.literal('select'),
										field_id: z.string(),
										apply_as_row_background: z.boolean().optional(),
									})
									.passthrough(),
							])
							.optional(),
					})
					.passthrough(),
				z
					.object({
						type: z.literal('list').optional(),
						options: z
							.object({
								levels: z
									.array(
										z
											.object({
												level: z.number(),
												table_id: z.string(),
												link_field_id: z.string().nullable().optional(),
												filters: z
													.union([
														z
															.object({
																id: z.string().optional(),
																parent_id: z.string().optional(),
																field_id: z.string(),
																operator: z.string(),
																sub_operator: z.string().nullable().optional(),
																value: z
																	.union([z.string(), z.number(), z.boolean()])
																	.nullable()
																	.optional(),
																enabled: z.boolean().optional(),
																timezone: z.string().nullable().optional(),
															})
															.passthrough(),
														z
															.object({
																group_operator: z.union([
																	z.literal('AND'),
																	z.literal('OR'),
																]),
																filters: z.array(
																	z.union([
																		z
																			.object({
																				id: z.string().optional(),
																				parent_id: z.string().optional(),
																				field_id: z.string(),
																				operator: z.string(),
																				sub_operator: z
																					.string()
																					.nullable()
																					.optional(),
																				value: z
																					.union([
																						z.string(),
																						z.number(),
																						z.boolean(),
																					])
																					.nullable()
																					.optional(),
																				enabled: z.boolean().optional(),
																				timezone: z
																					.string()
																					.nullable()
																					.optional(),
																			})
																			.passthrough(),
																		z
																			.object({
																				group_operator: z.union([
																					z.literal('AND'),
																					z.literal('OR'),
																				]),
																				filters: z.array(
																					z.union([
																						z
																							.object({
																								id: z.string().optional(),
																								parent_id: z
																									.string()
																									.optional(),
																								field_id: z.string(),
																								operator: z.string(),
																								sub_operator: z
																									.string()
																									.nullable()
																									.optional(),
																								value: z
																									.union([
																										z.string(),
																										z.number(),
																										z.boolean(),
																									])
																									.nullable()
																									.optional(),
																								enabled: z.boolean().optional(),
																								timezone: z
																									.string()
																									.nullable()
																									.optional(),
																							})
																							.passthrough(),
																						z
																							.object({
																								group_operator: z.union([
																									z.literal('AND'),
																									z.literal('OR'),
																								]),
																								filters: z.array(
																									z
																										.object({
																											id: z.string().optional(),
																											parent_id: z
																												.string()
																												.optional(),
																											field_id: z.string(),
																											operator: z.string(),
																											sub_operator: z
																												.string()
																												.nullable()
																												.optional(),
																											value: z
																												.union([
																													z.string(),
																													z.number(),
																													z.boolean(),
																												])
																												.nullable()
																												.optional(),
																											enabled: z
																												.boolean()
																												.optional(),
																											timezone: z
																												.string()
																												.nullable()
																												.optional(),
																										})
																										.passthrough(),
																								),
																							})
																							.passthrough(),
																					]),
																				),
																			})
																			.passthrough(),
																	]),
																),
															})
															.passthrough(),
													])
													.optional(),
												sorts: z
													.array(
														z
															.object({
																field_id: z.string(),
																direction: z
																	.union([z.literal('asc'), z.literal('desc')])
																	.optional(),
																order_by: z
																	.union([
																		z.literal('alphabetical'),
																		z.literal('option_order'),
																	])
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																show: z.boolean(),
																width: z.number().int().optional(),
																aggregation: z
																	.union([
																		z.literal('sum'),
																		z.literal('min'),
																		z.literal('max'),
																		z.literal('avg'),
																		z.literal('median'),
																		z.literal('std_dev'),
																		z.literal('range'),
																		z.literal('count'),
																		z.literal('count_empty'),
																		z.literal('count_filled'),
																		z.literal('count_unique'),
																		z.literal('percent_empty'),
																		z.literal('percent_filled'),
																		z.literal('percent_unique'),
																		z.literal('none'),
																		z.literal('attachment_size'),
																		z.literal('checked'),
																		z.literal('unchecked'),
																		z.literal('percent_checked'),
																		z.literal('percent_unchecked'),
																		z.literal('earliest_date'),
																		z.literal('latest_date'),
																		z.literal('date_range'),
																		z.literal('month_range'),
																	])
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
											})
											.strict(),
									)
									.optional(),
								show_empty_parents: z.boolean().optional(),
								row_height: z
									.union([
										z.literal('short'),
										z.literal('medium'),
										z.literal('tall'),
										z.literal('extra'),
									])
									.optional(),
							})
							.strict()
							.optional(),
					})
					.passthrough(),
			]),
		),
	},
	viewDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}',
		operationId: 'view-delete',
		description:
			'Delete view. Note: View APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z.undefined(),
	},
	viewFiltersList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}/filters',
		operationId: 'view-filters-list',
		description: 'List view filters',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				list: z
					.object({
						id: z.string(),
						parent_id: z.string().optional(),
						group_operator: z.union([z.literal('AND'), z.literal('OR')]),
						enabled: z.boolean().optional(),
						filters: z.array(
							z.union([
								z
									.object({
										id: z.string().optional(),
										parent_id: z.string().optional(),
										field_id: z.string(),
										operator: z.string(),
										sub_operator: z.string().nullable().optional(),
										value: z.string().nullable().optional(),
										enabled: z.boolean().optional(),
										timezone: z.string().nullable().optional(),
									})
									.passthrough(),
								/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
							]),
						),
					})
					.passthrough()
					.optional(),
			})
			.passthrough(),
	},
	viewFilterCreate: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}/filters',
		operationId: 'view-filter-create',
		description: 'Create filter',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
				body: z.union([
					z
						.object({
							id: z.string().optional(),
							parent_id: z.string().optional(),
							field_id: z.string(),
							operator: z.string(),
							sub_operator: z.string().nullable().optional(),
							value: z
								.union([z.string(), z.number(), z.boolean()])
								.nullable()
								.optional(),
							enabled: z.boolean().optional(),
							timezone: z.string().nullable().optional(),
						})
						.strict(),
					z
						.object({
							group_operator: z.union([z.literal('AND'), z.literal('OR')]),
							filters: z.array(
								z.union([
									z
										.object({
											id: z.string().optional(),
											parent_id: z.string().optional(),
											field_id: z.string(),
											operator: z.string(),
											sub_operator: z.string().nullable().optional(),
											value: z
												.union([z.string(), z.number(), z.boolean()])
												.nullable()
												.optional(),
											enabled: z.boolean().optional(),
											timezone: z.string().nullable().optional(),
										})
										.strict(),
									z
										.object({
											group_operator: z.union([
												z.literal('AND'),
												z.literal('OR'),
											]),
											filters: z.array(
												z.union([
													z
														.object({
															id: z.string().optional(),
															parent_id: z.string().optional(),
															field_id: z.string(),
															operator: z.string(),
															sub_operator: z.string().nullable().optional(),
															value: z
																.union([z.string(), z.number(), z.boolean()])
																.nullable()
																.optional(),
															enabled: z.boolean().optional(),
															timezone: z.string().nullable().optional(),
														})
														.strict(),
													z
														.object({
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															filters: z.array(
																z
																	.object({
																		id: z.string().optional(),
																		parent_id: z.string().optional(),
																		field_id: z.string(),
																		operator: z.string(),
																		sub_operator: z
																			.string()
																			.nullable()
																			.optional(),
																		value: z
																			.union([
																				z.string(),
																				z.number(),
																				z.boolean(),
																			])
																			.nullable()
																			.optional(),
																		enabled: z.boolean().optional(),
																		timezone: z.string().nullable().optional(),
																	})
																	.strict(),
															),
														})
														.strict(),
												]),
											),
										})
										.strict(),
								]),
							),
						})
						.strict(),
				]),
			})
			.strict(),
		outputSchema: z.union([
			z
				.object({
					id: z.string().optional(),
					parent_id: z.string().optional(),
					field_id: z.string(),
					operator: z.string(),
					sub_operator: z.string().nullable().optional(),
					value: z.string().nullable().optional(),
					enabled: z.boolean().optional(),
					timezone: z.string().nullable().optional(),
				})
				.passthrough(),
			z
				.object({
					id: z.string(),
					parent_id: z.string().optional(),
					group_operator: z.union([z.literal('AND'), z.literal('OR')]),
					enabled: z.boolean().optional(),
					filters: z.array(
						z.union([
							z
								.object({
									id: z.string().optional(),
									parent_id: z.string().optional(),
									field_id: z.string(),
									operator: z.string(),
									sub_operator: z.string().nullable().optional(),
									value: z.string().nullable().optional(),
									enabled: z.boolean().optional(),
									timezone: z.string().nullable().optional(),
								})
								.passthrough(),
							/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
						]),
					),
				})
				.passthrough(),
		]),
	},
	viewFilterReplace: {
		method: 'PUT',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}/filters',
		operationId: 'view-filter-replace',
		description: 'Replace filter',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
				body: z.union([
					z
						.object({
							id: z.string().optional(),
							parent_id: z.string().optional(),
							field_id: z.string(),
							operator: z.string(),
							sub_operator: z.string().nullable().optional(),
							value: z
								.union([z.string(), z.number(), z.boolean()])
								.nullable()
								.optional(),
							enabled: z.boolean().optional(),
							timezone: z.string().nullable().optional(),
						})
						.strict(),
					z
						.object({
							group_operator: z.union([z.literal('AND'), z.literal('OR')]),
							filters: z.array(
								z.union([
									z
										.object({
											id: z.string().optional(),
											parent_id: z.string().optional(),
											field_id: z.string(),
											operator: z.string(),
											sub_operator: z.string().nullable().optional(),
											value: z
												.union([z.string(), z.number(), z.boolean()])
												.nullable()
												.optional(),
											enabled: z.boolean().optional(),
											timezone: z.string().nullable().optional(),
										})
										.strict(),
									z
										.object({
											group_operator: z.union([
												z.literal('AND'),
												z.literal('OR'),
											]),
											filters: z.array(
												z.union([
													z
														.object({
															id: z.string().optional(),
															parent_id: z.string().optional(),
															field_id: z.string(),
															operator: z.string(),
															sub_operator: z.string().nullable().optional(),
															value: z
																.union([z.string(), z.number(), z.boolean()])
																.nullable()
																.optional(),
															enabled: z.boolean().optional(),
															timezone: z.string().nullable().optional(),
														})
														.strict(),
													z
														.object({
															group_operator: z.union([
																z.literal('AND'),
																z.literal('OR'),
															]),
															filters: z.array(
																z
																	.object({
																		id: z.string().optional(),
																		parent_id: z.string().optional(),
																		field_id: z.string(),
																		operator: z.string(),
																		sub_operator: z
																			.string()
																			.nullable()
																			.optional(),
																		value: z
																			.union([
																				z.string(),
																				z.number(),
																				z.boolean(),
																			])
																			.nullable()
																			.optional(),
																		enabled: z.boolean().optional(),
																		timezone: z.string().nullable().optional(),
																	})
																	.strict(),
															),
														})
														.strict(),
												]),
											),
										})
										.strict(),
								]),
							),
						})
						.strict(),
				]),
			})
			.strict(),
		outputSchema: z.union([
			z
				.object({
					id: z.string().optional(),
					parent_id: z.string().optional(),
					field_id: z.string(),
					operator: z.string(),
					sub_operator: z.string().nullable().optional(),
					value: z.string().nullable().optional(),
					enabled: z.boolean().optional(),
					timezone: z.string().nullable().optional(),
				})
				.passthrough(),
			z
				.object({
					id: z.string(),
					parent_id: z.string().optional(),
					group_operator: z.union([z.literal('AND'), z.literal('OR')]),
					enabled: z.boolean().optional(),
					filters: z.array(
						z.union([
							z
								.object({
									id: z.string().optional(),
									parent_id: z.string().optional(),
									field_id: z.string(),
									operator: z.string(),
									sub_operator: z.string().nullable().optional(),
									value: z.string().nullable().optional(),
									enabled: z.boolean().optional(),
									timezone: z.string().nullable().optional(),
								})
								.passthrough(),
							/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
						]),
					),
				})
				.passthrough(),
		]),
	},
	viewFilterUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}/filters',
		operationId: 'view-filter-update',
		description: 'Update filter',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
				body: z.intersection(
					z.intersection(
						z.object({ id: z.string() }).passthrough(),
						z.union([
							z
								.object({
									id: z.string().optional(),
									parent_id: z.string().optional(),
									field_id: z.string(),
									operator: z.string(),
									sub_operator: z.string().nullable().optional(),
									value: z
										.union([z.string(), z.number(), z.boolean()])
										.nullable()
										.optional(),
									enabled: z.boolean().optional(),
									timezone: z.string().nullable().optional(),
								})
								.passthrough(),
							z
								.object({
									id: z.string(),
									parent_id: z.string().optional(),
									group_operator: z.union([z.literal('AND'), z.literal('OR')]),
									enabled: z.boolean().optional(),
									filters: z.array(
										z.union([
											z
												.object({
													id: z.string().optional(),
													parent_id: z.string().optional(),
													field_id: z.string(),
													operator: z.string(),
													sub_operator: z.string().nullable().optional(),
													value: z
														.union([z.string(), z.number(), z.boolean()])
														.nullable()
														.optional(),
													enabled: z.boolean().optional(),
													timezone: z.string().nullable().optional(),
												})
												.strict(),
											/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
										]),
									),
								})
								.passthrough(),
						]),
					),
					z
						.object({
							id: NocoDBJsonSchema.optional(),
							parent_id: NocoDBJsonSchema.optional(),
							field_id: NocoDBJsonSchema.optional(),
							operator: NocoDBJsonSchema.optional(),
							sub_operator: NocoDBJsonSchema.optional(),
							value: NocoDBJsonSchema.optional(),
							enabled: NocoDBJsonSchema.optional(),
							timezone: NocoDBJsonSchema.optional(),
							group_operator: NocoDBJsonSchema.optional(),
							filters: NocoDBJsonSchema.optional(),
						})
						.strict(),
				),
			})
			.strict(),
		outputSchema: z.union([
			z
				.object({
					id: z.string().optional(),
					parent_id: z.string().optional(),
					field_id: z.string(),
					operator: z.string(),
					sub_operator: z.string().nullable().optional(),
					value: z.string().nullable().optional(),
					enabled: z.boolean().optional(),
					timezone: z.string().nullable().optional(),
				})
				.passthrough(),
			z
				.object({
					id: z.string(),
					parent_id: z.string().optional(),
					group_operator: z.union([z.literal('AND'), z.literal('OR')]),
					enabled: z.boolean().optional(),
					filters: z.array(
						z.union([
							z
								.object({
									id: z.string().optional(),
									parent_id: z.string().optional(),
									field_id: z.string(),
									operator: z.string(),
									sub_operator: z.string().nullable().optional(),
									value: z.string().nullable().optional(),
									enabled: z.boolean().optional(),
									timezone: z.string().nullable().optional(),
								})
								.passthrough(),
							/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
						]),
					),
				})
				.passthrough(),
		]),
	},
	viewFilterDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}/filters',
		operationId: 'view-filter-delete',
		description: 'Delete filter',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
				body: z.object({ id: z.string() }).strict(),
			})
			.strict(),
		outputSchema:
			/* NocoDB documents these values as user-defined JSON keys. */ z.record(
				z.string(),
				NocoDBJsonSchema,
			),
	},
	viewSortsList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}/sorts',
		operationId: 'view-sorts-list',
		description: 'List view sorts',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							field_id: z.string(),
							direction: z.union([z.literal('asc'), z.literal('desc')]),
							order_by: z
								.union([z.literal('alphabetical'), z.literal('option_order')])
								.optional(),
							enabled: z.boolean().nullable().optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	viewSortCreate: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}/sorts',
		operationId: 'view-sort-create',
		description: 'Add sort',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
				body: z
					.object({
						field_id: z.string(),
						direction: z
							.union([z.literal('asc'), z.literal('desc')])
							.optional(),
						order_by: z
							.union([z.literal('alphabetical'), z.literal('option_order')])
							.optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				field_id: z.string(),
				direction: z.union([z.literal('asc'), z.literal('desc')]),
				order_by: z
					.union([z.literal('alphabetical'), z.literal('option_order')])
					.optional(),
				enabled: z.boolean().nullable().optional(),
			})
			.passthrough(),
	},
	viewSortUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}/sorts',
		operationId: 'view-sort-update',
		description: 'Update sort',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
				body: z
					.object({
						id: z.string(),
						field_id: z.string().optional(),
						direction: z
							.union([z.literal('asc'), z.literal('desc')])
							.optional(),
						order_by: z
							.union([z.literal('alphabetical'), z.literal('option_order')])
							.optional(),
						enabled: z.boolean().nullable().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				field_id: z.string(),
				direction: z.union([z.literal('asc'), z.literal('desc')]),
				order_by: z
					.union([z.literal('alphabetical'), z.literal('option_order')])
					.optional(),
				enabled: z.boolean().nullable().optional(),
			})
			.passthrough(),
	},
	viewSortDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/views/{viewId}/sorts',
		operationId: 'view-sort-delete',
		description: 'Delete sort',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), viewId: z.string() }).strict(),
				body: z.object({ id: z.string() }).strict(),
			})
			.strict(),
		outputSchema:
			/* NocoDB documents these values as user-defined JSON keys. */ z.record(
				z.string(),
				NocoDBJsonSchema,
			),
	},
	baseMembersList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}',
		operationId: 'base-members-list',
		description:
			'List base members. Notes: Base collaboration APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string() }).strict(),
				query: z.object({ 'include[]': z.literal('members') }).strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				meta: z.object({ icon_color: z.string().optional() }).passthrough(),
				created_at: z.string(),
				updated_at: z.string(),
				workspace_id: z.string(),
				sources: z
					.array(
						z
							.object({
								id: z.string(),
								title: z.string(),
								type: z.string(),
								is_schema_readonly: z.boolean(),
								is_data_readonly: z.boolean(),
								integration_id: z.string(),
							})
							.passthrough(),
					)
					.optional(),
				individual_members: z
					.object({
						base_members: z
							.array(
								z
									.object({
										user_id: z.string(),
										email: z.string(),
										display_name: z.string().optional(),
										created_at: z.string(),
										updated_at: z.string(),
										base_role: z.union([
											z.literal('owner'),
											z.literal('creator'),
											z.literal('editor'),
											z.literal('viewer'),
											z.literal('commenter'),
											z.literal('no-access'),
											z.literal('inherit'),
											z.literal('app-user'),
										]),
										workspace_role: z
											.union([
												z.literal('workspace-level-owner'),
												z.literal('workspace-level-creator'),
												z.literal('workspace-level-editor'),
												z.literal('workspace-level-viewer'),
												z.literal('workspace-level-commenter'),
												z.literal('workspace-level-no-access'),
												z.literal('workspace-level-inherit'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						workspace_members: z
							.array(
								z
									.object({
										email: z.string(),
										user_id: z.string(),
										created_at: z.string(),
										updated_at: z.string(),
										workspace_role: z.union([
											z.literal('workspace-level-owner'),
											z.literal('workspace-level-creator'),
											z.literal('workspace-level-editor'),
											z.literal('workspace-level-viewer'),
											z.literal('workspace-level-commenter'),
											z.literal('workspace-level-no-access'),
											z.literal('workspace-level-inherit'),
										]),
									})
									.passthrough(),
							)
							.optional(),
					})
					.passthrough()
					.optional(),
			})
			.passthrough(),
	},
	baseMembersInvite: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/members',
		operationId: 'base-members-invite',
		description:
			'Invite base members. Notes: Base collaboration APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string() }).strict(),
				body: z.array(
					z.union([
						z
							.object({
								base_role: z.union([
									z.literal('owner'),
									z.literal('creator'),
									z.literal('editor'),
									z.literal('viewer'),
									z.literal('commenter'),
									z.literal('no-access'),
								]),
								user_id: z.string(),
								user_name: z.string().optional(),
							})
							.strict(),
						z
							.object({
								base_role: z.union([
									z.literal('owner'),
									z.literal('creator'),
									z.literal('editor'),
									z.literal('viewer'),
									z.literal('commenter'),
									z.literal('no-access'),
								]),
								email: z.string(),
								user_name: z.string().optional(),
							})
							.strict(),
					]),
				),
			})
			.strict(),
		outputSchema: z.array(
			z
				.object({
					user_id: z.string(),
					email: z.string(),
					display_name: z.string().optional(),
					created_at: z.string(),
					updated_at: z.string(),
					base_role: z.union([
						z.literal('owner'),
						z.literal('creator'),
						z.literal('editor'),
						z.literal('viewer'),
						z.literal('commenter'),
						z.literal('no-access'),
						z.literal('inherit'),
						z.literal('app-user'),
					]),
				})
				.passthrough(),
		),
	},
	baseMembersUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}/members',
		operationId: 'base-members-update',
		description:
			'Update base members. Notes: Base collaboration APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string() }).strict(),
				body: z.array(
					z
						.object({
							user_id: z.string(),
							base_role: z.union([
								z.literal('owner'),
								z.literal('creator'),
								z.literal('editor'),
								z.literal('viewer'),
								z.literal('commenter'),
								z.literal('no-access'),
							]),
						})
						.strict(),
				),
			})
			.strict(),
		outputSchema: z.array(
			z
				.object({
					user_id: z.string(),
					email: z.string(),
					display_name: z.string().optional(),
					created_at: z.string(),
					updated_at: z.string(),
					base_role: z.union([
						z.literal('owner'),
						z.literal('creator'),
						z.literal('editor'),
						z.literal('viewer'),
						z.literal('commenter'),
						z.literal('no-access'),
						z.literal('inherit'),
						z.literal('app-user'),
					]),
				})
				.passthrough(),
		),
	},
	baseMembersDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/members',
		operationId: 'base-members-delete',
		description:
			'Delete base members. Notes: Base collaboration APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string() }).strict(),
				body: z.array(z.object({ user_id: z.string() }).strict()),
			})
			.strict(),
		outputSchema: z.undefined(),
	},
	permissionsList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/permissions',
		operationId: 'permissions-list',
		description:
			'List permissions. Note: Table and field permissions are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments. Listing grants works on every plan, so a downgraded workspace can still see the grants in place.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string() }).strict(),
				query: z
					.object({
						tableId: z.string().optional(),
						entity: z
							.union([z.literal('table'), z.literal('field')])
							.optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string().optional(),
							entity: z
								.union([z.literal('table'), z.literal('field')])
								.optional(),
							entity_id: z.string().optional(),
							permission: z
								.union([
									z.literal('TABLE_VISIBILITY'),
									z.literal('TABLE_RECORD_ADD'),
									z.literal('TABLE_RECORD_DELETE'),
									z.literal('TABLE_DATA_DOWNLOAD'),
									z.literal('RECORD_FIELD_EDIT'),
								])
								.optional(),
							granted_type: z
								.union([
									z.literal('role'),
									z.literal('user'),
									z.literal('nobody'),
								])
								.optional(),
							granted_role: z.string().nullable().optional(),
							subjects: z
								.array(
									z
										.object({
											type: z
												.union([
													z.literal('user'),
													z.literal('team'),
													z.literal('appTeam'),
													z.literal('agent'),
												])
												.optional(),
											id: z.string().optional(),
											hierarchy_scope: z
												.union([
													z.literal('self_only'),
													z.literal('self_and_descendants'),
												])
												.optional(),
										})
										.passthrough(),
								)
								.optional(),
							enforce_for_automation: z.boolean().optional(),
							enforce_for_form: z.boolean().optional(),
							created_by: z.string().optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	permissionSet: {
		method: 'PUT',
		path: '/api/v3/meta/bases/{baseId}/permissions',
		operationId: 'permission-set',
		description:
			'Set permission. Note: Table and field permissions are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments. Listing grants works on every plan, so a downgraded workspace can still see the grants in place.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string() }).strict(),
				body: z
					.object({
						entity: z.union([z.literal('table'), z.literal('field')]),
						entity_id: z.string(),
						permission: z.union([
							z.literal('TABLE_VISIBILITY'),
							z.literal('TABLE_RECORD_ADD'),
							z.literal('TABLE_RECORD_DELETE'),
							z.literal('TABLE_DATA_DOWNLOAD'),
							z.literal('RECORD_FIELD_EDIT'),
						]),
						granted_type: z.union([
							z.literal('role'),
							z.literal('user'),
							z.literal('nobody'),
						]),
						granted_role: z
							.union([z.literal('creator'), z.literal('editor')])
							.optional(),
						subjects: z
							.array(
								z
									.object({
										type: z.union([z.literal('user'), z.literal('team')]),
										id: z.string().optional(),
										email: z.string().optional(),
										hierarchy_scope: z
											.union([
												z.literal('self_only'),
												z.literal('self_and_descendants'),
											])
											.optional(),
									})
									.strict(),
							)
							.optional(),
						enforce_for_automation: z.boolean().optional(),
						enforce_for_form: z.boolean().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string().optional(),
				entity: z.union([z.literal('table'), z.literal('field')]).optional(),
				entity_id: z.string().optional(),
				permission: z
					.union([
						z.literal('TABLE_VISIBILITY'),
						z.literal('TABLE_RECORD_ADD'),
						z.literal('TABLE_RECORD_DELETE'),
						z.literal('TABLE_DATA_DOWNLOAD'),
						z.literal('RECORD_FIELD_EDIT'),
					])
					.optional(),
				granted_type: z
					.union([z.literal('role'), z.literal('user'), z.literal('nobody')])
					.optional(),
				granted_role: z.string().nullable().optional(),
				subjects: z
					.array(
						z
							.object({
								type: z
									.union([
										z.literal('user'),
										z.literal('team'),
										z.literal('appTeam'),
										z.literal('agent'),
									])
									.optional(),
								id: z.string().optional(),
								hierarchy_scope: z
									.union([
										z.literal('self_only'),
										z.literal('self_and_descendants'),
									])
									.optional(),
							})
							.passthrough(),
					)
					.optional(),
				enforce_for_automation: z.boolean().optional(),
				enforce_for_form: z.boolean().optional(),
				created_by: z.string().optional(),
			})
			.passthrough(),
	},
	permissionDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/permissions/{permissionId}',
		operationId: 'permission-delete',
		description:
			'Delete permission. Note: Table and field permissions are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments. Listing grants works on every plan, so a downgraded workspace can still see the grants in place.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z
					.object({ baseId: z.string(), permissionId: z.string() })
					.strict(),
			})
			.strict(),
		outputSchema: z.undefined(),
	},
	scriptsList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/scripts',
		operationId: 'scripts-list',
		description:
			'List Scripts. Note: Script APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({ path: z.object({ baseId: z.string() }).strict() })
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							title: z.string(),
							description: z.string().nullable().optional(),
							base_id: z.string(),
							workspace_id: z.string(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	scriptCreate: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/scripts',
		operationId: 'script-create',
		description:
			'Create script. Note: Script APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string() }).strict(),
				body: z
					.object({
						title: z.string(),
						description: z.string().nullable().optional(),
						script: z.string().optional(),
						config:
							/* NocoDB documents these values as user-defined JSON keys. */ z
								.record(z.string(), NocoDBJsonSchema)
								.optional(),
						meta: /* NocoDB documents these values as user-defined JSON keys. */ z
							.record(z.string(), NocoDBJsonSchema)
							.optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				description: z.string().nullable().optional(),
				script: z.string(),
				config: /* NocoDB documents these values as user-defined JSON keys. */ z
					.record(z.string(), NocoDBJsonSchema)
					.optional(),
				meta: /* NocoDB documents these values as user-defined JSON keys. */ z
					.record(z.string(), NocoDBJsonSchema)
					.optional(),
				base_id: z.string(),
				workspace_id: z.string(),
				created_at: z.string(),
				updated_at: z.string(),
			})
			.passthrough(),
	},
	scriptRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/scripts/{scriptId}',
		operationId: 'script-read',
		description:
			'Get Script Info. Note: Script APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ scriptId: z.string(), baseId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				description: z.string().nullable().optional(),
				script: z.string(),
				config: /* NocoDB documents these values as user-defined JSON keys. */ z
					.record(z.string(), NocoDBJsonSchema)
					.optional(),
				meta: /* NocoDB documents these values as user-defined JSON keys. */ z
					.record(z.string(), NocoDBJsonSchema)
					.optional(),
				base_id: z.string(),
				workspace_id: z.string(),
				created_at: z.string(),
				updated_at: z.string(),
			})
			.passthrough(),
	},
	scriptUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}/scripts/{scriptId}',
		operationId: 'script-update',
		description:
			'Update script. Note: Script APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ scriptId: z.string(), baseId: z.string() }).strict(),
				body: z
					.object({
						title: z.string().optional(),
						description: z.string().nullable().optional(),
						script: z.string().optional(),
						config:
							/* NocoDB documents these values as user-defined JSON keys. */ z
								.record(z.string(), NocoDBJsonSchema)
								.optional(),
						meta: /* NocoDB documents these values as user-defined JSON keys. */ z
							.record(z.string(), NocoDBJsonSchema)
							.optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				description: z.string().nullable().optional(),
				script: z.string(),
				config: /* NocoDB documents these values as user-defined JSON keys. */ z
					.record(z.string(), NocoDBJsonSchema)
					.optional(),
				meta: /* NocoDB documents these values as user-defined JSON keys. */ z
					.record(z.string(), NocoDBJsonSchema)
					.optional(),
				base_id: z.string(),
				workspace_id: z.string(),
				created_at: z.string(),
				updated_at: z.string(),
			})
			.passthrough(),
	},
	scriptDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/scripts/{scriptId}',
		operationId: 'script-delete',
		description:
			'Delete script. Note: Script APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ scriptId: z.string(), baseId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z.undefined(),
	},
	dashboardsList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/dashboards',
		operationId: 'dashboards-list',
		description:
			'List Dashboards. Note: Dashboard APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({ path: z.object({ baseId: z.string() }).strict() })
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							title: z.string(),
							description: z.string().nullable().optional(),
							base_id: z.string(),
							workspace_id: z.string(),
							created_at: z.string(),
							updated_at: z.string(),
							created_by: z.string().optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	dashboardCreate: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/dashboards',
		operationId: 'dashboard-create',
		description:
			'Create Dashboard. Note: Dashboard APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string() }).strict(),
				body: z
					.object({
						title: z.string(),
						description: z.string().nullable().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z.intersection(
			z
				.object({
					id: z.string(),
					title: z.string(),
					description: z.string().nullable().optional(),
					base_id: z.string(),
					workspace_id: z.string(),
					created_at: z.string(),
					updated_at: z.string(),
					created_by: z.string().optional(),
				})
				.passthrough(),
			z
				.object({
					widgets: z
						.array(
							z
								.object({
									id: z.string(),
									title: z.string(),
									description: z.string().nullable().optional(),
									dashboard_id: z.string(),
									type: z.union([
										z.literal('chart'),
										z.literal('metric'),
										z.literal('gauge'),
										z.literal('table'),
										z.literal('pivot'),
										z.literal('text'),
										z.literal('iframe'),
									]),
									options: z
										.union([
											z
												.object({
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													metric: z
														.object({
															type: z.union([
																z.literal('count'),
																z.literal('summary'),
															]),
															field_id: z.string().optional(),
															aggregation: z.union([
																z.literal('sum'),
																z.literal('avg'),
																z.literal('count'),
																z.literal('min'),
																z.literal('max'),
															]),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															type: z
																.union([
																	z.literal('default'),
																	z.literal('filled'),
																	z.literal('coloured'),
																])
																.optional(),
															theme: z
																.union([
																	z.literal('gray'),
																	z.literal('red'),
																	z.literal('green'),
																	z.literal('yellow'),
																	z.literal('pink'),
																	z.literal('blue'),
																	z.literal('orange'),
																	z.literal('maroon'),
																	z.literal('purple'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('pie'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															category: z
																.object({
																	field_id: z.string(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	category_limit: z.number().optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																})
																.passthrough()
																.optional(),
															value: z
																.object({
																	type: z.union([
																		z.literal('count'),
																		z.literal('summary'),
																	]),
																	field_id: z.string().optional(),
																	aggregation: z.string().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_percentage_on_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
															custom_color_schema: z
																.array(
																	z
																		.object({
																			color: z.string().optional(),
																			label: z.string().optional(),
																		})
																		.passthrough(),
																)
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('donut'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															category: z
																.object({
																	field_id: z.string(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	category_limit: z.number().optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																})
																.passthrough()
																.optional(),
															value: z
																.object({
																	type: z.union([
																		z.literal('count'),
																		z.literal('summary'),
																	]),
																	field_id: z.string().optional(),
																	aggregation: z.string().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_percentage_on_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
															custom_color_schema: z
																.array(
																	z
																		.object({
																			color: z.string().optional(),
																			label: z.string().optional(),
																		})
																		.passthrough(),
																)
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('bar'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															x_axis: z
																.object({
																	field_id: z.string(),
																	sort_by: z
																		.union([
																			z.literal('x_axis'),
																			z.literal('y_axis'),
																		])
																		.optional(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																	category_limit: z.number().optional(),
																})
																.passthrough()
																.optional(),
															y_axis: z
																.object({
																	start_at_zero: z.boolean().optional(),
																	fields: z
																		.array(
																			z
																				.object({
																					field_id: z.string(),
																					aggregation: z.string(),
																				})
																				.passthrough(),
																		)
																		.optional(),
																	group_by: z.string().nullable().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_value_in_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('line'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															x_axis: z
																.object({
																	field_id: z.string(),
																	sort_by: z
																		.union([
																			z.literal('x_axis'),
																			z.literal('y_axis'),
																		])
																		.optional(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																	category_limit: z.number().optional(),
																})
																.passthrough()
																.optional(),
															y_axis: z
																.object({
																	start_at_zero: z.boolean().optional(),
																	fields: z
																		.array(
																			z
																				.object({
																					field_id: z.string(),
																					aggregation: z.string(),
																				})
																				.passthrough(),
																		)
																		.optional(),
																	group_by: z.string().nullable().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															smooth_lines: z.boolean().optional(),
															plot_data_points: z.boolean().optional(),
															show_count_in_legend: z.boolean().optional(),
															show_value_in_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('scatter'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															x_axis: z
																.object({
																	field_id: z.string(),
																	sort_by: z
																		.union([
																			z.literal('x_axis'),
																			z.literal('y_axis'),
																		])
																		.optional(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																	category_limit: z.number().optional(),
																})
																.passthrough()
																.optional(),
															y_axis: z
																.object({
																	start_at_zero: z.boolean().optional(),
																	fields: z
																		.array(
																			z
																				.object({
																					field_id: z.string(),
																					aggregation: z.string(),
																				})
																				.passthrough(),
																		)
																		.optional(),
																	group_by: z.string().nullable().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_value_in_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													content: z.string().optional(),
													type: z
														.union([z.literal('markdown'), z.literal('text')])
														.optional(),
													appearance: z
														.object({
															formatting: z
																.object({
																	horizontal_align: z
																		.union([
																			z.literal('flex-start'),
																			z.literal('center'),
																			z.literal('flex-end'),
																		])
																		.optional(),
																	vertical_align: z
																		.union([
																			z.literal('flex-start'),
																			z.literal('center'),
																			z.literal('flex-end'),
																		])
																		.optional(),
																	bold: z.boolean().optional(),
																	italic: z.boolean().optional(),
																	underline: z.boolean().optional(),
																	strikethrough: z.boolean().optional(),
																})
																.passthrough()
																.optional(),
															font: z
																.object({
																	family: z.string().optional(),
																	weight: z
																		.union([
																			z.literal(100),
																			z.literal(200),
																			z.literal(300),
																			z.literal(400),
																			z.literal(500),
																			z.literal(600),
																			z.literal(700),
																			z.literal(800),
																			z.literal(900),
																		])
																		.optional(),
																	size: z.number().optional(),
																	line_height: z.number().optional(),
																})
																.passthrough()
																.optional(),
															color: z.string().optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													url: z.string().optional(),
													allow_fullscreen: z.boolean().optional(),
												})
												.passthrough(),
											/* NocoDB documents these values as user-defined JSON keys. */ z.record(
												z.string(),
												NocoDBJsonSchema,
											),
										])
										.optional(),
									order: z.number().nullable().optional(),
									position: z
										.object({
											x: z.number().optional(),
											y: z.number().optional(),
											w: z.number().optional(),
											h: z.number().optional(),
										})
										.passthrough()
										.nullable()
										.optional(),
									table_id: z.string().nullable().optional(),
									view_id: z.string().nullable().optional(),
									error: z.boolean().optional(),
									created_at: z.string(),
									updated_at: z.string(),
								})
								.passthrough(),
						)
						.optional(),
				})
				.passthrough(),
		),
	},
	dashboardRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}',
		operationId: 'dashboard-read',
		description:
			'Get Dashboard. Note: Dashboard APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z
					.object({ baseId: z.string(), dashboardId: z.string() })
					.strict(),
				query: z
					.object({ include: z.array(z.literal('widgets')).optional() })
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z.intersection(
			z
				.object({
					id: z.string(),
					title: z.string(),
					description: z.string().nullable().optional(),
					base_id: z.string(),
					workspace_id: z.string(),
					created_at: z.string(),
					updated_at: z.string(),
					created_by: z.string().optional(),
				})
				.passthrough(),
			z
				.object({
					widgets: z
						.array(
							z
								.object({
									id: z.string(),
									title: z.string(),
									description: z.string().nullable().optional(),
									dashboard_id: z.string(),
									type: z.union([
										z.literal('chart'),
										z.literal('metric'),
										z.literal('gauge'),
										z.literal('table'),
										z.literal('pivot'),
										z.literal('text'),
										z.literal('iframe'),
									]),
									options: z
										.union([
											z
												.object({
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													metric: z
														.object({
															type: z.union([
																z.literal('count'),
																z.literal('summary'),
															]),
															field_id: z.string().optional(),
															aggregation: z.union([
																z.literal('sum'),
																z.literal('avg'),
																z.literal('count'),
																z.literal('min'),
																z.literal('max'),
															]),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															type: z
																.union([
																	z.literal('default'),
																	z.literal('filled'),
																	z.literal('coloured'),
																])
																.optional(),
															theme: z
																.union([
																	z.literal('gray'),
																	z.literal('red'),
																	z.literal('green'),
																	z.literal('yellow'),
																	z.literal('pink'),
																	z.literal('blue'),
																	z.literal('orange'),
																	z.literal('maroon'),
																	z.literal('purple'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('pie'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															category: z
																.object({
																	field_id: z.string(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	category_limit: z.number().optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																})
																.passthrough()
																.optional(),
															value: z
																.object({
																	type: z.union([
																		z.literal('count'),
																		z.literal('summary'),
																	]),
																	field_id: z.string().optional(),
																	aggregation: z.string().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_percentage_on_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
															custom_color_schema: z
																.array(
																	z
																		.object({
																			color: z.string().optional(),
																			label: z.string().optional(),
																		})
																		.passthrough(),
																)
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('donut'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															category: z
																.object({
																	field_id: z.string(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	category_limit: z.number().optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																})
																.passthrough()
																.optional(),
															value: z
																.object({
																	type: z.union([
																		z.literal('count'),
																		z.literal('summary'),
																	]),
																	field_id: z.string().optional(),
																	aggregation: z.string().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_percentage_on_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
															custom_color_schema: z
																.array(
																	z
																		.object({
																			color: z.string().optional(),
																			label: z.string().optional(),
																		})
																		.passthrough(),
																)
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('bar'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															x_axis: z
																.object({
																	field_id: z.string(),
																	sort_by: z
																		.union([
																			z.literal('x_axis'),
																			z.literal('y_axis'),
																		])
																		.optional(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																	category_limit: z.number().optional(),
																})
																.passthrough()
																.optional(),
															y_axis: z
																.object({
																	start_at_zero: z.boolean().optional(),
																	fields: z
																		.array(
																			z
																				.object({
																					field_id: z.string(),
																					aggregation: z.string(),
																				})
																				.passthrough(),
																		)
																		.optional(),
																	group_by: z.string().nullable().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_value_in_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('line'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															x_axis: z
																.object({
																	field_id: z.string(),
																	sort_by: z
																		.union([
																			z.literal('x_axis'),
																			z.literal('y_axis'),
																		])
																		.optional(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																	category_limit: z.number().optional(),
																})
																.passthrough()
																.optional(),
															y_axis: z
																.object({
																	start_at_zero: z.boolean().optional(),
																	fields: z
																		.array(
																			z
																				.object({
																					field_id: z.string(),
																					aggregation: z.string(),
																				})
																				.passthrough(),
																		)
																		.optional(),
																	group_by: z.string().nullable().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															smooth_lines: z.boolean().optional(),
															plot_data_points: z.boolean().optional(),
															show_count_in_legend: z.boolean().optional(),
															show_value_in_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('scatter'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															x_axis: z
																.object({
																	field_id: z.string(),
																	sort_by: z
																		.union([
																			z.literal('x_axis'),
																			z.literal('y_axis'),
																		])
																		.optional(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																	category_limit: z.number().optional(),
																})
																.passthrough()
																.optional(),
															y_axis: z
																.object({
																	start_at_zero: z.boolean().optional(),
																	fields: z
																		.array(
																			z
																				.object({
																					field_id: z.string(),
																					aggregation: z.string(),
																				})
																				.passthrough(),
																		)
																		.optional(),
																	group_by: z.string().nullable().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_value_in_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													content: z.string().optional(),
													type: z
														.union([z.literal('markdown'), z.literal('text')])
														.optional(),
													appearance: z
														.object({
															formatting: z
																.object({
																	horizontal_align: z
																		.union([
																			z.literal('flex-start'),
																			z.literal('center'),
																			z.literal('flex-end'),
																		])
																		.optional(),
																	vertical_align: z
																		.union([
																			z.literal('flex-start'),
																			z.literal('center'),
																			z.literal('flex-end'),
																		])
																		.optional(),
																	bold: z.boolean().optional(),
																	italic: z.boolean().optional(),
																	underline: z.boolean().optional(),
																	strikethrough: z.boolean().optional(),
																})
																.passthrough()
																.optional(),
															font: z
																.object({
																	family: z.string().optional(),
																	weight: z
																		.union([
																			z.literal(100),
																			z.literal(200),
																			z.literal(300),
																			z.literal(400),
																			z.literal(500),
																			z.literal(600),
																			z.literal(700),
																			z.literal(800),
																			z.literal(900),
																		])
																		.optional(),
																	size: z.number().optional(),
																	line_height: z.number().optional(),
																})
																.passthrough()
																.optional(),
															color: z.string().optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													url: z.string().optional(),
													allow_fullscreen: z.boolean().optional(),
												})
												.passthrough(),
											/* NocoDB documents these values as user-defined JSON keys. */ z.record(
												z.string(),
												NocoDBJsonSchema,
											),
										])
										.optional(),
									order: z.number().nullable().optional(),
									position: z
										.object({
											x: z.number().optional(),
											y: z.number().optional(),
											w: z.number().optional(),
											h: z.number().optional(),
										})
										.passthrough()
										.nullable()
										.optional(),
									table_id: z.string().nullable().optional(),
									view_id: z.string().nullable().optional(),
									error: z.boolean().optional(),
									created_at: z.string(),
									updated_at: z.string(),
								})
								.passthrough(),
						)
						.optional(),
				})
				.passthrough(),
		),
	},
	dashboardUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}',
		operationId: 'dashboard-update',
		description:
			'Update Dashboard. Note: Dashboard APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({ baseId: z.string(), dashboardId: z.string() })
					.strict(),
				body: z
					.object({
						title: z.string().optional(),
						description: z.string().nullable().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z.intersection(
			z
				.object({
					id: z.string(),
					title: z.string(),
					description: z.string().nullable().optional(),
					base_id: z.string(),
					workspace_id: z.string(),
					created_at: z.string(),
					updated_at: z.string(),
					created_by: z.string().optional(),
				})
				.passthrough(),
			z
				.object({
					widgets: z
						.array(
							z
								.object({
									id: z.string(),
									title: z.string(),
									description: z.string().nullable().optional(),
									dashboard_id: z.string(),
									type: z.union([
										z.literal('chart'),
										z.literal('metric'),
										z.literal('gauge'),
										z.literal('table'),
										z.literal('pivot'),
										z.literal('text'),
										z.literal('iframe'),
									]),
									options: z
										.union([
											z
												.object({
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													metric: z
														.object({
															type: z.union([
																z.literal('count'),
																z.literal('summary'),
															]),
															field_id: z.string().optional(),
															aggregation: z.union([
																z.literal('sum'),
																z.literal('avg'),
																z.literal('count'),
																z.literal('min'),
																z.literal('max'),
															]),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															type: z
																.union([
																	z.literal('default'),
																	z.literal('filled'),
																	z.literal('coloured'),
																])
																.optional(),
															theme: z
																.union([
																	z.literal('gray'),
																	z.literal('red'),
																	z.literal('green'),
																	z.literal('yellow'),
																	z.literal('pink'),
																	z.literal('blue'),
																	z.literal('orange'),
																	z.literal('maroon'),
																	z.literal('purple'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('pie'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															category: z
																.object({
																	field_id: z.string(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	category_limit: z.number().optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																})
																.passthrough()
																.optional(),
															value: z
																.object({
																	type: z.union([
																		z.literal('count'),
																		z.literal('summary'),
																	]),
																	field_id: z.string().optional(),
																	aggregation: z.string().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_percentage_on_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
															custom_color_schema: z
																.array(
																	z
																		.object({
																			color: z.string().optional(),
																			label: z.string().optional(),
																		})
																		.passthrough(),
																)
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('donut'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															category: z
																.object({
																	field_id: z.string(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	category_limit: z.number().optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																})
																.passthrough()
																.optional(),
															value: z
																.object({
																	type: z.union([
																		z.literal('count'),
																		z.literal('summary'),
																	]),
																	field_id: z.string().optional(),
																	aggregation: z.string().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_percentage_on_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
															custom_color_schema: z
																.array(
																	z
																		.object({
																			color: z.string().optional(),
																			label: z.string().optional(),
																		})
																		.passthrough(),
																)
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('bar'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															x_axis: z
																.object({
																	field_id: z.string(),
																	sort_by: z
																		.union([
																			z.literal('x_axis'),
																			z.literal('y_axis'),
																		])
																		.optional(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																	category_limit: z.number().optional(),
																})
																.passthrough()
																.optional(),
															y_axis: z
																.object({
																	start_at_zero: z.boolean().optional(),
																	fields: z
																		.array(
																			z
																				.object({
																					field_id: z.string(),
																					aggregation: z.string(),
																				})
																				.passthrough(),
																		)
																		.optional(),
																	group_by: z.string().nullable().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_value_in_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('line'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															x_axis: z
																.object({
																	field_id: z.string(),
																	sort_by: z
																		.union([
																			z.literal('x_axis'),
																			z.literal('y_axis'),
																		])
																		.optional(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																	category_limit: z.number().optional(),
																})
																.passthrough()
																.optional(),
															y_axis: z
																.object({
																	start_at_zero: z.boolean().optional(),
																	fields: z
																		.array(
																			z
																				.object({
																					field_id: z.string(),
																					aggregation: z.string(),
																				})
																				.passthrough(),
																		)
																		.optional(),
																	group_by: z.string().nullable().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															smooth_lines: z.boolean().optional(),
															plot_data_points: z.boolean().optional(),
															show_count_in_legend: z.boolean().optional(),
															show_value_in_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													chart_type: z.literal('scatter'),
													data_source: z
														.union([
															z.literal('table'),
															z.literal('view'),
															z.literal('filter'),
														])
														.optional(),
													data: z
														.object({
															x_axis: z
																.object({
																	field_id: z.string(),
																	sort_by: z
																		.union([
																			z.literal('x_axis'),
																			z.literal('y_axis'),
																		])
																		.optional(),
																	order_by: z
																		.union([
																			z.literal('default'),
																			z.literal('asc'),
																			z.literal('desc'),
																		])
																		.optional(),
																	include_empty_records: z.boolean().optional(),
																	include_others: z.boolean().optional(),
																	category_limit: z.number().optional(),
																})
																.passthrough()
																.optional(),
															y_axis: z
																.object({
																	start_at_zero: z.boolean().optional(),
																	fields: z
																		.array(
																			z
																				.object({
																					field_id: z.string(),
																					aggregation: z.string(),
																				})
																				.passthrough(),
																		)
																		.optional(),
																	group_by: z.string().nullable().optional(),
																})
																.passthrough()
																.optional(),
														})
														.passthrough()
														.optional(),
													appearance: z
														.object({
															size: z
																.union([
																	z.literal('small'),
																	z.literal('medium'),
																	z.literal('large'),
																])
																.optional(),
															show_count_in_legend: z.boolean().optional(),
															show_value_in_chart: z.boolean().optional(),
															legend_position: z
																.union([
																	z.literal('top'),
																	z.literal('right'),
																	z.literal('bottom'),
																	z.literal('left'),
																	z.literal('none'),
																])
																.optional(),
															color_schema: z
																.union([
																	z.literal('default'),
																	z.literal('classic'),
																	z.literal('vibrant'),
																	z.literal('pastel'),
																	z.literal('earth'),
																	z.literal('monoBlue'),
																	z.literal('custom'),
																])
																.optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													content: z.string().optional(),
													type: z
														.union([z.literal('markdown'), z.literal('text')])
														.optional(),
													appearance: z
														.object({
															formatting: z
																.object({
																	horizontal_align: z
																		.union([
																			z.literal('flex-start'),
																			z.literal('center'),
																			z.literal('flex-end'),
																		])
																		.optional(),
																	vertical_align: z
																		.union([
																			z.literal('flex-start'),
																			z.literal('center'),
																			z.literal('flex-end'),
																		])
																		.optional(),
																	bold: z.boolean().optional(),
																	italic: z.boolean().optional(),
																	underline: z.boolean().optional(),
																	strikethrough: z.boolean().optional(),
																})
																.passthrough()
																.optional(),
															font: z
																.object({
																	family: z.string().optional(),
																	weight: z
																		.union([
																			z.literal(100),
																			z.literal(200),
																			z.literal(300),
																			z.literal(400),
																			z.literal(500),
																			z.literal(600),
																			z.literal(700),
																			z.literal(800),
																			z.literal(900),
																		])
																		.optional(),
																	size: z.number().optional(),
																	line_height: z.number().optional(),
																})
																.passthrough()
																.optional(),
															color: z.string().optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough(),
											z
												.object({
													url: z.string().optional(),
													allow_fullscreen: z.boolean().optional(),
												})
												.passthrough(),
											/* NocoDB documents these values as user-defined JSON keys. */ z.record(
												z.string(),
												NocoDBJsonSchema,
											),
										])
										.optional(),
									order: z.number().nullable().optional(),
									position: z
										.object({
											x: z.number().optional(),
											y: z.number().optional(),
											w: z.number().optional(),
											h: z.number().optional(),
										})
										.passthrough()
										.nullable()
										.optional(),
									table_id: z.string().nullable().optional(),
									view_id: z.string().nullable().optional(),
									error: z.boolean().optional(),
									created_at: z.string(),
									updated_at: z.string(),
								})
								.passthrough(),
						)
						.optional(),
				})
				.passthrough(),
		),
	},
	dashboardDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}',
		operationId: 'dashboard-delete',
		description:
			'Delete Dashboard. Note: Dashboard APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z
					.object({ baseId: z.string(), dashboardId: z.string() })
					.strict(),
			})
			.strict(),
		outputSchema: z.undefined(),
	},
	dashboardDataRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/data',
		operationId: 'dashboard-data-read',
		description:
			'Get Dashboard Data. Note: Dashboard APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z
					.object({ baseId: z.string(), dashboardId: z.string() })
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				widgets: z.record(
					z.string(),
					z.union([
						/* NocoDB documents these values as user-defined JSON keys. */ z.record(
							z.string(),
							NocoDBJsonSchema,
						),
						z.object({ error: z.string() }).passthrough(),
					]),
				),
			})
			.passthrough(),
	},
	widgetsList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets',
		operationId: 'widgets-list',
		description:
			'List Widgets. Note: Widget APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z
					.object({ baseId: z.string(), dashboardId: z.string() })
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							title: z.string(),
							description: z.string().nullable().optional(),
							dashboard_id: z.string(),
							type: z.union([
								z.literal('chart'),
								z.literal('metric'),
								z.literal('gauge'),
								z.literal('table'),
								z.literal('pivot'),
								z.literal('text'),
								z.literal('iframe'),
							]),
							options: z
								.union([
									z
										.object({
											data_source: z
												.union([
													z.literal('table'),
													z.literal('view'),
													z.literal('filter'),
												])
												.optional(),
											metric: z
												.object({
													type: z.union([
														z.literal('count'),
														z.literal('summary'),
													]),
													field_id: z.string().optional(),
													aggregation: z.union([
														z.literal('sum'),
														z.literal('avg'),
														z.literal('count'),
														z.literal('min'),
														z.literal('max'),
													]),
												})
												.passthrough()
												.optional(),
											appearance: z
												.object({
													type: z
														.union([
															z.literal('default'),
															z.literal('filled'),
															z.literal('coloured'),
														])
														.optional(),
													theme: z
														.union([
															z.literal('gray'),
															z.literal('red'),
															z.literal('green'),
															z.literal('yellow'),
															z.literal('pink'),
															z.literal('blue'),
															z.literal('orange'),
															z.literal('maroon'),
															z.literal('purple'),
														])
														.optional(),
												})
												.passthrough()
												.optional(),
										})
										.passthrough(),
									z
										.object({
											chart_type: z.literal('pie'),
											data_source: z
												.union([
													z.literal('table'),
													z.literal('view'),
													z.literal('filter'),
												])
												.optional(),
											data: z
												.object({
													category: z
														.object({
															field_id: z.string(),
															order_by: z
																.union([
																	z.literal('default'),
																	z.literal('asc'),
																	z.literal('desc'),
																])
																.optional(),
															category_limit: z.number().optional(),
															include_empty_records: z.boolean().optional(),
															include_others: z.boolean().optional(),
														})
														.passthrough()
														.optional(),
													value: z
														.object({
															type: z.union([
																z.literal('count'),
																z.literal('summary'),
															]),
															field_id: z.string().optional(),
															aggregation: z.string().optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough()
												.optional(),
											appearance: z
												.object({
													size: z
														.union([
															z.literal('small'),
															z.literal('medium'),
															z.literal('large'),
														])
														.optional(),
													show_count_in_legend: z.boolean().optional(),
													show_percentage_on_chart: z.boolean().optional(),
													legend_position: z
														.union([
															z.literal('top'),
															z.literal('right'),
															z.literal('bottom'),
															z.literal('left'),
															z.literal('none'),
														])
														.optional(),
													color_schema: z
														.union([
															z.literal('default'),
															z.literal('classic'),
															z.literal('vibrant'),
															z.literal('pastel'),
															z.literal('earth'),
															z.literal('monoBlue'),
															z.literal('custom'),
														])
														.optional(),
													custom_color_schema: z
														.array(
															z
																.object({
																	color: z.string().optional(),
																	label: z.string().optional(),
																})
																.passthrough(),
														)
														.optional(),
												})
												.passthrough()
												.optional(),
										})
										.passthrough(),
									z
										.object({
											chart_type: z.literal('donut'),
											data_source: z
												.union([
													z.literal('table'),
													z.literal('view'),
													z.literal('filter'),
												])
												.optional(),
											data: z
												.object({
													category: z
														.object({
															field_id: z.string(),
															order_by: z
																.union([
																	z.literal('default'),
																	z.literal('asc'),
																	z.literal('desc'),
																])
																.optional(),
															category_limit: z.number().optional(),
															include_empty_records: z.boolean().optional(),
															include_others: z.boolean().optional(),
														})
														.passthrough()
														.optional(),
													value: z
														.object({
															type: z.union([
																z.literal('count'),
																z.literal('summary'),
															]),
															field_id: z.string().optional(),
															aggregation: z.string().optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough()
												.optional(),
											appearance: z
												.object({
													size: z
														.union([
															z.literal('small'),
															z.literal('medium'),
															z.literal('large'),
														])
														.optional(),
													show_count_in_legend: z.boolean().optional(),
													show_percentage_on_chart: z.boolean().optional(),
													legend_position: z
														.union([
															z.literal('top'),
															z.literal('right'),
															z.literal('bottom'),
															z.literal('left'),
															z.literal('none'),
														])
														.optional(),
													color_schema: z
														.union([
															z.literal('default'),
															z.literal('classic'),
															z.literal('vibrant'),
															z.literal('pastel'),
															z.literal('earth'),
															z.literal('monoBlue'),
															z.literal('custom'),
														])
														.optional(),
													custom_color_schema: z
														.array(
															z
																.object({
																	color: z.string().optional(),
																	label: z.string().optional(),
																})
																.passthrough(),
														)
														.optional(),
												})
												.passthrough()
												.optional(),
										})
										.passthrough(),
									z
										.object({
											chart_type: z.literal('bar'),
											data_source: z
												.union([
													z.literal('table'),
													z.literal('view'),
													z.literal('filter'),
												])
												.optional(),
											data: z
												.object({
													x_axis: z
														.object({
															field_id: z.string(),
															sort_by: z
																.union([
																	z.literal('x_axis'),
																	z.literal('y_axis'),
																])
																.optional(),
															order_by: z
																.union([
																	z.literal('default'),
																	z.literal('asc'),
																	z.literal('desc'),
																])
																.optional(),
															include_empty_records: z.boolean().optional(),
															include_others: z.boolean().optional(),
															category_limit: z.number().optional(),
														})
														.passthrough()
														.optional(),
													y_axis: z
														.object({
															start_at_zero: z.boolean().optional(),
															fields: z
																.array(
																	z
																		.object({
																			field_id: z.string(),
																			aggregation: z.string(),
																		})
																		.passthrough(),
																)
																.optional(),
															group_by: z.string().nullable().optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough()
												.optional(),
											appearance: z
												.object({
													size: z
														.union([
															z.literal('small'),
															z.literal('medium'),
															z.literal('large'),
														])
														.optional(),
													show_count_in_legend: z.boolean().optional(),
													show_value_in_chart: z.boolean().optional(),
													legend_position: z
														.union([
															z.literal('top'),
															z.literal('right'),
															z.literal('bottom'),
															z.literal('left'),
															z.literal('none'),
														])
														.optional(),
													color_schema: z
														.union([
															z.literal('default'),
															z.literal('classic'),
															z.literal('vibrant'),
															z.literal('pastel'),
															z.literal('earth'),
															z.literal('monoBlue'),
															z.literal('custom'),
														])
														.optional(),
												})
												.passthrough()
												.optional(),
										})
										.passthrough(),
									z
										.object({
											chart_type: z.literal('line'),
											data_source: z
												.union([
													z.literal('table'),
													z.literal('view'),
													z.literal('filter'),
												])
												.optional(),
											data: z
												.object({
													x_axis: z
														.object({
															field_id: z.string(),
															sort_by: z
																.union([
																	z.literal('x_axis'),
																	z.literal('y_axis'),
																])
																.optional(),
															order_by: z
																.union([
																	z.literal('default'),
																	z.literal('asc'),
																	z.literal('desc'),
																])
																.optional(),
															include_empty_records: z.boolean().optional(),
															include_others: z.boolean().optional(),
															category_limit: z.number().optional(),
														})
														.passthrough()
														.optional(),
													y_axis: z
														.object({
															start_at_zero: z.boolean().optional(),
															fields: z
																.array(
																	z
																		.object({
																			field_id: z.string(),
																			aggregation: z.string(),
																		})
																		.passthrough(),
																)
																.optional(),
															group_by: z.string().nullable().optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough()
												.optional(),
											appearance: z
												.object({
													size: z
														.union([
															z.literal('small'),
															z.literal('medium'),
															z.literal('large'),
														])
														.optional(),
													smooth_lines: z.boolean().optional(),
													plot_data_points: z.boolean().optional(),
													show_count_in_legend: z.boolean().optional(),
													show_value_in_chart: z.boolean().optional(),
													legend_position: z
														.union([
															z.literal('top'),
															z.literal('right'),
															z.literal('bottom'),
															z.literal('left'),
															z.literal('none'),
														])
														.optional(),
													color_schema: z
														.union([
															z.literal('default'),
															z.literal('classic'),
															z.literal('vibrant'),
															z.literal('pastel'),
															z.literal('earth'),
															z.literal('monoBlue'),
															z.literal('custom'),
														])
														.optional(),
												})
												.passthrough()
												.optional(),
										})
										.passthrough(),
									z
										.object({
											chart_type: z.literal('scatter'),
											data_source: z
												.union([
													z.literal('table'),
													z.literal('view'),
													z.literal('filter'),
												])
												.optional(),
											data: z
												.object({
													x_axis: z
														.object({
															field_id: z.string(),
															sort_by: z
																.union([
																	z.literal('x_axis'),
																	z.literal('y_axis'),
																])
																.optional(),
															order_by: z
																.union([
																	z.literal('default'),
																	z.literal('asc'),
																	z.literal('desc'),
																])
																.optional(),
															include_empty_records: z.boolean().optional(),
															include_others: z.boolean().optional(),
															category_limit: z.number().optional(),
														})
														.passthrough()
														.optional(),
													y_axis: z
														.object({
															start_at_zero: z.boolean().optional(),
															fields: z
																.array(
																	z
																		.object({
																			field_id: z.string(),
																			aggregation: z.string(),
																		})
																		.passthrough(),
																)
																.optional(),
															group_by: z.string().nullable().optional(),
														})
														.passthrough()
														.optional(),
												})
												.passthrough()
												.optional(),
											appearance: z
												.object({
													size: z
														.union([
															z.literal('small'),
															z.literal('medium'),
															z.literal('large'),
														])
														.optional(),
													show_count_in_legend: z.boolean().optional(),
													show_value_in_chart: z.boolean().optional(),
													legend_position: z
														.union([
															z.literal('top'),
															z.literal('right'),
															z.literal('bottom'),
															z.literal('left'),
															z.literal('none'),
														])
														.optional(),
													color_schema: z
														.union([
															z.literal('default'),
															z.literal('classic'),
															z.literal('vibrant'),
															z.literal('pastel'),
															z.literal('earth'),
															z.literal('monoBlue'),
															z.literal('custom'),
														])
														.optional(),
												})
												.passthrough()
												.optional(),
										})
										.passthrough(),
									z
										.object({
											content: z.string().optional(),
											type: z
												.union([z.literal('markdown'), z.literal('text')])
												.optional(),
											appearance: z
												.object({
													formatting: z
														.object({
															horizontal_align: z
																.union([
																	z.literal('flex-start'),
																	z.literal('center'),
																	z.literal('flex-end'),
																])
																.optional(),
															vertical_align: z
																.union([
																	z.literal('flex-start'),
																	z.literal('center'),
																	z.literal('flex-end'),
																])
																.optional(),
															bold: z.boolean().optional(),
															italic: z.boolean().optional(),
															underline: z.boolean().optional(),
															strikethrough: z.boolean().optional(),
														})
														.passthrough()
														.optional(),
													font: z
														.object({
															family: z.string().optional(),
															weight: z
																.union([
																	z.literal(100),
																	z.literal(200),
																	z.literal(300),
																	z.literal(400),
																	z.literal(500),
																	z.literal(600),
																	z.literal(700),
																	z.literal(800),
																	z.literal(900),
																])
																.optional(),
															size: z.number().optional(),
															line_height: z.number().optional(),
														})
														.passthrough()
														.optional(),
													color: z.string().optional(),
												})
												.passthrough()
												.optional(),
										})
										.passthrough(),
									z
										.object({
											url: z.string().optional(),
											allow_fullscreen: z.boolean().optional(),
										})
										.passthrough(),
									/* NocoDB documents these values as user-defined JSON keys. */ z.record(
										z.string(),
										NocoDBJsonSchema,
									),
								])
								.optional(),
							order: z.number().nullable().optional(),
							position: z
								.object({
									x: z.number().optional(),
									y: z.number().optional(),
									w: z.number().optional(),
									h: z.number().optional(),
								})
								.passthrough()
								.nullable()
								.optional(),
							table_id: z.string().nullable().optional(),
							view_id: z.string().nullable().optional(),
							error: z.boolean().optional(),
							created_at: z.string(),
							updated_at: z.string(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	widgetCreate: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets',
		operationId: 'widget-create',
		description:
			'Create Widget. Note: Widget APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({ baseId: z.string(), dashboardId: z.string() })
					.strict(),
				body: z
					.object({
						title: z.string(),
						description: z.string().nullable().optional(),
						type: z.union([
							z.literal('chart'),
							z.literal('metric'),
							z.literal('text'),
							z.literal('iframe'),
						]),
						options: z
							.union([
								z
									.object({
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										metric: z
											.object({
												type: z.union([
													z.literal('count'),
													z.literal('summary'),
												]),
												field_id: z.string().optional(),
												aggregation: z.union([
													z.literal('sum'),
													z.literal('avg'),
													z.literal('count'),
													z.literal('min'),
													z.literal('max'),
												]),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												type: z
													.union([
														z.literal('default'),
														z.literal('filled'),
														z.literal('coloured'),
													])
													.optional(),
												theme: z
													.union([
														z.literal('gray'),
														z.literal('red'),
														z.literal('green'),
														z.literal('yellow'),
														z.literal('pink'),
														z.literal('blue'),
														z.literal('orange'),
														z.literal('maroon'),
														z.literal('purple'),
													])
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										content: z.string().optional(),
										type: z
											.union([z.literal('markdown'), z.literal('text')])
											.optional(),
										appearance: z
											.object({
												formatting: z
													.object({
														horizontal_align: z
															.union([
																z.literal('flex-start'),
																z.literal('center'),
																z.literal('flex-end'),
															])
															.optional(),
														vertical_align: z
															.union([
																z.literal('flex-start'),
																z.literal('center'),
																z.literal('flex-end'),
															])
															.optional(),
														bold: z.boolean().optional(),
														italic: z.boolean().optional(),
														underline: z.boolean().optional(),
														strikethrough: z.boolean().optional(),
													})
													.strict()
													.optional(),
												font: z
													.object({
														family: z.string().optional(),
														weight: z
															.union([
																z.literal(100),
																z.literal(200),
																z.literal(300),
																z.literal(400),
																z.literal(500),
																z.literal(600),
																z.literal(700),
																z.literal(800),
																z.literal(900),
															])
															.optional(),
														size: z.number().optional(),
														line_height: z.number().optional(),
													})
													.strict()
													.optional(),
												color: z.string().optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										url: z.string().optional(),
										allow_fullscreen: z.boolean().optional(),
									})
									.strict(),
								z
									.object({
										chart_type: z.literal('pie'),
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										data: z
											.object({
												category: z
													.object({
														field_id: z.string(),
														order_by: z
															.union([
																z.literal('default'),
																z.literal('asc'),
																z.literal('desc'),
															])
															.optional(),
														category_limit: z.number().optional(),
														include_empty_records: z.boolean().optional(),
														include_others: z.boolean().optional(),
													})
													.strict()
													.optional(),
												value: z
													.object({
														type: z.union([
															z.literal('count'),
															z.literal('summary'),
														]),
														field_id: z.string().optional(),
														aggregation: z.string().optional(),
													})
													.strict()
													.optional(),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												size: z
													.union([
														z.literal('small'),
														z.literal('medium'),
														z.literal('large'),
													])
													.optional(),
												show_count_in_legend: z.boolean().optional(),
												show_percentage_on_chart: z.boolean().optional(),
												legend_position: z
													.union([
														z.literal('top'),
														z.literal('right'),
														z.literal('bottom'),
														z.literal('left'),
														z.literal('none'),
													])
													.optional(),
												color_schema: z
													.union([
														z.literal('default'),
														z.literal('classic'),
														z.literal('vibrant'),
														z.literal('pastel'),
														z.literal('earth'),
														z.literal('monoBlue'),
														z.literal('custom'),
													])
													.optional(),
												custom_color_schema: z
													.array(
														z
															.object({
																color: z.string().optional(),
																label: z.string().optional(),
															})
															.strict(),
													)
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										chart_type: z.literal('donut'),
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										data: z
											.object({
												category: z
													.object({
														field_id: z.string(),
														order_by: z
															.union([
																z.literal('default'),
																z.literal('asc'),
																z.literal('desc'),
															])
															.optional(),
														category_limit: z.number().optional(),
														include_empty_records: z.boolean().optional(),
														include_others: z.boolean().optional(),
													})
													.strict()
													.optional(),
												value: z
													.object({
														type: z.union([
															z.literal('count'),
															z.literal('summary'),
														]),
														field_id: z.string().optional(),
														aggregation: z.string().optional(),
													})
													.strict()
													.optional(),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												size: z
													.union([
														z.literal('small'),
														z.literal('medium'),
														z.literal('large'),
													])
													.optional(),
												show_count_in_legend: z.boolean().optional(),
												show_percentage_on_chart: z.boolean().optional(),
												legend_position: z
													.union([
														z.literal('top'),
														z.literal('right'),
														z.literal('bottom'),
														z.literal('left'),
														z.literal('none'),
													])
													.optional(),
												color_schema: z
													.union([
														z.literal('default'),
														z.literal('classic'),
														z.literal('vibrant'),
														z.literal('pastel'),
														z.literal('earth'),
														z.literal('monoBlue'),
														z.literal('custom'),
													])
													.optional(),
												custom_color_schema: z
													.array(
														z
															.object({
																color: z.string().optional(),
																label: z.string().optional(),
															})
															.strict(),
													)
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										chart_type: z.literal('bar'),
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										data: z
											.object({
												x_axis: z
													.object({
														field_id: z.string(),
														sort_by: z
															.union([z.literal('x_axis'), z.literal('y_axis')])
															.optional(),
														order_by: z
															.union([
																z.literal('default'),
																z.literal('asc'),
																z.literal('desc'),
															])
															.optional(),
														include_empty_records: z.boolean().optional(),
														include_others: z.boolean().optional(),
														category_limit: z.number().optional(),
													})
													.strict()
													.optional(),
												y_axis: z
													.object({
														start_at_zero: z.boolean().optional(),
														fields: z
															.array(
																z
																	.object({
																		field_id: z.string(),
																		aggregation: z.string(),
																	})
																	.strict(),
															)
															.optional(),
														group_by: z.string().nullable().optional(),
													})
													.strict()
													.optional(),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												size: z
													.union([
														z.literal('small'),
														z.literal('medium'),
														z.literal('large'),
													])
													.optional(),
												show_count_in_legend: z.boolean().optional(),
												show_value_in_chart: z.boolean().optional(),
												legend_position: z
													.union([
														z.literal('top'),
														z.literal('right'),
														z.literal('bottom'),
														z.literal('left'),
														z.literal('none'),
													])
													.optional(),
												color_schema: z
													.union([
														z.literal('default'),
														z.literal('classic'),
														z.literal('vibrant'),
														z.literal('pastel'),
														z.literal('earth'),
														z.literal('monoBlue'),
														z.literal('custom'),
													])
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										chart_type: z.literal('line'),
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										data: z
											.object({
												x_axis: z
													.object({
														field_id: z.string(),
														sort_by: z
															.union([z.literal('x_axis'), z.literal('y_axis')])
															.optional(),
														order_by: z
															.union([
																z.literal('default'),
																z.literal('asc'),
																z.literal('desc'),
															])
															.optional(),
														include_empty_records: z.boolean().optional(),
														include_others: z.boolean().optional(),
														category_limit: z.number().optional(),
													})
													.strict()
													.optional(),
												y_axis: z
													.object({
														start_at_zero: z.boolean().optional(),
														fields: z
															.array(
																z
																	.object({
																		field_id: z.string(),
																		aggregation: z.string(),
																	})
																	.strict(),
															)
															.optional(),
														group_by: z.string().nullable().optional(),
													})
													.strict()
													.optional(),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												size: z
													.union([
														z.literal('small'),
														z.literal('medium'),
														z.literal('large'),
													])
													.optional(),
												smooth_lines: z.boolean().optional(),
												plot_data_points: z.boolean().optional(),
												show_count_in_legend: z.boolean().optional(),
												show_value_in_chart: z.boolean().optional(),
												legend_position: z
													.union([
														z.literal('top'),
														z.literal('right'),
														z.literal('bottom'),
														z.literal('left'),
														z.literal('none'),
													])
													.optional(),
												color_schema: z
													.union([
														z.literal('default'),
														z.literal('classic'),
														z.literal('vibrant'),
														z.literal('pastel'),
														z.literal('earth'),
														z.literal('monoBlue'),
														z.literal('custom'),
													])
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										chart_type: z.literal('scatter'),
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										data: z
											.object({
												x_axis: z
													.object({
														field_id: z.string(),
														sort_by: z
															.union([z.literal('x_axis'), z.literal('y_axis')])
															.optional(),
														order_by: z
															.union([
																z.literal('default'),
																z.literal('asc'),
																z.literal('desc'),
															])
															.optional(),
														include_empty_records: z.boolean().optional(),
														include_others: z.boolean().optional(),
														category_limit: z.number().optional(),
													})
													.strict()
													.optional(),
												y_axis: z
													.object({
														start_at_zero: z.boolean().optional(),
														fields: z
															.array(
																z
																	.object({
																		field_id: z.string(),
																		aggregation: z.string(),
																	})
																	.strict(),
															)
															.optional(),
														group_by: z.string().nullable().optional(),
													})
													.strict()
													.optional(),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												size: z
													.union([
														z.literal('small'),
														z.literal('medium'),
														z.literal('large'),
													])
													.optional(),
												show_count_in_legend: z.boolean().optional(),
												show_value_in_chart: z.boolean().optional(),
												legend_position: z
													.union([
														z.literal('top'),
														z.literal('right'),
														z.literal('bottom'),
														z.literal('left'),
														z.literal('none'),
													])
													.optional(),
												color_schema: z
													.union([
														z.literal('default'),
														z.literal('classic'),
														z.literal('vibrant'),
														z.literal('pastel'),
														z.literal('earth'),
														z.literal('monoBlue'),
														z.literal('custom'),
													])
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
							])
							.optional(),
						position: z
							.object({
								x: z.number().optional(),
								y: z.number().optional(),
								w: z.number().optional(),
								h: z.number().optional(),
							})
							.strict()
							.optional(),
						table_id: z.string().nullable().optional(),
						view_id: z.string().nullable().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				description: z.string().nullable().optional(),
				dashboard_id: z.string(),
				type: z.union([
					z.literal('chart'),
					z.literal('metric'),
					z.literal('gauge'),
					z.literal('table'),
					z.literal('pivot'),
					z.literal('text'),
					z.literal('iframe'),
				]),
				options: z
					.union([
						z
							.object({
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								metric: z
									.object({
										type: z.union([z.literal('count'), z.literal('summary')]),
										field_id: z.string().optional(),
										aggregation: z.union([
											z.literal('sum'),
											z.literal('avg'),
											z.literal('count'),
											z.literal('min'),
											z.literal('max'),
										]),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										type: z
											.union([
												z.literal('default'),
												z.literal('filled'),
												z.literal('coloured'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('gray'),
												z.literal('red'),
												z.literal('green'),
												z.literal('yellow'),
												z.literal('pink'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('maroon'),
												z.literal('purple'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('pie'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										category: z
											.object({
												field_id: z.string(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												category_limit: z.number().optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
											})
											.passthrough()
											.optional(),
										value: z
											.object({
												type: z.union([
													z.literal('count'),
													z.literal('summary'),
												]),
												field_id: z.string().optional(),
												aggregation: z.string().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_percentage_on_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
										custom_color_schema: z
											.array(
												z
													.object({
														color: z.string().optional(),
														label: z.string().optional(),
													})
													.passthrough(),
											)
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('donut'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										category: z
											.object({
												field_id: z.string(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												category_limit: z.number().optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
											})
											.passthrough()
											.optional(),
										value: z
											.object({
												type: z.union([
													z.literal('count'),
													z.literal('summary'),
												]),
												field_id: z.string().optional(),
												aggregation: z.string().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_percentage_on_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
										custom_color_schema: z
											.array(
												z
													.object({
														color: z.string().optional(),
														label: z.string().optional(),
													})
													.passthrough(),
											)
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('bar'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										x_axis: z
											.object({
												field_id: z.string(),
												sort_by: z
													.union([z.literal('x_axis'), z.literal('y_axis')])
													.optional(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
												category_limit: z.number().optional(),
											})
											.passthrough()
											.optional(),
										y_axis: z
											.object({
												start_at_zero: z.boolean().optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																aggregation: z.string(),
															})
															.passthrough(),
													)
													.optional(),
												group_by: z.string().nullable().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_value_in_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('line'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										x_axis: z
											.object({
												field_id: z.string(),
												sort_by: z
													.union([z.literal('x_axis'), z.literal('y_axis')])
													.optional(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
												category_limit: z.number().optional(),
											})
											.passthrough()
											.optional(),
										y_axis: z
											.object({
												start_at_zero: z.boolean().optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																aggregation: z.string(),
															})
															.passthrough(),
													)
													.optional(),
												group_by: z.string().nullable().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										smooth_lines: z.boolean().optional(),
										plot_data_points: z.boolean().optional(),
										show_count_in_legend: z.boolean().optional(),
										show_value_in_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('scatter'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										x_axis: z
											.object({
												field_id: z.string(),
												sort_by: z
													.union([z.literal('x_axis'), z.literal('y_axis')])
													.optional(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
												category_limit: z.number().optional(),
											})
											.passthrough()
											.optional(),
										y_axis: z
											.object({
												start_at_zero: z.boolean().optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																aggregation: z.string(),
															})
															.passthrough(),
													)
													.optional(),
												group_by: z.string().nullable().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_value_in_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								content: z.string().optional(),
								type: z
									.union([z.literal('markdown'), z.literal('text')])
									.optional(),
								appearance: z
									.object({
										formatting: z
											.object({
												horizontal_align: z
													.union([
														z.literal('flex-start'),
														z.literal('center'),
														z.literal('flex-end'),
													])
													.optional(),
												vertical_align: z
													.union([
														z.literal('flex-start'),
														z.literal('center'),
														z.literal('flex-end'),
													])
													.optional(),
												bold: z.boolean().optional(),
												italic: z.boolean().optional(),
												underline: z.boolean().optional(),
												strikethrough: z.boolean().optional(),
											})
											.passthrough()
											.optional(),
										font: z
											.object({
												family: z.string().optional(),
												weight: z
													.union([
														z.literal(100),
														z.literal(200),
														z.literal(300),
														z.literal(400),
														z.literal(500),
														z.literal(600),
														z.literal(700),
														z.literal(800),
														z.literal(900),
													])
													.optional(),
												size: z.number().optional(),
												line_height: z.number().optional(),
											})
											.passthrough()
											.optional(),
										color: z.string().optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								url: z.string().optional(),
								allow_fullscreen: z.boolean().optional(),
							})
							.passthrough(),
						/* NocoDB documents these values as user-defined JSON keys. */ z.record(
							z.string(),
							NocoDBJsonSchema,
						),
					])
					.optional(),
				order: z.number().nullable().optional(),
				position: z
					.object({
						x: z.number().optional(),
						y: z.number().optional(),
						w: z.number().optional(),
						h: z.number().optional(),
					})
					.passthrough()
					.nullable()
					.optional(),
				table_id: z.string().nullable().optional(),
				view_id: z.string().nullable().optional(),
				error: z.boolean().optional(),
				created_at: z.string(),
				updated_at: z.string(),
			})
			.passthrough(),
	},
	widgetRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets/{widgetId}',
		operationId: 'widget-read',
		description:
			'Get Widget. Note: Widget APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						dashboardId: z.string(),
						widgetId: z.string(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				description: z.string().nullable().optional(),
				dashboard_id: z.string(),
				type: z.union([
					z.literal('chart'),
					z.literal('metric'),
					z.literal('gauge'),
					z.literal('table'),
					z.literal('pivot'),
					z.literal('text'),
					z.literal('iframe'),
				]),
				options: z
					.union([
						z
							.object({
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								metric: z
									.object({
										type: z.union([z.literal('count'), z.literal('summary')]),
										field_id: z.string().optional(),
										aggregation: z.union([
											z.literal('sum'),
											z.literal('avg'),
											z.literal('count'),
											z.literal('min'),
											z.literal('max'),
										]),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										type: z
											.union([
												z.literal('default'),
												z.literal('filled'),
												z.literal('coloured'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('gray'),
												z.literal('red'),
												z.literal('green'),
												z.literal('yellow'),
												z.literal('pink'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('maroon'),
												z.literal('purple'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('pie'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										category: z
											.object({
												field_id: z.string(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												category_limit: z.number().optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
											})
											.passthrough()
											.optional(),
										value: z
											.object({
												type: z.union([
													z.literal('count'),
													z.literal('summary'),
												]),
												field_id: z.string().optional(),
												aggregation: z.string().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_percentage_on_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
										custom_color_schema: z
											.array(
												z
													.object({
														color: z.string().optional(),
														label: z.string().optional(),
													})
													.passthrough(),
											)
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('donut'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										category: z
											.object({
												field_id: z.string(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												category_limit: z.number().optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
											})
											.passthrough()
											.optional(),
										value: z
											.object({
												type: z.union([
													z.literal('count'),
													z.literal('summary'),
												]),
												field_id: z.string().optional(),
												aggregation: z.string().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_percentage_on_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
										custom_color_schema: z
											.array(
												z
													.object({
														color: z.string().optional(),
														label: z.string().optional(),
													})
													.passthrough(),
											)
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('bar'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										x_axis: z
											.object({
												field_id: z.string(),
												sort_by: z
													.union([z.literal('x_axis'), z.literal('y_axis')])
													.optional(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
												category_limit: z.number().optional(),
											})
											.passthrough()
											.optional(),
										y_axis: z
											.object({
												start_at_zero: z.boolean().optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																aggregation: z.string(),
															})
															.passthrough(),
													)
													.optional(),
												group_by: z.string().nullable().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_value_in_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('line'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										x_axis: z
											.object({
												field_id: z.string(),
												sort_by: z
													.union([z.literal('x_axis'), z.literal('y_axis')])
													.optional(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
												category_limit: z.number().optional(),
											})
											.passthrough()
											.optional(),
										y_axis: z
											.object({
												start_at_zero: z.boolean().optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																aggregation: z.string(),
															})
															.passthrough(),
													)
													.optional(),
												group_by: z.string().nullable().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										smooth_lines: z.boolean().optional(),
										plot_data_points: z.boolean().optional(),
										show_count_in_legend: z.boolean().optional(),
										show_value_in_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('scatter'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										x_axis: z
											.object({
												field_id: z.string(),
												sort_by: z
													.union([z.literal('x_axis'), z.literal('y_axis')])
													.optional(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
												category_limit: z.number().optional(),
											})
											.passthrough()
											.optional(),
										y_axis: z
											.object({
												start_at_zero: z.boolean().optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																aggregation: z.string(),
															})
															.passthrough(),
													)
													.optional(),
												group_by: z.string().nullable().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_value_in_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								content: z.string().optional(),
								type: z
									.union([z.literal('markdown'), z.literal('text')])
									.optional(),
								appearance: z
									.object({
										formatting: z
											.object({
												horizontal_align: z
													.union([
														z.literal('flex-start'),
														z.literal('center'),
														z.literal('flex-end'),
													])
													.optional(),
												vertical_align: z
													.union([
														z.literal('flex-start'),
														z.literal('center'),
														z.literal('flex-end'),
													])
													.optional(),
												bold: z.boolean().optional(),
												italic: z.boolean().optional(),
												underline: z.boolean().optional(),
												strikethrough: z.boolean().optional(),
											})
											.passthrough()
											.optional(),
										font: z
											.object({
												family: z.string().optional(),
												weight: z
													.union([
														z.literal(100),
														z.literal(200),
														z.literal(300),
														z.literal(400),
														z.literal(500),
														z.literal(600),
														z.literal(700),
														z.literal(800),
														z.literal(900),
													])
													.optional(),
												size: z.number().optional(),
												line_height: z.number().optional(),
											})
											.passthrough()
											.optional(),
										color: z.string().optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								url: z.string().optional(),
								allow_fullscreen: z.boolean().optional(),
							})
							.passthrough(),
						/* NocoDB documents these values as user-defined JSON keys. */ z.record(
							z.string(),
							NocoDBJsonSchema,
						),
					])
					.optional(),
				order: z.number().nullable().optional(),
				position: z
					.object({
						x: z.number().optional(),
						y: z.number().optional(),
						w: z.number().optional(),
						h: z.number().optional(),
					})
					.passthrough()
					.nullable()
					.optional(),
				table_id: z.string().nullable().optional(),
				view_id: z.string().nullable().optional(),
				error: z.boolean().optional(),
				created_at: z.string(),
				updated_at: z.string(),
			})
			.passthrough(),
	},
	widgetUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets/{widgetId}',
		operationId: 'widget-update',
		description:
			'Update Widget. Note: Widget APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						dashboardId: z.string(),
						widgetId: z.string(),
					})
					.strict(),
				body: z
					.object({
						title: z.string().optional(),
						description: z.string().nullable().optional(),
						options: z
							.union([
								z
									.object({
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										metric: z
											.object({
												type: z.union([
													z.literal('count'),
													z.literal('summary'),
												]),
												field_id: z.string().optional(),
												aggregation: z.union([
													z.literal('sum'),
													z.literal('avg'),
													z.literal('count'),
													z.literal('min'),
													z.literal('max'),
												]),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												type: z
													.union([
														z.literal('default'),
														z.literal('filled'),
														z.literal('coloured'),
													])
													.optional(),
												theme: z
													.union([
														z.literal('gray'),
														z.literal('red'),
														z.literal('green'),
														z.literal('yellow'),
														z.literal('pink'),
														z.literal('blue'),
														z.literal('orange'),
														z.literal('maroon'),
														z.literal('purple'),
													])
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										content: z.string().optional(),
										type: z
											.union([z.literal('markdown'), z.literal('text')])
											.optional(),
										appearance: z
											.object({
												formatting: z
													.object({
														horizontal_align: z
															.union([
																z.literal('flex-start'),
																z.literal('center'),
																z.literal('flex-end'),
															])
															.optional(),
														vertical_align: z
															.union([
																z.literal('flex-start'),
																z.literal('center'),
																z.literal('flex-end'),
															])
															.optional(),
														bold: z.boolean().optional(),
														italic: z.boolean().optional(),
														underline: z.boolean().optional(),
														strikethrough: z.boolean().optional(),
													})
													.strict()
													.optional(),
												font: z
													.object({
														family: z.string().optional(),
														weight: z
															.union([
																z.literal(100),
																z.literal(200),
																z.literal(300),
																z.literal(400),
																z.literal(500),
																z.literal(600),
																z.literal(700),
																z.literal(800),
																z.literal(900),
															])
															.optional(),
														size: z.number().optional(),
														line_height: z.number().optional(),
													})
													.strict()
													.optional(),
												color: z.string().optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										url: z.string().optional(),
										allow_fullscreen: z.boolean().optional(),
									})
									.strict(),
								z
									.object({
										chart_type: z.literal('pie'),
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										data: z
											.object({
												category: z
													.object({
														field_id: z.string(),
														order_by: z
															.union([
																z.literal('default'),
																z.literal('asc'),
																z.literal('desc'),
															])
															.optional(),
														category_limit: z.number().optional(),
														include_empty_records: z.boolean().optional(),
														include_others: z.boolean().optional(),
													})
													.strict()
													.optional(),
												value: z
													.object({
														type: z.union([
															z.literal('count'),
															z.literal('summary'),
														]),
														field_id: z.string().optional(),
														aggregation: z.string().optional(),
													})
													.strict()
													.optional(),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												size: z
													.union([
														z.literal('small'),
														z.literal('medium'),
														z.literal('large'),
													])
													.optional(),
												show_count_in_legend: z.boolean().optional(),
												show_percentage_on_chart: z.boolean().optional(),
												legend_position: z
													.union([
														z.literal('top'),
														z.literal('right'),
														z.literal('bottom'),
														z.literal('left'),
														z.literal('none'),
													])
													.optional(),
												color_schema: z
													.union([
														z.literal('default'),
														z.literal('classic'),
														z.literal('vibrant'),
														z.literal('pastel'),
														z.literal('earth'),
														z.literal('monoBlue'),
														z.literal('custom'),
													])
													.optional(),
												custom_color_schema: z
													.array(
														z
															.object({
																color: z.string().optional(),
																label: z.string().optional(),
															})
															.strict(),
													)
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										chart_type: z.literal('donut'),
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										data: z
											.object({
												category: z
													.object({
														field_id: z.string(),
														order_by: z
															.union([
																z.literal('default'),
																z.literal('asc'),
																z.literal('desc'),
															])
															.optional(),
														category_limit: z.number().optional(),
														include_empty_records: z.boolean().optional(),
														include_others: z.boolean().optional(),
													})
													.strict()
													.optional(),
												value: z
													.object({
														type: z.union([
															z.literal('count'),
															z.literal('summary'),
														]),
														field_id: z.string().optional(),
														aggregation: z.string().optional(),
													})
													.strict()
													.optional(),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												size: z
													.union([
														z.literal('small'),
														z.literal('medium'),
														z.literal('large'),
													])
													.optional(),
												show_count_in_legend: z.boolean().optional(),
												show_percentage_on_chart: z.boolean().optional(),
												legend_position: z
													.union([
														z.literal('top'),
														z.literal('right'),
														z.literal('bottom'),
														z.literal('left'),
														z.literal('none'),
													])
													.optional(),
												color_schema: z
													.union([
														z.literal('default'),
														z.literal('classic'),
														z.literal('vibrant'),
														z.literal('pastel'),
														z.literal('earth'),
														z.literal('monoBlue'),
														z.literal('custom'),
													])
													.optional(),
												custom_color_schema: z
													.array(
														z
															.object({
																color: z.string().optional(),
																label: z.string().optional(),
															})
															.strict(),
													)
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										chart_type: z.literal('bar'),
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										data: z
											.object({
												x_axis: z
													.object({
														field_id: z.string(),
														sort_by: z
															.union([z.literal('x_axis'), z.literal('y_axis')])
															.optional(),
														order_by: z
															.union([
																z.literal('default'),
																z.literal('asc'),
																z.literal('desc'),
															])
															.optional(),
														include_empty_records: z.boolean().optional(),
														include_others: z.boolean().optional(),
														category_limit: z.number().optional(),
													})
													.strict()
													.optional(),
												y_axis: z
													.object({
														start_at_zero: z.boolean().optional(),
														fields: z
															.array(
																z
																	.object({
																		field_id: z.string(),
																		aggregation: z.string(),
																	})
																	.strict(),
															)
															.optional(),
														group_by: z.string().nullable().optional(),
													})
													.strict()
													.optional(),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												size: z
													.union([
														z.literal('small'),
														z.literal('medium'),
														z.literal('large'),
													])
													.optional(),
												show_count_in_legend: z.boolean().optional(),
												show_value_in_chart: z.boolean().optional(),
												legend_position: z
													.union([
														z.literal('top'),
														z.literal('right'),
														z.literal('bottom'),
														z.literal('left'),
														z.literal('none'),
													])
													.optional(),
												color_schema: z
													.union([
														z.literal('default'),
														z.literal('classic'),
														z.literal('vibrant'),
														z.literal('pastel'),
														z.literal('earth'),
														z.literal('monoBlue'),
														z.literal('custom'),
													])
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										chart_type: z.literal('line'),
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										data: z
											.object({
												x_axis: z
													.object({
														field_id: z.string(),
														sort_by: z
															.union([z.literal('x_axis'), z.literal('y_axis')])
															.optional(),
														order_by: z
															.union([
																z.literal('default'),
																z.literal('asc'),
																z.literal('desc'),
															])
															.optional(),
														include_empty_records: z.boolean().optional(),
														include_others: z.boolean().optional(),
														category_limit: z.number().optional(),
													})
													.strict()
													.optional(),
												y_axis: z
													.object({
														start_at_zero: z.boolean().optional(),
														fields: z
															.array(
																z
																	.object({
																		field_id: z.string(),
																		aggregation: z.string(),
																	})
																	.strict(),
															)
															.optional(),
														group_by: z.string().nullable().optional(),
													})
													.strict()
													.optional(),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												size: z
													.union([
														z.literal('small'),
														z.literal('medium'),
														z.literal('large'),
													])
													.optional(),
												smooth_lines: z.boolean().optional(),
												plot_data_points: z.boolean().optional(),
												show_count_in_legend: z.boolean().optional(),
												show_value_in_chart: z.boolean().optional(),
												legend_position: z
													.union([
														z.literal('top'),
														z.literal('right'),
														z.literal('bottom'),
														z.literal('left'),
														z.literal('none'),
													])
													.optional(),
												color_schema: z
													.union([
														z.literal('default'),
														z.literal('classic'),
														z.literal('vibrant'),
														z.literal('pastel'),
														z.literal('earth'),
														z.literal('monoBlue'),
														z.literal('custom'),
													])
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
								z
									.object({
										chart_type: z.literal('scatter'),
										data_source: z
											.union([
												z.literal('table'),
												z.literal('view'),
												z.literal('filter'),
											])
											.optional(),
										data: z
											.object({
												x_axis: z
													.object({
														field_id: z.string(),
														sort_by: z
															.union([z.literal('x_axis'), z.literal('y_axis')])
															.optional(),
														order_by: z
															.union([
																z.literal('default'),
																z.literal('asc'),
																z.literal('desc'),
															])
															.optional(),
														include_empty_records: z.boolean().optional(),
														include_others: z.boolean().optional(),
														category_limit: z.number().optional(),
													})
													.strict()
													.optional(),
												y_axis: z
													.object({
														start_at_zero: z.boolean().optional(),
														fields: z
															.array(
																z
																	.object({
																		field_id: z.string(),
																		aggregation: z.string(),
																	})
																	.strict(),
															)
															.optional(),
														group_by: z.string().nullable().optional(),
													})
													.strict()
													.optional(),
											})
											.strict()
											.optional(),
										appearance: z
											.object({
												size: z
													.union([
														z.literal('small'),
														z.literal('medium'),
														z.literal('large'),
													])
													.optional(),
												show_count_in_legend: z.boolean().optional(),
												show_value_in_chart: z.boolean().optional(),
												legend_position: z
													.union([
														z.literal('top'),
														z.literal('right'),
														z.literal('bottom'),
														z.literal('left'),
														z.literal('none'),
													])
													.optional(),
												color_schema: z
													.union([
														z.literal('default'),
														z.literal('classic'),
														z.literal('vibrant'),
														z.literal('pastel'),
														z.literal('earth'),
														z.literal('monoBlue'),
														z.literal('custom'),
													])
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
							])
							.optional(),
						order: z.number().optional(),
						position: z
							.object({
								x: z.number().optional(),
								y: z.number().optional(),
								w: z.number().optional(),
								h: z.number().optional(),
							})
							.strict()
							.optional(),
						table_id: z.string().nullable().optional(),
						view_id: z.string().nullable().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				description: z.string().nullable().optional(),
				dashboard_id: z.string(),
				type: z.union([
					z.literal('chart'),
					z.literal('metric'),
					z.literal('gauge'),
					z.literal('table'),
					z.literal('pivot'),
					z.literal('text'),
					z.literal('iframe'),
				]),
				options: z
					.union([
						z
							.object({
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								metric: z
									.object({
										type: z.union([z.literal('count'), z.literal('summary')]),
										field_id: z.string().optional(),
										aggregation: z.union([
											z.literal('sum'),
											z.literal('avg'),
											z.literal('count'),
											z.literal('min'),
											z.literal('max'),
										]),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										type: z
											.union([
												z.literal('default'),
												z.literal('filled'),
												z.literal('coloured'),
											])
											.optional(),
										theme: z
											.union([
												z.literal('gray'),
												z.literal('red'),
												z.literal('green'),
												z.literal('yellow'),
												z.literal('pink'),
												z.literal('blue'),
												z.literal('orange'),
												z.literal('maroon'),
												z.literal('purple'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('pie'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										category: z
											.object({
												field_id: z.string(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												category_limit: z.number().optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
											})
											.passthrough()
											.optional(),
										value: z
											.object({
												type: z.union([
													z.literal('count'),
													z.literal('summary'),
												]),
												field_id: z.string().optional(),
												aggregation: z.string().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_percentage_on_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
										custom_color_schema: z
											.array(
												z
													.object({
														color: z.string().optional(),
														label: z.string().optional(),
													})
													.passthrough(),
											)
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('donut'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										category: z
											.object({
												field_id: z.string(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												category_limit: z.number().optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
											})
											.passthrough()
											.optional(),
										value: z
											.object({
												type: z.union([
													z.literal('count'),
													z.literal('summary'),
												]),
												field_id: z.string().optional(),
												aggregation: z.string().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_percentage_on_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
										custom_color_schema: z
											.array(
												z
													.object({
														color: z.string().optional(),
														label: z.string().optional(),
													})
													.passthrough(),
											)
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('bar'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										x_axis: z
											.object({
												field_id: z.string(),
												sort_by: z
													.union([z.literal('x_axis'), z.literal('y_axis')])
													.optional(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
												category_limit: z.number().optional(),
											})
											.passthrough()
											.optional(),
										y_axis: z
											.object({
												start_at_zero: z.boolean().optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																aggregation: z.string(),
															})
															.passthrough(),
													)
													.optional(),
												group_by: z.string().nullable().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_value_in_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('line'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										x_axis: z
											.object({
												field_id: z.string(),
												sort_by: z
													.union([z.literal('x_axis'), z.literal('y_axis')])
													.optional(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
												category_limit: z.number().optional(),
											})
											.passthrough()
											.optional(),
										y_axis: z
											.object({
												start_at_zero: z.boolean().optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																aggregation: z.string(),
															})
															.passthrough(),
													)
													.optional(),
												group_by: z.string().nullable().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										smooth_lines: z.boolean().optional(),
										plot_data_points: z.boolean().optional(),
										show_count_in_legend: z.boolean().optional(),
										show_value_in_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								chart_type: z.literal('scatter'),
								data_source: z
									.union([
										z.literal('table'),
										z.literal('view'),
										z.literal('filter'),
									])
									.optional(),
								data: z
									.object({
										x_axis: z
											.object({
												field_id: z.string(),
												sort_by: z
													.union([z.literal('x_axis'), z.literal('y_axis')])
													.optional(),
												order_by: z
													.union([
														z.literal('default'),
														z.literal('asc'),
														z.literal('desc'),
													])
													.optional(),
												include_empty_records: z.boolean().optional(),
												include_others: z.boolean().optional(),
												category_limit: z.number().optional(),
											})
											.passthrough()
											.optional(),
										y_axis: z
											.object({
												start_at_zero: z.boolean().optional(),
												fields: z
													.array(
														z
															.object({
																field_id: z.string(),
																aggregation: z.string(),
															})
															.passthrough(),
													)
													.optional(),
												group_by: z.string().nullable().optional(),
											})
											.passthrough()
											.optional(),
									})
									.passthrough()
									.optional(),
								appearance: z
									.object({
										size: z
											.union([
												z.literal('small'),
												z.literal('medium'),
												z.literal('large'),
											])
											.optional(),
										show_count_in_legend: z.boolean().optional(),
										show_value_in_chart: z.boolean().optional(),
										legend_position: z
											.union([
												z.literal('top'),
												z.literal('right'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('none'),
											])
											.optional(),
										color_schema: z
											.union([
												z.literal('default'),
												z.literal('classic'),
												z.literal('vibrant'),
												z.literal('pastel'),
												z.literal('earth'),
												z.literal('monoBlue'),
												z.literal('custom'),
											])
											.optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								content: z.string().optional(),
								type: z
									.union([z.literal('markdown'), z.literal('text')])
									.optional(),
								appearance: z
									.object({
										formatting: z
											.object({
												horizontal_align: z
													.union([
														z.literal('flex-start'),
														z.literal('center'),
														z.literal('flex-end'),
													])
													.optional(),
												vertical_align: z
													.union([
														z.literal('flex-start'),
														z.literal('center'),
														z.literal('flex-end'),
													])
													.optional(),
												bold: z.boolean().optional(),
												italic: z.boolean().optional(),
												underline: z.boolean().optional(),
												strikethrough: z.boolean().optional(),
											})
											.passthrough()
											.optional(),
										font: z
											.object({
												family: z.string().optional(),
												weight: z
													.union([
														z.literal(100),
														z.literal(200),
														z.literal(300),
														z.literal(400),
														z.literal(500),
														z.literal(600),
														z.literal(700),
														z.literal(800),
														z.literal(900),
													])
													.optional(),
												size: z.number().optional(),
												line_height: z.number().optional(),
											})
											.passthrough()
											.optional(),
										color: z.string().optional(),
									})
									.passthrough()
									.optional(),
							})
							.passthrough(),
						z
							.object({
								url: z.string().optional(),
								allow_fullscreen: z.boolean().optional(),
							})
							.passthrough(),
						/* NocoDB documents these values as user-defined JSON keys. */ z.record(
							z.string(),
							NocoDBJsonSchema,
						),
					])
					.optional(),
				order: z.number().nullable().optional(),
				position: z
					.object({
						x: z.number().optional(),
						y: z.number().optional(),
						w: z.number().optional(),
						h: z.number().optional(),
					})
					.passthrough()
					.nullable()
					.optional(),
				table_id: z.string().nullable().optional(),
				view_id: z.string().nullable().optional(),
				error: z.boolean().optional(),
				created_at: z.string(),
				updated_at: z.string(),
			})
			.passthrough(),
	},
	widgetDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets/{widgetId}',
		operationId: 'widget-delete',
		description:
			'Delete Widget. Note: Widget APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						dashboardId: z.string(),
						widgetId: z.string(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z.undefined(),
	},
	widgetDataRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/dashboards/{dashboardId}/widgets/{widgetId}/data',
		operationId: 'widget-data-read',
		description:
			'Get Widget Data. Note: Widget APIs are available on cloud-hosted Enterprise plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						dashboardId: z.string(),
						widgetId: z.string(),
					})
					.strict(),
			})
			.strict(),
		outputSchema:
			/* NocoDB documents these values as user-defined JSON keys. */ z.record(
				z.string(),
				NocoDBJsonSchema,
			),
	},
	workflowsList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/workflows',
		operationId: 'workflows-list',
		description:
			'List Workflows. Note: Workflow APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({ path: z.object({ baseId: z.string() }).strict() })
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							title: z.string(),
							description: z.string().nullable().optional(),
							base_id: z.string(),
							workspace_id: z.string(),
							enabled: z.boolean().optional(),
							created_at: z.string().optional(),
							updated_at: z.string().optional(),
							created_by: z.string().optional(),
							updated_by: z.string().optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	workflowRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/workflows/{workflowId}',
		operationId: 'workflow-read',
		description:
			'Get Workflow. Note: Workflow APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), workflowId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string(),
				description: z.string().nullable().optional(),
				base_id: z.string(),
				workspace_id: z.string(),
				enabled: z.boolean().optional(),
				nodes: z
					.array(
						z
							.object({
								id: z.string(),
								type: z.string(),
								position: z
									.object({ x: z.number(), y: z.number() })
									.passthrough(),
								data: z
									.object({
										title: z.string(),
										description: z.string().optional(),
										config:
											/* NocoDB documents these values as user-defined JSON keys. */ z.record(
												z.string(),
												NocoDBJsonSchema,
											),
										testResult: z
											.object({
												nodeId: z.string(),
												nodeTitle: z.string(),
												status: z.union([
													z.literal('pending'),
													z.literal('running'),
													z.literal('success'),
													z.literal('error'),
													z.literal('skipped'),
												]),
												input:
													/* NocoDB documents these values as user-defined JSON keys. */ z
														.record(z.string(), NocoDBJsonSchema)
														.optional(),
												output:
													/* NocoDB documents these values as user-defined JSON keys. */ z
														.record(z.string(), NocoDBJsonSchema)
														.optional(),
												error: z.string().optional(),
												startTime: z.number(),
												endTime: z.number().optional(),
												nextNode: z.string().optional(),
												logs: z
													.array(
														z
															.object({
																level: z.union([
																	z.literal('info'),
																	z.literal('warn'),
																	z.literal('error'),
																]),
																message: z.string(),
																ts: z.number().optional(),
																data: /* NocoDB documents these values as user-defined JSON keys. */ z
																	.record(z.string(), NocoDBJsonSchema)
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
												metrics:
													/* NocoDB documents these values as user-defined JSON keys. */ z
														.record(z.string(), NocoDBJsonSchema)
														.optional(),
												inputVariables: z
													.array(
														z
															.object({
																key: z.string(),
																name: z.string(),
																type: z.union([
																	z.literal('string'),
																	z.literal('number'),
																	z.literal('integer'),
																	z.literal('boolean'),
																	z.literal('object'),
																	z.literal('array'),
																	z.literal('date'),
																	z.literal('datetime'),
																]),
																groupKey: z
																	.union([
																		z.literal('meta'),
																		z.literal('fields'),
																		z.literal('iteration'),
																	])
																	.optional(),
																isArray: z.boolean().optional(),
																extra: z
																	.object({
																		entity_id: z.string().optional(),
																		entity: z
																			.union([
																				z.literal('column'),
																				z.literal('table'),
																				z.literal('view'),
																			])
																			.optional(),
																		icon: z.string().optional(),
																		uiType: z.string().optional(),
																		description: z.string().optional(),
																		port: z.string().optional(),
																	})
																	.passthrough()
																	.optional(),
																children: z
																	.array(
																		/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																	)
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
												outputVariables: z
													.array(
														z
															.object({
																key: z.string(),
																name: z.string(),
																type: z.union([
																	z.literal('string'),
																	z.literal('number'),
																	z.literal('integer'),
																	z.literal('boolean'),
																	z.literal('object'),
																	z.literal('array'),
																	z.literal('date'),
																	z.literal('datetime'),
																]),
																groupKey: z
																	.union([
																		z.literal('meta'),
																		z.literal('fields'),
																		z.literal('iteration'),
																	])
																	.optional(),
																isArray: z.boolean().optional(),
																extra: z
																	.object({
																		entity_id: z.string().optional(),
																		entity: z
																			.union([
																				z.literal('column'),
																				z.literal('table'),
																				z.literal('view'),
																			])
																			.optional(),
																		icon: z.string().optional(),
																		uiType: z.string().optional(),
																		description: z.string().optional(),
																		port: z.string().optional(),
																	})
																	.passthrough()
																	.optional(),
																children: z
																	.array(
																		/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																	)
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
												loopContext: z
													.object({
														state: z
															.object({
																items: z
																	.array(
																		/* NocoDB documents these values as user-defined JSON keys. */ z.record(
																			z.string(),
																			NocoDBJsonSchema,
																		),
																	)
																	.optional(),
																currentIndex: z.number().optional(),
																totalItems: z.number().optional(),
															})
															.passthrough()
															.optional(),
														bodyPort: z.string().optional(),
														exitPort: z.string().optional(),
													})
													.passthrough()
													.optional(),
												isStale: z.boolean().optional(),
											})
											.passthrough()
											.optional(),
										inputVariables: z
											.array(
												z
													.object({
														key: z.string(),
														name: z.string(),
														type: z.union([
															z.literal('string'),
															z.literal('number'),
															z.literal('integer'),
															z.literal('boolean'),
															z.literal('object'),
															z.literal('array'),
															z.literal('date'),
															z.literal('datetime'),
														]),
														groupKey: z
															.union([
																z.literal('meta'),
																z.literal('fields'),
																z.literal('iteration'),
															])
															.optional(),
														isArray: z.boolean().optional(),
														extra: z
															.object({
																entity_id: z.string().optional(),
																entity: z
																	.union([
																		z.literal('column'),
																		z.literal('table'),
																		z.literal('view'),
																	])
																	.optional(),
																icon: z.string().optional(),
																uiType: z.string().optional(),
																description: z.string().optional(),
																port: z.string().optional(),
															})
															.passthrough()
															.optional(),
														children: z
															.array(
																/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
															)
															.optional(),
													})
													.passthrough(),
											)
											.optional(),
										outputVariables: z
											.array(
												z
													.object({
														key: z.string(),
														name: z.string(),
														type: z.union([
															z.literal('string'),
															z.literal('number'),
															z.literal('integer'),
															z.literal('boolean'),
															z.literal('object'),
															z.literal('array'),
															z.literal('date'),
															z.literal('datetime'),
														]),
														groupKey: z
															.union([
																z.literal('meta'),
																z.literal('fields'),
																z.literal('iteration'),
															])
															.optional(),
														isArray: z.boolean().optional(),
														extra: z
															.object({
																entity_id: z.string().optional(),
																entity: z
																	.union([
																		z.literal('column'),
																		z.literal('table'),
																		z.literal('view'),
																	])
																	.optional(),
																icon: z.string().optional(),
																uiType: z.string().optional(),
																description: z.string().optional(),
																port: z.string().optional(),
															})
															.passthrough()
															.optional(),
														children: z
															.array(
																/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
															)
															.optional(),
													})
													.passthrough(),
											)
											.optional(),
									})
									.passthrough(),
								targetPosition: z
									.union([
										z.literal('top'),
										z.literal('bottom'),
										z.literal('left'),
										z.literal('right'),
									])
									.optional(),
								sourcePosition: z
									.union([
										z.literal('top'),
										z.literal('bottom'),
										z.literal('left'),
										z.literal('right'),
									])
									.optional(),
							})
							.passthrough(),
					)
					.optional(),
				edges: z
					.array(
						z
							.object({
								id: z.string(),
								source: z.string(),
								target: z.string(),
								animated: z.boolean().optional(),
								label: z.string().optional(),
								sourcePortId: z.string().optional(),
								targetPortId: z.string().optional(),
							})
							.passthrough(),
					)
					.optional(),
				draft: z
					.object({
						nodes: z
							.array(
								z
									.object({
										id: z.string(),
										type: z.string(),
										position: z
											.object({ x: z.number(), y: z.number() })
											.passthrough(),
										data: z
											.object({
												title: z.string(),
												description: z.string().optional(),
												config:
													/* NocoDB documents these values as user-defined JSON keys. */ z.record(
														z.string(),
														NocoDBJsonSchema,
													),
												testResult: z
													.object({
														nodeId: z.string(),
														nodeTitle: z.string(),
														status: z.union([
															z.literal('pending'),
															z.literal('running'),
															z.literal('success'),
															z.literal('error'),
															z.literal('skipped'),
														]),
														input:
															/* NocoDB documents these values as user-defined JSON keys. */ z
																.record(z.string(), NocoDBJsonSchema)
																.optional(),
														output:
															/* NocoDB documents these values as user-defined JSON keys. */ z
																.record(z.string(), NocoDBJsonSchema)
																.optional(),
														error: z.string().optional(),
														startTime: z.number(),
														endTime: z.number().optional(),
														nextNode: z.string().optional(),
														logs: z
															.array(
																z
																	.object({
																		level: z.union([
																			z.literal('info'),
																			z.literal('warn'),
																			z.literal('error'),
																		]),
																		message: z.string(),
																		ts: z.number().optional(),
																		data: /* NocoDB documents these values as user-defined JSON keys. */ z
																			.record(z.string(), NocoDBJsonSchema)
																			.optional(),
																	})
																	.passthrough(),
															)
															.optional(),
														metrics:
															/* NocoDB documents these values as user-defined JSON keys. */ z
																.record(z.string(), NocoDBJsonSchema)
																.optional(),
														inputVariables: z
															.array(
																z
																	.object({
																		key: z.string(),
																		name: z.string(),
																		type: z.union([
																			z.literal('string'),
																			z.literal('number'),
																			z.literal('integer'),
																			z.literal('boolean'),
																			z.literal('object'),
																			z.literal('array'),
																			z.literal('date'),
																			z.literal('datetime'),
																		]),
																		groupKey: z
																			.union([
																				z.literal('meta'),
																				z.literal('fields'),
																				z.literal('iteration'),
																			])
																			.optional(),
																		isArray: z.boolean().optional(),
																		extra: z
																			.object({
																				entity_id: z.string().optional(),
																				entity: z
																					.union([
																						z.literal('column'),
																						z.literal('table'),
																						z.literal('view'),
																					])
																					.optional(),
																				icon: z.string().optional(),
																				uiType: z.string().optional(),
																				description: z.string().optional(),
																				port: z.string().optional(),
																			})
																			.passthrough()
																			.optional(),
																		children: z
																			.array(
																				/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																			)
																			.optional(),
																	})
																	.passthrough(),
															)
															.optional(),
														outputVariables: z
															.array(
																z
																	.object({
																		key: z.string(),
																		name: z.string(),
																		type: z.union([
																			z.literal('string'),
																			z.literal('number'),
																			z.literal('integer'),
																			z.literal('boolean'),
																			z.literal('object'),
																			z.literal('array'),
																			z.literal('date'),
																			z.literal('datetime'),
																		]),
																		groupKey: z
																			.union([
																				z.literal('meta'),
																				z.literal('fields'),
																				z.literal('iteration'),
																			])
																			.optional(),
																		isArray: z.boolean().optional(),
																		extra: z
																			.object({
																				entity_id: z.string().optional(),
																				entity: z
																					.union([
																						z.literal('column'),
																						z.literal('table'),
																						z.literal('view'),
																					])
																					.optional(),
																				icon: z.string().optional(),
																				uiType: z.string().optional(),
																				description: z.string().optional(),
																				port: z.string().optional(),
																			})
																			.passthrough()
																			.optional(),
																		children: z
																			.array(
																				/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																			)
																			.optional(),
																	})
																	.passthrough(),
															)
															.optional(),
														loopContext: z
															.object({
																state: z
																	.object({
																		items: z
																			.array(
																				/* NocoDB documents these values as user-defined JSON keys. */ z.record(
																					z.string(),
																					NocoDBJsonSchema,
																				),
																			)
																			.optional(),
																		currentIndex: z.number().optional(),
																		totalItems: z.number().optional(),
																	})
																	.passthrough()
																	.optional(),
																bodyPort: z.string().optional(),
																exitPort: z.string().optional(),
															})
															.passthrough()
															.optional(),
														isStale: z.boolean().optional(),
													})
													.passthrough()
													.optional(),
												inputVariables: z
													.array(
														z
															.object({
																key: z.string(),
																name: z.string(),
																type: z.union([
																	z.literal('string'),
																	z.literal('number'),
																	z.literal('integer'),
																	z.literal('boolean'),
																	z.literal('object'),
																	z.literal('array'),
																	z.literal('date'),
																	z.literal('datetime'),
																]),
																groupKey: z
																	.union([
																		z.literal('meta'),
																		z.literal('fields'),
																		z.literal('iteration'),
																	])
																	.optional(),
																isArray: z.boolean().optional(),
																extra: z
																	.object({
																		entity_id: z.string().optional(),
																		entity: z
																			.union([
																				z.literal('column'),
																				z.literal('table'),
																				z.literal('view'),
																			])
																			.optional(),
																		icon: z.string().optional(),
																		uiType: z.string().optional(),
																		description: z.string().optional(),
																		port: z.string().optional(),
																	})
																	.passthrough()
																	.optional(),
																children: z
																	.array(
																		/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																	)
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
												outputVariables: z
													.array(
														z
															.object({
																key: z.string(),
																name: z.string(),
																type: z.union([
																	z.literal('string'),
																	z.literal('number'),
																	z.literal('integer'),
																	z.literal('boolean'),
																	z.literal('object'),
																	z.literal('array'),
																	z.literal('date'),
																	z.literal('datetime'),
																]),
																groupKey: z
																	.union([
																		z.literal('meta'),
																		z.literal('fields'),
																		z.literal('iteration'),
																	])
																	.optional(),
																isArray: z.boolean().optional(),
																extra: z
																	.object({
																		entity_id: z.string().optional(),
																		entity: z
																			.union([
																				z.literal('column'),
																				z.literal('table'),
																				z.literal('view'),
																			])
																			.optional(),
																		icon: z.string().optional(),
																		uiType: z.string().optional(),
																		description: z.string().optional(),
																		port: z.string().optional(),
																	})
																	.passthrough()
																	.optional(),
																children: z
																	.array(
																		/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																	)
																	.optional(),
															})
															.passthrough(),
													)
													.optional(),
											})
											.passthrough(),
										targetPosition: z
											.union([
												z.literal('top'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('right'),
											])
											.optional(),
										sourcePosition: z
											.union([
												z.literal('top'),
												z.literal('bottom'),
												z.literal('left'),
												z.literal('right'),
											])
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						edges: z
							.array(
								z
									.object({
										id: z.string(),
										source: z.string(),
										target: z.string(),
										animated: z.boolean().optional(),
										label: z.string().optional(),
										sourcePortId: z.string().optional(),
										targetPortId: z.string().optional(),
									})
									.passthrough(),
							)
							.optional(),
					})
					.passthrough()
					.optional(),
				options: z
					.object({
						run_as: z
							.object({
								type: z.union([
									z.literal('service_account'),
									z.literal('role'),
									z.literal('user'),
								]),
								value: z.string().optional(),
							})
							.passthrough()
							.optional(),
						icon: z.string().optional(),
					})
					.passthrough()
					.optional(),
				created_at: z.string(),
				updated_at: z.string(),
				created_by: z.string().optional(),
				updated_by: z.string().optional(),
			})
			.passthrough(),
	},
	workflowExecute: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/workflows/{workflowId}/execute',
		operationId: 'workflow-execute',
		description:
			'Execute Workflow. Note: Workflow APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), workflowId: z.string() }).strict(),
				body: z
					.object({
						trigger_data:
							/* NocoDB documents these values as user-defined JSON keys. */ z
								.record(z.string(), NocoDBJsonSchema)
								.optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z.object({ id: z.string().optional() }).passthrough(),
	},
	workflowExecutionsList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/workflows/{workflowId}/executions',
		operationId: 'workflow-executions-list',
		description:
			'List Workflow Executions. Note: Workflow APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), workflowId: z.string() }).strict(),
				query: z
					.object({
						limit: z.number().int().optional(),
						offset: z.number().int().optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							workflow_id: z.string(),
							status: z.union([
								z.literal('queued'),
								z.literal('running'),
								z.literal('waiting'),
								z.literal('paused'),
								z.literal('completed'),
								z.literal('error'),
								z.literal('cancelled'),
								z.literal('skipped'),
							]),
							started_at: z.string().nullable().optional(),
							finished_at: z.string().nullable().optional(),
							parent_execution_id: z.string().nullable().optional(),
							execution_depth: z.number().int().optional(),
							triggered_by: z.string().nullable().optional(),
							created_at: z.string().optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	workflowExecutionRead: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/workflows/{workflowId}/executions/{executionId}',
		operationId: 'workflow-execution-read',
		description:
			'Get Workflow Execution. Note: Workflow APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						workflowId: z.string(),
						executionId: z.string(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				workflow_id: z.string(),
				status: z.union([
					z.literal('queued'),
					z.literal('running'),
					z.literal('waiting'),
					z.literal('paused'),
					z.literal('completed'),
					z.literal('error'),
					z.literal('cancelled'),
					z.literal('skipped'),
				]),
				execution_data: z
					.object({
						id: z.string(),
						workflowId: z.string(),
						status: z.union([
							z.literal('queued'),
							z.literal('running'),
							z.literal('waiting'),
							z.literal('paused'),
							z.literal('completed'),
							z.literal('error'),
							z.literal('cancelled'),
							z.literal('skipped'),
						]),
						startTime: z.number(),
						endTime: z.number().optional(),
						nodeResults: z.array(
							z
								.object({
									nodeId: z.string(),
									nodeTitle: z.string(),
									status: z.union([
										z.literal('pending'),
										z.literal('running'),
										z.literal('success'),
										z.literal('error'),
										z.literal('skipped'),
									]),
									input:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
									output:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
									error: z.string().optional(),
									startTime: z.number(),
									endTime: z.number().optional(),
									nextNode: z.string().optional(),
									logs: z
										.array(
											z
												.object({
													level: z.union([
														z.literal('info'),
														z.literal('warn'),
														z.literal('error'),
													]),
													message: z.string(),
													ts: z.number().optional(),
													data: /* NocoDB documents these values as user-defined JSON keys. */ z
														.record(z.string(), NocoDBJsonSchema)
														.optional(),
												})
												.passthrough(),
										)
										.optional(),
									metrics:
										/* NocoDB documents these values as user-defined JSON keys. */ z
											.record(z.string(), NocoDBJsonSchema)
											.optional(),
									inputVariables: z
										.array(
											z
												.object({
													key: z.string(),
													name: z.string(),
													type: z.union([
														z.literal('string'),
														z.literal('number'),
														z.literal('integer'),
														z.literal('boolean'),
														z.literal('object'),
														z.literal('array'),
														z.literal('date'),
														z.literal('datetime'),
													]),
													groupKey: z
														.union([
															z.literal('meta'),
															z.literal('fields'),
															z.literal('iteration'),
														])
														.optional(),
													isArray: z.boolean().optional(),
													extra: z
														.object({
															entity_id: z.string().optional(),
															entity: z
																.union([
																	z.literal('column'),
																	z.literal('table'),
																	z.literal('view'),
																])
																.optional(),
															icon: z.string().optional(),
															uiType: z.string().optional(),
															description: z.string().optional(),
															port: z.string().optional(),
														})
														.passthrough()
														.optional(),
													children: z
														.array(
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														)
														.optional(),
												})
												.passthrough(),
										)
										.optional(),
									outputVariables: z
										.array(
											z
												.object({
													key: z.string(),
													name: z.string(),
													type: z.union([
														z.literal('string'),
														z.literal('number'),
														z.literal('integer'),
														z.literal('boolean'),
														z.literal('object'),
														z.literal('array'),
														z.literal('date'),
														z.literal('datetime'),
													]),
													groupKey: z
														.union([
															z.literal('meta'),
															z.literal('fields'),
															z.literal('iteration'),
														])
														.optional(),
													isArray: z.boolean().optional(),
													extra: z
														.object({
															entity_id: z.string().optional(),
															entity: z
																.union([
																	z.literal('column'),
																	z.literal('table'),
																	z.literal('view'),
																])
																.optional(),
															icon: z.string().optional(),
															uiType: z.string().optional(),
															description: z.string().optional(),
															port: z.string().optional(),
														})
														.passthrough()
														.optional(),
													children: z
														.array(
															/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
														)
														.optional(),
												})
												.passthrough(),
										)
										.optional(),
									loopContext: z
										.object({
											state: z
												.object({
													items: z
														.array(
															/* NocoDB documents these values as user-defined JSON keys. */ z.record(
																z.string(),
																NocoDBJsonSchema,
															),
														)
														.optional(),
													currentIndex: z.number().optional(),
													totalItems: z.number().optional(),
												})
												.passthrough()
												.optional(),
											bodyPort: z.string().optional(),
											exitPort: z.string().optional(),
										})
										.passthrough()
										.optional(),
									isStale: z.boolean().optional(),
								})
								.passthrough(),
						),
						currentNodeId: z.string().optional(),
						triggerData:
							/* NocoDB documents these values as user-defined JSON keys. */ z
								.record(z.string(), NocoDBJsonSchema)
								.optional(),
						triggerNodeTitle: z.string().optional(),
						loops: z
							.record(
								z.string(),
								z
									.object({
										nodeId: z.string(),
										nodeTitle: z.string(),
										totalIterations: z.number(),
										iterations: z
											.record(
												z.string(),
												z
													.object({
														iterationIndex: z.number().optional(),
														nodeResults: z
															.array(
																z
																	.object({
																		nodeId: z.string(),
																		nodeTitle: z.string(),
																		status: z.union([
																			z.literal('pending'),
																			z.literal('running'),
																			z.literal('success'),
																			z.literal('error'),
																			z.literal('skipped'),
																		]),
																		input:
																			/* NocoDB documents these values as user-defined JSON keys. */ z
																				.record(z.string(), NocoDBJsonSchema)
																				.optional(),
																		output:
																			/* NocoDB documents these values as user-defined JSON keys. */ z
																				.record(z.string(), NocoDBJsonSchema)
																				.optional(),
																		error: z.string().optional(),
																		startTime: z.number(),
																		endTime: z.number().optional(),
																		nextNode: z.string().optional(),
																		logs: z
																			.array(
																				z
																					.object({
																						level: z.union([
																							z.literal('info'),
																							z.literal('warn'),
																							z.literal('error'),
																						]),
																						message: z.string(),
																						ts: z.number().optional(),
																						data: /* NocoDB documents these values as user-defined JSON keys. */ z
																							.record(
																								z.string(),
																								NocoDBJsonSchema,
																							)
																							.optional(),
																					})
																					.passthrough(),
																			)
																			.optional(),
																		metrics:
																			/* NocoDB documents these values as user-defined JSON keys. */ z
																				.record(z.string(), NocoDBJsonSchema)
																				.optional(),
																		inputVariables: z
																			.array(
																				z
																					.object({
																						key: z.string(),
																						name: z.string(),
																						type: z.union([
																							z.literal('string'),
																							z.literal('number'),
																							z.literal('integer'),
																							z.literal('boolean'),
																							z.literal('object'),
																							z.literal('array'),
																							z.literal('date'),
																							z.literal('datetime'),
																						]),
																						groupKey: z
																							.union([
																								z.literal('meta'),
																								z.literal('fields'),
																								z.literal('iteration'),
																							])
																							.optional(),
																						isArray: z.boolean().optional(),
																						extra: z
																							.object({
																								entity_id: z
																									.string()
																									.optional(),
																								entity: z
																									.union([
																										z.literal('column'),
																										z.literal('table'),
																										z.literal('view'),
																									])
																									.optional(),
																								icon: z.string().optional(),
																								uiType: z.string().optional(),
																								description: z
																									.string()
																									.optional(),
																								port: z.string().optional(),
																							})
																							.passthrough()
																							.optional(),
																						children: z
																							.array(
																								/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																							)
																							.optional(),
																					})
																					.passthrough(),
																			)
																			.optional(),
																		outputVariables: z
																			.array(
																				z
																					.object({
																						key: z.string(),
																						name: z.string(),
																						type: z.union([
																							z.literal('string'),
																							z.literal('number'),
																							z.literal('integer'),
																							z.literal('boolean'),
																							z.literal('object'),
																							z.literal('array'),
																							z.literal('date'),
																							z.literal('datetime'),
																						]),
																						groupKey: z
																							.union([
																								z.literal('meta'),
																								z.literal('fields'),
																								z.literal('iteration'),
																							])
																							.optional(),
																						isArray: z.boolean().optional(),
																						extra: z
																							.object({
																								entity_id: z
																									.string()
																									.optional(),
																								entity: z
																									.union([
																										z.literal('column'),
																										z.literal('table'),
																										z.literal('view'),
																									])
																									.optional(),
																								icon: z.string().optional(),
																								uiType: z.string().optional(),
																								description: z
																									.string()
																									.optional(),
																								port: z.string().optional(),
																							})
																							.passthrough()
																							.optional(),
																						children: z
																							.array(
																								/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
																							)
																							.optional(),
																					})
																					.passthrough(),
																			)
																			.optional(),
																		loopContext: z
																			.object({
																				state: z
																					.object({
																						items: z
																							.array(
																								/* NocoDB documents these values as user-defined JSON keys. */ z.record(
																									z.string(),
																									NocoDBJsonSchema,
																								),
																							)
																							.optional(),
																						currentIndex: z.number().optional(),
																						totalItems: z.number().optional(),
																					})
																					.passthrough()
																					.optional(),
																				bodyPort: z.string().optional(),
																				exitPort: z.string().optional(),
																			})
																			.passthrough()
																			.optional(),
																		isStale: z.boolean().optional(),
																	})
																	.passthrough(),
															)
															.optional(),
														childLoops: z
															.record(
																z.string(),
																/* Recursive/open-ended provider JSON value validated as JSON. */ NocoDBJsonSchema,
															)
															.optional(),
													})
													.passthrough(),
											)
											.optional(),
									})
									.passthrough(),
							)
							.optional(),
						pausedAt: z.number().optional(),
						resumeAt: z.number().optional(),
						nextNodeId: z.string().optional(),
						skipReason: z
							.union([
								z.literal('self_triggered'),
								z.literal('chain_depth_exceeded'),
							])
							.optional(),
						skippedCount: z.number().int().optional(),
						errorMessage: z.string().optional(),
					})
					.passthrough()
					.optional(),
				started_at: z.string().nullable().optional(),
				finished_at: z.string().nullable().optional(),
				parent_execution_id: z.string().nullable().optional(),
				execution_depth: z.number().int().optional(),
				triggered_by: z.string().nullable().optional(),
				created_at: z.string().optional(),
			})
			.passthrough(),
	},
	dbDataTableRowList: {
		method: 'GET',
		path: '/api/v3/data/{baseId}/{tableId}/records',
		operationId: 'db-data-table-row-list',
		description: 'List Table Records',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), tableId: z.string() }).strict(),
				query: z
					.object({
						fields: z.union([z.array(z.string()), z.string()]).optional(),
						sort: z
							.union([
								z.array(
									z
										.object({
											direction: z
												.union([z.literal('asc'), z.literal('desc')])
												.optional(),
											field: z.string(),
										})
										.strict(),
								),
								z
									.object({
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										field: z.string(),
									})
									.strict(),
							])
							.optional(),
						where: z.string().optional(),
						whereTz: z.string().optional(),
						page: z.number().int().min(1).optional(),
						nestedPage: z.number().int().min(1).optional(),
						pageSize: z.number().int().min(1).optional(),
						limit: z.number().int().min(1).optional(),
						offset: z.number().int().min(0).optional(),
						nestedLimit: z.number().int().min(1).optional(),
						viewId: z.string().optional(),
						linksAsLtar: z.literal('true').optional(),
						fieldIdOnResult: z.literal('true').optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				records: z
					.array(
						z
							.object({
								id: z.union([z.string(), z.number()]),
								id_fields: z.record(z.string(), NocoDBJsonSchema).optional(),
								fields: z.record(z.string(), NocoDBJsonSchema).optional(),
								field_errors: z.array(z.string()).optional(),
							})
							.passthrough(),
					)
					.optional(),
				next: z.string().nullable().optional(),
				prev: z.string().nullable().optional(),
				nestedNext: z.string().nullable().optional(),
				nestedPrev: z.string().nullable().optional(),
			})
			.passthrough(),
	},
	dbDataTableRowCreate: {
		method: 'POST',
		path: '/api/v3/data/{baseId}/{tableId}/records',
		operationId: 'db-data-table-row-create',
		description: 'Create Table Records',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), tableId: z.string() }).strict(),
				query: z
					.object({
						view_id: z.string().optional(),
						linksAsLtar: z.literal('true').optional(),
						fieldIdOnResult: z.literal('true').optional(),
					})
					.strict()
					.optional(),
				body: z
					.union([
						z
							.object({ fields: z.record(z.string(), NocoDBJsonSchema) })
							.strict(),
						z.array(
							z
								.object({ fields: z.record(z.string(), NocoDBJsonSchema) })
								.strict(),
						),
					])
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				records: z.array(
					z
						.object({
							id: z.union([z.string(), z.number()]),
							id_fields: z.record(z.string(), NocoDBJsonSchema).optional(),
							fields: z.record(z.string(), NocoDBJsonSchema).optional(),
							field_errors: z.array(z.string()).optional(),
						})
						.passthrough(),
				),
				warnings: z.array(z.string()).optional(),
				ignored_fields: z.array(z.string()).optional(),
			})
			.passthrough(),
	},
	dbDataTableRowUpdate: {
		method: 'PATCH',
		path: '/api/v3/data/{baseId}/{tableId}/records',
		operationId: 'db-data-table-row-update',
		description: 'Update Table Records',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), tableId: z.string() }).strict(),
				query: z
					.object({
						view_id: z.string().optional(),
						linksAsLtar: z.literal('true').optional(),
						fieldIdOnResult: z.literal('true').optional(),
					})
					.strict()
					.optional(),
				body: z
					.union([
						z
							.object({
								id: z.union([z.string(), z.number()]),
								fields: z.record(z.string(), NocoDBJsonSchema),
							})
							.strict(),
						z.array(
							z
								.object({
									id: z.union([z.string(), z.number()]),
									fields: z.record(z.string(), NocoDBJsonSchema),
								})
								.strict(),
						),
					])
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				records: z.array(
					z
						.object({
							id: z.union([z.string(), z.number()]),
							fields: z.record(z.string(), NocoDBJsonSchema).optional(),
						})
						.passthrough(),
				),
				warnings: z.array(z.string()).optional(),
				ignored_fields: z.array(z.string()).optional(),
			})
			.passthrough(),
	},
	dbDataTableRowDelete: {
		method: 'DELETE',
		path: '/api/v3/data/{baseId}/{tableId}/records',
		operationId: 'db-data-table-row-delete',
		description: 'Delete Table Records',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), tableId: z.string() }).strict(),
				query: z
					.object({
						records: z.union([z.array(z.string()), z.string()]).optional(),
						view_id: z.string().optional(),
					})
					.strict()
					.optional(),
				body: z
					.union([
						z.object({ id: z.union([z.string(), z.number()]) }).strict(),
						z.array(
							z.object({ id: z.union([z.string(), z.number()]) }).strict(),
						),
					])
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				records: z.array(
					z.intersection(
						z
							.object({
								id: z.union([z.string(), z.number()]),
								id_fields: z.record(z.string(), NocoDBJsonSchema).optional(),
								fields: z.record(z.string(), NocoDBJsonSchema).optional(),
								field_errors: z.array(z.string()).optional(),
							})
							.passthrough(),
						z.object({ deleted: z.boolean() }).passthrough(),
					),
				),
			})
			.passthrough(),
	},
	dbDataTableRowUpsert: {
		method: 'POST',
		path: '/api/v3/data/{baseId}/{tableId}/records/upsert',
		operationId: 'db-data-table-row-upsert',
		description: 'Upsert Table Records',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), tableId: z.string() }).strict(),
				query: z
					.object({
						linksAsLtar: z.literal('true').optional(),
						fieldIdOnResult: z.literal('true').optional(),
					})
					.strict()
					.optional(),
				body: z
					.object({
						fieldsToMergeOn: z.array(z.string()).min(1).max(3),
						records: z.union([
							z
								.object({
									fields:
										/* NocoDB documents these values as user-defined JSON keys. */ z.record(
											z.string(),
											NocoDBJsonSchema,
										),
								})
								.strict(),
							z
								.array(
									z
										.object({
											fields:
												/* NocoDB documents these values as user-defined JSON keys. */ z.record(
													z.string(),
													NocoDBJsonSchema,
												),
										})
										.strict(),
								)
								.max(10),
						]),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				records: z
					.array(
						z
							.object({
								id: z.union([z.string(), z.number()]).optional(),
								id_fields:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
								fields:
									/* NocoDB documents these values as user-defined JSON keys. */ z
										.record(z.string(), NocoDBJsonSchema)
										.optional(),
								status: z
									.union([z.literal('inserted'), z.literal('updated')])
									.optional(),
							})
							.passthrough(),
					)
					.optional(),
				warnings: z.array(z.string()).optional(),
				ignored_fields: z.array(z.string()).optional(),
			})
			.passthrough(),
	},
	dbDataTableRowRead: {
		method: 'GET',
		path: '/api/v3/data/{baseId}/{tableId}/records/{recordId}',
		operationId: 'db-data-table-row-read',
		description: 'Read Table Record',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						tableId: z.string(),
						recordId: z.string(),
					})
					.strict(),
				query: z
					.object({
						view_id: z.string().optional(),
						fields: z.union([z.array(z.string()), z.string()]).optional(),
						linksAsLtar: z.literal('true').optional(),
						fieldIdOnResult: z.literal('true').optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.union([z.string(), z.number()]),
				id_fields: z.record(z.string(), NocoDBJsonSchema).optional(),
				fields: z.record(z.string(), NocoDBJsonSchema).optional(),
				field_errors: z.array(z.string()).optional(),
			})
			.passthrough(),
	},
	dbDataTableRowAttachmentUpload: {
		method: 'POST',
		path: '/api/v3/data/{baseId}/{tableId}/records/{recordId}/fields/{fieldId}/upload',
		operationId: 'db-data-table-row-attachment-upload',
		description: 'Upload Attachment to Cell',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						tableId: z.string(),
						recordId: z.string(),
						fieldId: z.string(),
					})
					.strict(),
				body: z
					.object({
						contentType: z.string(),
						// NocoDB's attachment route expects standard base64 file content.
						file: z
							.string()
							.regex(
								/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/,
							),
						filename: z.string(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.union([z.string(), z.number()]),
				id_fields: z.record(z.string(), NocoDBJsonSchema).optional(),
				fields: z.record(z.string(), NocoDBJsonSchema).optional(),
				field_errors: z.array(z.string()).optional(),
			})
			.passthrough(),
	},
	dbDataTableRowCount: {
		method: 'GET',
		path: '/api/v3/data/{baseId}/{tableId}/count',
		operationId: 'db-data-table-row-count',
		description: 'Count Table Records',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), tableId: z.string() }).strict(),
				query: z
					.object({
						viewId: z.string().optional(),
						where: z.string().optional(),
						whereTz: z.string().optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z.object({ count: z.number().optional() }).passthrough(),
	},
	dbDataTableRowNestedList: {
		method: 'GET',
		path: '/api/v3/data/{baseId}/{tableId}/links/{linkFieldId}/{recordId}',
		operationId: 'db-data-table-row-nested-list',
		description: 'List Linked Records',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						tableId: z.string(),
						linkFieldId: z.string(),
						recordId: z.string(),
					})
					.strict(),
				query: z
					.object({
						fields: z.union([z.array(z.string()), z.string()]).optional(),
						sort: z
							.union([
								z.array(
									z
										.object({
											direction: z
												.union([z.literal('asc'), z.literal('desc')])
												.optional(),
											field: z.string(),
										})
										.strict(),
								),
								z
									.object({
										direction: z
											.union([z.literal('asc'), z.literal('desc')])
											.optional(),
										field: z.string(),
									})
									.strict(),
							])
							.optional(),
						where: z.string().optional(),
						whereTz: z.string().optional(),
						page: z.number().int().min(1).optional(),
						pageSize: z.number().int().min(1).optional(),
						fieldIdOnResult: z.literal('true').optional(),
						linksAsLtar: z.literal('true').optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				records: z
					.array(
						z
							.object({
								id: z.union([z.string(), z.number()]),
								id_fields: z.record(z.string(), NocoDBJsonSchema).optional(),
								fields: z.record(z.string(), NocoDBJsonSchema).optional(),
								field_errors: z.array(z.string()).optional(),
							})
							.passthrough(),
					)
					.optional(),
				record: z
					.union([
						z
							.object({
								id: z.union([z.string(), z.number()]),
								id_fields: z.record(z.string(), NocoDBJsonSchema).optional(),
								fields: z.record(z.string(), NocoDBJsonSchema).optional(),
								field_errors: z.array(z.string()).optional(),
							})
							.passthrough(),
						z.null(),
					])
					.optional(),
				next: z.string().nullable().optional(),
				prev: z.string().nullable().optional(),
				nestedNext: z.string().nullable().optional(),
				nestedPrev: z.string().nullable().optional(),
			})
			.passthrough(),
	},
	dbDataTableRowNestedLink: {
		method: 'POST',
		path: '/api/v3/data/{baseId}/{tableId}/links/{linkFieldId}/{recordId}',
		operationId: 'db-data-table-row-nested-link',
		description: 'Link Records',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						tableId: z.string(),
						linkFieldId: z.string(),
						recordId: z.string(),
					})
					.strict(),
				query: z.object({ view_id: z.string().optional() }).strict().optional(),
				body: z.union([
					z.object({ id: z.union([z.string(), z.number()]) }).strict(),
					z.string(),
					z.number(),
					z
						.array(
							z.union([
								z.object({ id: z.union([z.string(), z.number()]) }).strict(),
								z.string(),
								z.number(),
							]),
						)
						.min(1),
				]),
			})
			.strict(),
		outputSchema: z.object({ success: z.boolean() }).strict(),
	},
	dbDataTableRowNestedUnlink: {
		method: 'DELETE',
		path: '/api/v3/data/{baseId}/{tableId}/links/{linkFieldId}/{recordId}',
		operationId: 'db-data-table-row-nested-unlink',
		description: 'Unlink Records',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						tableId: z.string(),
						linkFieldId: z.string(),
						recordId: z.string(),
					})
					.strict(),
				query: z.object({ view_id: z.string().optional() }).strict().optional(),
				body: z.union([
					z.object({ id: z.union([z.string(), z.number()]) }).strict(),
					z.string(),
					z.number(),
					z
						.array(
							z.union([
								z.object({ id: z.union([z.string(), z.number()]) }).strict(),
								z.string(),
								z.number(),
							]),
						)
						.min(1),
				]),
			})
			.strict(),
		outputSchema: z.object({ success: z.boolean() }).strict(),
	},
	triggerAction: {
		method: 'POST',
		path: '/api/v3/data/{baseId}/{tableId}/actions/{columnId}',
		operationId: 'trigger-action',
		description: 'Trigger Button Action',
		source: 'https://nocodb.com/apis/v3/data',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						tableId: z.string(),
						columnId: z.string(),
					})
					.strict(),
				body: z
					.object({
						rowIds: z.array(z.string()).min(1).max(25),
						preview: z.boolean().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z.array(
			z
				.object({
					id: z.union([z.string(), z.number()]),
					id_fields: z.record(z.string(), NocoDBJsonSchema).optional(),
					fields: z.record(z.string(), NocoDBJsonSchema).optional(),
					field_errors: z.array(z.string()).optional(),
				})
				.passthrough(),
		),
	},
	teamsList: {
		method: 'GET',
		path: '/api/v3/meta/workspaces/{workspaceId}/teams',
		operationId: 'teams-list',
		description: 'List Teams. Note: Team Management is a plan feature.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({ path: z.object({ workspaceId: z.string() }).strict() })
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							title: z.string().max(150),
							icon: z.string().nullable().optional(),
							icon_type: z
								.union([
									z.union([z.literal('EMOJI'), z.literal('ICON')]),
									z.null(),
								])
								.optional(),
							badge_color: z.string().optional(),
							members_count: z.number().int(),
							managers_count: z.number().int().optional(),
							fk_org_id: z.string().optional(),
							fk_workspace_id: z.string().optional(),
							created_at: z.string().optional(),
							updated_at: z.string().optional(),
							fk_parent_team_id: z.string().nullable().optional(),
							depth: z.number().int().optional(),
							path: z.string().optional(),
							is_member: z.boolean().optional(),
							scim_managed: z.boolean().optional(),
							managers: z.array(z.string()).optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	teamsCreate: {
		method: 'POST',
		path: '/api/v3/meta/workspaces/{workspaceId}/teams',
		operationId: 'teams-create',
		description: 'Create Team',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ workspaceId: z.string() }).strict(),
				body: z
					.object({
						title: z.string().min(1).max(150),
						icon: z.string().nullable().optional(),
						icon_type: z
							.union([
								z.union([z.literal('EMOJI'), z.literal('ICON')]),
								z.null(),
							])
							.optional(),
						badge_color: z.string().optional(),
						members: z
							.array(
								z
									.object({
										user_id: z.string(),
										team_role: z.union([
											z.literal('member'),
											z.literal('owner'),
										]),
									})
									.strict(),
							)
							.optional(),
						parent_team_id: z.string().nullable().optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string().max(150),
				icon: z.string().nullable().optional(),
				icon_type: z
					.union([z.union([z.literal('EMOJI'), z.literal('ICON')]), z.null()])
					.optional(),
				badge_color: z.string().optional(),
				members_count: z.number().int(),
				managers_count: z.number().int().optional(),
				fk_org_id: z.string().optional(),
				fk_workspace_id: z.string().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				fk_parent_team_id: z.string().nullable().optional(),
				depth: z.number().int().optional(),
				path: z.string().optional(),
				is_member: z.boolean().optional(),
				scim_managed: z.boolean().optional(),
				managers: z.array(z.string()).optional(),
			})
			.passthrough(),
	},
	teamsRead: {
		method: 'GET',
		path: '/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}',
		operationId: 'teams-read',
		description: 'Get Team',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z
					.object({ workspaceId: z.string(), teamId: z.string() })
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				title: z.string(),
				icon: z.string().nullable().optional(),
				icon_type: z
					.union([z.union([z.literal('EMOJI'), z.literal('ICON')]), z.null()])
					.optional(),
				badge_color: z.string().optional(),
				members: z.array(
					z
						.object({
							user_email: z.string(),
							user_id: z.string(),
							team_role: z.union([z.literal('member'), z.literal('owner')]),
						})
						.passthrough(),
				),
				inherited_members: z
					.array(
						z
							.object({
								user_email: z.string(),
								user_id: z.string(),
								team_role: z.union([z.literal('owner'), z.literal('member')]),
								inherited_from_team_id: z.string(),
								inherited_from_team_title: z.string(),
							})
							.passthrough(),
					)
					.optional(),
			})
			.passthrough(),
	},
	teamsUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}',
		operationId: 'teams-update',
		description: 'Update Team',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({ workspaceId: z.string(), teamId: z.string() })
					.strict(),
				body: z
					.object({
						title: z.string().min(1).max(150).optional(),
						icon: z.string().nullable().optional(),
						icon_type: z
							.union([
								z.union([z.literal('EMOJI'), z.literal('ICON')]),
								z.null(),
							])
							.optional(),
						badge_color: z.string().optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				title: z.string().max(150),
				icon: z.string().nullable().optional(),
				icon_type: z
					.union([z.union([z.literal('EMOJI'), z.literal('ICON')]), z.null()])
					.optional(),
				badge_color: z.string().optional(),
				members_count: z.number().int(),
				managers_count: z.number().int().optional(),
				fk_org_id: z.string().optional(),
				fk_workspace_id: z.string().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				fk_parent_team_id: z.string().nullable().optional(),
				depth: z.number().int().optional(),
				path: z.string().optional(),
				is_member: z.boolean().optional(),
				scim_managed: z.boolean().optional(),
				managers: z.array(z.string()).optional(),
			})
			.passthrough(),
	},
	teamsDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}',
		operationId: 'teams-delete',
		description: 'Delete Team',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z
					.object({ workspaceId: z.string(), teamId: z.string() })
					.strict(),
				query: z
					.object({
						force: z.union([z.literal('true'), z.literal('false')]).optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z.object({ msg: z.string().optional() }).passthrough(),
	},
	teamsMembersAdd: {
		method: 'POST',
		path: '/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}/members',
		operationId: 'teams-members-add',
		description: 'Add Members to Team',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({ workspaceId: z.string(), teamId: z.string() })
					.strict(),
				body: z
					.array(
						z
							.object({
								user_id: z.string(),
								team_role: z.union([z.literal('member'), z.literal('owner')]),
							})
							.strict(),
					)
					.optional(),
			})
			.strict(),
		outputSchema: z.array(
			z
				.object({
					user_email: z.string(),
					user_id: z.string(),
					team_role: z.union([z.literal('member'), z.literal('owner')]),
				})
				.passthrough(),
		),
	},
	teamsMembersRemove: {
		method: 'DELETE',
		path: '/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}/members',
		operationId: 'teams-members-remove',
		description: 'Remove Member from Team',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z
					.object({ workspaceId: z.string(), teamId: z.string() })
					.strict(),
				body: z.array(z.object({ user_id: z.string() }).strict()).optional(),
			})
			.strict(),
		outputSchema: z.object({ msg: z.string().optional() }).passthrough(),
	},
	teamsMembersUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/workspaces/{workspaceId}/teams/{teamId}/members',
		operationId: 'teams-members-update',
		description: 'Update Member Role',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({ workspaceId: z.string(), teamId: z.string() })
					.strict(),
				body: z
					.array(
						z
							.object({
								user_id: z.string(),
								team_role: z.union([z.literal('member'), z.literal('owner')]),
							})
							.strict(),
					)
					.optional(),
			})
			.strict(),
		outputSchema: z.array(
			z
				.object({
					user_email: z.string(),
					user_id: z.string(),
					team_role: z.union([z.literal('member'), z.literal('owner')]),
				})
				.passthrough(),
		),
	},
	environmentsList: {
		method: 'GET',
		path: '/api/v3/meta/workspaces/{workspaceId}/environments',
		operationId: 'environments-list',
		description:
			'List Environments. Note: Environment APIs are available only with self-hosted Enterprise plans and cloud-hosted plans.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({ path: z.object({ workspaceId: z.string() }).strict() })
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							key: z.string().max(50),
							title: z.string().max(255),
							description: z.string().nullable().optional(),
							color: z.string().max(20).nullable().optional(),
							is_default: z.boolean(),
							is_locked: z.boolean(),
							workspace_id: z.string().optional(),
							org_id: z.string().optional(),
							created_at: z.string().optional(),
							updated_at: z.string().optional(),
							created_by: z.string().optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	environmentsCreate: {
		method: 'POST',
		path: '/api/v3/meta/workspaces/{workspaceId}/environments',
		operationId: 'environments-create',
		description:
			'Create Environment. Plan-gated: the plan must include the custom-environments feature and the workspace must be within its custom-environment limit.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ workspaceId: z.string() }).strict(),
				body: z
					.object({
						title: z.string().min(1).max(255),
						description: z.string().optional(),
						color: z.string().max(20).optional(),
						order: z.number().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				key: z.string().max(50),
				title: z.string().max(255),
				description: z.string().nullable().optional(),
				color: z.string().max(20).nullable().optional(),
				is_default: z.boolean(),
				is_locked: z.boolean(),
				workspace_id: z.string().optional(),
				org_id: z.string().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				created_by: z.string().optional(),
			})
			.passthrough(),
	},
	environmentsUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/workspaces/{workspaceId}/environments/{environmentId}',
		operationId: 'environments-update',
		description:
			'Update Environment. Note: Environment APIs are available only with self-hosted Enterprise plans and cloud-hosted plans.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({ workspaceId: z.string(), environmentId: z.string() })
					.strict(),
				body: z
					.object({
						title: z.string().min(1).max(255).optional(),
						description: z.string().optional(),
						color: z.string().max(20).optional(),
						order: z.number().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				key: z.string().max(50),
				title: z.string().max(255),
				description: z.string().nullable().optional(),
				color: z.string().max(20).nullable().optional(),
				is_default: z.boolean(),
				is_locked: z.boolean(),
				workspace_id: z.string().optional(),
				org_id: z.string().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				created_by: z.string().optional(),
			})
			.passthrough(),
	},
	environmentsDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/workspaces/{workspaceId}/environments/{environmentId}',
		operationId: 'environments-delete',
		description:
			'Delete Environment. Note: Environment APIs are available only with self-hosted Enterprise plans and cloud-hosted plans.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z
					.object({ workspaceId: z.string(), environmentId: z.string() })
					.strict(),
			})
			.strict(),
		outputSchema: z.boolean(),
	},
	orgEnvironmentsList: {
		method: 'GET',
		path: '/api/v3/meta/orgs/{orgId}/environments',
		operationId: 'org-environments-list',
		description:
			'List Organization Environments. Available on cloud-hosted plans with organizations.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({ path: z.object({ orgId: z.string() }).strict() })
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string(),
							key: z.string().max(50),
							title: z.string().max(255),
							description: z.string().nullable().optional(),
							color: z.string().max(20).nullable().optional(),
							is_default: z.boolean(),
							is_locked: z.boolean(),
							workspace_id: z.string().optional(),
							org_id: z.string().optional(),
							created_at: z.string().optional(),
							updated_at: z.string().optional(),
							created_by: z.string().optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	orgEnvironmentsCreate: {
		method: 'POST',
		path: '/api/v3/meta/orgs/{orgId}/environments',
		operationId: 'org-environments-create',
		description:
			'Create Organization Environment. Available on cloud-hosted plans with organizations.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ orgId: z.string() }).strict(),
				body: z
					.object({
						title: z.string().min(1).max(255),
						description: z.string().optional(),
						color: z.string().max(20).optional(),
						order: z.number().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				key: z.string().max(50),
				title: z.string().max(255),
				description: z.string().nullable().optional(),
				color: z.string().max(20).nullable().optional(),
				is_default: z.boolean(),
				is_locked: z.boolean(),
				workspace_id: z.string().optional(),
				org_id: z.string().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				created_by: z.string().optional(),
			})
			.passthrough(),
	},
	orgEnvironmentsUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/orgs/{orgId}/environments/{environmentId}',
		operationId: 'org-environments-update',
		description:
			'Update Organization Environment. Available on cloud-hosted plans with organizations.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({ orgId: z.string(), environmentId: z.string() })
					.strict(),
				body: z
					.object({
						title: z.string().min(1).max(255).optional(),
						description: z.string().optional(),
						color: z.string().max(20).optional(),
						order: z.number().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string(),
				key: z.string().max(50),
				title: z.string().max(255),
				description: z.string().nullable().optional(),
				color: z.string().max(20).nullable().optional(),
				is_default: z.boolean(),
				is_locked: z.boolean(),
				workspace_id: z.string().optional(),
				org_id: z.string().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
				created_by: z.string().optional(),
			})
			.passthrough(),
	},
	orgEnvironmentsDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/orgs/{orgId}/environments/{environmentId}',
		operationId: 'org-environments-delete',
		description:
			'Delete Organization Environment. Available on cloud-hosted plans with organizations.',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z
					.object({ orgId: z.string(), environmentId: z.string() })
					.strict(),
			})
			.strict(),
		outputSchema: z.boolean(),
	},
	feedbackSubmit: {
		method: 'POST',
		path: '/api/v3/meta/feedback',
		operationId: 'feedback-submit',
		description: 'Submit feedback',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({}).strict(),
				body: z
					.object({
						source: z
							.object({
								origin: z.union([
									z.literal('user_request'),
									z.literal('agent_observed'),
								]),
								agent: z
									.object({
										name: z.string().max(100).optional(),
										model: z.string().max(100).optional(),
									})
									.strict()
									.optional(),
							})
							.strict(),
						type: z.union([
							z.literal('bug'),
							z.literal('silent_bug'),
							z.literal('missing_capability'),
							z.literal('confusing_behavior'),
							z.literal('docs_gap'),
						]),
						summary: z.string().max(120),
						intent: z.string().max(2000),
						details: z.string().max(4000).optional(),
						suggestion: z.string().max(4000).optional(),
						evidence: z
							.object({
								toolName: z.string().max(100).optional(),
								method: z.string().max(10).optional(),
								path: z.string().max(500).optional(),
								requestId: z.string().max(100).optional(),
								errorMessage: z.string().max(2000).optional(),
							})
							.strict()
							.optional(),
						userQuote: z.string().max(2000).optional(),
						area: z.string().max(50).optional(),
						feature: z.string().max(50).optional(),
						workspaceId: z.string().max(100).optional(),
						baseId: z.string().max(100).optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				feedbackId: z.string(),
				status: z.literal('received'),
				duplicateOf: z.string().optional(),
			})
			.passthrough(),
	},
	tokensList: {
		method: 'GET',
		path: '/api/v3/meta/tokens',
		operationId: 'tokens-list',
		description:
			'List API tokens. Note: \nAPI Token APIs are available on all cloud-hosted plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z.object({}).strict(),
				query: z
					.object({
						limit: z.number().int().min(1).optional(),
						offset: z.number().int().min(0).optional(),
						baseId: z.string().optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				list: z
					.array(
						z
							.object({
								id: z.number().int(),
								title: z.string(),
								created_at: z.string(),
								updated_at: z.string(),
								scopes: z
									.array(
										z
											.object({
												id: z.string().optional(),
												resource_type: z.union([
													z.literal('base'),
													z.literal('workspace'),
													z.literal('all'),
												]),
												resource_id: z.string(),
												permissions: z
													.object({
														records: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														tables: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														fields: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														views: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														base: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														comments: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														webhooks: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														users: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														workflows: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														agents: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														scripts: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														integrations: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														environments: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														apps: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
														workspaces: z
															.union([
																z.literal('none'),
																z.literal('read'),
																z.literal('write'),
																z.literal('delete'),
															])
															.optional(),
													})
													.strict()
													.optional(),
											})
											.passthrough(),
									)
									.optional(),
								token_prefix: z.string().optional(),
								expiry: z.string().nullable().optional(),
								enabled: z.boolean().optional(),
								ip_allowlist: z.array(z.string()).optional(),
								self_lockout_warning: z.boolean().optional(),
								caller_ip: z.string().optional(),
								caller_ip_internal: z.boolean().optional(),
								last_used_at: z.string().optional(),
							})
							.passthrough(),
					)
					.optional(),
				pageInfo: z
					.object({
						totalRows: z.number().int().optional(),
						page: z.number().int().optional(),
						pageSize: z.number().int().optional(),
						isFirstPage: z.boolean().optional(),
						isLastPage: z.boolean().optional(),
					})
					.passthrough()
					.optional(),
			})
			.passthrough(),
	},
	tokensCreate: {
		method: 'POST',
		path: '/api/v3/meta/tokens',
		operationId: 'tokens-create',
		description:
			'Create API token. Note: API Token APIs are available on all cloud-hosted plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({}).strict(),
				body: z
					.object({
						title: z.string().max(255),
						scopes: z
							.array(
								z
									.object({
										id: z.string().optional(),
										resource_type: z.union([
											z.literal('base'),
											z.literal('workspace'),
											z.literal('all'),
										]),
										resource_id: z.string(),
										permissions: z
											.object({
												records: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												tables: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												fields: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												views: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												base: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												comments: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												webhooks: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												users: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												workflows: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												agents: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												scripts: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												integrations: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												environments: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												apps: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												workspaces: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
							)
							.min(1)
							.max(100)
							.optional(),
						expiry: z.string().optional(),
						ip_allowlist: z.array(z.string()).max(50).optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z.intersection(
			z
				.object({
					id: z.number().int(),
					title: z.string(),
					created_at: z.string(),
					updated_at: z.string(),
					scopes: z
						.array(
							z
								.object({
									id: z.string().optional(),
									resource_type: z.union([
										z.literal('base'),
										z.literal('workspace'),
										z.literal('all'),
									]),
									resource_id: z.string(),
									permissions: z
										.object({
											records: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											tables: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											fields: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											views: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											base: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											comments: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											webhooks: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											users: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											workflows: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											agents: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											scripts: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											integrations: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											environments: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											apps: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
											workspaces: z
												.union([
													z.literal('none'),
													z.literal('read'),
													z.literal('write'),
													z.literal('delete'),
												])
												.optional(),
										})
										.strict()
										.optional(),
								})
								.passthrough(),
						)
						.optional(),
					token_prefix: z.string().optional(),
					expiry: z.string().nullable().optional(),
					enabled: z.boolean().optional(),
					ip_allowlist: z.array(z.string()).optional(),
					self_lockout_warning: z.boolean().optional(),
					caller_ip: z.string().optional(),
					caller_ip_internal: z.boolean().optional(),
					last_used_at: z.string().optional(),
				})
				.passthrough(),
			z.object({ token: z.string() }).passthrough(),
		),
	},
	tokensUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/tokens/{tokenId}',
		operationId: 'tokens-update',
		description: 'Update API token',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ tokenId: z.string() }).strict(),
				body: z
					.object({
						title: z.string().max(255).optional(),
						scopes: z
							.array(
								z
									.object({
										id: z.string().optional(),
										resource_type: z.union([
											z.literal('base'),
											z.literal('workspace'),
											z.literal('all'),
										]),
										resource_id: z.string(),
										permissions: z
											.object({
												records: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												tables: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												fields: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												views: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												base: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												comments: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												webhooks: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												users: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												workflows: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												agents: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												scripts: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												integrations: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												environments: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												apps: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
												workspaces: z
													.union([
														z.literal('none'),
														z.literal('read'),
														z.literal('write'),
														z.literal('delete'),
													])
													.optional(),
											})
											.strict()
											.optional(),
									})
									.strict(),
							)
							.max(100)
							.optional(),
						expiry: z.string().nullable().optional(),
						enabled: z.boolean().optional(),
						ip_allowlist: z.array(z.string()).max(50).nullable().optional(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.number().int(),
				title: z.string(),
				created_at: z.string(),
				updated_at: z.string(),
				scopes: z
					.array(
						z
							.object({
								id: z.string().optional(),
								resource_type: z.union([
									z.literal('base'),
									z.literal('workspace'),
									z.literal('all'),
								]),
								resource_id: z.string(),
								permissions: z
									.object({
										records: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										tables: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										fields: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										views: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										base: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										comments: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										webhooks: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										users: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										workflows: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										agents: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										scripts: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										integrations: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										environments: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										apps: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
										workspaces: z
											.union([
												z.literal('none'),
												z.literal('read'),
												z.literal('write'),
												z.literal('delete'),
											])
											.optional(),
									})
									.strict()
									.optional(),
							})
							.passthrough(),
					)
					.optional(),
				token_prefix: z.string().optional(),
				expiry: z.string().nullable().optional(),
				enabled: z.boolean().optional(),
				ip_allowlist: z.array(z.string()).optional(),
				self_lockout_warning: z.boolean().optional(),
				caller_ip: z.string().optional(),
				caller_ip_internal: z.boolean().optional(),
				last_used_at: z.string().optional(),
			})
			.passthrough(),
	},
	tokensDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/tokens/{tokenId}',
		operationId: 'tokens-delete',
		description:
			'Delete API token. Note: API Token APIs are available on all cloud-hosted plans, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({ path: z.object({ tokenId: z.string() }).strict() })
			.strict(),
		outputSchema: z.object({ deleted: z.boolean() }).passthrough(),
	},
	commentsList: {
		method: 'GET',
		path: '/api/v3/meta/bases/{baseId}/tables/{tableId}/records/{recordId}/comments',
		operationId: 'comments-list',
		description:
			'List comments. Note: Comment APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'read',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						tableId: z.string(),
						recordId: z.string(),
					})
					.strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				list: z.array(
					z
						.object({
							id: z.string().optional(),
							record_id: z.string().optional(),
							table_id: z.string().optional(),
							comment: z.string().max(10000).optional(),
							created_by: z.string().optional(),
							resolved_by: z.string().nullable().optional(),
							parent_comment_id: z.string().nullable().optional(),
							field_id: z.string().nullable().optional(),
							created_at: z.string().optional(),
							updated_at: z.string().optional(),
						})
						.passthrough(),
				),
			})
			.passthrough(),
	},
	commentsCreate: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/tables/{tableId}/records/{recordId}/comments',
		operationId: 'comments-create',
		description:
			'Create comment. Note: Comment APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z
					.object({
						baseId: z.string(),
						tableId: z.string(),
						recordId: z.string(),
					})
					.strict(),
				body: z
					.object({
						comment: z.string().max(10000),
						field_id: z.string().optional(),
					})
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string().optional(),
				record_id: z.string().optional(),
				table_id: z.string().optional(),
				comment: z.string().max(10000).optional(),
				created_by: z.string().optional(),
				resolved_by: z.string().nullable().optional(),
				parent_comment_id: z.string().nullable().optional(),
				field_id: z.string().nullable().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
			})
			.passthrough(),
	},
	commentsUpdate: {
		method: 'PATCH',
		path: '/api/v3/meta/bases/{baseId}/comments/{commentId}',
		operationId: 'comments-update',
		description:
			'Update comment. Note: Comment APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), commentId: z.string() }).strict(),
				body: z
					.object({ comment: z.string().max(10000) })
					.strict()
					.optional(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string().optional(),
				record_id: z.string().optional(),
				table_id: z.string().optional(),
				comment: z.string().max(10000).optional(),
				created_by: z.string().optional(),
				resolved_by: z.string().nullable().optional(),
				parent_comment_id: z.string().nullable().optional(),
				field_id: z.string().nullable().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
			})
			.passthrough(),
	},
	commentsDelete: {
		method: 'DELETE',
		path: '/api/v3/meta/bases/{baseId}/comments/{commentId}',
		operationId: 'comments-delete',
		description:
			'Delete comment. Note: Comment APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'destructive',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), commentId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z.boolean(),
	},
	commentsResolve: {
		method: 'POST',
		path: '/api/v3/meta/bases/{baseId}/comments/{commentId}/resolve',
		operationId: 'comments-resolve',
		description:
			'Resolve comment. Note: Comment APIs are available on cloud-hosted Business plans and above, and on licensed self-hosted deployments (Business plan and above).',
		source: 'https://nocodb.com/apis/v3/meta',
		riskLevel: 'write',
		inputSchema: z
			.object({
				path: z.object({ baseId: z.string(), commentId: z.string() }).strict(),
			})
			.strict(),
		outputSchema: z
			.object({
				id: z.string().optional(),
				record_id: z.string().optional(),
				table_id: z.string().optional(),
				comment: z.string().max(10000).optional(),
				created_by: z.string().optional(),
				resolved_by: z.string().nullable().optional(),
				parent_comment_id: z.string().nullable().optional(),
				field_id: z.string().nullable().optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
			})
			.passthrough(),
	},
} as const;

export type NocoDBOperationKey = keyof typeof NocoDBOperationDefinitions;
