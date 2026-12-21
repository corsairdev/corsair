// https://www.scaleway.com/en/developers/api/instance/v1/
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/?#%\u0000-\u001f]/.test(s));
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

export const scalewayEndpointInputSchemas = {
	'blockMigration.checkBlockMigrationOrganizationQuotas': z.strictObject({
		zone: pathId,
		body: z.strictObject({ organization: z.string().optional() }),
	}),
	'dashboard.getDashboard': z.strictObject({
		zone: pathId,
		organization: z.string().optional(),
		project: z.string().optional(),
	}),
	'images.listImages': z.strictObject({
		zone: pathId,
		organization: z.string().optional(),
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
		name: z.string().optional(),
		public: z.boolean().optional(),
		arch: z.string().optional(),
		project: z.string().optional(),
		tags: z.string().optional(),
	}),
	'images.createImage': z.strictObject({
		zone: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			root_volume: z.string(),
			arch: z.enum(['unknown_arch', 'x86_64', 'arm', 'arm64']),
			extra_volumes: z
				.strictObject({
					'<extra_volumeKey>': z
						.strictObject({
							id: z.string().optional(),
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
							organization: z.string().optional(),
							project: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			organization: z.string().optional(),
			project: z.string().optional(),
			tags: z.array(z.string()).optional(),
			public: z.boolean().optional(),
		}),
	}),
	'images.setImage': z.strictObject({
		zone: pathId,
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			arch: z.enum(['unknown_arch', 'x86_64', 'arm', 'arm64']).optional(),
			creation_date: z.string().optional(),
			modification_date: z.string().optional(),
			default_bootscript: z
				.strictObject({
					architecture: z
						.enum(['unknown_arch', 'x86_64', 'arm', 'arm64'])
						.optional(),
					bootcmdargs: z.string().optional(),
					default: z.boolean().optional(),
					dtb: z.string().optional(),
					id: z.string().optional(),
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
				.strictObject({
					'<extra_volumeKey>': z
						.strictObject({
							id: z.string().optional(),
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
							creation_date: z.string().optional(),
							modification_date: z.string().optional(),
							organization: z.string().optional(),
							project: z.string().optional(),
							tags: z.array(z.string()).optional(),
							server: z
								.strictObject({
									id: z.string().optional(),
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
						})
						.optional(),
				})
				.optional(),
			from_server: z.string().optional(),
			organization: z.string().optional(),
			public: z.boolean().optional(),
			root_volume: z
				.strictObject({
					id: z.string().optional(),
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
			tags: z.array(z.json()).optional(),
		}),
	}),
	'images.getImage': z.strictObject({ zone: pathId, image_id: pathId }),
	'images.updateImage': z.strictObject({
		zone: pathId,
		image_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			arch: z.enum(['unknown_arch', 'x86_64', 'arm', 'arm64']).optional(),
			extra_volumes: z
				.strictObject({
					'<extra_volumeKey>': z.strictObject({ id: z.string() }).optional(),
				})
				.optional(),
			tags: z.array(z.json()).optional(),
			public: z.boolean().optional(),
		}),
	}),
	'images.deleteImage': z.strictObject({ zone: pathId, image_id: pathId }),
	'ips.listIps': z.strictObject({
		zone: pathId,
		project: z.string().optional(),
		organization: z.string().optional(),
		tags: z.string().optional(),
		name: z.string().optional(),
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
		type: z.string().optional(),
		server: z.string().optional(),
		detached: z.boolean().optional(),
	}),
	'ips.createIp': z.strictObject({
		zone: pathId,
		body: z.strictObject({
			organization: z.string().optional(),
			project: z.string().optional(),
			tags: z.array(z.string()).optional(),
			server: z.string().optional(),
			type: z.enum(['unknown_iptype', 'routed_ipv4', 'routed_ipv6']).optional(),
		}),
	}),
	'ips.releaseIpToIpam': z.strictObject({
		zone: pathId,
		ip_id: pathId,
		body: z.record(z.string(), z.json()),
	}),
	'ips.getIp': z.strictObject({ zone: pathId, ip: pathId }),
	'ips.updateIp': z.strictObject({
		zone: pathId,
		ip: pathId,
		body: z.strictObject({
			reverse: z.string().optional(),
			type: z.enum(['unknown_iptype', 'routed_ipv4', 'routed_ipv6']).optional(),
			tags: z.array(z.json()).optional(),
			server: z.string().optional(),
		}),
	}),
	'ips.deleteIp': z.strictObject({ zone: pathId, ip: pathId }),
	'placementGroups.listPlacementGroups': z.strictObject({
		zone: pathId,
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
		organization: z.string().optional(),
		project: z.string().optional(),
		tags: z.string().optional(),
		name: z.string().optional(),
	}),
	'placementGroups.createPlacementGroup': z.strictObject({
		zone: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			organization: z.string().optional(),
			project: z.string().optional(),
			tags: z.array(z.string()).optional(),
			policy_mode: z.enum(['optional', 'enforced']).optional(),
			policy_type: z.enum(['max_availability', 'low_latency']).optional(),
		}),
	}),
	'placementGroups.getPlacementGroup': z.strictObject({
		zone: pathId,
		placement_group_id: pathId,
	}),
	'placementGroups.setPlacementGroup': z.strictObject({
		zone: pathId,
		placement_group_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			organization: z.string().optional(),
			policy_mode: z.enum(['optional', 'enforced']).optional(),
			policy_type: z.enum(['max_availability', 'low_latency']).optional(),
			project: z.string().optional(),
			tags: z.array(z.json()).optional(),
		}),
	}),
	'placementGroups.updatePlacementGroup': z.strictObject({
		zone: pathId,
		placement_group_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			tags: z.array(z.json()).optional(),
			policy_mode: z.enum(['optional', 'enforced']).optional(),
			policy_type: z.enum(['max_availability', 'low_latency']).optional(),
		}),
	}),
	'placementGroups.deletePlacementGroup': z.strictObject({
		zone: pathId,
		placement_group_id: pathId,
	}),
	'placementGroups.getPlacementGroupServers': z.strictObject({
		zone: pathId,
		placement_group_id: pathId,
	}),
	'placementGroups.setPlacementGroupServers': z.strictObject({
		zone: pathId,
		placement_group_id: pathId,
		body: z.strictObject({ servers: z.array(z.string()) }),
	}),
	'placementGroups.updatePlacementGroupServers': z.strictObject({
		zone: pathId,
		placement_group_id: pathId,
		body: z.strictObject({ servers: z.array(z.string()) }),
	}),
	'products.listServersTypes': z.strictObject({
		zone: pathId,
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'products.getServerTypesAvailability': z.strictObject({
		zone: pathId,
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'products.listVolumesTypes': z.strictObject({
		zone: pathId,
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'securityGroups.listSecurityGroups': z.strictObject({
		zone: pathId,
		name: z.string().optional(),
		organization: z.string().optional(),
		project: z.string().optional(),
		tags: z.string().optional(),
		project_default: z.boolean().optional(),
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'securityGroups.createSecurityGroup': z.strictObject({
		zone: pathId,
		body: z.strictObject({
			name: z.string(),
			description: z.string().optional(),
			organization: z.string().optional(),
			project: z.string().optional(),
			tags: z.array(z.string()).optional(),
			organization_default: z.boolean().optional(),
			project_default: z.boolean().optional(),
			stateful: z.boolean().optional(),
			inbound_default_policy: z
				.enum(['unknown_policy', 'accept', 'drop'])
				.optional(),
			outbound_default_policy: z
				.enum(['unknown_policy', 'accept', 'drop'])
				.optional(),
			enable_default_security: z.boolean().optional(),
		}),
	}),
	'securityGroups.setSecurityGroup': z.strictObject({
		zone: pathId,
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			tags: z.array(z.json()).optional(),
			creation_date: z.string().optional(),
			modification_date: z.string().optional(),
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
						id: z.string().optional(),
						name: z.string().optional(),
					}),
				)
				.optional(),
			stateful: z.boolean().optional(),
		}),
	}),
	'securityGroups.getSecurityGroup': z.strictObject({
		zone: pathId,
		security_group_id: pathId,
	}),
	'securityGroups.updateSecurityGroup': z.strictObject({
		zone: pathId,
		security_group_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			enable_default_security: z.boolean().optional(),
			inbound_default_policy: z
				.enum(['unknown_policy', 'accept', 'drop'])
				.optional(),
			tags: z.array(z.json()).optional(),
			organization_default: z.boolean().optional(),
			project_default: z.boolean().optional(),
			outbound_default_policy: z
				.enum(['unknown_policy', 'accept', 'drop'])
				.optional(),
			stateful: z.boolean().optional(),
		}),
	}),
	'securityGroups.deleteSecurityGroup': z.strictObject({
		zone: pathId,
		security_group_id: pathId,
	}),
	'securityGroups.listSecurityGroupRules': z.strictObject({
		zone: pathId,
		security_group_id: pathId,
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'securityGroups.createSecurityGroupRule': z.strictObject({
		zone: pathId,
		security_group_id: pathId,
		body: z.strictObject({
			protocol: z.enum(['unknown_protocol', 'TCP', 'UDP', 'ICMP', 'ANY']),
			direction: z.enum(['unknown_direction', 'inbound', 'outbound']),
			action: z.enum(['unknown_action', 'accept', 'drop']),
			ip_range: z.string(),
			dest_port_from: z.number().int().optional(),
			dest_port_to: z.number().int().optional(),
			position: z.number().int().optional(),
			editable: z.boolean().optional(),
		}),
	}),
	'securityGroups.setSecurityGroupRules': z.strictObject({
		zone: pathId,
		security_group_id: pathId,
		body: z.strictObject({
			rules: z
				.array(
					z.strictObject({
						id: z.string().optional(),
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
				)
				.optional(),
		}),
	}),
	'securityGroups.getSecurityGroupRule': z.strictObject({
		zone: pathId,
		security_group_id: pathId,
		security_group_rule_id: pathId,
	}),
	'securityGroups.setSecurityGroupRule': z.strictObject({
		zone: pathId,
		security_group_id: pathId,
		security_group_rule_id: pathId,
		body: z.strictObject({
			id: z.string().optional(),
			protocol: z
				.enum(['unknown_protocol', 'TCP', 'UDP', 'ICMP', 'ANY'])
				.optional(),
			direction: z
				.enum(['unknown_direction', 'inbound', 'outbound'])
				.optional(),
			action: z.enum(['unknown_action', 'accept', 'drop']).optional(),
			ip_range: z.string().optional(),
			dest_port_from: z.number().int().optional(),
			dest_port_to: z.number().int().optional(),
			position: z.number().int().optional(),
			editable: z.boolean().optional(),
		}),
	}),
	'securityGroups.updateSecurityGroupRule': z.strictObject({
		zone: pathId,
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
			ip_range: z.string().optional(),
			dest_port_from: z.number().int().optional(),
			dest_port_to: z.number().int().optional(),
			position: z.number().int().optional(),
		}),
	}),
	'securityGroups.deleteSecurityGroupRule': z.strictObject({
		zone: pathId,
		security_group_id: pathId,
		security_group_rule_id: pathId,
	}),
	'securityGroups.listDefaultSecurityGroupRules': z.strictObject({
		zone: pathId,
	}),
	'servers.list': z.strictObject({
		zone: pathId,
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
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
	'servers.createServer': z.strictObject({
		zone: pathId,
		body: z.strictObject({
			name: z.string(),
			dynamic_ip_required: z.boolean().optional(),
			routed_ip_enabled: z.boolean().optional(),
			commercial_type: z.string(),
			image: z.string().optional(),
			volumes: z
				.strictObject({
					'<volumeKey>': z
						.strictObject({
							id: z.string().optional(),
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
							organization: z.string().optional(),
							project: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			enable_ipv6: z.boolean().optional(),
			public_ip: z.string().optional(),
			public_ips: z.array(z.json()).optional(),
			boot_type: z.enum(['local', 'bootscript', 'rescue']).optional(),
			organization: z.string().optional(),
			project: z.string().optional(),
			tags: z.array(z.string()).optional(),
			security_group: z.string().optional(),
			placement_group: z.string().optional(),
			admin_password_encryption_ssh_key_id: z.string().optional(),
			protected: z.boolean().optional(),
		}),
	}),
	'servers.getServer': z.strictObject({ zone: pathId, server_id: pathId }),
	'servers.updateServer': z.strictObject({
		zone: pathId,
		server_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			boot_type: z.enum(['local', 'bootscript', 'rescue']).optional(),
			tags: z.array(z.json()).optional(),
			volumes: z
				.strictObject({
					'<volumeKey>': z
						.strictObject({
							id: z.string().optional(),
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
							organization: z.string().optional(),
							project: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			dynamic_ip_required: z.boolean().optional(),
			routed_ip_enabled: z.boolean().optional(),
			public_ips: z.array(z.json()).optional(),
			enable_ipv6: z.boolean().optional(),
			protected: z.boolean().optional(),
			security_group: z
				.strictObject({
					id: z.string().optional(),
					name: z.string().optional(),
				})
				.optional(),
			placement_group: z.string().optional(),
			private_nics: z.array(z.json()).optional(),
			commercial_type: z.string().optional(),
			admin_password_encryption_ssh_key_id: z.string().optional(),
		}),
	}),
	'servers.deleteServer': z.strictObject({ zone: pathId, server_id: pathId }),
	'servers.listServerActions': z.strictObject({
		zone: pathId,
		server_id: pathId,
	}),
	'servers.serverAction': z.strictObject({
		zone: pathId,
		server_id: pathId,
		body: z.strictObject({
			action: z
				.enum([
					'poweron',
					'backup',
					'stop_in_place',
					'poweroff',
					'terminate',
					'reboot',
					'enable_routed_ip',
				])
				.optional(),
			name: z.string().optional(),
			volumes: z
				.strictObject({
					'<volumeKey>': z
						.strictObject({
							volume_type: z
								.enum(['unknown_volume_type', 'l_ssd', 'b_ssd', 'unified'])
								.optional(),
						})
						.optional(),
				})
				.optional(),
			disable_ipv6: z.boolean().optional(),
		}),
	}),
	'servers.attachServerFileSystem': z.strictObject({
		zone: pathId,
		server_id: pathId,
		body: z.strictObject({ filesystem_id: z.string().optional() }),
	}),
	'servers.attachServerVolume': z.strictObject({
		zone: pathId,
		server_id: pathId,
		body: z.strictObject({
			volume_id: z.string().optional(),
			volume_type: z
				.enum(['unknown_volume_type', 'l_ssd', 'b_ssd', 'sbs_volume'])
				.optional(),
			boot: z.boolean().optional(),
		}),
	}),
	'servers.getServerCompatibleTypes': z.strictObject({
		zone: pathId,
		server_id: pathId,
	}),
	'servers.detachServerFileSystem': z.strictObject({
		zone: pathId,
		server_id: pathId,
		body: z.strictObject({ filesystem_id: z.string().optional() }),
	}),
	'servers.detachServerVolume': z.strictObject({
		zone: pathId,
		server_id: pathId,
		body: z.strictObject({ volume_id: z.string().optional() }),
	}),
	'servers.listPrivateNICs': z.strictObject({
		zone: pathId,
		server_id: pathId,
		tags: z.string().optional(),
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'servers.createPrivateNIC': z.strictObject({
		zone: pathId,
		server_id: pathId,
		body: z.strictObject({
			private_network_id: z.string(),
			tags: z.array(z.string()).optional(),
			ipam_ip_ids: z.array(z.string()).optional(),
		}),
	}),
	'servers.getPrivateNIC': z.strictObject({
		zone: pathId,
		server_id: pathId,
		private_nic_id: pathId,
	}),
	'servers.updatePrivateNIC': z.strictObject({
		zone: pathId,
		server_id: pathId,
		private_nic_id: pathId,
		body: z.strictObject({ tags: z.array(z.json()).optional() }),
	}),
	'servers.deletePrivateNIC': z.strictObject({
		zone: pathId,
		server_id: pathId,
		private_nic_id: pathId,
	}),
	'snapshots.listSnapshots': z.strictObject({
		zone: pathId,
		organization: z.string().optional(),
		project: z.string().optional(),
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
		name: z.string().optional(),
		tags: z.string().optional(),
		base_volume_id: z.string().optional(),
	}),
	'snapshots.createSnapshot': z.strictObject({
		zone: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			volume_id: z.string().optional(),
			tags: z.array(z.json()).optional(),
			organization: z.string().optional(),
			project: z.string().optional(),
			volume_type: z
				.enum(['unknown_volume_type', 'l_ssd', 'b_ssd', 'unified'])
				.optional(),
			bucket: z.string().optional(),
			key: z.string().optional(),
			size: z.number().int().optional(),
		}),
	}),
	'snapshots.getSnapshot': z.strictObject({
		zone: pathId,
		snapshot_id: pathId,
	}),
	'snapshots.setSnapshot': z.strictObject({
		zone: pathId,
		snapshot_id: pathId,
		body: z.strictObject({
			id: z.string().optional(),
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
					id: z.string().optional(),
					name: z.string().optional(),
				})
				.optional(),
			creation_date: z.string().optional(),
			modification_date: z.string().optional(),
			project: z.string().optional(),
			tags: z.array(z.json()).optional(),
		}),
	}),
	'snapshots.updateSnapshot': z.strictObject({
		zone: pathId,
		snapshot_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			tags: z.array(z.json()).optional(),
		}),
	}),
	'snapshots.deleteSnapshot': z.strictObject({
		zone: pathId,
		snapshot_id: pathId,
	}),
	'snapshots.exportSnapshot': z.strictObject({
		zone: pathId,
		snapshot_id: pathId,
		body: z.strictObject({
			bucket: z.string().optional(),
			key: z.string().optional(),
		}),
	}),
	'volumes.listVolumes': z.strictObject({
		zone: pathId,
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
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
		organization: z.string().optional(),
		project: z.string().optional(),
		tags: z.string().optional(),
		name: z.string().optional(),
	}),
	'volumes.createVolume': z.strictObject({
		zone: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			organization: z.string().optional(),
			project: z.string().optional(),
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
			size: z.number().int().optional(),
			base_snapshot: z.string().optional(),
		}),
	}),
	'volumes.setVolume': z.strictObject({
		zone: pathId,
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			tags: z.array(z.json()).optional(),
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
			creation_date: z.string().optional(),
			modification_date: z.string().optional(),
			organization: z.string().optional(),
			project: z.string().optional(),
			server: z
				.strictObject({
					id: z.string().optional(),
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
	'volumes.getVolume': z.strictObject({ zone: pathId, volume_id: pathId }),
	'volumes.updateVolume': z.strictObject({
		zone: pathId,
		volume_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			tags: z.array(z.json()).optional(),
			size: z.number().int().optional(),
		}),
	}),
	'volumes.deleteVolume': z.strictObject({ zone: pathId, volume_id: pathId }),
};
export const scalewayEndpointOutputSchemas = {
	'blockMigration.checkBlockMigrationOrganizationQuotas': z.null(),
	'dashboard.getDashboard': z.looseObject({
		dashboard: z
			.looseObject({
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
			})
			.nullish(),
	}),
	'images.listImages': z.looseObject({
		images: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					state: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'images.createImage': z.looseObject({
		image: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				arch: z.string().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				default_bootscript: z.looseObject({ id: z.json().nullish() }).nullish(),
				extra_volumes: z.looseObject({}).nullish(),
				from_server: z.string().nullish(),
				organization: z.string().nullish(),
				public: z.boolean().nullish(),
				root_volume: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				state: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'images.setImage': z.looseObject({
		image: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				arch: z.string().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				default_bootscript: z.looseObject({ id: z.json().nullish() }).nullish(),
				extra_volumes: z.looseObject({}).nullish(),
				from_server: z.string().nullish(),
				organization: z.string().nullish(),
				public: z.boolean().nullish(),
				root_volume: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				state: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'images.getImage': z.looseObject({
		image: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				arch: z.string().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				default_bootscript: z.looseObject({ id: z.json().nullish() }).nullish(),
				extra_volumes: z.looseObject({}).nullish(),
				from_server: z.string().nullish(),
				organization: z.string().nullish(),
				public: z.boolean().nullish(),
				root_volume: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				state: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'images.updateImage': z.looseObject({
		image: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				arch: z.string().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				default_bootscript: z.looseObject({ id: z.json().nullish() }).nullish(),
				extra_volumes: z.looseObject({}).nullish(),
				from_server: z.string().nullish(),
				organization: z.string().nullish(),
				public: z.boolean().nullish(),
				root_volume: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				state: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'images.deleteImage': z.null(),
	'ips.listIps': z.looseObject({
		ips: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					address: z.json().nullish(),
					type: z.json().nullish(),
					state: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'ips.createIp': z.looseObject({
		ip: z
			.looseObject({
				id: z.string().nullish(),
				address: z.string().nullish(),
				reverse: z.string().nullish(),
				server: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				organization: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				project: z.string().nullish(),
				type: z.string().nullish(),
				state: z.string().nullish(),
				prefix: z.string().nullish(),
				ipam_id: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'ips.releaseIpToIpam': z.null(),
	'ips.getIp': z.looseObject({
		ip: z
			.looseObject({
				id: z.string().nullish(),
				address: z.string().nullish(),
				reverse: z.string().nullish(),
				server: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				organization: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				project: z.string().nullish(),
				type: z.string().nullish(),
				state: z.string().nullish(),
				prefix: z.string().nullish(),
				ipam_id: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'ips.updateIp': z.looseObject({
		ip: z
			.looseObject({
				id: z.string().nullish(),
				address: z.string().nullish(),
				reverse: z.string().nullish(),
				server: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				organization: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				project: z.string().nullish(),
				type: z.string().nullish(),
				state: z.string().nullish(),
				prefix: z.string().nullish(),
				ipam_id: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'ips.deleteIp': z.null(),
	'placementGroups.listPlacementGroups': z.looseObject({
		placement_groups: z
			.array(
				z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
			)
			.nullish(),
	}),
	'placementGroups.createPlacementGroup': z.looseObject({
		placement_group: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				policy_mode: z.string().nullish(),
				policy_type: z.string().nullish(),
				policy_respected: z.boolean().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'placementGroups.getPlacementGroup': z.looseObject({
		placement_group: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				policy_mode: z.string().nullish(),
				policy_type: z.string().nullish(),
				policy_respected: z.boolean().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'placementGroups.setPlacementGroup': z.looseObject({
		placement_group: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				policy_mode: z.string().nullish(),
				policy_type: z.string().nullish(),
				policy_respected: z.boolean().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'placementGroups.updatePlacementGroup': z.looseObject({
		placement_group: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				policy_mode: z.string().nullish(),
				policy_type: z.string().nullish(),
				policy_respected: z.boolean().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'placementGroups.deletePlacementGroup': z.null(),
	'placementGroups.getPlacementGroupServers': z.looseObject({
		servers: z
			.array(
				z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
			)
			.nullish(),
	}),
	'placementGroups.setPlacementGroupServers': z.looseObject({
		servers: z
			.array(
				z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
			)
			.nullish(),
	}),
	'placementGroups.updatePlacementGroupServers': z.looseObject({
		servers: z
			.array(
				z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
			)
			.nullish(),
	}),
	'products.listServersTypes': z.looseObject({
		servers: z
			.looseObject({ '<serverKey>': z.looseObject({}).nullish() })
			.nullish(),
	}),
	'products.getServerTypesAvailability': z.looseObject({
		servers: z
			.looseObject({ '<serverKey>': z.looseObject({}).nullish() })
			.nullish(),
	}),
	'products.listVolumesTypes': z.looseObject({
		volumes: z
			.looseObject({ '<volumeKey>': z.looseObject({}).nullish() })
			.nullish(),
	}),
	'securityGroups.listSecurityGroups': z.looseObject({
		security_groups: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					state: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'securityGroups.createSecurityGroup': z.looseObject({
		security_group: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				enable_default_security: z.boolean().nullish(),
				inbound_default_policy: z.string().nullish(),
				outbound_default_policy: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				organization_default: z.boolean().nullish(),
				project_default: z.boolean().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				servers: z.array(z.json()).nullish(),
				stateful: z.boolean().nullish(),
				state: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'securityGroups.setSecurityGroup': z.looseObject({
		security_group: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				enable_default_security: z.boolean().nullish(),
				inbound_default_policy: z.string().nullish(),
				outbound_default_policy: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				organization_default: z.boolean().nullish(),
				project_default: z.boolean().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				servers: z.array(z.json()).nullish(),
				stateful: z.boolean().nullish(),
				state: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'securityGroups.getSecurityGroup': z.looseObject({
		security_group: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				enable_default_security: z.boolean().nullish(),
				inbound_default_policy: z.string().nullish(),
				outbound_default_policy: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				organization_default: z.boolean().nullish(),
				project_default: z.boolean().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				servers: z.array(z.json()).nullish(),
				stateful: z.boolean().nullish(),
				state: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'securityGroups.updateSecurityGroup': z.looseObject({
		security_group: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				enable_default_security: z.boolean().nullish(),
				inbound_default_policy: z.string().nullish(),
				outbound_default_policy: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				organization_default: z.boolean().nullish(),
				project_default: z.boolean().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				servers: z.array(z.json()).nullish(),
				stateful: z.boolean().nullish(),
				state: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'securityGroups.deleteSecurityGroup': z.null(),
	'securityGroups.listSecurityGroupRules': z.looseObject({
		rules: z.array(z.looseObject({ id: z.json().nullish() })).nullish(),
	}),
	'securityGroups.createSecurityGroupRule': z.looseObject({
		rule: z
			.looseObject({
				id: z.string().nullish(),
				protocol: z.string().nullish(),
				direction: z.string().nullish(),
				action: z.string().nullish(),
				ip_range: z.string().nullish(),
				dest_port_from: numeric.nullish(),
				dest_port_to: numeric.nullish(),
				position: numeric.nullish(),
				editable: z.boolean().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'securityGroups.setSecurityGroupRules': z.looseObject({
		rules: z.array(z.looseObject({ id: z.json().nullish() })).nullish(),
	}),
	'securityGroups.getSecurityGroupRule': z.looseObject({
		rule: z
			.looseObject({
				id: z.string().nullish(),
				protocol: z.string().nullish(),
				direction: z.string().nullish(),
				action: z.string().nullish(),
				ip_range: z.string().nullish(),
				dest_port_from: numeric.nullish(),
				dest_port_to: numeric.nullish(),
				position: numeric.nullish(),
				editable: z.boolean().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'securityGroups.setSecurityGroupRule': z.looseObject({
		rule: z
			.looseObject({
				id: z.string().nullish(),
				protocol: z.string().nullish(),
				direction: z.string().nullish(),
				action: z.string().nullish(),
				ip_range: z.string().nullish(),
				dest_port_from: numeric.nullish(),
				dest_port_to: numeric.nullish(),
				position: numeric.nullish(),
				editable: z.boolean().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'securityGroups.updateSecurityGroupRule': z.looseObject({
		rule: z
			.looseObject({
				id: z.string().nullish(),
				protocol: z.string().nullish(),
				direction: z.string().nullish(),
				action: z.string().nullish(),
				ip_range: z.string().nullish(),
				dest_port_from: numeric.nullish(),
				dest_port_to: numeric.nullish(),
				position: numeric.nullish(),
				editable: z.boolean().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'securityGroups.deleteSecurityGroupRule': z.null(),
	'securityGroups.listDefaultSecurityGroupRules': z.looseObject({
		rules: z.array(z.looseObject({ id: z.json().nullish() })).nullish(),
	}),
	'servers.list': z.looseObject({
		servers: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					state: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'servers.createServer': z.looseObject({
		server: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				allowed_actions: z.array(z.json()).nullish(),
				tags: z.array(z.json()).nullish(),
				commercial_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				dynamic_ip_required: z.boolean().nullish(),
				routed_ip_enabled: z.boolean().nullish(),
				enable_ipv6: z.boolean().nullish(),
				hostname: z.string().nullish(),
				image: z
					.looseObject({
						id: z.json().nullish(),
						name: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				protected: z.boolean().nullish(),
				private_ip: z.string().nullish(),
				public_ip: z
					.looseObject({
						id: z.json().nullish(),
						address: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				public_ips: z.array(z.json()).nullish(),
				mac_address: z.string().nullish(),
				modification_date: z.string().nullish(),
				state: z.string().nullish(),
				location: z.looseObject({}).nullish(),
				ipv6: z.looseObject({ address: z.json().nullish() }).nullish(),
				boot_type: z.string().nullish(),
				volumes: z.looseObject({}).nullish(),
				security_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				maintenances: z.array(z.json()).nullish(),
				state_detail: z.string().nullish(),
				arch: z.string().nullish(),
				placement_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				private_nics: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
				admin_password_encryption_ssh_key_id: z.string().nullish(),
				admin_password_encrypted_value: z.string().nullish(),
				filesystems: z.array(z.json()).nullish(),
				end_of_service: z.boolean().nullish(),
				dns: z.string().nullish(),
			})
			.nullish(),
	}),
	'servers.getServer': z.looseObject({
		server: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				allowed_actions: z.array(z.json()).nullish(),
				tags: z.array(z.json()).nullish(),
				commercial_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				dynamic_ip_required: z.boolean().nullish(),
				routed_ip_enabled: z.boolean().nullish(),
				enable_ipv6: z.boolean().nullish(),
				hostname: z.string().nullish(),
				image: z
					.looseObject({
						id: z.json().nullish(),
						name: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				protected: z.boolean().nullish(),
				private_ip: z.string().nullish(),
				public_ip: z
					.looseObject({
						id: z.json().nullish(),
						address: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				public_ips: z.array(z.json()).nullish(),
				mac_address: z.string().nullish(),
				modification_date: z.string().nullish(),
				state: z.string().nullish(),
				location: z.looseObject({}).nullish(),
				ipv6: z.looseObject({ address: z.json().nullish() }).nullish(),
				boot_type: z.string().nullish(),
				volumes: z.looseObject({}).nullish(),
				security_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				maintenances: z.array(z.json()).nullish(),
				state_detail: z.string().nullish(),
				arch: z.string().nullish(),
				placement_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				private_nics: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
				admin_password_encryption_ssh_key_id: z.string().nullish(),
				admin_password_encrypted_value: z.string().nullish(),
				filesystems: z.array(z.json()).nullish(),
				end_of_service: z.boolean().nullish(),
				dns: z.string().nullish(),
			})
			.nullish(),
	}),
	'servers.updateServer': z.looseObject({
		server: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				allowed_actions: z.array(z.json()).nullish(),
				tags: z.array(z.json()).nullish(),
				commercial_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				dynamic_ip_required: z.boolean().nullish(),
				routed_ip_enabled: z.boolean().nullish(),
				enable_ipv6: z.boolean().nullish(),
				hostname: z.string().nullish(),
				image: z
					.looseObject({
						id: z.json().nullish(),
						name: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				protected: z.boolean().nullish(),
				private_ip: z.string().nullish(),
				public_ip: z
					.looseObject({
						id: z.json().nullish(),
						address: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				public_ips: z.array(z.json()).nullish(),
				mac_address: z.string().nullish(),
				modification_date: z.string().nullish(),
				state: z.string().nullish(),
				location: z.looseObject({}).nullish(),
				ipv6: z.looseObject({ address: z.json().nullish() }).nullish(),
				boot_type: z.string().nullish(),
				volumes: z.looseObject({}).nullish(),
				security_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				maintenances: z.array(z.json()).nullish(),
				state_detail: z.string().nullish(),
				arch: z.string().nullish(),
				placement_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				private_nics: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
				admin_password_encryption_ssh_key_id: z.string().nullish(),
				admin_password_encrypted_value: z.string().nullish(),
				filesystems: z.array(z.json()).nullish(),
				end_of_service: z.boolean().nullish(),
				dns: z.string().nullish(),
			})
			.nullish(),
	}),
	'servers.deleteServer': z.null(),
	'servers.listServerActions': z.looseObject({
		actions: z.array(z.string()).nullish(),
	}),
	'servers.serverAction': z.looseObject({
		task: z
			.looseObject({
				id: z.string().nullish(),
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
	'servers.attachServerFileSystem': z.looseObject({
		server: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				allowed_actions: z.array(z.json()).nullish(),
				tags: z.array(z.json()).nullish(),
				commercial_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				dynamic_ip_required: z.boolean().nullish(),
				routed_ip_enabled: z.boolean().nullish(),
				enable_ipv6: z.boolean().nullish(),
				hostname: z.string().nullish(),
				image: z
					.looseObject({
						id: z.json().nullish(),
						name: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				protected: z.boolean().nullish(),
				private_ip: z.string().nullish(),
				public_ip: z
					.looseObject({
						id: z.json().nullish(),
						address: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				public_ips: z.array(z.json()).nullish(),
				mac_address: z.string().nullish(),
				modification_date: z.string().nullish(),
				state: z.string().nullish(),
				location: z.looseObject({}).nullish(),
				ipv6: z.looseObject({ address: z.json().nullish() }).nullish(),
				boot_type: z.string().nullish(),
				volumes: z.looseObject({}).nullish(),
				security_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				maintenances: z.array(z.json()).nullish(),
				state_detail: z.string().nullish(),
				arch: z.string().nullish(),
				placement_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				private_nics: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
				admin_password_encryption_ssh_key_id: z.string().nullish(),
				admin_password_encrypted_value: z.string().nullish(),
				filesystems: z.array(z.json()).nullish(),
				end_of_service: z.boolean().nullish(),
				dns: z.string().nullish(),
			})
			.nullish(),
	}),
	'servers.attachServerVolume': z.looseObject({
		server: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				allowed_actions: z.array(z.json()).nullish(),
				tags: z.array(z.json()).nullish(),
				commercial_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				dynamic_ip_required: z.boolean().nullish(),
				routed_ip_enabled: z.boolean().nullish(),
				enable_ipv6: z.boolean().nullish(),
				hostname: z.string().nullish(),
				image: z
					.looseObject({
						id: z.json().nullish(),
						name: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				protected: z.boolean().nullish(),
				private_ip: z.string().nullish(),
				public_ip: z
					.looseObject({
						id: z.json().nullish(),
						address: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				public_ips: z.array(z.json()).nullish(),
				mac_address: z.string().nullish(),
				modification_date: z.string().nullish(),
				state: z.string().nullish(),
				location: z.looseObject({}).nullish(),
				ipv6: z.looseObject({ address: z.json().nullish() }).nullish(),
				boot_type: z.string().nullish(),
				volumes: z.looseObject({}).nullish(),
				security_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				maintenances: z.array(z.json()).nullish(),
				state_detail: z.string().nullish(),
				arch: z.string().nullish(),
				placement_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				private_nics: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
				admin_password_encryption_ssh_key_id: z.string().nullish(),
				admin_password_encrypted_value: z.string().nullish(),
				filesystems: z.array(z.json()).nullish(),
				end_of_service: z.boolean().nullish(),
				dns: z.string().nullish(),
			})
			.nullish(),
	}),
	'servers.getServerCompatibleTypes': z.looseObject({
		compatible_types: z.array(z.string()).nullish(),
	}),
	'servers.detachServerFileSystem': z.looseObject({
		server: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				allowed_actions: z.array(z.json()).nullish(),
				tags: z.array(z.json()).nullish(),
				commercial_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				dynamic_ip_required: z.boolean().nullish(),
				routed_ip_enabled: z.boolean().nullish(),
				enable_ipv6: z.boolean().nullish(),
				hostname: z.string().nullish(),
				image: z
					.looseObject({
						id: z.json().nullish(),
						name: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				protected: z.boolean().nullish(),
				private_ip: z.string().nullish(),
				public_ip: z
					.looseObject({
						id: z.json().nullish(),
						address: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				public_ips: z.array(z.json()).nullish(),
				mac_address: z.string().nullish(),
				modification_date: z.string().nullish(),
				state: z.string().nullish(),
				location: z.looseObject({}).nullish(),
				ipv6: z.looseObject({ address: z.json().nullish() }).nullish(),
				boot_type: z.string().nullish(),
				volumes: z.looseObject({}).nullish(),
				security_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				maintenances: z.array(z.json()).nullish(),
				state_detail: z.string().nullish(),
				arch: z.string().nullish(),
				placement_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				private_nics: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
				admin_password_encryption_ssh_key_id: z.string().nullish(),
				admin_password_encrypted_value: z.string().nullish(),
				filesystems: z.array(z.json()).nullish(),
				end_of_service: z.boolean().nullish(),
				dns: z.string().nullish(),
			})
			.nullish(),
	}),
	'servers.detachServerVolume': z.looseObject({
		server: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				allowed_actions: z.array(z.json()).nullish(),
				tags: z.array(z.json()).nullish(),
				commercial_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				dynamic_ip_required: z.boolean().nullish(),
				routed_ip_enabled: z.boolean().nullish(),
				enable_ipv6: z.boolean().nullish(),
				hostname: z.string().nullish(),
				image: z
					.looseObject({
						id: z.json().nullish(),
						name: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				protected: z.boolean().nullish(),
				private_ip: z.string().nullish(),
				public_ip: z
					.looseObject({
						id: z.json().nullish(),
						address: z.json().nullish(),
						state: z.json().nullish(),
					})
					.nullish(),
				public_ips: z.array(z.json()).nullish(),
				mac_address: z.string().nullish(),
				modification_date: z.string().nullish(),
				state: z.string().nullish(),
				location: z.looseObject({}).nullish(),
				ipv6: z.looseObject({ address: z.json().nullish() }).nullish(),
				boot_type: z.string().nullish(),
				volumes: z.looseObject({}).nullish(),
				security_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				maintenances: z.array(z.json()).nullish(),
				state_detail: z.string().nullish(),
				arch: z.string().nullish(),
				placement_group: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				private_nics: z.array(z.json()).nullish(),
				zone: z.string().nullish(),
				admin_password_encryption_ssh_key_id: z.string().nullish(),
				admin_password_encrypted_value: z.string().nullish(),
				filesystems: z.array(z.json()).nullish(),
				end_of_service: z.boolean().nullish(),
				dns: z.string().nullish(),
			})
			.nullish(),
	}),
	'servers.listPrivateNICs': z.looseObject({
		private_nics: z
			.array(
				z.looseObject({ id: z.json().nullish(), state: z.json().nullish() }),
			)
			.nullish(),
		total_count: numeric.nullish(),
	}),
	'servers.createPrivateNIC': z.looseObject({
		private_nic: z
			.looseObject({
				id: z.string().nullish(),
				server_id: z.string().nullish(),
				private_network_id: z.string().nullish(),
				mac_address: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				creation_date: z.string().nullish(),
				zone: z.string().nullish(),
				ipam_ip_ids: z.array(z.json()).nullish(),
			})
			.nullish(),
	}),
	'servers.getPrivateNIC': z.looseObject({
		private_nic: z
			.looseObject({
				id: z.string().nullish(),
				server_id: z.string().nullish(),
				private_network_id: z.string().nullish(),
				mac_address: z.string().nullish(),
				state: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				creation_date: z.string().nullish(),
				zone: z.string().nullish(),
				ipam_ip_ids: z.array(z.json()).nullish(),
			})
			.nullish(),
	}),
	'servers.updatePrivateNIC': z.looseObject({
		id: z.string(),
		server_id: z.string().nullish(),
		private_network_id: z.string().nullish(),
		mac_address: z.string().nullish(),
		state: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		creation_date: z.string().nullish(),
		zone: z.string().nullish(),
		ipam_ip_ids: z.array(z.string()).nullish(),
	}),
	'servers.deletePrivateNIC': z.null(),
	'snapshots.listSnapshots': z.looseObject({
		snapshots: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					state: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'snapshots.createSnapshot': z.looseObject({
		snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				volume_type: z.string().nullish(),
				size: numeric.nullish(),
				state: z.string().nullish(),
				base_volume: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				zone: z.string().nullish(),
				error_reason: z.string().nullish(),
			})
			.nullish(),
		task: z
			.looseObject({
				id: z.string().nullish(),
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
	'snapshots.getSnapshot': z.looseObject({
		snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				volume_type: z.string().nullish(),
				size: numeric.nullish(),
				state: z.string().nullish(),
				base_volume: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				zone: z.string().nullish(),
				error_reason: z.string().nullish(),
			})
			.nullish(),
	}),
	'snapshots.setSnapshot': z.looseObject({
		snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				volume_type: z.string().nullish(),
				size: numeric.nullish(),
				state: z.string().nullish(),
				base_volume: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				zone: z.string().nullish(),
				error_reason: z.string().nullish(),
			})
			.nullish(),
	}),
	'snapshots.updateSnapshot': z.looseObject({
		snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				volume_type: z.string().nullish(),
				size: numeric.nullish(),
				state: z.string().nullish(),
				base_volume: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				zone: z.string().nullish(),
				error_reason: z.string().nullish(),
			})
			.nullish(),
	}),
	'snapshots.deleteSnapshot': z.null(),
	'snapshots.exportSnapshot': z.looseObject({
		task: z
			.looseObject({
				id: z.string().nullish(),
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
	'volumes.listVolumes': z.looseObject({
		volumes: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					state: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'volumes.createVolume': z.looseObject({
		volume: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				export_uri: z.string().nullish(),
				size: numeric.nullish(),
				volume_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				server: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				state: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'volumes.setVolume': z.looseObject({
		volume: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				export_uri: z.string().nullish(),
				size: numeric.nullish(),
				volume_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				server: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				state: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'volumes.getVolume': z.looseObject({
		volume: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				export_uri: z.string().nullish(),
				size: numeric.nullish(),
				volume_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				server: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				state: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'volumes.updateVolume': z.looseObject({
		volume: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				export_uri: z.string().nullish(),
				size: numeric.nullish(),
				volume_type: z.string().nullish(),
				creation_date: z.string().nullish(),
				modification_date: z.string().nullish(),
				organization: z.string().nullish(),
				project: z.string().nullish(),
				tags: z.array(z.json()).nullish(),
				server: z
					.looseObject({ id: z.json().nullish(), name: z.json().nullish() })
					.nullish(),
				state: z.string().nullish(),
				zone: z.string().nullish(),
			})
			.nullish(),
	}),
	'volumes.deleteVolume': z.null(),
};
