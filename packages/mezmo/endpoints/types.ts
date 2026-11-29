import { z } from 'zod';

export type MezmoJsonValue =
	| string
	| number
	| boolean
	| null
	| MezmoJsonValue[]
	| { [key: string]: MezmoJsonValue };

// Used where OpenAPI leaves JSON values unconstrained, including screen position items and log-line fields.
export const MezmoJsonValueSchema: z.ZodType<MezmoJsonValue> = z.lazy(() =>
	z.union([
		z.string(),
		z.number(),
		z.boolean(),
		z.null(),
		z.array(MezmoJsonValueSchema),
		z.record(z.string(), MezmoJsonValueSchema),
	]),
);

// The OpenAPI response schemas allow additional response fields unless they explicitly set additionalProperties: false.
const openResponse = <T extends z.ZodRawShape>(shape: T) =>
	z.object(shape).passthrough();

// Request catchalls appear only where Mezmo's OpenAPI explicitly sets additionalProperties: true; all other request objects are strict.

export type TemplateOperator = {
	type?: string;
	key?: string;
	keys?: string[];
	field?: string;
	start?: string;
	end?: string;
	ignoreEmptyElements?: boolean;
	delimiter?: string;
	preservePairs?: string[];
	operators?: TemplateOperator[] /* unknown because OpenAPI leaves arbitrary properties unconstrained on this recursive operator schema. */;
	[key: string]: unknown;
};
export const TemplateOperatorSchema: z.ZodType<TemplateOperator> = z.lazy(() =>
	z
		.object({
			type: z.string().optional(),
			key: z.string().optional(),
			keys: z.array(z.string()).optional(),
			field: z.string().optional(),
			start: z.string().optional(),
			end: z.string().optional(),
			ignoreEmptyElements: z.boolean().optional(),
			delimiter: z.string().optional(),
			preservePairs: z.array(z.string()).optional(),
			operators: z.array(TemplateOperatorSchema).optional(),
		})
		.passthrough(),
);
const TemplateOperatorsSchema = z.array(TemplateOperatorSchema);

const Contracta5b31af24 = z.array(z.string().max(24)).max(50);

const Contract18007f8ac = z
	.object({
		manage: z.boolean().optional(),
		write: z.boolean().optional(),
		read: z.boolean().optional(),
	})
	.strict();

const Contract1b41e3ae8 = z
	.object({
		access_token: Contract18007f8ac.optional(),
		account: Contract18007f8ac.optional(),
		agent: Contract18007f8ac.optional(),
		alert: Contract18007f8ac.optional(),
		archiving: Contract18007f8ac.optional(),
		audit: Contract18007f8ac.optional(),
		billing: Contract18007f8ac.optional(),
		board: Contract18007f8ac.optional(),
		category: Contract18007f8ac.optional(),
		custom_parsing: Contract18007f8ac.optional(),
		deployment: Contract18007f8ac.optional(),
		diagnostic: Contract18007f8ac.optional(),
		domain: Contract18007f8ac.optional(),
		enterprise: Contract18007f8ac.optional(),
		exclusion: Contract18007f8ac.optional(),
		index_rate_alert: Contract18007f8ac.optional(),
		ingest_instruction: Contract18007f8ac.optional(),
		ingest_key: Contract18007f8ac.optional(),
		integration: Contract18007f8ac.optional(),
		investigation: Contract18007f8ac.optional(),
		log: Contract18007f8ac.optional(),
		metric: Contract18007f8ac.optional(),
		pipeline: Contract18007f8ac.optional(),
		policy: Contract18007f8ac.optional(),
		processor_group: Contract18007f8ac.optional(),
		rehydration: Contract18007f8ac.optional(),
		replication: Contract18007f8ac.optional(),
		role: Contract18007f8ac.optional(),
		screen: Contract18007f8ac.optional(),
		service_account: Contract18007f8ac.optional(),
		shared_source: Contract18007f8ac.optional(),
		signing_key: Contract18007f8ac.optional(),
		streaming: Contract18007f8ac.optional(),
		template_library: Contract18007f8ac.optional(),
		trace: Contract18007f8ac.optional(),
		usage_quota: Contract18007f8ac.optional(),
		user: Contract18007f8ac.optional(),
		variable_retention: Contract18007f8ac.optional(),
		view: Contract18007f8ac.optional(),
		workflow: Contract18007f8ac.optional(),
	})
	.strict();

const ComponentPermissionsRequestInput = Contract1b41e3ae8;

const Contract828078ca8 = z
	.object({
		expire_at: z
			.string()
			.datetime({ offset: true })
			.max(35)
			.nullable()
			.optional(),
		name: z.string().min(3).max(128),
		roles: Contracta5b31af24.optional(),
		permissions: ComponentPermissionsRequestInput.optional(),
	})
	.strict();

const Contract381c1079b = z
	.object({ name: z.string().min(3).max(128) })
	.strict();

const ComponentIntegrationInput = z.string();

const ComponentBucketInput = z.string();

const ComponentEndpointInput = z.string();

const ComponentApikeyInput = z.string();

const ComponentResourceinstanceidInput = z.string();

const ComponentAccountnameInput = z.string();

const ComponentAccountkeyInput = z.string();

const ComponentProjectidInput = z.string();

const ComponentSpaceInput = z.string();

const ComponentAccesskeyInput = z.string();

const ComponentSecretkeyInput = z.string();

const ComponentAuthurlInput = z.string();

const ComponentExpiresInput = z.string();

const ComponentUsernameInput = z.string();

const ComponentPasswordInput = z.string();

const ComponentTenantnameInput = z.string();

const Contractc51e4da10 = z
	.object({
		integration: ComponentIntegrationInput.optional(),
		bucket: ComponentBucketInput.optional(),
		endpoint: ComponentEndpointInput.optional(),
		apikey: ComponentApikeyInput.optional(),
		resourceinstanceid: ComponentResourceinstanceidInput.optional(),
		accountname: ComponentAccountnameInput.optional(),
		accountkey: ComponentAccountkeyInput.optional(),
		projectid: ComponentProjectidInput.optional(),
		space: ComponentSpaceInput.optional(),
		accesskey: ComponentAccesskeyInput.optional(),
		secretkey: ComponentSecretkeyInput.optional(),
		authurl: ComponentAuthurlInput.optional(),
		expires: ComponentExpiresInput.optional(),
		username: ComponentUsernameInput.optional(),
		password: ComponentPasswordInput.optional(),
		tenantname: ComponentTenantnameInput.optional(),
	})
	.strict();

const ComponentArchivingConfigRequestInput = Contractc51e4da10;

const Contracta8263f8e8 = z
	.object({ type: z.string().min(4).max(50).optional() })
	.catchall(MezmoJsonValueSchema);

const Contract98de36381 = z
	.object({
		company: z.string().max(250).optional(),
		owneremail: z.string().email().max(320).optional(),
		external_id: z.string().max(255).nullable().optional(),
		plan: Contracta8263f8e8.optional(),
		retention: z.number().int().min(0).max(90).optional(),
		enable_syslog: z.boolean().optional(),
		include_admins: z.boolean().optional(),
	})
	.strict();

const Contractb7dfe5d26 = z
	.object({
		plan: z.string().min(4).max(50).optional(),
		owner: z.string().email().optional(),
	})
	.strict();

const ComponentHostsInput = z.string();

const Contract5e994ff1f = z.array(ComponentHostsInput);

const ComponentAppsInput = z.string();

const Contractbeabf64dc = z.array(ComponentAppsInput);

const ComponentQueryInput = z.string();

const Contract03f492959 = z
	.object({
		hosts: Contract5e994ff1f.optional(),
		apps: Contractbeabf64dc.optional(),
		title: z.string().min(1),
		active: z.boolean().optional(),
		indexonly: z.boolean().optional(),
		query: ComponentQueryInput.optional(),
	})
	.strict();

const ComponentStreamExclusionRequestInput = Contract03f492959;

const ComponentEmailsInput = z.string();

const Contract126f2807f = z.array(ComponentEmailsInput);

const ComponentKeyInput = z.string();

const Contractd2e91b050 = z.array(ComponentKeyInput);

const ComponentUrlInput = z.string();

const Contractaab734e6e = z.array(ComponentUrlInput);

const ComponentMethodInput = z.enum(['POST', 'PUT', 'PATCH']);

const ComponentXMYHEADERInput = z.string();

const Contract7470150ec = z
	.object({ timestamp: ComponentXMYHEADERInput.optional() })
	.strict();

const ComponentHeadersInput = Contract7470150ec;

const Contractf59bd5e89 = z
	.object({
		url: ComponentUrlInput.optional(),
		method: ComponentMethodInput.optional(),
		headers: ComponentHeadersInput.optional(),
		bodyTemplate: z.string().optional(),
	})
	.strict();

const ComponentIndexRateAlertWebhookConfigResponseInput = Contractf59bd5e89;

const Contract837d91b4b = z.array(
	ComponentIndexRateAlertWebhookConfigResponseInput,
);

const Contract9587f7713 = z
	.object({
		email: Contract126f2807f.optional(),
		pagerduty: Contractd2e91b050.optional(),
		slack: Contractaab734e6e.optional(),
		webhook: Contract837d91b4b.optional(),
	})
	.strict();

const Contractc837c5b12 = z
	.object({
		max_lines: z.number().int().optional(),
		max_z_score: z.number().int().optional(),
		threshold_alert: z.enum(['separate', 'both']).optional(),
		frequency: z.enum(['hourly', 'daily']).optional(),
		channels: Contract9587f7713.optional(),
		enabled: z.boolean().optional(),
	})
	.strict();

const ComponentIndexRateAlertConfigResponseInput = Contractc837c5b12;

const ComponentKeyNameInput = z.string().max(30);

const Contract22e99902d = z
	.object({ name: ComponentKeyNameInput.optional() })
	.strict();

const ComponentKeysPutInput = Contract22e99902d;

const ComponentKeyIdInput = z.string();

const ComponentRbacGroupIdInput = z.string();

const Contract30f567390 = z.array(ComponentRbacGroupIdInput);

const Contract32d0a8ba0 = z
	.object({
		email: z.string().email(),
		role: z.enum(['admin', 'readonly', 'member']),
		groups: Contract30f567390.optional(),
	})
	.strict();

const ComponentMemberEmailInput = z.string();

// Mezmo documents that the owner role cannot be created or set through this API.
const ComponentRoleInput = z.enum(['admin', 'readonly', 'member']);

const Contract5abe11007 = z
	.object({
		role: ComponentRoleInput.optional(),
		groups: Contract30f567390.optional(),
	})
	.strict();

const ComponentMembersPutInput = Contract5abe11007;

const Contract15f98e7e7 = z
	.array(z.string().max(24))
	.max(25)
	.refine((items) => new Set(items).size === items.length, {
		message: 'Items must be unique',
	});

const Contract939c44810 = z
	.array(z.string().max(500))
	.max(25)
	.refine((items) => new Set(items).size === items.length, {
		message: 'Items must be unique',
	});

const Contract666333efa = z
	.object({
		permissions: ComponentPermissionsRequestInput.optional(),
		name: z.string().min(2).max(128),
		roles: Contract15f98e7e7,
		context_filter: Contract939c44810.optional(),
	})
	.strict();

const Contractb165a3eff = z.array(z.string());

const Contract3d5128977 = z.array(MezmoJsonValueSchema);

const Contract5dfabb5cf = z
	.object({ start: Contract3d5128977, end: Contract3d5128977 })
	.strict();

const Contract2c2bde3fc = z
	.object({
		id: z.string(),
		type: z.enum(['count', 'gauge', 'table', 'time-shifted-graph']),
		operation: z.enum([
			'count',
			'min',
			'max',
			'avg',
			'cum',
			'diff',
			'percentile-75',
			'percentile-85',
			'percentile-95',
			'percentile-99',
		]),
		duration: z.union([
			z.enum([
				'hourly-compare',
				'daily-compare',
				'weekly-compare',
				'iso-weekly-compare',
			]),
			z.enum([
				'hourly',
				'daily',
				'weekly',
				'iso-weekly',
				'1m',
				'30m',
				'1h',
				'2h',
				'4h',
				'8h',
				'12h',
				'1d',
				'2d',
				'4d',
				'1w',
				'2w',
			]),
		]),
		field: z.string(),
		match: z.string().optional(),
		filter: z.string().optional(),
		label: z.string().optional(),
		position: Contract5dfabb5cf,
		sort: z.enum(['asc', 'desc']).optional(),
		rows: MezmoJsonValueSchema.optional(),
		leftLabel: MezmoJsonValueSchema.optional(),
		rightLabel: MezmoJsonValueSchema.optional(),
		showBarChart: MezmoJsonValueSchema.optional(),
		groupBy: MezmoJsonValueSchema.optional(),
		min: MezmoJsonValueSchema.optional(),
		max: MezmoJsonValueSchema.optional(),
		units: MezmoJsonValueSchema.optional(),
		format: z
			.enum([
				'number-integer',
				'number-tenths',
				'number-ten-thousandths',
				'number-unformatted',
				'currency-prefix',
				'currency-postfix',
				'bytes-si',
				'percent-integer',
				'percent-thousandths',
				'time-HH:mm:ss',
			])
			.optional(),
	})
	.strict();

const Contract91941ad10 = z.array(Contract2c2bde3fc);

const Contractcceff55a6 = z
	.object({
		title: z.string(),
		ratio: z.enum(['3:2', '4:3', '5:4', '16:9', '16:10', '21:9']),
		rotate90Degrees: z.boolean(),
		background: z.enum(['dark', 'light']),
		categories: Contractb165a3eff.optional(),
		widgets: Contract91941ad10.optional(),
	})
	.strict();

const ComponentScreenResourceInput = Contractcceff55a6;

const Contracte005e6246 = z
	.array(z.string().max(24))
	.max(50)
	.refine((items) => new Set(items).size === items.length, {
		message: 'Items must be unique',
	});

const Contract7f02dd69c = z
	.object({
		roles: Contracte005e6246.optional(),
		name: z
			.string()
			.min(3)
			.max(128)
			.regex(new RegExp('^[a-zA-Z0-9_\\-.\\[\\]() ]+$')),
		expire_after: z.number().min(1).max(365).nullable().optional(),
		description: z.string().max(250).nullable().optional(),
		permissions: ComponentPermissionsRequestInput.optional(),
	})
	.strict();

const Contracte16c78ed4 = z
	.object({
		name: z
			.string()
			.min(3)
			.max(128)
			.regex(new RegExp('^[a-zA-Z0-9_\\-.\\[\\]() ]+$')),
		description: z.string().max(250).nullable().optional(),
		roles: Contract15f98e7e7.optional(),
		permissions: ComponentPermissionsRequestInput.optional(),
	})
	.strict();

const ComponentUuid4Input = z.string().uuid();

const Contractc2167229b = z.object({ token: ComponentUuid4Input }).strict();

const Contractc80d549c6 = z
	.array(z.string().min(2).max(128))
	.max(50)
	.refine((items) => new Set(items).size === items.length, {
		message: 'Items must be unique',
	});

const Contractcaed79495 = z
	.object({
		firstname: z.string().max(50).optional(),
		lastname: z.string().max(50).optional(),
		email: z.string().email().max(320),
		roles: Contractc80d549c6.optional(),
		permissions: ComponentPermissionsRequestInput.optional(),
	})
	.strict();

const Contract66f00a6ea = z
	.object({
		firstname: z.string().max(50).optional(),
		lastname: z.string().max(50).optional(),
		roles: Contractc80d549c6.optional(),
		permissions: ComponentPermissionsRequestInput.optional(),
	})
	.strict();

const Contractbc3bef3d0 = z
	.object({
		access_token: Contract18007f8ac.optional(),
		account: Contract18007f8ac.optional(),
		agent: Contract18007f8ac.optional(),
		alert: Contract18007f8ac.optional(),
		archiving: Contract18007f8ac.optional(),
		audit: Contract18007f8ac.optional(),
		billing: Contract18007f8ac.optional(),
		board: Contract18007f8ac.optional(),
		category: Contract18007f8ac.optional(),
		custom_parsing: Contract18007f8ac.optional(),
		deployment: Contract18007f8ac.optional(),
		diagnostic: Contract18007f8ac.optional(),
		domain: Contract18007f8ac.optional(),
		enterprise: Contract18007f8ac.optional(),
		exclusion: Contract18007f8ac.optional(),
		index_rate_alert: Contract18007f8ac.optional(),
		ingest_instruction: Contract18007f8ac.optional(),
		ingest_key: Contract18007f8ac.optional(),
		integration: Contract18007f8ac.optional(),
		investigation: Contract18007f8ac.optional(),
		log: Contract18007f8ac.optional(),
		metric: Contract18007f8ac.optional(),
		owner: Contract18007f8ac.optional(),
		pipeline: Contract18007f8ac.optional(),
		policy: Contract18007f8ac.optional(),
		processor_group: Contract18007f8ac.optional(),
		rehydration: Contract18007f8ac.optional(),
		replication: Contract18007f8ac.optional(),
		role: Contract18007f8ac.optional(),
		screen: Contract18007f8ac.optional(),
		service_account: Contract18007f8ac.optional(),
		shared_source: Contract18007f8ac.optional(),
		signing_key: Contract18007f8ac.optional(),
		streaming: Contract18007f8ac.optional(),
		template_library: Contract18007f8ac.optional(),
		trace: Contract18007f8ac.optional(),
		usage_quota: Contract18007f8ac.optional(),
		user: Contract18007f8ac.optional(),
		variable_retention: Contract18007f8ac.optional(),
		view: Contract18007f8ac.optional(),
		workflow: Contract18007f8ac.optional(),
	})
	.strict();

const ComponentPermissionsInput = Contractbc3bef3d0;

const Contract269ed807e = z
	.object({
		roles: Contracte005e6246,
		permissions: ComponentPermissionsInput.optional(),
	})
	.strict();

const Contractd359bba12 = z
	.object({
		next: z.string().max(256).nullable().optional(),
		previous: z.string().max(256).nullable().optional(),
	})
	.passthrough();

const Contract1a81946f8 = z
	.object({
		method: z
			.enum([
				'acl',
				'bind',
				'checkout',
				'connect',
				'copy',
				'delete',
				'get',
				'head',
				'link',
				'lock',
				'm-search',
				'merge',
				'mkactivity',
				'mkcalendar',
				'mkcol',
				'move',
				'notify',
				'options',
				'patch',
				'post',
				'propfind',
				'proppatch',
				'purge',
				'put',
				'query',
				'rebind',
				'report',
				'search',
				'source',
				'subscribe',
				'trace',
				'unbind',
				'unlink',
				'unlock',
				'unsubscribe',
			])
			.optional(),
		uri: z.string().max(250).optional(),
	})
	.strict();

const Contract7eedad6d9 = z
	.object({
		list: Contract1a81946f8.nullable().optional(),
		detail: Contract1a81946f8.nullable().optional(),
		update: Contract1a81946f8.nullable().optional(),
		replace: Contract1a81946f8.nullable().optional(),
		create: Contract1a81946f8.nullable().optional(),
	})
	.passthrough();

const Contract5cbf53547 = z
	.object({
		self: Contract7eedad6d9,
		related: z.record(z.string(), MezmoJsonValueSchema).optional(),
	})
	.passthrough();

const Contract73409e460 = z
	.object({
		type: z.string().min(1).max(50),
		page: Contractd359bba12,
		pk: z.string().max(50).nullable(),
		links: Contract5cbf53547,
	})
	.passthrough();

const Contractd64d4acb0 = z.array(z.string().max(24)).max(50);

const Contract966e2f14d = z
	.object({
		manage: z.boolean().optional(),
		write: z.boolean().optional(),
		read: z.boolean().optional(),
	})
	.passthrough();

const Contract7a21861dc = z
	.object({
		access_token: Contract966e2f14d.optional(),
		account: Contract966e2f14d.optional(),
		agent: Contract966e2f14d.optional(),
		alert: Contract966e2f14d.optional(),
		archiving: Contract966e2f14d.optional(),
		audit: Contract966e2f14d.optional(),
		billing: Contract966e2f14d.optional(),
		board: Contract966e2f14d.optional(),
		category: Contract966e2f14d.optional(),
		custom_parsing: Contract966e2f14d.optional(),
		deployment: Contract966e2f14d.optional(),
		diagnostic: Contract966e2f14d.optional(),
		domain: Contract966e2f14d.optional(),
		enterprise: Contract966e2f14d.optional(),
		exclusion: Contract966e2f14d.optional(),
		index_rate_alert: Contract966e2f14d.optional(),
		ingest_instruction: Contract966e2f14d.optional(),
		ingest_key: Contract966e2f14d.optional(),
		integration: Contract966e2f14d.optional(),
		investigation: Contract966e2f14d.optional(),
		log: Contract966e2f14d.optional(),
		metric: Contract966e2f14d.optional(),
		pipeline: Contract966e2f14d.optional(),
		policy: Contract966e2f14d.optional(),
		processor_group: Contract966e2f14d.optional(),
		rehydration: Contract966e2f14d.optional(),
		replication: Contract966e2f14d.optional(),
		role: Contract966e2f14d.optional(),
		screen: Contract966e2f14d.optional(),
		service_account: Contract966e2f14d.optional(),
		shared_source: Contract966e2f14d.optional(),
		signing_key: Contract966e2f14d.optional(),
		streaming: Contract966e2f14d.optional(),
		template_library: Contract966e2f14d.optional(),
		trace: Contract966e2f14d.optional(),
		usage_quota: Contract966e2f14d.optional(),
		user: Contract966e2f14d.optional(),
		variable_retention: Contract966e2f14d.optional(),
		view: Contract966e2f14d.optional(),
		workflow: Contract966e2f14d.optional(),
	})
	.strict();

const ComponentPermissionsRequestOutput = Contract7a21861dc;

const Contract2f5bc3864 = z
	.object({
		user_id: z.string().max(24).optional(),
		account_id: z.string().max(24).optional(),
		enterprise_id: z.string().max(24).optional(),
		expire_at: z
			.string()
			.datetime({ offset: true })
			.max(35)
			.nullable()
			.optional(),
		name: z.string().min(3).max(128),
		trailer: z.string().min(4).max(4),
		type: z
			.enum(['access', 'service', 'enterprise', 'refresh', 'oauth'])
			.optional(),
		token_id: z.string().max(24),
		roles: Contractd64d4acb0.optional(),
		permissions: ComponentPermissionsRequestOutput.optional(),
		created_at: z.string().datetime({ offset: true }).max(35),
		modified_at: z.string().datetime({ offset: true }).max(35).nullable(),
		last_used_at: z.string().datetime({ offset: true }).max(35).nullable(),
	})
	.strict();

const ComponentAccesstokenOutput = Contract2f5bc3864;

const Contractab81887c2 = z.array(ComponentAccesstokenOutput).max(1000);

const Contract496bcf07d = z
	.object({ meta: Contract73409e460, data: Contractab81887c2 })
	.strict();

const Contract067de9dc4 = z
	.object({
		access_key: z.string().max(60),
		user_id: z.string().max(24).optional(),
		account_id: z.string().max(24).optional(),
		enterprise_id: z.string().max(24).optional(),
		expire_at: z
			.string()
			.datetime({ offset: true })
			.max(35)
			.nullable()
			.optional(),
		name: z.string().min(3).max(128),
		trailer: z.string().min(4).max(4),
		type: z
			.enum(['access', 'service', 'enterprise', 'refresh', 'oauth'])
			.optional(),
		token_id: z.string().max(24),
		roles: Contractd64d4acb0.optional(),
		permissions: ComponentPermissionsRequestOutput.optional(),
		created_at: z.string().datetime({ offset: true }).max(35),
		modified_at: z.string().datetime({ offset: true }).max(35).nullable(),
		last_used_at: z.string().datetime({ offset: true }).max(35).nullable(),
	})
	.strict();

const Contract185b00423 = z
	.object({ meta: Contract73409e460, data: Contract067de9dc4 })
	.strict();

const Contractfc13b9c12 = z
	.object({ meta: Contract73409e460, data: ComponentAccesstokenOutput })
	.strict();

const Contract446ed5776 = z
	.object({ retention: z.number().int().min(0).max(90).optional() })
	.passthrough();

const Contract55d6a7322 = z
	.object({
		account: z.string().max(24).optional(),
		account_id: z.string().max(24).optional(),
		external_id: z.string().max(24).optional(),
		company: z.string().max(250).optional(),
		deactivated: z
			.string()
			.datetime({ offset: true })
			.max(35)
			.nullable()
			.optional(),
		owneremail: z.string().email().max(320).optional(),
		plan: z.record(z.string(), MezmoJsonValueSchema).optional(),
		status: z.enum(['active', 'deactivated', 'pending']).optional(),
		quota: Contract446ed5776.optional(),
		created: z.string().datetime({ offset: true }).max(35).optional(),
		meta: z.record(z.string(), MezmoJsonValueSchema).optional(),
	})
	.passthrough();

const ComponentAuthAccountOutput = Contract55d6a7322;

const Contract22771a0f0 = z.array(ComponentAuthAccountOutput).max(10000);

const Contract9de3daf10 = z
	.object({ meta: Contract73409e460, data: Contract22771a0f0 })
	.strict();

const Contractd800b1fc2 = z
	.object({ meta: Contract73409e460, data: ComponentAuthAccountOutput })
	.strict();

const ComponentIntegrationOutput = z.string();

const ComponentBucketOutput = z.string();

const ComponentEndpointOutput = z.string();

const ComponentApikeyOutput = z.string();

const ComponentResourceinstanceidOutput = z.string();

const ComponentAccountnameOutput = z.string();

const ComponentAccountkeyOutput = z.string();

const ComponentProjectidOutput = z.string();

const ComponentSpaceOutput = z.string();

const ComponentAccesskeyOutput = z.string();

const ComponentSecretkeyOutput = z.string();

const ComponentAuthurlOutput = z.string();

const ComponentExpiresOutput = z.string();

const ComponentUsernameOutput = z.string();

const ComponentPasswordOutput = z.string();

const ComponentTenantnameOutput = z.string();

const Contractb832020b2 = z
	.object({
		integration: ComponentIntegrationOutput.optional(),
		bucket: ComponentBucketOutput.optional(),
		endpoint: ComponentEndpointOutput.optional(),
		apikey: ComponentApikeyOutput.optional(),
		resourceinstanceid: ComponentResourceinstanceidOutput.optional(),
		accountname: ComponentAccountnameOutput.optional(),
		accountkey: ComponentAccountkeyOutput.optional(),
		projectid: ComponentProjectidOutput.optional(),
		space: ComponentSpaceOutput.optional(),
		accesskey: ComponentAccesskeyOutput.optional(),
		secretkey: ComponentSecretkeyOutput.optional(),
		authurl: ComponentAuthurlOutput.optional(),
		expires: ComponentExpiresOutput.optional(),
		username: ComponentUsernameOutput.optional(),
		password: ComponentPasswordOutput.optional(),
		tenantname: ComponentTenantnameOutput.optional(),
	})
	.passthrough();

const ComponentArchivingConfigRequestOutput = Contractb832020b2;

const ComponentAccountIdOutput = z.string();

const Contracta0e243ca8 = z
	.object({
		boardid: z.string().optional(),
		account: ComponentAccountIdOutput.optional(),
		title: z.string().optional(),
	})
	.passthrough();

const Contract27c491647 = z.array(Contracta0e243ca8);

const Contract258e63b46 = z
	.object({
		next: z.string().max(256).nullable().optional(),
		previous: z.string().max(256).nullable().optional(),
	})
	.passthrough();

const Contract71e4a2ea2 = z
	.object({
		method: z
			.enum([
				'acl',
				'bind',
				'checkout',
				'connect',
				'copy',
				'delete',
				'get',
				'head',
				'link',
				'lock',
				'm-search',
				'merge',
				'mkactivity',
				'mkcalendar',
				'mkcol',
				'move',
				'notify',
				'options',
				'patch',
				'post',
				'propfind',
				'proppatch',
				'purge',
				'put',
				'rebind',
				'report',
				'search',
				'source',
				'subscribe',
				'trace',
				'unbind',
				'unlink',
				'unlock',
				'unsubscribe',
			])
			.optional(),
		uri: z.string().max(250).optional(),
	})
	.strict();

const Contract4095eb166 = z
	.object({
		list: Contract71e4a2ea2.nullable().optional(),
		detail: Contract71e4a2ea2.nullable().optional(),
		update: Contract71e4a2ea2.nullable().optional(),
		replace: Contract71e4a2ea2.nullable().optional(),
		create: Contract71e4a2ea2.nullable().optional(),
	})
	.passthrough();

const Contract5efdc9cec = z
	.object({
		self: Contract4095eb166,
		related: z.record(z.string(), MezmoJsonValueSchema).optional(),
	})
	.passthrough();

const Contractf435dd58b = z
	.object({
		type: z.string().min(1).max(50),
		page: Contract258e63b46,
		pk: z.string().max(50).nullable(),
		links: Contract5efdc9cec,
	})
	.passthrough();

const Contract10d9fe354 = z
	.object({ type: z.string().min(4).max(50).optional() })
	.passthrough();

const Contractd1372e6fd = z
	.object({
		account_id: z.string().max(24),
		enterprise_id: z.string().max(24),
		account: z.string().max(20).optional(),
		company: z.string().max(250).optional(),
		deactivated: z
			.string()
			.datetime({ offset: true })
			.max(35)
			.nullable()
			.optional(),
		owneremail: z.string().email().max(320).optional(),
		external_id: z.string().max(255).nullable().optional(),
		plan: Contract10d9fe354.optional(),
		quota: Contract446ed5776.optional(),
		retention: z.number().int().min(0).max(90).optional(),
		status: z.enum(['active', 'deactivated', 'pending']).optional(),
		created: z.string().datetime({ offset: true }).max(35).optional(),
		meta: z.record(z.string(), MezmoJsonValueSchema).optional(),
	})
	.passthrough();

const ComponentAccountOutput = Contractd1372e6fd;

const Contract96174151e = z.array(ComponentAccountOutput).max(3000);

const Contract50d094536 = z
	.object({
		enterprise_id: z.string().max(32),
		name: z.string().max(255),
		parent_enterprise_id: z.string().max(32).optional(),
		partner: z.string().max(255).optional(),
		status: z.string().min(1).max(25),
		accounts: Contract96174151e.optional(),
	})
	.strict();

const ComponentEnterpriseOutput = Contract50d094536;

const Contractccb18986c = z
	.object({ meta: Contractf435dd58b, data: ComponentEnterpriseOutput })
	.strict();

const Contract60a4a1ad1 = z
	.object({ meta: Contractf435dd58b, data: ComponentAccountOutput })
	.strict();

const Contracta39f5ce75 = z.array(z.string().max(20)).max(200);

const Contract0a191cbd9 = z.array(z.string().max(20)).max(50);

const Contract3af27a060 = z
	.object({
		user_id: z.string().max(24).optional(),
		firstname: z.string().max(50).optional(),
		lastname: z.string().max(50).optional(),
		email: z.string().email().max(320).optional(),
		name: z.string().max(125).optional(),
		accounts: Contracta39f5ce75.optional(),
		enterprise_ids: Contract0a191cbd9.optional(),
		verified: z.boolean().optional(),
	})
	.passthrough();

const ComponentAccountOwnerOutput = Contract3af27a060;

const Contract6e87aabef = z
	.object({
		account_id: z.string().max(24),
		enterprise_id: z.string().max(24),
		account: z.string().max(20).optional(),
		company: z.string().max(250).optional(),
		deactivated: z
			.string()
			.datetime({ offset: true })
			.max(35)
			.nullable()
			.optional(),
		owneremail: z.string().email().max(320).optional(),
		external_id: z.string().max(255).nullable().optional(),
		plan: Contract10d9fe354.optional(),
		quota: Contract446ed5776.optional(),
		retention: z.number().int().min(0).max(90).optional(),
		status: z.enum(['active', 'deactivated', 'pending']).optional(),
		created: z.string().datetime({ offset: true }).max(35).optional(),
		meta: z.record(z.string(), MezmoJsonValueSchema).optional(),
		owner: ComponentAccountOwnerOutput.optional(),
	})
	.passthrough();

const Contract158cead95 = z
	.object({ meta: Contractf435dd58b, data: Contract6e87aabef })
	.strict();

const Contracta5e0a9a6e = z.array(z.string().max(32));

const Contract5afa005b3 = z.array(z.record(z.string(), MezmoJsonValueSchema));

const Contractc1eb49579 = z
	.object({
		id: z.string().max(36),
		account_id: z.string().max(10),
		config: z.record(z.string(), MezmoJsonValueSchema).optional(),
		title: z.string().max(255).optional(),
		partition_id: z.string().max(36).optional(),
		created_at: z.string().datetime({ offset: true }).optional(),
		updated_at: z.string().datetime({ offset: true }).optional(),
		published_at: z.string().datetime({ offset: true }).optional(),
		deployment_groups: Contracta5e0a9a6e.optional(),
		published_revision_id: z.string().max(36).optional(),
		deployed_revision_id: z.string().max(36).optional(),
		loaded_revision_id: z.string().max(36).optional(),
		processing_status: z.string().max(25).optional(),
		origin: z.string().max(25).optional(),
		deploy_type: z.string().max(25).optional(),
		replay_config: Contract5afa005b3.optional(),
	})
	.strict();

const ComponentPipelineOutput = Contractc1eb49579;

const Contractc685880c8 = z.array(ComponentPipelineOutput);

const Contract90feb59d9 = z
	.object({ meta: Contractf435dd58b, data: Contractc685880c8 })
	.strict();

const Contract96653d5f1 = z
	.object({
		edge_id: z
			.union([z.string().max(36), MezmoJsonValueSchema.nullable()])
			.optional(),
		pipeline_id: z.string().max(36).optional(),
		pipeline_title: z.string().optional(),
		account_id: z.string().max(10).optional(),
		node_id: z.string().max(36).optional(),
		node_title: z.string().optional(),
		node_kind: z.enum(['source', 'transform', 'sink']).optional(),
		node_type: z.string().optional(),
		deleted: z.boolean().optional(),
		traffic: z.string().optional(),
		at: z.string().datetime({ offset: true }).optional(),
		byte_size: z.string().optional(),
	})
	.passthrough();

const ComponentPipelineMetricUsageOutput = Contract96653d5f1;

const Contractbdc526c37 = z.array(ComponentPipelineMetricUsageOutput);

const Contractc134eb785 = z
	.object({ meta: Contractf435dd58b, data: Contractbdc526c37 })
	.strict();

const Contract7c19e8f61 = z
	.object({
		alert_schema: z.record(z.string(), MezmoJsonValueSchema).optional(),
		node_alert_schema: z.record(z.string(), MezmoJsonValueSchema).optional(),
		nodes: Contract5afa005b3.optional(),
		operators: z.record(z.string(), MezmoJsonValueSchema).optional(),
		surge_alert_schema: z.record(z.string(), MezmoJsonValueSchema).optional(),
		usage_alert_schema: z.record(z.string(), MezmoJsonValueSchema).optional(),
		local_deploy_nodes: Contract5afa005b3.optional(),
	})
	.passthrough();

const ComponentPipelineNodeOutput = Contract7c19e8f61;

const Contract30c0ee1ae = z
	.object({ meta: Contractf435dd58b, data: ComponentPipelineNodeOutput })
	.strict();

const ComponentHostsOutput = z.string();

const Contract4fc8da89a = z.array(ComponentHostsOutput);

const ComponentAppsOutput = z.string();

const Contract65497d8ab = z.array(ComponentAppsOutput);

const ComponentQueryOutput = z.string();

const Contract824a25355 = z
	.object({
		hosts: Contract4fc8da89a.optional(),
		apps: Contract65497d8ab.optional(),
		title: z.string().min(1),
		active: z.boolean().optional(),
		indexonly: z.boolean().optional(),
		query: ComponentQueryOutput.optional(),
		id: z.string().min(1).optional(),
	})
	.passthrough();

const ComponentStreamExclusionRequestOutput = Contract824a25355;

const Contractbb08bf305 = z.array(ComponentStreamExclusionRequestOutput);

const Contract4717e1486 = z
	.object({ lines: Contract5afa005b3, pagination_id: z.string().nullable() })
	.passthrough();

const ComponentEmailsOutput = z.string();

const Contractbef154bbb = z.array(ComponentEmailsOutput);

const ComponentKeyOutput = z.string();

const Contract0d7bb465a = z.array(ComponentKeyOutput);

const ComponentUrlOutput = z.string();

const Contractcac044a6e = z.array(ComponentUrlOutput);

const ComponentMethodOutput = z.enum(['POST', 'PUT', 'PATCH']);

const ComponentXMYHEADEROutput = z.string();

const Contract4c365beea = z
	.object({ timestamp: ComponentXMYHEADEROutput.optional() })
	.passthrough();

const ComponentHeadersOutput = Contract4c365beea;

const Contract75a730aef = z
	.object({
		url: ComponentUrlOutput.optional(),
		method: ComponentMethodOutput.optional(),
		headers: ComponentHeadersOutput.optional(),
		bodyTemplate: z.string().optional(),
	})
	.passthrough();

const ComponentIndexRateAlertWebhookConfigResponseOutput = Contract75a730aef;

const Contractafcb3071c = z.array(
	ComponentIndexRateAlertWebhookConfigResponseOutput,
);

const Contract6c35b8e2f = z
	.object({
		email: Contractbef154bbb.optional(),
		pagerduty: Contract0d7bb465a.optional(),
		slack: Contractcac044a6e.optional(),
		webhook: Contractafcb3071c.optional(),
	})
	.passthrough();

const Contract33be4b5c9 = z
	.object({
		max_lines: z.number().int().optional(),
		max_z_score: z.number().int().optional(),
		threshold_alert: z.enum(['separate', 'both']).optional(),
		frequency: z.enum(['hourly', 'daily']).optional(),
		channels: Contract6c35b8e2f.optional(),
		enabled: z.boolean().optional(),
	})
	.passthrough();

const ComponentIndexRateAlertConfigResponseOutput = Contract33be4b5c9;

const Contractad4f3cd8b = z
	.object({
		method: z
			.enum([
				'acl',
				'bind',
				'checkout',
				'connect',
				'copy',
				'delete',
				'get',
				'head',
				'link',
				'lock',
				'm-search',
				'merge',
				'mkactivity',
				'mkcalendar',
				'mkcol',
				'move',
				'notify',
				'options',
				'patch',
				'post',
				'propfind',
				'proppatch',
				'purge',
				'put',
				'query',
				'rebind',
				'report',
				'search',
				'source',
				'subscribe',
				'trace',
				'unbind',
				'unlink',
				'unlock',
				'unsubscribe',
			])
			.optional(),
		uri: z.string().max(250).optional(),
	})
	.strict();

const Contractb91c801e3 = z
	.object({
		method: z.enum(['get']).optional(),
		uri: z.string().max(250).optional(),
	})
	.strict();

const Contract8f90efe60 = z
	.object({
		list: Contractad4f3cd8b.nullable().optional(),
		detail: Contractb91c801e3.nullable().optional(),
		create: Contractad4f3cd8b.nullable().optional(),
		update: Contractad4f3cd8b.nullable().optional(),
		delete: Contractad4f3cd8b.nullable().optional(),
	})
	.passthrough();

const Contract21c7b1d69 = z
	.object({
		self: Contract8f90efe60,
		related: z.record(z.string(), MezmoJsonValueSchema).optional(),
	})
	.passthrough();

const Contractaf5772482 = z
	.object({
		type: z.string().min(1).max(50),
		page: Contract258e63b46,
		pk: z.string().max(50).nullable(),
		links: Contract21c7b1d69,
	})
	.passthrough();

const Contract7aa524023 = z
	.object({
		id: z.string().min(24).max(24).optional(),
		account: z.string().max(10).optional(),
		trigger_source: z.string().min(1).max(254).optional(),
		linked_alert_id: z.string().max(36).optional(),
		evidence_refs: z.string().max(100000).optional(),
		confidence_score: z.number().min(0).max(1).optional(),
		suggested_resolution: z.string().max(100000).optional(),
		resolution_status: z.string().max(100).optional(),
		state: z.enum(['triggered', 'investigating', 'completed']).optional(),
		created_at: z.string().datetime({ offset: true }).max(30).optional(),
		updated_at: z.string().datetime({ offset: true }).max(30).optional(),
	})
	.passthrough();

const ComponentAiInvestigationOutput = Contract7aa524023;

const Contractc5b948b8e = z.array(ComponentAiInvestigationOutput).max(1000);

const Contractf4d49ff00 = z
	.object({ meta: Contractaf5772482, data: Contractc5b948b8e })
	.strict();

const Contract6e37eb663 = z
	.object({ meta: Contractaf5772482, data: ComponentAiInvestigationOutput })
	.strict();

const ComponentKeyIdOutput = z.string();

const ComponentKeyValueOutput = z.string();

const ComponentKeyNameOutput = z.string().max(30);

const ComponentKeyTypeOutput = z.enum(['ingestion', 'service']);

const ComponentKeyCreatedOutput = z.number().int();

const Contract610f1f727 = z
	.object({
		id: ComponentKeyIdOutput.optional(),
		key: ComponentKeyValueOutput.optional(),
		name: ComponentKeyNameOutput.optional(),
		type: ComponentKeyTypeOutput.optional(),
		created: ComponentKeyCreatedOutput.optional(),
	})
	.passthrough();

const ComponentKeyResourceOutput = Contract610f1f727;

const Contractbf9a77a2b = z.array(ComponentKeyResourceOutput);

const Contractc6e0b5117 = z
	.object({ message: z.string().optional(), deleted: z.boolean().optional() })
	.passthrough();

const ComponentMemberEmailOutput = z.string();

const ComponentRoleOutput = z.enum(['owner', 'admin', 'readonly', 'member']);

const ComponentRbacGroupIdOutput = z.string();

const Contract1c4d70ab8 = z.array(ComponentRbacGroupIdOutput);

const Contract1134946fc = z
	.object({
		email: ComponentMemberEmailOutput.optional(),
		role: ComponentRoleOutput.optional(),
		groups: Contract1c4d70ab8.optional(),
	})
	.passthrough();

const ComponentMemberResourceOutput = Contract1134946fc;

const Contract18bc1170a = z.array(ComponentMemberResourceOutput);

const Contractb3a1eada2 = z
	.object({
		templateid: z.string().optional(),
		account: ComponentAccountIdOutput.optional(),
		name: z.string().optional(),
	})
	.passthrough();

const Contract04a18a6b4 = z.array(Contractb3a1eada2);

const Contract4cdf80bda = z
	.object({
		templateid: z.string().optional(),
		account: ComponentAccountIdOutput.optional(),
		name: z.string().optional(),
		priority: z.number().optional(),
		draft: z.boolean().optional(),
		active: z.boolean().optional(),
		legacy: z.boolean().optional(),
		query: z.string().optional(),
		line: z.string().optional(),
		draftof: z.string().optional(),
		operators: TemplateOperatorsSchema.optional(),
	})
	.passthrough();

const Contractf6b1a4bb7 = z
	.object({
		manage: z.string().max(256),
		write: z.string().max(256),
		read: z.string().max(256),
	})
	.passthrough();

const Contract7a57e35a9 = z
	.object({
		read: z.boolean().optional(),
		write: z.boolean().optional(),
		manage: z.boolean().optional(),
	})
	.strict();

const Contract2aefc3c65 = z
	.object({
		read: z.record(z.string(), Contract7a57e35a9).optional(),
		write: z.record(z.string(), Contract7a57e35a9).optional(),
		manage: z.record(z.string(), Contract7a57e35a9).optional(),
	})
	.strict();

const Contract353bb5ae2 = z
	.object({
		name: z.string().max(50),
		description: z.string().max(256),
		type: z.enum(['boolean']).optional(),
		category: z
			.enum([
				'telemetry',
				'core',
				'auth',
				'alerting',
				'analysis',
				'ui',
				'ai',
				'pipeline',
			])
			.optional(),
		permissions: Contractf6b1a4bb7.optional(),
		dependencies: Contract2aefc3c65.optional(),
		deprecated: z.string().max(256).nullable().optional(),
	})
	.passthrough();

const Contractf7c57a1ab = z
	.object({
		access_token: Contract353bb5ae2.optional(),
		account: Contract353bb5ae2.optional(),
		agent: Contract353bb5ae2.optional(),
		alert: Contract353bb5ae2.optional(),
		archiving: Contract353bb5ae2.optional(),
		audit: Contract353bb5ae2.optional(),
		billing: Contract353bb5ae2.optional(),
		board: Contract353bb5ae2.optional(),
		category: Contract353bb5ae2.optional(),
		custom_parsing: Contract353bb5ae2.optional(),
		deployment: Contract353bb5ae2.optional(),
		diagnostic: Contract353bb5ae2.optional(),
		domain: Contract353bb5ae2.optional(),
		enterprise: Contract353bb5ae2.optional(),
		exclusion: Contract353bb5ae2.optional(),
		index_rate_alert: Contract353bb5ae2.optional(),
		ingest_instruction: Contract353bb5ae2.optional(),
		ingest_key: Contract353bb5ae2.optional(),
		integration: Contract353bb5ae2.optional(),
		investigation: Contract353bb5ae2.optional(),
		log: Contract353bb5ae2.optional(),
		metric: Contract353bb5ae2.optional(),
		pipeline: Contract353bb5ae2.optional(),
		policy: Contract353bb5ae2.optional(),
		processor_group: Contract353bb5ae2.optional(),
		rehydration: Contract353bb5ae2.optional(),
		replication: Contract353bb5ae2.optional(),
		role: Contract353bb5ae2.optional(),
		screen: Contract353bb5ae2.optional(),
		service_account: Contract353bb5ae2.optional(),
		shared_source: Contract353bb5ae2.optional(),
		signing_key: Contract353bb5ae2.optional(),
		streaming: Contract353bb5ae2.optional(),
		template_library: Contract353bb5ae2.optional(),
		trace: Contract353bb5ae2.optional(),
		usage_quota: Contract353bb5ae2.optional(),
		user: Contract353bb5ae2.optional(),
		variable_retention: Contract353bb5ae2.optional(),
		view: Contract353bb5ae2.optional(),
		workflow: Contract353bb5ae2.optional(),
	})
	.passthrough();

const ComponentPermissionTemplateOutput = Contractf7c57a1ab;

const Contract75cf41e73 = z
	.object({ meta: Contract73409e460, data: ComponentPermissionTemplateOutput })
	.strict();

const Contractc18eb9ef6 = z
	.array(z.string().max(24))
	.max(25)
	.refine((items) => new Set(items).size === items.length, {
		message: 'Items must be unique',
	});

const Contract45938cae4 = z
	.object({
		access_token: Contract966e2f14d.optional(),
		account: Contract966e2f14d.optional(),
		agent: Contract966e2f14d.optional(),
		alert: Contract966e2f14d.optional(),
		archiving: Contract966e2f14d.optional(),
		audit: Contract966e2f14d.optional(),
		billing: Contract966e2f14d.optional(),
		board: Contract966e2f14d.optional(),
		category: Contract966e2f14d.optional(),
		custom_parsing: Contract966e2f14d.optional(),
		deployment: Contract966e2f14d.optional(),
		diagnostic: Contract966e2f14d.optional(),
		domain: Contract966e2f14d.optional(),
		enterprise: Contract966e2f14d.optional(),
		exclusion: Contract966e2f14d.optional(),
		index_rate_alert: Contract966e2f14d.optional(),
		ingest_instruction: Contract966e2f14d.optional(),
		ingest_key: Contract966e2f14d.optional(),
		integration: Contract966e2f14d.optional(),
		investigation: Contract966e2f14d.optional(),
		log: Contract966e2f14d.optional(),
		metric: Contract966e2f14d.optional(),
		owner: Contract966e2f14d.optional(),
		pipeline: Contract966e2f14d.optional(),
		policy: Contract966e2f14d.optional(),
		processor_group: Contract966e2f14d.optional(),
		rehydration: Contract966e2f14d.optional(),
		replication: Contract966e2f14d.optional(),
		role: Contract966e2f14d.optional(),
		screen: Contract966e2f14d.optional(),
		service_account: Contract966e2f14d.optional(),
		shared_source: Contract966e2f14d.optional(),
		signing_key: Contract966e2f14d.optional(),
		streaming: Contract966e2f14d.optional(),
		template_library: Contract966e2f14d.optional(),
		trace: Contract966e2f14d.optional(),
		usage_quota: Contract966e2f14d.optional(),
		user: Contract966e2f14d.optional(),
		variable_retention: Contract966e2f14d.optional(),
		view: Contract966e2f14d.optional(),
		workflow: Contract966e2f14d.optional(),
	})
	.strict();

const ComponentPermissionsOutput = Contract45938cae4;

const Contract6617076af = z
	.array(z.string().max(500))
	.max(25)
	.refine((items) => new Set(items).size === items.length, {
		message: 'Items must be unique',
	});

const Contract448a3494e = z
	.object({
		role_id: z.string().max(24),
		account_id: z.string().max(24).nullable().optional(),
		name: z.string().min(2).max(128),
		slug: z.string().min(2).max(128),
		system: z.boolean().optional(),
		internal: z.boolean().optional(),
		roles: Contractc18eb9ef6,
		permissions: ComponentPermissionsOutput.optional(),
		context_filter: Contract6617076af.optional(),
		created_at: z.string().datetime({ offset: true }).max(35),
		modified_at: z.string().datetime({ offset: true }).max(35).nullable(),
	})
	.strict();

const ComponentAuthRoleOutput = Contract448a3494e;

const Contracta3a66a921 = z.array(ComponentAuthRoleOutput).max(1000);

const Contractf482ce8f2 = z
	.object({ meta: Contract73409e460, data: Contracta3a66a921 })
	.strict();

const Contract2b9a109e7 = z
	.object({ meta: Contract73409e460, data: ComponentAuthRoleOutput })
	.strict();

const Contract94952f2a2 = z.array(z.string().max(20)).max(1000);

const Contractcda8c41af = z
	.object({
		name: z.string().max(320).nullable().optional(),
		email: z.string().email().max(320).optional(),
	})
	.passthrough();

const Contracte40be591c = z
	.object({
		bannedat: z.string().datetime({ offset: true }).max(35).optional(),
		banreason: z.string().max(256).optional(),
		bannedby: Contractcda8c41af.optional(),
	})
	.passthrough();

const Contract5cb3eeea0 = z
	.array(z.string().max(24).regex(new RegExp('^[a-f\\d]{24}$')))
	.max(50);

const Contract00e553ab6 = z
	.object({
		user_id: z.string().max(24).optional(),
		firstname: z.string().max(50).optional(),
		lastname: z.string().max(50).optional(),
		email: z.string().email().max(320).optional(),
		name: z.string().max(125).optional(),
		accounts: Contract94952f2a2.optional(),
		enterprise_ids: Contract0a191cbd9.optional(),
		verified: z.boolean().optional(),
		isbanned: z.boolean().optional(),
		bandetails: Contracte40be591c.optional(),
		roles: Contract5cb3eeea0.optional(),
		permissions: ComponentPermissionsOutput.optional(),
	})
	.passthrough();

const ComponentUserOutput = Contract00e553ab6;

const Contract65727f06c = z.array(ComponentUserOutput).max(1000);

const Contractb4d28d570 = z
	.object({ meta: Contract73409e460, data: Contract65727f06c })
	.strict();

const Contract7da9a747e = z
	.object({
		id: z.string().optional(),
		account: z.string().optional(),
		title: z.string().optional(),
	})
	.passthrough();

const ComponentScreenListResourceOutput = Contract7da9a747e;

const Contractc538ab067 = z.array(ComponentScreenListResourceOutput);

const Contract1280628ad = z.array(z.string());

const Contract2657a378c = z.array(MezmoJsonValueSchema);

const Contractb75aeae38 = z
	.object({ start: Contract2657a378c, end: Contract2657a378c })
	.strict();

const Contractbe7d733af = z
	.object({
		id: z.string(),
		type: z.enum(['count', 'gauge', 'table', 'time-shifted-graph']),
		operation: z.enum([
			'count',
			'min',
			'max',
			'avg',
			'cum',
			'diff',
			'percentile-75',
			'percentile-85',
			'percentile-95',
			'percentile-99',
		]),
		duration: z.union([
			z.enum([
				'hourly-compare',
				'daily-compare',
				'weekly-compare',
				'iso-weekly-compare',
			]),
			z.enum([
				'hourly',
				'daily',
				'weekly',
				'iso-weekly',
				'1m',
				'30m',
				'1h',
				'2h',
				'4h',
				'8h',
				'12h',
				'1d',
				'2d',
				'4d',
				'1w',
				'2w',
			]),
		]),
		field: z.string(),
		match: z.string().optional(),
		filter: z.string().optional(),
		label: z.string().optional(),
		position: Contractb75aeae38,
		sort: z.enum(['asc', 'desc']).optional(),
		rows: MezmoJsonValueSchema.optional(),
		leftLabel: MezmoJsonValueSchema.optional(),
		rightLabel: MezmoJsonValueSchema.optional(),
		showBarChart: MezmoJsonValueSchema.optional(),
		groupBy: MezmoJsonValueSchema.optional(),
		min: MezmoJsonValueSchema.optional(),
		max: MezmoJsonValueSchema.optional(),
		units: MezmoJsonValueSchema.optional(),
		format: z
			.enum([
				'number-integer',
				'number-tenths',
				'number-ten-thousandths',
				'number-unformatted',
				'currency-prefix',
				'currency-postfix',
				'bytes-si',
				'percent-integer',
				'percent-thousandths',
				'time-HH:mm:ss',
			])
			.optional(),
	})
	.strict();

const Contract81b99a883 = z.array(Contractbe7d733af);

const Contractf10e315a0 = z
	.object({
		id: z.string(),
		account: z.string().optional(),
		title: z.string(),
		ratio: z.enum(['3:2', '4:3', '5:4', '16:9', '16:10', '21:9']),
		rotate90Degrees: z.boolean(),
		background: z.enum(['dark', 'light']),
		categories: Contract1280628ad.optional(),
		widgets: Contract81b99a883.optional(),
	})
	.strict();

const ComponentScreenResourceOutput = Contractf10e315a0;

const Contractfdb827554 = z
	.object({ deleted: z.boolean().optional() })
	.passthrough();

const Contract89b83f54f = z
	.object({
		service_account_id: z.string().max(24),
		account_id: z.string().max(24).optional(),
		enterprise_id: z.string().max(24).optional(),
		token_id: z.string().max(24),
		name: z
			.string()
			.min(3)
			.max(128)
			.regex(new RegExp('^[a-zA-Z0-9_\\-.\\[\\]() ]+$')),
		expire_after: z.number().min(1).max(365).nullable().optional(),
		description: z.string().max(250).nullable().optional(),
		roles: Contractc18eb9ef6.optional(),
		permissions: ComponentPermissionsRequestOutput.optional(),
		access_token: ComponentAccesstokenOutput,
		agent_id: z.string().max(24).nullable().optional(),
		created_at: z.string().datetime({ offset: true }).max(35),
		modified_at: z.string().datetime({ offset: true }).max(35).nullable(),
	})
	.passthrough();

const ComponentServiceAccountOutput = Contract89b83f54f;

const Contract9543f22a0 = z.array(ComponentServiceAccountOutput).max(1000);

const Contracta3db9d81b = z
	.object({ meta: Contract73409e460, data: Contract9543f22a0 })
	.strict();

const Contract2cb0dc09e = z
	.object({
		access_key: z.string().max(60),
		service_account_id: z.string().max(24),
		account_id: z.string().max(24).optional(),
		enterprise_id: z.string().max(24).optional(),
		token_id: z.string().max(24),
		name: z
			.string()
			.min(3)
			.max(128)
			.regex(new RegExp('^[a-zA-Z0-9_\\-.\\[\\]() ]+$')),
		expire_after: z.number().min(1).max(365).nullable().optional(),
		description: z.string().max(250).nullable().optional(),
		roles: Contractc18eb9ef6.optional(),
		permissions: ComponentPermissionsRequestOutput.optional(),
		access_token: ComponentAccesstokenOutput,
		agent_id: z.string().max(24).nullable().optional(),
		created_at: z.string().datetime({ offset: true }).max(35),
		modified_at: z.string().datetime({ offset: true }).max(35).nullable(),
	})
	.passthrough();

const Contractd13fd2b12 = z
	.object({ meta: Contract73409e460, data: Contract2cb0dc09e })
	.strict();

const Contract19cc77886 = z
	.object({ meta: Contract73409e460, data: ComponentServiceAccountOutput })
	.strict();

const Contract784efad7a = z
	.object({ isIngesting: z.boolean().optional() })
	.passthrough();

const ComponentUuid4Output = z.string().uuid();

const Contractf71eebb1e = z
	.object({ token: ComponentUuid4Output.optional() })
	.passthrough();

const Contract19d2f1140 = z
	.object({ status: z.string().optional() })
	.passthrough();

const Contract2bf205651 = z
	.object({
		plan_bytes: z.number().optional(),
		restored_bytes: z.number().optional(),
		xd_vr_bytes: z.number().optional(),
	})
	.passthrough();

const Contract17a98e11b = z
	.object({
		from: z.string().optional(),
		to: z.string().optional(),
		results: Contract2bf205651.optional(),
	})
	.passthrough();

const Contractbc240fd44 = z
	.object({
		name: z.string().optional(),
		total_bytes: z.number().int().optional(),
	})
	.passthrough();

const Contractc0dde47e4 = z.array(Contractbc240fd44);

const Contract5854d329a = z
	.object({
		from: z.string().optional(),
		to: z.string().optional(),
		results: Contractc0dde47e4.optional(),
	})
	.passthrough();

const Contract863efa17a = z
	.object({ meta: Contract73409e460, data: ComponentUserOutput })
	.strict();

export const MezmoEndpointInputSchemas = {
	'accessToken.list': z
		.object({
			query: z
				.object({
					user_id: z
						.string()
						.max(24)
						.regex(new RegExp('^[a-f\\d]{24}$'))
						.optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	'accessToken.create': z.object({ body: Contract828078ca8 }).strict(),
	'accessToken.update': z
		.object({
			path: z
				.object({
					token_id: z.string().max(24).regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
			body: Contract381c1079b,
		})
		.strict(),
	'accessToken.delete': z
		.object({
			path: z
				.object({
					token_id: z.string().max(24).regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
		})
		.strict(),
	'account.list': z.object({}).strict(),
	'account.get': z
		.object({
			path: z.object({ account_id: z.string().min(2).max(24) }).strict(),
		})
		.strict(),
	'archiving.get': z.object({}).strict(),
	'archiving.create': z
		.object({ body: ComponentArchivingConfigRequestInput })
		.strict(),
	'archiving.update': z
		.object({ body: ComponentArchivingConfigRequestInput })
		.strict(),
	'archiving.delete': z.object({}).strict(),
	'board.list': z.object({}).strict(),
	'enterprise.get': z.object({}).strict(),
	'enterprise.accounts.create': z
		.object({ body: Contract98de36381.optional() })
		.strict(),
	'enterprise.accounts.get': z
		.object({
			path: z.object({ account_id: z.string().min(1).max(24) }).strict(),
		})
		.strict(),
	'enterprise.accounts.attach': z
		.object({
			path: z.object({ account_id: z.string().min(1).max(24) }).strict(),
			body: Contractb7dfe5d26.optional(),
		})
		.strict(),
	'enterprise.accounts.detach': z
		.object({
			path: z.object({ account_id: z.string().min(1).max(24) }).strict(),
			query: z
				.object({ deactivate: z.boolean().optional() })
				.strict()
				.optional(),
		})
		.strict(),
	'enterprise.pipelines.list': z.object({}).strict(),
	'enterprise.pipelines.usageMetrics': z
		.object({
			query: z
				.object({
					from: z.string().datetime({ offset: true }),
					to: z.string().datetime({ offset: true }),
					bucket: z.number().int(),
					include_deleted: z.boolean().optional(),
					pipeline_id: z.string().uuid().optional(),
					traffic: z.enum(['ingress', 'egress']).optional(),
				})
				.strict(),
		})
		.strict(),
	'enterprise.pipelines.listNodes': z.object({}).strict(),
	'exclusions.list': z.object({}).strict(),
	'exclusions.create': z
		.object({ body: ComponentStreamExclusionRequestInput })
		.strict(),
	'exclusions.get': z
		.object({ path: z.object({ id: z.string() }).strict() })
		.strict(),
	'exclusions.update': z
		.object({
			path: z.object({ id: z.string() }).strict(),
			body: ComponentStreamExclusionRequestInput,
		})
		.strict(),
	'exclusions.delete': z
		.object({ path: z.object({ id: z.string() }).strict() })
		.strict(),
	'export.v2': z
		.object({
			query: z
				.object({
					from: z.string(),
					to: z.string(),
					size: z.string().optional(),
					hosts: z.string().optional(),
					apps: z.string().optional(),
					levels: z.string().optional(),
					query: z.string().optional(),
					prefer: z.enum(['head', 'tail']).optional(),
					pagination_id: z.string().optional(),
				})
				.strict(),
		})
		.strict(),
	'indexRateAlert.get': z.object({}).strict(),
	'indexRateAlert.update': z
		.object({ body: ComponentIndexRateAlertConfigResponseInput })
		.strict(),
	'investigations.list': z
		.object({
			query: z
				.object({
					state: z.enum(['triggered', 'investigating', 'completed']).optional(),
					last_id: z
						.string()
						.max(24)
						.regex(new RegExp('^[a-f0-9]{24}$'))
						.optional(),
					updated_since: z
						.string()
						.datetime({ offset: true })
						.max(30)
						.optional(),
					limit: z.number().min(1).max(1000).optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	'investigations.get': z
		.object({
			path: z.object({ investigation_id: z.string().min(24).max(24) }).strict(),
		})
		.strict(),
	'keys.list': z
		.object({
			query: z
				.object({ type: z.enum(['ingestion', 'service', 'all']).optional() })
				.strict()
				.optional(),
		})
		.strict(),
	'keys.create': z
		.object({
			query: z
				.object({ type: z.enum(['ingestion', 'service', 'all']) })
				.strict(),
			body: ComponentKeysPutInput.optional(),
		})
		.strict(),
	'keys.get': z
		.object({ path: z.object({ id: ComponentKeyIdInput }).strict() })
		.strict(),
	'keys.update': z
		.object({
			path: z.object({ id: ComponentKeyIdInput }).strict(),
			body: ComponentKeysPutInput,
		})
		.strict(),
	'keys.delete': z
		.object({ path: z.object({ id: ComponentKeyIdInput }).strict() })
		.strict(),
	'members.list': z.object({}).strict(),
	// The endpoint prose requires email and role; the OpenAPI memberResource schema omits requiredness.
	'members.create': z.object({ body: Contract32d0a8ba0 }).strict(),
	'members.get': z
		.object({ path: z.object({ email: ComponentMemberEmailInput }).strict() })
		.strict(),
	'members.update': z
		.object({
			path: z.object({ email: ComponentMemberEmailInput }).strict(),
			body: ComponentMembersPutInput,
		})
		.strict(),
	'members.delete': z
		.object({ path: z.object({ email: ComponentMemberEmailInput }).strict() })
		.strict(),
	'parsingTemplates.list': z.object({}).strict(),
	'parsingTemplates.get': z
		.object({ path: z.object({ templateId: z.string() }).strict() })
		.strict(),
	'roles.permissions': z.object({}).strict(),
	'roles.list': z
		.object({
			query: z.object({ system: z.boolean().optional() }).strict().optional(),
		})
		.strict(),
	'roles.create': z.object({ body: Contract666333efa }).strict(),
	'roles.get': z
		.object({
			path: z
				.object({
					role_id: z.string().max(24).regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
		})
		.strict(),
	'roles.update': z
		.object({
			path: z
				.object({
					role_id: z.string().max(24).regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
			body: Contract666333efa,
		})
		.strict(),
	'roles.delete': z
		.object({
			path: z
				.object({
					role_id: z.string().max(24).regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
		})
		.strict(),
	'roles.users': z
		.object({
			path: z
				.object({
					role_id: z.string().max(24).regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
		})
		.strict(),
	'screens.list': z.object({}).strict(),
	'screens.create': z.object({ body: ComponentScreenResourceInput }).strict(),
	'screens.get': z
		.object({ path: z.object({ id: z.string() }).strict() })
		.strict(),
	'screens.delete': z
		.object({ path: z.object({ id: z.string() }).strict() })
		.strict(),
	'serviceAccounts.list': z
		.object({
			query: z
				.object({ available_for_agent: z.boolean().optional() })
				.strict()
				.optional(),
		})
		.strict(),
	'serviceAccounts.create': z.object({ body: Contract7f02dd69c }).strict(),
	'serviceAccounts.get': z
		.object({
			path: z
				.object({
					service_account_id: z
						.string()
						.max(24)
						.regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
		})
		.strict(),
	'serviceAccounts.update': z
		.object({
			path: z
				.object({
					service_account_id: z
						.string()
						.max(24)
						.regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
			body: Contracte16c78ed4,
		})
		.strict(),
	'serviceAccounts.delete': z
		.object({
			path: z
				.object({
					service_account_id: z
						.string()
						.max(24)
						.regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
		})
		.strict(),
	'serviceAccounts.roles': z
		.object({
			path: z
				.object({
					service_account_id: z
						.string()
						.max(24)
						.regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
		})
		.strict(),
	'serviceAccounts.rotateKey': z
		.object({
			path: z
				.object({
					service_account_id: z
						.string()
						.max(24)
						.regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
		})
		.strict(),
	'suspensions.getStatus': z.object({}).strict(),
	'suspensions.begin': z.object({}).strict(),
	'suspensions.confirm': z.object({ body: Contractc2167229b }).strict(),
	'suspensions.resume': z.object({}).strict(),
	'usage.totals': z
		.object({
			query: z
				.object({
					from: z.string().datetime({ offset: true }),
					to: z.string().datetime({ offset: true }),
				})
				.strict(),
		})
		.strict(),
	'usage.apps.list': z
		.object({
			query: z
				.object({
					from: z.string().datetime({ offset: true }),
					to: z.string().datetime({ offset: true }),
					limit: z.number().int().optional(),
					retention: z.string().optional(),
				})
				.strict(),
		})
		.strict(),
	'usage.apps.get': z
		.object({
			path: z.object({ name: z.string() }).strict(),
			query: z
				.object({
					from: z.string().datetime({ offset: true }),
					to: z.string().datetime({ offset: true }),
					retention: z.string().optional(),
				})
				.strict(),
		})
		.strict(),
	'usage.hosts.list': z
		.object({
			query: z
				.object({
					from: z.string().datetime({ offset: true }),
					to: z.string().datetime({ offset: true }),
					limit: z.number().int().optional(),
					retention: z.string().optional(),
				})
				.strict(),
		})
		.strict(),
	'usage.hosts.get': z
		.object({
			path: z.object({ name: z.string() }).strict(),
			query: z
				.object({
					from: z.string().datetime({ offset: true }),
					to: z.string().datetime({ offset: true }),
					retention: z.string().optional(),
				})
				.strict(),
		})
		.strict(),
	'usage.tags.list': z
		.object({
			query: z
				.object({
					from: z.string().datetime({ offset: true }),
					to: z.string().datetime({ offset: true }),
					limit: z.number().int().optional(),
					retention: z.string().optional(),
				})
				.strict(),
		})
		.strict(),
	'usage.tags.get': z
		.object({
			path: z.object({ name: z.string() }).strict(),
			query: z
				.object({
					from: z.string().datetime({ offset: true }),
					to: z.string().datetime({ offset: true }),
					retention: z.string().optional(),
				})
				.strict(),
		})
		.strict(),
	'users.list': z.object({}).strict(),
	'users.create': z.object({ body: Contractcaed79495 }).strict(),
	'users.get': z
		.object({
			path: z.object({ user_id: z.string().min(2).max(128) }).strict(),
		})
		.strict(),
	'users.update': z
		.object({
			path: z.object({ user_id: z.string().min(2).max(128) }).strict(),
			body: Contract66f00a6ea,
		})
		.strict(),
	'users.delete': z
		.object({
			path: z.object({ user_id: z.string().min(2).max(128) }).strict(),
		})
		.strict(),
	'users.replaceRoles': z
		.object({
			path: z
				.object({
					user_id: z.string().max(24).regex(new RegExp('^[a-f\\d]{24}$')),
				})
				.strict(),
			body: Contract269ed807e,
		})
		.strict(),
} as const;

export const MezmoEndpointOutputSchemas = {
	'accessToken.list': Contract496bcf07d,
	'accessToken.create': Contract185b00423,
	'accessToken.update': Contractfc13b9c12,
	'accessToken.delete': z.undefined(),
	'account.list': Contract9de3daf10,
	'account.get': Contractd800b1fc2,
	'archiving.get': ComponentArchivingConfigRequestOutput,
	'archiving.create': ComponentArchivingConfigRequestOutput,
	'archiving.update': ComponentArchivingConfigRequestOutput,
	'archiving.delete': z.undefined(),
	'board.list': Contract27c491647,
	'enterprise.get': Contractccb18986c,
	'enterprise.accounts.create': Contract60a4a1ad1,
	'enterprise.accounts.get': Contract158cead95,
	'enterprise.accounts.attach': Contract158cead95,
	'enterprise.accounts.detach': Contract158cead95,
	'enterprise.pipelines.list': Contract90feb59d9,
	'enterprise.pipelines.usageMetrics': Contractc134eb785,
	'enterprise.pipelines.listNodes': Contract30c0ee1ae,
	'exclusions.list': Contractbb08bf305,
	'exclusions.create': ComponentStreamExclusionRequestOutput,
	'exclusions.get': Contractbb08bf305,
	'exclusions.update': ComponentStreamExclusionRequestOutput,
	'exclusions.delete': z.undefined(),
	'export.v2': Contract4717e1486,
	'indexRateAlert.get': ComponentIndexRateAlertConfigResponseOutput,
	'indexRateAlert.update': ComponentIndexRateAlertConfigResponseOutput,
	'investigations.list': Contractf4d49ff00,
	'investigations.get': Contract6e37eb663,
	'keys.list': Contractbf9a77a2b,
	'keys.create': ComponentKeyResourceOutput,
	'keys.get': ComponentKeyResourceOutput,
	'keys.update': ComponentKeyResourceOutput,
	'keys.delete': Contractc6e0b5117,
	'members.list': Contract18bc1170a,
	'members.create': ComponentMemberResourceOutput,
	'members.get': ComponentMemberResourceOutput,
	'members.update': ComponentMemberResourceOutput,
	'members.delete': Contractc6e0b5117,
	'parsingTemplates.list': Contract04a18a6b4,
	'parsingTemplates.get': Contract4cdf80bda,
	'roles.permissions': Contract75cf41e73,
	'roles.list': Contractf482ce8f2,
	'roles.create': Contract2b9a109e7,
	'roles.get': Contract2b9a109e7,
	'roles.update': Contract2b9a109e7,
	'roles.delete': z.undefined(),
	'roles.users': Contractb4d28d570,
	'screens.list': Contractc538ab067,
	'screens.create': ComponentScreenResourceOutput,
	'screens.get': ComponentScreenResourceOutput,
	'screens.delete': Contractfdb827554,
	'serviceAccounts.list': Contracta3db9d81b,
	'serviceAccounts.create': Contractd13fd2b12,
	'serviceAccounts.get': Contract19cc77886,
	'serviceAccounts.update': Contract19cc77886,
	'serviceAccounts.delete': z.undefined(),
	'serviceAccounts.roles': Contractf482ce8f2,
	'serviceAccounts.rotateKey': Contractd13fd2b12,
	'suspensions.getStatus': Contract784efad7a,
	'suspensions.begin': Contractf71eebb1e,
	'suspensions.confirm': Contract19d2f1140,
	'suspensions.resume': Contract19d2f1140,
	'usage.totals': Contract17a98e11b,
	'usage.apps.list': Contract5854d329a,
	'usage.apps.get': Contract5854d329a,
	'usage.hosts.list': Contract5854d329a,
	'usage.hosts.get': Contract5854d329a,
	'usage.tags.list': Contract5854d329a,
	'usage.tags.get': Contract5854d329a,
	'users.list': Contractb4d28d570,
	'users.create': Contract863efa17a,
	'users.get': Contract863efa17a,
	'users.update': Contract863efa17a,
	'users.delete': z.undefined(),
	'users.replaceRoles': Contract863efa17a,
} as const;

export type MezmoOperationId = keyof typeof MezmoEndpointInputSchemas;
export type MezmoEndpointInputs = {
	[K in keyof typeof MezmoEndpointInputSchemas]: z.infer<
		(typeof MezmoEndpointInputSchemas)[K]
	>;
};
export type MezmoEndpointOutputs = {
	[K in keyof typeof MezmoEndpointOutputSchemas]: z.infer<
		(typeof MezmoEndpointOutputSchemas)[K]
	>;
};
