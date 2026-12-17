import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { MSG91Context } from '../index';

function operation<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Parameters<typeof send>[1],
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	emptyStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		MSG91Context,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid MSG91 ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'root'),
			);
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			emptyStatus,
		);
		const result = output.safeParse(response);
		if (!result.success) throw new Error('Invalid MSG91 ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const operations = {
	'campaign.runCampaign': operation(
		'campaign.runCampaign',
		'POST',
		'/api/v5/campaign/api/campaigns/{campaign_slug}/run',
		z.strictObject({
			campaign_slug: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			schedule_for: z.string().optional(),
			timezone: z.string().optional(),
			timezone_by: z.string().optional(),
			body: z.strictObject({
				data: z
					.strictObject({
						sendTo: z
							.array(
								z.strictObject({
									to: z
										.array(
											z.strictObject({
												name: z.string().optional(),
												email: z.string().optional(),
												mobiles: z.string().optional(),
												variables: z
													.strictObject({
														name: z
															.strictObject({
																type: z.string().optional(),
																value: z.string().optional(),
															})
															.optional(),
													})
													.optional(),
											}),
										)
										.optional(),
									cc: z
										.array(
											z.strictObject({
												name: z.string().optional(),
												email: z.string().optional(),
											}),
										)
										.optional(),
									bcc: z
										.array(
											z.strictObject({
												name: z.string().optional(),
												email: z.string().optional(),
											}),
										)
										.optional(),
									variables: z
										.strictObject({
											name: z
												.strictObject({
													type: z.string().optional(),
													value: z.string().optional(),
												})
												.optional(),
										})
										.optional(),
								}),
							)
							.optional(),
						attachments: z
							.array(
								z.strictObject({
									fileType: z.string().optional(),
									fileName: z.string().optional(),
									file: z.string().optional(),
								}),
							)
							.optional(),
						reply_to: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									email: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
			}),
		}),
		z.object({
			status: z.string(),
			data: z
				.object({
					request_id: z.string().optional(),
					message: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Launch Campaign',
		'destructive',
	),
	'email.createNewTemplate': operation(
		'email.createNewTemplate',
		'POST',
		'/api/v5/email/templates',
		z.strictObject({
			body: z.strictObject({
				name: z.string().min(1),
				slug: z.string().min(1),
				subject: z.string().min(1),
				body: z.string().min(1),
			}),
		}),
		z.object({
			status: z.string(),
			data: z
				.object({
					name: z.string().optional(),
					slug: z.string().optional(),
					user_id: z.number().refine(Number.isInteger).optional(),
					updated_at: z.string().optional(),
					created_at: z.string().optional(),
					id: z.number().refine(Number.isInteger).optional(),
					versions: z
						.array(
							z
								.object({
									id: z.number().refine(Number.isInteger).optional(),
									template_id: z.number().refine(Number.isInteger).optional(),
									name: z.string().optional(),
									slug: z.string().optional(),
									subject: z.string().optional(),
									text_plain: z.string().optional(),
									body: z.string().optional(),
									amp_html: z.string().optional(),
									preview_link: z.string().optional(),
									variables: z.array(z.string()).optional(),
									files: z.string().optional(),
									meta: z
										.object({
											score: z.number().refine(Number.isInteger).optional(),
											matched_keywords: z
												.object({
													body: z
														.object({
															'1': z
																.object({
																	'thanks for': z
																		.number()
																		.refine(Number.isInteger)
																		.optional(),
																})
																.refine(
																	(value) => Object.keys(value).length > 0,
																	'Missing result fields',
																)
																.optional(),
														})
														.refine(
															(value) => Object.keys(value).length > 0,
															'Missing result fields',
														)
														.optional(),
												})
												.refine(
													(value) => Object.keys(value).length > 0,
													'Missing result fields',
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
									mail_type_id: z.number().refine(Number.isInteger).optional(),
									status_id: z.number().refine(Number.isInteger).optional(),
									is_active: z.boolean().optional(),
									is_draft: z.number().refine(Number.isInteger).optional(),
									editor_id: z.number().refine(Number.isInteger).optional(),
									template_syntax: z.string().optional(),
									description: z.string().optional(),
									created_at: z.string().optional(),
									updated_at: z.string().optional(),
									deleted_at: z.string().optional(),
									reason_id: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			hasError: z.boolean().nullable().optional(),
		}),
		'Create HTML Template',
		'write',
	),
	'email.emailValidation': operation(
		'email.emailValidation',
		'POST',
		'/api/v5/email/validate',
		z.strictObject({ body: z.strictObject({ email: z.string().min(1) }) }),
		z.object({
			status: z.string(),
			data: z
				.object({
					_id: z.string().optional(),
					user_id: z.number().refine(Number.isInteger).optional(),
					count: z.number().refine(Number.isInteger).optional(),
					is_bulk: z.boolean().optional(),
					route: z.number().refine(Number.isInteger).optional(),
					email: z.string().optional(),
					created_at: z.string().optional(),
					updated_at: z.string().optional(),
					charged: z.number().refine(Number.isInteger).optional(),
					result: z
						.object({
							valid: z.boolean().optional(),
							result: z.string().optional(),
							reason: z.string().optional(),
							is_disposable: z.boolean().optional(),
							is_free: z.boolean().optional(),
							is_role: z.boolean().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
					summary: z
						.object({
							total: z.number().refine(Number.isInteger).optional(),
							deliverable: z.number().refine(Number.isInteger).optional(),
							undeliverable: z.number().refine(Number.isInteger).optional(),
							risky: z.number().refine(Number.isInteger).optional(),
							unknown: z.number().refine(Number.isInteger).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			hasError: z.boolean().nullable().optional(),
		}),
		'Email Validation',
		'read',
	),
	'email.sendEmail': operation(
		'email.sendEmail',
		'POST',
		'/api/v5/email/send',
		z.strictObject({
			body: z.strictObject({
				recipients: z
					.array(
						z.strictObject({
							to: z
								.array(
									z.strictObject({
										name: z.string().optional(),
										email: z.string(),
									}),
								)
								.min(1),
							variables: z
								.strictObject({ name: z.string().optional() })
								.optional(),
						}),
					)
					.min(1),
				from: z.strictObject({
					name: z.string().optional(),
					email: z.string(),
				}),
				domain: z.string().min(1),
				reply_to: z
					.array(z.strictObject({ email: z.string().optional() }))
					.optional(),
				attachments: z
					.array(
						z.strictObject({
							filePath: z.string().optional(),
							fileName: z.string().optional(),
						}),
					)
					.optional(),
				template_id: z.string().min(1),
			}),
		}),
		z.object({
			status: z.string(),
			data: z
				.object({ unique_id: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			hasError: z.boolean().nullable().optional(),
			message: z.string().nullable().optional(),
		}),
		'Send Email',
		'destructive',
	),
	'email.sendEmailWithHandlebars': operation(
		'email.sendEmailWithHandlebars',
		'POST',
		'/api/v5/email/send',
		z.strictObject({
			body: z.strictObject({
				recipients: z
					.array(
						z.strictObject({
							to: z
								.array(
									z.strictObject({
										name: z.string().optional(),
										email: z.string().optional(),
									}),
								)
								.optional(),
							cc: z
								.array(
									z.strictObject({
										name: z.string().optional(),
										email: z.string().optional(),
									}),
								)
								.optional(),
							bcc: z
								.array(
									z.strictObject({
										name: z.string().optional(),
										email: z.string().optional(),
									}),
								)
								.optional(),
							variables: z
								.strictObject({
									Name: z.string().optional(),
									items: z
										.array(
											z.strictObject({
												label: z.string().optional(),
												value: z.string().optional(),
												note: z.string().optional(),
											}),
										)
										.optional(),
								})
								.optional(),
						}),
					)
					.min(1),
				from: z.strictObject({
					name: z.string().optional(),
					email: z.string().optional(),
				}),
				domain: z.string().min(1),
				reply_to: z
					.array(z.strictObject({ email: z.string().optional() }))
					.optional(),
				attachments: z
					.array(
						z.strictObject({
							filePath: z.string().optional(),
							fileName: z.string().optional(),
						}),
					)
					.optional(),
				template_id: z.string().min(1),
			}),
		}),
		z.object({
			status: z.string(),
			data: z
				.object({ unique_id: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			hasError: z.boolean().nullable().optional(),
		}),
		'Sending Emails Using Handlebars',
		'destructive',
	),
	'hello.assignTicket': operation(
		'hello.assignTicket',
		'PUT',
		'/api/v5/hello/ticket-assign/',
		z.strictObject({
			body: z.strictObject({
				channel: z.int().optional(),
				filter_id: z.int().optional(),
				assignee_id: z.int().optional(),
				assignee_type: z.string().optional(),
				type: z.string().optional(),
				state: z.string().optional(),
				start_from: z.int().optional(),
				page_size: z.int().optional(),
			}),
		}),
		z.object({ message: z.string() }),
		'Assign Ticket',
		'write',
	),
	'hello.createDraftEmail': operation(
		'hello.createDraftEmail',
		'POST',
		'/api/v5/hello/draft/mail/{chat_id}/',
		z.strictObject({
			chat_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				message_type: z.string().min(1),
				agent_id: z.int().optional(),
				content: z.strictObject({
					formValue: z
						.strictObject({
							text: z.string().optional(),
							cc: z.array(z.json()).optional(),
							bcc: z.array(z.json()).optional(),
							to: z.array(z.string()).optional(),
						})
						.optional(),
					attachment: z.array(z.string()).optional(),
					subject: z.string().optional(),
					message_id: z.int().optional(),
					mentioned_agent_id: z.array(z.json()).optional(),
				}),
			}),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
			data: z
				.object({
					_id: z.string().optional(),
					content: z
						.object({
							formValue: z
								.object({
									text: z.string().optional(),
									cc: z.array(z.json()).optional(),
									bcc: z.array(z.json()).optional(),
									to: z.array(z.json()).optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							attachment: z.array(z.json()).optional(),
							subject: z.string().optional(),
							message_id: z.number().refine(Number.isInteger).optional(),
							mentioned_agent_id: z.array(z.json()).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
					company_id: z.number().refine(Number.isInteger).optional(),
					agent_id: z.number().refine(Number.isInteger).optional(),
					chat_id: z.number().refine(Number.isInteger).optional(),
					type: z.string().optional(),
					message_type: z.string().optional(),
					timetoken: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Create Draft/Email',
		'write',
	),
	'hello.createUpdate': operation(
		'hello.createUpdate',
		'POST',
		'/api/v5/hello/draft/whatsapp/{chat_Id}/',
		z.strictObject({
			chat_Id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				message_type: z.string().min(1),
				agent_id: z.int().optional(),
				content: z.strictObject({
					text: z.string().optional(),
					attachment: z
						.array(
							z.strictObject({
								path: z.string().optional(),
								name: z.string().optional(),
								mime_type: z.string().optional(),
								extension: z.string().optional(),
							}),
						)
						.optional(),
				}),
			}),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
			data: z
				.object({
					agent_id: z.number().refine(Number.isInteger).optional(),
					message_type: z.string().optional(),
					content: z
						.object({
							text: z.string().optional(),
							attachment: z
								.array(
									z
										.object({
											path: z.string().optional(),
											name: z.string().optional(),
											mime_type: z.string().optional(),
											extension: z.string().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								)
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
					timetoken: z.number().refine(Number.isInteger).optional(),
					_id: z.string().optional(),
					company_id: z.number().refine(Number.isInteger).optional(),
					chat_id: z.number().refine(Number.isInteger).optional(),
					type: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Create Draft/Whatsapp',
		'write',
	),
	'hello.deleteDraft': operation(
		'hello.deleteDraft',
		'DELETE',
		'/api/v5/hello/whatsapp/{chat_id}/{draft_id}',
		z.strictObject({
			chat_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			draft_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
		}),
		'Delete Draft /Whatsapp',
		'destructive',
	),
	'hello.deleteDraftEmail': operation(
		'hello.deleteDraftEmail',
		'DELETE',
		'/api/v5/hello/mail/{chat_id}/{draft_id}',
		z.strictObject({
			chat_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			draft_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
		}),
		'Delete Draft/Email',
		'destructive',
	),
	'hello.emailInboxList': operation(
		'hello.emailInboxList',
		'GET',
		'/api/v5/hello/v2/inbox/all/',
		z.strictObject({
			start_from: z.string().optional(),
			page_size: z.string().optional(),
			search: z.string().optional(),
			inbox_list: z.string().optional(),
			show_disabled: z.string().optional(),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
			data: z
				.object({
					inboxes_list: z
						.array(
							z
								.object({
									id: z.number().refine(Number.isInteger).optional(),
									name: z.string().optional(),
									type: z.string().optional(),
									email: z.string().optional(),
									is_subscribed: z.boolean().optional(),
									is_deleted: z.boolean().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
					total_count: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Email Inbox List',
		'read',
	),
	'hello.getAgentTeamBot': operation(
		'hello.getAgentTeamBot',
		'GET',
		'/api/v5/hello/inboxes/{inbox_id}/participants',
		z.strictObject({
			inbox_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			status: z.string().optional(),
			sort_order: z.string().optional(),
			pageNumber: z.string().optional(),
			filter_by: z.string().optional(),
			itemsPerPage: z.string().optional(),
			search: z.string().optional(),
		}),
		z.object({
			response: z
				.object({
					success: z.boolean().optional(),
					message: z.string().optional(),
					data: z
						.object({
							agent: z
								.array(
									z
										.object({
											id: z.number().refine(Number.isInteger).optional(),
											name: z.string().optional(),
											priority: z.string().optional(),
											assigned_ticket_only: z.boolean().optional(),
											is_permitted: z.boolean().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								)
								.optional(),
							team: z
								.array(
									z
										.object({
											id: z.number().refine(Number.isInteger).optional(),
											name: z.string().optional(),
											priority: z.string().optional(),
											assigned_ticket_only: z.boolean().optional(),
											is_permitted: z.boolean().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								)
								.optional(),
							bot: z.string().optional(),
							total_agents: z.number().refine(Number.isInteger).optional(),
							total_teams: z.number().refine(Number.isInteger).optional(),
							pagination: z
								.object({
									pageNumber: z.number().refine(Number.isInteger).optional(),
									itemsPerPage: z.number().refine(Number.isInteger).optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Agent Bot List API',
		'read',
	),
	'hello.getDraft': operation(
		'hello.getDraft',
		'GET',
		'/api/v5/hello/v2/draft/{origin}/{chat_id}/',
		z.strictObject({
			origin: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			chat_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			agent_id: z.string().optional(),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
			data: z
				.object({
					chat: z
						.array(
							z
								.object({
									_id: z.string().optional(),
									company_id: z.number().refine(Number.isInteger).optional(),
									agent_id: z.string().optional(),
									triggered_by: z.string().optional(),
									chat_id: z.number().refine(Number.isInteger).optional(),
									type: z.string().optional(),
									message_type: z.string().optional(),
									content: z
										.object({
											text: z.string().optional(),
											attachment: z
												.array(
													z
														.object({
															path: z.string().optional(),
															name: z.string().optional(),
															mime_type: z.string().optional(),
															extension: z.string().optional(),
														})
														.refine(
															(value) => Object.keys(value).length > 0,
															'Missing result fields',
														),
												)
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										)
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Get Draft',
		'read',
	),
	'hello.getSaveFilterListByFilterId': operation(
		'hello.getSaveFilterListByFilterId',
		'GET',
		'/api/v5/hello/saved-filter/{filterId}',
		z.strictObject({
			filterId: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			data: z
				.array(
					z
						.object({
							id: z.string().optional(),
							name: z.string().optional(),
							color: z.string().optional(),
							active: z.boolean().optional(),
							origin: z.string().optional(),
							channel: z.string().optional(),
							inboxes: z.array(z.json()).optional(),
							visible: z.boolean().optional(),
							assignees: z
								.object({
									all: z.boolean().optional(),
									bot: z.boolean().optional(),
									teams: z.array(z.json()).optional(),
									agents: z.array(z.json()).optional(),
									unassigned: z.boolean().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							last_reply_by: z.array(z.string()).optional(),
							last_modified_between: z
								.object({
									to_date: z.string().optional(),
									from_date: z.string().optional(),
									date_range_type: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
			message: z.string().nullable().optional(),
			success: z.literal(true),
		}),
		'Get Save Filter list by Filter ID',
		'read',
	),
	'hello.getTickets': operation(
		'hello.getTickets',
		'GET',
		'/api/v5/hello/tickets/tickets/',
		z.strictObject({ type: z.string().optional() }),
		z.object({
			chat_channels: z.array(
				z
					.object({
						id: z.number().refine(Number.isInteger).optional(),
						channel: z.string().optional(),
						client_id: z.string().optional(),
						origin: z.string().optional(),
						chat_enabled: z.boolean().optional(),
						customer_name: z.string().optional(),
						customer_number: z.string().optional(),
						customer_mail: z.string().optional(),
						cobrowse_url: z.string().optional(),
						last_message: z
							.object({
								message: z
									.object({
										_id: z.string().optional(),
										type: z.string().optional(),
										message_type: z.string().optional(),
										content: z
											.object({ text: z.string().optional() })
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											)
											.optional(),
										channel: z.string().optional(),
										sender_id: z.string().optional(),
										chat_id: z.number().refine(Number.isInteger).optional(),
										company_id: z.number().refine(Number.isInteger).optional(),
										timetoken: z.number().refine(Number.isInteger).optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								timetoken: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
						ticket_id: z.number().refine(Number.isInteger).optional(),
						widget_unread_count: z.number().refine(Number.isInteger).optional(),
						cc_unread_count: z.number().refine(Number.isInteger).optional(),
						is_deleted: z.boolean().optional(),
						created_at: z.string().optional(),
						last_message_by: z.string().optional(),
						draft_exist: z.boolean().optional(),
						total_message_count: z.number().refine(Number.isInteger).optional(),
						assignee_id: z.string().optional(),
						assignee_type: z.string().optional(),
						subject: z.string().optional(),
						mark_unread: z.number().refine(Number.isInteger).optional(),
						all_tickets_id: z.number().refine(Number.isInteger).optional(),
						feedback: z.string().optional(),
						tags: z.array(z.json()).optional(),
						uuid: z.string().optional(),
						failed_mails: z.boolean().optional(),
						inbox_id: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
			total_ticket_count: z
				.number()
				.refine(Number.isInteger)
				.nullable()
				.optional(),
		}),
		'Get Tickets',
		'read',
	),
	'hello.helloMailSend': operation(
		'hello.helloMailSend',
		'POST',
		'/api/v5/hello/v2/send/',
		z.strictObject({
			body: z.strictObject({
				type: z.string().optional(),
				message_type: z.string().min(1),
				compose: z.boolean().optional(),
				to: z.string().min(1),
				inbox_id: z.int(),
				content: z.strictObject({
					text: z.string().optional(),
					cc: z.array(z.json()).optional(),
					bcc: z.array(z.json()).optional(),
					subject: z.string().optional(),
					attachment: z
						.array(
							z.strictObject({
								path: z.string().optional(),
								name: z.string().optional(),
								mime_type: z.string().optional(),
								extension: z.string().optional(),
							}),
						)
						.optional(),
				}),
			}),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
			data: z
				.object({
					ticket_id: z.number().refine(Number.isInteger).optional(),
					chat_id: z.number().refine(Number.isInteger).optional(),
					message_id: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Hello Mail Send API',
		'destructive',
	),
	'hello.mailTicketList': operation(
		'hello.mailTicketList',
		'GET',
		'/api/v5/hello/v2/mail-channel/',
		z.strictObject({
			type: z.string().optional(),
			inbox_id: z.string().optional(),
			start_from: z.string().optional(),
			page_size: z.string().optional(),
		}),
		z.object({
			chat_channels: z.array(
				z
					.object({
						id: z.number().refine(Number.isInteger).optional(),
						channel: z.string().optional(),
						client_id: z.string().optional(),
						origin: z.string().optional(),
						chat_enabled: z.boolean().optional(),
						customer_name: z.string().optional(),
						customer_number: z.string().optional(),
						customer_mail: z.string().optional(),
						cobrowse_url: z.string().optional(),
						last_message: z
							.object({
								message: z
									.object({
										_id: z.string().optional(),
										type: z.string().optional(),
										message_type: z.string().optional(),
										content: z
											.object({ text: z.string().optional() })
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											)
											.optional(),
										channel: z.string().optional(),
										sender_id: z.string().optional(),
										chat_id: z.number().refine(Number.isInteger).optional(),
										company_id: z.number().refine(Number.isInteger).optional(),
										timetoken: z.number().refine(Number.isInteger).optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								timetoken: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
						ticket_id: z.number().refine(Number.isInteger).optional(),
						widget_unread_count: z.number().refine(Number.isInteger).optional(),
						cc_unread_count: z.number().refine(Number.isInteger).optional(),
						is_deleted: z.boolean().optional(),
						created_at: z.string().optional(),
						last_message_by: z.string().optional(),
						draft_exist: z.boolean().optional(),
						total_message_count: z.number().refine(Number.isInteger).optional(),
						assignee_id: z.string().optional(),
						assignee_type: z.string().optional(),
						subject: z.string().optional(),
						mark_unread: z.number().refine(Number.isInteger).optional(),
						all_tickets_id: z.number().refine(Number.isInteger).optional(),
						feedback: z.string().optional(),
						tags: z.array(z.json()).optional(),
						uuid: z.string().optional(),
						failed_mails: z.boolean().optional(),
						inbox_id: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
			total_ticket_count: z
				.number()
				.refine(Number.isInteger)
				.nullable()
				.optional(),
		}),
		'Mail Ticket List',
		'read',
	),
	'hello.savedFilterList': operation(
		'hello.savedFilterList',
		'GET',
		'/api/v5/hello/saved-filter/',
		z.strictObject({ agent_id: z.string().optional() }),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
			data: z
				.array(
					z
						.object({
							name: z.string().optional(),
							color: z.string().optional(),
							visible: z.boolean().optional(),
							active: z.boolean().optional(),
							inboxes: z.array(z.json()).optional(),
							origin: z.string().optional(),
							last_reply_by: z.array(z.string()).optional(),
							assignees: z
								.object({
									all: z.boolean().optional(),
									agents: z.array(z.json()).optional(),
									bot: z.boolean().optional(),
									teams: z.array(z.json()).optional(),
									unassigned: z.boolean().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							last_modified_between: z
								.object({
									date_range_type: z.string().optional(),
									from_date: z.string().optional(),
									to_date: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							channel: z.string().optional(),
							id: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'Get Saved Filter List by Agent ID',
		'read',
	),
	'hello.statechangeapi': operation(
		'hello.statechangeapi',
		'DELETE',
		'/api/v5/hello/v2/mail-channel/',
		z.strictObject({
			body: z.strictObject({
				ticket_id: z.array(z.int()).min(1),
				new_state: z.string().min(1),
				snoozed_till: z.string().optional(),
			}),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
			data: z
				.object({
					origin: z.string().optional(),
					type: z.string().optional(),
					chat_ids: z.array(z.number().refine(Number.isInteger)).optional(),
					channels: z.array(z.string()).optional(),
					ticket_ids: z.array(z.number().refine(Number.isInteger)).optional(),
					inbox_id: z.number().refine(Number.isInteger).optional(),
					new_state: z.string().optional(),
					old_state: z.string().optional(),
					triggered_by_id: z.string().optional(),
					triggered_by_type: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'State Change API',
		'destructive',
	),
	'hello.updateDraftEmail': operation(
		'hello.updateDraftEmail',
		'PUT',
		'/api/v5/hello/draft/mail/{chat_id}/{draft_id}/',
		z.strictObject({
			chat_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			draft_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				message_type: z.string().min(1),
				agent_id: z.int().optional(),
				content: z.strictObject({
					message_id: z.int().optional(),
					formValue: z
						.strictObject({
							text: z.string().optional(),
							cc: z.array(z.json()).optional(),
							bcc: z.array(z.json()).optional(),
							to: z.array(z.json()).optional(),
						})
						.optional(),
					attachment: z.array(z.json()).optional(),
					subject: z.string().optional(),
					mentioned_agent_id: z.array(z.json()).optional(),
				}),
			}),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
			data: z
				.object({
					_id: z.string().optional(),
					content: z
						.object({
							formValue: z
								.object({
									text: z.string().optional(),
									cc: z.array(z.json()).optional(),
									bcc: z.array(z.json()).optional(),
									to: z.array(z.json()).optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							attachment: z.array(z.json()).optional(),
							subject: z.string().optional(),
							mentioned_agent_id: z.array(z.json()).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
					agent_id: z.number().refine(Number.isInteger).optional(),
					company_id: z.number().refine(Number.isInteger).optional(),
					type: z.string().optional(),
					chat_id: z.number().refine(Number.isInteger).optional(),
					message_type: z.string().optional(),
					timetoken: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Update Draft/Email',
		'write',
	),
	'hello.updateDraftWhatsapp': operation(
		'hello.updateDraftWhatsapp',
		'PUT',
		'/api/v5/hello/draft/whatsapp/{chat_id}/{draft_id}/',
		z.strictObject({
			chat_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			draft_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				message_type: z.string().min(1),
				agent_id: z.int().optional(),
				content: z.strictObject({
					text: z.string().optional(),
					attachment: z
						.array(
							z.strictObject({
								path: z.string().optional(),
								name: z.string().optional(),
								mime_type: z.string().optional(),
								extension: z.string().optional(),
							}),
						)
						.optional(),
				}),
			}),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
			data: z
				.object({
					_id: z.string().optional(),
					company_id: z.number().refine(Number.isInteger).optional(),
					chat_id: z.number().refine(Number.isInteger).optional(),
					type: z.string().optional(),
					agent_id: z.number().refine(Number.isInteger).optional(),
					content: z
						.object({
							text: z.string().optional(),
							attachment: z
								.array(
									z
										.object({
											path: z.string().optional(),
											name: z.string().optional(),
											mime_type: z.string().optional(),
											extension: z.string().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								)
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						)
						.optional(),
					message_type: z.string().optional(),
					timetoken: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Update Draft/Whatsapp',
		'write',
	),
	'otp.editOtpTemplate': operation(
		'otp.editOtpTemplate',
		'POST',
		'/api/v5/otp/updateOtpTemplate',
		z.strictObject({
			body: z.strictObject({
				templateId: z.string().min(1),
				template: z.string().min(1),
				dltTemplateId: z.string().optional(),
				senderId: z.string().optional(),
			}),
		}),
		z.object({
			data: z.array(z.json()).nullable().optional(),
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
		}),
		'Edit OTP Template',
		'write',
	),
	'otp.otpAnalytics': operation(
		'otp.otpAnalytics',
		'GET',
		'/api/v5/report/analytics/p/otp',
		z.strictObject({
			startDate: z.string().optional(),
			endDate: z.string().optional(),
		}),
		z.object({
			data: z.array(
				z
					.object({
						date: z.string().optional(),
						sent: z.number().refine(Number.isInteger).optional(),
						balanceDeducted: z.number().optional(),
						deliveredCredit: z.number().optional(),
						failedCredit: z.number().refine(Number.isInteger).optional(),
						rejectedCredit: z.number().refine(Number.isInteger).optional(),
						deliveredLength: z.number().refine(Number.isInteger).optional(),
						failedLength: z.number().refine(Number.isInteger).optional(),
						ndncLength: z.number().refine(Number.isInteger).optional(),
						missingLength: z.number().refine(Number.isInteger).optional(),
						delivered: z.number().refine(Number.isInteger).optional(),
						failed: z.number().refine(Number.isInteger).optional(),
						ndnc: z.number().refine(Number.isInteger).optional(),
						avgDeliveryTime: z.number().refine(Number.isInteger).optional(),
						rejected: z.number().refine(Number.isInteger).optional(),
						sentLength: z.number().refine(Number.isInteger).optional(),
						rejectedLength: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
			total: z
				.object({
					message: z.number().refine(Number.isInteger).optional(),
					delivered: z.number().refine(Number.isInteger).optional(),
					failed: z.number().refine(Number.isInteger).optional(),
					messageLength: z.number().refine(Number.isInteger).optional(),
					deliveredLength: z.number().refine(Number.isInteger).optional(),
					failedLength: z.number().refine(Number.isInteger).optional(),
					totalCredits: z.number().optional(),
					failedCredits: z.number().refine(Number.isInteger).optional(),
					rejectedCredits: z.number().refine(Number.isInteger).optional(),
					deliveredCredits: z.number().optional(),
					filtered: z.number().refine(Number.isInteger).optional(),
					filteredLength: z.number().refine(Number.isInteger).optional(),
					avgDeliveryTime: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'OTP Analytics',
		'read',
	),
	'otp.sendOtp': operation(
		'otp.sendOtp',
		'POST',
		'/api/v5/otp',
		z.strictObject({
			template_id: z.string(),
			mobile: z.string(),
			body: z.strictObject({
				Param1: z.string().optional(),
				Param2: z.string().optional(),
				Param3: z.string().optional(),
			}),
		}),
		z.object({ message: z.string().nullable().optional(), type: z.string() }),
		'SendOTP',
		'destructive',
	),
	'otp.verifyOtp': operation(
		'otp.verifyOtp',
		'GET',
		'/api/v5/otp/verify',
		z.strictObject({ otp: z.string(), mobile: z.string() }),
		z.object({ message: z.string().nullable().optional(), type: z.string() }),
		'Verify OTP',
		'destructive',
	),
	'otpWidget.retryOtp': operation(
		'otpWidget.retryOtp',
		'POST',
		'/apiHost/api/v5/widget/retryOtp',
		z.strictObject({
			body: z.strictObject({
				widgetId: z.string().min(1),
				reqId: z.string().min(1),
				retryChannel: z.string().optional(),
			}),
		}),
		z.object({
			message: z.string().nullable().optional(),
			type: z.string(),
			code: z.number().refine(Number.isInteger).nullable().optional(),
		}),
		'Retry OTP',
		'destructive',
	),
	'otpWidget.sendOtp': operation(
		'otpWidget.sendOtp',
		'POST',
		'/apiHost/api/v5/widget/sendOtp',
		z.strictObject({
			body: z.strictObject({
				widgetId: z.string().min(1),
				identifier: z.string().min(1),
			}),
		}),
		z.object({
			message: z.string().nullable().optional(),
			type: z.string(),
			code: z.number().refine(Number.isInteger).nullable().optional(),
		}),
		'Send OTP',
		'destructive',
	),
	'otpWidget.verifyOtp': operation(
		'otpWidget.verifyOtp',
		'POST',
		'/apiHost/api/v5/widget/verifyOtp',
		z.strictObject({
			body: z.strictObject({
				widgetId: z.string().min(1),
				reqId: z.string().min(1),
				otp: z.string().min(1),
			}),
		}),
		z.object({
			message: z.string().nullable().optional(),
			type: z.string(),
			code: z.number().refine(Number.isInteger).nullable().optional(),
		}),
		'Verify OTP',
		'destructive',
	),
	'rcs.checkRcsPrepaidBalance': operation(
		'rcs.checkRcsPrepaidBalance',
		'POST',
		'/api/v5/subscriptions/fetchPrepaidBalance',
		z.strictObject({ body: z.strictObject({ service: z.string().min(1) }) }),
		z.object({
			status: z.string(),
			plan_status: z.string().nullable().optional(),
			number: z.string().nullable().optional(),
			prepaid_balance: z.number().nullable().optional(),
		}),
		'Check RCS Prepaid Balance',
		'read',
	),
	'segmento.filtersearchContact': operation(
		'segmento.filtersearchContact',
		'POST',
		'/api/v5/segmento/api/v1/phonebooks/{phonebook_id}/contacts/filters',
		z.strictObject({
			phonebook_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				pageNo: z.int().optional(),
				itemsPerPage: z.int().optional(),
				search: z.string().optional(),
				columns: z.array(z.string()).optional(),
				query: z
					.strictObject({
						condition: z.string().optional(),
						rules: z
							.array(
								z.strictObject({
									condition: z.string().optional(),
									rules: z
										.array(
											z.strictObject({
												field: z.string().optional(),
												operator: z.string().optional(),
												type: z.string().optional(),
												value: z.string().optional(),
											}),
										)
										.optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				sortBy: z.string().optional(),
				sortOrder: z.string().optional(),
			}),
		}),
		z.object({
			data: z
				.object({
					data: z.array(z.record(z.string(), z.json())).optional(),
					total: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'Filter/search Contact',
		'read',
	),
	'sms.getTemplateVersions': operation(
		'sms.getTemplateVersions',
		'POST',
		'/api/v5/sms/getTemplateVersions',
		z.strictObject({
			body: z.strictObject({ template_id: z.string().min(1) }),
		}),
		z.object({
			data: z.array(z.json()).nullable().optional(),
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
		}),
		'Get Template Details',
		'write',
	),
	'sms.listSmsTemplates': operation(
		'sms.listSmsTemplates',
		'GET',
		'/api/v5/flows',
		z.strictObject({}),
		z.object({
			msg_type: z.string().nullable().optional(),
			data: z.array(
				z
					.object({
						flow_id: z.string().optional(),
						flow_name: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		}),
		'List SMS Templates',
		'read',
	),
	'sms.markDefault': operation(
		'sms.markDefault',
		'GET',
		'/api/v5/sms/markActive',
		z.strictObject({ id: z.string(), template_id: z.string() }),
		z.object({
			data: z.array(z.json()).nullable().optional(),
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
		}),
		'Mark Default',
		'destructive',
	),
	'sms.sendSms': operation(
		'sms.sendSms',
		'POST',
		'/api/v5/flow',
		z.strictObject({
			body: z.strictObject({
				template_id: z.string().min(1),
				short_url: z.string().optional(),
				short_url_expiry: z.string().optional(),
				realTimeResponse: z.string().optional(),
				schtime: z.string().optional(),
				recipients: z
					.array(
						z.strictObject({ mobiles: z.string().min(1) }).catchall(z.string()),
					)
					.min(1),
			}),
		}),
		z.object({ message: z.string().nullable().optional(), type: z.string() }),
		'Send SMS',
		'destructive',
	),
	'voice.clickToCall': operation(
		'voice.clickToCall',
		'POST',
		'/api/v5/voice/call/ctc',
		z.strictObject({
			body: z.strictObject({
				caller_id: z.string().min(1),
				destination: z.string().min(1),
				destinationB: z.array(z.string()).min(1),
				expire_time: z.string().optional(),
			}),
		}),
		z.object({
			success: z.literal(true),
			message: z.string().nullable().optional(),
			data: z
				.object({ id: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Click To Call Or 2-way Call',
		'destructive',
	),
	'voice.getCallRecording': operation(
		'voice.getCallRecording',
		'GET',
		'/api/v5/voice/call-recording/UUID',
		z.strictObject({ expiry: z.string().optional() }),
		z.object({
			status: z.string(),
			data: z
				.object({
					call_uuid: z.string().optional(),
					company_id: z.string().optional(),
					url: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			hasError: z.boolean().nullable().optional(),
		}),
		'Get Call Recording',
		'read',
	),
	'voice.getCompanyAgents': operation(
		'voice.getCompanyAgents',
		'GET',
		'/api/v5/voice/company-agent-list/',
		z.strictObject({}),
		z.array(
			z
				.object({ id: z.string().optional(), username: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		),
		'Get company Agents',
		'read',
	),
	'voice.sendVoiceSms': operation(
		'voice.sendVoiceSms',
		'POST',
		'/api/v5/voice/call/',
		z.strictObject({
			body: z.strictObject({
				template: z.string().optional(),
				caller_id: z.string().min(1),
				client_number: z.string().min(1),
				callback_url: z.string().optional(),
				variables: z
					.strictObject({
						var1: z
							.strictObject({
								type: z.string().optional(),
								as_digits: z.boolean().optional(),
								value: z.string().optional(),
							})
							.optional(),
						var2: z
							.strictObject({
								type: z.string().optional(),
								currency_code: z.string().optional(),
								value: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
		z.string(),
		'Send Voice SMS',
		'destructive',
	),
	'voice.voiceLogs': operation(
		'voice.voiceLogs',
		'GET',
		'/api/v5/voice/call-logs/',
		z.strictObject({}),
		z.object({
			status: z.string(),
			data: z
				.object({
					data: z
						.array(
							z
								.object({
									id: z.number().refine(Number.isInteger).optional(),
									uuid: z.string().optional(),
									start_time: z.string().optional(),
									end_time: z.string().optional(),
									source: z.string().optional(),
									caller_id: z.string().optional(),
									destination: z.string().optional(),
									destinationB: z.string().optional(),
									did_number_id: z.number().refine(Number.isInteger).optional(),
									did_number: z.string().optional(),
									agent_id: z.string().optional(),
									connect_type: z.string().optional(),
									connected_to: z.string().optional(),
									duration: z.number().refine(Number.isInteger).optional(),
									bridge_duration: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									billing_duration: z
										.number()
										.refine(Number.isInteger)
										.optional(),
									status: z.string().optional(),
									failureReason: z.string().optional(),
									disconnected_by: z.string().optional(),
									charged: z.string().optional(),
									type: z.string().optional(),
									direction: z.string().optional(),
									recording: z.boolean().optional(),
									ivr_inputs: z.string().optional(),
									rate: z.string().optional(),
									billing: z.string().optional(),
									country: z.string().optional(),
									network: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
					page_size: z.number().refine(Number.isInteger).optional(),
					page_num: z.number().refine(Number.isInteger).optional(),
					count: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
			hasError: z.boolean().nullable().optional(),
		}),
		'Voice Logs',
		'read',
	),
	'whatsapp.approveJoinRequests': operation(
		'whatsapp.approveJoinRequests',
		'POST',
		'/apiHost/api/v5/whatsapp/groups/{group_id}/join_requests',
		z.strictObject({
			group_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				integrated_number: z.string().min(1),
				join_requests: z.array(z.string()).optional(),
			}),
		}),
		z.object({
			status: z
				.object({
					messaging_product: z.string().optional(),
					approved_join_requests: z.array(z.string()).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
			hasError: z.boolean().nullable().optional(),
			data: z.string().nullable().optional(),
		}),
		'Approve Join Requests',
		'destructive',
	),
	'whatsapp.checkWhatsappPrepaidBalance': operation(
		'whatsapp.checkWhatsappPrepaidBalance',
		'POST',
		'/api/v5/subscriptions/fetchPrepaidBalance',
		z.strictObject({
			body: z.strictObject({
				integrated_number: z.string().min(1),
				service: z.string().min(1),
			}),
		}),
		z.object({
			status: z.string(),
			plan_status: z.string().nullable().optional(),
			number: z.string().nullable().optional(),
			prepaid_balance: z.number().nullable().optional(),
		}),
		'Check WhatsApp Prepaid Balance',
		'read',
	),
	'whatsapp.createGroup': operation(
		'whatsapp.createGroup',
		'POST',
		'/apiHost/api/v5/whatsapp/groups/',
		z.strictObject({
			body: z.strictObject({
				integrated_number: z.string().min(1),
				subject: z.string().min(1),
				description: z.string().optional(),
				join_approval_mode: z.string().optional(),
			}),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.object({
					message: z.string().optional(),
					group_request_id: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Create Group',
		'write',
	),
	'whatsapp.createWhatsappTemplate': operation(
		'whatsapp.createWhatsappTemplate',
		'POST',
		'/apiHost/api/v5/whatsapp/client-panel-template/',
		z.strictObject({
			body: z.strictObject({
				integrated_number: z.string().min(1),
				template_name: z.string().min(1),
				language: z.string().optional(),
				category: z.string().optional(),
				button_url: z.boolean().optional(),
				components: z
					.array(
						z.strictObject({
							type: z.string().optional(),
							format: z.string().optional(),
							text: z.string().optional(),
							example: z
								.strictObject({ header_text: z.array(z.string()).optional() })
								.optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.object({
					message: z.string().optional(),
					template_id: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Create Template (Positional Variable)',
		'write',
	),
	'whatsapp.deleteGroup': operation(
		'whatsapp.deleteGroup',
		'DELETE',
		'/apiHost/api/v5/whatsapp/groups/{group_id}/',
		z.strictObject({
			group_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ integrated_number: z.string().min(1) }),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z.string().nullable().optional(),
		}),
		'Delete Group',
		'destructive',
	),
	'whatsapp.directSend': operation(
		'whatsapp.directSend',
		'POST',
		'/api/v5/whatsapp/whatsapp-outbound-message/',
		z.strictObject({
			ttl_seconds: z.string().optional(),
			body: z.strictObject({
				integrated_number: z.string().min(1),
				recipient_number: z.string().min(1),
				content_type: z.string().min(1),
				direct_send: z.boolean().optional(),
				category: z.string().optional(),
				hello_msg_id: z.string().optional(),
				text: z.string().optional(),
			}),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.object({
					message_uuid: z.string().optional(),
					message: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Direct Send (Utility Text)',
		'destructive',
	),
	'whatsapp.directSendUtilityUrlButton': operation(
		'whatsapp.directSendUtilityUrlButton',
		'POST',
		'/api/v5/whatsapp/whatsapp-outbound-message/',
		z.strictObject({
			body: z.strictObject({
				integrated_number: z.string().min(1),
				recipient_number: z.string().min(1),
				content_type: z.string().min(1),
				direct_send: z.boolean().optional(),
				category: z.string().optional(),
				interactive: z.strictObject({
					type: z.string().optional(),
					body: z.strictObject({ text: z.string().optional() }).optional(),
					action: z
						.strictObject({
							name: z.string().optional(),
							parameters: z
								.strictObject({
									display_text: z.string().optional(),
									url: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
				}),
			}),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.object({
					message_uuid: z.string().optional(),
					message: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Direct Send (Utility URL Button)',
		'destructive',
	),
	'whatsapp.editTemplate': operation(
		'whatsapp.editTemplate',
		'PUT',
		'/api/v5/whatsapp/client-panel-template/{template_id}/',
		z.strictObject({
			template_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				integrated_number: z.string().min(1),
				components: z
					.array(
						z.strictObject({
							type: z.string().optional(),
							text: z.string().optional(),
						}),
					)
					.optional(),
				button_url: z.boolean().optional(),
			}),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.object({ message: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Edit Template',
		'write',
	),
	'whatsapp.getGroupById': operation(
		'whatsapp.getGroupById',
		'GET',
		'/apiHost/api/v5/whatsapp/groups/{group_id}/',
		z.strictObject({
			integrated_number: z.string().optional(),
			timezone: z.string().optional(),
			group_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.array(
					z
						.object({
							subject: z
								.object({
									subject: z.string().optional(),
									updated_at: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							description: z
								.object({
									description: z.string().optional(),
									updated_at: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							join_approval_mode: z.string().optional(),
							group_id: z.string().optional(),
							invite_link: z.string().optional(),
							status: z.string().optional(),
							participants: z.array(z.json()).optional(),
							profile_picture: z
								.object({ updated_at: z.string().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							pinned_messages: z.array(z.json()).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'Get Group by ID',
		'read',
	),
	'whatsapp.getGroupByNumber': operation(
		'whatsapp.getGroupByNumber',
		'GET',
		'/apiHost/api/v5/whatsapp/groups/',
		z.strictObject({
			integrated_number: z.string().optional(),
			timezone: z.string().optional(),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.array(
					z
						.object({
							subject: z
								.object({
									subject: z.string().optional(),
									updated_at: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							description: z
								.object({
									description: z.string().optional(),
									updated_at: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							join_approval_mode: z.string().optional(),
							group_id: z.string().optional(),
							invite_link: z.string().optional(),
							status: z.string().optional(),
							participants: z.array(z.json()).optional(),
							profile_picture: z
								.object({ updated_at: z.string().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								)
								.optional(),
							pinned_messages: z.array(z.json()).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.nullable()
				.optional(),
		}),
		'Get Group by Number',
		'read',
	),
	'whatsapp.interactiveWaSendLocation': operation(
		'whatsapp.interactiveWaSendLocation',
		'POST',
		'/api/v5/whatsapp/whatsapp-outbound-message/',
		z.strictObject({
			body: z.strictObject({
				recipient_number: z.string().min(1),
				integrated_number: z.string().min(1),
				content_type: z.string().min(1),
				interactive: z.strictObject({
					type: z.string().optional(),
					body: z.strictObject({ text: z.string().optional() }).optional(),
					action: z.strictObject({ name: z.string().optional() }).optional(),
				}),
			}),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.object({
					message_uuid: z.string().optional(),
					message: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Interactive Wa Send Location',
		'destructive',
	),
	'whatsapp.interactiveWhatsappButtons': operation(
		'whatsapp.interactiveWhatsappButtons',
		'POST',
		'/api/v5/whatsapp/whatsapp-outbound-message/',
		z.strictObject({
			body: z.strictObject({
				recipient_number: z.string().min(1),
				integrated_number: z.string().min(1),
				content_type: z.string().min(1),
				interactive: z.strictObject({
					type: z.string().optional(),
					header: z
						.strictObject({
							type: z.string().optional(),
							image: z.strictObject({ link: z.string().optional() }).optional(),
						})
						.optional(),
					body: z.strictObject({ text: z.string().optional() }).optional(),
					footer: z.strictObject({ text: z.string().optional() }).optional(),
					action: z
						.strictObject({
							buttons: z
								.array(
									z.strictObject({
										type: z.string().optional(),
										reply: z
											.strictObject({
												id: z.string().optional(),
												title: z.string().optional(),
											})
											.optional(),
									}),
								)
								.optional(),
						})
						.optional(),
				}),
			}),
		}),
		z.object({
			status: z.string(),
			data: z.record(z.string(), z.json()).nullable().optional(),
			hasError: z.boolean().nullable().optional(),
			request_id: z.string().nullable().optional(),
		}),
		'Interactive Wa With Buttons',
		'destructive',
	),
	'whatsapp.interactiveWhatsappList': operation(
		'whatsapp.interactiveWhatsappList',
		'POST',
		'/api/v5/whatsapp/whatsapp-outbound-message/',
		z.strictObject({
			body: z.strictObject({
				recipient_number: z.string().min(1),
				integrated_number: z.string().min(1),
				content_type: z.string().min(1),
				interactive: z.strictObject({
					type: z.string().optional(),
					header: z
						.strictObject({
							type: z.string().optional(),
							text: z.string().optional(),
						})
						.optional(),
					body: z.strictObject({ text: z.string().optional() }).optional(),
					footer: z.strictObject({ text: z.string().optional() }).optional(),
					action: z
						.strictObject({
							button: z.string().optional(),
							sections: z
								.array(
									z.strictObject({
										title: z.string().optional(),
										rows: z
											.array(
												z.strictObject({
													id: z.string().optional(),
													title: z.string().optional(),
													description: z.string().optional(),
												}),
											)
											.optional(),
									}),
								)
								.optional(),
						})
						.optional(),
				}),
			}),
		}),
		z.object({
			status: z.string(),
			data: z.record(z.string(), z.json()).nullable().optional(),
			hasError: z.boolean().nullable().optional(),
			request_id: z.string().nullable().optional(),
		}),
		'Interactive Wa With List',
		'destructive',
	),
	'whatsapp.multipleProductCatalog': operation(
		'whatsapp.multipleProductCatalog',
		'POST',
		'/api/v5/whatsapp/whatsapp-outbound-message/',
		z.strictObject({
			body: z.strictObject({
				recipient_number: z.string().min(1),
				integrated_number: z.string().min(1),
				content_type: z.string().min(1),
				interactive: z.strictObject({
					type: z.string().optional(),
					header: z
						.strictObject({
							type: z.string().optional(),
							text: z.string().optional(),
						})
						.optional(),
					body: z.strictObject({ text: z.string().optional() }).optional(),
					footer: z.strictObject({ text: z.string().optional() }).optional(),
					action: z
						.strictObject({
							catalog_id: z.string().optional(),
							sections: z
								.array(
									z.strictObject({
										title: z.string().optional(),
										product_items: z
											.array(
												z.strictObject({
													product_retailer_id: z.string().optional(),
												}),
											)
											.optional(),
									}),
								)
								.optional(),
						})
						.optional(),
				}),
			}),
		}),
		z.object({
			status: z.string(),
			data: z.record(z.string(), z.json()).nullable().optional(),
			hasError: z.boolean().nullable().optional(),
			request_id: z.string().nullable().optional(),
		}),
		'Multiple Product Catalog',
		'destructive',
	),
	'whatsapp.removeParticipants': operation(
		'whatsapp.removeParticipants',
		'DELETE',
		'/apiHost/api/v5/whatsapp/groups/{group_id}/',
		z.strictObject({
			group_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				integrated_number: z.string().min(1),
				remove_participants: z.array(z.string()).optional(),
			}),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z.string().nullable().optional(),
		}),
		'Remove participants',
		'destructive',
	),
	'whatsapp.resetGroupInviteLink': operation(
		'whatsapp.resetGroupInviteLink',
		'PATCH',
		'/apiHost/api/v5/whatsapp/groups/{group_id}/',
		z.strictObject({
			reset_group_link: z.string().optional(),
			integrated_number: z.string().optional(),
			group_id: z
				.string()
				.min(1)
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.object({ message: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Reset Group Invite Link',
		'destructive',
	),
	'whatsapp.sendMessageInText': operation(
		'whatsapp.sendMessageInText',
		'POST',
		'/api/v5/whatsapp/whatsapp-outbound-message/',
		z.strictObject({
			integrated_number: z.string().optional(),
			recipient_number: z.string().optional(),
			content_type: z.string().optional(),
			text: z.string().optional(),
		}),
		z.object({
			status: z.string(),
			data: z.record(z.string(), z.json()).nullable().optional(),
			hasError: z.boolean().nullable().optional(),
			request_id: z.string().nullable().optional(),
		}),
		'Send Message (once Session Started)',
		'destructive',
	),
	'whatsapp.sendMessageOnGroup': operation(
		'whatsapp.sendMessageOnGroup',
		'POST',
		'/apiHost/api/v5/whatsapp/whatsapp-outbound-message/',
		z.strictObject({
			body: z.strictObject({
				integrated_number: z.string().min(1),
				recipient_number: z.string().min(1),
				content_type: z.string().min(1),
				text: z.string().optional(),
				recipient_type: z.string().optional(),
			}),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.object({
					message_uuid: z.string().optional(),
					message: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'Send Message on Group',
		'destructive',
	),
	'whatsapp.sendPaymentLinkViaWhatsappPayments': operation(
		'whatsapp.sendPaymentLinkViaWhatsappPayments',
		'POST',
		'/apiHost/api/v5/whatsapp/whatsapp-outbound-message/',
		z.strictObject({
			body: z.strictObject({
				recipient_number: z.string().min(1),
				integrated_number: z.string().min(1),
				content_type: z.string().min(1),
				interactive: z.strictObject({
					type: z.string().optional(),
					header: z
						.strictObject({
							type: z.string().optional(),
							image: z.strictObject({ link: z.string().optional() }).optional(),
						})
						.optional(),
					body: z.strictObject({ text: z.string().optional() }).optional(),
					footer: z.strictObject({ text: z.string().optional() }).optional(),
					items: z
						.array(
							z.strictObject({
								name: z.string().optional(),
								amount: z.string().optional(),
								quantity: z.string().optional(),
							}),
						)
						.optional(),
				}),
			}),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z.string().nullable().optional(),
			request_id: z.string().nullable().optional(),
		}),
		'Send Payment link via Whatsapp Payments',
		'destructive',
	),
	'whatsapp.singleProductCatalog': operation(
		'whatsapp.singleProductCatalog',
		'POST',
		'/api/v5/whatsapp/whatsapp-outbound-message/',
		z.strictObject({
			body: z.strictObject({
				recipient_number: z.string().min(1),
				integrated_number: z.string().min(1),
				content_type: z.string().min(1),
				interactive: z.strictObject({
					body: z.strictObject({ text: z.string().optional() }).optional(),
					footer: z.strictObject({ text: z.string().optional() }).optional(),
					action: z
						.strictObject({
							catalog_id: z.string().optional(),
							product_retailer_id: z.string().optional(),
						})
						.optional(),
					type: z.string().optional(),
				}),
			}),
		}),
		z.object({
			status: z.string(),
			data: z.record(z.string(), z.json()).nullable().optional(),
			hasError: z.boolean().nullable().optional(),
			request_id: z.string().nullable().optional(),
		}),
		'Single Product Catalog',
		'destructive',
	),
	'whatsapp.templateBulk': operation(
		'whatsapp.templateBulk',
		'POST',
		'/api/v5/whatsapp/whatsapp-outbound-message/bulk/',
		z.strictObject({
			body: z.strictObject({
				integrated_number: z.string().min(1),
				content_type: z.string().min(1),
				payload: z.strictObject({
					type: z.string().optional(),
					template: z
						.strictObject({
							name: z.string().optional(),
							language: z
								.strictObject({
									code: z.string().optional(),
									policy: z.string().optional(),
								})
								.optional(),
							to_and_components: z
								.array(
									z.strictObject({
										to: z.array(z.string()).optional(),
										components: z
											.strictObject({
												header_1: z
													.strictObject({
														type: z.string().optional(),
														value: z.string().optional(),
													})
													.optional(),
												body_1: z
													.strictObject({
														type: z.string().optional(),
														value: z.string().optional(),
													})
													.optional(),
												body_2: z
													.strictObject({
														type: z.string().optional(),
														value: z.string().optional(),
													})
													.optional(),
											})
											.optional(),
									}),
								)
								.optional(),
						})
						.optional(),
					messaging_product: z.string().optional(),
				}),
			}),
		}),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z.string().nullable().optional(),
			request_id: z.string().nullable().optional(),
		}),
		'Send WhatsApp Template',
		'destructive',
	),
	'whatsapp.whatsappTypingIndicator': operation(
		'whatsapp.whatsappTypingIndicator',
		'POST',
		'/apiHost/api/v5/whatsapp/typing-indicator/',
		z.strictObject({ body: z.strictObject({ message_id: z.string().min(1) }) }),
		z.object({
			status: z.string(),
			hasError: z.boolean().nullable().optional(),
			data: z
				.object({
					tracking_id: z.string().optional(),
					message: z.string().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.nullable()
				.optional(),
		}),
		'WhatsApp Typing Indicator',
		'destructive',
	),
	'whatsapp.whatsappVoiceCall': operation(
		'whatsapp.whatsappVoiceCall',
		'POST',
		'/api/v5/whatsapp/integrated-number/call-settings/',
		z.strictObject({
			body: z.strictObject({
				status: z.string().optional(),
				call_hours: z
					.strictObject({
						status: z.string().optional(),
						timezone_id: z.string().optional(),
						weekly_operating_hours: z
							.array(
								z.strictObject({
									day_of_week: z.string().optional(),
									open_time: z.string().optional(),
									close_time: z.string().optional(),
								}),
							)
							.optional(),
						holiday_schedule: z
							.array(
								z.strictObject({
									date: z.string().optional(),
									start_time: z.string().optional(),
									end_time: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
			}),
		}),
		z.object({ message: z.string() }),
		'WhatsApp Voice Call',
		'write',
	),
};
export const msg91Endpoints = {
	campaign: { runCampaign: operations['campaign.runCampaign'].endpoint },
	email: {
		createNewTemplate: operations['email.createNewTemplate'].endpoint,
		emailValidation: operations['email.emailValidation'].endpoint,
		sendEmail: operations['email.sendEmail'].endpoint,
		sendEmailWithHandlebars:
			operations['email.sendEmailWithHandlebars'].endpoint,
	},
	hello: {
		assignTicket: operations['hello.assignTicket'].endpoint,
		createDraftEmail: operations['hello.createDraftEmail'].endpoint,
		createUpdate: operations['hello.createUpdate'].endpoint,
		deleteDraft: operations['hello.deleteDraft'].endpoint,
		deleteDraftEmail: operations['hello.deleteDraftEmail'].endpoint,
		emailInboxList: operations['hello.emailInboxList'].endpoint,
		getAgentTeamBot: operations['hello.getAgentTeamBot'].endpoint,
		getDraft: operations['hello.getDraft'].endpoint,
		getSaveFilterListByFilterId:
			operations['hello.getSaveFilterListByFilterId'].endpoint,
		getTickets: operations['hello.getTickets'].endpoint,
		helloMailSend: operations['hello.helloMailSend'].endpoint,
		mailTicketList: operations['hello.mailTicketList'].endpoint,
		savedFilterList: operations['hello.savedFilterList'].endpoint,
		statechangeapi: operations['hello.statechangeapi'].endpoint,
		updateDraftEmail: operations['hello.updateDraftEmail'].endpoint,
		updateDraftWhatsapp: operations['hello.updateDraftWhatsapp'].endpoint,
	},
	otp: {
		editOtpTemplate: operations['otp.editOtpTemplate'].endpoint,
		otpAnalytics: operations['otp.otpAnalytics'].endpoint,
		sendOtp: operations['otp.sendOtp'].endpoint,
		verifyOtp: operations['otp.verifyOtp'].endpoint,
	},
	otpWidget: {
		retryOtp: operations['otpWidget.retryOtp'].endpoint,
		sendOtp: operations['otpWidget.sendOtp'].endpoint,
		verifyOtp: operations['otpWidget.verifyOtp'].endpoint,
	},
	rcs: {
		checkRcsPrepaidBalance: operations['rcs.checkRcsPrepaidBalance'].endpoint,
	},
	segmento: {
		filtersearchContact: operations['segmento.filtersearchContact'].endpoint,
	},
	sms: {
		getTemplateVersions: operations['sms.getTemplateVersions'].endpoint,
		listSmsTemplates: operations['sms.listSmsTemplates'].endpoint,
		markDefault: operations['sms.markDefault'].endpoint,
		sendSms: operations['sms.sendSms'].endpoint,
	},
	voice: {
		clickToCall: operations['voice.clickToCall'].endpoint,
		getCallRecording: operations['voice.getCallRecording'].endpoint,
		getCompanyAgents: operations['voice.getCompanyAgents'].endpoint,
		sendVoiceSms: operations['voice.sendVoiceSms'].endpoint,
		voiceLogs: operations['voice.voiceLogs'].endpoint,
	},
	whatsapp: {
		approveJoinRequests: operations['whatsapp.approveJoinRequests'].endpoint,
		checkWhatsappPrepaidBalance:
			operations['whatsapp.checkWhatsappPrepaidBalance'].endpoint,
		createGroup: operations['whatsapp.createGroup'].endpoint,
		createWhatsappTemplate:
			operations['whatsapp.createWhatsappTemplate'].endpoint,
		deleteGroup: operations['whatsapp.deleteGroup'].endpoint,
		directSend: operations['whatsapp.directSend'].endpoint,
		directSendUtilityUrlButton:
			operations['whatsapp.directSendUtilityUrlButton'].endpoint,
		editTemplate: operations['whatsapp.editTemplate'].endpoint,
		getGroupById: operations['whatsapp.getGroupById'].endpoint,
		getGroupByNumber: operations['whatsapp.getGroupByNumber'].endpoint,
		interactiveWaSendLocation:
			operations['whatsapp.interactiveWaSendLocation'].endpoint,
		interactiveWhatsappButtons:
			operations['whatsapp.interactiveWhatsappButtons'].endpoint,
		interactiveWhatsappList:
			operations['whatsapp.interactiveWhatsappList'].endpoint,
		multipleProductCatalog:
			operations['whatsapp.multipleProductCatalog'].endpoint,
		removeParticipants: operations['whatsapp.removeParticipants'].endpoint,
		resetGroupInviteLink: operations['whatsapp.resetGroupInviteLink'].endpoint,
		sendMessageInText: operations['whatsapp.sendMessageInText'].endpoint,
		sendMessageOnGroup: operations['whatsapp.sendMessageOnGroup'].endpoint,
		sendPaymentLinkViaWhatsappPayments:
			operations['whatsapp.sendPaymentLinkViaWhatsappPayments'].endpoint,
		singleProductCatalog: operations['whatsapp.singleProductCatalog'].endpoint,
		templateBulk: operations['whatsapp.templateBulk'].endpoint,
		whatsappTypingIndicator:
			operations['whatsapp.whatsappTypingIndicator'].endpoint,
		whatsappVoiceCall: operations['whatsapp.whatsappVoiceCall'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const msg91EndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const msg91EndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const msg91EndpointInputSchemas = project('input');
export const msg91EndpointOutputSchemas = project('output');
