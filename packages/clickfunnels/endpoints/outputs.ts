import { z } from 'zod';
export const shippingAddress_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		contact_id: z.number().nullish(),
		first_name: z.string().nullable().nullish(),
		last_name: z.string().nullable().nullish(),
		organization_name: z.string().nullable().nullish(),
		phone_number: z.string().nullable().nullish(),
		default: z.boolean().nullish(),
		address: z
			.union([
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					address_one: z.string().nullable().nullish(),
					address_two: z.string().nullable().nullish(),
					city: z.string().nullable().nullish(),
					region: z.string().nullable().nullish(),
					region_name: z.string().nullable().nullish(),
					country: z.string().nullable().nullish(),
					postal_code: z.string().nullable().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const shippingAddress_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	contact_id: z.number().nullish(),
	first_name: z.string().nullable().nullish(),
	last_name: z.string().nullable().nullish(),
	organization_name: z.string().nullable().nullish(),
	phone_number: z.string().nullable().nullish(),
	default: z.boolean().nullish(),
	address: z
		.union([
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				address_one: z.string().nullable().nullish(),
				address_two: z.string().nullable().nullish(),
				city: z.string().nullable().nullish(),
				region: z.string().nullable().nullish(),
				region_name: z.string().nullable().nullish(),
				country: z.string().nullable().nullish(),
				postal_code: z.string().nullable().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const contactsBillingAddress_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	address_one: z.string().nullable().nullish(),
	address_two: z.string().nullable().nullish(),
	city: z.string().nullable().nullish(),
	region: z.string().nullable().nullish(),
	region_name: z.string().nullable().nullish(),
	country: z.string().nullable().nullish(),
	postal_code: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	contact_id: z.number().nullish(),
});
export const urlRedirect_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		domain_id: z.number().nullable().nullish(),
		name: z.string().nullable().nullish(),
		original_url: z.string().nullish(),
		second_url: z.string().nullable().nullish(),
		split_percentage: z.number().nullable().nullish(),
		pixel_code: z.string().nullable().nullish(),
		utm_source: z.string().nullable().nullish(),
		utm_medium: z.string().nullable().nullish(),
		utm_campaign: z.string().nullable().nullish(),
		utm_term: z.string().nullable().nullish(),
		utm_content: z.string().nullable().nullish(),
		current_path: z.string().nullish(),
		full_url: z.string().nullable().nullish(),
		redirect_type: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const urlRedirect_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	domain_id: z.number().nullable().nullish(),
	name: z.string().nullable().nullish(),
	original_url: z.string().nullish(),
	second_url: z.string().nullable().nullish(),
	split_percentage: z.number().nullable().nullish(),
	pixel_code: z.string().nullable().nullish(),
	utm_source: z.string().nullable().nullish(),
	utm_medium: z.string().nullable().nullish(),
	utm_campaign: z.string().nullable().nullish(),
	utm_term: z.string().nullable().nullish(),
	utm_content: z.string().nullable().nullish(),
	current_path: z.string().nullish(),
	full_url: z.string().nullable().nullish(),
	redirect_type: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const urlRedirect_getUrlRedirectAvailabilityOutput = z.looseObject({
	status: z.string().nullish(),
	current_path: z.string().nullish(),
	domain_id: z.number().nullish(),
});
export const urlRedirect_getUrlRedirectStatsOutput = z.looseObject({
	url_redirect: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullish(),
	timerange: z
		.looseObject({ from: z.string().nullish(), to: z.string().nullish() })
		.nullish(),
	click_count: z.number().nullish(),
});
export const team_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		name: z.string().nullish(),
		time_zone: z.string().nullable().nullish(),
		locale: z.string().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		billing_subscriptions: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					team_id: z.number().nullish(),
					status: z.string().nullable().nullish(),
					cycle_ends_at: z.string().nullable().nullish(),
					created_at: z.string().nullable().nullish(),
					updated_at: z.string().nullable().nullish(),
					included_prices: z.array(z.unknown()).nullish(),
				}),
			)
			.nullish(),
		memberships: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					team_id: z.number().nullable().nullish(),
					user_id: z.number().nullable().nullish(),
					user_first_name: z.string().nullable().nullish(),
					user_last_name: z.string().nullable().nullish(),
					user_profile_photo_id: z.string().nullable().nullish(),
					user_email: z.string().nullable().nullish(),
					added_by_id: z.number().nullable().nullish(),
					platform_agent_of_id: z.number().nullable().nullish(),
					role_ids: z.array(z.unknown()).nullable().nullish(),
					created_at: z.string().nullable().nullish(),
					updated_at: z.string().nullable().nullish(),
					user: z
						.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							email: z.unknown().nullish(),
							first_name: z.unknown().nullish(),
							last_name: z.unknown().nullish(),
							time_zone: z.unknown().nullish(),
							locale: z.unknown().nullish(),
							created_at: z.unknown().nullish(),
							updated_at: z.unknown().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
);
export const team_fetchOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	name: z.string().nullish(),
	time_zone: z.string().nullable().nullish(),
	locale: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	billing_subscriptions: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				team_id: z.number().nullish(),
				status: z.string().nullable().nullish(),
				cycle_ends_at: z.string().nullable().nullish(),
				created_at: z.string().nullable().nullish(),
				updated_at: z.string().nullable().nullish(),
				included_prices: z
					.array(
						z.looseObject({
							id: z.unknown().nullish(),
							subscription_id: z.unknown().nullish(),
							price_id: z.unknown().nullish(),
							quantity: z.unknown().nullish(),
							created_at: z.unknown().nullish(),
							updated_at: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	memberships: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				team_id: z.number().nullable().nullish(),
				user_id: z.number().nullable().nullish(),
				user_first_name: z.string().nullable().nullish(),
				user_last_name: z.string().nullable().nullish(),
				user_profile_photo_id: z.string().nullable().nullish(),
				user_email: z.string().nullable().nullish(),
				added_by_id: z.number().nullable().nullish(),
				platform_agent_of_id: z.number().nullable().nullish(),
				role_ids: z.array(z.string()).nullable().nullish(),
				created_at: z.string().nullable().nullish(),
				updated_at: z.string().nullable().nullish(),
				user: z
					.looseObject({
						id: z.number().nullish(),
						public_id: z.string().nullable().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						time_zone: z.string().nullable().nullish(),
						locale: z.string().nullable().nullish(),
						created_at: z.string().nullable().nullish(),
						updated_at: z.string().nullable().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
export const user_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		email: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		time_zone: z.string().nullable().nullish(),
		locale: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const user_fetchOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	time_zone: z.string().nullable().nullish(),
	locale: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const user_fetchMyOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	time_zone: z.string().nullable().nullish(),
	locale: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	connected_workspace: z
		.looseObject({
			team_id: z.number().nullish(),
			team_name: z.string().nullish(),
			workspace_id: z.number().nullish(),
			workspace_name: z.string().nullish(),
			workspace_url: z.string().nullish(),
			workspace_currency: z.string().nullish(),
		})
		.nullable()
		.nullish(),
	platform_application: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			team_id: z.number().nullish(),
		})
		.nullable()
		.nullish(),
});
export const workspace_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		team_id: z.number().nullish(),
		name: z.string().nullish(),
		subdomain: z.string().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const workspace_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	team_id: z.number().nullish(),
	name: z.string().nullish(),
	subdomain: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const site_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	head_code: z.string().nullable().nullish(),
	footer_code: z.string().nullable().nullish(),
	homepage_id: z.string().nullable().nullish(),
	theme_id: z.string().nullable().nullish(),
	blog_theme_id: z.string().nullable().nullish(),
	store_theme_id: z.string().nullable().nullish(),
});
export const addressesCountry_listAddressesCountriesOutput = z.array(
	z.looseObject({
		iso2: z.string().nullish(),
		iso3: z.string().nullish(),
		name: z.string().nullish(),
		localized_name: z.string().nullish(),
		has_regions: z.boolean().nullish(),
	}),
);
export const addressesCountry_getAddressesCountriesOutput = z.looseObject({
	iso2: z.string().nullish(),
	iso3: z.string().nullish(),
	name: z.string().nullish(),
	localized_name: z.string().nullish(),
	has_regions: z.boolean().nullish(),
});
export const addressesRegion_listAddressesCountriesRegionsOutput = z.array(
	z.looseObject({
		code: z.string().nullable().nullish(),
		name: z.string().nullish(),
		localized_name: z.string().nullish(),
		country_code: z.string().nullish(),
	}),
);
export const appointmentsScheduledEvent_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		start_on: z.string().nullish(),
		end_on: z.string().nullable().nullish(),
		status: z.string().nullable().nullish(),
		max_invitees: z.number().nullable().nullish(),
		order_id: z.string().nullable().nullish(),
		comments: z.string().nullable().nullish(),
		tzid: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		event_type: z
			.looseObject({ name: z.string().nullable().nullish() })
			.nullable()
			.nullish(),
		primary_contact: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
	}),
);
export const blog_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		site_id: z.number().nullable().nullish(),
		name: z.string().nullish(),
		current_path: z.string().nullish(),
		url: z.string().nullish(),
		theme_id: z.number().nullable().nullish(),
		resolved_template_page_id: z.number().nullable().nullish(),
		resolved_post_template_page_id: z.number().nullable().nullish(),
		resolved_category_template_page_id: z.number().nullable().nullish(),
		style_id: z.number().nullable().nullish(),
		seo_image_id: z.number().nullable().nullish(),
		seo_title: z.string().nullable().nullish(),
		seo_description: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const blog_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	site_id: z.number().nullable().nullish(),
	name: z.string().nullish(),
	current_path: z.string().nullish(),
	url: z.string().nullish(),
	theme_id: z.number().nullable().nullish(),
	resolved_template_page_id: z.number().nullable().nullish(),
	resolved_post_template_page_id: z.number().nullable().nullish(),
	resolved_category_template_page_id: z.number().nullable().nullish(),
	style_id: z.number().nullable().nullish(),
	seo_image_id: z.number().nullable().nullish(),
	seo_title: z.string().nullable().nullish(),
	seo_description: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const blogsPost_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		blog_id: z.number().nullish(),
		title: z.string().nullish(),
		published_at: z.string().nullable().nullish(),
		current_path: z.string().nullish(),
		url: z.string().nullish(),
		visibility: z.string().nullish(),
		excerpt_content: z.string().nullable().nullish(),
		seo_title: z.string().nullable().nullish(),
		seo_description: z.string().nullable().nullish(),
		image_id: z.number().nullable().nullish(),
		image_url: z.string().nullable().nullish(),
		categories: z
			.array(z.looseObject({ name: z.string().nullish() }))
			.nullish(),
		tags: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
		authors: z
			.array(
				z.looseObject({
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email_address: z.string().nullish(),
				}),
			)
			.nullish(),
		markup: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const blogsPost_createBlogPostOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	blog_id: z.number().nullish(),
	title: z.string().nullish(),
	published_at: z.string().nullable().nullish(),
	current_path: z.string().nullish(),
	url: z.string().nullish(),
	visibility: z.string().nullish(),
	excerpt_content: z.string().nullable().nullish(),
	seo_title: z.string().nullable().nullish(),
	seo_description: z.string().nullable().nullish(),
	image_id: z.number().nullable().nullish(),
	image_url: z.string().nullable().nullish(),
	categories: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
	tags: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
	authors: z
		.array(
			z.looseObject({
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email_address: z.string().nullish(),
			}),
		)
		.nullish(),
	markup: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const blogsTag_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		blog_id: z.number().nullish(),
		name: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const blogsTag_createBlogTagOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	blog_id: z.number().nullish(),
	name: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const blogsCategory_listBlogsCategoriesOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		blog_id: z.number().nullish(),
		name: z.string().nullish(),
		current_path: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		url: z.string().nullable().nullish(),
	}),
);
export const blogsCategory_getBlogCategoryOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	blog_id: z.number().nullish(),
	name: z.string().nullish(),
	current_path: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	url: z.string().nullable().nullish(),
});
export const blogsAuthor_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		blog_id: z.number().nullish(),
		first_name: z.string().nullable().nullish(),
		last_name: z.string().nullable().nullish(),
		email_address: z.string().nullable().nullish(),
		image_id: z.number().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		full_name: z.string().nullable().nullish(),
		display_name: z.string().nullable().nullish(),
		image_url: z.string().nullable().nullish(),
	}),
);
export const blogsAuthor_getBlogAuthorOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	blog_id: z.number().nullish(),
	first_name: z.string().nullable().nullish(),
	last_name: z.string().nullable().nullish(),
	email_address: z.string().nullable().nullish(),
	image_id: z.number().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	full_name: z.string().nullable().nullish(),
	display_name: z.string().nullable().nullish(),
	image_url: z.string().nullable().nullish(),
});
export const contact_listOutput = z.array(
	z.looseObject({
		email_engagement: z
			.looseObject({
				last_email_sent_at: z.string().nullable().nullish(),
				last_email_opened_at: z.string().nullable().nullish(),
				last_email_clicked_at: z.string().nullable().nullish(),
			})
			.nullish(),
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		default_shipping_address_id: z.number().nullable().nullish(),
		anonymous: z.number().nullable().nullish(),
		email_address: z.string().nullable().nullish(),
		first_name: z.string().nullable().nullish(),
		last_name: z.string().nullable().nullish(),
		phone_number: z.string().nullable().nullish(),
		time_zone: z.string().nullable().nullish(),
		uuid: z.string().nullish(),
		unsubscribed_at: z.string().nullable().nullish(),
		last_notification_email_sent_at: z.string().nullable().nullish(),
		email_suppression_reason: z.string().nullable().nullish(),
		is_active: z.boolean().nullable().nullish(),
		deleted_at: z.string().nullable().nullish(),
		fb_url: z.string().nullable().nullish(),
		twitter_url: z.string().nullable().nullish(),
		instagram_url: z.string().nullable().nullish(),
		linkedin_url: z.string().nullable().nullish(),
		website_url: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		tags: z
			.array(
				z.looseObject({
					id: z.unknown().nullish(),
					public_id: z.unknown().nullish(),
					name: z.unknown().nullish(),
					color: z.unknown().nullish(),
					applied_at: z.unknown().nullish(),
				}),
			)
			.nullable()
			.nullish(),
		custom_attributes: z.record(z.string(), z.string()).nullish(),
		visits: z
			.looseObject({
				first_visit: z.unknown().nullish(),
				last_visit: z.unknown().nullish(),
				last_visit_with_utm: z.unknown().nullish(),
			})
			.nullish(),
	}),
);
export const contact_createOutput = z.looseObject({
	email_engagement: z
		.looseObject({
			last_email_sent_at: z.string().nullable().nullish(),
			last_email_opened_at: z.string().nullable().nullish(),
			last_email_clicked_at: z.string().nullable().nullish(),
		})
		.nullish(),
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	default_shipping_address_id: z.number().nullable().nullish(),
	anonymous: z.number().nullable().nullish(),
	email_address: z.string().nullable().nullish(),
	first_name: z.string().nullable().nullish(),
	last_name: z.string().nullable().nullish(),
	phone_number: z.string().nullable().nullish(),
	time_zone: z.string().nullable().nullish(),
	uuid: z.string().nullish(),
	unsubscribed_at: z.string().nullable().nullish(),
	last_notification_email_sent_at: z.string().nullable().nullish(),
	email_suppression_reason: z.string().nullable().nullish(),
	is_active: z.boolean().nullable().nullish(),
	deleted_at: z.string().nullable().nullish(),
	fb_url: z.string().nullable().nullish(),
	twitter_url: z.string().nullable().nullish(),
	instagram_url: z.string().nullable().nullish(),
	linkedin_url: z.string().nullable().nullish(),
	website_url: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	tags: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
				color: z.string().nullish(),
				applied_at: z.string().nullable().nullish(),
			}),
		)
		.nullable()
		.nullish(),
	custom_attributes: z.record(z.string(), z.string()).nullish(),
	visits: z
		.looseObject({
			first_visit: z.unknown().nullish(),
			last_visit: z.unknown().nullish(),
			last_visit_with_utm: z.unknown().nullish(),
		})
		.nullish(),
});
export const workspace_getWorkspaceStatsOutput = z.looseObject({
	resource: z.string().nullish(),
	workspace_id: z.number().nullish(),
	stats: z
		.looseObject({
			count: z.number().nullish(),
			count_capped_at: z.number().nullish(),
			count_by: z
				.looseObject({
					property: z.string().nullish(),
					values: z.record(z.string(), z.number()).nullish(),
					capped: z.boolean().nullish(),
				})
				.nullish(),
			created_at_range: z
				.looseObject({
					min: z.string().nullable().nullish(),
					max: z.string().nullable().nullish(),
				})
				.nullish(),
			sum: z
				.looseObject({
					property: z.string().nullish(),
					value: z.string().nullable().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	unavailable: z.array(z.string()).nullish(),
	unavailable_reason: z.string().nullish(),
});
export const workspacesAttributeValue_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		key: z.string().nullish(),
		label: z.string().nullish(),
		field_type: z.string().nullable().nullish(),
		allow_multiple: z.boolean().nullable().nullish(),
		value: z.string().nullable().nullish(),
		entry: z.string().nullable().nullish(),
		fields_option_id: z.number().nullable().nullish(),
		fields_option_ids: z.array(z.number()).nullish(),
		selected_options: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					label: z.string().nullish(),
				}),
			)
			.nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const workspacesAttributeValue_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	key: z.string().nullish(),
	label: z.string().nullish(),
	field_type: z.string().nullable().nullish(),
	allow_multiple: z.boolean().nullable().nullish(),
	value: z.string().nullable().nullish(),
	entry: z.string().nullable().nullish(),
	fields_option_id: z.number().nullable().nullish(),
	fields_option_ids: z.array(z.number()).nullish(),
	selected_options: z
		.array(
			z.looseObject({ id: z.number().nullish(), label: z.string().nullish() }),
		)
		.nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const contactsFilter_generateContactFilterOutput = z.looseObject({
	id: z.number().nullable().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullable().nullish(),
	name: z.string().nullable().nullish(),
	results: z
		.looseObject({
			fields: z.array(z.string()).nullish(),
			rows: z.array(z.array(z.unknown())).nullish(),
			count: z.number().nullish(),
			count_capped_at: z.number().nullish(),
			count_unavailable_reason: z.string().nullish(),
			truncated: z.boolean().nullish(),
			stop_reason: z.string().nullish(),
			bytes: z.number().nullish(),
			bytes_per_record: z.number().nullish(),
			max_bytes: z.number().nullish(),
			suggested_max_bytes: z.number().nullish(),
			next_after: z.string().nullish(),
			guidance: z.string().nullish(),
		})
		.nullish(),
	stable_id: z.string().nullish(),
	filter: z
		.looseObject({
			conjunction: z.string().nullish(),
			criteria: z
				.array(
					z.looseObject({
						attribute: z.string().nullish(),
						clause: z.string().nullish(),
						value: z.unknown().nullish(),
						date_refinement: z
							.looseObject({
								clause: z.unknown().nullish(),
								value: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const contactsFilter_getContactFilterOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullable().nullish(),
	stable_id: z.string().nullish(),
	filter: z
		.looseObject({
			conjunction: z.string().nullish(),
			criteria: z
				.array(
					z.looseObject({
						attribute: z.string().nullish(),
						clause: z.string().nullish(),
						value: z.unknown().nullish(),
						date_refinement: z
							.looseObject({
								clause: z.unknown().nullish(),
								value: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	results: z
		.looseObject({
			fields: z.array(z.string()).nullish(),
			rows: z.array(z.array(z.unknown())).nullish(),
			count: z.number().nullish(),
			count_capped_at: z.number().nullish(),
			count_unavailable_reason: z.string().nullish(),
			truncated: z.boolean().nullish(),
			stop_reason: z.string().nullish(),
			bytes: z.number().nullish(),
			bytes_per_record: z.number().nullish(),
			max_bytes: z.number().nullish(),
			suggested_max_bytes: z.number().nullish(),
			next_after: z.string().nullish(),
			guidance: z.string().nullish(),
		})
		.nullish(),
});
export const contactsAppliedTag_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		contact_id: z.number().nullish(),
		tag_id: z.number().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		tag: z
			.looseObject({
				public_id: z.string().nullable().nullish(),
				name: z.string().nullish(),
				color: z.string().nullish(),
			})
			.nullish(),
		contact: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
			})
			.nullish(),
	}),
);
export const contactsAppliedTag_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	contact_id: z.number().nullish(),
	tag_id: z.number().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	tag: z
		.looseObject({
			public_id: z.string().nullable().nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
		})
		.nullish(),
	contact: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			email_address: z.string().nullable().nullish(),
			first_name: z.string().nullable().nullish(),
			last_name: z.string().nullable().nullish(),
			phone_number: z.string().nullable().nullish(),
		})
		.nullish(),
});
export const contactsEvent_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		contact_id: z.number().nullish(),
		type_key: z.string().nullable().nullish(),
		type_label: z.string().nullable().nullish(),
		occurred_at: z.string().nullish(),
		actor_id: z.number().nullable().nullish(),
		data: z.unknown().nullish(),
		created_at: z.string().nullish(),
		order_id: z.number().nullable().nullish(),
		orders_transaction_id: z.number().nullable().nullish(),
		product_id: z.number().nullable().nullish(),
		workflow_id: z.number().nullable().nullish(),
		workflows_step_id: z.number().nullable().nullish(),
		broadcast_id: z.number().nullable().nullish(),
		course_id: z.number().nullable().nullish(),
		courses_section_id: z.number().nullable().nullish(),
		courses_lesson_id: z.number().nullable().nullish(),
		page_id: z.number().nullable().nullish(),
		visit_id: z.number().nullable().nullish(),
		contacts_tag_id: z.number().nullable().nullish(),
		sales_opportunity_id: z.number().nullable().nullish(),
		calendar_event_id: z.number().nullable().nullish(),
		url_redirect_id: z.number().nullable().nullish(),
	}),
);
export const contactsEvent_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	contact_id: z.number().nullish(),
	type_key: z.string().nullable().nullish(),
	type_label: z.string().nullable().nullish(),
	occurred_at: z.string().nullish(),
	actor_id: z.number().nullable().nullish(),
	data: z.unknown().nullish(),
	created_at: z.string().nullish(),
	order_id: z.number().nullable().nullish(),
	orders_transaction_id: z.number().nullable().nullish(),
	product_id: z.number().nullable().nullish(),
	workflow_id: z.number().nullable().nullish(),
	workflows_step_id: z.number().nullable().nullish(),
	broadcast_id: z.number().nullable().nullish(),
	course_id: z.number().nullable().nullish(),
	courses_section_id: z.number().nullable().nullish(),
	courses_lesson_id: z.number().nullable().nullish(),
	page_id: z.number().nullable().nullish(),
	visit_id: z.number().nullable().nullish(),
	contacts_tag_id: z.number().nullable().nullish(),
	sales_opportunity_id: z.number().nullable().nullish(),
	calendar_event_id: z.number().nullable().nullish(),
	url_redirect_id: z.number().nullable().nullish(),
});
export const contactsEventsNote_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		contact_id: z.number().nullish(),
		content: z.string().nullable().nullish(),
		created_by_id: z.number().nullable().nullish(),
		occurred_at: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const contactsEventsNote_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	contact_id: z.number().nullish(),
	content: z.string().nullable().nullish(),
	created_by_id: z.number().nullable().nullish(),
	occurred_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const contactsUnsubscribedTopic_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		contact_id: z.number().nullish(),
		topic: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const contactsUnsubscribedTopic_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	contact_id: z.number().nullish(),
	topic: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const contactsSubscriptionChange_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		contact_id: z.number().nullish(),
		added_topic_ids: z.array(z.number()).nullish(),
		removed_topic_ids: z.array(z.number()).nullish(),
		source_type: z.string().nullish(),
		source_id: z.number().nullish(),
		automated: z.boolean().nullish(),
		created_at: z.string().nullish(),
	}),
);
export const contactsSubscriptionChange_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	contact_id: z.number().nullish(),
	added_topic_ids: z.array(z.number()).nullish(),
	removed_topic_ids: z.array(z.number()).nullish(),
	source_type: z.string().nullish(),
	source_id: z.number().nullish(),
	automated: z.boolean().nullish(),
	created_at: z.string().nullish(),
});
export const contactsTag_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		color: z.string().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const contactsTag_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const contactsTagAction_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		tag_ids: z.array(z.number()).nullish(),
		action_type: z.string().nullish(),
		filter_id: z.number().nullable().nullish(),
		target_all: z.boolean().nullable().nullish(),
		target_ids: z.array(z.number()).nullable().nullish(),
		target_count: z.number().nullable().nullish(),
		performed_count: z.number().nullable().nullish(),
		created_by_id: z.number().nullable().nullish(),
		approved_by_id: z.number().nullable().nullish(),
		scheduled_for: z.string().nullable().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const contactsTagAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	tag_ids: z.array(z.number()).nullish(),
	action_type: z.string().nullish(),
	filter_id: z.number().nullable().nullish(),
	target_all: z.boolean().nullable().nullish(),
	target_ids: z.array(z.number()).nullable().nullish(),
	target_count: z.number().nullable().nullish(),
	performed_count: z.number().nullable().nullish(),
	created_by_id: z.number().nullable().nullish(),
	approved_by_id: z.number().nullable().nullish(),
	scheduled_for: z.string().nullable().nullish(),
	started_at: z.string().nullable().nullish(),
	completed_at: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const contactsEnrollAction_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		course_ids: z.array(z.number()).nullable().nullish(),
		section_ids: z.array(z.number()).nullable().nullish(),
		filter_id: z.number().nullable().nullish(),
		target_all: z.boolean().nullable().nullish(),
		target_ids: z.array(z.number()).nullable().nullish(),
		target_count: z.number().nullable().nullish(),
		performed_count: z.number().nullable().nullish(),
		created_by_id: z.number().nullable().nullish(),
		scheduled_for: z.string().nullable().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const contactsEnrollAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	course_ids: z.array(z.number()).nullable().nullish(),
	section_ids: z.array(z.number()).nullable().nullish(),
	filter_id: z.number().nullable().nullish(),
	target_all: z.boolean().nullable().nullish(),
	target_ids: z.array(z.number()).nullable().nullish(),
	target_count: z.number().nullable().nullish(),
	performed_count: z.number().nullable().nullish(),
	created_by_id: z.number().nullable().nullish(),
	scheduled_for: z.string().nullable().nullish(),
	started_at: z.string().nullable().nullish(),
	completed_at: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const contactsRunWorkflowAction_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		workflow_id: z.number().nullish(),
		force_run: z.boolean().nullable().nullish(),
		filter_id: z.number().nullable().nullish(),
		target_all: z.boolean().nullable().nullish(),
		target_ids: z.array(z.number()).nullable().nullish(),
		target_count: z.number().nullable().nullish(),
		performed_count: z.number().nullable().nullish(),
		created_by_id: z.number().nullable().nullish(),
		approved_by_id: z.number().nullable().nullish(),
		scheduled_for: z.string().nullable().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const contactsRunWorkflowAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	workflow_id: z.number().nullish(),
	force_run: z.boolean().nullable().nullish(),
	filter_id: z.number().nullable().nullish(),
	target_all: z.boolean().nullable().nullish(),
	target_ids: z.array(z.number()).nullable().nullish(),
	target_count: z.number().nullable().nullish(),
	performed_count: z.number().nullable().nullish(),
	created_by_id: z.number().nullable().nullish(),
	approved_by_id: z.number().nullable().nullish(),
	scheduled_for: z.string().nullable().nullish(),
	started_at: z.string().nullable().nullish(),
	completed_at: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const contactsUnsubscribeAction_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		filter_id: z.number().nullable().nullish(),
		target_all: z.boolean().nullable().nullish(),
		target_ids: z.array(z.number()).nullable().nullish(),
		target_count: z.number().nullable().nullish(),
		performed_count: z.number().nullable().nullish(),
		created_by_id: z.number().nullable().nullish(),
		approved_by_id: z.number().nullable().nullish(),
		scheduled_for: z.string().nullable().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const contactsUnsubscribeAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	filter_id: z.number().nullable().nullish(),
	target_all: z.boolean().nullable().nullish(),
	target_ids: z.array(z.number()).nullable().nullish(),
	target_count: z.number().nullable().nullish(),
	performed_count: z.number().nullable().nullish(),
	created_by_id: z.number().nullable().nullish(),
	approved_by_id: z.number().nullable().nullish(),
	scheduled_for: z.string().nullable().nullish(),
	started_at: z.string().nullable().nullish(),
	completed_at: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const contactsExportAction_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		fields: z.array(z.string()).nullable().nullish(),
		file_url: z.string().nullable().nullish(),
		filter_id: z.number().nullable().nullish(),
		target_all: z.boolean().nullable().nullish(),
		target_ids: z.array(z.number()).nullable().nullish(),
		target_count: z.number().nullable().nullish(),
		performed_count: z.number().nullable().nullish(),
		created_by_id: z.number().nullable().nullish(),
		approved_by_id: z.number().nullable().nullish(),
		scheduled_for: z.string().nullable().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const contactsExportAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	fields: z.array(z.string()).nullable().nullish(),
	file_url: z.string().nullable().nullish(),
	filter_id: z.number().nullable().nullish(),
	target_all: z.boolean().nullable().nullish(),
	target_ids: z.array(z.number()).nullable().nullish(),
	target_count: z.number().nullable().nullish(),
	performed_count: z.number().nullable().nullish(),
	created_by_id: z.number().nullable().nullish(),
	approved_by_id: z.number().nullable().nullish(),
	scheduled_for: z.string().nullable().nullish(),
	started_at: z.string().nullable().nullish(),
	completed_at: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const community_listCommunitiesOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		site_id: z.number().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullable().nullish(),
		status: z.string().nullable().nullish(),
		private: z.boolean().nullish(),
		current_path: z.string().nullable().nullish(),
		logo_image_id: z.number().nullable().nullish(),
		social_image_id: z.number().nullable().nullish(),
		seo_title: z.string().nullable().nullish(),
		seo_description: z.string().nullable().nullish(),
		seo_indexable: z.boolean().nullish(),
		white_label: z.boolean().nullish(),
		allow_public_signup: z.boolean().nullish(),
		upgrade_url: z.string().nullable().nullish(),
		send_membership_email: z.boolean().nullable().nullish(),
		send_digest_email: z.boolean().nullish(),
		require_post_approvals: z.boolean().nullable().nullish(),
		require_comment_approvals: z.boolean().nullable().nullish(),
		anyone_can_invite: z.boolean().nullish(),
		invite_only: z.boolean().nullish(),
		enable_block_list: z.boolean().nullish(),
		notifications: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const community_createCommunitiesOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	site_id: z.number().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullable().nullish(),
	status: z.string().nullable().nullish(),
	private: z.boolean().nullish(),
	current_path: z.string().nullable().nullish(),
	logo_image_id: z.number().nullable().nullish(),
	social_image_id: z.number().nullable().nullish(),
	seo_title: z.string().nullable().nullish(),
	seo_description: z.string().nullable().nullish(),
	seo_indexable: z.boolean().nullish(),
	white_label: z.boolean().nullish(),
	allow_public_signup: z.boolean().nullish(),
	upgrade_url: z.string().nullable().nullish(),
	send_membership_email: z.boolean().nullable().nullish(),
	send_digest_email: z.boolean().nullish(),
	require_post_approvals: z.boolean().nullable().nullish(),
	require_comment_approvals: z.boolean().nullable().nullish(),
	anyone_can_invite: z.boolean().nullish(),
	invite_only: z.boolean().nullish(),
	enable_block_list: z.boolean().nullish(),
	notifications: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const communitiesSpaceGroup_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		community_id: z.number().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullable().nullish(),
		description: z.string().nullable().nullish(),
		access: z.string().nullish(),
		group_type: z.string().nullish(),
		current_path: z.string().nullable().nullish(),
		emoji: z.string().nullable().nullish(),
		card_image_id: z.number().nullable().nullish(),
		auto_add_to_spaces: z.boolean().nullish(),
		approval_terms: z.string().nullable().nullish(),
		require_post_approvals: z.boolean().nullable().nullish(),
		require_post_approvals_override: z.boolean().nullable().nullish(),
		require_comment_approvals: z.boolean().nullable().nullish(),
		require_comment_approvals_override: z.boolean().nullable().nullish(),
		is_hidden: z.boolean().nullish(),
		is_hidden_from_non_members: z.boolean().nullish(),
		always_on: z.boolean().nullable().nullish(),
		upgrade_url: z.string().nullable().nullish(),
		sort_order: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const communitiesSpaceGroup_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	community_id: z.number().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
	access: z.string().nullish(),
	group_type: z.string().nullish(),
	current_path: z.string().nullable().nullish(),
	emoji: z.string().nullable().nullish(),
	card_image_id: z.number().nullable().nullish(),
	auto_add_to_spaces: z.boolean().nullish(),
	approval_terms: z.string().nullable().nullish(),
	require_post_approvals: z.boolean().nullable().nullish(),
	require_post_approvals_override: z.boolean().nullable().nullish(),
	require_comment_approvals: z.boolean().nullable().nullish(),
	require_comment_approvals_override: z.boolean().nullable().nullish(),
	is_hidden: z.boolean().nullish(),
	is_hidden_from_non_members: z.boolean().nullish(),
	always_on: z.boolean().nullable().nullish(),
	upgrade_url: z.string().nullable().nullish(),
	sort_order: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const communitiesSpace_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		space_group_id: z.number().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullable().nullish(),
		access: z.string().nullish(),
		current_path: z.string().nullable().nullish(),
		emoji: z.string().nullable().nullish(),
		card_image_id: z.number().nullable().nullish(),
		social_image_id: z.number().nullable().nullish(),
		members_can_post: z.boolean().nullish(),
		members_can_invite: z.boolean().nullable().nullish(),
		allow_post_titles: z.boolean().nullable().nullish(),
		allow_cover_images: z.boolean().nullable().nullish(),
		hide_from_featured: z.boolean().nullable().nullish(),
		layout_style: z.string().nullable().nullish(),
		default_tab: z.string().nullable().nullish(),
		default_post_sort: z.string().nullable().nullish(),
		default_comment_sort: z.string().nullable().nullish(),
		default_member_sort: z.string().nullable().nullish(),
		pinned_posts_label: z.string().nullable().nullish(),
		seo_title: z.string().nullable().nullish(),
		seo_description: z.string().nullable().nullish(),
		sort_order: z.number().nullable().nullish(),
		always_on: z.boolean().nullable().nullish(),
		upgrade_url: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const communitiesSpace_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	space_group_id: z.number().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullable().nullish(),
	access: z.string().nullish(),
	current_path: z.string().nullable().nullish(),
	emoji: z.string().nullable().nullish(),
	card_image_id: z.number().nullable().nullish(),
	social_image_id: z.number().nullable().nullish(),
	members_can_post: z.boolean().nullish(),
	members_can_invite: z.boolean().nullable().nullish(),
	allow_post_titles: z.boolean().nullable().nullish(),
	allow_cover_images: z.boolean().nullable().nullish(),
	hide_from_featured: z.boolean().nullable().nullish(),
	layout_style: z.string().nullable().nullish(),
	default_tab: z.string().nullable().nullish(),
	default_post_sort: z.string().nullable().nullish(),
	default_comment_sort: z.string().nullable().nullish(),
	default_member_sort: z.string().nullable().nullish(),
	pinned_posts_label: z.string().nullable().nullish(),
	seo_title: z.string().nullable().nullish(),
	seo_description: z.string().nullable().nullish(),
	sort_order: z.number().nullable().nullish(),
	always_on: z.boolean().nullable().nullish(),
	upgrade_url: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const communitiesSpacesPost_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		contact_id: z.number().nullable().nullish(),
		title: z.string().nullable().nullish(),
		body: z.string().nullable().nullish(),
		url: z.string().nullable().nullish(),
		contact: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
		group: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				name: z.string().nullable().nullish(),
			})
			.nullish(),
		topic: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				name: z.string().nullable().nullish(),
			})
			.nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const communitiesSpacesPost_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	contact_id: z.number().nullable().nullish(),
	title: z.string().nullable().nullish(),
	body: z.string().nullable().nullish(),
	url: z.string().nullable().nullish(),
	contact: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			email_address: z.string().nullable().nullish(),
			first_name: z.string().nullable().nullish(),
			last_name: z.string().nullable().nullish(),
			phone_number: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	group: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullish(),
	topic: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const communitiesSpacesPostComment_listCommunitiesSpacesPostsCommentsOutput =
	z.array(
		z.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			contact_id: z.number().nullable().nullish(),
			body: z.string().nullable().nullish(),
			url: z.string().nullable().nullish(),
			contact: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					email_address: z.string().nullable().nullish(),
					first_name: z.string().nullable().nullish(),
					last_name: z.string().nullable().nullish(),
					phone_number: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			group: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					name: z.string().nullable().nullish(),
				})
				.nullish(),
			post: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					title: z.string().nullable().nullish(),
					url: z.string().nullable().nullish(),
				})
				.nullish(),
			created_at: z.string().nullable().nullish(),
			updated_at: z.string().nullable().nullish(),
		}),
	);
export const communitiesSpacesPostComment_createCommunitiesSpacesPostsCommentsOutput =
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		contact_id: z.number().nullable().nullish(),
		body: z.string().nullable().nullish(),
		url: z.string().nullable().nullish(),
		contact: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
		group: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				name: z.string().nullable().nullish(),
			})
			.nullish(),
		post: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				title: z.string().nullable().nullish(),
				url: z.string().nullable().nullish(),
			})
			.nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	});
export const communitiesSpacesPostLike_listCommunitiesSpacesPostsLikesOutput =
	z.array(
		z.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			post_id: z.number().nullish(),
			contact: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					email_address: z.string().nullable().nullish(),
					first_name: z.string().nullable().nullish(),
					last_name: z.string().nullable().nullish(),
					phone_number: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			created_at: z.string().nullable().nullish(),
			updated_at: z.string().nullable().nullish(),
		}),
	);
export const communitiesSpacesPostLike_createCommunitiesSpacesPostsLikesOutput =
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		post_id: z.number().nullish(),
		contact: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	});
export const communitiesSpacesPostCommentLike_listCommunitiesSpacesPostsCommentsLikesOutput =
	z.array(
		z.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			comment_id: z.number().nullish(),
			contact: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					email_address: z.string().nullable().nullish(),
					first_name: z.string().nullable().nullish(),
					last_name: z.string().nullable().nullish(),
					phone_number: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			created_at: z.string().nullable().nullish(),
			updated_at: z.string().nullable().nullish(),
		}),
	);
export const communitiesSpacesPostCommentLike_createCommunitiesSpacesPostsCommentsLikesOutput =
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		comment_id: z.number().nullish(),
		contact: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	});
export const communitiesSpacesPostVideoEmbed_listCommunitiesSpacesPostsVideoEmbedsOutput =
	z.array(
		z.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			post_id: z.number().nullish(),
			provider: z.string().nullable().nullish(),
			url: z.string().nullable().nullish(),
			data: z.looseObject({}).nullable().nullish(),
			workspace_id: z.number().nullable().nullish(),
			created_at: z.string().nullable().nullish(),
			updated_at: z.string().nullable().nullish(),
		}),
	);
export const communitiesSpacesPostVideoEmbed_createCommunitiesSpacesPostsVideoEmbedsOutput =
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		post_id: z.number().nullish(),
		provider: z.string().nullable().nullish(),
		url: z.string().nullable().nullish(),
		data: z.looseObject({}).nullable().nullish(),
		workspace_id: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	});
export const communitiesMembership_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		community_id: z.number().nullish(),
		moderator: z.boolean().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		contact: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
	}),
);
export const communitiesMembership_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	community_id: z.number().nullish(),
	moderator: z.boolean().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	contact: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			email_address: z.string().nullable().nullish(),
			first_name: z.string().nullable().nullish(),
			last_name: z.string().nullable().nullish(),
			phone_number: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
});
export const communitiesBan_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		community_id: z.number().nullish(),
		bannable_type: z.string().nullish(),
		bannable_id: z.number().nullish(),
		banned_by_id: z.number().nullish(),
		reason: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		contact: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
	}),
);
export const communitiesBan_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	community_id: z.number().nullish(),
	bannable_type: z.string().nullish(),
	bannable_id: z.number().nullish(),
	banned_by_id: z.number().nullish(),
	reason: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	contact: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			email_address: z.string().nullable().nullish(),
			first_name: z.string().nullable().nullish(),
			last_name: z.string().nullable().nullish(),
			phone_number: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
});
export const communitiesMembershipsBanAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	community_id: z.number().nullish(),
	target_all: z.boolean().nullish(),
	target_ids: z.array(z.number()).nullish(),
	failed_ids: z.array(z.number()).nullish(),
	target_count: z.number().nullable().nullish(),
	performed_count: z.number().nullable().nullish(),
	started_at: z.string().nullable().nullish(),
	completed_at: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	status: z.string().nullish(),
	reason: z.string().nullable().nullish(),
});
export const communitiesMembershipsAddToGroupAction_createOutput =
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		community_id: z.number().nullish(),
		target_all: z.boolean().nullish(),
		target_ids: z.array(z.number()).nullish(),
		failed_ids: z.array(z.number()).nullish(),
		target_count: z.number().nullable().nullish(),
		performed_count: z.number().nullable().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		status: z.string().nullish(),
		space_ids: z.array(z.number()).nullish(),
	});
export const communitiesMembershipsExportAction_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		community_id: z.number().nullish(),
		target_all: z.boolean().nullish(),
		target_ids: z.array(z.number()).nullish(),
		failed_ids: z.array(z.number()).nullish(),
		target_count: z.number().nullable().nullish(),
		performed_count: z.number().nullable().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		status: z.string().nullish(),
		fields: z.array(z.string()).nullish(),
	}),
);
export const communitiesMembershipsExportAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	community_id: z.number().nullish(),
	target_all: z.boolean().nullish(),
	target_ids: z.array(z.number()).nullish(),
	failed_ids: z.array(z.number()).nullish(),
	target_count: z.number().nullable().nullish(),
	performed_count: z.number().nullable().nullish(),
	started_at: z.string().nullable().nullish(),
	completed_at: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	status: z.string().nullish(),
	fields: z.array(z.string()).nullish(),
});
export const communitiesBansUnbanAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	community_id: z.number().nullish(),
	target_all: z.boolean().nullish(),
	target_ids: z.array(z.number()).nullish(),
	failed_ids: z.array(z.number()).nullish(),
	target_count: z.number().nullable().nullish(),
	performed_count: z.number().nullable().nullish(),
	started_at: z.string().nullable().nullish(),
	completed_at: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	status: z.string().nullish(),
});
export const course_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		title: z.string().nullish(),
		published_at: z.string().nullable().nullish(),
		root_section_id: z.string().nullable().nullish(),
		description: z.string().nullish(),
		current_path: z.string().nullable().nullish(),
		sharing_fingerprint: z.string().nullable().nullish(),
		show_in_community: z.boolean().nullable().nullish(),
		show_to_non_members: z.boolean().nullable().nullish(),
		upgrade_url: z.string().nullable().nullish(),
		redirect_to_full_course: z.boolean().nullable().nullish(),
		unauthorized_redirect_url: z.string().nullable().nullish(),
		comments_enabled: z.boolean().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		image_url: z.string().nullable().nullish(),
		image: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullable().nullish(),
				url: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
	}),
);
export const course_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	title: z.string().nullish(),
	published_at: z.string().nullable().nullish(),
	root_section_id: z.string().nullable().nullish(),
	description: z.string().nullish(),
	current_path: z.string().nullable().nullish(),
	sharing_fingerprint: z.string().nullable().nullish(),
	show_in_community: z.boolean().nullable().nullish(),
	show_to_non_members: z.boolean().nullable().nullish(),
	upgrade_url: z.string().nullable().nullish(),
	redirect_to_full_course: z.boolean().nullable().nullish(),
	unauthorized_redirect_url: z.string().nullable().nullish(),
	comments_enabled: z.boolean().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	image_url: z.string().nullable().nullish(),
	image: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullable().nullish(),
			url: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
});
export const coursesEnrollment_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		contact_id: z.number().nullish(),
		course_id: z.number().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		suspended: z.boolean().nullable().nullish(),
		suspension_reason: z.string().nullable().nullish(),
		current_path: z.string().nullable().nullish(),
		origination_source_type: z.string().nullable().nullish(),
		origination_source_id: z.number().nullish(),
		contact: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
			})
			.nullish(),
	}),
);
export const coursesEnrollment_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	contact_id: z.number().nullish(),
	course_id: z.number().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	suspended: z.boolean().nullable().nullish(),
	suspension_reason: z.string().nullable().nullish(),
	current_path: z.string().nullable().nullish(),
	origination_source_type: z.string().nullable().nullish(),
	origination_source_id: z.number().nullish(),
	contact: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			email_address: z.string().nullable().nullish(),
			first_name: z.string().nullable().nullish(),
			last_name: z.string().nullable().nullish(),
			phone_number: z.string().nullable().nullish(),
		})
		.nullish(),
});
export const coursesSection_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		course_id: z.number().nullish(),
		title: z.string().nullish(),
		published_at: z.string().nullable().nullish(),
		description: z.string().nullable().nullish(),
		days_till_drip_access: z.number().nullable().nullish(),
		blocker_section_id: z.number().nullable().nullish(),
		blocker_lesson_id: z.number().nullable().nullish(),
		current_path: z.string().nullable().nullish(),
		is_hidden_from_non_members: z.boolean().nullable().nullish(),
		upgrade_url: z.string().nullable().nullish(),
		parent_id: z.string().nullable().nullish(),
		sort_order: z.number().nullable().nullish(),
		image: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullable().nullish(),
				url: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const coursesSection_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	course_id: z.number().nullish(),
	title: z.string().nullish(),
	published_at: z.string().nullable().nullish(),
	description: z.string().nullable().nullish(),
	days_till_drip_access: z.number().nullable().nullish(),
	blocker_section_id: z.number().nullable().nullish(),
	blocker_lesson_id: z.number().nullable().nullish(),
	current_path: z.string().nullable().nullish(),
	is_hidden_from_non_members: z.boolean().nullable().nullish(),
	upgrade_url: z.string().nullable().nullish(),
	parent_id: z.string().nullable().nullish(),
	sort_order: z.number().nullable().nullish(),
	image: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullable().nullish(),
			url: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const coursesLesson_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		title: z.string().nullish(),
		body: z.string().nullable().nullish(),
		section_id: z.number().nullable().nullish(),
		published_at: z.string().nullable().nullish(),
		current_path: z.string().nullable().nullish(),
		sort_order: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		image: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullable().nullish(),
				url: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
		video: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullable().nullish(),
				url: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
	}),
);
export const coursesLesson_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	title: z.string().nullish(),
	body: z.string().nullable().nullish(),
	section_id: z.number().nullable().nullish(),
	published_at: z.string().nullable().nullish(),
	current_path: z.string().nullable().nullish(),
	sort_order: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	image: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullable().nullish(),
			url: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	video: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullable().nullish(),
			url: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
});
export const coursesLessonCompletion_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		enrollment_id: z.number().nullish(),
		lesson_id: z.number().nullish(),
		completed_at: z.string().nullish(),
	}),
);
export const coursesLessonCompletion_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	enrollment_id: z.number().nullish(),
	lesson_id: z.number().nullish(),
	completed_at: z.string().nullish(),
});
export const coursesSectionsPublishAction_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		course_id: z.number().nullish(),
		target_all: z.boolean().nullable().nullish(),
		target_ids: z.array(z.number()).nullable().nullish(),
		auto_enroll: z.boolean().nullable().nullish(),
		send_email: z.boolean().nullable().nullish(),
		offer_new_section_via_all_access_products: z.boolean().nullable().nullish(),
		target_count: z.number().nullable().nullish(),
		performed_count: z.number().nullable().nullish(),
		published_lessons_count: z.number().nullable().nullish(),
		status: z.string().nullish(),
		scheduled_for: z.string().nullable().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
		created_by_id: z.number().nullable().nullish(),
		approved_by_id: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const coursesSectionsPublishAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	course_id: z.number().nullish(),
	target_all: z.boolean().nullable().nullish(),
	target_ids: z.array(z.number()).nullable().nullish(),
	auto_enroll: z.boolean().nullable().nullish(),
	send_email: z.boolean().nullable().nullish(),
	offer_new_section_via_all_access_products: z.boolean().nullable().nullish(),
	target_count: z.number().nullable().nullish(),
	performed_count: z.number().nullable().nullish(),
	published_lessons_count: z.number().nullable().nullish(),
	status: z.string().nullish(),
	scheduled_for: z.string().nullable().nullish(),
	started_at: z.string().nullable().nullish(),
	completed_at: z.string().nullable().nullish(),
	created_by_id: z.number().nullable().nullish(),
	approved_by_id: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const discount_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		code: z.string().nullish(),
		discount_type: z.string().nullish(),
		discount_method: z.string().nullish(),
		amount: z.string().nullable().nullish(),
		percent: z.string().nullable().nullish(),
		currency: z.string().nullish(),
		applies_to: z.string().nullish(),
		apply_from: z.string().nullish(),
		apply_until: z.string().nullable().nullish(),
		limit_1_per_customer: z.boolean().nullish(),
		require_minimum_spend: z.boolean().nullish(),
		require_minimum_spend_amount: z.number().nullable().nullish(),
		discounts_per_redemption: z.number().nullable().nullish(),
		redemptions_count: z.number().nullish(),
		product_ids: z.array(z.number()).nullish(),
		variant_ids: z.array(z.number()).nullish(),
		products_collection_ids: z.array(z.number()).nullish(),
		active: z.boolean().nullish(),
		expired: z.boolean().nullish(),
		scheduled: z.boolean().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const discount_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	code: z.string().nullish(),
	discount_type: z.string().nullish(),
	discount_method: z.string().nullish(),
	amount: z.string().nullable().nullish(),
	percent: z.string().nullable().nullish(),
	currency: z.string().nullish(),
	applies_to: z.string().nullish(),
	apply_from: z.string().nullish(),
	apply_until: z.string().nullable().nullish(),
	limit_1_per_customer: z.boolean().nullish(),
	require_minimum_spend: z.boolean().nullish(),
	require_minimum_spend_amount: z.number().nullable().nullish(),
	discounts_per_redemption: z.number().nullable().nullish(),
	redemptions_count: z.number().nullish(),
	product_ids: z.array(z.number()).nullish(),
	variant_ids: z.array(z.number()).nullish(),
	products_collection_ids: z.array(z.number()).nullish(),
	active: z.boolean().nullish(),
	expired: z.boolean().nullish(),
	scheduled: z.boolean().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const domain_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		connected: z.boolean().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const domain_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	connected: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const download_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		asset_id: z.number().nullable().nullish(),
		permanent_url: z.string().nullable().nullish(),
		name: z.string().nullable().nullish(),
		image_id: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const download_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	asset_id: z.number().nullable().nullish(),
	permanent_url: z.string().nullable().nullish(),
	name: z.string().nullable().nullish(),
	image_id: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const emailsAddress_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		email_address: z.string().nullish(),
		name: z.string().nullable().nullish(),
		is_workspace_default: z.boolean().nullish(),
		usable_as_sender: z.boolean().nullish(),
		emails_domain: z
			.looseObject({
				name: z.string().nullish(),
				verified: z.boolean().nullish(),
				dkim_verified: z.boolean().nullish(),
				spf_verified: z.boolean().nullish(),
				dmarc_verified: z.boolean().nullish(),
				smtp_verified: z.boolean().nullish(),
			})
			.nullable()
			.nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const emailsAddress_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	email_address: z.string().nullish(),
	name: z.string().nullable().nullish(),
	is_workspace_default: z.boolean().nullish(),
	usable_as_sender: z.boolean().nullish(),
	emails_domain: z
		.looseObject({
			name: z.string().nullish(),
			verified: z.boolean().nullish(),
			dkim_verified: z.boolean().nullish(),
			spf_verified: z.boolean().nullish(),
			dmarc_verified: z.boolean().nullish(),
			smtp_verified: z.boolean().nullish(),
		})
		.nullable()
		.nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const emailsBroadcast_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullable().nullish(),
		subject: z.string().nullable().nullish(),
		preheadline: z.string().nullable().nullish(),
		status: z.string().nullish(),
		origination_channel_type: z.string().nullable().nullish(),
		origination_channel_id: z.number().nullable().nullish(),
		external_id: z.string().nullable().nullish(),
		filter_id: z.number().nullable().nullish(),
		send_at: z.string().nullable().nullish(),
		send_at_local_time: z.string().nullable().nullish(),
		time_zone: z.string().nullable().nullish(),
		send_immediately: z.boolean().nullish(),
		smart_sending: z.boolean().nullish(),
		smart_sending_time: z.number().nullable().nullish(),
		smart_sending_unit: z.string().nullable().nullish(),
		sending_at: z.string().nullable().nullish(),
		complete_at: z.string().nullable().nullish(),
		from_email: z.string().nullable().nullish(),
		from_name: z.string().nullable().nullish(),
		reply_to_email: z.string().nullable().nullish(),
		template: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
		topic_ids: z.array(z.number()).nullish(),
		split_test: z.boolean().nullish(),
		split_test_percentage: z.number().nullable().nullish(),
		split_test_wait_time: z.number().nullable().nullish(),
		variants: z
			.array(
				z.looseObject({
					subject: z.string().nullable().nullish(),
					preheadline: z.string().nullable().nullish(),
					send_percentage: z.number().nullable().nullish(),
					main: z.boolean().nullish(),
					open_count: z.number().nullish(),
					winner: z.boolean().nullable().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const emailsBroadcast_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullable().nullish(),
	subject: z.string().nullable().nullish(),
	preheadline: z.string().nullable().nullish(),
	status: z.string().nullish(),
	origination_channel_type: z.string().nullable().nullish(),
	origination_channel_id: z.number().nullable().nullish(),
	external_id: z.string().nullable().nullish(),
	filter_id: z.number().nullable().nullish(),
	send_at: z.string().nullable().nullish(),
	send_at_local_time: z.string().nullable().nullish(),
	time_zone: z.string().nullable().nullish(),
	send_immediately: z.boolean().nullish(),
	smart_sending: z.boolean().nullish(),
	smart_sending_time: z.number().nullable().nullish(),
	smart_sending_unit: z.string().nullable().nullish(),
	sending_at: z.string().nullable().nullish(),
	complete_at: z.string().nullable().nullish(),
	from_email: z.string().nullable().nullish(),
	from_name: z.string().nullable().nullish(),
	reply_to_email: z.string().nullable().nullish(),
	template: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	topic_ids: z.array(z.number()).nullish(),
	split_test: z.boolean().nullish(),
	split_test_percentage: z.number().nullable().nullish(),
	split_test_wait_time: z.number().nullable().nullish(),
	variants: z
		.array(
			z.looseObject({
				subject: z.string().nullable().nullish(),
				preheadline: z.string().nullable().nullish(),
				send_percentage: z.number().nullable().nullish(),
				main: z.boolean().nullish(),
				open_count: z.number().nullish(),
				winner: z.boolean().nullable().nullish(),
			}),
		)
		.nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const emailsBroadcast_sendTestOutput = z.looseObject({
	status: z.string().nullish(),
	accepted_count: z.number().nullish(),
});
export const emailsBroadcastsSendAction_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		send_type: z.string().nullish(),
		target_ids: z.array(z.number()).nullable().nullish(),
		target_count: z.number().nullable().nullish(),
		performed_count: z.number().nullable().nullish(),
		scheduled_for: z.string().nullable().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
		created_by_id: z.number().nullable().nullish(),
		approved_by_id: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		broadcast_id: z.number().nullable().nullish(),
	}),
);
export const emailsBroadcastsSendAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	send_type: z.string().nullish(),
	target_ids: z.array(z.number()).nullable().nullish(),
	target_count: z.number().nullable().nullish(),
	performed_count: z.number().nullable().nullish(),
	scheduled_for: z.string().nullable().nullish(),
	started_at: z.string().nullable().nullish(),
	completed_at: z.string().nullable().nullish(),
	created_by_id: z.number().nullable().nullish(),
	approved_by_id: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	broadcast_id: z.number().nullable().nullish(),
});
export const emailsBroadcast_getEmailsBroadcastStatsOutput = z.looseObject({
	broadcast: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullish(),
	currency: z.string().nullable().nullish(),
	timerange: z
		.looseObject({
			from: z.string().nullable().nullish(),
			to: z.string().nullish(),
		})
		.nullish(),
	progress: z
		.looseObject({
			total: z.number().nullable().nullish(),
			queued: z.number().nullish(),
			processing: z.number().nullish(),
			sent: z.number().nullish(),
			failed: z.number().nullish(),
		})
		.nullish(),
	performance: z
		.looseObject({
			delivered: z.number().nullish(),
			bounced: z.number().nullish(),
			opened: z.number().nullish(),
			unique_opens: z.number().nullish(),
			clicked: z.number().nullish(),
			unique_clicks: z.number().nullish(),
			unsubscribed: z.number().nullish(),
			spam_complaints: z.number().nullish(),
			open_rate: z.number().nullish(),
			click_rate: z.number().nullish(),
			click_to_open_rate: z.number().nullish(),
			bounce_rate: z.number().nullish(),
			unsubscribe_rate: z.number().nullish(),
		})
		.nullish(),
	revenue: z
		.looseObject({
			total: z.string().nullish(),
			orders_count: z.number().nullish(),
			per_recipient: z.string().nullish(),
			per_unique_open: z.string().nullish(),
			per_unique_click: z.string().nullish(),
		})
		.nullish(),
	variants: z
		.array(
			z.looseObject({
				subject: z.string().nullable().nullish(),
				preheadline: z.string().nullable().nullish(),
				main: z.boolean().nullish(),
				winner: z.boolean().nullable().nullish(),
				test: z
					.union([
						z.looseObject({
							recipients: z.unknown().nullish(),
							bounced: z.unknown().nullish(),
							unique_clicks: z.unknown().nullish(),
							unsubscribed: z.unknown().nullish(),
							spam_complaints: z.unknown().nullish(),
						}),
						z.null(),
					])
					.nullish(),
				winner_send: z
					.union([
						z.looseObject({
							recipients: z.unknown().nullish(),
							bounced: z.unknown().nullish(),
							unique_clicks: z.unknown().nullish(),
							unsubscribed: z.unknown().nullish(),
							spam_complaints: z.unknown().nullish(),
						}),
						z.null(),
					])
					.nullish(),
			}),
		)
		.nullish(),
});
export const emailsBroadcast_getEmailsBroadcastSentContentOutput =
	z.looseObject({
		broadcast: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				name: z.string().nullable().nullish(),
			})
			.nullish(),
		versions: z
			.array(
				z.looseObject({
					html_hash: z.string().nullish(),
					preheadline: z.string().nullable().nullish(),
					first_sent_at: z.string().nullish(),
					html_body: z.string().nullish(),
				}),
			)
			.nullish(),
	});
export const emailsDomain_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		ownership_verified: z.boolean().nullish(),
		verified: z.boolean().nullish(),
		ready_for_sending: z.boolean().nullish(),
		dkim_verified: z.boolean().nullish(),
		spf_verified: z.boolean().nullish(),
		dmarc_verified: z.boolean().nullish(),
		smtp_verified: z.boolean().nullish(),
		return_address_verified: z.boolean().nullish(),
		dkim_record: z
			.union([
				z.looseObject({
					type: z.string().nullish(),
					name: z.string().nullish(),
					value: z.string().nullish(),
					ttl: z.number().nullish(),
					verified: z.boolean().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		spf_record: z
			.union([
				z.looseObject({
					type: z.string().nullish(),
					name: z.string().nullish(),
					value: z.string().nullish(),
					ttl: z.number().nullish(),
					verified: z.boolean().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		dmarc_record: z
			.union([
				z.looseObject({
					type: z.string().nullish(),
					name: z.string().nullish(),
					value: z.string().nullish(),
					ttl: z.number().nullish(),
					verified: z.boolean().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		return_address_record: z
			.union([
				z.looseObject({
					type: z.string().nullish(),
					name: z.string().nullish(),
					value: z.string().nullish(),
					ttl: z.number().nullish(),
					verified: z.boolean().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		next_steps: z.array(z.string()).nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const emailsDomain_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	ownership_verified: z.boolean().nullish(),
	verified: z.boolean().nullish(),
	ready_for_sending: z.boolean().nullish(),
	dkim_verified: z.boolean().nullish(),
	spf_verified: z.boolean().nullish(),
	dmarc_verified: z.boolean().nullish(),
	smtp_verified: z.boolean().nullish(),
	return_address_verified: z.boolean().nullish(),
	dkim_record: z
		.union([
			z.looseObject({
				type: z.string().nullish(),
				name: z.string().nullish(),
				value: z.string().nullish(),
				ttl: z.number().nullish(),
				verified: z.boolean().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	spf_record: z
		.union([
			z.looseObject({
				type: z.string().nullish(),
				name: z.string().nullish(),
				value: z.string().nullish(),
				ttl: z.number().nullish(),
				verified: z.boolean().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	dmarc_record: z
		.union([
			z.looseObject({
				type: z.string().nullish(),
				name: z.string().nullish(),
				value: z.string().nullish(),
				ttl: z.number().nullish(),
				verified: z.boolean().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	return_address_record: z
		.union([
			z.looseObject({
				type: z.string().nullish(),
				name: z.string().nullish(),
				value: z.string().nullish(),
				ttl: z.number().nullish(),
				verified: z.boolean().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	next_steps: z.array(z.string()).nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const emailsSettings_getOutput = z.looseObject({
	workspace_id: z.number().nullish(),
	name: z.string().nullable().nullish(),
	hide_branding: z.boolean().nullish(),
	unsubscribe_footer: z.string().nullable().nullish(),
	footer_alignment: z.string().nullish(),
	address_single_line: z.boolean().nullish(),
	system_emails_from_address: z
		.looseObject({
			email_address: z.string().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	system_emails_reply_to_address: z
		.looseObject({
			email_address: z.string().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	marketing_emails_from_address: z
		.looseObject({
			email_address: z.string().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	marketing_emails_reply_to_address: z
		.looseObject({
			email_address: z.string().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	address: z
		.looseObject({
			address_one: z.string().nullish(),
			address_two: z.string().nullable().nullish(),
			city: z.string().nullish(),
			postal_code: z.string().nullish(),
			region_name: z.string().nullable().nullish(),
			region: z.string().nullable().nullish(),
			country: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	address_complete: z.boolean().nullish(),
});
export const emailsTemplate_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullable().nullish(),
		template_type: z.string().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		subject: z.string().nullable().nullish(),
		html_body: z.string().nullable().nullish(),
		markdown_body: z.string().nullable().nullish(),
		text_body: z.string().nullable().nullish(),
		created_via_api: z.boolean().nullish(),
		from_address: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				email_address: z.string().nullable().nullish(),
				name: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
	}),
);
export const emailsTemplate_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullable().nullish(),
	template_type: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	subject: z.string().nullable().nullish(),
	html_body: z.string().nullable().nullish(),
	markdown_body: z.string().nullable().nullish(),
	text_body: z.string().nullable().nullish(),
	created_via_api: z.boolean().nullish(),
	from_address: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			email_address: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
});
export const emailsTopic_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const emailsTopic_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const form_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const form_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const formsFieldSet_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		form_id: z.number().nullish(),
		title: z.string().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const formsFieldSet_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	form_id: z.number().nullish(),
	title: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const formsField_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		field_set_id: z.number().nullish(),
		label: z.string().nullish(),
		field_type: z.string().nullable().nullish(),
		allow_multiple: z.boolean().nullable().nullish(),
		key: z.string().nullish(),
		hidden: z.boolean().nullable().nullish(),
		sort_order: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const formsField_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	field_set_id: z.number().nullish(),
	label: z.string().nullish(),
	field_type: z.string().nullable().nullish(),
	allow_multiple: z.boolean().nullable().nullish(),
	key: z.string().nullish(),
	hidden: z.boolean().nullable().nullish(),
	sort_order: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const formsField_reorderOutput = z.looseObject({
	ordered_field_ids: z.array(z.string()).nullish(),
});
export const formsFieldsOption_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		field_id: z.number().nullish(),
		label: z.string().nullish(),
		sort_order: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const formsFieldsOption_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	field_id: z.number().nullish(),
	label: z.string().nullish(),
	sort_order: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const formsSubmission_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		form_id: z.number().nullish(),
		contact_id: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const formsSubmission_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	form_id: z.number().nullish(),
	contact_id: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const formsSubmissionsAnswer_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		submission_id: z.number().nullish(),
		field_id: z.number().nullish(),
		fields_option_id: z.number().nullable().nullish(),
		entry: z.string().nullable().nullish(),
		fields_option_ids: z.array(z.unknown()).nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const formsSubmissionsAnswer_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	submission_id: z.number().nullish(),
	field_id: z.number().nullish(),
	fields_option_id: z.number().nullable().nullish(),
	entry: z.string().nullable().nullish(),
	fields_option_ids: z.array(z.unknown()).nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const formSubmission_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		contact_id: z.number().nullable().nullish(),
		workspace_id: z.number().nullish(),
		page_id: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		data: z.record(z.string(), z.string()).nullish(),
	}),
);
export const formSubmission_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	contact_id: z.number().nullable().nullish(),
	workspace_id: z.number().nullish(),
	page_id: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	data: z.record(z.string(), z.string()).nullish(),
});
export const fulfillment_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		contact_id: z.number().nullish(),
		status: z.string().nullish(),
		tracking_url: z.string().nullable().nullish(),
		shipping_provider: z.string().nullable().nullish(),
		tracking_code: z.string().nullable().nullish(),
		location_id: z.number().nullish(),
		fulfillment_number: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		included_invoices_line_items: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					fulfillment_id: z.number().nullish(),
					quantity: z.number().nullish(),
					invoices_line_item_id: z.number().nullish(),
				}),
			)
			.nullable()
			.nullish(),
	}),
);
export const fulfillment_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	contact_id: z.number().nullish(),
	status: z.string().nullish(),
	tracking_url: z.string().nullable().nullish(),
	shipping_provider: z.string().nullable().nullish(),
	tracking_code: z.string().nullable().nullish(),
	location_id: z.number().nullish(),
	fulfillment_number: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	included_invoices_line_items: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				fulfillment_id: z.number().nullish(),
				quantity: z.number().nullish(),
				invoices_line_item_id: z.number().nullish(),
			}),
		)
		.nullable()
		.nullish(),
});
export const fulfillmentsLocation_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		address_name: z.string().nullish(),
		email_address: z.string().nullish(),
		phone_number: z.string().nullable().nullish(),
		sort_order: z.number().nullable().nullish(),
		archived: z.boolean().nullish(),
		external_app: z.boolean().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		address: z
			.looseObject({
				address_one: z.string().nullable().nullish(),
				address_two: z.string().nullable().nullish(),
				city: z.string().nullable().nullish(),
				region: z.string().nullable().nullish(),
				country: z.string().nullable().nullish(),
				postal_code: z.string().nullable().nullish(),
			})
			.nullish(),
	}),
);
export const fulfillmentsLocation_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	address_name: z.string().nullish(),
	email_address: z.string().nullish(),
	phone_number: z.string().nullable().nullish(),
	sort_order: z.number().nullable().nullish(),
	archived: z.boolean().nullish(),
	external_app: z.boolean().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	address: z
		.looseObject({
			address_one: z.string().nullable().nullish(),
			address_two: z.string().nullable().nullish(),
			city: z.string().nullable().nullish(),
			region: z.string().nullable().nullish(),
			country: z.string().nullable().nullish(),
			postal_code: z.string().nullable().nullish(),
		})
		.nullish(),
});
export const funnel_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		archived: z.boolean().nullish(),
		current_path: z.string().nullish(),
		live_mode: z.boolean().nullish(),
		domain_id: z.number().nullable().nullish(),
		favicon_image_id: z.number().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		tags: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					name: z.string().nullish(),
					color: z.string().nullish(),
				}),
			)
			.nullish(),
		head_code: z.string().nullable().nullish(),
		footer_code: z.string().nullable().nullish(),
	}),
);
export const funnel_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	archived: z.boolean().nullish(),
	current_path: z.string().nullish(),
	live_mode: z.boolean().nullish(),
	domain_id: z.number().nullable().nullish(),
	favicon_image_id: z.number().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	tags: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
				color: z.string().nullish(),
			}),
		)
		.nullish(),
	head_code: z.string().nullable().nullish(),
	footer_code: z.string().nullable().nullish(),
});
export const funnelsCloneAction_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		funnel_id: z.number().nullish(),
		status: z.string().nullish(),
		cloned_funnel_id: z.number().nullable().nullish(),
		error_code: z.string().nullable().nullish(),
	}),
);
export const funnelsCloneAction_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	funnel_id: z.number().nullish(),
	status: z.string().nullish(),
	cloned_funnel_id: z.number().nullable().nullish(),
	error_code: z.string().nullable().nullish(),
});
export const funnel_getFunnelStructureOutput = z.looseObject({
	funnel: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	steps: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				step_type: z.string().nullish(),
				name: z.string().nullish(),
				sort_order: z.number().nullish(),
				convergence_step_id: z.number().nullable().nullish(),
				show_page_step_id: z.string().nullish(),
				page: z
					.looseObject({
						id: z.number().nullish(),
						public_id: z.string().nullish(),
						name: z.string().nullish(),
						url: z.string().nullish(),
						step_url: z.string().nullish(),
						external: z.boolean().nullish(),
						custom_html_page: z.boolean().nullish(),
					})
					.nullable()
					.nullish(),
				branches: z
					.array(
						z.looseObject({
							branch: z.unknown().nullish(),
							steps: z.unknown().nullish(),
						}),
					)
					.nullish(),
				variants: z
					.array(
						z.looseObject({
							weight: z.unknown().nullish(),
							steps: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
export const funnel_getFunnelStatsOutput = z.looseObject({
	funnel: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	currency: z.string().nullish(),
	timerange: z
		.looseObject({ from: z.string().nullish(), to: z.string().nullish() })
		.nullish(),
	summary: z
		.looseObject({
			earnings_per_click: z.string().nullish(),
			upfront_sales: z.string().nullish(),
			upfront_sales_count: z.number().nullish(),
			recurring_sales: z.string().nullish(),
			average_cart_value: z.string().nullish(),
			pageviews: z.number().nullish(),
			optins: z.number().nullish(),
			optins_unique: z.number().nullish(),
		})
		.nullish(),
	page_public_ids: z.array(z.string()).nullish(),
	steps: z
		.array(
			z.looseObject({
				page_id: z.number().nullable().nullish(),
				name: z.string().nullish(),
				current_path: z.string().nullish(),
				views_all: z.number().nullish(),
				views_unique: z.number().nullish(),
				optins: z.number().nullish(),
				optin_rate: z.number().nullish(),
				sales_count: z.number().nullish(),
				sales_rate: z.number().nullish(),
				sales_value: z.string().nullish(),
				recurring_sales_count: z.number().nullish(),
				recurring_sales_value: z.string().nullish(),
				earnings_per_view: z.string().nullish(),
				earnings_per_unique_view: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const funnelsSplitTestStep_listFunnelSplitTestStepsOutput =
	z.looseObject({
		split_test_steps: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					funnel: z
						.looseObject({
							id: z.number().nullish(),
							public_id: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					variants: z
						.array(
							z.looseObject({
								show_page_step: z.unknown().nullish(),
								page: z.unknown().nullish(),
								weight: z.unknown().nullish(),
							}),
						)
						.nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			)
			.nullish(),
	});
export const funnelsSplitTestStep_createFunnelSplitTestStepOutput =
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		funnel: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		variants: z
			.array(
				z.looseObject({
					show_page_step: z
						.looseObject({
							id: z.number().nullish(),
							public_id: z.string().nullish(),
							name: z.string().nullish(),
							current_path: z.string().nullish(),
						})
						.nullable()
						.nullish(),
					page: z
						.looseObject({
							id: z.number().nullish(),
							public_id: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullable()
						.nullish(),
					weight: z.number().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	});
export const funnelsConditionalSplitStep_listFunnelConditionalSplitStepsOutput =
	z.looseObject({
		conditional_split_steps: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					funnel_id: z.number().nullish(),
					funnel_public_id: z.string().nullish(),
					condition: z
						.looseObject({
							filter_id: z.string().nullable().nullish(),
							is_setup: z.boolean().nullish(),
							filter: z.unknown().nullish(),
						})
						.nullish(),
					branches: z
						.array(
							z.looseObject({
								show_page_step: z.unknown().nullish(),
								page: z.unknown().nullish(),
							}),
						)
						.nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			)
			.nullish(),
	});
export const funnelsConditionalSplitStep_createFunnelConditionalSplitStepOutput =
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		funnel_id: z.number().nullish(),
		funnel_public_id: z.string().nullish(),
		condition: z
			.looseObject({
				filter_id: z.string().nullable().nullish(),
				is_setup: z.boolean().nullish(),
				filter: z
					.union([
						z.looseObject({
							id: z.number().nullish(),
							public_id: z.string().nullish(),
							workspace_id: z.number().nullish(),
							name: z.string().nullable().nullish(),
							filter_class: z.string().nullable().nullish(),
							conjunction: z.string().nullish(),
							results: z
								.looseObject({
									fields: z.unknown().nullish(),
									rows: z.unknown().nullish(),
									count: z.unknown().nullish(),
									count_capped_at: z.unknown().nullish(),
									count_unavailable_reason: z.unknown().nullish(),
									truncated: z.unknown().nullish(),
									stop_reason: z.unknown().nullish(),
									bytes: z.unknown().nullish(),
									bytes_per_record: z.unknown().nullish(),
									max_bytes: z.unknown().nullish(),
									suggested_max_bytes: z.unknown().nullish(),
									next_after: z.unknown().nullish(),
									guidance: z.unknown().nullish(),
								})
								.nullish(),
							criteria: z.array(z.unknown()).nullish(),
							mixed_conjunctions: z.boolean().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
						z.null(),
					])
					.nullish(),
			})
			.nullish(),
		branches: z
			.array(
				z.looseObject({
					show_page_step: z
						.looseObject({
							id: z.number().nullish(),
							public_id: z.string().nullish(),
							name: z.string().nullish(),
							current_path: z.string().nullish(),
						})
						.nullable()
						.nullish(),
					page: z
						.looseObject({
							id: z.number().nullish(),
							public_id: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullable()
						.nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	});
export const video_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		error_code: z.string().nullable().nullish(),
		metadata: z
			.looseObject({
				filename: z.string().nullable().nullish(),
				mime_type: z.string().nullable().nullish(),
				duration: z.number().nullable().nullish(),
				width: z.number().nullable().nullish(),
				height: z.number().nullable().nullish(),
			})
			.nullable()
			.nullish(),
		poster_image_id: z.number().nullable().nullish(),
		url: z.string().nullable().nullish(),
		thumbnail_url: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const video_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	error_code: z.string().nullable().nullish(),
	metadata: z
		.looseObject({
			filename: z.string().nullable().nullish(),
			mime_type: z.string().nullable().nullish(),
			duration: z.number().nullable().nullish(),
			width: z.number().nullable().nullish(),
			height: z.number().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	poster_image_id: z.number().nullable().nullish(),
	url: z.string().nullable().nullish(),
	thumbnail_url: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const image_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		url: z.string().nullish(),
		workspace_id: z.number().nullish(),
		alt_text: z.string().nullable().nullish(),
		name: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const image_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	url: z.string().nullish(),
	workspace_id: z.number().nullish(),
	alt_text: z.string().nullable().nullish(),
	name: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const ordersAppliedTag_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		order_id: z.number().nullish(),
		tag_id: z.number().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const ordersAppliedTag_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	order_id: z.number().nullish(),
	tag_id: z.number().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const order_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		order_number: z.string().nullable().nullish(),
		total_amount: z.string().nullable().nullish(),
		origination_channel_id: z.number().nullish(),
		origination_channel_type: z.string().nullable().nullish(),
		notes: z.string().nullable().nullish(),
		live_mode: z.boolean().nullish(),
		in_trial: z.boolean().nullish(),
		billing_status: z.string().nullish(),
		service_status: z.string().nullish(),
		order_type: z.string().nullish(),
		next_charge_at: z.string().nullable().nullish(),
		renewal_at: z.string().nullable().nullish(),
		trial_end_at: z.string().nullable().nullish(),
		tag_ids: z.array(z.number()).nullish(),
		activated_at: z.string().nullable().nullish(),
		canceled_at: z.string().nullable().nullish(),
		canceled_by: z.string().nullable().nullish(),
		cancel_reason: z.string().nullable().nullish(),
		cancel_description: z.string().nullable().nullish(),
		churned_at: z.string().nullable().nullish(),
		shipping_address_first_name: z.string().nullable().nullish(),
		shipping_address_last_name: z.string().nullable().nullish(),
		shipping_address_organization_name: z.string().nullable().nullish(),
		shipping_address_phone_number: z.string().nullable().nullish(),
		shipping_address_street_one: z.string().nullable().nullish(),
		shipping_address_street_two: z.string().nullable().nullish(),
		shipping_address_city: z.string().nullable().nullish(),
		shipping_address_region: z.string().nullable().nullish(),
		shipping_address_country: z.string().nullable().nullish(),
		shipping_address_postal_code: z.string().nullable().nullish(),
		billing_address_street_one: z.string().nullable().nullish(),
		billing_address_street_two: z.string().nullable().nullish(),
		billing_address_city: z.string().nullable().nullish(),
		billing_address_region: z.string().nullable().nullish(),
		billing_address_country: z.string().nullable().nullish(),
		billing_address_postal_code: z.string().nullable().nullish(),
		recurring_invoices_paid_count: z.number().nullish(),
		origination_channel_name: z.string().nullable().nullish(),
		origination_channel_public_id: z.string().nullable().nullish(),
		contact: z
			.looseObject({
				id: z.unknown().nullish(),
				public_id: z.unknown().nullish(),
				workspace_id: z.unknown().nullish(),
				default_shipping_address_id: z.unknown().nullish(),
				anonymous: z.unknown().nullish(),
				email_address: z.unknown().nullish(),
				first_name: z.unknown().nullish(),
				last_name: z.unknown().nullish(),
				phone_number: z.unknown().nullish(),
				time_zone: z.unknown().nullish(),
				uuid: z.unknown().nullish(),
				unsubscribed_at: z.unknown().nullish(),
				last_notification_email_sent_at: z.unknown().nullish(),
				email_suppression_reason: z.unknown().nullish(),
				is_active: z.unknown().nullish(),
				deleted_at: z.unknown().nullish(),
				fb_url: z.unknown().nullish(),
				twitter_url: z.unknown().nullish(),
				instagram_url: z.unknown().nullish(),
				linkedin_url: z.unknown().nullish(),
				website_url: z.unknown().nullish(),
				created_at: z.unknown().nullish(),
				updated_at: z.unknown().nullish(),
				tags: z.unknown().nullish(),
				custom_attributes: z.unknown().nullish(),
				visits: z.unknown().nullish(),
			})
			.nullish(),
		affiliate: z
			.looseObject({
				name: z.string().nullish(),
				email: z.string().nullable().nullish(),
			})
			.nullable()
			.nullish(),
		referral_code: z
			.looseObject({
				code: z.string().nullish(),
				default: z.boolean().nullable().nullish(),
			})
			.nullable()
			.nullish(),
		order_page: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		workspace_id: z.number().nullish(),
		contact_id: z.number().nullish(),
		currency: z.string().nullish(),
		page_id: z.number().nullable().nullish(),
		tax_amount: z.string().nullable().nullish(),
		billing_payment_method_id: z.string().nullable().nullish(),
		funnel_name: z.string().nullable().nullish(),
		discount_ids: z.array(z.number()).nullish(),
		workspace_sharing_id: z.string().nullable().nullish(),
		paid_until: z.string().nullable().nullish(),
		resource_install_intent: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		external_id: z.string().nullable().nullish(),
		payment_processor: z.string().nullable().nullish(),
		phone_number: z.string().nullable().nullish(),
		page_name: z.string().nullable().nullish(),
		contact_groups: z
			.array(
				z.looseObject({
					id: z.unknown().nullish(),
					public_id: z.unknown().nullish(),
					name: z.unknown().nullish(),
				}),
			)
			.nullable()
			.nullish(),
		workspace: z
			.looseObject({
				id: z.unknown().nullish(),
				public_id: z.unknown().nullish(),
				team_id: z.unknown().nullish(),
				name: z.unknown().nullish(),
				subdomain: z.unknown().nullish(),
				created_at: z.unknown().nullish(),
				updated_at: z.unknown().nullish(),
			})
			.nullish(),
		segments: z
			.array(
				z.looseObject({
					id: z.unknown().nullish(),
					public_id: z.unknown().nullish(),
					name: z.unknown().nullish(),
				}),
			)
			.nullable()
			.nullish(),
		line_items: z
			.array(
				z.looseObject({
					id: z.unknown().nullish(),
					public_id: z.unknown().nullish(),
					order_id: z.unknown().nullish(),
					quantity: z.unknown().nullish(),
					prorated: z.unknown().nullish(),
					created_at: z.unknown().nullish(),
					updated_at: z.unknown().nullish(),
					original_product: z.unknown().nullish(),
					products_price: z.unknown().nullish(),
					products_variant: z.unknown().nullish(),
				}),
			)
			.nullable()
			.nullish(),
		previous_line_item: z.string().nullable().nullish(),
		visits: z
			.looseObject({
				last_visit: z.unknown().nullish(),
				last_visit_with_utm: z.unknown().nullish(),
			})
			.nullish(),
	}),
);
export const order_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	order_number: z.string().nullable().nullish(),
	total_amount: z.string().nullable().nullish(),
	origination_channel_id: z.number().nullish(),
	origination_channel_type: z.string().nullable().nullish(),
	notes: z.string().nullable().nullish(),
	live_mode: z.boolean().nullish(),
	in_trial: z.boolean().nullish(),
	billing_status: z.string().nullish(),
	service_status: z.string().nullish(),
	order_type: z.string().nullish(),
	next_charge_at: z.string().nullable().nullish(),
	renewal_at: z.string().nullable().nullish(),
	trial_end_at: z.string().nullable().nullish(),
	tag_ids: z.array(z.number()).nullish(),
	activated_at: z.string().nullable().nullish(),
	canceled_at: z.string().nullable().nullish(),
	canceled_by: z.string().nullable().nullish(),
	cancel_reason: z.string().nullable().nullish(),
	cancel_description: z.string().nullable().nullish(),
	churned_at: z.string().nullable().nullish(),
	shipping_address_first_name: z.string().nullable().nullish(),
	shipping_address_last_name: z.string().nullable().nullish(),
	shipping_address_organization_name: z.string().nullable().nullish(),
	shipping_address_phone_number: z.string().nullable().nullish(),
	shipping_address_street_one: z.string().nullable().nullish(),
	shipping_address_street_two: z.string().nullable().nullish(),
	shipping_address_city: z.string().nullable().nullish(),
	shipping_address_region: z.string().nullable().nullish(),
	shipping_address_country: z.string().nullable().nullish(),
	shipping_address_postal_code: z.string().nullable().nullish(),
	billing_address_street_one: z.string().nullable().nullish(),
	billing_address_street_two: z.string().nullable().nullish(),
	billing_address_city: z.string().nullable().nullish(),
	billing_address_region: z.string().nullable().nullish(),
	billing_address_country: z.string().nullable().nullish(),
	billing_address_postal_code: z.string().nullable().nullish(),
	recurring_invoices_paid_count: z.number().nullish(),
	origination_channel_name: z.string().nullable().nullish(),
	origination_channel_public_id: z.string().nullable().nullish(),
	contact: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			workspace_id: z.number().nullish(),
			default_shipping_address_id: z.number().nullable().nullish(),
			anonymous: z.number().nullable().nullish(),
			email_address: z.string().nullable().nullish(),
			first_name: z.string().nullable().nullish(),
			last_name: z.string().nullable().nullish(),
			phone_number: z.string().nullable().nullish(),
			time_zone: z.string().nullable().nullish(),
			uuid: z.string().nullish(),
			unsubscribed_at: z.string().nullable().nullish(),
			last_notification_email_sent_at: z.string().nullable().nullish(),
			email_suppression_reason: z.string().nullable().nullish(),
			is_active: z.boolean().nullable().nullish(),
			deleted_at: z.string().nullable().nullish(),
			fb_url: z.string().nullable().nullish(),
			twitter_url: z.string().nullable().nullish(),
			instagram_url: z.string().nullable().nullish(),
			linkedin_url: z.string().nullable().nullish(),
			website_url: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			tags: z.array(z.unknown()).nullable().nullish(),
			custom_attributes: z.record(z.string(), z.unknown()).nullish(),
			visits: z.unknown().nullish(),
		})
		.nullish(),
	affiliate: z
		.looseObject({
			name: z.string().nullish(),
			email: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	referral_code: z
		.looseObject({
			code: z.string().nullish(),
			default: z.boolean().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	order_page: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullable()
		.nullish(),
	workspace_id: z.number().nullish(),
	contact_id: z.number().nullish(),
	currency: z.string().nullish(),
	page_id: z.number().nullable().nullish(),
	tax_amount: z.string().nullable().nullish(),
	billing_payment_method_id: z.string().nullable().nullish(),
	funnel_name: z.string().nullable().nullish(),
	discount_ids: z.array(z.number()).nullish(),
	workspace_sharing_id: z.string().nullable().nullish(),
	paid_until: z.string().nullable().nullish(),
	resource_install_intent: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	external_id: z.string().nullable().nullish(),
	payment_processor: z.string().nullable().nullish(),
	phone_number: z.string().nullable().nullish(),
	page_name: z.string().nullable().nullish(),
	contact_groups: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
			}),
		)
		.nullable()
		.nullish(),
	workspace: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			team_id: z.number().nullish(),
			name: z.string().nullish(),
			subdomain: z.string().nullish(),
			created_at: z.string().nullable().nullish(),
			updated_at: z.string().nullable().nullish(),
		})
		.nullish(),
	segments: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
			}),
		)
		.nullable()
		.nullish(),
	line_items: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				order_id: z.number().nullish(),
				quantity: z.number().nullable().nullish(),
				prorated: z.string().nullable().nullish(),
				created_at: z.string().nullable().nullish(),
				updated_at: z.string().nullable().nullish(),
				original_product: z
					.looseObject({
						id: z.unknown().nullish(),
						public_id: z.unknown().nullish(),
						name: z.unknown().nullish(),
					})
					.nullish(),
				products_price: z
					.looseObject({
						id: z.unknown().nullish(),
						public_id: z.unknown().nullish(),
						name: z.unknown().nullish(),
						key: z.unknown().nullish(),
						amount: z.unknown().nullish(),
						currency: z.unknown().nullish(),
						duration: z.unknown().nullish(),
						interval: z.unknown().nullish(),
						interval_count: z.unknown().nullish(),
					})
					.nullish(),
				products_variant: z
					.looseObject({
						id: z.unknown().nullish(),
						public_id: z.unknown().nullish(),
						name: z.unknown().nullish(),
						description: z.unknown().nullish(),
						sku: z.unknown().nullish(),
					})
					.nullable()
					.nullish(),
			}),
		)
		.nullable()
		.nullish(),
	previous_line_item: z.string().nullable().nullish(),
	visits: z
		.looseObject({
			last_visit: z.unknown().nullish(),
			last_visit_with_utm: z.unknown().nullish(),
		})
		.nullish(),
});
export const ordersInvoicesRestock_listRestocksOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		contact_id: z.number().nullish(),
		status: z.string().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		included_invoices_line_items: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					fulfillment_id: z.number().nullish(),
					quantity: z.number().nullish(),
					invoices_line_item_id: z.number().nullish(),
				}),
			)
			.nullable()
			.nullish(),
	}),
);
export const ordersInvoicesRestock_getRestockOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	contact_id: z.number().nullish(),
	status: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	included_invoices_line_items: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				fulfillment_id: z.number().nullish(),
				quantity: z.number().nullish(),
				invoices_line_item_id: z.number().nullish(),
			}),
		)
		.nullable()
		.nullish(),
});
export const ordersInvoice_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		order_id: z.number().nullish(),
		status: z.string().nullish(),
		due_amount: z.string().nullable().nullish(),
		total_amount: z.string().nullable().nullish(),
		subtotal_amount: z.string().nullable().nullish(),
		tax_amount: z.string().nullable().nullish(),
		shipping_amount: z.string().nullable().nullish(),
		discount_amount: z.string().nullable().nullish(),
		currency: z.string().nullable().nullish(),
		issued_at: z.string().nullable().nullish(),
		due_at: z.string().nullable().nullish(),
		paid_at: z.string().nullable().nullish(),
		invoice_type: z.string().nullable().nullish(),
		invoice_number: z.string().nullish(),
		fulfillment_status: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		external_id: z.string().nullable().nullish(),
		payment_processor: z.string().nullable().nullish(),
		eligible_for_fulfillment: z.boolean().nullable().nullish(),
		line_items: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					invoice_id: z.number().nullish(),
					external_id: z.string().nullish(),
					payment_type: z.string().nullable().nullish(),
					description: z.string().nullable().nullish(),
					quantity: z.number().nullable().nullish(),
					fulfillment_status: z.string().nullable().nullish(),
					external_product_id: z.string().nullable().nullish(),
					discount_amount: z.number().nullable().nullish(),
					state_tax_amount: z.number().nullable().nullish(),
					county_tax_amount: z.number().nullable().nullish(),
					city_tax_amount: z.number().nullable().nullish(),
					district_tax_amount: z.number().nullable().nullish(),
					state_tax_rate: z.number().nullable().nullish(),
					county_tax_rate: z.number().nullable().nullish(),
					city_tax_rate: z.number().nullable().nullish(),
					district_tax_rate: z.number().nullable().nullish(),
					country_tax_jurisdiction: z.string().nullable().nullish(),
					state_tax_jurisdiction: z.string().nullable().nullish(),
					county_tax_jurisdiction: z.string().nullable().nullish(),
					city_tax_jurisdiction: z.string().nullable().nullish(),
					period_start_at: z.string().nullable().nullish(),
					period_end_at: z.string().nullable().nullish(),
					period_number: z.string().nullable().nullish(),
					created_at: z.string().nullable().nullish(),
					updated_at: z.string().nullable().nullish(),
					amount: z.string().nullable().nullish(),
					products_price: z
						.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							amount: z.unknown().nullish(),
							currency: z.unknown().nullish(),
							duration: z.unknown().nullish(),
							interval: z.unknown().nullish(),
							interval_count: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					products_variant: z
						.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							product_id: z.unknown().nullish(),
							name: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sku: z.unknown().nullish(),
							fulfillment_required: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
				}),
			)
			.nullish(),
		order: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				order_number: z.string().nullable().nullish(),
				total_amount: z.string().nullable().nullish(),
				origination_channel_id: z.number().nullish(),
				origination_channel_type: z.string().nullable().nullish(),
				notes: z.string().nullable().nullish(),
				live_mode: z.boolean().nullish(),
				in_trial: z.boolean().nullish(),
				billing_status: z.string().nullish(),
				service_status: z.string().nullish(),
				order_type: z.string().nullish(),
				next_charge_at: z.string().nullable().nullish(),
				renewal_at: z.string().nullable().nullish(),
				trial_end_at: z.string().nullable().nullish(),
				tag_ids: z.array(z.number()).nullish(),
				activated_at: z.string().nullable().nullish(),
				canceled_at: z.string().nullable().nullish(),
				canceled_by: z.string().nullable().nullish(),
				cancel_reason: z.string().nullable().nullish(),
				cancel_description: z.string().nullable().nullish(),
				churned_at: z.string().nullable().nullish(),
				shipping_address_first_name: z.string().nullable().nullish(),
				shipping_address_last_name: z.string().nullable().nullish(),
				shipping_address_organization_name: z.string().nullable().nullish(),
				shipping_address_phone_number: z.string().nullable().nullish(),
				shipping_address_street_one: z.string().nullable().nullish(),
				shipping_address_street_two: z.string().nullable().nullish(),
				shipping_address_city: z.string().nullable().nullish(),
				shipping_address_region: z.string().nullable().nullish(),
				shipping_address_country: z.string().nullable().nullish(),
				shipping_address_postal_code: z.string().nullable().nullish(),
				billing_address_street_one: z.string().nullable().nullish(),
				billing_address_street_two: z.string().nullable().nullish(),
				billing_address_city: z.string().nullable().nullish(),
				billing_address_region: z.string().nullable().nullish(),
				billing_address_country: z.string().nullable().nullish(),
				billing_address_postal_code: z.string().nullable().nullish(),
				recurring_invoices_paid_count: z.number().nullish(),
				origination_channel_name: z.string().nullable().nullish(),
				origination_channel_public_id: z.string().nullable().nullish(),
				contact: z
					.looseObject({
						id: z.unknown().nullish(),
						public_id: z.unknown().nullish(),
						workspace_id: z.unknown().nullish(),
						default_shipping_address_id: z.unknown().nullish(),
						anonymous: z.unknown().nullish(),
						email_address: z.unknown().nullish(),
						first_name: z.unknown().nullish(),
						last_name: z.unknown().nullish(),
						phone_number: z.unknown().nullish(),
						time_zone: z.unknown().nullish(),
						uuid: z.unknown().nullish(),
						unsubscribed_at: z.unknown().nullish(),
						last_notification_email_sent_at: z.unknown().nullish(),
						email_suppression_reason: z.unknown().nullish(),
						is_active: z.unknown().nullish(),
						deleted_at: z.unknown().nullish(),
						fb_url: z.unknown().nullish(),
						twitter_url: z.unknown().nullish(),
						instagram_url: z.unknown().nullish(),
						linkedin_url: z.unknown().nullish(),
						website_url: z.unknown().nullish(),
						created_at: z.unknown().nullish(),
						updated_at: z.unknown().nullish(),
						tags: z.unknown().nullish(),
						custom_attributes: z.unknown().nullish(),
						visits: z.unknown().nullish(),
					})
					.nullish(),
				affiliate: z
					.looseObject({
						name: z.string().nullish(),
						email: z.string().nullable().nullish(),
					})
					.nullable()
					.nullish(),
				referral_code: z
					.looseObject({
						code: z.string().nullish(),
						default: z.boolean().nullable().nullish(),
					})
					.nullable()
					.nullish(),
				order_page: z
					.looseObject({
						id: z.number().nullish(),
						public_id: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullable()
					.nullish(),
			})
			.nullish(),
		visits: z
			.looseObject({
				last_visit: z.unknown().nullish(),
				last_visit_with_utm: z.unknown().nullish(),
			})
			.nullish(),
	}),
);
export const ordersInvoice_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	order_id: z.number().nullish(),
	status: z.string().nullish(),
	due_amount: z.string().nullable().nullish(),
	total_amount: z.string().nullable().nullish(),
	subtotal_amount: z.string().nullable().nullish(),
	tax_amount: z.string().nullable().nullish(),
	shipping_amount: z.string().nullable().nullish(),
	discount_amount: z.string().nullable().nullish(),
	currency: z.string().nullable().nullish(),
	issued_at: z.string().nullable().nullish(),
	due_at: z.string().nullable().nullish(),
	paid_at: z.string().nullable().nullish(),
	invoice_type: z.string().nullable().nullish(),
	invoice_number: z.string().nullish(),
	fulfillment_status: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	external_id: z.string().nullable().nullish(),
	payment_processor: z.string().nullable().nullish(),
	eligible_for_fulfillment: z.boolean().nullable().nullish(),
	line_items: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				invoice_id: z.number().nullish(),
				external_id: z.string().nullish(),
				payment_type: z.string().nullable().nullish(),
				description: z.string().nullable().nullish(),
				quantity: z.number().nullable().nullish(),
				fulfillment_status: z.string().nullable().nullish(),
				external_product_id: z.string().nullable().nullish(),
				discount_amount: z.number().nullable().nullish(),
				state_tax_amount: z.number().nullable().nullish(),
				county_tax_amount: z.number().nullable().nullish(),
				city_tax_amount: z.number().nullable().nullish(),
				district_tax_amount: z.number().nullable().nullish(),
				state_tax_rate: z.number().nullable().nullish(),
				county_tax_rate: z.number().nullable().nullish(),
				city_tax_rate: z.number().nullable().nullish(),
				district_tax_rate: z.number().nullable().nullish(),
				country_tax_jurisdiction: z.string().nullable().nullish(),
				state_tax_jurisdiction: z.string().nullable().nullish(),
				county_tax_jurisdiction: z.string().nullable().nullish(),
				city_tax_jurisdiction: z.string().nullable().nullish(),
				period_start_at: z.string().nullable().nullish(),
				period_end_at: z.string().nullable().nullish(),
				period_number: z.string().nullable().nullish(),
				created_at: z.string().nullable().nullish(),
				updated_at: z.string().nullable().nullish(),
				amount: z.string().nullable().nullish(),
				products_price: z
					.looseObject({
						id: z.number().nullish(),
						public_id: z.string().nullish(),
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						duration: z.string().nullish(),
						interval: z.string().nullish(),
						interval_count: z.string().nullish(),
					})
					.nullable()
					.nullish(),
				products_variant: z
					.looseObject({
						id: z.number().nullish(),
						public_id: z.string().nullish(),
						product_id: z.number().nullish(),
						name: z.string().nullish(),
						description: z.string().nullable().nullish(),
						sku: z.string().nullable().nullish(),
						fulfillment_required: z.boolean().nullable().nullish(),
					})
					.nullable()
					.nullish(),
			}),
		)
		.nullish(),
	order: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			order_number: z.string().nullable().nullish(),
			total_amount: z.string().nullable().nullish(),
			origination_channel_id: z.number().nullish(),
			origination_channel_type: z.string().nullable().nullish(),
			notes: z.string().nullable().nullish(),
			live_mode: z.boolean().nullish(),
			in_trial: z.boolean().nullish(),
			billing_status: z.string().nullish(),
			service_status: z.string().nullish(),
			order_type: z.string().nullish(),
			next_charge_at: z.string().nullable().nullish(),
			renewal_at: z.string().nullable().nullish(),
			trial_end_at: z.string().nullable().nullish(),
			tag_ids: z.array(z.number()).nullish(),
			activated_at: z.string().nullable().nullish(),
			canceled_at: z.string().nullable().nullish(),
			canceled_by: z.string().nullable().nullish(),
			cancel_reason: z.string().nullable().nullish(),
			cancel_description: z.string().nullable().nullish(),
			churned_at: z.string().nullable().nullish(),
			shipping_address_first_name: z.string().nullable().nullish(),
			shipping_address_last_name: z.string().nullable().nullish(),
			shipping_address_organization_name: z.string().nullable().nullish(),
			shipping_address_phone_number: z.string().nullable().nullish(),
			shipping_address_street_one: z.string().nullable().nullish(),
			shipping_address_street_two: z.string().nullable().nullish(),
			shipping_address_city: z.string().nullable().nullish(),
			shipping_address_region: z.string().nullable().nullish(),
			shipping_address_country: z.string().nullable().nullish(),
			shipping_address_postal_code: z.string().nullable().nullish(),
			billing_address_street_one: z.string().nullable().nullish(),
			billing_address_street_two: z.string().nullable().nullish(),
			billing_address_city: z.string().nullable().nullish(),
			billing_address_region: z.string().nullable().nullish(),
			billing_address_country: z.string().nullable().nullish(),
			billing_address_postal_code: z.string().nullable().nullish(),
			recurring_invoices_paid_count: z.number().nullish(),
			origination_channel_name: z.string().nullable().nullish(),
			origination_channel_public_id: z.string().nullable().nullish(),
			contact: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					workspace_id: z.number().nullish(),
					default_shipping_address_id: z.number().nullable().nullish(),
					anonymous: z.number().nullable().nullish(),
					email_address: z.string().nullable().nullish(),
					first_name: z.string().nullable().nullish(),
					last_name: z.string().nullable().nullish(),
					phone_number: z.string().nullable().nullish(),
					time_zone: z.string().nullable().nullish(),
					uuid: z.string().nullish(),
					unsubscribed_at: z.string().nullable().nullish(),
					last_notification_email_sent_at: z.string().nullable().nullish(),
					email_suppression_reason: z.string().nullable().nullish(),
					is_active: z.boolean().nullable().nullish(),
					deleted_at: z.string().nullable().nullish(),
					fb_url: z.string().nullable().nullish(),
					twitter_url: z.string().nullable().nullish(),
					instagram_url: z.string().nullable().nullish(),
					linkedin_url: z.string().nullable().nullish(),
					website_url: z.string().nullable().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					tags: z.array(z.unknown()).nullable().nullish(),
					custom_attributes: z.record(z.string(), z.unknown()).nullish(),
					visits: z.unknown().nullish(),
				})
				.nullish(),
			affiliate: z
				.looseObject({
					name: z.string().nullish(),
					email: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			referral_code: z
				.looseObject({
					code: z.string().nullish(),
					default: z.boolean().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			order_page: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullable()
				.nullish(),
		})
		.nullish(),
	visits: z
		.looseObject({
			last_visit: z
				.union([
					z.looseObject({
						uuid: z.unknown().nullish(),
						utm_source: z.unknown().nullish(),
						utm_medium: z.unknown().nullish(),
						utm_campaign: z.unknown().nullish(),
						utm_term: z.unknown().nullish(),
						utm_content: z.unknown().nullish(),
						ip: z.unknown().nullish(),
						user_agent: z.unknown().nullish(),
						referrer: z.unknown().nullish(),
						referring_domain: z.unknown().nullish(),
						landing_page: z.unknown().nullish(),
						browser: z.unknown().nullish(),
						os: z.unknown().nullish(),
						device_type: z.unknown().nullish(),
						started_at: z.unknown().nullish(),
						created_at: z.unknown().nullish(),
						updated_at: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			last_visit_with_utm: z
				.union([
					z.looseObject({
						uuid: z.unknown().nullish(),
						utm_source: z.unknown().nullish(),
						utm_medium: z.unknown().nullish(),
						utm_campaign: z.unknown().nullish(),
						utm_term: z.unknown().nullish(),
						utm_content: z.unknown().nullish(),
						ip: z.unknown().nullish(),
						user_agent: z.unknown().nullish(),
						referrer: z.unknown().nullish(),
						referring_domain: z.unknown().nullish(),
						landing_page: z.unknown().nullish(),
						browser: z.unknown().nullish(),
						os: z.unknown().nullish(),
						device_type: z.unknown().nullish(),
						started_at: z.unknown().nullish(),
						created_at: z.unknown().nullish(),
						updated_at: z.unknown().nullish(),
					}),
					z.null(),
				])
				.nullish(),
		})
		.nullish(),
});
export const ordersTransaction_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		order_id: z.number().nullish(),
		status: z.string().nullish(),
		external_type: z.string().nullable().nullish(),
		external_id: z.string().nullish(),
		amount: z.string().nullable().nullish(),
		currency: z.string().nullable().nullish(),
		reason: z.string().nullable().nullish(),
		adjusted_transaction_id: z.string().nullable().nullish(),
		result: z.string().nullish(),
		billing_payment_instruction_id: z.string().nullable().nullish(),
		billing_payment_instruction_type: z.string().nullable().nullish(),
		arn: z.string().nullable().nullish(),
		is_rebill: z.boolean().nullable().nullish(),
		rebill_number: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const ordersTransaction_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	order_id: z.number().nullish(),
	status: z.string().nullish(),
	external_type: z.string().nullable().nullish(),
	external_id: z.string().nullish(),
	amount: z.string().nullable().nullish(),
	currency: z.string().nullable().nullish(),
	reason: z.string().nullable().nullish(),
	adjusted_transaction_id: z.string().nullable().nullish(),
	result: z.string().nullish(),
	billing_payment_instruction_id: z.string().nullable().nullish(),
	billing_payment_instruction_type: z.string().nullable().nullish(),
	arn: z.string().nullable().nullish(),
	is_rebill: z.boolean().nullable().nullish(),
	rebill_number: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const ordersLineItemsChange_previewOutput = z.looseObject({
	orders_line_items_change: z
		.looseObject({
			preview: z.boolean().nullish(),
			upcoming_invoice: z
				.looseObject({
					total_amount: z.string().nullable().nullish(),
					subtotal_amount: z.string().nullable().nullish(),
					tax_amount: z.string().nullable().nullish(),
					shipping_amount: z.string().nullable().nullish(),
					discount_amount: z.string().nullable().nullish(),
					currency: z.string().nullable().nullish(),
					next_invoice_date: z.string().nullable().nullish(),
				})
				.nullish(),
			previous_line_item: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					order_id: z.number().nullish(),
					quantity: z.number().nullable().nullish(),
					prorated: z.string().nullable().nullish(),
					created_at: z.string().nullable().nullish(),
					updated_at: z.string().nullable().nullish(),
					original_product: z
						.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							name: z.unknown().nullish(),
						})
						.nullish(),
					products_price: z
						.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							name: z.unknown().nullish(),
							key: z.unknown().nullish(),
							amount: z.unknown().nullish(),
							currency: z.unknown().nullish(),
							duration: z.unknown().nullish(),
							interval: z.unknown().nullish(),
							interval_count: z.unknown().nullish(),
						})
						.nullish(),
					products_variant: z
						.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							name: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sku: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
				})
				.nullish(),
			new_line_item: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					order_id: z.number().nullish(),
					quantity: z.number().nullable().nullish(),
					prorated: z.string().nullable().nullish(),
					created_at: z.string().nullable().nullish(),
					updated_at: z.string().nullable().nullish(),
					original_product: z
						.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							name: z.unknown().nullish(),
						})
						.nullish(),
					products_price: z
						.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							name: z.unknown().nullish(),
							key: z.unknown().nullish(),
							amount: z.unknown().nullish(),
							currency: z.unknown().nullish(),
							duration: z.unknown().nullish(),
							interval: z.unknown().nullish(),
							interval_count: z.unknown().nullish(),
						})
						.nullish(),
					products_variant: z
						.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							name: z.unknown().nullish(),
							description: z.unknown().nullish(),
							sku: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export const page_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		theme_id: z.number().nullable().nullish(),
		created_at: z.string().nullish(),
		seo_title: z.string().nullable().nullish(),
		seo_description: z.string().nullable().nullish(),
		seo_index: z.boolean().nullish(),
		block_ai_crawler: z.boolean().nullish(),
		block_ai_search: z.boolean().nullish(),
		block_ai_assistant: z.boolean().nullish(),
		updated_at: z.string().nullish(),
		type: z.string().nullable().nullish(),
		custom_html_page: z.boolean().nullish(),
		current_path: z.string().nullable().nullish(),
		url: z.string().nullable().nullish(),
		step_url: z.string().nullable().nullish(),
		show_page_step: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
				current_path: z.string().nullable().nullish(),
				sort_order: z.number().nullish(),
				products: z
					.array(
						z.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							name: z.unknown().nullish(),
							bump: z.unknown().nullish(),
							bump_preheadline: z.unknown().nullish(),
						}),
					)
					.nullish(),
			})
			.nullable()
			.nullish(),
		funnel: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		sdk: z
			.looseObject({ external_url: z.string().nullish() })
			.nullable()
			.nullish(),
		head_code: z.string().nullable().nullish(),
		footer_code: z.string().nullable().nullish(),
		custom_css: z.string().nullable().nullish(),
		markup: z.string().nullish(),
		design_review: z
			.array(
				z.looseObject({
					check: z.string().nullish(),
					where: z.string().nullish(),
					problem: z.string().nullish(),
					fix: z.string().nullish(),
					fixed: z.boolean().nullish(),
					change: z
						.looseObject({
							attribute: z.unknown().nullish(),
							from: z.unknown().nullish(),
							to: z.unknown().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
);
export const page_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	theme_id: z.number().nullable().nullish(),
	created_at: z.string().nullish(),
	seo_title: z.string().nullable().nullish(),
	seo_description: z.string().nullable().nullish(),
	seo_index: z.boolean().nullish(),
	block_ai_crawler: z.boolean().nullish(),
	block_ai_search: z.boolean().nullish(),
	block_ai_assistant: z.boolean().nullish(),
	updated_at: z.string().nullish(),
	type: z.string().nullable().nullish(),
	custom_html_page: z.boolean().nullish(),
	current_path: z.string().nullable().nullish(),
	url: z.string().nullable().nullish(),
	step_url: z.string().nullable().nullish(),
	show_page_step: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullish(),
			current_path: z.string().nullable().nullish(),
			sort_order: z.number().nullish(),
			products: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						public_id: z.string().nullish(),
						name: z.string().nullish(),
						bump: z.boolean().nullish(),
						bump_preheadline: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
		})
		.nullable()
		.nullish(),
	funnel: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullable()
		.nullish(),
	sdk: z
		.looseObject({ external_url: z.string().nullish() })
		.nullable()
		.nullish(),
	head_code: z.string().nullable().nullish(),
	footer_code: z.string().nullable().nullish(),
	custom_css: z.string().nullable().nullish(),
	markup: z.string().nullish(),
	design_review: z
		.array(
			z.looseObject({
				check: z.string().nullish(),
				where: z.string().nullish(),
				problem: z.string().nullish(),
				fix: z.string().nullish(),
				fixed: z.boolean().nullish(),
				change: z
					.looseObject({
						attribute: z.string().nullish(),
						from: z.string().nullish(),
						to: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
export const page_getPageCustomHtmlOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	custom_html: z.string().nullish(),
});
export const page_getPageStatsOutput = z.looseObject({
	currency: z.string().nullish(),
	timerange: z
		.looseObject({ from: z.string().nullish(), to: z.string().nullish() })
		.nullish(),
	page: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullish(),
			current_path: z.string().nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
	funnel: z
		.union([
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	step: z
		.union([
			z.looseObject({
				page_id: z.number().nullable().nullish(),
				name: z.string().nullish(),
				current_path: z.string().nullish(),
				views_all: z.number().nullish(),
				views_unique: z.number().nullish(),
				optins: z.number().nullish(),
				optin_rate: z.number().nullish(),
				sales_count: z.number().nullish(),
				sales_rate: z.number().nullish(),
				sales_value: z.string().nullish(),
				recurring_sales_count: z.number().nullish(),
				recurring_sales_value: z.string().nullish(),
				earnings_per_view: z.string().nullish(),
				earnings_per_unique_view: z.string().nullish(),
			}),
			z.null(),
		])
		.nullish(),
});
export const page_listPageElementsOutput = z.array(
	z.looseObject({
		id: z.string().nullish(),
		type: z.string().nullish(),
		dom_class: z.string().nullish(),
		html_id: z.string().nullable().nullish(),
		parent_id: z.string().nullable().nullish(),
		editable_attributes: z.record(z.string(), z.json()).nullish(),
		page_id: z.number().nullish(),
		page_updated_at: z.string().nullish(),
	}),
);
export const page_updatePageElementsOutput = z.looseObject({
	page_id: z.number().nullish(),
	page_updated_at: z.string().nullish(),
	elements: z
		.array(
			z.looseObject({
				id: z.string().nullish(),
				type: z.string().nullish(),
				dom_class: z.string().nullish(),
				html_id: z.string().nullable().nullish(),
				parent_id: z.string().nullable().nullish(),
				editable_attributes: z.record(z.string(), z.json()).nullish(),
				page_id: z.number().nullish(),
				page_updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const page_updatePageElementOutput = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	dom_class: z.string().nullish(),
	html_id: z.string().nullable().nullish(),
	parent_id: z.string().nullable().nullish(),
	editable_attributes: z.record(z.string(), z.json()).nullish(),
	page_id: z.number().nullish(),
	page_updated_at: z.string().nullish(),
});
export const product_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		current_path: z.string().nullable().nullish(),
		archived: z.boolean().nullable().nullish(),
		visible_in_store: z.boolean().nullable().nullish(),
		visible_in_customer_center: z.boolean().nullable().nullish(),
		image_id: z.string().nullable().nullish(),
		seo_title: z.string().nullable().nullish(),
		seo_description: z.string().nullable().nullish(),
		seo_image_id: z.string().nullable().nullish(),
		commissionable: z.boolean().nullable().nullish(),
		image_ids: z.array(z.unknown()).nullable().nullish(),
		default_variant_id: z.number().nullish(),
		variant_ids: z.array(z.unknown()).nullable().nullish(),
		price_ids: z.array(z.unknown()).nullable().nullish(),
		tag_ids: z.array(z.unknown()).nullable().nullish(),
		redirect_funnel_id: z.string().nullable().nullish(),
		cancellation_funnel_url: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		variant_properties: z
			.array(
				z.looseObject({ id: z.number().nullish(), name: z.string().nullish() }),
			)
			.nullable()
			.nullish(),
	}),
);
export const product_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	current_path: z.string().nullable().nullish(),
	archived: z.boolean().nullable().nullish(),
	visible_in_store: z.boolean().nullable().nullish(),
	visible_in_customer_center: z.boolean().nullable().nullish(),
	image_id: z.string().nullable().nullish(),
	seo_title: z.string().nullable().nullish(),
	seo_description: z.string().nullable().nullish(),
	seo_image_id: z.string().nullable().nullish(),
	commissionable: z.boolean().nullable().nullish(),
	image_ids: z.array(z.unknown()).nullable().nullish(),
	default_variant_id: z.number().nullish(),
	variant_ids: z.array(z.unknown()).nullable().nullish(),
	price_ids: z.array(z.unknown()).nullable().nullish(),
	tag_ids: z.array(z.unknown()).nullable().nullish(),
	redirect_funnel_id: z.string().nullable().nullish(),
	cancellation_funnel_url: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	variant_properties: z
		.array(
			z.looseObject({ id: z.number().nullish(), name: z.string().nullish() }),
		)
		.nullable()
		.nullish(),
});
export const productsCollection_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		collection_type: z.string().nullable().nullish(),
		product_ids: z.array(z.unknown()).nullable().nullish(),
		sort_method: z.string().nullable().nullish(),
		archived: z.boolean().nullable().nullish(),
		image_id: z.string().nullable().nullish(),
		visible_in_store: z.boolean().nullable().nullish(),
		current_path: z.string().nullable().nullish(),
		seo_title: z.string().nullable().nullish(),
		seo_description: z.string().nullable().nullish(),
		seo_indexable: z.string().nullable().nullish(),
		social_image_id: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const productsCollection_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	collection_type: z.string().nullable().nullish(),
	product_ids: z.array(z.unknown()).nullable().nullish(),
	sort_method: z.string().nullable().nullish(),
	archived: z.boolean().nullable().nullish(),
	image_id: z.string().nullable().nullish(),
	visible_in_store: z.boolean().nullable().nullish(),
	current_path: z.string().nullable().nullish(),
	seo_title: z.string().nullable().nullish(),
	seo_description: z.string().nullable().nullish(),
	seo_indexable: z.string().nullable().nullish(),
	social_image_id: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const productsPrice_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		variant_id: z.number().nullable().nullish(),
		name: z.string().nullable().nullish(),
		amount: z.string().nullish(),
		cost: z.string().nullable().nullish(),
		currency: z.string().nullish(),
		duration: z.number().nullable().nullish(),
		interval: z.string().nullable().nullish(),
		trial_interval: z.string().nullable().nullish(),
		trial_duration: z.number().nullable().nullish(),
		trial_amount: z.string().nullish(),
		setup_amount: z.string().nullable().nullish(),
		self_cancel: z.boolean().nullable().nullish(),
		self_upgrade: z.boolean().nullable().nullish(),
		self_downgrade: z.boolean().nullable().nullish(),
		self_reactivate: z.boolean().nullable().nullish(),
		interval_count: z.number().nullable().nullish(),
		payment_type: z.string().nullable().nullish(),
		visible: z.boolean().nullable().nullish(),
		compare_at_amount: z.string().nullable().nullish(),
		key: z.string().nullable().nullish(),
		archived: z.boolean().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const productsPrice_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	variant_id: z.number().nullable().nullish(),
	name: z.string().nullable().nullish(),
	amount: z.string().nullish(),
	cost: z.string().nullable().nullish(),
	currency: z.string().nullish(),
	duration: z.number().nullable().nullish(),
	interval: z.string().nullable().nullish(),
	trial_interval: z.string().nullable().nullish(),
	trial_duration: z.number().nullable().nullish(),
	trial_amount: z.string().nullish(),
	setup_amount: z.string().nullable().nullish(),
	self_cancel: z.boolean().nullable().nullish(),
	self_upgrade: z.boolean().nullable().nullish(),
	self_downgrade: z.boolean().nullable().nullish(),
	self_reactivate: z.boolean().nullable().nullish(),
	interval_count: z.number().nullable().nullish(),
	payment_type: z.string().nullable().nullish(),
	visible: z.boolean().nullable().nullish(),
	compare_at_amount: z.string().nullable().nullish(),
	key: z.string().nullable().nullish(),
	archived: z.boolean().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const productsVariant_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		product_id: z.number().nullish(),
		name: z.string().nullish(),
		description: z.string().nullable().nullish(),
		sku: z.string().nullable().nullish(),
		product_type: z.string().nullish(),
		properties_value_ids: z.array(z.unknown()).nullable().nullish(),
		out_of_stock_sales: z.string().nullable().nullish(),
		weight: z.number().nullable().nullish(),
		weight_unit: z.string().nullish(),
		height: z.number().nullable().nullish(),
		width: z.number().nullable().nullish(),
		length: z.number().nullable().nullish(),
		dimensions_unit: z.string().nullable().nullish(),
		quantity: z.number().nullable().nullish(),
		tag_ids: z.array(z.unknown()).nullable().nullish(),
		tax_category_id: z.string().nullable().nullish(),
		asset_ids: z.array(z.number()).nullable().nullish(),
		has_access_to_all_valid_assets: z.boolean().nullable().nullish(),
		included_courses: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					course_id: z.number().nullish(),
					full_access: z.boolean().nullish(),
					included_section_ids: z.array(z.unknown()).nullish(),
				}),
			)
			.nullable()
			.nullish(),
		included_space_groups: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					communities_space_group_id: z.number().nullish(),
					spaces_mode: z.string().nullish(),
					included_space_ids: z.array(z.unknown()).nullish(),
				}),
			)
			.nullable()
			.nullish(),
		taxable: z.string().nullable().nullish(),
		track_quantity: z.boolean().nullable().nullish(),
		archived: z.boolean().nullable().nullish(),
		visible: z.boolean().nullable().nullish(),
		price_ids: z.array(z.unknown()).nullable().nullish(),
		fulfillment_required: z.boolean().nullable().nullish(),
		country_of_manufacture_id: z.string().nullable().nullish(),
		image_ids: z.array(z.unknown()).nullable().nullish(),
		fulfillments_location_ids: z.array(z.unknown()).nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		default: z.boolean().nullable().nullish(),
		properties_values: z
			.array(
				z.looseObject({
					property_id: z.number().nullable().nullish(),
					value: z.string().nullable().nullish(),
				}),
			)
			.nullable()
			.nullish(),
		created_by_platform_application: z
			.looseObject({
				public_id: z.string().nullish(),
				trusted_skus: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
);
export const productsVariant_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	product_id: z.number().nullish(),
	name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	sku: z.string().nullable().nullish(),
	product_type: z.string().nullish(),
	properties_value_ids: z.array(z.unknown()).nullable().nullish(),
	out_of_stock_sales: z.string().nullable().nullish(),
	weight: z.number().nullable().nullish(),
	weight_unit: z.string().nullish(),
	height: z.number().nullable().nullish(),
	width: z.number().nullable().nullish(),
	length: z.number().nullable().nullish(),
	dimensions_unit: z.string().nullable().nullish(),
	quantity: z.number().nullable().nullish(),
	tag_ids: z.array(z.unknown()).nullable().nullish(),
	tax_category_id: z.string().nullable().nullish(),
	asset_ids: z.array(z.number()).nullable().nullish(),
	has_access_to_all_valid_assets: z.boolean().nullable().nullish(),
	included_courses: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				course_id: z.number().nullish(),
				full_access: z.boolean().nullish(),
				included_section_ids: z.array(z.number()).nullish(),
			}),
		)
		.nullable()
		.nullish(),
	included_space_groups: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				communities_space_group_id: z.number().nullish(),
				spaces_mode: z.string().nullish(),
				included_space_ids: z.array(z.number()).nullish(),
			}),
		)
		.nullable()
		.nullish(),
	taxable: z.string().nullable().nullish(),
	track_quantity: z.boolean().nullable().nullish(),
	archived: z.boolean().nullable().nullish(),
	visible: z.boolean().nullable().nullish(),
	price_ids: z.array(z.unknown()).nullable().nullish(),
	fulfillment_required: z.boolean().nullable().nullish(),
	country_of_manufacture_id: z.string().nullable().nullish(),
	image_ids: z.array(z.unknown()).nullable().nullish(),
	fulfillments_location_ids: z.array(z.unknown()).nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	default: z.boolean().nullable().nullish(),
	properties_values: z
		.array(
			z.looseObject({
				property_id: z.number().nullable().nullish(),
				value: z.string().nullable().nullish(),
			}),
		)
		.nullable()
		.nullish(),
	created_by_platform_application: z
		.looseObject({
			public_id: z.string().nullish(),
			trusted_skus: z.array(z.string()).nullish(),
		})
		.nullish(),
});
export const productsPricesChangeOption_listOutput = z.looseObject({
	products_prices_change_options: z
		.looseObject({
			upgrade: z
				.array(
					z.looseObject({
						products_variant: z
							.looseObject({
								id: z.unknown().nullish(),
								public_id: z.unknown().nullish(),
								name: z.unknown().nullish(),
								product_id: z.unknown().nullish(),
								prices: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			downgrade: z
				.array(
					z.looseObject({
						products_variant: z
							.looseObject({
								id: z.unknown().nullish(),
								public_id: z.unknown().nullish(),
								name: z.unknown().nullish(),
								product_id: z.unknown().nullish(),
								prices: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const segment_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		filter: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				workspace_id: z.number().nullish(),
				name: z.string().nullable().nullish(),
				filter_class: z.string().nullable().nullish(),
				conjunction: z.string().nullish(),
				results: z
					.looseObject({
						fields: z.array(z.unknown()).nullish(),
						rows: z.array(z.unknown()).nullish(),
						count: z.number().nullish(),
						count_capped_at: z.number().nullish(),
						count_unavailable_reason: z.string().nullish(),
						truncated: z.boolean().nullish(),
						stop_reason: z.string().nullish(),
						bytes: z.number().nullish(),
						bytes_per_record: z.number().nullish(),
						max_bytes: z.number().nullish(),
						suggested_max_bytes: z.number().nullish(),
						next_after: z.string().nullish(),
						guidance: z.string().nullish(),
					})
					.nullish(),
				criteria: z
					.array(
						z.looseObject({
							attribute: z.unknown().nullish(),
							clause: z.unknown().nullish(),
							value: z.unknown().nullish(),
							date_refinement: z.unknown().nullish(),
						}),
					)
					.nullish(),
				mixed_conjunctions: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			})
			.nullish(),
		results: z
			.looseObject({
				fields: z.array(z.string()).nullish(),
				rows: z.array(z.array(z.unknown())).nullish(),
				count: z.number().nullish(),
				count_capped_at: z.number().nullish(),
				count_unavailable_reason: z.string().nullish(),
				truncated: z.boolean().nullish(),
				stop_reason: z.string().nullish(),
				bytes: z.number().nullish(),
				bytes_per_record: z.number().nullish(),
				max_bytes: z.number().nullish(),
				suggested_max_bytes: z.number().nullish(),
				next_after: z.string().nullish(),
				guidance: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const segment_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	filter: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			workspace_id: z.number().nullish(),
			name: z.string().nullable().nullish(),
			filter_class: z.string().nullable().nullish(),
			conjunction: z.string().nullish(),
			results: z
				.looseObject({
					fields: z.array(z.string()).nullish(),
					rows: z.array(z.array(z.unknown())).nullish(),
					count: z.number().nullish(),
					count_capped_at: z.number().nullish(),
					count_unavailable_reason: z.string().nullish(),
					truncated: z.boolean().nullish(),
					stop_reason: z.string().nullish(),
					bytes: z.number().nullish(),
					bytes_per_record: z.number().nullish(),
					max_bytes: z.number().nullish(),
					suggested_max_bytes: z.number().nullish(),
					next_after: z.string().nullish(),
					guidance: z.string().nullish(),
				})
				.nullish(),
			criteria: z
				.array(
					z.looseObject({
						attribute: z.string().nullish(),
						clause: z.string().nullish(),
						value: z.unknown().nullish(),
						date_refinement: z
							.looseObject({
								clause: z.unknown().nullish(),
								value: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			mixed_conjunctions: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	results: z
		.looseObject({
			fields: z.array(z.string()).nullish(),
			rows: z.array(z.array(z.unknown())).nullish(),
			count: z.number().nullish(),
			count_capped_at: z.number().nullish(),
			count_unavailable_reason: z.string().nullish(),
			truncated: z.boolean().nullish(),
			stop_reason: z.string().nullish(),
			bytes: z.number().nullish(),
			bytes_per_record: z.number().nullish(),
			max_bytes: z.number().nullish(),
			suggested_max_bytes: z.number().nullish(),
			next_after: z.string().nullish(),
			guidance: z.string().nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const refineFilter_listWorkspaceOutput = z.looseObject({
	refine_filters: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				workspace_id: z.number().nullish(),
				name: z.string().nullable().nullish(),
				filter_class: z.string().nullable().nullish(),
				conjunction: z.string().nullish(),
				results: z
					.looseObject({
						fields: z.array(z.unknown()).nullish(),
						rows: z.array(z.unknown()).nullish(),
						count: z.number().nullish(),
						count_capped_at: z.number().nullish(),
						count_unavailable_reason: z.string().nullish(),
						truncated: z.boolean().nullish(),
						stop_reason: z.string().nullish(),
						bytes: z.number().nullish(),
						bytes_per_record: z.number().nullish(),
						max_bytes: z.number().nullish(),
						suggested_max_bytes: z.number().nullish(),
						next_after: z.string().nullish(),
						guidance: z.string().nullish(),
					})
					.nullish(),
				criteria: z
					.array(
						z.looseObject({
							attribute: z.unknown().nullish(),
							clause: z.unknown().nullish(),
							value: z.unknown().nullish(),
							date_refinement: z.unknown().nullish(),
						}),
					)
					.nullish(),
				mixed_conjunctions: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const refineFilter_createWorkspaceOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullable().nullish(),
	filter_class: z.string().nullable().nullish(),
	conjunction: z.string().nullish(),
	results: z
		.looseObject({
			fields: z.array(z.string()).nullish(),
			rows: z.array(z.array(z.unknown())).nullish(),
			count: z.number().nullish(),
			count_capped_at: z.number().nullish(),
			count_unavailable_reason: z.string().nullish(),
			truncated: z.boolean().nullish(),
			stop_reason: z.string().nullish(),
			bytes: z.number().nullish(),
			bytes_per_record: z.number().nullish(),
			max_bytes: z.number().nullish(),
			suggested_max_bytes: z.number().nullish(),
			next_after: z.string().nullish(),
			guidance: z.string().nullish(),
		})
		.nullish(),
	criteria: z
		.array(
			z.looseObject({
				attribute: z.string().nullish(),
				clause: z.string().nullish(),
				value: z
					.union([
						z.null(),
						z.string(),
						z.array(z.unknown()),
						z.looseObject({
							days: z.unknown().nullish(),
							modifier: z.unknown().nullish(),
						}),
					])
					.nullish(),
				date_refinement: z
					.looseObject({
						clause: z.string().nullish(),
						value: z.unknown().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	mixed_conjunctions: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const salesPipeline_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		total_value: z.number().nullable().nullish(),
		stages: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					workspace_id: z.number().nullish(),
					pipeline_id: z.number().nullish(),
					name: z.string().nullish(),
					sort_order: z.number().nullable().nullish(),
					close_probability: z.number().nullable().nullish(),
					opportunity_ids: z.array(z.unknown()).nullable().nullish(),
					total_value: z.number().nullable().nullish(),
					weighted_value: z.number().nullable().nullish(),
				}),
			)
			.nullable()
			.nullish(),
	}),
);
export const salesPipeline_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	total_value: z.number().nullable().nullish(),
	stages: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				workspace_id: z.number().nullish(),
				pipeline_id: z.number().nullish(),
				name: z.string().nullish(),
				sort_order: z.number().nullable().nullish(),
				close_probability: z.number().nullable().nullish(),
				opportunity_ids: z.array(z.unknown()).nullable().nullish(),
				total_value: z.number().nullable().nullish(),
				weighted_value: z.number().nullable().nullish(),
			}),
		)
		.nullable()
		.nullish(),
});
export const salesPipelinesStage_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullable().nullish(),
		pipeline_id: z.number().nullish(),
		name: z.string().nullish(),
		sort_order: z.number().nullable().nullish(),
		close_probability: z.number().nullish(),
		opportunity_ids: z.array(z.unknown()).nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		total_value: z.number().nullable().nullish(),
		weighted_value: z.number().nullable().nullish(),
	}),
);
export const salesPipelinesStage_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullable().nullish(),
	pipeline_id: z.number().nullish(),
	name: z.string().nullish(),
	sort_order: z.number().nullable().nullish(),
	close_probability: z.number().nullish(),
	opportunity_ids: z.array(z.unknown()).nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	total_value: z.number().nullable().nullish(),
	weighted_value: z.number().nullable().nullish(),
});
export const salesOpportunity_listSalesOpportunitiesOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		name: z.string().nullish(),
		workspace_id: z.number().nullish(),
		pipeline_id: z.string().nullable().nullish(),
		pipelines_stage_id: z.number().nullish(),
		primary_contact_id: z.number().nullish(),
		value: z.number().nullable().nullish(),
		sort_order: z.number().nullable().nullish(),
		closed_at: z.string().nullable().nullish(),
		status: z.string().nullish(),
		lost_reason: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		pipeline: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		pipelines_stage: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		primary_contact: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				workspace_id: z.number().nullish(),
				default_shipping_address_id: z.number().nullable().nullish(),
				anonymous: z.number().nullable().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
				time_zone: z.string().nullable().nullish(),
				uuid: z.string().nullish(),
				unsubscribed_at: z.string().nullable().nullish(),
				last_notification_email_sent_at: z.string().nullable().nullish(),
				deleted_at: z.string().nullable().nullish(),
				fb_url: z.string().nullable().nullish(),
				twitter_url: z.string().nullable().nullish(),
				instagram_url: z.string().nullable().nullish(),
				linkedin_url: z.string().nullable().nullish(),
				website_url: z.string().nullable().nullish(),
				created_at: z.string().nullable().nullish(),
				updated_at: z.string().nullable().nullish(),
				tags: z.array(z.unknown()).nullable().nullish(),
				custom_attributes: z
					.looseObject({ CustomKey: z.string().nullish() })
					.nullable()
					.nullish(),
				visits: z
					.looseObject({
						first_visit: z.unknown().nullish(),
						last_visit: z.unknown().nullish(),
						last_visit_with_utm: z.unknown().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		assignee_id: z.string().nullable().nullish(),
		notes: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					content: z.string().nullish(),
					created_by_id: z.number().nullable().nullish(),
					created_at: z.string().nullable().nullish(),
					updated_at: z.string().nullable().nullish(),
				}),
			)
			.nullable()
			.nullish(),
	}),
);
export const salesOpportunity_createSalesOpportunitiesOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	name: z.string().nullish(),
	workspace_id: z.number().nullish(),
	pipeline_id: z.string().nullable().nullish(),
	pipelines_stage_id: z.number().nullish(),
	primary_contact_id: z.number().nullish(),
	value: z.number().nullable().nullish(),
	sort_order: z.number().nullable().nullish(),
	closed_at: z.string().nullable().nullish(),
	status: z.string().nullish(),
	lost_reason: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	pipeline: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	pipelines_stage: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	primary_contact: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			workspace_id: z.number().nullish(),
			default_shipping_address_id: z.number().nullable().nullish(),
			anonymous: z.number().nullable().nullish(),
			email_address: z.string().nullable().nullish(),
			first_name: z.string().nullable().nullish(),
			last_name: z.string().nullable().nullish(),
			phone_number: z.string().nullable().nullish(),
			time_zone: z.string().nullable().nullish(),
			uuid: z.string().nullish(),
			unsubscribed_at: z.string().nullable().nullish(),
			last_notification_email_sent_at: z.string().nullable().nullish(),
			deleted_at: z.string().nullable().nullish(),
			fb_url: z.string().nullable().nullish(),
			twitter_url: z.string().nullable().nullish(),
			instagram_url: z.string().nullable().nullish(),
			linkedin_url: z.string().nullable().nullish(),
			website_url: z.string().nullable().nullish(),
			created_at: z.string().nullable().nullish(),
			updated_at: z.string().nullable().nullish(),
			tags: z.array(z.unknown()).nullable().nullish(),
			custom_attributes: z
				.looseObject({ CustomKey: z.string().nullish() })
				.nullable()
				.nullish(),
			visits: z
				.looseObject({
					first_visit: z.unknown().nullish(),
					last_visit: z.unknown().nullish(),
					last_visit_with_utm: z.unknown().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	assignee_id: z.string().nullable().nullish(),
	notes: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				content: z.string().nullish(),
				created_by_id: z.number().nullable().nullish(),
				created_at: z.string().nullable().nullish(),
				updated_at: z.string().nullable().nullish(),
			}),
		)
		.nullable()
		.nullish(),
});
export const salesOpportunitiesNote_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		opportunity_id: z.number().nullish(),
		content: z.string().nullish(),
		created_by_id: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const salesOpportunitiesNote_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	opportunity_id: z.number().nullish(),
	content: z.string().nullish(),
	created_by_id: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const shippingLocationGroup_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		profile_id: z.number().nullish(),
		name: z.string().nullish(),
		fulfillments_location_ids: z.array(z.unknown()).nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const shippingLocationGroup_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	profile_id: z.number().nullish(),
	name: z.string().nullish(),
	fulfillments_location_ids: z.array(z.unknown()).nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const shippingPackage_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		package_type: z.string().nullish(),
		height: z.number().nullish(),
		width: z.number().nullish(),
		length: z.number().nullish(),
		distance_unit: z.string().nullish(),
		empty_weight: z.string().nullable().nullish(),
		weight: z.number().nullable().nullish(),
		weight_unit: z.string().nullable().nullish(),
		default_package: z.boolean().nullable().nullish(),
		name: z.string().nullish(),
		carrier: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const shippingPackage_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	package_type: z.string().nullish(),
	height: z.number().nullish(),
	width: z.number().nullish(),
	length: z.number().nullish(),
	distance_unit: z.string().nullish(),
	empty_weight: z.string().nullable().nullish(),
	weight: z.number().nullable().nullish(),
	weight_unit: z.string().nullable().nullish(),
	default_package: z.boolean().nullable().nullish(),
	name: z.string().nullish(),
	carrier: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const shippingProfile_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		name: z.string().nullish(),
		variant_ids: z.array(z.unknown()).nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const shippingProfile_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	name: z.string().nullish(),
	variant_ids: z.array(z.unknown()).nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const shippingRate_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		zone_id: z.number().nullish(),
		description: z.string().nullable().nullish(),
		provider_name: z.string().nullable().nullish(),
		price: z.string().nullish(),
		price_currency: z.string().nullable().nullish(),
		rates_name_id: z.number().nullish(),
		live_rates_provider: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const shippingRate_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	zone_id: z.number().nullish(),
	description: z.string().nullable().nullish(),
	provider_name: z.string().nullable().nullish(),
	price: z.string().nullish(),
	price_currency: z.string().nullable().nullish(),
	rates_name_id: z.number().nullish(),
	live_rates_provider: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const shippingZone_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		location_group_id: z.number().nullish(),
		name: z.string().nullish(),
		address_filter_id: z.string().nullable().nullish(),
		region_ids: z.array(z.unknown()).nullable().nullish(),
		country_ids: z.array(z.unknown()).nullable().nullish(),
		includes_rest_of_world: z.boolean().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const shippingZone_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	location_group_id: z.number().nullish(),
	name: z.string().nullish(),
	address_filter_id: z.string().nullable().nullish(),
	region_ids: z.array(z.unknown()).nullable().nullish(),
	country_ids: z.array(z.unknown()).nullable().nullish(),
	includes_rest_of_world: z.boolean().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
});
export const store_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		name: z.string().nullish(),
		current_path: z.string().nullable().nullish(),
		seo_title: z.string().nullable().nullish(),
		seo_description: z.string().nullable().nullish(),
		seo_indexable: z.boolean().nullable().nullish(),
		social_image_id: z.string().nullable().nullish(),
		status: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		workspace_id: z.number().nullable().nullish(),
	}),
);
export const store_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	name: z.string().nullish(),
	current_path: z.string().nullable().nullish(),
	seo_title: z.string().nullable().nullish(),
	seo_description: z.string().nullable().nullish(),
	seo_indexable: z.boolean().nullable().nullish(),
	social_image_id: z.string().nullable().nullish(),
	status: z.string().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	workspace_id: z.number().nullable().nullish(),
});
export const style_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		theme_id: z.number().nullable().nullish(),
		name: z.string().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	}),
);
export const theme_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		custom_name: z.string().nullable().nullish(),
		current_style_id: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		styles: z
			.array(
				z.looseObject({ id: z.number().nullish(), name: z.string().nullish() }),
			)
			.nullable()
			.nullish(),
		template_pages: z.record(z.string(), z.string().nullable()).nullish(),
	}),
);
export const theme_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	custom_name: z.string().nullable().nullish(),
	current_style_id: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	styles: z
		.array(
			z.looseObject({ id: z.number().nullish(), name: z.string().nullish() }),
		)
		.nullable()
		.nullish(),
	template_pages: z.record(z.string(), z.string().nullable()).nullish(),
});
export const webhooksIncomingExternalPurchaseEndpoint_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		provider: z.string().nullish(),
		live_mode: z.boolean().nullish(),
		suppress_order_system_emails: z.boolean().nullish(),
		url: z.string().nullish(),
		provider_metadata: z.looseObject({}).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const webhooksIncomingExternalPurchaseEndpoint_getOutput = z.looseObject(
	{
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		provider: z.string().nullish(),
		live_mode: z.boolean().nullish(),
		suppress_order_system_emails: z.boolean().nullish(),
		url: z.string().nullish(),
		provider_metadata: z.looseObject({}).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	},
);
export const webhooksIncomingExternalPurchaseProductMapping_listOutput =
	z.array(
		z.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			external_purchase_endpoint_id: z.number().nullish(),
			external_product_sku: z.string().nullish(),
			clickfunnels_product: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			clickfunnels_variant: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					name: z.string().nullable().nullish(),
				})
				.nullish(),
			clickfunnels_price: z
				.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					name: z.string().nullable().nullish(),
					currency: z.string().nullish(),
					payment_type: z.string().nullable().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	);
export const webhooksIncomingExternalPurchaseProductMapping_createOutput =
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullish(),
		external_purchase_endpoint_id: z.number().nullish(),
		external_product_sku: z.string().nullish(),
		clickfunnels_product: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		clickfunnels_variant: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullable().nullish(),
			})
			.nullish(),
		clickfunnels_price: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				name: z.string().nullable().nullish(),
				currency: z.string().nullish(),
				payment_type: z.string().nullable().nullish(),
				amount: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	});
export const webhooksOutgoingEndpoint_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		url: z.string().nullish(),
		name: z.string().nullish(),
		event_type_ids: z.array(z.unknown()).nullable().nullish(),
		api_version: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		page_ids: z.array(z.unknown()).nullable().nullish(),
		funnel_ids: z.array(z.unknown()).nullable().nullish(),
	}),
);
export const webhooksOutgoingEndpoint_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	url: z.string().nullish(),
	name: z.string().nullish(),
	event_type_ids: z.array(z.unknown()).nullable().nullish(),
	api_version: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	updated_at: z.string().nullable().nullish(),
	page_ids: z.array(z.unknown()).nullable().nullish(),
	funnel_ids: z.array(z.unknown()).nullable().nullish(),
});
export const webhooksOutgoingEvent_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		uuid: z.string().nullable().nullish(),
		event_type_id: z.string().nullable().nullish(),
		subject_id: z.number().nullish(),
		subject_type: z.string().nullable().nullish(),
		data: z.looseObject({}).nullish(),
		api_version: z.number().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		page: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				name: z.string().nullish(),
			})
			.nullable()
			.nullish(),
		funnel: z
			.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				name: z.string().nullish(),
			})
			.nullable()
			.nullish(),
	}),
);
export const webhooksOutgoingEventType_listOutput = z.array(
	z.looseObject({ id: z.string().nullish(), topic: z.string().nullish() }),
);
export const webhooksOutgoingEvent_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	uuid: z.string().nullable().nullish(),
	event_type_id: z.string().nullable().nullish(),
	subject_id: z.number().nullish(),
	subject_type: z.string().nullable().nullish(),
	data: z.looseObject({}).nullish(),
	api_version: z.number().nullable().nullish(),
	created_at: z.string().nullable().nullish(),
	page: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			name: z.string().nullish(),
		})
		.nullable()
		.nullish(),
	funnel: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			name: z.string().nullish(),
		})
		.nullable()
		.nullish(),
});
export const surveyWorkflow_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		name: z.string().nullable().nullish(),
		site_id: z.number().nullish(),
		form_id: z.number().nullable().nullish(),
		enabled: z.boolean().nullish(),
		archived: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		questions: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					type: z.string().nullish(),
					title: z.string().nullable().nullish(),
					field_set_id: z.number().nullable().nullish(),
					fields: z.array(z.unknown()).nullish(),
				}),
			)
			.nullish(),
	}),
);
export const surveyWorkflow_getOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	name: z.string().nullable().nullish(),
	site_id: z.number().nullish(),
	form_id: z.number().nullable().nullish(),
	enabled: z.boolean().nullish(),
	archived: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	questions: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				type: z.string().nullish(),
				title: z.string().nullable().nullish(),
				field_set_id: z.number().nullable().nullish(),
				fields: z
					.array(
						z.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							key: z.unknown().nullish(),
							label: z.unknown().nullish(),
							field_type: z.unknown().nullish(),
							allow_multiple: z.unknown().nullish(),
							captured_contact_attribute: z.unknown().nullish(),
							options: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
export const surveyWorkflowRun_listSurveyWorkflowsRunsOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		survey_workflow_id: z.number().nullish(),
		contact_id: z.number().nullable().nullish(),
		status: z.string().nullish(),
		preview: z.boolean().nullish(),
		completed_at: z.string().nullable().nullish(),
		canceled_at: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		form_submissions: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullable().nullish(),
					form_id: z.number().nullish(),
					contact_id: z.number().nullable().nullish(),
					answers: z.array(z.unknown()).nullish(),
				}),
			)
			.nullish(),
	}),
);
export const surveyWorkflowRun_getSurveyWorkflowsRunsOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	survey_workflow_id: z.number().nullish(),
	contact_id: z.number().nullable().nullish(),
	status: z.string().nullish(),
	preview: z.boolean().nullish(),
	completed_at: z.string().nullable().nullish(),
	canceled_at: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	form_submissions: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullable().nullish(),
				form_id: z.number().nullish(),
				contact_id: z.number().nullable().nullish(),
				answers: z
					.array(
						z.looseObject({
							id: z.unknown().nullish(),
							public_id: z.unknown().nullish(),
							field: z.unknown().nullish(),
							entry: z.unknown().nullish(),
							selected_options: z.unknown().nullish(),
							created_at: z.unknown().nullish(),
							updated_at: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
export const workflow_listOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workspace_id: z.number().nullish(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		disabled: z.boolean().nullish(),
		archived: z.boolean().nullish(),
		run_type: z.string().nullish(),
		active_runs_count: z.number().nullish(),
		completed_runs_count: z.number().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const workflow_createOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workspace_id: z.number().nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	disabled: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	run_type: z.string().nullish(),
	active_runs_count: z.number().nullish(),
	completed_runs_count: z.number().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const workflow_getWorkflowStructureOutput = z.looseObject({
	workflow: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			disabled: z.boolean().nullish(),
			archived: z.boolean().nullish(),
			run_type: z.string().nullish(),
		})
		.nullish(),
	triggers: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				event_type_key: z.string().nullish(),
				active: z.boolean().nullish(),
				allow_anonymous_contacts: z.boolean().nullish(),
			}),
		)
		.nullish(),
	steps: z
		.array(
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				step_type: z.string().nullish(),
				name: z.string().nullish(),
				sort_order: z.number().nullish(),
				state: z.string().nullish(),
				step_type_settings: z.looseObject({}).nullish(),
				convergence_step_id: z.number().nullable().nullish(),
				branches: z
					.array(
						z.looseObject({
							branch: z.unknown().nullish(),
							steps: z.unknown().nullish(),
						}),
					)
					.nullish(),
				variants: z
					.array(
						z.looseObject({
							weight: z.unknown().nullish(),
							steps: z.unknown().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
export const workflowsTrigger_listWorkflowTriggersOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workflow_id: z.number().nullish(),
		event_type_key: z.string().nullable().nullish(),
		event_type_name: z.string().nullable().nullish(),
		active: z.boolean().nullish(),
		allow_anonymous_contacts: z.boolean().nullish(),
		subscription_cancelation_reason: z.string().nullable().nullish(),
		contact_source: z.string().nullable().nullish(),
		refund_kind: z.string().nullable().nullish(),
		refund_amount_min: z.string().nullable().nullish(),
		refund_amount_max: z.string().nullable().nullish(),
		contact_changed_field: z.string().nullable().nullish(),
		contacts_tag_id: z.number().nullable().nullish(),
		funnel_id: z.number().nullable().nullish(),
		page_id: z.number().nullable().nullish(),
		product_id: z.number().nullable().nullish(),
		cancellation_product_id: z.number().nullable().nullish(),
		product_variant_id: z.number().nullable().nullish(),
		cancellation_product_variant_id: z.number().nullable().nullish(),
		subscription_variant_to_id: z.number().nullable().nullish(),
		sales_pipelines_id: z.number().nullable().nullish(),
		current_sales_pipelines_stage_id: z.number().nullable().nullish(),
		appointments_calendar_id: z.number().nullable().nullish(),
		appointments_event_type_id: z.number().nullable().nullish(),
		course_id: z.number().nullable().nullish(),
		courses_lesson_id: z.number().nullable().nullish(),
		courses_section_id: z.number().nullable().nullish(),
		community_id: z.number().nullable().nullish(),
		communities_space_id: z.number().nullable().nullish(),
		communities_space_group_id: z.number().nullable().nullish(),
		emails_broadcasts_id: z.number().nullable().nullish(),
		calendar_event_id: z.number().nullable().nullish(),
		survey_workflow_id: z.number().nullable().nullish(),
		workflows_step_id: z.number().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const workflowsTrigger_createWorkflowTriggerOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workflow_id: z.number().nullish(),
	event_type_key: z.string().nullable().nullish(),
	event_type_name: z.string().nullable().nullish(),
	active: z.boolean().nullish(),
	allow_anonymous_contacts: z.boolean().nullish(),
	subscription_cancelation_reason: z.string().nullable().nullish(),
	contact_source: z.string().nullable().nullish(),
	refund_kind: z.string().nullable().nullish(),
	refund_amount_min: z.string().nullable().nullish(),
	refund_amount_max: z.string().nullable().nullish(),
	contact_changed_field: z.string().nullable().nullish(),
	contacts_tag_id: z.number().nullable().nullish(),
	funnel_id: z.number().nullable().nullish(),
	page_id: z.number().nullable().nullish(),
	product_id: z.number().nullable().nullish(),
	cancellation_product_id: z.number().nullable().nullish(),
	product_variant_id: z.number().nullable().nullish(),
	cancellation_product_variant_id: z.number().nullable().nullish(),
	subscription_variant_to_id: z.number().nullable().nullish(),
	sales_pipelines_id: z.number().nullable().nullish(),
	current_sales_pipelines_stage_id: z.number().nullable().nullish(),
	appointments_calendar_id: z.number().nullable().nullish(),
	appointments_event_type_id: z.number().nullable().nullish(),
	course_id: z.number().nullable().nullish(),
	courses_lesson_id: z.number().nullable().nullish(),
	courses_section_id: z.number().nullable().nullish(),
	community_id: z.number().nullable().nullish(),
	communities_space_id: z.number().nullable().nullish(),
	communities_space_group_id: z.number().nullable().nullish(),
	emails_broadcasts_id: z.number().nullable().nullish(),
	calendar_event_id: z.number().nullable().nullish(),
	survey_workflow_id: z.number().nullable().nullish(),
	workflows_step_id: z.number().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const workflowsStep_listWorkflowStepsOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workflow_id: z.number().nullish(),
		step_type: z.string().nullish(),
		name: z.string().nullish(),
		sort_order: z.number().nullish(),
		state: z.string().nullish(),
		parent_step_id: z.number().nullable().nullish(),
		branch: z.string().nullable().nullish(),
		convergence_step_id: z.number().nullable().nullish(),
		step_type_settings: z.looseObject({}).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const workflowsStep_createWorkflowStepOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workflow_id: z.number().nullish(),
	step_type: z.string().nullish(),
	name: z.string().nullish(),
	sort_order: z.number().nullish(),
	state: z.string().nullish(),
	parent_step_id: z.number().nullable().nullish(),
	branch: z.string().nullable().nullish(),
	convergence_step_id: z.number().nullable().nullish(),
	step_type_settings: z.looseObject({}).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
export const workflowsStep_getWorkflowStepStatsOutput = z.looseObject({
	step: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
			step_type: z.string().nullish(),
		})
		.nullish(),
	workflow: z
		.looseObject({
			id: z.number().nullish(),
			public_id: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullish(),
	currency: z.string().nullable().nullish(),
	timerange: z
		.looseObject({ from: z.string().nullish(), to: z.string().nullish() })
		.nullish(),
	contacts: z
		.looseObject({
			are_here: z.number().nullish(),
			were_here: z.number().nullish(),
		})
		.nullish(),
	email: z
		.looseObject({
			performance: z
				.looseObject({
					sends: z.number().nullish(),
					recipients: z.number().nullish(),
					failed: z.number().nullish(),
					bounced: z.number().nullish(),
					opened: z.number().nullish(),
					unique_opens: z.number().nullish(),
					clicked: z.number().nullish(),
					unique_clicks: z.number().nullish(),
					unsubscribed: z.number().nullish(),
					spam_complaints: z.number().nullish(),
					open_rate: z.number().nullish(),
					click_rate: z.number().nullish(),
					click_to_open_rate: z.number().nullish(),
					bounce_rate: z.number().nullish(),
					unsubscribe_rate: z.number().nullish(),
				})
				.nullish(),
			revenue: z
				.looseObject({
					total: z.string().nullish(),
					orders_count: z.number().nullish(),
					per_recipient: z.string().nullish(),
					per_unique_open: z.string().nullish(),
					per_unique_click: z.string().nullish(),
				})
				.nullish(),
		})
		.nullable()
		.nullish(),
});
export const workflowsRun_listWorkflowRunsOutput = z.array(
	z.looseObject({
		id: z.number().nullish(),
		public_id: z.string().nullable().nullish(),
		workflow_id: z.number().nullish(),
		contact_id: z.number().nullable().nullish(),
		contact: z
			.union([
				z.looseObject({
					id: z.number().nullish(),
					public_id: z.string().nullish(),
					email_address: z.string().nullable().nullish(),
					first_name: z.string().nullable().nullish(),
					last_name: z.string().nullable().nullish(),
					phone_number: z.string().nullable().nullish(),
				}),
				z.null(),
			])
			.nullish(),
		current_step_id: z.number().nullable().nullish(),
		event_id: z.number().nullable().nullish(),
		type: z.string().nullable().nullish(),
		status: z.string().nullish(),
		skip_communication: z.boolean().nullish(),
		completed_at: z.string().nullable().nullish(),
		paused_at: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
);
export const workflowsRun_createWorkflowRunOutput = z.looseObject({
	id: z.number().nullish(),
	public_id: z.string().nullable().nullish(),
	workflow_id: z.number().nullish(),
	contact_id: z.number().nullable().nullish(),
	contact: z
		.union([
			z.looseObject({
				id: z.number().nullish(),
				public_id: z.string().nullish(),
				email_address: z.string().nullable().nullish(),
				first_name: z.string().nullable().nullish(),
				last_name: z.string().nullable().nullish(),
				phone_number: z.string().nullable().nullish(),
			}),
			z.null(),
		])
		.nullish(),
	current_step_id: z.number().nullable().nullish(),
	event_id: z.number().nullable().nullish(),
	type: z.string().nullable().nullish(),
	status: z.string().nullish(),
	skip_communication: z.boolean().nullish(),
	completed_at: z.string().nullable().nullish(),
	paused_at: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
