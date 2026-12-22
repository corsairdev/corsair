// https://github.com/coollabsio/coolify/blob/v4.x/openapi.json
import { z } from 'zod';

const segment = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

const pathId = z.union([segment, z.number().int()]);
// A missing collection indicates an unexpected response. An empty collection is valid.
function hasCollection(value: unknown, key: string) {
	return Boolean(
		value &&
			typeof value === 'object' &&
			Array.isArray(Reflect.get(value, key)),
	);
}
function hasResult(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}
export const coolifyEndpointInputSchemas = {
	'applications.listPreviews': z.strictObject({
		uuid: pathId,
	}),
	'applications.createPreview': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			pull_request_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			pull_request_html_url: z.string().nullish(),
			git_type: z.enum(['github', 'gitlab', 'gitea', 'bitbucket']).nullish(),
			commit: z.string().nullish(),
			docker_tag: z.string().nullish(),
			force: z.boolean().optional(),
			instant_deploy: z.boolean().optional(),
		}),
	}),
	'applications.getPreview': z.strictObject({
		uuid: pathId,
		pull_request_id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'applications.deletePreview': z.strictObject({
		uuid: pathId,
		pull_request_id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'applications.list': z.strictObject({
		tag: z.string().optional(),
	}),
	'applications.createPublic': z.strictObject({
		body: z.strictObject({
			project_uuid: z.union([z.string(), z.number().int()]),
			server_uuid: z.union([z.string(), z.number().int()]),
			environment_name: z.string().optional(),
			environment_uuid: z.union([z.string(), z.number().int()]).optional(),
			git_repository: z.string(),
			git_branch: z.string(),
			git_https_username: z.string().nullish(),
			git_https_password: z.string().nullish(),
			build_pack: z.enum([
				'nixpacks',
				'railpack',
				'static',
				'dockerfile',
				'dockercompose',
			]),
			ports_exposes: z.string().optional(),
			destination_uuid: z.union([z.string(), z.number().int()]).optional(),
			name: z.string().optional(),
			description: z.string().optional(),
			domains: z.string().optional(),
			noindex_domains: z.array(z.string()).optional(),
			git_commit_sha: z.string().optional(),
			docker_registry_image_name: z.string().optional(),
			docker_registry_image_tag: z.string().optional(),
			is_static: z.boolean().optional(),
			is_spa: z.boolean().optional(),
			is_auto_deploy_enabled: z.boolean().optional(),
			is_force_https_enabled: z.boolean().optional(),
			is_preview_deployments_enabled: z.boolean().optional(),
			static_image: z
				.string()
				.min(1)
				.describe('Static image, for example nginx:alpine')
				.optional(),
			install_command: z.string().optional(),
			build_command: z.string().optional(),
			start_command: z.string().optional(),
			ports_mappings: z.string().optional(),
			base_directory: z.string().optional(),
			publish_directory: z.string().optional(),
			health_check_enabled: z.boolean().optional(),
			health_check_path: z.string().optional(),
			health_check_port: z.string().nullish(),
			health_check_host: z.string().nullish(),
			health_check_method: z.string().optional(),
			health_check_return_code: z.number().int().optional(),
			health_check_scheme: z.string().optional(),
			health_check_response_text: z.string().nullish(),
			health_check_interval: z.number().int().optional(),
			health_check_timeout: z.number().int().optional(),
			health_check_retries: z.number().int().optional(),
			health_check_start_period: z.number().int().optional(),
			limits_memory: z.string().optional(),
			limits_memory_swap: z.string().optional(),
			limits_memory_swappiness: z.number().int().optional(),
			limits_memory_reservation: z.string().optional(),
			limits_cpus: z.string().optional(),
			limits_cpuset: z.string().nullish(),
			limits_cpu_shares: z.number().int().optional(),
			custom_labels: z.string().optional(),
			custom_docker_run_options: z.string().optional(),
			post_deployment_command: z.string().optional(),
			post_deployment_command_container: z.string().optional(),
			pre_deployment_command: z.string().optional(),
			pre_deployment_command_container: z.string().optional(),
			manual_webhook_secret_github: z.string().optional(),
			manual_webhook_secret_gitlab: z.string().optional(),
			manual_webhook_secret_bitbucket: z.string().optional(),
			manual_webhook_secret_gitea: z.string().optional(),
			redirect: z.enum(['www', 'non-www', 'both']).nullish(),
			instant_deploy: z.boolean().optional(),
			dockerfile: z.string().optional(),
			dockerfile_location: z.string().optional(),
			dockerfile_target_build: z.string().nullish(),
			docker_compose_location: z.string().optional(),
			docker_compose_custom_start_command: z.string().optional(),
			docker_compose_custom_build_command: z.string().optional(),
			docker_compose_domains: z
				.array(
					z.strictObject({
						name: z.string().optional(),
						domain: z.string().optional(),
						redirect: z.enum(['www', 'non-www', 'both']).nullish(),
					}),
				)
				.optional(),
			watch_paths: z.string().optional(),
			use_build_server: z.boolean().nullish(),
			use_build_secrets: z.boolean().optional(),
			is_git_submodules_enabled: z.boolean().optional(),
			is_git_lfs_enabled: z.boolean().optional(),
			is_git_shallow_clone_enabled: z.boolean().optional(),
			is_auto_cancel_queued_deployments_enabled: z.boolean().optional(),
			is_auto_cancel_building_deployments_enabled: z.boolean().optional(),
			disable_build_cache: z.boolean().optional(),
			inject_build_args_to_dockerfile: z.boolean().optional(),
			include_source_commit_in_build: z.boolean().optional(),
			include_network_hosts_in_build: z.boolean().optional(),
			is_env_sorting_enabled: z.boolean().optional(),
			redact_all_env_values_in_logs: z.boolean().optional(),
			include_coolify_default_variables: z.boolean().optional(),
			is_pr_deployments_public_enabled: z.boolean().optional(),
			stop_grace_period: z.number().int().nullish(),
			rolling_update_drain_seconds: z.number().int().optional(),
			docker_images_to_keep: z.number().int().optional(),
			is_gzip_enabled: z.boolean().optional(),
			is_stripprefix_enabled: z.boolean().optional(),
			is_permanent_redirect_enabled: z.boolean().optional(),
			traefik_certificate_resolver: z.string().nullish(),
			is_container_label_readonly_enabled: z.boolean().optional(),
			is_raw_compose_deployment_enabled: z.boolean().optional(),
			is_log_drain_enabled: z.boolean().optional(),
			is_gpu_enabled: z.boolean().optional(),
			gpu_driver: z.string().optional(),
			gpu_count: z.string().nullish(),
			gpu_device_ids: z.union([z.string(), z.number().int()]).optional(),
			gpu_options: z.string().nullish(),
			is_consistent_container_name_enabled: z.boolean().optional(),
			is_image_scan_enabled: z.boolean().optional(),
			custom_internal_name: z.string().nullish(),
			custom_container_name_prefix: z.string().nullish(),
			preview_url_template: z.string().optional(),
			max_restart_count: z.number().int().optional(),
			is_http_basic_auth_enabled: z.boolean().optional(),
			http_basic_auth_username: z.string().nullish(),
			http_basic_auth_password: z.string().nullish(),
			http_basic_auth_hash_algorithm: z.enum(['bcrypt', 'argon2id']).optional(),
			http_basic_auth_bcrypt_cost: z.number().int().optional(),
			http_basic_auth_argon2id_memory_cost: z.number().int().optional(),
			http_basic_auth_argon2id_time_cost: z.number().int().optional(),
			connect_to_docker_network: z.boolean().optional(),
			force_domain_override: z.boolean().optional(),
			autogenerate_domain: z.boolean().optional(),
			is_container_label_escape_enabled: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			is_preserve_repository_enabled: z.boolean().optional(),
		}),
	}),
	'applications.createFromGitHub': z.strictObject({
		body: z.strictObject({
			project_uuid: z.union([z.string(), z.number().int()]),
			server_uuid: z.union([z.string(), z.number().int()]),
			environment_name: z.string().optional(),
			environment_uuid: z.union([z.string(), z.number().int()]).optional(),
			github_app_uuid: z.union([z.string(), z.number().int()]),
			git_repository: z.string(),
			git_branch: z.string(),
			ports_exposes: z.string().optional(),
			destination_uuid: z.union([z.string(), z.number().int()]).optional(),
			build_pack: z.enum([
				'nixpacks',
				'railpack',
				'static',
				'dockerfile',
				'dockercompose',
			]),
			name: z.string().optional(),
			description: z.string().optional(),
			domains: z.string().optional(),
			noindex_domains: z.array(z.string()).optional(),
			git_commit_sha: z.string().optional(),
			docker_registry_image_name: z.string().optional(),
			docker_registry_image_tag: z.string().optional(),
			is_static: z.boolean().optional(),
			is_spa: z.boolean().optional(),
			is_auto_deploy_enabled: z.boolean().optional(),
			is_force_https_enabled: z.boolean().optional(),
			is_preview_deployments_enabled: z.boolean().optional(),
			static_image: z
				.string()
				.min(1)
				.describe('Static image, for example nginx:alpine')
				.optional(),
			install_command: z.string().optional(),
			build_command: z.string().optional(),
			start_command: z.string().optional(),
			ports_mappings: z.string().optional(),
			base_directory: z.string().optional(),
			publish_directory: z.string().optional(),
			health_check_enabled: z.boolean().optional(),
			health_check_path: z.string().optional(),
			health_check_port: z.string().nullish(),
			health_check_host: z.string().nullish(),
			health_check_method: z.string().optional(),
			health_check_return_code: z.number().int().optional(),
			health_check_scheme: z.string().optional(),
			health_check_response_text: z.string().nullish(),
			health_check_interval: z.number().int().optional(),
			health_check_timeout: z.number().int().optional(),
			health_check_retries: z.number().int().optional(),
			health_check_start_period: z.number().int().optional(),
			limits_memory: z.string().optional(),
			limits_memory_swap: z.string().optional(),
			limits_memory_swappiness: z.number().int().optional(),
			limits_memory_reservation: z.string().optional(),
			limits_cpus: z.string().optional(),
			limits_cpuset: z.string().nullish(),
			limits_cpu_shares: z.number().int().optional(),
			custom_labels: z.string().optional(),
			custom_docker_run_options: z.string().optional(),
			post_deployment_command: z.string().optional(),
			post_deployment_command_container: z.string().optional(),
			pre_deployment_command: z.string().optional(),
			pre_deployment_command_container: z.string().optional(),
			manual_webhook_secret_github: z.string().optional(),
			manual_webhook_secret_gitlab: z.string().optional(),
			manual_webhook_secret_bitbucket: z.string().optional(),
			manual_webhook_secret_gitea: z.string().optional(),
			redirect: z.enum(['www', 'non-www', 'both']).nullish(),
			instant_deploy: z.boolean().optional(),
			dockerfile: z.string().optional(),
			dockerfile_location: z.string().optional(),
			dockerfile_target_build: z.string().nullish(),
			docker_compose_location: z.string().optional(),
			docker_compose_custom_start_command: z.string().optional(),
			docker_compose_custom_build_command: z.string().optional(),
			docker_compose_domains: z
				.array(
					z.strictObject({
						name: z.string().optional(),
						domain: z.string().optional(),
						redirect: z.enum(['www', 'non-www', 'both']).nullish(),
					}),
				)
				.optional(),
			watch_paths: z.string().optional(),
			use_build_server: z.boolean().nullish(),
			use_build_secrets: z.boolean().optional(),
			is_git_submodules_enabled: z.boolean().optional(),
			is_git_lfs_enabled: z.boolean().optional(),
			is_git_shallow_clone_enabled: z.boolean().optional(),
			is_auto_cancel_queued_deployments_enabled: z.boolean().optional(),
			is_auto_cancel_building_deployments_enabled: z.boolean().optional(),
			disable_build_cache: z.boolean().optional(),
			inject_build_args_to_dockerfile: z.boolean().optional(),
			include_source_commit_in_build: z.boolean().optional(),
			include_network_hosts_in_build: z.boolean().optional(),
			is_env_sorting_enabled: z.boolean().optional(),
			redact_all_env_values_in_logs: z.boolean().optional(),
			include_coolify_default_variables: z.boolean().optional(),
			is_pr_deployments_public_enabled: z.boolean().optional(),
			stop_grace_period: z.number().int().nullish(),
			rolling_update_drain_seconds: z.number().int().optional(),
			docker_images_to_keep: z.number().int().optional(),
			is_gzip_enabled: z.boolean().optional(),
			is_stripprefix_enabled: z.boolean().optional(),
			is_permanent_redirect_enabled: z.boolean().optional(),
			traefik_certificate_resolver: z.string().nullish(),
			is_container_label_readonly_enabled: z.boolean().optional(),
			is_raw_compose_deployment_enabled: z.boolean().optional(),
			is_log_drain_enabled: z.boolean().optional(),
			is_gpu_enabled: z.boolean().optional(),
			gpu_driver: z.string().optional(),
			gpu_count: z.string().nullish(),
			gpu_device_ids: z.union([z.string(), z.number().int()]).optional(),
			gpu_options: z.string().nullish(),
			is_consistent_container_name_enabled: z.boolean().optional(),
			is_image_scan_enabled: z.boolean().optional(),
			custom_internal_name: z.string().nullish(),
			custom_container_name_prefix: z.string().nullish(),
			preview_url_template: z.string().optional(),
			max_restart_count: z.number().int().optional(),
			is_http_basic_auth_enabled: z.boolean().optional(),
			http_basic_auth_username: z.string().nullish(),
			http_basic_auth_password: z.string().nullish(),
			http_basic_auth_hash_algorithm: z.enum(['bcrypt', 'argon2id']).optional(),
			http_basic_auth_bcrypt_cost: z.number().int().optional(),
			http_basic_auth_argon2id_memory_cost: z.number().int().optional(),
			http_basic_auth_argon2id_time_cost: z.number().int().optional(),
			connect_to_docker_network: z.boolean().optional(),
			force_domain_override: z.boolean().optional(),
			autogenerate_domain: z.boolean().optional(),
			is_container_label_escape_enabled: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			is_preserve_repository_enabled: z.boolean().optional(),
		}),
	}),
	'applications.createFromGitea': z.strictObject({
		body: z.strictObject({
			project_uuid: z.union([z.string(), z.number().int()]),
			server_uuid: z.union([z.string(), z.number().int()]),
			environment_name: z.string().optional(),
			environment_uuid: z.union([z.string(), z.number().int()]).optional(),
			gitea_app_uuid: z.union([z.string(), z.number().int()]),
			git_repository: z.string(),
			git_branch: z.string(),
			ports_exposes: z.string().optional(),
			destination_uuid: z.union([z.string(), z.number().int()]).optional(),
			build_pack: z.enum([
				'nixpacks',
				'railpack',
				'static',
				'dockerfile',
				'dockercompose',
			]),
			name: z.string().optional(),
			description: z.string().optional(),
			domains: z.string().optional(),
			noindex_domains: z.array(z.string()).optional(),
			git_commit_sha: z.string().optional(),
			docker_registry_image_name: z.string().optional(),
			docker_registry_image_tag: z.string().optional(),
			is_static: z.boolean().optional(),
			is_spa: z.boolean().optional(),
			is_auto_deploy_enabled: z.boolean().optional(),
			is_force_https_enabled: z.boolean().optional(),
			is_preview_deployments_enabled: z.boolean().optional(),
			static_image: z
				.string()
				.min(1)
				.describe('Static image, for example nginx:alpine')
				.optional(),
			install_command: z.string().optional(),
			build_command: z.string().optional(),
			start_command: z.string().optional(),
			ports_mappings: z.string().optional(),
			base_directory: z.string().optional(),
			publish_directory: z.string().optional(),
			health_check_enabled: z.boolean().optional(),
			health_check_path: z.string().optional(),
			health_check_port: z.string().nullish(),
			health_check_host: z.string().nullish(),
			health_check_method: z.string().optional(),
			health_check_return_code: z.number().int().optional(),
			health_check_scheme: z.string().optional(),
			health_check_response_text: z.string().nullish(),
			health_check_interval: z.number().int().optional(),
			health_check_timeout: z.number().int().optional(),
			health_check_retries: z.number().int().optional(),
			health_check_start_period: z.number().int().optional(),
			limits_memory: z.string().optional(),
			limits_memory_swap: z.string().optional(),
			limits_memory_swappiness: z.number().int().optional(),
			limits_memory_reservation: z.string().optional(),
			limits_cpus: z.string().optional(),
			limits_cpuset: z.string().nullish(),
			limits_cpu_shares: z.number().int().optional(),
			custom_labels: z.string().optional(),
			custom_docker_run_options: z.string().optional(),
			post_deployment_command: z.string().optional(),
			post_deployment_command_container: z.string().optional(),
			pre_deployment_command: z.string().optional(),
			pre_deployment_command_container: z.string().optional(),
			manual_webhook_secret_github: z.string().optional(),
			manual_webhook_secret_gitlab: z.string().optional(),
			manual_webhook_secret_bitbucket: z.string().optional(),
			manual_webhook_secret_gitea: z.string().optional(),
			redirect: z.enum(['www', 'non-www', 'both']).nullish(),
			instant_deploy: z.boolean().optional(),
			dockerfile: z.string().optional(),
			dockerfile_location: z.string().optional(),
			dockerfile_target_build: z.string().nullish(),
			docker_compose_location: z.string().optional(),
			docker_compose_custom_start_command: z.string().optional(),
			docker_compose_custom_build_command: z.string().optional(),
			docker_compose_domains: z
				.array(
					z.strictObject({
						name: z.string().optional(),
						domain: z.string().optional(),
						redirect: z.enum(['www', 'non-www', 'both']).nullish(),
					}),
				)
				.optional(),
			watch_paths: z.string().optional(),
			use_build_server: z.boolean().nullish(),
			use_build_secrets: z.boolean().optional(),
			is_git_submodules_enabled: z.boolean().optional(),
			is_git_lfs_enabled: z.boolean().optional(),
			is_git_shallow_clone_enabled: z.boolean().optional(),
			is_auto_cancel_queued_deployments_enabled: z.boolean().optional(),
			is_auto_cancel_building_deployments_enabled: z.boolean().optional(),
			disable_build_cache: z.boolean().optional(),
			inject_build_args_to_dockerfile: z.boolean().optional(),
			include_source_commit_in_build: z.boolean().optional(),
			include_network_hosts_in_build: z.boolean().optional(),
			is_env_sorting_enabled: z.boolean().optional(),
			redact_all_env_values_in_logs: z.boolean().optional(),
			include_coolify_default_variables: z.boolean().optional(),
			is_pr_deployments_public_enabled: z.boolean().optional(),
			stop_grace_period: z.number().int().nullish(),
			rolling_update_drain_seconds: z.number().int().optional(),
			docker_images_to_keep: z.number().int().optional(),
			is_gzip_enabled: z.boolean().optional(),
			is_stripprefix_enabled: z.boolean().optional(),
			is_permanent_redirect_enabled: z.boolean().optional(),
			traefik_certificate_resolver: z.string().nullish(),
			is_container_label_readonly_enabled: z.boolean().optional(),
			is_raw_compose_deployment_enabled: z.boolean().optional(),
			is_log_drain_enabled: z.boolean().optional(),
			is_gpu_enabled: z.boolean().optional(),
			gpu_driver: z.string().optional(),
			gpu_count: z.string().nullish(),
			gpu_device_ids: z.union([z.string(), z.number().int()]).optional(),
			gpu_options: z.string().nullish(),
			is_consistent_container_name_enabled: z.boolean().optional(),
			is_image_scan_enabled: z.boolean().optional(),
			custom_internal_name: z.string().nullish(),
			custom_container_name_prefix: z.string().nullish(),
			preview_url_template: z.string().optional(),
			max_restart_count: z.number().int().optional(),
			is_http_basic_auth_enabled: z.boolean().optional(),
			http_basic_auth_username: z.string().nullish(),
			http_basic_auth_password: z.string().nullish(),
			http_basic_auth_hash_algorithm: z.enum(['bcrypt', 'argon2id']).optional(),
			http_basic_auth_bcrypt_cost: z.number().int().optional(),
			http_basic_auth_argon2id_memory_cost: z.number().int().optional(),
			http_basic_auth_argon2id_time_cost: z.number().int().optional(),
			connect_to_docker_network: z.boolean().optional(),
			force_domain_override: z.boolean().optional(),
			autogenerate_domain: z.boolean().optional(),
			is_container_label_escape_enabled: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			is_preserve_repository_enabled: z.boolean().optional(),
		}),
	}),
	'applications.createWithDeployKey': z.strictObject({
		body: z.strictObject({
			project_uuid: z.union([z.string(), z.number().int()]),
			server_uuid: z.union([z.string(), z.number().int()]),
			environment_name: z.string().optional(),
			environment_uuid: z.union([z.string(), z.number().int()]).optional(),
			private_key_uuid: z.union([z.string(), z.number().int()]),
			git_repository: z.string(),
			git_branch: z.string(),
			ports_exposes: z.string().optional(),
			destination_uuid: z.union([z.string(), z.number().int()]).optional(),
			build_pack: z.enum([
				'nixpacks',
				'railpack',
				'static',
				'dockerfile',
				'dockercompose',
			]),
			name: z.string().optional(),
			description: z.string().optional(),
			domains: z.string().optional(),
			noindex_domains: z.array(z.string()).optional(),
			git_commit_sha: z.string().optional(),
			docker_registry_image_name: z.string().optional(),
			docker_registry_image_tag: z.string().optional(),
			is_static: z.boolean().optional(),
			is_spa: z.boolean().optional(),
			is_auto_deploy_enabled: z.boolean().optional(),
			is_force_https_enabled: z.boolean().optional(),
			is_preview_deployments_enabled: z.boolean().optional(),
			static_image: z
				.string()
				.min(1)
				.describe('Static image, for example nginx:alpine')
				.optional(),
			install_command: z.string().optional(),
			build_command: z.string().optional(),
			start_command: z.string().optional(),
			ports_mappings: z.string().optional(),
			base_directory: z.string().optional(),
			publish_directory: z.string().optional(),
			health_check_enabled: z.boolean().optional(),
			health_check_path: z.string().optional(),
			health_check_port: z.string().nullish(),
			health_check_host: z.string().nullish(),
			health_check_method: z.string().optional(),
			health_check_return_code: z.number().int().optional(),
			health_check_scheme: z.string().optional(),
			health_check_response_text: z.string().nullish(),
			health_check_interval: z.number().int().optional(),
			health_check_timeout: z.number().int().optional(),
			health_check_retries: z.number().int().optional(),
			health_check_start_period: z.number().int().optional(),
			limits_memory: z.string().optional(),
			limits_memory_swap: z.string().optional(),
			limits_memory_swappiness: z.number().int().optional(),
			limits_memory_reservation: z.string().optional(),
			limits_cpus: z.string().optional(),
			limits_cpuset: z.string().nullish(),
			limits_cpu_shares: z.number().int().optional(),
			custom_labels: z.string().optional(),
			custom_docker_run_options: z.string().optional(),
			post_deployment_command: z.string().optional(),
			post_deployment_command_container: z.string().optional(),
			pre_deployment_command: z.string().optional(),
			pre_deployment_command_container: z.string().optional(),
			manual_webhook_secret_github: z.string().optional(),
			manual_webhook_secret_gitlab: z.string().optional(),
			manual_webhook_secret_bitbucket: z.string().optional(),
			manual_webhook_secret_gitea: z.string().optional(),
			redirect: z.enum(['www', 'non-www', 'both']).nullish(),
			instant_deploy: z.boolean().optional(),
			dockerfile: z.string().optional(),
			dockerfile_location: z.string().optional(),
			dockerfile_target_build: z.string().nullish(),
			docker_compose_location: z.string().optional(),
			docker_compose_custom_start_command: z.string().optional(),
			docker_compose_custom_build_command: z.string().optional(),
			docker_compose_domains: z
				.array(
					z.strictObject({
						name: z.string().optional(),
						domain: z.string().optional(),
						redirect: z.enum(['www', 'non-www', 'both']).nullish(),
					}),
				)
				.optional(),
			watch_paths: z.string().optional(),
			use_build_server: z.boolean().nullish(),
			use_build_secrets: z.boolean().optional(),
			is_git_submodules_enabled: z.boolean().optional(),
			is_git_lfs_enabled: z.boolean().optional(),
			is_git_shallow_clone_enabled: z.boolean().optional(),
			is_auto_cancel_queued_deployments_enabled: z.boolean().optional(),
			is_auto_cancel_building_deployments_enabled: z.boolean().optional(),
			disable_build_cache: z.boolean().optional(),
			inject_build_args_to_dockerfile: z.boolean().optional(),
			include_source_commit_in_build: z.boolean().optional(),
			include_network_hosts_in_build: z.boolean().optional(),
			is_env_sorting_enabled: z.boolean().optional(),
			redact_all_env_values_in_logs: z.boolean().optional(),
			include_coolify_default_variables: z.boolean().optional(),
			is_pr_deployments_public_enabled: z.boolean().optional(),
			stop_grace_period: z.number().int().nullish(),
			rolling_update_drain_seconds: z.number().int().optional(),
			docker_images_to_keep: z.number().int().optional(),
			is_gzip_enabled: z.boolean().optional(),
			is_stripprefix_enabled: z.boolean().optional(),
			is_permanent_redirect_enabled: z.boolean().optional(),
			traefik_certificate_resolver: z.string().nullish(),
			is_container_label_readonly_enabled: z.boolean().optional(),
			is_raw_compose_deployment_enabled: z.boolean().optional(),
			is_log_drain_enabled: z.boolean().optional(),
			is_gpu_enabled: z.boolean().optional(),
			gpu_driver: z.string().optional(),
			gpu_count: z.string().nullish(),
			gpu_device_ids: z.union([z.string(), z.number().int()]).optional(),
			gpu_options: z.string().nullish(),
			is_consistent_container_name_enabled: z.boolean().optional(),
			is_image_scan_enabled: z.boolean().optional(),
			custom_internal_name: z.string().nullish(),
			custom_container_name_prefix: z.string().nullish(),
			preview_url_template: z.string().optional(),
			max_restart_count: z.number().int().optional(),
			is_http_basic_auth_enabled: z.boolean().optional(),
			http_basic_auth_username: z.string().nullish(),
			http_basic_auth_password: z.string().nullish(),
			http_basic_auth_hash_algorithm: z.enum(['bcrypt', 'argon2id']).optional(),
			http_basic_auth_bcrypt_cost: z.number().int().optional(),
			http_basic_auth_argon2id_memory_cost: z.number().int().optional(),
			http_basic_auth_argon2id_time_cost: z.number().int().optional(),
			connect_to_docker_network: z.boolean().optional(),
			force_domain_override: z.boolean().optional(),
			autogenerate_domain: z.boolean().optional(),
			is_container_label_escape_enabled: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			is_preserve_repository_enabled: z.boolean().optional(),
		}),
	}),
	'applications.createFromDockerfile': z.strictObject({
		body: z.strictObject({
			project_uuid: z.union([z.string(), z.number().int()]),
			server_uuid: z.union([z.string(), z.number().int()]),
			environment_name: z.string().optional(),
			environment_uuid: z.union([z.string(), z.number().int()]).optional(),
			dockerfile: z.string(),
			build_pack: z.enum(['dockerfile']).optional(),
			ports_exposes: z.string().optional(),
			destination_uuid: z.union([z.string(), z.number().int()]).optional(),
			name: z.string().optional(),
			description: z.string().optional(),
			domains: z.string().optional(),
			noindex_domains: z.array(z.string()).optional(),
			docker_registry_image_name: z.string().optional(),
			docker_registry_image_tag: z.string().optional(),
			ports_mappings: z.string().optional(),
			base_directory: z.string().optional(),
			health_check_enabled: z.boolean().optional(),
			health_check_path: z.string().optional(),
			health_check_port: z.string().nullish(),
			health_check_host: z.string().nullish(),
			health_check_method: z.string().optional(),
			health_check_return_code: z.number().int().optional(),
			health_check_scheme: z.string().optional(),
			health_check_response_text: z.string().nullish(),
			health_check_interval: z.number().int().optional(),
			health_check_timeout: z.number().int().optional(),
			health_check_retries: z.number().int().optional(),
			health_check_start_period: z.number().int().optional(),
			limits_memory: z.string().optional(),
			limits_memory_swap: z.string().optional(),
			limits_memory_swappiness: z.number().int().optional(),
			limits_memory_reservation: z.string().optional(),
			limits_cpus: z.string().optional(),
			limits_cpuset: z.string().nullish(),
			limits_cpu_shares: z.number().int().optional(),
			custom_labels: z.string().optional(),
			custom_docker_run_options: z.string().optional(),
			post_deployment_command: z.string().optional(),
			post_deployment_command_container: z.string().optional(),
			pre_deployment_command: z.string().optional(),
			pre_deployment_command_container: z.string().optional(),
			manual_webhook_secret_github: z.string().optional(),
			manual_webhook_secret_gitlab: z.string().optional(),
			manual_webhook_secret_bitbucket: z.string().optional(),
			manual_webhook_secret_gitea: z.string().optional(),
			redirect: z.enum(['www', 'non-www', 'both']).nullish(),
			instant_deploy: z.boolean().optional(),
			is_force_https_enabled: z.boolean().optional(),
			is_preview_deployments_enabled: z.boolean().optional(),
			use_build_server: z.boolean().nullish(),
			use_build_secrets: z.boolean().optional(),
			is_git_submodules_enabled: z.boolean().optional(),
			is_git_lfs_enabled: z.boolean().optional(),
			is_git_shallow_clone_enabled: z.boolean().optional(),
			is_auto_cancel_queued_deployments_enabled: z.boolean().optional(),
			is_auto_cancel_building_deployments_enabled: z.boolean().optional(),
			disable_build_cache: z.boolean().optional(),
			inject_build_args_to_dockerfile: z.boolean().optional(),
			include_source_commit_in_build: z.boolean().optional(),
			include_network_hosts_in_build: z.boolean().optional(),
			is_env_sorting_enabled: z.boolean().optional(),
			redact_all_env_values_in_logs: z.boolean().optional(),
			include_coolify_default_variables: z.boolean().optional(),
			is_pr_deployments_public_enabled: z.boolean().optional(),
			stop_grace_period: z.number().int().nullish(),
			rolling_update_drain_seconds: z.number().int().optional(),
			docker_images_to_keep: z.number().int().optional(),
			is_gzip_enabled: z.boolean().optional(),
			is_stripprefix_enabled: z.boolean().optional(),
			is_permanent_redirect_enabled: z.boolean().optional(),
			traefik_certificate_resolver: z.string().nullish(),
			is_container_label_readonly_enabled: z.boolean().optional(),
			is_raw_compose_deployment_enabled: z.boolean().optional(),
			is_log_drain_enabled: z.boolean().optional(),
			is_gpu_enabled: z.boolean().optional(),
			gpu_driver: z.string().optional(),
			gpu_count: z.string().nullish(),
			gpu_device_ids: z.union([z.string(), z.number().int()]).optional(),
			gpu_options: z.string().nullish(),
			is_consistent_container_name_enabled: z.boolean().optional(),
			is_image_scan_enabled: z.boolean().optional(),
			custom_internal_name: z.string().nullish(),
			custom_container_name_prefix: z.string().nullish(),
			preview_url_template: z.string().optional(),
			max_restart_count: z.number().int().optional(),
			is_http_basic_auth_enabled: z.boolean().optional(),
			http_basic_auth_username: z.string().nullish(),
			http_basic_auth_password: z.string().nullish(),
			http_basic_auth_hash_algorithm: z.enum(['bcrypt', 'argon2id']).optional(),
			http_basic_auth_bcrypt_cost: z.number().int().optional(),
			http_basic_auth_argon2id_memory_cost: z.number().int().optional(),
			http_basic_auth_argon2id_time_cost: z.number().int().optional(),
			connect_to_docker_network: z.boolean().optional(),
			force_domain_override: z.boolean().optional(),
			autogenerate_domain: z.boolean().optional(),
			is_container_label_escape_enabled: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
		}),
	}),
	'applications.createFromDockerImage': z.strictObject({
		body: z.strictObject({
			project_uuid: z.union([z.string(), z.number().int()]),
			server_uuid: z.union([z.string(), z.number().int()]),
			environment_name: z.string().optional(),
			environment_uuid: z.union([z.string(), z.number().int()]).optional(),
			docker_registry_image_name: z.string(),
			docker_registry_image_tag: z.string().optional(),
			ports_exposes: z.string().optional(),
			destination_uuid: z.union([z.string(), z.number().int()]).optional(),
			name: z.string().optional(),
			description: z.string().optional(),
			domains: z.string().optional(),
			noindex_domains: z.array(z.string()).optional(),
			ports_mappings: z.string().optional(),
			health_check_enabled: z.boolean().optional(),
			health_check_path: z.string().optional(),
			health_check_port: z.string().nullish(),
			health_check_host: z.string().nullish(),
			health_check_method: z.string().optional(),
			health_check_return_code: z.number().int().optional(),
			health_check_scheme: z.string().optional(),
			health_check_response_text: z.string().nullish(),
			health_check_interval: z.number().int().optional(),
			health_check_timeout: z.number().int().optional(),
			health_check_retries: z.number().int().optional(),
			health_check_start_period: z.number().int().optional(),
			limits_memory: z.string().optional(),
			limits_memory_swap: z.string().optional(),
			limits_memory_swappiness: z.number().int().optional(),
			limits_memory_reservation: z.string().optional(),
			limits_cpus: z.string().optional(),
			limits_cpuset: z.string().nullish(),
			limits_cpu_shares: z.number().int().optional(),
			custom_labels: z.string().optional(),
			custom_docker_run_options: z.string().optional(),
			post_deployment_command: z.string().optional(),
			post_deployment_command_container: z.string().optional(),
			pre_deployment_command: z.string().optional(),
			pre_deployment_command_container: z.string().optional(),
			manual_webhook_secret_github: z.string().optional(),
			manual_webhook_secret_gitlab: z.string().optional(),
			manual_webhook_secret_bitbucket: z.string().optional(),
			manual_webhook_secret_gitea: z.string().optional(),
			redirect: z.enum(['www', 'non-www', 'both']).nullish(),
			instant_deploy: z.boolean().optional(),
			is_force_https_enabled: z.boolean().optional(),
			is_preview_deployments_enabled: z.boolean().optional(),
			use_build_server: z.boolean().nullish(),
			use_build_secrets: z.boolean().optional(),
			is_git_submodules_enabled: z.boolean().optional(),
			is_git_lfs_enabled: z.boolean().optional(),
			is_git_shallow_clone_enabled: z.boolean().optional(),
			is_auto_cancel_queued_deployments_enabled: z.boolean().optional(),
			is_auto_cancel_building_deployments_enabled: z.boolean().optional(),
			disable_build_cache: z.boolean().optional(),
			inject_build_args_to_dockerfile: z.boolean().optional(),
			include_source_commit_in_build: z.boolean().optional(),
			include_network_hosts_in_build: z.boolean().optional(),
			is_env_sorting_enabled: z.boolean().optional(),
			redact_all_env_values_in_logs: z.boolean().optional(),
			include_coolify_default_variables: z.boolean().optional(),
			is_pr_deployments_public_enabled: z.boolean().optional(),
			stop_grace_period: z.number().int().nullish(),
			rolling_update_drain_seconds: z.number().int().optional(),
			docker_images_to_keep: z.number().int().optional(),
			is_gzip_enabled: z.boolean().optional(),
			is_stripprefix_enabled: z.boolean().optional(),
			is_permanent_redirect_enabled: z.boolean().optional(),
			traefik_certificate_resolver: z.string().nullish(),
			is_container_label_readonly_enabled: z.boolean().optional(),
			is_raw_compose_deployment_enabled: z.boolean().optional(),
			is_log_drain_enabled: z.boolean().optional(),
			is_gpu_enabled: z.boolean().optional(),
			gpu_driver: z.string().optional(),
			gpu_count: z.string().nullish(),
			gpu_device_ids: z.union([z.string(), z.number().int()]).optional(),
			gpu_options: z.string().nullish(),
			is_consistent_container_name_enabled: z.boolean().optional(),
			is_image_scan_enabled: z.boolean().optional(),
			custom_internal_name: z.string().nullish(),
			custom_container_name_prefix: z.string().nullish(),
			preview_url_template: z.string().optional(),
			max_restart_count: z.number().int().optional(),
			is_http_basic_auth_enabled: z.boolean().optional(),
			http_basic_auth_username: z.string().nullish(),
			http_basic_auth_password: z.string().nullish(),
			http_basic_auth_hash_algorithm: z.enum(['bcrypt', 'argon2id']).optional(),
			http_basic_auth_bcrypt_cost: z.number().int().optional(),
			http_basic_auth_argon2id_memory_cost: z.number().int().optional(),
			http_basic_auth_argon2id_time_cost: z.number().int().optional(),
			connect_to_docker_network: z.boolean().optional(),
			force_domain_override: z.boolean().optional(),
			autogenerate_domain: z.boolean().optional(),
			is_container_label_escape_enabled: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
		}),
	}),
	'applications.get': z.strictObject({ uuid: pathId }),
	'applications.delete': z.strictObject({
		uuid: pathId,
		delete_configurations: z.boolean().optional(),
		delete_volumes: z.boolean().optional(),
		docker_cleanup: z.boolean().optional(),
		delete_connected_networks: z.boolean().optional(),
		delete_backups: z.boolean().optional(),
	}),
	'applications.update': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			github_app_uuid: z.union([z.string(), z.number().int()]).optional(),
			gitea_app_uuid: z.union([z.string(), z.number().int()]).optional(),
			git_repository: z.string().optional(),
			git_branch: z.string().optional(),
			git_https_username: z.string().nullish(),
			git_https_password: z.string().nullish(),
			ports_exposes: z.string().optional(),
			build_pack: z
				.enum(['nixpacks', 'railpack', 'static', 'dockerfile', 'dockercompose'])
				.optional(),
			name: z.string().optional(),
			description: z.string().optional(),
			domains: z.string().optional(),
			noindex_domains: z.array(z.string()).optional(),
			git_commit_sha: z.string().optional(),
			docker_registry_image_name: z.string().optional(),
			docker_registry_image_tag: z.string().optional(),
			is_static: z.boolean().optional(),
			is_spa: z.boolean().optional(),
			is_auto_deploy_enabled: z.boolean().optional(),
			is_force_https_enabled: z.boolean().optional(),
			is_preview_deployments_enabled: z.boolean().optional(),
			install_command: z.string().optional(),
			build_command: z.string().optional(),
			start_command: z.string().optional(),
			ports_mappings: z.string().optional(),
			base_directory: z.string().optional(),
			publish_directory: z.string().optional(),
			health_check_enabled: z.boolean().optional(),
			health_check_path: z.string().optional(),
			health_check_port: z.string().nullish(),
			health_check_host: z.string().nullish(),
			health_check_method: z.string().optional(),
			health_check_return_code: z.number().int().optional(),
			health_check_scheme: z.string().optional(),
			health_check_response_text: z.string().nullish(),
			health_check_interval: z.number().int().optional(),
			health_check_timeout: z.number().int().optional(),
			health_check_retries: z.number().int().optional(),
			health_check_start_period: z.number().int().optional(),
			limits_memory: z.string().optional(),
			limits_memory_swap: z.string().optional(),
			limits_memory_swappiness: z.number().int().optional(),
			limits_memory_reservation: z.string().optional(),
			limits_cpus: z.string().optional(),
			limits_cpuset: z.string().nullish(),
			limits_cpu_shares: z.number().int().optional(),
			custom_labels: z.string().optional(),
			custom_docker_run_options: z.string().optional(),
			post_deployment_command: z.string().optional(),
			post_deployment_command_container: z.string().optional(),
			pre_deployment_command: z.string().optional(),
			pre_deployment_command_container: z.string().optional(),
			manual_webhook_secret_github: z.string().optional(),
			manual_webhook_secret_gitlab: z.string().optional(),
			manual_webhook_secret_bitbucket: z.string().optional(),
			manual_webhook_secret_gitea: z.string().optional(),
			redirect: z.enum(['www', 'non-www', 'both']).nullish(),
			instant_deploy: z.boolean().optional(),
			dockerfile: z.string().optional(),
			dockerfile_location: z.string().optional(),
			dockerfile_target_build: z.string().nullish(),
			docker_compose_location: z.string().optional(),
			docker_compose_custom_start_command: z.string().optional(),
			docker_compose_custom_build_command: z.string().optional(),
			docker_compose_domains: z
				.array(
					z.strictObject({
						name: z.string().optional(),
						domain: z.string().optional(),
						redirect: z.enum(['www', 'non-www', 'both']).nullish(),
					}),
				)
				.optional(),
			watch_paths: z.string().optional(),
			use_build_server: z.boolean().nullish(),
			use_build_secrets: z.boolean().optional(),
			http_basic_auth_hash_algorithm: z.enum(['bcrypt', 'argon2id']).optional(),
			http_basic_auth_bcrypt_cost: z.number().int().optional(),
			http_basic_auth_argon2id_memory_cost: z.number().int().optional(),
			http_basic_auth_argon2id_time_cost: z.number().int().optional(),
			is_git_submodules_enabled: z.boolean().optional(),
			is_git_lfs_enabled: z.boolean().optional(),
			is_git_shallow_clone_enabled: z.boolean().optional(),
			is_auto_cancel_queued_deployments_enabled: z.boolean().optional(),
			is_auto_cancel_building_deployments_enabled: z.boolean().optional(),
			disable_build_cache: z.boolean().optional(),
			inject_build_args_to_dockerfile: z.boolean().optional(),
			include_source_commit_in_build: z.boolean().optional(),
			include_network_hosts_in_build: z.boolean().optional(),
			is_env_sorting_enabled: z.boolean().optional(),
			redact_all_env_values_in_logs: z.boolean().optional(),
			include_coolify_default_variables: z.boolean().optional(),
			is_pr_deployments_public_enabled: z.boolean().optional(),
			stop_grace_period: z.number().int().nullish(),
			rolling_update_drain_seconds: z.number().int().optional(),
			docker_images_to_keep: z.number().int().optional(),
			is_gzip_enabled: z.boolean().optional(),
			is_stripprefix_enabled: z.boolean().optional(),
			is_permanent_redirect_enabled: z.boolean().optional(),
			traefik_certificate_resolver: z.string().nullish(),
			is_container_label_readonly_enabled: z.boolean().optional(),
			is_raw_compose_deployment_enabled: z.boolean().optional(),
			is_log_drain_enabled: z.boolean().optional(),
			is_gpu_enabled: z.boolean().optional(),
			gpu_driver: z.string().optional(),
			gpu_count: z.string().nullish(),
			gpu_device_ids: z.union([z.string(), z.number().int()]).optional(),
			gpu_options: z.string().nullish(),
			is_consistent_container_name_enabled: z.boolean().optional(),
			is_image_scan_enabled: z.boolean().optional(),
			custom_internal_name: z.string().nullish(),
			custom_container_name_prefix: z.string().nullish(),
			preview_url_template: z.string().optional(),
			max_restart_count: z.number().int().optional(),
			connect_to_docker_network: z.boolean().optional(),
			force_domain_override: z.boolean().optional(),
			is_container_label_escape_enabled: z.boolean().optional(),
			is_preserve_repository_enabled: z.boolean().optional(),
		}),
	}),
	'applications.getLogs': z.strictObject({
		uuid: pathId,
		since: z.string().optional(),
		until: z.string().optional(),
		lines: z.union([z.number().int(), z.enum(['all'])]).optional(),
		show_timestamps: z.boolean().optional(),
		service_name: z.string().optional(),
	}),
	'applications.getPreviewLogs': z.strictObject({
		uuid: pathId,
		pull_request_id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		since: z.string().optional(),
		until: z.string().optional(),
		lines: z.union([z.number().int(), z.enum(['all'])]).optional(),
		show_timestamps: z.boolean().optional(),
		service_name: z.string().optional(),
	}),
	'applications.start': z.strictObject({
		uuid: pathId,
		force: z.boolean().optional(),
		instant_deploy: z.boolean().optional(),
	}),
	'applications.stop': z.strictObject({
		uuid: pathId,
		docker_cleanup: z.boolean().optional(),
	}),
	'applications.restart': z.strictObject({ uuid: pathId }),
	'applications.move': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			environment_uuid: z.union([z.string(), z.number().int()]),
		}),
	}),
	'applications.listStorage': z.strictObject({
		uuid: pathId,
	}),
	'applications.createStorage': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			type: z.enum(['persistent', 'file']),
			name: z.string().optional(),
			mount_path: z.string(),
			content: z.string().nullish(),
			is_directory: z.boolean().optional(),
			fs_path: z.string().optional(),
		}),
	}),
	'applications.updateStorage': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			uuid: z.union([z.string(), z.number().int()]).optional(),
			id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			type: z.enum(['persistent', 'file']),
			is_preview_suffix_enabled: z.boolean().optional(),
			name: z.string().optional(),
			mount_path: z.string().optional(),
			content: z.string().nullish(),
		}),
	}),
	'applications.deleteStorage': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
	}),
	'applications.listTags': z.strictObject({ uuid: pathId }),
	'applications.addTag': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			tag_name: z.string().optional(),
			tag_names: z.array(z.string()).optional(),
		}),
	}),
	'applications.clone': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			destination_uuid: z.union([z.string(), z.number().int()]),
			name: z.string().nullish(),
			clone_volumes: z.boolean().optional(),
		}),
	}),
	'applications.listRollbackImages': z.strictObject({
		uuid: pathId,
	}),
	'applications.rollBack': z.strictObject({
		uuid: pathId,
		body: z.strictObject({ commit: z.string() }),
	}),
	'databases.list': z.strictObject({}),
	'databases.listBackups': z.strictObject({ uuid: pathId }),
	'databases.scheduleBackup': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			frequency: z.string(),
			enabled: z.boolean().optional(),
			save_s3: z.boolean().optional(),
			disable_local_backup: z.boolean().optional(),
			s3_storage_uuid: z.union([z.string(), z.number().int()]).optional(),
			s3_storage_uuids: z.array(z.string()).optional(),
			databases_to_backup: z.string().optional(),
			dump_all: z.boolean().optional(),
			backup_now: z.boolean().optional(),
			database_backup_retention_amount_locally: z.number().int().optional(),
			database_backup_retention_days_locally: z.number().int().optional(),
			database_backup_retention_max_storage_locally: z.number().optional(),
			database_backup_retention_amount_s3: z.number().int().optional(),
			database_backup_retention_days_s3: z.number().int().optional(),
			database_backup_retention_max_storage_s3: z.number().optional(),
			timeout: z.number().int().optional(),
			missing_backup_notification_days: z.number().int().optional(),
		}),
	}),
	'databases.get': z.strictObject({ uuid: pathId }),
	'databases.delete': z.strictObject({
		uuid: pathId,
		delete_configurations: z.boolean().optional(),
		delete_volumes: z.boolean().optional(),
		docker_cleanup: z.boolean().optional(),
		delete_connected_networks: z.boolean().optional(),
		delete_backups: z.boolean().optional(),
	}),
	'databases.deleteBackupSchedule': z.strictObject({
		uuid: pathId,
		scheduled_backup_uuid: pathId,
		delete_s3: z.boolean().optional(),
	}),
	'databases.getLogs': z.strictObject({
		uuid: pathId,
		since: z.string().optional(),
		until: z.string().optional(),
		lines: z.union([z.number().int(), z.enum(['all'])]).optional(),
		show_timestamps: z.boolean().optional(),
	}),
	'databases.deleteBackupExecution': z.strictObject({
		uuid: pathId,
		scheduled_backup_uuid: pathId,
		execution_uuid: pathId,
		delete_s3: z.boolean().optional(),
	}),
	'databases.listBackupExecutions': z.strictObject({
		uuid: pathId,
		scheduled_backup_uuid: pathId,
	}),
	'databases.move': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			environment_uuid: z.union([z.string(), z.number().int()]),
		}),
	}),
	'databases.start': z.strictObject({ uuid: pathId }),
	'databases.stop': z.strictObject({
		uuid: pathId,
		docker_cleanup: z.boolean().optional(),
	}),
	'databases.restart': z.strictObject({ uuid: pathId }),
	'databases.listStorage': z.strictObject({ uuid: pathId }),
	'databases.createStorage': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			type: z.enum(['persistent', 'file']),
			name: z.string().optional(),
			mount_path: z.string(),
			content: z.string().nullish(),
			is_directory: z.boolean().optional(),
			fs_path: z.string().optional(),
		}),
	}),
	'databases.updateStorage': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			uuid: z.union([z.string(), z.number().int()]).optional(),
			id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			type: z.enum(['persistent', 'file']),
			is_preview_suffix_enabled: z.boolean().optional(),
			name: z.string().optional(),
			mount_path: z.string().optional(),
			content: z.string().nullish(),
		}),
	}),
	'databases.deleteStorage': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
	}),
	'databases.listTags': z.strictObject({ uuid: pathId }),
	'databases.addTag': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			tag_name: z.string().optional(),
			tag_names: z.array(z.string()).optional(),
		}),
	}),
	'deployments.list': z.strictObject({}),
	'deployments.get': z.strictObject({ uuid: pathId }),
	'deployments.cancel': z.strictObject({ uuid: pathId }),
	'deployments.trigger': z.strictObject({
		tag: z.string().optional(),
		uuid: z.union([z.string(), z.number().int()]).optional(),
		force: z.boolean().optional(),
		pr: z.number().int().optional(),
		pull_request_id: z
			.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			])
			.optional(),
		docker_tag: z.string().optional(),
		cancel_previous: z.enum(['none', 'queued', 'building']).optional(),
	}),
	'deployments.listByApp': z.strictObject({
		uuid: pathId,
		skip: z.number().int().optional(),
		take: z.number().int().optional(),
	}),
	'destinations.list': z.strictObject({}),
	'servers.listDestinations': z.strictObject({ server_uuid: pathId }),
	'servers.createDestination': z.strictObject({
		server_uuid: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			network: z.string(),
			type: z.enum(['standalone', 'swarm']).optional(),
		}),
	}),
	'destinations.get': z.strictObject({ uuid: pathId }),
	'destinations.delete': z.strictObject({ uuid: pathId }),
	'destinations.update': z.strictObject({
		uuid: pathId,
		body: z.strictObject({ name: z.string().optional() }),
	}),
	'dns.listZones': z.strictObject({}),
	'applications.getDns': z.strictObject({ uuid: pathId }),
	'applications.createDnsRecord': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			hostname: z.string(),
			integration_token_uuid: z
				.union([z.string(), z.number().int()])
				.optional(),
			address: z.string().optional(),
		}),
	}),
	'services.getDns': z.strictObject({ uuid: pathId }),
	'services.createDnsRecord': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			hostname: z.string(),
			integration_token_uuid: z
				.union([z.string(), z.number().int()])
				.optional(),
			address: z.string().optional(),
		}),
	}),
	'applications.replaceDnsRecord': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			hostname: z.string(),
			integration_token_uuid: z
				.union([z.string(), z.number().int()])
				.optional(),
			record_id: z.union([z.string(), z.number().int()]),
			current: z.string(),
			address: z.string().optional(),
		}),
	}),
	'services.replaceDnsRecord': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			hostname: z.string(),
			integration_token_uuid: z
				.union([z.string(), z.number().int()])
				.optional(),
			record_id: z.union([z.string(), z.number().int()]),
			current: z.string(),
			address: z.string().optional(),
		}),
	}),
	'applications.releaseDnsRecord': z.strictObject({
		uuid: pathId,
		hostname: pathId,
		delete_record: z.boolean().optional(),
	}),
	'services.releaseDnsRecord': z.strictObject({
		uuid: pathId,
		hostname: pathId,
		delete_record: z.boolean().optional(),
	}),
	'hetzner.listLocations': z.strictObject({
		cloud_provider_token_uuid: z
			.union([z.string(), z.number().int()])
			.optional(),
		cloud_provider_token_id: z.union([z.string(), z.number().int()]).optional(),
	}),
	'hetzner.listServerTypes': z.strictObject({
		location: z.string().optional(),
		cloud_provider_token_uuid: z
			.union([z.string(), z.number().int()])
			.optional(),
		cloud_provider_token_id: z.union([z.string(), z.number().int()]).optional(),
	}),
	'hetzner.listImages': z.strictObject({
		cloud_provider_token_uuid: z
			.union([z.string(), z.number().int()])
			.optional(),
		cloud_provider_token_id: z.union([z.string(), z.number().int()]).optional(),
	}),
	'hetzner.listSshKeys': z.strictObject({
		cloud_provider_token_uuid: z
			.union([z.string(), z.number().int()])
			.optional(),
		cloud_provider_token_id: z.union([z.string(), z.number().int()]).optional(),
	}),
	'hetzner.listFirewalls': z.strictObject({
		cloud_provider_token_uuid: z
			.union([z.string(), z.number().int()])
			.optional(),
		cloud_provider_token_id: z.union([z.string(), z.number().int()]).optional(),
	}),
	'hetzner.listNetworks': z.strictObject({
		cloud_provider_token_uuid: z
			.union([z.string(), z.number().int()])
			.optional(),
		cloud_provider_token_id: z.union([z.string(), z.number().int()]).optional(),
	}),
	'servers.createHetzner': z.strictObject({
		body: z.strictObject({
			cloud_provider_token_uuid: z
				.union([z.string(), z.number().int()])
				.optional(),
			cloud_provider_token_id: z
				.union([z.string(), z.number().int()])
				.optional(),
			location: z.string(),
			server_type: z.string(),
			image: z.number().int(),
			name: z.string().optional(),
			private_key_uuid: z.union([z.string(), z.number().int()]),
			enable_ipv4: z.boolean().optional(),
			enable_ipv6: z.boolean().optional(),
			enable_backups: z.boolean().optional(),
			hetzner_ssh_key_ids: z.array(z.number().int()).optional(),
			hetzner_firewall_ids: z.array(z.number().int()).optional(),
			hetzner_network_ids: z.array(z.number().int()).optional(),
			cloud_init_script: z.string().optional(),
			instant_validate: z.boolean().optional(),
		}),
	}),
	'api.disable': z.strictObject({}),
	'mcp.enable': z.strictObject({}),
	'mcp.disable': z.strictObject({}),
	'projects.list': z.strictObject({}),
	'projects.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'projects.get': z.strictObject({ uuid: pathId }),
	'projects.delete': z.strictObject({ uuid: pathId }),
	'projects.update': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'projects.getEnvironment': z.strictObject({
		uuid: pathId,
		environment_name_or_uuid: pathId,
	}),
	'projects.listEnvironments': z.strictObject({ uuid: pathId }),
	'projects.createEnvironment': z.strictObject({
		uuid: pathId,
		body: z.strictObject({ name: z.string().optional() }),
	}),
	'projects.deleteEnvironment': z.strictObject({
		uuid: pathId,
		environment_name_or_uuid: pathId,
	}),
	'projects.updateEnvironment': z.strictObject({
		uuid: pathId,
		environment_name_or_uuid: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'resources.list': z.strictObject({}),
	'applications.listScheduledTasks': z.strictObject({
		uuid: pathId,
	}),
	'applications.createScheduledTask': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			name: z.string(),
			command: z.string(),
			frequency: z.string(),
			container: z.string().nullish(),
			timeout: z.number().int().optional(),
			use_shell: z.boolean().optional(),
			enabled: z.boolean().optional(),
		}),
	}),
	'applications.deleteScheduledTask': z.strictObject({
		uuid: pathId,
		task_uuid: pathId,
	}),
	'applications.updateScheduledTask': z.strictObject({
		uuid: pathId,
		task_uuid: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			command: z.string().optional(),
			frequency: z.string().optional(),
			container: z.string().nullish(),
			timeout: z.number().int().optional(),
			use_shell: z.boolean().optional(),
			enabled: z.boolean().optional(),
		}),
	}),
	'applications.listTaskExecutions': z.strictObject({
		uuid: pathId,
		task_uuid: pathId,
	}),
	'services.listScheduledTasks': z.strictObject({ uuid: pathId }),
	'services.createScheduledTask': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			name: z.string(),
			command: z.string(),
			frequency: z.string(),
			container: z.string().nullish(),
			timeout: z.number().int().optional(),
			use_shell: z.boolean().optional(),
			enabled: z.boolean().optional(),
		}),
	}),
	'services.deleteScheduledTask': z.strictObject({
		uuid: pathId,
		task_uuid: pathId,
	}),
	'services.updateScheduledTask': z.strictObject({
		uuid: pathId,
		task_uuid: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			command: z.string().optional(),
			frequency: z.string().optional(),
			container: z.string().nullish(),
			timeout: z.number().int().optional(),
			use_shell: z.boolean().optional(),
			enabled: z.boolean().optional(),
		}),
	}),
	'services.listTaskExecutions': z.strictObject({
		uuid: pathId,
		task_uuid: pathId,
	}),
	'resources.getSecretSource': z.strictObject({
		resource_type: pathId,
		uuid: pathId,
	}),
	'resources.listSecretKeys': z.strictObject({
		resource_type: pathId,
		uuid: pathId,
	}),
	'servers.getDockerCleanup': z.strictObject({ uuid: pathId }),
	'servers.updateDockerCleanup': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			docker_cleanup_frequency: z.string().optional(),
			docker_cleanup_threshold: z.number().int().optional(),
			force_docker_cleanup: z.boolean().optional(),
			delete_unused_volumes: z.boolean().optional(),
			delete_unused_networks: z.boolean().optional(),
			disable_application_image_retention: z.boolean().optional(),
		}),
	}),
	'servers.runDockerCleanup': z.strictObject({
		uuid: pathId,
		body: z
			.strictObject({
				delete_unused_volumes: z.boolean().optional(),
				delete_unused_networks: z.boolean().optional(),
			})
			.optional(),
	}),
	'servers.listCleanupExecutions': z.strictObject({ uuid: pathId }),
	'servers.getProxy': z.strictObject({ uuid: pathId }),
	'servers.updateProxy': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			redirect_enabled: z.boolean().optional(),
			redirect_url: z.string().nullish(),
			proxy_error_page: z.string().nullish(),
			generate_exact_labels: z.boolean().optional(),
			traefik_certificate_resolver: z.string().nullish(),
			proxy_type: z.enum(['traefik', 'caddy', 'nginx', 'none']).optional(),
		}),
	}),
	'servers.restartProxy': z.strictObject({ uuid: pathId }),
	'servers.getSentinel': z.strictObject({ uuid: pathId }),
	'servers.list': z.strictObject({}),
	'servers.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			ip: z.string().optional(),
			port: z.number().int().optional(),
			user: z.string().optional(),
			private_key_uuid: z.union([z.string(), z.number().int()]).optional(),
			server_role: z.enum(['deployment', 'build', 'both']).optional(),
			is_build_server: z.boolean().optional(),
			instant_validate: z.boolean().optional(),
			proxy_type: z.enum(['traefik', 'caddy', 'none']).optional(),
			ssh_host_key: z.string().optional(),
		}),
	}),
	'servers.get': z.strictObject({ uuid: pathId }),
	'servers.delete': z.strictObject({
		uuid: pathId,
		force: z.boolean().optional(),
		delete_from_provider: z.boolean().optional(),
		remove_ssh_key: z.boolean().optional(),
		remove_resources_from_server: z.boolean().optional(),
	}),
	'servers.update': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			ip: z.string().optional(),
			port: z.number().int().optional(),
			user: z.string().optional(),
			private_key_uuid: z.union([z.string(), z.number().int()]).optional(),
			server_role: z.enum(['deployment', 'build', 'both']).optional(),
			is_build_server: z.boolean().optional(),
			instant_validate: z.boolean().optional(),
			proxy_type: z.enum(['traefik', 'caddy', 'none']).optional(),
			concurrent_builds: z.number().int().optional(),
			dynamic_timeout: z.number().int().optional(),
			deployment_queue_limit: z.number().int().optional(),
			server_disk_usage_notification_threshold: z.number().int().optional(),
			server_disk_usage_check_frequency: z.string().optional(),
			server_disk_usage_notification_interval_hours: z
				.number()
				.int()
				.optional(),
			connection_timeout: z.number().int().optional(),
			wildcard_domain: z.string().nullish(),
			public_ipv4: z.string().nullish(),
			public_ipv6: z.string().nullish(),
			server_timezone: z.string().optional(),
			backup_compression_cpu_percentage: z.number().int().optional(),
		}),
	}),
	'servers.listResources': z.strictObject({ uuid: pathId }),
	'servers.listDomains': z.strictObject({ uuid: pathId }),
	'servers.validateOrInstall': z.strictObject({
		uuid: pathId,
		body: z.strictObject({ install: z.boolean().optional() }).optional(),
	}),
	'servers.resetHostKey': z.strictObject({
		uuid: pathId,
		body: z.strictObject({ ssh_host_key: z.string().optional() }).optional(),
	}),
	'services.listApps': z.strictObject({
		uuid: pathId,
	}),
	'services.getApp': z.strictObject({
		uuid: pathId,
		app_uuid: pathId,
	}),
	'services.updateApp': z.strictObject({
		uuid: pathId,
		app_uuid: pathId,
		force_domain_override: z.boolean().optional(),
		body: z
			.strictObject({
				url: z.string().nullish(),
				noindex_domains: z.array(z.string()).nullish(),
				human_name: z.string().nullish(),
				description: z.string().nullish(),
				image: z.string().nullish(),
				exclude_from_status: z.boolean().nullish(),
				is_log_drain_enabled: z.boolean().nullish(),
				is_gzip_enabled: z.boolean().nullish(),
				traefik_certificate_resolver: z.string().nullish(),
				is_stripprefix_enabled: z.boolean().nullish(),
				is_force_https_enabled: z.boolean().nullish(),
				is_permanent_redirect_enabled: z.boolean().nullish(),
				redirect: z.enum(['both', 'www', 'non-www']).optional(),
				max_restart_count: z.number().int().nullish(),
			})
			.optional(),
	}),
	'services.getAppLogs': z.strictObject({
		uuid: pathId,
		app_uuid: pathId,
		since: z.string().optional(),
		until: z.string().optional(),
		lines: z.union([z.number().int(), z.enum(['all'])]).optional(),
	}),
	'services.startApp': z.strictObject({
		uuid: pathId,
		app_uuid: pathId,
		force: z.boolean().optional(),
		latest: z.boolean().optional(),
	}),
	'services.restartApp': z.strictObject({
		uuid: pathId,
		app_uuid: pathId,
	}),
	'services.stopApp': z.strictObject({
		uuid: pathId,
		app_uuid: pathId,
	}),
	'services.listDatabases': z.strictObject({
		uuid: pathId,
	}),
	'services.getDatabase': z.strictObject({
		uuid: pathId,
		database_uuid: pathId,
	}),
	'services.updateDatabase': z.strictObject({
		uuid: pathId,
		database_uuid: pathId,
		body: z
			.strictObject({
				human_name: z.string().nullish(),
				description: z.string().nullish(),
				image: z.string().optional(),
				exclude_from_status: z.boolean().optional(),
				is_log_drain_enabled: z.boolean().optional(),
				is_public: z.boolean().optional(),
				public_port: z.number().int().nullish(),
				public_port_timeout: z.number().int().nullish(),
			})
			.optional(),
	}),
	'services.getDatabaseLogs': z.strictObject({
		uuid: pathId,
		database_uuid: pathId,
		since: z.string().optional(),
		until: z.string().optional(),
		lines: z.union([z.number().int(), z.enum(['all'])]).optional(),
	}),
	'services.startDatabase': z.strictObject({
		uuid: pathId,
		database_uuid: pathId,
		force: z.boolean().optional(),
		latest: z.boolean().optional(),
	}),
	'services.restartDatabase': z.strictObject({
		uuid: pathId,
		database_uuid: pathId,
	}),
	'services.stopDatabase': z.strictObject({
		uuid: pathId,
		database_uuid: pathId,
	}),
	'services.list': z.strictObject({}),
	'services.create': z.strictObject({
		body: z.strictObject({
			type: z.string().optional(),
			name: z.string().optional(),
			description: z.string().nullish(),
			project_uuid: z.union([z.string(), z.number().int()]),
			environment_name: z.string().optional(),
			environment_uuid: z.union([z.string(), z.number().int()]).optional(),
			server_uuid: z.union([z.string(), z.number().int()]),
			destination_uuid: z.union([z.string(), z.number().int()]).optional(),
			instant_deploy: z.boolean().optional(),
			docker_compose_raw: z.string().optional(),
			connect_to_docker_network: z.boolean().optional(),
			urls: z
				.array(
					z.strictObject({
						name: z.string().optional(),
						url: z.string().optional(),
					}),
				)
				.optional(),
			force_domain_override: z.boolean().optional(),
			is_container_label_escape_enabled: z.boolean().optional(),
			redact_all_env_values_in_logs: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
		}),
	}),
	'services.get': z.strictObject({ uuid: pathId }),
	'services.delete': z.strictObject({
		uuid: pathId,
		delete_configurations: z.boolean().optional(),
		delete_volumes: z.boolean().optional(),
		docker_cleanup: z.boolean().optional(),
		delete_connected_networks: z.boolean().optional(),
		delete_backups: z.boolean().optional(),
	}),
	'services.update': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			instant_deploy: z.boolean().optional(),
			connect_to_docker_network: z.boolean().optional(),
			docker_compose_raw: z.string().optional(),
			urls: z
				.array(
					z.strictObject({
						name: z.string().optional(),
						url: z.string().optional(),
					}),
				)
				.optional(),
			force_domain_override: z.boolean().optional(),
			is_container_label_escape_enabled: z.boolean().optional(),
			redact_all_env_values_in_logs: z.boolean().optional(),
			include_coolify_default_variables: z.boolean().optional(),
		}),
	}),
	'services.getLogs': z.strictObject({
		uuid: pathId,
		sub_service_name: z.string(),
		since: z.string().optional(),
		until: z.string().optional(),
		lines: z.union([z.number().int(), z.enum(['all'])]).optional(),
		show_timestamps: z.boolean().optional(),
	}),
	'services.move': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			environment_uuid: z.union([z.string(), z.number().int()]),
		}),
	}),
	'services.start': z.strictObject({ uuid: pathId }),
	'services.stop': z.strictObject({
		uuid: pathId,
		docker_cleanup: z.boolean().optional(),
	}),
	'services.restart': z.strictObject({
		uuid: pathId,
		latest: z.boolean().optional(),
	}),
	'services.listStorage': z.strictObject({ uuid: pathId }),
	'services.createStorage': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			type: z.enum(['persistent', 'file']),
			resource_uuid: z.union([z.string(), z.number().int()]),
			name: z.string().optional(),
			mount_path: z.string(),
			content: z.string().nullish(),
			is_directory: z.boolean().optional(),
			fs_path: z.string().optional(),
		}),
	}),
	'services.updateStorage': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			uuid: z.union([z.string(), z.number().int()]).optional(),
			id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			type: z.enum(['persistent', 'file']),
			is_preview_suffix_enabled: z.boolean().optional(),
			name: z.string().optional(),
			mount_path: z.string().optional(),
			content: z.string().nullish(),
		}),
	}),
	'services.deleteStorage': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
	}),
	'services.listTags': z.strictObject({ uuid: pathId }),
	'services.addTag': z.strictObject({
		uuid: pathId,
		body: z.strictObject({
			tag_name: z.string().optional(),
			tag_names: z.array(z.string()).optional(),
		}),
	}),
	'tags.list': z.strictObject({}),
	'tags.create': z.strictObject({
		body: z.strictObject({ name: z.string() }),
	}),
	'tags.delete': z.strictObject({ uuid: pathId }),
	'tags.update': z.strictObject({
		uuid: pathId,
		body: z.strictObject({ name: z.string() }),
	}),
	'teams.list': z.strictObject({}),
	'teams.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'teams.listMembers': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'teams.getCurrent': z.strictObject({}),
	'teams.updateCurrent': z.strictObject({
		body: z.strictObject({
			is_build_server_fallback_enabled: z.boolean().optional(),
			scan_images_on_new_servers: z.boolean().optional(),
		}),
	}),
	'teams.listCurrentMembers': z.strictObject({}),
	'applications.setBackupSchedule': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
		body: z.strictObject({
			frequency: z.string(),
			enabled: z.boolean().optional(),
			save_s3: z.boolean().optional(),
			disable_local_backup: z.boolean().optional(),
			stop_during_backup: z.boolean().optional(),
			s3_storage_uuid: z.union([z.string(), z.number().int()]).optional(),
			s3_storage_uuids: z.array(z.string()).optional(),
			retention_amount_locally: z.number().int().optional(),
			retention_days_locally: z.number().int().optional(),
			retention_max_storage_locally: z.number().optional(),
			retention_amount_s3: z.number().int().optional(),
			retention_days_s3: z.number().int().optional(),
			retention_max_storage_s3: z.number().optional(),
			timeout: z.number().int().optional(),
			missing_backup_notification_days: z.number().int().optional(),
		}),
	}),
	'databases.setBackupSchedule': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
		body: z.strictObject({
			frequency: z.string(),
			enabled: z.boolean().optional(),
			save_s3: z.boolean().optional(),
			disable_local_backup: z.boolean().optional(),
			stop_during_backup: z.boolean().optional(),
			s3_storage_uuid: z.union([z.string(), z.number().int()]).optional(),
			s3_storage_uuids: z.array(z.string()).optional(),
			retention_amount_locally: z.number().int().optional(),
			retention_days_locally: z.number().int().optional(),
			retention_max_storage_locally: z.number().optional(),
			retention_amount_s3: z.number().int().optional(),
			retention_days_s3: z.number().int().optional(),
			retention_max_storage_s3: z.number().optional(),
			timeout: z.number().int().optional(),
			missing_backup_notification_days: z.number().int().optional(),
		}),
	}),
	'services.setBackupSchedule': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
		body: z.strictObject({
			frequency: z.string(),
			enabled: z.boolean().optional(),
			save_s3: z.boolean().optional(),
			disable_local_backup: z.boolean().optional(),
			stop_during_backup: z.boolean().optional(),
			s3_storage_uuid: z.union([z.string(), z.number().int()]).optional(),
			s3_storage_uuids: z.array(z.string()).optional(),
			retention_amount_locally: z.number().int().optional(),
			retention_days_locally: z.number().int().optional(),
			retention_max_storage_locally: z.number().optional(),
			retention_amount_s3: z.number().int().optional(),
			retention_days_s3: z.number().int().optional(),
			retention_max_storage_s3: z.number().optional(),
			timeout: z.number().int().optional(),
			missing_backup_notification_days: z.number().int().optional(),
		}),
	}),
	'applications.listStorageBackups': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'databases.listStorageBackups': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'services.listStorageBackups': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'applications.runStorageBackup': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
	}),
	'databases.runStorageBackup': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
	}),
	'services.runStorageBackup': z.strictObject({
		uuid: pathId,
		storage_uuid: pathId,
	}),
	'vulnerabilities.list': z.strictObject({
		status: z.string().optional(),
	}),
	'applications.listVulnerabilities': z.strictObject({
		uuid: pathId,
		state: z.string().optional(),
		severity: z.string().optional(),
		image: z.string().optional(),
		search: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'services.listVulnerabilities': z.strictObject({
		uuid: pathId,
		state: z.string().optional(),
		severity: z.string().optional(),
		image: z.string().optional(),
		search: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'databases.listVulnerabilities': z.strictObject({
		uuid: pathId,
		state: z.string().optional(),
		severity: z.string().optional(),
		image: z.string().optional(),
		search: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
};
export const coolifyEndpointOutputSchemas = {
	'applications.listPreviews': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			pull_request_id: z.union([z.string(), z.number()]).nullish(),
			pull_request_html_url: z.string().nullish(),
			git_type: z.string().nullish(),
			status: z.string().nullish(),
			domains: z.string().nullish(),
			domain_port_overrides: z.record(z.string(), z.json()).nullish(),
			docker_registry_image_tag: z.string().nullish(),
			last_online_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'applications.createPreview': z
		.looseObject({
			message: z.string().nullish(),
			deployment_uuid: z.union([z.string(), z.number()]).nullish(),
			preview: z
				.looseObject({
					uuid: z.union([z.string(), z.number()]).nullish(),
					pull_request_id: z.union([z.string(), z.number()]).nullish(),
					pull_request_html_url: z.string().nullish(),
					git_type: z.string().nullish(),
					status: z.string().nullish(),
					domains: z.string().nullish(),
					domain_port_overrides: z.record(z.string(), z.json()).nullish(),
					docker_registry_image_tag: z.string().nullish(),
					last_online_at: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.getPreview': z.looseObject({
		uuid: z.union([z.string(), z.number()]).nullish(),
		pull_request_id: z.union([z.string(), z.number()]).nullish(),
		pull_request_html_url: z.string().nullish(),
		git_type: z.string().nullish(),
		status: z.string(),
		domains: z.string().nullish(),
		domain_port_overrides: z.record(z.string(), z.json()).nullish(),
		docker_registry_image_tag: z.string().nullish(),
		last_online_at: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'applications.deletePreview': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.list': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			description: z.string().nullish(),
			repository_project_id: z.union([z.string(), z.number()]).nullish(),
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			fqdn: z.string().nullish(),
			noindex_domains: z.array(z.string()).nullish(),
			git_branch: z.string().nullish(),
			git_commit_sha: z.string().nullish(),
			git_full_url: z.string().nullish(),
			git_ssh_known_hosts: z.string().nullish(),
			git_https_username: z.string().nullish(),
			docker_registry_image_name: z.string().nullish(),
			docker_registry_image_tag: z.string().nullish(),
			build_pack: z.string().nullish(),
			static_image: z.string().nullish(),
			install_command: z.string().nullish(),
			build_command: z.string().nullish(),
			start_command: z.string().nullish(),
			ports_exposes: z.string().nullish(),
			ports_mappings: z.string().nullish(),
			custom_network_aliases: z.string().nullish(),
			base_directory: z.string().nullish(),
			publish_directory: z.string().nullish(),
			health_check_enabled: z.boolean().nullish(),
			health_check_path: z.string().nullish(),
			health_check_port: z.string().nullish(),
			health_check_host: z.string().nullish(),
			health_check_method: z.string().nullish(),
			health_check_return_code: numeric.nullish(),
			health_check_scheme: z.string().nullish(),
			health_check_response_text: z.string().nullish(),
			health_check_interval: numeric.nullish(),
			health_check_timeout: numeric.nullish(),
			health_check_retries: numeric.nullish(),
			health_check_start_period: numeric.nullish(),
			health_check_type: z.string().nullish(),
			health_check_command: z.string().nullish(),
			limits_memory: z.string().nullish(),
			limits_memory_swap: z.string().nullish(),
			limits_memory_swappiness: numeric.nullish(),
			limits_memory_reservation: z.string().nullish(),
			limits_cpus: z.string().nullish(),
			limits_cpuset: z.string().nullish(),
			limits_cpu_shares: numeric.nullish(),
			status: z.string().nullish(),
			preview_url_template: z.string().nullish(),
			max_restart_count: numeric.nullish(),
			destination_type: z.string().nullish(),
			destination_id: z.union([z.string(), z.number()]).nullish(),
			source_id: z.union([z.string(), z.number()]).nullish(),
			environment_id: z.union([z.string(), z.number()]).nullish(),
			dockerfile_location: z.string().nullish(),
			custom_labels: z.string().nullish(),
			dockerfile_target_build: z.string().nullish(),
			swarm_replicas: numeric.nullish(),
			swarm_placement_constraints: z.string().nullish(),
			custom_docker_run_options: z.string().nullish(),
			post_deployment_command: z.string().nullish(),
			post_deployment_command_container: z.string().nullish(),
			pre_deployment_command: z.string().nullish(),
			pre_deployment_command_container: z.string().nullish(),
			watch_paths: z.string().nullish(),
			custom_healthcheck_found: z.boolean().nullish(),
			redirect: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			compose_parsing_version: z.string().nullish(),
			custom_nginx_configuration: z.string().nullish(),
			is_http_basic_auth_enabled: z.boolean().nullish(),
			http_basic_auth_username: z.string().nullish(),
			http_basic_auth_hash_algorithm: z.string().nullish(),
			http_basic_auth_bcrypt_cost: numeric.nullish(),
			http_basic_auth_argon2id_memory_cost: numeric.nullish(),
			http_basic_auth_argon2id_time_cost: numeric.nullish(),
			settings: z.looseObject({}).nullish(),
		}),
	),
	'applications.createPublic': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
	}),
	'applications.createFromGitHub': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
	}),
	'applications.createFromGitea': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
	}),
	'applications.createWithDeployKey': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
	}),
	'applications.createFromDockerfile': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
	}),
	'applications.createFromDockerImage': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
	}),
	'applications.get': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		description: z.string().nullish(),
		repository_project_id: z.union([z.string(), z.number()]).nullish(),
		uuid: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		fqdn: z.string().nullish(),
		noindex_domains: z.array(z.string()).nullish(),
		git_branch: z.string().nullish(),
		git_commit_sha: z.string().nullish(),
		git_full_url: z.string().nullish(),
		git_ssh_known_hosts: z.string().nullish(),
		git_https_username: z.string().nullish(),
		docker_registry_image_name: z.string().nullish(),
		docker_registry_image_tag: z.string().nullish(),
		build_pack: z.string().nullish(),
		static_image: z.string().nullish(),
		install_command: z.string().nullish(),
		build_command: z.string().nullish(),
		start_command: z.string().nullish(),
		ports_exposes: z.string().nullish(),
		ports_mappings: z.string().nullish(),
		custom_network_aliases: z.string().nullish(),
		base_directory: z.string().nullish(),
		publish_directory: z.string().nullish(),
		health_check_enabled: z.boolean().nullish(),
		health_check_path: z.string().nullish(),
		health_check_port: z.string().nullish(),
		health_check_host: z.string().nullish(),
		health_check_method: z.string().nullish(),
		health_check_return_code: numeric.nullish(),
		health_check_scheme: z.string().nullish(),
		health_check_response_text: z.string().nullish(),
		health_check_interval: numeric.nullish(),
		health_check_timeout: numeric.nullish(),
		health_check_retries: numeric.nullish(),
		health_check_start_period: numeric.nullish(),
		health_check_type: z.string().nullish(),
		health_check_command: z.string().nullish(),
		limits_memory: z.string().nullish(),
		limits_memory_swap: z.string().nullish(),
		limits_memory_swappiness: numeric.nullish(),
		limits_memory_reservation: z.string().nullish(),
		limits_cpus: z.string().nullish(),
		limits_cpuset: z.string().nullish(),
		limits_cpu_shares: numeric.nullish(),
		status: z.string(),
		preview_url_template: z.string().nullish(),
		max_restart_count: numeric.nullish(),
		destination_type: z.string().nullish(),
		destination_id: z.union([z.string(), z.number()]).nullish(),
		source_id: z.union([z.string(), z.number()]).nullish(),
		environment_id: z.union([z.string(), z.number()]).nullish(),
		dockerfile_location: z.string().nullish(),
		custom_labels: z.string().nullish(),
		dockerfile_target_build: z.string().nullish(),
		swarm_replicas: numeric.nullish(),
		swarm_placement_constraints: z.string().nullish(),
		custom_docker_run_options: z.string().nullish(),
		post_deployment_command: z.string().nullish(),
		post_deployment_command_container: z.string().nullish(),
		pre_deployment_command: z.string().nullish(),
		pre_deployment_command_container: z.string().nullish(),
		watch_paths: z.string().nullish(),
		custom_healthcheck_found: z.boolean().nullish(),
		redirect: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		deleted_at: z.string().nullish(),
		compose_parsing_version: z.string().nullish(),
		custom_nginx_configuration: z.string().nullish(),
		is_http_basic_auth_enabled: z.boolean().nullish(),
		http_basic_auth_username: z.string().nullish(),
		http_basic_auth_hash_algorithm: z.string().nullish(),
		http_basic_auth_bcrypt_cost: numeric.nullish(),
		http_basic_auth_argon2id_memory_cost: numeric.nullish(),
		http_basic_auth_argon2id_time_cost: numeric.nullish(),
		settings: z
			.looseObject({
				is_static: z.boolean().nullish(),
				is_git_submodules_enabled: z.boolean().nullish(),
				is_git_lfs_enabled: z.boolean().nullish(),
				is_auto_deploy_enabled: z.boolean().nullish(),
				is_force_https_enabled: z.boolean().nullish(),
				is_debug_enabled: z.boolean().nullish(),
				is_preview_deployments_enabled: z.boolean().nullish(),
				is_log_drain_enabled: z.boolean().nullish(),
				is_gpu_enabled: z.boolean().nullish(),
				gpu_driver: z.string().nullish(),
				gpu_count: z.string().nullish(),
				gpu_device_ids: z.string().nullish(),
				gpu_options: z.string().nullish(),
				is_include_timestamps: z.boolean().nullish(),
				is_swarm_only_worker_nodes: z.boolean().nullish(),
				is_raw_compose_deployment_enabled: z.boolean().nullish(),
				is_build_server_enabled: z.boolean().nullish(),
				is_consistent_container_name_enabled: z.boolean().nullish(),
				is_gzip_enabled: z.boolean().nullish(),
				traefik_certificate_resolver: z.string().nullish(),
				is_stripprefix_enabled: z.boolean().nullish(),
				is_permanent_redirect_enabled: z.boolean().nullish(),
				connect_to_docker_network: z.boolean().nullish(),
				custom_internal_name: z.string().nullish(),
				custom_container_name_prefix: z.string().nullish(),
				is_container_label_escape_enabled: z.boolean().nullish(),
				is_env_sorting_enabled: z.boolean().nullish(),
				include_coolify_default_variables: z.boolean().nullish(),
				is_container_label_readonly_enabled: z.boolean().nullish(),
				is_preserve_repository_enabled: z.boolean().nullish(),
				disable_build_cache: z.boolean().nullish(),
				is_spa: z.boolean().nullish(),
				is_git_shallow_clone_enabled: z.boolean().nullish(),
				is_pr_deployments_public_enabled: z.boolean().nullish(),
				redact_all_env_values_in_logs: z.boolean().nullish(),
				inject_build_args_to_dockerfile: z.boolean().nullish(),
				include_source_commit_in_build: z.boolean().nullish(),
				include_network_hosts_in_build: z.boolean().nullish(),
				docker_images_to_keep: numeric.nullish(),
				stop_grace_period: numeric.nullish(),
				rolling_update_drain_seconds: numeric.nullish(),
			})
			.nullish(),
	}),
	'applications.delete': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.update': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
	}),
	'applications.getLogs': z
		.looseObject({
			logs: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.getPreviewLogs': z
		.looseObject({
			logs: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.start': z
		.looseObject({
			message: z.string().nullish(),
			deployment_uuid: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.stop': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'applications.restart': z
		.looseObject({
			message: z.string().nullish(),
			deployment_uuid: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.move': z.looseObject({
		message: z.string().nullish(),
		uuid: z.union([z.string(), z.number()]),
		project_uuid: z.union([z.string(), z.number()]).nullish(),
		environment_uuid: z.union([z.string(), z.number()]).nullish(),
	}),
	'applications.listStorage': z
		.looseObject({
			persistent_storages: z.array(z.record(z.string(), z.json())).nullish(),
			file_storages: z.array(z.record(z.string(), z.json())).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.createStorage': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'applications.updateStorage': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'applications.deleteStorage': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.listTags': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'applications.addTag': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'applications.clone': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		message: z.string().nullish(),
	}),
	'applications.listRollbackImages': z
		.looseObject({
			current: z.string().nullish(),
			images: z
				.array(z.looseObject({ created_at: z.string().nullish() }))
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'images'),
			'Expected images collection',
		),
	'applications.rollBack': z
		.looseObject({
			message: z.string().nullish(),
			deployment_uuid: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.list': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			database_type: z.string().nullish(),
			image: z.string().nullish(),
			status: z.string().nullish(),
			server_status: z.boolean().nullish(),
			environment_id: z.union([z.string(), z.number()]).nullish(),
			environment: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				})
				.nullish(),
			destination_id: z.union([z.string(), z.number()]).nullish(),
			destination_type: z.string().nullish(),
			destination: z
				.looseObject({
					uuid: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				})
				.nullish(),
			is_public: z.boolean().nullish(),
			public_port: numeric.nullish(),
			public_port_timeout: numeric.nullish(),
			ports_mappings: z.string().nullish(),
			enable_ssl: z.boolean().nullish(),
			ssl_mode: z.string().nullish(),
			internal_db_url: z.string().nullish(),
			external_db_url: z.string().nullish(),
			init_scripts: z.array(z.json()).nullish(),
			custom_docker_run_options: z.string().nullish(),
			is_log_drain_enabled: z.boolean().nullish(),
			is_include_timestamps: z.boolean().nullish(),
			include_coolify_default_variables: z.boolean().nullish(),
			redact_all_env_values_in_logs: z.boolean().nullish(),
			health_check_enabled: z.boolean().nullish(),
			health_check_interval: numeric.nullish(),
			health_check_timeout: numeric.nullish(),
			health_check_retries: numeric.nullish(),
			health_check_start_period: numeric.nullish(),
			limits_memory: z.string().nullish(),
			limits_memory_swap: z.string().nullish(),
			limits_memory_swappiness: numeric.nullish(),
			limits_memory_reservation: z.string().nullish(),
			limits_cpus: z.string().nullish(),
			limits_cpuset: z.string().nullish(),
			limits_cpu_shares: numeric.nullish(),
			restart_count: numeric.nullish(),
			last_restart_at: z.string().nullish(),
			last_restart_type: z.string().nullish(),
			last_online_at: z.string().nullish(),
			started_at: z.string().nullish(),
			backup_configs: z.array(z.json()).nullish(),
			postgres_db: z.string().nullish(),
			postgres_initdb_args: z.string().nullish(),
			postgres_host_auth_method: z.string().nullish(),
			postgres_conf: z.string().nullish(),
			redis_conf: z.string().nullish(),
			mongo_initdb_root_username: z.string().nullish(),
			mongo_initdb_database: z.string().nullish(),
			mongo_conf: z.string().nullish(),
			mysql_user: z.string().nullish(),
			mysql_database: z.string().nullish(),
			mysql_conf: z.string().nullish(),
			mariadb_user: z.string().nullish(),
			mariadb_database: z.string().nullish(),
			mariadb_conf: z.string().nullish(),
			keydb_conf: z.string().nullish(),
			clickhouse_admin_user: z.string().nullish(),
			clickhouse_db: z.string().nullish(),
			sqlite_databases: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
		}),
	),
	'databases.listBackups': z.array(
		z.looseObject({
			uuid: z.string().nullish(),
			frequency: z.string().nullish(),
			enabled: z.boolean().nullish(),
		}),
	),
	'databases.scheduleBackup': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		message: z.string().nullish(),
	}),
	'databases.get': z.looseObject({
		uuid: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		database_type: z.string().nullish(),
		image: z.string().nullish(),
		status: z.string(),
		server_status: z.boolean().nullish(),
		environment_id: z.union([z.string(), z.number()]).nullish(),
		environment: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				project_id: z.union([z.string(), z.number()]).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				description: z.string().nullish(),
			})
			.nullish(),
		destination_id: z.union([z.string(), z.number()]).nullish(),
		destination_type: z.string().nullish(),
		destination: z
			.looseObject({
				uuid: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				network: z.string().nullish(),
				server_id: z.union([z.string(), z.number()]).nullish(),
				server: z
					.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						uuid: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						ip: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			})
			.nullish(),
		is_public: z.boolean().nullish(),
		public_port: numeric.nullish(),
		public_port_timeout: numeric.nullish(),
		ports_mappings: z.string().nullish(),
		enable_ssl: z.boolean().nullish(),
		ssl_mode: z.string().nullish(),
		internal_db_url: z.string().nullish(),
		external_db_url: z.string().nullish(),
		init_scripts: z.array(z.looseObject({})).nullish(),
		custom_docker_run_options: z.string().nullish(),
		is_log_drain_enabled: z.boolean().nullish(),
		is_include_timestamps: z.boolean().nullish(),
		include_coolify_default_variables: z.boolean().nullish(),
		redact_all_env_values_in_logs: z.boolean().nullish(),
		health_check_enabled: z.boolean().nullish(),
		health_check_interval: numeric.nullish(),
		health_check_timeout: numeric.nullish(),
		health_check_retries: numeric.nullish(),
		health_check_start_period: numeric.nullish(),
		limits_memory: z.string().nullish(),
		limits_memory_swap: z.string().nullish(),
		limits_memory_swappiness: numeric.nullish(),
		limits_memory_reservation: z.string().nullish(),
		limits_cpus: z.string().nullish(),
		limits_cpuset: z.string().nullish(),
		limits_cpu_shares: numeric.nullish(),
		restart_count: numeric.nullish(),
		last_restart_at: z.string().nullish(),
		last_restart_type: z.string().nullish(),
		last_online_at: z.string().nullish(),
		started_at: z.string().nullish(),
		backup_configs: z.array(z.record(z.string(), z.json())).nullish(),
		postgres_db: z.string().nullish(),
		postgres_initdb_args: z.string().nullish(),
		postgres_host_auth_method: z.string().nullish(),
		postgres_conf: z.string().nullish(),
		redis_conf: z.string().nullish(),
		mongo_initdb_root_username: z.string().nullish(),
		mongo_initdb_database: z.string().nullish(),
		mongo_conf: z.string().nullish(),
		mysql_user: z.string().nullish(),
		mysql_database: z.string().nullish(),
		mysql_conf: z.string().nullish(),
		mariadb_user: z.string().nullish(),
		mariadb_database: z.string().nullish(),
		mariadb_conf: z.string().nullish(),
		keydb_conf: z.string().nullish(),
		clickhouse_admin_user: z.string().nullish(),
		clickhouse_db: z.string().nullish(),
		sqlite_databases: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		deleted_at: z.string().nullish(),
	}),
	'databases.delete': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'databases.deleteBackupSchedule': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.getLogs': z
		.looseObject({
			logs: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.deleteBackupExecution': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.listBackupExecutions': z
		.looseObject({
			executions: z
				.array(
					z.looseObject({
						uuid: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'executions'),
			'Expected executions collection',
		),
	'databases.move': z.looseObject({
		message: z.string().nullish(),
		uuid: z.union([z.string(), z.number()]),
		project_uuid: z.union([z.string(), z.number()]).nullish(),
		environment_uuid: z.union([z.string(), z.number()]).nullish(),
	}),
	'databases.start': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'databases.stop': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'databases.restart': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'databases.listStorage': z
		.looseObject({
			persistent_storages: z.array(z.record(z.string(), z.json())).nullish(),
			file_storages: z.array(z.record(z.string(), z.json())).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.createStorage': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'databases.updateStorage': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'databases.deleteStorage': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.listTags': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'databases.addTag': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'deployments.list': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			application_id: z.union([z.string(), z.number()]).nullish(),
			deployment_uuid: z.union([z.string(), z.number()]).nullish(),
			pull_request_id: z.union([z.string(), z.number()]).nullish(),
			docker_registry_image_tag: z.string().nullish(),
			configuration_hash: z.string().nullish(),
			configuration_snapshot: z.record(z.string(), z.json()).nullish(),
			configuration_diff: z.record(z.string(), z.json()).nullish(),
			force_rebuild: z.boolean().nullish(),
			commit: z.string().nullish(),
			status: z.string().nullish(),
			is_webhook: z.boolean().nullish(),
			is_api: z.boolean().nullish(),
			is_mcp: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			logs: z.string().nullish(),
			current_process_id: z.union([z.string(), z.number()]).nullish(),
			restart_only: z.boolean().nullish(),
			git_type: z.string().nullish(),
			server_id: z.union([z.string(), z.number()]).nullish(),
			application_name: z.string().nullish(),
			server_name: z.string().nullish(),
			deployment_url: z.string().nullish(),
			destination_id: z.union([z.string(), z.number()]).nullish(),
			only_this_server: z.boolean().nullish(),
			parent_deployment_uuid: z.union([z.string(), z.number()]).nullish(),
			rollback: z.boolean().nullish(),
			commit_message: z.string().nullish(),
		}),
	),
	'deployments.get': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		application_id: z.union([z.string(), z.number()]).nullish(),
		deployment_uuid: z.union([z.string(), z.number()]).nullish(),
		pull_request_id: z.union([z.string(), z.number()]).nullish(),
		docker_registry_image_tag: z.string().nullish(),
		configuration_hash: z.string().nullish(),
		configuration_snapshot: z.record(z.string(), z.json()).nullish(),
		configuration_diff: z.record(z.string(), z.json()).nullish(),
		force_rebuild: z.boolean().nullish(),
		commit: z.string().nullish(),
		status: z.string(),
		is_webhook: z.boolean().nullish(),
		is_api: z.boolean().nullish(),
		is_mcp: z.boolean().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		logs: z.string().nullish(),
		current_process_id: z.union([z.string(), z.number()]).nullish(),
		restart_only: z.boolean().nullish(),
		git_type: z.string().nullish(),
		server_id: z.union([z.string(), z.number()]).nullish(),
		application_name: z.string().nullish(),
		server_name: z.string().nullish(),
		deployment_url: z.string().nullish(),
		destination_id: z.union([z.string(), z.number()]).nullish(),
		only_this_server: z.boolean().nullish(),
		parent_deployment_uuid: z.union([z.string(), z.number()]).nullish(),
		rollback: z.boolean().nullish(),
		commit_message: z.string().nullish(),
	}),
	'deployments.cancel': z.looseObject({
		message: z.string().nullish(),
		deployment_uuid: z.union([z.string(), z.number()]).nullish(),
		status: z.string(),
	}),
	'deployments.trigger': z
		.looseObject({
			deployments: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'deployments.listByApp': z
		.looseObject({
			count: numeric.nullish(),
			deployments: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'deployments'),
			'Expected deployments collection',
		),
	'destinations.list': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			network: z.string().nullish(),
			type: z.string().nullish(),
			server_uuid: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'servers.listDestinations': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			network: z.string().nullish(),
			type: z.string().nullish(),
			server_uuid: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'servers.createDestination': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		network: z.string().nullish(),
		type: z.string().nullish(),
		server_uuid: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'destinations.get': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		network: z.string().nullish(),
		type: z.string().nullish(),
		server_uuid: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'destinations.delete': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'destinations.update': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		network: z.string().nullish(),
		type: z.string().nullish(),
		server_uuid: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'dns.listZones': z.array(
		z.looseObject({
			zone: z.string().nullish(),
			account_name: z.string().nullish(),
			managed_records_count: numeric.nullish(),
		}),
	),
	'applications.getDns': z
		.looseObject({
			default_address: z.string().nullish(),
			public_addresses: z.array(z.string()).nullish(),
			hostnames: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.createDnsRecord': z
		.looseObject({
			record: z
				.looseObject({
					uuid: z.union([z.string(), z.number()]).nullish(),
					hostname: z.string().nullish(),
					type: z.string().nullish(),
					address: z.string().nullish(),
					owned: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.getDns': z
		.looseObject({
			default_address: z.string().nullish(),
			public_addresses: z.array(z.string()).nullish(),
			hostnames: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.createDnsRecord': z
		.looseObject({
			record: z
				.looseObject({
					uuid: z.union([z.string(), z.number()]).nullish(),
					hostname: z.string().nullish(),
					type: z.string().nullish(),
					address: z.string().nullish(),
					owned: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.replaceDnsRecord': z
		.looseObject({
			record: z
				.looseObject({
					uuid: z.union([z.string(), z.number()]).nullish(),
					hostname: z.string().nullish(),
					type: z.string().nullish(),
					address: z.string().nullish(),
					owned: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.replaceDnsRecord': z
		.looseObject({
			record: z
				.looseObject({
					uuid: z.union([z.string(), z.number()]).nullish(),
					hostname: z.string().nullish(),
					type: z.string().nullish(),
					address: z.string().nullish(),
					owned: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.releaseDnsRecord': z
		.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.releaseDnsRecord': z
		.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hetzner.listLocations': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			country: z.string().nullish(),
			city: z.string().nullish(),
			latitude: numeric.nullish(),
			longitude: numeric.nullish(),
		}),
	),
	'hetzner.listServerTypes': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			cores: numeric.nullish(),
			memory: numeric.nullish(),
			disk: numeric.nullish(),
			prices: z.array(z.json()).nullish(),
		}),
	),
	'hetzner.listImages': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			type: z.string().nullish(),
			os_flavor: z.string().nullish(),
			os_version: z.string().nullish(),
			architecture: z.string().nullish(),
		}),
	),
	'hetzner.listSshKeys': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			fingerprint: z.string().nullish(),
		}),
	),
	'hetzner.listFirewalls': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
		}),
	),
	'hetzner.listNetworks': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			ip_range: z.string().nullish(),
		}),
	),
	'servers.createHetzner': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		hetzner_server_id: z.union([z.string(), z.number()]).nullish(),
		ip: z.string().nullish(),
	}),
	'api.disable': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'mcp.enable': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'mcp.disable': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'projects.list': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
	'projects.create': z.looseObject({ uuid: z.union([z.string(), z.number()]) }),
	'projects.get': z.looseObject({
		id: z.union([z.string(), z.number()]),
		uuid: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
	}),
	'projects.delete': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'projects.update': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		description: z.string().nullish(),
	}),
	'projects.getEnvironment': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		project_id: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		description: z.string().nullish(),
	}),
	'projects.listEnvironments': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			project_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
	'projects.createEnvironment': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
	}),
	'projects.deleteEnvironment': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'projects.updateEnvironment': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		description: z.string().nullish(),
	}),
	'resources.list': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			environment_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'applications.listScheduledTasks': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			uuid: z.union([z.string(), z.number()]).nullish(),
			enabled: z.boolean().nullish(),
			name: z.string().nullish(),
			command: z.string().nullish(),
			frequency: z.string().nullish(),
			container: z.string().nullish(),
			timeout: numeric.nullish(),
			use_shell: z.boolean().nullish(),
			consecutive_failures: numeric.nullish(),
			failing_since: z.string().nullish(),
			disabled_reason: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'applications.createScheduledTask': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		uuid: z.union([z.string(), z.number()]),
		enabled: z.boolean().nullish(),
		name: z.string().nullish(),
		command: z.string().nullish(),
		frequency: z.string().nullish(),
		container: z.string().nullish(),
		timeout: numeric.nullish(),
		use_shell: z.boolean().nullish(),
		consecutive_failures: numeric.nullish(),
		failing_since: z.string().nullish(),
		disabled_reason: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'applications.deleteScheduledTask': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'applications.updateScheduledTask': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		uuid: z.union([z.string(), z.number()]),
		enabled: z.boolean().nullish(),
		name: z.string().nullish(),
		command: z.string().nullish(),
		frequency: z.string().nullish(),
		container: z.string().nullish(),
		timeout: numeric.nullish(),
		use_shell: z.boolean().nullish(),
		consecutive_failures: numeric.nullish(),
		failing_since: z.string().nullish(),
		disabled_reason: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'applications.listTaskExecutions': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
			message: z.string().nullish(),
			retry_count: numeric.nullish(),
			duration: numeric.nullish(),
			started_at: z.string().nullish(),
			finished_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'services.listScheduledTasks': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			uuid: z.union([z.string(), z.number()]).nullish(),
			enabled: z.boolean().nullish(),
			name: z.string().nullish(),
			command: z.string().nullish(),
			frequency: z.string().nullish(),
			container: z.string().nullish(),
			timeout: numeric.nullish(),
			use_shell: z.boolean().nullish(),
			consecutive_failures: numeric.nullish(),
			failing_since: z.string().nullish(),
			disabled_reason: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'services.createScheduledTask': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		uuid: z.union([z.string(), z.number()]),
		enabled: z.boolean().nullish(),
		name: z.string().nullish(),
		command: z.string().nullish(),
		frequency: z.string().nullish(),
		container: z.string().nullish(),
		timeout: numeric.nullish(),
		use_shell: z.boolean().nullish(),
		consecutive_failures: numeric.nullish(),
		failing_since: z.string().nullish(),
		disabled_reason: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'services.deleteScheduledTask': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.updateScheduledTask': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		uuid: z.union([z.string(), z.number()]),
		enabled: z.boolean().nullish(),
		name: z.string().nullish(),
		command: z.string().nullish(),
		frequency: z.string().nullish(),
		container: z.string().nullish(),
		timeout: numeric.nullish(),
		use_shell: z.boolean().nullish(),
		consecutive_failures: numeric.nullish(),
		failing_since: z.string().nullish(),
		disabled_reason: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'services.listTaskExecutions': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
			message: z.string().nullish(),
			retry_count: numeric.nullish(),
			duration: numeric.nullish(),
			started_at: z.string().nullish(),
			finished_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'resources.getSecretSource': z
		.looseObject({
			linked: z.boolean().nullish(),
			provider: z.string().nullish(),
			settings: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'resources.listSecretKeys': z
		.looseObject({
			keys: z.array(z.string()).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'keys'),
			'Expected keys collection',
		),
	'servers.getDockerCleanup': z
		.looseObject({
			docker_cleanup_frequency: z.string().nullish(),
			docker_cleanup_threshold: numeric.nullish(),
			force_docker_cleanup: z.boolean().nullish(),
			delete_unused_volumes: z.boolean().nullish(),
			delete_unused_networks: z.boolean().nullish(),
			disable_application_image_retention: z.boolean().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'servers.updateDockerCleanup': z
		.looseObject({
			docker_cleanup_frequency: z.string().nullish(),
			docker_cleanup_threshold: numeric.nullish(),
			force_docker_cleanup: z.boolean().nullish(),
			delete_unused_volumes: z.boolean().nullish(),
			delete_unused_networks: z.boolean().nullish(),
			disable_application_image_retention: z.boolean().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'servers.runDockerCleanup': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'servers.listCleanupExecutions': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
			message: z.string().nullish(),
			finished_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'servers.getProxy': z.looseObject({
		proxy_type: z.string().nullish(),
		status: z.string().nullable(),
		redirect_enabled: z.boolean().nullish(),
		redirect_url: z.string().nullish(),
		proxy_error_page: z.string().nullish(),
		generate_exact_labels: z.boolean().nullish(),
		traefik_certificate_resolver: z.string().nullish(),
		configuration: z.string().nullish(),
	}),
	'servers.updateProxy': z.looseObject({
		proxy_type: z.string().nullish(),
		status: z.string().nullable(),
		redirect_enabled: z.boolean().nullish(),
		redirect_url: z.string().nullish(),
		proxy_error_page: z.string().nullish(),
		generate_exact_labels: z.boolean().nullish(),
		traefik_certificate_resolver: z.string().nullish(),
		configuration: z.string().nullish(),
	}),
	'servers.restartProxy': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'servers.getSentinel': z
		.looseObject({
			is_sentinel_enabled: z.boolean().nullish(),
			is_metrics_enabled: z.boolean().nullish(),
			is_sentinel_debug_enabled: z.boolean().nullish(),
			sentinel_metrics_refresh_rate_seconds: numeric.nullish(),
			sentinel_metrics_history_days: numeric.nullish(),
			sentinel_push_interval_seconds: numeric.nullish(),
			sentinel_custom_url: z.string().nullish(),
			sentinel_updated_at: z.string().nullish(),
			traffic_topn: numeric.nullish(),
			traffic_sample_threshold: numeric.nullish(),
			traffic_retention_1h_days: numeric.nullish(),
			traffic_retention_1d_days: numeric.nullish(),
			is_geoip_enabled: z.boolean().nullish(),
			geoip_refresh_days: numeric.nullish(),
			traffic_ip_mode: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'servers.list': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			ip: z.string().nullish(),
			user: z.string().nullish(),
			port: numeric.nullish(),
			proxy: z.record(z.string(), z.json()).nullish(),
			proxy_type: z.string().nullish(),
			high_disk_usage_notification_sent: z.boolean().nullish(),
			unreachable_notification_sent: z.boolean().nullish(),
			unreachable_count: numeric.nullish(),
			validation_logs: z.string().nullish(),
			log_drain_notification_sent: z.boolean().nullish(),
			swarm_cluster: z.string().nullish(),
			settings: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'servers.create': z.looseObject({ uuid: z.union([z.string(), z.number()]) }),
	'servers.get': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		uuid: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		description: z.string().nullish(),
		ip: z.string().nullish(),
		user: z.string().nullish(),
		port: numeric.nullish(),
		proxy: z.record(z.string(), z.json()).nullish(),
		proxy_type: z.string().nullish(),
		high_disk_usage_notification_sent: z.boolean().nullish(),
		unreachable_notification_sent: z.boolean().nullish(),
		unreachable_count: numeric.nullish(),
		validation_logs: z.string().nullish(),
		log_drain_notification_sent: z.boolean().nullish(),
		swarm_cluster: z.string().nullish(),
		settings: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				concurrent_builds: numeric.nullish(),
				deployment_queue_limit: numeric.nullish(),
				backup_compression_cpu_percentage: numeric.nullish(),
				dynamic_timeout: numeric.nullish(),
				force_disabled: z.boolean().nullish(),
				force_server_cleanup: z.boolean().nullish(),
				server_role: z.string().nullish(),
				is_build_server: z.boolean().nullish(),
				is_cloudflare_tunnel: z.boolean().nullish(),
				is_jump_server: z.boolean().nullish(),
				is_logdrain_axiom_enabled: z.boolean().nullish(),
				is_logdrain_cloudwatch_enabled: z.boolean().nullish(),
				is_logdrain_custom_enabled: z.boolean().nullish(),
				is_logdrain_newrelic_enabled: z.boolean().nullish(),
				is_metrics_enabled: z.boolean().nullish(),
				is_traffic_analytics_enabled: z.boolean().nullish(),
				traffic_topn: numeric.nullish(),
				traffic_sample_threshold: numeric.nullish(),
				traffic_retention_1h_days: numeric.nullish(),
				traffic_retention_1d_days: numeric.nullish(),
				is_geoip_enabled: z.boolean().nullish(),
				geoip_refresh_days: numeric.nullish(),
				traffic_ip_mode: z.string().nullish(),
				traefik_certificate_resolver: z.string().nullish(),
				public_ipv4: z.string().nullish(),
				public_ipv6: z.string().nullish(),
				is_reachable: z.boolean().nullish(),
				is_sentinel_enabled: z.boolean().nullish(),
				is_swarm_manager: z.boolean().nullish(),
				is_swarm_worker: z.boolean().nullish(),
				is_terminal_enabled: z.boolean().nullish(),
				is_usable: z.boolean().nullish(),
				logdrain_axiom_dataset_name: z.string().nullish(),
				logdrain_axiom_domain: z.string().nullish(),
				logdrain_cloudwatch_region: z.string().nullish(),
				logdrain_cloudwatch_group: z.string().nullish(),
				logdrain_cloudwatch_stream_prefix: z.string().nullish(),
				logdrain_custom_config: z.string().nullish(),
				logdrain_custom_config_parser: z.string().nullish(),
				logdrain_newrelic_base_uri: z.string().nullish(),
				sentinel_metrics_history_days: numeric.nullish(),
				sentinel_metrics_refresh_rate_seconds: numeric.nullish(),
				docker_cleanup_frequency: z.string().nullish(),
				docker_cleanup_threshold: numeric.nullish(),
				server_id: z.union([z.string(), z.number()]).nullish(),
				wildcard_domain: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				delete_unused_volumes: z.boolean().nullish(),
				delete_unused_networks: z.boolean().nullish(),
				connection_timeout: numeric.nullish(),
				docker_version: z.string().nullish(),
				docker_version_checked_at: z.string().nullish(),
				compose_version: z.string().nullish(),
				compose_version_checked_at: z.string().nullish(),
			})
			.nullish(),
	}),
	'servers.delete': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'servers.update': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		uuid: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		description: z.string().nullish(),
		ip: z.string().nullish(),
		user: z.string().nullish(),
		port: numeric.nullish(),
		proxy: z.record(z.string(), z.json()).nullish(),
		proxy_type: z.string().nullish(),
		high_disk_usage_notification_sent: z.boolean().nullish(),
		unreachable_notification_sent: z.boolean().nullish(),
		unreachable_count: numeric.nullish(),
		validation_logs: z.string().nullish(),
		log_drain_notification_sent: z.boolean().nullish(),
		swarm_cluster: z.string().nullish(),
		settings: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				concurrent_builds: numeric.nullish(),
				deployment_queue_limit: numeric.nullish(),
				backup_compression_cpu_percentage: numeric.nullish(),
				dynamic_timeout: numeric.nullish(),
				force_disabled: z.boolean().nullish(),
				force_server_cleanup: z.boolean().nullish(),
				server_role: z.string().nullish(),
				is_build_server: z.boolean().nullish(),
				is_cloudflare_tunnel: z.boolean().nullish(),
				is_jump_server: z.boolean().nullish(),
				is_logdrain_axiom_enabled: z.boolean().nullish(),
				is_logdrain_cloudwatch_enabled: z.boolean().nullish(),
				is_logdrain_custom_enabled: z.boolean().nullish(),
				is_logdrain_newrelic_enabled: z.boolean().nullish(),
				is_metrics_enabled: z.boolean().nullish(),
				is_traffic_analytics_enabled: z.boolean().nullish(),
				traffic_topn: numeric.nullish(),
				traffic_sample_threshold: numeric.nullish(),
				traffic_retention_1h_days: numeric.nullish(),
				traffic_retention_1d_days: numeric.nullish(),
				is_geoip_enabled: z.boolean().nullish(),
				geoip_refresh_days: numeric.nullish(),
				traffic_ip_mode: z.string().nullish(),
				traefik_certificate_resolver: z.string().nullish(),
				public_ipv4: z.string().nullish(),
				public_ipv6: z.string().nullish(),
				is_reachable: z.boolean().nullish(),
				is_sentinel_enabled: z.boolean().nullish(),
				is_swarm_manager: z.boolean().nullish(),
				is_swarm_worker: z.boolean().nullish(),
				is_terminal_enabled: z.boolean().nullish(),
				is_usable: z.boolean().nullish(),
				logdrain_axiom_dataset_name: z.string().nullish(),
				logdrain_axiom_domain: z.string().nullish(),
				logdrain_cloudwatch_region: z.string().nullish(),
				logdrain_cloudwatch_group: z.string().nullish(),
				logdrain_cloudwatch_stream_prefix: z.string().nullish(),
				logdrain_custom_config: z.string().nullish(),
				logdrain_custom_config_parser: z.string().nullish(),
				logdrain_newrelic_base_uri: z.string().nullish(),
				sentinel_metrics_history_days: numeric.nullish(),
				sentinel_metrics_refresh_rate_seconds: numeric.nullish(),
				docker_cleanup_frequency: z.string().nullish(),
				docker_cleanup_threshold: numeric.nullish(),
				server_id: z.union([z.string(), z.number()]).nullish(),
				wildcard_domain: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				delete_unused_volumes: z.boolean().nullish(),
				delete_unused_networks: z.boolean().nullish(),
				connection_timeout: numeric.nullish(),
				docker_version: z.string().nullish(),
				docker_version_checked_at: z.string().nullish(),
				compose_version: z.string().nullish(),
				compose_version_checked_at: z.string().nullish(),
			})
			.nullish(),
	}),
	'servers.listResources': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			status: z.string().nullish(),
		}),
	),
	'servers.listDomains': z.array(
		z.looseObject({
			ip: z.string().nullish(),
			domains: z.array(z.string()).nullish(),
		}),
	),
	'servers.validateOrInstall': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'servers.resetHostKey': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'services.listApps': z.array(z.record(z.string(), z.json())),
	'services.getApp': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'services.updateApp': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'services.getAppLogs': z
		.looseObject({
			logs: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.startApp': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.restartApp': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.stopApp': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.listDatabases': z.array(z.record(z.string(), z.json())),
	'services.getDatabase': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'services.updateDatabase': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'services.getDatabaseLogs': z
		.looseObject({
			logs: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.startDatabase': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.restartDatabase': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.stopDatabase': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.list': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			environment_id: z.union([z.string(), z.number()]).nullish(),
			server_id: z.union([z.string(), z.number()]).nullish(),
			description: z.string().nullish(),
			destination_type: z.string().nullish(),
			destination_id: z.union([z.string(), z.number()]).nullish(),
			connect_to_docker_network: z.boolean().nullish(),
			is_container_label_escape_enabled: z.boolean().nullish(),
			redact_all_env_values_in_logs: z.boolean().nullish(),
			is_container_label_readonly_enabled: z.boolean().nullish(),
			service_type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
		}),
	),
	'services.create': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		domains: z.array(z.string()).nullish(),
	}),
	'services.get': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		uuid: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		environment_id: z.union([z.string(), z.number()]).nullish(),
		server_id: z.union([z.string(), z.number()]).nullish(),
		description: z.string().nullish(),
		destination_type: z.string().nullish(),
		destination_id: z.union([z.string(), z.number()]).nullish(),
		connect_to_docker_network: z.boolean().nullish(),
		is_container_label_escape_enabled: z.boolean().nullish(),
		redact_all_env_values_in_logs: z.boolean().nullish(),
		is_container_label_readonly_enabled: z.boolean().nullish(),
		service_type: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		deleted_at: z.string().nullish(),
	}),
	'services.delete': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'services.update': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		domains: z.array(z.string()).nullish(),
	}),
	'services.getLogs': z
		.looseObject({
			logs: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.move': z.looseObject({
		message: z.string().nullish(),
		uuid: z.union([z.string(), z.number()]),
		project_uuid: z.union([z.string(), z.number()]).nullish(),
		environment_uuid: z.union([z.string(), z.number()]).nullish(),
	}),
	'services.start': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'services.stop': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'services.restart': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'services.listStorage': z
		.looseObject({
			persistent_storages: z.array(z.record(z.string(), z.json())).nullish(),
			file_storages: z.array(z.record(z.string(), z.json())).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.createStorage': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'services.updateStorage': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'services.deleteStorage': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'services.listTags': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'services.addTag': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'tags.list': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'tags.create': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'tags.delete': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'tags.update': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'teams.list': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			personal_team: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			show_boarding: z.boolean().nullish(),
			custom_server_limit: z.string().nullish(),
			is_build_server_fallback_enabled: z.boolean().nullish(),
			scan_images_on_new_servers: z.boolean().nullish(),
			members: z.array(z.json()).nullish(),
		}),
	),
	'teams.get': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		description: z.string().nullish(),
		personal_team: z.boolean().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		show_boarding: z.boolean().nullish(),
		custom_server_limit: z.string().nullish(),
		is_build_server_fallback_enabled: z.boolean().nullish(),
		scan_images_on_new_servers: z.boolean().nullish(),
		members: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'teams.listMembers': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			email_verified_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			two_factor_confirmed_at: z.string().nullish(),
			marketing_emails: z.boolean().nullish(),
		}),
	),
	'teams.getCurrent': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		description: z.string().nullish(),
		personal_team: z.boolean().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		show_boarding: z.boolean().nullish(),
		custom_server_limit: z.string().nullish(),
		is_build_server_fallback_enabled: z.boolean().nullish(),
		scan_images_on_new_servers: z.boolean().nullish(),
		members: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'teams.updateCurrent': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		description: z.string().nullish(),
		personal_team: z.boolean().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		show_boarding: z.boolean().nullish(),
		custom_server_limit: z.string().nullish(),
		is_build_server_fallback_enabled: z.boolean().nullish(),
		scan_images_on_new_servers: z.boolean().nullish(),
		members: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'teams.listCurrentMembers': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			email_verified_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			two_factor_confirmed_at: z.string().nullish(),
			marketing_emails: z.boolean().nullish(),
		}),
	),
	'applications.setBackupSchedule': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		message: z.string().nullish(),
		storage_uuid: z.union([z.string(), z.number()]).nullish(),
		storage_type: z.string().nullish(),
		frequency: z.string().nullish(),
		enabled: z.boolean().nullish(),
		save_s3: z.boolean().nullish(),
		disable_local_backup: z.boolean().nullish(),
		stop_during_backup: z.boolean().nullish(),
		s3_storage_uuid: z.union([z.string(), z.number()]).nullish(),
		s3_storage_uuids: z.array(z.string()).nullish(),
		retention_amount_locally: numeric.nullish(),
		retention_days_locally: numeric.nullish(),
		retention_max_storage_locally: numeric.nullish(),
		retention_amount_s3: numeric.nullish(),
		retention_days_s3: numeric.nullish(),
		retention_max_storage_s3: numeric.nullish(),
		timeout: numeric.nullish(),
		missing_backup_notification_days: numeric.nullish(),
	}),
	'databases.setBackupSchedule': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		message: z.string().nullish(),
		storage_uuid: z.union([z.string(), z.number()]).nullish(),
		storage_type: z.string().nullish(),
		frequency: z.string().nullish(),
		enabled: z.boolean().nullish(),
		save_s3: z.boolean().nullish(),
		disable_local_backup: z.boolean().nullish(),
		stop_during_backup: z.boolean().nullish(),
		s3_storage_uuid: z.union([z.string(), z.number()]).nullish(),
		s3_storage_uuids: z.array(z.string()).nullish(),
		retention_amount_locally: numeric.nullish(),
		retention_days_locally: numeric.nullish(),
		retention_max_storage_locally: numeric.nullish(),
		retention_amount_s3: numeric.nullish(),
		retention_days_s3: numeric.nullish(),
		retention_max_storage_s3: numeric.nullish(),
		timeout: numeric.nullish(),
		missing_backup_notification_days: numeric.nullish(),
	}),
	'services.setBackupSchedule': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		message: z.string().nullish(),
		storage_uuid: z.union([z.string(), z.number()]).nullish(),
		storage_type: z.string().nullish(),
		frequency: z.string().nullish(),
		enabled: z.boolean().nullish(),
		save_s3: z.boolean().nullish(),
		disable_local_backup: z.boolean().nullish(),
		stop_during_backup: z.boolean().nullish(),
		s3_storage_uuid: z.union([z.string(), z.number()]).nullish(),
		s3_storage_uuids: z.array(z.string()).nullish(),
		retention_amount_locally: numeric.nullish(),
		retention_days_locally: numeric.nullish(),
		retention_max_storage_locally: numeric.nullish(),
		retention_amount_s3: numeric.nullish(),
		retention_days_s3: numeric.nullish(),
		retention_max_storage_s3: numeric.nullish(),
		timeout: numeric.nullish(),
		missing_backup_notification_days: numeric.nullish(),
	}),
	'applications.listStorageBackups': z
		.looseObject({
			uuid: z.union([z.string(), z.number()]),
			storage_uuid: z.union([z.string(), z.number()]).nullish(),
			message_included: z.boolean().nullish(),
			executions: z
				.array(
					z.looseObject({
						uuid: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			page: numeric.nullish(),
			per_page: numeric.nullish(),
			total: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'executions'),
			'Expected executions collection',
		),
	'databases.listStorageBackups': z
		.looseObject({
			uuid: z.union([z.string(), z.number()]),
			storage_uuid: z.union([z.string(), z.number()]).nullish(),
			message_included: z.boolean().nullish(),
			executions: z
				.array(
					z.looseObject({
						uuid: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			page: numeric.nullish(),
			per_page: numeric.nullish(),
			total: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'executions'),
			'Expected executions collection',
		),
	'services.listStorageBackups': z
		.looseObject({
			uuid: z.union([z.string(), z.number()]),
			storage_uuid: z.union([z.string(), z.number()]).nullish(),
			message_included: z.boolean().nullish(),
			executions: z
				.array(
					z.looseObject({
						uuid: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			page: numeric.nullish(),
			per_page: numeric.nullish(),
			total: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'executions'),
			'Expected executions collection',
		),
	'applications.runStorageBackup': z.looseObject({
		message: z.string().nullish(),
		uuid: z.union([z.string(), z.number()]),
		execution_uuid: z.union([z.string(), z.number()]).nullish(),
	}),
	'databases.runStorageBackup': z.looseObject({
		message: z.string().nullish(),
		uuid: z.union([z.string(), z.number()]),
		execution_uuid: z.union([z.string(), z.number()]).nullish(),
	}),
	'services.runStorageBackup': z.looseObject({
		message: z.string().nullish(),
		uuid: z.union([z.string(), z.number()]),
		execution_uuid: z.union([z.string(), z.number()]).nullish(),
	}),
	'vulnerabilities.list': z
		.looseObject({
			resources: z
				.array(
					z.looseObject({
						uuid: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'resources'),
			'Expected resources collection',
		),
	'applications.listVulnerabilities': z
		.looseObject({
			uuid: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			off_reason: z.string().nullish(),
			security: z
				.union([z.looseObject({ status: z.string().nullish() }), z.json()])
				.nullish(),
			images: z.array(z.looseObject({})).nullish(),
			findings: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						state: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.listVulnerabilities': z
		.looseObject({
			uuid: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			off_reason: z.string().nullish(),
			security: z
				.union([z.looseObject({ status: z.string().nullish() }), z.json()])
				.nullish(),
			images: z.array(z.looseObject({})).nullish(),
			findings: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						state: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.listVulnerabilities': z
		.looseObject({
			uuid: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			off_reason: z.string().nullish(),
			security: z
				.union([z.looseObject({ status: z.string().nullish() }), z.json()])
				.nullish(),
			images: z.array(z.looseObject({})).nullish(),
			findings: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						state: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
};
