// https://github.com/fastly/fastly-js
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

const resourceSegment = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((v) => v !== '.' && v !== '..' && !/[\\\u0000-\u001f\u007f]/.test(v));

const pathId = z.union([segment, z.number().int()]);

const resourceName = z.union([resourceSegment, z.number().int()]);
// A missing collection indicates an unexpected response. An empty collection is valid.
function hasCollection(value: unknown, key: string) {
	return Boolean(
		value &&
			typeof value === 'object' &&
			Array.isArray(Reflect.get(value, key)),
	);
}
// A successful response may have different fields depending on the operation.
function hasResult(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}
const softPurge = z.union([z.boolean(), z.literal(1), z.literal(0)]);
export const fastlyEndpointInputSchemas = {
	'service.create': z.strictObject({
		body: z.strictObject({
			comment: z.string().optional(),
			name: z.string(),
			customer_id: z.string().optional(),
			type: z.enum(['vcl', 'wasm']).optional(),
		}),
	}),
	'service.delete': z.strictObject({ service_id: pathId }),
	'service.get': z.strictObject({ service_id: pathId }),
	'service.listDomains': z.strictObject({ service_id: pathId }),
	'service.list': z.strictObject({
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
		sort: z.string().optional(),
		direction: z.string().optional(),
	}),
	'service.search': z.strictObject({ name: z.string().min(1) }),
	'service.update': z.strictObject({
		service_id: pathId,
		body: z.strictObject({
			comment: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'version.activate': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'version.activateEnvironment': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		environment_name: resourceName,
	}),
	'version.clone': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'version.create': z.strictObject({ service_id: pathId }),
	'version.deactivate': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'version.deactivateEnvironment': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		environment_name: resourceName,
	}),
	'version.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'version.list': z.strictObject({ service_id: pathId }),
	'version.lock': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'version.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({ comment: z.string() }),
	}),
	'version.validate': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'domain.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			comment: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
		}),
	}),
	'domain.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		domain_name: resourceName,
	}),
	'domain.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		domain_name: resourceName,
	}),
	'domain.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'domain.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		domain_name: resourceName,
		body: z.strictObject({
			comment: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'backend.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			address: z.union([z.string(), z.number(), z.boolean()]).optional(),
			auto_loadbalance: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			between_bytes_timeout: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			client_cert: z.union([z.string(), z.number(), z.boolean()]).optional(),
			comment: z.union([z.string(), z.number(), z.boolean()]).optional(),
			connect_timeout: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			first_byte_timeout: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			fetch_timeout: z.union([z.string(), z.number(), z.boolean()]).optional(),
			healthcheck: z.union([z.string(), z.number(), z.boolean()]).optional(),
			hostname: z.union([z.string(), z.number(), z.boolean()]).optional(),
			iam_external_id: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			iam_product: z.union([z.string(), z.number(), z.boolean()]).optional(),
			iam_region: z.union([z.string(), z.number(), z.boolean()]).optional(),
			iam_role: z.union([z.string(), z.number(), z.boolean()]).optional(),
			iam_vendor: z.union([z.string(), z.number(), z.boolean()]).optional(),
			ipv4: z.union([z.string(), z.number(), z.boolean()]).optional(),
			ipv6: z.union([z.string(), z.number(), z.boolean()]).optional(),
			keepalive_time: z.union([z.string(), z.number(), z.boolean()]).optional(),
			max_conn: z.union([z.string(), z.number(), z.boolean()]).optional(),
			max_lifetime: z.union([z.string(), z.number(), z.boolean()]).optional(),
			max_tls_version: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			min_tls_version: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			max_use: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
			override_host: z.union([z.string(), z.number(), z.boolean()]).optional(),
			port: z.union([z.string(), z.number(), z.boolean()]).optional(),
			prefer_ipv6: z.union([z.string(), z.number(), z.boolean()]).optional(),
			request_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			share_key: z.union([z.string(), z.number(), z.boolean()]).optional(),
			shield: z.union([z.string(), z.number(), z.boolean()]).optional(),
			ssl_ca_cert: z.union([z.string(), z.number(), z.boolean()]).optional(),
			ssl_cert_hostname: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			ssl_check_cert: z.union([z.string(), z.number(), z.boolean()]).optional(),
			ssl_ciphers: z.union([z.string(), z.number(), z.boolean()]).optional(),
			ssl_client_cert: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			ssl_hostname: z.union([z.string(), z.number(), z.boolean()]).optional(),
			ssl_sni_hostname: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			tcp_keepalive_enable: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			tcp_keepalive_interval: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			tcp_keepalive_probes: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			tcp_keepalive_time: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			use_ssl: z.union([z.string(), z.number(), z.boolean()]).optional(),
			weight: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'backend.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		backend_name: resourceName,
	}),
	'backend.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		backend_name: resourceName,
	}),
	'backend.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'backend.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		backend_name: resourceName,
		body: z.strictObject({
			address: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			auto_loadbalance: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			between_bytes_timeout: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			client_cert: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			comment: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			connect_timeout: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			first_byte_timeout: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			fetch_timeout: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			healthcheck: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			hostname: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			iam_external_id: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			iam_product: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			iam_region: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			iam_role: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			iam_vendor: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			ipv4: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			ipv6: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			keepalive_time: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			max_conn: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			max_lifetime: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			max_tls_version: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			min_tls_version: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			max_use: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			override_host: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			port: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			prefer_ipv6: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			request_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			share_key: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			shield: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			ssl_ca_cert: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			ssl_cert_hostname: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			ssl_check_cert: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			ssl_ciphers: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			ssl_client_cert: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			ssl_hostname: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			ssl_sni_hostname: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			tcp_keepalive_enable: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			tcp_keepalive_interval: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			tcp_keepalive_probes: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			tcp_keepalive_time: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			use_ssl: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			weight: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'healthcheck.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			check_interval: z.union([z.string(), z.number(), z.boolean()]).optional(),
			comment: z.union([z.string(), z.number(), z.boolean()]).optional(),
			expected_response: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			headers: z.array(z.string()).optional(),
			host: z.union([z.string(), z.number(), z.boolean()]).optional(),
			http_version: z.union([z.string(), z.number(), z.boolean()]).optional(),
			initial: z.union([z.string(), z.number(), z.boolean()]).optional(),
			method: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
			path: z.union([z.string(), z.number(), z.boolean()]).optional(),
			threshold: z.union([z.string(), z.number(), z.boolean()]).optional(),
			timeout: z.union([z.string(), z.number(), z.boolean()]).optional(),
			window: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'healthcheck.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		healthcheck_name: resourceName,
	}),
	'healthcheck.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		healthcheck_name: resourceName,
	}),
	'healthcheck.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'healthcheck.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		healthcheck_name: resourceName,
		body: z.strictObject({
			check_interval: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			comment: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			expected_response: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			headers: z.array(z.string()).nullish(),
			host: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			http_version: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			initial: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			method: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			path: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			threshold: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			timeout: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			window: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'cacheSettings.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			action: z.union([z.string(), z.number(), z.boolean()]).optional(),
			cache_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
			stale_ttl: z.union([z.string(), z.number(), z.boolean()]).optional(),
			ttl: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'cacheSettings.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		cache_settings_name: resourceName,
	}),
	'cacheSettings.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		cache_settings_name: resourceName,
	}),
	'cacheSettings.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'cacheSettings.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		cache_settings_name: resourceName,
		body: z.strictObject({
			action: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			cache_condition: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			stale_ttl: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			ttl: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'gzip.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			cache_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			content_types: z.union([z.string(), z.number(), z.boolean()]).optional(),
			extensions: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
		}),
	}),
	'gzip.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		gzip_name: resourceName,
	}),
	'gzip.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		gzip_name: resourceName,
	}),
	'gzip.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'gzip.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		gzip_name: resourceName,
		body: z.strictObject({
			cache_condition: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			content_types: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			extensions: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'requestSettings.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			name: z.string().min(1),
			force_ssl: z.number().int().optional(),
			action: z.string().optional(),
			default_host: z.string().optional(),
			xff: z.string().optional(),
			bypass_busy_wait: z.number().optional(),
			hash_keys: z.string().optional(),
			request_condition: z.string().optional(),
			timer_support: z.number().optional(),
			max_stale_age: z.number().optional(),
			geo_headers: z.number().optional(),
		}),
	}),
	'requestSettings.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		request_settings_name: resourceName,
	}),
	'requestSettings.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		request_settings_name: resourceName,
	}),
	'requestSettings.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'requestSettings.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		request_settings_name: resourceName,
		body: z.strictObject({
			action: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			default_host: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			hash_keys: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			request_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			xff: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			bypass_busy_wait: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			force_miss: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			force_ssl: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			geo_headers: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			max_stale_age: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			timer_support: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'settings.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'settings.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			'general.default_host': z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			'general.default_ttl': z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			'general.stale_if_error': z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			'general.stale_if_error_ttl': z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
		}),
	}),
	'pool.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			tls_ca_cert: z.union([z.string(), z.number(), z.boolean()]).optional(),
			tls_client_cert: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			tls_client_key: z.string().optional(),
			tls_cert_hostname: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			use_tls: z.union([z.string(), z.number(), z.boolean()]).optional(),
			created_at: z.union([z.string(), z.number(), z.boolean()]).optional(),
			deleted_at: z.union([z.string(), z.number(), z.boolean()]).optional(),
			updated_at: z.union([z.string(), z.number(), z.boolean()]).optional(),
			service_id: z.union([z.string(), z.number(), z.boolean()]).optional(),
			version: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
			shield: z.union([z.string(), z.number(), z.boolean()]).optional(),
			request_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			tls_ciphers: z.union([z.string(), z.number(), z.boolean()]).optional(),
			tls_sni_hostname: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			min_tls_version: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			max_tls_version: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			healthcheck: z.union([z.string(), z.number(), z.boolean()]).optional(),
			comment: z.union([z.string(), z.number(), z.boolean()]).optional(),
			type: z.union([z.string(), z.number(), z.boolean()]).optional(),
			override_host: z.union([z.string(), z.number(), z.boolean()]).optional(),
			between_bytes_timeout: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			connect_timeout: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			first_byte_timeout: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			max_conn_default: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			quorum: z.union([z.string(), z.number(), z.boolean()]).optional(),
			tls_check_cert: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'pool.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		pool_name: resourceName,
	}),
	'pool.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		pool_name: resourceName,
	}),
	'pool.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'pool.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		pool_name: resourceName,
		body: z.strictObject({
			tls_ca_cert: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			tls_client_cert: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			tls_client_key: z.string().nullish(),
			tls_cert_hostname: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			use_tls: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			created_at: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			deleted_at: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			updated_at: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			service_id: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			version: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			shield: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			request_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			tls_ciphers: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			tls_sni_hostname: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			min_tls_version: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			max_tls_version: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			healthcheck: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			comment: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			type: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			override_host: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			between_bytes_timeout: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			connect_timeout: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			first_byte_timeout: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			max_conn_default: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			quorum: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			tls_check_cert: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'director.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			backends: z.array(z.object({ name: z.string().min(1) })).optional(),
			capacity: z.union([z.string(), z.number(), z.boolean()]).optional(),
			comment: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
			quorum: z.union([z.string(), z.number(), z.boolean()]).optional(),
			shield: z.union([z.string(), z.number(), z.boolean()]).optional(),
			type: z.union([z.string(), z.number(), z.boolean()]).optional(),
			retries: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'director.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		director_name: resourceName,
	}),
	'director.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		director_name: resourceName,
	}),
	'director.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'director.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		director_name: resourceName,
		body: z.strictObject({
			name: z.string().nullish(),
			quorum: z.number().nullish(),
			capacity: z.number().nullish(),
			comment: z.string().nullish(),
			retries: z.number().nullish(),
			shield: z.string().nullish(),
			type: z.string().nullish(),
			backends: z.array(z.object({ name: z.string().min(1) })).nullish(),
		}),
	}),
	'condition.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			comment: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
			priority: z.union([z.string(), z.number(), z.boolean()]).optional(),
			statement: z.union([z.string(), z.number(), z.boolean()]).optional(),
			service_id: z.union([z.string(), z.number(), z.boolean()]).optional(),
			version: z.union([z.string(), z.number(), z.boolean()]).optional(),
			type: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'condition.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		condition_name: resourceName,
	}),
	'condition.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		condition_name: resourceName,
	}),
	'condition.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'condition.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		condition_name: resourceName,
		body: z.strictObject({
			comment: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			priority: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			statement: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			service_id: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			version: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			type: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'dictionary.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			name: z.union([z.string(), z.number(), z.boolean()]),
			write_only: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'dictionary.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		dictionary_name: resourceName,
	}),
	'dictionary.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		dictionary_name: resourceName,
	}),
	'dictionary.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'dictionary.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		dictionary_name: resourceName,
		body: z.strictObject({
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			write_only: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'acl.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			name: z.union([z.string(), z.number(), z.boolean()]),
		}),
	}),
	'acl.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		acl_name: resourceName,
	}),
	'acl.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		acl_name: resourceName,
	}),
	'acl.list': z.strictObject({ service_id: pathId, version_id: pathId }),
	'acl.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		acl_name: resourceName,
		body: z.strictObject({
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'aclEntry.delete': z.strictObject({
		service_id: pathId,
		acl_id: pathId,
		acl_entry_id: pathId,
	}),
	'aclEntry.get': z.strictObject({
		service_id: pathId,
		acl_id: pathId,
		acl_entry_id: pathId,
	}),
	'aclEntry.list': z.strictObject({
		service_id: pathId,
		acl_id: pathId,
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
		sort: z.string().optional(),
		direction: z.string().optional(),
	}),
	'purge.clearAll': z.strictObject({ service_id: pathId }),
	'purge.clearTag': z.strictObject({
		service_id: pathId,
		surrogate_key: resourceName,
		fastly_soft_purge: softPurge.optional(),
	}),
	'contact.create': z.strictObject({
		customer_id: pathId,
		body: z.strictObject({
			user_id: z.union([z.string(), z.number(), z.boolean()]).optional(),
			contact_type: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
			email: z.union([z.string(), z.number(), z.boolean()]).optional(),
			phone: z.union([z.string(), z.number(), z.boolean()]).optional(),
			customer_id: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'contact.delete': z.strictObject({
		customer_id: pathId,
		contact_id: pathId,
	}),
	'contact.list': z.strictObject({ customer_id: pathId }),
	'content.check': z.strictObject({ url: z.string().optional() }),
	'configStore.create': z.strictObject({
		body: z.strictObject({
			name: z.union([z.string(), z.number(), z.boolean()]),
		}),
	}),
	'configStore.delete': z.strictObject({ config_store_id: pathId }),
	'configStore.get': z.strictObject({ config_store_id: pathId }),
	'configStore.getInfo': z.strictObject({ config_store_id: pathId }),
	'configStore.list': z.strictObject({
		name: z.string().optional(),
	}),
	'configStore.update': z.strictObject({
		config_store_id: pathId,
		body: z.strictObject({
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'configStoreItem.create': z.strictObject({
		config_store_id: pathId,
		body: z.strictObject({
			item_key: z.union([z.string(), z.number(), z.boolean()]).optional(),
			item_value: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'configStoreItem.delete': z.strictObject({
		config_store_id: pathId,
		config_store_item_key: resourceName,
	}),
	'configStoreItem.get': z.strictObject({
		config_store_id: pathId,
		config_store_item_key: resourceName,
	}),
	'configStoreItem.list': z.strictObject({
		config_store_id: pathId,
	}),
	'configStoreItem.update': z.strictObject({
		config_store_id: pathId,
		config_store_item_key: resourceName,
		body: z.strictObject({
			item_key: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			item_value: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'configStoreItem.upsert': z.strictObject({
		config_store_id: pathId,
		config_store_item_key: resourceName,
		body: z.strictObject({
			item_key: z.union([z.string(), z.number(), z.boolean()]).optional(),
			item_value: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'dictionaryItem.create': z.strictObject({
		service_id: pathId,
		dictionary_id: pathId,
		body: z.strictObject({
			item_key: z.union([z.string(), z.number(), z.boolean()]).optional(),
			item_value: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'dictionaryItem.delete': z.strictObject({
		service_id: pathId,
		dictionary_id: pathId,
		dictionary_item_key: resourceName,
	}),
	'dictionaryItem.get': z.strictObject({
		service_id: pathId,
		dictionary_id: pathId,
		dictionary_item_key: resourceName,
	}),
	'dictionaryItem.list': z.strictObject({
		service_id: pathId,
		dictionary_id: pathId,
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().optional(),
		sort: z.string().optional(),
		direction: z.string().optional(),
	}),
	'dictionaryItem.update': z.strictObject({
		service_id: pathId,
		dictionary_id: pathId,
		dictionary_item_key: resourceName,
		body: z.strictObject({
			item_key: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			item_value: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'dictionaryItem.upsert': z.strictObject({
		service_id: pathId,
		dictionary_id: pathId,
		dictionary_item_key: resourceName,
		body: z.strictObject({
			item_key: z.union([z.string(), z.number(), z.boolean()]).optional(),
			item_value: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'dictionaryInfo.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		dictionary_id: pathId,
	}),
	'directorBackend.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		director_name: resourceName,
		backend_name: resourceName,
	}),
	'directorBackend.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		director_name: resourceName,
		backend_name: resourceName,
	}),
	'directorBackend.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		director_name: resourceName,
		backend_name: resourceName,
	}),
	'header.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			action: z.union([z.string(), z.number(), z.boolean()]).optional(),
			cache_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			dst: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
			regex: z.union([z.string(), z.number(), z.boolean()]).optional(),
			request_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			response_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			src: z.union([z.string(), z.number(), z.boolean()]).optional(),
			substitution: z.union([z.string(), z.number(), z.boolean()]).optional(),
			type: z.union([z.string(), z.number(), z.boolean()]).optional(),
			ignore_if_set: z.union([z.string(), z.number(), z.boolean()]).optional(),
			priority: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'header.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		header_name: resourceName,
	}),
	'header.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		header_name: resourceName,
	}),
	'header.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'header.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		header_name: resourceName,
		body: z.strictObject({
			action: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			cache_condition: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			dst: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			regex: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			request_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			response_condition: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			src: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			substitution: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			type: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			ignore_if_set: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			priority: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'http3.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			service_id: z.union([z.string(), z.number(), z.boolean()]).optional(),
			version: z.union([z.string(), z.number(), z.boolean()]).optional(),
			created_at: z.union([z.string(), z.number(), z.boolean()]).optional(),
			deleted_at: z.union([z.string(), z.number(), z.boolean()]).optional(),
			updated_at: z.union([z.string(), z.number(), z.boolean()]).optional(),
			feature_revision: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
		}),
	}),
	'http3.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'http3.get': z.strictObject({ service_id: pathId, version_id: pathId }),
	'imageOptimizerDefaultSettings.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'pop.list': z.strictObject({}),
	'rateLimiter.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			name: z.union([z.string(), z.number(), z.boolean()]),
			uri_dictionary_name: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			http_methods: z.union([z.array(z.string()), z.string()]).optional(),
			rps_limit: z.union([z.string(), z.number(), z.boolean()]).optional(),
			window_size: z.union([z.string(), z.number(), z.boolean()]).optional(),
			client_key: z.union([z.array(z.string()), z.string()]).optional(),
			penalty_box_duration: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			action: z.union([z.string(), z.number(), z.boolean()]).optional(),
			response_object_name: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			logger_type: z.union([z.string(), z.number(), z.boolean()]).optional(),
			feature_revision: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
		}),
	}),
	'rateLimiter.delete': z.strictObject({ rate_limiter_id: pathId }),
	'rateLimiter.get': z.strictObject({ rate_limiter_id: pathId }),
	'rateLimiter.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'rateLimiter.update': z.strictObject({
		rate_limiter_id: pathId,
		body: z.strictObject({
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			uri_dictionary_name: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			http_methods: z.union([z.array(z.string()), z.string()]).nullish(),
			rps_limit: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			window_size: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			client_key: z.union([z.array(z.string()), z.string()]).nullish(),
			penalty_box_duration: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			action: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			response_object_name: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			logger_type: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			feature_revision: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
		}),
	}),
	'resource.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			resource_id: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
		}),
	}),
	'resource.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		id: pathId,
	}),
	'resource.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		id: pathId,
	}),
	'resource.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'resource.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		id: pathId,
		body: z.strictObject({
			resource_id: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'responseObject.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		response_object_name: resourceName,
	}),
	'responseObject.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		response_object_name: resourceName,
	}),
	'responseObject.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'server.create': z.strictObject({
		service_id: pathId,
		pool_id: pathId,
		body: z.strictObject({
			weight: z.union([z.string(), z.number(), z.boolean()]).optional(),
			max_conn: z.union([z.string(), z.number(), z.boolean()]).optional(),
			port: z.union([z.string(), z.number(), z.boolean()]).optional(),
			address: z.union([z.string(), z.number(), z.boolean()]).optional(),
			comment: z.union([z.string(), z.number(), z.boolean()]).optional(),
			disabled: z.union([z.string(), z.number(), z.boolean()]).optional(),
			override_host: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'server.delete': z.strictObject({
		service_id: pathId,
		pool_id: pathId,
		server_id: pathId,
	}),
	'server.get': z.strictObject({
		service_id: pathId,
		pool_id: pathId,
		server_id: pathId,
	}),
	'server.list': z.strictObject({
		service_id: pathId,
		pool_id: pathId,
	}),
	'server.update': z.strictObject({
		service_id: pathId,
		pool_id: pathId,
		server_id: pathId,
		body: z.strictObject({
			weight: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			max_conn: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			port: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			address: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			comment: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			disabled: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			override_host: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'snippet.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			name: z.union([z.string(), z.number(), z.boolean()]),
			type: z.union([z.string(), z.number(), z.boolean()]).optional(),
			content: z.union([z.string(), z.number(), z.boolean()]).optional(),
			priority: z.union([z.string(), z.number(), z.boolean()]).optional(),
			dynamic: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'snippet.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		name: resourceName,
	}),
	'snippet.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		name: resourceName,
	}),
	'snippet.getDynamic': z.strictObject({
		service_id: pathId,
		id: pathId,
	}),
	'snippet.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'snippet.update': z.strictObject({
		body: z
			.strictObject({
				name: z.string().optional(),
				content: z.string().optional(),
				priority: z.number().int().optional(),
				type: z.string().optional(),
			})
			.refine((body) =>
				Object.values(body).some((value) => value !== undefined),
			),
		service_id: pathId,
		version_id: pathId,
		name: resourceName,
	}),
	'snippet.updateDynamic': z.strictObject({
		service_id: pathId,
		id: pathId,
		body: z.strictObject({
			name: z.union([z.string(), z.number(), z.boolean()]).optional(),
			type: z.union([z.string(), z.number(), z.boolean()]).optional(),
			content: z.union([z.string(), z.number(), z.boolean()]).optional(),
			priority: z.union([z.string(), z.number(), z.boolean()]).optional(),
			dynamic: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'tlsCertificates.getBlob': z.strictObject({
		tls_certificate_id: pathId,
	}),
	'user.create': z.strictObject({
		body: z.strictObject({
			login: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
			limit_services: z.union([z.string(), z.number(), z.boolean()]).optional(),
			locked: z.union([z.string(), z.number(), z.boolean()]).optional(),
			require_new_password: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			role: z.union([z.string(), z.number(), z.boolean()]).optional(),
			roles: z.union([z.string(), z.array(z.string())]).optional(),
			two_factor_auth_enabled: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
			two_factor_setup_required: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
		}),
	}),
	'user.delete': z.strictObject({ user_id: pathId }),
	'user.getCurrent': z.strictObject({}),
	'user.get': z.strictObject({ user_id: pathId }),
	'user.update': z.strictObject({
		user_id: pathId,
		body: z.strictObject({
			login: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			limit_services: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			locked: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			require_new_password: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			role: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			roles: z.union([z.string(), z.array(z.string())]).nullish(),
			two_factor_auth_enabled: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			two_factor_setup_required: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
		}),
	}),
	'vcl.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			content: z.union([z.string(), z.number(), z.boolean()]).optional(),
			main: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]),
		}),
	}),
	'vcl.delete': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		vcl_name: resourceName,
	}),
	'vcl.download': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		vcl_name: resourceName,
	}),
	'vcl.getBoilerplate': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'vcl.get': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		vcl_name: resourceName,
		no_content: z.string().optional(),
	}),
	'vcl.getGenerated': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'vcl.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'vcl.setMain': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		vcl_name: resourceName,
	}),
	'vcl.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		vcl_name: resourceName,
		body: z.strictObject({
			content: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			main: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
		}),
	}),
	'vclDiff.compareVersions': z.strictObject({
		service_id: pathId,
		from_version_id: pathId,
		to_version_id: pathId,
		format: z.string().optional(),
	}),
	'customer.delete': z.strictObject({ customer_id: pathId }),
	'customer.get': z.strictObject({ customer_id: pathId }),
	'customer.getCurrent': z.strictObject({}),
	'customer.listUsers': z.strictObject({ customer_id: pathId }),
	'customer.update': z.strictObject({
		customer_id: pathId,
		body: z.strictObject({
			billing_contact_id: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			billing_network_type: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			billing_ref: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			can_configure_wordpress: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			can_reset_passwords: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			can_upload_vcl: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			force_2fa: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			force_sso: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			has_account_panel: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			has_improved_events: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			has_improved_ssl_config: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			has_openstack_logging: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			has_pci: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			has_pci_passwords: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			ip_whitelist: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			legal_contact_id: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			name: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			owner_id: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			phone_number: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			postal_address: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			pricing_plan: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			pricing_plan_id: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			security_contact_id: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
			technical_contact_id: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
		}),
	}),
	'billingInvoices.get': z.strictObject({
		invoice_id: pathId,
	}),
	'billingInvoices.getMonthToDate': z.strictObject({}),
	'apexRedirect.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			service_id: z.union([z.string(), z.number(), z.boolean()]).optional(),
			version: z.union([z.string(), z.number(), z.boolean()]).optional(),
			created_at: z.union([z.string(), z.number(), z.boolean()]).optional(),
			deleted_at: z.union([z.string(), z.number(), z.boolean()]).optional(),
			updated_at: z.union([z.string(), z.number(), z.boolean()]).optional(),
			status_code: z.union([z.string(), z.number(), z.boolean()]).optional(),
			domains: z.union([z.string(), z.array(z.string())]).optional(),
			feature_revision: z
				.union([z.string(), z.number(), z.boolean()])
				.optional(),
		}),
	}),
	'apexRedirect.delete': z.strictObject({
		apex_redirect_id: pathId,
	}),
	'apexRedirect.get': z.strictObject({ apex_redirect_id: pathId }),
	'apexRedirect.list': z.strictObject({
		service_id: pathId,
		version_id: pathId,
	}),
	'apexRedirect.update': z.strictObject({
		apex_redirect_id: pathId,
		body: z.strictObject({
			service_id: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			version: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			created_at: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			deleted_at: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			updated_at: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			status_code: z.union([z.string(), z.number(), z.boolean()]).nullish(),
			domains: z.union([z.string(), z.array(z.string())]).nullish(),
			feature_revision: z
				.union([z.string(), z.number(), z.boolean()])
				.nullish(),
		}),
	}),
	'managedDomains.get': z.strictObject({ domain_id: pathId }),
	'managedDomains.list': z.strictObject({
		fqdn: z.string().optional(),
		fqdn_match: z.string().optional(),
		service_id: z.union([z.string(), z.number().int()]).optional(),
		sort: z.string().optional(),
		activated: z.string().optional(),
		verified: z.string().optional(),
		cursor: z.string().optional(),
		limit: z.string().optional(),
	}),
	'routingConfigs.activateDraft': z.strictObject({
		config_id: pathId,
	}),
	'routingConfigs.deactivate': z.strictObject({
		config_id: pathId,
	}),
	'routingConfigs.get': z.strictObject({ config_id: pathId }),
	'routingConfigs.getPath': z.strictObject({
		config_id: pathId,
		path_id: pathId,
	}),
	'routingConfigs.getRule': z.strictObject({
		config_id: pathId,
		path_id: pathId,
		rule_id: pathId,
	}),
	'routingConfigs.reactivateVersion': z.strictObject({
		config_id: pathId,
		version_id: pathId,
	}),
	'iamRoles.get': z.strictObject({
		role_id: pathId,
		include: z.string().optional(),
	}),
	'iamRoles.list': z.strictObject({
		limit: z.string().optional(),
		cursor: z.string().optional(),
	}),
	'version.changeState': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			active: z.union([z.string(), z.number(), z.boolean()]).optional(),
			comment: z.union([z.string(), z.number(), z.boolean()]).optional(),
			deployed: z.union([z.string(), z.number(), z.boolean()]).optional(),
			locked: z.union([z.string(), z.number(), z.boolean()]).optional(),
			number: z.union([z.string(), z.number(), z.boolean()]).optional(),
			staging: z.union([z.string(), z.number(), z.boolean()]).optional(),
			testing: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'service.updateOwnership': z.strictObject({
		service_id: pathId,
		body: z.strictObject({
			comment: z.union([z.string(), z.number(), z.boolean()]).optional(),
			name: z.union([z.string(), z.number(), z.boolean()]).optional(),
			customer_id: z.union([z.string(), z.number(), z.boolean()]).optional(),
		}),
	}),
	'aclEntry.create': z.strictObject({
		service_id: pathId,
		acl_id: pathId,
		body: z.strictObject({
			ip: z.string(),
			subnet: z.number().int().min(0).max(128).nullish(),
			negated: z
				.union([z.literal(0), z.literal(1), z.literal('0'), z.literal('1')])
				.optional(),
			comment: z.string().nullish(),
		}),
	}),
	'responseObject.create': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		body: z.strictObject({
			name: z.string(),
			content: z.string().nullish(),
			content_type: z.string().nullish(),
			status: z.string().optional(),
			response: z.string().optional(),
			cache_condition: z.string().nullish(),
			request_condition: z.string().nullish(),
		}),
	}),
	'aclEntry.update': z.strictObject({
		service_id: pathId,
		acl_id: pathId,
		acl_entry_id: pathId,
		body: z.strictObject({
			ip: z.string().optional(),
			subnet: z.number().int().min(0).max(128).nullish(),
			negated: z
				.union([z.literal(0), z.literal(1), z.literal('0'), z.literal('1')])
				.optional(),
			comment: z.string().nullish(),
		}),
	}),
	'responseObject.update': z.strictObject({
		service_id: pathId,
		version_id: pathId,
		response_object_name: resourceName,
		body: z.strictObject({
			name: z.string().optional(),
			content: z.string().nullish(),
			content_type: z.string().nullish(),
			status: z.string().optional(),
			response: z.string().optional(),
			cache_condition: z.string().nullish(),
			request_condition: z.string().nullish(),
		}),
	}),
	'purge.clearUrl': z.strictObject({
		cached_url: z.string().min(1),
		fastly_soft_purge: softPurge.optional(),
	}),
	'purge.clearTags': z.strictObject({
		service_id: pathId,
		fastly_soft_purge: softPurge.optional(),
		body: z.strictObject({
			surrogate_keys: z.array(z.string().min(1)).min(1).max(256),
		}),
	}),
};
export const fastlyEndpointOutputSchemas = {
	'service.create': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			comment: z.string().nullish(),
			name: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			paused: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'service.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'service.get': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			comment: z.string().nullish(),
			name: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			paused: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'service.listDomains': z.array(
		z.looseObject({
			comment: z.string().nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'service.list': z.array(
		z.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			comment: z.string().nullish(),
			name: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
		}),
	),
	'service.search': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			comment: z.string().nullish(),
			name: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			paused: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'service.update': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			comment: z.string().nullish(),
			name: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			paused: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.activate': z
		.looseObject({
			active: z.union([z.boolean(), numeric]).nullish(),
			comment: z.string().nullish(),
			deployed: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			number: numeric.nullish(),
			staging: z.union([z.boolean(), numeric]).nullish(),
			testing: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.activateEnvironment': z
		.looseObject({
			active: z.union([z.boolean(), numeric]).nullish(),
			comment: z.string().nullish(),
			deployed: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			number: numeric.nullish(),
			staging: z.union([z.boolean(), numeric]).nullish(),
			testing: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.clone': z
		.looseObject({
			active: z.union([z.boolean(), numeric]).nullish(),
			comment: z.string().nullish(),
			deployed: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			number: numeric.nullish(),
			staging: z.union([z.boolean(), numeric]).nullish(),
			testing: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.create': z
		.looseObject({
			number: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.deactivate': z
		.looseObject({
			active: z.union([z.boolean(), numeric]).nullish(),
			comment: z.string().nullish(),
			deployed: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			number: numeric.nullish(),
			staging: z.union([z.boolean(), numeric]).nullish(),
			testing: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.deactivateEnvironment': z
		.looseObject({
			active: z.union([z.boolean(), numeric]).nullish(),
			comment: z.string().nullish(),
			deployed: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			number: numeric.nullish(),
			staging: z.union([z.boolean(), numeric]).nullish(),
			testing: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.get': z
		.looseObject({
			active: z.union([z.boolean(), numeric]).nullish(),
			comment: z.string().nullish(),
			deployed: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			number: numeric.nullish(),
			staging: z.union([z.boolean(), numeric]).nullish(),
			testing: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.list': z.array(
		z.looseObject({
			active: z.union([z.boolean(), numeric]).nullish(),
			comment: z.string().nullish(),
			deployed: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			number: numeric.nullish(),
			staging: z.union([z.boolean(), numeric]).nullish(),
			testing: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'version.lock': z
		.looseObject({
			active: z.union([z.boolean(), numeric]).nullish(),
			comment: z.string().nullish(),
			deployed: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			number: numeric.nullish(),
			staging: z.union([z.boolean(), numeric]).nullish(),
			testing: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.update': z
		.looseObject({
			active: z.union([z.boolean(), numeric]).nullish(),
			comment: z.string().nullish(),
			deployed: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			number: numeric.nullish(),
			staging: z.union([z.boolean(), numeric]).nullish(),
			testing: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.validate': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domain.create': z
		.looseObject({
			comment: z.string().nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domain.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'domain.get': z
		.looseObject({
			comment: z.string().nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domain.list': z.array(
		z.looseObject({
			comment: z.string().nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'domain.update': z
		.looseObject({
			comment: z.string().nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'backend.create': z
		.looseObject({
			address: z.string().nullish(),
			auto_loadbalance: z.union([z.boolean(), numeric]).nullish(),
			between_bytes_timeout: numeric.nullish(),
			client_cert: z.string().nullish(),
			comment: z.string().nullish(),
			connect_timeout: numeric.nullish(),
			first_byte_timeout: numeric.nullish(),
			fetch_timeout: numeric.nullish(),
			healthcheck: z.string().nullish(),
			hostname: z.string().nullish(),
			iam_external_id: z.union([z.string(), z.number()]).nullish(),
			iam_product: z.string().nullish(),
			iam_region: z.string().nullish(),
			iam_role: z.string().nullish(),
			iam_vendor: z.string().nullish(),
			ipv4: z.string().nullish(),
			ipv6: z.string().nullish(),
			keepalive_time: numeric.nullish(),
			max_conn: numeric.nullish(),
			max_lifetime: numeric.nullish(),
			max_tls_version: z.string().nullish(),
			min_tls_version: z.string().nullish(),
			max_use: numeric.nullish(),
			name: z.string().nullish(),
			override_host: z.string().nullish(),
			port: numeric.nullish(),
			prefer_ipv6: z.union([z.boolean(), numeric]).nullish(),
			request_condition: z.string().nullish(),
			share_key: z.string().nullish(),
			shield: z.string().nullish(),
			ssl_ca_cert: z.string().nullish(),
			ssl_cert_hostname: z.string().nullish(),
			ssl_check_cert: z.union([z.boolean(), numeric]).nullish(),
			ssl_ciphers: z.string().nullish(),
			ssl_client_cert: z.string().nullish(),
			ssl_hostname: z.string().nullish(),
			ssl_sni_hostname: z.string().nullish(),
			tcp_keepalive_enable: z.union([z.boolean(), numeric]).nullish(),
			tcp_keepalive_interval: numeric.nullish(),
			tcp_keepalive_probes: numeric.nullish(),
			tcp_keepalive_time: numeric.nullish(),
			use_ssl: z.union([z.boolean(), numeric]).nullish(),
			weight: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'backend.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'backend.get': z
		.looseObject({
			address: z.string().nullish(),
			auto_loadbalance: z.union([z.boolean(), numeric]).nullish(),
			between_bytes_timeout: numeric.nullish(),
			client_cert: z.string().nullish(),
			comment: z.string().nullish(),
			connect_timeout: numeric.nullish(),
			first_byte_timeout: numeric.nullish(),
			fetch_timeout: numeric.nullish(),
			healthcheck: z.string().nullish(),
			hostname: z.string().nullish(),
			iam_external_id: z.union([z.string(), z.number()]).nullish(),
			iam_product: z.string().nullish(),
			iam_region: z.string().nullish(),
			iam_role: z.string().nullish(),
			iam_vendor: z.string().nullish(),
			ipv4: z.string().nullish(),
			ipv6: z.string().nullish(),
			keepalive_time: numeric.nullish(),
			max_conn: numeric.nullish(),
			max_lifetime: numeric.nullish(),
			max_tls_version: z.string().nullish(),
			min_tls_version: z.string().nullish(),
			max_use: numeric.nullish(),
			name: z.string().nullish(),
			override_host: z.string().nullish(),
			port: numeric.nullish(),
			prefer_ipv6: z.union([z.boolean(), numeric]).nullish(),
			request_condition: z.string().nullish(),
			share_key: z.string().nullish(),
			shield: z.string().nullish(),
			ssl_ca_cert: z.string().nullish(),
			ssl_cert_hostname: z.string().nullish(),
			ssl_check_cert: z.union([z.boolean(), numeric]).nullish(),
			ssl_ciphers: z.string().nullish(),
			ssl_client_cert: z.string().nullish(),
			ssl_hostname: z.string().nullish(),
			ssl_sni_hostname: z.string().nullish(),
			tcp_keepalive_enable: z.union([z.boolean(), numeric]).nullish(),
			tcp_keepalive_interval: numeric.nullish(),
			tcp_keepalive_probes: numeric.nullish(),
			tcp_keepalive_time: numeric.nullish(),
			use_ssl: z.union([z.boolean(), numeric]).nullish(),
			weight: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'backend.list': z.array(
		z.looseObject({
			address: z.string().nullish(),
			auto_loadbalance: z.union([z.boolean(), numeric]).nullish(),
			between_bytes_timeout: numeric.nullish(),
			client_cert: z.string().nullish(),
			comment: z.string().nullish(),
			connect_timeout: numeric.nullish(),
			first_byte_timeout: numeric.nullish(),
			fetch_timeout: numeric.nullish(),
			healthcheck: z.string().nullish(),
			hostname: z.string().nullish(),
			iam_external_id: z.union([z.string(), z.number()]).nullish(),
			iam_product: z.string().nullish(),
			iam_region: z.string().nullish(),
			iam_role: z.string().nullish(),
			iam_vendor: z.string().nullish(),
			ipv4: z.string().nullish(),
			ipv6: z.string().nullish(),
			keepalive_time: numeric.nullish(),
			max_conn: numeric.nullish(),
			max_lifetime: numeric.nullish(),
			max_tls_version: z.string().nullish(),
			min_tls_version: z.string().nullish(),
			max_use: numeric.nullish(),
			name: z.string().nullish(),
			override_host: z.string().nullish(),
			port: numeric.nullish(),
			prefer_ipv6: z.union([z.boolean(), numeric]).nullish(),
			request_condition: z.string().nullish(),
			share_key: z.string().nullish(),
			shield: z.string().nullish(),
			ssl_ca_cert: z.string().nullish(),
			ssl_cert_hostname: z.string().nullish(),
			ssl_check_cert: z.union([z.boolean(), numeric]).nullish(),
			ssl_ciphers: z.string().nullish(),
			ssl_client_cert: z.string().nullish(),
			ssl_hostname: z.string().nullish(),
			ssl_sni_hostname: z.string().nullish(),
			tcp_keepalive_enable: z.union([z.boolean(), numeric]).nullish(),
			tcp_keepalive_interval: numeric.nullish(),
			tcp_keepalive_probes: numeric.nullish(),
			tcp_keepalive_time: numeric.nullish(),
			use_ssl: z.union([z.boolean(), numeric]).nullish(),
			weight: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
		}),
	),
	'backend.update': z
		.looseObject({
			address: z.string().nullish(),
			auto_loadbalance: z.union([z.boolean(), numeric]).nullish(),
			between_bytes_timeout: numeric.nullish(),
			client_cert: z.string().nullish(),
			comment: z.string().nullish(),
			connect_timeout: numeric.nullish(),
			first_byte_timeout: numeric.nullish(),
			fetch_timeout: numeric.nullish(),
			healthcheck: z.string().nullish(),
			hostname: z.string().nullish(),
			iam_external_id: z.union([z.string(), z.number()]).nullish(),
			iam_product: z.string().nullish(),
			iam_region: z.string().nullish(),
			iam_role: z.string().nullish(),
			iam_vendor: z.string().nullish(),
			ipv4: z.string().nullish(),
			ipv6: z.string().nullish(),
			keepalive_time: numeric.nullish(),
			max_conn: numeric.nullish(),
			max_lifetime: numeric.nullish(),
			max_tls_version: z.string().nullish(),
			min_tls_version: z.string().nullish(),
			max_use: numeric.nullish(),
			name: z.string().nullish(),
			override_host: z.string().nullish(),
			port: numeric.nullish(),
			prefer_ipv6: z.union([z.boolean(), numeric]).nullish(),
			request_condition: z.string().nullish(),
			share_key: z.string().nullish(),
			shield: z.string().nullish(),
			ssl_ca_cert: z.string().nullish(),
			ssl_cert_hostname: z.string().nullish(),
			ssl_check_cert: z.union([z.boolean(), numeric]).nullish(),
			ssl_ciphers: z.string().nullish(),
			ssl_client_cert: z.string().nullish(),
			ssl_hostname: z.string().nullish(),
			ssl_sni_hostname: z.string().nullish(),
			tcp_keepalive_enable: z.union([z.boolean(), numeric]).nullish(),
			tcp_keepalive_interval: numeric.nullish(),
			tcp_keepalive_probes: numeric.nullish(),
			tcp_keepalive_time: numeric.nullish(),
			use_ssl: z.union([z.boolean(), numeric]).nullish(),
			weight: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'healthcheck.create': z
		.looseObject({
			check_interval: numeric.nullish(),
			comment: z.string().nullish(),
			expected_response: numeric.nullish(),
			host: z.string().nullish(),
			http_version: z.string().nullish(),
			initial: numeric.nullish(),
			method: z.string().nullish(),
			name: z.string().nullish(),
			path: z.string().nullish(),
			threshold: numeric.nullish(),
			timeout: numeric.nullish(),
			window: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'healthcheck.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'healthcheck.get': z
		.looseObject({
			check_interval: numeric.nullish(),
			comment: z.string().nullish(),
			expected_response: numeric.nullish(),
			host: z.string().nullish(),
			http_version: z.string().nullish(),
			initial: numeric.nullish(),
			method: z.string().nullish(),
			name: z.string().nullish(),
			path: z.string().nullish(),
			threshold: numeric.nullish(),
			timeout: numeric.nullish(),
			window: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'healthcheck.list': z.array(
		z.looseObject({
			check_interval: numeric.nullish(),
			comment: z.string().nullish(),
			expected_response: numeric.nullish(),
			host: z.string().nullish(),
			http_version: z.string().nullish(),
			initial: numeric.nullish(),
			method: z.string().nullish(),
			name: z.string().nullish(),
			path: z.string().nullish(),
			threshold: numeric.nullish(),
			timeout: numeric.nullish(),
			window: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'healthcheck.update': z
		.looseObject({
			check_interval: numeric.nullish(),
			comment: z.string().nullish(),
			expected_response: numeric.nullish(),
			host: z.string().nullish(),
			http_version: z.string().nullish(),
			initial: numeric.nullish(),
			method: z.string().nullish(),
			name: z.string().nullish(),
			path: z.string().nullish(),
			threshold: numeric.nullish(),
			timeout: numeric.nullish(),
			window: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'cacheSettings.create': z
		.looseObject({
			action: z.string().nullish(),
			cache_condition: z.string().nullish(),
			name: z.string().nullish(),
			stale_ttl: z.string().nullish(),
			ttl: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'cacheSettings.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'cacheSettings.get': z
		.looseObject({
			action: z.string().nullish(),
			cache_condition: z.string().nullish(),
			name: z.string().nullish(),
			stale_ttl: z.string().nullish(),
			ttl: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'cacheSettings.list': z.array(
		z.looseObject({
			action: z.string().nullish(),
			cache_condition: z.string().nullish(),
			name: z.string().nullish(),
			stale_ttl: z.string().nullish(),
			ttl: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'cacheSettings.update': z
		.looseObject({
			action: z.string().nullish(),
			cache_condition: z.string().nullish(),
			name: z.string().nullish(),
			stale_ttl: z.string().nullish(),
			ttl: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'gzip.create': z
		.looseObject({
			cache_condition: z.string().nullish(),
			extensions: z.string().nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'gzip.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'gzip.get': z
		.looseObject({
			cache_condition: z.string().nullish(),
			extensions: z.string().nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'gzip.list': z.array(
		z.looseObject({
			cache_condition: z.string().nullish(),
			extensions: z.string().nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'gzip.update': z
		.looseObject({
			cache_condition: z.string().nullish(),
			extensions: z.string().nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'requestSettings.create': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			action: z.string().nullish(),
			default_host: z.string().nullish(),
			hash_keys: z.string().nullish(),
			name: z.string().nullish(),
			request_condition: z.string().nullish(),
			xff: z.string().nullish(),
			bypass_busy_wait: z.string().nullish(),
			force_miss: z.string().nullish(),
			force_ssl: z.string().nullish(),
			geo_headers: z.string().nullish(),
			max_stale_age: z.string().nullish(),
			timer_support: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'requestSettings.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'requestSettings.get': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			action: z.string().nullish(),
			default_host: z.string().nullish(),
			hash_keys: z.string().nullish(),
			name: z.string().nullish(),
			request_condition: z.string().nullish(),
			xff: z.string().nullish(),
			bypass_busy_wait: z.string().nullish(),
			force_miss: z.string().nullish(),
			force_ssl: z.string().nullish(),
			geo_headers: z.string().nullish(),
			max_stale_age: z.string().nullish(),
			timer_support: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'requestSettings.list': z.array(
		z.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			action: z.string().nullish(),
			default_host: z.string().nullish(),
			hash_keys: z.string().nullish(),
			name: z.string().nullish(),
			request_condition: z.string().nullish(),
			xff: z.string().nullish(),
			bypass_busy_wait: z.string().nullish(),
			force_miss: z.string().nullish(),
			force_ssl: z.string().nullish(),
			geo_headers: z.string().nullish(),
			max_stale_age: z.string().nullish(),
			timer_support: z.string().nullish(),
		}),
	),
	'requestSettings.update': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			action: z.string().nullish(),
			default_host: z.string().nullish(),
			hash_keys: z.string().nullish(),
			name: z.string().nullish(),
			request_condition: z.string().nullish(),
			xff: z.string().nullish(),
			bypass_busy_wait: z.string().nullish(),
			force_miss: z.string().nullish(),
			force_ssl: z.string().nullish(),
			geo_headers: z.string().nullish(),
			max_stale_age: z.string().nullish(),
			timer_support: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'settings.get': z
		.looseObject({
			'general.default_host': z.string().nullish(),
			'general.default_ttl': numeric.nullish(),
			'general.stale_if_error': z.union([z.boolean(), numeric]).nullish(),
			'general.stale_if_error_ttl': numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'settings.update': z
		.looseObject({
			'general.default_host': z.string().nullish(),
			'general.default_ttl': numeric.nullish(),
			'general.stale_if_error': z.union([z.boolean(), numeric]).nullish(),
			'general.stale_if_error_ttl': numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'pool.create': z
		.looseObject({
			tls_ca_cert: z.string().nullish(),
			tls_client_cert: z.string().nullish(),
			tls_cert_hostname: z.string().nullish(),
			use_tls: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			name: z.string().nullish(),
			shield: z.string().nullish(),
			request_condition: z.string().nullish(),
			tls_ciphers: z.string().nullish(),
			tls_sni_hostname: z.string().nullish(),
			min_tls_version: numeric.nullish(),
			max_tls_version: numeric.nullish(),
			healthcheck: z.string().nullish(),
			comment: z.string().nullish(),
			type: z.string().nullish(),
			override_host: z.string().nullish(),
			between_bytes_timeout: z.string().nullish(),
			connect_timeout: z.string().nullish(),
			first_byte_timeout: z.string().nullish(),
			max_conn_default: z.string().nullish(),
			tls_check_cert: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			quorum: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'pool.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'pool.get': z
		.looseObject({
			tls_ca_cert: z.string().nullish(),
			tls_client_cert: z.string().nullish(),
			tls_cert_hostname: z.string().nullish(),
			use_tls: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			name: z.string().nullish(),
			shield: z.string().nullish(),
			request_condition: z.string().nullish(),
			tls_ciphers: z.string().nullish(),
			tls_sni_hostname: z.string().nullish(),
			min_tls_version: numeric.nullish(),
			max_tls_version: numeric.nullish(),
			healthcheck: z.string().nullish(),
			comment: z.string().nullish(),
			type: z.string().nullish(),
			override_host: z.string().nullish(),
			between_bytes_timeout: z.string().nullish(),
			connect_timeout: z.string().nullish(),
			first_byte_timeout: z.string().nullish(),
			max_conn_default: z.string().nullish(),
			tls_check_cert: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			quorum: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'pool.list': z.array(
		z.looseObject({
			tls_ca_cert: z.string().nullish(),
			tls_client_cert: z.string().nullish(),
			tls_cert_hostname: z.string().nullish(),
			use_tls: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			name: z.string().nullish(),
			shield: z.string().nullish(),
			request_condition: z.string().nullish(),
			tls_ciphers: z.string().nullish(),
			tls_sni_hostname: z.string().nullish(),
			min_tls_version: numeric.nullish(),
			max_tls_version: numeric.nullish(),
			healthcheck: z.string().nullish(),
			comment: z.string().nullish(),
			type: z.string().nullish(),
			override_host: z.string().nullish(),
			between_bytes_timeout: z.string().nullish(),
			connect_timeout: z.string().nullish(),
			first_byte_timeout: z.string().nullish(),
			max_conn_default: z.string().nullish(),
			tls_check_cert: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			quorum: z.string().nullish(),
		}),
	),
	'pool.update': z
		.looseObject({
			tls_ca_cert: z.string().nullish(),
			tls_client_cert: z.string().nullish(),
			tls_cert_hostname: z.string().nullish(),
			use_tls: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			name: z.string().nullish(),
			shield: z.string().nullish(),
			request_condition: z.string().nullish(),
			tls_ciphers: z.string().nullish(),
			tls_sni_hostname: z.string().nullish(),
			min_tls_version: numeric.nullish(),
			max_tls_version: numeric.nullish(),
			healthcheck: z.string().nullish(),
			comment: z.string().nullish(),
			type: z.string().nullish(),
			override_host: z.string().nullish(),
			between_bytes_timeout: z.string().nullish(),
			connect_timeout: z.string().nullish(),
			first_byte_timeout: z.string().nullish(),
			max_conn_default: z.string().nullish(),
			tls_check_cert: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			quorum: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'director.create': z
		.looseObject({
			capacity: numeric.nullish(),
			comment: z.string().nullish(),
			name: z.string().nullish(),
			quorum: numeric.nullish(),
			shield: z.string().nullish(),
			type: numeric.nullish(),
			retries: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'director.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'director.get': z
		.looseObject({
			capacity: numeric.nullish(),
			comment: z.string().nullish(),
			name: z.string().nullish(),
			quorum: numeric.nullish(),
			shield: z.string().nullish(),
			type: numeric.nullish(),
			retries: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'director.list': z.array(
		z.looseObject({
			capacity: numeric.nullish(),
			comment: z.string().nullish(),
			name: z.string().nullish(),
			quorum: numeric.nullish(),
			shield: z.string().nullish(),
			type: numeric.nullish(),
			retries: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'director.update': z
		.looseObject({
			capacity: numeric.nullish(),
			comment: z.string().nullish(),
			name: z.string().nullish(),
			quorum: numeric.nullish(),
			shield: z.string().nullish(),
			type: numeric.nullish(),
			retries: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'condition.create': z
		.looseObject({
			comment: z.string().nullish(),
			name: z.string().nullish(),
			priority: z.string().nullish(),
			statement: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'condition.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'condition.get': z
		.looseObject({
			comment: z.string().nullish(),
			name: z.string().nullish(),
			priority: z.string().nullish(),
			statement: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'condition.list': z.array(
		z.looseObject({
			comment: z.string().nullish(),
			name: z.string().nullish(),
			priority: z.string().nullish(),
			statement: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'condition.update': z
		.looseObject({
			comment: z.string().nullish(),
			name: z.string().nullish(),
			priority: z.string().nullish(),
			statement: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dictionary.create': z
		.looseObject({
			name: z.string().nullish(),
			write_only: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dictionary.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dictionary.get': z
		.looseObject({
			name: z.string().nullish(),
			write_only: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dictionary.list': z.array(
		z.looseObject({
			name: z.string().nullish(),
			write_only: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'dictionary.update': z
		.looseObject({
			name: z.string().nullish(),
			write_only: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'acl.create': z
		.looseObject({
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'acl.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'acl.get': z
		.looseObject({
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'acl.list': z.array(
		z.looseObject({
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'acl.update': z
		.looseObject({
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'aclEntry.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'aclEntry.get': z
		.looseObject({
			negated: numeric.nullish(),
			comment: z.string().nullish(),
			ip: z.string().nullish(),
			subnet: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			acl_id: z.union([z.string(), z.number()]).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'aclEntry.list': z.array(
		z.looseObject({
			negated: numeric.nullish(),
			comment: z.string().nullish(),
			ip: z.string().nullish(),
			subnet: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			acl_id: z.union([z.string(), z.number()]).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'purge.clearAll': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'purge.clearTag': z
		.looseObject({
			status: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'contact.create': z
		.looseObject({
			user_id: z.union([z.string(), z.number()]).nullish(),
			contact_type: z.string().nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'contact.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'contact.list': z.array(
		z.looseObject({
			user_id: z.union([z.string(), z.number()]).nullish(),
			contact_type: z.string().nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'content.check': z.array(
		z.looseObject({
			hash: z.string().nullish(),
			response_time: numeric.nullish(),
			server: z.string().nullish(),
			pop: z.string().nullish(),
		}),
	),
	'configStore.create': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			name: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'configStore.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'configStore.get': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			name: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'configStore.getInfo': z
		.looseObject({
			item_count: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'configStore.list': z.array(
		z.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			name: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'configStore.update': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			name: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'configStoreItem.create': z
		.looseObject({
			item_key: z.string().nullish(),
			item_value: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'configStoreItem.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'configStoreItem.get': z
		.looseObject({
			item_key: z.string().nullish(),
			item_value: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'configStoreItem.list': z.array(
		z.looseObject({
			item_key: z.string().nullish(),
			item_value: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'configStoreItem.update': z
		.looseObject({
			item_key: z.string().nullish(),
			item_value: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'configStoreItem.upsert': z
		.looseObject({
			item_key: z.string().nullish(),
			item_value: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dictionaryItem.create': z
		.looseObject({
			item_key: z.string().nullish(),
			item_value: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			dictionary_id: z.union([z.string(), z.number()]).nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dictionaryItem.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dictionaryItem.get': z
		.looseObject({
			item_key: z.string().nullish(),
			item_value: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			dictionary_id: z.union([z.string(), z.number()]).nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dictionaryItem.list': z.array(
		z.looseObject({
			item_key: z.string().nullish(),
			item_value: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			dictionary_id: z.union([z.string(), z.number()]).nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'dictionaryItem.update': z
		.looseObject({
			item_key: z.string().nullish(),
			item_value: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			dictionary_id: z.union([z.string(), z.number()]).nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dictionaryItem.upsert': z
		.looseObject({
			item_key: z.string().nullish(),
			item_value: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			dictionary_id: z.union([z.string(), z.number()]).nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dictionaryInfo.get': z
		.looseObject({
			last_updated: z.string().nullish(),
			item_count: numeric.nullish(),
			digest: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'directorBackend.create': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			backend_name: z.string().nullish(),
			director: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'directorBackend.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'directorBackend.get': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			backend_name: z.string().nullish(),
			director: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'header.create': z
		.looseObject({
			action: z.string().nullish(),
			cache_condition: z.string().nullish(),
			dst: z.string().nullish(),
			name: z.string().nullish(),
			regex: z.string().nullish(),
			request_condition: z.string().nullish(),
			response_condition: z.string().nullish(),
			src: z.string().nullish(),
			substitution: z.string().nullish(),
			type: z.string().nullish(),
			ignore_if_set: z.string().nullish(),
			priority: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'header.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'header.get': z
		.looseObject({
			action: z.string().nullish(),
			cache_condition: z.string().nullish(),
			dst: z.string().nullish(),
			name: z.string().nullish(),
			regex: z.string().nullish(),
			request_condition: z.string().nullish(),
			response_condition: z.string().nullish(),
			src: z.string().nullish(),
			substitution: z.string().nullish(),
			type: z.string().nullish(),
			ignore_if_set: z.string().nullish(),
			priority: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'header.list': z.array(
		z.looseObject({
			action: z.string().nullish(),
			cache_condition: z.string().nullish(),
			dst: z.string().nullish(),
			name: z.string().nullish(),
			regex: z.string().nullish(),
			request_condition: z.string().nullish(),
			response_condition: z.string().nullish(),
			src: z.string().nullish(),
			substitution: z.string().nullish(),
			type: z.string().nullish(),
			ignore_if_set: z.string().nullish(),
			priority: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'header.update': z
		.looseObject({
			action: z.string().nullish(),
			cache_condition: z.string().nullish(),
			dst: z.string().nullish(),
			name: z.string().nullish(),
			regex: z.string().nullish(),
			request_condition: z.string().nullish(),
			response_condition: z.string().nullish(),
			src: z.string().nullish(),
			substitution: z.string().nullish(),
			type: z.string().nullish(),
			ignore_if_set: z.string().nullish(),
			priority: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'http3.create': z
		.looseObject({
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			feature_revision: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'http3.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'http3.get': z
		.looseObject({
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			feature_revision: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'imageOptimizerDefaultSettings.get': z
		.looseObject({
			resize_filter: z.string().nullish(),
			webp: z.union([z.boolean(), numeric]).nullish(),
			webp_quality: numeric.nullish(),
			jpeg_type: z.string().nullish(),
			jpeg_quality: numeric.nullish(),
			upscale: z.union([z.boolean(), numeric]).nullish(),
			allow_video: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'pop.list': z.array(
		z.looseObject({
			code: z.string().nullish(),
			name: z.string().nullish(),
			group: z.string().nullish(),
			region: z.string().nullish(),
			stats_region: z.string().nullish(),
			billing_region: z.string().nullish(),
			shield: z.string().nullish(),
		}),
	),
	'rateLimiter.create': z
		.looseObject({
			name: z.string().nullish(),
			uri_dictionary_name: z.string().nullish(),
			rps_limit: numeric.nullish(),
			window_size: numeric.nullish(),
			penalty_box_duration: numeric.nullish(),
			action: z.string().nullish(),
			response_object_name: z.string().nullish(),
			logger_type: z.string().nullish(),
			feature_revision: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'rateLimiter.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'rateLimiter.get': z
		.looseObject({
			name: z.string().nullish(),
			uri_dictionary_name: z.string().nullish(),
			rps_limit: numeric.nullish(),
			window_size: numeric.nullish(),
			penalty_box_duration: numeric.nullish(),
			action: z.string().nullish(),
			response_object_name: z.string().nullish(),
			logger_type: z.string().nullish(),
			feature_revision: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'rateLimiter.list': z.array(
		z.looseObject({
			name: z.string().nullish(),
			uri_dictionary_name: z.string().nullish(),
			rps_limit: numeric.nullish(),
			window_size: numeric.nullish(),
			penalty_box_duration: numeric.nullish(),
			action: z.string().nullish(),
			response_object_name: z.string().nullish(),
			logger_type: z.string().nullish(),
			feature_revision: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'rateLimiter.update': z
		.looseObject({
			name: z.string().nullish(),
			uri_dictionary_name: z.string().nullish(),
			rps_limit: numeric.nullish(),
			window_size: numeric.nullish(),
			penalty_box_duration: numeric.nullish(),
			action: z.string().nullish(),
			response_object_name: z.string().nullish(),
			logger_type: z.string().nullish(),
			feature_revision: numeric.nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'resource.create': z
		.looseObject({
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			href: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'resource.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'resource.get': z
		.looseObject({
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			href: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'resource.list': z.array(
		z.looseObject({
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			href: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
		}),
	),
	'resource.update': z
		.looseObject({
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			href: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'responseObject.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'responseObject.get': z
		.looseObject({
			cache_condition: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			response: z.string().nullish(),
			request_condition: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'responseObject.list': z.array(
		z.looseObject({
			cache_condition: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			response: z.string().nullish(),
			request_condition: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'server.create': z
		.looseObject({
			weight: numeric.nullish(),
			max_conn: numeric.nullish(),
			port: numeric.nullish(),
			address: z.string().nullish(),
			comment: z.string().nullish(),
			disabled: z.union([z.boolean(), numeric]).nullish(),
			override_host: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			pool_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'server.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'server.get': z
		.looseObject({
			weight: numeric.nullish(),
			max_conn: numeric.nullish(),
			port: numeric.nullish(),
			address: z.string().nullish(),
			comment: z.string().nullish(),
			disabled: z.union([z.boolean(), numeric]).nullish(),
			override_host: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			pool_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'server.list': z.array(
		z.looseObject({
			weight: numeric.nullish(),
			max_conn: numeric.nullish(),
			port: numeric.nullish(),
			address: z.string().nullish(),
			comment: z.string().nullish(),
			disabled: z.union([z.boolean(), numeric]).nullish(),
			override_host: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			pool_id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'server.update': z
		.looseObject({
			weight: numeric.nullish(),
			max_conn: numeric.nullish(),
			port: numeric.nullish(),
			address: z.string().nullish(),
			comment: z.string().nullish(),
			disabled: z.union([z.boolean(), numeric]).nullish(),
			override_host: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			pool_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'snippet.create': z
		.looseObject({
			name: z.string().nullish(),
			content: z.string().nullish(),
			type: z.string().nullish(),
			priority: z.string().nullish(),
			dynamic: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'snippet.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'snippet.get': z
		.looseObject({
			name: z.string().nullish(),
			content: z.string().nullish(),
			type: z.string().nullish(),
			priority: z.string().nullish(),
			dynamic: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'snippet.getDynamic': z
		.looseObject({
			name: z.string().nullish(),
			content: z.string().nullish(),
			type: z.string().nullish(),
			priority: z.string().nullish(),
			dynamic: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'snippet.list': z.array(
		z.looseObject({
			name: z.string().nullish(),
			content: z.string().nullish(),
			type: z.string().nullish(),
			priority: z.string().nullish(),
			dynamic: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'snippet.update': z
		.looseObject({
			name: z.string().nullish(),
			content: z.string().nullish(),
			type: z.string().nullish(),
			priority: z.string().nullish(),
			dynamic: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'snippet.updateDynamic': z
		.looseObject({
			name: z.string().nullish(),
			content: z.string().nullish(),
			type: z.string().nullish(),
			priority: z.string().nullish(),
			dynamic: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'tlsCertificates.getBlob': z
		.looseObject({
			cert_blob: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'user.create': z
		.looseObject({
			login: z.string().nullish(),
			name: z.string().nullish(),
			limit_services: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			two_factor_auth_enabled: z.union([z.boolean(), numeric]).nullish(),
			two_factor_setup_required: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			email_hash: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'user.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'user.getCurrent': z
		.looseObject({
			login: z.string().nullish(),
			name: z.string().nullish(),
			limit_services: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			two_factor_auth_enabled: z.union([z.boolean(), numeric]).nullish(),
			two_factor_setup_required: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			email_hash: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'user.get': z
		.looseObject({
			login: z.string().nullish(),
			name: z.string().nullish(),
			limit_services: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			two_factor_auth_enabled: z.union([z.boolean(), numeric]).nullish(),
			two_factor_setup_required: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			email_hash: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'user.update': z
		.looseObject({
			login: z.string().nullish(),
			name: z.string().nullish(),
			limit_services: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			two_factor_auth_enabled: z.union([z.boolean(), numeric]).nullish(),
			two_factor_setup_required: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			email_hash: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'vcl.create': z
		.looseObject({
			main: z.union([z.boolean(), numeric]).nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'vcl.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'vcl.download': z.string(),
	'vcl.getBoilerplate': z.string(),
	'vcl.get': z
		.looseObject({
			main: z.union([z.boolean(), numeric]).nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'vcl.getGenerated': z
		.looseObject({
			main: z.union([z.boolean(), numeric]).nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'vcl.list': z.array(
		z.looseObject({
			main: z.union([z.boolean(), numeric]).nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'vcl.setMain': z
		.looseObject({
			main: z.union([z.boolean(), numeric]).nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'vcl.update': z
		.looseObject({
			main: z.union([z.boolean(), numeric]).nullish(),
			name: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'vclDiff.compareVersions': z
		.looseObject({
			from: numeric.nullish(),
			to: numeric.nullish(),
			format: z.string().nullish(),
			diff: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'customer.delete': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'customer.get': z
		.looseObject({
			billing_contact_id: z.union([z.string(), z.number()]).nullish(),
			billing_network_type: z.string().nullish(),
			billing_ref: z.string().nullish(),
			can_configure_wordpress: z.union([z.boolean(), numeric]).nullish(),
			force_2fa: z.union([z.boolean(), numeric]).nullish(),
			force_sso: z.union([z.boolean(), numeric]).nullish(),
			has_account_panel: z.union([z.boolean(), numeric]).nullish(),
			has_improved_events: z.union([z.boolean(), numeric]).nullish(),
			has_improved_ssl_config: z.union([z.boolean(), numeric]).nullish(),
			has_openstack_logging: z.union([z.boolean(), numeric]).nullish(),
			has_pci: z.union([z.boolean(), numeric]).nullish(),
			ip_whitelist: z.string().nullish(),
			legal_contact_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			owner_id: z.union([z.string(), z.number()]).nullish(),
			phone_number: z.string().nullish(),
			postal_address: z.string().nullish(),
			pricing_plan: z.string().nullish(),
			pricing_plan_id: z.union([z.string(), z.number()]).nullish(),
			security_contact_id: z.union([z.string(), z.number()]).nullish(),
			technical_contact_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'customer.getCurrent': z
		.looseObject({
			billing_contact_id: z.union([z.string(), z.number()]).nullish(),
			billing_network_type: z.string().nullish(),
			billing_ref: z.string().nullish(),
			can_configure_wordpress: z.union([z.boolean(), numeric]).nullish(),
			force_2fa: z.union([z.boolean(), numeric]).nullish(),
			force_sso: z.union([z.boolean(), numeric]).nullish(),
			has_account_panel: z.union([z.boolean(), numeric]).nullish(),
			has_improved_events: z.union([z.boolean(), numeric]).nullish(),
			has_improved_ssl_config: z.union([z.boolean(), numeric]).nullish(),
			has_openstack_logging: z.union([z.boolean(), numeric]).nullish(),
			has_pci: z.union([z.boolean(), numeric]).nullish(),
			ip_whitelist: z.string().nullish(),
			legal_contact_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			owner_id: z.union([z.string(), z.number()]).nullish(),
			phone_number: z.string().nullish(),
			postal_address: z.string().nullish(),
			pricing_plan: z.string().nullish(),
			pricing_plan_id: z.union([z.string(), z.number()]).nullish(),
			security_contact_id: z.union([z.string(), z.number()]).nullish(),
			technical_contact_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'customer.listUsers': z.array(
		z.looseObject({
			login: z.string().nullish(),
			name: z.string().nullish(),
			limit_services: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			two_factor_auth_enabled: z.union([z.boolean(), numeric]).nullish(),
			two_factor_setup_required: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			email_hash: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'customer.update': z
		.looseObject({
			billing_contact_id: z.union([z.string(), z.number()]).nullish(),
			billing_network_type: z.string().nullish(),
			billing_ref: z.string().nullish(),
			can_configure_wordpress: z.union([z.boolean(), numeric]).nullish(),
			force_2fa: z.union([z.boolean(), numeric]).nullish(),
			force_sso: z.union([z.boolean(), numeric]).nullish(),
			has_account_panel: z.union([z.boolean(), numeric]).nullish(),
			has_improved_events: z.union([z.boolean(), numeric]).nullish(),
			has_improved_ssl_config: z.union([z.boolean(), numeric]).nullish(),
			has_openstack_logging: z.union([z.boolean(), numeric]).nullish(),
			has_pci: z.union([z.boolean(), numeric]).nullish(),
			ip_whitelist: z.string().nullish(),
			legal_contact_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			owner_id: z.union([z.string(), z.number()]).nullish(),
			phone_number: z.string().nullish(),
			postal_address: z.string().nullish(),
			pricing_plan: z.string().nullish(),
			pricing_plan_id: z.union([z.string(), z.number()]).nullish(),
			security_contact_id: z.union([z.string(), z.number()]).nullish(),
			technical_contact_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'billingInvoices.get': z
		.looseObject({
			customer_id: z.union([z.string(), z.number()]).nullish(),
			invoice_id: z.union([z.string(), z.number()]).nullish(),
			invoice_posted_on: z.string().nullish(),
			billing_start_date: z.string().nullish(),
			billing_end_date: z.string().nullish(),
			statement_number: z.string().nullish(),
			currency_code: z.string().nullish(),
			monthly_transaction_amount: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'billingInvoices.getMonthToDate': z
		.looseObject({
			customer_id: z.union([z.string(), z.number()]).nullish(),
			invoice_id: z.union([z.string(), z.number()]).nullish(),
			billing_start_date: z.string().nullish(),
			billing_end_date: z.string().nullish(),
			monthly_transaction_amount: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'apexRedirect.create': z
		.looseObject({
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			status_code: numeric.nullish(),
			feature_revision: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'apexRedirect.delete': z
		.looseObject({
			status: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'apexRedirect.get': z
		.looseObject({
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			status_code: numeric.nullish(),
			feature_revision: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'apexRedirect.list': z.array(
		z.looseObject({
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			status_code: numeric.nullish(),
			feature_revision: numeric.nullish(),
		}),
	),
	'apexRedirect.update': z
		.looseObject({
			service_id: z.union([z.string(), z.number()]).nullish(),
			version: numeric.nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			status_code: numeric.nullish(),
			feature_revision: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'managedDomains.get': z
		.looseObject({
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			fqdn: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
			routing_configuration_id: z.union([z.string(), z.number()]).nullish(),
			description: z.string().nullish(),
			activated: z.union([z.boolean(), numeric]).nullish(),
			verified: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'managedDomains.list': z
		.looseObject({
			data: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).optional() }),
			),
			meta: z.looseObject({
				limit: numeric.nullish(),
				next_cursor: z.string().nullish(),
				sort: z.string().nullish(),
				total: numeric.nullish(),
			}),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'routingConfigs.activateDraft': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			comment: z.string().nullish(),
			created_at: z.string().nullish(),
			activated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'routingConfigs.deactivate': z
		.looseObject({
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			activated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'routingConfigs.get': z
		.looseObject({
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			activated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'routingConfigs.getPath': z
		.looseObject({
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			path: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'routingConfigs.getRule': z
		.looseObject({
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			is_default: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'routingConfigs.reactivateVersion': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			comment: z.string().nullish(),
			created_at: z.string().nullish(),
			activated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'iamRoles.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'iamRoles.list': z
		.looseObject({
			limit: numeric.nullish(),
			next_cursor: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'version.changeState': z
		.looseObject({
			active: z.union([z.boolean(), numeric]).nullish(),
			comment: z.string().nullish(),
			deployed: z.union([z.boolean(), numeric]).nullish(),
			locked: z.union([z.boolean(), numeric]).nullish(),
			number: numeric.nullish(),
			staging: z.union([z.boolean(), numeric]).nullish(),
			testing: z.union([z.boolean(), numeric]).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			service_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'service.updateOwnership': z
		.looseObject({
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			comment: z.string().nullish(),
			name: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			paused: z.union([z.boolean(), numeric]).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'aclEntry.create': z.looseObject({
		id: pathId,
		ip: z.string().optional(),
		subnet: numeric.nullish(),
		negated: numeric.nullish(),
	}),
	'responseObject.create': z.looseObject({
		name: z.string(),
		status: z.string().nullish(),
		content: z.string().nullish(),
	}),
	'aclEntry.update': z.looseObject({
		id: pathId,
		ip: z.string().optional(),
		subnet: numeric.nullish(),
		negated: numeric.nullish(),
	}),
	'responseObject.update': z.looseObject({
		name: z.string(),
		status: z.string().nullish(),
		content: z.string().nullish(),
	}),
	'purge.clearUrl': z.looseObject({
		status: z.string(),
		id: z.string().optional(),
	}),
	'purge.clearTags': z.record(z.string(), z.json()).refine(hasResult),
};
