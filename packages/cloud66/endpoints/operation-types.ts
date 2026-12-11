// Generated from Cloud66's OpenAPI spec (https://developers.cloud66.com/,
// fetched 2026-12-11); cloud66-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type Cloud66JsonValue =
	| null
	| boolean
	| number
	| string
	| Cloud66JsonValue[]
	| { [key: string]: Cloud66JsonValue | undefined };

export const CLOUD66_OPERATION_IDS = [
	'account.get',
	'account.list',
	'account.verify',
	'backups.create',
	'backups.get',
	'backups.list',
	'certificates.list',
	'clouds.get',
	'clouds.list',
	'clusters.get',
	'clusters.list',
	'deployments.cancel',
	'deployments.get',
	'deployments.list',
	'deployments.start',
	'jobs.list',
	'serverGroups.list',
	'servers.get',
	'servers.list',
	'servers.reboot',
	'services.list',
	'stackActions.get',
	'stackActions.list',
	'stacks.get',
	'stacks.list',
	'stacks.reboot',
	'tags.deleteAll',
	'tags.list',
	'tags.replace',
	'tags.update',
	'variants.delete',
	'variants.list',
] as const;

export type Cloud66OperationId = (typeof CLOUD66_OPERATION_IDS)[number];

export type Cloud66OperationInputs = {
	'account.get': {
		/** The account ID */
		id: number;
		/** Include unmanaged servers in the response (only available for your primary account) */
		include_servers?: boolean;
	};
	'account.list': {
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'account.verify': Record<string, never>;
	'backups.create': {
		/** The stack UID */
		stack_id: string;
		/** Comma separated list of Database types which need backup tasks (valid options: all, mysql, postgresql, redis, mongodb) */
		db_type?: string;
		/** Frequency of backup task in cron schedule format */
		frequency?: string;
		/** Number of previous backups to keep */
		keep_count?: number;
		/** Compress your backups with gzip */
		gzip?: boolean;
		/** Tables that must be excluded from the backup */
		excluded_tables?: string;
		/** Run backup task on replica server if available */
		run_on_replica_server?: boolean;
		/** Create a logical database backup. */
		logical_backup?: boolean;
	};
	'backups.get': {
		/** The stack UID */
		stack_id: string;
		/** Backup ID */
		id: number;
	};
	'backups.list': {
		/** The stack UID */
		id: string;
		/** Backup group ID */
		group?: number;
		/** Backup database type (valid options are: mysql, postgresql, redis, mongodb) */
		db_type?: 'mysql' | 'postgresql' | 'redis' | 'mongodb';
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'certificates.list': {
		/** Unique identifier of the stack */
		stack_id: string;
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'clouds.get': {
		/** The cloud ID (name) */
		cloud_id: string;
	};
	'clouds.list': Record<string, never>;
	'clusters.get': {
		/** Cluster UID */
		id: string;
		/** Whether to show log in the response */
		show_log?: string;
	};
	'clusters.list': {
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'deployments.cancel': {
		/** The stack UID */
		stack_id: string;
		/** The deployment ID */
		deployment_id: number;
	};
	'deployments.get': {
		/** The stack UID */
		stack_id: string;
		/** The deployment ID */
		deployment_id: number;
	};
	'deployments.list': {
		/** The stack UID */
		stack_id: string;
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'deployments.start': {
		/** The stack UID */
		stack_id: string;
		/** Git reference (branch, tag or hash). Non-docker only. */
		git_ref?: string;
		/** Docker services or service and image combinations. */
		services?: Array<string>;
		/** Deploy using a deployment profile */
		deployment_profile?: string;
		/** Adds a value to the metadata field of the Stack Action (to allow you to match actions against your own identifiers). Max 255 chars. */
		user_reference?: string;
		deploy_strategy?: string;
		rollout_strategy?: 'blue_green' | 'canary';
		canary_percentage?: number;
	};
	'jobs.list': {
		/** The stack UID */
		stack_id: string;
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'serverGroups.list': {
		/** The stack UID */
		stack_id: string;
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'servers.get': {
		/** The stack UID */
		stack_id: string;
		/** The server UID */
		server_id: string;
	};
	'servers.list': {
		/** The stack UID */
		stack_id: string;
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'servers.reboot': {
		/** The stack UID */
		stack_id: string;
		/** The server UID */
		server_id: string;
	};
	'services.list': {
		/** The stack UID */
		stack_id: string;
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'stackActions.get': {
		/** Unique identifier of the stack */
		stack_id: string;
		/** Identifier of the asynchronous action */
		id: number;
	};
	'stackActions.list': {
		/** Unique identifier of the stack */
		id: string;
		/** Returns actions where the metadata matches the query (up to 255 chars) */
		user_reference?: string;
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'stacks.get': {
		/** Unique identifier of the stack */
		id: string;
	};
	'stacks.list': {
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'stacks.reboot': {
		/** Unique identifier of the stack */
		stack_id: string;
		/** parallel or serial */
		strategy: 'parallel' | 'serial';
		/** all or web/db/redis etc (default is web) */
		group?: string;
	};
	'tags.deleteAll': {
		/** Type of the entity */
		entity_type: 'server' | 'loadbalancer';
		/** ID of the entity */
		entity_id: string;
	};
	'tags.list': {
		/** Type of the entity */
		entity_type: 'server' | 'loadbalancer';
		/** ID of the entity */
		entity_id: string;
		/** Page number starting at 1 */
		page?: number;
		/** Number of results per page */
		per_page?: number;
	};
	'tags.replace': {
		/** Type of the entity */
		entity_type: 'server' | 'loadbalancer';
		/** ID of the entity */
		entity_id: string;
		/** Array of tag values to be POSTed */
		tags: Array<string>;
	};
	'tags.update': {
		/** Type of the entity */
		entity_type: 'server' | 'loadbalancer';
		/** ID of the entity */
		entity_id: string;
		/** An array of operation objects with "op" (add or delete) and "tags" array */
		operations: Array<{
			op: 'add' | 'delete';
			tags: Array<string>;
		}>;
	};
	'variants.delete': {
		/** Stack UID */
		stack_id: string;
		/** Preview variant UID to delete */
		id: string;
	};
	'variants.list': {
		/** Stack UID */
		stack_id: string;
	};
};

type DocumentedOutputs = {
	'account.get': {
		response?: {
			id?: number | null;
			owner?: string | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
			stack_count?: number | null;
			used_clouds?: Array<string> | null;
			current_account?: boolean | null;
			friendly_name?: string | null;
			unmanaged_servers?: Array<{
				id?: string | null;
				name?: string | null;
				vendor?: string | null;
			}> | null;
			server_registration_script?: string | null;
			configstore_namespace?: string | null;
		} | null;
	};
	'account.list': {
		response?: Array<{
			id?: number | null;
			owner?: string | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
			stack_count?: number | null;
			used_clouds?: Array<string> | null;
			current_account?: boolean | null;
			friendly_name?: string | null;
			unmanaged_servers?: Cloud66JsonValue | null;
			server_registration_script?: string | null;
			configstore_namespace?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'account.verify': {
		ok?: boolean | null;
		message?: string | null;
		user_id?: number | null;
		account_id?: number | null;
		user_name?: string | null;
		account_name?: string | null;
	};
	'backups.create': {
		response?: {
			ok?: boolean | null;
			message?: string | null;
		} | null;
	};
	'backups.get': {
		response?: {
			id?: number | null;
			server_uid?: string | null;
			db_type?: string | null;
			database_name?: string | null;
			file_base?: string | null;
			backup_date_iso?: string | null;
			backup_status?: number | null;
			backup_result?: string | null;
			restore_status?: number | null;
			restore_result?: Cloud66JsonValue | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
			verify_status?: number | null;
			verify_result?: Cloud66JsonValue | null;
			storage_path?: string | null;
			skip_tables?: string | null;
			backup_size?: number | null;
		} | null;
	};
	'backups.list': {
		response?: Array<{
			id?: number | null;
			server_uid?: string | null;
			db_type?: string | null;
			database_name?: string | null;
			file_base?: string | null;
			backup_date_iso?: string | null;
			backup_status?: number | null;
			backup_result?: string | null;
			restore_status?: number | null;
			restore_result?: Cloud66JsonValue | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
			verify_status?: number | null;
			verify_result?: Cloud66JsonValue | null;
			storage_path?: string | null;
			skip_tables?: string | null;
			backup_size?: number | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'certificates.list': {
		response?: Array<{
			uuid?: string | null;
			name?: string | null;
			server_group_id?: Cloud66JsonValue | null;
			server_names?: string | null;
			sha256_fingerprint?: string | null;
			ca_name?: string | null;
			type?: string | null;
			wildcard?: boolean | null;
			dns_provider_uuid?: Cloud66JsonValue | null;
			ssl_termination?: boolean | null;
			has_intermediate_cert?: boolean | null;
			status?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			expires_at?: string | null;
			certificate?: Cloud66JsonValue | null;
			intermediate_certificate?: Cloud66JsonValue | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'clouds.get': {
		response?: {
			name?: string | null;
			display_name?: string | null;
			regions?: Array<{
				id?: string | null;
				name?: string | null;
				old_id?: string | null;
			}> | null;
			server_sizes?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
		} | null;
	};
	'clouds.list': {
		response?: Array<{
			name?: string | null;
			display_name?: string | null;
			regions?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			server_sizes?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
		}> | null;
	};
	'clusters.get': {
		response?: {
			id?: number | null;
			uid?: string | null;
			name?: string | null;
			environment?: string | null;
			cloud?: string | null;
			region?: string | null;
			status?: number | null;
			health?: number | null;
			kubernetes_version?: string | null;
			node_count?: number | null;
			nodes?: Array<{
				name?: string | null;
				status?: string | null;
				instance_type?: string | null;
				capacity?: {
					cpu?: string | null;
					memory?: string | null;
					pods?: string | null;
				} | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
		} | null;
	};
	'clusters.list': {
		response?: Array<{
			id?: number | null;
			uid?: string | null;
			name?: string | null;
			environment?: string | null;
			cloud?: string | null;
			status?: number | null;
			health?: number | null;
			kubernetes_version?: string | null;
			node_count?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'deployments.cancel': {
		response?: {
			ok?: boolean | null;
			message?: string | null;
		} | null;
	};
	'deployments.get': {
		response?: {
			id?: number | null;
			triggered_via?: {
				code?: number | null;
				meaning?: string | null;
			} | null;
			started_at?: string | null;
			finished_at?: string | null;
			outcome?: {
				code?: number | null;
				meaning?: string | null;
			} | null;
			git_hash?: string | null;
			deploy_session?: string | null;
			deploy_type?: {
				code?: number | null;
				meaning?: string | null;
			} | null;
			is_head?: boolean | null;
			is_live?: boolean | null;
			reverted?: Cloud66JsonValue | null;
			reverted_by?: Cloud66JsonValue | null;
			reverted_at?: Cloud66JsonValue | null;
			is_deploying?: boolean | null;
			commit_url?: string | null;
		} | null;
	};
	'deployments.list': {
		response?: Array<{
			id?: number | null;
			triggered_via?: {
				code?: number | null;
				meaning?: string | null;
			} | null;
			started_at?: string | null;
			finished_at?: string | null;
			outcome?: {
				code?: number | null;
				meaning?: string | null;
			} | null;
			git_hash?: string | null;
			deploy_session?: string | null;
			deploy_type?: {
				code?: number | null;
				meaning?: string | null;
			} | null;
			is_head?: boolean | null;
			is_live?: boolean | null;
			reverted?: Cloud66JsonValue | null;
			reverted_by?: Cloud66JsonValue | null;
			reverted_at?: Cloud66JsonValue | null;
			is_deploying?: boolean | null;
			commit_url?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'deployments.start': {
		response?: {
			id?: number | null;
			message?: string | null;
			queued?: boolean | null;
		} | null;
	};
	'jobs.list': {
		response?: Array<{
			id?: number | null;
			name?: string | null;
			run_on?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'serverGroups.list': {
		response?: Array<{
			id?: number | null;
			name?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'servers.get': {
		response?: {
			uid?: string | null;
			vendor_uid?: string | null;
			name?: string | null;
			distro?: string | null;
			distro_version?: string | null;
			dns_record?: string | null;
			user_name?: string | null;
			server_type?: string | null;
			server_roles?: Array<string> | null;
			server_group_id?: number | null;
			stack_uid?: string | null;
			has_agent?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			region?: string | null;
			availability_zone?: string | null;
			health_state?: number | null;
		} | null;
	};
	'servers.list': {
		response?: Array<{
			uid?: string | null;
			vendor_uid?: string | null;
			name?: string | null;
			distro?: string | null;
			distro_version?: string | null;
			dns_record?: string | null;
			user_name?: string | null;
			server_type?: string | null;
			server_roles?: Array<string> | null;
			server_group_id?: number | null;
			stack_uid?: string | null;
			has_agent?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			region?: string | null;
			availability_zone?: string | null;
			health_state?: number | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'servers.reboot': {
		response?: {
			ok?: boolean | null;
			message?: string | null;
		} | null;
	};
	'services.list': {
		response?: Array<{
			name?: string | null;
			service_name?: string | null;
			image?: string | null;
			build_command?: Cloud66JsonValue | null;
			build_root?: Cloud66JsonValue | null;
			git_url?: string | null;
			git_branch?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'stackActions.get': {
		response?: {
			id?: number | null;
			user?: string | null;
			resource_type?: string | null;
			action?: string | null;
			resource_id?: string | null;
			started_via?: string | null;
			started_at?: string | null;
			finished_at?: string | null;
			finished_success?: boolean | null;
			finished_message?: string | null;
			metadata?: {
				user_reference?: string | null;
			} | null;
		} | null;
	};
	'stackActions.list': {
		response?: Array<{
			id?: number | null;
			user?: string | null;
			resource_type?: string | null;
			action?: string | null;
			resource_id?: string | null;
			started_via?: string | null;
			started_at?: string | null;
			finished_at?: string | null;
			finished_success?: boolean | null;
			finished_message?: string | null;
			metadata?: {
				user_reference?: string | null;
			} | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'stacks.get': {
		response?: {
			uid?: string | null;
			name?: string | null;
			git?: string | null;
			git_branch?: string | null;
			environment?: string | null;
			cloud?: string | null;
			fqdn?: string | null;
			language?: string | null;
			framework?: string | null;
			status?: number | null;
			health?: number | null;
			last_activity?: string | null;
			last_activity_iso?: string | null;
			maintenance_mode?: boolean | null;
			has_loadbalancer?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			deploy_directory?: string | null;
			cloud_status?: string | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
		} | null;
	};
	'stacks.list': {
		response?: Array<{
			uid?: string | null;
			name?: string | null;
			git?: string | null;
			git_branch?: string | null;
			environment?: string | null;
			cloud?: string | null;
			fqdn?: string | null;
			language?: string | null;
			framework?: string | null;
			status?: number | null;
			health?: number | null;
			last_activity?: string | null;
			last_activity_iso?: string | null;
			maintenance_mode?: boolean | null;
			has_loadbalancer?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			deploy_directory?: string | null;
			cloud_status?: string | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'stacks.reboot': {
		response?: {
			id?: number | null;
			user?: string | null;
			resource_type?: string | null;
			action?: string | null;
			resource_id?: string | null;
			started_via?: string | null;
			started_at?: string | null;
			finished_at?: Cloud66JsonValue | null;
			finished_success?: Cloud66JsonValue | null;
			finished_message?: Cloud66JsonValue | null;
		} | null;
	};
	'tags.deleteAll': {
		response?: Array<{
			entity_type?: string | null;
			entity_id?: string | null;
			tags?: Array<Cloud66JsonValue> | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'tags.list': {
		response?: Array<{
			entity_type?: string | null;
			entity_id?: string | null;
			tags?: Array<{
				value?: string | null;
				reserved?: boolean | null;
			}> | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'tags.replace': {
		response?: Array<{
			entity_type?: string | null;
			entity_id?: string | null;
			tags?: Array<{
				value?: string | null;
				reserved?: boolean | null;
			}> | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'tags.update': {
		response?: Array<{
			entity_type?: string | null;
			entity_id?: string | null;
			tags?: Array<{
				value?: string | null;
				reserved?: boolean | null;
			}> | null;
			created_at_iso?: string | null;
			updated_at_iso?: string | null;
		}> | null;
		count?: number | null;
		pagination?: {
			previous?: number | null;
			next?: number | null;
			current?: number | null;
			per_page?: number | null;
			count?: number | null;
			pages?: number | null;
		} | null;
	};
	'variants.delete': {
		response?: {
			ok?: boolean | null;
			message?: string | null;
		} | null;
	};
	'variants.list': {
		response?: Array<{
			id?: number | null;
			uid?: string | null;
			variant_type?: string | null;
			git_hash?: string | null;
			created_at?: string | null;
			percentage?: number | null;
		}> | null;
	};
};

export type Cloud66Acknowledgement = {
	ok: true;
	status: number;
	response?: Cloud66JsonValue;
};

export type Cloud66OperationOutputs = {
	[Id in Cloud66OperationId]: DocumentedOutputs[Id] extends { success: true }
		? DocumentedOutputs[Id]
		: DocumentedOutputs[Id] | Cloud66Acknowledgement;
};
