/** Fields in Buddy's project, action, run and webhook responses that can carry credentials. */
const privateFields = new Set([
	'auth',
	'authorization',
	'body',
	'certificate_authority',
	'config',
	'custom_repo_pass',
	'custom_repo_url',
	'docker_registry',
	'env',
	'environment_variables',
	'error_message',
	'execute_commands',
	'git_config',
	'headers',
	'http_repository',
	'log',
	'log_url',
	'mcp_server_url',
	'outputted_variables',
	'passed_variables',
	'payload',
	'public_url',
	'query_params',
	'remote_parameters',
	'request_headers',
	'requests',
	'resolved_variables',
	'ssh_repository',
	'target_url',
	'target_site_url',
	'terraform_plan',
	'variables',
	'webhook_address',
	'yaml',
]);

const actionFields = new Set([
	'id',
	'name',
	'type',
	'trigger_time',
	'disabled',
	'last_execution_status',
	'ignore_errors',
	'run_next',
	'retry_count',
	'retry_interval',
	'timeout',
	'current_revision',
	'url',
	'html_url',
	'run_only_on_first_failure',
]);

const credential =
	/(?:^|_)(?:password|passphrase|secret|token|credential|key|otp)(?:_|$)/i;
const keyedLink =
	/[?&](?:x-amz-[\w-]+|token|key|password|signature|secret|sig|code)=/i;

/** Apply the same filtering to reads and write results, regardless of their schema. */
export function filterBuddyworksOutput(
	value: unknown,
	action = false,
	depth = 0,
): unknown {
	if (depth > 40) return undefined;
	if (typeof value === 'string') {
		return keyedLink.test(value) || /:\/\/[^/\s]+@/.test(value)
			? undefined
			: value;
	}
	if (Array.isArray(value))
		return value.map((item) => filterBuddyworksOutput(item, action, depth + 1));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, child]) => {
			if (
				(action && !actionFields.has(name)) ||
				privateFields.has(name) ||
				credential.test(name)
			)
				return [];
			const filtered = filterBuddyworksOutput(
				child,
				name === 'action' || name === 'actions',
				depth + 1,
			);
			return filtered === undefined ? [] : [[name, filtered]];
		}),
	);
}
