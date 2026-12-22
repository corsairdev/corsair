// https://www.scaleway.com/en/developers/api/instance/v1/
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
const zoneId = z
	.string()
	.regex(/^[a-z]{2}-[a-z0-9]+-\d+$/)
	.describe(
		'Use a full availability zone such as fr-par-1, fr-par-2, fr-par-3, nl-ams-1, nl-ams-2, nl-ams-3, pl-waw-1, pl-waw-2, pl-waw-3 or it-mil-1.',
	);
export const scalewayEndpointInputSchemas = {
	'blockMigration.checkOrganizationQuotas': z.strictObject({
		zone: zoneId,
		body: z.strictObject({ organization: z.string().optional() }),
	}),
	'dashboard.get': z.strictObject({
		zone: zoneId,
		organization: z.string().optional(),
		project: z.string().optional(),
	}),
	'images.list': z.strictObject({
		zone: zoneId,
		organization: z.string().optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		name: z.string().optional(),
		public: z.boolean().optional(),
		arch: z.string().optional(),
		project: z.string().optional(),
		tags: z.string().optional(),
	}),
	'images.create': z.strictObject({
		zone: zoneId,
		body: z.strictObject({
			name: z.string().optional(),
			root_volume: z.string(),
			arch: z.enum(['unknown_arch', 'x86_64', 'arm', 'arm64']),
			extra_volumes: z
				.record(
					z.string(),
					z.strictObject({
						id: z.union([z.string(), z.number().int()]).optional(),
						name: z.string().optional(),
						size: z.number().int().optional(),
						volume_type: z
							.enum([
								'l_ssd',
								'b_ssd',
								'unified',
								'scratch',
								'sbs_volume',
								'sbs_snapshot',
							])
							.optional(),
						organization: z.string().nullish(),
						project: z.string().nullish(),
					}),
				)
				.optional(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).optional(),
		}),
	}),
	'images.set': z.strictObject({
		zone: zoneId,
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			arch: z.enum(['unknown_arch', 'x86_64', 'arm', 'arm64']).optional(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			default_bootscript: z
				.strictObject({
					architecture: z
						.enum(['unknown_arch', 'x86_64', 'arm', 'arm64'])
						.optional(),
					bootcmdargs: z.string().optional(),
					default: z.boolean().optional(),
					dtb: z.string().optional(),
					id: z.union([z.string(), z.number().int()]).optional(),
					initrd: z.string().optional(),
					kernel: z.string().optional(),
					organization: z.string().optional(),
					public: z.boolean().optional(),
					title: z.string().optional(),
					project: z.string().optional(),
					zone: z.string().optional(),
				})
				.optional(),
			extra_volumes: z
				.record(
					z.string(),
					z.strictObject({
						id: z.union([z.string(), z.number().int()]).optional(),
						name: z.string().optional(),
						export_uri: z.string().optional(),
						size: z.number().int().optional(),
						volume_type: z
							.enum([
								'l_ssd',
								'b_ssd',
								'unified',
								'scratch',
								'sbs_volume',
								'sbs_snapshot',
							])
							.optional(),
						creation_date: z.string().nullish(),
						modification_date: z.string().nullish(),
						organization: z.string().optional(),
						project: z.string().optional(),
						tags: z.array(z.string()).nullish(),
						server: z
							.strictObject({
								id: z.union([z.string(), z.number().int()]).optional(),
								name: z.string().optional(),
							})
							.optional(),
						state: z
							.enum([
								'available',
								'snapshotting',
								'fetching',
								'saving',
								'attaching',
								'resizing',
								'hotsyncing',
								'error',
							])
							.optional(),
						zone: z.string().optional(),
					}),
				)
				.optional(),
			from_server: z.string().optional(),
			organization: z.string().optional(),
			public: z.boolean().optional(),
			root_volume: z
				.strictObject({
					id: z.union([z.string(), z.number().int()]).optional(),
					name: z.string().optional(),
					size: z.number().int().optional(),
					volume_type: z
						.enum([
							'l_ssd',
							'b_ssd',
							'unified',
							'scratch',
							'sbs_volume',
							'sbs_snapshot',
						])
						.optional(),
				})
				.optional(),
			state: z.enum(['available', 'creating', 'error']).optional(),
			project: z.string().optional(),
			tags: z.array(z.json()).nullish(),
		}),
	}),
	'images.get': z.strictObject({ zone: zoneId, image_id: pathId }),
	'images.update': z.strictObject({
		zone: zoneId,
		image_id: pathId,
		body: z.strictObject({
			name: z.string().nullish(),
			arch: z.enum(['unknown_arch', 'x86_64', 'arm', 'arm64']).optional(),
			extra_volumes: z
				.record(
					z.string(),
					z.strictObject({ id: z.union([z.string(), z.number().int()]) }),
				)
				.optional(),
			tags: z.array(z.json()).nullish(),
		}),
	}),
	'images.delete': z.strictObject({ zone: zoneId, image_id: pathId }),
	'ips.list': z.strictObject({
		zone: zoneId,
		project: z.string().optional(),
		organization: z.string().optional(),
		tags: z.string().optional(),
		name: z.string().optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		type: z.string().optional(),
		server: z.string().optional(),
		detached: z.boolean().optional(),
	}),
	'ips.create': z.strictObject({
		zone: zoneId,
		body: z.strictObject({
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).optional(),
			server: z.string().nullish(),
			type: z.enum(['unknown_iptype', 'routed_ipv4', 'routed_ipv6']).optional(),
		}),
	}),
	'ips.releaseToIpam': z.strictObject({
		zone: zoneId,
		ip_id: pathId,
		body: z.record(z.string(), z.json()),
	}),
	'ips.get': z.strictObject({ zone: zoneId, ip: pathId }),
	'ips.update': z.strictObject({
		zone: zoneId,
		ip: pathId,
		body: z.strictObject({
			reverse: z.string().nullish(),
			type: z.enum(['unknown_iptype', 'routed_ipv4', 'routed_ipv6']).optional(),
			tags: z.array(z.json()).nullish(),
			server: z.string().nullish(),
		}),
	}),
	'ips.delete': z.strictObject({ zone: zoneId, ip: pathId }),
	'placementGroups.list': z.strictObject({
		zone: zoneId,
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		organization: z.string().optional(),
		project: z.string().optional(),
		tags: z.string().optional(),
		name: z.string().optional(),
	}),
	'placementGroups.create': z.strictObject({
		zone: zoneId,
		body: z.strictObject({
			name: z.string().optional(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).optional(),
			policy_mode: z.enum(['optional', 'enforced']).optional(),
			policy_type: z.enum(['max_availability', 'low_latency']).optional(),
		}),
	}),
	'placementGroups.get': z.strictObject({
		zone: zoneId,
		placement_group_id: pathId,
	}),
	'placementGroups.set': z.strictObject({
		zone: zoneId,
		placement_group_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			organization: z.string().optional(),
			policy_mode: z.enum(['optional', 'enforced']).optional(),
			policy_type: z.enum(['max_availability', 'low_latency']).optional(),
			project: z.string().optional(),
			tags: z.array(z.json()).nullish(),
		}),
	}),
	'placementGroups.update': z.strictObject({
		zone: zoneId,
		placement_group_id: pathId,
		body: z.strictObject({
			name: z.string().nullish(),
			tags: z.array(z.json()).nullish(),
			policy_mode: z.enum(['optional', 'enforced']).optional(),
			policy_type: z.enum(['max_availability', 'low_latency']).optional(),
		}),
	}),
	'placementGroups.delete': z.strictObject({
		zone: zoneId,
		placement_group_id: pathId,
	}),
	'placementGroups.getServers': z.strictObject({
		zone: zoneId,
		placement_group_id: pathId,
	}),
	'placementGroups.replaceServers': z.strictObject({
		zone: zoneId,
		placement_group_id: pathId,
		body: z.strictObject({ servers: z.array(z.string()) }),
	}),
	'placementGroups.updateServers': z.strictObject({
		zone: zoneId,
		placement_group_id: pathId,
		body: z.strictObject({ servers: z.array(z.string()) }),
	}),
	'products.listServerTypes': z.strictObject({
		zone: zoneId,
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'products.getServerTypeAvailability': z.strictObject({
		zone: zoneId,
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'products.listVolumeTypes': z.strictObject({
		zone: zoneId,
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'securityGroups.list': z.strictObject({
		zone: zoneId,
		name: z.string().optional(),
		organization: z.string().optional(),
		project: z.string().optional(),
		tags: z.string().optional(),
		project_default: z.boolean().optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'securityGroups.create': z.strictObject({
		zone: zoneId,
		body: z.strictObject({
			name: z.string(),
			description: z.string().optional(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).optional(),
			organization_default: z.boolean().nullish(),
			project_default: z.boolean().nullish(),
			stateful: z.boolean().optional(),
			inbound_default_policy: z
				.enum(['unknown_policy', 'accept', 'drop'])
				.optional(),
			outbound_default_policy: z
				.enum(['unknown_policy', 'accept', 'drop'])
				.optional(),
			enable_default_security: z.boolean().nullish(),
		}),
	}),
	'securityGroups.set': z.strictObject({
		zone: zoneId,
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			tags: z.array(z.json()).nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			description: z.string().optional(),
			enable_default_security: z.boolean().optional(),
			inbound_default_policy: z
				.enum(['unknown_policy', 'accept', 'drop'])
				.optional(),
			outbound_default_policy: z
				.enum(['unknown_policy', 'accept', 'drop'])
				.optional(),
			organization: z.string().optional(),
			project: z.string().optional(),
			organization_default: z.boolean().optional(),
			project_default: z.boolean().optional(),
			servers: z
				.array(
					z.strictObject({
						id: z.union([z.string(), z.number().int()]).optional(),
						name: z.string().optional(),
					}),
				)
				.optional(),
			stateful: z.boolean().optional(),
		}),
	}),
	'securityGroups.get': z.strictObject({
		zone: zoneId,
		security_group_id: pathId,
	}),
	'securityGroups.update': z.strictObject({
		zone: zoneId,
		security_group_id: pathId,
		body: z.strictObject({
			name: z.string().nullish(),
			description: z.string().nullish(),
			enable_default_security: z.boolean().nullish(),
			inbound_default_policy: z
				.enum(['unknown_policy', 'accept', 'drop'])
				.optional(),
			tags: z.array(z.json()).nullish(),
			organization_default: z.boolean().nullish(),
			project_default: z.boolean().nullish(),
			outbound_default_policy: z
				.enum(['unknown_policy', 'accept', 'drop'])
				.optional(),
			stateful: z.boolean().nullish(),
		}),
	}),
	'securityGroups.delete': z.strictObject({
		zone: zoneId,
		security_group_id: pathId,
	}),
	'securityGroups.listRules': z.strictObject({
		zone: zoneId,
		security_group_id: pathId,
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'securityGroups.createRule': z.strictObject({
		zone: zoneId,
		security_group_id: pathId,
		body: z.strictObject({
			protocol: z.enum(['unknown_protocol', 'TCP', 'UDP', 'ICMP', 'ANY']),
			direction: z.enum(['unknown_direction', 'inbound', 'outbound']),
			action: z.enum(['unknown_action', 'accept', 'drop']),
			ip_range: z.string(),
			dest_port_from: z.number().int().nullish(),
			dest_port_to: z.number().int().nullish(),
			position: z.number().int().optional(),
			editable: z.boolean().optional(),
		}),
	}),
	'securityGroups.setRules': z.strictObject({
		zone: zoneId,
		security_group_id: pathId,
		body: z.strictObject({
			rules: z.array(
				z.strictObject({
					id: z.union([z.string(), z.number().int()]).optional(),
					action: z.enum(['unknown_action', 'accept', 'drop']).optional(),
					protocol: z
						.enum(['unknown_protocol', 'TCP', 'UDP', 'ICMP', 'ANY'])
						.optional(),
					direction: z
						.enum(['unknown_direction', 'inbound', 'outbound'])
						.optional(),
					ip_range: z.string().optional(),
					dest_port_from: z.number().int().optional(),
					dest_port_to: z.number().int().optional(),
					position: z.number().int().optional(),
					editable: z.boolean().optional(),
					zone: z.string().optional(),
				}),
			),
		}),
	}),
	'securityGroups.getRule': z.strictObject({
		zone: zoneId,
		security_group_id: pathId,
		security_group_rule_id: pathId,
	}),
	'securityGroups.setRule': z.strictObject({
		zone: zoneId,
		security_group_id: pathId,
		security_group_rule_id: pathId,
		body: z.strictObject({
			id: z.union([z.string(), z.number().int()]).optional(),
			protocol: z
				.enum(['unknown_protocol', 'TCP', 'UDP', 'ICMP', 'ANY'])
				.optional(),
			direction: z
				.enum(['unknown_direction', 'inbound', 'outbound'])
				.optional(),
			action: z.enum(['unknown_action', 'accept', 'drop']).optional(),
			ip_range: z.string().optional(),
			dest_port_from: z.number().int().nullish(),
			dest_port_to: z.number().int().nullish(),
			position: z.number().int().optional(),
			editable: z.boolean().optional(),
		}),
	}),
	'securityGroups.updateRule': z.strictObject({
		zone: zoneId,
		security_group_id: pathId,
		security_group_rule_id: pathId,
		body: z.strictObject({
			protocol: z
				.enum(['unknown_protocol', 'TCP', 'UDP', 'ICMP', 'ANY'])
				.optional(),
			direction: z
				.enum(['unknown_direction', 'inbound', 'outbound'])
				.optional(),
			action: z.enum(['unknown_action', 'accept', 'drop']).optional(),
			ip_range: z.string().nullish(),
			dest_port_from: z.number().int().nullish(),
			dest_port_to: z.number().int().nullish(),
			position: z.number().int().nullish(),
		}),
	}),
	'securityGroups.deleteRule': z.strictObject({
		zone: zoneId,
		security_group_id: pathId,
		security_group_rule_id: pathId,
	}),
	'securityGroups.listDefaultRules': z.strictObject({
		zone: zoneId,
	}),
	'servers.list': z.strictObject({
		zone: zoneId,
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		organization: z.string().optional(),
		project: z.string().optional(),
		name: z.string().optional(),
		private_ip: z.string().optional(),
		without_ip: z.boolean().optional(),
		with_ip: z.string().optional(),
		commercial_type: z.string().optional(),
		state: z
			.enum([
				'running',
				'stopped',
				'stopped in place',
				'starting',
				'stopping',
				'locked',
			])
			.optional(),
		tags: z.string().optional(),
		private_network: z.string().optional(),
		order: z
			.enum([
				'creation_date_desc',
				'creation_date_asc',
				'modification_date_desc',
				'modification_date_asc',
			])
			.optional(),
		private_networks: z.string().optional(),
		private_nic_mac_address: z.string().optional(),
		servers: z.string().optional(),
	}),
	'servers.create': z
		.strictObject({
			zone: zoneId,
			body: z.strictObject({
				name: z.string(),
				dynamic_ip_required: z.boolean().nullish(),
				routed_ip_enabled: z.boolean().nullish(),
				commercial_type: z.string(),
				image: z.string().nullish(),
				volumes: z
					.record(
						z.string(),
						z.strictObject({
							id: z.union([z.string(), z.number().int()]).optional(),
							boot: z.boolean().optional(),
							name: z.string().optional(),
							size: z.number().int().optional(),
							volume_type: z
								.enum([
									'l_ssd',
									'b_ssd',
									'unified',
									'scratch',
									'sbs_volume',
									'sbs_snapshot',
								])
								.optional(),
							base_snapshot: z.string().optional(),
							organization: z.string().nullish(),
							project: z.string().nullish(),
						}),
					)
					.optional(),
				enable_ipv6: z.boolean().optional(),
				public_ip: z.string().nullish(),
				public_ips: z.array(z.json()).nullish(),
				boot_type: z.enum(['local', 'bootscript', 'rescue']).optional(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.string()).optional(),
				security_group: z.string().nullish(),
				placement_group: z.string().nullish(),
				admin_password_encryption_ssh_key_id: z
					.union([z.string(), z.number().int()])
					.optional(),
				protected: z.boolean().optional(),
			}),
		})
		.refine((x) => Boolean(x.body.project) !== Boolean(x.body.organization), {
			path: ['body', 'project'],
			message: 'Supply exactly one of project or organization',
		}),
	'servers.get': z.strictObject({ zone: zoneId, server_id: pathId }),
	'servers.update': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		body: z.strictObject({
			name: z.string().nullish(),
			boot_type: z.enum(['local', 'bootscript', 'rescue']).optional(),
			tags: z.array(z.json()).nullish(),
			volumes: z
				.record(
					z.string(),
					z.strictObject({
						id: z.union([z.string(), z.number().int()]).optional(),
						boot: z.boolean().optional(),
						name: z.string().nullish(),
						size: z.number().int().optional(),
						volume_type: z
							.enum([
								'l_ssd',
								'b_ssd',
								'unified',
								'scratch',
								'sbs_volume',
								'sbs_snapshot',
							])
							.optional(),
						base_snapshot: z.string().optional(),
						organization: z.string().optional(),
						project: z.string().optional(),
					}),
				)
				.optional(),
			dynamic_ip_required: z.boolean().nullish(),
			routed_ip_enabled: z.boolean().nullish(),
			public_ips: z.array(z.json()).nullish(),
			enable_ipv6: z.boolean().nullish(),
			protected: z.boolean().nullish(),
			security_group: z
				.strictObject({
					id: z.union([z.string(), z.number().int()]).optional(),
					name: z.string().nullish(),
				})
				.optional(),
			placement_group: z.string().nullish(),
			private_nics: z.array(z.json()).nullish(),
			commercial_type: z.string().nullish(),
			admin_password_encryption_ssh_key_id: z
				.union([z.string(), z.number().int()])
				.optional(),
		}),
	}),
	'servers.delete': z.strictObject({ zone: zoneId, server_id: pathId }),
	'servers.listActions': z.strictObject({
		zone: zoneId,
		server_id: pathId,
	}),
	'servers.runAction': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		body: z.strictObject({
			action: z.enum([
				'poweron',
				'backup',
				'stop_in_place',
				'poweroff',
				'terminate',
				'reboot',
				'enable_routed_ip',
			]),
			name: z.string().nullish(),
			volumes: z
				.record(
					z.string(),
					z.strictObject({
						volume_type: z
							.enum(['unknown_volume_type', 'l_ssd', 'b_ssd', 'unified'])
							.optional(),
					}),
				)
				.optional(),
			disable_ipv6: z.boolean().nullish(),
		}),
	}),
	'servers.attachFileSystem': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		body: z.strictObject({
			filesystem_id: z.union([z.string(), z.number().int()]).optional(),
		}),
	}),
	'servers.attachVolume': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		body: z.strictObject({
			volume_id: z.union([z.string(), z.number().int()]).optional(),
			volume_type: z
				.enum(['unknown_volume_type', 'l_ssd', 'b_ssd', 'sbs_volume'])
				.optional(),
			boot: z.boolean().nullish(),
		}),
	}),
	'servers.listCompatibleTypes': z.strictObject({
		zone: zoneId,
		server_id: pathId,
	}),
	'servers.detachFileSystem': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		body: z.strictObject({
			filesystem_id: z.union([z.string(), z.number().int()]).optional(),
		}),
	}),
	'servers.detachVolume': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		body: z.strictObject({
			volume_id: z.union([z.string(), z.number().int()]).optional(),
		}),
	}),
	'servers.listPrivateNics': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		tags: z.string().optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'servers.createPrivateNic': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		body: z.strictObject({
			private_network_id: z.union([z.string(), z.number().int()]),
			tags: z.array(z.string()).optional(),
			ipam_ip_ids: z.array(z.string()).optional(),
		}),
	}),
	'servers.getPrivateNic': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		private_nic_id: pathId,
	}),
	'servers.updatePrivateNic': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		private_nic_id: pathId,
		body: z.strictObject({ tags: z.array(z.json()).nullish() }),
	}),
	'servers.deletePrivateNic': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		private_nic_id: pathId,
	}),
	'snapshots.list': z.strictObject({
		zone: zoneId,
		organization: z.string().optional(),
		project: z.string().optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		name: z.string().optional(),
		tags: z.string().optional(),
		base_volume_id: z.union([z.string(), z.number().int()]).optional(),
	}),
	'snapshots.create': z.strictObject({
		zone: zoneId,
		body: z.strictObject({
			name: z.string().optional(),
			volume_id: z.union([z.string(), z.number().int()]).optional(),
			tags: z.array(z.json()).nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			volume_type: z
				.enum(['unknown_volume_type', 'l_ssd', 'b_ssd', 'unified'])
				.optional(),
			bucket: z.string().nullish(),
			key: z.string().nullish(),
			size: z.number().int().nullish(),
		}),
	}),
	'snapshots.get': z.strictObject({
		zone: zoneId,
		snapshot_id: pathId,
	}),
	'snapshots.set': z.strictObject({
		zone: zoneId,
		snapshot_id: pathId,
		body: z.strictObject({
			id: z.union([z.string(), z.number().int()]).optional(),
			name: z.string().optional(),
			organization: z.string().optional(),
			volume_type: z
				.enum([
					'l_ssd',
					'b_ssd',
					'unified',
					'scratch',
					'sbs_volume',
					'sbs_snapshot',
				])
				.optional(),
			size: z.number().int().optional(),
			state: z
				.enum([
					'available',
					'snapshotting',
					'error',
					'invalid_data',
					'importing',
					'exporting',
				])
				.optional(),
			base_volume: z
				.strictObject({
					id: z.union([z.string(), z.number().int()]).optional(),
					name: z.string().optional(),
				})
				.optional(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			project: z.string().optional(),
			tags: z.array(z.json()).nullish(),
		}),
	}),
	'snapshots.update': z.strictObject({
		zone: zoneId,
		snapshot_id: pathId,
		body: z.strictObject({
			name: z.string().nullish(),
			tags: z.array(z.json()).nullish(),
		}),
	}),
	'snapshots.delete': z.strictObject({
		zone: zoneId,
		snapshot_id: pathId,
	}),
	'snapshots.export': z.strictObject({
		zone: zoneId,
		snapshot_id: pathId,
		body: z.strictObject({
			bucket: z.string().optional(),
			key: z.string().optional(),
		}),
	}),
	'volumes.list': z.strictObject({
		zone: zoneId,
		volume_type: z
			.enum([
				'l_ssd',
				'b_ssd',
				'unified',
				'scratch',
				'sbs_volume',
				'sbs_snapshot',
			])
			.optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		organization: z.string().optional(),
		project: z.string().optional(),
		tags: z.string().optional(),
		name: z.string().optional(),
	}),
	'volumes.create': z.strictObject({
		zone: zoneId,
		body: z.strictObject({
			name: z.string().optional(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).optional(),
			volume_type: z
				.enum([
					'l_ssd',
					'b_ssd',
					'unified',
					'scratch',
					'sbs_volume',
					'sbs_snapshot',
				])
				.optional(),
			size: z.number().int().nullish(),
			base_snapshot: z.string().nullish(),
		}),
	}),
	'volumes.set': z.strictObject({
		zone: zoneId,
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			tags: z.array(z.json()).nullish(),
			export_uri: z.string().optional(),
			size: z.number().int().optional(),
			volume_type: z
				.enum([
					'l_ssd',
					'b_ssd',
					'unified',
					'scratch',
					'sbs_volume',
					'sbs_snapshot',
				])
				.optional(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			organization: z.string().optional(),
			project: z.string().optional(),
			server: z
				.strictObject({
					id: z.union([z.string(), z.number().int()]).optional(),
					name: z.string().optional(),
				})
				.optional(),
			state: z
				.enum([
					'available',
					'snapshotting',
					'fetching',
					'saving',
					'attaching',
					'resizing',
					'hotsyncing',
					'error',
				])
				.optional(),
		}),
	}),
	'volumes.get': z.strictObject({ zone: zoneId, volume_id: pathId }),
	'volumes.update': z.strictObject({
		zone: zoneId,
		volume_id: pathId,
		body: z.strictObject({
			name: z.string().nullish(),
			tags: z.array(z.json()).nullish(),
			size: z.number().int().nullish(),
		}),
	}),
	'volumes.delete': z.strictObject({ zone: zoneId, volume_id: pathId }),
	'images.createWithVisibility': z.strictObject({
		zone: zoneId,
		body: z.strictObject({
			name: z.string().optional(),
			root_volume: z.string(),
			arch: z.enum(['unknown_arch', 'x86_64', 'arm', 'arm64']),
			extra_volumes: z
				.record(
					z.string(),
					z.strictObject({
						id: z.union([z.string(), z.number().int()]).optional(),
						name: z.string().optional(),
						size: z.number().int().optional(),
						volume_type: z
							.enum([
								'l_ssd',
								'b_ssd',
								'unified',
								'scratch',
								'sbs_volume',
								'sbs_snapshot',
							])
							.optional(),
						organization: z.string().nullish(),
						project: z.string().nullish(),
					}),
				)
				.optional(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).optional(),
			public: z.boolean().nullish(),
		}),
	}),
	'images.changeVisibility': z.strictObject({
		zone: zoneId,
		image_id: pathId,
		body: z.strictObject({
			name: z.string().nullish(),
			arch: z.enum(['unknown_arch', 'x86_64', 'arm', 'arm64']).optional(),
			extra_volumes: z
				.record(
					z.string(),
					z.strictObject({ id: z.union([z.string(), z.number().int()]) }),
				)
				.optional(),
			tags: z.array(z.json()).nullish(),
			public: z.boolean().nullish(),
		}),
	}),
	'userData.list': z.strictObject({ zone: zoneId, server_id: pathId }),
	'userData.get': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		key: pathId,
	}),
	'userData.set': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		key: pathId,
		body: z.string(),
	}),
	'userData.delete': z.strictObject({
		zone: zoneId,
		server_id: pathId,
		key: pathId,
	}),
};
export const scalewayEndpointOutputSchemas = {
	'blockMigration.checkOrganizationQuotas': z.null(),
	'dashboard.get': z.looseObject({
		dashboard: z.looseObject({
			volumes_count: numeric.nullish(),
			running_servers_count: numeric.nullish(),
			servers_by_types: z.looseObject({}).nullish(),
			images_count: numeric.nullish(),
			snapshots_count: numeric.nullish(),
			servers_count: numeric.nullish(),
			security_groups_count: numeric.nullish(),
			volumes_l_ssd_count: numeric.nullish(),
			volumes_l_ssd_total_size: numeric.nullish(),
			private_nics_count: numeric.nullish(),
			placement_groups_count: numeric.nullish(),
			volumes_scratch_count: numeric.nullish(),
			volumes_b_ssd_count: numeric.nullish(),
			volumes_b_ssd_total_size: numeric.nullish(),
		}),
	}),
	'images.list': z
		.looseObject({
			totalCount: z.number().int().optional(),
			images: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'images'),
			'Expected images collection',
		),
	'images.create': z.looseObject({
		image: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			arch: z.string().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			default_bootscript: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			extra_volumes: z.looseObject({}).nullish(),
			from_server: z.string().nullish(),
			organization: z.string().nullish(),
			public: z.boolean().nullish(),
			root_volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'images.set': z.looseObject({
		image: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			arch: z.string().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			default_bootscript: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			extra_volumes: z.looseObject({}).nullish(),
			from_server: z.string().nullish(),
			organization: z.string().nullish(),
			public: z.boolean().nullish(),
			root_volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'images.get': z.looseObject({
		image: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			arch: z.string().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			default_bootscript: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			extra_volumes: z.looseObject({}).nullish(),
			from_server: z.string().nullish(),
			organization: z.string().nullish(),
			public: z.boolean().nullish(),
			root_volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'images.update': z.looseObject({
		image: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			arch: z.string().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			default_bootscript: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			extra_volumes: z.looseObject({}).nullish(),
			from_server: z.string().nullish(),
			organization: z.string().nullish(),
			public: z.boolean().nullish(),
			root_volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'images.delete': z.null(),
	'ips.list': z
		.looseObject({
			totalCount: z.number().int().optional(),
			ips: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					address: z.string().nullish(),
					type: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'ips'),
			'Expected ips collection',
		),
	'ips.create': z.looseObject({
		ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			address: z.string().nullish(),
			reverse: z.string().nullish(),
			server: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			organization: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			project: z.string().nullish(),
			type: z.string().nullish(),
			state: z.string().nullish(),
			prefix: z.string().nullish(),
			ipam_id: z.union([z.string(), z.number()]).nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'ips.releaseToIpam': z.null(),
	'ips.get': z.looseObject({
		ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			address: z.string().nullish(),
			reverse: z.string().nullish(),
			server: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			organization: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			project: z.string().nullish(),
			type: z.string().nullish(),
			state: z.string().nullish(),
			prefix: z.string().nullish(),
			ipam_id: z.union([z.string(), z.number()]).nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'ips.update': z.looseObject({
		ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			address: z.string().nullish(),
			reverse: z.string().nullish(),
			server: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			organization: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			project: z.string().nullish(),
			type: z.string().nullish(),
			state: z.string().nullish(),
			prefix: z.string().nullish(),
			ipam_id: z.union([z.string(), z.number()]).nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'ips.delete': z.null(),
	'placementGroups.list': z
		.looseObject({
			totalCount: z.number().int().optional(),
			placement_groups: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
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
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			policy_mode: z.string().nullish(),
			policy_type: z.string().nullish(),
			policy_respected: z.boolean().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'placementGroups.get': z.looseObject({
		placement_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			policy_mode: z.string().nullish(),
			policy_type: z.string().nullish(),
			policy_respected: z.boolean().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'placementGroups.set': z.looseObject({
		placement_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			policy_mode: z.string().nullish(),
			policy_type: z.string().nullish(),
			policy_respected: z.boolean().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'placementGroups.update': z.looseObject({
		placement_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			policy_mode: z.string().nullish(),
			policy_type: z.string().nullish(),
			policy_respected: z.boolean().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'placementGroups.delete': z.null(),
	'placementGroups.getServers': z.looseObject({
		servers: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'placementGroups.replaceServers': z.looseObject({
		servers: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'placementGroups.updateServers': z.looseObject({
		servers: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'products.listServerTypes': z.looseObject({
		totalCount: z.number().int().optional(),
		servers: z.record(z.string(), z.looseObject({})),
	}),
	'products.getServerTypeAvailability': z.looseObject({
		servers: z.record(z.string(), z.looseObject({})),
	}),
	'products.listVolumeTypes': z.looseObject({
		totalCount: z.number().int().optional(),
		volumes: z.record(z.string(), z.looseObject({})),
	}),
	'securityGroups.list': z
		.looseObject({
			totalCount: z.number().int().optional(),
			security_groups: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'security_groups'),
			'Expected security_groups collection',
		),
	'securityGroups.create': z.looseObject({
		security_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			enable_default_security: z.boolean().nullish(),
			inbound_default_policy: z.string().nullish(),
			outbound_default_policy: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			organization_default: z.boolean().nullish(),
			project_default: z.boolean().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			servers: z.array(z.json()).nullish(),
			stateful: z.boolean().nullish(),
			state: z.string().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'securityGroups.set': z.looseObject({
		security_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			enable_default_security: z.boolean().nullish(),
			inbound_default_policy: z.string().nullish(),
			outbound_default_policy: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			organization_default: z.boolean().nullish(),
			project_default: z.boolean().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			servers: z.array(z.json()).nullish(),
			stateful: z.boolean().nullish(),
			state: z.string().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'securityGroups.get': z.looseObject({
		security_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			enable_default_security: z.boolean().nullish(),
			inbound_default_policy: z.string().nullish(),
			outbound_default_policy: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			organization_default: z.boolean().nullish(),
			project_default: z.boolean().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			servers: z.array(z.json()).nullish(),
			stateful: z.boolean().nullish(),
			state: z.string().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'securityGroups.update': z.looseObject({
		security_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			enable_default_security: z.boolean().nullish(),
			inbound_default_policy: z.string().nullish(),
			outbound_default_policy: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			organization_default: z.boolean().nullish(),
			project_default: z.boolean().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			servers: z.array(z.json()).nullish(),
			stateful: z.boolean().nullish(),
			state: z.string().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'securityGroups.delete': z.null(),
	'securityGroups.listRules': z
		.looseObject({
			totalCount: z.number().int().optional(),
			rules: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'rules'),
			'Expected rules collection',
		),
	'securityGroups.createRule': z.looseObject({
		rule: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			protocol: z.string().nullish(),
			direction: z.string().nullish(),
			action: z.string().nullish(),
			ip_range: z.string().nullish(),
			dest_port_from: numeric.nullish(),
			dest_port_to: numeric.nullish(),
			position: numeric.nullish(),
			editable: z.boolean().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'securityGroups.setRules': z.looseObject({
		rules: z.array(
			z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
		),
	}),
	'securityGroups.getRule': z.looseObject({
		rule: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			protocol: z.string().nullish(),
			direction: z.string().nullish(),
			action: z.string().nullish(),
			ip_range: z.string().nullish(),
			dest_port_from: numeric.nullish(),
			dest_port_to: numeric.nullish(),
			position: numeric.nullish(),
			editable: z.boolean().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'securityGroups.setRule': z.looseObject({
		rule: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			protocol: z.string().nullish(),
			direction: z.string().nullish(),
			action: z.string().nullish(),
			ip_range: z.string().nullish(),
			dest_port_from: numeric.nullish(),
			dest_port_to: numeric.nullish(),
			position: numeric.nullish(),
			editable: z.boolean().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'securityGroups.updateRule': z.looseObject({
		rule: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			protocol: z.string().nullish(),
			direction: z.string().nullish(),
			action: z.string().nullish(),
			ip_range: z.string().nullish(),
			dest_port_from: numeric.nullish(),
			dest_port_to: numeric.nullish(),
			position: numeric.nullish(),
			editable: z.boolean().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'securityGroups.deleteRule': z.null(),
	'securityGroups.listDefaultRules': z
		.looseObject({
			totalCount: z.number().int().optional(),
			rules: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'rules'),
			'Expected rules collection',
		),
	'servers.list': z
		.looseObject({
			totalCount: z.number().int().optional(),
			servers: z.array(
				z.looseObject({
					admin_password_encrypted_value: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'servers'),
			'Expected servers collection',
		),
	'servers.create': z.looseObject({
		server: z.looseObject({
			admin_password_encrypted_value: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			allowed_actions: z.array(z.string()).nullish(),
			tags: z.array(z.string()).nullish(),
			commercial_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			dynamic_ip_required: z.boolean().nullish(),
			routed_ip_enabled: z.boolean().nullish(),
			enable_ipv6: z.boolean().nullish(),
			hostname: z.string().nullish(),
			image: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			protected: z.boolean().nullish(),
			private_ip: z.string().nullish(),
			public_ip: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					address: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			public_ips: z.array(z.json()).nullish(),
			mac_address: z.string().nullish(),
			modification_date: z.string().nullish(),
			state: z.string().nullish(),
			location: z.looseObject({}).nullish(),
			ipv6: z.looseObject({ address: z.string().nullish() }).nullish(),
			boot_type: z.string().nullish(),
			volumes: z.looseObject({}).nullish(),
			security_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			maintenances: z.array(z.json()).nullish(),
			state_detail: z.string().nullish(),
			arch: z.string().nullish(),
			placement_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			private_nics: z.array(z.json()).nullish(),
			zone: z.string().nullish(),
			admin_password_encryption_ssh_key_id: z
				.union([z.string(), z.number()])
				.nullish(),
			filesystems: z.array(z.json()).nullish(),
			end_of_service: z.boolean().nullish(),
			dns: z.string().nullish(),
		}),
	}),
	'servers.get': z.looseObject({
		server: z.looseObject({
			admin_password_encrypted_value: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			allowed_actions: z.array(z.string()).nullish(),
			tags: z.array(z.string()).nullish(),
			commercial_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			dynamic_ip_required: z.boolean().nullish(),
			routed_ip_enabled: z.boolean().nullish(),
			enable_ipv6: z.boolean().nullish(),
			hostname: z.string().nullish(),
			image: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			protected: z.boolean().nullish(),
			private_ip: z.string().nullish(),
			public_ip: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					address: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			public_ips: z.array(z.json()).nullish(),
			mac_address: z.string().nullish(),
			modification_date: z.string().nullish(),
			state: z.string().nullish(),
			location: z.looseObject({}).nullish(),
			ipv6: z.looseObject({ address: z.string().nullish() }).nullish(),
			boot_type: z.string().nullish(),
			volumes: z.looseObject({}).nullish(),
			security_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			maintenances: z.array(z.json()).nullish(),
			state_detail: z.string().nullish(),
			arch: z.string().nullish(),
			placement_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			private_nics: z.array(z.json()).nullish(),
			zone: z.string().nullish(),
			admin_password_encryption_ssh_key_id: z
				.union([z.string(), z.number()])
				.nullish(),
			filesystems: z.array(z.json()).nullish(),
			end_of_service: z.boolean().nullish(),
			dns: z.string().nullish(),
		}),
	}),
	'servers.update': z.looseObject({
		server: z.looseObject({
			admin_password_encrypted_value: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			allowed_actions: z.array(z.string()).nullish(),
			tags: z.array(z.string()).nullish(),
			commercial_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			dynamic_ip_required: z.boolean().nullish(),
			routed_ip_enabled: z.boolean().nullish(),
			enable_ipv6: z.boolean().nullish(),
			hostname: z.string().nullish(),
			image: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			protected: z.boolean().nullish(),
			private_ip: z.string().nullish(),
			public_ip: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					address: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			public_ips: z.array(z.json()).nullish(),
			mac_address: z.string().nullish(),
			modification_date: z.string().nullish(),
			state: z.string().nullish(),
			location: z.looseObject({}).nullish(),
			ipv6: z.looseObject({ address: z.string().nullish() }).nullish(),
			boot_type: z.string().nullish(),
			volumes: z.looseObject({}).nullish(),
			security_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			maintenances: z.array(z.json()).nullish(),
			state_detail: z.string().nullish(),
			arch: z.string().nullish(),
			placement_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			private_nics: z.array(z.json()).nullish(),
			zone: z.string().nullish(),
			admin_password_encryption_ssh_key_id: z
				.union([z.string(), z.number()])
				.nullish(),
			filesystems: z.array(z.json()).nullish(),
			end_of_service: z.boolean().nullish(),
			dns: z.string().nullish(),
		}),
	}),
	'servers.delete': z.null(),
	'servers.listActions': z
		.looseObject({
			totalCount: z.number().int().optional(),
			actions: z.array(z.string()),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'actions'),
			'Expected actions collection',
		),
	'servers.runAction': z.looseObject({
		task: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			description: z.string().nullish(),
			progress: numeric.nullish(),
			started_at: z.string().nullish(),
			terminated_at: z.string().nullish(),
			status: z.string().nullish(),
			href_from: z.string().nullish(),
			href_result: z.string().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'servers.attachFileSystem': z.looseObject({
		server: z.looseObject({
			admin_password_encrypted_value: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			allowed_actions: z.array(z.string()).nullish(),
			tags: z.array(z.string()).nullish(),
			commercial_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			dynamic_ip_required: z.boolean().nullish(),
			routed_ip_enabled: z.boolean().nullish(),
			enable_ipv6: z.boolean().nullish(),
			hostname: z.string().nullish(),
			image: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			protected: z.boolean().nullish(),
			private_ip: z.string().nullish(),
			public_ip: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					address: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			public_ips: z.array(z.json()).nullish(),
			mac_address: z.string().nullish(),
			modification_date: z.string().nullish(),
			state: z.string().nullish(),
			location: z.looseObject({}).nullish(),
			ipv6: z.looseObject({ address: z.string().nullish() }).nullish(),
			boot_type: z.string().nullish(),
			volumes: z.looseObject({}).nullish(),
			security_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			maintenances: z.array(z.json()).nullish(),
			state_detail: z.string().nullish(),
			arch: z.string().nullish(),
			placement_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			private_nics: z.array(z.json()).nullish(),
			zone: z.string().nullish(),
			admin_password_encryption_ssh_key_id: z
				.union([z.string(), z.number()])
				.nullish(),
			filesystems: z.array(z.json()).nullish(),
			end_of_service: z.boolean().nullish(),
			dns: z.string().nullish(),
		}),
	}),
	'servers.attachVolume': z.looseObject({
		server: z.looseObject({
			admin_password_encrypted_value: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			allowed_actions: z.array(z.string()).nullish(),
			tags: z.array(z.string()).nullish(),
			commercial_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			dynamic_ip_required: z.boolean().nullish(),
			routed_ip_enabled: z.boolean().nullish(),
			enable_ipv6: z.boolean().nullish(),
			hostname: z.string().nullish(),
			image: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			protected: z.boolean().nullish(),
			private_ip: z.string().nullish(),
			public_ip: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					address: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			public_ips: z.array(z.json()).nullish(),
			mac_address: z.string().nullish(),
			modification_date: z.string().nullish(),
			state: z.string().nullish(),
			location: z.looseObject({}).nullish(),
			ipv6: z.looseObject({ address: z.string().nullish() }).nullish(),
			boot_type: z.string().nullish(),
			volumes: z.looseObject({}).nullish(),
			security_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			maintenances: z.array(z.json()).nullish(),
			state_detail: z.string().nullish(),
			arch: z.string().nullish(),
			placement_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			private_nics: z.array(z.json()).nullish(),
			zone: z.string().nullish(),
			admin_password_encryption_ssh_key_id: z
				.union([z.string(), z.number()])
				.nullish(),
			filesystems: z.array(z.json()).nullish(),
			end_of_service: z.boolean().nullish(),
			dns: z.string().nullish(),
		}),
	}),
	'servers.listCompatibleTypes': z
		.looseObject({
			totalCount: z.number().int().optional(),
			compatible_types: z.array(z.string()),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'compatible_types'),
			'Expected compatible_types collection',
		),
	'servers.detachFileSystem': z.looseObject({
		server: z.looseObject({
			admin_password_encrypted_value: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			allowed_actions: z.array(z.string()).nullish(),
			tags: z.array(z.string()).nullish(),
			commercial_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			dynamic_ip_required: z.boolean().nullish(),
			routed_ip_enabled: z.boolean().nullish(),
			enable_ipv6: z.boolean().nullish(),
			hostname: z.string().nullish(),
			image: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			protected: z.boolean().nullish(),
			private_ip: z.string().nullish(),
			public_ip: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					address: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			public_ips: z.array(z.json()).nullish(),
			mac_address: z.string().nullish(),
			modification_date: z.string().nullish(),
			state: z.string().nullish(),
			location: z.looseObject({}).nullish(),
			ipv6: z.looseObject({ address: z.string().nullish() }).nullish(),
			boot_type: z.string().nullish(),
			volumes: z.looseObject({}).nullish(),
			security_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			maintenances: z.array(z.json()).nullish(),
			state_detail: z.string().nullish(),
			arch: z.string().nullish(),
			placement_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			private_nics: z.array(z.json()).nullish(),
			zone: z.string().nullish(),
			admin_password_encryption_ssh_key_id: z
				.union([z.string(), z.number()])
				.nullish(),
			filesystems: z.array(z.json()).nullish(),
			end_of_service: z.boolean().nullish(),
			dns: z.string().nullish(),
		}),
	}),
	'servers.detachVolume': z.looseObject({
		server: z.looseObject({
			admin_password_encrypted_value: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			allowed_actions: z.array(z.string()).nullish(),
			tags: z.array(z.string()).nullish(),
			commercial_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			dynamic_ip_required: z.boolean().nullish(),
			routed_ip_enabled: z.boolean().nullish(),
			enable_ipv6: z.boolean().nullish(),
			hostname: z.string().nullish(),
			image: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			protected: z.boolean().nullish(),
			private_ip: z.string().nullish(),
			public_ip: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					address: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			public_ips: z.array(z.json()).nullish(),
			mac_address: z.string().nullish(),
			modification_date: z.string().nullish(),
			state: z.string().nullish(),
			location: z.looseObject({}).nullish(),
			ipv6: z.looseObject({ address: z.string().nullish() }).nullish(),
			boot_type: z.string().nullish(),
			volumes: z.looseObject({}).nullish(),
			security_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			maintenances: z.array(z.json()).nullish(),
			state_detail: z.string().nullish(),
			arch: z.string().nullish(),
			placement_group: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			private_nics: z.array(z.json()).nullish(),
			zone: z.string().nullish(),
			admin_password_encryption_ssh_key_id: z
				.union([z.string(), z.number()])
				.nullish(),
			filesystems: z.array(z.json()).nullish(),
			end_of_service: z.boolean().nullish(),
			dns: z.string().nullish(),
		}),
	}),
	'servers.listPrivateNics': z
		.looseObject({
			totalCount: z.number().int().optional(),
			private_nics: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					state: z.string().nullish(),
				}),
			),
			total_count: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'private_nics'),
			'Expected private_nics collection',
		),
	'servers.createPrivateNic': z.looseObject({
		private_nic: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			server_id: z.union([z.string(), z.number()]).nullish(),
			private_network_id: z.union([z.string(), z.number()]).nullish(),
			mac_address: z.string().nullish(),
			state: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			creation_date: z.string().nullish(),
			zone: z.string().nullish(),
			ipam_ip_ids: z.array(z.string()).nullish(),
		}),
	}),
	'servers.getPrivateNic': z.looseObject({
		private_nic: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			server_id: z.union([z.string(), z.number()]).nullish(),
			private_network_id: z.union([z.string(), z.number()]).nullish(),
			mac_address: z.string().nullish(),
			state: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			creation_date: z.string().nullish(),
			zone: z.string().nullish(),
			ipam_ip_ids: z.array(z.string()).nullish(),
		}),
	}),
	'servers.updatePrivateNic': z.looseObject({
		id: z.union([z.string(), z.number()]),
		server_id: z.union([z.string(), z.number()]).nullish(),
		private_network_id: z.union([z.string(), z.number()]).nullish(),
		mac_address: z.string().nullish(),
		state: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		creation_date: z.string().nullish(),
		zone: z.string().nullish(),
		ipam_ip_ids: z.array(z.string()).nullish(),
	}),
	'servers.deletePrivateNic': z.null(),
	'snapshots.list': z
		.looseObject({
			totalCount: z.number().int().optional(),
			snapshots: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'snapshots'),
			'Expected snapshots collection',
		),
	'snapshots.create': z.looseObject({
		snapshot: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			volume_type: z.string().nullish(),
			size: numeric.nullish(),
			state: z.string().nullish(),
			base_volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			zone: z.string().nullish(),
			error_reason: z.string().nullish(),
		}),
		task: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				description: z.string().nullish(),
				progress: numeric.nullish(),
				started_at: z.string().nullish(),
				terminated_at: z.string().nullish(),
				status: z.string().nullish(),
				href_from: z.string().nullish(),
				href_result: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'snapshots.get': z.looseObject({
		snapshot: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			volume_type: z.string().nullish(),
			size: numeric.nullish(),
			state: z.string().nullish(),
			base_volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			zone: z.string().nullish(),
			error_reason: z.string().nullish(),
		}),
	}),
	'snapshots.set': z.looseObject({
		snapshot: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			volume_type: z.string().nullish(),
			size: numeric.nullish(),
			state: z.string().nullish(),
			base_volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			zone: z.string().nullish(),
			error_reason: z.string().nullish(),
		}),
	}),
	'snapshots.update': z.looseObject({
		snapshot: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			volume_type: z.string().nullish(),
			size: numeric.nullish(),
			state: z.string().nullish(),
			base_volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			zone: z.string().nullish(),
			error_reason: z.string().nullish(),
		}),
	}),
	'snapshots.delete': z.null(),
	'snapshots.export': z.looseObject({
		task: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			description: z.string().nullish(),
			progress: numeric.nullish(),
			started_at: z.string().nullish(),
			terminated_at: z.string().nullish(),
			status: z.string().nullish(),
			href_from: z.string().nullish(),
			href_result: z.string().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'volumes.list': z
		.looseObject({
			totalCount: z.number().int().optional(),
			volumes: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'volumes'),
			'Expected volumes collection',
		),
	'volumes.create': z.looseObject({
		volume: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			export_uri: z.string().nullish(),
			size: numeric.nullish(),
			volume_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			server: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'volumes.set': z.looseObject({
		volume: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			export_uri: z.string().nullish(),
			size: numeric.nullish(),
			volume_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			server: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'volumes.get': z.looseObject({
		volume: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			export_uri: z.string().nullish(),
			size: numeric.nullish(),
			volume_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			server: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'volumes.update': z.looseObject({
		volume: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			export_uri: z.string().nullish(),
			size: numeric.nullish(),
			volume_type: z.string().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			organization: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			server: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'volumes.delete': z.null(),
	'images.createWithVisibility': z.looseObject({
		image: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			arch: z.string().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			default_bootscript: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			extra_volumes: z.looseObject({}).nullish(),
			from_server: z.string().nullish(),
			organization: z.string().nullish(),
			public: z.boolean().nullish(),
			root_volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'images.changeVisibility': z.looseObject({
		image: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			arch: z.string().nullish(),
			creation_date: z.string().nullish(),
			modification_date: z.string().nullish(),
			default_bootscript: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			extra_volumes: z.looseObject({}).nullish(),
			from_server: z.string().nullish(),
			organization: z.string().nullish(),
			public: z.boolean().nullish(),
			root_volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			project: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			zone: z.string().nullish(),
		}),
	}),
	'userData.list': z.looseObject({ user_data: z.array(z.string()) }),
	'userData.get': z.string(),
	'userData.set': z.null(),
	'userData.delete': z.null(),
};
