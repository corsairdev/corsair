import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|^\s|\s$|[\\/%?#\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** A virtual key goes by its hash. The key itself is a secret and has no place in an argument. */
const keyId = z
	.string()
	.regex(
		/^[a-f0-9]{64}$/,
		'Give the id of the key, which keys.list calls token',
	);
/** A length of time as LiteLLM writes it. */
const span = z
	.string()
	.regex(/^[1-9]\d*(s|m|h|d|w|mo)$/, 'Write it as 30m, 24h, 7d or 1mo');
/** Names the server reads as settings: which guardrails run, where questions and answers are logged, which routes are open. */
const settings =
	/^(_|litellm_|user_api_|pillar_)|guardrail|callback|logging|passthrough|budget|_limit|^(tags|inherited_tags|policies|prompts|model_config|model_info|headers|secret_manager_settings|service_account_id|priority|max_iterations|key_expiry_alert_days|disable_fallbacks|enforced_.*|allowed_.*|denied_.*|enable_.*|require_.*|throttle_.*|default_estimated_.*|rpm_limit_type|tpm_limit_type|team_member_.*|billing_agent_id|agent_id|scim_active|password_reset_required|soft_budget_alerting_emails|zguard_policy_id|profile_(id|name)|model_tpm_limit_counts_cached_tokens)$/i;
const notes = z
	.record(z.string(), z.union([z.string(), z.number()]))
	.refine(
		(value) => !Object.keys(value).some((name) => settings.test(name)),
		'LiteLLM reads one of these names as a setting. Choose another name',
	);
/** An amount above 0, because the server skips a 0 without a word. */
const more = z.number().positive();
/** The server cuts an id at ".v" and "_v", wherever they stand: greeting.v2 and welcome_video mean greeting and welcome, also when it deletes. */
const prompt = z
	.string()
	.min(1)
	.regex(
		/^(?!.*[._]v|\.{1,2}$)[^\\/%?#\s]+$/,
		'LiteLLM cuts an id at ".v" and "_v", so give one without them. prompts.getVersion reads one version',
	);

export const litellmEndpointInputSchemas = {
	'models.list': z.strictObject({
		team_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this team, from teams.list'),
	}),
	'models.listDeployments': z.strictObject({
		model: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only this model, by the name in the model field of the breakdown',
			),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 50'),
		search: z.string().min(1).optional().describe('Part of the name or id'),
		blocked: z
			.boolean()
			.optional()
			.describe('true gives only stopped deployments, false only the others'),
		access_group: z
			.string()
			.min(1)
			.optional()
			.describe('Only deployments in this access group'),
	}),
	'models.listDeprecations': z.strictObject({
		warn_within_days: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Days to look ahead'),
	}),
	'models.getGroups': z.strictObject({
		model_group: z
			.string()
			.min(1)
			.optional()
			.describe('Only this model name, from models.list'),
	}),
	'credentials.list': z.strictObject({}),
	'credentials.delete': z.strictObject({
		credential_name: segment.describe(
			'Name of the credential, from credentials.list',
		),
	}),
	'health.listChecks': z.strictObject({
		model: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only this model, by the name in the model field of the breakdown',
			),
		status_filter: z
			.enum(['healthy', 'unhealthy'])
			.optional()
			.describe('Only checks with this result'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000. Left out, 100'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Records to leave out at the start'),
	}),
	'health.listLatest': z.strictObject({}),
	'keys.create': z.strictObject({
		key: z
			.string()
			.regex(
				/^sk-[\w-]{24,}$/,
				'Start with sk- and add at least 24 letters and digits',
			)
			.describe(
				'The value of the new key: sk- and at least 24 letters and digits from a random generator, not made up. Keep it, because no reply shows it again',
			),
		key_alias: z.string().min(1).describe('Name, which no other key has'),
		models: z
			.array(z.string().min(1))
			.min(1)
			.describe(
				'Names of the models the key can use, from models.list. all-proxy-models means every model, and all-team-models those of its team, which only a key of a team can have',
			),
		max_budget: z
			.number()
			.min(0)
			.nullable()
			.describe(
				'Most the key can spend, in US dollars, until the budget starts again. null means no limit, unless the config of the server has one for this. 0 stops all spending',
			),
		budget_duration: span
			.optional()
			.describe(
				'How often the budget starts again. Left out, it never does (24h, 7d or 1mo)',
			),
		rpm_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Requests a minute. null means no limit, 0 means none are let through',
			),
		tpm_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Tokens a minute. null means no limit, 0 means none are let through',
			),
		duration: span
			.nullable()
			.describe(
				'How long the key works. null means until someone deletes it (24h, 7d or 1mo)',
			),
		max_parallel_requests: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Requests at the same time. null means no limit'),
		metadata: notes
			.optional()
			.describe(
				'Your own notes as names with texts or numbers. No secrets, because the members can read them. Names LiteLLM reads as settings, such as guardrails, tags or logging, are refused',
			),
		user_id: z
			.string()
			.min(1)
			.optional()
			.describe('User the key belongs to, from users.list'),
		team_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Team the key belongs to, from teams.list. The limits of the team count too',
			),
	}),
	'keys.createServiceAccount': z.strictObject({
		team_id: z
			.string()
			.min(1)
			.describe('Team the key belongs to, from teams.list'),
		key: z
			.string()
			.regex(
				/^sk-[\w-]{24,}$/,
				'Start with sk- and add at least 24 letters and digits',
			)
			.describe(
				'The value of the new key: sk- and at least 24 letters and digits from a random generator, not made up. Keep it, because no reply shows it again',
			),
		key_alias: z.string().min(1).describe('Name, which no other key has'),
		models: z
			.array(z.string().min(1))
			.min(1)
			.describe(
				'Names of the models the key can use, from models.list. all-proxy-models means every model, and all-team-models those of its team, which only a key of a team can have',
			),
		max_budget: z
			.number()
			.min(0)
			.nullable()
			.describe(
				'Most the key can spend, in US dollars, until the budget starts again. null means no limit, unless the config of the server has one for this. 0 stops all spending',
			),
		budget_duration: span
			.optional()
			.describe(
				'How often the budget starts again. Left out, it never does (24h, 7d or 1mo)',
			),
		rpm_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Requests a minute. null means no limit, 0 means none are let through',
			),
		tpm_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Tokens a minute. null means no limit, 0 means none are let through',
			),
		duration: span
			.nullable()
			.describe(
				'How long the key works. null means until someone deletes it (24h, 7d or 1mo)',
			),
		max_parallel_requests: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Requests at the same time. null means no limit'),
		metadata: notes
			.optional()
			.describe(
				'Your own notes as names with texts or numbers. No secrets, because the members can read them. Names LiteLLM reads as settings, such as guardrails, tags or logging, are refused',
			),
	}),
	'keys.update': z
		.strictObject({
			key: keyId.describe(
				'Id of the key: the hash that keys.list gives as token. Never the key itself',
			),
			key_alias: z
				.string()
				.min(1)
				.optional()
				.describe('New name, which no other key has'),
			models: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Names of the models the key can use, from models.list. all-proxy-models means every model, and all-team-models those of its team. The whole new list',
				),
			max_budget: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'New limit for what the key can spend, in US dollars. null takes the limit away. 0 stops all spending',
				),
			budget_duration: span
				.optional()
				.describe('How often the budget starts again (24h, 7d or 1mo)'),
			rpm_limit: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Requests a minute. null takes the limit away, 0 lets none through',
				),
			tpm_limit: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Tokens a minute. null takes the limit away, 0 lets none through',
				),
			duration: span
				.optional()
				.describe('How long the key works from now on (24h, 7d or 1mo)'),
			max_parallel_requests: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Requests at the same time. null takes the limit away'),
		})
		.refine(
			({ key: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'keys.delete': z.strictObject({
		keys: z.array(keyId).min(1).describe('Ids of the keys, from keys.list'),
	}),
	'keys.get': z.strictObject({
		key: keyId.describe(
			'Id of the key: the hash that keys.list gives as token. Never the key itself',
		),
	}),
	'keys.resetSpend': z.strictObject({
		key: keyId.describe(
			'Id of the key: the hash that keys.list gives as token. Never the key itself',
		),
		reset_to: z
			.number()
			.min(0)
			.describe(
				'Amount to put in as spent, in US dollars. It cannot be more than was spent',
			),
	}),
	'keys.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 10'),
		user_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this user, from users.list'),
		team_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this team, from teams.list'),
		key_alias: z
			.string()
			.min(1)
			.optional()
			.describe('Only keys with this name'),
		search: z.string().min(1).optional().describe('Part of the name or id'),
		status: z
			.enum(['active', 'expired', 'revoked', 'deleted'])
			.optional()
			.describe(
				'Only keys in this state. revoked gives the blocked ones. Left out, all but the deleted ones',
			),
	}),
	'keys.block': z.strictObject({
		key: keyId.describe(
			'Id of the key: the hash that keys.list gives as token. Never the key itself',
		),
	}),
	'keys.unblock': z.strictObject({
		key: keyId.describe(
			'Id of the key: the hash that keys.list gives as token. Never the key itself',
		),
	}),
	'users.create': z.strictObject({
		user_id: z
			.string()
			.min(1)
			.optional()
			.describe('Your own id for the person. Left out, the server makes one'),
		user_email: z
			.email()
			.optional()
			.describe('Email address, which no other user has'),
		user_alias: z.string().min(1).optional().describe('Name to show'),
		user_role: z
			.enum([
				'internal_user',
				'internal_user_viewer',
				'proxy_admin',
				'proxy_admin_viewer',
			])
			.describe(
				'internal_user makes and sees own keys, internal_user_viewer only looks, proxy_admin controls the whole proxy, proxy_admin_viewer sees everything',
			),
		models: z
			.array(z.string().min(1))
			.min(1)
			.describe(
				'Names of the models the person can use, from models.list. all-proxy-models means every model, and no-default-models none outside of teams',
			),
		max_budget: z
			.number()
			.min(0)
			.nullable()
			.describe(
				'Most the person can spend, in US dollars, until the budget starts again. null means no limit, unless the config of the server has one for this. 0 stops all spending',
			),
		budget_duration: span
			.optional()
			.describe(
				'How often the budget starts again. Left out, it never does (24h, 7d or 1mo)',
			),
		rpm_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Requests a minute. null means no limit, 0 means none are let through',
			),
		tpm_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Tokens a minute. null means no limit, 0 means none are let through',
			),
		metadata: notes
			.optional()
			.describe(
				'Your own notes as names with texts or numbers. No secrets, because the members can read them. Names LiteLLM reads as settings, such as guardrails, tags or logging, are refused',
			),
	}),
	'users.get': z.strictObject({
		user_id: z.string().min(1).describe('Only this user, from users.list'),
	}),
	'users.update': z
		.strictObject({
			user_id: z.string().min(1).describe('User, from users.list'),
			user_email: z.email().optional().describe('New email address'),
			user_alias: z.string().min(1).optional().describe('New name to show'),
			models: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Names of the models the person can use, from models.list. all-proxy-models means every model, and no-default-models none outside of teams. The whole new list',
				),
			max_budget: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'New limit for what the person can spend, in US dollars. null takes the limit away. 0 stops all spending',
				),
			budget_duration: span
				.optional()
				.describe('How often the budget starts again (24h, 7d or 1mo)'),
			rpm_limit: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Requests a minute. null takes the limit away, 0 lets none through',
				),
			tpm_limit: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Tokens a minute. null takes the limit away, 0 lets none through',
				),
		})
		.refine(
			({ user_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'users.setRole': z.strictObject({
		user_id: z.string().min(1).describe('User, from users.list'),
		user_role: z
			.enum([
				'internal_user',
				'internal_user_viewer',
				'proxy_admin',
				'proxy_admin_viewer',
			])
			.describe(
				'internal_user makes and sees own keys, internal_user_viewer only looks, proxy_admin controls the whole proxy, proxy_admin_viewer sees everything',
			),
	}),
	'users.list': z.strictObject({
		role: z
			.enum([
				'internal_user',
				'internal_user_viewer',
				'proxy_admin',
				'proxy_admin_viewer',
			])
			.optional()
			.describe('Only people with this role'),
		user_ids: z
			.array(z.string().regex(/^[^,]+$/))
			.min(1)
			.optional()
			.describe('Only these users'),
		user_email: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the email address'),
		search: z.string().min(1).optional().describe('Part of the name or id'),
		team: z
			.string()
			.min(1)
			.optional()
			.describe('Only members of this team, by its id'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 25'),
	}),
	'users.delete': z.strictObject({
		user_ids: z
			.array(z.string().min(1))
			.min(1)
			.describe('Users, from users.list'),
	}),
	'spend.getDaily': z.strictObject({
		start_date: z.iso.date().describe('First day, in UTC'),
		end_date: z.iso.date().describe('Last day, in UTC'),
		model: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only this model, by the name in the model field of the breakdown',
			),
		api_key: keyId
			.optional()
			.describe('Only the key with this id, from keys.list'),
		user_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this user, from users.list'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000. Left out, 1000'),
	}),
	'spend.getTotal': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(31)
			.optional()
			.describe('Records on one page, up to 31. Left out, 7'),
		start_date: z.iso.date().describe('First day, in UTC'),
		end_date: z.iso.date().describe('Last day, in UTC'),
		model: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only this model, by the name in the model field of the breakdown',
			),
		api_key: keyId
			.optional()
			.describe('Only the key with this id, from keys.list'),
		user_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this user, from users.list'),
	}),
	'teams.create': z.strictObject({
		team_alias: z.string().min(1).describe('Name'),
		team_id: z
			.string()
			.min(1)
			.optional()
			.describe('Your own id for it. Left out, the server makes one'),
		models: z
			.array(z.string().min(1))
			.min(1)
			.describe(
				'Names of the models the team can use, from models.list. all-proxy-models means every model',
			),
		max_budget: z
			.number()
			.min(0)
			.nullable()
			.describe(
				'Most the team can spend, in US dollars, until the budget starts again. null means no limit, unless the config of the server has one for this. 0 stops requests once one of them has cost something',
			),
		budget_duration: span
			.optional()
			.describe(
				'How often the budget starts again. Left out, it never does (24h, 7d or 1mo)',
			),
		rpm_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Requests a minute. null means no limit, 0 means none are let through',
			),
		tpm_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Tokens a minute. null means no limit, 0 means none are let through',
			),
		metadata: notes
			.optional()
			.describe(
				'Your own notes as names with texts or numbers. No secrets, because the members can read them. Names LiteLLM reads as settings, such as guardrails, tags or logging, are refused',
			),
	}),
	'teams.update': z
		.strictObject({
			team_id: z.string().min(1).describe('Team, from teams.list'),
			team_alias: z.string().min(1).optional().describe('New name'),
			models: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Names of the models the team can use, from models.list. all-proxy-models means every model. The whole new list',
				),
			max_budget: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'New limit for what the team can spend, in US dollars. null takes the limit away. 0 stops requests once one of them has cost something',
				),
			budget_duration: span
				.optional()
				.describe('How often the budget starts again (24h, 7d or 1mo)'),
			rpm_limit: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Requests a minute. null takes the limit away, 0 lets none through',
				),
			tpm_limit: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Tokens a minute. null takes the limit away, 0 lets none through',
				),
			soft_budget: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Amount that sets off an alert but stops nothing'),
		})
		.refine(
			({ team_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'teams.addMembers': z.strictObject({
		team_id: z.string().min(1).describe('Team, from teams.list'),
		member: z
			.array(
				z.strictObject({
					user_id: z
						.string()
						.min(1)
						.describe(
							'User, from users.list. An id nobody has makes a new user',
						),
				}),
			)
			.min(1)
			.describe('People to add'),
		max_budget_in_team: z
			.number()
			.min(0)
			.nullable()
			.describe(
				'Most each of them can spend in this team, in US dollars. null means the budget the team has for each member, or else only the limit of the team',
			),
		budget_duration: span
			.optional()
			.describe(
				'How often that budget starts again. Left out, it never does (24h, 7d or 1mo)',
			),
	}),
	'teams.removeMember': z.strictObject({
		team_id: z.string().min(1).describe('Team, from teams.list'),
		user_id: z.string().min(1).describe('Member, from teams.listMembers'),
	}),
	'teams.updateMember': z
		.strictObject({
			team_id: z.string().min(1).describe('Team, from teams.list'),
			user_id: z.string().min(1).describe('Member, from teams.listMembers'),
			max_budget_in_team: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Most the person can spend in this team, in US dollars. 0 stops all spending',
				),
			budget_duration: span
				.optional()
				.describe('How often that budget starts again (24h, 7d or 1mo)'),
			rpm_limit: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Requests a minute in this team'),
			tpm_limit: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Tokens a minute in this team'),
		})
		.refine(
			({ team_id: _t, user_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'teams.delete': z.strictObject({
		team_ids: z
			.array(z.string().min(1))
			.min(1)
			.describe('Teams, from teams.list'),
	}),
	'teams.get': z.strictObject({
		team_id: z.string().min(1).describe('Only this team, from teams.list'),
	}),
	'teams.block': z.strictObject({
		team_id: z.string().min(1).describe('Team, from teams.list'),
	}),
	'teams.unblock': z.strictObject({
		team_id: z.string().min(1).describe('Team, from teams.list'),
	}),
	'teams.list': z.strictObject({
		user_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this user, from users.list'),
		team_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this team, from teams.list'),
		team_alias: z.string().min(1).optional().describe('Part of the team name'),
		search: z.string().min(1).optional().describe('Part of the name or id'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 10'),
	}),
	'teams.addModels': z.strictObject({
		team_id: z.string().min(1).describe('Team, from teams.list'),
		models: z
			.array(z.string().min(1))
			.min(1)
			.describe('Models to add, from models.list'),
	}),
	'teams.removeModels': z.strictObject({
		team_id: z.string().min(1).describe('Team, from teams.list'),
		models: z.array(z.string().min(1)).min(1).describe('Models to take away'),
	}),
	'spend.getDailyByTeam': z.strictObject({
		team_ids: z
			.array(z.string().regex(/^[^,]+$/))
			.min(1)
			.optional()
			.describe('Only these teams, from teams.list'),
		start_date: z.iso.date().describe('First day, in UTC'),
		end_date: z.iso.date().describe('Last day, in UTC'),
		model: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only this model, by the name in the model field of the breakdown',
			),
		api_key: keyId
			.optional()
			.describe('Only the key with this id, from keys.list'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000. Left out, 1000'),
	}),
	'spend.getTeamByUser': z.strictObject({
		team_ids: z
			.array(z.string().regex(/^[^,]+$/))
			.min(1)
			.describe('Only these teams, from teams.list'),
		start_date: z.iso.date().describe('First day, in UTC'),
		end_date: z.iso.date().describe('Last day, in UTC'),
	}),
	'customers.block': z.strictObject({
		user_ids: z
			.array(z.string().min(1))
			.min(1)
			.describe('Customers, from customers.list'),
	}),
	'customers.create': z
		.strictObject({
			user_id: z
				.string()
				.min(1)
				.describe('Id your app sends in the user field of its requests'),
			alias: z.string().min(1).optional().describe('Name to show'),
			max_budget: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Most the customer can spend, in US dollars, until the budget starts again. Left out, no limit. 0 stops requests once one of them has cost something',
				),
			budget_duration: span
				.optional()
				.describe(
					'How often the budget starts again. Left out, it never does (24h, 7d or 1mo)',
				),
			budget_id: z
				.string()
				.min(1)
				.regex(
					/^(?![0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$)/i,
					'LiteLLM gives ids in this form to the budgets it makes for one record. Use a budget with a name',
				)
				.optional()
				.describe('Budget to use in place of an own one, from budgets.list'),
			default_model: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Model used for every request of this customer, whatever the app asks for',
				),
		})
		.refine(
			(value) =>
				value.budget_id === undefined || value.max_budget === undefined,
			'Give max_budget or budget_id, not both',
		),
	'customers.get': z.strictObject({
		end_user_id: z.string().min(1).describe('Customer, from customers.list'),
	}),
	'customers.update': z
		.strictObject({
			user_id: z.string().min(1).describe('Customer, from customers.list'),
			alias: z.string().min(1).optional().describe('New name to show'),
			max_budget: more
				.optional()
				.describe(
					'New limit for what the customer can spend, in US dollars. LiteLLM skips a 0 here: to stop the customer, set the budget_id that customers.get shows to 0 with budgets.update, which stops them once a request has cost something. Do that only when the budget is their own, which has an id of digits, letters and dashes that LiteLLM made: with one that has a name you stop everyone who shares it.',
				),
			budget_id: z
				.string()
				.min(1)
				.regex(
					/^(?![0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$)/i,
					'LiteLLM gives ids in this form to the budgets it makes for one record. Use a budget with a name',
				)
				.optional()
				.describe('Budget to use from now on, from budgets.list'),
			default_model: z
				.string()
				.min(1)
				.optional()
				.describe('Model used for every request of this customer'),
		})
		.refine(
			({ user_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.budget_id === undefined || value.max_budget === undefined,
			'Give max_budget or budget_id, not both',
		),
	'customers.unblock': z.strictObject({
		user_id: z.string().min(1).describe('Customer, from customers.list'),
	}),
	'customers.delete': z.strictObject({
		user_ids: z
			.array(z.string().min(1))
			.min(1)
			.describe('Customers, from customers.list'),
	}),
	'customers.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 50'),
		search: z.string().min(1).optional().describe('Part of the name or id'),
	}),
	'spend.getDailyByCustomer': z.strictObject({
		end_user_ids: z
			.array(z.string().regex(/^[^,]+$/))
			.min(1)
			.optional()
			.describe('Only these customers, from customers.list'),
		start_date: z.iso.date().describe('First day, in UTC'),
		end_date: z.iso.date().describe('Last day, in UTC'),
		model: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only this model, by the name in the model field of the breakdown',
			),
		api_key: keyId
			.optional()
			.describe('Only the key with this id, from keys.list'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000. Left out, 1000'),
		team_ids: z
			.array(z.string().regex(/^[^,]+$/))
			.min(1)
			.optional()
			.describe('Only these teams, from teams.list'),
	}),
	'budgets.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 50'),
	}),
	'teams.listMembers': z.strictObject({
		team_id: segment.describe('Team, from teams.list'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 50'),
	}),
	'spend.listRequests': z.strictObject({
		api_key: keyId
			.optional()
			.describe('Only the key with this id, from keys.list'),
		user_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this user, from users.list'),
		request_id: z.string().min(1).optional().describe('Only this request'),
		team_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this team, from teams.list'),
		min_spend: z
			.number()
			.min(0)
			.optional()
			.describe('At least this cost for one request, in US dollars'),
		max_spend: z
			.number()
			.min(0)
			.optional()
			.describe('At most this cost for one request, in US dollars'),
		start_date: z.iso
			.datetime({ offset: true })
			.describe('Requests from this time on'),
		end_date: z.iso
			.datetime({ offset: true })
			.describe('Requests up to this time'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000. Left out, 50'),
		status_filter: z
			.enum(['success', 'failure'])
			.optional()
			.describe('Only requests with this result'),
		model_group: z
			.string()
			.min(1)
			.optional()
			.describe('Only this model name, from models.list'),
		key_alias: z
			.string()
			.min(1)
			.optional()
			.describe('Only keys with this name'),
		end_user: z
			.string()
			.min(1)
			.optional()
			.describe('Only this customer, from customers.list'),
		sort_by: z
			.enum([
				'startTime',
				'endTime',
				'spend',
				'total_tokens',
				'request_duration_ms',
				'model',
			])
			.optional()
			.describe('What to sort by. Left out, startTime'),
		sort_order: z.enum(['asc', 'desc']).optional().describe('asc or desc'),
	}),
	'budgets.create': z.strictObject({
		budget_id: z
			.string()
			.min(1)
			.regex(
				/^(?![0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$)/i,
				'LiteLLM gives ids in this form to the budgets it makes for one record. Use a budget with a name',
			)
			.describe('Name for it, which no other budget has'),
		max_budget: z
			.number()
			.min(0)
			.nullable()
			.describe(
				'Most whoever has this budget can spend, in US dollars, until the budget starts again. null means no limit, unless the config of the server has one for this. 0 stops requests once one of them has cost something',
			),
		budget_duration: span
			.optional()
			.describe(
				'How often the budget starts again. Left out, it never does (24h, 7d or 1mo)',
			),
		rpm_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Requests a minute. null means no limit, 0 means none are let through',
			),
		tpm_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Tokens a minute. null means no limit, 0 means none are let through',
			),
		soft_budget: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe('Amount that sets off an alert but stops nothing'),
		max_parallel_requests: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Requests at the same time. null means no limit'),
	}),
	'budgets.update': z
		.strictObject({
			budget_id: z.string().min(1).describe('Budget, from budgets.list'),
			max_budget: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'New limit for what whoever has this budget can spend, in US dollars. null takes the limit away. 0 stops requests once one of them has cost something',
				),
			budget_duration: span
				.optional()
				.describe('How often the budget starts again (24h, 7d or 1mo)'),
			rpm_limit: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Requests a minute. null takes the limit away, 0 lets none through',
				),
			tpm_limit: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Tokens a minute. null takes the limit away, 0 lets none through',
				),
			soft_budget: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Amount that sets off an alert but stops nothing'),
			max_parallel_requests: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Requests at the same time. null means no limit'),
		})
		.refine(
			({ budget_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'budgets.get': z.strictObject({
		budgets: z
			.array(z.string().min(1))
			.min(1)
			.describe('Budgets, from budgets.list'),
	}),
	'budgets.delete': z.strictObject({
		id: z.string().min(1).describe('Budget, from budgets.list'),
	}),
	'models.update': z
		.strictObject({
			model_id: segment.describe(
				'Id of the deployment, from models.listDeployments',
			),
			model_name: z
				.string()
				.min(1)
				.optional()
				.describe(
					'New name for your apps. The old one stops working when no other deployment has it',
				),
			litellm_params: z
				.strictObject({
					model: z
						.string()
						.min(1)
						.optional()
						.describe('Provider and model, such as openai/gpt-4o'),
					custom_llm_provider: z
						.string()
						.min(1)
						.optional()
						.describe('Provider, when the model name does not say it'),
					litellm_credential_name: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Stored credential with the key of the provider, from credentials.list. Left out, the server uses its environment',
						),
					rpm: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Requests a minute this deployment can take'),
					tpm: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Tokens a minute this deployment can take'),
					input_cost_per_token: z
						.number()
						.min(0)
						.optional()
						.describe(
							'Price of one input token in US dollars, in place of the price LiteLLM knows',
						),
					output_cost_per_token: z
						.number()
						.min(0)
						.optional()
						.describe(
							'Price of one output token in US dollars, in place of the price LiteLLM knows',
						),
					timeout: z
						.number()
						.min(1)
						.optional()
						.describe('Seconds to wait for the provider'),
				})
				.optional()
				.describe('What to change about where the requests go'),
		})
		.refine(
			({ model_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'models.block': z.strictObject({
		model_id: z
			.string()
			.min(1)
			.describe('Id of the deployment, from models.listDeployments'),
	}),
	'models.unblock': z.strictObject({
		model_id: z
			.string()
			.min(1)
			.describe('Id of the deployment, from models.listDeployments'),
	}),
	'models.delete': z.strictObject({
		id: z
			.string()
			.min(1)
			.describe('Id of the deployment, from models.listDeployments'),
	}),
	'models.create': z.strictObject({
		model_name: z
			.string()
			.min(1)
			.describe(
				'Name your apps use. With a name that is there already, both deployments share the requests',
			),
		litellm_params: z
			.strictObject({
				model: z
					.string()
					.min(1)
					.describe('Provider and model, such as openai/gpt-4o'),
				custom_llm_provider: z
					.string()
					.min(1)
					.optional()
					.describe('Provider, when the model name does not say it'),
				litellm_credential_name: z
					.string()
					.min(1)
					.optional()
					.describe(
						'Stored credential with the key of the provider, from credentials.list. Left out, the server uses its environment',
					),
				rpm: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe('Requests a minute this deployment can take'),
				tpm: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe('Tokens a minute this deployment can take'),
				input_cost_per_token: z
					.number()
					.min(0)
					.optional()
					.describe(
						'Price of one input token in US dollars, in place of the price LiteLLM knows',
					),
				output_cost_per_token: z
					.number()
					.min(0)
					.optional()
					.describe(
						'Price of one output token in US dollars, in place of the price LiteLLM knows',
					),
				timeout: z
					.number()
					.min(1)
					.optional()
					.describe('Seconds to wait for the provider'),
			})
			.describe('Where the requests go'),
	}),
	'tags.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.describe('The tag, as your app sends it with its requests'),
		description: z.string().min(1).optional().describe('What it is for'),
		models: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Ids of the deployments that take requests with this tag, from models.listDeployments',
			),
		max_budget: z
			.number()
			.min(0)
			.optional()
			.describe('Most that requests with this tag can cost, in US dollars'),
		budget_duration: span
			.optional()
			.describe('How often the budget starts again (24h, 7d or 1mo)'),
	}),
	'tags.update': z
		.strictObject({
			name: z.string().min(1).describe('The tag, from tags.list'),
			description: z.string().min(1).optional().describe('What it is for'),
			models: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Ids of the deployments that take requests with this tag. The whole new list',
				),
			max_budget: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Most that requests with this tag can cost, in US dollars. 0 stops requests once one of them has cost something. Refused while the tag has a budget that others can have too',
				),
			budget_duration: span
				.optional()
				.describe('How often the budget starts again (24h, 7d or 1mo)'),
		})
		.refine(
			({ name: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'tags.get': z.strictObject({
		names: z.array(z.string().min(1)).min(1).describe('Tags by name'),
	}),
	'tags.list': z.strictObject({
		start_date: z.iso.date().optional().describe('First day, in UTC'),
		end_date: z.iso.date().optional().describe('Last day, in UTC'),
	}),
	'tags.delete': z.strictObject({
		name: z.string().min(1).describe('The tag, from tags.list'),
	}),
	'spend.getDailyByTag': z.strictObject({
		tags: z
			.array(z.string().regex(/^[^,]+$/))
			.min(1)
			.optional()
			.describe('Only these tags'),
		start_date: z.iso.date().describe('First day, in UTC'),
		end_date: z.iso.date().describe('Last day, in UTC'),
		model: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only this model, by the name in the model field of the breakdown',
			),
		api_key: keyId
			.optional()
			.describe('Only the key with this id, from keys.list'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page, up to 1000. Left out, 1000'),
	}),
	'spend.estimate': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe('Model, from models.list, or one LiteLLM knows the price of'),
		input_tokens: z.number().int().min(0).describe('Tokens in one question'),
		output_tokens: z.number().int().min(0).describe('Tokens in one answer'),
		num_requests_per_day: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Requests a day'),
		num_requests_per_month: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Requests a month'),
	}),
	'fallbacks.set': z.strictObject({
		model: z.string().min(1).describe('Model that can fail, from models.list'),
		fallback_models: z
			.array(z.string().min(1))
			.min(1)
			.describe('Models to try instead, in this order. The whole list'),
		fallback_type: z
			.enum(['general', 'context_window', 'content_policy'])
			.describe(
				'general counts for any failure, context_window for a question that is too long, content_policy for one the provider turned away',
			),
	}),
	'fallbacks.get': z.strictObject({
		model: segment.describe('Model name, from models.list'),
		fallback_type: z
			.enum(['general', 'context_window', 'content_policy'])
			.optional()
			.describe(
				'general counts for any failure, context_window for a question that is too long, content_policy for one the provider turned away',
			),
	}),
	'fallbacks.delete': z.strictObject({
		model: segment.describe('Model name, from models.list'),
		fallback_type: z
			.enum(['general', 'context_window', 'content_policy'])
			.describe(
				'general counts for any failure, context_window for a question that is too long, content_policy for one the provider turned away',
			),
	}),
	'guardrails.createFilter': z
		.strictObject({
			guardrail_name: z
				.string()
				.min(1)
				.describe('Name, which no other guardrail has'),
			mode: z
				.enum(['pre_call', 'post_call', 'during_call', 'logging_only'])
				.describe(
					'pre_call checks the question before it goes to the model, post_call the answer, during_call the question while the model works, logging_only only what is logged',
				),
			default_on: z
				.boolean()
				.describe(
					'true checks every request on the proxy, false only those that ask for this guardrail',
				),
			patterns: z
				.array(
					z.strictObject({
						pattern_type: z
							.enum(['prebuilt', 'regex'])
							.describe(
								'prebuilt looks for a known kind, by pattern_name. regex looks for an own expression, in pattern',
							),
						pattern_name: z
							.string()
							.min(1)
							.optional()
							.describe(
								'For prebuilt: what to look for, such as email, us_ssn, visa or ipv4',
							),
						pattern: z
							.string()
							.min(1)
							.optional()
							.describe('For regex: the expression, as Python writes it'),
						name: z
							.string()
							.min(1)
							.optional()
							.describe('For regex: the name shown in logs'),
						action: z
							.enum(['BLOCK', 'MASK'])
							.describe('BLOCK turns the request away, MASK hides the match'),
					}),
				)
				.min(1)
				.optional()
				.describe('Kinds of data to look for'),
			blocked_words: z
				.array(
					z.strictObject({
						keyword: z.string().min(1).describe('Word to look for'),
						action: z
							.enum(['BLOCK', 'MASK'])
							.describe('BLOCK turns the request away, MASK hides the word'),
						description: z.string().min(1).optional().describe('Why'),
					}),
				)
				.min(1)
				.optional()
				.describe('Words to look for'),
		})
		.refine(
			(value) => value.patterns || value.blocked_words,
			'Give patterns or blocked_words',
		)
		.refine(
			({ patterns }) =>
				(patterns ?? []).every((item) =>
					item.pattern_type === 'regex'
						? item.pattern && !item.pattern_name
						: item.pattern_name && !item.pattern,
				),
			'Give pattern_name with prebuilt, or pattern with regex',
		),
	'guardrails.test': z.strictObject({
		guardrail_name: z
			.string()
			.min(1)
			.describe('Name of the guardrail, from guardrails.list'),
		text: z.string().min(1).describe('Text to check'),
		language: z
			.string()
			.min(1)
			.optional()
			.describe('Language of the text, for guardrails that need it'),
	}),
	'guardrails.getUsage': z.strictObject({
		start_date: z.iso.date().optional().describe('First day, in UTC'),
		end_date: z.iso.date().optional().describe('Last day, in UTC'),
	}),
	'guardrails.get': z.strictObject({
		guardrail_id: segment.describe('Guardrail, from guardrails.list'),
	}),
	'guardrails.update': z
		.strictObject({
			guardrail_id: segment.describe('Guardrail, from guardrails.list'),
			guardrail_name: z
				.string()
				.min(1)
				.optional()
				.describe(
					'New name. Requests and keys that ask for the old one no longer find it',
				),
			mode: z
				.enum(['pre_call', 'post_call', 'during_call', 'logging_only'])
				.optional()
				.describe(
					'pre_call checks the question before it goes to the model, post_call the answer, during_call the question while the model works, logging_only only what is logged',
				),
			default_on: z
				.boolean()
				.optional()
				.describe(
					'true checks every request on the proxy, false only those that ask for this guardrail',
				),
		})
		.refine(
			({ guardrail_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'guardrails.setFilterRules': z
		.strictObject({
			guardrail_id: segment.describe('Guardrail, from guardrails.list'),
			patterns: z
				.array(
					z.strictObject({
						pattern_type: z
							.enum(['prebuilt', 'regex'])
							.describe(
								'prebuilt looks for a known kind, by pattern_name. regex looks for an own expression, in pattern',
							),
						pattern_name: z
							.string()
							.min(1)
							.optional()
							.describe(
								'For prebuilt: what to look for, such as email, us_ssn, visa or ipv4',
							),
						pattern: z
							.string()
							.min(1)
							.optional()
							.describe('For regex: the expression, as Python writes it'),
						name: z
							.string()
							.min(1)
							.optional()
							.describe('For regex: the name shown in logs'),
						action: z
							.enum(['BLOCK', 'MASK'])
							.describe('BLOCK turns the request away, MASK hides the match'),
					}),
				)
				.min(0)
				.describe(
					'All kinds of data to look for. An empty list looks for none',
				),
			blocked_words: z
				.array(
					z.strictObject({
						keyword: z.string().min(1).describe('Word to look for'),
						action: z
							.enum(['BLOCK', 'MASK'])
							.describe('BLOCK turns the request away, MASK hides the word'),
						description: z.string().min(1).optional().describe('Why'),
					}),
				)
				.min(0)
				.describe('All words to look for. An empty list looks for none'),
		})
		.refine(
			({ patterns }) =>
				(patterns ?? []).every((item) =>
					item.pattern_type === 'regex'
						? item.pattern && !item.pattern_name
						: item.pattern_name && !item.pattern,
				),
			'Give pattern_name with prebuilt, or pattern with regex',
		),
	'guardrails.delete': z.strictObject({
		guardrail_id: segment.describe('Guardrail, from guardrails.list'),
	}),
	'guardrails.list': z.strictObject({}),
	'policies.list': z.strictObject({}),
	'prompts.create': z.strictObject({
		prompt_id: prompt.describe(
			'Id your apps use. Without ".v" or "_v" in it, because LiteLLM cuts it there',
		),
		environment: z
			.string()
			.min(1)
			.describe(
				'Environment to save it in, such as production, staging or development. Apps that name none use production when the prompt is there',
			),
		dotprompt_content: z
			.string()
			.regex(
				/^---\n[\s\S]*\n---\n[\s\S]+/,
				'Start with a block between two lines of ---',
			)
			.describe(
				'The prompt in the dotprompt format: a block between two lines of --- that names the model, then the text, with {{name}} for each value',
			),
	}),
	'prompts.list': z.strictObject({
		environment: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Environment of the prompt, such as production, staging or development',
			),
	}),
	'prompts.get': z.strictObject({
		prompt_id: prompt.describe('Id of the prompt, from prompts.list'),
		environment: z
			.string()
			.min(1)
			.describe(
				'Environment of the prompt, such as production, staging or development',
			),
	}),
	'prompts.getVersion': z.strictObject({
		prompt_id: prompt.describe('Id of the prompt, from prompts.list'),
		environment: z
			.string()
			.min(1)
			.describe(
				'Environment of the prompt, such as production, staging or development',
			),
		version: z
			.number()
			.int()
			.min(1)
			.describe('Number of the version, from prompts.listVersions'),
	}),
	'prompts.update': z.strictObject({
		prompt_id: prompt.describe('Id of the prompt, from prompts.list'),
		environment: z
			.string()
			.min(1)
			.describe(
				'Environment to save it in, such as production, staging or development. Apps that name none use production when the prompt is there',
			),
		dotprompt_content: z
			.string()
			.regex(
				/^---\n[\s\S]*\n---\n[\s\S]+/,
				'Start with a block between two lines of ---',
			)
			.describe(
				'The prompt in the dotprompt format: a block between two lines of --- that names the model, then the text, with {{name}} for each value',
			),
	}),
	'prompts.delete': z.strictObject({
		prompt_id: prompt.describe('Id of the prompt, from prompts.list'),
		environment: z
			.string()
			.min(1)
			.describe(
				'Environment of the prompt, such as production, staging or development',
			),
	}),
	'prompts.listVersions': z.strictObject({
		prompt_id: prompt.describe('Id of the prompt, from prompts.list'),
		environment: z
			.string()
			.min(1)
			.describe(
				'Environment of the prompt, such as production, staging or development',
			),
	}),
	'accessGroups.list': z.strictObject({}),
	'accessGroups.create': z.strictObject({
		access_group_name: z.string().min(1).describe('Name'),
		description: z.string().min(1).optional().describe('What it is for'),
		access_model_names: z
			.array(z.string().min(1))
			.min(1)
			.describe('Models in it, from models.list'),
		assigned_team_ids: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Teams that get these models, from teams.list'),
		assigned_key_ids: z
			.array(keyId)
			.min(1)
			.optional()
			.describe('Keys that get these models, by their ids from keys.list'),
	}),
	'accessGroups.get': z.strictObject({
		access_group_id: segment.describe('Access group, from accessGroups.list'),
	}),
	'accessGroups.update': z
		.strictObject({
			access_group_id: segment.describe('Access group, from accessGroups.list'),
			access_group_name: z.string().min(1).optional().describe('New name'),
			description: z.string().min(1).optional().describe('What it is for'),
			access_model_names: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe('Models in it. The whole new list'),
			assigned_team_ids: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe('Teams that get these models. The whole new list'),
			assigned_key_ids: z
				.array(keyId)
				.min(0)
				.optional()
				.describe('Keys that get these models. The whole new list'),
		})
		.refine(
			({ access_group_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'accessGroups.delete': z.strictObject({
		access_group_id: segment.describe('Access group, from accessGroups.list'),
	}),
};

export const litellmEndpointOutputSchemas = {
	'models.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				object: text.nullish(),
				created: count.nullish(),
				owned_by: text.nullish(),
				mode: open.nullish(),
				max_input_tokens: count.nullish(),
				max_output_tokens: count.nullish(),
			}),
		),
		object: text.nullish(),
	}),
	'models.listDeployments': z.looseObject({
		data: z.array(
			z.looseObject({
				model_name: text.nullish(),
				litellm_params: z
					.looseObject({
						rpm: count.nullish(),
						litellm_credential_name: text.nullish(),
						model: text.nullish(),
					})
					.nullish(),
				model_info: z
					.looseObject({
						id: text.nullish(),
						db_model: flag.nullish(),
						member_auto_router: flag.nullish(),
						blocked: flag.nullish(),
						pricing_overrides: z.array(open).nullish(),
						key: text.nullish(),
						max_tokens: count.nullish(),
						max_input_tokens: count.nullish(),
						max_output_tokens: count.nullish(),
						input_cost_per_token: count.nullish(),
						input_cost_per_token_priority: count.nullish(),
						cache_read_input_token_cost: count.nullish(),
						cache_read_input_token_cost_priority: count.nullish(),
						input_cost_per_token_batches: count.nullish(),
						output_cost_per_token_batches: count.nullish(),
						output_cost_per_token: count.nullish(),
						output_cost_per_token_priority: count.nullish(),
						fedramp_uplift_multiplier: count.nullish(),
						litellm_provider: text.nullish(),
						mode: open.nullish(),
						supports_system_messages: flag.nullish(),
						supports_response_schema: flag.nullish(),
						supports_vision: flag.nullish(),
						supports_function_calling: flag.nullish(),
						supports_parallel_function_calling: flag.nullish(),
						supports_tool_choice: flag.nullish(),
						supports_prompt_caching: flag.nullish(),
						supports_pdf_input: flag.nullish(),
						search_context_cost_per_query: z
							.looseObject({
								search_context_size_high: count.nullish(),
								search_context_size_low: count.nullish(),
								search_context_size_medium: count.nullish(),
							})
							.nullish(),
						supported_openai_params: z.array(text).nullish(),
					})
					.nullish(),
			}),
		),
		total_count: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
		size: count.nullish(),
	}),
	'models.listDeprecations': z.looseObject({
		deprecated: z.array(open).nullish(),
		imminent: z
			.array(
				z.looseObject({
					model_name: text.nullish(),
					litellm_model: text.nullish(),
					deprecation_date: text.nullish(),
					days_until_deprecation: count.nullish(),
					status: text.nullish(),
					litellm_provider: text.nullish(),
					successor_model: text.nullish(),
					successor_model_source: text.nullish(),
					deprecation_source: text.nullish(),
				}),
			)
			.nullish(),
		upcoming: z.array(open).nullish(),
		warn_within_days: count.nullish(),
		checked_at: text.nullish(),
	}),
	'models.getGroups': z.looseObject({
		data: z.array(
			z.looseObject({
				model_group: text.nullish(),
				providers: z.array(text).nullish(),
				max_input_tokens: count.nullish(),
				max_output_tokens: count.nullish(),
				input_cost_per_token: count.nullish(),
				output_cost_per_token: count.nullish(),
				mode: open.nullish(),
				supports_parallel_function_calling: flag.nullish(),
				supports_vision: flag.nullish(),
				supports_web_search: flag.nullish(),
				supports_url_context: flag.nullish(),
				supports_continuation: flag.nullish(),
				supports_reasoning: flag.nullish(),
				supports_function_calling: flag.nullish(),
				supports_fast_mode: flag.nullish(),
				supported_reasoning_efforts: z.array(open).nullish(),
				supported_openai_params: z.array(text).nullish(),
				deployment_pricing: z
					.array(
						z.looseObject({
							provider: text.nullish(),
							costs: z
								.looseObject({
									input_cost_per_token: count.nullish(),
									input_cost_per_token_priority: count.nullish(),
									cache_read_input_token_cost: count.nullish(),
									cache_read_input_token_cost_priority: count.nullish(),
									input_cost_per_token_batches: count.nullish(),
									output_cost_per_token_batches: count.nullish(),
									output_cost_per_token: count.nullish(),
									output_cost_per_token_priority: count.nullish(),
								})
								.nullish(),
							tiered_pricing: z.array(open).nullish(),
						}),
					)
					.nullish(),
				supports_background_chat: flag.nullish(),
				is_public_model_group: flag.nullish(),
				rpm: count.nullish(),
			}),
		),
	}),
	'credentials.list': z.looseObject({
		credentials: z.array(
			z.looseObject({
				credential_name: text.nullish(),
				source: text.nullish(),
				credential_info: z
					.looseObject({
						custom_llm_provider: text.nullish(),
						description: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'credentials.delete': z.looseObject({ success: z.literal(true) }),
	'health.listChecks': z.looseObject({
		health_checks: z.array(open),
		total_records: count.nullish(),
		limit: count.nullish(),
		offset: count.nullish(),
	}),
	'health.listLatest': z.looseObject({
		latest_health_checks: map.nullish(),
		total_models: count.nullish(),
	}),
	'keys.create': z.looseObject({
		key_alias: text.nullish(),
		models: z.array(text).nullish(),
		spend: count.nullish(),
		max_budget: count.nullish(),
		user_id: text.nullish(),
		team_id: text.nullish(),
		metadata: map.nullish(),
		rpm_limit: count.nullish(),
		budget_duration: text.nullish(),
		allowed_cache_controls: z.array(open).nullish(),
		config: map.nullish(),
		permissions: map.nullish(),
		model_max_budget: map.nullish(),
		budget_fallbacks: map.nullish(),
		aliases: map.nullish(),
		key: text.nullish(),
		allowed_routes: z.array(text).nullish(),
		allowed_ips: z.array(open).nullish(),
		router_settings: open.nullish(),
		access_group_ids: z.array(open).nullish(),
		key_name: text.nullish(),
		key_type: text.nullish(),
		expires: text.nullish(),
		token_id: text.nullish(),
		token: text,
		created_by: text.nullish(),
		updated_by: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'keys.createServiceAccount': z.looseObject({
		key_alias: text.nullish(),
		models: z.array(text).nullish(),
		spend: count.nullish(),
		team_id: text.nullish(),
		metadata: map.nullish(),
		allowed_cache_controls: z.array(open).nullish(),
		config: map.nullish(),
		permissions: map.nullish(),
		model_max_budget: map.nullish(),
		budget_fallbacks: map.nullish(),
		aliases: map.nullish(),
		key: text.nullish(),
		allowed_routes: z.array(text).nullish(),
		allowed_ips: z.array(open).nullish(),
		router_settings: open.nullish(),
		access_group_ids: z.array(open).nullish(),
		key_name: text.nullish(),
		key_type: text.nullish(),
		token_id: text.nullish(),
		token: text,
		created_by: text.nullish(),
		updated_by: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'keys.update': z.looseObject({
		key: text.nullish(),
		key_id: text.nullish(),
		token: text,
		key_name: text.nullish(),
		key_alias: text.nullish(),
		soft_budget_cooldown: flag.nullish(),
		spend: count.nullish(),
		total_spend: count.nullish(),
		expires: text.nullish(),
		models: z.array(text).nullish(),
		aliases: map.nullish(),
		config: map.nullish(),
		router_settings: open.nullish(),
		user_id: text.nullish(),
		team_id: text.nullish(),
		permissions: map.nullish(),
		metadata: map.nullish(),
		rpm_limit: count.nullish(),
		max_budget: count.nullish(),
		budget_duration: text.nullish(),
		budget_reset_at: text.nullish(),
		allowed_cache_controls: z.array(open).nullish(),
		allowed_routes: z.array(text).nullish(),
		allowed_ips: z.array(open).nullish(),
		key_type: text.nullish(),
		policies: z.array(open).nullish(),
		access_group_ids: z.array(open).nullish(),
		model_spend: map.nullish(),
		model_max_budget: map.nullish(),
		budget_fallbacks: map.nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
		settings_updated_at: text.nullish(),
		rotation_count: count.nullish(),
		auto_rotate: flag.nullish(),
	}),
	'keys.delete': z.looseObject({ deleted_keys: z.array(text) }),
	'keys.get': z.looseObject({
		key: text.nullish(),
		info: z
			.looseObject({
				key_id: text.nullish(),
				key_name: text.nullish(),
				key_alias: text.nullish(),
				soft_budget_cooldown: flag.nullish(),
				spend: count.nullish(),
				total_spend: count.nullish(),
				expires: text.nullish(),
				models: z.array(text).nullish(),
				aliases: map.nullish(),
				config: map.nullish(),
				router_settings: open.nullish(),
				user_id: text.nullish(),
				team_id: text.nullish(),
				permissions: map.nullish(),
				metadata: map.nullish(),
				rpm_limit: count.nullish(),
				max_budget: count.nullish(),
				budget_duration: text.nullish(),
				budget_reset_at: text.nullish(),
				allowed_cache_controls: z.array(open).nullish(),
				allowed_routes: z.array(text).nullish(),
				allowed_ips: z.array(open).nullish(),
				key_type: text.nullish(),
				access_group_ids: z.array(open).nullish(),
				model_spend: map.nullish(),
				model_max_budget: map.nullish(),
				budget_fallbacks: map.nullish(),
				created_at: text.nullish(),
				created_by: text.nullish(),
				updated_at: text.nullish(),
				updated_by: text.nullish(),
				settings_updated_at: text.nullish(),
				rotation_count: count.nullish(),
				auto_rotate: flag.nullish(),
				status: text.nullish(),
				blocked: flag.nullish(),
				last_active: text.nullish(),
				id: text.nullish(),
				deleted_at: text.nullish(),
				deleted_by: text.nullish(),
				deleted_by_api_key: text.nullish(),
			})
			.nullish(),
	}),
	'keys.resetSpend': z.looseObject({
		key_hash: text,
		spend: count.nullish(),
		previous_spend: count.nullish(),
		max_budget: count.nullish(),
		budget_reset_at: text.nullish(),
	}),
	'keys.list': z.looseObject({
		keys: z.array(
			z.looseObject({
				key_id: text.nullish(),
				token: text.nullish(),
				key_name: text.nullish(),
				key_alias: text.nullish(),
				spend: count.nullish(),
				total_spend: count.nullish(),
				models: z.array(text).nullish(),
				aliases: map.nullish(),
				config: map.nullish(),
				team_id: text.nullish(),
				metadata: map.nullish(),
				allowed_cache_controls: z.array(open).nullish(),
				allowed_routes: z.array(text).nullish(),
				allowed_ips: z.array(open).nullish(),
				key_type: text.nullish(),
				permissions: map.nullish(),
				model_spend: map.nullish(),
				model_max_budget: map.nullish(),
				budget_fallbacks: map.nullish(),
				soft_budget_cooldown: flag.nullish(),
				created_at: text.nullish(),
				created_by: text.nullish(),
				updated_at: text.nullish(),
				updated_by: text.nullish(),
				access_group_ids: z.array(open).nullish(),
				rotation_count: count.nullish(),
				auto_rotate: flag.nullish(),
				router_settings: open.nullish(),
				team_models: z.array(open).nullish(),
				team_blocked: flag.nullish(),
				is_session_token: flag.nullish(),
				max_budget: count.nullish(),
				expires: text.nullish(),
				user_id: text.nullish(),
				rpm_limit: count.nullish(),
				budget_duration: text.nullish(),
				budget_reset_at: text.nullish(),
				blocked: flag.nullish(),
				settings_updated_at: text.nullish(),
				last_active: text.nullish(),
			}),
		),
		total_count: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'keys.block': z.looseObject({
		key_id: text.nullish(),
		token: text,
		key_name: text.nullish(),
		key_alias: text.nullish(),
		spend: count.nullish(),
		total_spend: count.nullish(),
		max_budget: count.nullish(),
		expires: text.nullish(),
		models: z.array(text).nullish(),
		aliases: map.nullish(),
		config: map.nullish(),
		user_id: text.nullish(),
		team_id: text.nullish(),
		metadata: map.nullish(),
		rpm_limit: count.nullish(),
		budget_duration: text.nullish(),
		budget_reset_at: text.nullish(),
		allowed_cache_controls: z.array(open).nullish(),
		allowed_routes: z.array(text).nullish(),
		allowed_ips: z.array(open).nullish(),
		key_type: text.nullish(),
		permissions: map.nullish(),
		model_spend: map.nullish(),
		model_max_budget: map.nullish(),
		budget_fallbacks: map.nullish(),
		soft_budget_cooldown: flag.nullish(),
		blocked: flag.nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
		settings_updated_at: text.nullish(),
		access_group_ids: z.array(open).nullish(),
		rotation_count: count.nullish(),
		auto_rotate: flag.nullish(),
		router_settings: open.nullish(),
	}),
	'keys.unblock': z.looseObject({
		key_id: text.nullish(),
		token: text,
		key_name: text.nullish(),
		key_alias: text.nullish(),
		soft_budget_cooldown: flag.nullish(),
		spend: count.nullish(),
		total_spend: count.nullish(),
		expires: text.nullish(),
		models: z.array(text).nullish(),
		aliases: map.nullish(),
		config: map.nullish(),
		router_settings: open.nullish(),
		user_id: text.nullish(),
		team_id: text.nullish(),
		permissions: map.nullish(),
		metadata: map.nullish(),
		blocked: flag.nullish(),
		rpm_limit: count.nullish(),
		max_budget: count.nullish(),
		budget_duration: text.nullish(),
		budget_reset_at: text.nullish(),
		allowed_cache_controls: z.array(open).nullish(),
		allowed_routes: z.array(text).nullish(),
		allowed_ips: z.array(open).nullish(),
		key_type: text.nullish(),
		policies: z.array(open).nullish(),
		access_group_ids: z.array(open).nullish(),
		model_spend: map.nullish(),
		model_max_budget: map.nullish(),
		budget_fallbacks: map.nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
		settings_updated_at: text.nullish(),
		rotation_count: count.nullish(),
		auto_rotate: flag.nullish(),
	}),
	'users.create': z.looseObject({
		models: z.array(text).nullish(),
		spend: count.nullish(),
		max_budget: count.nullish(),
		user_id: text,
		metadata: map.nullish(),
		allowed_cache_controls: z.array(open).nullish(),
		config: map.nullish(),
		permissions: map.nullish(),
		aliases: map.nullish(),
		key: text.nullish(),
		allowed_routes: z.array(open).nullish(),
		user_email: text.nullish(),
		user_role: text.nullish(),
		user_alias: text.nullish(),
	}),
	'users.get': z.looseObject({
		user_id: text.nullish(),
		user_email: text.nullish(),
		user_alias: text.nullish(),
		user_role: text.nullish(),
		spend: count.nullish(),
		models: z.array(text).nullish(),
		metadata: map.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		teams: z.array(open).nullish(),
		model_max_budget: map.nullish(),
		model_max_budget_usage: map.nullish(),
	}),
	'users.update': z.looseObject({
		user_id: text,
		data: z
			.looseObject({
				user_id: text.nullish(),
				user_alias: text.nullish(),
				teams: z.array(open).nullish(),
				user_role: text.nullish(),
				spend: count.nullish(),
				user_email: text.nullish(),
				models: z.array(text).nullish(),
				metadata: map.nullish(),
				allowed_cache_controls: z.array(open).nullish(),
				policies: z.array(open).nullish(),
				model_spend: map.nullish(),
				model_max_budget: map.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			})
			.nullish(),
	}),
	'users.setRole': z.looseObject({
		user_id: text,
		data: z
			.looseObject({
				user_id: text.nullish(),
				user_alias: text.nullish(),
				teams: z.array(open).nullish(),
				user_role: text.nullish(),
				spend: count.nullish(),
				user_email: text.nullish(),
				models: z.array(text).nullish(),
				metadata: map.nullish(),
				allowed_cache_controls: z.array(open).nullish(),
				policies: z.array(open).nullish(),
				model_spend: map.nullish(),
				model_max_budget: map.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			})
			.nullish(),
	}),
	'users.list': z.looseObject({
		users: z.array(
			z.looseObject({
				user_id: text.nullish(),
				user_alias: text.nullish(),
				teams: z.array(text).nullish(),
				user_role: text.nullish(),
				spend: count.nullish(),
				user_email: text.nullish(),
				models: z.array(text).nullish(),
				metadata: map.nullish(),
				allowed_cache_controls: z.array(open).nullish(),
				policies: z.array(open).nullish(),
				model_spend: map.nullish(),
				model_max_budget: map.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				key_count: count.nullish(),
				max_budget: count.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		page_size: count.nullish(),
		total_pages: count.nullish(),
	}),
	'users.delete': z.number().int().min(1),
	'spend.getDaily': z.looseObject({
		results: z
			.array(
				z.looseObject({
					date: text.nullish(),
					metrics: z
						.looseObject({
							spend: count.nullish(),
							flat_cost: count.nullish(),
							ptu_hours: count.nullish(),
							prompt_tokens: count.nullish(),
							completion_tokens: count.nullish(),
							cache_read_input_tokens: count.nullish(),
							cache_creation_input_tokens: count.nullish(),
							cache_cost: count.nullish(),
							priced_cache_tokens: count.nullish(),
							compression_saved_tokens: count.nullish(),
							compression_savings_spend: count.nullish(),
							prompt_caching_savings_spend: count.nullish(),
							gateway_injected_caching_savings_spend: count.nullish(),
							autorouter_savings_spend: count.nullish(),
							guardrail_spend: count.nullish(),
							customer_margin_spend: count.nullish(),
							total_tokens: count.nullish(),
							successful_requests: count.nullish(),
							failed_requests: count.nullish(),
							api_requests: count.nullish(),
							total_response_time_ms: count.nullish(),
							timed_requests: count.nullish(),
						})
						.nullish(),
					breakdown: z
						.looseObject({
							mcp_servers: map.nullish(),
							models: map.nullish(),
							model_groups: map.nullish(),
							providers: map.nullish(),
							endpoints: map.nullish(),
							api_keys: map.nullish(),
							entities: map.nullish(),
							guardrails: map.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		metadata: map.nullish(),
	}),
	'spend.getTotal': z.looseObject({
		results: z
			.array(
				z.looseObject({
					date: text.nullish(),
					metrics: z
						.looseObject({
							spend: count.nullish(),
							flat_cost: count.nullish(),
							ptu_hours: count.nullish(),
							prompt_tokens: count.nullish(),
							completion_tokens: count.nullish(),
							cache_read_input_tokens: count.nullish(),
							cache_creation_input_tokens: count.nullish(),
							cache_cost: count.nullish(),
							priced_cache_tokens: count.nullish(),
							compression_saved_tokens: count.nullish(),
							compression_savings_spend: count.nullish(),
							prompt_caching_savings_spend: count.nullish(),
							gateway_injected_caching_savings_spend: count.nullish(),
							autorouter_savings_spend: count.nullish(),
							guardrail_spend: count.nullish(),
							customer_margin_spend: count.nullish(),
							total_tokens: count.nullish(),
							successful_requests: count.nullish(),
							failed_requests: count.nullish(),
							api_requests: count.nullish(),
							total_response_time_ms: count.nullish(),
							timed_requests: count.nullish(),
						})
						.nullish(),
					breakdown: z
						.looseObject({
							mcp_servers: map.nullish(),
							models: map.nullish(),
							model_groups: map.nullish(),
							providers: map.nullish(),
							endpoints: map.nullish(),
							api_keys: map.nullish(),
							entities: map.nullish(),
							guardrails: map.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		metadata: map.nullish(),
	}),
	'teams.create': z.looseObject({
		team_alias: text.nullish(),
		team_id: text,
		admins: z.array(open).nullish(),
		members: z.array(open).nullish(),
		members_with_roles: z
			.array(z.looseObject({ user_id: text.nullish(), role: text.nullish() }))
			.nullish(),
		team_member_permissions: z.array(open).nullish(),
		metadata: map.nullish(),
		max_budget: count.nullish(),
		budget_duration: text.nullish(),
		models: z.array(text).nullish(),
		blocked: flag.nullish(),
		router_settings: open.nullish(),
		access_group_ids: z.array(open).nullish(),
		default_team_member_models: z.array(open).nullish(),
		spend: count.nullish(),
		budget_reset_at: text.nullish(),
		model_spend: map.nullish(),
		model_max_budget: map.nullish(),
		policies: z.array(open).nullish(),
		allow_team_guardrail_config: flag.nullish(),
		updated_at: text.nullish(),
		created_at: text.nullish(),
	}),
	'teams.update': z.looseObject({
		team_id: text,
		data: z
			.looseObject({
				team_id: text.nullish(),
				team_alias: text.nullish(),
				admins: z.array(open).nullish(),
				members: z.array(open).nullish(),
				members_with_roles: z
					.array(
						z.looseObject({ role: text.nullish(), user_id: text.nullish() }),
					)
					.nullish(),
				metadata: map.nullish(),
				max_budget: count.nullish(),
				spend: count.nullish(),
				models: z.array(text).nullish(),
				budget_duration: text.nullish(),
				budget_reset_at: text.nullish(),
				blocked: flag.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				model_spend: map.nullish(),
				model_max_budget: map.nullish(),
				router_settings: open.nullish(),
				team_member_permissions: z.array(open).nullish(),
				access_group_ids: z.array(open).nullish(),
				policies: z.array(open).nullish(),
				default_team_member_models: z.array(open).nullish(),
				allow_team_guardrail_config: flag.nullish(),
			})
			.nullish(),
	}),
	'teams.addMembers': z.looseObject({
		team_alias: text.nullish(),
		team_id: text,
		admins: z.array(open).nullish(),
		members: z.array(open).nullish(),
		members_with_roles: z
			.array(
				z.looseObject({
					user_id: text.nullish(),
					role: text.nullish(),
					user_email: text.nullish(),
				}),
			)
			.nullish(),
		team_member_permissions: z.array(open).nullish(),
		metadata: map.nullish(),
		max_budget: count.nullish(),
		budget_duration: text.nullish(),
		models: z.array(text).nullish(),
		blocked: flag.nullish(),
		router_settings: open.nullish(),
		access_group_ids: z.array(open).nullish(),
		default_team_member_models: z.array(open).nullish(),
		spend: count.nullish(),
		budget_reset_at: text.nullish(),
		model_spend: map.nullish(),
		model_max_budget: map.nullish(),
		policies: z.array(open).nullish(),
		allow_team_guardrail_config: flag.nullish(),
		updated_at: text.nullish(),
		created_at: text.nullish(),
		updated_users: z
			.array(
				z.looseObject({
					user_id: text.nullish(),
					user_alias: text.nullish(),
					teams: z.array(open).nullish(),
					user_role: text.nullish(),
					spend: count.nullish(),
					user_email: text.nullish(),
					models: z.array(text).nullish(),
					metadata: map.nullish(),
					allowed_cache_controls: z.array(open).nullish(),
					policies: z.array(open).nullish(),
					model_spend: map.nullish(),
					model_max_budget: map.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
				}),
			)
			.nullish(),
		updated_team_memberships: z
			.array(
				z.looseObject({
					user_id: text.nullish(),
					team_id: text.nullish(),
					budget_id: text.nullish(),
					spend: count.nullish(),
					total_spend: count.nullish(),
					litellm_budget_table: z
						.looseObject({
							budget_id: text.nullish(),
							max_budget: count.nullish(),
							budget_duration: text.nullish(),
							allowed_models: z.array(open).nullish(),
							budget_reset_at: text.nullish(),
							created_at: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'teams.removeMember': z.looseObject({
		team_alias: text.nullish(),
		team_id: text,
		admins: z.array(open).nullish(),
		members: z.array(open).nullish(),
		members_with_roles: z
			.array(z.looseObject({ user_id: text.nullish(), role: text.nullish() }))
			.nullish(),
		team_member_permissions: z.array(open).nullish(),
		metadata: map.nullish(),
		max_budget: count.nullish(),
		budget_duration: text.nullish(),
		models: z.array(text).nullish(),
		blocked: flag.nullish(),
		router_settings: open.nullish(),
		access_group_ids: z.array(text).nullish(),
		default_team_member_models: z.array(open).nullish(),
		spend: count.nullish(),
		budget_reset_at: text.nullish(),
		model_spend: map.nullish(),
		model_max_budget: map.nullish(),
		policies: z.array(open).nullish(),
		allow_team_guardrail_config: flag.nullish(),
		updated_at: text.nullish(),
		created_at: text.nullish(),
	}),
	'teams.updateMember': z.looseObject({
		user_id: text,
		team_id: text.nullish(),
		max_budget_in_team: count.nullish(),
	}),
	'teams.delete': z.looseObject({ deleted_teams: z.array(text) }),
	'teams.get': z.looseObject({
		team_id: text.nullish(),
		team_info: z
			.looseObject({
				team_alias: text.nullish(),
				team_id: text.nullish(),
				admins: z.array(open).nullish(),
				members: z.array(open).nullish(),
				members_with_roles: z
					.array(
						z.looseObject({
							user_id: text.nullish(),
							role: text.nullish(),
							user_email: text.nullish(),
							user_alias: text.nullish(),
						}),
					)
					.nullish(),
				team_member_permissions: z.array(open).nullish(),
				metadata: map.nullish(),
				max_budget: count.nullish(),
				budget_duration: text.nullish(),
				models: z.array(text).nullish(),
				blocked: flag.nullish(),
				router_settings: open.nullish(),
				access_group_ids: z.array(text).nullish(),
				default_team_member_models: z.array(open).nullish(),
				spend: count.nullish(),
				budget_reset_at: text.nullish(),
				model_spend: map.nullish(),
				model_max_budget: map.nullish(),
				policies: z.array(open).nullish(),
				allow_team_guardrail_config: flag.nullish(),
				updated_at: text.nullish(),
				created_at: text.nullish(),
				model_max_budget_usage: map.nullish(),
				caller_edit_access: z.looseObject({ kind: text.nullish() }).nullish(),
				access_group_models: z.array(text).nullish(),
				access_group_mcp_server_ids: z.array(open).nullish(),
				access_group_agent_ids: z.array(open).nullish(),
				access_group_skill_names: z.array(open).nullish(),
				access_group_vector_store_ids: z.array(open).nullish(),
				unresolved_access_group_ids: z.array(open).nullish(),
				access_group_details: z
					.array(
						z.looseObject({
							access_group_id: text.nullish(),
							access_group_name: text.nullish(),
							models: z.array(text).nullish(),
							mcp_server_ids: z.array(open).nullish(),
							agent_ids: z.array(open).nullish(),
							skill_names: z.array(open).nullish(),
							vector_store_ids: z.array(open).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		keys: z
			.array(
				z.looseObject({
					key_id: text.nullish(),
					token: text.nullish(),
					key_name: text.nullish(),
					key_alias: text.nullish(),
					soft_budget_cooldown: flag.nullish(),
					spend: count.nullish(),
					total_spend: count.nullish(),
					models: z.array(text).nullish(),
					aliases: map.nullish(),
					config: map.nullish(),
					router_settings: open.nullish(),
					team_id: text.nullish(),
					permissions: map.nullish(),
					metadata: map.nullish(),
					allowed_cache_controls: z.array(open).nullish(),
					allowed_routes: z.array(text).nullish(),
					allowed_ips: z.array(open).nullish(),
					key_type: text.nullish(),
					policies: z.array(open).nullish(),
					access_group_ids: z.array(open).nullish(),
					model_spend: map.nullish(),
					model_max_budget: map.nullish(),
					budget_fallbacks: map.nullish(),
					created_at: text.nullish(),
					created_by: text.nullish(),
					updated_at: text.nullish(),
					updated_by: text.nullish(),
					rotation_count: count.nullish(),
					auto_rotate: flag.nullish(),
					settings_updated_at: text.nullish(),
					expires: text.nullish(),
					user_id: text.nullish(),
					blocked: flag.nullish(),
					rpm_limit: count.nullish(),
					max_budget: count.nullish(),
					budget_duration: text.nullish(),
					budget_reset_at: text.nullish(),
				}),
			)
			.nullish(),
		team_memberships: z
			.array(
				z.looseObject({
					user_id: text.nullish(),
					team_id: text.nullish(),
					spend: count.nullish(),
					total_spend: count.nullish(),
					budget_source: text.nullish(),
					budget_id: text.nullish(),
					litellm_budget_table: z
						.looseObject({
							budget_id: text.nullish(),
							max_budget: count.nullish(),
							budget_duration: text.nullish(),
							allowed_models: z.array(open).nullish(),
							budget_reset_at: text.nullish(),
							created_at: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'teams.block': z.looseObject({
		team_id: text,
		team_alias: text.nullish(),
		admins: z.array(open).nullish(),
		members: z.array(open).nullish(),
		members_with_roles: z
			.array(
				z.looseObject({
					role: text.nullish(),
					user_id: text.nullish(),
					user_email: text.nullish(),
				}),
			)
			.nullish(),
		metadata: map.nullish(),
		max_budget: count.nullish(),
		spend: count.nullish(),
		models: z.array(text).nullish(),
		budget_duration: text.nullish(),
		budget_reset_at: text.nullish(),
		blocked: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		model_spend: map.nullish(),
		model_max_budget: map.nullish(),
		router_settings: open.nullish(),
		team_member_permissions: z.array(open).nullish(),
		access_group_ids: z.array(text).nullish(),
		policies: z.array(open).nullish(),
		default_team_member_models: z.array(open).nullish(),
		allow_team_guardrail_config: flag.nullish(),
	}),
	'teams.unblock': z.looseObject({
		team_id: text,
		team_alias: text.nullish(),
		admins: z.array(open).nullish(),
		members: z.array(open).nullish(),
		members_with_roles: z
			.array(
				z.looseObject({
					role: text.nullish(),
					user_id: text.nullish(),
					user_email: text.nullish(),
				}),
			)
			.nullish(),
		metadata: map.nullish(),
		max_budget: count.nullish(),
		spend: count.nullish(),
		models: z.array(text).nullish(),
		budget_duration: text.nullish(),
		budget_reset_at: text.nullish(),
		blocked: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		model_spend: map.nullish(),
		model_max_budget: map.nullish(),
		router_settings: open.nullish(),
		team_member_permissions: z.array(open).nullish(),
		access_group_ids: z.array(text).nullish(),
		policies: z.array(open).nullish(),
		default_team_member_models: z.array(open).nullish(),
		allow_team_guardrail_config: flag.nullish(),
	}),
	'teams.list': z.looseObject({
		teams: z.array(
			z.looseObject({
				team_alias: text.nullish(),
				team_id: text.nullish(),
				admins: z.array(open).nullish(),
				members: z.array(open).nullish(),
				members_with_roles: z
					.array(
						z.looseObject({
							user_id: text.nullish(),
							role: text.nullish(),
							user_email: text.nullish(),
						}),
					)
					.nullish(),
				team_member_permissions: z.array(open).nullish(),
				metadata: map.nullish(),
				max_budget: count.nullish(),
				budget_duration: text.nullish(),
				models: z.array(text).nullish(),
				blocked: flag.nullish(),
				router_settings: open.nullish(),
				access_group_ids: z.array(open).nullish(),
				default_team_member_models: z.array(open).nullish(),
				spend: count.nullish(),
				budget_reset_at: text.nullish(),
				model_spend: map.nullish(),
				model_max_budget: map.nullish(),
				policies: z.array(open).nullish(),
				allow_team_guardrail_config: flag.nullish(),
				updated_at: text.nullish(),
				created_at: text.nullish(),
				members_count: count.nullish(),
				keys_count: count.nullish(),
				caller_membership: z.looseObject({ spend: count.nullish() }).nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		page_size: count.nullish(),
		total_pages: count.nullish(),
	}),
	'teams.addModels': z.looseObject({
		team_id: text,
		team_alias: text.nullish(),
		admins: z.array(open).nullish(),
		members: z.array(open).nullish(),
		members_with_roles: z
			.array(z.looseObject({ role: text.nullish(), user_id: text.nullish() }))
			.nullish(),
		metadata: map.nullish(),
		max_budget: count.nullish(),
		spend: count.nullish(),
		models: z.array(text).nullish(),
		budget_duration: text.nullish(),
		budget_reset_at: text.nullish(),
		blocked: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		model_spend: map.nullish(),
		model_max_budget: map.nullish(),
		router_settings: open.nullish(),
		team_member_permissions: z.array(open).nullish(),
		access_group_ids: z.array(open).nullish(),
		policies: z.array(open).nullish(),
		default_team_member_models: z.array(open).nullish(),
		allow_team_guardrail_config: flag.nullish(),
	}),
	'teams.removeModels': z.looseObject({
		team_id: text,
		team_alias: text.nullish(),
		admins: z.array(open).nullish(),
		members: z.array(open).nullish(),
		members_with_roles: z
			.array(z.looseObject({ role: text.nullish(), user_id: text.nullish() }))
			.nullish(),
		metadata: map.nullish(),
		max_budget: count.nullish(),
		spend: count.nullish(),
		models: z.array(text).nullish(),
		budget_duration: text.nullish(),
		budget_reset_at: text.nullish(),
		blocked: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		model_spend: map.nullish(),
		model_max_budget: map.nullish(),
		router_settings: open.nullish(),
		team_member_permissions: z.array(open).nullish(),
		access_group_ids: z.array(open).nullish(),
		policies: z.array(open).nullish(),
		default_team_member_models: z.array(open).nullish(),
		allow_team_guardrail_config: flag.nullish(),
	}),
	'spend.getDailyByTeam': z.looseObject({
		results: z
			.array(
				z.looseObject({
					date: text.nullish(),
					metrics: z
						.looseObject({
							spend: count.nullish(),
							flat_cost: count.nullish(),
							ptu_hours: count.nullish(),
							prompt_tokens: count.nullish(),
							completion_tokens: count.nullish(),
							cache_read_input_tokens: count.nullish(),
							cache_creation_input_tokens: count.nullish(),
							cache_cost: count.nullish(),
							priced_cache_tokens: count.nullish(),
							compression_saved_tokens: count.nullish(),
							compression_savings_spend: count.nullish(),
							prompt_caching_savings_spend: count.nullish(),
							gateway_injected_caching_savings_spend: count.nullish(),
							autorouter_savings_spend: count.nullish(),
							guardrail_spend: count.nullish(),
							customer_margin_spend: count.nullish(),
							total_tokens: count.nullish(),
							successful_requests: count.nullish(),
							failed_requests: count.nullish(),
							api_requests: count.nullish(),
							total_response_time_ms: count.nullish(),
							timed_requests: count.nullish(),
						})
						.nullish(),
					breakdown: z
						.looseObject({
							mcp_servers: map.nullish(),
							models: map.nullish(),
							model_groups: map.nullish(),
							providers: map.nullish(),
							endpoints: map.nullish(),
							api_keys: map.nullish(),
							entities: map.nullish(),
							guardrails: map.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		metadata: map.nullish(),
	}),
	'spend.getTeamByUser': z.looseObject({
		start_date: text.nullish(),
		end_date: text.nullish(),
		results: z
			.array(
				z.looseObject({
					team_id: text.nullish(),
					team_alias: text.nullish(),
					user_id: text.nullish(),
					user_email: text.nullish(),
					user_alias: text.nullish(),
					spend: count.nullish(),
					prompt_tokens: count.nullish(),
					completion_tokens: count.nullish(),
					total_tokens: count.nullish(),
					api_requests: count.nullish(),
					successful_requests: count.nullish(),
					failed_requests: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'customers.block': z.looseObject({
		blocked_users: z.array(
			z.looseObject({
				user_id: text.nullish(),
				blocked: flag.nullish(),
				spend: count.nullish(),
				models: z.array(open).nullish(),
				budget_id: text.nullish(),
			}),
		),
	}),
	'customers.create': z.looseObject({
		user_id: text,
		blocked: flag.nullish(),
		alias: text.nullish(),
		spend: count.nullish(),
		models: z.array(open).nullish(),
		budget_id: text.nullish(),
		litellm_budget_table: z
			.looseObject({
				budget_id: text.nullish(),
				max_budget: count.nullish(),
				budget_duration: text.nullish(),
				allowed_models: z.array(open).nullish(),
				budget_reset_at: text.nullish(),
				created_at: text.nullish(),
			})
			.nullish(),
	}),
	'customers.get': z.looseObject({
		user_id: text.nullish(),
		blocked: flag.nullish(),
		spend: count.nullish(),
		models: z.array(open).nullish(),
		budget_id: text.nullish(),
		litellm_budget_table: z
			.looseObject({
				budget_id: text.nullish(),
				max_budget: count.nullish(),
				allowed_models: z.array(open).nullish(),
				created_at: text.nullish(),
			})
			.nullish(),
	}),
	'customers.update': z.looseObject({
		user_id: text,
		blocked: flag.nullish(),
		alias: text.nullish(),
		spend: count.nullish(),
		models: z.array(open).nullish(),
		budget_id: text.nullish(),
		litellm_budget_table: z
			.looseObject({
				budget_id: text.nullish(),
				max_budget: count.nullish(),
				budget_duration: text.nullish(),
				allowed_models: z.array(open).nullish(),
				budget_reset_at: text.nullish(),
				created_at: text.nullish(),
			})
			.nullish(),
	}),
	'customers.unblock': z.looseObject({
		user_id: text,
		blocked: flag.nullish(),
		spend: count.nullish(),
		models: z.array(open).nullish(),
		budget_id: text.nullish(),
		litellm_budget_table: z
			.looseObject({
				budget_id: text.nullish(),
				max_budget: count.nullish(),
				allowed_models: z.array(open).nullish(),
				created_at: text.nullish(),
			})
			.nullish(),
	}),
	'customers.delete': z.looseObject({
		deleted_customers: count,
		message: text.nullish(),
	}),
	'customers.list': z.array(
		z.looseObject({
			user_id: text.nullish(),
			blocked: flag.nullish(),
			spend: count.nullish(),
			models: z.array(open).nullish(),
			budget_id: text.nullish(),
			litellm_budget_table: z
				.looseObject({
					budget_id: text.nullish(),
					max_budget: count.nullish(),
					allowed_models: z.array(open).nullish(),
					created_at: text.nullish(),
				})
				.nullish(),
		}),
	),
	'spend.getDailyByCustomer': z.looseObject({
		results: z
			.array(
				z.looseObject({
					date: text.nullish(),
					metrics: z
						.looseObject({
							spend: count.nullish(),
							flat_cost: count.nullish(),
							ptu_hours: count.nullish(),
							prompt_tokens: count.nullish(),
							completion_tokens: count.nullish(),
							cache_read_input_tokens: count.nullish(),
							cache_creation_input_tokens: count.nullish(),
							cache_cost: count.nullish(),
							priced_cache_tokens: count.nullish(),
							compression_saved_tokens: count.nullish(),
							compression_savings_spend: count.nullish(),
							prompt_caching_savings_spend: count.nullish(),
							gateway_injected_caching_savings_spend: count.nullish(),
							autorouter_savings_spend: count.nullish(),
							guardrail_spend: count.nullish(),
							customer_margin_spend: count.nullish(),
							total_tokens: count.nullish(),
							successful_requests: count.nullish(),
							failed_requests: count.nullish(),
							api_requests: count.nullish(),
							total_response_time_ms: count.nullish(),
							timed_requests: count.nullish(),
						})
						.nullish(),
					breakdown: z
						.looseObject({
							mcp_servers: map.nullish(),
							models: map.nullish(),
							model_groups: map.nullish(),
							providers: map.nullish(),
							endpoints: map.nullish(),
							api_keys: map.nullish(),
							entities: map.nullish(),
							teams: z
								.record(
									z.string(),
									z.looseObject({
										metrics: map.nullish(),
										metadata: map.nullish(),
										api_key_breakdown: map.nullish(),
									}),
								)
								.nullish(),
							guardrails: map.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		metadata: map.nullish(),
	}),
	'budgets.list': z.looseObject({
		data: z.array(
			z.looseObject({
				budget_id: text.nullish(),
				max_budget: count.nullish(),
				rpm_limit: count.nullish(),
				budget_duration: text.nullish(),
				budget_reset_at: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		meta: z
			.looseObject({
				total_count: count.nullish(),
				page: count.nullish(),
				page_size: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				self: text.nullish(),
				first: text.nullish(),
				last: text.nullish(),
			})
			.nullish(),
	}),
	'teams.listMembers': z.looseObject({
		data: z.array(
			z.looseObject({
				user_id: text.nullish(),
				role: text.nullish(),
				team_id: text.nullish(),
				spend: count.nullish(),
				total_spend: count.nullish(),
				budget_source: text.nullish(),
				user_email: text.nullish(),
				user_alias: text.nullish(),
				budget_id: text.nullish(),
				litellm_budget_table: z
					.looseObject({
						budget_id: text.nullish(),
						max_budget: count.nullish(),
						budget_duration: text.nullish(),
						allowed_models: z.array(open).nullish(),
						budget_reset_at: text.nullish(),
						created_at: text.nullish(),
					})
					.nullish(),
			}),
		),
		meta: z
			.looseObject({
				total_count: count.nullish(),
				page: count.nullish(),
				page_size: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
		links: z
			.looseObject({
				self: text.nullish(),
				first: text.nullish(),
				last: text.nullish(),
			})
			.nullish(),
	}),
	'spend.listRequests': z.looseObject({
		data: z.array(
			z.looseObject({
				request_id: text.nullish(),
				call_type: text.nullish(),
				api_key: text.nullish(),
				spend: count.nullish(),
				total_tokens: count.nullish(),
				prompt_tokens: count.nullish(),
				completion_tokens: count.nullish(),
				startTime: text.nullish(),
				endTime: text.nullish(),
				model: text.nullish(),
				model_id: text.nullish(),
				model_group: text.nullish(),
				custom_llm_provider: text.nullish(),
				user: text.nullish(),
				cache_hit: text.nullish(),
				request_tags: z.array(text).nullish(),
				team_id: text.nullish(),
				end_user: text.nullish(),
				session_id: text.nullish(),
				status: text.nullish(),
				request_duration_ms: count.nullish(),
				key_alias: text.nullish(),
				error_code: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		page_size: count.nullish(),
		total_pages: count.nullish(),
		total_is_capped: flag.nullish(),
	}),
	'budgets.create': z.looseObject({
		budget_id: text,
		max_budget: count.nullish(),
		rpm_limit: count.nullish(),
		budget_duration: text.nullish(),
		budget_reset_at: text.nullish(),
		budget_reset_count: count.nullish(),
		allowed_models: z.array(open).nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'budgets.update': z.looseObject({
		budget_id: text,
		max_budget: count.nullish(),
		budget_reset_count: count.nullish(),
		allowed_models: z.array(open).nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'budgets.get': z.array(
		z.looseObject({
			budget_id: text.nullish(),
			max_budget: count.nullish(),
			rpm_limit: count.nullish(),
			budget_duration: text.nullish(),
			budget_reset_at: text.nullish(),
			budget_reset_count: count.nullish(),
			allowed_models: z.array(open).nullish(),
			created_at: text.nullish(),
			created_by: text.nullish(),
			updated_at: text.nullish(),
			updated_by: text.nullish(),
		}),
	),
	'budgets.delete': z.looseObject({
		budget_id: text,
		max_budget: count.nullish(),
		rpm_limit: count.nullish(),
		budget_duration: text.nullish(),
		budget_reset_at: text.nullish(),
		budget_reset_count: count.nullish(),
		allowed_models: z.array(open).nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'models.update': z.looseObject({
		model_id: text,
		model_name: text.nullish(),
		blocked: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'models.block': z.looseObject({
		model_id: text,
		model_name: text.nullish(),
		blocked: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'models.unblock': z.looseObject({
		model_id: text,
		model_name: text.nullish(),
		blocked: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'models.delete': z.looseObject({
		message: z.string().regex(/deleted successfully/),
	}),
	'models.create': z.looseObject({
		model_id: text,
		model_name: text.nullish(),
		blocked: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tags.create': z.looseObject({
		message: text.nullish(),
		tag: z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			models: z.array(open).nullish(),
			model_info: map.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			created_by: text.nullish(),
		}),
	}),
	'tags.update': z.looseObject({
		message: text.nullish(),
		tag: z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			models: z.array(open).nullish(),
			model_info: map.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			created_by: text.nullish(),
		}),
	}),
	'tags.get': z.record(
		z.string(),
		z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			models: z.array(open).nullish(),
			model_info: map.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			created_by: text.nullish(),
			litellm_budget_table: z
				.looseObject({
					budget_id: text.nullish(),
					max_budget: count.nullish(),
					budget_duration: text.nullish(),
					budget_reset_at: text.nullish(),
					budget_reset_count: count.nullish(),
					allowed_models: z.array(open).nullish(),
					created_at: text.nullish(),
					created_by: text.nullish(),
					updated_at: text.nullish(),
					updated_by: text.nullish(),
				})
				.nullish(),
		}),
	),
	'tags.list': z.array(
		z.looseObject({
			name: text.nullish(),
			models: z.array(open).nullish(),
			model_info: map.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			created_by: text.nullish(),
			litellm_budget_table: z
				.looseObject({
					budget_id: text.nullish(),
					max_budget: count.nullish(),
					budget_reset_count: count.nullish(),
					allowed_models: z.array(open).nullish(),
					created_at: text.nullish(),
					created_by: text.nullish(),
					updated_at: text.nullish(),
					updated_by: text.nullish(),
					budget_duration: text.nullish(),
					budget_reset_at: text.nullish(),
				})
				.nullish(),
			description: text.nullish(),
		}),
	),
	'tags.delete': z.looseObject({
		message: z.string().regex(/deleted successfully/),
	}),
	'spend.getDailyByTag': z.looseObject({
		results: z
			.array(
				z.looseObject({
					date: text.nullish(),
					metrics: z
						.looseObject({
							spend: count.nullish(),
							flat_cost: count.nullish(),
							ptu_hours: count.nullish(),
							prompt_tokens: count.nullish(),
							completion_tokens: count.nullish(),
							cache_read_input_tokens: count.nullish(),
							cache_creation_input_tokens: count.nullish(),
							cache_cost: count.nullish(),
							priced_cache_tokens: count.nullish(),
							compression_saved_tokens: count.nullish(),
							compression_savings_spend: count.nullish(),
							prompt_caching_savings_spend: count.nullish(),
							gateway_injected_caching_savings_spend: count.nullish(),
							autorouter_savings_spend: count.nullish(),
							guardrail_spend: count.nullish(),
							customer_margin_spend: count.nullish(),
							total_tokens: count.nullish(),
							successful_requests: count.nullish(),
							failed_requests: count.nullish(),
							api_requests: count.nullish(),
							total_response_time_ms: count.nullish(),
							timed_requests: count.nullish(),
						})
						.nullish(),
					breakdown: z
						.looseObject({
							mcp_servers: map.nullish(),
							models: map.nullish(),
							model_groups: map.nullish(),
							providers: map.nullish(),
							endpoints: map.nullish(),
							api_keys: map.nullish(),
							entities: map.nullish(),
							guardrails: map.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		metadata: map.nullish(),
	}),
	'spend.estimate': z.looseObject({
		model: text.nullish(),
		input_tokens: count.nullish(),
		output_tokens: count.nullish(),
		cache_read_input_tokens: count.nullish(),
		cache_creation_input_tokens: count.nullish(),
		reasoning_tokens: count.nullish(),
		num_requests_per_day: count.nullish(),
		cost_per_request: count.nullish(),
		input_cost_per_request: count.nullish(),
		output_cost_per_request: count.nullish(),
		margin_cost_per_request: count.nullish(),
		cache_read_cost_per_request: count.nullish(),
		cache_creation_cost_per_request: count.nullish(),
		reasoning_cost_per_request: count.nullish(),
		daily_cost: count.nullish(),
		daily_input_cost: count.nullish(),
		daily_output_cost: count.nullish(),
		daily_margin_cost: count.nullish(),
		daily_cache_read_cost: count.nullish(),
		daily_cache_creation_cost: count.nullish(),
		daily_reasoning_cost: count.nullish(),
		input_cost_per_token: count.nullish(),
		output_cost_per_token: count.nullish(),
		cache_read_input_token_cost: count.nullish(),
		cache_creation_input_token_cost: count.nullish(),
		output_cost_per_reasoning_token: count.nullish(),
		provider: text.nullish(),
	}),
	'fallbacks.set': z.looseObject({
		model: text,
		fallback_models: z.array(text).nullish(),
		fallback_type: text.nullish(),
		message: text.nullish(),
	}),
	'fallbacks.get': z.looseObject({
		model: text.nullish(),
		fallback_models: z.array(text).nullish(),
		fallback_type: text.nullish(),
	}),
	'fallbacks.delete': z.looseObject({
		model: text,
		fallback_type: text.nullish(),
		message: text.nullish(),
	}),
	'guardrails.createFilter': z.looseObject({
		guardrail_name: text.nullish(),
		litellm_params: z
			.looseObject({
				unreachable_fallback: text.nullish(),
				fail_on_error: flag.nullish(),
				patterns: z
					.array(
						z.looseObject({
							pattern_type: text.nullish(),
							pattern_name: text.nullish(),
							action: text.nullish(),
						}),
					)
					.nullish(),
				blocked_words: z
					.array(
						z.looseObject({ keyword: text.nullish(), action: text.nullish() }),
					)
					.nullish(),
				default_on: flag.nullish(),
				presidio_language: text.nullish(),
				guardrail: text.nullish(),
				mode: open.nullish(),
			})
			.nullish(),
		guardrail_id: text,
	}),
	'guardrails.test': z.looseObject({ blocked: flag, text: text.nullish() }),
	'guardrails.getUsage': z.looseObject({
		chart: z
			.array(
				z.looseObject({
					blocked: count.nullish(),
					date: text.nullish(),
					passed: count.nullish(),
				}),
			)
			.nullish(),
		passRate: count.nullish(),
		rows: z
			.array(
				z.looseObject({
					failRate: count.nullish(),
					id: text.nullish(),
					name: text.nullish(),
					provider: text.nullish(),
					requestsEvaluated: count.nullish(),
					status: text.nullish(),
					trend: text.nullish(),
					type: text.nullish(),
					untrackedUsageUnits: map.nullish(),
					usageUnits: map.nullish(),
				}),
			)
			.nullish(),
		totalBlocked: count.nullish(),
		totalRequests: count.nullish(),
		totalUntrackedUsageUnits: map.nullish(),
		totalUsageUnits: map.nullish(),
	}),
	'guardrails.get': z.looseObject({
		guardrail_id: text.nullish(),
		guardrail_name: text.nullish(),
		litellm_params: z
			.looseObject({
				patterns: z
					.array(
						z.looseObject({
							pattern_type: text.nullish(),
							pattern: text.nullish(),
							name: text.nullish(),
							action: text.nullish(),
						}),
					)
					.nullish(),
				blocked_words: z
					.array(
						z.looseObject({ keyword: text.nullish(), action: text.nullish() }),
					)
					.nullish(),
				default_on: flag.nullish(),
				fail_on_error: flag.nullish(),
				unreachable_fallback: text.nullish(),
				mode: open.nullish(),
				guardrail: text.nullish(),
				presidio_language: text.nullish(),
			})
			.nullish(),
		guardrail_info: open.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		guardrail_definition_location: text.nullish(),
	}),
	'guardrails.update': z.looseObject({
		guardrail_id: text,
		guardrail_name: text.nullish(),
		litellm_params: z
			.looseObject({
				mode: open.nullish(),
				patterns: z
					.array(
						z.looseObject({
							name: text.nullish(),
							action: text.nullish(),
							pattern: text.nullish(),
							pattern_type: text.nullish(),
						}),
					)
					.nullish(),
				guardrail: text.nullish(),
				default_on: flag.nullish(),
				blocked_words: z
					.array(
						z.looseObject({ action: text.nullish(), keyword: text.nullish() }),
					)
					.nullish(),
				fail_on_error: flag.nullish(),
				presidio_language: text.nullish(),
				unreachable_fallback: text.nullish(),
			})
			.nullish(),
		guardrail_info: open.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		status: text.nullish(),
	}),
	'guardrails.setFilterRules': z.looseObject({
		guardrail_id: text,
		guardrail_name: text.nullish(),
		litellm_params: z
			.looseObject({
				mode: open.nullish(),
				patterns: z
					.array(
						z.looseObject({
							name: text.nullish(),
							action: text.nullish(),
							pattern: text.nullish(),
							pattern_type: text.nullish(),
						}),
					)
					.nullish(),
				guardrail: text.nullish(),
				default_on: flag.nullish(),
				blocked_words: z
					.array(
						z.looseObject({ action: text.nullish(), keyword: text.nullish() }),
					)
					.nullish(),
				fail_on_error: flag.nullish(),
				presidio_language: text.nullish(),
				unreachable_fallback: text.nullish(),
			})
			.nullish(),
		guardrail_info: open.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		status: text.nullish(),
	}),
	'guardrails.delete': z.looseObject({
		message: z.string().regex(/deleted successfully/),
	}),
	'guardrails.list': z.looseObject({
		guardrails: z.array(
			z.looseObject({
				created_at: text.nullish(),
				guardrail_definition_location: text.nullish(),
				guardrail_id: text.nullish(),
				guardrail_info: open.nullish(),
				guardrail_name: text.nullish(),
				litellm_params: z
					.looseObject({
						blocked_words: z
							.array(
								z.looseObject({
									action: text.nullish(),
									keyword: text.nullish(),
								}),
							)
							.nullish(),
						default_on: flag.nullish(),
						fail_on_error: flag.nullish(),
						patterns: z
							.array(
								z.looseObject({
									pattern_type: text.nullish(),
									pattern: text.nullish(),
									name: text.nullish(),
									action: text.nullish(),
								}),
							)
							.nullish(),
						unreachable_fallback: text.nullish(),
						mode: open.nullish(),
						guardrail: text.nullish(),
						presidio_language: text.nullish(),
					})
					.nullish(),
				updated_at: text.nullish(),
			}),
		),
	}),
	'policies.list': z.looseObject({
		policies: map.nullish(),
		total_count: count.nullish(),
	}),
	'prompts.create': z.looseObject({
		prompt_id: text,
		litellm_params: z
			.looseObject({
				prompt_id: text.nullish(),
				prompt_integration: text.nullish(),
				dotprompt_content: text.nullish(),
			})
			.nullish(),
		prompt_info: z
			.looseObject({ prompt_type: text.nullish(), environment: text.nullish() })
			.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		version: count.nullish(),
		environment: text.nullish(),
		created_by: text.nullish(),
	}),
	'prompts.list': z.looseObject({
		prompts: z.array(
			z.looseObject({
				created_at: text.nullish(),
				created_by: text.nullish(),
				environment: text.nullish(),
				litellm_params: z
					.looseObject({
						dotprompt_content: text.nullish(),
						prompt_id: text.nullish(),
						prompt_integration: text.nullish(),
					})
					.nullish(),
				prompt_id: text.nullish(),
				prompt_info: z
					.looseObject({
						environment: text.nullish(),
						prompt_type: text.nullish(),
					})
					.nullish(),
				updated_at: text.nullish(),
			}),
		),
	}),
	'prompts.get': z.looseObject({
		environments: z.array(text).nullish(),
		prompt_spec: z
			.looseObject({
				created_at: text.nullish(),
				created_by: text.nullish(),
				environment: text.nullish(),
				litellm_params: z
					.looseObject({
						dotprompt_content: text.nullish(),
						prompt_id: text.nullish(),
						prompt_integration: text.nullish(),
					})
					.nullish(),
				prompt_id: text.nullish(),
				prompt_info: z
					.looseObject({
						environment: text.nullish(),
						prompt_type: text.nullish(),
					})
					.nullish(),
				updated_at: text.nullish(),
				version: count.nullish(),
			})
			.nullish(),
		raw_prompt_template: z
			.looseObject({
				content: text.nullish(),
				litellm_prompt_id: text.nullish(),
				metadata: map.nullish(),
			})
			.nullish(),
	}),
	'prompts.getVersion': z.looseObject({
		environments: z.array(text).nullish(),
		prompt_spec: z
			.looseObject({
				created_at: text.nullish(),
				created_by: text.nullish(),
				environment: text.nullish(),
				litellm_params: z
					.looseObject({
						dotprompt_content: text.nullish(),
						prompt_id: text.nullish(),
						prompt_integration: text.nullish(),
					})
					.nullish(),
				prompt_id: text.nullish(),
				prompt_info: z
					.looseObject({
						environment: text.nullish(),
						prompt_type: text.nullish(),
					})
					.nullish(),
				updated_at: text.nullish(),
				version: count.nullish(),
			})
			.nullish(),
		raw_prompt_template: z
			.looseObject({
				content: text.nullish(),
				litellm_prompt_id: text.nullish(),
				metadata: map.nullish(),
			})
			.nullish(),
	}),
	'prompts.update': z.looseObject({
		prompt_id: text,
		litellm_params: z
			.looseObject({
				prompt_id: text.nullish(),
				prompt_integration: text.nullish(),
				dotprompt_content: text.nullish(),
			})
			.nullish(),
		prompt_info: z
			.looseObject({ prompt_type: text.nullish(), environment: text.nullish() })
			.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		version: count.nullish(),
		environment: text.nullish(),
		created_by: text.nullish(),
	}),
	'prompts.delete': z.looseObject({
		message: z.string().regex(/deleted successfully/),
	}),
	'prompts.listVersions': z.looseObject({
		prompts: z.array(
			z.looseObject({
				created_at: text.nullish(),
				created_by: text.nullish(),
				environment: text.nullish(),
				litellm_params: z
					.looseObject({
						dotprompt_content: text.nullish(),
						prompt_id: text.nullish(),
						prompt_integration: text.nullish(),
					})
					.nullish(),
				prompt_id: text.nullish(),
				prompt_info: z
					.looseObject({
						environment: text.nullish(),
						prompt_type: text.nullish(),
					})
					.nullish(),
				updated_at: text.nullish(),
				version: count.nullish(),
			}),
		),
	}),
	'accessGroups.list': z.array(
		z.looseObject({
			access_agent_ids: z.array(open).nullish(),
			access_agents: z.array(open).nullish(),
			access_group_id: text.nullish(),
			access_group_name: text.nullish(),
			access_mcp_server_ids: z.array(open).nullish(),
			access_mcp_servers: z.array(open).nullish(),
			access_model_names: z.array(text).nullish(),
			access_skill_names: z.array(open).nullish(),
			access_vector_store_ids: z.array(open).nullish(),
			access_vector_stores: z.array(open).nullish(),
			assigned_key_ids: z.array(open).nullish(),
			assigned_keys: z.array(open).nullish(),
			assigned_team_ids: z.array(text).nullish(),
			assigned_teams: z
				.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
				.nullish(),
			created_at: text.nullish(),
			created_by: text.nullish(),
			description: text.nullish(),
			updated_at: text.nullish(),
			updated_by: text.nullish(),
		}),
	),
	'accessGroups.create': z.looseObject({
		access_agent_ids: z.array(open).nullish(),
		access_agents: z.array(open).nullish(),
		access_group_id: text,
		access_group_name: text.nullish(),
		access_mcp_server_ids: z.array(open).nullish(),
		access_mcp_servers: z.array(open).nullish(),
		access_model_names: z.array(text).nullish(),
		access_skill_names: z.array(open).nullish(),
		access_vector_store_ids: z.array(open).nullish(),
		access_vector_stores: z.array(open).nullish(),
		assigned_key_ids: z.array(open).nullish(),
		assigned_keys: z.array(open).nullish(),
		assigned_team_ids: z.array(text).nullish(),
		assigned_teams: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		description: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'accessGroups.get': z.looseObject({
		access_agent_ids: z.array(open).nullish(),
		access_agents: z.array(open).nullish(),
		access_group_id: text.nullish(),
		access_group_name: text.nullish(),
		access_mcp_server_ids: z.array(open).nullish(),
		access_mcp_servers: z.array(open).nullish(),
		access_model_names: z.array(text).nullish(),
		access_skill_names: z.array(open).nullish(),
		access_vector_store_ids: z.array(open).nullish(),
		access_vector_stores: z.array(open).nullish(),
		assigned_key_ids: z.array(open).nullish(),
		assigned_keys: z.array(open).nullish(),
		assigned_team_ids: z.array(text).nullish(),
		assigned_teams: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		description: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'accessGroups.update': z.looseObject({
		access_agent_ids: z.array(open).nullish(),
		access_agents: z.array(open).nullish(),
		access_group_id: text,
		access_group_name: text.nullish(),
		access_mcp_server_ids: z.array(open).nullish(),
		access_mcp_servers: z.array(open).nullish(),
		access_model_names: z.array(text).nullish(),
		access_skill_names: z.array(open).nullish(),
		access_vector_store_ids: z.array(open).nullish(),
		access_vector_stores: z.array(open).nullish(),
		assigned_key_ids: z.array(open).nullish(),
		assigned_keys: z.array(open).nullish(),
		assigned_team_ids: z.array(text).nullish(),
		assigned_teams: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		created_at: text.nullish(),
		created_by: text.nullish(),
		description: text.nullish(),
		updated_at: text.nullish(),
		updated_by: text.nullish(),
	}),
	'accessGroups.delete': z.null(),
};
