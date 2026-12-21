// https://github.com/vultr/vultr-mcp/blob/main/openapi.json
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

export const vultrEndpointInputSchemas = {
	'vpcs.getVpc': z.strictObject({ 'vpc-id': pathId }),
	'vpcs.deleteVpc': z.strictObject({ 'vpc-id': pathId }),
	'vpcs.updateVpc': z.strictObject({
		'vpc-id': pathId,
		body: z.strictObject({ description: z.string() }),
	}),
	'vpcs.listVpcs': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'vpcs.createVpc': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			description: z.string().optional(),
			v4_subnet: z.string().optional(),
			v4_subnet_mask: z.number().int().optional(),
		}),
	}),
	'vpcs.listVpcAttachments': z.strictObject({
		'vpc-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'vpcs.listNatGateways': z.strictObject({ 'vpc-id': pathId }),
	'vpcs.createNatGateway': z.strictObject({
		'vpc-id': pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				tag: z.string().optional(),
			})
			.optional(),
	}),
	'vpcs.getNatGateway': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
	}),
	'vpcs.updateNatGateway': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				tag: z.string().optional(),
			})
			.optional(),
	}),
	'vpcs.deleteNatGateway': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
	}),
	'vpcs.listNatGatewayFirewallRules': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
	}),
	'vpcs.createNatGatewayFirewallRule': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		body: z
			.strictObject({
				protocol: z.string().optional(),
				port: z.string().optional(),
				subnet: z.string().optional(),
				subnet_size: z.string().optional(),
				notes: z.string().optional(),
			})
			.optional(),
	}),
	'vpcs.getNatGatewayFirewallRule': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'firewall-rule-id': pathId,
	}),
	'vpcs.updateNatGatewayFirewallRule': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'firewall-rule-id': pathId,
		body: z.strictObject({ notes: z.string().optional() }).optional(),
	}),
	'vpcs.deleteNatGatewayFirewallRule': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'firewall-rule-id': pathId,
	}),
	'vpcs.listNatGatewayPortForwardingRules': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
	}),
	'vpcs.createNatGatewayPortForwardingRule': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				protocol: z.string().optional(),
				external_port: z.number().int().optional(),
				internal_ip: z.string().optional(),
				internal_port: z.number().int().optional(),
				enabled: z.boolean().optional(),
				description: z.string().optional(),
			})
			.optional(),
	}),
	'vpcs.getNatGatewayPortForwardingRule': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'port-forwarding-rule-id': pathId,
	}),
	'vpcs.updateNatGatewayPortForwardingRule': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'port-forwarding-rule-id': pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				protocol: z.string().optional(),
				external_port: z.number().int().optional(),
				internal_ip: z.string().optional(),
				internal_port: z.number().int().optional(),
				enabled: z.boolean().optional(),
				description: z.string().optional(),
			})
			.optional(),
	}),
	'vpcs.deleteNatGatewayPortForwardingRule': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'port-forwarding-rule-id': pathId,
	}),
	'vpcs.listNatGatewayVirtualIps': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
	}),
	'vpcs.createNatGatewayVirtualIp': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		body: z
			.strictObject({
				ip: z.string().optional(),
				ip_type: z.string().optional(),
				port: z.number().int().optional(),
				routing_type: z.string().optional(),
				notes: z.string().optional(),
				label: z.string().optional(),
				health_check: z
					.strictObject({
						interval: z.number().int().optional(),
						timeout: z.number().int().optional(),
						fall: z.number().int().optional(),
						rise: z.number().int().optional(),
					})
					.optional(),
			})
			.optional(),
	}),
	'vpcs.getNatGatewayVirtualIp': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'virtual-ip-id': pathId,
	}),
	'vpcs.deleteNatGatewayVirtualIp': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'virtual-ip-id': pathId,
	}),
	'vpcs.createNatGatewayVipBackendIp': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'virtual-ip-id': pathId,
		body: z
			.strictObject({
				ip: z.string().optional(),
				ip_type: z.string().optional(),
				port: z.number().int().optional(),
				health_check_port: z.number().int().optional(),
				mac_address: z.string().optional(),
				notes: z.string().optional(),
			})
			.optional(),
	}),
	'vpcs.getNatGatewayVipBackendIp': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'virtual-ip-id': pathId,
		'backend-ip-id': pathId,
	}),
	'vpcs.deleteNatGatewayVipBackendIp': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'virtual-ip-id': pathId,
		'backend-ip-id': pathId,
	}),
	'vpcs.listNatGatewayDnsOverrides': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
	}),
	'vpcs.createNatGatewayDnsOverride': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		body: z
			.strictObject({
				domain: z.string().optional(),
				records: z
					.array(
						z.strictObject({
							type: z.string().optional(),
							data: z.string().optional(),
							notes: z.string().optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'vpcs.getNatGatewayDnsOverride': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'dns-override-id': pathId,
	}),
	'vpcs.deleteNatGatewayDnsOverride': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'dns-override-id': pathId,
	}),
	'vpcs.createNatGatewayDnsOverrideRecord': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'dns-override-id': pathId,
		body: z
			.strictObject({
				type: z.string().optional(),
				data: z.string().optional(),
				notes: z.string().optional(),
			})
			.optional(),
	}),
	'vpcs.getNatGatewayDnsOverrideRecord': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'dns-override-id': pathId,
		'record-id': pathId,
	}),
	'vpcs.deleteNatGatewayDnsOverrideRecord': z.strictObject({
		'vpc-id': pathId,
		'nat-gateway-id': pathId,
		'dns-override-id': pathId,
		'record-id': pathId,
	}),
	'sshKeys.getSshKey': z.strictObject({ 'ssh-key-id': pathId }),
	'sshKeys.updateSshKey': z.strictObject({
		'ssh-key-id': pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				ssh_key: z.string().optional(),
			})
			.optional(),
	}),
	'sshKeys.deleteSshKey': z.strictObject({ 'ssh-key-id': pathId }),
	'sshKeys.listSshKeys': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		'instance-id': z.string().optional(),
	}),
	'sshKeys.createSshKey': z.strictObject({
		body: z.strictObject({ name: z.string(), ssh_key: z.string() }),
	}),
	'snapshots.deleteSnapshot': z.strictObject({ 'snapshot-id': pathId }),
	'snapshots.getSnapshot': z.strictObject({ 'snapshot-id': pathId }),
	'snapshots.putSnapshotsSnapshotId': z.strictObject({
		'snapshot-id': pathId,
		body: z.strictObject({ description: z.string() }),
	}),
	'snapshots.listSnapshots': z.strictObject({
		description: z.string().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'snapshots.createSnapshot': z.strictObject({
		body: z.strictObject({
			instance_id: z.string(),
			description: z.string().optional(),
		}),
	}),
	'snapshots.createSnapshotCreateFromUrl': z.strictObject({
		body: z.strictObject({
			url: z.string(),
			description: z.string().optional(),
			uefi: z.boolean().optional(),
		}),
	}),
	'reservedIps.getReservedIp': z.strictObject({ 'reserved-ip': pathId }),
	'reservedIps.deleteReservedIp': z.strictObject({ 'reserved-ip': pathId }),
	'reservedIps.patchReservedIpsReservedIp': z.strictObject({
		'reserved-ip': pathId,
		body: z.strictObject({ label: z.string() }),
	}),
	'reservedIps.listReservedIps': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'reservedIps.createReservedIp': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			ip_type: z.string(),
			label: z.string().optional(),
		}),
	}),
	'reservedIps.attachReservedIp': z.strictObject({
		'reserved-ip': pathId,
		body: z.strictObject({ instance_id: z.string() }),
	}),
	'reservedIps.detachReservedIp': z.strictObject({ 'reserved-ip': pathId }),
	'reservedIps.convertReservedIp': z.strictObject({
		body: z.strictObject({
			ip_address: z.string(),
			label: z.string().optional(),
		}),
	}),
	'reservedIps.getReservedIpReverseDns': z.strictObject({
		'reserved-ip': pathId,
	}),
	'reservedIps.createReservedIpReverseDnsIpv4': z.strictObject({
		'reserved-ip': pathId,
		body: z.strictObject({ v4: z.string() }),
	}),
	'reservedIps.createReservedIpReverseDnsIpv6': z.strictObject({
		'reserved-ip': pathId,
		body: z
			.strictObject({
				v6: z
					.array(
						z.strictObject({
							ip: z.string().optional(),
							domain: z.string().optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'reservedIps.deleteReservedIpv6ReverseDns': z.strictObject({
		'reserved-ip': pathId,
		ipv6: pathId,
	}),
	'os.listOs': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'applications.listApplications': z.strictObject({
		type: z.string().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'applications.listAppVariables': z.strictObject({ 'image-id': pathId }),
	'account.get': z.strictObject({}),
	'account.getAccountBgp': z.strictObject({}),
	'account.createAccountBgpSetup': z.strictObject({
		body: z.strictObject({
			prefixes: z.array(z.string()),
			asn: z.number().int().optional(),
			password: z.string().optional(),
			letter_of_authorization: z.string().optional(),
			requested_routes: z.string(),
			usecase: z.string(),
		}),
	}),
	'account.bgpPrefixList': z.strictObject({}),
	'account.createAccountBgpPrefixes': z.strictObject({
		body: z.strictObject({ prefixes: z.array(z.string()) }),
	}),
	'account.getAccountBandwidth': z.strictObject({}),
	'account.listCustomSubscriptions': z.strictObject({
		label: z.string().optional(),
		region: z.string().optional(),
	}),
	'account.getCustomSubscription': z.strictObject({ 'custom-id': pathId }),
	'backups.listBackups': z.strictObject({
		instance_id: z.string().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'blocks.listBlocks': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		'instance-id': z.string().optional(),
	}),
	'blocks.createBlock': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			size_gb: z.number().int(),
			label: z.string().optional(),
			block_type: z.string().optional(),
			snapshot_id: z.string().optional(),
			bootable: z.boolean().optional(),
			boot_plan: z.string().optional(),
		}),
	}),
	'blocks.getBlock': z.strictObject({ 'block-id': pathId }),
	'blocks.updateBlock': z.strictObject({
		'block-id': pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				size_gb: z.number().int().optional(),
			})
			.optional(),
	}),
	'blocks.deleteBlock': z.strictObject({ 'block-id': pathId }),
	'blocks.attachBlock': z.strictObject({
		'block-id': pathId,
		body: z.strictObject({
			instance_id: z.string(),
			live: z.boolean().optional(),
		}),
	}),
	'blocks.detachBlock': z.strictObject({
		'block-id': pathId,
		body: z.strictObject({ live: z.boolean().optional() }).optional(),
	}),
	'blocks.listBlockSnapshots': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'blocks.createBlockSnapshot': z.strictObject({
		body: z.strictObject({ block_id: z.string(), description: z.string() }),
	}),
	'blocks.getBlockSnapshot': z.strictObject({ 'snapshot-id': pathId }),
	'blocks.updateBlockSnapshot': z.strictObject({
		'snapshot-id': pathId,
		body: z.strictObject({ description: z.string().optional() }).optional(),
	}),
	'blocks.deleteBlockSnapshot': z.strictObject({ 'snapshot-id': pathId }),
	'firewalls.listFirewallGroups': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'firewalls.createFirewallGroup': z.strictObject({
		body: z.strictObject({ description: z.string().optional() }).optional(),
	}),
	'firewalls.getFirewallGroup': z.strictObject({ 'firewall-group-id': pathId }),
	'firewalls.updateFirewallGroup': z.strictObject({
		'firewall-group-id': pathId,
		body: z.strictObject({ description: z.string() }),
	}),
	'firewalls.deleteFirewallGroup': z.strictObject({
		'firewall-group-id': pathId,
	}),
	'firewalls.listFirewallGroupRules': z.strictObject({
		'firewall-group-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'firewalls.postFirewallsFirewallGroupIdRules': z.strictObject({
		'firewall-group-id': pathId,
		body: z.strictObject({
			ip_type: z.string(),
			protocol: z.string(),
			subnet: z.string(),
			subnet_size: z.number().int(),
			port: z.string().optional(),
			source: z.string().optional(),
			notes: z.string().optional(),
		}),
	}),
	'firewalls.deleteFirewallGroupRule': z.strictObject({
		'firewall-group-id': pathId,
		'firewall-rule-id': pathId,
	}),
	'firewalls.getFirewallGroupRule': z.strictObject({
		'firewall-group-id': pathId,
		'firewall-rule-id': pathId,
	}),
	'iso.listIsos': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'iso.createIso': z.strictObject({
		body: z.strictObject({
			url: z.string(),
			description: z.string().optional(),
		}),
	}),
	'iso.isoGet': z.strictObject({ 'iso-id': pathId }),
	'iso.isoEdit': z.strictObject({
		'iso-id': pathId,
		body: z.strictObject({ description: z.string() }),
	}),
	'iso.deleteIso': z.strictObject({ 'iso-id': pathId }),
	'isoPublic.listPublicIsos': z.strictObject({
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'blocks.getBlockStorageCloneStatus': z.strictObject({ 'clone-id': pathId }),
	'domains.listDnsDomains': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'domains.createDnsDomain': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			ip: z.string().optional(),
			dns_sec: z.string().optional(),
		}),
	}),
	'domains.getDnsDomain': z.strictObject({ 'dns-domain': pathId }),
	'domains.deleteDnsDomain': z.strictObject({ 'dns-domain': pathId }),
	'domains.updateDnsDomain': z.strictObject({
		'dns-domain': pathId,
		body: z.strictObject({ dns_sec: z.string() }),
	}),
	'domains.getDnsDomainSoa': z.strictObject({ 'dns-domain': pathId }),
	'domains.updateDnsDomainSoa': z.strictObject({
		'dns-domain': pathId,
		body: z
			.strictObject({
				nsprimary: z.string().optional(),
				email: z.string().optional(),
			})
			.optional(),
	}),
	'domains.getDnsDomainDnssec': z.strictObject({ 'dns-domain': pathId }),
	'domains.createDnsDomainRecord': z.strictObject({
		'dns-domain': pathId,
		body: z.strictObject({
			name: z.string(),
			type: z.string(),
			data: z.string(),
			ttl: z.number().int().optional(),
			priority: z.number().int().optional(),
		}),
	}),
	'domains.listDnsDomainRecords': z.strictObject({
		'dns-domain': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		name: z.string().optional(),
		type: z.string().optional(),
	}),
	'domains.getDnsDomainRecord': z.strictObject({
		'dns-domain': pathId,
		'record-id': pathId,
	}),
	'domains.updateDnsDomainRecord': z.strictObject({
		'dns-domain': pathId,
		'record-id': pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				data: z.string().optional(),
				ttl: z.number().int().optional(),
				priority: z.number().int().optional(),
			})
			.optional(),
	}),
	'domains.deleteDnsDomainRecord': z.strictObject({
		'dns-domain': pathId,
		'record-id': pathId,
	}),
	'regions.listRegions': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'regions.listAvailablePlansRegion': z.strictObject({
		'region-id': pathId,
		type: z.string().optional(),
	}),
	'loadBalancers.listLoadBalancers': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'loadBalancers.createLoadBalancer': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			balancing_algorithm: z.string().optional(),
			ssl_redirect: z.boolean().optional(),
			http2: z.boolean().optional(),
			http3: z.boolean().optional(),
			nodes: z.number().int().optional(),
			proxy_protocol: z.boolean().optional(),
			timeout: z.number().int().optional(),
			health_check: z
				.strictObject({
					protocol: z.string().optional(),
					port: z.number().int().optional(),
					path: z.string().optional(),
					check_interval: z.number().int().optional(),
					response_timeout: z.number().int().optional(),
					unhealthy_threshold: z.number().int().optional(),
					healthy_threshold: z.number().int().optional(),
				})
				.optional(),
			forwarding_rules: z
				.array(
					z.strictObject({
						frontend_protocol: z.string(),
						frontend_port: z.number().int(),
						backend_protocol: z.string(),
						backend_port: z.number().int(),
					}),
				)
				.optional(),
			sticky_session: z
				.strictObject({ cookie_name: z.string().optional() })
				.optional(),
			ssl: z
				.strictObject({
					private_key: z.string().optional(),
					certificate: z.string().optional(),
					chain: z.string().optional(),
					private_key_b64: z.string().optional(),
					certificate_b64: z.string().optional(),
					chain_b64: z.string().optional(),
				})
				.optional(),
			label: z.string().optional(),
			instances: z.array(z.string()).optional(),
			firewall_rules: z
				.array(
					z.strictObject({
						port: z.number().int().optional(),
						source: z.string().optional(),
						ip_type: z.string().optional(),
					}),
				)
				.optional(),
			private_network: z.string().optional(),
			vpc: z.string().optional(),
			auto_ssl: z
				.strictObject({
					domain_zone: z.string().optional(),
					domain_sub: z.string().optional(),
				})
				.optional(),
			global_regions: z
				.array(
					z.strictObject({
						region_id: z.string(),
						vpc_id: z.string().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'loadBalancers.getLoadBalancer': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.updateLoadBalancer': z.strictObject({
		'load-balancer-id': pathId,
		body: z
			.strictObject({
				ssl: z
					.strictObject({
						private_key: z.string().optional(),
						certificate: z.string().optional(),
						chain: z.string().optional(),
						private_key_b64: z.string().optional(),
						certificate_b64: z.string().optional(),
						chain_b64: z.string().optional(),
					})
					.optional(),
				sticky_session: z
					.strictObject({ cookie_name: z.string().optional() })
					.optional(),
				forwarding_rules: z
					.array(
						z.strictObject({
							frontend_protocol: z.string(),
							frontend_port: z.number().int(),
							backend_protocol: z.string(),
							backend_port: z.number().int(),
						}),
					)
					.optional(),
				health_check: z
					.strictObject({
						protocol: z.string().optional(),
						port: z.number().int().optional(),
						path: z.string().optional(),
						check_interval: z.number().int().optional(),
						response_timeout: z.number().int().optional(),
						unhealthy_threshold: z.number().int().optional(),
						healthy_threshold: z.number().int().optional(),
					})
					.optional(),
				proxy_protocol: z.boolean().optional(),
				timeout: z.number().int().optional(),
				ssl_redirect: z.boolean().optional(),
				http2: z.boolean().optional(),
				http3: z.boolean().optional(),
				nodes: z.number().int().optional(),
				balancing_algorithm: z.string().optional(),
				instances: z.array(z.string()).optional(),
				label: z.string().optional(),
				private_network: z.string().optional(),
				vpc: z.string().optional(),
				firewall_rules: z
					.array(
						z.strictObject({
							port: z.number().int().optional(),
							source: z.string().optional(),
							ip_type: z.string().optional(),
						}),
					)
					.optional(),
				auto_ssl: z
					.strictObject({
						domain_zone: z.string().optional(),
						domain_sub: z.string().optional(),
					})
					.optional(),
				global_regions: z
					.array(
						z.strictObject({
							region_id: z.string(),
							vpc_id: z.string().optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'loadBalancers.deleteLoadBalancer': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.deleteLoadBalancerSsl': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.deleteLoadBalancerAutoSsl': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.listLoadBalancerForwardingRules': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.createLoadBalancerForwardingRules': z.strictObject({
		'load-balancer-id': pathId,
		body: z.strictObject({
			frontend_protocol: z.string(),
			frontend_port: z.number().int(),
			backend_protocol: z.string(),
			backend_port: z.number().int(),
		}),
	}),
	'loadBalancers.getLoadBalancerForwardingRule': z.strictObject({
		'load-balancer-id': pathId,
		'forwarding-rule-id': pathId,
	}),
	'loadBalancers.deleteLoadBalancerForwardingRule': z.strictObject({
		'load-balancer-id': pathId,
		'forwarding-rule-id': pathId,
	}),
	'loadBalancers.getLoadBalancerReverseDns': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.createLoadBalancerReverseDnsIpv4': z.strictObject({
		'load-balancer-id': pathId,
		body: z.strictObject({ v4: z.string() }),
	}),
	'loadBalancers.createLoadBalancerReverseDnsIpv6': z.strictObject({
		'load-balancer-id': pathId,
		body: z.strictObject({
			v6: z.array(z.strictObject({ domain: z.string(), ip: z.string() })),
		}),
	}),
	'loadBalancers.deleteLoadBalancerReverseDns': z.strictObject({
		'load-balancer-id': pathId,
		ipv6: pathId,
	}),
	'loadBalancers.listLoadBalancerGlobalRegions': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.createLoadBalancerGlobalRegion': z.strictObject({
		'load-balancer-id': pathId,
		body: z.strictObject({
			region_id: z.string(),
			vpc_id: z.string().optional(),
		}),
	}),
	'loadBalancers.deleteLoadBalancerGlobalRegion': z.strictObject({
		'load-balancer-id': pathId,
		'region-code': pathId,
	}),
	'plans.listPlans': z.strictObject({
		type: z.string().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		os: z.string().optional(),
	}),
	'plansMetal.listMetalPlans': z.strictObject({
		per_page: z.string().optional(),
		cursor: z.string().optional(),
	}),
	'bareMetals.listBaremetals': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		label: z.string().optional(),
		main_ip: z.string().optional(),
		region: z.string().optional(),
	}),
	'bareMetals.createBaremetal': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			plan: z.string().optional(),
			template_id: z.string().optional(),
			script_id: z.string().optional(),
			enable_ipv6: z.boolean().optional(),
			sshkey_id: z.array(z.string()).optional(),
			user_data: z.string().optional(),
			label: z.string().optional(),
			activation_email: z.boolean().optional(),
			hostname: z.string().optional(),
			tag: z.string().optional(),
			reserved_ipv4: z.string().optional(),
			os_id: z.number().int().optional(),
			snapshot_id: z.string().optional(),
			app_id: z.number().int().optional(),
			image_id: z.string().optional(),
			ipxe_chain_url: z.string().optional(),
			persistent_pxe: z.boolean().optional(),
			attach_vpc: z.array(z.string()).optional(),
			enable_vpc: z.boolean().optional(),
			user_scheme: z.string().optional(),
			mdisk_mode: z.string().optional(),
			app_variables: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'bareMetals.getBaremetal': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.updateBaremetal': z.strictObject({
		'baremetal-id': pathId,
		body: z
			.strictObject({
				user_data: z.string().optional(),
				label: z.string().optional(),
				tag: z.string().optional(),
				os_id: z.number().int().optional(),
				app_id: z.number().int().optional(),
				image_id: z.string().optional(),
				enable_ipv6: z.boolean().optional(),
				user_scheme: z.string().optional(),
				mdisk_mode: z.string().optional(),
				ipxe_chain_url: z.string().optional(),
			})
			.optional(),
	}),
	'bareMetals.deleteBaremetal': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.getIpv4Baremetal': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.getIpv6Baremetal': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.createBaremetalReverseIpv4': z.strictObject({
		'baremetal-id': pathId,
		body: z.strictObject({ ip: z.string(), reverse: z.string() }),
	}),
	'bareMetals.createBaremetalReverseIpv6': z.strictObject({
		'baremetal-id': pathId,
		body: z.strictObject({ ip: z.string(), reverse: z.string() }),
	}),
	'bareMetals.postBaremetalInstanceIdIpv4ReverseDefault': z.strictObject({
		'baremetal-id': pathId,
		body: z.strictObject({ ip: z.string() }),
	}),
	'bareMetals.listBaremetalReverseIpv6': z.strictObject({
		'baremetal-id': pathId,
	}),
	'bareMetals.deleteBaremetalReverseIpv6': z.strictObject({
		'baremetal-id': pathId,
		ipv6: pathId,
	}),
	'bareMetals.startBaremetal': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.rebootBaremetal': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.reinstallBaremetal': z.strictObject({
		'baremetal-id': pathId,
		body: z.strictObject({ hostname: z.string().optional() }).optional(),
	}),
	'bareMetals.haltBaremetal': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.getBandwidthBaremetal': z.strictObject({
		'baremetal-id': pathId,
	}),
	'bareMetals.haltBaremetals': z.strictObject({
		body: z
			.strictObject({ baremetal_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'bareMetals.rebootBareMetals': z.strictObject({
		body: z
			.strictObject({ baremetal_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'bareMetals.startBareMetals': z.strictObject({
		body: z
			.strictObject({ baremetal_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'instances.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		tag: z.string().optional(),
		label: z.string().optional(),
		main_ip: z.string().optional(),
		region: z.string().optional(),
		firewall_group_id: z.string().optional(),
		hostname: z.string().optional(),
		show_pending_charges: z.boolean().optional(),
	}),
	'instances.create': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			plan: z.string(),
			os_id: z.number().int().optional(),
			ipxe_chain_url: z.string().optional(),
			iso_id: z.string().optional(),
			script_id: z.string().optional(),
			snapshot_id: z.string().optional(),
			enable_ipv6: z.boolean().optional(),
			disable_public_ipv4: z.boolean().optional(),
			attach_private_network: z.array(z.string()).optional(),
			attach_vpc: z.array(z.string()).optional(),
			label: z.string().optional(),
			sshkey_id: z.array(z.string()).optional(),
			backups: z.string().optional(),
			block_devices: z.array(z.record(z.string(), z.json())).optional(),
			app_id: z.number().int().optional(),
			image_id: z.string().optional(),
			user_data: z.string().optional(),
			ddos_protection: z.boolean().optional(),
			activation_email: z.boolean().optional(),
			hostname: z.string().optional(),
			tag: z.string().optional(),
			firewall_group_id: z.string().optional(),
			reserved_ipv4: z.string().optional(),
			enable_private_network: z.boolean().optional(),
			enable_vpc: z.boolean().optional(),
			vpc_only: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			user_scheme: z.string().optional(),
			app_variables: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'instances.getInstance': z.strictObject({ 'instance-id': pathId }),
	'instances.updateInstance': z.strictObject({
		'instance-id': pathId,
		body: z
			.strictObject({
				app_id: z.number().int().optional(),
				image_id: z.string().optional(),
				script_id: z.string().optional(),
				backups: z.string().optional(),
				firewall_group_id: z.string().optional(),
				enable_ipv6: z.boolean().optional(),
				os_id: z.string().optional(),
				user_data: z.string().optional(),
				label: z.string().optional(),
				tag: z.string().optional(),
				plan: z.string().optional(),
				ddos_protection: z.boolean().optional(),
				attach_private_network: z.array(z.string()).optional(),
				attach_vpc: z.array(z.string()).optional(),
				detach_private_network: z.array(z.string()).optional(),
				detach_vpc: z.array(z.string()).optional(),
				enable_private_network: z.boolean().optional(),
				enable_vpc: z.boolean().optional(),
				enable_memorybacking: z.enum(['none', 'shared']).optional(),
				tags: z.array(z.string()).optional(),
				user_scheme: z.string().optional(),
			})
			.optional(),
	}),
	'instances.deleteInstance': z.strictObject({ 'instance-id': pathId }),
	'instances.haltInstances': z.strictObject({
		body: z
			.strictObject({ instance_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'instances.rebootInstances': z.strictObject({
		body: z
			.strictObject({ instance_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'instances.startInstances': z.strictObject({
		body: z
			.strictObject({ instance_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'instances.startInstance': z.strictObject({ 'instance-id': pathId }),
	'instances.rebootInstance': z.strictObject({ 'instance-id': pathId }),
	'instances.reinstallInstance': z.strictObject({
		'instance-id': pathId,
		body: z
			.strictObject({
				hostname: z.string().optional(),
				ssh_keys: z.array(z.string()).optional(),
			})
			.optional(),
	}),
	'instances.getInstanceBandwidth': z.strictObject({
		'instance-id': pathId,
		date_range: z.number().int().optional(),
	}),
	'instances.getInstanceNeighbors': z.strictObject({ 'instance-id': pathId }),
	'instances.listInstanceVpcs': z.strictObject({
		'instance-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'instances.getInstanceIsoStatus': z.strictObject({ 'instance-id': pathId }),
	'instances.attachInstanceIso': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ iso_id: z.string().optional() }).optional(),
	}),
	'instances.detachInstanceIso': z.strictObject({ 'instance-id': pathId }),
	'instances.attachInstanceVpc': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ vpc_id: z.string().optional() }).optional(),
	}),
	'instances.detachInstanceVpc': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ vpc_id: z.string().optional() }).optional(),
	}),
	'instances.getInstanceBackupSchedule': z.strictObject({
		'instance-id': pathId,
	}),
	'instances.restoreInstance': z.strictObject({
		'instance-id': pathId,
		body: z
			.strictObject({
				backup_id: z.string().optional(),
				snapshot_id: z.string().optional(),
			})
			.optional(),
	}),
	'instances.getInstanceIpv4': z.strictObject({
		'instance-id': pathId,
		public_network: z.boolean().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'instances.createInstanceIpv4': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ reboot: z.boolean().optional() }).optional(),
	}),
	'instances.getInstanceIpv6': z.strictObject({ 'instance-id': pathId }),
	'instances.createInstanceReverseIpv6': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ ip: z.string(), reverse: z.string() }),
	}),
	'instances.listInstanceIpv6Reverse': z.strictObject({
		'instance-id': pathId,
	}),
	'instances.createInstanceReverseIpv4': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ ip: z.string(), reverse: z.string() }),
	}),
	'backups.getBackup': z.strictObject({ 'backup-id': pathId }),
	'instances.haltInstance': z.strictObject({ 'instance-id': pathId }),
	'instances.postInstancesInstanceIdIpv4ReverseDefault': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ ip: z.string() }),
	}),
	'instances.deleteInstanceIpv4': z.strictObject({
		'instance-id': pathId,
		ipv4: pathId,
	}),
	'instances.deleteInstanceReverseIpv6': z.strictObject({
		'instance-id': pathId,
		ipv6: pathId,
	}),
	'instances.getInstanceUpgrades': z.strictObject({
		'instance-id': pathId,
		type: z.string().optional(),
	}),
	'instances.getInstanceJob': z.strictObject({ 'job-id': pathId }),
	'bareMetals.getBareMetalsUpgrades': z.strictObject({
		'baremetal-id': pathId,
		type: z.string().optional(),
	}),
	'bareMetals.attachBaremetalsVpcs': z.strictObject({
		'baremetal-id': pathId,
		body: z.strictObject({ vpc_id: z.string().optional() }).optional(),
	}),
	'bareMetals.detachBaremetalVpcs': z.strictObject({
		'baremetal-id': pathId,
		body: z.strictObject({ vpc_id: z.string().optional() }).optional(),
	}),
	'bareMetals.listBaremetalVpcs': z.strictObject({ 'baremetal-id': pathId }),
	'loadBalancers.listLoadbalancerFirewallRules': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.createLoadbalancerFirewallRules': z.strictObject({
		'load-balancer-id': pathId,
		body: z.strictObject({
			firewall_rules: z.array(
				z.strictObject({
					port: z.number().int().optional(),
					source: z.string().optional(),
					ip_type: z.string().optional(),
				}),
			),
		}),
	}),
	'loadBalancers.getLoadbalancerFirewallRule': z.strictObject({
		'load-balancer-id': pathId,
		'firewall-rule-id': pathId,
	}),
	'loadBalancers.deleteLoadbalancerFirewallRule': z.strictObject({
		'load-balancer-id': pathId,
		'firewall-rule-id': pathId,
	}),
	'billing.listBillingHistory': z.strictObject({
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'billing.listInvoices': z.strictObject({
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'billing.getInvoice': z.strictObject({ 'invoice-id': pathId }),
	'billing.getInvoiceItems': z.strictObject({ 'invoice-id': pathId }),
	'billing.pendingCharges': z.strictObject({}),
	'instances.listInstanceTemplates': z.strictObject({
		include_all: z.boolean().optional(),
	}),
	'instances.createInstanceTemplate': z.strictObject({
		body: z.strictObject({
			plan: z.string(),
			label: z.string().optional(),
			iso_id: z.string().optional(),
			marketplace_app_id: z.number().int().optional(),
			marketplace_image_id: z.number().int().optional(),
			os_id: z.number().int().optional(),
			snapshot_id: z.string().optional(),
			ssh_key_ids: z.array(z.string()).optional(),
			sshkey_ids: z.array(z.string()).optional(),
			template: z.record(z.string(), z.json()).optional(),
			user_data: z.string().optional(),
		}),
	}),
	'instances.createInstanceTemplateFromInstance': z.strictObject({
		'instance-id': pathId,
	}),
	'instances.getInstanceTemplate': z.strictObject({
		'instancetemplate-id': pathId,
	}),
	'instances.updateInstanceTemplate': z.strictObject({
		'instancetemplate-id': pathId,
		body: z
			.strictObject({
				plan: z.string().optional(),
				label: z.string().optional(),
				iso_id: z.string().optional(),
				marketplace_app_id: z.number().int().optional(),
				marketplace_image_id: z.number().int().optional(),
				os_id: z.number().int().optional(),
				snapshot_id: z.string().optional(),
				ssh_key_ids: z.array(z.string()).optional(),
				sshkey_ids: z.array(z.string()).optional(),
				template: z.record(z.string(), z.json()).optional(),
				user_data: z.string().optional(),
			})
			.optional(),
	}),
	'instances.deleteInstanceTemplate': z.strictObject({
		'instancetemplate-id': pathId,
	}),
	'instances.promoteInstanceTemplate': z.strictObject({
		'instancetemplate-id': pathId,
	}),
};
export const vultrEndpointOutputSchemas = {
	'vpcs.getVpc': z.looseObject({
		vpc: z.looseObject({
			id: z.string().nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			description: z.string().nullish(),
			v4_subnet: z.string().nullish(),
			v4_subnet_mask: numeric.nullish(),
			internet: z.looseObject({}).nullish(),
		}),
	}),
	'vpcs.deleteVpc': z.null(),
	'vpcs.updateVpc': z.null(),
	'vpcs.listVpcs': z.looseObject({
		vpcs: z.array(
			z.looseObject({ id: z.json().nullish(), region: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'vpcs.createVpc': z.looseObject({
		vpc: z.looseObject({
			id: z.string().nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			description: z.string().nullish(),
			v4_subnet: z.string().nullish(),
			v4_subnet_mask: numeric.nullish(),
			internet: z.looseObject({}).nullish(),
		}),
	}),
	'vpcs.listVpcAttachments': z.looseObject({
		attachments: z.array(
			z.looseObject({
				id: z.json().nullish(),
				type: z.json().nullish(),
				ip: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'vpcs.listNatGateways': z.looseObject({
		nat_gateways: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'vpcs.createNatGateway': z.looseObject({
		nat_gateway: z.looseObject({
			id: z.string().nullish(),
			vpc_id: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			public_ips: z.array(z.json()).nullish(),
			public_ips_v6: z.array(z.json()).nullish(),
			private_ips: z.array(z.json()).nullish(),
			billing: z.looseObject({}).nullish(),
		}),
	}),
	'vpcs.getNatGateway': z.looseObject({
		nat_gateway: z.looseObject({
			id: z.string().nullish(),
			vpc_id: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			public_ips: z.array(z.json()).nullish(),
			public_ips_v6: z.array(z.json()).nullish(),
			private_ips: z.array(z.json()).nullish(),
			billing: z.looseObject({}).nullish(),
		}),
	}),
	'vpcs.updateNatGateway': z.looseObject({
		nat_gateway: z.looseObject({
			id: z.string().nullish(),
			vpc_id: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			public_ips: z.array(z.json()).nullish(),
			public_ips_v6: z.array(z.json()).nullish(),
			private_ips: z.array(z.json()).nullish(),
			billing: z.looseObject({}).nullish(),
		}),
	}),
	'vpcs.deleteNatGateway': z.null(),
	'vpcs.listNatGatewayFirewallRules': z.looseObject({
		firewall_rules: z.array(z.looseObject({ id: z.json().nullish() })),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'vpcs.createNatGatewayFirewallRule': z.looseObject({
		firewall_rule: z.looseObject({
			id: z.string().nullish(),
			action: z.string().nullish(),
			protocol: z.string().nullish(),
			port: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.getNatGatewayFirewallRule': z.looseObject({
		firewall_rule: z.looseObject({
			id: z.string().nullish(),
			action: z.string().nullish(),
			protocol: z.string().nullish(),
			port: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.updateNatGatewayFirewallRule': z.looseObject({
		firewall_rule: z.looseObject({
			id: z.string().nullish(),
			action: z.string().nullish(),
			protocol: z.string().nullish(),
			port: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayFirewallRule': z.null(),
	'vpcs.listNatGatewayPortForwardingRules': z.looseObject({
		port_forwarding_rules: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				created_at: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'vpcs.createNatGatewayPortForwardingRule': z.looseObject({
		port_forwarding_rule: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			protocol: z.string().nullish(),
			external_port: numeric.nullish(),
			internal_ip: z.string().nullish(),
			internal_port: numeric.nullish(),
			enabled: z.boolean().nullish(),
			description: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'vpcs.getNatGatewayPortForwardingRule': z.looseObject({
		port_forwarding_rule: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			protocol: z.string().nullish(),
			external_port: numeric.nullish(),
			internal_ip: z.string().nullish(),
			internal_port: numeric.nullish(),
			enabled: z.boolean().nullish(),
			description: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'vpcs.updateNatGatewayPortForwardingRule': z.looseObject({
		port_forwarding_rule: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			protocol: z.string().nullish(),
			external_port: numeric.nullish(),
			internal_ip: z.string().nullish(),
			internal_port: numeric.nullish(),
			enabled: z.boolean().nullish(),
			description: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayPortForwardingRule': z.null(),
	'vpcs.listNatGatewayVirtualIps': z.looseObject({
		virtual_ips: z.array(
			z.looseObject({ id: z.json().nullish(), ip: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'vpcs.createNatGatewayVirtualIp': z.looseObject({
		virtual_ip: z.looseObject({
			id: z.string().nullish(),
			ip: z.string().nullish(),
			ip_type: z.string().nullish(),
			port: numeric.nullish(),
			routing_type: z.string().nullish(),
			notes: z.string().nullish(),
			label: z.string().nullish(),
			health_check: z.looseObject({}).nullish(),
			backend_ips: z.array(z.json()).nullish(),
		}),
	}),
	'vpcs.getNatGatewayVirtualIp': z.looseObject({
		virtual_ip: z.looseObject({
			id: z.string().nullish(),
			ip: z.string().nullish(),
			ip_type: z.string().nullish(),
			port: numeric.nullish(),
			routing_type: z.string().nullish(),
			notes: z.string().nullish(),
			label: z.string().nullish(),
			health_check: z.looseObject({}).nullish(),
			backend_ips: z.array(z.json()).nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayVirtualIp': z.null(),
	'vpcs.createNatGatewayVipBackendIp': z.looseObject({
		backend_ip: z.looseObject({
			id: z.string().nullish(),
			ip: z.string().nullish(),
			ip_type: z.string().nullish(),
			port: numeric.nullish(),
			health_check_port: numeric.nullish(),
			mac_address: z.string().nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.getNatGatewayVipBackendIp': z.looseObject({
		backend_ip: z.looseObject({
			id: z.string().nullish(),
			ip: z.string().nullish(),
			ip_type: z.string().nullish(),
			port: numeric.nullish(),
			health_check_port: numeric.nullish(),
			mac_address: z.string().nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayVipBackendIp': z.null(),
	'vpcs.listNatGatewayDnsOverrides': z.looseObject({
		dns_overrides: z.array(z.looseObject({ id: z.json().nullish() })),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'vpcs.createNatGatewayDnsOverride': z.looseObject({
		dns_override: z.looseObject({
			id: z.string().nullish(),
			domain: z.string().nullish(),
			records: z.array(z.json()).nullish(),
		}),
	}),
	'vpcs.getNatGatewayDnsOverride': z.looseObject({
		dns_override: z.looseObject({
			id: z.string().nullish(),
			domain: z.string().nullish(),
			records: z.array(z.json()).nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayDnsOverride': z.null(),
	'vpcs.createNatGatewayDnsOverrideRecord': z.looseObject({
		dns_override_record: z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			data: z.string().nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.getNatGatewayDnsOverrideRecord': z.looseObject({
		dns_override_record: z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			data: z.string().nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayDnsOverrideRecord': z.null(),
	'sshKeys.getSshKey': z.looseObject({
		ssh_key: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			name: z.string().nullish(),
			ssh_key: z.string().nullish(),
		}),
	}),
	'sshKeys.updateSshKey': z.null(),
	'sshKeys.deleteSshKey': z.null(),
	'sshKeys.listSshKeys': z.looseObject({
		ssh_keys: z.array(
			z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'sshKeys.createSshKey': z.looseObject({
		ssh_key: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			name: z.string().nullish(),
			ssh_key: z.string().nullish(),
		}),
	}),
	'snapshots.deleteSnapshot': z.null(),
	'snapshots.getSnapshot': z.looseObject({
		snapshot: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			date_expires: z.string().nullish(),
			description: z.string().nullish(),
			size: numeric.nullish(),
			status: z.string().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'snapshots.putSnapshotsSnapshotId': z.null(),
	'snapshots.listSnapshots': z.looseObject({
		snapshots: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'snapshots.createSnapshot': z.looseObject({
		snapshot: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			date_expires: z.string().nullish(),
			description: z.string().nullish(),
			size: numeric.nullish(),
			status: z.string().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'snapshots.createSnapshotCreateFromUrl': z.looseObject({
		snapshot: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			date_expires: z.string().nullish(),
			description: z.string().nullish(),
			size: numeric.nullish(),
			status: z.string().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'reservedIps.getReservedIp': z.looseObject({
		reserved_ip: z.looseObject({
			id: z.string().nullish(),
			region: z.string().nullish(),
			ip_type: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			label: z.string().nullish(),
			instance_id: z.string().nullish(),
		}),
	}),
	'reservedIps.deleteReservedIp': z.null(),
	'reservedIps.patchReservedIpsReservedIp': z.looseObject({
		reserved_ip: z.looseObject({
			id: z.string().nullish(),
			region: z.string().nullish(),
			ip_type: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			label: z.string().nullish(),
			instance_id: z.string().nullish(),
		}),
	}),
	'reservedIps.listReservedIps': z.looseObject({
		reserved_ips: z.array(
			z.looseObject({ id: z.json().nullish(), region: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'reservedIps.createReservedIp': z.looseObject({
		reserved_ip: z.looseObject({
			id: z.string().nullish(),
			region: z.string().nullish(),
			ip_type: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			label: z.string().nullish(),
			instance_id: z.string().nullish(),
		}),
	}),
	'reservedIps.attachReservedIp': z.null(),
	'reservedIps.detachReservedIp': z.null(),
	'reservedIps.convertReservedIp': z.looseObject({
		reserved_ip: z.looseObject({
			id: z.string().nullish(),
			region: z.string().nullish(),
			ip_type: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			label: z.string().nullish(),
			instance_id: z.string().nullish(),
		}),
	}),
	'reservedIps.getReservedIpReverseDns': z.union([
		z.looseObject({ ipv4: z.string().nullish() }),
		z.looseObject({ ipv6: z.array(z.json()).nullish() }),
	]),
	'reservedIps.createReservedIpReverseDnsIpv4': z.null(),
	'reservedIps.createReservedIpReverseDnsIpv6': z.null(),
	'reservedIps.deleteReservedIpv6ReverseDns': z.null(),
	'os.listOs': z.looseObject({
		os: z.array(
			z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'applications.listApplications': z.looseObject({
		applications: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				type: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'applications.listAppVariables': z.looseObject({
		variables: z.array(z.looseObject({ name: z.json().nullish() })),
	}),
	'account.get': z.looseObject({
		account: z.looseObject({
			name: z.string().nullish(),
			email: z.string().nullish(),
			acls: z.array(z.json()).nullish(),
			balance: numeric.nullish(),
			pending_charges: numeric.nullish(),
			last_payment_date: z.string().nullish(),
			last_payment_amount: numeric.nullish(),
		}),
	}),
	'account.getAccountBgp': z.looseObject({
		asn: numeric,
		enabled: z.boolean().nullish(),
	}),
	'account.createAccountBgpSetup': z.looseObject({
		ticket_reference: z.string(),
	}),
	'account.bgpPrefixList': z.looseObject({
		prefixes: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'account.createAccountBgpPrefixes': z.looseObject({
		ticket_reference: z.string(),
	}),
	'account.getAccountBandwidth': z.looseObject({
		bandwidth: z.looseObject({
			previous_month: z.looseObject({}).nullish(),
			current_month_to_date: z.looseObject({}).nullish(),
			current_month_projected: z.looseObject({}).nullish(),
		}),
	}),
	'account.listCustomSubscriptions': z.looseObject({
		custom_subscriptions: z.array(
			z.looseObject({
				id: z.json().nullish(),
				type: z.json().nullish(),
				region: z.json().nullish(),
				status: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'account.getCustomSubscription': z.looseObject({
		custom_subscription: z.looseObject({
			id: z.string().nullish(),
			label: z.string().nullish(),
			description: z.string().nullish(),
			type: z.string().nullish(),
			region: z.string().nullish(),
			status: z.string().nullish(),
			date_created: z.string().nullish(),
			cost: numeric.nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'backups.listBackups': z.looseObject({
		backups: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'blocks.listBlocks': z.looseObject({
		blocks: z.array(
			z.looseObject({
				id: z.json().nullish(),
				status: z.json().nullish(),
				region: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'blocks.createBlock': z.looseObject({
		block: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			cost: numeric.nullish(),
			pending_charges: numeric.nullish(),
			status: z.string().nullish(),
			size_gb: numeric.nullish(),
			region: z.string().nullish(),
			attached_to_instance: z.string().nullish(),
			attached_to_instance_ip: z.string().nullish(),
			attached_to_instance_label: z.string().nullish(),
			attached_to_instance_as_bd: z.boolean().nullish(),
			label: z.string().nullish(),
			mount_id: z.string().nullish(),
			block_type: z.string().nullish(),
			os_id: numeric.nullish(),
			snapshot_id: z.string().nullish(),
			bootable: z.boolean().nullish(),
		}),
	}),
	'blocks.getBlock': z.looseObject({
		block: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			cost: numeric.nullish(),
			pending_charges: numeric.nullish(),
			status: z.string().nullish(),
			size_gb: numeric.nullish(),
			region: z.string().nullish(),
			attached_to_instance: z.string().nullish(),
			attached_to_instance_ip: z.string().nullish(),
			attached_to_instance_label: z.string().nullish(),
			attached_to_instance_as_bd: z.boolean().nullish(),
			label: z.string().nullish(),
			mount_id: z.string().nullish(),
			block_type: z.string().nullish(),
			os_id: numeric.nullish(),
			snapshot_id: z.string().nullish(),
			bootable: z.boolean().nullish(),
		}),
	}),
	'blocks.updateBlock': z.null(),
	'blocks.deleteBlock': z.null(),
	'blocks.attachBlock': z.null(),
	'blocks.detachBlock': z.null(),
	'blocks.listBlockSnapshots': z.looseObject({
		snapshots: z.array(
			z.looseObject({
				id: z.json().nullish(),
				state: z.json().nullish(),
				region: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'blocks.createBlockSnapshot': z.union([
		z.looseObject({
			block: z.looseObject({
				id: z.string().nullish(),
				block_id: z.string().nullish(),
				description: z.string().nullish(),
				state: z.string().nullish(),
				added_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				size: numeric.nullish(),
				next_invoice_date: z.string().nullish(),
				next_invoice_price: z.string().nullish(),
				region: z.string().nullish(),
				block_type: z.string().nullish(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			block_id: z.string().nullish(),
			description: z.string().nullish(),
			state: z.string().nullish(),
			added_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			size: numeric.nullish(),
			next_invoice_date: z.string().nullish(),
			next_invoice_price: z.string().nullish(),
			region: z.string().nullish(),
			block_type: z.string().nullish(),
		}),
	]),
	'blocks.getBlockSnapshot': z.union([
		z.looseObject({
			snapshot: z.looseObject({
				id: z.string().nullish(),
				block_id: z.string().nullish(),
				description: z.string().nullish(),
				state: z.string().nullish(),
				added_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				size: numeric.nullish(),
				next_invoice_date: z.string().nullish(),
				next_invoice_price: z.string().nullish(),
				region: z.string().nullish(),
				block_type: z.string().nullish(),
			}),
		}),
		z.looseObject({
			id: z.string(),
			block_id: z.string().nullish(),
			description: z.string().nullish(),
			state: z.string().nullish(),
			added_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			size: numeric.nullish(),
			next_invoice_date: z.string().nullish(),
			next_invoice_price: z.string().nullish(),
			region: z.string().nullish(),
			block_type: z.string().nullish(),
		}),
	]),
	'blocks.updateBlockSnapshot': z.null(),
	'blocks.deleteBlockSnapshot': z.null(),
	'firewalls.listFirewallGroups': z.looseObject({
		firewall_groups: z.array(z.looseObject({ id: z.json().nullish() })),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'firewalls.createFirewallGroup': z.looseObject({
		firewall_group: z.looseObject({
			id: z.string().nullish(),
			description: z.string().nullish(),
			date_created: z.string().nullish(),
			date_modified: z.string().nullish(),
			instance_count: numeric.nullish(),
			rule_count: numeric.nullish(),
			max_rule_count: numeric.nullish(),
		}),
	}),
	'firewalls.getFirewallGroup': z.looseObject({
		firewall_group: z.looseObject({
			id: z.string().nullish(),
			description: z.string().nullish(),
			date_created: z.string().nullish(),
			date_modified: z.string().nullish(),
			instance_count: numeric.nullish(),
			rule_count: numeric.nullish(),
			max_rule_count: numeric.nullish(),
		}),
	}),
	'firewalls.updateFirewallGroup': z.null(),
	'firewalls.deleteFirewallGroup': z.null(),
	'firewalls.listFirewallGroupRules': z.looseObject({
		firewall_rules: z.array(
			z.looseObject({ id: z.json().nullish(), type: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'firewalls.postFirewallsFirewallGroupIdRules': z.looseObject({
		firewall_rule: z.looseObject({
			id: numeric.nullish(),
			type: z.string().nullish(),
			ip_type: z.string().nullish(),
			action: z.string().nullish(),
			protocol: z.string().nullish(),
			port: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			source: z.string().nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'firewalls.deleteFirewallGroupRule': z.null(),
	'firewalls.getFirewallGroupRule': z.looseObject({
		firewall_rule: z.looseObject({
			id: numeric.nullish(),
			type: z.string().nullish(),
			ip_type: z.string().nullish(),
			action: z.string().nullish(),
			protocol: z.string().nullish(),
			port: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			source: z.string().nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'iso.listIsos': z.looseObject({
		isos: z.array(
			z.looseObject({ id: z.json().nullish(), status: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'iso.createIso': z.looseObject({
		iso: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			description: z.string().nullish(),
			filename: z.string().nullish(),
			size: numeric.nullish(),
			md5sum: z.string().nullish(),
			sha512sum: z.string().nullish(),
			status: z.string().nullish(),
		}),
	}),
	'iso.isoGet': z.looseObject({
		iso: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			description: z.string().nullish(),
			filename: z.string().nullish(),
			size: numeric.nullish(),
			md5sum: z.string().nullish(),
			sha512sum: z.string().nullish(),
			status: z.string().nullish(),
		}),
	}),
	'iso.isoEdit': z.null(),
	'iso.deleteIso': z.null(),
	'isoPublic.listPublicIsos': z.looseObject({
		public_isos: z.array(
			z.looseObject({ id: z.json().nullish(), name: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'blocks.getBlockStorageCloneStatus': z.looseObject({
		id: z.string(),
		state: z.string().nullish(),
		count: numeric.nullish(),
		size_gb: numeric.nullish(),
		label: z.string().nullish(),
		keep_snapshot: z.boolean().nullish(),
		date_created: z.string().nullish(),
		date_updated: z.string().nullish(),
		blocks: z
			.array(
				z.looseObject({
					id: z.json().nullish(),
					status: z.json().nullish(),
					region: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'domains.listDnsDomains': z.looseObject({
		domains: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'domains.createDnsDomain': z.looseObject({
		domain: z.looseObject({
			domain: z.string().nullish(),
			date_created: z.string().nullish(),
			dns_sec: z.string().nullish(),
		}),
	}),
	'domains.getDnsDomain': z.looseObject({
		domain: z.looseObject({
			domain: z.string().nullish(),
			date_created: z.string().nullish(),
			dns_sec: z.string().nullish(),
		}),
	}),
	'domains.deleteDnsDomain': z.null(),
	'domains.updateDnsDomain': z.null(),
	'domains.getDnsDomainSoa': z.looseObject({
		dns_soa: z.looseObject({
			nsprimary: z.string().nullish(),
			email: z.string().nullish(),
		}),
	}),
	'domains.updateDnsDomainSoa': z.null(),
	'domains.getDnsDomainDnssec': z.looseObject({ dns_sec: z.array(z.string()) }),
	'domains.createDnsDomainRecord': z.looseObject({
		record: z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			data: z.string().nullish(),
			priority: numeric.nullish(),
			ttl: numeric.nullish(),
		}),
	}),
	'domains.listDnsDomainRecords': z.looseObject({
		records: z.array(
			z.looseObject({
				id: z.json().nullish(),
				type: z.json().nullish(),
				name: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'domains.getDnsDomainRecord': z.looseObject({
		record: z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			data: z.string().nullish(),
			priority: numeric.nullish(),
			ttl: numeric.nullish(),
		}),
	}),
	'domains.updateDnsDomainRecord': z.null(),
	'domains.deleteDnsDomainRecord': z.null(),
	'regions.listRegions': z.looseObject({
		regions: z.array(z.looseObject({ id: z.json().nullish() })),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'regions.listAvailablePlansRegion': z.looseObject({
		available_plans: z.array(z.string()),
		available_vpc_only_plans: z.array(z.string()).nullish(),
	}),
	'loadBalancers.listLoadBalancers': z.looseObject({
		load_balancers: z.array(
			z.looseObject({
				id: z.json().nullish(),
				region: z.json().nullish(),
				status: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'loadBalancers.createLoadBalancer': z.looseObject({
		load_balancer: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			region: z.string().nullish(),
			label: z.string().nullish(),
			status: z.string().nullish(),
			ipv4: z.string().nullish(),
			ipv6: z.string().nullish(),
			generic_info: z.looseObject({}).nullish(),
			health_check: z.looseObject({}).nullish(),
			has_ssl: z.boolean().nullish(),
			http2: z.boolean().nullish(),
			http3: z.boolean().nullish(),
			nodes: numeric.nullish(),
			forwarding_rules: z.array(z.json()).nullish(),
			instances: z.array(z.json()).nullish(),
			firewall_rules: z.array(z.json()).nullish(),
			node_ips: z.looseObject({}).nullish(),
			auto_ssl: z.looseObject({}).nullish(),
			global_parent_id: z.string().nullish(),
			global_regions: z.array(z.json()).nullish(),
			global_children_ids: z.array(z.json()).nullish(),
			global_cname: z.string().nullish(),
			ssl_cert_b64: z.string().nullish(),
			pending_charges: numeric.nullish(),
			is_vke: z.boolean().nullish(),
			cname: z.string().nullish(),
		}),
	}),
	'loadBalancers.getLoadBalancer': z.looseObject({
		load_balancer: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			region: z.string().nullish(),
			label: z.string().nullish(),
			status: z.string().nullish(),
			ipv4: z.string().nullish(),
			ipv6: z.string().nullish(),
			generic_info: z.looseObject({}).nullish(),
			health_check: z.looseObject({}).nullish(),
			has_ssl: z.boolean().nullish(),
			http2: z.boolean().nullish(),
			http3: z.boolean().nullish(),
			nodes: numeric.nullish(),
			forwarding_rules: z.array(z.json()).nullish(),
			instances: z.array(z.json()).nullish(),
			firewall_rules: z.array(z.json()).nullish(),
			node_ips: z.looseObject({}).nullish(),
			auto_ssl: z.looseObject({}).nullish(),
			global_parent_id: z.string().nullish(),
			global_regions: z.array(z.json()).nullish(),
			global_children_ids: z.array(z.json()).nullish(),
			global_cname: z.string().nullish(),
			ssl_cert_b64: z.string().nullish(),
			pending_charges: numeric.nullish(),
			is_vke: z.boolean().nullish(),
			cname: z.string().nullish(),
		}),
	}),
	'loadBalancers.updateLoadBalancer': z.null(),
	'loadBalancers.deleteLoadBalancer': z.null(),
	'loadBalancers.deleteLoadBalancerSsl': z.null(),
	'loadBalancers.deleteLoadBalancerAutoSsl': z.null(),
	'loadBalancers.listLoadBalancerForwardingRules': z.looseObject({
		forwarding_rules: z.array(z.looseObject({ id: z.json().nullish() })),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'loadBalancers.createLoadBalancerForwardingRules': z.null(),
	'loadBalancers.getLoadBalancerForwardingRule': z.looseObject({
		forwarding_rule: z.looseObject({
			id: z.string().nullish(),
			frontend_protocol: z.string().nullish(),
			frontend_port: numeric.nullish(),
			backend_protocol: z.string().nullish(),
			backend_port: numeric.nullish(),
		}),
	}),
	'loadBalancers.deleteLoadBalancerForwardingRule': z.null(),
	'loadBalancers.getLoadBalancerReverseDns': z.looseObject({
		ipv4: z.array(z.string()),
		ipv6: z.array(z.looseObject({ ip: z.json().nullish() })).nullish(),
	}),
	'loadBalancers.createLoadBalancerReverseDnsIpv4': z.null(),
	'loadBalancers.createLoadBalancerReverseDnsIpv6': z.null(),
	'loadBalancers.deleteLoadBalancerReverseDns': z.null(),
	'loadBalancers.listLoadBalancerGlobalRegions': z.looseObject({
		global_regions: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'loadBalancers.createLoadBalancerGlobalRegion': z.null(),
	'loadBalancers.deleteLoadBalancerGlobalRegion': z.null(),
	'plans.listPlans': z.looseObject({
		plans: z.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				type: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'plansMetal.listMetalPlans': z.union([
		z.looseObject({
			plans: z.array(
				z.looseObject({ id: z.json().nullish(), type: z.json().nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			plans_metal: z.array(
				z.looseObject({ id: z.json().nullish(), type: z.json().nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
	]),
	'bareMetals.listBaremetals': z.looseObject({
		bare_metals: z.array(
			z.looseObject({
				id: z.json().nullish(),
				region: z.json().nullish(),
				status: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'bareMetals.createBaremetal': z.union([
		z.looseObject({
			baremetal: z.looseObject({
				id: z.string().nullish(),
				os: z.string().nullish(),
				ram: z.string().nullish(),
				disk: z.string().nullish(),
				main_ip: z.string().nullish(),
				cpu_count: numeric.nullish(),
				region: z.string().nullish(),
				date_created: z.string().nullish(),
				status: z.string().nullish(),
				power_status: z.string().nullish(),
				netmask_v4: z.string().nullish(),
				gateway_v4: z.string().nullish(),
				plan: z.string().nullish(),
				label: z.string().nullish(),
				tag: z.string().nullish(),
				os_id: numeric.nullish(),
				app_id: numeric.nullish(),
				image_id: z.string().nullish(),
				snapshot_id: z.string().nullish(),
				v6_network: z.string().nullish(),
				v6_main_ip: z.string().nullish(),
				v6_network_size: numeric.nullish(),
				mac_address: numeric.nullish(),
				tags: z.array(z.json()).nullish(),
				user_scheme: z.string().nullish(),
				hostname: z.string().nullish(),
				vserial: z.string().nullish(),
			}),
		}),
		z.looseObject({
			bare_metal: z.looseObject({
				id: z.string().nullish(),
				os: z.string().nullish(),
				ram: z.string().nullish(),
				disk: z.string().nullish(),
				main_ip: z.string().nullish(),
				cpu_count: numeric.nullish(),
				region: z.string().nullish(),
				date_created: z.string().nullish(),
				status: z.string().nullish(),
				power_status: z.string().nullish(),
				netmask_v4: z.string().nullish(),
				gateway_v4: z.string().nullish(),
				plan: z.string().nullish(),
				label: z.string().nullish(),
				tag: z.string().nullish(),
				os_id: numeric.nullish(),
				app_id: numeric.nullish(),
				image_id: z.string().nullish(),
				snapshot_id: z.string().nullish(),
				v6_network: z.string().nullish(),
				v6_main_ip: z.string().nullish(),
				v6_network_size: numeric.nullish(),
				mac_address: numeric.nullish(),
				tags: z.array(z.json()).nullish(),
				user_scheme: z.string().nullish(),
				hostname: z.string().nullish(),
				vserial: z.string().nullish(),
			}),
		}),
	]),
	'bareMetals.getBaremetal': z.looseObject({
		bare_metal: z.looseObject({
			id: z.string().nullish(),
			os: z.string().nullish(),
			ram: z.string().nullish(),
			disk: z.string().nullish(),
			main_ip: z.string().nullish(),
			cpu_count: numeric.nullish(),
			gpu_model_label: z.string().nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			power_status: z.string().nullish(),
			netmask_v4: z.string().nullish(),
			gateway_v4: z.string().nullish(),
			plan: z.string().nullish(),
			label: z.string().nullish(),
			internal_ip: z.string().nullish(),
			vpcs: z.array(z.json()).nullish(),
			tag: z.string().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
			image_id: z.string().nullish(),
			snapshot_id: z.string().nullish(),
			v6_network: z.string().nullish(),
			v6_main_ip: z.string().nullish(),
			v6_network_size: numeric.nullish(),
			mac_address: numeric.nullish(),
			tags: z.array(z.json()).nullish(),
			user_scheme: z.string().nullish(),
			hostname: z.string().nullish(),
			vserial: z.string().nullish(),
			rescue_mode: z.boolean().nullish(),
			preemptible: z.boolean().nullish(),
			preempted: z.boolean().nullish(),
			preemptible_sec_terminate: numeric.nullish(),
			preemptible_date_terminate: z.string().nullish(),
		}),
	}),
	'bareMetals.updateBaremetal': z.looseObject({
		bare_metal: z.looseObject({
			id: z.string().nullish(),
			os: z.string().nullish(),
			ram: z.string().nullish(),
			disk: z.string().nullish(),
			main_ip: z.string().nullish(),
			cpu_count: numeric.nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			power_status: z.string().nullish(),
			netmask_v4: z.string().nullish(),
			gateway_v4: z.string().nullish(),
			plan: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
			image_id: z.string().nullish(),
			snapshot_id: z.string().nullish(),
			v6_network: z.string().nullish(),
			v6_main_ip: z.string().nullish(),
			v6_network_size: numeric.nullish(),
			mac_address: numeric.nullish(),
			tags: z.array(z.json()).nullish(),
			user_scheme: z.string().nullish(),
			hostname: z.string().nullish(),
			vserial: z.string().nullish(),
		}),
	}),
	'bareMetals.deleteBaremetal': z.null(),
	'bareMetals.getIpv4Baremetal': z.looseObject({
		ipv4s: z.array(
			z.looseObject({ ip: z.json().nullish(), type: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'bareMetals.getIpv6Baremetal': z.looseObject({
		ipv6s: z.array(
			z.looseObject({ ip: z.json().nullish(), type: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'bareMetals.createBaremetalReverseIpv4': z.null(),
	'bareMetals.createBaremetalReverseIpv6': z.null(),
	'bareMetals.postBaremetalInstanceIdIpv4ReverseDefault': z.null(),
	'bareMetals.listBaremetalReverseIpv6': z.looseObject({
		reverse_ipv6s: z.array(z.looseObject({ ip: z.json().nullish() })),
	}),
	'bareMetals.deleteBaremetalReverseIpv6': z.null(),
	'bareMetals.startBaremetal': z.null(),
	'bareMetals.rebootBaremetal': z.null(),
	'bareMetals.reinstallBaremetal': z.looseObject({
		bare_metal: z.looseObject({
			id: z.string().nullish(),
			os: z.string().nullish(),
			ram: z.string().nullish(),
			disk: z.string().nullish(),
			main_ip: z.string().nullish(),
			cpu_count: numeric.nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			power_status: z.string().nullish(),
			netmask_v4: z.string().nullish(),
			gateway_v4: z.string().nullish(),
			plan: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
			image_id: z.string().nullish(),
			snapshot_id: z.string().nullish(),
			v6_network: z.string().nullish(),
			v6_main_ip: z.string().nullish(),
			v6_network_size: numeric.nullish(),
			mac_address: numeric.nullish(),
			tags: z.array(z.json()).nullish(),
			user_scheme: z.string().nullish(),
			hostname: z.string().nullish(),
			vserial: z.string().nullish(),
		}),
	}),
	'bareMetals.haltBaremetal': z.null(),
	'bareMetals.getBandwidthBaremetal': z.looseObject({
		bandwidth: z.looseObject({
			'2020-10-10': z.looseObject({}).nullish(),
			'2020-10-11': z.looseObject({}).nullish(),
		}),
	}),
	'bareMetals.haltBaremetals': z.null(),
	'bareMetals.rebootBareMetals': z.null(),
	'bareMetals.startBareMetals': z.null(),
	'instances.list': z.looseObject({
		instances: z.array(
			z.looseObject({
				id: z.json().nullish(),
				region: z.json().nullish(),
				status: z.json().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'instances.create': z.looseObject({
		instance: z.looseObject({
			id: z.string().nullish(),
			os: z.string().nullish(),
			ram: numeric.nullish(),
			disk: numeric.nullish(),
			main_ip: z.string().nullish(),
			vcpu_count: numeric.nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			power_status: z.string().nullish(),
			server_status: z.string().nullish(),
			allowed_bandwidth: numeric.nullish(),
			netmask_v4: z.string().nullish(),
			gateway_v4: z.string().nullish(),
			v6_network: z.string().nullish(),
			v6_main_ip: z.string().nullish(),
			v6_network_size: numeric.nullish(),
			hostname: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			internal_ip: z.string().nullish(),
			vpc_only: z.boolean().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
			image_id: z.string().nullish(),
			snapshot_id: z.string().nullish(),
			firewall_group_id: z.string().nullish(),
			features: z.array(z.json()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.json()).nullish(),
			user_scheme: z.string().nullish(),
			vke_cluster_id: z.string().nullish(),
		}),
	}),
	'instances.getInstance': z.looseObject({
		instance: z.looseObject({
			id: z.string().nullish(),
			os: z.string().nullish(),
			ram: numeric.nullish(),
			disk: numeric.nullish(),
			main_ip: z.string().nullish(),
			vcpu_count: numeric.nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			power_status: z.string().nullish(),
			server_status: z.string().nullish(),
			lock_reason: z.string().nullish(),
			allowed_bandwidth: numeric.nullish(),
			netmask_v4: z.string().nullish(),
			gateway_v4: z.string().nullish(),
			v6_network: z.string().nullish(),
			v6_main_ip: z.string().nullish(),
			v6_network_size: numeric.nullish(),
			hostname: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			internal_ip: z.string().nullish(),
			vpc_only: z.boolean().nullish(),
			vpcs: z.array(z.json()).nullish(),
			enable_memorybacking: z.string().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
			image_id: z.string().nullish(),
			script_id: z.string().nullish(),
			snapshot_id: z.string().nullish(),
			firewall_group_id: z.string().nullish(),
			features: z.array(z.json()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.json()).nullish(),
			user_scheme: z.string().nullish(),
			vke_cluster_id: z.string().nullish(),
			preemptible: z.boolean().nullish(),
			preempted: z.boolean().nullish(),
			preemptible_sec_terminate: numeric.nullish(),
			preemptible_date_terminate: z.string().nullish(),
		}),
	}),
	'instances.updateInstance': z.looseObject({
		instance: z.looseObject({
			id: z.string().nullish(),
			os: z.string().nullish(),
			ram: numeric.nullish(),
			disk: numeric.nullish(),
			main_ip: z.string().nullish(),
			vcpu_count: numeric.nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			power_status: z.string().nullish(),
			server_status: z.string().nullish(),
			allowed_bandwidth: numeric.nullish(),
			netmask_v4: z.string().nullish(),
			gateway_v4: z.string().nullish(),
			v6_network: z.string().nullish(),
			v6_main_ip: z.string().nullish(),
			v6_network_size: numeric.nullish(),
			hostname: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			internal_ip: z.string().nullish(),
			vpc_only: z.boolean().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
			image_id: z.string().nullish(),
			snapshot_id: z.string().nullish(),
			firewall_group_id: z.string().nullish(),
			features: z.array(z.json()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.json()).nullish(),
			user_scheme: z.string().nullish(),
			vke_cluster_id: z.string().nullish(),
		}),
	}),
	'instances.deleteInstance': z.null(),
	'instances.haltInstances': z.null(),
	'instances.rebootInstances': z.null(),
	'instances.startInstances': z.null(),
	'instances.startInstance': z.null(),
	'instances.rebootInstance': z.null(),
	'instances.reinstallInstance': z.looseObject({
		instance: z.looseObject({
			id: z.string().nullish(),
			os: z.string().nullish(),
			ram: numeric.nullish(),
			disk: numeric.nullish(),
			main_ip: z.string().nullish(),
			vcpu_count: numeric.nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			power_status: z.string().nullish(),
			server_status: z.string().nullish(),
			allowed_bandwidth: numeric.nullish(),
			netmask_v4: z.string().nullish(),
			gateway_v4: z.string().nullish(),
			v6_network: z.string().nullish(),
			v6_main_ip: z.string().nullish(),
			v6_network_size: numeric.nullish(),
			hostname: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			internal_ip: z.string().nullish(),
			vpc_only: z.boolean().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
			image_id: z.string().nullish(),
			snapshot_id: z.string().nullish(),
			firewall_group_id: z.string().nullish(),
			features: z.array(z.json()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.json()).nullish(),
			user_scheme: z.string().nullish(),
			vke_cluster_id: z.string().nullish(),
		}),
	}),
	'instances.getInstanceBandwidth': z.looseObject({
		bandwidth: z.looseObject({
			'2020-10-10': z.looseObject({}).nullish(),
			'2020-10-11': z.looseObject({}).nullish(),
		}),
	}),
	'instances.getInstanceNeighbors': z.looseObject({
		neighbors: z.array(z.string()),
	}),
	'instances.listInstanceVpcs': z.looseObject({
		vpcs: z.array(z.looseObject({ id: z.json().nullish() })),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'instances.getInstanceIsoStatus': z.looseObject({
		iso_status: z.looseObject({
			iso_id: z.string().nullish(),
			state: z.string().nullish(),
		}),
	}),
	'instances.attachInstanceIso': z.looseObject({
		iso_status: z.looseObject({
			state: z.string().nullish(),
			iso_id: z.string().nullish(),
		}),
	}),
	'instances.detachInstanceIso': z.looseObject({
		iso_status: z.looseObject({ state: z.string().nullish() }),
	}),
	'instances.attachInstanceVpc': z.null(),
	'instances.detachInstanceVpc': z.null(),
	'instances.getInstanceBackupSchedule': z.looseObject({
		backup_schedule: z.looseObject({
			enabled: z.boolean().nullish(),
			type: z.string().nullish(),
			next_scheduled_time_utc: z.string().nullish(),
			hour: numeric.nullish(),
			dow: numeric.nullish(),
			dom: numeric.nullish(),
		}),
	}),
	'instances.restoreInstance': z.looseObject({
		status: z.looseObject({
			restore_type: z.string().nullish(),
			restore_id: z.string().nullish(),
			status: z.string().nullish(),
		}),
	}),
	'instances.getInstanceIpv4': z.looseObject({
		ipv4s: z.array(
			z.looseObject({ ip: z.json().nullish(), type: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'instances.createInstanceIpv4': z.record(z.string(), z.json()),
	'instances.getInstanceIpv6': z.looseObject({
		ipv6s: z.array(
			z.looseObject({ ip: z.json().nullish(), type: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'instances.createInstanceReverseIpv6': z.null(),
	'instances.listInstanceIpv6Reverse': z.looseObject({
		reverse_ipv6s: z.array(z.looseObject({ ip: z.json().nullish() })),
	}),
	'instances.createInstanceReverseIpv4': z.null(),
	'backups.getBackup': z.looseObject({
		backup: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			description: z.string().nullish(),
			size: numeric.nullish(),
			status: z.string().nullish(),
			os_id: numeric.nullish(),
			app_id: numeric.nullish(),
		}),
	}),
	'instances.haltInstance': z.null(),
	'instances.postInstancesInstanceIdIpv4ReverseDefault': z.null(),
	'instances.deleteInstanceIpv4': z.null(),
	'instances.deleteInstanceReverseIpv6': z.null(),
	'instances.getInstanceUpgrades': z.looseObject({
		upgrades: z.looseObject({
			applications: z.array(z.json()).nullish(),
			os: z.array(z.json()).nullish(),
			plans: z.array(z.json()).nullish(),
			plans_available: z.array(z.json()).nullish(),
		}),
	}),
	'instances.getInstanceJob': z.looseObject({
		job: z.looseObject({
			id: z.string().nullish(),
			vps_id: z.string().nullish(),
			type: z.string().nullish(),
			state: z.string().nullish(),
			info: z.string().nullish(),
			added_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'bareMetals.getBareMetalsUpgrades': z.looseObject({
		upgrades: z.looseObject({
			applications: z.array(z.json()).nullish(),
			os: z.array(z.json()).nullish(),
		}),
	}),
	'bareMetals.attachBaremetalsVpcs': z.null(),
	'bareMetals.detachBaremetalVpcs': z.null(),
	'bareMetals.listBaremetalVpcs': z.looseObject({
		vpcs: z.array(z.looseObject({ id: z.json().nullish() })),
	}),
	'loadBalancers.listLoadbalancerFirewallRules': z.looseObject({
		firewall_rules: z.array(z.looseObject({ id: z.json().nullish() })),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'loadBalancers.createLoadbalancerFirewallRules': z.null(),
	'loadBalancers.getLoadbalancerFirewallRule': z.looseObject({
		firewall_rule: z.looseObject({
			id: z.string().nullish(),
			port: numeric.nullish(),
			source: z.string().nullish(),
			ip_type: z.string().nullish(),
		}),
	}),
	'loadBalancers.deleteLoadbalancerFirewallRule': z.null(),
	'billing.listBillingHistory': z.looseObject({
		billing_history: z.array(
			z.looseObject({ id: z.json().nullish(), type: z.json().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'billing.listInvoices': z.looseObject({
		billing_invoices: z.array(z.looseObject({ id: z.json().nullish() })),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'billing.getInvoice': z.looseObject({
		billing_invoice: z.looseObject({
			id: numeric.nullish(),
			date: z.string().nullish(),
			description: z.string().nullish(),
			amount: numeric.nullish(),
			balance: numeric.nullish(),
		}),
	}),
	'billing.getInvoiceItems': z.looseObject({
		invoice_items: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'billing.pendingCharges': z.looseObject({
		pending_charges: z.array(
			z.looseObject({ id: z.json().nullish(), type: z.json().nullish() }),
		),
	}),
	'instances.listInstanceTemplates': z.looseObject({
		instance_templates: z.array(z.looseObject({ id: z.json().nullish() })),
	}),
	'instances.createInstanceTemplate': z.looseObject({
		instance_template: z.looseObject({
			id: z.string().nullish(),
			plan: z.string().nullish(),
			label: z.string().nullish(),
			os: z.string().nullish(),
			marketplace_app: z.string().nullish(),
			marketplace_image: z.string().nullish(),
			snapshot: z.string().nullish(),
			iso: z.string().nullish(),
			ssh_keys: z.array(z.json()).nullish(),
			disk_config: z.string().nullish(),
			ephemeral: z.boolean().nullish(),
			plan_details: z
				.looseObject({ name: z.json().nullish(), type: z.json().nullish() })
				.nullish(),
		}),
	}),
	'instances.createInstanceTemplateFromInstance': z.looseObject({
		instance_template: z.looseObject({
			id: z.string().nullish(),
			plan: z.string().nullish(),
			label: z.string().nullish(),
			os: z.string().nullish(),
			marketplace_app: z.string().nullish(),
			marketplace_image: z.string().nullish(),
			snapshot: z.string().nullish(),
			iso: z.string().nullish(),
			ssh_keys: z.array(z.json()).nullish(),
			disk_config: z.string().nullish(),
			ephemeral: z.boolean().nullish(),
			plan_details: z
				.looseObject({ name: z.json().nullish(), type: z.json().nullish() })
				.nullish(),
		}),
	}),
	'instances.getInstanceTemplate': z.looseObject({
		instance_template: z.looseObject({
			id: z.string().nullish(),
			plan: z.string().nullish(),
			label: z.string().nullish(),
			os: z.string().nullish(),
			marketplace_app: z.string().nullish(),
			marketplace_image: z.string().nullish(),
			snapshot: z.string().nullish(),
			iso: z.string().nullish(),
			ssh_keys: z.array(z.json()).nullish(),
			disk_config: z.string().nullish(),
			ephemeral: z.boolean().nullish(),
			plan_details: z
				.looseObject({ name: z.json().nullish(), type: z.json().nullish() })
				.nullish(),
		}),
	}),
	'instances.updateInstanceTemplate': z.looseObject({
		instance_template: z.looseObject({
			id: z.string().nullish(),
			plan: z.string().nullish(),
			label: z.string().nullish(),
			os: z.string().nullish(),
			marketplace_app: z.string().nullish(),
			marketplace_image: z.string().nullish(),
			snapshot: z.string().nullish(),
			iso: z.string().nullish(),
			ssh_keys: z.array(z.json()).nullish(),
			disk_config: z.string().nullish(),
			ephemeral: z.boolean().nullish(),
			plan_details: z
				.looseObject({ name: z.json().nullish(), type: z.json().nullish() })
				.nullish(),
		}),
	}),
	'instances.deleteInstanceTemplate': z.null(),
	'instances.promoteInstanceTemplate': z.looseObject({
		instance_template: z.looseObject({
			id: z.string().nullish(),
			plan: z.string().nullish(),
			label: z.string().nullish(),
			os: z.string().nullish(),
			marketplace_app: z.string().nullish(),
			marketplace_image: z.string().nullish(),
			snapshot: z.string().nullish(),
			iso: z.string().nullish(),
			ssh_keys: z.array(z.json()).nullish(),
			disk_config: z.string().nullish(),
			ephemeral: z.boolean().nullish(),
			plan_details: z
				.looseObject({ name: z.json().nullish(), type: z.json().nullish() })
				.nullish(),
		}),
	}),
};
