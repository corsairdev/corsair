import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { FivetranContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		FivetranContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Fivetran input at ' +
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
				'Unexpected Fivetran response. ' +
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

const logId = segment.refine((id) => id !== 'account');
const responseAccountInfoResponse = z.looseObject({
	account_id: z.string(),
	account_name: z.string().nullish(),
	user_id: z.string().nullish(),
	system_key_id: z.string().nullish(),
});
const requestTrustCertificateRequest = z.strictObject({
	hash: z.string(),
	encoded_cert: z.string(),
	connection_id: z.string().optional(),
	destination_id: z.string().optional(),
});
const responseConnectionTask = z.looseObject({
	code: z.json().nullish(),
	message: z.json().nullish(),
	details: z.json().nullish(),
});
const responseConnectionWarning = z.looseObject({
	code: z.json().nullish(),
	message: z.json().nullish(),
	details: z.json().nullish(),
});
const responseConnectorSchedule = z.looseObject({
	cron: z.string().nullish(),
	interval: z.int().nullish(),
	schedule_type: z
		.enum(['TIME_OF_DAY', 'INTERVAL', 'CRON', 'MANUAL'])
		.nullish(),
	days_of_week: z
		.array(
			z.enum([
				'MONDAY',
				'TUESDAY',
				'WEDNESDAY',
				'THURSDAY',
				'FRIDAY',
				'SATURDAY',
				'SUNDAY',
			]),
		)
		.nullish(),
	time_of_day: z.string().nullish(),
	time_zone: z.string().nullish(),
});
const responseSetupTestResultResponse = z.looseObject({
	title: z.string(),
	status: z.enum(['PASSED', 'SKIPPED', 'WARNING', 'FAILED', 'JOB_FAILED']),
	message: z.string().nullish(),
	details: z.union([z.string(), z.record(z.string(), z.json())]).nullish(),
});
const responseConnectCardResponse = z.looseObject({
	token: z.string().nullish(),
	uri: z.string().nullish(),
});
const responseConnectCardConfig = z.looseObject({
	redirect_uri: z.string(),
	hide_setup_guide: z.boolean().nullish(),
	all_fields: z.boolean().nullish(),
});
const responseConnectorResponse = z.looseObject({
	id: z.string(),
	service: z.string(),
	schema: z.string(),
	paused: z.boolean(),
	status: z.looseObject({
		tasks: z.array(responseConnectionTask).nullish(),
		warnings: z.array(responseConnectionWarning).nullish(),
		setup_state: z.string(),
		schema_status: z.string().nullish(),
		sync_state: z.string(),
		update_state: z.string(),
		is_historical_sync: z.boolean(),
		rescheduled_for: z.string().nullish(),
	}),
	schedule: responseConnectorSchedule.nullish(),
	group_id: z.string(),
	service_version: z.int().nullish(),
	connected_by: z.string(),
	created_by: z.string().nullish(),
	created_at: z.string(),
	succeeded_at: z.string().nullish(),
	failed_at: z.string().nullish(),
	pause_after_trial: z.boolean(),
	sync_frequency: z.int().nullish(),
	data_delay_threshold: z.int().nullish(),
	data_delay_sensitivity: z
		.enum(['LOW', 'NORMAL', 'HIGH', 'CUSTOM', 'SYNC_FREQUENCY'])
		.nullish(),
	daily_sync_time: z.string().nullish(),
	schedule_type: z.string(),
	setup_tests: z.array(responseSetupTestResultResponse).nullish(),
	private_link_id: z.string().nullish(),
	networking_method: z
		.enum([
			'Directly',
			'SshTunnel',
			'PrivateLink',
			'ProxyAgent',
			'UnmanagedProxyAgent',
			'Unknown',
		])
		.nullish(),
	proxy_agent_id: z.string().nullish(),
	source_sync_details: z
		.union([z.string(), z.record(z.string(), z.json())])
		.nullish(),
	hybrid_deployment_agent_id: z.string().nullish(),
	connect_card: responseConnectCardResponse.nullish(),
	connect_card_config: responseConnectCardConfig.nullish(),
	destination_configuration: z
		.looseObject({ virtual_warehouse: z.string().nullish() })
		.nullish(),
	destination_schema_names: z
		.enum(['FIVETRAN_NAMING', 'SOURCE_NAMING'])
		.nullish(),
	external_secrets_manager_id: z.string().nullish(),
	external_secrets_keys_config: z.record(z.string(), z.string()).nullish(),
	data_checks: z.boolean().nullish(),
});
const requestConnectCardConfig = z.strictObject({
	redirect_uri: z.string(),
	hide_setup_guide: z.boolean().optional(),
	all_fields: z.boolean().optional(),
});
const requestDestinationConfiguration = z.strictObject({
	virtual_warehouse: z.string().optional(),
});
const requestNewConnectorRequestV1 = z.strictObject({
	group_id: z.string(),
	service: z.string(),
	trust_certificates: z.boolean().optional(),
	trust_fingerprints: z.boolean().optional(),
	run_setup_tests: z.boolean().optional(),
	paused: z.boolean().optional(),
	pause_after_trial: z.boolean().optional(),
	sync_frequency: z.int().optional(),
	data_delay_sensitivity: z
		.enum(['LOW', 'NORMAL', 'HIGH', 'CUSTOM', 'SYNC_FREQUENCY'])
		.optional(),
	data_delay_threshold: z.int().optional(),
	daily_sync_time: z.string().optional(),
	schedule_type: z.enum(['auto', 'manual']).optional(),
	connect_card_config: requestConnectCardConfig.optional(),
	proxy_agent_id: z.string().optional(),
	private_link_id: z.string().optional(),
	networking_method: z
		.enum(['Directly', 'SshTunnel', 'PrivateLink', 'ProxyAgent'])
		.optional(),
	hybrid_deployment_agent_id: z.string().optional(),
	destination_configuration: requestDestinationConfiguration.optional(),
	destination_schema_names: z
		.enum(['FIVETRAN_NAMING', 'SOURCE_NAMING'])
		.optional(),
	schedule: z
		.strictObject({
			cron: z.string().optional(),
			interval: z.int().optional(),
			schedule_type: z
				.enum(['TIME_OF_DAY', 'INTERVAL', 'CRON', 'MANUAL'])
				.optional(),
			days_of_week: z
				.array(
					z.enum([
						'MONDAY',
						'TUESDAY',
						'WEDNESDAY',
						'THURSDAY',
						'FRIDAY',
						'SATURDAY',
						'SUNDAY',
					]),
				)
				.optional(),
			time_of_day: z.string().optional(),
			time_zone: z.string().optional(),
		})
		.optional(),
	external_secrets_manager_id: z.string().optional(),
	data_checks: z.boolean().optional(),
	config: z.record(z.string(), z.json()).optional(),
	auth: z.record(z.string(), z.json()).optional(),
});
const responseConnectorResponseV1 = z.looseObject({
	id: z.string(),
	service: z.string(),
	schema: z.string(),
	paused: z.boolean(),
	status: z.looseObject({
		tasks: z.array(responseConnectionTask).nullish(),
		warnings: z.array(responseConnectionWarning).nullish(),
		setup_state: z.string(),
		schema_status: z.string().nullish(),
		sync_state: z.string(),
		update_state: z.string(),
		is_historical_sync: z.boolean(),
		rescheduled_for: z.string().nullish(),
	}),
	schedule: z
		.looseObject({
			cron: z.string().nullish(),
			interval: z.int().nullish(),
			schedule_type: z
				.enum(['TIME_OF_DAY', 'INTERVAL', 'CRON', 'MANUAL'])
				.nullish(),
			days_of_week: z
				.array(
					z.enum([
						'MONDAY',
						'TUESDAY',
						'WEDNESDAY',
						'THURSDAY',
						'FRIDAY',
						'SATURDAY',
						'SUNDAY',
					]),
				)
				.nullish(),
			time_of_day: z.string().nullish(),
			time_zone: z.string().nullish(),
		})
		.nullish(),
	group_id: z.string(),
	service_version: z.int(),
	connected_by: z.string().nullish(),
	created_by: z.string().nullish(),
	created_at: z.string(),
	succeeded_at: z.string().nullish(),
	failed_at: z.string().nullish(),
	pause_after_trial: z.boolean(),
	sync_frequency: z.int().nullish(),
	data_delay_threshold: z.int().nullish(),
	data_delay_sensitivity: z.enum([
		'LOW',
		'NORMAL',
		'HIGH',
		'CUSTOM',
		'SYNC_FREQUENCY',
	]),
	private_link_id: z.string().nullish(),
	networking_method: z
		.enum([
			'Directly',
			'SshTunnel',
			'PrivateLink',
			'ProxyAgent',
			'UnmanagedProxyAgent',
			'Unknown',
		])
		.nullish(),
	proxy_agent_id: z.string().nullish(),
	daily_sync_time: z.string().nullish(),
	schedule_type: z.string(),
	setup_tests: z.array(responseSetupTestResultResponse).nullish(),
	source_sync_details: z
		.union([z.string(), z.record(z.string(), z.json())])
		.nullish(),
	connect_card: responseConnectCardResponse.nullish(),
	connect_card_config: responseConnectCardConfig.nullish(),
	hybrid_deployment_agent_id: z.string().nullish(),
	destination_configuration: z
		.looseObject({ virtual_warehouse: z.string().nullish() })
		.nullish(),
	destination_schema_names: z
		.enum(['FIVETRAN_NAMING', 'SOURCE_NAMING'])
		.nullish(),
	external_secrets_manager_id: z.string().nullish(),
	data_checks: z.boolean().nullish(),
});
const requestUpdateConnectorRequest = z.strictObject({
	config: z.record(z.string(), z.json()).optional(),
	auth: z.record(z.string(), z.json()).optional(),
	paused: z.boolean().optional(),
	schedule: z
		.strictObject({
			cron: z.string().optional(),
			interval: z.int().optional(),
			schedule_type: z
				.enum(['TIME_OF_DAY', 'INTERVAL', 'CRON', 'MANUAL'])
				.optional(),
			days_of_week: z
				.array(
					z.enum([
						'MONDAY',
						'TUESDAY',
						'WEDNESDAY',
						'THURSDAY',
						'FRIDAY',
						'SATURDAY',
						'SUNDAY',
					]),
				)
				.optional(),
			time_of_day: z.string().optional(),
			time_zone: z.string().optional(),
		})
		.optional(),
	trust_certificates: z.boolean().optional(),
	trust_fingerprints: z.boolean().optional(),
	sync_frequency: z.int().optional(),
	data_delay_threshold: z.int().optional(),
	data_delay_sensitivity: z
		.enum(['LOW', 'NORMAL', 'HIGH', 'CUSTOM', 'SYNC_FREQUENCY'])
		.optional(),
	daily_sync_time: z.string().optional(),
	pause_after_trial: z.boolean().optional(),
	schema_status: z.enum(['blocked_on_capture', 'ready']).optional(),
	is_historical_sync: z.boolean().optional(),
	schedule_type: z.enum(['auto', 'manual']).optional(),
	run_setup_tests: z.boolean().optional(),
	networking_method: z
		.enum(['Directly', 'SshTunnel', 'PrivateLink', 'ProxyAgent'])
		.optional(),
	hybrid_deployment_agent_id: z.string().optional(),
	proxy_agent_id: z.string().optional(),
	private_link_id: z.string().optional(),
	destination_configuration: requestDestinationConfiguration.optional(),
	external_secrets_manager_id: z.string().optional(),
	external_secrets_keys_config: z.record(z.string(), z.json()).optional(),
	data_checks: z.boolean().optional(),
	destination_schema_names: z
		.enum(['FIVETRAN_NAMING', 'SOURCE_NAMING'])
		.optional(),
});
const responseCertificateDetailsResponse = z.looseObject({
	id: z.string(),
	name: z.string(),
	hash: z.string(),
	type: z.string(),
	sha1: z.string(),
	sha256: z.string(),
	public_key: z.string(),
	validated_date: z.string(),
	validated_by: z.string(),
});
const requestApproveCertificateRequest = z.strictObject({
	hash: z.string(),
	encoded_cert: z.string(),
});
const requestConnectCardConfigRequest = z.strictObject({
	connect_card_config: z.strictObject({
		redirect_uri: z.string(),
		hide_setup_guide: z.boolean().optional(),
		all_fields: z.boolean().optional(),
	}),
});
const responseConnectorConnectCardResponse = z.looseObject({
	connector_id: z.string(),
	connect_card: responseConnectCardResponse.nullish(),
	connect_card_config: responseConnectCardConfig.nullish(),
});
const requestDismissConnectionWarningsRequest = z.strictObject({
	warning_types: z.array(z.string()).optional(),
});
const responseConnectionErrorResponse = z.looseObject({
	type: z.string(),
	title: z.string(),
	reason: z.string(),
	message: z.string(),
	created_at: z.string(),
});
const responseFingerprintDetailsResponse = z.looseObject({
	id: z.string(),
	hash: z.string(),
	public_key: z.string(),
	validated_date: z.string(),
	validated_by: z.string(),
});
const requestMoveConnectionsRequest = z.strictObject({
	destination_group_id: z.string(),
	sync_behavior: z
		.enum(['CONTINUE', 'BACKFILL', 'CONTINUE_WITH_DATA'])
		.optional(),
	force_move: z.boolean().optional(),
});
const responseMoveConnectionsResponse = z.looseObject({
	connection_id: z.string(),
	source_group_id: z.string(),
	destination_group_id: z.string(),
	sync_behavior: z.enum(['CONTINUE', 'BACKFILL', 'CONTINUE_WITH_DATA']),
	moved_at: z.string().nullish(),
	job_id: z.string().nullish(),
});
const responseMoveConnectionJobResponse = z.looseObject({
	id: z.string(),
	status: z.enum([
		'PENDING',
		'IN_PROGRESS',
		'SUCCESS',
		'FAILED',
		'ROLLBACK_PENDING',
		'ROLLBACK_IN_PROGRESS',
		'ROLLBACK_SUCCESS',
		'ROLLBACK_FAILED',
	]),
	connection_id: z.string(),
	source_group_id: z.string(),
	destination_group_id: z.string(),
	created_at: z.string(),
	started_at: z.string().nullish(),
	completed_at: z.string().nullish(),
	error_message: z.string().nullish(),
});
const requestResyncConnectorRequest = z.strictObject({
	scope: z.record(z.string(), z.array(z.string())).optional(),
});
const responseColumnEnabledPatchSettings = z.looseObject({
	allowed: z.boolean(),
	reason: z.string().nullish(),
	reason_code: z.enum(['SYSTEM_COLUMN', 'DELETED', 'OTHER']).nullish(),
});
const responseColumnConfigResponse = z.looseObject({
	name_in_destination: z.string(),
	enabled: z.boolean(),
	hashed: z.boolean(),
	enabled_patch_settings: responseColumnEnabledPatchSettings,
	is_primary_key: z.boolean().nullish(),
	target_data_type: z.string().nullish(),
});
const responseTableEnabledPatchSettings = z.looseObject({
	allowed: z.json(),
	reason: z.json().nullish(),
	reason_code: z.json().nullish(),
});
const responseTableConfigResponse = z.looseObject({
	sync_mode: z.enum(['SOFT_DELETE', 'HISTORY', 'LIVE']).nullish(),
	name_in_destination: z.string(),
	enabled: z.boolean(),
	columns: z.record(z.string(), responseColumnConfigResponse.nullish()),
	enabled_patch_settings: responseTableEnabledPatchSettings,
	supports_columns_config: z.boolean(),
	supports_history_mode: z.boolean(),
	row_filter: z
		.looseObject({
			name: z.json().nullish(),
			description: z.json().nullish(),
			operator: z.json().nullish(),
			column_clauses: z.json().nullish(),
		})
		.nullish(),
	parent_table: z.string().nullish(),
});
const responseSchemaConfigResponse = z.looseObject({
	name_in_destination: z.string(),
	enabled: z.boolean(),
	tables: z.record(z.string(), responseTableConfigResponse.nullish()),
});
const responseStandardConfigResponse = z.looseObject({
	enable_new_by_default: z.boolean().nullish(),
	schemas: z.record(z.string(), responseSchemaConfigResponse.nullish()),
	row_filtering_supported: z.boolean().nullish(),
	schema_change_handling: z.enum(['ALLOW_ALL', 'ALLOW_COLUMNS', 'BLOCK_ALL']),
});
const requestColumnUpdateRequest = z.strictObject({
	enabled: z.json(),
	hashed: z.json().optional(),
	is_primary_key: z.json().optional(),
	target_data_type: z.json().optional(),
});
const requestTableUpdateRequest = z.strictObject({
	enabled: z.boolean(),
	columns: z.record(z.string(), requestColumnUpdateRequest).optional(),
	sync_mode: z.enum(['SOFT_DELETE', 'HISTORY', 'LIVE']).optional(),
	row_filter: z
		.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			operator: z.enum(['AND', 'OR']).optional(),
			column_clauses: z.array(z.json()).optional(),
		})
		.nullish(),
});
const requestSchemaUpdateRequest = z.strictObject({
	enabled: z.boolean(),
	tables: z.record(z.string(), requestTableUpdateRequest).optional(),
});
const requestStandardConfigCreateRequest = z.strictObject({
	schemas: z.record(z.string(), requestSchemaUpdateRequest),
	schema_change_handling: z
		.enum(['ALLOW_ALL', 'ALLOW_COLUMNS', 'BLOCK_ALL'])
		.optional(),
});
const requestStandardConfigUpdateRequest = z.strictObject({
	schemas: z.record(z.string(), requestSchemaUpdateRequest).optional(),
	schema_change_handling: z
		.enum(['ALLOW_ALL', 'ALLOW_COLUMNS', 'BLOCK_ALL'])
		.optional(),
	is_type_locked: z.boolean().optional(),
});
const requestDropColumnSchemaRequest = z.strictObject({
	tables: z.record(
		z.string(),
		z.strictObject({ columns: z.array(z.string()) }),
	),
});
const requestDropColumnsRequest = z.strictObject({
	schemas: z.record(z.string(), requestDropColumnSchemaRequest),
});
const responseTableColumnsConfigResponse = z.looseObject({
	columns: z.record(z.string(), responseColumnConfigResponse.nullish()),
});
const requestUpdateFunctionOrConnectorSdkState = z.strictObject({
	state: z.record(z.string(), z.json()).optional(),
});
const responseConnectorSyncTriggerResponse = z.looseObject({
	result: z.enum([
		'STARTED',
		'PAUSED',
		'INCOMPLETE',
		'ALREADY_RUNNING',
		'NOT_STARTED',
	]),
});
const responseConnectorSyncHistoryResponse = z.looseObject({
	start: z.string().nullish(),
	end: z.string().nullish(),
	status: z.string(),
	reason: z.string().nullish(),
	stages: z.looseObject({
		extract: z
			.looseObject({
				volume: z.number().nullish(),
				duration: z.number().nullish(),
				rows: z.int().nullish(),
			})
			.nullish(),
		process: z
			.looseObject({
				volume: z.number().nullish(),
				duration: z.number().nullish(),
				rows: z.int().nullish(),
			})
			.nullish(),
		load: z
			.looseObject({
				volume: z.number().nullish(),
				duration: z.number().nullish(),
				rows: z.int().nullish(),
			})
			.nullish(),
	}),
	sync_id: z.string(),
});
const requestRunSetupTestsRequest = z.strictObject({
	trust_certificates: z.boolean().optional(),
	trust_fingerprints: z.boolean().optional(),
});
const responseConnectionWarningResponse = z.looseObject({
	type: z.string(),
	title: z.string(),
	message: z.string(),
	created_at: z.string().nullish(),
});
const responseConnectorSdkPackageResponse = z.looseObject({
	id: z.string(),
	connection_ids: z.array(z.string()),
	created_by: z.string(),
	last_updated_by: z.string(),
	created_at: z.string(),
	updated_at: z.string(),
	file_sha256_hash: z.string().nullish(),
	download_enabled: z.boolean(),
});
const responseDestinationResponse = z.looseObject({
	id: z.string(),
	service: z.string(),
	region: z.enum([
		'GCP_US_EAST4',
		'GCP_US_WEST1',
		'GCP_US_CENTRAL1',
		'GCP_EUROPE_WEST3',
		'GCP_AUSTRALIA_SOUTHEAST1',
		'GCP_NORTHAMERICA_NORTHEAST1',
		'GCP_EUROPE_WEST2',
		'GCP_ASIA_SOUTHEAST1',
		'GCP_ASIA_SOUTHEAST2',
		'GCP_ASIA_SOUTH1',
		'GCP_ASIA_NORTHEAST1',
		'GCP_ASIA_NORTHEAST3',
		'GCP_ME_CENTRAL2',
		'AWS_US_EAST_1',
		'AWS_US_EAST_2',
		'AWS_US_WEST_2',
		'AWS_AP_NORTHEAST_1',
		'AWS_AP_NORTHEAST_2',
		'AWS_AP_SOUTHEAST_1',
		'AWS_AP_SOUTHEAST_2',
		'AWS_AP_SOUTHEAST_3',
		'AWS_EU_CENTRAL_1',
		'AWS_EU_NORTH_1',
		'AWS_EU_WEST_1',
		'AWS_EU_WEST_2',
		'AWS_EU_WEST_3',
		'AWS_AP_SOUTH_1',
		'AWS_CA_CENTRAL_1',
		'AWS_US_GOV_WEST_1',
		'AZURE_EASTUS2',
		'AZURE_AUSTRALIAEAST',
		'AZURE_UKSOUTH',
		'AZURE_WESTEUROPE',
		'AZURE_CENTRALUS',
		'AZURE_CANADACENTRAL',
		'AZURE_UAENORTH',
		'AZURE_SOUTHEASTASIA',
		'AZURE_EASTUS',
		'AZURE_JAPANEAST',
		'AZURE_CENTRALINDIA',
		'AZURE_GERMANYWESTCENTRAL',
		'AZURE_WESTUS2',
		'AZURE_WESTUS3',
		'AZURE_SOUTHCENTRALUS',
		'AZURE_SWITZERLANDNORTH',
		'AZURE_KOREACENTRAL',
	]),
	group_id: z.string(),
	time_zone_offset: z.enum([
		'-11',
		'-10',
		'-9',
		'-8',
		'-7',
		'-6',
		'-5',
		'-4',
		'-3',
		'-2',
		'-1',
		'0',
		'+1',
		'+2',
		'+3',
		'+4',
		'+5',
		'+6',
		'+7',
		'+8',
		'+9',
		'+10',
		'+11',
		'+12',
	]),
	setup_status: z.enum([
		'INCOMPLETE',
		'CONNECTED',
		'BROKEN',
		'incomplete',
		'connected',
		'broken',
	]),
	daylight_saving_time_enabled: z.boolean().nullish(),
	private_link_id: z.string().nullish(),
	networking_method: z
		.enum(['Directly', 'PrivateLink', 'SshTunnel', 'ProxyAgent'])
		.nullish(),
	local_processing_agent_id: z.string().nullish(),
	hybrid_deployment_agent_id: z.string().nullish(),
	proxy_agent_id: z.string().nullish(),
	external_secrets_manager_id: z.string().nullish(),
});
const requestNewDestinationRequest = z.strictObject({
	group_id: z.string(),
	service: z.string(),
	region: z
		.enum([
			'GCP_US_EAST4',
			'GCP_US_WEST1',
			'GCP_US_CENTRAL1',
			'GCP_EUROPE_WEST3',
			'GCP_AUSTRALIA_SOUTHEAST1',
			'GCP_NORTHAMERICA_NORTHEAST1',
			'GCP_EUROPE_WEST2',
			'GCP_ASIA_SOUTHEAST1',
			'GCP_ASIA_SOUTHEAST2',
			'GCP_ASIA_SOUTH1',
			'GCP_ASIA_NORTHEAST1',
			'GCP_ASIA_NORTHEAST3',
			'GCP_ME_CENTRAL2',
			'AWS_US_EAST_1',
			'AWS_US_EAST_2',
			'AWS_US_WEST_2',
			'AWS_AP_NORTHEAST_1',
			'AWS_AP_NORTHEAST_2',
			'AWS_AP_SOUTHEAST_1',
			'AWS_AP_SOUTHEAST_2',
			'AWS_AP_SOUTHEAST_3',
			'AWS_EU_CENTRAL_1',
			'AWS_EU_NORTH_1',
			'AWS_EU_WEST_1',
			'AWS_EU_WEST_2',
			'AWS_EU_WEST_3',
			'AWS_AP_SOUTH_1',
			'AWS_CA_CENTRAL_1',
			'AWS_US_GOV_WEST_1',
			'AZURE_EASTUS2',
			'AZURE_AUSTRALIAEAST',
			'AZURE_UKSOUTH',
			'AZURE_WESTEUROPE',
			'AZURE_CENTRALUS',
			'AZURE_CANADACENTRAL',
			'AZURE_UAENORTH',
			'AZURE_SOUTHEASTASIA',
			'AZURE_EASTUS',
			'AZURE_JAPANEAST',
			'AZURE_CENTRALINDIA',
			'AZURE_GERMANYWESTCENTRAL',
			'AZURE_WESTUS2',
			'AZURE_WESTUS3',
			'AZURE_SOUTHCENTRALUS',
			'AZURE_SWITZERLANDNORTH',
			'AZURE_KOREACENTRAL',
		])
		.optional(),
	time_zone_offset: z.enum([
		'-11',
		'-10',
		'-9',
		'-8',
		'-7',
		'-6',
		'-5',
		'-4',
		'-3',
		'-2',
		'-1',
		'0',
		'+1',
		'+2',
		'+3',
		'+4',
		'+5',
		'+6',
		'+7',
		'+8',
		'+9',
		'+10',
		'+11',
		'+12',
	]),
	trust_certificates: z.boolean().optional(),
	trust_fingerprints: z.boolean().optional(),
	run_setup_tests: z.boolean().optional(),
	daylight_saving_time_enabled: z.boolean().optional(),
	hybrid_deployment_agent_id: z.string().optional(),
	private_link_id: z.string().optional(),
	networking_method: z
		.enum(['Directly', 'PrivateLink', 'SshTunnel', 'ProxyAgent'])
		.optional(),
	proxy_agent_id: z.string().optional(),
	external_secrets_manager_id: z.string().optional(),
	config: z.record(z.string(), z.json()).optional(),
	auth: z.record(z.string(), z.json()).optional(),
});
const responseDestinationExtendedResponse = z.looseObject({
	id: z.string(),
	service: z.string(),
	region: z.enum([
		'GCP_US_EAST4',
		'GCP_US_WEST1',
		'GCP_US_CENTRAL1',
		'GCP_EUROPE_WEST3',
		'GCP_AUSTRALIA_SOUTHEAST1',
		'GCP_NORTHAMERICA_NORTHEAST1',
		'GCP_EUROPE_WEST2',
		'GCP_ASIA_SOUTHEAST1',
		'GCP_ASIA_SOUTHEAST2',
		'GCP_ASIA_SOUTH1',
		'GCP_ASIA_NORTHEAST1',
		'GCP_ASIA_NORTHEAST3',
		'GCP_ME_CENTRAL2',
		'AWS_US_EAST_1',
		'AWS_US_EAST_2',
		'AWS_US_WEST_2',
		'AWS_AP_NORTHEAST_1',
		'AWS_AP_NORTHEAST_2',
		'AWS_AP_SOUTHEAST_1',
		'AWS_AP_SOUTHEAST_2',
		'AWS_AP_SOUTHEAST_3',
		'AWS_EU_CENTRAL_1',
		'AWS_EU_NORTH_1',
		'AWS_EU_WEST_1',
		'AWS_EU_WEST_2',
		'AWS_EU_WEST_3',
		'AWS_AP_SOUTH_1',
		'AWS_CA_CENTRAL_1',
		'AWS_US_GOV_WEST_1',
		'AZURE_EASTUS2',
		'AZURE_AUSTRALIAEAST',
		'AZURE_UKSOUTH',
		'AZURE_WESTEUROPE',
		'AZURE_CENTRALUS',
		'AZURE_CANADACENTRAL',
		'AZURE_UAENORTH',
		'AZURE_SOUTHEASTASIA',
		'AZURE_EASTUS',
		'AZURE_JAPANEAST',
		'AZURE_CENTRALINDIA',
		'AZURE_GERMANYWESTCENTRAL',
		'AZURE_WESTUS2',
		'AZURE_WESTUS3',
		'AZURE_SOUTHCENTRALUS',
		'AZURE_SWITZERLANDNORTH',
		'AZURE_KOREACENTRAL',
	]),
	group_id: z.string(),
	time_zone_offset: z.enum([
		'-11',
		'-10',
		'-9',
		'-8',
		'-7',
		'-6',
		'-5',
		'-4',
		'-3',
		'-2',
		'-1',
		'0',
		'+1',
		'+2',
		'+3',
		'+4',
		'+5',
		'+6',
		'+7',
		'+8',
		'+9',
		'+10',
		'+11',
		'+12',
	]),
	setup_status: z.enum([
		'INCOMPLETE',
		'CONNECTED',
		'BROKEN',
		'incomplete',
		'connected',
		'broken',
	]),
	daylight_saving_time_enabled: z.boolean().nullish(),
	private_link_id: z.string().nullish(),
	networking_method: z
		.enum(['Directly', 'PrivateLink', 'SshTunnel', 'ProxyAgent'])
		.nullish(),
	local_processing_agent_id: z.string().nullish(),
	hybrid_deployment_agent_id: z.string().nullish(),
	proxy_agent_id: z.string().nullish(),
	external_secrets_manager_id: z.string().nullish(),
	setup_tests: z.array(responseSetupTestResultResponse).nullish(),
});
const requestUpdateDestinationRequest = z.strictObject({
	region: z
		.enum([
			'GCP_US_EAST4',
			'GCP_US_WEST1',
			'GCP_US_CENTRAL1',
			'GCP_EUROPE_WEST3',
			'GCP_AUSTRALIA_SOUTHEAST1',
			'GCP_NORTHAMERICA_NORTHEAST1',
			'GCP_EUROPE_WEST2',
			'GCP_ASIA_SOUTHEAST1',
			'GCP_ASIA_SOUTHEAST2',
			'GCP_ASIA_SOUTH1',
			'GCP_ASIA_NORTHEAST1',
			'GCP_ASIA_NORTHEAST3',
			'GCP_ME_CENTRAL2',
			'AWS_US_EAST_1',
			'AWS_US_EAST_2',
			'AWS_US_WEST_2',
			'AWS_AP_NORTHEAST_1',
			'AWS_AP_NORTHEAST_2',
			'AWS_AP_SOUTHEAST_1',
			'AWS_AP_SOUTHEAST_2',
			'AWS_AP_SOUTHEAST_3',
			'AWS_EU_CENTRAL_1',
			'AWS_EU_NORTH_1',
			'AWS_EU_WEST_1',
			'AWS_EU_WEST_2',
			'AWS_EU_WEST_3',
			'AWS_AP_SOUTH_1',
			'AWS_CA_CENTRAL_1',
			'AWS_US_GOV_WEST_1',
			'AZURE_EASTUS2',
			'AZURE_AUSTRALIAEAST',
			'AZURE_UKSOUTH',
			'AZURE_WESTEUROPE',
			'AZURE_CENTRALUS',
			'AZURE_CANADACENTRAL',
			'AZURE_UAENORTH',
			'AZURE_SOUTHEASTASIA',
			'AZURE_EASTUS',
			'AZURE_JAPANEAST',
			'AZURE_CENTRALINDIA',
			'AZURE_GERMANYWESTCENTRAL',
			'AZURE_WESTUS2',
			'AZURE_WESTUS3',
			'AZURE_SOUTHCENTRALUS',
			'AZURE_SWITZERLANDNORTH',
			'AZURE_KOREACENTRAL',
		])
		.optional(),
	config: z.record(z.string(), z.json()).optional(),
	trust_certificates: z.boolean().optional(),
	trust_fingerprints: z.boolean().optional(),
	time_zone_offset: z.enum([
		'-11',
		'-10',
		'-9',
		'-8',
		'-7',
		'-6',
		'-5',
		'-4',
		'-3',
		'-2',
		'-1',
		'0',
		'+1',
		'+2',
		'+3',
		'+4',
		'+5',
		'+6',
		'+7',
		'+8',
		'+9',
		'+10',
		'+11',
		'+12',
	]),
	run_setup_tests: z.boolean().optional(),
	daylight_saving_time_enabled: z.boolean().optional(),
	hybrid_deployment_agent_id: z.string().optional(),
	private_link_id: z.string().optional(),
	networking_method: z
		.enum(['Directly', 'PrivateLink', 'SshTunnel', 'ProxyAgent'])
		.optional(),
	proxy_agent_id: z.string().optional(),
	external_secrets_manager_id: z.string().optional(),
	external_secrets_keys_config: z.json().optional(),
});
const requestApproveCertificateRequestapprovedestinationcertificate =
	z.strictObject({ hash: z.string(), encoded_cert: z.string() });
const requestRunSetupTestsRequestrundestinationsetuptests = z.strictObject({
	trust_certificates: z.boolean().optional(),
	trust_fingerprints: z.boolean().optional(),
});
const responseLogAlert = z.looseObject({
	code: z.json().nullish(),
	message: z.json().nullish(),
	details: z.json().nullish(),
});
const responseLogResponse = z.looseObject({
	id: z.string(),
	service: z.string(),
	enabled: z.boolean(),
	status: z
		.looseObject({
			tasks: z.array(responseLogAlert).nullish(),
			setup_state: z.string().nullish(),
		})
		.nullish(),
});
const requestAddLogRequest = z.strictObject({
	config: z.record(z.string(), z.json()).optional(),
	group_id: z.string().optional(),
	service: z.string().optional(),
	enabled: z.boolean().optional(),
	run_setup_tests: z.boolean().optional(),
});
const responseLogExtendedResponse = z.looseObject({
	id: z.string(),
	service: z.string(),
	enabled: z.boolean(),
	status: z
		.looseObject({
			tasks: z.array(responseLogAlert).nullish(),
			setup_state: z.string().nullish(),
		})
		.nullish(),
	setup_tests: z.array(responseSetupTestResultResponse).nullish(),
});
const requestAddAccountLogRequest = z.strictObject({
	service: z.string().optional(),
	enabled: z.boolean().optional(),
	config: z.record(z.string(), z.json()).optional(),
	run_setup_tests: z.boolean().optional(),
});
const requestUpdateLogRequest = z.strictObject({
	enabled: z.boolean().optional(),
	config: z.json().optional(),
	run_setup_tests: z.boolean().optional(),
});
const responseLoggingServiceSetupTestResponse = z.looseObject({
	setup_tests: z.array(responseSetupTestResultResponse).nullish(),
});
const requestUpdateLogRequestupdatelogservice = z.strictObject({
	enabled: z.boolean().optional(),
	config: z.record(z.string(), z.json()).optional(),
	run_setup_tests: z.boolean().optional(),
});
const responseSecretsManagerResponse = z.looseObject({
	id: z.string().nullish(),
	type: z
		.enum(['AWS_SECRET_MANAGER', 'AZURE_KEY_VAULT', 'HASHICORP_VAULT'])
		.nullish(),
	name: z.string().nullish(),
	config: z.record(z.string(), z.json()).nullish(),
	is_hybrid_deployment: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const requestSecretsManagerCreateRequest = z.strictObject({
	type: z.enum(['AWS_SECRET_MANAGER', 'AZURE_KEY_VAULT', 'HASHICORP_VAULT']),
	name: z.string(),
	config: z.record(z.string(), z.json()),
	is_hybrid_deployment: z.boolean().optional(),
});
const responseSecretsManagerEntityItem = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	type: z.enum(['SOURCE', 'DESTINATION']).nullish(),
	secret_manager_id: z.string().nullish(),
	created_at: z.string().nullish(),
});
const requestSecretsManagerUpdateRequest = z.strictObject({
	config: z.record(z.string(), z.json()),
});
const responseGroupResponse = z.looseObject({
	id: z.string(),
	name: z.string(),
	created_at: z.string(),
});
const responseUserResponse = z.looseObject({
	id: z.string(),
	email: z.string(),
	verified: z.boolean(),
	invited: z.boolean().nullish(),
	picture: z.string().nullish(),
	phone: z.string().nullish(),
	role: z.string(),
	active: z.boolean(),
	given_name: z.string().nullish(),
	family_name: z.string().nullish(),
	logged_in_at: z.string(),
	created_at: z.string(),
	user_type: z.enum(['REGULAR_USER', 'SERVICE_ACCOUNT']).nullish(),
	has_api_key: z.boolean().nullish(),
});
const requestAddUserToGroupRequest = z.strictObject({
	email: z.string().optional(),
	role: z.string().optional(),
});
const responseHybridDeploymentAgentUsageResponse = z.looseObject({
	schema: z.string(),
	service: z.string(),
	connection_id: z.string(),
});
const responseHybridDeploymentAgentWithUsageResponse = z.looseObject({
	id: z.string(),
	version: z.string(),
	enabled: z.boolean(),
	online: z.boolean(),
	usage: z.array(responseHybridDeploymentAgentUsageResponse).nullish(),
	display_name: z.string(),
	group_id: z.string(),
	registered_at: z.string(),
	created_by: z.string(),
	deployment_type: z.enum(['DOCKER', 'PODMAN', 'KUBERNETES', 'SNOWPARK']),
	updated_at: z.string(),
	last_used_at: z.string(),
});
const responseLogServiceMetadataResponseShort = z.looseObject({
	id: z.string(),
	name: z.string(),
	type: z.enum(['Log']),
	description: z.string().nullish(),
	icons: z.array(z.string()).nullish(),
	icon_url: z.string().nullish(),
	link_to_docs: z.string().nullish(),
	service_status: z
		.enum([
			'general_availability',
			'beta',
			'private_preview',
			'sunset',
			'development',
		])
		.nullish(),
	service_status_updated_at: z.string().nullish(),
});
const responseLogServiceMetadataResponse = z.looseObject({
	id: z.string(),
	name: z.string(),
	type: z.enum(['Log']),
	description: z.string().nullish(),
	icons: z.array(z.string()).nullish(),
	config: z.record(z.string(), z.json()).nullish(),
	icon_url: z.string().nullish(),
	link_to_docs: z.string().nullish(),
	service_status: z
		.enum([
			'general_availability',
			'beta',
			'private_preview',
			'sunset',
			'development',
		])
		.nullish(),
	service_status_updated_at: z.string().nullish(),
});
const responseFeature = z.looseObject({
	id: z
		.enum([
			'CUSTOM_DATA',
			'CAPTURE_DELETES',
			'DATA_BLOCKING',
			'COLUMN_HASHING',
			'RE_SYNC',
			'HISTORY',
			'API_CONFIGURABLE',
			'PRIORITY_FIRST_SYNC',
			'FIVETRAN_DATA_MODELS',
			'PRIVATE_NETWORKING',
			'AUTHORIZATION_VIA_API',
			'ROW_FILTERING',
		])
		.nullish(),
	notes: z.string().nullish(),
});
const responseMetadataResponseShort = z.looseObject({
	id: z.string(),
	name: z.string(),
	type: z.enum([
		'API',
		'Dbt',
		'Marketing',
		'HumanResources',
		'Finance',
		'Productivity',
		'Engineering',
		'Support',
		'Sales',
		'Security',
		'SuperConnectorTest',
		'Free',
		'File',
		'Database',
		'Events',
		'Function',
		'BITool',
		'Warehouse',
		'Log',
		'Hvr',
	]),
	description: z.string().nullish(),
	icons: z.array(z.string()).nullish(),
	icon_url: z.string().nullish(),
	link_to_docs: z.string().nullish(),
	connector_class: z.enum(['standard', 'lite']).nullish(),
	supported_features: z.array(responseFeature).nullish(),
	link_to_erd: z.string().nullish(),
	service_status: z
		.enum([
			'general_availability',
			'beta',
			'private_preview',
			'sunset',
			'development',
		])
		.nullish(),
	service_status_updated_at: z.string().nullish(),
	supports_schema_reload: z.boolean().nullish(),
});
const responseMetadataResponse = z.looseObject({
	id: z.string(),
	name: z.string(),
	type: z.enum([
		'API',
		'Dbt',
		'Marketing',
		'HumanResources',
		'Finance',
		'Productivity',
		'Engineering',
		'Support',
		'Sales',
		'Security',
		'SuperConnectorTest',
		'Free',
		'File',
		'Database',
		'Events',
		'Function',
		'BITool',
		'Warehouse',
		'Log',
		'Hvr',
	]),
	description: z.string().nullish(),
	icons: z.array(z.string()).nullish(),
	config: z.record(z.string(), z.json()).nullish(),
	auth: z.record(z.string(), z.json()).nullish(),
	icon_url: z.string().nullish(),
	link_to_docs: z.string().nullish(),
	connector_class: z.enum(['standard', 'lite']).nullish(),
	supported_features: z.array(responseFeature).nullish(),
	link_to_erd: z.string().nullish(),
	service_status: z
		.enum([
			'general_availability',
			'beta',
			'private_preview',
			'sunset',
			'development',
		])
		.nullish(),
	service_status_updated_at: z.string().nullish(),
	supports_schema_reload: z.boolean().nullish(),
	external_secrets_keys_config: z.record(z.string(), z.json()).nullish(),
});
const responsePrivateLinkResponse = z.looseObject({
	id: z.string(),
	name: z.string(),
	region: z.enum([
		'GCP_US_EAST4',
		'GCP_US_WEST1',
		'GCP_US_CENTRAL1',
		'GCP_EUROPE_WEST3',
		'GCP_AUSTRALIA_SOUTHEAST1',
		'GCP_NORTHAMERICA_NORTHEAST1',
		'GCP_EUROPE_WEST2',
		'GCP_ASIA_SOUTHEAST1',
		'GCP_ASIA_SOUTHEAST2',
		'GCP_ASIA_SOUTH1',
		'GCP_ASIA_NORTHEAST1',
		'GCP_ASIA_NORTHEAST3',
		'GCP_ME_CENTRAL2',
		'AWS_US_EAST_1',
		'AWS_US_EAST_2',
		'AWS_US_WEST_2',
		'AWS_AP_NORTHEAST_1',
		'AWS_AP_NORTHEAST_2',
		'AWS_AP_SOUTHEAST_1',
		'AWS_AP_SOUTHEAST_2',
		'AWS_AP_SOUTHEAST_3',
		'AWS_EU_CENTRAL_1',
		'AWS_EU_NORTH_1',
		'AWS_EU_WEST_1',
		'AWS_EU_WEST_2',
		'AWS_EU_WEST_3',
		'AWS_AP_SOUTH_1',
		'AWS_CA_CENTRAL_1',
		'AWS_US_GOV_WEST_1',
		'AZURE_EASTUS2',
		'AZURE_AUSTRALIAEAST',
		'AZURE_UKSOUTH',
		'AZURE_WESTEUROPE',
		'AZURE_CENTRALUS',
		'AZURE_CANADACENTRAL',
		'AZURE_UAENORTH',
		'AZURE_SOUTHEASTASIA',
		'AZURE_EASTUS',
		'AZURE_JAPANEAST',
		'AZURE_CENTRALINDIA',
		'AZURE_GERMANYWESTCENTRAL',
		'AZURE_WESTUS2',
		'AZURE_WESTUS3',
		'AZURE_SOUTHCENTRALUS',
		'AZURE_SWITZERLANDNORTH',
		'AZURE_KOREACENTRAL',
	]),
	service: z.enum([
		'DATABRICKS',
		'DATABRICKS_AWS',
		'SNOWFLAKE_AWS',
		'REDSHIFT_AWS',
		'SOURCE_AWS',
		'DATABRICKS_AZURE',
		'SNOWFLAKE_AZURE',
		'ONELAKE_AZURE',
		'POSTGRES_WAREHOUSE_AZURE',
		'SQL_DATA_WAREHOUSE_AZURE',
		'SOURCE_AZURE',
		'SNOWFLAKE_GCP',
		'SOURCE_GCP',
		'DATABRICKS_GCP',
	]),
	state: z.enum(['CREATING', 'UPDATING', 'DESTROYING', 'OK', 'FAIL']),
	host: z.string().nullish(),
	account_id: z.string().nullish(),
	cloud_provider: z.enum(['AWS', 'GCP', 'AZURE']),
	created_at: z.string(),
	created_by: z.string(),
	state_summary: z.string(),
	resource_upstream_status: z.string().nullish(),
});
const requestPrivateLinkCreateRequest = z.strictObject({
	config: z.record(z.string(), z.json()),
	name: z.string(),
	region: z.enum([
		'GCP_US_EAST4',
		'GCP_US_WEST1',
		'GCP_US_CENTRAL1',
		'GCP_EUROPE_WEST3',
		'GCP_AUSTRALIA_SOUTHEAST1',
		'GCP_NORTHAMERICA_NORTHEAST1',
		'GCP_EUROPE_WEST2',
		'GCP_ASIA_SOUTHEAST1',
		'GCP_ASIA_SOUTHEAST2',
		'GCP_ASIA_SOUTH1',
		'GCP_ASIA_NORTHEAST1',
		'GCP_ASIA_NORTHEAST3',
		'GCP_ME_CENTRAL2',
		'AWS_US_EAST_1',
		'AWS_US_EAST_2',
		'AWS_US_WEST_2',
		'AWS_AP_NORTHEAST_1',
		'AWS_AP_NORTHEAST_2',
		'AWS_AP_SOUTHEAST_1',
		'AWS_AP_SOUTHEAST_2',
		'AWS_AP_SOUTHEAST_3',
		'AWS_EU_CENTRAL_1',
		'AWS_EU_NORTH_1',
		'AWS_EU_WEST_1',
		'AWS_EU_WEST_2',
		'AWS_EU_WEST_3',
		'AWS_AP_SOUTH_1',
		'AWS_CA_CENTRAL_1',
		'AWS_US_GOV_WEST_1',
		'AZURE_EASTUS2',
		'AZURE_AUSTRALIAEAST',
		'AZURE_UKSOUTH',
		'AZURE_WESTEUROPE',
		'AZURE_CENTRALUS',
		'AZURE_CANADACENTRAL',
		'AZURE_UAENORTH',
		'AZURE_SOUTHEASTASIA',
		'AZURE_EASTUS',
		'AZURE_JAPANEAST',
		'AZURE_CENTRALINDIA',
		'AZURE_GERMANYWESTCENTRAL',
		'AZURE_WESTUS2',
		'AZURE_WESTUS3',
		'AZURE_SOUTHCENTRALUS',
		'AZURE_SWITZERLANDNORTH',
		'AZURE_KOREACENTRAL',
	]),
	service: z.enum([
		'DATABRICKS_AWS',
		'SNOWFLAKE_AWS',
		'REDSHIFT_AWS',
		'SOURCE_AWS',
		'DATABRICKS_AZURE',
		'SNOWFLAKE_AZURE',
		'ONELAKE_AZURE',
		'POSTGRES_WAREHOUSE_AZURE',
		'SQL_DATA_WAREHOUSE_AZURE',
		'SOURCE_AZURE',
		'SNOWFLAKE_GCP',
		'SOURCE_GCP',
		'DATABRICKS_GCP',
	]),
});
const responseProxyAgentWithCountsResponse = z.looseObject({
	id: z.string().nullish(),
	account_id: z.string().nullish(),
	registered_at: z.string().nullish(),
	region: z
		.enum([
			'GCP_US_EAST4',
			'GCP_US_WEST1',
			'GCP_US_CENTRAL1',
			'GCP_EUROPE_WEST3',
			'GCP_AUSTRALIA_SOUTHEAST1',
			'GCP_NORTHAMERICA_NORTHEAST1',
			'GCP_EUROPE_WEST2',
			'GCP_ASIA_SOUTHEAST1',
			'GCP_ASIA_SOUTHEAST2',
			'GCP_ASIA_SOUTH1',
			'GCP_ASIA_NORTHEAST1',
			'GCP_ASIA_NORTHEAST3',
			'GCP_ME_CENTRAL2',
			'AWS_US_EAST_1',
			'AWS_US_EAST_2',
			'AWS_US_WEST_2',
			'AWS_AP_NORTHEAST_1',
			'AWS_AP_NORTHEAST_2',
			'AWS_AP_SOUTHEAST_1',
			'AWS_AP_SOUTHEAST_2',
			'AWS_AP_SOUTHEAST_3',
			'AWS_EU_CENTRAL_1',
			'AWS_EU_NORTH_1',
			'AWS_EU_WEST_1',
			'AWS_EU_WEST_2',
			'AWS_EU_WEST_3',
			'AWS_AP_SOUTH_1',
			'AWS_CA_CENTRAL_1',
			'AWS_US_GOV_WEST_1',
			'AZURE_EASTUS2',
			'AZURE_AUSTRALIAEAST',
			'AZURE_UKSOUTH',
			'AZURE_WESTEUROPE',
			'AZURE_CENTRALUS',
			'AZURE_CANADACENTRAL',
			'AZURE_UAENORTH',
			'AZURE_SOUTHEASTASIA',
			'AZURE_EASTUS',
			'AZURE_JAPANEAST',
			'AZURE_CENTRALINDIA',
			'AZURE_GERMANYWESTCENTRAL',
			'AZURE_WESTUS2',
			'AZURE_WESTUS3',
			'AZURE_SOUTHCENTRALUS',
			'AZURE_SWITZERLANDNORTH',
			'AZURE_KOREACENTRAL',
		])
		.nullish(),
	created_by: z.string().nullish(),
	display_name: z.string().nullish(),
	version: z.string().nullish(),
	status: z.enum(['NOT_FOUND', 'CONNECTED', 'NOT_CONNECTED']).nullish(),
	connector_count: z.int().nullish(),
	destination_count: z.int().nullish(),
});
const responseProxyAgentUsageResponse = z.looseObject({
	id: z.string().nullish(),
	schema: z.string().nullish(),
	service: z.string().nullish(),
});
const responseProxyAgentWithUsageResponse = z.looseObject({
	id: z.string().nullish(),
	account_id: z.string().nullish(),
	registered_at: z.string().nullish(),
	region: z
		.enum([
			'GCP_US_EAST4',
			'GCP_US_WEST1',
			'GCP_US_CENTRAL1',
			'GCP_EUROPE_WEST3',
			'GCP_AUSTRALIA_SOUTHEAST1',
			'GCP_NORTHAMERICA_NORTHEAST1',
			'GCP_EUROPE_WEST2',
			'GCP_ASIA_SOUTHEAST1',
			'GCP_ASIA_SOUTHEAST2',
			'GCP_ASIA_SOUTH1',
			'GCP_ASIA_NORTHEAST1',
			'GCP_ASIA_NORTHEAST3',
			'GCP_ME_CENTRAL2',
			'AWS_US_EAST_1',
			'AWS_US_EAST_2',
			'AWS_US_WEST_2',
			'AWS_AP_NORTHEAST_1',
			'AWS_AP_NORTHEAST_2',
			'AWS_AP_SOUTHEAST_1',
			'AWS_AP_SOUTHEAST_2',
			'AWS_AP_SOUTHEAST_3',
			'AWS_EU_CENTRAL_1',
			'AWS_EU_NORTH_1',
			'AWS_EU_WEST_1',
			'AWS_EU_WEST_2',
			'AWS_EU_WEST_3',
			'AWS_AP_SOUTH_1',
			'AWS_CA_CENTRAL_1',
			'AWS_US_GOV_WEST_1',
			'AZURE_EASTUS2',
			'AZURE_AUSTRALIAEAST',
			'AZURE_UKSOUTH',
			'AZURE_WESTEUROPE',
			'AZURE_CENTRALUS',
			'AZURE_CANADACENTRAL',
			'AZURE_UAENORTH',
			'AZURE_SOUTHEASTASIA',
			'AZURE_EASTUS',
			'AZURE_JAPANEAST',
			'AZURE_CENTRALINDIA',
			'AZURE_GERMANYWESTCENTRAL',
			'AZURE_WESTUS2',
			'AZURE_WESTUS3',
			'AZURE_SOUTHCENTRALUS',
			'AZURE_SWITZERLANDNORTH',
			'AZURE_KOREACENTRAL',
		])
		.nullish(),
	created_by: z.string().nullish(),
	display_name: z.string().nullish(),
	version: z.string().nullish(),
	status: z.enum(['NOT_FOUND', 'CONNECTED', 'NOT_CONNECTED']).nullish(),
	usage: z.array(responseProxyAgentUsageResponse).nullish(),
});
const responseRoleResponse = z.looseObject({
	name: z.string(),
	description: z.string().nullish(),
	scope: z.array(z.enum(['ACCOUNT', 'DESTINATION', 'CONNECTOR', 'TEAM'])),
	is_custom: z.boolean(),
	is_deprecated: z.boolean(),
	replacement_role_name: z.string(),
});
const responseTeamResponse = z.looseObject({
	id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	role: z.string(),
});
const requestTeamRequest = z.strictObject({
	name: z.string().optional(),
	description: z.string().optional(),
	role: z.string().optional(),
});
const requestUpdateTeamRequest = z.strictObject({
	name: z.string().optional(),
	description: z.string().optional(),
	role: z.string().optional(),
});
const responseMembershipResponse = z.looseObject({
	id: z.string(),
	role: z.string(),
	created_at: z.string(),
});
const responseTeamMembershipResponse = z.looseObject({
	user_id: z.string(),
	role: z.string(),
	created_at: z.string(),
});
const requestTeamMembershipRequest = z.strictObject({
	user_id: z.string(),
	role: z.string().optional(),
});
const responseTransformationProjectResponse = z.looseObject({
	id: z.string().nullish(),
	type: z.enum(['DBT_CORE']).nullish(),
	created_at: z.string().nullish(),
	created_by_id: z.string().nullish(),
	group_id: z.string().nullish(),
});
const requestNewTransformationProjectRequest = z.strictObject({
	project_config: z.record(z.string(), z.json()).optional(),
	group_id: z.string().optional(),
	type: z.enum(['DBT_CORE']).optional(),
	run_tests: z.boolean().optional(),
});
const responseTransformationProjectDetailsResponse = z.looseObject({
	id: z.string().nullish(),
	type: z.enum(['DBT_CORE']).nullish(),
	status: z.enum(['NOT_READY', 'READY', 'ERROR']).nullish(),
	errors: z.array(z.string()).nullish(),
	created_at: z.string().nullish(),
	created_by_id: z.string().nullish(),
	group_id: z.string().nullish(),
	setup_tests: z.array(responseSetupTestResultResponse).nullish(),
});
const responseTransformationResponse = z.looseObject({
	id: z.string(),
	status: z.enum([
		'NEW',
		'SCHEDULING',
		'RUNNING',
		'TERMINATING',
		'SUCCEEDED',
		'FAILED',
		'BLOCKED',
		'CANCELED',
		'PARTIALLY_SUCCEEDED',
		'RESCHEDULED',
	]),
	schedule: z.looseObject({
		cron: z.array(z.string()).nullish(),
		interval: z.int().nullish(),
		schedule_type: z.enum(['INTEGRATED', 'TIME_OF_DAY', 'INTERVAL', 'CRON']),
		days_of_week: z
			.array(
				z.enum([
					'MONDAY',
					'TUESDAY',
					'WEDNESDAY',
					'THURSDAY',
					'FRIDAY',
					'SATURDAY',
					'SUNDAY',
				]),
			)
			.nullish(),
		time_of_day: z.string().nullish(),
		connection_ids: z.array(z.string()).nullish(),
		transformation_ids: z.array(z.string()).nullish(),
		smart_syncing: z.boolean().nullish(),
	}),
	type: z.enum(['DBT_CORE', 'QUICKSTART']),
	paused: z.boolean(),
	created_at: z.string(),
	created_by_id: z.string(),
	last_started_at: z.string().nullish(),
	last_ended_at: z.string().nullish(),
	output_model_names: z.array(z.string()).nullish(),
});
const requestTransformationSchedule = z.strictObject({
	cron: z.array(z.string()).optional(),
	interval: z.int().optional(),
	schedule_type: z.enum(['INTEGRATED', 'TIME_OF_DAY', 'INTERVAL', 'CRON']),
	days_of_week: z
		.array(
			z.enum([
				'MONDAY',
				'TUESDAY',
				'WEDNESDAY',
				'THURSDAY',
				'FRIDAY',
				'SATURDAY',
				'SUNDAY',
			]),
		)
		.optional(),
	time_of_day: z.string().optional(),
	connection_ids: z.array(z.string()).optional(),
	transformation_ids: z.array(z.string()).optional(),
	smart_syncing: z.boolean().optional(),
});
const requestNewTransformationRequest = z.strictObject({
	transformation_config: z.record(z.string(), z.json()).optional(),
	schedule: requestTransformationSchedule.optional(),
	type: z.enum(['DBT_CORE', 'QUICKSTART']).optional(),
	paused: z.boolean().optional(),
});
const responseTransformationPackageMetadataResponse = z.looseObject({
	id: z.string(),
	name: z.string(),
	version: z.string(),
	connector_types: z.array(z.string()).nullish(),
	output_model_names: z.array(z.string()).nullish(),
	configurable_variables: z.record(z.string(), z.json()).nullish(),
});
const requestUpdateTransformationRequest = z.strictObject({
	transformation_config: z.record(z.string(), z.json()).optional(),
	schedule: requestTransformationSchedule.optional(),
	paused: z.boolean().optional(),
});
const requestNewUserRequest = z.strictObject({
	email: z.string(),
	family_name: z.string(),
	given_name: z.string(),
	phone: z.string().optional(),
	picture: z.string().optional(),
	role: z.string().optional(),
	user_type: z.string().optional(),
});
const requestUpdateUserRequest = z.strictObject({
	phone: z.string().optional(),
	picture: z.string().optional(),
	role: z.string().optional(),
	family_name: z.string().optional(),
	given_name: z.string().optional(),
});
const responseWebhookResponse = z.looseObject({
	id: z.string(),
	type: z.enum(['group', 'account']),
	url: z.string(),
	events: z.array(z.string()),
	active: z.boolean(),
	group_id: z.string().nullish(),
	created_at: z.string(),
	created_by: z.string(),
});
const requestWebhookRequest = z.strictObject({
	url: z.string(),
	events: z.array(z.string()),
	active: z.boolean().optional(),
	secret: z.string(),
});
const requestWebhookRequestcreategroupwebhook = z.strictObject({
	url: z.string(),
	events: z.array(z.string()),
	active: z.boolean().optional(),
	secret: z.string(),
});
const requestWebhookRequestmodifywebhook = z.strictObject({
	url: z.string().optional(),
	events: z.array(z.string()).optional(),
	active: z.boolean().optional(),
	secret: z.string().optional(),
});
const responseWebhookTestResponse = z.looseObject({
	succeed: z.boolean(),
	status: z.int(),
	message: z.string().nullish(),
});
const operations = {
	'groups.listAllGroups': operation(
		'List All Destinations within Account',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseGroupResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/groups`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'account.getAccountInfo': operation(
		'Get Account Info from the API Key',
		'read',
		z.strictObject({}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseAccountInfoResponse,
		}),
		(a) => ({ path: `/v1/account/info` }),
	),
	'connections.listConnections': operation(
		'List All Connections',
		'read',
		z.strictObject({
			group_id: z.string().optional(),
			schema: z.string().optional(),
			service: z.string().optional(),
			statuses: z.string().optional(),
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseConnectorResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/connections`,
			query: {
				group_id: a['group_id'],
				schema: a['schema'],
				service: a['service'],
				statuses: a['statuses'],
				cursor: a['cursor'],
				limit: a['limit'],
			},
		}),
	),
	'connections.connectionDetails': operation(
		'Retrieve Connection Details',
		'read',
		z.strictObject({ connectionId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseConnectorResponseV1,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}`,
		}),
	),
	'connections.getConnectionCertificatesList': operation(
		'List Certificates Approved for the Connection',
		'read',
		z.strictObject({
			connectionId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseCertificateDetailsResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/certificates`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'connections.getConnectionCertificateDetails': operation(
		'Retrieve Connection Certificate Details',
		'read',
		z.strictObject({ connectionId: segment, hash: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseCertificateDetailsResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/certificates/${encodeURIComponent(a['hash'])}`,
		}),
	),
	'connections.connectionErrors': operation(
		'Retrieve Connection Errors',
		'read',
		z.strictObject({
			connectionId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseConnectionErrorResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/errors`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'connections.getConnectionFingerprintsList': operation(
		'List Fingerprints Approved for the Connection',
		'read',
		z.strictObject({
			connectionId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseFingerprintDetailsResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/fingerprints`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'connections.getConnectionFingerprintDetails': operation(
		'Retrieve Connection Fingerprint Details',
		'read',
		z.strictObject({ connectionId: segment, hash: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseFingerprintDetailsResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/fingerprints/${encodeURIComponent(a['hash'])}`,
		}),
	),
	'connections.connectionMovedJobStatus': operation(
		'Retrieve Move Connection Job Status',
		'read',
		z.strictObject({ connectionId: segment, jobId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMoveConnectionJobResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/move/${encodeURIComponent(a['jobId'])}`,
		}),
	),
	'connections.connectionSchemaConfig': operation(
		'Retrieve a Connection Schema Config',
		'read',
		z.strictObject({ connectionId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseStandardConfigResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas`,
		}),
	),
	'connections.connectionColumnConfig': operation(
		'Retrieve Source Table Columns Config',
		'read',
		z.strictObject({
			connectionId: segment,
			schemaName: segment,
			tableName: segment,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTableColumnsConfigResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas/${encodeURIComponent(a['schemaName'])}/tables/${encodeURIComponent(a['tableName'])}/columns`,
		}),
	),
	'connections.connectionState': operation(
		'Retrieve Connection State',
		'read',
		z.strictObject({ connectionId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({ state: z.record(z.string(), z.json()) }),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/state`,
		}),
	),
	'connections.connectionSyncHistory': operation(
		'Retrieve Connection Sync History',
		'read',
		z.strictObject({
			connectionId: segment,
			duration: z.int().optional(),
			start_time: z.string().optional(),
			end_time: z.string().optional(),
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseConnectorSyncHistoryResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/sync-history`,
			query: {
				duration: a['duration'],
				start_time: a['start_time'],
				end_time: a['end_time'],
				cursor: a['cursor'],
				limit: a['limit'],
			},
		}),
	),
	'connections.connectionWarnings': operation(
		'Retrieve Connection Warnings',
		'read',
		z.strictObject({
			connectionId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseConnectionWarningResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/warnings`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'connectorSdk.listConnectorSdkPackages': operation(
		'List All Connector SDK Packages',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseConnectorSdkPackageResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/connector-sdk/packages`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'connectorSdk.getConnectorSdkPackage': operation(
		'Retrieve Connector SDK Package Details',
		'read',
		z.strictObject({ package_id: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseConnectorSdkPackageResponse,
		}),
		(a) => ({
			path: `/v1/connector-sdk/packages/${encodeURIComponent(a['package_id'])}`,
		}),
	),
	'destinations.listDestinations': operation(
		'List All Destinations Within Account',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.union([
				responseDestinationResponse,
				z.looseObject({
					items: z.array(responseDestinationResponse),
					next_cursor: z.string().nullish(),
				}),
			]),
		}),
		(a) => ({
			path: `/v1/destinations`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'destinations.destinationDetails': operation(
		'Retrieve Destination Details',
		'read',
		z.strictObject({ destinationId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseDestinationExtendedResponse,
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}`,
		}),
	),
	'destinations.getDestinationCertificatesList': operation(
		'List Certificates Approved for the Destination',
		'read',
		z.strictObject({
			destinationId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseCertificateDetailsResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}/certificates`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'destinations.getDestinationCertificateDetails': operation(
		'Retrieve Destination Certificate Details',
		'read',
		z.strictObject({ destinationId: segment, hash: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseCertificateDetailsResponse,
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}/certificates/${encodeURIComponent(a['hash'])}`,
		}),
	),
	'destinations.getDestinationFingerprintsList': operation(
		'List Fingerprints Approved for the Destination',
		'read',
		z.strictObject({
			destinationId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseFingerprintDetailsResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}/fingerprints`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'destinations.getDestinationFingerprintDetails': operation(
		'Retrieve Destination Fingerprint Details',
		'read',
		z.strictObject({ destinationId: segment, hash: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseFingerprintDetailsResponse,
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}/fingerprints/${encodeURIComponent(a['hash'])}`,
		}),
	),
	'externalLogging.listLogServices': operation(
		'List All Log Services within Account',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseLogResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/external-logging`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'externalLogging.getAccountLogServiceDetails': operation(
		'Retrieve Account Log Service',
		'read',
		z.strictObject({}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseLogExtendedResponse,
		}),
		(a) => ({ path: `/v1/external-logging/account` }),
	),
	'externalLogging.getLogServiceDetails': operation(
		'Retrieve Group Log Service Details',
		'read',
		z.strictObject({ logId }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseLogExtendedResponse,
		}),
		(a) => ({ path: `/v1/external-logging/${encodeURIComponent(a['logId'])}` }),
	),
	'externalSecretsManagers.listEsms': operation(
		'List all External Secrets Managers',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseSecretsManagerResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/external-secrets-managers`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'externalSecretsManagersEntities.listEsmEntities': operation(
		'List All Entities Using External Secrets Managers',
		'read',
		z.strictObject({
			esm_id: z.string().optional(),
			type: z.string().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseSecretsManagerEntityItem),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/external-secrets-managers-entities`,
			query: { esm_id: a['esm_id'], type: a['type'] },
		}),
	),
	'externalSecretsManagers.getEsmDetails': operation(
		'Retrieve External Secrets Manager Details',
		'read',
		z.strictObject({ esmId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseSecretsManagerResponse,
		}),
		(a) => ({
			path: `/v1/external-secrets-managers/${encodeURIComponent(a['esmId'])}`,
		}),
	),
	'externalSecretsManagers.getEsmEntities': operation(
		'List Entities Using an External Secrets Manager',
		'read',
		z.strictObject({ esmId: segment, type: z.string().optional() }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseSecretsManagerEntityItem),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/external-secrets-managers/${encodeURIComponent(a['esmId'])}/entities`,
			query: { type: a['type'] },
		}),
	),
	'groups.groupDetails': operation(
		'Retrieve Group Details',
		'read',
		z.strictObject({ groupId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseGroupResponse,
		}),
		(a) => ({ path: `/v1/groups/${encodeURIComponent(a['groupId'])}` }),
	),
	'groups.listAllConnectionsInGroup': operation(
		'List All Connections within a Group',
		'read',
		z.strictObject({
			groupId: segment,
			schema: z.string().optional(),
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseConnectorResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/groups/${encodeURIComponent(a['groupId'])}/connections`,
			query: { schema: a['schema'], cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'groups.groupSshPublicKey': operation(
		'Retrieve Group Public SSH Key',
		'read',
		z.strictObject({ groupId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({ public_key: z.string() }),
		}),
		(a) => ({
			path: `/v1/groups/${encodeURIComponent(a['groupId'])}/public-key`,
		}),
	),
	'groups.groupServiceAccount': operation(
		'Retrieve Group Service Account',
		'read',
		z.strictObject({ groupId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({ service_account: z.string() }),
		}),
		(a) => ({
			path: `/v1/groups/${encodeURIComponent(a['groupId'])}/service-account`,
		}),
	),
	'groups.listAllUsersInGroup': operation(
		'List All Users within a Group',
		'read',
		z.strictObject({
			groupId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
			active: z.boolean().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseUserResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/groups/${encodeURIComponent(a['groupId'])}/users`,
			query: { cursor: a['cursor'], limit: a['limit'], active: a['active'] },
		}),
	),
	'hybridDeploymentAgents.getHybridDeploymentAgentList': operation(
		'List Hybrid Deployment Agents',
		'read',
		z.strictObject({
			groupId: z.string().optional(),
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseHybridDeploymentAgentWithUsageResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/hybrid-deployment-agents`,
			query: { groupId: a['groupId'], cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'hybridDeploymentAgents.getHybridDeploymentAgent': operation(
		'Returns Hybrid Deployment Agent Details',
		'read',
		z.strictObject({ agentId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseHybridDeploymentAgentWithUsageResponse,
		}),
		(a) => ({
			path: `/v1/hybrid-deployment-agents/${encodeURIComponent(a['agentId'])}`,
		}),
	),
	'metadata.metadataLogServices': operation(
		'Retrieve Log Service Types',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseLogServiceMetadataResponseShort),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/metadata/log-service-types`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'metadata.metadataLogServiceConfig': operation(
		'Retrieve Log Service Type Metadata',
		'read',
		z.strictObject({ service: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseLogServiceMetadataResponse,
		}),
		(a) => ({
			path: `/v1/metadata/log-service-types/${encodeURIComponent(a['service'])}`,
		}),
	),
	'metadata.metadataConnectors': operation(
		'Retrieve Source Metadata',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseMetadataResponseShort),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/metadata/connector-types`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'metadata.metadataConnectorConfig': operation(
		'Retrieve Connector Configuration Metadata',
		'read',
		z.strictObject({ service: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMetadataResponse,
		}),
		(a) => ({
			path: `/v1/metadata/connector-types/${encodeURIComponent(a['service'])}`,
		}),
	),
	'privateLinks.getPrivateLinks': operation(
		'List All Private Links',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responsePrivateLinkResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/private-links`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'privateLinks.getPrivateLinkDetails': operation(
		'Retrieve Private Link Details',
		'read',
		z.strictObject({ privateLinkId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responsePrivateLinkResponse,
		}),
		(a) => ({
			path: `/v1/private-links/${encodeURIComponent(a['privateLinkId'])}`,
		}),
	),
	'proxy.getProxyAgent': operation(
		'List all Proxy Agents',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseProxyAgentWithCountsResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/proxy`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'proxy.getProxyAgentDetails': operation(
		'Retrieve Proxy Agent Details',
		'read',
		z.strictObject({ agentId: segment }),
		z.union([
			z.looseObject({
				code: z.string(),
				data: responseProxyAgentWithUsageResponse,
			}),
			responseProxyAgentWithUsageResponse,
		]),
		(a) => ({ path: `/v1/proxy/${encodeURIComponent(a['agentId'])}` }),
	),
	'proxy.getProxyAgentConnections': operation(
		'List All Connections Attached to the Proxy Agent',
		'read',
		z.strictObject({
			agentId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(z.looseObject({ connection_id: z.string().nullish() })),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/proxy/${encodeURIComponent(a['agentId'])}/connections`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'roles.listAllRoles': operation(
		'List all roles',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseRoleResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/roles`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'teams.listAllTeams': operation(
		'List All Teams',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseTeamResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/teams`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'teams.teamDetails': operation(
		'Retrieve Team Details',
		'read',
		z.strictObject({ teamId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTeamResponse,
		}),
		(a) => ({ path: `/v1/teams/${encodeURIComponent(a['teamId'])}` }),
	),
	'teams.getTeamMembershipsInConnections': operation(
		'List All Connection Memberships',
		'read',
		z.strictObject({
			teamId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseMembershipResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/connections`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'teams.getTeamMembershipInConnection': operation(
		'Retrieve Connection Membership',
		'read',
		z.strictObject({ teamId: segment, connectionId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/connections/${encodeURIComponent(a['connectionId'])}`,
		}),
	),
	'teams.getTeamMembershipsInGroups': operation(
		'List All Group Memberships',
		'read',
		z.strictObject({
			teamId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseMembershipResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/groups`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'teams.getTeamMembershipInGroup': operation(
		'Retrieve Group Membership Details',
		'read',
		z.strictObject({ teamId: segment, groupId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/groups/${encodeURIComponent(a['groupId'])}`,
		}),
	),
	'teams.listUsersInTeam': operation(
		'List All User Memberships',
		'read',
		z.strictObject({
			teamId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
			active: z.boolean().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseTeamMembershipResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/users`,
			query: { cursor: a['cursor'], limit: a['limit'], active: a['active'] },
		}),
	),
	'teams.getUserInTeam': operation(
		'Retrieve User Membership in a Team',
		'read',
		z.strictObject({ teamId: segment, userId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTeamMembershipResponse,
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/users/${encodeURIComponent(a['userId'])}`,
		}),
	),
	'transformationProjects.listAllTransformationProjects': operation(
		'List all Transformation Projects',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseTransformationProjectResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/transformation-projects`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'transformationProjects.transformationProjectDetails': operation(
		'Retrieve Transformation Project Details',
		'read',
		z.strictObject({ projectId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTransformationProjectDetailsResponse,
		}),
		(a) => ({
			path: `/v1/transformation-projects/${encodeURIComponent(a['projectId'])}`,
		}),
	),
	'transformations.transformationsList': operation(
		'List all Transformations',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
			group_id: z.string().optional(),
			project_id: z.string().optional(),
			type: z.enum(['DBT_CORE', 'QUICKSTART']).optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseTransformationResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/transformations`,
			query: {
				cursor: a['cursor'],
				limit: a['limit'],
				group_id: a['group_id'],
				project_id: a['project_id'],
				type: a['type'],
			},
		}),
	),
	'transformations.transformationPackageMetadataList': operation(
		'List All Quickstart Package Metadata',
		'read',
		z.strictObject({
			service: z.string().optional(),
			name: z.string().optional(),
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseTransformationPackageMetadataResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/transformations/package-metadata`,
			query: {
				service: a['service'],
				name: a['name'],
				cursor: a['cursor'],
				limit: a['limit'],
			},
		}),
	),
	'transformations.transformationPackageMetadataDetails': operation(
		'Retrieve a Quickstart Package Metadata Details',
		'read',
		z.strictObject({ package_definition_id: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTransformationPackageMetadataResponse,
		}),
		(a) => ({
			path: `/v1/transformations/package-metadata/${encodeURIComponent(a['package_definition_id'])}`,
		}),
	),
	'transformations.transformationDetails': operation(
		'Retrieve Transformation Details',
		'read',
		z.strictObject({ transformationId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTransformationResponse,
		}),
		(a) => ({
			path: `/v1/transformations/${encodeURIComponent(a['transformationId'])}`,
		}),
	),
	'users.listAllUsers': operation(
		'List All Users',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
			active: z.boolean().optional(),
			user_type: z.string().optional(),
			has_api_key: z.string().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseUserResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/users`,
			query: {
				cursor: a['cursor'],
				limit: a['limit'],
				active: a['active'],
				user_type: a['user_type'],
				has_api_key: a['has_api_key'],
			},
		}),
	),
	'users.userDetails': operation(
		'Retrieve User Details',
		'read',
		z.strictObject({ userId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseUserResponse,
		}),
		(a) => ({ path: `/v1/users/${encodeURIComponent(a['userId'])}` }),
	),
	'users.getUserMembershipsInConnections': operation(
		'List All Connection Memberships',
		'read',
		z.strictObject({
			userId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseMembershipResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/connections`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'users.getUserMembershipInConnections': operation(
		'Retrieve Connection Membership',
		'read',
		z.strictObject({ userId: segment, connectionId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/connections/${encodeURIComponent(a['connectionId'])}`,
		}),
	),
	'users.getUserMembershipsInGroups': operation(
		'List All Group Memberships',
		'read',
		z.strictObject({
			userId: segment,
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseMembershipResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/groups`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'users.getUserMembershipInGroup': operation(
		'Retrieve Group Membership Details',
		'read',
		z.strictObject({ userId: segment, groupId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/groups/${encodeURIComponent(a['groupId'])}`,
		}),
	),
	'webhooks.listAllWebhooks': operation(
		'List all Webhooks',
		'read',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().optional(),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({
				items: z.array(responseWebhookResponse),
				next_cursor: z.string().nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/webhooks`,
			query: { cursor: a['cursor'], limit: a['limit'] },
		}),
	),
	'webhooks.webhookDetails': operation(
		'Retrieve Webhook Details',
		'read',
		z.strictObject({ webhookId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseWebhookResponse,
		}),
		(a) => ({ path: `/v1/webhooks/${encodeURIComponent(a['webhookId'])}` }),
	),
	'certificates.approveCertificate': operation(
		'(Deprecated) Approve a Certificate',
		'destructive',
		z.strictObject({ body: requestTrustCertificateRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({ path: `/v1/certificates`, method: 'POST', body: a.body }),
	),
	'connections.createConnection': operation(
		'Create a Connection',
		'destructive',
		z.strictObject({ body: requestNewConnectorRequestV1 }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseConnectorResponseV1,
		}),
		(a) => ({ path: `/v1/connections`, method: 'POST', body: a.body }),
	),
	'connections.deleteConnection': operation(
		'Delete a Connection',
		'destructive',
		z.strictObject({ connectionId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}`,
			method: 'DELETE',
		}),
	),
	'connections.modifyConnection': operation(
		'Update a Connection',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: requestUpdateConnectorRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseConnectorResponseV1,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'connections.approveConnectionCertificate': operation(
		'Approve a Certificate for the Connection',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: requestApproveCertificateRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseCertificateDetailsResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/certificates`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.revokeConnectionCertificate': operation(
		'Revoke Connection Certificate',
		'destructive',
		z.strictObject({ connectionId: segment, hash: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/certificates/${encodeURIComponent(a['hash'])}`,
			method: 'DELETE',
		}),
	),
	'connections.connectCard': operation(
		'Create a Connect Card',
		'write',
		z.strictObject({
			connectionId: segment,
			body: requestConnectCardConfigRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseConnectorConnectCardResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/connect-card`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.dismissConnectionWarnings': operation(
		'Dismiss Connection Warnings',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: requestDismissConnectionWarningsRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/dismiss-warnings`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.revokeConnectionFingerprint': operation(
		'Revoke Connection Fingerprint',
		'destructive',
		z.strictObject({ connectionId: segment, hash: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/fingerprints/${encodeURIComponent(a['hash'])}`,
			method: 'DELETE',
		}),
	),
	'connections.connectionMoved': operation(
		'Move a Connection',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: requestMoveConnectionsRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMoveConnectionsResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/move`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.resyncConnection': operation(
		'Re-sync Connection Data (Historical Sync)',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: requestResyncConnectorRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/resync`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.preCreateConnectionSchemaConfig': operation(
		'Set Up a New Connection Schema Config',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: requestStandardConfigCreateRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseStandardConfigResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.modifyConnectionSchemaConfig': operation(
		'Update a Connection Schema Config',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: requestStandardConfigUpdateRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseStandardConfigResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'connections.deleteMultipleColumnsConnectionConfig': operation(
		'Drop Blocked Columns from the Destination.',
		'destructive',
		z.strictObject({ connectionId: segment, body: requestDropColumnsRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas/drop-columns`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.reloadConnectionSchemaConfig': operation(
		'Reload a Connection Schema Config',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: z.strictObject({ exclude_mode: z.string().optional() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseStandardConfigResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas/reload`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.resyncTables': operation(
		'Re-sync Connection Table Data',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: z.record(z.string(), z.array(z.string())),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas/tables/resync`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.modifyConnectionDatabaseSchemaConfig': operation(
		'Update a Connection Database Schema Config',
		'destructive',
		z.strictObject({
			connectionId: segment,
			schemaName: segment,
			body: requestSchemaUpdateRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseStandardConfigResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas/${encodeURIComponent(a['schemaName'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'connections.modifyConnectionTableConfig': operation(
		'Update a Connection Table Config',
		'destructive',
		z.strictObject({
			connectionId: segment,
			schemaName: segment,
			tableName: segment,
			body: requestTableUpdateRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseStandardConfigResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas/${encodeURIComponent(a['schemaName'])}/tables/${encodeURIComponent(a['tableName'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'connections.deleteColumnConnectionConfig': operation(
		'Drop a Blocked Column From the Destination',
		'destructive',
		z.strictObject({
			connectionId: segment,
			schemaName: segment,
			tableName: segment,
			columnName: segment,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas/${encodeURIComponent(a['schemaName'])}/tables/${encodeURIComponent(a['tableName'])}/columns/${encodeURIComponent(a['columnName'])}`,
			method: 'DELETE',
		}),
	),
	'connections.modifyConnectionColumnConfig': operation(
		'Update a Connection Column Config',
		'destructive',
		z.strictObject({
			connectionId: segment,
			schemaName: segment,
			tableName: segment,
			columnName: segment,
			body: requestColumnUpdateRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseStandardConfigResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/schemas/${encodeURIComponent(a['schemaName'])}/tables/${encodeURIComponent(a['tableName'])}/columns/${encodeURIComponent(a['columnName'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'connections.modifyConnectionState': operation(
		'Update a Connection State',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: requestUpdateFunctionOrConnectorSdkState,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: z.looseObject({ state: z.record(z.string(), z.json()) }),
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/state`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'connections.syncConnection': operation(
		'Sync Connection Data',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: z.strictObject({ force: z.boolean().optional() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseConnectorSyncTriggerResponse,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/sync`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connections.runSetupTests': operation(
		'Run Connection Setup Tests',
		'destructive',
		z.strictObject({
			connectionId: segment,
			body: requestRunSetupTestsRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseConnectorResponseV1,
		}),
		(a) => ({
			path: `/v1/connections/${encodeURIComponent(a['connectionId'])}/test`,
			method: 'POST',
			body: a.body,
		}),
	),
	'connectorSdk.deleteConnectorSdkPackage': operation(
		'Delete Connector SDK Package',
		'destructive',
		z.strictObject({ package_id: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/connector-sdk/packages/${encodeURIComponent(a['package_id'])}`,
			method: 'DELETE',
		}),
	),
	'destinations.createDestination': operation(
		'Create a Destination',
		'destructive',
		z.strictObject({ body: requestNewDestinationRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseDestinationExtendedResponse,
		}),
		(a) => ({ path: `/v1/destinations`, method: 'POST', body: a.body }),
	),
	'destinations.deleteDestination': operation(
		'Delete a Destination',
		'destructive',
		z.strictObject({ destinationId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}`,
			method: 'DELETE',
		}),
	),
	'destinations.modifyDestination': operation(
		'Update a Destination',
		'destructive',
		z.strictObject({
			destinationId: segment,
			body: requestUpdateDestinationRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseDestinationExtendedResponse,
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'destinations.approveDestinationCertificate': operation(
		'Approve a Certificate for the Destination',
		'destructive',
		z.strictObject({
			destinationId: segment,
			body: requestApproveCertificateRequestapprovedestinationcertificate,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseCertificateDetailsResponse,
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}/certificates`,
			method: 'POST',
			body: a.body,
		}),
	),
	'destinations.revokeDestinationCertificate': operation(
		'Revoke Destination Certificate',
		'destructive',
		z.strictObject({ destinationId: segment, hash: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}/certificates/${encodeURIComponent(a['hash'])}`,
			method: 'DELETE',
		}),
	),
	'destinations.revokeDestinationFingerprint': operation(
		'Revoke Destination Fingerprint',
		'destructive',
		z.strictObject({ destinationId: segment, hash: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}/fingerprints/${encodeURIComponent(a['hash'])}`,
			method: 'DELETE',
		}),
	),
	'destinations.runDestinationSetupTests': operation(
		'Run Destination Setup Tests',
		'destructive',
		z.strictObject({
			destinationId: segment,
			body: requestRunSetupTestsRequestrundestinationsetuptests,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseDestinationExtendedResponse,
		}),
		(a) => ({
			path: `/v1/destinations/${encodeURIComponent(a['destinationId'])}/test`,
			method: 'POST',
			body: a.body,
		}),
	),
	'externalLogging.addLogService': operation(
		'Create a Group Log Service',
		'destructive',
		z.strictObject({ body: requestAddLogRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseLogExtendedResponse,
		}),
		(a) => ({ path: `/v1/external-logging`, method: 'POST', body: a.body }),
	),
	'externalLogging.addAccountLogService': operation(
		'Create Account Log Service',
		'destructive',
		z.strictObject({ body: requestAddAccountLogRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseLogExtendedResponse,
		}),
		(a) => ({
			path: `/v1/external-logging/account`,
			method: 'POST',
			body: a.body,
		}),
	),
	'externalLogging.deleteAccountLogService': operation(
		'Delete Account Log Service',
		'destructive',
		z.strictObject({}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({ path: `/v1/external-logging/account`, method: 'DELETE' }),
	),
	'externalLogging.updateAccountLogService': operation(
		'Update Account Log Service',
		'destructive',
		z.strictObject({ body: requestUpdateLogRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseLogExtendedResponse,
		}),
		(a) => ({
			path: `/v1/external-logging/account`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'externalLogging.runSetupTestsAccountLogService': operation(
		'Run Account Log Service Setup Tests',
		'destructive',
		z.strictObject({}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseLoggingServiceSetupTestResponse,
		}),
		(a) => ({ path: `/v1/external-logging/account/test`, method: 'POST' }),
	),
	'externalLogging.deleteLogService': operation(
		'Delete a Group Log Service',
		'destructive',
		z.strictObject({ logId }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/external-logging/${encodeURIComponent(a['logId'])}`,
			method: 'DELETE',
		}),
	),
	'externalLogging.updateLogService': operation(
		'Update a Group Log Service',
		'destructive',
		z.strictObject({
			logId,
			body: requestUpdateLogRequestupdatelogservice,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseLogExtendedResponse,
		}),
		(a) => ({
			path: `/v1/external-logging/${encodeURIComponent(a['logId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'externalLogging.runSetupTestsLogService': operation(
		'Run Group Log Service Setup Tests',
		'destructive',
		z.strictObject({ logId }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseLoggingServiceSetupTestResponse,
		}),
		(a) => ({
			path: `/v1/external-logging/${encodeURIComponent(a['logId'])}/test`,
			method: 'POST',
		}),
	),
	'externalSecretsManagers.createEsm': operation(
		'Create an External Secrets Manager',
		'write',
		z.strictObject({ body: requestSecretsManagerCreateRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseSecretsManagerResponse,
		}),
		(a) => ({
			path: `/v1/external-secrets-managers`,
			method: 'POST',
			body: a.body,
		}),
	),
	'externalSecretsManagers.deleteEsm': operation(
		'Delete an External Secrets Manager',
		'destructive',
		z.strictObject({ esmId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/external-secrets-managers/${encodeURIComponent(a['esmId'])}`,
			method: 'DELETE',
		}),
	),
	'externalSecretsManagers.modifyEsm': operation(
		'Update an External Secrets Manager',
		'write',
		z.strictObject({
			esmId: segment,
			body: requestSecretsManagerUpdateRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseSecretsManagerResponse,
		}),
		(a) => ({
			path: `/v1/external-secrets-managers/${encodeURIComponent(a['esmId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'groups.deleteGroup': operation(
		'Delete a Group',
		'destructive',
		z.strictObject({ groupId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/groups/${encodeURIComponent(a['groupId'])}`,
			method: 'DELETE',
		}),
	),
	'groups.modifyGroup': operation(
		'Update a Group',
		'write',
		z.strictObject({
			groupId: segment,
			body: z.strictObject({ name: z.string().optional() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseGroupResponse,
		}),
		(a) => ({
			path: `/v1/groups/${encodeURIComponent(a['groupId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'groups.addUserToGroup': operation(
		'Add a User to a Group',
		'destructive',
		z.strictObject({ groupId: segment, body: requestAddUserToGroupRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/groups/${encodeURIComponent(a['groupId'])}/users`,
			method: 'POST',
			body: a.body,
		}),
	),
	'groups.deleteUserFromGroup': operation(
		'Remove a User from a Group',
		'destructive',
		z.strictObject({ groupId: segment, userId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/groups/${encodeURIComponent(a['groupId'])}/users/${encodeURIComponent(a['userId'])}`,
			method: 'DELETE',
		}),
	),
	'hybridDeploymentAgents.deleteHybridDeploymentAgent': operation(
		'Delete a Hybrid Deployment Agent',
		'destructive',
		z.strictObject({ agentId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/hybrid-deployment-agents/${encodeURIComponent(a['agentId'])}`,
			method: 'DELETE',
		}),
	),
	'privateLinks.createPrivateLink': operation(
		'Create a Private Link',
		'write',
		z.strictObject({ body: requestPrivateLinkCreateRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responsePrivateLinkResponse,
		}),
		(a) => ({ path: `/v1/private-links`, method: 'POST', body: a.body }),
	),
	'privateLinks.deletePrivateLink': operation(
		'Delete a Private Link',
		'destructive',
		z.strictObject({ privateLinkId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/private-links/${encodeURIComponent(a['privateLinkId'])}`,
			method: 'DELETE',
		}),
	),
	'privateLinks.modifyPrivateLink': operation(
		'Update a Private Link',
		'write',
		z.strictObject({
			privateLinkId: segment,
			body: z.record(z.string(), z.json()),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responsePrivateLinkResponse,
		}),
		(a) => ({
			path: `/v1/private-links/${encodeURIComponent(a['privateLinkId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'proxy.deleteProxyAgent': operation(
		'Delete a Proxy Agent',
		'destructive',
		z.strictObject({ agentId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/proxy/${encodeURIComponent(a['agentId'])}`,
			method: 'DELETE',
		}),
	),
	'teams.createTeam': operation(
		'Create a Team',
		'write',
		z.strictObject({ body: requestTeamRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTeamResponse,
		}),
		(a) => ({ path: `/v1/teams`, method: 'POST', body: a.body }),
	),
	'teams.deleteTeam': operation(
		'Delete a Team',
		'destructive',
		z.strictObject({ teamId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}`,
			method: 'DELETE',
		}),
	),
	'teams.modifyTeam': operation(
		'Update a Team',
		'write',
		z.strictObject({ teamId: segment, body: requestUpdateTeamRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTeamResponse,
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'teams.addTeamMembershipInConnection': operation(
		'Add Connection Membership',
		'destructive',
		z.strictObject({
			teamId: segment,
			body: z.strictObject({ id: z.string(), role: z.string() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/connections`,
			method: 'POST',
			body: a.body,
		}),
	),
	'teams.deleteTeamMembershipInConnection': operation(
		'Delete Connection Membership',
		'destructive',
		z.strictObject({ teamId: segment, connectionId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/connections/${encodeURIComponent(a['connectionId'])}`,
			method: 'DELETE',
		}),
	),
	'teams.updateTeamMembershipInConnection': operation(
		'Update Connection Membership',
		'destructive',
		z.strictObject({
			teamId: segment,
			connectionId: segment,
			body: z.strictObject({ role: z.string() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/connections/${encodeURIComponent(a['connectionId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'teams.addTeamMembershipInGroup': operation(
		'Add Group Membership',
		'destructive',
		z.strictObject({
			teamId: segment,
			body: z.strictObject({ id: z.string(), role: z.string() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/groups`,
			method: 'POST',
			body: a.body,
		}),
	),
	'teams.deleteTeamMembershipInGroup': operation(
		'Delete Group Membership',
		'destructive',
		z.strictObject({ teamId: segment, groupId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/groups/${encodeURIComponent(a['groupId'])}`,
			method: 'DELETE',
		}),
	),
	'teams.updateTeamMembershipInGroup': operation(
		'Update Group Membership',
		'destructive',
		z.strictObject({
			teamId: segment,
			groupId: segment,
			body: z.strictObject({ role: z.string() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/groups/${encodeURIComponent(a['groupId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'teams.deleteTeamMembershipInAccount': operation(
		'Delete Team from Account',
		'destructive',
		z.strictObject({ teamId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/role`,
			method: 'DELETE',
		}),
	),
	'teams.addUserToTeam': operation(
		'Add a User to the Team',
		'destructive',
		z.strictObject({ teamId: segment, body: requestTeamMembershipRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTeamMembershipResponse,
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/users`,
			method: 'POST',
			body: a.body,
		}),
	),
	'teams.deleteUserFromTeam': operation(
		'Delete a User from a Team',
		'destructive',
		z.strictObject({ teamId: segment, userId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/users/${encodeURIComponent(a['userId'])}`,
			method: 'DELETE',
		}),
	),
	'teams.updateUserMembership': operation(
		'Update a User Membership',
		'destructive',
		z.strictObject({
			teamId: segment,
			userId: segment,
			body: z.strictObject({ role: z.string() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTeamMembershipResponse,
		}),
		(a) => ({
			path: `/v1/teams/${encodeURIComponent(a['teamId'])}/users/${encodeURIComponent(a['userId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'transformationProjects.createTransformationProject': operation(
		'Create Transformation Project',
		'destructive',
		z.strictObject({ body: requestNewTransformationProjectRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTransformationProjectDetailsResponse,
		}),
		(a) => ({
			path: `/v1/transformation-projects`,
			method: 'POST',
			body: a.body,
		}),
	),
	'transformationProjects.deleteTransformationProject': operation(
		'Delete Transformation Project',
		'destructive',
		z.strictObject({ projectId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/transformation-projects/${encodeURIComponent(a['projectId'])}`,
			method: 'DELETE',
		}),
	),
	'transformationProjects.modifyTransformationProject': operation(
		'Update Transformation Project',
		'destructive',
		z.strictObject({
			projectId: segment,
			body: z.strictObject({
				project_config: z.record(z.string(), z.json()).optional(),
				run_tests: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTransformationProjectDetailsResponse,
		}),
		(a) => ({
			path: `/v1/transformation-projects/${encodeURIComponent(a['projectId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'transformationProjects.testTransformationProject': operation(
		'Test Transformation Project',
		'destructive',
		z.strictObject({ projectId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTransformationProjectDetailsResponse,
		}),
		(a) => ({
			path: `/v1/transformation-projects/${encodeURIComponent(a['projectId'])}/test`,
			method: 'POST',
		}),
	),
	'transformations.createTransformation': operation(
		'Create a Transformation',
		'destructive',
		z.strictObject({ body: requestNewTransformationRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTransformationResponse,
		}),
		(a) => ({ path: `/v1/transformations`, method: 'POST', body: a.body }),
	),
	'transformations.deleteTransformation': operation(
		'Delete a Transformation',
		'destructive',
		z.strictObject({ transformationId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/transformations/${encodeURIComponent(a['transformationId'])}`,
			method: 'DELETE',
		}),
	),
	'transformations.updateTransformation': operation(
		'Update a Transformation',
		'destructive',
		z.strictObject({
			transformationId: segment,
			body: requestUpdateTransformationRequest,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseTransformationResponse,
		}),
		(a) => ({
			path: `/v1/transformations/${encodeURIComponent(a['transformationId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'transformations.cancelTransformation': operation(
		'Cancel Running Transformation',
		'destructive',
		z.strictObject({ transformationId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/transformations/${encodeURIComponent(a['transformationId'])}/cancel`,
			method: 'POST',
		}),
	),
	'transformations.runTransformation': operation(
		'Run Transformation',
		'destructive',
		z.strictObject({
			transformationId: segment,
			body: z.strictObject({ full_refresh: z.boolean().optional() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/transformations/${encodeURIComponent(a['transformationId'])}/run`,
			method: 'POST',
			body: a.body,
		}),
	),
	'transformations.upgradeTransformationPackage': operation(
		'Upgrade Transformation Package',
		'destructive',
		z.strictObject({ transformationId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/transformations/${encodeURIComponent(a['transformationId'])}/upgrade`,
			method: 'POST',
		}),
	),
	'users.createUser': operation(
		'Invite a User',
		'destructive',
		z.strictObject({ body: requestNewUserRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseUserResponse,
		}),
		(a) => ({ path: `/v1/users`, method: 'POST', body: a.body }),
	),
	'users.deleteUser': operation(
		'Delete a User',
		'destructive',
		z.strictObject({ userId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}`,
			method: 'DELETE',
		}),
	),
	'users.modifyUser': operation(
		'Update a User',
		'destructive',
		z.strictObject({ userId: segment, body: requestUpdateUserRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseUserResponse,
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'users.addUserMembershipInConnection': operation(
		'Add a Connection Membership',
		'destructive',
		z.strictObject({
			userId: segment,
			body: z.strictObject({ id: z.string(), role: z.string() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/connections`,
			method: 'POST',
			body: a.body,
		}),
	),
	'users.deleteUserMembershipInConnection': operation(
		'Delete Connection Membership',
		'destructive',
		z.strictObject({ userId: segment, connectionId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/connections/${encodeURIComponent(a['connectionId'])}`,
			method: 'DELETE',
		}),
	),
	'users.updateUserMembershipInConnection': operation(
		'Update Connection Membership',
		'destructive',
		z.strictObject({
			userId: segment,
			connectionId: segment,
			body: z.strictObject({ role: z.string() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/connections/${encodeURIComponent(a['connectionId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'users.addUserMembershipInGroup': operation(
		'Add Group Membership',
		'destructive',
		z.strictObject({
			userId: segment,
			body: z.strictObject({ id: z.string(), role: z.string() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseMembershipResponse,
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/groups`,
			method: 'POST',
			body: a.body,
		}),
	),
	'users.deleteUserMembershipInGroup': operation(
		'Delete Group Membership',
		'destructive',
		z.strictObject({ userId: segment, groupId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/groups/${encodeURIComponent(a['groupId'])}`,
			method: 'DELETE',
		}),
	),
	'users.updateUserMembershipInGroup': operation(
		'Update Group Membership',
		'destructive',
		z.strictObject({
			userId: segment,
			groupId: segment,
			body: z.strictObject({ role: z.string() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/groups/${encodeURIComponent(a['groupId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'users.deleteUserMembershipInAccount': operation(
		'Delete Account Role',
		'destructive',
		z.strictObject({ userId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/users/${encodeURIComponent(a['userId'])}/role`,
			method: 'DELETE',
		}),
	),
	'webhooks.createAccountWebhook': operation(
		'Create an Account Webhook',
		'destructive',
		z.strictObject({ body: requestWebhookRequest }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseWebhookResponse,
		}),
		(a) => ({ path: `/v1/webhooks/account`, method: 'POST', body: a.body }),
	),
	'webhooks.createGroupWebhook': operation(
		'Create a Group Webhook',
		'destructive',
		z.strictObject({
			groupId: segment,
			body: requestWebhookRequestcreategroupwebhook,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseWebhookResponse,
		}),
		(a) => ({
			path: `/v1/webhooks/group/${encodeURIComponent(a['groupId'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'webhooks.deleteWebhook': operation(
		'Delete a Webhook',
		'destructive',
		z.strictObject({ webhookId: segment }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string(),
		}),
		(a) => ({
			path: `/v1/webhooks/${encodeURIComponent(a['webhookId'])}`,
			method: 'DELETE',
		}),
	),
	'webhooks.modifyWebhook': operation(
		'Update a Webhook',
		'destructive',
		z.strictObject({
			webhookId: segment,
			body: requestWebhookRequestmodifywebhook,
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseWebhookResponse,
		}),
		(a) => ({
			path: `/v1/webhooks/${encodeURIComponent(a['webhookId'])}`,
			method: 'PATCH',
			body: a.body,
		}),
	),
	'webhooks.testWebhook': operation(
		'Test a Webhook',
		'destructive',
		z.strictObject({
			webhookId: segment,
			body: z.strictObject({ event: z.string() }),
		}),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseWebhookTestResponse,
		}),
		(a) => ({
			path: `/v1/webhooks/${encodeURIComponent(a['webhookId'])}/test`,
			method: 'POST',
			body: a.body,
		}),
	),
	'groups.createGroup': operation(
		'Create a Group',
		'write',
		z.strictObject({ body: z.strictObject({ name: z.string().optional() }) }),
		z.looseObject({
			code: z.enum([
				'Success',
				'Created',
				'Accepted',
				'SuccessWithWarnings',
				'SuccessWithWarning',
			]),
			message: z.string().nullish(),
			data: responseGroupResponse,
		}),
		(a) => ({ path: `/v1/groups`, method: 'POST', body: a.body }),
	),
};
export const fivetranEndpoints = {
	groups: {
		listAllGroups: operations['groups.listAllGroups'].endpoint,
		groupDetails: operations['groups.groupDetails'].endpoint,
		listAllConnectionsInGroup:
			operations['groups.listAllConnectionsInGroup'].endpoint,
		groupSshPublicKey: operations['groups.groupSshPublicKey'].endpoint,
		groupServiceAccount: operations['groups.groupServiceAccount'].endpoint,
		listAllUsersInGroup: operations['groups.listAllUsersInGroup'].endpoint,
		deleteGroup: operations['groups.deleteGroup'].endpoint,
		modifyGroup: operations['groups.modifyGroup'].endpoint,
		addUserToGroup: operations['groups.addUserToGroup'].endpoint,
		deleteUserFromGroup: operations['groups.deleteUserFromGroup'].endpoint,
		createGroup: operations['groups.createGroup'].endpoint,
	},
	account: { getAccountInfo: operations['account.getAccountInfo'].endpoint },
	connections: {
		listConnections: operations['connections.listConnections'].endpoint,
		connectionDetails: operations['connections.connectionDetails'].endpoint,
		getConnectionCertificatesList:
			operations['connections.getConnectionCertificatesList'].endpoint,
		getConnectionCertificateDetails:
			operations['connections.getConnectionCertificateDetails'].endpoint,
		connectionErrors: operations['connections.connectionErrors'].endpoint,
		getConnectionFingerprintsList:
			operations['connections.getConnectionFingerprintsList'].endpoint,
		getConnectionFingerprintDetails:
			operations['connections.getConnectionFingerprintDetails'].endpoint,
		connectionMovedJobStatus:
			operations['connections.connectionMovedJobStatus'].endpoint,
		connectionSchemaConfig:
			operations['connections.connectionSchemaConfig'].endpoint,
		connectionColumnConfig:
			operations['connections.connectionColumnConfig'].endpoint,
		connectionState: operations['connections.connectionState'].endpoint,
		connectionSyncHistory:
			operations['connections.connectionSyncHistory'].endpoint,
		connectionWarnings: operations['connections.connectionWarnings'].endpoint,
		createConnection: operations['connections.createConnection'].endpoint,
		deleteConnection: operations['connections.deleteConnection'].endpoint,
		modifyConnection: operations['connections.modifyConnection'].endpoint,
		approveConnectionCertificate:
			operations['connections.approveConnectionCertificate'].endpoint,
		revokeConnectionCertificate:
			operations['connections.revokeConnectionCertificate'].endpoint,
		connectCard: operations['connections.connectCard'].endpoint,
		dismissConnectionWarnings:
			operations['connections.dismissConnectionWarnings'].endpoint,
		revokeConnectionFingerprint:
			operations['connections.revokeConnectionFingerprint'].endpoint,
		connectionMoved: operations['connections.connectionMoved'].endpoint,
		resyncConnection: operations['connections.resyncConnection'].endpoint,
		preCreateConnectionSchemaConfig:
			operations['connections.preCreateConnectionSchemaConfig'].endpoint,
		modifyConnectionSchemaConfig:
			operations['connections.modifyConnectionSchemaConfig'].endpoint,
		deleteMultipleColumnsConnectionConfig:
			operations['connections.deleteMultipleColumnsConnectionConfig'].endpoint,
		reloadConnectionSchemaConfig:
			operations['connections.reloadConnectionSchemaConfig'].endpoint,
		resyncTables: operations['connections.resyncTables'].endpoint,
		modifyConnectionDatabaseSchemaConfig:
			operations['connections.modifyConnectionDatabaseSchemaConfig'].endpoint,
		modifyConnectionTableConfig:
			operations['connections.modifyConnectionTableConfig'].endpoint,
		deleteColumnConnectionConfig:
			operations['connections.deleteColumnConnectionConfig'].endpoint,
		modifyConnectionColumnConfig:
			operations['connections.modifyConnectionColumnConfig'].endpoint,
		modifyConnectionState:
			operations['connections.modifyConnectionState'].endpoint,
		syncConnection: operations['connections.syncConnection'].endpoint,
		runSetupTests: operations['connections.runSetupTests'].endpoint,
	},
	connectorSdk: {
		listConnectorSdkPackages:
			operations['connectorSdk.listConnectorSdkPackages'].endpoint,
		getConnectorSdkPackage:
			operations['connectorSdk.getConnectorSdkPackage'].endpoint,
		deleteConnectorSdkPackage:
			operations['connectorSdk.deleteConnectorSdkPackage'].endpoint,
	},
	destinations: {
		listDestinations: operations['destinations.listDestinations'].endpoint,
		destinationDetails: operations['destinations.destinationDetails'].endpoint,
		getDestinationCertificatesList:
			operations['destinations.getDestinationCertificatesList'].endpoint,
		getDestinationCertificateDetails:
			operations['destinations.getDestinationCertificateDetails'].endpoint,
		getDestinationFingerprintsList:
			operations['destinations.getDestinationFingerprintsList'].endpoint,
		getDestinationFingerprintDetails:
			operations['destinations.getDestinationFingerprintDetails'].endpoint,
		createDestination: operations['destinations.createDestination'].endpoint,
		deleteDestination: operations['destinations.deleteDestination'].endpoint,
		modifyDestination: operations['destinations.modifyDestination'].endpoint,
		approveDestinationCertificate:
			operations['destinations.approveDestinationCertificate'].endpoint,
		revokeDestinationCertificate:
			operations['destinations.revokeDestinationCertificate'].endpoint,
		revokeDestinationFingerprint:
			operations['destinations.revokeDestinationFingerprint'].endpoint,
		runDestinationSetupTests:
			operations['destinations.runDestinationSetupTests'].endpoint,
	},
	externalLogging: {
		listLogServices: operations['externalLogging.listLogServices'].endpoint,
		getAccountLogServiceDetails:
			operations['externalLogging.getAccountLogServiceDetails'].endpoint,
		getLogServiceDetails:
			operations['externalLogging.getLogServiceDetails'].endpoint,
		addLogService: operations['externalLogging.addLogService'].endpoint,
		addAccountLogService:
			operations['externalLogging.addAccountLogService'].endpoint,
		deleteAccountLogService:
			operations['externalLogging.deleteAccountLogService'].endpoint,
		updateAccountLogService:
			operations['externalLogging.updateAccountLogService'].endpoint,
		runSetupTestsAccountLogService:
			operations['externalLogging.runSetupTestsAccountLogService'].endpoint,
		deleteLogService: operations['externalLogging.deleteLogService'].endpoint,
		updateLogService: operations['externalLogging.updateLogService'].endpoint,
		runSetupTestsLogService:
			operations['externalLogging.runSetupTestsLogService'].endpoint,
	},
	externalSecretsManagers: {
		listEsms: operations['externalSecretsManagers.listEsms'].endpoint,
		getEsmDetails: operations['externalSecretsManagers.getEsmDetails'].endpoint,
		getEsmEntities:
			operations['externalSecretsManagers.getEsmEntities'].endpoint,
		createEsm: operations['externalSecretsManagers.createEsm'].endpoint,
		deleteEsm: operations['externalSecretsManagers.deleteEsm'].endpoint,
		modifyEsm: operations['externalSecretsManagers.modifyEsm'].endpoint,
	},
	externalSecretsManagersEntities: {
		listEsmEntities:
			operations['externalSecretsManagersEntities.listEsmEntities'].endpoint,
	},
	hybridDeploymentAgents: {
		getHybridDeploymentAgentList:
			operations['hybridDeploymentAgents.getHybridDeploymentAgentList']
				.endpoint,
		getHybridDeploymentAgent:
			operations['hybridDeploymentAgents.getHybridDeploymentAgent'].endpoint,
		deleteHybridDeploymentAgent:
			operations['hybridDeploymentAgents.deleteHybridDeploymentAgent'].endpoint,
	},
	metadata: {
		metadataLogServices: operations['metadata.metadataLogServices'].endpoint,
		metadataLogServiceConfig:
			operations['metadata.metadataLogServiceConfig'].endpoint,
		metadataConnectors: operations['metadata.metadataConnectors'].endpoint,
		metadataConnectorConfig:
			operations['metadata.metadataConnectorConfig'].endpoint,
	},
	privateLinks: {
		getPrivateLinks: operations['privateLinks.getPrivateLinks'].endpoint,
		getPrivateLinkDetails:
			operations['privateLinks.getPrivateLinkDetails'].endpoint,
		createPrivateLink: operations['privateLinks.createPrivateLink'].endpoint,
		deletePrivateLink: operations['privateLinks.deletePrivateLink'].endpoint,
		modifyPrivateLink: operations['privateLinks.modifyPrivateLink'].endpoint,
	},
	proxy: {
		getProxyAgent: operations['proxy.getProxyAgent'].endpoint,
		getProxyAgentDetails: operations['proxy.getProxyAgentDetails'].endpoint,
		getProxyAgentConnections:
			operations['proxy.getProxyAgentConnections'].endpoint,
		deleteProxyAgent: operations['proxy.deleteProxyAgent'].endpoint,
	},
	roles: { listAllRoles: operations['roles.listAllRoles'].endpoint },
	teams: {
		listAllTeams: operations['teams.listAllTeams'].endpoint,
		teamDetails: operations['teams.teamDetails'].endpoint,
		getTeamMembershipsInConnections:
			operations['teams.getTeamMembershipsInConnections'].endpoint,
		getTeamMembershipInConnection:
			operations['teams.getTeamMembershipInConnection'].endpoint,
		getTeamMembershipsInGroups:
			operations['teams.getTeamMembershipsInGroups'].endpoint,
		getTeamMembershipInGroup:
			operations['teams.getTeamMembershipInGroup'].endpoint,
		listUsersInTeam: operations['teams.listUsersInTeam'].endpoint,
		getUserInTeam: operations['teams.getUserInTeam'].endpoint,
		createTeam: operations['teams.createTeam'].endpoint,
		deleteTeam: operations['teams.deleteTeam'].endpoint,
		modifyTeam: operations['teams.modifyTeam'].endpoint,
		addTeamMembershipInConnection:
			operations['teams.addTeamMembershipInConnection'].endpoint,
		deleteTeamMembershipInConnection:
			operations['teams.deleteTeamMembershipInConnection'].endpoint,
		updateTeamMembershipInConnection:
			operations['teams.updateTeamMembershipInConnection'].endpoint,
		addTeamMembershipInGroup:
			operations['teams.addTeamMembershipInGroup'].endpoint,
		deleteTeamMembershipInGroup:
			operations['teams.deleteTeamMembershipInGroup'].endpoint,
		updateTeamMembershipInGroup:
			operations['teams.updateTeamMembershipInGroup'].endpoint,
		deleteTeamMembershipInAccount:
			operations['teams.deleteTeamMembershipInAccount'].endpoint,
		addUserToTeam: operations['teams.addUserToTeam'].endpoint,
		deleteUserFromTeam: operations['teams.deleteUserFromTeam'].endpoint,
		updateUserMembership: operations['teams.updateUserMembership'].endpoint,
	},
	transformationProjects: {
		listAllTransformationProjects:
			operations['transformationProjects.listAllTransformationProjects']
				.endpoint,
		transformationProjectDetails:
			operations['transformationProjects.transformationProjectDetails']
				.endpoint,
		createTransformationProject:
			operations['transformationProjects.createTransformationProject'].endpoint,
		deleteTransformationProject:
			operations['transformationProjects.deleteTransformationProject'].endpoint,
		modifyTransformationProject:
			operations['transformationProjects.modifyTransformationProject'].endpoint,
		testTransformationProject:
			operations['transformationProjects.testTransformationProject'].endpoint,
	},
	transformations: {
		transformationsList:
			operations['transformations.transformationsList'].endpoint,
		transformationPackageMetadataList:
			operations['transformations.transformationPackageMetadataList'].endpoint,
		transformationPackageMetadataDetails:
			operations['transformations.transformationPackageMetadataDetails']
				.endpoint,
		transformationDetails:
			operations['transformations.transformationDetails'].endpoint,
		createTransformation:
			operations['transformations.createTransformation'].endpoint,
		deleteTransformation:
			operations['transformations.deleteTransformation'].endpoint,
		updateTransformation:
			operations['transformations.updateTransformation'].endpoint,
		cancelTransformation:
			operations['transformations.cancelTransformation'].endpoint,
		runTransformation: operations['transformations.runTransformation'].endpoint,
		upgradeTransformationPackage:
			operations['transformations.upgradeTransformationPackage'].endpoint,
	},
	users: {
		listAllUsers: operations['users.listAllUsers'].endpoint,
		userDetails: operations['users.userDetails'].endpoint,
		getUserMembershipsInConnections:
			operations['users.getUserMembershipsInConnections'].endpoint,
		getUserMembershipInConnections:
			operations['users.getUserMembershipInConnections'].endpoint,
		getUserMembershipsInGroups:
			operations['users.getUserMembershipsInGroups'].endpoint,
		getUserMembershipInGroup:
			operations['users.getUserMembershipInGroup'].endpoint,
		createUser: operations['users.createUser'].endpoint,
		deleteUser: operations['users.deleteUser'].endpoint,
		modifyUser: operations['users.modifyUser'].endpoint,
		addUserMembershipInConnection:
			operations['users.addUserMembershipInConnection'].endpoint,
		deleteUserMembershipInConnection:
			operations['users.deleteUserMembershipInConnection'].endpoint,
		updateUserMembershipInConnection:
			operations['users.updateUserMembershipInConnection'].endpoint,
		addUserMembershipInGroup:
			operations['users.addUserMembershipInGroup'].endpoint,
		deleteUserMembershipInGroup:
			operations['users.deleteUserMembershipInGroup'].endpoint,
		updateUserMembershipInGroup:
			operations['users.updateUserMembershipInGroup'].endpoint,
		deleteUserMembershipInAccount:
			operations['users.deleteUserMembershipInAccount'].endpoint,
	},
	webhooks: {
		listAllWebhooks: operations['webhooks.listAllWebhooks'].endpoint,
		webhookDetails: operations['webhooks.webhookDetails'].endpoint,
		createAccountWebhook: operations['webhooks.createAccountWebhook'].endpoint,
		createGroupWebhook: operations['webhooks.createGroupWebhook'].endpoint,
		deleteWebhook: operations['webhooks.deleteWebhook'].endpoint,
		modifyWebhook: operations['webhooks.modifyWebhook'].endpoint,
		testWebhook: operations['webhooks.testWebhook'].endpoint,
	},
	certificates: {
		approveCertificate: operations['certificates.approveCertificate'].endpoint,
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
export const fivetranEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const fivetranEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const fivetranEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const fivetranEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
