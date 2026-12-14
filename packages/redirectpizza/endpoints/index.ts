import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { RedirectPizzaContext } from '../index';

function operation<
	// The generic constraint covers unrelated input shapes. The caller keeps each exact schema.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE',
	path: string,
	input: I,
	output: O,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
) {
	const endpoint: CorsairEndpoint<
		RedirectPizzaContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success)
			throw new Error('Invalid RedirectPizza ' + id + ' input');
		const params: Record<string, string> = {};
		// The parsed JSON fields vary by operation and can include nested arrays and objects.
		const fields: Record<string, unknown> = {};
		for (const [field, value] of Object.entries(result.data)) {
			if (value === undefined) continue;
			if (path.includes('{' + field + '}')) {
				const part = String(value);
				if (!part || part === '.' || part === '..')
					throw new Error('Invalid RedirectPizza ' + id + ' path');
				params[field] = part;
			} else if (method === 'GET')
				params[field] = Array.isArray(value) ? value.join(',') : String(value);
			else fields[field] = value;
		}
		const response = await send(
			ctx.key,
			method,
			path,
			params,
			Object.keys(fields).length ? fields : undefined,
		);
		const parsed = output.safeParse(response);
		if (!parsed.success)
			throw new Error('Invalid RedirectPizza ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, description, riskLevel };
}
const redirectRow = z
	.strictObject({
		source: z.string().min(1),
		destination: z.string().min(1),
		redirect_type: z
			.enum([
				'permanent',
				'temporary',
				'permanent:308',
				'temporary:307',
				'frame',
				'meta-refresh',
			])
			.optional(),
	})
	.catchall(z.json());
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}(?: \d{2}:\d{2}:\d{2})?$/);
const redirectslistResult = z.object({
	data: z.array(
		z.object({
			id: z.int(),
			sources: z
				.array(
					z.object({
						id: z.int(),
						url: z.string().optional(),
						regex: z.boolean().optional(),
						paused: z.boolean().optional(),
					}),
				)
				.optional(),
			domains: z
				.array(
					z.object({
						id: z.int(),
						fqdn: z.string().optional(),
						is_root_domain: z.boolean().optional(),
						hsts: z.boolean().optional(),
						prevent_foreign_embedding: z.boolean().optional(),
						referrer_policy: z.string().optional(),
						settings: z
							.object({
								waf: z.object({ status: z.string().optional() }).optional(),
								hsts: z.object({ status: z.string().optional() }).optional(),
								prevent_foreign_embedding: z
									.object({ status: z.string().optional() })
									.optional(),
								acme_profile_shortlived: z
									.object({ status: z.string().optional() })
									.optional(),
								referrer_policy: z
									.object({ status: z.string().optional() })
									.optional(),
								robots_txt: z
									.object({ status: z.string().optional() })
									.optional(),
							})
							.optional(),
						dns: z
							.object({
								verified: z.boolean().optional(),
								required_settings: z
									.array(
										z.object({
											type: z.string().optional(),
											name: z.string().optional(),
											value: z.string().optional(),
										}),
									)
									.optional(),
								automatic_dns: z
									.object({
										available: z.boolean().optional(),
										apply_url: z.string().nullable().optional(),
									})
									.optional(),
							})
							.optional(),
						ssl: z.object({ active: z.boolean().optional() }).optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					}),
				)
				.optional(),
			destination: z.string().optional(),
			redirect_type: z.string().optional(),
			keep_query_string: z.boolean().optional(),
			uri_forwarding: z.boolean().optional(),
			tracking: z.boolean().optional(),
			paused: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			notes: z.string().nullable().optional(),
			created_at: z.string().optional(),
			updated_at: z.string().optional(),
		}),
	),
	links: z
		.object({
			first: z.string().optional(),
			last: z.string().optional(),
			prev: z.string().nullable().optional(),
			next: z.string().nullable().optional(),
		})
		.optional(),
	meta: z
		.object({
			current_page: z.int().optional(),
			from: z.int().nullable().optional(),
			last_page: z.int().optional(),
			links: z
				.array(
					z.object({
						url: z.string().nullable(),
						label: z.string().optional(),
						page: z.union([z.int(), z.string()]).nullable().optional(),
						active: z.boolean().optional(),
					}),
				)
				.optional(),
			path: z.string().optional(),
			per_page: z.int().optional(),
			to: z.int().nullable().optional(),
			total: z.int().optional(),
		})
		.optional(),
});
const redirectscreateResult = z.object({
	data: z.object({
		id: z.int(),
		sources: z
			.array(
				z.object({
					id: z.int(),
					url: z.string().optional(),
					regex: z.boolean().optional(),
					paused: z.boolean().optional(),
				}),
			)
			.optional(),
		domains: z
			.array(
				z.object({
					id: z.int(),
					fqdn: z.string().optional(),
					is_root_domain: z.boolean().optional(),
					hsts: z.boolean().optional(),
					prevent_foreign_embedding: z.boolean().optional(),
					referrer_policy: z.string().optional(),
					settings: z
						.object({
							waf: z.object({ status: z.string().optional() }).optional(),
							hsts: z.object({ status: z.string().optional() }).optional(),
							prevent_foreign_embedding: z
								.object({ status: z.string().optional() })
								.optional(),
							acme_profile_shortlived: z
								.object({ status: z.string().optional() })
								.optional(),
							referrer_policy: z
								.object({ status: z.string().optional() })
								.optional(),
							robots_txt: z
								.object({ status: z.string().optional() })
								.optional(),
						})
						.optional(),
					dns: z
						.object({
							verified: z.boolean().optional(),
							required_settings: z
								.array(
									z.object({
										type: z.string().optional(),
										name: z.string().optional(),
										value: z.string().optional(),
									}),
								)
								.optional(),
							automatic_dns: z
								.object({
									available: z.boolean().optional(),
									apply_url: z.string().nullable().optional(),
								})
								.optional(),
						})
						.optional(),
					ssl: z.object({ active: z.boolean().optional() }).optional(),
					created_at: z.string().optional(),
					updated_at: z.string().optional(),
				}),
			)
			.optional(),
		destination: z.string().optional(),
		redirect_type: z.string().optional(),
		keep_query_string: z.boolean().optional(),
		uri_forwarding: z.boolean().optional(),
		tracking: z.boolean().optional(),
		paused: z.boolean().optional(),
		tags: z.array(z.string()).optional(),
		notes: z.string().nullable().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	}),
});
const redirectsimportRowsResult = z.object({
	data: z.object({
		id: z.int(),
		status: z.string().optional(),
		total_rows: z.int().optional(),
		success_rows: z.int().optional(),
		error_rows: z.int().optional(),
		pending_rows: z.int().optional(),
		apply_suggestions: z.boolean().optional(),
		errors: z.array(z.string()).optional(),
		finished_at: z.string().nullable().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	}),
});
const emailForwardslistResult = z.object({
	data: z.array(
		z.object({
			id: z.int(),
			domain: z
				.object({
					id: z.int(),
					fqdn: z.string().optional(),
					is_root_domain: z.boolean().optional(),
					hsts: z.boolean().optional(),
					prevent_foreign_embedding: z.boolean().optional(),
					referrer_policy: z.string().optional(),
					settings: z
						.object({
							waf: z.object({ status: z.string().optional() }).optional(),
							hsts: z.object({ status: z.string().optional() }).optional(),
							prevent_foreign_embedding: z
								.object({ status: z.string().optional() })
								.optional(),
							acme_profile_shortlived: z
								.object({ status: z.string().optional() })
								.optional(),
							referrer_policy: z
								.object({ status: z.string().optional() })
								.optional(),
							robots_txt: z
								.object({ status: z.string().optional() })
								.optional(),
						})
						.optional(),
					dns: z
						.object({
							verified: z.boolean().optional(),
							required_settings: z.array(z.string()).optional(),
							automatic_dns: z
								.object({
									available: z.boolean().optional(),
									apply_url: z.string().nullable().optional(),
								})
								.optional(),
						})
						.optional(),
					ssl: z.object({ active: z.boolean().optional() }).optional(),
					created_at: z.string().optional(),
					updated_at: z.string().optional(),
				})
				.optional(),
			alias: z.string().optional(),
			destination: z.string().optional(),
			created_at: z.string().optional(),
			updated_at: z.string().optional(),
		}),
	),
	links: z
		.object({
			first: z.string().optional(),
			last: z.string().optional(),
			prev: z.string().nullable().optional(),
			next: z.string().nullable().optional(),
		})
		.optional(),
	meta: z
		.object({
			current_page: z.int().optional(),
			from: z.int().nullable().optional(),
			last_page: z.int().optional(),
			links: z
				.array(
					z.object({
						url: z.string().nullable(),
						label: z.string().optional(),
						page: z.union([z.int(), z.string()]).nullable().optional(),
						active: z.boolean().optional(),
					}),
				)
				.optional(),
			path: z.string().optional(),
			per_page: z.int().optional(),
			to: z.int().nullable().optional(),
			total: z.int().optional(),
		})
		.optional(),
});
const emailForwardscreateResult = z.object({
	data: z.object({
		id: z.int(),
		domain: z
			.object({
				id: z.int(),
				fqdn: z.string().optional(),
				is_root_domain: z.boolean().optional(),
				hsts: z.boolean().optional(),
				prevent_foreign_embedding: z.boolean().optional(),
				referrer_policy: z.string().optional(),
				settings: z
					.object({
						waf: z.object({ status: z.string().optional() }).optional(),
						hsts: z.object({ status: z.string().optional() }).optional(),
						prevent_foreign_embedding: z
							.object({ status: z.string().optional() })
							.optional(),
						acme_profile_shortlived: z
							.object({ status: z.string().optional() })
							.optional(),
						referrer_policy: z
							.object({ status: z.string().optional() })
							.optional(),
						robots_txt: z.object({ status: z.string().optional() }).optional(),
					})
					.optional(),
				dns: z
					.object({
						verified: z.boolean().optional(),
						required_settings: z.array(z.string()).optional(),
						automatic_dns: z
							.object({
								available: z.boolean().optional(),
								apply_url: z.string().nullable().optional(),
							})
							.optional(),
					})
					.optional(),
				ssl: z.object({ active: z.boolean().optional() }).optional(),
				created_at: z.string().optional(),
				updated_at: z.string().optional(),
			})
			.optional(),
		alias: z.string().optional(),
		destination: z.string().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	}),
});
const emailForwardslogsResult = z.object({
	data: z.array(
		z.object({
			id: z.int(),
			received_at: z.string().optional(),
			updated_at: z.string().optional(),
			email_forward_id: z.int().optional(),
			domain: z.string().optional(),
			recipient: z.string().optional(),
			mail_from: z.string().optional(),
			destination: z.string().optional(),
			subject: z.string().optional(),
			status: z.string().optional(),
			message_id: z.string().optional(),
			source_hostname: z.string().optional(),
			last_event_message: z.string().optional(),
		}),
	),
	links: z
		.object({
			first: z.string().nullable().optional(),
			last: z.string().nullable().optional(),
			prev: z.string().nullable().optional(),
			next: z.string().optional(),
		})
		.optional(),
	meta: z
		.object({
			path: z.string().optional(),
			per_page: z.int().optional(),
			next_cursor: z.string().nullable().optional(),
			prev_cursor: z.string().nullable().optional(),
		})
		.optional(),
	filters: z
		.object({
			start: z.string().optional(),
			end: z.string().optional(),
			query: z.string().nullable().optional(),
		})
		.optional(),
});
const analyticshitsResult = z.object({
	data: z.object({ count: z.int() }),
	filters: z
		.object({
			start: z.string().optional(),
			end: z.string().optional(),
			query: z.string().nullable().optional(),
		})
		.optional(),
});
const analyticstimeSeriesResult = z.object({
	data: z.array(z.object({ key: z.string().optional(), count: z.int() })),
	filters: z
		.object({
			start: z.string().optional(),
			end: z.string().optional(),
			query: z.string().nullable().optional(),
		})
		.optional(),
});
const analyticsdimensionsResult = z.object({
	data: z.array(z.object({ key: z.string().optional(), count: z.int() })),
	meta: z
		.object({
			current_page: z.int().optional(),
			from: z.int().nullable().optional(),
			per_page: z.int().optional(),
			to: z.int().nullable().optional(),
		})
		.optional(),
	filters: z
		.object({
			start: z.string().optional(),
			end: z.string().optional(),
			query: z.string().nullable().optional(),
		})
		.optional(),
});
const analyticsrawResult = z.object({
	data: z.array(
		z.object({
			id: z.union([z.int(), z.string().regex(/^\d+$/)]),
			created_at: z.string().optional(),
			redirect_id: z.int().optional(),
			tracking: z.string().optional(),
			redirect_type: z.string().optional(),
			full_url: z.string().optional(),
			destination_url: z.string().optional(),
			ip: z.string().optional(),
			scheme: z.string().optional(),
			method: z.string().optional(),
			is_crawler: z.int().optional(),
			waf_blocked: z.int().optional(),
			waf_rules: z.string().nullable().optional(),
			continent_name: z.string().optional(),
			continent: z.string().optional(),
			country: z.string().optional(),
			subdivision_name: z.string().optional(),
			subdivision_code: z.string().optional(),
			city: z.string().optional(),
			user_agent: z.string().optional(),
			referer: z.string().optional(),
			referer_host: z.string().optional(),
			browser_name: z.string().optional(),
			operating_system: z.string().optional(),
			platform: z.string().optional(),
			device_type: z.string().optional(),
		}),
	),
	links: z
		.object({
			first: z.string().nullable().optional(),
			last: z.string().nullable().optional(),
			prev: z.string().nullable().optional(),
			next: z.string().optional(),
		})
		.optional(),
	meta: z
		.object({
			path: z.string().optional(),
			per_page: z.int().optional(),
			next_cursor: z.string().nullable().optional(),
			prev_cursor: z.string().nullable().optional(),
		})
		.optional(),
	filters: z
		.object({
			start: z.string().optional(),
			end: z.string().optional(),
			query: z.string().nullable().optional(),
		})
		.optional(),
});
const domainslistResult = z.object({
	data: z.array(
		z.object({
			id: z.int(),
			fqdn: z.string().optional(),
			is_root_domain: z.boolean().optional(),
			hsts: z.boolean().optional(),
			prevent_foreign_embedding: z.boolean().optional(),
			referrer_policy: z.string().optional(),
			settings: z
				.object({
					waf: z.object({ status: z.string().optional() }).optional(),
					hsts: z.object({ status: z.string().optional() }).optional(),
					prevent_foreign_embedding: z
						.object({ status: z.string().optional() })
						.optional(),
					acme_profile_shortlived: z
						.object({ status: z.string().optional() })
						.optional(),
					referrer_policy: z
						.object({ status: z.string().optional() })
						.optional(),
					robots_txt: z.object({ status: z.string().optional() }).optional(),
				})
				.optional(),
			dns: z
				.object({
					verified: z.boolean().optional(),
					required_settings: z.array(z.string()).optional(),
					automatic_dns: z
						.object({
							available: z.boolean().optional(),
							apply_url: z.string().nullable().optional(),
						})
						.optional(),
				})
				.optional(),
			ssl: z.object({ active: z.boolean().optional() }).optional(),
			created_at: z.string().optional(),
			updated_at: z.string().optional(),
		}),
	),
	links: z
		.object({
			first: z.string().optional(),
			last: z.string().optional(),
			prev: z.string().nullable().optional(),
			next: z.string().nullable().optional(),
		})
		.optional(),
	meta: z
		.object({
			current_page: z.int().optional(),
			from: z.int().nullable().optional(),
			last_page: z.int().optional(),
			links: z
				.array(
					z.object({
						url: z.string().nullable(),
						label: z.string().optional(),
						page: z.union([z.int(), z.string()]).nullable().optional(),
						active: z.boolean().optional(),
					}),
				)
				.optional(),
			path: z.string().optional(),
			per_page: z.int().optional(),
			to: z.int().nullable().optional(),
			total: z.int().optional(),
		})
		.optional(),
});
const domainsgetResult = z.object({
	data: z.object({
		id: z.int(),
		fqdn: z.string().optional(),
		is_root_domain: z.boolean().optional(),
		hsts: z.boolean().optional(),
		prevent_foreign_embedding: z.boolean().optional(),
		referrer_policy: z.string().optional(),
		settings: z
			.object({
				waf: z.object({ status: z.string().optional() }).optional(),
				hsts: z.object({ status: z.string().optional() }).optional(),
				prevent_foreign_embedding: z
					.object({ status: z.string().optional() })
					.optional(),
				acme_profile_shortlived: z
					.object({ status: z.string().optional() })
					.optional(),
				referrer_policy: z.object({ status: z.string().optional() }).optional(),
				robots_txt: z.object({ status: z.string().optional() }).optional(),
			})
			.optional(),
		dns: z
			.object({
				verified: z.boolean().optional(),
				required_settings: z.array(z.string()).optional(),
				automatic_dns: z
					.object({
						available: z.boolean().optional(),
						apply_url: z.string().nullable().optional(),
					})
					.optional(),
			})
			.optional(),
		ssl: z.object({ active: z.boolean().optional() }).optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
	}),
});
const domainsconfigureDnsResult = z.object({
	successful: z.boolean(),
	output: z.string().optional(),
});
const teamgetResult = z.object({
	data: z.object({
		id: z.int(),
		name: z.string().optional(),
		summary_frequency: z.string().optional(),
		summary_receivers: z.string().nullable().optional(),
		hostnames: z
			.object({ current: z.int().optional(), limit: z.int().optional() })
			.optional(),
		hits: z
			.object({
				current: z.string().nullable().optional(),
				projected: z.string().nullable().optional(),
				limit: z.int().optional(),
			})
			.optional(),
		users: z
			.object({ current: z.int().optional(), limit: z.int().optional() })
			.optional(),
		nameservers: z.array(z.string()).optional(),
		settings: z
			.object({
				broken_destination_monitor: z
					.object({ status: z.string().optional() })
					.optional(),
				flatten: z.object({ status: z.string().optional() }).optional(),
				waf: z.object({ status: z.string().optional() }).optional(),
				hsts: z.object({ status: z.string().optional() }).optional(),
				prevent_foreign_embedding: z
					.object({ status: z.string().optional() })
					.optional(),
				acme_profile_shortlived: z
					.object({ status: z.string().optional() })
					.optional(),
				referrer_policy: z
					.object({
						status: z.string().optional(),
						value: z.string().optional(),
					})
					.optional(),
				robots_txt: z.object({ status: z.string().optional() }).optional(),
			})
			.optional(),
	}),
});
const toolstestResult = z.union([
	z.object({
		url: z.string(),
		status_code: z.int().nullable().optional(),
		status: z.string().optional(),
		redirect: z
			.object({
				to: z.string().nullable(),
				via_redirect_pizza: z.boolean(),
				hsts: z.boolean(),
				prevent_foreign_embedding: z.boolean(),
				removed_hops: z.boolean(),
			})
			.nullable()
			.optional(),
		headers: z
			.object({
				Location: z.string().optional(),
				'Content-Type': z.string().optional(),
				Server: z.string().optional(),
				Date: z.string().optional(),
			})
			.optional(),
		duration: z.number().nullable().optional(),
		probe: z
			.object({
				name: z.string(),
				location: z.string(),
				city: z.string(),
				country: z.string(),
				continent: z.string(),
			})
			.nullable()
			.optional(),
		explanation: z.string().optional(),
		error: z.string().nullable().optional(),
		next_test_url: z.string().nullable().optional(),
	}),
	z.object({
		url: z.string(),
		status_code: z.int().nullable().optional(),
		status: z.string().optional(),
		redirect: z.string().nullable().optional(),
		headers: z
			.object({
				'Content-Type': z.string().optional(),
				Server: z.string().optional(),
				Date: z.string().optional(),
			})
			.optional(),
		duration: z.number().nullable().optional(),
		probe: z
			.object({
				name: z.string(),
				location: z.string(),
				city: z.string(),
				country: z.string(),
				continent: z.string(),
			})
			.nullable()
			.optional(),
		explanation: z.string().optional(),
		error: z.string().nullable().optional(),
		next_test_url: z.string().nullable().optional(),
	}),
	z.object({
		url: z.string(),
		status_code: z.string().nullable().optional(),
		status: z.string().optional(),
		redirect: z.string().nullable().optional(),
		headers: z.record(z.string(), z.json()).optional(),
		duration: z.string().nullable().optional(),
		probe: z.string().nullable().optional(),
		explanation: z.string().optional(),
		error: z.string().nullable().optional(),
		next_test_url: z.string().nullable().optional(),
	}),
]);
const toolsqrResult = z.object({
	url: z.string(),
	image: z.string().optional(),
	destination: z.string().optional(),
	filename: z.string().optional(),
});
const userslistResult = z.object({
	data: z.array(
		z.object({
			id: z.int(),
			email: z.string().optional(),
			role: z.string().optional(),
			status: z.string().optional(),
			access_type: z.string().optional(),
			tags: z.array(z.string()).optional(),
			created_at: z.string().nullable().optional(),
		}),
	),
	links: z
		.object({
			first: z.string().optional(),
			last: z.string().optional(),
			prev: z.string().nullable().optional(),
			next: z.string().nullable().optional(),
		})
		.optional(),
	meta: z
		.object({
			current_page: z.int().optional(),
			from: z.int().nullable().optional(),
			last_page: z.int().optional(),
			links: z
				.array(
					z.object({
						url: z.string().nullable(),
						label: z.string().optional(),
						page: z.union([z.int(), z.string()]).nullable().optional(),
						active: z.boolean().optional(),
					}),
				)
				.optional(),
			path: z.string().optional(),
			per_page: z.int().optional(),
			to: z.int().nullable().optional(),
			total: z.int().optional(),
		})
		.optional(),
});
const usersinviteResult = z.object({
	data: z.object({
		id: z.int(),
		email: z.string().optional(),
		role: z.string().optional(),
		status: z.string().optional(),
		access_type: z.string().optional(),
		tags: z.array(z.string()).optional(),
		created_at: z.string().nullable().optional(),
	}),
});

const operations = {
	'redirects.list': operation(
		'redirects.list',
		'GET',
		'/redirects',
		z.strictObject({
			page: z.int().positive().optional(),
			per_page: z.int().min(1).max(100).optional(),
			query: z.string().min(1).optional(),
		}),
		redirectslistResult,
		'read',
		'List all redirects.',
	),
	'redirects.create': operation(
		'redirects.create',
		'POST',
		'/redirects',
		z.strictObject({
			sources: z.array(z.string().min(1)).min(1),
			destination: z.string().min(1),
			redirect_type: z.enum([
				'permanent',
				'temporary',
				'permanent:308',
				'temporary:307',
				'frame',
				'meta-refresh',
			]),
			uri_forwarding: z.boolean().optional(),
			keep_query_string: z.boolean().optional(),
			tracking: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			notes: z.string().optional(),
			merge: z.boolean().optional(),
			upsert: z.boolean().optional(),
		}),
		redirectscreateResult,
		'destructive',
		'Create a redirect.',
	),
	'redirects.importRows': operation(
		'redirects.importRows',
		'POST',
		'/redirects/import',
		z.strictObject({
			rows: z.union([z.string().min(1), z.array(redirectRow).min(1)]),
			apply_suggestions: z.boolean().optional(),
		}),
		redirectsimportRowsResult,
		'destructive',
		'Import redirect rows or CSV and overwrite matching sources.',
	),
	'redirects.getImport': operation(
		'redirects.getImport',
		'GET',
		'/redirects/imports/{id}',
		z.strictObject({ id: z.int().positive() }),
		redirectsimportRowsResult,
		'read',
		'Retrieve an import.',
	),
	'redirects.get': operation(
		'redirects.get',
		'GET',
		'/redirects/{id}',
		z.strictObject({ id: z.int().positive() }),
		redirectscreateResult,
		'read',
		'Retrieve a redirect.',
	),
	'redirects.update': operation(
		'redirects.update',
		'PUT',
		'/redirects/{id}',
		z.strictObject({
			id: z.int().positive(),
			sources: z.array(z.string().min(1)).min(1),
			destination: z.string().min(1),
			redirect_type: z.enum([
				'permanent',
				'temporary',
				'permanent:308',
				'temporary:307',
				'frame',
				'meta-refresh',
			]),
			uri_forwarding: z.boolean().optional(),
			keep_query_string: z.boolean().optional(),
			tracking: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			notes: z.string().optional(),
		}),
		redirectscreateResult,
		'destructive',
		'Update a redirect.',
	),
	'redirects.delete': operation(
		'redirects.delete',
		'DELETE',
		'/redirects/{id}',
		z.strictObject({ id: z.int().positive() }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete redirect.',
	),
	'redirects.pause': operation(
		'redirects.pause',
		'POST',
		'/redirects/{id}/pause',
		z.strictObject({ id: z.int().positive() }),
		z.object({ status: z.literal(204) }),
		'write',
		'Pause a redirect.',
	),
	'redirects.resume': operation(
		'redirects.resume',
		'POST',
		'/redirects/{id}/resume',
		z.strictObject({ id: z.int().positive() }),
		z.object({ status: z.literal(204) }),
		'write',
		'Resume a redirect.',
	),
	'redirects.pauseSource': operation(
		'redirects.pauseSource',
		'POST',
		'/redirects/{redirect_id}/sources/{source_id}/pause',
		z.strictObject({
			redirect_id: z.int().positive(),
			source_id: z.int().positive(),
		}),
		z.object({ status: z.literal(204) }),
		'write',
		'Pause a source URL.',
	),
	'redirects.resumeSource': operation(
		'redirects.resumeSource',
		'POST',
		'/redirects/{redirect_id}/sources/{source_id}/resume',
		z.strictObject({
			redirect_id: z.int().positive(),
			source_id: z.int().positive(),
		}),
		z.object({ status: z.literal(204) }),
		'write',
		'Resume a source URL.',
	),
	'emailForwards.list': operation(
		'emailForwards.list',
		'GET',
		'/email-forwards',
		z.strictObject({
			page: z.int().positive().optional(),
			per_page: z.int().min(1).max(100).optional(),
		}),
		emailForwardslistResult,
		'read',
		'List all email forwards.',
	),
	'emailForwards.create': operation(
		'emailForwards.create',
		'POST',
		'/email-forwards',
		z.strictObject({
			alias: z.string().min(1),
			domain: z.string().min(1),
			destination: z.email(),
		}),
		emailForwardscreateResult,
		'destructive',
		'Create an email forward.',
	),
	'emailForwards.get': operation(
		'emailForwards.get',
		'GET',
		'/email-forwards/{id}',
		z.strictObject({ id: z.int().positive() }),
		emailForwardscreateResult,
		'read',
		'Retrieve an email forward.',
	),
	'emailForwards.update': operation(
		'emailForwards.update',
		'PUT',
		'/email-forwards/{id}',
		z.strictObject({ id: z.int().positive(), destination: z.email() }),
		emailForwardscreateResult,
		'destructive',
		'Update an email forward.',
	),
	'emailForwards.delete': operation(
		'emailForwards.delete',
		'DELETE',
		'/email-forwards/{id}',
		z.strictObject({ id: z.int().positive() }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete an email forward.',
	),
	'emailForwards.logs': operation(
		'emailForwards.logs',
		'GET',
		'/email-forwards/logs',
		z
			.strictObject({
				start: date.optional(),
				end: date.optional(),
				query: z.string().min(1).optional(),
				cursor: z.string().min(1).optional(),
				per_page: z.int().min(1).max(100).optional(),
			})
			.refine((v) => !v.start || !v.end || v.start < v.end),
		emailForwardslogsResult,
		'read',
		'List email forward logs.',
	),
	'analytics.hits': operation(
		'analytics.hits',
		'GET',
		'/analytics/hits',
		z
			.strictObject({
				start: date.optional(),
				end: date.optional(),
				query: z.string().min(1).optional(),
			})
			.refine((v) => !v.start || !v.end || v.start < v.end),
		analyticshitsResult,
		'read',
		'Get total hits.',
	),
	'analytics.timeSeries': operation(
		'analytics.timeSeries',
		'GET',
		'/analytics/time-series',
		z
			.strictObject({
				start: date.optional(),
				end: date.optional(),
				query: z.string().min(1).optional(),
			})
			.refine((v) => !v.start || !v.end || v.start < v.end),
		analyticstimeSeriesResult,
		'read',
		'Get time series data.',
	),
	'analytics.dimensions': operation(
		'analytics.dimensions',
		'GET',
		'/analytics/dimensions/{dimension}',
		z
			.strictObject({
				dimension: z.enum([
					'redirects',
					'sources',
					'countries',
					'referers',
					'referer-hosts',
					'traffic-types',
					'schemes',
					'device-types',
					'full-urls',
				]),
				start: date.optional(),
				end: date.optional(),
				query: z.string().min(1).optional(),
				page: z.int().positive().optional(),
				per_page: z.int().min(1).max(100).optional(),
			})
			.refine((v) => !v.start || !v.end || v.start < v.end),
		analyticsdimensionsResult,
		'read',
		'Break down traffic by a named dimension.',
	),
	'analytics.raw': operation(
		'analytics.raw',
		'GET',
		'/analytics/raw',
		z
			.strictObject({
				start: date.optional(),
				end: date.optional(),
				query: z.string().min(1).optional(),
				cursor: z.string().min(1).optional(),
				per_page: z.int().min(1).max(100).optional(),
			})
			.refine((v) => !v.start || !v.end || v.start < v.end),
		analyticsrawResult,
		'read',
		'Read individual hits with cursor pagination.',
	),
	'domains.list': operation(
		'domains.list',
		'GET',
		'/domains',
		z.strictObject({
			page: z.int().positive().optional(),
			per_page: z.int().min(1).max(100).optional(),
			query: z.string().min(1).optional(),
		}),
		domainslistResult,
		'read',
		'List all domains.',
	),
	'domains.get': operation(
		'domains.get',
		'GET',
		'/domains/{id}',
		z.strictObject({ id: z.int().positive() }),
		domainsgetResult,
		'read',
		'Retrieve a domain.',
	),
	'domains.update': operation(
		'domains.update',
		'PATCH',
		'/domains/{id}',
		z
			.strictObject({
				id: z.int().positive(),
				waf: z
					.strictObject({
						status: z.enum(['inherit', 'enabled', 'disabled']).optional(),
					})
					.optional(),
				hsts: z
					.strictObject({
						status: z.enum(['inherit', 'enabled', 'disabled']).optional(),
						max_age: z.int().optional(),
						include_subdomains: z.boolean().optional(),
						preload: z.boolean().optional(),
					})
					.optional(),
				prevent_foreign_embedding: z
					.strictObject({
						status: z.enum(['inherit', 'enabled', 'disabled']).optional(),
					})
					.optional(),
				acme_profile_shortlived: z
					.strictObject({
						status: z.enum(['inherit', 'enabled', 'disabled']).optional(),
						mode: z.enum(['strict', 'preferred']).optional(),
					})
					.optional(),
				referrer_policy: z
					.strictObject({
						status: z.enum(['inherit', 'enabled', 'disabled']).optional(),
						value: z.string().optional(),
					})
					.optional(),
				robots_txt: z
					.strictObject({
						status: z.enum(['inherit', 'enabled', 'disabled']).optional(),
						type: z.string().optional(),
					})
					.optional(),
			})
			.refine((v) =>
				Object.entries(v).some(
					([key, value]) => key !== 'id' && value !== undefined,
				),
			),
		domainsgetResult,
		'destructive',
		'Update a domain.',
	),
	'domains.delete': operation(
		'domains.delete',
		'DELETE',
		'/domains/{id}',
		z.strictObject({ id: z.int().positive() }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete a domain.',
	),
	'domains.checkDns': operation(
		'domains.checkDns',
		'POST',
		'/domains/{id}/check-dns',
		z.strictObject({ id: z.int().positive() }),
		domainsgetResult,
		'write',
		'Check DNS Propagation.',
	),
	'domains.configureDns': operation(
		'domains.configureDns',
		'POST',
		'/domains/{id}/automatic-dns',
		z.strictObject({ id: z.int().positive() }),
		domainsconfigureDnsResult,
		'destructive',
		'Apply DNS changes at the connected provider.',
	),
	'team.get': operation(
		'team.get',
		'GET',
		'/team',
		z.strictObject({}),
		teamgetResult,
		'read',
		'Get team details.',
	),
	'team.update': operation(
		'team.update',
		'PATCH',
		'/team',
		z
			.strictObject({
				name: z.string().min(1).optional(),
				summary_frequency: z
					.enum(['none', 'daily', 'weekly', 'monthly'])
					.optional(),
				summary_receivers: z.string().optional(),
				broken_destination_monitor: z
					.strictObject({ status: z.enum(['enabled', 'disabled']).optional() })
					.optional(),
				flatten: z
					.strictObject({ status: z.enum(['enabled', 'disabled']).optional() })
					.optional(),
				waf: z
					.strictObject({ status: z.enum(['enabled', 'disabled']).optional() })
					.optional(),
				hsts: z
					.strictObject({
						status: z.enum(['enabled', 'disabled']).optional(),
						max_age: z.int().optional(),
						include_subdomains: z.boolean().optional(),
						preload: z.boolean().optional(),
					})
					.optional(),
				prevent_foreign_embedding: z
					.strictObject({ status: z.enum(['enabled', 'disabled']).optional() })
					.optional(),
				acme_profile_shortlived: z
					.strictObject({
						status: z.enum(['enabled', 'disabled']).optional(),
						mode: z.enum(['strict', 'preferred']).optional(),
					})
					.optional(),
				referrer_policy: z
					.strictObject({
						status: z.enum(['enabled', 'disabled']).optional(),
						value: z.string().optional(),
					})
					.optional(),
				robots_txt: z
					.strictObject({
						status: z.enum(['enabled', 'disabled']).optional(),
						type: z.string().optional(),
					})
					.optional(),
			})
			.refine((v) =>
				Object.entries(v).some(
					([key, value]) => key !== 'id' && value !== undefined,
				),
			),
		teamgetResult,
		'destructive',
		'Update team settings.',
	),
	'tools.test': operation(
		'tools.test',
		'GET',
		'/tester',
		z.strictObject({ url: z.httpUrl() }),
		toolstestResult,
		'read',
		'Test one redirect hop and return the next URL.',
	),
	'tools.qr': operation(
		'tools.qr',
		'GET',
		'/qr',
		z.strictObject({ url: z.httpUrl(), format: z.literal('json').optional() }),
		toolsqrResult,
		'read',
		'Generate a QR code as JSON.',
	),
	'users.list': operation(
		'users.list',
		'GET',
		'/users',
		z.strictObject({
			page: z.int().positive().optional(),
			per_page: z.int().min(1).max(100).optional(),
		}),
		userslistResult,
		'read',
		'List team members.',
	),
	'users.invite': operation(
		'users.invite',
		'POST',
		'/users',
		z.strictObject({
			email: z.email(),
			role: z.enum(['owner', 'member', 'readonly', 'billing']),
			access_type: z.enum(['all', 'allowed', 'restricted']).optional(),
			tags: z.array(z.string()).optional(),
		}),
		usersinviteResult,
		'destructive',
		'Invite a team member.',
	),
	'users.update': operation(
		'users.update',
		'PATCH',
		'/users/{id}',
		z.strictObject({
			id: z.int().positive(),
			role: z.enum(['owner', 'member', 'readonly', 'billing']),
			access_type: z.enum(['all', 'allowed', 'restricted']),
			tags: z.array(z.string()).optional(),
		}),
		usersinviteResult,
		'destructive',
		'Update a team member.',
	),
	'users.delete': operation(
		'users.delete',
		'DELETE',
		'/users/{id}',
		z.strictObject({ id: z.int().positive() }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete a team member.',
	),
};
export const redirectpizzaEndpoints = {
	redirects: {
		list: operations['redirects.list'].endpoint,
		create: operations['redirects.create'].endpoint,
		importRows: operations['redirects.importRows'].endpoint,
		getImport: operations['redirects.getImport'].endpoint,
		get: operations['redirects.get'].endpoint,
		update: operations['redirects.update'].endpoint,
		delete: operations['redirects.delete'].endpoint,
		pause: operations['redirects.pause'].endpoint,
		resume: operations['redirects.resume'].endpoint,
		pauseSource: operations['redirects.pauseSource'].endpoint,
		resumeSource: operations['redirects.resumeSource'].endpoint,
	},
	emailForwards: {
		list: operations['emailForwards.list'].endpoint,
		create: operations['emailForwards.create'].endpoint,
		get: operations['emailForwards.get'].endpoint,
		update: operations['emailForwards.update'].endpoint,
		delete: operations['emailForwards.delete'].endpoint,
		logs: operations['emailForwards.logs'].endpoint,
	},
	analytics: {
		hits: operations['analytics.hits'].endpoint,
		timeSeries: operations['analytics.timeSeries'].endpoint,
		dimensions: operations['analytics.dimensions'].endpoint,
		raw: operations['analytics.raw'].endpoint,
	},
	domains: {
		list: operations['domains.list'].endpoint,
		get: operations['domains.get'].endpoint,
		update: operations['domains.update'].endpoint,
		delete: operations['domains.delete'].endpoint,
		checkDns: operations['domains.checkDns'].endpoint,
		configureDns: operations['domains.configureDns'].endpoint,
	},
	team: {
		get: operations['team.get'].endpoint,
		update: operations['team.update'].endpoint,
	},
	tools: {
		test: operations['tools.test'].endpoint,
		qr: operations['tools.qr'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		invite: operations['users.invite'].endpoint,
		update: operations['users.update'].endpoint,
		delete: operations['users.delete'].endpoint,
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
export const redirectpizzaEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const redirectpizzaEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const redirectpizzaEndpointInputSchemas = project('input');
export const redirectpizzaEndpointOutputSchemas = project('output');
