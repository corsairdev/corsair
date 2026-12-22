// https://docs.hetzner.cloud/cloud.spec.json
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
export const hetznerEndpointInputSchemas = {
	'actions.list': z.strictObject({ id: z.array(z.number().int()) }),
	'actions.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'certificates.list': z.strictObject({
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		name: z.string().optional(),
		label_selector: z.string().optional(),
		type: z.array(z.enum(['uploaded', 'managed'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'certificates.listActions': z.strictObject({
		id: z.array(z.number().int()).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'certificates.getAction': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'certificates.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'certificates.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'certificates.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'certificates.listActionsForCertificate': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'certificates.retry': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'firewalls.list': z.strictObject({
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		name: z.string().optional(),
		label_selector: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'firewalls.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
			rules: z
				.array(
					z.strictObject({
						description: z.string().nullish(),
						direction: z.enum(['in', 'out']),
						source_ips: z.array(z.string()).optional(),
						destination_ips: z.array(z.string()).optional(),
						protocol: z.enum(['tcp', 'udp', 'icmp', 'esp', 'gre']),
						port: z
							.string()
							.nullish()
							.transform((value) => value ?? undefined),
					}),
				)
				.optional(),
			apply_to: z
				.array(
					z.strictObject({
						type: z.enum(['server', 'label_selector']),
						server: z
							.strictObject({
								id: z.union([
									z.number().int(),
									z
										.string()
										.regex(/^\d+$/)
										.transform(Number)
										.pipe(z.number().int()),
								]),
							})
							.optional(),
						label_selector: z.strictObject({ selector: z.string() }).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'firewalls.listActions': z.strictObject({
		id: z.array(z.number().int()).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'firewalls.getAction': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'firewalls.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'firewalls.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'firewalls.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'firewalls.listActionsForFirewall': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'firewalls.applyToResources': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			apply_to: z.array(
				z.strictObject({
					type: z.enum(['server', 'label_selector']),
					server: z
						.strictObject({
							id: z.union([
								z.number().int(),
								z
									.string()
									.regex(/^\d+$/)
									.transform(Number)
									.pipe(z.number().int()),
							]),
						})
						.optional(),
					label_selector: z.strictObject({ selector: z.string() }).optional(),
				}),
			),
		}),
	}),
	'firewalls.removeFromResources': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			remove_from: z.array(
				z.strictObject({
					type: z.enum(['server', 'label_selector']),
					server: z
						.strictObject({
							id: z.union([
								z.number().int(),
								z
									.string()
									.regex(/^\d+$/)
									.transform(Number)
									.pipe(z.number().int()),
							]),
						})
						.optional(),
					label_selector: z.strictObject({ selector: z.string() }).optional(),
				}),
			),
		}),
	}),
	'firewalls.setRules': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			rules: z.array(
				z.strictObject({
					description: z.string().nullish(),
					direction: z.enum(['in', 'out']),
					source_ips: z.array(z.string()).optional(),
					destination_ips: z.array(z.string()).optional(),
					protocol: z.enum(['tcp', 'udp', 'icmp', 'esp', 'gre']),
					port: z
						.string()
						.nullish()
						.transform((value) => value ?? undefined),
				}),
			),
		}),
	}),
	'floatingIps.list': z.strictObject({
		name: z.string().optional(),
		label_selector: z.string().optional(),
		ip: z.string().optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'floatingIps.create': z.strictObject({
		body: z.strictObject({
			type: z.enum(['ipv4', 'ipv6']),
			server: z.number().int().nullish(),
			home_location: z.union([z.string(), z.number().int()]).optional(),
			description: z.string().nullish(),
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'floatingIps.listActions': z.strictObject({
		id: z.array(z.number().int()).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'floatingIps.getAction': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'floatingIps.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'floatingIps.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			description: z.string().nullish(),
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'floatingIps.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'floatingIps.listActionsForIp': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'floatingIps.assign': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ server: z.number().int() }),
	}),
	'floatingIps.changeDnsPtr': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ ip: z.string(), dns_ptr: z.string().nullable() }),
	}),
	'floatingIps.changeProtection': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ delete: z.boolean() }),
	}),
	'floatingIps.unassign': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'images.list': z.strictObject({
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		type: z.array(z.enum(['system', 'app', 'snapshot', 'backup'])).optional(),
		status: z
			.array(z.enum(['available', 'creating', 'unavailable']))
			.optional(),
		bound_to: z.array(z.string()).optional(),
		include_deprecated: z.boolean().optional(),
		name: z.string().optional(),
		label_selector: z.string().optional(),
		architecture: z.enum(['x86', 'arm']).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'images.listActions': z.strictObject({
		id: z.array(z.number().int()).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'images.getAction': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'images.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'images.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			description: z.string().optional(),
			type: z.enum(['snapshot']).optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'images.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'images.listActionsForImage': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'images.changeProtection': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ delete: z.boolean().optional() }),
	}),
	'isos.list': z.strictObject({
		name: z.string().optional(),
		architecture: z.enum(['x86', 'arm']).optional(),
		include_architecture_wildcard: z.boolean().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		sort: z
			.array(
				z.enum(['id', 'id:asc', 'id:desc', 'name', 'name:asc', 'name:desc']),
			)
			.optional(),
	}),
	'isos.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'loadBalancerTypes.list': z.strictObject({
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'max_connections',
					'max_connections:asc',
					'max_connections:desc',
					'max_services',
					'max_services:asc',
					'max_services:desc',
					'max_targets',
					'max_targets:asc',
					'max_targets:desc',
					'max_assigned_certificates',
					'max_assigned_certificates:asc',
					'max_assigned_certificates:desc',
				]),
			)
			.optional(),
		name: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'loadBalancerTypes.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'loadBalancers.list': z.strictObject({
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		name: z.string().optional(),
		label_selector: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'loadBalancers.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			load_balancer_type: z.string(),
			algorithm: z
				.strictObject({ type: z.enum(['round_robin', 'least_connections']) })
				.optional(),
			services: z
				.array(
					z.union([
						z.strictObject({
							protocol: z.enum(['tcp']),
							listen_port: z.number().int(),
							destination_port: z.number().int(),
							proxyprotocol: z.boolean(),
							health_check: z.strictObject({
								protocol: z.json(),
								port: z.json(),
								interval: z.json(),
								timeout: z.json(),
								retries: z.json(),
								http: z.json().optional(),
							}),
						}),
						z.strictObject({
							protocol: z.enum(['http']),
							listen_port: z.number().int(),
							destination_port: z.number().int(),
							proxyprotocol: z.boolean(),
							health_check: z.strictObject({
								protocol: z.json(),
								port: z.json(),
								interval: z.json(),
								timeout: z.json(),
								retries: z.json(),
								http: z.json().optional(),
							}),
							http: z.strictObject({
								cookie_name: z.json(),
								cookie_lifetime: z.json(),
								timeout_idle: z.json(),
								sticky_sessions: z.json(),
							}),
						}),
						z.strictObject({
							protocol: z.enum(['https']),
							listen_port: z.number().int(),
							destination_port: z.number().int(),
							proxyprotocol: z.boolean(),
							health_check: z.strictObject({
								protocol: z.json(),
								port: z.json(),
								interval: z.json(),
								timeout: z.json(),
								retries: z.json(),
								http: z.json().optional(),
							}),
							http: z.strictObject({
								cookie_name: z.json(),
								cookie_lifetime: z.json(),
								timeout_idle: z.json(),
								certificates: z.json(),
								redirect_http: z.json(),
								sticky_sessions: z.json(),
							}),
						}),
					]),
				)
				.optional(),
			targets: z
				.array(
					z.strictObject({
						type: z.enum(['server', 'label_selector', 'ip']),
						server: z
							.strictObject({
								id: z.union([
									z.number().int(),
									z
										.string()
										.regex(/^\d+$/)
										.transform(Number)
										.pipe(z.number().int()),
								]),
								ip: z.string().optional(),
							})
							.optional(),
						label_selector: z.strictObject({ selector: z.string() }).optional(),
						ip: z.strictObject({ ip: z.string() }).optional(),
						use_private_ip: z.boolean().optional(),
					}),
				)
				.optional(),
			labels: z.record(z.string(), z.json()).optional(),
			public_interface: z.boolean().optional(),
			public_net: z
				.strictObject({
					ipv4: z.number().int().optional(),
					ipv6: z.number().int().optional(),
				})
				.optional(),
			network: z.number().int().optional(),
			network_zone: z.string().optional(),
			location: z.string().optional(),
		}),
	}),
	'loadBalancers.listActions': z.strictObject({
		id: z.array(z.number().int()).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'loadBalancers.getAction': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'loadBalancers.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'loadBalancers.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'loadBalancers.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'loadBalancers.listActionsForBalancer': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'loadBalancers.addService': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			protocol: z.enum(['tcp', 'http', 'https']),
			listen_port: z.number().int(),
			destination_port: z.number().int(),
			proxyprotocol: z.boolean(),
			health_check: z.strictObject({
				protocol: z.enum(['tcp', 'http']),
				port: z.number().int(),
				interval: z.number().int(),
				timeout: z.number().int(),
				retries: z.number().int(),
				http: z
					.strictObject({
						domain: z.string().nullish(),
						path: z.string().optional(),
						response: z.string().optional(),
						status_codes: z.array(z.string()).optional(),
						tls: z.boolean().optional(),
					})
					.optional(),
			}),
			http: z
				.strictObject({
					cookie_name: z.string().optional(),
					cookie_lifetime: z.number().int().optional(),
					timeout_idle: z.number().int().optional(),
					certificates: z.array(z.number().int()).optional(),
					redirect_http: z.boolean().optional(),
					sticky_sessions: z.boolean().optional(),
				})
				.optional(),
		}),
	}),
	'loadBalancers.addTarget': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z
			.strictObject({
				type: z.enum(['server', 'label_selector', 'ip']),
				server: z
					.strictObject({
						id: z.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						]),
						ip: z.string().optional(),
					})
					.optional(),
				label_selector: z
					.strictObject({ selector: z.string().min(1) })
					.optional(),
				ip: z.strictObject({ ip: z.string().min(1) }).optional(),
				use_private_ip: z.boolean().optional(),
			})
			.superRefine((target, ctx) => {
				for (const kind of ['server', 'label_selector', 'ip'] as const) {
					if ((kind === target.type) !== (target[kind] !== undefined))
						ctx.addIssue({
							code: 'custom',
							path: [kind],
							message: 'Supply only the target that matches type',
						});
				}
			}),
	}),
	'loadBalancers.attachToNetwork': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			network: z.number().int(),
			ip: z.string().optional(),
			ip_range: z.string().optional(),
		}),
	}),
	'loadBalancers.changeAlgorithm': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			type: z.enum(['round_robin', 'least_connections']),
		}),
	}),
	'loadBalancers.changeDnsPtr': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ ip: z.string(), dns_ptr: z.string().nullable() }),
	}),
	'loadBalancers.changeProtection': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ delete: z.boolean().optional() }),
	}),
	'loadBalancers.changeType': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ load_balancer_type: z.string() }),
	}),
	'loadBalancers.deleteService': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ listen_port: z.number().int() }),
	}),
	'loadBalancers.detachFromNetwork': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ network: z.number().int() }),
	}),
	'loadBalancers.disablePublicInterface': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'loadBalancers.enablePublicInterface': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'loadBalancers.removeTarget': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z
			.strictObject({
				type: z.enum(['server', 'label_selector', 'ip']),
				server: z
					.strictObject({
						id: z.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						]),
						ip: z.string().optional(),
					})
					.optional(),
				label_selector: z
					.strictObject({ selector: z.string().min(1) })
					.optional(),
				ip: z.strictObject({ ip: z.string().min(1) }).optional(),
			})
			.superRefine((target, ctx) => {
				for (const kind of ['server', 'label_selector', 'ip'] as const) {
					if ((kind === target.type) !== (target[kind] !== undefined))
						ctx.addIssue({
							code: 'custom',
							path: [kind],
							message: 'Supply only the target that matches type',
						});
				}
			}),
	}),
	'loadBalancers.updateService': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			protocol: z.enum(['tcp', 'http', 'https']).optional(),
			listen_port: z.number().int(),
			destination_port: z.number().int().optional(),
			proxyprotocol: z.boolean().optional(),
			health_check: z
				.strictObject({
					protocol: z.enum(['tcp', 'http']).optional(),
					port: z.number().int().optional(),
					interval: z.number().int().optional(),
					timeout: z.number().int().optional(),
					retries: z.number().int().optional(),
					http: z
						.strictObject({
							domain: z.string().nullish(),
							path: z.string().optional(),
							response: z.string().optional(),
							status_codes: z.array(z.string()).optional(),
							tls: z.boolean().optional(),
						})
						.optional(),
				})
				.optional(),
			http: z
				.strictObject({
					cookie_name: z.string().optional(),
					cookie_lifetime: z.number().int().optional(),
					timeout_idle: z.number().int().optional(),
					certificates: z.array(z.number().int()).optional(),
					redirect_http: z.boolean().optional(),
					sticky_sessions: z.boolean().optional(),
				})
				.optional(),
		}),
	}),
	'loadBalancers.getMetrics': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		type: z.array(
			z.enum([
				'open_connections',
				'connections_per_second',
				'requests_per_second',
				'bandwidth',
			]),
		),
		start: z.string(),
		end: z.string(),
		step: z.string().optional(),
	}),
	'locations.list': z.strictObject({
		name: z.string().optional(),
		sort: z
			.array(
				z.enum(['id', 'id:asc', 'id:desc', 'name', 'name:asc', 'name:desc']),
			)
			.optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'locations.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'networks.list': z.strictObject({
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		name: z.string().optional(),
		label_selector: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'networks.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			ip_range: z.string(),
			labels: z.record(z.string(), z.string()).optional(),
		}),
	}),
	'networks.listActions': z.strictObject({
		id: z.array(z.number().int()).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'networks.getAction': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'networks.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'networks.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
			expose_routes_to_vswitch: z.boolean().optional(),
		}),
	}),
	'networks.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'networks.listActionsForNetwork': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'networks.addRoute': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ destination: z.string(), gateway: z.string() }),
	}),
	'networks.addSubnet': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			type: z.enum(['cloud', 'server', 'vswitch']),
			ip_range: z.string().optional(),
			network_zone: z.string(),
			vswitch_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
		}),
	}),
	'networks.changeIpRange': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ ip_range: z.string() }),
	}),
	'networks.changeProtection': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ delete: z.boolean().optional() }),
	}),
	'networks.deleteRoute': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ destination: z.string(), gateway: z.string() }),
	}),
	'networks.deleteSubnet': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ ip_range: z.string() }),
	}),
	'networks.listMembers': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		type: z.array(z.enum(['server', 'load_balancer'])).optional(),
		subnet: z.array(z.string()).optional(),
		status: z
			.array(z.enum(['ok', 'attaching', 'detaching', 'updating', 'error']))
			.optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'type',
					'type:asc',
					'type:desc',
					'status',
					'status:asc',
					'status:desc',
					'ip',
					'ip:asc',
					'ip:desc',
				]),
			)
			.optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'placementGroups.list': z.strictObject({
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		name: z.string().optional(),
		label_selector: z.string().optional(),
		type: z.array(z.enum(['spread'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'placementGroups.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
			type: z.enum(['spread']),
		}),
	}),
	'placementGroups.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'placementGroups.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'placementGroups.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'pricing.get': z.strictObject({}),
	'primaryIps.list': z.strictObject({
		name: z.string().optional(),
		label_selector: z.string().optional(),
		ip: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
	}),
	'primaryIps.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
			type: z.enum(['ipv4', 'ipv6']),
			location: z.union([z.string(), z.number().int()]).optional(),
			assignee_type: z.enum(['server', 'unassigned']).optional(),
			assignee_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.nullish(),
			auto_delete: z.boolean().optional(),
		}),
	}),
	'primaryIps.listActions': z.strictObject({
		id: z.array(z.number().int()).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'primaryIps.getAction': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'primaryIps.listActionsForIp': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'primaryIps.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'primaryIps.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
			auto_delete: z.boolean().optional(),
		}),
	}),
	'primaryIps.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'primaryIps.assign': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			assignee_type: z.enum(['server']),
			assignee_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
		}),
	}),
	'primaryIps.changeDnsPtr': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ ip: z.string(), dns_ptr: z.string().nullable() }),
	}),
	'primaryIps.changeProtection': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ delete: z.boolean() }),
	}),
	'primaryIps.unassign': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'serverTypes.list': z.strictObject({
		name: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		sort: z
			.array(
				z.enum(['id', 'id:asc', 'id:desc', 'name', 'name:asc', 'name:desc']),
			)
			.optional(),
	}),
	'serverTypes.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.list': z.strictObject({
		name: z.string().optional(),
		label_selector: z.string().optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		status: z
			.array(
				z.enum([
					'running',
					'initializing',
					'starting',
					'stopping',
					'off',
					'deleting',
					'migrating',
					'rebuilding',
					'unknown',
				]),
			)
			.optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'servers.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			location: z.string().optional(),
			server_type: z.string(),
			start_after_create: z.boolean().optional(),
			image: z.string(),
			placement_group: z.number().int().optional(),
			ssh_keys: z.array(z.union([z.string(), z.number().int()])).optional(),
			volumes: z.array(z.number().int()).optional(),
			networks: z.array(z.number().int()).optional(),
			firewalls: z
				.array(z.strictObject({ firewall: z.number().int() }))
				.optional(),
			user_data: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
			automount: z.boolean().optional(),
			public_net: z
				.strictObject({
					enable_ipv4: z.boolean().optional(),
					enable_ipv6: z.boolean().optional(),
					ipv4: z.number().int().nullish(),
					ipv6: z.number().int().nullish(),
				})
				.optional(),
		}),
	}),
	'servers.listActions': z.strictObject({
		id: z.array(z.number().int()).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'servers.getAction': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'servers.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.listActionsForServer': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'servers.addToPlacementGroup': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ placement_group: z.number().int() }),
	}),
	'servers.attachIso': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ iso: z.string() }),
	}),
	'servers.attachToNetwork': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			network: z.number().int(),
			ip: z.string().optional(),
			alias_ips: z.array(z.string()).optional(),
			ip_range: z.string().optional(),
		}),
	}),
	'servers.changeAliasIps': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			network: z.number().int(),
			alias_ips: z.array(z.string()),
		}),
	}),
	'servers.changeDnsPtr': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ ip: z.string(), dns_ptr: z.string().nullable() }),
	}),
	'servers.changeProtection': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			delete: z.boolean().optional(),
			rebuild: z.boolean().optional(),
		}),
	}),
	'servers.changeType': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			upgrade_disk: z.boolean(),
			server_type: z.string(),
		}),
	}),
	'servers.createImage': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			description: z.string().optional(),
			type: z.enum(['snapshot', 'backup']).optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'servers.detachFromNetwork': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ network: z.number().int() }),
	}),
	'servers.detachIso': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.disableBackup': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.disableRescue': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.enableBackup': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.powerOff': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.powerOn': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.reboot': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.rebuild': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			image: z.string(),
			user_data: z.string().optional(),
		}),
	}),
	'servers.removeFromPlacementGroup': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.reset': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.shutDown': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'servers.getMetrics': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		type: z.array(z.enum(['cpu', 'disk', 'network'])),
		start: z.string(),
		end: z.string(),
		step: z.string().optional(),
	}),
	'sshKeys.list': z.strictObject({
		sort: z
			.array(
				z.enum(['id', 'id:asc', 'id:desc', 'name', 'name:asc', 'name:desc']),
			)
			.optional(),
		name: z.string().optional(),
		fingerprint: z.string().optional(),
		label_selector: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'sshKeys.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			public_key: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'sshKeys.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'sshKeys.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'sshKeys.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'volumes.list': z.strictObject({
		status: z.array(z.enum(['available', 'creating'])).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		name: z.string().optional(),
		label_selector: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'volumes.create': z.strictObject({
		body: z.strictObject({
			size: z.number().int(),
			name: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
			automount: z.boolean().optional(),
			format: z.string().optional(),
			location: z.string().optional(),
			server: z.number().int().optional(),
			assignee: z
				.strictObject({
					id: z.union([
						z.number().int(),
						z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
					]),
					type: z.string(),
				})
				.optional(),
		}),
	}),
	'volumes.listActions': z.strictObject({
		id: z.array(z.number().int()).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'volumes.getAction': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'volumes.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'volumes.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'volumes.delete': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'volumes.listActionsForVolume': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'volumes.attach': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			server: z.number().int().optional(),
			assignee: z.strictObject({
				id: z.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				]),
				type: z.string(),
			}),
			automount: z.boolean().optional(),
		}),
	}),
	'volumes.changeProtection': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ delete: z.boolean().optional() }),
	}),
	'volumes.detach': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'volumes.resize': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ size: z.number() }),
	}),
	'zones.list': z.strictObject({
		name: z.string().optional(),
		mode: z.enum(['primary', 'secondary']).optional(),
		label_selector: z.string().optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'zones.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			mode: z.enum(['primary', 'secondary']),
			ttl: z.number().int().optional(),
			labels: z.record(z.string(), z.json()).optional(),
			primary_nameservers: z
				.array(
					z.strictObject({
						address: z.string(),
						port: z.number().int().optional(),
						tsig_key: z.string().optional(),
						tsig_algorithm: z
							.enum(['hmac-md5', 'hmac-sha1', 'hmac-sha256'])
							.optional(),
					}),
				)
				.optional(),
			rrsets: z
				.array(
					z.strictObject({
						name: z.string(),
						type: z.enum([
							'A',
							'AAAA',
							'CAA',
							'CNAME',
							'DS',
							'HINFO',
							'HTTPS',
							'MX',
							'NS',
							'PTR',
							'RP',
							'SOA',
							'SRV',
							'SVCB',
							'TLSA',
							'TXT',
						]),
						ttl: z.number().int().nullish(),
						records: z.array(
							z.strictObject({ value: z.json(), comment: z.json().optional() }),
						),
						labels: z.record(z.string(), z.json()).optional(),
					}),
				)
				.optional(),
			zonefile: z.string().optional(),
		}),
	}),
	'zones.get': z.strictObject({ id_or_name: pathId }),
	'zones.update': z.strictObject({
		id_or_name: pathId,
		body: z.strictObject({ labels: z.record(z.string(), z.json()).optional() }),
	}),
	'zones.delete': z.strictObject({ id_or_name: pathId }),
	'zones.getZoneFile': z.strictObject({ id_or_name: pathId }),
	'zones.listActions': z.strictObject({
		id: z.array(z.number().int()).optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'zones.getAction': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'zones.listActionsForZone': z.strictObject({
		id_or_name: pathId,
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'command',
					'command:asc',
					'command:desc',
					'status',
					'status:asc',
					'status:desc',
					'started',
					'started:asc',
					'started:desc',
					'finished',
					'finished:asc',
					'finished:desc',
				]),
			)
			.optional(),
		status: z.array(z.enum(['running', 'success', 'error'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'zones.changePrimaryNameservers': z.strictObject({
		id_or_name: pathId,
		body: z.strictObject({
			primary_nameservers: z.array(
				z.strictObject({
					address: z.string(),
					port: z.number().int().optional(),
					tsig_key: z.string().optional(),
					tsig_algorithm: z
						.enum(['hmac-md5', 'hmac-sha1', 'hmac-sha256'])
						.optional(),
				}),
			),
		}),
	}),
	'zones.changeProtection': z.strictObject({
		id_or_name: pathId,
		body: z.strictObject({ delete: z.boolean().optional() }),
	}),
	'zones.changeTtl': z.strictObject({
		id_or_name: pathId,
		body: z.strictObject({ ttl: z.number().int().nullable() }),
	}),
	'zones.importZoneFile': z.strictObject({
		id_or_name: pathId,
		body: z.strictObject({ zonefile: z.string() }),
	}),
	'zones.listRrsets': z.strictObject({
		id_or_name: pathId,
		name: z.string().optional(),
		type: z
			.array(
				z.enum([
					'A',
					'AAAA',
					'CAA',
					'CNAME',
					'DS',
					'HINFO',
					'HTTPS',
					'MX',
					'NS',
					'PTR',
					'RP',
					'SOA',
					'SRV',
					'SVCB',
					'TLSA',
					'TXT',
				]),
			)
			.optional(),
		label_selector: z.string().optional(),
		sort: z
			.array(
				z.enum([
					'id',
					'id:asc',
					'id:desc',
					'name',
					'name:asc',
					'name:desc',
					'created',
					'created:asc',
					'created:desc',
				]),
			)
			.optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'zones.createRrset': z.strictObject({
		id_or_name: pathId,
		body: z.strictObject({
			name: z.string(),
			type: z.enum([
				'A',
				'AAAA',
				'CAA',
				'CNAME',
				'DS',
				'HINFO',
				'HTTPS',
				'MX',
				'NS',
				'PTR',
				'RP',
				'SOA',
				'SRV',
				'SVCB',
				'TLSA',
				'TXT',
			]),
			ttl: z.number().int().nullish(),
			records: z.array(
				z.strictObject({ value: z.string(), comment: z.string().optional() }),
			),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'zones.getRrset': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
	}),
	'zones.updateRrset': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({ labels: z.record(z.string(), z.json()).optional() }),
	}),
	'zones.deleteRrset': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
	}),
	'zones.changeRrsetProtection': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({ change: z.boolean() }),
	}),
	'zones.changeRrsetTtl': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({ ttl: z.number().int().nullable() }),
	}),
	'zones.setRrsetRecords': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({
			records: z.array(
				z.strictObject({ value: z.string(), comment: z.string().optional() }),
			),
		}),
	}),
	'zones.addRrsetRecords': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({
			ttl: z.number().int().nullish(),
			records: z.array(
				z.strictObject({ value: z.string(), comment: z.string().optional() }),
			),
		}),
	}),
	'zones.removeRrsetRecords': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({
			records: z.array(
				z.strictObject({ value: z.string(), comment: z.string().optional() }),
			),
		}),
	}),
	'zones.updateRrsetRecords': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({
			records: z.array(
				z.strictObject({ value: z.string(), comment: z.string() }),
			),
		}),
	}),
	'networks.createWithRoutes': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			ip_range: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
			subnets: z
				.array(
					z.strictObject({
						type: z.enum(['cloud', 'server', 'vswitch']),
						ip_range: z.string().optional(),
						network_zone: z.string(),
						vswitch_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^\d+$/)
									.transform(Number)
									.pipe(z.number().int()),
							])
							.optional(),
					}),
				)
				.optional(),
			routes: z
				.array(z.strictObject({ destination: z.string(), gateway: z.string() }))
				.optional(),
			expose_routes_to_vswitch: z.boolean().optional(),
		}),
	}),
	'certificates.createManaged': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			type: z.literal('managed').default('managed'),
			domain_names: z.array(z.string().min(1)).min(1),
			labels: z.record(z.string(), z.string()).optional(),
		}),
	}),
};
const publicAddress = z.looseObject({
	id: z.union([z.string(), z.number()]).nullish(),
	ip: z.string().nullish(),
	blocked: z.boolean().nullish(),
});
const publicNetwork = z.looseObject({
	ipv4: publicAddress.nullish(),
	ipv6: publicAddress.nullish(),
});
export const hetznerEndpointOutputSchemas = {
	'actions.list': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'actions.get': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'certificates.list': z
		.looseObject({
			certificates: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					type: z.json().nullish(),
					created: z.json().nullish(),
					status: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'certificates'),
			'Expected certificates collection',
		),
	'certificates.listActions': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'certificates.getAction': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'certificates.get': z.looseObject({
		certificate: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			certificate: z.string().nullish(),
			created: z.string().nullish(),
			not_valid_before: z.string().nullish(),
			not_valid_after: z.string().nullish(),
			domain_names: z.array(z.json()).nullish(),
			fingerprint: z.string().nullish(),
			status: z.looseObject({}).nullish(),
			used_by: z.array(z.json()).nullish(),
		}),
	}),
	'certificates.update': z.looseObject({
		certificate: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			certificate: z.string().nullish(),
			created: z.string().nullish(),
			not_valid_before: z.string().nullish(),
			not_valid_after: z.string().nullish(),
			domain_names: z.array(z.json()).nullish(),
			fingerprint: z.string().nullish(),
			status: z.looseObject({}).nullish(),
			used_by: z.array(z.json()).nullish(),
		}),
	}),
	'certificates.delete': z.null(),
	'certificates.listActionsForCertificate': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'certificates.retry': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'firewalls.list': z
		.looseObject({
			firewalls: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					created: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'firewalls'),
			'Expected firewalls collection',
		),
	'firewalls.create': z.looseObject({
		firewall: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			rules: z.array(z.json()).nullish(),
			applied_to: z.array(z.json()).nullish(),
		}),
		actions: z
			.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			)
			.nullish(),
	}),
	'firewalls.listActions': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'firewalls.getAction': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'firewalls.get': z.looseObject({
		firewall: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			rules: z.array(z.json()).nullish(),
			applied_to: z.array(z.json()).nullish(),
		}),
	}),
	'firewalls.update': z.looseObject({
		firewall: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			rules: z.array(z.json()).nullish(),
			applied_to: z.array(z.json()).nullish(),
		}),
	}),
	'firewalls.delete': z.null(),
	'firewalls.listActionsForFirewall': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'firewalls.applyToResources': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
	}),
	'firewalls.removeFromResources': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
	}),
	'firewalls.setRules': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
	}),
	'floatingIps.list': z
		.looseObject({
			floating_ips: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					ip: z.json().nullish(),
					type: z.json().nullish(),
					labels: z.json().nullish(),
					created: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'floating_ips'),
			'Expected floating_ips collection',
		),
	'floatingIps.create': z.looseObject({
		floating_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			ip: z.string().nullish(),
			type: z.string().nullish(),
			server: numeric.nullish(),
			dns_ptr: z.array(z.json()).nullish(),
			home_location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			blocked: z.boolean().nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
		}),
		action: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				command: z.string().nullish(),
				status: z.string().nullish(),
				started: z.string().nullish(),
				finished: z.string().nullish(),
				progress: numeric.nullish(),
				resources: z.array(z.json()).nullish(),
				error: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'floatingIps.listActions': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'floatingIps.getAction': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'floatingIps.get': z.looseObject({
		floating_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			ip: z.string().nullish(),
			type: z.string().nullish(),
			server: numeric.nullish(),
			dns_ptr: z.array(z.json()).nullish(),
			home_location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			blocked: z.boolean().nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
		}),
	}),
	'floatingIps.update': z.looseObject({
		floating_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			ip: z.string().nullish(),
			type: z.string().nullish(),
			server: numeric.nullish(),
			dns_ptr: z.array(z.json()).nullish(),
			home_location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			blocked: z.boolean().nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
		}),
	}),
	'floatingIps.delete': z.null(),
	'floatingIps.listActionsForIp': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'floatingIps.assign': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'floatingIps.changeDnsPtr': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'floatingIps.changeProtection': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'floatingIps.unassign': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'images.list': z
		.looseObject({
			images: z.array(
				z.looseObject({
					id: z.json().nullish(),
					type: z.json().nullish(),
					status: z.json().nullish(),
					name: z.json().nullish(),
					created: z.json().nullish(),
					labels: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'images'),
			'Expected images collection',
		),
	'images.listActions': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'images.getAction': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'images.get': z.looseObject({
		image: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			image_size: numeric.nullish(),
			disk_size: numeric.nullish(),
			created: z.string().nullish(),
			created_from: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			bound_to: numeric.nullish(),
			os_flavor: z.string().nullish(),
			os_version: z.string().nullish(),
			rapid_deploy: z.boolean().nullish(),
			protection: z.looseObject({}).nullish(),
			deprecation: z.looseObject({}).nullish(),
			deleted: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			architecture: z.string().nullish(),
		}),
	}),
	'images.update': z.looseObject({
		image: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			image_size: numeric.nullish(),
			disk_size: numeric.nullish(),
			created: z.string().nullish(),
			created_from: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			bound_to: numeric.nullish(),
			os_flavor: z.string().nullish(),
			os_version: z.string().nullish(),
			rapid_deploy: z.boolean().nullish(),
			protection: z.looseObject({}).nullish(),
			deprecation: z.looseObject({}).nullish(),
			deleted: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			architecture: z.string().nullish(),
		}),
	}),
	'images.delete': z.null(),
	'images.listActionsForImage': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'images.changeProtection': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'isos.list': z
		.looseObject({
			isos: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					type: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'isos'),
			'Expected isos collection',
		),
	'isos.get': z.looseObject({
		iso: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			type: z.string().nullish(),
			deprecation: z.looseObject({}).nullish(),
			architecture: z.string().nullish(),
		}),
	}),
	'loadBalancerTypes.list': z
		.looseObject({
			load_balancer_types: z.array(
				z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'load_balancer_types'),
			'Expected load_balancer_types collection',
		),
	'loadBalancerTypes.get': z.looseObject({
		load_balancer_type: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			max_connections: numeric.nullish(),
			max_services: numeric.nullish(),
			max_targets: numeric.nullish(),
			max_assigned_certificates: numeric.nullish(),
			deprecation: z.looseObject({}).nullish(),
			prices: z.array(z.json()).nullish(),
		}),
	}),
	'loadBalancers.list': z
		.looseObject({
			load_balancers: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					created: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'load_balancers'),
			'Expected load_balancers collection',
		),
	'loadBalancers.create': z.looseObject({
		load_balancer: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			public_net: publicNetwork.nullish(),
			private_net: z.array(z.json()).nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			load_balancer_type: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			services: z.array(z.json()).nullish(),
			targets: z.array(z.json()).nullish(),
			algorithm: z.looseObject({ type: z.json().nullish() }).nullish(),
			outgoing_traffic: numeric.nullish(),
			ingoing_traffic: numeric.nullish(),
			included_traffic: numeric.nullish(),
		}),
		action: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				command: z.string().nullish(),
				status: z.string().nullish(),
				started: z.string().nullish(),
				finished: z.string().nullish(),
				progress: numeric.nullish(),
				resources: z.array(z.json()).nullish(),
				error: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'loadBalancers.listActions': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'loadBalancers.getAction': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.get': z.looseObject({
		load_balancer: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			public_net: publicNetwork.nullish(),
			private_net: z.array(z.json()).nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			load_balancer_type: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			services: z.array(z.json()).nullish(),
			targets: z.array(z.json()).nullish(),
			algorithm: z.looseObject({ type: z.json().nullish() }).nullish(),
			outgoing_traffic: numeric.nullish(),
			ingoing_traffic: numeric.nullish(),
			included_traffic: numeric.nullish(),
		}),
	}),
	'loadBalancers.update': z.looseObject({
		load_balancer: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			public_net: publicNetwork.nullish(),
			private_net: z.array(z.json()).nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			load_balancer_type: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			services: z.array(z.json()).nullish(),
			targets: z.array(z.json()).nullish(),
			algorithm: z.looseObject({ type: z.json().nullish() }).nullish(),
			outgoing_traffic: numeric.nullish(),
			ingoing_traffic: numeric.nullish(),
			included_traffic: numeric.nullish(),
		}),
	}),
	'loadBalancers.delete': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.listActionsForBalancer': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'loadBalancers.addService': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.addTarget': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.attachToNetwork': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.changeAlgorithm': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.changeDnsPtr': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.changeProtection': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.changeType': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.deleteService': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.detachFromNetwork': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.disablePublicInterface': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.enablePublicInterface': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.removeTarget': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.updateService': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.getMetrics': z.looseObject({
		metrics: z.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			step: numeric.nullish(),
			time_series: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'locations.list': z
		.looseObject({
			locations: z.array(
				z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'locations'),
			'Expected locations collection',
		),
	'locations.get': z.looseObject({
		location: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			country: z.string().nullish(),
			city: z.string().nullish(),
			latitude: numeric.nullish(),
			longitude: numeric.nullish(),
			network_zone: z.string().nullish(),
		}),
	}),
	'networks.list': z
		.looseObject({
			networks: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					created: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'networks'),
			'Expected networks collection',
		),
	'networks.create': z.looseObject({
		network: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			ip_range: z.string().nullish(),
			subnets: z.array(z.json()).nullish(),
			routes: z.array(z.json()).nullish(),
			servers: z.array(z.json()).nullish(),
			load_balancers: z.array(z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			expose_routes_to_vswitch: z.boolean().nullish(),
		}),
	}),
	'networks.listActions': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'networks.getAction': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.get': z.looseObject({
		network: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			ip_range: z.string().nullish(),
			subnets: z.array(z.json()).nullish(),
			routes: z.array(z.json()).nullish(),
			servers: z.array(z.json()).nullish(),
			load_balancers: z.array(z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			expose_routes_to_vswitch: z.boolean().nullish(),
		}),
	}),
	'networks.update': z.looseObject({
		network: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			ip_range: z.string().nullish(),
			subnets: z.array(z.json()).nullish(),
			routes: z.array(z.json()).nullish(),
			servers: z.array(z.json()).nullish(),
			load_balancers: z.array(z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			expose_routes_to_vswitch: z.boolean().nullish(),
		}),
	}),
	'networks.delete': z.null(),
	'networks.listActionsForNetwork': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'networks.addRoute': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.addSubnet': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.changeIpRange': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.changeProtection': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.deleteRoute': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.deleteSubnet': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.listMembers': z
		.looseObject({
			members: z.array(
				z.looseObject({
					type: z.json().nullish(),
					id: z.json().nullish(),
					ip: z.json().nullish(),
					status: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'members'),
			'Expected members collection',
		),
	'placementGroups.list': z
		.looseObject({
			placement_groups: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					type: z.json().nullish(),
					created: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'placement_groups'),
			'Expected placement_groups collection',
		),
	'placementGroups.create': z.looseObject({
		placement_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			created: z.string().nullish(),
			servers: z.array(z.json()).nullish(),
		}),
		action: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				command: z.string().nullish(),
				status: z.string().nullish(),
				started: z.string().nullish(),
				finished: z.string().nullish(),
				progress: numeric.nullish(),
				resources: z.array(z.json()).nullish(),
				error: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'placementGroups.get': z.looseObject({
		placement_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			created: z.string().nullish(),
			servers: z.array(z.json()).nullish(),
		}),
	}),
	'placementGroups.update': z.looseObject({
		placement_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			created: z.string().nullish(),
			servers: z.array(z.json()).nullish(),
		}),
	}),
	'placementGroups.delete': z.null(),
	'pricing.get': z.looseObject({
		pricing: z.looseObject({
			currency: z.string().nullish(),
			vat_rate: z.string().nullish(),
			primary_ips: z.array(z.json()).nullish(),
			floating_ips: z.array(z.json()).nullish(),
			image: z.looseObject({}).nullish(),
			volume: z.looseObject({}).nullish(),
			server_backup: z.looseObject({}).nullish(),
			server_types: z.array(z.json()).nullish(),
			load_balancer_types: z.array(z.json()).nullish(),
			floating_ip: z.looseObject({}).nullish(),
		}),
	}),
	'primaryIps.list': z
		.looseObject({
			primary_ips: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					created: z.json().nullish(),
					ip: z.json().nullish(),
					type: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'primary_ips'),
			'Expected primary_ips collection',
		),
	'primaryIps.create': z.looseObject({
		primary_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			blocked: z.boolean().nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			ip: z.string().nullish(),
			dns_ptr: z.array(z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			type: z.string().nullish(),
			auto_delete: z.boolean().nullish(),
			assignee_type: z.string().nullish(),
			assignee_id: z.union([z.string(), z.number()]).nullish(),
		}),
		action: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				command: z.string().nullish(),
				status: z.string().nullish(),
				started: z.string().nullish(),
				finished: z.string().nullish(),
				progress: numeric.nullish(),
				resources: z.array(z.json()).nullish(),
				error: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'primaryIps.listActions': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'primaryIps.getAction': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'primaryIps.listActionsForIp': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'primaryIps.get': z.looseObject({
		primary_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			blocked: z.boolean().nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			ip: z.string().nullish(),
			dns_ptr: z.array(z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			type: z.string().nullish(),
			auto_delete: z.boolean().nullish(),
			assignee_type: z.string().nullish(),
			assignee_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'primaryIps.update': z.looseObject({
		primary_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			blocked: z.boolean().nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			ip: z.string().nullish(),
			dns_ptr: z.array(z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			type: z.string().nullish(),
			auto_delete: z.boolean().nullish(),
			assignee_type: z.string().nullish(),
			assignee_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'primaryIps.delete': z.null(),
	'primaryIps.assign': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'primaryIps.changeDnsPtr': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'primaryIps.changeProtection': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'primaryIps.unassign': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'serverTypes.list': z
		.looseObject({
			server_types: z.array(
				z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'server_types'),
			'Expected server_types collection',
		),
	'serverTypes.get': z.looseObject({
		server_type: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			cores: numeric.nullish(),
			memory: numeric.nullish(),
			disk: numeric.nullish(),
			prices: z.array(z.json()).nullish(),
			storage_type: z.string().nullish(),
			cpu_type: z.string().nullish(),
			category: z.string().nullish(),
			architecture: z.string().nullish(),
			deprecation: z.looseObject({}).nullish(),
			locations: z.array(z.json()).nullish(),
		}),
	}),
	'servers.list': z
		.looseObject({
			servers: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					status: z.json().nullish(),
					created: z.json().nullish(),
					labels: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'servers'),
			'Expected servers collection',
		),
	'servers.create': z.looseObject({
		root_password: z.string().nullish(),
		server: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			created: z.string().nullish(),
			public_net: publicNetwork.nullish(),
			private_net: z.array(z.json()).nullish(),
			server_type: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			image: z
				.looseObject({
					id: z.json().nullish(),
					type: z.json().nullish(),
					status: z.json().nullish(),
					name: z.json().nullish(),
					created: z.json().nullish(),
					labels: z.json().nullish(),
				})
				.nullish(),
			iso: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					type: z.json().nullish(),
				})
				.nullish(),
			rescue_enabled: z.boolean().nullish(),
			locked: z.boolean().nullish(),
			backup_window: z.string().nullish(),
			outgoing_traffic: numeric.nullish(),
			ingoing_traffic: numeric.nullish(),
			included_traffic: numeric.nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			volumes: z.array(z.json()).nullish(),
			load_balancers: z.array(z.json()).nullish(),
			primary_disk_size: numeric.nullish(),
			placement_group: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					type: z.json().nullish(),
					created: z.json().nullish(),
				})
				.nullish(),
		}),
		action: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				command: z.string().nullish(),
				status: z.string().nullish(),
				started: z.string().nullish(),
				finished: z.string().nullish(),
				progress: numeric.nullish(),
				resources: z.array(z.json()).nullish(),
				error: z.looseObject({}).nullish(),
			})
			.nullish(),
		next_actions: z
			.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			)
			.nullish(),
	}),
	'servers.listActions': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'servers.getAction': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.get': z.looseObject({
		server: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			created: z.string().nullish(),
			public_net: publicNetwork.nullish(),
			private_net: z.array(z.json()).nullish(),
			server_type: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			image: z
				.looseObject({
					id: z.json().nullish(),
					type: z.json().nullish(),
					status: z.json().nullish(),
					name: z.json().nullish(),
					created: z.json().nullish(),
					labels: z.json().nullish(),
				})
				.nullish(),
			iso: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					type: z.json().nullish(),
				})
				.nullish(),
			rescue_enabled: z.boolean().nullish(),
			locked: z.boolean().nullish(),
			backup_window: z.string().nullish(),
			outgoing_traffic: numeric.nullish(),
			ingoing_traffic: numeric.nullish(),
			included_traffic: numeric.nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			volumes: z.array(z.json()).nullish(),
			load_balancers: z.array(z.json()).nullish(),
			primary_disk_size: numeric.nullish(),
			placement_group: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					type: z.json().nullish(),
					created: z.json().nullish(),
				})
				.nullish(),
		}),
	}),
	'servers.update': z.looseObject({
		server: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			created: z.string().nullish(),
			public_net: publicNetwork.nullish(),
			private_net: z.array(z.json()).nullish(),
			server_type: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			image: z
				.looseObject({
					id: z.json().nullish(),
					type: z.json().nullish(),
					status: z.json().nullish(),
					name: z.json().nullish(),
					created: z.json().nullish(),
					labels: z.json().nullish(),
				})
				.nullish(),
			iso: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					type: z.json().nullish(),
				})
				.nullish(),
			rescue_enabled: z.boolean().nullish(),
			locked: z.boolean().nullish(),
			backup_window: z.string().nullish(),
			outgoing_traffic: numeric.nullish(),
			ingoing_traffic: numeric.nullish(),
			included_traffic: numeric.nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			volumes: z.array(z.json()).nullish(),
			load_balancers: z.array(z.json()).nullish(),
			primary_disk_size: numeric.nullish(),
			placement_group: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					type: z.json().nullish(),
					created: z.json().nullish(),
				})
				.nullish(),
		}),
	}),
	'servers.delete': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.listActionsForServer': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'servers.addToPlacementGroup': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.attachIso': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.attachToNetwork': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.changeAliasIps': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.changeDnsPtr': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.changeProtection': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.changeType': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.createImage': z.looseObject({
		image: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			image_size: numeric.nullish(),
			disk_size: numeric.nullish(),
			created: z.string().nullish(),
			created_from: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			bound_to: numeric.nullish(),
			os_flavor: z.string().nullish(),
			os_version: z.string().nullish(),
			rapid_deploy: z.boolean().nullish(),
			protection: z.looseObject({}).nullish(),
			deprecation: z.looseObject({}).nullish(),
			deleted: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			architecture: z.string().nullish(),
		}),
		action: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				command: z.string().nullish(),
				status: z.string().nullish(),
				started: z.string().nullish(),
				finished: z.string().nullish(),
				progress: numeric.nullish(),
				resources: z.array(z.json()).nullish(),
				error: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'servers.detachFromNetwork': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.detachIso': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.disableBackup': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.disableRescue': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.enableBackup': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.powerOff': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.powerOn': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.reboot': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.rebuild': z.looseObject({
		root_password: z.string().nullish(),
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.removeFromPlacementGroup': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.reset': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.shutDown': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.getMetrics': z.looseObject({
		metrics: z.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			step: numeric.nullish(),
			time_series: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'sshKeys.list': z
		.looseObject({
			ssh_keys: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					created: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'ssh_keys'),
			'Expected ssh_keys collection',
		),
	'sshKeys.create': z.looseObject({
		ssh_key: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			fingerprint: z.string().nullish(),
			public_key: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
		}),
	}),
	'sshKeys.get': z.looseObject({
		ssh_key: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			fingerprint: z.string().nullish(),
			public_key: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
		}),
	}),
	'sshKeys.update': z.looseObject({
		ssh_key: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			fingerprint: z.string().nullish(),
			public_key: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
		}),
	}),
	'sshKeys.delete': z.null(),
	'volumes.list': z
		.looseObject({
			volumes: z.array(
				z.looseObject({
					id: z.json().nullish(),
					created: z.json().nullish(),
					name: z.json().nullish(),
					labels: z.json().nullish(),
					status: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'volumes'),
			'Expected volumes collection',
		),
	'volumes.create': z.looseObject({
		volume: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			created: z.string().nullish(),
			name: z.string().nullish(),
			server: numeric.nullish(),
			assignee: z
				.looseObject({ id: z.json().nullish(), type: z.json().nullish() })
				.nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			size: numeric.nullish(),
			linux_device: z.string().nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			status: z.string().nullish(),
			format: z.string().nullish(),
		}),
		action: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				command: z.string().nullish(),
				status: z.string().nullish(),
				started: z.string().nullish(),
				finished: z.string().nullish(),
				progress: numeric.nullish(),
				resources: z.array(z.json()).nullish(),
				error: z.looseObject({}).nullish(),
			})
			.nullish(),
		next_actions: z
			.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			)
			.nullish(),
	}),
	'volumes.listActions': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'volumes.getAction': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'volumes.get': z.looseObject({
		volume: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			created: z.string().nullish(),
			name: z.string().nullish(),
			server: numeric.nullish(),
			assignee: z
				.looseObject({ id: z.json().nullish(), type: z.json().nullish() })
				.nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			size: numeric.nullish(),
			linux_device: z.string().nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			status: z.string().nullish(),
			format: z.string().nullish(),
		}),
	}),
	'volumes.update': z.looseObject({
		volume: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			created: z.string().nullish(),
			name: z.string().nullish(),
			server: numeric.nullish(),
			assignee: z
				.looseObject({ id: z.json().nullish(), type: z.json().nullish() })
				.nullish(),
			location: z
				.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
				.nullish(),
			size: numeric.nullish(),
			linux_device: z.string().nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			status: z.string().nullish(),
			format: z.string().nullish(),
		}),
	}),
	'volumes.delete': z.null(),
	'volumes.listActionsForVolume': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'volumes.attach': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'volumes.changeProtection': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'volumes.detach': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'volumes.resize': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.list': z
		.looseObject({
			zones: z.array(z.union([z.json(), z.json()])),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'zones'),
			'Expected zones collection',
		),
	'zones.create': z.looseObject({
		zone: z.union([
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				created: z.json().nullish(),
				labels: z.json().nullish(),
				status: z.json().nullish(),
			}),
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				created: z.json().nullish(),
				labels: z.json().nullish(),
				status: z.json().nullish(),
			}),
		]),
		action: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				command: z.string().nullish(),
				status: z.string().nullish(),
				started: z.string().nullish(),
				finished: z.string().nullish(),
				progress: numeric.nullish(),
				resources: z.array(z.json()).nullish(),
				error: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'zones.get': z.looseObject({
		zone: z.union([
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				created: z.json().nullish(),
				labels: z.json().nullish(),
				status: z.json().nullish(),
			}),
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				created: z.json().nullish(),
				labels: z.json().nullish(),
				status: z.json().nullish(),
			}),
		]),
	}),
	'zones.update': z.looseObject({
		zone: z.union([
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				created: z.json().nullish(),
				labels: z.json().nullish(),
				status: z.json().nullish(),
			}),
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				created: z.json().nullish(),
				labels: z.json().nullish(),
				status: z.json().nullish(),
			}),
		]),
	}),
	'zones.delete': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.getZoneFile': z.looseObject({ zonefile: z.string() }),
	'zones.listActions': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'zones.getAction': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.listActionsForZone': z
		.looseObject({
			actions: z.array(
				z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'zones.changePrimaryNameservers': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.changeProtection': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.changeTtl': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.importZoneFile': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.listRrsets': z
		.looseObject({
			rrsets: z.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					type: z.json().nullish(),
					labels: z.json().nullish(),
				}),
			),
			meta: z
				.looseObject({ pagination: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'rrsets'),
			'Expected rrsets collection',
		),
	'zones.createRrset': z.looseObject({
		rrset: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			ttl: numeric.nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			records: z.array(z.json()).nullish(),
			zone: numeric.nullish(),
		}),
		action: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				command: z.string().nullish(),
				status: z.string().nullish(),
				started: z.string().nullish(),
				finished: z.string().nullish(),
				progress: numeric.nullish(),
				resources: z.array(z.json()).nullish(),
				error: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'zones.getRrset': z.looseObject({
		rrset: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			ttl: numeric.nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			records: z.array(z.json()).nullish(),
			zone: numeric.nullish(),
		}),
	}),
	'zones.updateRrset': z.looseObject({
		rrset: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			ttl: numeric.nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			records: z.array(z.json()).nullish(),
			zone: numeric.nullish(),
		}),
	}),
	'zones.deleteRrset': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.changeRrsetProtection': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.changeRrsetTtl': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.setRrsetRecords': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.addRrsetRecords': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.removeRrsetRecords': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.updateRrsetRecords': z.looseObject({
		action: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.createWithRoutes': z.looseObject({
		network: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			ip_range: z.string().nullish(),
			subnets: z.array(z.json()).nullish(),
			routes: z.array(z.json()).nullish(),
			servers: z.array(z.json()).nullish(),
			load_balancers: z.array(z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			expose_routes_to_vswitch: z.boolean().nullish(),
		}),
	}),
	'certificates.createManaged': z.looseObject({
		certificate: z.looseObject({
			id: numeric,
			name: z.string().nullish(),
			domain_names: z.array(z.string()).nullish(),
			status: z
				.looseObject({
					issuance: z.string().nullish(),
					renewal: z.string().nullish(),
				})
				.nullish(),
		}),
		action: z
			.looseObject({ id: numeric, status: z.string().nullish() })
			.nullish(),
	}),
};
