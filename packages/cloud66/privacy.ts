const privateFields = new Set([
	'address',
	'authorization',
	'command',
	'connection_string',
	'download_url',
	'email',
	'ext_ipv4',
	'ext_ipv6',
	'finished_result',
	'import_url',
	'int_ipv4',
	'int_ipv6',
	'key',
	'params',
	'redeploy_hook',
	'source',
	'triggered_by',
	'user_email',
]);
const privateName =
	/(?:^|_)(?:password|private_key|secret|token|credential|otp)(?:_|$)/i;
const keyedLink =
	/[?&](?:x-amz-[\w-]+|token|key|password|signature|secret|sig|code)=/i;

/** Cloud 66 may return unauthenticated redeploy URLs and connection details. */
export function filterCloud66Output(value: unknown, depth = 0): unknown {
	if (depth > 40) return undefined;
	if (typeof value === 'string') {
		return keyedLink.test(value) || /:\/\/[^/\s]+@/.test(value)
			? undefined
			: value;
	}
	if (Array.isArray(value))
		return value.map((item) => filterCloud66Output(item, depth + 1));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, child]) => {
			if (privateFields.has(name) || privateName.test(name)) return [];
			const filtered = filterCloud66Output(child, depth + 1);
			return filtered === undefined ? [] : [[name, filtered]];
		}),
	);
}
