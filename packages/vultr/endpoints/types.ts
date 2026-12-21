// https://github.com/vultr/vultr-mcp/blob/main/openapi.json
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

export const vultrEndpointInputSchemas = {
	'cdns.listPullzones': z.strictObject({}),
	'cdns.createPullzone': z.strictObject({
		body: z.strictObject({
			label: z.string(),
			origin_scheme: z.enum(['http', 'https']),
			origin_domain: z.string(),
			vanity_domain: z.string().optional(),
			ssl_cert: z.string().optional(),
			ssl_cert_key: z.string().optional(),
			cors: z.boolean().optional(),
			gzip: z.boolean().optional(),
			block_ai: z.boolean().optional(),
			block_bad_bots: z.boolean().optional(),
		}),
	}),
	'cdns.getPullzone': z.strictObject({ 'pullzone-id': pathId }),
	'cdns.updatePullzone': z.strictObject({
		'pullzone-id': pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				vanity_domain: z.string().optional(),
				ssl_cert: z.string().optional(),
				ssl_cert_key: z.string().optional(),
				cors: z.boolean().optional(),
				gzip: z.boolean().optional(),
				block_ai: z.boolean().optional(),
				block_bad_bots: z.boolean().optional(),
				regions: z.array(z.json()).optional(),
			})
			.optional(),
	}),
	'cdns.deletePullzone': z.strictObject({ 'pullzone-id': pathId }),
	'cdns.purgePullzone': z.strictObject({ 'pullzone-id': pathId }),
	'cdns.getPullzoneMetadata': z.strictObject({ 'cdn-uuid': pathId }),
	'cdns.listPushzones': z.strictObject({}),
	'cdns.createPushzone': z.strictObject({
		body: z.strictObject({
			label: z.string(),
			vanity_domain: z.string().optional(),
			ssl_cert: z.string().optional(),
			ssl_cert_key: z.string().optional(),
			cors: z.boolean().optional(),
			gzip: z.boolean().optional(),
			block_ai: z.boolean().optional(),
			block_bad_bots: z.boolean().optional(),
		}),
	}),
	'cdns.getPushzone': z.strictObject({ 'pushzone-id': pathId }),
	'cdns.updatePushzone': z.strictObject({
		'pushzone-id': pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				vanity_domain: z.string().optional(),
				ssl_cert: z.string().optional(),
				ssl_cert_key: z.string().optional(),
				cors: z.boolean().optional(),
				gzip: z.boolean().optional(),
				block_ai: z.boolean().optional(),
				block_bad_bots: z.boolean().optional(),
				regions: z.array(z.json()).optional(),
			})
			.optional(),
	}),
	'cdns.deletePushzone': z.strictObject({ 'pushzone-id': pathId }),
	'cdns.getPushzoneMetadata': z.strictObject({ 'cdn-uuid': pathId }),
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
	'users.getUser': z.strictObject({ 'user-id': pathId }),
	'users.deleteUser': z.strictObject({ 'user-id': pathId }),
	'users.updateUser': z.strictObject({
		'user-id': pathId,
		body: z
			.strictObject({
				email: z.string().optional(),
				name: z.string().optional(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				password: z.string().optional(),
				api_enabled: z.boolean().optional(),
				acls: z.array(z.string()).optional(),
			})
			.optional(),
	}),
	'users.getUserIpWhitelistEntry': z.strictObject({
		'user-id': pathId,
		subnet: z.string(),
		subnet_size: z.number().int(),
	}),
	'users.listUserIpWhitelist': z.strictObject({ 'user-id': pathId }),
	'users.addUserIpWhitelist': z.strictObject({
		'user-id': pathId,
		body: z.strictObject({ subnet: z.string(), subnet_size: z.number().int() }),
	}),
	'users.removeUserIpWhitelist': z.strictObject({
		'user-id': pathId,
		body: z.strictObject({ subnet: z.string(), subnet_size: z.number().int() }),
	}),
	'users.listUserApiKeys': z.strictObject({ 'user-id': pathId }),
	'users.getUserApiKey': z.strictObject({
		'user-id': pathId,
		'apikey-id': pathId,
	}),
	'users.deleteUserApiKey': z.strictObject({
		'user-id': pathId,
		'apikey-id': pathId,
	}),
	'users.listUsers': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'users.createUser': z.strictObject({
		body: z.strictObject({
			email: z.string(),
			name: z.string().optional(),
			first_name: z.string(),
			last_name: z.string(),
			password: z.string(),
			api_enabled: z.boolean().optional(),
			acls: z.array(z.string()).optional(),
			service_user: z.boolean().optional(),
		}),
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
	'objectStorage.listObjectStorages': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'objectStorage.createObjectStorage': z.strictObject({
		body: z.strictObject({
			cluster_id: z.number().int(),
			tier_id: z.number().int(),
			label: z.string().optional(),
		}),
	}),
	'objectStorage.getObjectStorage': z.strictObject({
		'object-storage-id': pathId,
	}),
	'objectStorage.deleteObjectStorage': z.strictObject({
		'object-storage-id': pathId,
	}),
	'objectStorage.updateObjectStorage': z.strictObject({
		'object-storage-id': pathId,
		body: z.strictObject({ label: z.string() }),
	}),
	'objectStorage.deleteObjectStorageBucket': z.strictObject({
		'object-storage-id': pathId,
		'bucket-name': pathId,
	}),
	'objectStorage.deleteObjectStorageBucketLifecyclePolicy': z.strictObject({
		'object-storage-id': pathId,
		'bucket-name': pathId,
	}),
	'objectStorage.listObjectStorageClusters': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'objectStorage.listObjectStorageTiers': z.strictObject({}),
	'objectStorage.listObjectStorageClusterTiers': z.strictObject({
		'cluster-id': pathId,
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
	'kubernetes.createKubernetesCluster': z.strictObject({
		body: z.strictObject({
			label: z.string().optional(),
			region: z.string(),
			version: z.string(),
			vpc_id: z.string().optional(),
			ha_controlplanes: z.boolean().optional(),
			enable_firewall: z.boolean().optional(),
			oidc: z
				.strictObject({
					issuer_url: z.string(),
					client_id: z.string(),
					username_claim: z.string().optional(),
					groups_claim: z.string().optional(),
				})
				.optional(),
			node_pools: z
				.array(
					z.strictObject({
						node_quantity: z.number().int(),
						label: z.string(),
						plan: z.string(),
						vpc_only: z.boolean().optional(),
						tag: z.string().optional(),
						auto_scaler: z.boolean().optional(),
						min_nodes: z.number().int().optional(),
						max_nodes: z.number().int().optional(),
						user_data: z.string().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'kubernetes.listKubernetesClusters': z.strictObject({}),
	'kubernetes.getKubernetesClusters': z.strictObject({ 'vke-id': pathId }),
	'kubernetes.updateKubernetesCluster': z.strictObject({
		'vke-id': pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				oidc: z
					.strictObject({
						issuer_url: z.string(),
						client_id: z.string(),
						username_claim: z.string().optional(),
						groups_claim: z.string().optional(),
					})
					.optional(),
				enable_firewall: z.boolean().optional(),
			})
			.optional(),
	}),
	'kubernetes.deleteKubernetesCluster': z.strictObject({ 'vke-id': pathId }),
	'kubernetes.deleteKubernetesClusterVkeIdDeleteWithLinkedResources':
		z.strictObject({ 'vke-id': pathId }),
	'kubernetes.getKubernetesResources': z.strictObject({ 'vke-id': pathId }),
	'kubernetes.listKubernetesNodes': z.strictObject({
		'vke-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'kubernetes.getKubernetesAvailableUpgrades': z.strictObject({
		'vke-id': pathId,
	}),
	'kubernetes.listKubernetesApplications': z.strictObject({}),
	'kubernetes.createKubernetesClusterApplication': z.strictObject({
		'vke-id': pathId,
		body: z.strictObject({
			id: z.string(),
			timeout: z.string().optional(),
			config: z.string().optional(),
		}),
	}),
	'kubernetes.listKubernetesClusterApplications': z.strictObject({
		'vke-id': pathId,
	}),
	'kubernetes.getKubernetesClusterApplication': z.strictObject({
		'vke-id': pathId,
		'application-id': pathId,
	}),
	'kubernetes.deleteKubernetesClusterApplication': z.strictObject({
		'vke-id': pathId,
		'application-id': pathId,
	}),
	'kubernetes.upgradeKubernetesClusterApplication': z.strictObject({
		'vke-id': pathId,
		'application-id': pathId,
	}),
	'kubernetes.createNodepools': z.strictObject({
		'vke-id': pathId,
		body: z.strictObject({
			node_quantity: z.number().int(),
			label: z.string(),
			plan: z.string(),
			vpc_only: z.boolean().optional(),
			tag: z.string().optional(),
			auto_scaler: z.boolean().optional(),
			min_nodes: z.number().int().optional(),
			max_nodes: z.number().int().optional(),
			labels: z.record(z.string(), z.json()).optional(),
			taints: z
				.array(
					z.strictObject({
						key: z.string().optional(),
						value: z.string().optional(),
						effect: z.string().optional(),
					}),
				)
				.optional(),
			user_data: z.string().optional(),
			allow_forced_replacement: z.boolean().optional(),
		}),
	}),
	'kubernetes.getNodepools': z.strictObject({ 'vke-id': pathId }),
	'kubernetes.getNodepool': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
	}),
	'kubernetes.updateNodepool': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		body: z
			.strictObject({
				node_quantity: z.number().int().optional(),
				tag: z.string().optional(),
				auto_scaler: z.boolean().optional(),
				min_nodes: z.number().int().optional(),
				max_nodes: z.number().int().optional(),
				labels: z.record(z.string(), z.json()).optional(),
				taints: z
					.array(
						z.strictObject({
							key: z.string().optional(),
							value: z.string().optional(),
							effect: z.string().optional(),
						}),
					)
					.optional(),
				user_data: z.string().optional(),
				allow_forced_replacement: z.boolean().optional(),
			})
			.optional(),
	}),
	'kubernetes.deleteNodepool': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
	}),
	'kubernetes.listNodepoolLabels': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
	}),
	'kubernetes.createNodepoolLabel': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		body: z
			.strictObject({
				key: z.string().optional(),
				value: z.string().optional(),
			})
			.optional(),
	}),
	'kubernetes.readNodepoolLabel': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'label-id': pathId,
	}),
	'kubernetes.deleteNodepoolLabel': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'label-id': pathId,
	}),
	'kubernetes.listNodepoolTaints': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
	}),
	'kubernetes.createNodepoolTaint': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		body: z
			.strictObject({
				key: z.string().optional(),
				value: z.string().optional(),
				effect: z.string().optional(),
			})
			.optional(),
	}),
	'kubernetes.readNodepoolTaint': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'taint-id': pathId,
	}),
	'kubernetes.deleteNodepoolTaint': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'taint-id': pathId,
	}),
	'kubernetes.listNodepoolNodes': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'kubernetes.deleteNodepoolInstance': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'node-id': pathId,
	}),
	'kubernetes.recycleNodepoolInstance': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'node-id': pathId,
	}),
	'kubernetes.getKubernetesVersions': z.strictObject({}),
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
	'databases.listDatabasePlans': z.strictObject({
		engine: z.string().optional(),
		nodes: z.number().int().optional(),
		region: z.string().optional(),
	}),
	'databases.availableServices': z.strictObject({}),
	'databases.listDatabases': z.strictObject({
		label: z.string().optional(),
		tag: z.string().optional(),
		region: z.string().optional(),
	}),
	'databases.createDatabase': z.strictObject({
		body: z.strictObject({
			database_engine: z.string(),
			database_engine_version: z.string(),
			region: z.string(),
			plan: z.string(),
			label: z.string(),
			tag: z.string().optional(),
			vpc_id: z.string().optional(),
			maintenance_dow: z.string().optional(),
			maintenance_time: z.string().optional(),
			backup_hour: z.string().optional(),
			backup_minute: z.string().optional(),
			pending_charges: z.number().optional(),
			trusted_ips: z.array(z.string()).optional(),
			mysql_binlog_retention_period: z.number().int().optional(),
			mysql_sql_modes: z.array(z.string()).optional(),
			mysql_require_primary_key: z.boolean().optional(),
			mysql_slow_query_log: z.boolean().optional(),
			mysql_long_query_time: z.number().int().optional(),
			redis_eviction_policy: z.string().optional(),
			eviction_policy: z.string().optional(),
			enable_kafka_rest: z.boolean().optional(),
			enable_schema_registry: z.boolean().optional(),
			enable_kafka_connect: z.boolean().optional(),
			kafka_private_access: z.boolean().optional(),
		}),
	}),
	'databases.getDatabase': z.strictObject({ 'database-id': pathId }),
	'databases.updateDatabase': z.strictObject({
		'database-id': pathId,
		body: z
			.strictObject({
				region: z.string().optional(),
				plan: z.string().optional(),
				label: z.string().optional(),
				tag: z.string().optional(),
				vpc_id: z.string().optional(),
				maintenance_dow: z.string().optional(),
				maintenance_time: z.string().optional(),
				backup_hour: z.string().optional(),
				backup_minute: z.string().optional(),
				pending_charges: z.number().optional(),
				cluster_time_zone: z.string().optional(),
				trusted_ips: z.array(z.string()).optional(),
				mysql_binlog_retention_period: z.number().int().optional(),
				mysql_sql_modes: z.array(z.string()).optional(),
				mysql_require_primary_key: z.boolean().optional(),
				mysql_slow_query_log: z.boolean().optional(),
				mysql_long_query_time: z.number().int().optional(),
				redis_eviction_policy: z.string().optional(),
				eviction_policy: z.string().optional(),
				enable_kafka_rest: z.boolean().optional(),
				enable_schema_registry: z.boolean().optional(),
				enable_kafka_connect: z.boolean().optional(),
				kafka_private_access: z.boolean().optional(),
			})
			.optional(),
	}),
	'databases.deleteDatabase': z.strictObject({ 'database-id': pathId }),
	'databases.getDatabaseUsage': z.strictObject({ 'database-id': pathId }),
	'databases.listDatabaseUsers': z.strictObject({ 'database-id': pathId }),
	'databases.createDatabaseUser': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			username: z.string(),
			password: z.string().optional(),
			encryption: z.string().optional(),
			permission: z.string().optional(),
		}),
	}),
	'databases.getDatabaseUser': z.strictObject({
		'database-id': pathId,
		username: pathId,
	}),
	'databases.updateDatabaseUser': z.strictObject({
		'database-id': pathId,
		username: pathId,
		body: z.strictObject({ password: z.string() }),
	}),
	'databases.deleteDatabaseUser': z.strictObject({
		'database-id': pathId,
		username: pathId,
	}),
	'databases.setDatabaseUserAcl': z.strictObject({
		'database-id': pathId,
		username: pathId,
		body: z
			.union([
				z.strictObject({
					redis_acl_categories: z.array(z.string()).optional(),
					redis_acl_channels: z.array(z.string()).optional(),
					redis_acl_commands: z.array(z.string()).optional(),
					redis_acl_keys: z.array(z.string()).optional(),
					acl_categories: z.array(z.string()).optional(),
					acl_channels: z.array(z.string()).optional(),
					acl_commands: z.array(z.string()).optional(),
					acl_keys: z.array(z.string()).optional(),
				}),
				z.strictObject({ permission: z.string().optional() }),
			])
			.optional(),
	}),
	'databases.listDatabaseDbs': z.strictObject({ 'database-id': pathId }),
	'databases.createDatabaseDb': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({ name: z.string() }),
	}),
	'databases.getDatabaseDb': z.strictObject({
		'database-id': pathId,
		'db-name': pathId,
	}),
	'databases.deleteDatabaseDb': z.strictObject({
		'database-id': pathId,
		'db-name': pathId,
	}),
	'databases.listDatabaseTopics': z.strictObject({ 'database-id': pathId }),
	'databases.createDatabaseTopic': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			name: z.string(),
			partitions: z.number().int(),
			replication: z.number().int(),
			retention_hours: z.number().int(),
			retention_bytes: z.number().int(),
		}),
	}),
	'databases.getDatabaseTopic': z.strictObject({
		'database-id': pathId,
		'topic-name': pathId,
	}),
	'databases.updateDatabaseTopic': z.strictObject({
		'database-id': pathId,
		'topic-name': pathId,
		body: z
			.strictObject({
				partitions: z.number().int().optional(),
				replication: z.number().int().optional(),
				retention_hours: z.number().int().optional(),
				retention_bytes: z.number().int().optional(),
			})
			.optional(),
	}),
	'databases.deleteDatabaseTopic': z.strictObject({
		'database-id': pathId,
		'topic-name': pathId,
	}),
	'databases.listDatabaseQuotas': z.strictObject({ 'database-id': pathId }),
	'databases.createDatabaseQuota': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			client_id: z.string(),
			user: z.string(),
			consumer_byte_rate: z.number().int(),
			producer_byte_rate: z.number().int(),
			request_percentage: z.number().int(),
		}),
	}),
	'databases.getDatabaseQuota': z.strictObject({
		'database-id': pathId,
		'client-id': pathId,
		username: pathId,
	}),
	'databases.updateDatabaseQuota': z.strictObject({
		'database-id': pathId,
		'client-id': pathId,
		username: pathId,
		body: z.strictObject({
			consumer_byte_rate: z.number().int(),
			producer_byte_rate: z.number().int(),
			request_percentage: z.number().int(),
		}),
	}),
	'databases.deleteDatabaseQuota': z.strictObject({
		'database-id': pathId,
		'client-id': pathId,
		username: pathId,
	}),
	'databases.listDatabaseAvailableConnectors': z.strictObject({
		'database-id': pathId,
	}),
	'databases.getDatabaseConnectorConfigurationSchema': z.strictObject({
		'database-id': pathId,
		'connector-class': pathId,
	}),
	'databases.listDatabaseConnectors': z.strictObject({ 'database-id': pathId }),
	'databases.createDatabaseConnector': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			name: z.string(),
			class: z.string(),
			topics: z.string(),
			config: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'databases.getDatabaseConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.updateDatabaseConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
		body: z
			.strictObject({
				topics: z.string().optional(),
				config: z.record(z.string(), z.json()).optional(),
			})
			.optional(),
	}),
	'databases.deleteDatabaseConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.getDatabaseConnectorStatus': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.restartDatabaseConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.pauseDatabaseConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.resumeDatabaseConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.restartDatabaseConnectorTask': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
		'task-id': pathId,
	}),
	'databases.listMaintenanceUpdates': z.strictObject({ 'database-id': pathId }),
	'databases.startMaintenanceUpdates': z.strictObject({
		'database-id': pathId,
	}),
	'databases.listServiceAlerts': z.strictObject({
		'database-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		body: z.strictObject({
			period: z.enum(['day', 'week', 'month', 'year']),
			acknowledged: z.enum(['include']).optional(),
		}),
	}),
	'databases.acknowledgeServiceAlert': z.strictObject({
		'database-id': pathId,
		'alert-id': pathId,
	}),
	'databases.viewMigrationStatus': z.strictObject({ 'database-id': pathId }),
	'databases.databaseStartMigration': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			host: z.string(),
			port: z.number().int(),
			username: z.string(),
			password: z.string(),
			database: z.string().optional(),
			ignored_databases: z.string().optional(),
			ssl: z.boolean(),
		}),
	}),
	'databases.databaseDetachMigration': z.strictObject({
		'database-id': pathId,
	}),
	'databases.databaseAddReadReplica': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({ region: z.string(), label: z.string() }),
	}),
	'databases.databasePromoteReadReplica': z.strictObject({
		'database-id': pathId,
	}),
	'databases.getBackupInformation': z.strictObject({ 'database-id': pathId }),
	'databases.databaseRestoreFromBackup': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			label: z.string(),
			type: z.string().optional(),
			date: z.string().optional(),
			time: z.string().optional(),
		}),
	}),
	'databases.databaseFork': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			label: z.string(),
			region: z.string(),
			plan: z.string(),
			vpc_id: z.string().optional(),
			type: z.string().optional(),
			date: z.string().optional(),
			time: z.string().optional(),
		}),
	}),
	'databases.listConnectionPools': z.strictObject({ 'database-id': pathId }),
	'databases.createConnectionPool': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			name: z.string(),
			database: z.string(),
			username: z.string(),
			mode: z.string(),
			size: z.number().int(),
		}),
	}),
	'databases.getConnectionPool': z.strictObject({
		'database-id': pathId,
		'pool-name': pathId,
	}),
	'databases.updateConnectionPool': z.strictObject({
		'database-id': pathId,
		'pool-name': pathId,
		body: z
			.strictObject({
				database: z.string().optional(),
				username: z.string().optional(),
				mode: z.string().optional(),
				size: z.number().int().optional(),
			})
			.optional(),
	}),
	'databases.deleteConnectionPool': z.strictObject({
		'database-id': pathId,
		'pool-name': pathId,
	}),
	'databases.listAdvancedOptions': z.strictObject({ 'database-id': pathId }),
	'databases.updateAdvancedOptions': z.strictObject({
		'database-id': pathId,
		body: z
			.union([
				z.strictObject({
					autovacuum_analyze_scale_factor: z.number().optional(),
					autovacuum_analyze_threshold: z.number().int().optional(),
					autovacuum_freeze_max_age: z.number().int().optional(),
					autovacuum_max_workers: z.number().int().optional(),
					autovacuum_naptime: z.number().int().optional(),
					autovacuum_vacuum_cost_delay: z.number().int().optional(),
					autovacuum_vacuum_cost_limit: z.number().int().optional(),
					autovacuum_vacuum_scale_factor: z.number().optional(),
					autovacuum_vacuum_threshold: z.number().int().optional(),
					bgwriter_delay: z.number().int().optional(),
					bgwriter_flush_after: z.number().int().optional(),
					bgwriter_lru_maxpages: z.number().int().optional(),
					bgwriter_lru_multiplier: z.number().optional(),
					deadlock_timeout: z.number().int().optional(),
					default_toast_compression: z.enum(['lz4', 'pglz']).optional(),
					idle_in_transaction_session_timeout: z.number().int().optional(),
					jit: z.boolean().optional(),
					log_autovacuum_min_duration: z.number().int().optional(),
					log_error_verbosity: z
						.enum(['TERSE', 'DEFAULT', 'VERBOSE'])
						.optional(),
					log_line_prefix: z
						.enum([
							"'pid=%p,user=%u,db=%d,app=%a,client=%h '",
							"'%t [%p]: [%l-1] user=%u,db=%d,app=%a,client=%h '",
							"'%m [%p] %q[user=%u,db=%d,app=%a] '",
						])
						.optional(),
					log_min_duration_statement: z.number().int().optional(),
					max_files_per_process: z.number().int().optional(),
					max_locks_per_transaction: z.number().int().optional(),
					max_logical_replication_workers: z.number().int().optional(),
					max_parallel_workers: z.number().int().optional(),
					max_parallel_workers_per_gather: z.number().int().optional(),
					max_pred_locks_per_transaction: z.number().int().optional(),
					max_prepared_transactions: z.number().int().optional(),
					max_replication_slots: z.number().int().optional(),
					max_stack_depth: z.number().int().optional(),
					max_standby_archive_delay: z.number().int().optional(),
					max_standby_streaming_delay: z.number().int().optional(),
					max_wal_senders: z.number().int().optional(),
					max_worker_processes: z.number().int().optional(),
					'pg_partman_bgw.interval': z.number().int().optional(),
					'pg_partman_bgw.role': z.string().optional(),
					'pg_stat_statements.track': z.enum(['all', 'top', 'none']).optional(),
					temp_file_limit: z.number().int().optional(),
					track_activity_query_size: z.number().int().optional(),
					track_commit_timestamp: z.enum(['off', 'on']).optional(),
					track_functions: z.enum(['all', 'pl', 'none']).optional(),
					track_io_timing: z.enum(['off', 'on']).optional(),
					wal_sender_timeout: z.number().int().optional(),
					wal_writer_delay: z.number().int().optional(),
				}),
				z.strictObject({
					connect_timeout: z.number().int().optional(),
					group_concat_max_len: z.number().int().optional(),
					innodb_change_buffer_max_size: z.number().int().optional(),
					innodb_flush_neighbors: z.number().int().optional(),
					innodb_ft_min_token_size: z.number().int().optional(),
					innodb_ft_server_stopword_table: z.string().optional(),
					innodb_lock_wait_timeout: z.number().int().optional(),
					innodb_log_buffer_size: z.number().int().optional(),
					innodb_online_alter_log_max_size: z.number().int().optional(),
					innodb_print_all_deadlocks: z.boolean().optional(),
					innodb_read_io_threads: z.number().int().optional(),
					innodb_rollback_on_timeout: z.boolean().optional(),
					innodb_thread_concurrency: z.number().int().optional(),
					innodb_write_io_threads: z.number().int().optional(),
					internal_tmp_mem_storage_engine: z
						.enum(['MEMORY', 'TempTable'])
						.optional(),
					net_buffer_length: z.number().int().optional(),
					net_read_timeout: z.number().int().optional(),
					net_write_timeout: z.number().int().optional(),
					wait_timeout: z.number().int().optional(),
					max_allowed_packet: z.number().int().optional(),
					max_heap_table_size: z.number().int().optional(),
					sort_buffer_size: z.number().int().optional(),
					tmp_table_size: z.number().int().optional(),
				}),
				z.strictObject({
					compression_type: z
						.enum(['producer', 'gzip', 'snappy', 'lz4', 'zstd', 'uncompressed'])
						.optional(),
					group_initial_rebalance_delay_ms: z.number().int().optional(),
					group_min_session_timeout_ms: z.number().int().optional(),
					group_max_session_timeout_ms: z.number().int().optional(),
					connections_max_idle_ms: z.number().int().optional(),
					max_incremental_fetch_session_cache_slots: z
						.number()
						.int()
						.optional(),
					message_max_bytes: z.number().int().optional(),
					offsets_retention_minutes: z.number().int().optional(),
					log_cleaner_delete_retention_ms: z.number().int().optional(),
					log_cleaner_min_cleanable_ratio: z.number().optional(),
					log_cleaner_max_compaction_lag_ms: z.number().int().optional(),
					log_cleaner_min_compaction_lag_ms: z.number().int().optional(),
					log_cleanup_policy: z.string().optional(),
					log_flush_interval_messages: z.number().int().optional(),
					log_flush_interval_ms: z.number().int().optional(),
					log_index_interval_bytes: z.number().int().optional(),
					log_index_size_max_bytes: z.number().int().optional(),
					log_local_retention_ms: z.number().int().optional(),
					log_local_retention_bytes: z.number().int().optional(),
					log_message_downconversion_enable: z.boolean().optional(),
					log_message_timestamp_type: z.string().optional(),
					log_message_timestamp_difference_max_ms: z.number().int().optional(),
					log_preallocate: z.boolean().optional(),
					log_retention_bytes: z.number().int().optional(),
					log_retention_hours: z.number().int().optional(),
					log_retention_ms: z.number().int().optional(),
					log_roll_jitter_ms: z.number().int().optional(),
					log_roll_ms: z.number().int().optional(),
					log_segment_bytes: z.number().int().optional(),
					log_segment_delete_delay_ms: z.number().int().optional(),
					auto_create_topics_enable: z.boolean().optional(),
					min_insync_replicas: z.number().int().optional(),
					num_partitions: z.number().int().optional(),
					default_replication_factor: z.number().int().optional(),
					replica_fetch_max_bytes: z.number().int().optional(),
					replica_fetch_response_max_bytes: z.number().int().optional(),
					max_connections_per_ip: z.number().int().optional(),
					producer_purgatory_purge_interval_requests: z
						.number()
						.int()
						.optional(),
					sasl_oauthbearer_expected_audience: z.string().optional(),
					sasl_oauthbearer_expected_issuer: z.string().optional(),
					sasl_oauthbearer_jwks_endpoint_url: z.string().optional(),
					sasl_oauthbearer_sub_claim_name: z.string().optional(),
					socket_request_max_bytes: z.number().int().optional(),
					transaction_state_log_segment_bytes: z.number().int().optional(),
					transaction_remove_expired_transaction_cleanup_interval_ms: z
						.number()
						.int()
						.optional(),
					transaction_partition_verification_enable: z.boolean().optional(),
				}),
			])
			.optional(),
	}),
	'databases.listAdvancedOptionsPgbouncer': z.strictObject({
		'database-id': pathId,
	}),
	'databases.updateAdvancedOptionsPgbouncer': z.strictObject({
		'database-id': pathId,
		body: z
			.strictObject({
				autodb_idle_timeout: z.number().int().optional(),
				autodb_max_db_connections: z.number().int().optional(),
				autodb_pool_mode: z.string().optional(),
				autodb_pool_size: z.number().int().optional(),
				ignore_startup_parameters: z.array(z.json()).optional(),
				max_prepared_statements: z.number().int().optional(),
				min_pool_size: z.number().int().optional(),
				server_connect_timeout: z.number().int().optional(),
				server_idle_timeout: z.number().int().optional(),
				server_lifetime: z.number().int().optional(),
				server_login_retry: z.number().int().optional(),
				server_reset_query_always: z.json().optional(),
			})
			.optional(),
	}),
	'databases.listAdvancedOptionsKafkaRest': z.strictObject({
		'database-id': pathId,
	}),
	'databases.updateAdvancedOptionsKafkaRest': z.strictObject({
		'database-id': pathId,
		body: z
			.strictObject({
				producer_acks: z.string().optional(),
				producer_compression_type: z
					.enum(['gzip', 'snappy', 'lz4', 'zstd', 'none'])
					.optional(),
				producer_linger_ms: z.number().int().optional(),
				producer_max_request_size: z.number().int().optional(),
				consumer_enable_auto_commit: z.boolean().optional(),
				consumer_request_max_bytes: z.number().int().optional(),
				consumer_request_timeout_ms: z.number().int().optional(),
				name_strategy: z.string().optional(),
				name_strategy_validation: z.boolean().optional(),
				simpleconsumer_pool_size_max: z.number().int().optional(),
			})
			.optional(),
	}),
	'databases.listAdvancedOptionsSchemaRegistry': z.strictObject({
		'database-id': pathId,
	}),
	'databases.updateAdvancedOptionsSchemaRegistry': z.strictObject({
		'database-id': pathId,
		body: z
			.strictObject({
				leader_eligibility: z.boolean().optional(),
				schema_reader_strict_mode: z.boolean().optional(),
				retriable_errors_silenced: z.boolean().optional(),
			})
			.optional(),
	}),
	'databases.listAdvancedOptionsKafkaConnect': z.strictObject({
		'database-id': pathId,
	}),
	'databases.updateAdvancedOptionsKafkaConnect': z.strictObject({
		'database-id': pathId,
		body: z
			.strictObject({
				connector_client_config_override_policy: z.string().optional(),
				consumer_auto_offset_reset: z.string().optional(),
				consumer_fetch_max_bytes: z.number().int().optional(),
				consumer_isolation_level: z.string().optional(),
				consumer_max_partition_fetch_bytes: z.number().int().optional(),
				consumer_max_poll_interval_ms: z.number().int().optional(),
				consumer_max_poll_records: z.number().int().optional(),
				offset_flush_interval_ms: z.number().int().optional(),
				offset_flush_timeout_ms: z.number().int().optional(),
				producer_batch_size: z.number().int().optional(),
				producer_buffer_memory: z.number().int().optional(),
				producer_compression_type: z
					.enum(['gzip', 'snappy', 'lz4', 'zstd', 'none'])
					.optional(),
				producer_linger_ms: z.number().int().optional(),
				producer_max_request_size: z.number().int().optional(),
				scheduled_rebalance_max_delay_ms: z.number().int().optional(),
				session_timeout_ms: z.number().int().optional(),
			})
			.optional(),
	}),
	'databases.listAvailableVersions': z.strictObject({ 'database-id': pathId }),
	'databases.startVersionUpgrade': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({ version: z.string() }),
	}),
	'tickets.listTickets': z.strictObject({
		subject: z.string().optional(),
		sub_uuid: z.string().optional(),
		sub_status: z.string().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'tickets.createTicket': z.strictObject({
		body: z.strictObject({
			subject: z.string(),
			description: z.string(),
			'sub-uuid': z.string().optional(),
			category: z.string().optional(),
			severity: z.string().optional(),
			severity_custom: z.string().optional(),
			attachments: z
				.array(z.strictObject({ filename: z.string(), file: z.string() }))
				.optional(),
		}),
	}),
	'tickets.requestSmtpPortUnblock': z.strictObject({
		body: z.strictObject({
			nature: z.string(),
			volume: z.string(),
			type: z.string(),
			signature: z.string(),
		}),
	}),
	'tickets.getTicketsSeverityOptions': z.strictObject({}),
	'tickets.getTicket': z.strictObject({ reference: pathId }),
	'tickets.closeTicket': z.strictObject({ reference: pathId }),
	'tickets.resolveTicket': z.strictObject({ reference: pathId }),
	'tickets.createTaxExemptionRequest': z.strictObject({
		body: z.strictObject({
			tax_id: z.string(),
			signature: z.string(),
			attachments: z
				.array(z.strictObject({ filename: z.string(), data: z.string() }))
				.optional(),
		}),
	}),
	'tickets.listTicketReplies': z.strictObject({
		reference: pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'tickets.reviewTicketReply': z.strictObject({
		reference: pathId,
		'ticket-reply-index': pathId,
		body: z.strictObject({ comment: z.string(), rating: z.number() }),
	}),
	'tickets.getTicketReplyAttachment': z.strictObject({
		reference: pathId,
		'ticket-reply-index': pathId,
		'ticket-attachment-index': pathId,
	}),
	'vfs.listRegions': z.strictObject({}),
	'vfs.listVFS': z.strictObject({}),
	'vfs.createVFS': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			label: z.string(),
			storage_size: z.strictObject({ gb: z.number().int() }),
			disk_type: z.enum(['nvme']).optional(),
			tags: z.array(z.string()).optional(),
		}),
	}),
	'vfs.getVFS': z.strictObject({ vfs_id: pathId }),
	'vfs.updateVFS': z.strictObject({
		vfs_id: pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				storage_size: z.strictObject({ gb: z.number().int() }).optional(),
			})
			.optional(),
	}),
	'vfs.deleteVFS': z.strictObject({ vfs_id: pathId }),
	'vfs.listVFSAttachments': z.strictObject({ vfs_id: pathId }),
	'vfs.createVFSAttachment': z.strictObject({ vfs_id: pathId, vps_id: pathId }),
	'vfs.getVFSAttachment': z.strictObject({ vfs_id: pathId, vps_id: pathId }),
	'vfs.deleteVFSAttachment': z.strictObject({ vfs_id: pathId, vps_id: pathId }),
	'policies.listIamPolicies': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'policies.createIamPolicy': z.strictObject({
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				policy_document: z.record(z.string(), z.json()).optional(),
				version: z.string().optional(),
			})
			.optional(),
	}),
	'policies.getIamPolicy': z.strictObject({ id: pathId }),
	'policies.updateIamPolicy': z.strictObject({
		id: pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				policy_document: z.record(z.string(), z.json()).optional(),
			})
			.optional(),
	}),
	'policies.deleteIamPolicy': z.strictObject({ id: pathId }),
	'policies.restoreIamPolicy': z.strictObject({ id: pathId }),
	'policies.listIamPolicyGroups': z.strictObject({
		policy_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'policies.attachIamGroupToPolicy': z.strictObject({
		policy_id: pathId,
		group_id: pathId,
	}),
	'policies.detachIamGroupFromPolicy': z.strictObject({
		policy_id: pathId,
		group_id: pathId,
	}),
	'policies.listIamPolicyUsers': z.strictObject({
		policy_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'policies.attachIamUserToPolicy': z.strictObject({
		policy_id: pathId,
		user_id: pathId,
	}),
	'policies.detachIamUserFromPolicy': z.strictObject({
		policy_id: pathId,
		user_id: pathId,
	}),
	'roles.listIamRoles': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'roles.createIamRole': z.strictObject({
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				role_type: z.string().optional(),
				max_session_duration: z.number().int().optional(),
			})
			.optional(),
	}),
	'roles.getIamRole': z.strictObject({ id: pathId }),
	'roles.updateIamRole': z.strictObject({
		id: pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				role_type: z.string().optional(),
				max_session_duration: z.number().int().optional(),
			})
			.optional(),
	}),
	'roles.deleteIamRole': z.strictObject({ id: pathId }),
	'roles.restoreIamRole': z.strictObject({ id: pathId }),
	'roles.listIamRoleGroups': z.strictObject({
		role_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'roles.assignIamGroupToRole': z.strictObject({
		role_id: pathId,
		group_id: pathId,
	}),
	'roles.removeIamGroupFromRole': z.strictObject({
		role_id: pathId,
		group_id: pathId,
	}),
	'roles.listIamRoleUsers': z.strictObject({
		role_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'roles.assignIamUserToRole': z.strictObject({
		role_id: pathId,
		user_id: pathId,
	}),
	'roles.removeIamUserFromRole': z.strictObject({
		role_id: pathId,
		user_id: pathId,
	}),
	'roles.listIamRolePolicies': z.strictObject({
		role_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'roles.assignIamPolicyToRole': z.strictObject({
		role_id: pathId,
		policy_id: pathId,
	}),
	'roles.removeIamPolicyFromRole': z.strictObject({
		role_id: pathId,
		policy_id: pathId,
	}),
	'groups.listIamGroups': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'groups.createIamGroup': z.strictObject({
		body: z
			.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
			})
			.optional(),
	}),
	'groups.getIamGroup': z.strictObject({
		id: pathId,
		show_last_activity: z.boolean().optional(),
	}),
	'groups.updateIamGroup': z.strictObject({
		id: pathId,
		body: z
			.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
			})
			.optional(),
	}),
	'groups.deleteIamGroup': z.strictObject({ id: pathId }),
	'groups.listIamGroupMembers': z.strictObject({
		group_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'groups.addIamGroupMember': z.strictObject({
		group_id: pathId,
		body: z.strictObject({ display_name: z.string().optional() }).optional(),
	}),
	'groups.getIamGroupMember': z.strictObject({ group_id: pathId, id: pathId }),
	'groups.removeIamGroupMember': z.strictObject({
		group_id: pathId,
		id: pathId,
	}),
	'groups.restoreIamGroupMember': z.strictObject({
		group_id: pathId,
		id: pathId,
	}),
	'groups.listIamGroupRoles': z.strictObject({
		id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'groups.listIamGroupPolicies': z.strictObject({
		id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'users.listIamCurrentUserGroups': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'users.listIamCurrentUserRoles': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'users.listIamCurrentUserPolicies': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'users.listIamUserGroups': z.strictObject({
		user_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
};
export const vultrEndpointOutputSchemas = {
	'cdns.listPullzones': z.looseObject({
		pull_zones: z.array(
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'cdns.createPullzone': z.looseObject({
		pull_zone: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			origin_scheme: z.string().nullish(),
			origin_domain: z.string().nullish(),
			cdn_url: z.string().nullish(),
			vanity_domain: z.string().nullish(),
			cache_size: numeric.nullish(),
			requests: numeric.nullish(),
			in_bytes: numeric.nullish(),
			out_bytes: numeric.nullish(),
			packets_per_sec: numeric.nullish(),
			last_purge: z.string().nullish(),
			cors: z.boolean().nullish(),
			gzip: z.boolean().nullish(),
			block_ai: z.boolean().nullish(),
			block_bad_bots: z.boolean().nullish(),
			regions: z.array(z.json()).nullish(),
		}),
	}),
	'cdns.getPullzone': z.looseObject({
		pull_zone: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			origin_scheme: z.string().nullish(),
			origin_domain: z.string().nullish(),
			cdn_url: z.string().nullish(),
			vanity_domain: z.string().nullish(),
			cache_size: numeric.nullish(),
			requests: numeric.nullish(),
			in_bytes: numeric.nullish(),
			out_bytes: numeric.nullish(),
			packets_per_sec: numeric.nullish(),
			last_purge: z.string().nullish(),
			cors: z.boolean().nullish(),
			gzip: z.boolean().nullish(),
			block_ai: z.boolean().nullish(),
			block_bad_bots: z.boolean().nullish(),
			regions: z.array(z.json()).nullish(),
		}),
	}),
	'cdns.updatePullzone': z.looseObject({
		pull_zone: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			origin_scheme: z.string().nullish(),
			origin_domain: z.string().nullish(),
			cdn_url: z.string().nullish(),
			vanity_domain: z.string().nullish(),
			cache_size: numeric.nullish(),
			requests: numeric.nullish(),
			in_bytes: numeric.nullish(),
			out_bytes: numeric.nullish(),
			packets_per_sec: numeric.nullish(),
			last_purge: z.string().nullish(),
			cors: z.boolean().nullish(),
			gzip: z.boolean().nullish(),
			block_ai: z.boolean().nullish(),
			block_bad_bots: z.boolean().nullish(),
			regions: z.array(z.json()).nullish(),
		}),
	}),
	'cdns.deletePullzone': z.null(),
	'cdns.purgePullzone': z.array(z.json()),
	'cdns.getPullzoneMetadata': z.looseObject({ ips: z.array(z.string()) }),
	'cdns.listPushzones': z.looseObject({
		push_zones: z.array(
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'cdns.createPushzone': z.looseObject({
		push_zone: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			cdn_url: z.string().nullish(),
			vanity_domain: z.string().nullish(),
			cache_size: numeric.nullish(),
			requests: numeric.nullish(),
			in_bytes: numeric.nullish(),
			out_bytes: numeric.nullish(),
			packets_per_sec: numeric.nullish(),
			cors: z.boolean().nullish(),
			gzip: z.boolean().nullish(),
			block_ai: z.boolean().nullish(),
			block_bad_bots: z.boolean().nullish(),
			regions: z.array(z.json()).nullish(),
		}),
	}),
	'cdns.getPushzone': z.looseObject({
		push_zone: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			cdn_url: z.string().nullish(),
			vanity_domain: z.string().nullish(),
			cache_size: numeric.nullish(),
			requests: numeric.nullish(),
			in_bytes: numeric.nullish(),
			out_bytes: numeric.nullish(),
			packets_per_sec: numeric.nullish(),
			cors: z.boolean().nullish(),
			gzip: z.boolean().nullish(),
			block_ai: z.boolean().nullish(),
			block_bad_bots: z.boolean().nullish(),
			regions: z.array(z.json()).nullish(),
		}),
	}),
	'cdns.updatePushzone': z.looseObject({
		push_zone: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			cdn_url: z.string().nullish(),
			vanity_domain: z.string().nullish(),
			cache_size: numeric.nullish(),
			requests: numeric.nullish(),
			in_bytes: numeric.nullish(),
			out_bytes: numeric.nullish(),
			packets_per_sec: numeric.nullish(),
			cors: z.boolean().nullish(),
			gzip: z.boolean().nullish(),
			block_ai: z.boolean().nullish(),
			block_bad_bots: z.boolean().nullish(),
			regions: z.array(z.json()).nullish(),
		}),
	}),
	'cdns.deletePushzone': z.null(),
	'cdns.getPushzoneMetadata': z.looseObject({ ips: z.array(z.string()) }),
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
			z.looseObject({ id: z.string().nullish(), region: z.string().nullish() }),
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
				id: z.string().nullish(),
				type: z.string().nullish(),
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
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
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
			public_ips: z.array(z.string()).nullish(),
			public_ips_v6: z.array(z.string()).nullish(),
			private_ips: z.array(z.string()).nullish(),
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
			public_ips: z.array(z.string()).nullish(),
			public_ips_v6: z.array(z.string()).nullish(),
			private_ips: z.array(z.string()).nullish(),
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
			public_ips: z.array(z.string()).nullish(),
			public_ips_v6: z.array(z.string()).nullish(),
			private_ips: z.array(z.string()).nullish(),
			billing: z.looseObject({}).nullish(),
		}),
	}),
	'vpcs.deleteNatGateway': z.null(),
	'vpcs.listNatGatewayFirewallRules': z.looseObject({
		firewall_rules: z.array(z.looseObject({ id: z.string().nullish() })),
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
			port: z.union([z.string(), numeric]).nullish(),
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
			port: z.union([z.string(), numeric]).nullish(),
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
			port: z.union([z.string(), numeric]).nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayFirewallRule': z.null(),
	'vpcs.listNatGatewayPortForwardingRules': z.looseObject({
		port_forwarding_rules: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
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
			z.looseObject({ id: z.string().nullish(), ip: z.string().nullish() }),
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
		dns_overrides: z.array(z.looseObject({ id: z.string().nullish() })),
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
	'users.getUser': z.looseObject({
		user: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			api_enabled: z.boolean().nullish(),
			email: z.string().nullish(),
			acls: z.array(z.string()).nullish(),
			invited_by: z.string().nullish(),
			invited_on: z.string().nullish(),
			invite_accepted: z.boolean().nullish(),
			service_user: z.boolean().nullish(),
			status: z.json().nullish(),
			last_activity: z.string().nullish(),
		}),
	}),
	'users.deleteUser': z.null(),
	'users.updateUser': z.null(),
	'users.getUserIpWhitelistEntry': z.looseObject({
		ip_whitelist_entry: z.looseObject({
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			date_added: z.string().nullish(),
			ip_type: z.string().nullish(),
		}),
	}),
	'users.listUserIpWhitelist': z.looseObject({
		ip_whitelist: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'users.addUserIpWhitelist': z.null(),
	'users.removeUserIpWhitelist': z.null(),
	'users.listUserApiKeys': z.record(z.string(), z.json()),
	'users.getUserApiKey': z.record(z.string(), z.json()),
	'users.deleteUserApiKey': z.null(),
	'users.listUsers': z.looseObject({
		users: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'users.createUser': z.looseObject({
		user: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			api_enabled: z.boolean().nullish(),
			email: z.string().nullish(),
			acls: z.array(z.string()).nullish(),
			invited_by: z.string().nullish(),
			invited_on: z.string().nullish(),
			invite_accepted: z.boolean().nullish(),
			service_user: z.boolean().nullish(),
			status: z.json().nullish(),
			last_activity: z.string().nullish(),
		}),
	}),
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
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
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
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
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
			z.looseObject({ id: z.string().nullish(), region: z.string().nullish() }),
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
			z.looseObject({ id: numeric.nullish(), name: z.string().nullish() }),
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
				id: numeric.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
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
		variables: z.array(z.looseObject({ name: z.string().nullish() })),
	}),
	'account.get': z.looseObject({
		account: z.looseObject({
			name: z.string().nullish(),
			email: z.string().nullish(),
			acls: z.array(z.string()).nullish(),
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
				id: z.string().nullish(),
				type: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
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
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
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
				id: z.string().nullish(),
				status: z.string().nullish(),
				region: z.string().nullish(),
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
				id: z.string().nullish(),
				state: z.string().nullish(),
				region: z.string().nullish(),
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
		firewall_groups: z.array(z.looseObject({ id: z.string().nullish() })),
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
			z.looseObject({ id: numeric.nullish(), type: z.string().nullish() }),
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
			port: z.union([z.string(), numeric]).nullish(),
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
			port: z.union([z.string(), numeric]).nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			source: z.string().nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'iso.listIsos': z.looseObject({
		isos: z.array(
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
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
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'objectStorage.listObjectStorages': z.looseObject({
		object_storages: z.array(
			z.looseObject({
				id: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'objectStorage.createObjectStorage': z.looseObject({
		object_storage: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			cluster_id: numeric.nullish(),
			region: z.string().nullish(),
			label: z.string().nullish(),
			status: z.string().nullish(),
			s3_hostname: z.string().nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'objectStorage.getObjectStorage': z.looseObject({
		object_storage: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			cluster_id: numeric.nullish(),
			region: z.string().nullish(),
			label: z.string().nullish(),
			status: z.string().nullish(),
			s3_hostname: z.string().nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'objectStorage.deleteObjectStorage': z.null(),
	'objectStorage.updateObjectStorage': z.null(),
	'objectStorage.deleteObjectStorageBucket': z.null(),
	'objectStorage.deleteObjectStorageBucketLifecyclePolicy': z.null(),
	'objectStorage.listObjectStorageClusters': z.looseObject({
		clusters: z.array(
			z.looseObject({ id: numeric.nullish(), region: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'objectStorage.listObjectStorageTiers': z.looseObject({
		tiers: z.array(z.looseObject({ id: numeric.nullish() })),
	}),
	'objectStorage.listObjectStorageClusterTiers': z.looseObject({
		tiers: z.array(z.looseObject({ id: numeric.nullish() })),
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
					id: z.string().nullish(),
					status: z.string().nullish(),
					region: z.string().nullish(),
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
				id: z.string().nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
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
		regions: z.array(z.looseObject({ id: z.string().nullish() })),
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
				id: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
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
			instances: z.array(z.string()).nullish(),
			firewall_rules: z.array(z.json()).nullish(),
			node_ips: z.looseObject({}).nullish(),
			auto_ssl: z.looseObject({}).nullish(),
			global_parent_id: z.string().nullish(),
			global_regions: z.array(z.json()).nullish(),
			global_children_ids: z.array(z.string()).nullish(),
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
			instances: z.array(z.string()).nullish(),
			firewall_rules: z.array(z.json()).nullish(),
			node_ips: z.looseObject({}).nullish(),
			auto_ssl: z.looseObject({}).nullish(),
			global_parent_id: z.string().nullish(),
			global_regions: z.array(z.json()).nullish(),
			global_children_ids: z.array(z.string()).nullish(),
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
		forwarding_rules: z.array(z.looseObject({ id: z.string().nullish() })),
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
		ipv6: z.array(z.looseObject({ ip: z.string().nullish() })).nullish(),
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
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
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
				z.looseObject({ id: z.string().nullish(), type: z.string().nullish() }),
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
				z.looseObject({ id: z.string().nullish(), type: z.string().nullish() }),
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
				id: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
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
				tags: z.array(z.string()).nullish(),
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
				tags: z.array(z.string()).nullish(),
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
			tags: z.array(z.string()).nullish(),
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
			tags: z.array(z.string()).nullish(),
			user_scheme: z.string().nullish(),
			hostname: z.string().nullish(),
			vserial: z.string().nullish(),
		}),
	}),
	'bareMetals.deleteBaremetal': z.null(),
	'bareMetals.getIpv4Baremetal': z.looseObject({
		ipv4s: z.array(
			z.looseObject({ ip: z.string().nullish(), type: z.string().nullish() }),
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
			z.looseObject({ ip: z.string().nullish(), type: z.string().nullish() }),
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
		reverse_ipv6s: z.array(z.looseObject({ ip: z.string().nullish() })),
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
			tags: z.array(z.string()).nullish(),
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
				id: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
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
			features: z.array(z.string()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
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
			features: z.array(z.string()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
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
			features: z.array(z.string()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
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
			features: z.array(z.string()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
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
		vpcs: z.array(z.looseObject({ id: z.string().nullish() })),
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
			z.looseObject({ ip: z.string().nullish(), type: z.string().nullish() }),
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
			z.looseObject({ ip: z.string().nullish(), type: z.string().nullish() }),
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
		reverse_ipv6s: z.array(z.looseObject({ ip: z.string().nullish() })),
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
		vpcs: z.array(z.looseObject({ id: z.string().nullish() })),
	}),
	'loadBalancers.listLoadbalancerFirewallRules': z.looseObject({
		firewall_rules: z.array(z.looseObject({ id: z.string().nullish() })),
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
	'kubernetes.createKubernetesCluster': z.looseObject({
		vke_cluster: z.looseObject({
			id: z.string().nullish(),
			firewall_group_id: z.string().nullish(),
			label: z.string().nullish(),
			date_created: z.string().nullish(),
			cluster_subnet: z.string().nullish(),
			service_subnet: z.string().nullish(),
			ip: z.string().nullish(),
			endpoint: z.string().nullish(),
			version: z.string().nullish(),
			region: z.string().nullish(),
			status: z.string().nullish(),
			ha_controlplanes: z.boolean().nullish(),
			oidc: z.looseObject({}).nullish(),
			node_pools: z.array(z.json()).nullish(),
			vpcs: z.array(z.json()).nullish(),
		}),
	}),
	'kubernetes.listKubernetesClusters': z.looseObject({
		vke_clusters: z.array(
			z.looseObject({
				id: z.string().nullish(),
				ip: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
	}),
	'kubernetes.getKubernetesClusters': z.looseObject({
		vke_cluster: z.looseObject({
			id: z.string().nullish(),
			firewall_group_id: z.string().nullish(),
			label: z.string().nullish(),
			date_created: z.string().nullish(),
			cluster_subnet: z.string().nullish(),
			service_subnet: z.string().nullish(),
			ip: z.string().nullish(),
			endpoint: z.string().nullish(),
			version: z.string().nullish(),
			region: z.string().nullish(),
			status: z.string().nullish(),
			ha_controlplanes: z.boolean().nullish(),
			oidc: z.looseObject({}).nullish(),
			node_pools: z.array(z.json()).nullish(),
			vpcs: z.array(z.json()).nullish(),
		}),
	}),
	'kubernetes.updateKubernetesCluster': z.null(),
	'kubernetes.deleteKubernetesCluster': z.null(),
	'kubernetes.deleteKubernetesClusterVkeIdDeleteWithLinkedResources': z.null(),
	'kubernetes.getKubernetesResources': z.looseObject({
		resources: z.looseObject({
			block_storage: z.array(z.json()).nullish(),
			load_balancer: z.array(z.json()).nullish(),
		}),
	}),
	'kubernetes.listKubernetesNodes': z.looseObject({
		worker_nodes: z.array(
			z.looseObject({
				id: z.string().nullish(),
				ip: z.string().nullish(),
				status: z.string().nullish(),
				region: z.string().nullish(),
			}),
		),
	}),
	'kubernetes.getKubernetesAvailableUpgrades': z.looseObject({
		available_upgrades: z.array(z.string()),
	}),
	'kubernetes.listKubernetesApplications': z.looseObject({
		apps: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'kubernetes.createKubernetesClusterApplication': z.looseObject({
		app_deployment: z.looseObject({
			id: z.string().nullish(),
			app_id: z.string().nullish(),
			app_name: z.string().nullish(),
			version: z.string().nullish(),
			status: z.string().nullish(),
			status_reason: z.string().nullish(),
			timeout: z.string().nullish(),
			config: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
		}),
	}),
	'kubernetes.listKubernetesClusterApplications': z.looseObject({
		app_deployments: z.array(
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		),
	}),
	'kubernetes.getKubernetesClusterApplication': z.looseObject({
		app_deployment: z.looseObject({
			id: z.string().nullish(),
			app_id: z.string().nullish(),
			app_name: z.string().nullish(),
			version: z.string().nullish(),
			status: z.string().nullish(),
			status_reason: z.string().nullish(),
			timeout: z.string().nullish(),
			config: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
		}),
	}),
	'kubernetes.deleteKubernetesClusterApplication': z.null(),
	'kubernetes.upgradeKubernetesClusterApplication': z.null(),
	'kubernetes.createNodepools': z.looseObject({
		node_pool: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			plan: z.string().nullish(),
			status: z.string().nullish(),
			node_quantity: numeric.nullish(),
			nodes: z.array(z.json()).nullish(),
			date_updated: z.string().nullish(),
			auto_scaler: z.boolean().nullish(),
			vpc_only: z.boolean().nullish(),
			allow_forced_replacement: z.boolean().nullish(),
			min_nodes: numeric.nullish(),
			max_nodes: z.json().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			taints: z.array(z.json()).nullish(),
		}),
	}),
	'kubernetes.getNodepools': z.looseObject({
		node_pools: z.array(
			z.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				labels: z.json().nullish(),
			}),
		),
	}),
	'kubernetes.getNodepool': z.looseObject({
		node_pool: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			plan: z.string().nullish(),
			status: z.string().nullish(),
			node_quantity: numeric.nullish(),
			nodes: z.array(z.json()).nullish(),
			date_updated: z.string().nullish(),
			auto_scaler: z.boolean().nullish(),
			vpc_only: z.boolean().nullish(),
			allow_forced_replacement: z.boolean().nullish(),
			min_nodes: numeric.nullish(),
			max_nodes: z.json().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			taints: z.array(z.json()).nullish(),
		}),
	}),
	'kubernetes.updateNodepool': z.looseObject({
		node_pool: z.looseObject({
			id: z.string().nullish(),
			date_created: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			plan: z.string().nullish(),
			status: z.string().nullish(),
			node_quantity: numeric.nullish(),
			nodes: z.array(z.json()).nullish(),
			date_updated: z.string().nullish(),
			auto_scaler: z.boolean().nullish(),
			vpc_only: z.boolean().nullish(),
			allow_forced_replacement: z.boolean().nullish(),
			min_nodes: numeric.nullish(),
			max_nodes: z.json().nullish(),
			labels: z.record(z.string(), z.json()).nullish(),
			taints: z.array(z.json()).nullish(),
		}),
	}),
	'kubernetes.deleteNodepool': z.null(),
	'kubernetes.listNodepoolLabels': z.looseObject({
		labels: z.looseObject({
			id: z.string().nullish(),
			key: z.string().nullish(),
			value: z.string().nullish(),
		}),
	}),
	'kubernetes.createNodepoolLabel': z.looseObject({
		label: z.looseObject({
			id: z.string().nullish(),
			key: z.string().nullish(),
			value: z.string().nullish(),
		}),
	}),
	'kubernetes.readNodepoolLabel': z.looseObject({
		label: z.looseObject({
			id: z.string().nullish(),
			key: z.string().nullish(),
			value: z.string().nullish(),
		}),
	}),
	'kubernetes.deleteNodepoolLabel': z.null(),
	'kubernetes.listNodepoolTaints': z.looseObject({
		taints: z.looseObject({
			id: z.string().nullish(),
			key: z.string().nullish(),
			value: z.string().nullish(),
			effect: z.string().nullish(),
		}),
	}),
	'kubernetes.createNodepoolTaint': z.looseObject({
		taint: z.looseObject({
			id: z.string().nullish(),
			key: z.string().nullish(),
			value: z.string().nullish(),
			effect: z.string().nullish(),
		}),
	}),
	'kubernetes.readNodepoolTaint': z.looseObject({
		taint: z.looseObject({
			id: z.string().nullish(),
			key: z.string().nullish(),
			value: z.string().nullish(),
			effect: z.string().nullish(),
		}),
	}),
	'kubernetes.deleteNodepoolTaint': z.null(),
	'kubernetes.listNodepoolNodes': z.looseObject({
		worker_nodes: z.array(
			z.looseObject({
				id: z.string().nullish(),
				ip: z.string().nullish(),
				status: z.string().nullish(),
				region: z.string().nullish(),
			}),
		),
	}),
	'kubernetes.deleteNodepoolInstance': z.null(),
	'kubernetes.recycleNodepoolInstance': z.null(),
	'kubernetes.getKubernetesVersions': z.looseObject({
		versions: z.array(z.string()),
	}),
	'billing.listBillingHistory': z.looseObject({
		billing_history: z.array(
			z.looseObject({ id: numeric.nullish(), type: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'billing.listInvoices': z.looseObject({
		billing_invoices: z.array(z.looseObject({ id: numeric.nullish() })),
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
			z.looseObject({ id: numeric.nullish(), type: z.string().nullish() }),
		),
	}),
	'databases.listDatabasePlans': z.looseObject({
		plans: z.array(
			z.looseObject({ id: z.string().nullish(), type: z.string().nullish() }),
		),
	}),
	'databases.availableServices': z.union([
		z.looseObject({ databases: z.array(z.looseObject({})) }),
		z.record(z.string(), z.array(z.string())),
	]),
	'databases.listDatabases': z.looseObject({
		databases: z.array(
			z.looseObject({
				id: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		meta: z.looseObject({ total: numeric.nullish() }).nullish(),
	}),
	'databases.createDatabase': z.looseObject({
		database: z.looseObject({
			id: z.string().nullish(),
			parent_id: z.string().nullish(),
			date_created: z.string().nullish(),
			plan: z.string().nullish(),
			plan_disk: numeric.nullish(),
			plan_ram: numeric.nullish(),
			plan_vcpus: numeric.nullish(),
			plan_replicas: numeric.nullish(),
			plan_brokers: numeric.nullish(),
			plan_price: numeric.nullish(),
			region: z.string().nullish(),
			database_engine: z.string().nullish(),
			database_engine_version: z.union([z.string(), z.number()]).nullish(),
			vpc_id: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			dbname: z.string().nullish(),
			host: z.string().nullish(),
			public_host: z.string().nullish(),
			user: z.string().nullish(),
			access_cert: z.string().nullish(),
			port: z.union([z.string(), numeric]).nullish(),
			sasl_port: z.union([z.string(), numeric]).nullish(),
			enable_kafka_rest: z.boolean().nullish(),
			kafka_rest_uri: z.boolean().nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.boolean().nullish(),
			enable_kafka_connect: z.boolean().nullish(),
			kafka_private_access: z.boolean().nullish(),
			maintenance_dow: z.string().nullish(),
			maintenance_time: z.string().nullish(),
			backup_hour: z.string().nullish(),
			backup_minute: z.string().nullish(),
			latest_backup: z.string().nullish(),
			pending_charges: numeric.nullish(),
			trusted_ips: z.array(z.string()).nullish(),
			ca_certificate: z.string().nullish(),
			mysql_binlog_retention_period: numeric.nullish(),
			mysql_sql_modes: z.array(z.string()).nullish(),
			mysql_require_primary_key: z.boolean().nullish(),
			mysql_slow_query_log: z.boolean().nullish(),
			mysql_long_query_time: numeric.nullish(),
			pg_available_extensions: z.array(z.json()).nullish(),
			redis_eviction_policy: z.string().nullish(),
			eviction_policy: z.string().nullish(),
			cluster_time_zone: z.string().nullish(),
			read_replicas: z.array(z.json()).nullish(),
		}),
	}),
	'databases.getDatabase': z.looseObject({
		database: z.looseObject({
			id: z.string().nullish(),
			parent_id: z.string().nullish(),
			date_created: z.string().nullish(),
			plan: z.string().nullish(),
			plan_disk: numeric.nullish(),
			plan_ram: numeric.nullish(),
			plan_vcpus: numeric.nullish(),
			plan_replicas: numeric.nullish(),
			plan_brokers: numeric.nullish(),
			plan_price: numeric.nullish(),
			region: z.string().nullish(),
			database_engine: z.string().nullish(),
			database_engine_version: z.union([z.string(), z.number()]).nullish(),
			vpc_id: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			dbname: z.string().nullish(),
			host: z.string().nullish(),
			public_host: z.string().nullish(),
			user: z.string().nullish(),
			access_cert: z.string().nullish(),
			port: z.union([z.string(), numeric]).nullish(),
			sasl_port: z.union([z.string(), numeric]).nullish(),
			enable_kafka_rest: z.boolean().nullish(),
			kafka_rest_uri: z.boolean().nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.boolean().nullish(),
			enable_kafka_connect: z.boolean().nullish(),
			kafka_private_access: z.boolean().nullish(),
			maintenance_dow: z.string().nullish(),
			maintenance_time: z.string().nullish(),
			backup_hour: z.string().nullish(),
			backup_minute: z.string().nullish(),
			latest_backup: z.string().nullish(),
			pending_charges: numeric.nullish(),
			trusted_ips: z.array(z.string()).nullish(),
			ca_certificate: z.string().nullish(),
			mysql_binlog_retention_period: numeric.nullish(),
			mysql_sql_modes: z.array(z.string()).nullish(),
			mysql_require_primary_key: z.boolean().nullish(),
			mysql_slow_query_log: z.boolean().nullish(),
			mysql_long_query_time: numeric.nullish(),
			pg_available_extensions: z.array(z.json()).nullish(),
			redis_eviction_policy: z.string().nullish(),
			eviction_policy: z.string().nullish(),
			cluster_time_zone: z.string().nullish(),
			read_replicas: z.array(z.json()).nullish(),
		}),
	}),
	'databases.updateDatabase': z.looseObject({
		database: z.looseObject({
			id: z.string().nullish(),
			parent_id: z.string().nullish(),
			date_created: z.string().nullish(),
			plan: z.string().nullish(),
			plan_disk: numeric.nullish(),
			plan_ram: numeric.nullish(),
			plan_vcpus: numeric.nullish(),
			plan_replicas: numeric.nullish(),
			plan_brokers: numeric.nullish(),
			plan_price: numeric.nullish(),
			region: z.string().nullish(),
			database_engine: z.string().nullish(),
			database_engine_version: z.union([z.string(), z.number()]).nullish(),
			vpc_id: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			dbname: z.string().nullish(),
			host: z.string().nullish(),
			public_host: z.string().nullish(),
			user: z.string().nullish(),
			access_cert: z.string().nullish(),
			port: z.union([z.string(), numeric]).nullish(),
			sasl_port: z.union([z.string(), numeric]).nullish(),
			enable_kafka_rest: z.boolean().nullish(),
			kafka_rest_uri: z.boolean().nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.boolean().nullish(),
			enable_kafka_connect: z.boolean().nullish(),
			kafka_private_access: z.boolean().nullish(),
			maintenance_dow: z.string().nullish(),
			maintenance_time: z.string().nullish(),
			backup_hour: z.string().nullish(),
			backup_minute: z.string().nullish(),
			latest_backup: z.string().nullish(),
			pending_charges: numeric.nullish(),
			trusted_ips: z.array(z.string()).nullish(),
			ca_certificate: z.string().nullish(),
			mysql_binlog_retention_period: numeric.nullish(),
			mysql_sql_modes: z.array(z.string()).nullish(),
			mysql_require_primary_key: z.boolean().nullish(),
			mysql_slow_query_log: z.boolean().nullish(),
			mysql_long_query_time: numeric.nullish(),
			pg_available_extensions: z.array(z.json()).nullish(),
			redis_eviction_policy: z.string().nullish(),
			eviction_policy: z.string().nullish(),
			cluster_time_zone: z.string().nullish(),
			read_replicas: z.array(z.json()).nullish(),
		}),
	}),
	'databases.deleteDatabase': z.null(),
	'databases.getDatabaseUsage': z.looseObject({
		usage: z.looseObject({
			disk: z.looseObject({}).nullish(),
			memory: z.looseObject({}).nullish(),
			cpu: z.looseObject({}).nullish(),
		}),
	}),
	'databases.listDatabaseUsers': z.looseObject({
		users: z.array(z.looseObject({})),
		meta: z.looseObject({ total: numeric.nullish() }).nullish(),
	}),
	'databases.createDatabaseUser': z.looseObject({
		user: z.looseObject({
			username: z.string().nullish(),
			encryption: z.string().nullish(),
			access_control: z.looseObject({}).nullish(),
			permission: z.string().nullish(),
			access_cert: z.string().nullish(),
		}),
	}),
	'databases.getDatabaseUser': z.looseObject({
		user: z.looseObject({
			username: z.string().nullish(),
			encryption: z.string().nullish(),
			access_control: z.looseObject({}).nullish(),
			permission: z.string().nullish(),
			access_cert: z.string().nullish(),
		}),
	}),
	'databases.updateDatabaseUser': z.looseObject({
		user: z.looseObject({
			username: z.string().nullish(),
			encryption: z.string().nullish(),
			access_control: z.looseObject({}).nullish(),
			permission: z.string().nullish(),
			access_cert: z.string().nullish(),
		}),
	}),
	'databases.deleteDatabaseUser': z.null(),
	'databases.setDatabaseUserAcl': z.looseObject({
		user: z.looseObject({
			username: z.string().nullish(),
			encryption: z.string().nullish(),
			access_control: z.looseObject({}).nullish(),
			permission: z.string().nullish(),
			access_cert: z.string().nullish(),
		}),
	}),
	'databases.listDatabaseDbs': z.looseObject({
		dbs: z.array(z.looseObject({ name: z.string().nullish() })),
		meta: z.looseObject({ total: numeric.nullish() }).nullish(),
	}),
	'databases.createDatabaseDb': z.looseObject({
		db: z.looseObject({ name: z.string().nullish() }),
	}),
	'databases.getDatabaseDb': z.looseObject({
		db: z.looseObject({ name: z.string().nullish() }),
	}),
	'databases.deleteDatabaseDb': z.null(),
	'databases.listDatabaseTopics': z.looseObject({
		topics: z.array(z.looseObject({ name: z.string().nullish() })),
		meta: z.looseObject({ total: numeric.nullish() }).nullish(),
	}),
	'databases.createDatabaseTopic': z.looseObject({
		topic: z.looseObject({
			name: z.string().nullish(),
			partitions: numeric.nullish(),
			replication: numeric.nullish(),
			retention_hours: numeric.nullish(),
			retention_bytes: numeric.nullish(),
		}),
	}),
	'databases.getDatabaseTopic': z.looseObject({
		topic: z.looseObject({
			name: z.string().nullish(),
			partitions: numeric.nullish(),
			replication: numeric.nullish(),
			retention_hours: numeric.nullish(),
			retention_bytes: numeric.nullish(),
		}),
	}),
	'databases.updateDatabaseTopic': z.looseObject({
		topic: z.looseObject({
			name: z.string().nullish(),
			partitions: numeric.nullish(),
			replication: numeric.nullish(),
			retention_hours: numeric.nullish(),
			retention_bytes: numeric.nullish(),
		}),
	}),
	'databases.deleteDatabaseTopic': z.null(),
	'databases.listDatabaseQuotas': z.looseObject({
		quotas: z.array(z.looseObject({})),
		meta: z.looseObject({ total: numeric.nullish() }).nullish(),
	}),
	'databases.createDatabaseQuota': z.looseObject({
		quota: z.looseObject({
			client_id: z.string().nullish(),
			user: z.string().nullish(),
			consumer_byte_rate: numeric.nullish(),
			producer_byte_rate: numeric.nullish(),
			request_percentage: numeric.nullish(),
		}),
	}),
	'databases.getDatabaseQuota': z.looseObject({
		quota: z.looseObject({
			client_id: z.string().nullish(),
			user: z.string().nullish(),
			consumer_byte_rate: numeric.nullish(),
			producer_byte_rate: numeric.nullish(),
			request_percentage: numeric.nullish(),
		}),
	}),
	'databases.updateDatabaseQuota': z.looseObject({
		quota: z.looseObject({
			client_id: z.string().nullish(),
			user: z.string().nullish(),
			consumer_byte_rate: numeric.nullish(),
			producer_byte_rate: numeric.nullish(),
			request_percentage: numeric.nullish(),
		}),
	}),
	'databases.deleteDatabaseQuota': z.null(),
	'databases.listDatabaseAvailableConnectors': z.looseObject({
		available_connectors: z.array(
			z.looseObject({ type: z.string().nullish() }),
		),
	}),
	'databases.getDatabaseConnectorConfigurationSchema': z.looseObject({
		configuration_schema: z.array(
			z.looseObject({ name: z.string().nullish(), type: z.string().nullish() }),
		),
	}),
	'databases.listDatabaseConnectors': z.looseObject({
		connectors: z.array(z.looseObject({ name: z.string().nullish() })),
		meta: z.looseObject({ total: numeric.nullish() }).nullish(),
	}),
	'databases.createDatabaseConnector': z.looseObject({
		connector: z.looseObject({
			name: z.string().nullish(),
			class: z.string().nullish(),
			plugin: z.looseObject({ type: z.string().nullish() }).nullish(),
			topics: z.string().nullish(),
			config: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'databases.getDatabaseConnector': z.looseObject({
		connector: z.looseObject({
			name: z.string().nullish(),
			class: z.string().nullish(),
			plugin: z.looseObject({ type: z.string().nullish() }).nullish(),
			topics: z.string().nullish(),
			config: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'databases.updateDatabaseConnector': z.looseObject({
		connector: z.looseObject({
			name: z.string().nullish(),
			class: z.string().nullish(),
			plugin: z.looseObject({ type: z.string().nullish() }).nullish(),
			topics: z.string().nullish(),
			config: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'databases.deleteDatabaseConnector': z.null(),
	'databases.getDatabaseConnectorStatus': z.looseObject({
		connector_status: z.looseObject({
			state: z.string().nullish(),
			tasks: z.array(z.json()).nullish(),
		}),
	}),
	'databases.restartDatabaseConnector': z.null(),
	'databases.pauseDatabaseConnector': z.null(),
	'databases.resumeDatabaseConnector': z.null(),
	'databases.restartDatabaseConnectorTask': z.null(),
	'databases.listMaintenanceUpdates': z.looseObject({
		available_updates: z.array(z.string()),
	}),
	'databases.startMaintenanceUpdates': z.looseObject({ message: z.string() }),
	'databases.listServiceAlerts': z.union([
		z.looseObject({
			alerts: z.looseObject({
				id: z.string().nullish(),
				message_id: z.string().nullish(),
				timestamp: z.string().nullish(),
				message_type: z.string().nullish(),
				description: z.string().nullish(),
				recommendation: z.string().nullish(),
				maintenance_scheduled: z.string().nullish(),
				resource_type: z.string().nullish(),
				table_count: numeric.nullish(),
			}),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
		z.looseObject({ alerts: z.array(z.looseObject({})) }),
	]),
	'databases.acknowledgeServiceAlert': z.null(),
	'databases.viewMigrationStatus': z.looseObject({
		migration: z.looseObject({
			status: z.string().nullish(),
			method: z.string().nullish(),
			error: z.string().nullish(),
		}),
	}),
	'databases.databaseStartMigration': z.looseObject({
		migration: z.looseObject({
			status: z.string().nullish(),
			method: z.string().nullish(),
			error: z.string().nullish(),
		}),
	}),
	'databases.databaseDetachMigration': z.null(),
	'databases.databaseAddReadReplica': z.looseObject({
		database: z.looseObject({
			id: z.string().nullish(),
			parent_id: z.string().nullish(),
			date_created: z.string().nullish(),
			plan: z.string().nullish(),
			plan_disk: numeric.nullish(),
			plan_ram: numeric.nullish(),
			plan_vcpus: numeric.nullish(),
			plan_replicas: numeric.nullish(),
			plan_brokers: numeric.nullish(),
			plan_price: numeric.nullish(),
			region: z.string().nullish(),
			database_engine: z.string().nullish(),
			database_engine_version: z.union([z.string(), z.number()]).nullish(),
			vpc_id: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			dbname: z.string().nullish(),
			host: z.string().nullish(),
			public_host: z.string().nullish(),
			user: z.string().nullish(),
			access_cert: z.string().nullish(),
			port: z.union([z.string(), numeric]).nullish(),
			sasl_port: z.union([z.string(), numeric]).nullish(),
			enable_kafka_rest: z.boolean().nullish(),
			kafka_rest_uri: z.boolean().nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.boolean().nullish(),
			enable_kafka_connect: z.boolean().nullish(),
			kafka_private_access: z.boolean().nullish(),
			maintenance_dow: z.string().nullish(),
			maintenance_time: z.string().nullish(),
			backup_hour: z.string().nullish(),
			backup_minute: z.string().nullish(),
			latest_backup: z.string().nullish(),
			pending_charges: numeric.nullish(),
			trusted_ips: z.array(z.string()).nullish(),
			ca_certificate: z.string().nullish(),
			mysql_binlog_retention_period: numeric.nullish(),
			mysql_sql_modes: z.array(z.string()).nullish(),
			mysql_require_primary_key: z.boolean().nullish(),
			mysql_slow_query_log: z.boolean().nullish(),
			mysql_long_query_time: numeric.nullish(),
			pg_available_extensions: z.array(z.json()).nullish(),
			redis_eviction_policy: z.string().nullish(),
			eviction_policy: z.string().nullish(),
			cluster_time_zone: z.string().nullish(),
			read_replicas: z.array(z.json()).nullish(),
		}),
	}),
	'databases.databasePromoteReadReplica': z.null(),
	'databases.getBackupInformation': z.looseObject({
		latest_backup: z.looseObject({
			date: z.string().nullish(),
			time: z.string().nullish(),
		}),
		oldest_backup: z
			.looseObject({ date: z.string().nullish(), time: z.string().nullish() })
			.nullish(),
	}),
	'databases.databaseRestoreFromBackup': z.looseObject({
		database: z.looseObject({
			id: z.string().nullish(),
			parent_id: z.string().nullish(),
			date_created: z.string().nullish(),
			plan: z.string().nullish(),
			plan_disk: numeric.nullish(),
			plan_ram: numeric.nullish(),
			plan_vcpus: numeric.nullish(),
			plan_replicas: numeric.nullish(),
			plan_brokers: numeric.nullish(),
			plan_price: numeric.nullish(),
			region: z.string().nullish(),
			database_engine: z.string().nullish(),
			database_engine_version: z.union([z.string(), z.number()]).nullish(),
			vpc_id: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			dbname: z.string().nullish(),
			host: z.string().nullish(),
			public_host: z.string().nullish(),
			user: z.string().nullish(),
			access_cert: z.string().nullish(),
			port: z.union([z.string(), numeric]).nullish(),
			sasl_port: z.union([z.string(), numeric]).nullish(),
			enable_kafka_rest: z.boolean().nullish(),
			kafka_rest_uri: z.boolean().nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.boolean().nullish(),
			enable_kafka_connect: z.boolean().nullish(),
			kafka_private_access: z.boolean().nullish(),
			maintenance_dow: z.string().nullish(),
			maintenance_time: z.string().nullish(),
			backup_hour: z.string().nullish(),
			backup_minute: z.string().nullish(),
			latest_backup: z.string().nullish(),
			pending_charges: numeric.nullish(),
			trusted_ips: z.array(z.string()).nullish(),
			ca_certificate: z.string().nullish(),
			mysql_binlog_retention_period: numeric.nullish(),
			mysql_sql_modes: z.array(z.string()).nullish(),
			mysql_require_primary_key: z.boolean().nullish(),
			mysql_slow_query_log: z.boolean().nullish(),
			mysql_long_query_time: numeric.nullish(),
			pg_available_extensions: z.array(z.json()).nullish(),
			redis_eviction_policy: z.string().nullish(),
			eviction_policy: z.string().nullish(),
			cluster_time_zone: z.string().nullish(),
			read_replicas: z.array(z.json()).nullish(),
		}),
	}),
	'databases.databaseFork': z.looseObject({
		database: z.looseObject({
			id: z.string().nullish(),
			parent_id: z.string().nullish(),
			date_created: z.string().nullish(),
			plan: z.string().nullish(),
			plan_disk: numeric.nullish(),
			plan_ram: numeric.nullish(),
			plan_vcpus: numeric.nullish(),
			plan_replicas: numeric.nullish(),
			plan_brokers: numeric.nullish(),
			plan_price: numeric.nullish(),
			region: z.string().nullish(),
			database_engine: z.string().nullish(),
			database_engine_version: z.union([z.string(), z.number()]).nullish(),
			vpc_id: z.string().nullish(),
			status: z.string().nullish(),
			label: z.string().nullish(),
			tag: z.string().nullish(),
			dbname: z.string().nullish(),
			host: z.string().nullish(),
			public_host: z.string().nullish(),
			user: z.string().nullish(),
			access_cert: z.string().nullish(),
			port: z.union([z.string(), numeric]).nullish(),
			sasl_port: z.union([z.string(), numeric]).nullish(),
			enable_kafka_rest: z.boolean().nullish(),
			kafka_rest_uri: z.boolean().nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.boolean().nullish(),
			enable_kafka_connect: z.boolean().nullish(),
			kafka_private_access: z.boolean().nullish(),
			maintenance_dow: z.string().nullish(),
			maintenance_time: z.string().nullish(),
			backup_hour: z.string().nullish(),
			backup_minute: z.string().nullish(),
			latest_backup: z.string().nullish(),
			pending_charges: numeric.nullish(),
			trusted_ips: z.array(z.string()).nullish(),
			ca_certificate: z.string().nullish(),
			mysql_binlog_retention_period: numeric.nullish(),
			mysql_sql_modes: z.array(z.string()).nullish(),
			mysql_require_primary_key: z.boolean().nullish(),
			mysql_slow_query_log: z.boolean().nullish(),
			mysql_long_query_time: numeric.nullish(),
			pg_available_extensions: z.array(z.json()).nullish(),
			redis_eviction_policy: z.string().nullish(),
			eviction_policy: z.string().nullish(),
			cluster_time_zone: z.string().nullish(),
			read_replicas: z.array(z.json()).nullish(),
		}),
	}),
	'databases.listConnectionPools': z.looseObject({
		connections: z.looseObject({
			used: numeric.nullish(),
			available: numeric.nullish(),
			max: numeric.nullish(),
		}),
		connection_pools: z
			.array(z.looseObject({ name: z.string().nullish() }))
			.nullish(),
		meta: z.looseObject({ total: numeric.nullish() }).nullish(),
	}),
	'databases.createConnectionPool': z.looseObject({
		connection_pool: z.looseObject({
			name: z.string().nullish(),
			database: z.string().nullish(),
			username: z.string().nullish(),
			mode: z.string().nullish(),
			size: numeric.nullish(),
		}),
	}),
	'databases.getConnectionPool': z.looseObject({
		connection_pool: z.looseObject({
			name: z.string().nullish(),
			database: z.string().nullish(),
			username: z.string().nullish(),
			mode: z.string().nullish(),
			size: numeric.nullish(),
		}),
	}),
	'databases.updateConnectionPool': z.looseObject({
		connection_pool: z.looseObject({
			name: z.string().nullish(),
			database: z.string().nullish(),
			username: z.string().nullish(),
			mode: z.string().nullish(),
			size: numeric.nullish(),
		}),
	}),
	'databases.deleteConnectionPool': z.null(),
	'databases.listAdvancedOptions': z.looseObject({
		available_options: z
			.array(z.union([z.string(), z.looseObject({})]))
			.nullish(),
		configured_options: z.record(z.string(), z.json()).nullish(),
	}),
	'databases.updateAdvancedOptions': z.looseObject({
		available_options: z
			.array(z.union([z.string(), z.looseObject({})]))
			.nullish(),
		configured_options: z.record(z.string(), z.json()).nullish(),
	}),
	'databases.listAdvancedOptionsPgbouncer': z.looseObject({
		available_options: z
			.array(z.union([z.string(), z.looseObject({})]))
			.nullish(),
		configured_options: z.record(z.string(), z.json()).nullish(),
	}),
	'databases.updateAdvancedOptionsPgbouncer': z.looseObject({
		available_options: z
			.array(z.union([z.string(), z.looseObject({})]))
			.nullish(),
		configured_options: z.record(z.string(), z.json()).nullish(),
	}),
	'databases.listAdvancedOptionsKafkaRest': z.looseObject({
		available_options: z
			.array(z.union([z.string(), z.looseObject({})]))
			.nullish(),
		configured_options: z.record(z.string(), z.json()).nullish(),
	}),
	'databases.updateAdvancedOptionsKafkaRest': z.looseObject({
		available_options: z
			.array(z.union([z.string(), z.looseObject({})]))
			.nullish(),
		configured_options: z.record(z.string(), z.json()).nullish(),
	}),
	'databases.listAdvancedOptionsSchemaRegistry': z.looseObject({
		available_options: z
			.array(z.union([z.string(), z.looseObject({})]))
			.nullish(),
		configured_options: z.record(z.string(), z.json()).nullish(),
	}),
	'databases.updateAdvancedOptionsSchemaRegistry': z.looseObject({
		available_options: z
			.array(z.union([z.string(), z.looseObject({})]))
			.nullish(),
		configured_options: z.record(z.string(), z.json()).nullish(),
	}),
	'databases.listAdvancedOptionsKafkaConnect': z.looseObject({
		available_options: z
			.array(z.union([z.string(), z.looseObject({})]))
			.nullish(),
		configured_options: z.record(z.string(), z.json()).nullish(),
	}),
	'databases.updateAdvancedOptionsKafkaConnect': z.looseObject({
		available_options: z
			.array(z.union([z.string(), z.looseObject({})]))
			.nullish(),
		configured_options: z.record(z.string(), z.json()).nullish(),
	}),
	'databases.listAvailableVersions': z.looseObject({
		available_versions: z.array(z.string()),
	}),
	'databases.startVersionUpgrade': z.looseObject({ message: z.string() }),
	'tickets.listTickets': z.looseObject({
		tickets: z.array(z.looseObject({ status: z.string().nullish() })),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'tickets.createTicket': z.looseObject({
		ticket: z.array(z.looseObject({ status: z.string().nullish() })),
	}),
	'tickets.requestSmtpPortUnblock': z.looseObject({ reference: z.string() }),
	'tickets.getTicketsSeverityOptions': z.looseObject({
		severity: z.array(z.looseObject({ value: z.string().nullish() })),
		severity_custom: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'tickets.getTicket': z.union([
		z.looseObject({
			ticket: z.looseObject({
				subject: z.string().nullish(),
				date_created: z.string().nullish(),
				date_last_entry: z.string().nullish(),
				last_reply_name: z.string().nullish(),
				linked_subscriptions: z.array(z.json()).nullish(),
				reference: z.string().nullish(),
				status: z.string().nullish(),
				severity: z.string().nullish(),
				severity_custom: z.string().nullish(),
				ticket_opener: z.string().nullish(),
				ticket_closer: z.string().nullish(),
			}),
		}),
		z.looseObject({ ticket: z.array(z.looseObject({})) }),
	]),
	'tickets.closeTicket': z.null(),
	'tickets.resolveTicket': z.null(),
	'tickets.createTaxExemptionRequest': z.looseObject({ reference: z.string() }),
	'tickets.listTicketReplies': z.looseObject({
		replies: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'tickets.reviewTicketReply': z.null(),
	'tickets.getTicketReplyAttachment': z.union([
		z.looseObject({
			attachment: z.looseObject({
				context_type: z.string().nullish(),
				file: z.string().nullish(),
				filename: z.string().nullish(),
				filesize: numeric.nullish(),
			}),
		}),
		z.looseObject({ attachment: z.array(z.looseObject({})) }),
	]),
	'vfs.listRegions': z.looseObject({
		regions: z.array(z.looseObject({ id: z.string().nullish() })),
	}),
	'vfs.listVFS': z.looseObject({
		vfs: z.array(
			z.looseObject({
				id: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
	}),
	'vfs.createVFS': z.looseObject({
		id: z.string().nullish(),
		region: z.string().nullish(),
		date_created: z.string().nullish(),
		status: z.string(),
		label: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		disk_type: z.string().nullish(),
		storage_size: z
			.looseObject({ bytes: numeric.nullish(), gb: numeric.nullish() })
			.nullish(),
		storage_used: z
			.looseObject({ bytes: numeric.nullish(), gb: numeric.nullish() })
			.nullish(),
		billing: z
			.looseObject({ charges: numeric.nullish(), monthly: numeric.nullish() })
			.nullish(),
	}),
	'vfs.getVFS': z.looseObject({
		id: z.string().nullish(),
		region: z.string().nullish(),
		date_created: z.string().nullish(),
		status: z.string(),
		label: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		disk_type: z.string().nullish(),
		storage_size: z
			.looseObject({ bytes: numeric.nullish(), gb: numeric.nullish() })
			.nullish(),
		storage_used: z
			.looseObject({ bytes: numeric.nullish(), gb: numeric.nullish() })
			.nullish(),
		billing: z
			.looseObject({ charges: numeric.nullish(), monthly: numeric.nullish() })
			.nullish(),
	}),
	'vfs.updateVFS': z.looseObject({
		id: z.string().nullish(),
		region: z.string().nullish(),
		date_created: z.string().nullish(),
		status: z.string(),
		label: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		disk_type: z.string().nullish(),
		storage_size: z
			.looseObject({ bytes: numeric.nullish(), gb: numeric.nullish() })
			.nullish(),
		storage_used: z
			.looseObject({ bytes: numeric.nullish(), gb: numeric.nullish() })
			.nullish(),
		billing: z
			.looseObject({ charges: numeric.nullish(), monthly: numeric.nullish() })
			.nullish(),
	}),
	'vfs.deleteVFS': z.null(),
	'vfs.listVFSAttachments': z.looseObject({
		attachments: z.array(z.looseObject({ state: z.string().nullish() })),
	}),
	'vfs.createVFSAttachment': z.looseObject({
		state: z.string().nullish(),
		vfs_id: z.string().nullish(),
		target_id: z.string().nullish(),
		target_label: z.string().nullish(),
		mount_tag: numeric.nullish(),
	}),
	'vfs.getVFSAttachment': z.looseObject({
		state: z.string().nullish(),
		vfs_id: z.string().nullish(),
		target_id: z.string().nullish(),
		target_label: z.string().nullish(),
		mount_tag: numeric.nullish(),
	}),
	'vfs.deleteVFSAttachment': z.null(),
	'policies.listIamPolicies': z.looseObject({
		policies: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'policies.createIamPolicy': z.looseObject({
		policy: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			policy_document: z.record(z.string(), z.json()).nullish(),
			version: z.string().nullish(),
			date_created: z.string().nullish(),
			is_system_policy: z.boolean().nullish(),
		}),
	}),
	'policies.getIamPolicy': z.looseObject({
		policy: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			policy_document: z.record(z.string(), z.json()).nullish(),
			version: z.string().nullish(),
			date_created: z.string().nullish(),
			is_system_policy: z.boolean().nullish(),
		}),
	}),
	'policies.updateIamPolicy': z.looseObject({
		policy: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			policy_document: z.record(z.string(), z.json()).nullish(),
			version: z.string().nullish(),
			date_created: z.string().nullish(),
			is_system_policy: z.boolean().nullish(),
		}),
	}),
	'policies.deleteIamPolicy': z.null(),
	'policies.restoreIamPolicy': z.looseObject({
		policy: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			policy_document: z.record(z.string(), z.json()).nullish(),
			version: z.string().nullish(),
			date_created: z.string().nullish(),
			is_system_policy: z.boolean().nullish(),
		}),
	}),
	'policies.listIamPolicyGroups': z.looseObject({
		policy_group_relationships: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'policies.attachIamGroupToPolicy': z.looseObject({
		policy_group_relationship: z.looseObject({
			group_id: z.string().nullish(),
			group_name: z.string().nullish(),
			policy_id: z.string().nullish(),
			policy_name: z.string().nullish(),
			policy_description: z.string().nullish(),
			date_assigned: z.string().nullish(),
			assigned_by: z.string().nullish(),
		}),
	}),
	'policies.detachIamGroupFromPolicy': z.null(),
	'policies.listIamPolicyUsers': z.looseObject({
		policy_user_relationships: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'policies.attachIamUserToPolicy': z.looseObject({
		policy_user_relationship: z.looseObject({
			user_id: z.string().nullish(),
			policy_id: z.string().nullish(),
			policy_name: z.string().nullish(),
			policy_description: z.string().nullish(),
			date_assigned: z.string().nullish(),
			assigned_by: z.string().nullish(),
		}),
	}),
	'policies.detachIamUserFromPolicy': z.null(),
	'roles.listIamRoles': z.looseObject({
		roles: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'roles.createIamRole': z.looseObject({
		role: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			role_type: z.string().nullish(),
			max_session_duration: numeric.nullish(),
			date_created: z.string().nullish(),
			policies: z.array(z.json()).nullish(),
		}),
	}),
	'roles.getIamRole': z.looseObject({
		role: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			role_type: z.string().nullish(),
			max_session_duration: numeric.nullish(),
			date_created: z.string().nullish(),
			policies: z.array(z.json()).nullish(),
		}),
	}),
	'roles.updateIamRole': z.looseObject({
		role: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			role_type: z.string().nullish(),
			max_session_duration: numeric.nullish(),
			date_created: z.string().nullish(),
			policies: z.array(z.json()).nullish(),
		}),
	}),
	'roles.deleteIamRole': z.null(),
	'roles.restoreIamRole': z.looseObject({
		role: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			role_type: z.string().nullish(),
			max_session_duration: numeric.nullish(),
			date_created: z.string().nullish(),
			policies: z.array(z.json()).nullish(),
		}),
	}),
	'roles.listIamRoleGroups': z.looseObject({
		role_group_relationships: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'roles.assignIamGroupToRole': z.looseObject({
		role_group_relationship: z.looseObject({
			group_id: z.string().nullish(),
			group_name: z.string().nullish(),
			role_id: z.string().nullish(),
			role_name: z.string().nullish(),
			role_description: z.string().nullish(),
			role_type: z.string().nullish(),
			date_assigned: z.string().nullish(),
			assigned_by: z.string().nullish(),
		}),
	}),
	'roles.removeIamGroupFromRole': z.null(),
	'roles.listIamRoleUsers': z.looseObject({
		role_user_relationships: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'roles.assignIamUserToRole': z.looseObject({
		role_user_relationship: z.looseObject({
			user_id: z.string().nullish(),
			role_id: z.string().nullish(),
			role_name: z.string().nullish(),
			role_description: z.string().nullish(),
			role_type: z.string().nullish(),
			date_assigned: z.string().nullish(),
			assigned_by: z.string().nullish(),
		}),
	}),
	'roles.removeIamUserFromRole': z.null(),
	'roles.listIamRolePolicies': z.looseObject({
		role_policy_relationships: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'roles.assignIamPolicyToRole': z.looseObject({
		role_policy_relationship: z.looseObject({
			policy_id: z.string().nullish(),
			policy_name: z.string().nullish(),
			role_id: z.string().nullish(),
			role_name: z.string().nullish(),
			role_description: z.string().nullish(),
			role_type: z.string().nullish(),
			date_assigned: z.string().nullish(),
			assigned_by: z.string().nullish(),
		}),
	}),
	'roles.removeIamPolicyFromRole': z.null(),
	'groups.listIamGroups': z.looseObject({
		groups: z.array(
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'groups.createIamGroup': z.looseObject({
		group: z.looseObject({
			id: z.string().nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
			last_activity: z.string().nullish(),
			members: z.array(z.json()).nullish(),
		}),
	}),
	'groups.getIamGroup': z.looseObject({
		group: z.looseObject({
			id: z.string().nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
			last_activity: z.string().nullish(),
			members: z.array(z.json()).nullish(),
		}),
	}),
	'groups.updateIamGroup': z.looseObject({
		group: z.looseObject({
			id: z.string().nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
			last_activity: z.string().nullish(),
			members: z.array(z.json()).nullish(),
		}),
	}),
	'groups.deleteIamGroup': z.null(),
	'groups.listIamGroupMembers': z.looseObject({
		members: z.array(z.looseObject({ id: z.string().nullish() })),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'groups.addIamGroupMember': z.looseObject({
		group_member: z.looseObject({
			id: z.string().nullish(),
			display_name: z.string().nullish(),
			email: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			active: z.boolean().nullish(),
			service_user: z.boolean().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
		}),
	}),
	'groups.getIamGroupMember': z.looseObject({
		group_member: z.looseObject({
			id: z.string().nullish(),
			display_name: z.string().nullish(),
			email: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			active: z.boolean().nullish(),
			service_user: z.boolean().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
		}),
	}),
	'groups.removeIamGroupMember': z.null(),
	'groups.restoreIamGroupMember': z.looseObject({
		group_member: z.looseObject({
			id: z.string().nullish(),
			display_name: z.string().nullish(),
			email: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			active: z.boolean().nullish(),
			service_user: z.boolean().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
		}),
	}),
	'groups.listIamGroupRoles': z.looseObject({
		role_group_relationships: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'groups.listIamGroupPolicies': z.looseObject({
		policy_group_relationships: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'users.listIamCurrentUserGroups': z.looseObject({
		groups: z.array(
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'users.listIamCurrentUserRoles': z.looseObject({
		roles: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'users.listIamCurrentUserPolicies': z.looseObject({
		policies: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'users.listIamUserGroups': z.looseObject({
		groups: z.array(
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				total: numeric.nullish(),
				links: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
};
