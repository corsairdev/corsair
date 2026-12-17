import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { KajabiContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		KajabiContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Kajabi input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Kajabi response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const operations = {
	'me.myUserProfile': operation(
		'My user profile',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								initials: z.string().nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
								role_level: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/me` }),
	),
	'blogPosts.listBlogPosts': operation(
		'List blog posts',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
					'fields[blog_posts]': z.string().min(1).optional(),
					'filter[title_cont]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									title: z.string().nullish(),
									url: z.string().nullish(),
									content: z.string().nullish(),
									slug: z.string().nullish(),
									page_title: z.string().nullish(),
									page_description: z.string().nullish(),
									published_at: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									blog: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/blog_posts`, query: a.query }),
	),
	'blogPosts.blogPostDetails': operation(
		'Blog post details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ 'fields[blog_posts]': z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								title: z.string().nullish(),
								url: z.string().nullish(),
								content: z.string().nullish(),
								slug: z.string().nullish(),
								page_title: z.string().nullish(),
								page_description: z.string().nullish(),
								published_at: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								blog: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/blog_posts/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'contactNotes.listContactNotes': operation(
		'List contact notes',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					'filter[contact_id]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					sort: z.string().min(1).optional(),
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									body: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									contact: z
										.looseObject({ data: z.json().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/contact_notes`, query: a.query }),
	),
	'contactNotes.createContactNote': operation(
		'Create contact note',
		'write',
		z.strictObject({
			body: z.looseObject({
				data: z.looseObject({
					type: z.enum(['contact_notes']),
					attributes: z.looseObject({ body: z.string() }),
					relationships: z.looseObject({
						contact: z.looseObject({ data: z.json() }),
					}),
				}),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								body: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								contact: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'POST', path: `/v1/contact_notes`, body: a.body }),
	),
	'contactNotes.contactNoteDetails': operation(
		'Contact note details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					include: z.string().min(1).optional(),
					'fields[contact_notes]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								body: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								contact: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/contact_notes/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'contactNotes.updateContactNote': operation(
		'Update contact note',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z.looseObject({
					id: z.string(),
					type: z.enum(['contact_notes']),
					attributes: z.looseObject({ body: z.string() }),
				}),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								body: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								contact: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'PATCH',
			path: `/v1/contact_notes/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'contactNotes.deleteContactNote': operation(
		'Delete contact note',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([200]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/contact_notes/${encodeURIComponent(String(a['id']))}`,
			empty: [200],
		}),
	),
	'contactTags.listContactTags': operation(
		'List contact tags',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.number().optional(),
					'page[size]': z.number().optional(),
					'fields[contact_tags]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[name_cont]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({ name: z.string().nullish() })
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/contact_tags`, query: a.query }),
	),
	'contactTags.contactTagDetails': operation(
		'Contact tag details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.looseObject({ name: z.string().nullish() }).nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/contact_tags/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'contacts.createAContact': operation(
		'Create a contact',
		'write',
		z.strictObject({
			body: z.looseObject({
				data: z.looseObject({
					type: z.string(),
					attributes: z.looseObject({
						name: z.string().optional(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
						business_number: z.string().optional(),
						subscribed: z.boolean().optional(),
						address_line_1: z.string().optional(),
						address_line_2: z.string().optional(),
						address_city: z.string().optional(),
						address_state: z.string().optional(),
						address_country: z.string().optional(),
						external_user_id: z.string().optional(),
						address_zip: z.string().optional(),
						custom_1: z.string().optional(),
						custom_2: z.string().optional(),
						custom_3: z.string().optional(),
					}),
					relationships: z.looseObject({
						site: z
							.looseObject({
								data: z
									.looseObject({ id: z.string(), type: z.string() })
									.optional(),
							})
							.optional(),
					}),
				}),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								name: z.string().nullish(),
								email: z.string().nullish(),
								phone_number: z.string().nullish(),
								business_number: z.string().nullish(),
								subscribed: z.boolean().nullish(),
								address_line_1: z.string().nullish(),
								address_line_2: z.string().nullish(),
								address_city: z.string().nullish(),
								address_state: z.string().nullish(),
								address_country: z.string().nullish(),
								external_user_id: z.string().nullish(),
								address_zip: z.string().nullish(),
								custom_1: z.string().nullish(),
								custom_2: z.string().nullish(),
								custom_3: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								customer: z.looseObject({ data: z.json().nullish() }).nullish(),
								offers: z
									.looseObject({
										data: z.json().nullish(),
										links: z
											.looseObject({ self: z.string().nullish() })
											.nullish(),
									})
									.nullish(),
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
								tags: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
						links: z.looseObject({ customer: z.string().nullish() }).nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'POST', path: `/v1/contacts`, body: a.body }),
	),
	'contacts.listContacts': operation(
		'List contacts',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.number().optional(),
					'page[size]': z.number().optional(),
					'fields[contacts]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[search]': z.string().min(1).optional(),
					'filter[created_in_last]': z.string().min(1).optional(),
					'filter[not_created_in_last]': z.string().min(1).optional(),
					'filter[is_hidden]': z.string().min(1).optional(),
					'filter[joined_in_last]': z.string().min(1).optional(),
					'filter[active_in_last]': z.string().min(1).optional(),
					'filter[inactive_in_last]': z.string().min(1).optional(),
					'filter[name_contains]': z.string().min(1).optional(),
					'filter[email_contains]': z.string().min(1).optional(),
					'filter[phone_number_contains]': z.string().min(1).optional(),
					'filter[address_line_1_contains]': z.string().min(1).optional(),
					'filter[address_line_2_contains]': z.string().min(1).optional(),
					'filter[address_city_contains]': z.string().min(1).optional(),
					'filter[address_state_contains]': z.string().min(1).optional(),
					'filter[address_country_contains]': z.string().min(1).optional(),
					'filter[address_zip_contains]': z.string().min(1).optional(),
					'filter[has_tag_id]': z.string().min(1).optional(),
					'filter[has_all_tag_id]': z.string().min(1).optional(),
					'filter[has_no_tag_id]': z.string().min(1).optional(),
					'filter[subscribed]': z.string().min(1).optional(),
					'filter[has_offer_id]': z.string().min(1).optional(),
					'filter[has_no_offer_id]': z.string().min(1).optional(),
					'filter[has_product_id]': z.string().min(1).optional(),
					'filter[has_active_product_id]': z.string().min(1).optional(),
					'filter[has_no_product_id]': z.string().min(1).optional(),
					'filter[previously_owned_product_id]': z.string().min(1).optional(),
					'filter[used_coupon_code]': z.string().min(1).optional(),
					'filter[submitted_form_id]': z.string().min(1).optional(),
					'filter[no_submitted_form_id]': z.string().min(1).optional(),
					'filter[registered_event_id]': z.string().min(1).optional(),
					'filter[not_registered_event_id]': z.string().min(1).optional(),
					'filter[completed_assessment_id]': z.string().min(1).optional(),
					'filter[passed_assessment_id]': z.string().min(1).optional(),
					'filter[failed_assessment_id]': z.string().min(1).optional(),
					'filter[net_revenue_equal_to]': z.string().min(1).optional(),
					'filter[net_revenue_greater_than]': z.string().min(1).optional(),
					'filter[net_revenue_less_than]': z.string().min(1).optional(),
					'filter[subscribed_in_last]': z.string().min(1).optional(),
					'filter[unsubscribed_in_last]': z.string().min(1).optional(),
					'filter[never_subscribed]': z.string().min(1).optional(),
					'filter[sent_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_sent_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_sent_email_broadcast_ids]': z.string().min(1).optional(),
					'filter[no_delivered_email_broadcast_id]': z
						.string()
						.min(1)
						.optional(),
					'filter[opened_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_opened_email_broadcast_id]': z.string().min(1).optional(),
					'filter[clicked_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_clicked_email_broadcast_id]': z.string().min(1).optional(),
					'filter[bounced_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_bounced_email_broadcast_id]': z.string().min(1).optional(),
					'filter[dropped_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_dropped_email_broadcast_id]': z.string().min(1).optional(),
					'filter[opened_email_in_last]': z.string().min(1).optional(),
					'filter[not_opened_email_in_last]': z.string().min(1).optional(),
					'filter[delivered_email_in_last]': z.string().min(1).optional(),
					'filter[not_delivered_email_in_last]': z.string().min(1).optional(),
					'filter[clicked_email_in_last]': z.string().min(1).optional(),
					'filter[not_clicked_email_in_last]': z.string().min(1).optional(),
					'filter[is_hard_bouncing]': z.string().min(1).optional(),
					'filter[bounced_in_last]': z.string().min(1).optional(),
					'filter[complained_in_last]': z.string().min(1).optional(),
					'filter[manually_unsubscribed_in_last]': z.string().min(1).optional(),
					'filter[opted_out_in_last]': z.string().min(1).optional(),
					'filter[healthy_contacts_with_open_data]': z
						.string()
						.min(1)
						.optional(),
					'filter[passive_contacts_with_open_data]': z
						.string()
						.min(1)
						.optional(),
					'filter[unengaged_contacts_with_open_data]': z
						.string()
						.min(1)
						.optional(),
					'filter[inactive_contacts_with_open_data]': z
						.string()
						.min(1)
						.optional(),
					'filter[subscribed_newsletter_id]': z.string().min(1).optional(),
					'filter[unsubscribed_newsletter_id]': z.string().min(1).optional(),
					'filter[mobile_phone_number_contains]': z.string().min(1).optional(),
					'filter[subscribed_email_sequence_id]': z.string().min(1).optional(),
					'filter[not_subscribed_email_sequence_id]': z
						.string()
						.min(1)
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
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									name: z.string().nullish(),
									email: z.string().nullish(),
									phone_number: z.string().nullish(),
									business_number: z.string().nullish(),
									subscribed: z.boolean().nullish(),
									address_line_1: z.string().nullish(),
									address_line_2: z.string().nullish(),
									address_city: z.string().nullish(),
									address_state: z.string().nullish(),
									address_country: z.string().nullish(),
									external_user_id: z.string().nullish(),
									address_zip: z.string().nullish(),
									custom_1: z.string().nullish(),
									custom_2: z.string().nullish(),
									custom_3: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									customer: z
										.looseObject({ data: z.json().nullish() })
										.nullish(),
									offers: z
										.looseObject({
											links: z
												.looseObject({ self: z.json().nullish() })
												.nullish(),
										})
										.nullish(),
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
									tags: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
							links: z
								.looseObject({ customer: z.string().nullish() })
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/contacts`, query: a.query }),
	),
	'contacts.contactDetails': operation(
		'Contact details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					include: z.string().min(1).optional(),
					'fields[contacts]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								name: z.string().nullish(),
								email: z.string().nullish(),
								phone_number: z.string().nullish(),
								business_number: z.string().nullish(),
								subscribed: z.boolean().nullish(),
								address_line_1: z.string().nullish(),
								address_line_2: z.string().nullish(),
								address_city: z.string().nullish(),
								address_state: z.string().nullish(),
								address_country: z.string().nullish(),
								external_user_id: z.string().nullish(),
								address_zip: z.string().nullish(),
								custom_1: z.string().nullish(),
								custom_2: z.string().nullish(),
								custom_3: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								customer: z.looseObject({ data: z.json().nullish() }).nullish(),
								offers: z
									.looseObject({
										data: z.json().nullish(),
										links: z
											.looseObject({ self: z.string().nullish() })
											.nullish(),
									})
									.nullish(),
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
								tags: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
						links: z.looseObject({ customer: z.string().nullish() }).nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/contacts/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'contacts.updateContact': operation(
		'Update contact',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z.looseObject({
					id: z.string(),
					type: z.string(),
					attributes: z.looseObject({
						name: z.string().optional(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
						business_number: z.string().optional(),
						subscribed: z.boolean().optional(),
						address_line_1: z.string().optional(),
						address_line_2: z.string().optional(),
						address_city: z.string().optional(),
						address_state: z.string().optional(),
						address_country: z.string().optional(),
						external_user_id: z.string().optional(),
						address_zip: z.string().optional(),
						custom_1: z.string().optional(),
						custom_2: z.string().optional(),
						custom_3: z.string().optional(),
					}),
				}),
				relationships: z
					.looseObject({
						tags: z
							.looseObject({ data: z.array(z.json()).min(1).optional() })
							.optional(),
					})
					.optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								name: z.string().nullish(),
								email: z.string().nullish(),
								phone_number: z.string().nullish(),
								business_number: z.string().nullish(),
								subscribed: z.boolean().nullish(),
								address_line_1: z.string().nullish(),
								address_line_2: z.string().nullish(),
								address_city: z.string().nullish(),
								address_state: z.string().nullish(),
								address_country: z.string().nullish(),
								external_user_id: z.string().nullish(),
								address_zip: z.string().nullish(),
								custom_1: z.string().nullish(),
								custom_2: z.string().nullish(),
								custom_3: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								customer: z.looseObject({ data: z.json().nullish() }).nullish(),
								offers: z
									.looseObject({
										data: z.json().nullish(),
										links: z
											.looseObject({ self: z.string().nullish() })
											.nullish(),
									})
									.nullish(),
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
								tags: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
						links: z.looseObject({ customer: z.string().nullish() }).nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'PATCH',
			path: `/v1/contacts/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'contacts.deleteContact': operation(
		'Delete contact',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({ data: z.json().nullish() })
			.refine((a) => ['data'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'DELETE',
			path: `/v1/contacts/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'contacts.listContactSOffers': operation(
		"List contact's offers",
		'read',
		z.strictObject({
			contact_id: z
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
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/contacts/${encodeURIComponent(String(a['contact_id']))}/relationships/offers`,
		}),
	),
	'contacts.grantOfferToContact': operation(
		'Grant offer to contact',
		'destructive',
		z.strictObject({
			contact_id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z
					.array(z.looseObject({ id: z.string(), type: z.string() }))
					.min(1),
				meta: z
					.looseObject({ send_customer_welcome_email: z.boolean().optional() })
					.optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'POST',
			path: `/v1/contacts/${encodeURIComponent(String(a['contact_id']))}/relationships/offers`,
			body: a.body,
		}),
	),
	'contacts.revokeOfferFromContact': operation(
		'Revoke offer from contact',
		'destructive',
		z.strictObject({
			contact_id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z
					.array(z.looseObject({ id: z.string(), type: z.string() }))
					.min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'DELETE',
			path: `/v1/contacts/${encodeURIComponent(String(a['contact_id']))}/relationships/offers`,
			body: a.body,
		}),
	),
	'contacts.replaceOffersForContact': operation(
		'Replace offers for contact',
		'destructive',
		z.strictObject({
			contact_id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z
					.array(z.looseObject({ id: z.string(), type: z.string() }))
					.min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'PATCH',
			path: `/v1/contacts/${encodeURIComponent(String(a['contact_id']))}/relationships/offers`,
			body: a.body,
		}),
	),
	'contacts.listContactSTags': operation(
		"List contact's tags",
		'read',
		z.strictObject({
			contact_id: z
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
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/contacts/${encodeURIComponent(String(a['contact_id']))}/relationships/tags`,
		}),
	),
	'contacts.addTagToContact': operation(
		'Add tag to contact',
		'destructive',
		z.strictObject({
			contact_id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z
					.array(z.looseObject({ id: z.string(), type: z.string() }))
					.min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'POST',
			path: `/v1/contacts/${encodeURIComponent(String(a['contact_id']))}/relationships/tags`,
			body: a.body,
		}),
	),
	'contacts.removeTagFromContact': operation(
		'Remove tag from contact',
		'destructive',
		z.strictObject({
			contact_id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z
					.array(z.looseObject({ id: z.string(), type: z.string() }))
					.min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'DELETE',
			path: `/v1/contacts/${encodeURIComponent(String(a['contact_id']))}/relationships/tags`,
			body: a.body,
		}),
	),
	'contacts.replaceTagsForContact': operation(
		'Replace tags for contact',
		'destructive',
		z.strictObject({
			contact_id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z
					.array(z.looseObject({ id: z.string(), type: z.string() }))
					.min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'PATCH',
			path: `/v1/contacts/${encodeURIComponent(String(a['contact_id']))}/relationships/tags`,
			body: a.body,
		}),
	),
	'courses.listCourses': operation(
		'List courses',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.number().optional(),
					'page[size]': z.number().optional(),
					'fields[courses]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[title_cont]': z.string().min(1).optional(),
					'filter[description_cont]': z.string().min(1).optional(),
					'filter[publish_status_eq]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									created_at: z.string().nullish(),
									title: z.string().nullish(),
									description: z.string().nullish(),
									thumbnail_url: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/courses`, query: a.query }),
	),
	'courses.courseDetails': operation(
		'Course details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								created_at: z.string().nullish(),
								title: z.string().nullish(),
								description: z.string().nullish(),
								thumbnail_url: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
								offers: z.looseObject({ data: z.json().nullish() }).nullish(),
								modules: z.looseObject({ data: z.json().nullish() }).nullish(),
								lessons: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
				included: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) =>
				['data', 'links', 'included'].some((k) => a[k] !== undefined),
			)
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/courses/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'customFields.listCustomFields': operation(
		'List custom fields',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.number().optional(),
					'page[size]': z.number().optional(),
					'fields[custom_fields]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[title_cont]': z.string().min(1).optional(),
					'filter[type_eq]': z.string().min(1).optional(),
					'filter[required_eq]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									title: z.string().nullish(),
									handle: z.string().nullish(),
									type: z.string().nullish(),
									required: z.boolean().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/custom_fields`, query: a.query }),
	),
	'customFields.customFieldDetails': operation(
		'Custom field details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ 'fields[custom_fields]': z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								title: z.string().nullish(),
								handle: z.string().nullish(),
								type: z.string().nullish(),
								required: z.boolean().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/custom_fields/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'customers.listCustomers': operation(
		'List customers',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.number().optional(),
					'page[size]': z.number().optional(),
					'fields[customers]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[search]': z.string().min(1).optional(),
					'filter[created_in_last]': z.string().min(1).optional(),
					'filter[not_created_in_last]': z.string().min(1).optional(),
					'filter[is_hidden]': z.string().min(1).optional(),
					'filter[joined_in_last]': z.string().min(1).optional(),
					'filter[active_in_last]': z.string().min(1).optional(),
					'filter[inactive_in_last]': z.string().min(1).optional(),
					'filter[name_contains]': z.string().min(1).optional(),
					'filter[email_contains]': z.string().min(1).optional(),
					'filter[phone_number_contains]': z.string().min(1).optional(),
					'filter[address_line_1_contains]': z.string().min(1).optional(),
					'filter[address_line_2_contains]': z.string().min(1).optional(),
					'filter[address_city_contains]': z.string().min(1).optional(),
					'filter[address_state_contains]': z.string().min(1).optional(),
					'filter[address_country_contains]': z.string().min(1).optional(),
					'filter[address_zip_contains]': z.string().min(1).optional(),
					'filter[has_tag_id]': z.string().min(1).optional(),
					'filter[has_all_tag_id]': z.string().min(1).optional(),
					'filter[has_no_tag_id]': z.string().min(1).optional(),
					'filter[subscribed]': z.string().min(1).optional(),
					'filter[has_offer_id]': z.string().min(1).optional(),
					'filter[has_no_offer_id]': z.string().min(1).optional(),
					'filter[has_product_id]': z.string().min(1).optional(),
					'filter[has_active_product_id]': z.string().min(1).optional(),
					'filter[has_no_product_id]': z.string().min(1).optional(),
					'filter[previously_owned_product_id]': z.string().min(1).optional(),
					'filter[used_coupon_code]': z.string().min(1).optional(),
					'filter[submitted_form_id]': z.string().min(1).optional(),
					'filter[no_submitted_form_id]': z.string().min(1).optional(),
					'filter[registered_event_id]': z.string().min(1).optional(),
					'filter[not_registered_event_id]': z.string().min(1).optional(),
					'filter[completed_assessment_id]': z.string().min(1).optional(),
					'filter[passed_assessment_id]': z.string().min(1).optional(),
					'filter[failed_assessment_id]': z.string().min(1).optional(),
					'filter[net_revenue_equal_to]': z.string().min(1).optional(),
					'filter[net_revenue_greater_than]': z.string().min(1).optional(),
					'filter[net_revenue_less_than]': z.string().min(1).optional(),
					'filter[subscribed_in_last]': z.string().min(1).optional(),
					'filter[unsubscribed_in_last]': z.string().min(1).optional(),
					'filter[never_subscribed]': z.string().min(1).optional(),
					'filter[sent_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_sent_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_sent_email_broadcast_ids]': z.string().min(1).optional(),
					'filter[no_delivered_email_broadcast_id]': z
						.string()
						.min(1)
						.optional(),
					'filter[opened_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_opened_email_broadcast_id]': z.string().min(1).optional(),
					'filter[clicked_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_clicked_email_broadcast_id]': z.string().min(1).optional(),
					'filter[bounced_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_bounced_email_broadcast_id]': z.string().min(1).optional(),
					'filter[dropped_email_broadcast_id]': z.string().min(1).optional(),
					'filter[no_dropped_email_broadcast_id]': z.string().min(1).optional(),
					'filter[opened_email_in_last]': z.string().min(1).optional(),
					'filter[not_opened_email_in_last]': z.string().min(1).optional(),
					'filter[delivered_email_in_last]': z.string().min(1).optional(),
					'filter[not_delivered_email_in_last]': z.string().min(1).optional(),
					'filter[clicked_email_in_last]': z.string().min(1).optional(),
					'filter[not_clicked_email_in_last]': z.string().min(1).optional(),
					'filter[is_hard_bouncing]': z.string().min(1).optional(),
					'filter[bounced_in_last]': z.string().min(1).optional(),
					'filter[complained_in_last]': z.string().min(1).optional(),
					'filter[manually_unsubscribed_in_last]': z.string().min(1).optional(),
					'filter[opted_out_in_last]': z.string().min(1).optional(),
					'filter[healthy_contacts_with_open_data]': z
						.string()
						.min(1)
						.optional(),
					'filter[passive_contacts_with_open_data]': z
						.string()
						.min(1)
						.optional(),
					'filter[unengaged_contacts_with_open_data]': z
						.string()
						.min(1)
						.optional(),
					'filter[inactive_contacts_with_open_data]': z
						.string()
						.min(1)
						.optional(),
					'filter[subscribed_newsletter_id]': z.string().min(1).optional(),
					'filter[unsubscribed_newsletter_id]': z.string().min(1).optional(),
					'filter[mobile_phone_number_contains]': z.string().min(1).optional(),
					'filter[subscribed_email_sequence_id]': z.string().min(1).optional(),
					'filter[not_subscribed_email_sequence_id]': z
						.string()
						.min(1)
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
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									name: z.string().nullish(),
									email: z.string().nullish(),
									avatar: z.string().nullish(),
									external_user_id: z.string().nullish(),
									public_bio: z.string().nullish(),
									public_location: z.string().nullish(),
									public_website: z.string().nullish(),
									socials: z
										.looseObject({
											twitter: z.string().nullish(),
											facebook: z.string().nullish(),
											instagram: z.string().nullish(),
										})
										.nullish(),
									net_revenue: z.string().nullish(),
									sign_in_count: z.int().nullish(),
									last_request_at: z.string().nullish(),
									bounced_at: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									contact: z
										.looseObject({ data: z.json().nullish() })
										.nullish(),
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
									offers: z
										.looseObject({
											links: z
												.looseObject({ self: z.json().nullish() })
												.nullish(),
										})
										.nullish(),
									products: z
										.looseObject({ data: z.json().nullish() })
										.nullish(),
								})
								.nullish(),
							links: z.looseObject({ contact: z.string().nullish() }).nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/customers`, query: a.query }),
	),
	'customers.customerDetails': operation(
		'Customer details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					include: z.string().min(1).optional(),
					'fields[customers]': z.string().min(1).optional(),
					'filter[products_search]': z.string().min(1).optional(),
					'filter[products_page]': z.int().optional(),
					'filter[products_per]': z.int().optional(),
					'filter[offers_search]': z.string().min(1).optional(),
					'filter[offers_page]': z.int().optional(),
					'filter[offers_per]': z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								name: z.string().nullish(),
								email: z.string().nullish(),
								avatar: z.string().nullish(),
								external_user_id: z.string().nullish(),
								public_bio: z.string().nullish(),
								public_location: z.string().nullish(),
								public_website: z.string().nullish(),
								socials: z
									.looseObject({
										twitter: z.string().nullish(),
										facebook: z.string().nullish(),
										instagram: z.string().nullish(),
									})
									.nullish(),
								net_revenue: z.string().nullish(),
								sign_in_count: z.int().nullish(),
								last_request_at: z.string().nullish(),
								bounced_at: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								contact: z.looseObject({ data: z.json().nullish() }).nullish(),
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
								offers: z
									.looseObject({
										data: z.json().nullish(),
										links: z
											.looseObject({ self: z.string().nullish() })
											.nullish(),
									})
									.nullish(),
								products: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
						links: z.looseObject({ contact: z.string().nullish() }).nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'customers.listCustomerSOffers': operation(
		"List customer's offers",
		'read',
		z.strictObject({
			customer_id: z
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
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['customer_id']))}/relationships/offers`,
		}),
	),
	'customers.grantOfferToCustomer': operation(
		'Grant offer to customer',
		'destructive',
		z.strictObject({
			customer_id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z
					.array(z.looseObject({ id: z.string(), type: z.string() }))
					.min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'POST',
			path: `/v1/customers/${encodeURIComponent(String(a['customer_id']))}/relationships/offers`,
			body: a.body,
		}),
	),
	'customers.revokeOfferFromCustomer': operation(
		'Revoke offer from customer',
		'destructive',
		z.strictObject({
			customer_id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z
					.array(z.looseObject({ id: z.string(), type: z.string() }))
					.min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'DELETE',
			path: `/v1/customers/${encodeURIComponent(String(a['customer_id']))}/relationships/offers`,
			body: a.body,
		}),
	),
	'customers.replaceOffersForCustomer': operation(
		'Replace offers for customer',
		'destructive',
		z.strictObject({
			customer_id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z
					.array(z.looseObject({ id: z.string(), type: z.string() }))
					.min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'PATCH',
			path: `/v1/customers/${encodeURIComponent(String(a['customer_id']))}/relationships/offers`,
			body: a.body,
		}),
	),
	'forms.listFormSubmissions': operation(
		'List form submissions',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[form_id]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									name: z.string().nullish(),
									email: z.string().nullish(),
									phone_number: z.string().nullish(),
									business_number: z.string().nullish(),
									address_line_1: z.string().nullish(),
									address_line_2: z.string().nullish(),
									address_city: z.string().nullish(),
									address_state: z.string().nullish(),
									address_country: z.string().nullish(),
									address_zip: z.string().nullish(),
									custom_1: z.string().nullish(),
									custom_2: z.string().nullish(),
									custom_3: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
									form: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/form_submissions`, query: a.query }),
	),
	'forms.formSubmissionDetails': operation(
		'Form submission details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								name: z.string().nullish(),
								email: z.string().nullish(),
								phone_number: z.string().nullish(),
								business_number: z.string().nullish(),
								address_line_1: z.string().nullish(),
								address_line_2: z.string().nullish(),
								address_city: z.string().nullish(),
								address_state: z.string().nullish(),
								address_country: z.string().nullish(),
								address_zip: z.string().nullish(),
								custom_1: z.string().nullish(),
								custom_2: z.string().nullish(),
								custom_3: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
								form: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/form_submissions/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'forms.listForms': operation(
		'List forms',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
					'fields[forms]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[title_cont]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									title: z.string().nullish(),
									default: z.boolean().nullish(),
									webhook_url: z.json().nullish(),
									url: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
									offer: z.looseObject({ data: z.json().nullish() }).nullish(),
									fields: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/forms`, query: a.query }),
	),
	'forms.formDetails': operation(
		'Form details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					include: z.string().min(1).optional(),
					'fields[forms]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								title: z.string().nullish(),
								default: z.boolean().nullish(),
								webhook_url: z.json().nullish(),
								url: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
								offer: z.looseObject({ data: z.json().nullish() }).nullish(),
								fields: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/forms/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'forms.submitForm': operation(
		'Submit form',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				data: z.looseObject({
					type: z.string(),
					attributes: z.looseObject({
						name: z.string().optional(),
						email: z.string().optional(),
						phone_number: z.string().optional(),
						business_number: z.string().optional(),
						address_line_1: z.string().optional(),
						address_line_2: z.string().optional(),
						address_city: z.string().optional(),
						address_state: z.string().optional(),
						address_country: z.string().optional(),
						address_zip: z.string().optional(),
						custom_1: z.string().optional(),
						custom_2: z.string().optional(),
						custom_3: z.string().optional(),
					}),
				}),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								name: z.string().nullish(),
								email: z.string().nullish(),
								phone_number: z.string().nullish(),
								business_number: z.string().nullish(),
								address_line_1: z.string().nullish(),
								address_line_2: z.string().nullish(),
								address_city: z.string().nullish(),
								address_state: z.string().nullish(),
								address_country: z.string().nullish(),
								address_zip: z.string().nullish(),
								custom_1: z.string().nullish(),
								custom_2: z.string().nullish(),
								custom_3: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
								form: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'POST',
			path: `/v1/forms/${encodeURIComponent(String(a['id']))}/submit`,
			body: a.body,
		}),
	),
	'webhooks.listHooks': operation(
		'List hooks',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
					'filter[event_eq]': z
						.enum([
							'purchase',
							'form_submission',
							'tag_added',
							'tag_removed',
							'payment_succeeded',
							'order_created',
						])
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
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									event: z.string().nullish(),
									target_url: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
									resource_id: z.int().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/hooks`, query: a.query }),
	),
	'webhooks.createHook': operation(
		'Create hook',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				data: z.looseObject({
					type: z.enum(['hooks']),
					attributes: z.looseObject({
						event: z.enum([
							'purchase',
							'form_submission',
							'tag_added',
							'tag_removed',
							'payment_succeeded',
							'order_created',
						]),
						target_url: z.string(),
						resource_id: z.int().optional(),
					}),
					relationships: z.looseObject({
						site: z.looseObject({ data: z.json().optional() }),
					}),
				}),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								event: z.string().nullish(),
								target_url: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
								resource_id: z.int().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'POST', path: `/v1/hooks`, body: a.body }),
	),
	'webhooks.hookDetails': operation(
		'Hook details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								event: z.string().nullish(),
								target_url: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
								resource_id: z.int().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/hooks/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'webhooks.deleteHook': operation(
		'Delete hook',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal([204]) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/hooks/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'webhooks.tagAddedSample': operation(
		'Tag added sample',
		'read',
		z.strictObject({}),
		z.array(z.json()),
		(a) => ({ method: 'GET', path: `/v1/hooks/tag_added_sample` }),
	),
	'webhooks.tagRemovedSample': operation(
		'Tag removed sample',
		'read',
		z.strictObject({}),
		z.array(z.json()),
		(a) => ({ method: 'GET', path: `/v1/hooks/tag_removed_sample` }),
	),
	'webhooks.formSubmissionSample': operation(
		'Form submission sample',
		'read',
		z.strictObject({}),
		z.array(z.json()),
		(a) => ({ method: 'GET', path: `/v1/hooks/form_submission_sample` }),
	),
	'webhooks.purchaseSample': operation(
		'Purchase sample',
		'read',
		z.strictObject({}),
		z.array(z.json()),
		(a) => ({ method: 'GET', path: `/v1/hooks/purchase_sample` }),
	),
	'webhooks.paymentSucceededSample': operation(
		'Payment succeeded sample',
		'read',
		z.strictObject({}),
		z.array(z.json()),
		(a) => ({ method: 'GET', path: `/v1/hooks/payment_succeeded_sample` }),
	),
	'webhooks.orderCreatedSample': operation(
		'Order created sample',
		'read',
		z.strictObject({}),
		z.array(z.json()),
		(a) => ({ method: 'GET', path: `/v1/hooks/order_created_sample` }),
	),
	'kajabiPaymentsPayouts.listPayouts': operation(
		'List payouts',
		'read',
		z.strictObject({
			query: z.strictObject({
				'page[number]': z.number().optional(),
				'filter[site_id]': z.string().min(1),
				'filter[status]': z.string().min(1).optional(),
				'filter[start_date]': z.string().min(1).optional(),
				'filter[end_date]': z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									status: z.string().nullish(),
									amount: z.number().nullish(),
									currency: z.string().nullish(),
									initiated_date: z.string().nullish(),
									estimated_arrival_date: z.string().nullish(),
									bank_account: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null)
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/kajabi_payments_payouts`,
			query: a.query,
		}),
	),
	'kajabiPaymentsPayouts.getPayoutDetails': operation(
		'Get payout details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ 'filter[site_id]': z.string().min(1) }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								status: z.string().nullish(),
								amount: z.number().nullish(),
								currency: z.string().nullish(),
								initiated_date: z.string().nullish(),
								estimated_arrival_date: z.string().nullish(),
								bank_account: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null)
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/kajabi_payments_payouts/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'landingPages.listLandingPages': operation(
		'List landing pages',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
					'fields[landing_pages]': z.string().min(1).optional(),
					'filter[title_cont]': z.string().min(1).optional(),
					'filter[published]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									title: z.string().nullish(),
									url: z.string().nullish(),
									publish_at: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/landing_pages`, query: a.query }),
	),
	'landingPages.landingPageDetails': operation(
		'Landing page details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ 'fields[landing_pages]': z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								title: z.string().nullish(),
								url: z.string().nullish(),
								publish_at: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/landing_pages/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'offers.listOffers': operation(
		'List offers',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.number().optional(),
					'page[size]': z.number().optional(),
					'fields[offers]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[title_cont]': z.string().min(1).optional(),
					'filter[description_cont]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									title: z.string().nullish(),
									description: z.string().nullish(),
									internal_title: z.string().nullish(),
									currency: z.string().nullish(),
									price_in_cents: z.int().nullish(),
									payment_type: z.string().nullish(),
									token: z.string().nullish(),
									payment_method: z.string().nullish(),
									price_description: z.string().nullish(),
									checkout_url: z.string().nullish(),
									recurring_offer: z.boolean().nullish(),
									subscription: z.boolean().nullish(),
									one_time: z.boolean().nullish(),
									single: z.boolean().nullish(),
									free: z.boolean().nullish(),
									image_url: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
									products: z
										.looseObject({ data: z.array(z.json()).nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/offers`, query: a.query }),
	),
	'offers.offerDetails': operation(
		'Offer details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					include: z.string().min(1).optional(),
					'fields[offers]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								title: z.string().nullish(),
								description: z.string().nullish(),
								internal_title: z.string().nullish(),
								currency: z.string().nullish(),
								price_in_cents: z.int().nullish(),
								payment_type: z.string().nullish(),
								token: z.string().nullish(),
								payment_method: z.string().nullish(),
								price_description: z.string().nullish(),
								checkout_url: z.string().nullish(),
								recurring_offer: z.boolean().nullish(),
								subscription: z.boolean().nullish(),
								one_time: z.boolean().nullish(),
								single: z.boolean().nullish(),
								free: z.boolean().nullish(),
								image_url: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
								products: z
									.looseObject({ data: z.array(z.json()).nullish() })
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/offers/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'offers.listOfferSProducts': operation(
		"List offer's products",
		'read',
		z.strictObject({
			offer_id: z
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
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				links: z.looseObject({ self: z.string().nullish() }).nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/offers/${encodeURIComponent(String(a['offer_id']))}/relationships/products`,
		}),
	),
	'orders.listOrderItems': operation(
		'List order items',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
					'fields[order_items]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[item_type_eq]': z.string().min(1).optional(),
					'filter[item_id_eq]': z.string().min(1).optional(),
					'filter[fulfilled_at_null]': z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									quantity: z.int().nullish(),
									currency_code: z.string().nullish(),
									item_type: z.string().nullish(),
									item_id: z.int().nullish(),
									title: z.string().nullish(),
									fulfilled_at: z.string().nullish(),
									created_at: z.string().nullish(),
									total_price_in_cents: z.int().nullish(),
									subtotal_in_cents: z.int().nullish(),
									sales_tax_amount_in_cents: z.int().nullish(),
									discount_amount_in_cents: z.int().nullish(),
									formatted_total_price: z.string().nullish(),
									formatted_subtotal: z.string().nullish(),
									currency_symbol: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									order: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/order_items`, query: a.query }),
	),
	'orders.orderItemDetails': operation(
		'Order item details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					include: z.string().min(1).optional(),
					'fields[order_items]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								quantity: z.int().nullish(),
								currency_code: z.string().nullish(),
								item_type: z.string().nullish(),
								item_id: z.int().nullish(),
								title: z.string().nullish(),
								fulfilled_at: z.string().nullish(),
								created_at: z.string().nullish(),
								total_price_in_cents: z.int().nullish(),
								subtotal_in_cents: z.int().nullish(),
								sales_tax_amount_in_cents: z.int().nullish(),
								discount_amount_in_cents: z.int().nullish(),
								formatted_total_price: z.string().nullish(),
								formatted_subtotal: z.string().nullish(),
								currency_symbol: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								order: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/order_items/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'orders.listOrders': operation(
		'List orders',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
					'fields[orders]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[customer_id]': z.string().min(1).optional(),
					'filter[order_number_eq]': z.string().min(1).optional(),
					'filter[fulfilled_at_null]': z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									order_number: z.int().nullish(),
									currency_code: z.string().nullish(),
									fulfilled_at: z.string().nullish(),
									created_at: z.string().nullish(),
									total_price_in_cents: z.int().nullish(),
									subtotal_in_cents: z.int().nullish(),
									sales_tax_amount_in_cents: z.int().nullish(),
									discount_amount_in_cents: z.int().nullish(),
									formatted_total_price: z.string().nullish(),
									formatted_subtotal: z.string().nullish(),
									currency_symbol: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
									customer: z
										.looseObject({ data: z.json().nullish() })
										.nullish(),
									order_items: z
										.looseObject({ data: z.json().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/orders`, query: a.query }),
	),
	'orders.orderDetails': operation(
		'Order details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					include: z.string().min(1).optional(),
					'fields[orders]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								order_number: z.int().nullish(),
								currency_code: z.string().nullish(),
								fulfilled_at: z.string().nullish(),
								created_at: z.string().nullish(),
								total_price_in_cents: z.int().nullish(),
								subtotal_in_cents: z.int().nullish(),
								sales_tax_amount_in_cents: z.int().nullish(),
								discount_amount_in_cents: z.int().nullish(),
								formatted_total_price: z.string().nullish(),
								formatted_subtotal: z.string().nullish(),
								currency_symbol: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
								customer: z.looseObject({ data: z.json().nullish() }).nullish(),
								order_items: z
									.looseObject({ data: z.json().nullish() })
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/orders/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'podcasts.listPodcasts': operation(
		'List podcasts',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					'filter[site_id]': z.string().min(1).optional(),
					'filter[title_eq]': z.string().min(1).optional(),
					'filter[title_cont]': z.string().min(1).optional(),
					'filter[status_eq]': z.string().min(1).optional(),
					'filter[show_type_eq]': z.string().min(1).optional(),
					sort: z.string().min(1).optional(),
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
					'fields[podcasts]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									title: z.string().nullish(),
									description: z.string().nullish(),
									language: z.string().nullish(),
									owner_email: z.string().nullish(),
									author: z.string().nullish(),
									status: z.string().nullish(),
									show_type: z.string().nullish(),
									thumbnail_url: z.string().nullish(),
									cover_art_url: z.string().nullish(),
									categories: z.array(z.string()).nullish(),
									directories: z
										.array(
											z.looseObject({
												id: z.json().nullish(),
												url: z.json().nullish(),
												config: z.json().nullish(),
											}),
										)
										.nullish(),
									migrated_to_url: z.string().nullish(),
									migrated: z.boolean().nullish(),
									public: z.boolean().nullish(),
									ready: z.boolean().nullish(),
									distribution_ready: z.boolean().nullish(),
									url: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						first: z.string().nullish(),
						prev: z.string().nullish(),
						next: z.string().nullish(),
						last: z.string().nullish(),
					})
					.nullish(),
				meta: z
					.looseObject({
						total_pages: z.int().nullish(),
						total_count: z.int().nullish(),
						current_page: z.int().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links', 'meta'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/podcasts`, query: a.query }),
	),
	'podcasts.showPodcast': operation(
		'Show podcast',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								title: z.string().nullish(),
								description: z.string().nullish(),
								language: z.string().nullish(),
								owner_email: z.string().nullish(),
								author: z.string().nullish(),
								status: z.string().nullish(),
								show_type: z.string().nullish(),
								thumbnail_url: z.string().nullish(),
								cover_art_url: z.string().nullish(),
								categories: z.array(z.string()).nullish(),
								directories: z
									.array(
										z.looseObject({
											id: z.string().nullish(),
											url: z.string().nullish(),
											config: z.json().nullish(),
										}),
									)
									.nullish(),
								migrated_to_url: z.string().nullish(),
								migrated: z.boolean().nullish(),
								public: z.boolean().nullish(),
								ready: z.boolean().nullish(),
								distribution_ready: z.boolean().nullish(),
								url: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/podcasts/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'products.listProducts': operation(
		'List products',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.number().optional(),
					'page[size]': z.number().optional(),
					'fields[products]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[title_cont]': z.string().min(1).optional(),
					'filter[description_cont]': z.string().min(1).optional(),
					'filter[status_eq]': z.string().min(1).optional(),
					'filter[exclude_product_types][]': z
						.array(z.string())
						.min(1)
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
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									created_at: z.string().nullish(),
									title: z.string().nullish(),
									description: z.string().nullish(),
									status: z.string().nullish(),
									members_aggregate_count: z.int().nullish(),
									product_type_name: z.string().nullish(),
									product_type_id: z.int().nullish(),
									publish_status: z.string().nullish(),
									thumbnail_url: z.string().nullish(),
									url: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/products`, query: a.query }),
	),
	'products.productDetails': operation(
		'Product details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ 'fields[products]': z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								created_at: z.string().nullish(),
								title: z.string().nullish(),
								description: z.string().nullish(),
								status: z.string().nullish(),
								members_aggregate_count: z.int().nullish(),
								product_type_name: z.string().nullish(),
								product_type_id: z.int().nullish(),
								publish_status: z.string().nullish(),
								thumbnail_url: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/products/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'purchases.listPurchases': operation(
		'List purchases',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
					'fields[purchases]': z.string().min(1).optional(),
					'filter[active]': z.boolean().optional(),
					'filter[deactivated]': z.boolean().optional(),
					'filter[referrer]': z.string().min(1).optional(),
					'filter[coupon_code_eq]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[customer_id]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									amount_in_cents: z.int().nullish(),
									payment_type: z.string().nullish(),
									multipay_payments_made: z.int().nullish(),
									opt_in: z.boolean().nullish(),
									raw_extra_contact_information: z.json().nullish(),
									currency: z.string().nullish(),
									effective_start_at: z.string().nullish(),
									cardholder_name: z.string().nullish(),
									billing_address_zip: z.string().nullish(),
									deactivated_at: z.string().nullish(),
									deactivation_reason: z.string().nullish(),
									coupon_code: z.string().nullish(),
									source: z.string().nullish(),
									referrer: z.string().nullish(),
									quantity: z.int().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									offer: z
										.looseObject({
											data: z
												.looseObject({
													id: z.json().nullish(),
													type: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									customer: z
										.looseObject({
											data: z
												.looseObject({
													id: z.json().nullish(),
													type: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
									transactions: z
										.looseObject({ data: z.array(z.json()).nullish() })
										.nullish(),
									products: z
										.looseObject({ data: z.array(z.json()).nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/purchases`, query: a.query }),
	),
	'purchases.purchaseDetails': operation(
		'Purchase details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ 'fields[purchases]': z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								amount_in_cents: z.int().nullish(),
								payment_type: z.string().nullish(),
								multipay_payments_made: z.int().nullish(),
								opt_in: z.boolean().nullish(),
								raw_extra_contact_information: z.json().nullish(),
								currency: z.string().nullish(),
								effective_start_at: z.string().nullish(),
								cardholder_name: z.string().nullish(),
								billing_address_zip: z.string().nullish(),
								deactivated_at: z.string().nullish(),
								deactivation_reason: z.string().nullish(),
								coupon_code: z.string().nullish(),
								source: z.string().nullish(),
								referrer: z.string().nullish(),
								quantity: z.int().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								offer: z
									.looseObject({
										data: z
											.looseObject({
												id: z.string().nullish(),
												type: z.string().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								customer: z
									.looseObject({
										data: z
											.looseObject({
												id: z.string().nullish(),
												type: z.string().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								transactions: z
									.looseObject({
										data: z
											.array(
												z.looseObject({
													id: z.json().nullish(),
													type: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
								products: z
									.looseObject({
										data: z
											.array(
												z.looseObject({
													id: z.json().nullish(),
													type: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/purchases/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'purchases.reactivatePurchase': operation(
		'Reactivate purchase',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								amount_in_cents: z.int().nullish(),
								payment_type: z.string().nullish(),
								multipay_payments_made: z.int().nullish(),
								opt_in: z.boolean().nullish(),
								raw_extra_contact_information: z.json().nullish(),
								currency: z.string().nullish(),
								effective_start_at: z.string().nullish(),
								cardholder_name: z.string().nullish(),
								billing_address_zip: z.string().nullish(),
								deactivated_at: z.string().nullish(),
								deactivation_reason: z.string().nullish(),
								coupon_code: z.string().nullish(),
								source: z.string().nullish(),
								referrer: z.string().nullish(),
								quantity: z.int().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								offer: z
									.looseObject({
										data: z
											.looseObject({
												id: z.string().nullish(),
												type: z.string().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								customer: z
									.looseObject({
										data: z
											.looseObject({
												id: z.string().nullish(),
												type: z.string().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								transactions: z
									.looseObject({
										data: z
											.array(
												z.looseObject({
													id: z.json().nullish(),
													type: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
								products: z
									.looseObject({
										data: z
											.array(
												z.looseObject({
													id: z.json().nullish(),
													type: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'POST',
			path: `/v1/purchases/${encodeURIComponent(String(a['id']))}/reactivate`,
		}),
	),
	'purchases.deactivatePurchase': operation(
		'Deactivate purchase',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								amount_in_cents: z.int().nullish(),
								payment_type: z.string().nullish(),
								multipay_payments_made: z.int().nullish(),
								opt_in: z.boolean().nullish(),
								raw_extra_contact_information: z.json().nullish(),
								currency: z.string().nullish(),
								effective_start_at: z.string().nullish(),
								cardholder_name: z.string().nullish(),
								billing_address_zip: z.string().nullish(),
								deactivated_at: z.string().nullish(),
								deactivation_reason: z.string().nullish(),
								coupon_code: z.string().nullish(),
								source: z.string().nullish(),
								referrer: z.string().nullish(),
								quantity: z.int().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								offer: z
									.looseObject({
										data: z
											.looseObject({
												id: z.string().nullish(),
												type: z.string().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								customer: z
									.looseObject({
										data: z
											.looseObject({
												id: z.string().nullish(),
												type: z.string().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								transactions: z
									.looseObject({
										data: z
											.array(
												z.looseObject({
													id: z.json().nullish(),
													type: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
								products: z
									.looseObject({
										data: z
											.array(
												z.looseObject({
													id: z.json().nullish(),
													type: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'POST',
			path: `/v1/purchases/${encodeURIComponent(String(a['id']))}/deactivate`,
		}),
	),
	'purchases.cancelSubscription': operation(
		'Cancel subscription',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								amount_in_cents: z.int().nullish(),
								payment_type: z.string().nullish(),
								multipay_payments_made: z.int().nullish(),
								opt_in: z.boolean().nullish(),
								raw_extra_contact_information: z.json().nullish(),
								currency: z.string().nullish(),
								effective_start_at: z.string().nullish(),
								cardholder_name: z.string().nullish(),
								billing_address_zip: z.string().nullish(),
								deactivated_at: z.string().nullish(),
								deactivation_reason: z.string().nullish(),
								coupon_code: z.string().nullish(),
								source: z.string().nullish(),
								referrer: z.string().nullish(),
								quantity: z.int().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								offer: z
									.looseObject({
										data: z
											.looseObject({
												id: z.string().nullish(),
												type: z.string().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								customer: z
									.looseObject({
										data: z
											.looseObject({
												id: z.string().nullish(),
												type: z.string().nullish(),
											})
											.nullish(),
									})
									.nullish(),
								transactions: z
									.looseObject({
										data: z
											.array(
												z.looseObject({
													id: z.json().nullish(),
													type: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
								products: z
									.looseObject({
										data: z
											.array(
												z.looseObject({
													id: z.json().nullish(),
													type: z.json().nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'POST',
			path: `/v1/purchases/${encodeURIComponent(String(a['id']))}/cancel_subscription`,
		}),
	),
	'sites.listSites': operation(
		'List sites',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.number().optional(),
					'page[size]': z.number().optional(),
					'fields[sites]': z.string().min(1).optional(),
					'filter[title_cont]': z.string().min(1).optional(),
					'filter[subdomain_cont]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									title: z.string().nullish(),
									subdomain: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/sites`, query: a.query }),
	),
	'sites.siteDetails': operation(
		'Site details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ 'fields[sites]': z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								title: z.string().nullish(),
								subdomain: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/sites/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'transactions.listTransactions': operation(
		'List transactions',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					'page[number]': z.number().optional(),
					'page[size]': z.number().optional(),
					'fields[transactions]': z.string().min(1).optional(),
					'filter[site_id]': z.string().min(1).optional(),
					'filter[customer_id]': z.string().min(1).optional(),
					'filter[name_or_email]': z.string().min(1).optional(),
					'filter[start_date]': z.string().min(1).optional(),
					'filter[end_date]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									action: z.string().nullish(),
									state: z.string().nullish(),
									payment_type: z.string().nullish(),
									amount_in_cents: z.int().nullish(),
									sales_tax_in_cents: z.int().nullish(),
									currency: z.string().nullish(),
									currency_symbol: z.string().nullish(),
									formatted_amount: z.string().nullish(),
									created_at: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									customer: z
										.looseObject({ data: z.json().nullish() })
										.nullish(),
									offer: z.looseObject({ data: z.json().nullish() }).nullish(),
									purchases: z
										.looseObject({ data: z.json().nullish() })
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/transactions`, query: a.query }),
	),
	'transactions.transactionDetails': operation(
		'Transaction details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					'fields[transactions]': z.string().min(1).optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								action: z.string().nullish(),
								state: z.string().nullish(),
								payment_type: z.string().nullish(),
								amount_in_cents: z.int().nullish(),
								sales_tax_in_cents: z.int().nullish(),
								currency: z.string().nullish(),
								currency_symbol: z.string().nullish(),
								formatted_amount: z.string().nullish(),
								created_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								customer: z.looseObject({ data: z.json().nullish() }).nullish(),
								offer: z.looseObject({ data: z.json().nullish() }).nullish(),
								purchases: z
									.looseObject({ data: z.json().nullish() })
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/transactions/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'version.version': operation(
		'Version',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				meta: z
					.looseObject({
						title: z.string().nullish(),
						version: z.string().nullish(),
					})
					.nullish(),
				links: z.looseObject({ documentation: z.string().nullish() }).nullish(),
				jsonapi: z
					.looseObject({
						version: z.string().nullish(),
						specficiation: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) =>
				['meta', 'links', 'jsonapi'].some((k) => a[k] !== undefined),
			),
		(a) => ({ method: 'GET', path: `/v1/version` }),
	),
	'sites.listWebsitePages': operation(
		'List website pages',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					'page[number]': z.int().optional(),
					'page[size]': z.int().optional(),
					'fields[website_pages]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z
								.looseObject({
									title: z.string().nullish(),
									url: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								})
								.nullish(),
							relationships: z
								.looseObject({
									site: z.looseObject({ data: z.json().nullish() }).nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({ method: 'GET', path: `/v1/website_pages`, query: a.query }),
	),
	'sites.websitePageDetails': operation(
		'Website page details',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ 'fields[website_pages]': z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z
							.looseObject({
								title: z.string().nullish(),
								url: z.string().nullish(),
								created_at: z.string().nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						relationships: z
							.looseObject({
								site: z.looseObject({ data: z.json().nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				links: z
					.looseObject({
						self: z.string().nullish(),
						current: z.string().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data', 'links'].some((k) => a[k] !== undefined))
			.refine((a) => a.data !== undefined),
		(a) => ({
			method: 'GET',
			path: `/v1/website_pages/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
};
export const kajabiEndpoints = {
	me: { myUserProfile: operations['me.myUserProfile'].endpoint },
	blogPosts: {
		listBlogPosts: operations['blogPosts.listBlogPosts'].endpoint,
		blogPostDetails: operations['blogPosts.blogPostDetails'].endpoint,
	},
	contactNotes: {
		listContactNotes: operations['contactNotes.listContactNotes'].endpoint,
		createContactNote: operations['contactNotes.createContactNote'].endpoint,
		contactNoteDetails: operations['contactNotes.contactNoteDetails'].endpoint,
		updateContactNote: operations['contactNotes.updateContactNote'].endpoint,
		deleteContactNote: operations['contactNotes.deleteContactNote'].endpoint,
	},
	contactTags: {
		listContactTags: operations['contactTags.listContactTags'].endpoint,
		contactTagDetails: operations['contactTags.contactTagDetails'].endpoint,
	},
	contacts: {
		createAContact: operations['contacts.createAContact'].endpoint,
		listContacts: operations['contacts.listContacts'].endpoint,
		contactDetails: operations['contacts.contactDetails'].endpoint,
		updateContact: operations['contacts.updateContact'].endpoint,
		deleteContact: operations['contacts.deleteContact'].endpoint,
		listContactSOffers: operations['contacts.listContactSOffers'].endpoint,
		grantOfferToContact: operations['contacts.grantOfferToContact'].endpoint,
		revokeOfferFromContact:
			operations['contacts.revokeOfferFromContact'].endpoint,
		replaceOffersForContact:
			operations['contacts.replaceOffersForContact'].endpoint,
		listContactSTags: operations['contacts.listContactSTags'].endpoint,
		addTagToContact: operations['contacts.addTagToContact'].endpoint,
		removeTagFromContact: operations['contacts.removeTagFromContact'].endpoint,
		replaceTagsForContact:
			operations['contacts.replaceTagsForContact'].endpoint,
	},
	courses: {
		listCourses: operations['courses.listCourses'].endpoint,
		courseDetails: operations['courses.courseDetails'].endpoint,
	},
	customFields: {
		listCustomFields: operations['customFields.listCustomFields'].endpoint,
		customFieldDetails: operations['customFields.customFieldDetails'].endpoint,
	},
	customers: {
		listCustomers: operations['customers.listCustomers'].endpoint,
		customerDetails: operations['customers.customerDetails'].endpoint,
		listCustomerSOffers: operations['customers.listCustomerSOffers'].endpoint,
		grantOfferToCustomer: operations['customers.grantOfferToCustomer'].endpoint,
		revokeOfferFromCustomer:
			operations['customers.revokeOfferFromCustomer'].endpoint,
		replaceOffersForCustomer:
			operations['customers.replaceOffersForCustomer'].endpoint,
	},
	forms: {
		listFormSubmissions: operations['forms.listFormSubmissions'].endpoint,
		formSubmissionDetails: operations['forms.formSubmissionDetails'].endpoint,
		listForms: operations['forms.listForms'].endpoint,
		formDetails: operations['forms.formDetails'].endpoint,
		submitForm: operations['forms.submitForm'].endpoint,
	},
	webhooks: {
		listHooks: operations['webhooks.listHooks'].endpoint,
		createHook: operations['webhooks.createHook'].endpoint,
		hookDetails: operations['webhooks.hookDetails'].endpoint,
		deleteHook: operations['webhooks.deleteHook'].endpoint,
		tagAddedSample: operations['webhooks.tagAddedSample'].endpoint,
		tagRemovedSample: operations['webhooks.tagRemovedSample'].endpoint,
		formSubmissionSample: operations['webhooks.formSubmissionSample'].endpoint,
		purchaseSample: operations['webhooks.purchaseSample'].endpoint,
		paymentSucceededSample:
			operations['webhooks.paymentSucceededSample'].endpoint,
		orderCreatedSample: operations['webhooks.orderCreatedSample'].endpoint,
	},
	kajabiPaymentsPayouts: {
		listPayouts: operations['kajabiPaymentsPayouts.listPayouts'].endpoint,
		getPayoutDetails:
			operations['kajabiPaymentsPayouts.getPayoutDetails'].endpoint,
	},
	landingPages: {
		listLandingPages: operations['landingPages.listLandingPages'].endpoint,
		landingPageDetails: operations['landingPages.landingPageDetails'].endpoint,
	},
	offers: {
		listOffers: operations['offers.listOffers'].endpoint,
		offerDetails: operations['offers.offerDetails'].endpoint,
		listOfferSProducts: operations['offers.listOfferSProducts'].endpoint,
	},
	orders: {
		listOrderItems: operations['orders.listOrderItems'].endpoint,
		orderItemDetails: operations['orders.orderItemDetails'].endpoint,
		listOrders: operations['orders.listOrders'].endpoint,
		orderDetails: operations['orders.orderDetails'].endpoint,
	},
	podcasts: {
		listPodcasts: operations['podcasts.listPodcasts'].endpoint,
		showPodcast: operations['podcasts.showPodcast'].endpoint,
	},
	products: {
		listProducts: operations['products.listProducts'].endpoint,
		productDetails: operations['products.productDetails'].endpoint,
	},
	purchases: {
		listPurchases: operations['purchases.listPurchases'].endpoint,
		purchaseDetails: operations['purchases.purchaseDetails'].endpoint,
		reactivatePurchase: operations['purchases.reactivatePurchase'].endpoint,
		deactivatePurchase: operations['purchases.deactivatePurchase'].endpoint,
		cancelSubscription: operations['purchases.cancelSubscription'].endpoint,
	},
	sites: {
		listSites: operations['sites.listSites'].endpoint,
		siteDetails: operations['sites.siteDetails'].endpoint,
		listWebsitePages: operations['sites.listWebsitePages'].endpoint,
		websitePageDetails: operations['sites.websitePageDetails'].endpoint,
	},
	transactions: {
		listTransactions: operations['transactions.listTransactions'].endpoint,
		transactionDetails: operations['transactions.transactionDetails'].endpoint,
	},
	version: { version: operations['version.version'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const kajabiEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const kajabiEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const kajabiEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const kajabiEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
