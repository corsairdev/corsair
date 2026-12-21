// https://docs.hetzner.cloud/cloud.spec.json
import { z } from 'zod';

const pathId = z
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

export const hetznerEndpointInputSchemas = {
	'actions.getActions': z.strictObject({ id: z.array(z.number().int()) }),
	'actions.getAction': z.strictObject({ id: z.number().int().positive() }),
	'certificates.listCertificates': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'certificates.listCertificatesActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'certificates.getCertificatesAction': z.strictObject({
		id: z.number().int().positive(),
	}),
	'certificates.getCertificate': z.strictObject({
		id: z.number().int().positive(),
	}),
	'certificates.updateCertificate': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'certificates.deleteCertificate': z.strictObject({
		id: z.number().int().positive(),
	}),
	'certificates.listCertificateActions': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'certificates.retryCertificate': z.strictObject({
		id: z.number().int().positive(),
	}),
	'firewalls.listFirewalls': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'firewalls.createFirewall': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
			rules: z
				.array(
					z.strictObject({
						description: z.string().optional(),
						direction: z.enum(['in', 'out']),
						source_ips: z.array(z.string()).optional(),
						destination_ips: z.array(z.string()).optional(),
						protocol: z.enum(['tcp', 'udp', 'icmp', 'esp', 'gre']),
						port: z.string().optional(),
					}),
				)
				.optional(),
			apply_to: z
				.array(
					z.strictObject({
						type: z.enum(['server', 'label_selector']),
						server: z.strictObject({ id: z.number().int() }).optional(),
						label_selector: z.strictObject({ selector: z.string() }).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'firewalls.listFirewallsActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'firewalls.getFirewallsAction': z.strictObject({
		id: z.number().int().positive(),
	}),
	'firewalls.getFirewall': z.strictObject({ id: z.number().int().positive() }),
	'firewalls.updateFirewall': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'firewalls.deleteFirewall': z.strictObject({
		id: z.number().int().positive(),
	}),
	'firewalls.listFirewallActions': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'firewalls.applyFirewallToResources': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			apply_to: z.array(
				z.strictObject({
					type: z.enum(['server', 'label_selector']),
					server: z.strictObject({ id: z.number().int() }).optional(),
					label_selector: z.strictObject({ selector: z.string() }).optional(),
				}),
			),
		}),
	}),
	'firewalls.removeFirewallFromResources': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			remove_from: z.array(
				z.strictObject({
					type: z.enum(['server', 'label_selector']),
					server: z.strictObject({ id: z.number().int() }).optional(),
					label_selector: z.strictObject({ selector: z.string() }).optional(),
				}),
			),
		}),
	}),
	'firewalls.setFirewallRules': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			rules: z.array(
				z.strictObject({
					description: z.string().optional(),
					direction: z.enum(['in', 'out']),
					source_ips: z.array(z.string()).optional(),
					destination_ips: z.array(z.string()).optional(),
					protocol: z.enum(['tcp', 'udp', 'icmp', 'esp', 'gre']),
					port: z.string().optional(),
				}),
			),
		}),
	}),
	'floatingIps.listFloatingIps': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'floatingIps.createFloatingIp': z.strictObject({
		body: z.strictObject({
			type: z.enum(['ipv4', 'ipv6']),
			server: z.number().int().optional(),
			home_location: z.union([z.string(), z.number().int()]).optional(),
			description: z.string().optional(),
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'floatingIps.listFloatingIpsActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'floatingIps.getFloatingIpsAction': z.strictObject({
		id: z.number().int().positive(),
	}),
	'floatingIps.getFloatingIp': z.strictObject({
		id: z.number().int().positive(),
	}),
	'floatingIps.updateFloatingIp': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			description: z.string().optional(),
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'floatingIps.deleteFloatingIp': z.strictObject({
		id: z.number().int().positive(),
	}),
	'floatingIps.listFloatingIpActions': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'floatingIps.assignFloatingIp': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ server: z.number().int() }),
	}),
	'floatingIps.changeFloatingIpDnsPtr': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ ip: z.string(), dns_ptr: z.string().nullable() }),
	}),
	'floatingIps.changeFloatingIpProtection': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ delete: z.boolean() }),
	}),
	'floatingIps.unassignFloatingIp': z.strictObject({
		id: z.number().int().positive(),
	}),
	'images.listImages': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'images.listImagesActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'images.getImagesAction': z.strictObject({ id: z.number().int().positive() }),
	'images.getImage': z.strictObject({ id: z.number().int().positive() }),
	'images.updateImage': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			description: z.string().optional(),
			type: z.enum(['snapshot']).optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'images.deleteImage': z.strictObject({ id: z.number().int().positive() }),
	'images.listImageActions': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'images.changeImageProtection': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ delete: z.boolean().optional() }),
	}),
	'isos.listIsos': z.strictObject({
		name: z.string().optional(),
		architecture: z.enum(['x86', 'arm']).optional(),
		include_architecture_wildcard: z.boolean().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		sort: z
			.array(
				z.enum(['id', 'id:asc', 'id:desc', 'name', 'name:asc', 'name:desc']),
			)
			.optional(),
	}),
	'isos.getIso': z.strictObject({ id: z.number().int().positive() }),
	'loadBalancerTypes.listLoadBalancerTypes': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'loadBalancerTypes.getLoadBalancerType': z.strictObject({
		id: z.number().int().positive(),
	}),
	'loadBalancers.listLoadBalancers': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'loadBalancers.createLoadBalancer': z.strictObject({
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
							.strictObject({ id: z.number().int(), ip: z.string().optional() })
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
	'loadBalancers.listLoadBalancersActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'loadBalancers.getLoadBalancersAction': z.strictObject({
		id: z.number().int().positive(),
	}),
	'loadBalancers.getLoadBalancer': z.strictObject({
		id: z.number().int().positive(),
	}),
	'loadBalancers.updateLoadBalancer': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'loadBalancers.deleteLoadBalancer': z.strictObject({
		id: z.number().int().positive(),
	}),
	'loadBalancers.listLoadBalancerActions': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'loadBalancers.addLoadBalancerService': z.strictObject({
		id: z.number().int().positive(),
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
	'loadBalancers.addLoadBalancerTarget': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			type: z.enum(['server', 'label_selector', 'ip']),
			server: z
				.strictObject({ id: z.number().int(), ip: z.string().optional() })
				.optional(),
			label_selector: z.strictObject({ selector: z.string() }).optional(),
			ip: z.strictObject({ ip: z.string() }).optional(),
			use_private_ip: z.boolean().optional(),
		}),
	}),
	'loadBalancers.attachLoadBalancerToNetwork': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			network: z.number().int(),
			ip: z.string().optional(),
			ip_range: z.string().optional(),
		}),
	}),
	'loadBalancers.changeLoadBalancerAlgorithm': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			type: z.enum(['round_robin', 'least_connections']),
		}),
	}),
	'loadBalancers.changeLoadBalancerDnsPtr': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ ip: z.string(), dns_ptr: z.string().nullable() }),
	}),
	'loadBalancers.changeLoadBalancerProtection': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ delete: z.boolean().optional() }),
	}),
	'loadBalancers.changeLoadBalancerType': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ load_balancer_type: z.string() }),
	}),
	'loadBalancers.deleteLoadBalancerService': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ listen_port: z.number().int() }),
	}),
	'loadBalancers.detachLoadBalancerFromNetwork': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ network: z.number().int() }),
	}),
	'loadBalancers.disableLoadBalancerPublicInterface': z.strictObject({
		id: z.number().int().positive(),
	}),
	'loadBalancers.enableLoadBalancerPublicInterface': z.strictObject({
		id: z.number().int().positive(),
	}),
	'loadBalancers.removeLoadBalancerTarget': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			type: z.enum(['server', 'label_selector', 'ip']),
			server: z
				.strictObject({ id: z.number().int(), ip: z.string().optional() })
				.optional(),
			label_selector: z.strictObject({ selector: z.string() }).optional(),
			ip: z.strictObject({ ip: z.string() }).optional(),
		}),
	}),
	'loadBalancers.updateLoadBalancerService': z.strictObject({
		id: z.number().int().positive(),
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
	'loadBalancers.getLoadBalancerMetrics': z.strictObject({
		id: z.number().int().positive(),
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
	'locations.listLocations': z.strictObject({
		name: z.string().optional(),
		sort: z
			.array(
				z.enum(['id', 'id:asc', 'id:desc', 'name', 'name:asc', 'name:desc']),
			)
			.optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'locations.getLocation': z.strictObject({ id: z.number().int().positive() }),
	'networks.listNetworks': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'networks.createNetwork': z.strictObject({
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
						vswitch_id: z.number().int().optional(),
					}),
				)
				.optional(),
			routes: z
				.array(z.strictObject({ destination: z.string(), gateway: z.string() }))
				.optional(),
			expose_routes_to_vswitch: z.boolean().optional(),
		}),
	}),
	'networks.listNetworksActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'networks.getNetworksAction': z.strictObject({
		id: z.number().int().positive(),
	}),
	'networks.getNetwork': z.strictObject({ id: z.number().int().positive() }),
	'networks.updateNetwork': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
			expose_routes_to_vswitch: z.boolean().optional(),
		}),
	}),
	'networks.deleteNetwork': z.strictObject({ id: z.number().int().positive() }),
	'networks.listNetworkActions': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'networks.addNetworkRoute': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ destination: z.string(), gateway: z.string() }),
	}),
	'networks.addNetworkSubnet': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			type: z.enum(['cloud', 'server', 'vswitch']),
			ip_range: z.string().optional(),
			network_zone: z.string(),
			vswitch_id: z.number().int().optional(),
		}),
	}),
	'networks.changeNetworkIpRange': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ ip_range: z.string() }),
	}),
	'networks.changeNetworkProtection': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ delete: z.boolean().optional() }),
	}),
	'networks.deleteNetworkRoute': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ destination: z.string(), gateway: z.string() }),
	}),
	'networks.deleteNetworkSubnet': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ ip_range: z.string() }),
	}),
	'networks.listNetworkMembers': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'placementGroups.listPlacementGroups': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'placementGroups.createPlacementGroup': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
			type: z.enum(['spread']),
		}),
	}),
	'placementGroups.getPlacementGroup': z.strictObject({
		id: z.number().int().positive(),
	}),
	'placementGroups.updatePlacementGroup': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'placementGroups.deletePlacementGroup': z.strictObject({
		id: z.number().int().positive(),
	}),
	'pricing.getPricing': z.strictObject({}),
	'primaryIps.listPrimaryIps': z.strictObject({
		name: z.string().optional(),
		label_selector: z.string().optional(),
		ip: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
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
	'primaryIps.createPrimaryIp': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
			type: z.enum(['ipv4', 'ipv6']),
			location: z.union([z.string(), z.number().int()]).optional(),
			assignee_type: z.enum(['server', 'unassigned']).optional(),
			assignee_id: z.number().int().optional(),
			auto_delete: z.boolean().optional(),
		}),
	}),
	'primaryIps.listPrimaryIpsActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'primaryIps.getPrimaryIpsAction': z.strictObject({
		id: z.number().int().positive(),
	}),
	'primaryIps.listPrimaryIpActions': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'primaryIps.getPrimaryIp': z.strictObject({
		id: z.number().int().positive(),
	}),
	'primaryIps.updatePrimaryIp': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
			auto_delete: z.boolean().optional(),
		}),
	}),
	'primaryIps.deletePrimaryIp': z.strictObject({
		id: z.number().int().positive(),
	}),
	'primaryIps.assignPrimaryIp': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			assignee_type: z.enum(['server']),
			assignee_id: z.number().int(),
		}),
	}),
	'primaryIps.changePrimaryIpDnsPtr': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ ip: z.string(), dns_ptr: z.string().nullable() }),
	}),
	'primaryIps.changePrimaryIpProtection': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ delete: z.boolean() }),
	}),
	'primaryIps.unassignPrimaryIp': z.strictObject({
		id: z.number().int().positive(),
	}),
	'serverTypes.listServerTypes': z.strictObject({
		name: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		sort: z
			.array(
				z.enum(['id', 'id:asc', 'id:desc', 'name', 'name:asc', 'name:desc']),
			)
			.optional(),
	}),
	'serverTypes.getServerType': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'servers.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			location: z.string().optional(),
			server_type: z.string(),
			start_after_create: z.boolean().optional(),
			image: z.string(),
			placement_group: z.number().int().optional(),
			ssh_keys: z.array(z.string()).optional(),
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
					ipv4: z.number().int().optional(),
					ipv6: z.number().int().optional(),
				})
				.optional(),
		}),
	}),
	'servers.listServersActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'servers.getServersAction': z.strictObject({
		id: z.number().int().positive(),
	}),
	'servers.get': z.strictObject({ id: z.number().int().positive() }),
	'servers.updateServer': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'servers.deleteServer': z.strictObject({ id: z.number().int().positive() }),
	'servers.listServerActions': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'servers.addServerToPlacementGroup': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ placement_group: z.number().int() }),
	}),
	'servers.attachServerIso': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ iso: z.string() }),
	}),
	'servers.attachServerToNetwork': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			network: z.number().int(),
			ip: z.string().optional(),
			alias_ips: z.array(z.string()).optional(),
			ip_range: z.string().optional(),
		}),
	}),
	'servers.changeServerAliasIps': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			network: z.number().int(),
			alias_ips: z.array(z.string()),
		}),
	}),
	'servers.changeServerDnsPtr': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ ip: z.string(), dns_ptr: z.string().nullable() }),
	}),
	'servers.changeServerProtection': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			delete: z.boolean().optional(),
			rebuild: z.boolean().optional(),
		}),
	}),
	'servers.changeServerType': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			upgrade_disk: z.boolean(),
			server_type: z.string(),
		}),
	}),
	'servers.createServerImage': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			description: z.string().optional(),
			type: z.enum(['snapshot', 'backup']).optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'servers.detachServerFromNetwork': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ network: z.number().int() }),
	}),
	'servers.detachServerIso': z.strictObject({
		id: z.number().int().positive(),
	}),
	'servers.disableServerBackup': z.strictObject({
		id: z.number().int().positive(),
	}),
	'servers.disableServerRescue': z.strictObject({
		id: z.number().int().positive(),
	}),
	'servers.enableServerBackup': z.strictObject({
		id: z.number().int().positive(),
	}),
	'servers.poweroffServer': z.strictObject({ id: z.number().int().positive() }),
	'servers.poweronServer': z.strictObject({ id: z.number().int().positive() }),
	'servers.rebootServer': z.strictObject({ id: z.number().int().positive() }),
	'servers.rebuildServer': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			image: z.string(),
			user_data: z.string().optional(),
		}),
	}),
	'servers.removeServerFromPlacementGroup': z.strictObject({
		id: z.number().int().positive(),
	}),
	'servers.resetServer': z.strictObject({ id: z.number().int().positive() }),
	'servers.shutdownServer': z.strictObject({ id: z.number().int().positive() }),
	'servers.getServerMetrics': z.strictObject({
		id: z.number().int().positive(),
		type: z.array(z.enum(['cpu', 'disk', 'network'])),
		start: z.string(),
		end: z.string(),
		step: z.string().optional(),
	}),
	'sshKeys.listSshKeys': z.strictObject({
		sort: z
			.array(
				z.enum(['id', 'id:asc', 'id:desc', 'name', 'name:asc', 'name:desc']),
			)
			.optional(),
		name: z.string().optional(),
		fingerprint: z.string().optional(),
		label_selector: z.string().optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'sshKeys.createSshKey': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			public_key: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'sshKeys.getSshKey': z.strictObject({ id: z.number().int().positive() }),
	'sshKeys.updateSshKey': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'sshKeys.deleteSshKey': z.strictObject({ id: z.number().int().positive() }),
	'volumes.listVolumes': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'volumes.createVolume': z.strictObject({
		body: z.strictObject({
			size: z.number().int(),
			name: z.string(),
			labels: z.record(z.string(), z.json()).optional(),
			automount: z.boolean().optional(),
			format: z.string().optional(),
			location: z.string().optional(),
			server: z.number().int().optional(),
			assignee: z
				.strictObject({ id: z.number().int(), type: z.string() })
				.optional(),
		}),
	}),
	'volumes.listVolumesActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'volumes.getVolumesAction': z.strictObject({
		id: z.number().int().positive(),
	}),
	'volumes.getVolume': z.strictObject({ id: z.number().int().positive() }),
	'volumes.updateVolume': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			name: z.string().optional(),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'volumes.deleteVolume': z.strictObject({ id: z.number().int().positive() }),
	'volumes.listVolumeActions': z.strictObject({
		id: z.number().int().positive(),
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'volumes.attachVolume': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({
			server: z.number().int().optional(),
			assignee: z.strictObject({ id: z.number().int(), type: z.string() }),
			automount: z.boolean().optional(),
		}),
	}),
	'volumes.changeVolumeProtection': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ delete: z.boolean().optional() }),
	}),
	'volumes.detachVolume': z.strictObject({ id: z.number().int().positive() }),
	'volumes.resizeVolume': z.strictObject({
		id: z.number().int().positive(),
		body: z.strictObject({ size: z.number() }),
	}),
	'zones.listZones': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'zones.createZone': z.strictObject({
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
						ttl: z.number().int().optional(),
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
	'zones.getZone': z.strictObject({ id_or_name: pathId }),
	'zones.updateZone': z.strictObject({
		id_or_name: pathId,
		body: z.strictObject({ labels: z.record(z.string(), z.json()).optional() }),
	}),
	'zones.deleteZone': z.strictObject({ id_or_name: pathId }),
	'zones.getZoneZonefile': z.strictObject({ id_or_name: pathId }),
	'zones.listZonesActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'zones.getZonesAction': z.strictObject({ id: z.number().int().positive() }),
	'zones.listZoneActions': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'zones.changeZonePrimaryNameservers': z.strictObject({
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
	'zones.changeZoneProtection': z.strictObject({
		id_or_name: pathId,
		body: z.strictObject({ delete: z.boolean().optional() }),
	}),
	'zones.changeZoneTtl': z.strictObject({
		id_or_name: pathId,
		body: z.strictObject({ ttl: z.number().int().nullable() }),
	}),
	'zones.importZoneZonefile': z.strictObject({
		id_or_name: pathId,
		body: z.strictObject({ zonefile: z.string() }),
	}),
	'zones.listZoneRrsets': z.strictObject({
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
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'zones.createZoneRrset': z.strictObject({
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
			ttl: z.number().int().optional(),
			records: z.array(
				z.strictObject({ value: z.string(), comment: z.string().optional() }),
			),
			labels: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'zones.getZoneRrset': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
	}),
	'zones.updateZoneRrset': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({ labels: z.record(z.string(), z.json()).optional() }),
	}),
	'zones.deleteZoneRrset': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
	}),
	'zones.changeZoneRrsetProtection': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({ change: z.boolean() }),
	}),
	'zones.changeZoneRrsetTtl': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({ ttl: z.number().int().nullable() }),
	}),
	'zones.setZoneRrsetRecords': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({
			records: z.array(
				z.strictObject({ value: z.string(), comment: z.string().optional() }),
			),
		}),
	}),
	'zones.addZoneRrsetRecords': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({
			ttl: z.number().int().optional(),
			records: z.array(
				z.strictObject({ value: z.string(), comment: z.string().optional() }),
			),
		}),
	}),
	'zones.removeZoneRrsetRecords': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({
			records: z.array(
				z.strictObject({ value: z.string(), comment: z.string().optional() }),
			),
		}),
	}),
	'zones.updateZoneRrsetRecords': z.strictObject({
		id_or_name: pathId,
		rr_name: pathId,
		rr_type: pathId,
		body: z.strictObject({
			records: z.array(
				z.strictObject({ value: z.string(), comment: z.string() }),
			),
		}),
	}),
};
export const hetznerEndpointOutputSchemas = {
	'actions.getActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
	}),
	'actions.getAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'certificates.listCertificates': z.looseObject({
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
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'certificates.listCertificatesActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'certificates.getCertificatesAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'certificates.getCertificate': z.looseObject({
		certificate: z.looseObject({
			id: numeric.nullish(),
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
	'certificates.updateCertificate': z.looseObject({
		certificate: z.looseObject({
			id: numeric.nullish(),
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
	'certificates.deleteCertificate': z.null(),
	'certificates.listCertificateActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'certificates.retryCertificate': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'firewalls.listFirewalls': z.looseObject({
		firewalls: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				labels: z.json().nullish(),
				created: z.json().nullish(),
			}),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'firewalls.createFirewall': z.looseObject({
		firewall: z.looseObject({
			id: numeric.nullish(),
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
	'firewalls.listFirewallsActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'firewalls.getFirewallsAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'firewalls.getFirewall': z.looseObject({
		firewall: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			rules: z.array(z.json()).nullish(),
			applied_to: z.array(z.json()).nullish(),
		}),
	}),
	'firewalls.updateFirewall': z.looseObject({
		firewall: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
			rules: z.array(z.json()).nullish(),
			applied_to: z.array(z.json()).nullish(),
		}),
	}),
	'firewalls.deleteFirewall': z.null(),
	'firewalls.listFirewallActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'firewalls.applyFirewallToResources': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
	}),
	'firewalls.removeFirewallFromResources': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
	}),
	'firewalls.setFirewallRules': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
	}),
	'floatingIps.listFloatingIps': z.looseObject({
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
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'floatingIps.createFloatingIp': z.looseObject({
		floating_ip: z.looseObject({
			id: numeric.nullish(),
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
				id: numeric.nullish(),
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
	'floatingIps.listFloatingIpsActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'floatingIps.getFloatingIpsAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'floatingIps.getFloatingIp': z.looseObject({
		floating_ip: z.looseObject({
			id: numeric.nullish(),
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
	'floatingIps.updateFloatingIp': z.looseObject({
		floating_ip: z.looseObject({
			id: numeric.nullish(),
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
	'floatingIps.deleteFloatingIp': z.null(),
	'floatingIps.listFloatingIpActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'floatingIps.assignFloatingIp': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'floatingIps.changeFloatingIpDnsPtr': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'floatingIps.changeFloatingIpProtection': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'floatingIps.unassignFloatingIp': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'images.listImages': z.looseObject({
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
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'images.listImagesActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'images.getImagesAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'images.getImage': z.looseObject({
		image: z.looseObject({
			id: numeric.nullish(),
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
	'images.updateImage': z.looseObject({
		image: z.looseObject({
			id: numeric.nullish(),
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
	'images.deleteImage': z.null(),
	'images.listImageActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'images.changeImageProtection': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'isos.listIsos': z.looseObject({
		isos: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				type: z.json().nullish(),
			}),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'isos.getIso': z.looseObject({
		iso: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			type: z.string().nullish(),
			deprecation: z.looseObject({}).nullish(),
			architecture: z.string().nullish(),
		}),
	}),
	'loadBalancerTypes.listLoadBalancerTypes': z.looseObject({
		load_balancer_types: z.array(
			z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'loadBalancerTypes.getLoadBalancerType': z.looseObject({
		load_balancer_type: z.looseObject({
			id: numeric.nullish(),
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
	'loadBalancers.listLoadBalancers': z.looseObject({
		load_balancers: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				labels: z.json().nullish(),
				created: z.json().nullish(),
			}),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'loadBalancers.createLoadBalancer': z.looseObject({
		load_balancer: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			public_net: z.looseObject({}).nullish(),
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
				id: numeric.nullish(),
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
	'loadBalancers.listLoadBalancersActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'loadBalancers.getLoadBalancersAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.getLoadBalancer': z.looseObject({
		load_balancer: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			public_net: z.looseObject({}).nullish(),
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
	'loadBalancers.updateLoadBalancer': z.looseObject({
		load_balancer: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			public_net: z.looseObject({}).nullish(),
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
	'loadBalancers.deleteLoadBalancer': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.listLoadBalancerActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'loadBalancers.addLoadBalancerService': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.addLoadBalancerTarget': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.attachLoadBalancerToNetwork': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.changeLoadBalancerAlgorithm': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.changeLoadBalancerDnsPtr': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.changeLoadBalancerProtection': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.changeLoadBalancerType': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.deleteLoadBalancerService': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.detachLoadBalancerFromNetwork': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.disableLoadBalancerPublicInterface': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.enableLoadBalancerPublicInterface': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.removeLoadBalancerTarget': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.updateLoadBalancerService': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'loadBalancers.getLoadBalancerMetrics': z.looseObject({
		metrics: z.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			step: numeric.nullish(),
			time_series: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'locations.listLocations': z.looseObject({
		locations: z.array(
			z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'locations.getLocation': z.looseObject({
		location: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			country: z.string().nullish(),
			city: z.string().nullish(),
			latitude: numeric.nullish(),
			longitude: numeric.nullish(),
			network_zone: z.string().nullish(),
		}),
	}),
	'networks.listNetworks': z.looseObject({
		networks: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				labels: z.json().nullish(),
				created: z.json().nullish(),
			}),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'networks.createNetwork': z.looseObject({
		network: z.looseObject({
			id: numeric.nullish(),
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
	'networks.listNetworksActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'networks.getNetworksAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.getNetwork': z.looseObject({
		network: z.looseObject({
			id: numeric.nullish(),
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
	'networks.updateNetwork': z.looseObject({
		network: z.looseObject({
			id: numeric.nullish(),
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
	'networks.deleteNetwork': z.null(),
	'networks.listNetworkActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'networks.addNetworkRoute': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.addNetworkSubnet': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.changeNetworkIpRange': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.changeNetworkProtection': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.deleteNetworkRoute': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.deleteNetworkSubnet': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'networks.listNetworkMembers': z.looseObject({
		members: z.array(
			z.looseObject({
				type: z.json().nullish(),
				id: z.json().nullish(),
				ip: z.json().nullish(),
				status: z.json().nullish(),
			}),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'placementGroups.listPlacementGroups': z.looseObject({
		placement_groups: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				labels: z.json().nullish(),
				type: z.json().nullish(),
				created: z.json().nullish(),
			}),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'placementGroups.createPlacementGroup': z.looseObject({
		placement_group: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			created: z.string().nullish(),
			servers: z.array(z.json()).nullish(),
		}),
		action: z
			.looseObject({
				id: numeric.nullish(),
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
	'placementGroups.getPlacementGroup': z.looseObject({
		placement_group: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			created: z.string().nullish(),
			servers: z.array(z.json()).nullish(),
		}),
	}),
	'placementGroups.updatePlacementGroup': z.looseObject({
		placement_group: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			type: z.string().nullish(),
			created: z.string().nullish(),
			servers: z.array(z.json()).nullish(),
		}),
	}),
	'placementGroups.deletePlacementGroup': z.null(),
	'pricing.getPricing': z.looseObject({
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
	'primaryIps.listPrimaryIps': z.looseObject({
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
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'primaryIps.createPrimaryIp': z.looseObject({
		primary_ip: z.looseObject({
			id: numeric.nullish(),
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
			assignee_id: numeric.nullish(),
		}),
		action: z
			.looseObject({
				id: numeric.nullish(),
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
	'primaryIps.listPrimaryIpsActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'primaryIps.getPrimaryIpsAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'primaryIps.listPrimaryIpActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'primaryIps.getPrimaryIp': z.looseObject({
		primary_ip: z.looseObject({
			id: numeric.nullish(),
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
			assignee_id: numeric.nullish(),
		}),
	}),
	'primaryIps.updatePrimaryIp': z.looseObject({
		primary_ip: z.looseObject({
			id: numeric.nullish(),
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
			assignee_id: numeric.nullish(),
		}),
	}),
	'primaryIps.deletePrimaryIp': z.null(),
	'primaryIps.assignPrimaryIp': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'primaryIps.changePrimaryIpDnsPtr': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'primaryIps.changePrimaryIpProtection': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'primaryIps.unassignPrimaryIp': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'serverTypes.listServerTypes': z.looseObject({
		server_types: z.array(
			z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'serverTypes.getServerType': z.looseObject({
		server_type: z.looseObject({
			id: numeric.nullish(),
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
	'servers.list': z.looseObject({
		servers: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
				created: z.json().nullish(),
				labels: z.json().nullish(),
			}),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'servers.create': z.looseObject({
		server: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			created: z.string().nullish(),
			public_net: z.looseObject({}).nullish(),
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
				id: numeric.nullish(),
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
	'servers.listServersActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'servers.getServersAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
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
			id: numeric.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			created: z.string().nullish(),
			public_net: z.looseObject({}).nullish(),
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
	'servers.updateServer': z.looseObject({
		server: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			created: z.string().nullish(),
			public_net: z.looseObject({}).nullish(),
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
	'servers.deleteServer': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.listServerActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'servers.addServerToPlacementGroup': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.attachServerIso': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.attachServerToNetwork': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.changeServerAliasIps': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.changeServerDnsPtr': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.changeServerProtection': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.changeServerType': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.createServerImage': z.looseObject({
		image: z.looseObject({
			id: numeric.nullish(),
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
				id: numeric.nullish(),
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
	'servers.detachServerFromNetwork': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.detachServerIso': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.disableServerBackup': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.disableServerRescue': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.enableServerBackup': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.poweroffServer': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.poweronServer': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.rebootServer': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.rebuildServer': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.removeServerFromPlacementGroup': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.resetServer': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.shutdownServer': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'servers.getServerMetrics': z.looseObject({
		metrics: z.looseObject({
			start: z.string().nullish(),
			end: z.string().nullish(),
			step: numeric.nullish(),
			time_series: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'sshKeys.listSshKeys': z.looseObject({
		ssh_keys: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				labels: z.json().nullish(),
				created: z.json().nullish(),
			}),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'sshKeys.createSshKey': z.looseObject({
		ssh_key: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			fingerprint: z.string().nullish(),
			public_key: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
		}),
	}),
	'sshKeys.getSshKey': z.looseObject({
		ssh_key: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			fingerprint: z.string().nullish(),
			public_key: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
		}),
	}),
	'sshKeys.updateSshKey': z.looseObject({
		ssh_key: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			fingerprint: z.string().nullish(),
			public_key: z.string().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			created: z.string().nullish(),
		}),
	}),
	'sshKeys.deleteSshKey': z.null(),
	'volumes.listVolumes': z.looseObject({
		volumes: z.array(
			z.looseObject({
				id: z.json().nullish(),
				created: z.json().nullish(),
				name: z.json().nullish(),
				labels: z.json().nullish(),
				status: z.json().nullish(),
			}),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'volumes.createVolume': z.looseObject({
		volume: z.looseObject({
			id: numeric.nullish(),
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
				id: numeric.nullish(),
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
	'volumes.listVolumesActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'volumes.getVolumesAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'volumes.getVolume': z.looseObject({
		volume: z.looseObject({
			id: numeric.nullish(),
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
	'volumes.updateVolume': z.looseObject({
		volume: z.looseObject({
			id: numeric.nullish(),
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
	'volumes.deleteVolume': z.null(),
	'volumes.listVolumeActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'volumes.attachVolume': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'volumes.changeVolumeProtection': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'volumes.detachVolume': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'volumes.resizeVolume': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.listZones': z.looseObject({
		zones: z.array(z.union([z.json(), z.json()])),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'zones.createZone': z.looseObject({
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
				id: numeric.nullish(),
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
	'zones.getZone': z.looseObject({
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
	'zones.updateZone': z.looseObject({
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
	'zones.deleteZone': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.getZoneZonefile': z.looseObject({ zonefile: z.string() }),
	'zones.listZonesActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'zones.getZonesAction': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.listZoneActions': z.looseObject({
		actions: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'zones.changeZonePrimaryNameservers': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.changeZoneProtection': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.changeZoneTtl': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.importZoneZonefile': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.listZoneRrsets': z.looseObject({
		rrsets: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				type: z.json().nullish(),
				labels: z.json().nullish(),
			}),
		),
		meta: z.looseObject({ pagination: z.looseObject({}).nullish() }).nullish(),
	}),
	'zones.createZoneRrset': z.looseObject({
		rrset: z.looseObject({
			id: z.string().nullish(),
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
				id: numeric.nullish(),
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
	'zones.getZoneRrset': z.looseObject({
		rrset: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			ttl: numeric.nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			records: z.array(z.json()).nullish(),
			zone: numeric.nullish(),
		}),
	}),
	'zones.updateZoneRrset': z.looseObject({
		rrset: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			ttl: numeric.nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			protection: z.looseObject({}).nullish(),
			records: z.array(z.json()).nullish(),
			zone: numeric.nullish(),
		}),
	}),
	'zones.deleteZoneRrset': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.changeZoneRrsetProtection': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.changeZoneRrsetTtl': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.setZoneRrsetRecords': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.addZoneRrsetRecords': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.removeZoneRrsetRecords': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
	'zones.updateZoneRrsetRecords': z.looseObject({
		action: z.looseObject({
			id: numeric.nullish(),
			command: z.string().nullish(),
			status: z.string().nullish(),
			started: z.string().nullish(),
			finished: z.string().nullish(),
			progress: numeric.nullish(),
			resources: z.array(z.json()).nullish(),
			error: z.looseObject({}).nullish(),
		}),
	}),
};
