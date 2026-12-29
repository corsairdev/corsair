import { FileInputSchema, FileOutputSchema } from 'corsair/http';
// https://github.com/vultr/vultr-mcp/blob/main/openapi.json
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
// Response refinements cover several vendor payload shapes, so narrow the value here.
function hasResult(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}
export const vultrEndpointInputSchemas = {
	'cdns.listPullZones': z.strictObject({}),
	'cdns.createPullZone': z.strictObject({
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
	'cdns.getPullZone': z.strictObject({ 'pullzone-id': pathId }),
	'cdns.updatePullZone': z.strictObject({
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
	'cdns.deletePullZone': z.strictObject({ 'pullzone-id': pathId }),
	'cdns.purgePullZone': z.strictObject({ 'pullzone-id': pathId }),

	'cdns.listPushZones': z.strictObject({}),
	'cdns.createPushZone': z.strictObject({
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
	'cdns.getPushZone': z.strictObject({ 'pushzone-id': pathId }),
	'cdns.updatePushZone': z.strictObject({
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
	'cdns.deletePushZone': z.strictObject({ 'pushzone-id': pathId }),

	'vpcs.get': z.strictObject({ 'vpc-id': pathId }),
	'vpcs.delete': z.strictObject({ 'vpc-id': pathId }),
	'vpcs.update': z.strictObject({
		'vpc-id': pathId,
		body: z.strictObject({ description: z.string() }),
	}),
	'vpcs.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'vpcs.create': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			description: z.string().optional(),
			v4_subnet: z.string().optional(),
			v4_subnet_mask: z.number().int().optional(),
		}),
	}),
	'vpcs.listAttachments': z.strictObject({
		'vpc-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'vpcs.listNatGateways': z.strictObject({
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
		'vpc-id': pathId,
	}),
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
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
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
				subnet_size: z.union([z.string(), z.number().int()]).optional(),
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
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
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
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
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
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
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
	'users.get': z.strictObject({ 'user-id': pathId }),
	'users.delete': z.strictObject({ 'user-id': pathId }),
	'users.update': z.strictObject({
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
	'users.getIpAllowlistEntry': z.strictObject({
		'user-id': pathId,
		subnet: z.string(),
		subnet_size: z.number().int(),
	}),
	'users.listIpAllowlist': z.strictObject({ 'user-id': pathId }),
	'users.addIpAllowlistEntry': z.strictObject({
		'user-id': pathId,
		body: z.strictObject({ subnet: z.string(), subnet_size: z.number().int() }),
	}),
	'users.removeIpAllowlistEntry': z.strictObject({
		'user-id': pathId,
		body: z.strictObject({ subnet: z.string(), subnet_size: z.number().int() }),
	}),
	'users.listApiKeys': z.strictObject({ 'user-id': pathId }),
	'users.getApiKey': z.strictObject({
		'user-id': pathId,
		'apikey-id': pathId,
	}),
	'users.deleteApiKey': z.strictObject({
		'user-id': pathId,
		'apikey-id': pathId,
	}),
	'users.list': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'users.create': z.strictObject({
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
	'sshKeys.get': z.strictObject({ 'ssh-key-id': pathId }),
	'sshKeys.update': z.strictObject({
		'ssh-key-id': pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				ssh_key: z.string().optional(),
			})
			.optional(),
	}),
	'sshKeys.delete': z.strictObject({ 'ssh-key-id': pathId }),
	'sshKeys.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		'instance-id': z.string().optional(),
	}),
	'sshKeys.create': z.strictObject({
		body: z.strictObject({ name: z.string(), ssh_key: z.string() }),
	}),
	'snapshots.delete': z.strictObject({ 'snapshot-id': pathId }),
	'snapshots.get': z.strictObject({ 'snapshot-id': pathId }),
	'snapshots.update': z.strictObject({
		'snapshot-id': pathId,
		body: z.strictObject({ description: z.string() }),
	}),
	'snapshots.list': z.strictObject({
		description: z.string().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'snapshots.create': z.strictObject({
		body: z.strictObject({
			instance_id: z.union([z.string(), z.number().int()]),
			description: z.string().optional(),
		}),
	}),
	'snapshots.importFromUrl': z.strictObject({
		body: z.strictObject({
			url: z.string(),
			description: z.string().optional(),
			uefi: z.boolean().optional(),
		}),
	}),
	'reservedIps.get': z.strictObject({ 'reserved-ip': pathId }),
	'reservedIps.delete': z.strictObject({ 'reserved-ip': pathId }),
	'reservedIps.update': z.strictObject({
		'reserved-ip': pathId,
		body: z.strictObject({ label: z.string() }),
	}),
	'reservedIps.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'reservedIps.create': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			ip_type: z.string(),
			label: z.string().optional(),
		}),
	}),
	'reservedIps.attach': z.strictObject({
		'reserved-ip': pathId,
		body: z.strictObject({
			instance_id: z.union([z.string(), z.number().int()]),
		}),
	}),
	'reservedIps.detach': z.strictObject({ 'reserved-ip': pathId }),
	'reservedIps.convert': z.strictObject({
		body: z.strictObject({
			ip_address: z.string(),
			label: z.string().optional(),
		}),
	}),
	'reservedIps.getReverseDns': z.strictObject({
		'reserved-ip': pathId,
	}),
	'reservedIps.setReverseDnsIpv4': z.strictObject({
		'reserved-ip': pathId,
		body: z.strictObject({ v4: z.string() }),
	}),
	'reservedIps.setReverseDnsIpv6': z.strictObject({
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
	'reservedIps.deleteReverseDnsIpv6': z.strictObject({
		'reserved-ip': pathId,
		ipv6: pathId,
	}),
	'os.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'applications.list': z.strictObject({
		type: z.string().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'applications.listVariables': z.strictObject({ 'image-id': pathId }),
	'account.get': z.strictObject({}),
	'account.getBgp': z.strictObject({}),
	'account.setUpBgp': z.strictObject({
		body: z.strictObject({
			prefixes: z.array(z.string()),
			asn: z.number().int().optional(),
			password: z.string().optional(),
			letter_of_authorization: z.string().optional(),
			requested_routes: z.string(),
			usecase: z.string(),
		}),
	}),
	'account.listBgpPrefixes': z.strictObject({}),
	'account.addBgpPrefixes': z.strictObject({
		body: z.strictObject({ prefixes: z.array(z.string()) }),
	}),
	'account.getBandwidth': z.strictObject({}),
	'account.listCustomSubscriptions': z.strictObject({
		label: z.string().optional(),
		region: z.string().optional(),
	}),
	'account.getCustomSubscription': z.strictObject({ 'custom-id': pathId }),
	'backups.list': z.strictObject({
		instance_id: z.union([z.string(), z.number().int()]).optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'blocks.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		'instance-id': z.string().optional(),
	}),
	'blocks.create': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			size_gb: z.number().int(),
			label: z.string().optional(),
			block_type: z.string().optional(),
			snapshot_id: z.union([z.string(), z.number().int()]).optional(),
			bootable: z.boolean().optional(),
			boot_plan: z.string().optional(),
		}),
	}),
	'blocks.get': z.strictObject({ 'block-id': pathId }),
	'blocks.update': z.strictObject({
		'block-id': pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				size_gb: z.number().int().optional(),
			})
			.optional(),
	}),
	'blocks.delete': z.strictObject({ 'block-id': pathId }),
	'blocks.attach': z.strictObject({
		'block-id': pathId,
		body: z.strictObject({
			instance_id: z.union([z.string(), z.number().int()]),
			live: z.boolean().optional(),
		}),
	}),
	'blocks.detach': z.strictObject({
		'block-id': pathId,
		body: z.strictObject({ live: z.boolean().optional() }).optional(),
	}),
	'blocks.listSnapshots': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'blocks.createSnapshot': z.strictObject({
		body: z.strictObject({
			block_id: z.union([z.string(), z.number().int()]),
			description: z.string(),
		}),
	}),
	'blocks.getSnapshot': z.strictObject({ 'snapshot-id': pathId }),
	'blocks.updateSnapshot': z.strictObject({
		'snapshot-id': pathId,
		body: z.strictObject({ description: z.string().optional() }).optional(),
	}),
	'blocks.deleteSnapshot': z.strictObject({ 'snapshot-id': pathId }),
	'firewalls.listGroups': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'firewalls.createGroup': z.strictObject({
		body: z.strictObject({ description: z.string().optional() }).optional(),
	}),
	'firewalls.getGroup': z.strictObject({ 'firewall-group-id': pathId }),
	'firewalls.updateGroup': z.strictObject({
		'firewall-group-id': pathId,
		body: z.strictObject({ description: z.string() }),
	}),
	'firewalls.deleteGroup': z.strictObject({
		'firewall-group-id': pathId,
	}),
	'firewalls.listRules': z.strictObject({
		'firewall-group-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'firewalls.createRule': z.strictObject({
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
	'firewalls.deleteRule': z.strictObject({
		'firewall-group-id': pathId,
		'firewall-rule-id': pathId,
	}),
	'firewalls.getRule': z.strictObject({
		'firewall-group-id': pathId,
		'firewall-rule-id': pathId,
	}),
	'iso.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'iso.create': z.strictObject({
		body: z.strictObject({
			url: z.string(),
			description: z.string().optional(),
		}),
	}),
	'iso.get': z.strictObject({ 'iso-id': pathId }),
	'iso.update': z.strictObject({
		'iso-id': pathId,
		body: z.strictObject({ description: z.string() }),
	}),
	'iso.delete': z.strictObject({ 'iso-id': pathId }),
	'iso.listPublic': z.strictObject({
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'objectStorage.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'objectStorage.create': z.strictObject({
		body: z.strictObject({
			cluster_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			tier_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			label: z.string().optional(),
		}),
	}),
	'objectStorage.get': z.strictObject({
		'object-storage-id': pathId,
	}),
	'objectStorage.delete': z.strictObject({
		'object-storage-id': pathId,
	}),
	'objectStorage.update': z.strictObject({
		'object-storage-id': pathId,
		body: z.strictObject({ label: z.string() }),
	}),
	'objectStorage.deleteBucket': z.strictObject({
		'object-storage-id': pathId,
		'bucket-name': pathId,
	}),
	'objectStorage.deleteLifecyclePolicy': z.strictObject({
		'object-storage-id': pathId,
		'bucket-name': pathId,
	}),
	'objectStorage.listClusters': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'objectStorage.listTiers': z.strictObject({}),
	'objectStorage.listClusterTiers': z.strictObject({
		'cluster-id': pathId,
	}),
	'blocks.getCloneStatus': z.strictObject({ 'clone-id': pathId }),
	'domains.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'domains.create': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			ip: z.string().optional(),
			dns_sec: z.string().optional(),
		}),
	}),
	'domains.get': z.strictObject({ 'dns-domain': pathId }),
	'domains.delete': z.strictObject({ 'dns-domain': pathId }),
	'domains.update': z.strictObject({
		'dns-domain': pathId,
		body: z.strictObject({ dns_sec: z.string() }),
	}),
	'domains.getSoa': z.strictObject({ 'dns-domain': pathId }),
	'domains.updateSoa': z.strictObject({
		'dns-domain': pathId,
		body: z
			.strictObject({
				nsprimary: z.string().optional(),
				email: z.string().optional(),
			})
			.optional(),
	}),
	'domains.getDnssec': z.strictObject({ 'dns-domain': pathId }),
	'domains.createRecord': z.strictObject({
		'dns-domain': pathId,
		body: z.strictObject({
			name: z.string(),
			type: z.string(),
			data: z.string(),
			ttl: z.number().int().optional(),
			priority: z.number().int().optional(),
		}),
	}),
	'domains.listRecords': z.strictObject({
		'dns-domain': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		name: z.string().optional(),
		type: z.string().optional(),
	}),
	'domains.getRecord': z.strictObject({
		'dns-domain': pathId,
		'record-id': pathId,
	}),
	'domains.updateRecord': z.strictObject({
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
	'domains.deleteRecord': z.strictObject({
		'dns-domain': pathId,
		'record-id': pathId,
	}),
	'regions.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'regions.listAvailablePlans': z.strictObject({
		'region-id': pathId,
		type: z.string().optional(),
	}),
	'loadBalancers.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'loadBalancers.create': z.strictObject({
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
						region_id: z.union([z.string(), z.number().int()]),
						vpc_id: z.union([z.string(), z.number().int()]).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'loadBalancers.get': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.update': z.strictObject({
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
							region_id: z.union([z.string(), z.number().int()]),
							vpc_id: z.union([z.string(), z.number().int()]).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'loadBalancers.delete': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.deleteSsl': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.deleteAutoSsl': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.listForwardingRules': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.createForwardingRules': z.strictObject({
		'load-balancer-id': pathId,
		body: z.strictObject({
			frontend_protocol: z.string(),
			frontend_port: z.number().int(),
			backend_protocol: z.string(),
			backend_port: z.number().int(),
		}),
	}),
	'loadBalancers.getForwardingRule': z.strictObject({
		'load-balancer-id': pathId,
		'forwarding-rule-id': pathId,
	}),
	'loadBalancers.deleteForwardingRule': z.strictObject({
		'load-balancer-id': pathId,
		'forwarding-rule-id': pathId,
	}),
	'loadBalancers.getReverseDns': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.createReverseDnsIpv4': z.strictObject({
		'load-balancer-id': pathId,
		body: z.strictObject({ v4: z.string() }),
	}),
	'loadBalancers.createReverseDnsIpv6': z.strictObject({
		'load-balancer-id': pathId,
		body: z.strictObject({
			v6: z.array(z.strictObject({ domain: z.string(), ip: z.string() })),
		}),
	}),
	'loadBalancers.deleteReverseDns': z.strictObject({
		'load-balancer-id': pathId,
		ipv6: pathId,
	}),
	'loadBalancers.listGlobalRegions': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.createGlobalRegion': z.strictObject({
		'load-balancer-id': pathId,
		body: z.strictObject({
			region_id: z.union([z.string(), z.number().int()]),
			vpc_id: z.union([z.string(), z.number().int()]).optional(),
		}),
	}),
	'loadBalancers.deleteGlobalRegion': z.strictObject({
		'load-balancer-id': pathId,
		'region-code': pathId,
	}),
	'plans.list': z.strictObject({
		type: z.string().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		os: z.string().optional(),
	}),
	'plans.listBareMetal': z.strictObject({
		per_page: z.string().optional(),
		cursor: z.string().optional(),
	}),
	'bareMetals.list': z.strictObject({
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		label: z.string().optional(),
		main_ip: z.string().optional(),
		region: z.string().optional(),
	}),
	'bareMetals.create': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			plan: z.string().optional(),
			template_id: z.union([z.string(), z.number().int()]).optional(),
			script_id: z.union([z.string(), z.number().int()]).optional(),
			enable_ipv6: z.boolean().optional(),
			sshkey_id: z.array(z.string()).optional(),
			user_data: z.string().optional(),
			label: z.string().optional(),
			activation_email: z.boolean().optional(),
			hostname: z.string().optional(),
			tag: z.string().optional(),
			reserved_ipv4: z.string().optional(),
			os_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			snapshot_id: z.union([z.string(), z.number().int()]).optional(),
			app_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			image_id: z.union([z.string(), z.number().int()]).optional(),
			ipxe_chain_url: z.string().optional(),
			persistent_pxe: z.boolean().optional(),
			attach_vpc: z.array(z.string()).optional(),
			enable_vpc: z.boolean().optional(),
			user_scheme: z.string().optional(),
			mdisk_mode: z.string().optional(),
			app_variables: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'bareMetals.get': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.update': z.strictObject({
		'baremetal-id': pathId,
		body: z
			.strictObject({
				user_data: z.string().optional(),
				label: z.string().optional(),
				tag: z.string().optional(),
				tags: z.array(z.string()).optional(),
				os_id: z
					.union([
						z.number().int(),
						z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
					])
					.optional(),
				app_id: z
					.union([
						z.number().int(),
						z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
					])
					.optional(),
				image_id: z.union([z.string(), z.number().int()]).optional(),
				enable_ipv6: z.boolean().optional(),
				user_scheme: z.string().optional(),
				mdisk_mode: z.string().optional(),
				ipxe_chain_url: z.string().optional(),
			})
			.optional(),
	}),
	'bareMetals.delete': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.getIpv4': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.getIpv6': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.setReverseIpv4': z.strictObject({
		'baremetal-id': pathId,
		body: z.strictObject({ ip: z.string(), reverse: z.string() }),
	}),
	'bareMetals.setReverseIpv6': z.strictObject({
		'baremetal-id': pathId,
		body: z.strictObject({ ip: z.string(), reverse: z.string() }),
	}),
	'bareMetals.resetReverseIpv4': z.strictObject({
		'baremetal-id': pathId,
		body: z.strictObject({ ip: z.string() }),
	}),
	'bareMetals.listReverseIpv6': z.strictObject({
		'baremetal-id': pathId,
	}),
	'bareMetals.deleteReverseIpv6': z.strictObject({
		'baremetal-id': pathId,
		ipv6: pathId,
	}),
	'bareMetals.start': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.reboot': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.reinstall': z.strictObject({
		'baremetal-id': pathId,
		body: z.strictObject({ hostname: z.string().optional() }).optional(),
	}),
	'bareMetals.halt': z.strictObject({ 'baremetal-id': pathId }),
	'bareMetals.getBandwidth': z.strictObject({
		'baremetal-id': pathId,
	}),
	'bareMetals.haltMany': z.strictObject({
		body: z
			.strictObject({ baremetal_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'bareMetals.rebootMany': z.strictObject({
		body: z
			.strictObject({ baremetal_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'bareMetals.startMany': z.strictObject({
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
		firewall_group_id: z.union([z.string(), z.number().int()]).optional(),
		hostname: z.string().optional(),
		show_pending_charges: z.boolean().optional(),
	}),
	'instances.create': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			plan: z.string(),
			os_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			ipxe_chain_url: z.string().optional(),
			iso_id: z.union([z.string(), z.number().int()]).optional(),
			script_id: z.union([z.string(), z.number().int()]).optional(),
			snapshot_id: z.union([z.string(), z.number().int()]).optional(),
			enable_ipv6: z.boolean().optional(),
			disable_public_ipv4: z.boolean().optional(),
			attach_private_network: z.array(z.string()).optional(),
			attach_vpc: z.array(z.string()).optional(),
			label: z.string().optional(),
			sshkey_id: z.array(z.string()).optional(),
			backups: z.string().optional(),
			block_devices: z.array(z.record(z.string(), z.json())).optional(),
			app_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			image_id: z.union([z.string(), z.number().int()]).optional(),
			user_data: z.string().optional(),
			ddos_protection: z.boolean().optional(),
			activation_email: z.boolean().optional(),
			hostname: z.string().optional(),
			tag: z.string().optional(),
			firewall_group_id: z.union([z.string(), z.number().int()]).optional(),
			reserved_ipv4: z.string().optional(),
			enable_private_network: z.boolean().optional(),
			enable_vpc: z.boolean().optional(),
			vpc_only: z.boolean().optional(),
			tags: z.array(z.string()).optional(),
			user_scheme: z.string().optional(),
			app_variables: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'instances.get': z.strictObject({ 'instance-id': pathId }),
	'instances.update': z.strictObject({
		'instance-id': pathId,
		body: z
			.strictObject({
				app_id: z
					.union([
						z.number().int(),
						z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
					])
					.optional(),
				image_id: z.union([z.string(), z.number().int()]).optional(),
				script_id: z.union([z.string(), z.number().int()]).optional(),
				backups: z.string().optional(),
				firewall_group_id: z.union([z.string(), z.number().int()]).optional(),
				enable_ipv6: z.boolean().optional(),
				os_id: z.union([z.string(), z.number().int()]).optional(),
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
	'instances.delete': z.strictObject({ 'instance-id': pathId }),
	'instances.haltMany': z.strictObject({
		body: z
			.strictObject({ instance_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'instances.rebootMany': z.strictObject({
		body: z
			.strictObject({ instance_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'instances.startMany': z.strictObject({
		body: z
			.strictObject({ instance_ids: z.array(z.string()).optional() })
			.optional(),
	}),
	'instances.start': z.strictObject({ 'instance-id': pathId }),
	'instances.reboot': z.strictObject({ 'instance-id': pathId }),
	'instances.reinstall': z.strictObject({
		'instance-id': pathId,
		body: z
			.strictObject({
				hostname: z.string().optional(),
				ssh_keys: z.array(z.string()).optional(),
			})
			.optional(),
	}),
	'instances.getBandwidth': z.strictObject({
		'instance-id': pathId,
		date_range: z.number().int().optional(),
	}),
	'instances.getNeighbors': z.strictObject({ 'instance-id': pathId }),
	'instances.listVpcs': z.strictObject({
		'instance-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'instances.getIsoStatus': z.strictObject({ 'instance-id': pathId }),
	'instances.attachIso': z.strictObject({
		'instance-id': pathId,
		body: z
			.strictObject({
				iso_id: z.union([z.string(), z.number().int()]).optional(),
			})
			.optional(),
	}),
	'instances.detachIso': z.strictObject({ 'instance-id': pathId }),
	'instances.attachVpc': z.strictObject({
		'instance-id': pathId,
		body: z
			.strictObject({
				vpc_id: z.union([z.string(), z.number().int()]).optional(),
			})
			.optional(),
	}),
	'instances.detachVpc': z.strictObject({
		'instance-id': pathId,
		body: z
			.strictObject({
				vpc_id: z.union([z.string(), z.number().int()]).optional(),
			})
			.optional(),
	}),
	'instances.getBackupSchedule': z.strictObject({
		'instance-id': pathId,
	}),
	'instances.restore': z.strictObject({
		'instance-id': pathId,
		body: z
			.strictObject({
				backup_id: z.union([z.string(), z.number().int()]).optional(),
				snapshot_id: z.union([z.string(), z.number().int()]).optional(),
			})
			.optional(),
	}),
	'instances.getIpv4': z.strictObject({
		'instance-id': pathId,
		public_network: z.boolean().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'instances.createIpv4': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ reboot: z.boolean().optional() }).optional(),
	}),
	'instances.getIpv6': z.strictObject({ 'instance-id': pathId }),
	'instances.createReverseIpv6': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ ip: z.string(), reverse: z.string() }),
	}),
	'instances.listIpv6Reverse': z.strictObject({
		'instance-id': pathId,
	}),
	'instances.createReverseIpv4': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ ip: z.string(), reverse: z.string() }),
	}),
	'backups.get': z.strictObject({ 'backup-id': pathId }),
	'instances.halt': z.strictObject({ 'instance-id': pathId }),
	'instances.resetReverseIpv4': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({ ip: z.string() }),
	}),
	'instances.deleteIpv4': z.strictObject({
		'instance-id': pathId,
		ipv4: pathId,
	}),
	'instances.deleteReverseIpv6': z.strictObject({
		'instance-id': pathId,
		ipv6: pathId,
	}),
	'instances.listUpgrades': z.strictObject({
		'instance-id': pathId,
		type: z.string().optional(),
	}),
	'instances.getJob': z.strictObject({ 'job-id': pathId }),
	'bareMetals.listUpgrades': z.strictObject({
		'baremetal-id': pathId,
		type: z.string().optional(),
	}),
	'bareMetals.attachVpc': z.strictObject({
		'baremetal-id': pathId,
		body: z
			.strictObject({
				vpc_id: z.union([z.string(), z.number().int()]).optional(),
			})
			.optional(),
	}),
	'bareMetals.detachVpc': z.strictObject({
		'baremetal-id': pathId,
		body: z
			.strictObject({
				vpc_id: z.union([z.string(), z.number().int()]).optional(),
			})
			.optional(),
	}),
	'bareMetals.listVpcs': z.strictObject({ 'baremetal-id': pathId }),
	'loadBalancers.listFirewallRules': z.strictObject({
		'load-balancer-id': pathId,
	}),
	'loadBalancers.createFirewallRule': z.strictObject({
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
	'loadBalancers.getFirewallRule': z.strictObject({
		'load-balancer-id': pathId,
		'firewall-rule-id': pathId,
	}),
	'loadBalancers.deleteFirewallRule': z.strictObject({
		'load-balancer-id': pathId,
		'firewall-rule-id': pathId,
	}),
	'kubernetes.createCluster': z.strictObject({
		body: z.strictObject({
			label: z.string().optional(),
			region: z.string(),
			version: z.string(),
			vpc_id: z.union([z.string(), z.number().int()]).optional(),
			ha_controlplanes: z.boolean().optional(),
			enable_firewall: z.boolean().optional(),
			oidc: z
				.strictObject({
					issuer_url: z.string(),
					client_id: z.union([z.string(), z.number().int()]),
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
	'kubernetes.listClusters': z.strictObject({}),
	'kubernetes.getCluster': z.strictObject({ 'vke-id': pathId }),
	'kubernetes.updateCluster': z.strictObject({
		'vke-id': pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				oidc: z
					.strictObject({
						issuer_url: z.string(),
						client_id: z.union([z.string(), z.number().int()]),
						username_claim: z.string().optional(),
						groups_claim: z.string().optional(),
					})
					.optional(),
				enable_firewall: z.boolean().optional(),
			})
			.optional(),
	}),
	'kubernetes.deleteCluster': z.strictObject({ 'vke-id': pathId }),
	'kubernetes.deleteClusterAndResources': z.strictObject({ 'vke-id': pathId }),
	'kubernetes.listResources': z.strictObject({ 'vke-id': pathId }),
	'kubernetes.listNodes': z.strictObject({
		'vke-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'kubernetes.listUpgrades': z.strictObject({
		'vke-id': pathId,
	}),
	'kubernetes.listApplications': z.strictObject({}),
	'kubernetes.installApplication': z.strictObject({
		'vke-id': pathId,
		body: z.strictObject({
			id: z.union([z.string(), z.number().int()]),
			timeout: z.string().optional(),
			config: z.string().optional(),
		}),
	}),
	'kubernetes.listClusterApplications': z.strictObject({
		'vke-id': pathId,
	}),
	'kubernetes.getClusterApplication': z.strictObject({
		'vke-id': pathId,
		'application-id': pathId,
	}),
	'kubernetes.deleteApplication': z.strictObject({
		'vke-id': pathId,
		'application-id': pathId,
	}),
	'kubernetes.upgradeApplication': z.strictObject({
		'vke-id': pathId,
		'application-id': pathId,
	}),
	'kubernetes.createNodePool': z.strictObject({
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
	'kubernetes.listNodePools': z.strictObject({ 'vke-id': pathId }),
	'kubernetes.getNodePool': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
	}),
	'kubernetes.updateNodePool': z.strictObject({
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
	'kubernetes.deleteNodePool': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
	}),
	'kubernetes.listNodePoolLabels': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
	}),
	'kubernetes.createNodePoolLabel': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		body: z
			.strictObject({
				key: z.string().optional(),
				value: z.string().optional(),
			})
			.optional(),
	}),
	'kubernetes.getNodePoolLabel': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'label-id': pathId,
	}),
	'kubernetes.deleteNodePoolLabel': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'label-id': pathId,
	}),
	'kubernetes.listNodePoolTaints': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
	}),
	'kubernetes.createNodePoolTaint': z.strictObject({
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
	'kubernetes.getNodePoolTaint': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'taint-id': pathId,
	}),
	'kubernetes.deleteNodePoolTaint': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'taint-id': pathId,
	}),
	'kubernetes.listNodePoolNodes': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'kubernetes.deleteNodePoolInstance': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'node-id': pathId,
	}),
	'kubernetes.recycleNodePoolInstance': z.strictObject({
		'vke-id': pathId,
		'nodepool-id': pathId,
		'node-id': pathId,
	}),
	'kubernetes.listVersions': z.strictObject({}),
	'billing.listHistory': z.strictObject({
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'billing.listInvoices': z.strictObject({
		cursor: z.string().optional(),
		per_page: z.number().int().positive().optional(),
	}),
	'billing.getInvoice': z.strictObject({ 'invoice-id': pathId }),
	'billing.listInvoiceItems': z.strictObject({ 'invoice-id': pathId }),
	'billing.getPendingCharges': z.strictObject({}),
	'databases.listPlans': z.strictObject({
		engine: z.string().optional(),
		nodes: z.number().int().optional(),
		region: z.string().optional(),
	}),
	'databases.listAvailableServices': z.strictObject({}),
	'databases.list': z.strictObject({
		label: z.string().optional(),
		tag: z.string().optional(),
		region: z.string().optional(),
	}),
	'databases.create': z.strictObject({
		body: z.strictObject({
			database_engine: z.string(),
			database_engine_version: z.string(),
			region: z.string(),
			plan: z.string(),
			label: z.string(),
			tag: z.string().optional(),
			vpc_id: z.union([z.string(), z.number().int()]).optional(),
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
	'databases.get': z.strictObject({ 'database-id': pathId }),
	'databases.update': z.strictObject({
		'database-id': pathId,
		body: z
			.strictObject({
				region: z.string().optional(),
				plan: z.string().optional(),
				label: z.string().optional(),
				tag: z.string().optional(),
				vpc_id: z.union([z.string(), z.number().int()]).optional(),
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
	'databases.delete': z.strictObject({ 'database-id': pathId }),
	'databases.getUsage': z.strictObject({ 'database-id': pathId }),
	'databases.listUsers': z.strictObject({ 'database-id': pathId }),
	'databases.createUser': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			username: z.string(),
			password: z.string().optional(),
			encryption: z.string().optional(),
			permission: z.string().optional(),
		}),
	}),
	'databases.getUser': z.strictObject({
		'database-id': pathId,
		username: pathId,
	}),
	'databases.updateUser': z.strictObject({
		'database-id': pathId,
		username: pathId,
		body: z.strictObject({ password: z.string() }),
	}),
	'databases.deleteUser': z.strictObject({
		'database-id': pathId,
		username: pathId,
	}),
	'databases.setUserAcl': z.strictObject({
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
	'databases.listSchemas': z.strictObject({ 'database-id': pathId }),
	'databases.createSchema': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({ name: z.string() }),
	}),
	'databases.getSchema': z.strictObject({
		'database-id': pathId,
		'db-name': pathId,
	}),
	'databases.deleteSchema': z.strictObject({
		'database-id': pathId,
		'db-name': pathId,
	}),
	'databases.listTopics': z.strictObject({ 'database-id': pathId }),
	'databases.createTopic': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			name: z.string(),
			partitions: z.number().int(),
			replication: z.number().int(),
			retention_hours: z.number().int(),
			retention_bytes: z.number().int(),
		}),
	}),
	'databases.getTopic': z.strictObject({
		'database-id': pathId,
		'topic-name': pathId,
	}),
	'databases.updateTopic': z.strictObject({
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
	'databases.deleteTopic': z.strictObject({
		'database-id': pathId,
		'topic-name': pathId,
	}),
	'databases.listQuotas': z.strictObject({ 'database-id': pathId }),
	'databases.createQuota': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			client_id: z.union([z.string(), z.number().int()]),
			user: z.string(),
			consumer_byte_rate: z.number().int(),
			producer_byte_rate: z.number().int(),
			request_percentage: z.number().int(),
		}),
	}),
	'databases.getQuota': z.strictObject({
		'database-id': pathId,
		'client-id': pathId,
		username: pathId,
	}),
	'databases.updateQuota': z.strictObject({
		'database-id': pathId,
		'client-id': pathId,
		username: pathId,
		body: z.strictObject({
			consumer_byte_rate: z.number().int(),
			producer_byte_rate: z.number().int(),
			request_percentage: z.number().int(),
		}),
	}),
	'databases.deleteQuota': z.strictObject({
		'database-id': pathId,
		'client-id': pathId,
		username: pathId,
	}),
	'databases.listAvailableConnectors': z.strictObject({
		'database-id': pathId,
	}),
	'databases.getConnectorConfigurationSchema': z.strictObject({
		'database-id': pathId,
		'connector-class': pathId,
	}),
	'databases.listConnectors': z.strictObject({ 'database-id': pathId }),
	'databases.createConnector': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			name: z.string(),
			class: z.string(),
			topics: z.string(),
			config: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'databases.getConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.updateConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
		body: z
			.strictObject({
				topics: z.string().optional(),
				config: z.record(z.string(), z.json()).optional(),
			})
			.optional(),
	}),
	'databases.deleteConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.getConnectorStatus': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.restartConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.pauseConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.resumeConnector': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
	}),
	'databases.restartConnectorTask': z.strictObject({
		'database-id': pathId,
		'connector-name': pathId,
		'task-id': pathId,
	}),
	'databases.listMaintenanceUpdates': z.strictObject({ 'database-id': pathId }),
	'databases.startMaintenanceUpdates': z.strictObject({
		'database-id': pathId,
	}),
	'databases.listAlerts': z.strictObject({
		'database-id': pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
		body: z.strictObject({
			period: z.enum(['day', 'week', 'month', 'year']),
			acknowledged: z.enum(['include']).optional(),
		}),
	}),
	'databases.acknowledgeAlert': z.strictObject({
		'database-id': pathId,
		'alert-id': pathId,
	}),
	'databases.getMigrationStatus': z.strictObject({ 'database-id': pathId }),
	'databases.startMigration': z.strictObject({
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
	'databases.detachMigration': z.strictObject({
		'database-id': pathId,
	}),
	'databases.addReadReplica': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({ region: z.string(), label: z.string() }),
	}),
	'databases.promoteReadReplica': z.strictObject({
		'database-id': pathId,
	}),
	'databases.getBackupInfo': z.strictObject({ 'database-id': pathId }),
	'databases.restoreFromBackup': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			label: z.string(),
			type: z.string().optional(),
			date: z.string().optional(),
			time: z.string().optional(),
		}),
	}),
	'databases.fork': z.strictObject({
		'database-id': pathId,
		body: z.strictObject({
			label: z.string(),
			region: z.string(),
			plan: z.string(),
			vpc_id: z.union([z.string(), z.number().int()]).optional(),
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
				autodb_idle_timeout: z
					.union([z.number().int(), z.string().regex(/^\d+$/)])
					.optional(),
				autodb_max_db_connections: z.number().int().optional(),
				autodb_pool_mode: z.string().optional(),
				autodb_pool_size: z.number().int().optional(),
				ignore_startup_parameters: z.array(z.json()).optional(),
				max_prepared_statements: z
					.union([z.number().int(), z.string().regex(/^\d+$/)])
					.optional(),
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
	'tickets.list': z.strictObject({
		subject: z.string().optional(),
		sub_uuid: z.union([z.string(), z.number().int()]).optional(),
		sub_status: z.string().optional(),
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'tickets.create': z.strictObject({
		body: z.strictObject({
			subject: z.string(),
			description: z.string(),
			'sub-uuid': z.string().optional(),
			category: z.string().optional(),
			severity: z.string().optional(),
			severity_custom: z.string().optional(),
			attachments: z
				.array(
					z.strictObject({
						filename: z.string().optional(),
						file: FileInputSchema,
					}),
				)
				.max(10)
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
	'tickets.listSeverityOptions': z.strictObject({}),
	'tickets.get': z.strictObject({ reference: pathId }),
	'tickets.close': z.strictObject({ reference: pathId }),
	'tickets.resolve': z.strictObject({ reference: pathId }),
	'tickets.requestTaxExemption': z.strictObject({
		body: z.strictObject({
			tax_id: z.union([z.string(), z.number().int()]),
			signature: z.string(),
			attachments: z
				.array(z.strictObject({ filename: z.string(), data: z.string() }))
				.optional(),
		}),
	}),
	'tickets.listReplies': z.strictObject({
		reference: pathId,
		per_page: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'tickets.rateReply': z.strictObject({
		reference: pathId,
		'ticket-reply-index': pathId,
		body: z.strictObject({ comment: z.string(), rating: z.number() }),
	}),
	'tickets.getReplyAttachment': z.strictObject({
		reference: pathId,
		'ticket-reply-index': pathId,
		'ticket-attachment-index': pathId,
	}),
	'vfs.listRegions': z.strictObject({}),
	'vfs.list': z.strictObject({}),
	'vfs.create': z.strictObject({
		body: z.strictObject({
			region: z.string(),
			label: z.string(),
			storage_size: z.strictObject({ gb: z.number().int() }),
			disk_type: z.enum(['nvme']).optional(),
			tags: z.array(z.string()).optional(),
		}),
	}),
	'vfs.get': z.strictObject({ vfs_id: pathId }),
	'vfs.update': z.strictObject({
		vfs_id: pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				storage_size: z.strictObject({ gb: z.number().int() }).optional(),
			})
			.optional(),
	}),
	'vfs.delete': z.strictObject({ vfs_id: pathId }),
	'vfs.listAttachments': z.strictObject({ vfs_id: pathId }),
	'vfs.createAttachment': z.strictObject({ vfs_id: pathId, vps_id: pathId }),
	'vfs.getAttachment': z.strictObject({ vfs_id: pathId, vps_id: pathId }),
	'vfs.deleteAttachment': z.strictObject({ vfs_id: pathId, vps_id: pathId }),
	'policies.list': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'policies.create': z.strictObject({
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				policy_document: z.record(z.string(), z.json()).optional(),
				version: z.string().optional(),
			})
			.optional(),
	}),
	'policies.get': z.strictObject({ id: pathId }),
	'policies.update': z.strictObject({
		id: pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				policy_document: z.record(z.string(), z.json()).optional(),
			})
			.optional(),
	}),
	'policies.delete': z.strictObject({ id: pathId }),
	'policies.restore': z.strictObject({ id: pathId }),
	'policies.listGroups': z.strictObject({
		policy_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'policies.attachGroup': z.strictObject({
		policy_id: pathId,
		group_id: pathId,
	}),
	'policies.detachGroup': z.strictObject({
		policy_id: pathId,
		group_id: pathId,
	}),
	'policies.listUsers': z.strictObject({
		policy_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'policies.attachUser': z.strictObject({
		policy_id: pathId,
		user_id: pathId,
	}),
	'policies.detachUser': z.strictObject({
		policy_id: pathId,
		user_id: pathId,
	}),
	'roles.list': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'roles.create': z.strictObject({
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				role_type: z.string().optional(),
				max_session_duration: z.number().int().optional(),
			})
			.optional(),
	}),
	'roles.get': z.strictObject({ id: pathId }),
	'roles.update': z.strictObject({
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
	'roles.delete': z.strictObject({ id: pathId }),
	'roles.restore': z.strictObject({ id: pathId }),
	'roles.listGroups': z.strictObject({
		role_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'roles.assignGroup': z.strictObject({
		role_id: pathId,
		group_id: pathId,
	}),
	'roles.removeGroup': z.strictObject({
		role_id: pathId,
		group_id: pathId,
	}),
	'roles.listUsers': z.strictObject({
		role_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'roles.assignUser': z.strictObject({
		role_id: pathId,
		user_id: pathId,
	}),
	'roles.removeUser': z.strictObject({
		role_id: pathId,
		user_id: pathId,
	}),
	'roles.listPolicies': z.strictObject({
		role_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'roles.assignPolicy': z.strictObject({
		role_id: pathId,
		policy_id: pathId,
	}),
	'roles.removePolicy': z.strictObject({
		role_id: pathId,
		policy_id: pathId,
	}),
	'groups.list': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'groups.create': z.strictObject({
		body: z
			.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
			})
			.optional(),
	}),
	'groups.get': z.strictObject({
		id: pathId,
		show_last_activity: z.boolean().optional(),
	}),
	'groups.update': z.strictObject({
		id: pathId,
		body: z
			.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
			})
			.optional(),
	}),
	'groups.delete': z.strictObject({ id: pathId }),
	'groups.listMembers': z.strictObject({
		group_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'groups.addMember': z.strictObject({
		group_id: pathId,
		body: z.strictObject({ display_name: z.string().optional() }).optional(),
	}),
	'groups.getMember': z.strictObject({ group_id: pathId, id: pathId }),
	'groups.removeMember': z.strictObject({
		group_id: pathId,
		id: pathId,
	}),
	'groups.restoreMember': z.strictObject({
		group_id: pathId,
		id: pathId,
	}),
	'groups.listRoles': z.strictObject({
		id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'groups.listPolicies': z.strictObject({
		id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'users.listCurrentGroups': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'users.listCurrentRoles': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'users.listCurrentPolicies': z.strictObject({
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'users.listGroups': z.strictObject({
		user_id: pathId,
		per_page: z.number().optional(),
		cursor: z.string().optional(),
	}),
	'instances.setBackupSchedule': z.strictObject({
		'instance-id': pathId,
		body: z.strictObject({
			type: z.enum([
				'daily',
				'weekly',
				'monthly',
				'daily_alt_even',
				'daily_alt_odd',
			]),
			hour: z.number().int().min(0).max(23).optional(),
			dow: z.number().int().min(1).max(7).optional(),
			dom: z.number().int().min(1).max(28).optional(),
		}),
	}),
	'kubernetes.startUpgrade': z.strictObject({
		'vke-id': pathId,
		body: z.strictObject({ upgrade_version: z.string().min(1) }),
	}),
};
export const vultrEndpointOutputSchemas = {
	'cdns.listPullZones': z
		.looseObject({
			pull_zones: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'pull_zones'),
			'Expected pull_zones collection',
		),
	'cdns.createPullZone': z.looseObject({
		pull_zone: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'cdns.getPullZone': z.looseObject({
		pull_zone: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'cdns.updatePullZone': z.looseObject({
		pull_zone: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'cdns.deletePullZone': z.null(),
	'cdns.purgePullZone': z.array(z.json()),

	'cdns.listPushZones': z
		.looseObject({
			push_zones: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'push_zones'),
			'Expected push_zones collection',
		),
	'cdns.createPushZone': z.looseObject({
		push_zone: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'cdns.getPushZone': z.looseObject({
		push_zone: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'cdns.updatePushZone': z.looseObject({
		push_zone: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'cdns.deletePushZone': z.null(),

	'vpcs.get': z.looseObject({
		vpc: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			description: z.string().nullish(),
			v4_subnet: z.string().nullish(),
			v4_subnet_mask: numeric.nullish(),
			internet: z.looseObject({}).nullish(),
		}),
	}),
	'vpcs.delete': z.null(),
	'vpcs.update': z.null(),
	'vpcs.list': z
		.looseObject({
			vpcs: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'vpcs'),
			'Expected vpcs collection',
		),
	'vpcs.create': z.looseObject({
		vpc: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			date_created: z.string().nullish(),
			description: z.string().nullish(),
			v4_subnet: z.string().nullish(),
			v4_subnet_mask: numeric.nullish(),
			internet: z.looseObject({}).nullish(),
		}),
	}),
	'vpcs.listAttachments': z
		.looseObject({
			attachments: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'attachments'),
			'Expected attachments collection',
		),
	'vpcs.listNatGateways': z
		.looseObject({
			nat_gateways: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'nat_gateways'),
			'Expected nat_gateways collection',
		),
	'vpcs.createNatGateway': z.looseObject({
		nat_gateway: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			vpc_id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]).nullish(),
			vpc_id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]).nullish(),
			vpc_id: z.union([z.string(), z.number()]).nullish(),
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
	'vpcs.listNatGatewayFirewallRules': z
		.looseObject({
			firewall_rules: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'firewall_rules'),
			'Expected firewall_rules collection',
		),
	'vpcs.createNatGatewayFirewallRule': z.looseObject({
		firewall_rule: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]).nullish(),
			action: z.string().nullish(),
			protocol: z.string().nullish(),
			port: z.union([z.string(), numeric]).nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayFirewallRule': z.null(),
	'vpcs.listNatGatewayPortForwardingRules': z
		.looseObject({
			port_forwarding_rules: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'port_forwarding_rules'),
			'Expected port_forwarding_rules collection',
		),
	'vpcs.createNatGatewayPortForwardingRule': z.looseObject({
		port_forwarding_rule: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]).nullish(),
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
	'vpcs.listNatGatewayVirtualIps': z
		.looseObject({
			virtual_ips: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					ip: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'virtual_ips'),
			'Expected virtual_ips collection',
		),
	'vpcs.createNatGatewayVirtualIp': z.looseObject({
		virtual_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]).nullish(),
			ip: z.string().nullish(),
			ip_type: z.string().nullish(),
			port: numeric.nullish(),
			health_check_port: numeric.nullish(),
			mac_address: z.string().nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayVipBackendIp': z.null(),
	'vpcs.listNatGatewayDnsOverrides': z
		.looseObject({
			dns_overrides: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'dns_overrides'),
			'Expected dns_overrides collection',
		),
	'vpcs.createNatGatewayDnsOverride': z.looseObject({
		dns_override: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			domain: z.string().nullish(),
			records: z.array(z.json()).nullish(),
		}),
	}),
	'vpcs.getNatGatewayDnsOverride': z.looseObject({
		dns_override: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			domain: z.string().nullish(),
			records: z.array(z.json()).nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayDnsOverride': z.null(),
	'vpcs.createNatGatewayDnsOverrideRecord': z.looseObject({
		dns_override_record: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			data: z.string().nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.getNatGatewayDnsOverrideRecord': z.looseObject({
		dns_override_record: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			data: z.string().nullish(),
			notes: z.string().nullish(),
		}),
	}),
	'vpcs.deleteNatGatewayDnsOverrideRecord': z.null(),
	'users.get': z.looseObject({
		user: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'users.delete': z.null(),
	'users.update': z.null(),
	'users.getIpAllowlistEntry': z.looseObject({
		ip_whitelist_entry: z.looseObject({
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			date_added: z.string().nullish(),
			ip_type: z.string().nullish(),
		}),
	}),
	'users.listIpAllowlist': z
		.looseObject({
			ip_whitelist: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'ip_whitelist'),
			'Expected ip_whitelist collection',
		),
	'users.addIpAllowlistEntry': z.null(),
	'users.removeIpAllowlistEntry': z.null(),
	'users.listApiKeys': z.looseObject({
		api_keys: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]),
				name: z.string().nullish(),
				expire: z.boolean().nullish(),
				date_expire: z.string().nullish(),
			}),
		),
	}),
	'users.getApiKey': z.looseObject({
		api_key: z.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			expire: z.boolean().nullish(),
			date_expire: z.string().nullish(),
		}),
	}),
	'users.deleteApiKey': z.null(),
	'users.list': z
		.looseObject({
			users: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'users'),
			'Expected users collection',
		),
	'users.create': z.looseObject({
		user: z.looseObject({
			api_key: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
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
	'sshKeys.get': z.looseObject({
		ssh_key: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			date_created: z.string().nullish(),
			name: z.string().nullish(),
			ssh_key: z.string().nullish(),
		}),
	}),
	'sshKeys.update': z.null(),
	'sshKeys.delete': z.null(),
	'sshKeys.list': z
		.looseObject({
			ssh_keys: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'ssh_keys'),
			'Expected ssh_keys collection',
		),
	'sshKeys.create': z.looseObject({
		ssh_key: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			date_created: z.string().nullish(),
			name: z.string().nullish(),
			ssh_key: z.string().nullish(),
		}),
	}),
	'snapshots.delete': z.null(),
	'snapshots.get': z.looseObject({
		snapshot: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			date_created: z.string().nullish(),
			date_expires: z.string().nullish(),
			description: z.string().nullish(),
			size: numeric.nullish(),
			status: z.string().nullish(),
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'snapshots.update': z.null(),
	'snapshots.list': z
		.looseObject({
			snapshots: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'snapshots'),
			'Expected snapshots collection',
		),
	'snapshots.create': z.looseObject({
		snapshot: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			date_created: z.string().nullish(),
			date_expires: z.string().nullish(),
			description: z.string().nullish(),
			size: numeric.nullish(),
			status: z.string().nullish(),
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'snapshots.importFromUrl': z.looseObject({
		snapshot: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			date_created: z.string().nullish(),
			date_expires: z.string().nullish(),
			description: z.string().nullish(),
			size: numeric.nullish(),
			status: z.string().nullish(),
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'reservedIps.get': z.looseObject({
		reserved_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			ip_type: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			label: z.string().nullish(),
			instance_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'reservedIps.delete': z.null(),
	'reservedIps.update': z.looseObject({
		reserved_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			ip_type: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			label: z.string().nullish(),
			instance_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'reservedIps.list': z
		.looseObject({
			reserved_ips: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'reserved_ips'),
			'Expected reserved_ips collection',
		),
	'reservedIps.create': z.looseObject({
		reserved_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			ip_type: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			label: z.string().nullish(),
			instance_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'reservedIps.attach': z.null(),
	'reservedIps.detach': z.null(),
	'reservedIps.convert': z.looseObject({
		reserved_ip: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			ip_type: z.string().nullish(),
			subnet: z.string().nullish(),
			subnet_size: numeric.nullish(),
			label: z.string().nullish(),
			instance_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'reservedIps.getReverseDns': z
		.union([
			z.looseObject({ ipv4: z.string().nullish() }),
			z.looseObject({ ipv6: z.array(z.json()).nullish() }),
		])
		.refine(hasResult, 'Missing response fields'),
	'reservedIps.setReverseDnsIpv4': z.null(),
	'reservedIps.setReverseDnsIpv6': z.null(),
	'reservedIps.deleteReverseDnsIpv6': z.null(),
	'os.list': z
		.looseObject({
			os: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'os'),
			'Expected os collection',
		),
	'applications.list': z
		.looseObject({
			applications: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'applications'),
			'Expected applications collection',
		),
	'applications.listVariables': z
		.looseObject({
			variables: z.array(z.looseObject({ name: z.string().nullish() })),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'variables'),
			'Expected variables collection',
		),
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
	'account.getBgp': z.looseObject({
		asn: numeric,
		enabled: z.boolean().nullish(),
	}),
	'account.setUpBgp': z
		.looseObject({
			ticket_reference: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'account.listBgpPrefixes': z
		.looseObject({
			prefixes: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'prefixes'),
			'Expected prefixes collection',
		),
	'account.addBgpPrefixes': z
		.looseObject({
			ticket_reference: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'account.getBandwidth': z.looseObject({
		bandwidth: z.looseObject({
			previous_month: z.looseObject({}).nullish(),
			current_month_to_date: z.looseObject({}).nullish(),
			current_month_projected: z.looseObject({}).nullish(),
		}),
	}),
	'account.listCustomSubscriptions': z
		.looseObject({
			custom_subscriptions: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'custom_subscriptions'),
			'Expected custom_subscriptions collection',
		),
	'account.getCustomSubscription': z.looseObject({
		custom_subscription: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'backups.list': z
		.looseObject({
			backups: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'backups'),
			'Expected backups collection',
		),
	'blocks.list': z
		.looseObject({
			blocks: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'blocks'),
			'Expected blocks collection',
		),
	'blocks.create': z.looseObject({
		block: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			mount_id: z.union([z.string(), z.number()]).nullish(),
			block_type: z.string().nullish(),
			os_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
			bootable: z.boolean().nullish(),
		}),
	}),
	'blocks.get': z.looseObject({
		block: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			mount_id: z.union([z.string(), z.number()]).nullish(),
			block_type: z.string().nullish(),
			os_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
			bootable: z.boolean().nullish(),
		}),
	}),
	'blocks.update': z.null(),
	'blocks.delete': z.null(),
	'blocks.attach': z.null(),
	'blocks.detach': z.null(),
	'blocks.listSnapshots': z
		.looseObject({
			snapshots: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'snapshots'),
			'Expected snapshots collection',
		),
	'blocks.createSnapshot': z.union([
		z.looseObject({
			block: z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				block_id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]),
			block_id: z.union([z.string(), z.number()]).nullish(),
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
	'blocks.getSnapshot': z.union([
		z.looseObject({
			snapshot: z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				block_id: z.union([z.string(), z.number()]).nullish(),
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
			id: z.union([z.string(), z.number()]),
			block_id: z.union([z.string(), z.number()]).nullish(),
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
	'blocks.updateSnapshot': z.null(),
	'blocks.deleteSnapshot': z.null(),
	'firewalls.listGroups': z
		.looseObject({
			firewall_groups: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'firewall_groups'),
			'Expected firewall_groups collection',
		),
	'firewalls.createGroup': z.looseObject({
		firewall_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			description: z.string().nullish(),
			date_created: z.string().nullish(),
			date_modified: z.string().nullish(),
			instance_count: numeric.nullish(),
			rule_count: numeric.nullish(),
			max_rule_count: numeric.nullish(),
		}),
	}),
	'firewalls.getGroup': z.looseObject({
		firewall_group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			description: z.string().nullish(),
			date_created: z.string().nullish(),
			date_modified: z.string().nullish(),
			instance_count: numeric.nullish(),
			rule_count: numeric.nullish(),
			max_rule_count: numeric.nullish(),
		}),
	}),
	'firewalls.updateGroup': z.null(),
	'firewalls.deleteGroup': z.null(),
	'firewalls.listRules': z
		.looseObject({
			firewall_rules: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'firewall_rules'),
			'Expected firewall_rules collection',
		),
	'firewalls.createRule': z.looseObject({
		firewall_rule: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'firewalls.deleteRule': z.null(),
	'firewalls.getRule': z.looseObject({
		firewall_rule: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'iso.list': z
		.looseObject({
			isos: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'isos'),
			'Expected isos collection',
		),
	'iso.create': z.looseObject({
		iso: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			date_created: z.string().nullish(),
			description: z.string().nullish(),
			filename: z.string().nullish(),
			size: numeric.nullish(),
			md5sum: z.string().nullish(),
			sha512sum: z.string().nullish(),
			status: z.string().nullish(),
		}),
	}),
	'iso.get': z.looseObject({
		iso: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			date_created: z.string().nullish(),
			description: z.string().nullish(),
			filename: z.string().nullish(),
			size: numeric.nullish(),
			md5sum: z.string().nullish(),
			sha512sum: z.string().nullish(),
			status: z.string().nullish(),
		}),
	}),
	'iso.update': z.null(),
	'iso.delete': z.null(),
	'iso.listPublic': z
		.looseObject({
			public_isos: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'public_isos'),
			'Expected public_isos collection',
		),
	'objectStorage.list': z
		.looseObject({
			object_storages: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'object_storages'),
			'Expected object_storages collection',
		),
	'objectStorage.create': z.looseObject({
		object_storage: z.looseObject({
			s3_access_key: z.string().nullish(),
			s3_secret_key: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			date_created: z.string().nullish(),
			cluster_id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			label: z.string().nullish(),
			status: z.string().nullish(),
			s3_hostname: z.string().nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'objectStorage.get': z.looseObject({
		object_storage: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			date_created: z.string().nullish(),
			cluster_id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			label: z.string().nullish(),
			status: z.string().nullish(),
			s3_hostname: z.string().nullish(),
			pending_charges: numeric.nullish(),
		}),
	}),
	'objectStorage.delete': z.null(),
	'objectStorage.update': z.null(),
	'objectStorage.deleteBucket': z.null(),
	'objectStorage.deleteLifecyclePolicy': z.null(),
	'objectStorage.listClusters': z
		.looseObject({
			clusters: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'clusters'),
			'Expected clusters collection',
		),
	'objectStorage.listTiers': z
		.looseObject({
			tiers: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'tiers'),
			'Expected tiers collection',
		),
	'objectStorage.listClusterTiers': z
		.looseObject({
			tiers: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'tiers'),
			'Expected tiers collection',
		),
	'blocks.getCloneStatus': z.looseObject({
		id: z.union([z.string(), z.number()]),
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
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					region: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'domains.list': z
		.looseObject({
			domains: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'domains'),
			'Expected domains collection',
		),
	'domains.create': z.looseObject({
		domain: z.looseObject({
			domain: z.string().nullish(),
			date_created: z.string().nullish(),
			dns_sec: z.string().nullish(),
		}),
	}),
	'domains.get': z.looseObject({
		domain: z.looseObject({
			domain: z.string().nullish(),
			date_created: z.string().nullish(),
			dns_sec: z.string().nullish(),
		}),
	}),
	'domains.delete': z.null(),
	'domains.update': z.null(),
	'domains.getSoa': z.looseObject({
		dns_soa: z.looseObject({
			nsprimary: z.string().nullish(),
			email: z.string().nullish(),
		}),
	}),
	'domains.updateSoa': z.null(),
	'domains.getDnssec': z.looseObject({ dns_sec: z.array(z.string()) }),
	'domains.createRecord': z.looseObject({
		record: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			data: z.string().nullish(),
			priority: numeric.nullish(),
			ttl: numeric.nullish(),
		}),
	}),
	'domains.listRecords': z
		.looseObject({
			records: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'records'),
			'Expected records collection',
		),
	'domains.getRecord': z.looseObject({
		record: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			data: z.string().nullish(),
			priority: numeric.nullish(),
			ttl: numeric.nullish(),
		}),
	}),
	'domains.updateRecord': z.null(),
	'domains.deleteRecord': z.null(),
	'regions.list': z
		.looseObject({
			regions: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'regions'),
			'Expected regions collection',
		),
	'regions.listAvailablePlans': z
		.looseObject({
			available_plans: z.array(z.string()),
			available_vpc_only_plans: z.array(z.string()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'loadBalancers.list': z
		.looseObject({
			load_balancers: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'load_balancers'),
			'Expected load_balancers collection',
		),
	'loadBalancers.create': z.looseObject({
		load_balancer: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			global_parent_id: z.union([z.string(), z.number()]).nullish(),
			global_regions: z.array(z.json()).nullish(),
			global_children_ids: z.array(z.string()).nullish(),
			global_cname: z.string().nullish(),

			pending_charges: numeric.nullish(),
			is_vke: z.boolean().nullish(),
			cname: z.string().nullish(),
		}),
	}),
	'loadBalancers.get': z.looseObject({
		load_balancer: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			global_parent_id: z.union([z.string(), z.number()]).nullish(),
			global_regions: z.array(z.json()).nullish(),
			global_children_ids: z.array(z.string()).nullish(),
			global_cname: z.string().nullish(),

			pending_charges: numeric.nullish(),
			is_vke: z.boolean().nullish(),
			cname: z.string().nullish(),
		}),
	}),
	'loadBalancers.update': z.null(),
	'loadBalancers.delete': z.null(),
	'loadBalancers.deleteSsl': z.null(),
	'loadBalancers.deleteAutoSsl': z.null(),
	'loadBalancers.listForwardingRules': z
		.looseObject({
			forwarding_rules: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'forwarding_rules'),
			'Expected forwarding_rules collection',
		),
	'loadBalancers.createForwardingRules': z.null(),
	'loadBalancers.getForwardingRule': z.looseObject({
		forwarding_rule: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			frontend_protocol: z.string().nullish(),
			frontend_port: numeric.nullish(),
			backend_protocol: z.string().nullish(),
			backend_port: numeric.nullish(),
		}),
	}),
	'loadBalancers.deleteForwardingRule': z.null(),
	'loadBalancers.getReverseDns': z.looseObject({
		ipv4: z.array(z.string()),
		ipv6: z.array(z.looseObject({ ip: z.string().nullish() })).nullish(),
	}),
	'loadBalancers.createReverseDnsIpv4': z.null(),
	'loadBalancers.createReverseDnsIpv6': z.null(),
	'loadBalancers.deleteReverseDns': z.null(),
	'loadBalancers.listGlobalRegions': z
		.looseObject({
			global_regions: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'global_regions'),
			'Expected global_regions collection',
		),
	'loadBalancers.createGlobalRegion': z.null(),
	'loadBalancers.deleteGlobalRegion': z.null(),
	'plans.list': z
		.looseObject({
			plans: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'plans'),
			'Expected plans collection',
		),
	'plans.listBareMetal': z.union([
		z.looseObject({
			plans: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		z.looseObject({
			plans_metal: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
	]),
	'bareMetals.list': z
		.looseObject({
			bare_metals: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'bare_metals'),
			'Expected bare_metals collection',
		),
	'bareMetals.create': z.union([
		z.looseObject({
			baremetal: z.looseObject({
				default_password: z.string().nullish(),
				id: z.union([z.string(), z.number()]).nullish(),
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
				os_id: z.union([z.string(), z.number()]).nullish(),
				app_id: z.union([z.string(), z.number()]).nullish(),
				image_id: z.union([z.string(), z.number()]).nullish(),
				snapshot_id: z.union([z.string(), z.number()]).nullish(),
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
				default_password: z.string().nullish(),
				id: z.union([z.string(), z.number()]).nullish(),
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
				os_id: z.union([z.string(), z.number()]).nullish(),
				app_id: z.union([z.string(), z.number()]).nullish(),
				image_id: z.union([z.string(), z.number()]).nullish(),
				snapshot_id: z.union([z.string(), z.number()]).nullish(),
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
	'bareMetals.get': z.looseObject({
		bare_metal: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
			image_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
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
	'bareMetals.update': z.looseObject({
		bare_metal: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
			image_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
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
	'bareMetals.delete': z.null(),
	'bareMetals.getIpv4': z.looseObject({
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
	'bareMetals.getIpv6': z.looseObject({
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
	'bareMetals.setReverseIpv4': z.null(),
	'bareMetals.setReverseIpv6': z.null(),
	'bareMetals.resetReverseIpv4': z.null(),
	'bareMetals.listReverseIpv6': z
		.looseObject({
			reverse_ipv6s: z.array(z.looseObject({ ip: z.string().nullish() })),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'reverse_ipv6s'),
			'Expected reverse_ipv6s collection',
		),
	'bareMetals.deleteReverseIpv6': z.null(),
	'bareMetals.start': z.null(),
	'bareMetals.reboot': z.null(),
	'bareMetals.reinstall': z.looseObject({
		bare_metal: z.looseObject({
			default_password: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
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
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
			image_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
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
	'bareMetals.halt': z.null(),
	'bareMetals.getBandwidth': z.looseObject({
		bandwidth: z.looseObject({
			'2020-10-10': z.looseObject({}).nullish(),
			'2020-10-11': z.looseObject({}).nullish(),
		}),
	}),
	'bareMetals.haltMany': z.null(),
	'bareMetals.rebootMany': z.null(),
	'bareMetals.startMany': z.null(),
	'instances.list': z
		.looseObject({
			instances: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'instances'),
			'Expected instances collection',
		),
	'instances.create': z.looseObject({
		instance: z.looseObject({
			default_password: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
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
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
			image_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
			firewall_group_id: z.union([z.string(), z.number()]).nullish(),
			features: z.array(z.string()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			user_scheme: z.string().nullish(),
			vke_cluster_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'instances.get': z.looseObject({
		instance: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
			image_id: z.union([z.string(), z.number()]).nullish(),
			script_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
			firewall_group_id: z.union([z.string(), z.number()]).nullish(),
			features: z.array(z.string()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			user_scheme: z.string().nullish(),
			vke_cluster_id: z.union([z.string(), z.number()]).nullish(),
			preemptible: z.boolean().nullish(),
			preempted: z.boolean().nullish(),
			preemptible_sec_terminate: numeric.nullish(),
			preemptible_date_terminate: z.string().nullish(),
		}),
	}),
	'instances.update': z.looseObject({
		instance: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
			image_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
			firewall_group_id: z.union([z.string(), z.number()]).nullish(),
			features: z.array(z.string()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			user_scheme: z.string().nullish(),
			vke_cluster_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'instances.delete': z.null(),
	'instances.haltMany': z.null(),
	'instances.rebootMany': z.null(),
	'instances.startMany': z.null(),
	'instances.start': z.null(),
	'instances.reboot': z.null(),
	'instances.reinstall': z.looseObject({
		instance: z.looseObject({
			default_password: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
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
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
			image_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
			firewall_group_id: z.union([z.string(), z.number()]).nullish(),
			features: z.array(z.string()).nullish(),
			plan: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			user_scheme: z.string().nullish(),
			vke_cluster_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'instances.getBandwidth': z.looseObject({
		bandwidth: z.looseObject({
			'2020-10-10': z.looseObject({}).nullish(),
			'2020-10-11': z.looseObject({}).nullish(),
		}),
	}),
	'instances.getNeighbors': z.looseObject({
		neighbors: z.array(z.string()),
	}),
	'instances.listVpcs': z
		.looseObject({
			vpcs: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'vpcs'),
			'Expected vpcs collection',
		),
	'instances.getIsoStatus': z.looseObject({
		iso_status: z.looseObject({
			iso_id: z.union([z.string(), z.number()]).nullish(),
			state: z.string().nullish(),
		}),
	}),
	'instances.attachIso': z.looseObject({
		iso_status: z.looseObject({
			state: z.string().nullish(),
			iso_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'instances.detachIso': z.looseObject({
		iso_status: z.looseObject({ state: z.string().nullish() }),
	}),
	'instances.attachVpc': z.null(),
	'instances.detachVpc': z.null(),
	'instances.getBackupSchedule': z.looseObject({
		backup_schedule: z.looseObject({
			enabled: z.boolean().nullish(),
			type: z.string().nullish(),
			next_scheduled_time_utc: z.string().nullish(),
			hour: numeric.nullish(),
			dow: numeric.nullish(),
			dom: numeric.nullish(),
		}),
	}),
	'instances.restore': z.looseObject({
		status: z.looseObject({
			restore_type: z.string().nullish(),
			restore_id: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
		}),
	}),
	'instances.getIpv4': z.looseObject({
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
	'instances.createIpv4': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'instances.getIpv6': z.looseObject({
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
	'instances.createReverseIpv6': z.null(),
	'instances.listIpv6Reverse': z
		.looseObject({
			reverse_ipv6s: z.array(z.looseObject({ ip: z.string().nullish() })),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'reverse_ipv6s'),
			'Expected reverse_ipv6s collection',
		),
	'instances.createReverseIpv4': z.null(),
	'backups.get': z.looseObject({
		backup: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			date_created: z.string().nullish(),
			description: z.string().nullish(),
			size: numeric.nullish(),
			status: z.string().nullish(),
			os_id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
		}),
	}),
	'instances.halt': z.null(),
	'instances.resetReverseIpv4': z.null(),
	'instances.deleteIpv4': z.null(),
	'instances.deleteReverseIpv6': z.null(),
	'instances.listUpgrades': z
		.looseObject({
			upgrades: z.looseObject({
				applications: z.array(z.json()).nullish(),
				os: z.array(z.json()).nullish(),
				plans: z.array(z.json()).nullish(),
				plans_available: z.array(z.json()).nullish(),
			}),
		})
		.refine(hasResult, 'Missing response fields'),
	'instances.getJob': z.looseObject({
		job: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			vps_id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			state: z.string().nullish(),
			info: z.string().nullish(),
			added_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'bareMetals.listUpgrades': z
		.looseObject({
			upgrades: z.looseObject({
				applications: z.array(z.json()).nullish(),
				os: z.array(z.json()).nullish(),
			}),
		})
		.refine(hasResult, 'Missing response fields'),
	'bareMetals.attachVpc': z.null(),
	'bareMetals.detachVpc': z.null(),
	'bareMetals.listVpcs': z
		.looseObject({
			vpcs: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'vpcs'),
			'Expected vpcs collection',
		),
	'loadBalancers.listFirewallRules': z
		.looseObject({
			firewall_rules: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'firewall_rules'),
			'Expected firewall_rules collection',
		),
	'loadBalancers.createFirewallRule': z.null(),
	'loadBalancers.getFirewallRule': z.looseObject({
		firewall_rule: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			port: numeric.nullish(),
			source: z.string().nullish(),
			ip_type: z.string().nullish(),
		}),
	}),
	'loadBalancers.deleteFirewallRule': z.null(),
	'kubernetes.createCluster': z.looseObject({
		vke_cluster: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			firewall_group_id: z.union([z.string(), z.number()]).nullish(),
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
	'kubernetes.listClusters': z
		.looseObject({
			vke_clusters: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					ip: z.string().nullish(),
					region: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'vke_clusters'),
			'Expected vke_clusters collection',
		),
	'kubernetes.getCluster': z.looseObject({
		vke_cluster: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			firewall_group_id: z.union([z.string(), z.number()]).nullish(),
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
	'kubernetes.updateCluster': z.null(),
	'kubernetes.deleteCluster': z.null(),
	'kubernetes.deleteClusterAndResources': z.null(),
	'kubernetes.listResources': z
		.looseObject({
			resources: z.looseObject({
				block_storage: z.array(z.json()).nullish(),
				load_balancer: z.array(z.json()).nullish(),
			}),
		})
		.refine(hasResult, 'Missing response fields'),
	'kubernetes.listNodes': z
		.looseObject({
			worker_nodes: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					ip: z.string().nullish(),
					status: z.string().nullish(),
					region: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'worker_nodes'),
			'Expected worker_nodes collection',
		),
	'kubernetes.listUpgrades': z
		.looseObject({
			available_upgrades: z.array(z.string()),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'available_upgrades'),
			'Expected available_upgrades collection',
		),
	'kubernetes.listApplications': z
		.looseObject({
			apps: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'apps'),
			'Expected apps collection',
		),
	'kubernetes.installApplication': z.looseObject({
		app_deployment: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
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
	'kubernetes.listClusterApplications': z
		.looseObject({
			app_deployments: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'app_deployments'),
			'Expected app_deployments collection',
		),
	'kubernetes.getClusterApplication': z.looseObject({
		app_deployment: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			app_id: z.union([z.string(), z.number()]).nullish(),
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
	'kubernetes.deleteApplication': z.null(),
	'kubernetes.upgradeApplication': z.null(),
	'kubernetes.createNodePool': z.looseObject({
		node_pool: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'kubernetes.listNodePools': z
		.looseObject({
			node_pools: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					labels: z.json().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'node_pools'),
			'Expected node_pools collection',
		),
	'kubernetes.getNodePool': z.looseObject({
		node_pool: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'kubernetes.updateNodePool': z.looseObject({
		node_pool: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'kubernetes.deleteNodePool': z.null(),
	'kubernetes.listNodePoolLabels': z.union([
		z.looseObject({
			labels: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					key: z.string().nullish(),
					value: z.string().nullish(),
				}),
			),
		}),
		z.looseObject({
			labels: z.looseObject({
				key: z.string().nullish(),
				value: z.string().nullish(),
			}),
		}),
	]),
	'kubernetes.createNodePoolLabel': z.looseObject({
		label: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			key: z.string().nullish(),
			value: z.string().nullish(),
		}),
	}),
	'kubernetes.getNodePoolLabel': z.looseObject({
		label: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			key: z.string().nullish(),
			value: z.string().nullish(),
		}),
	}),
	'kubernetes.deleteNodePoolLabel': z.null(),
	'kubernetes.listNodePoolTaints': z.union([
		z.looseObject({
			taints: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					key: z.string().nullish(),
					value: z.string().nullish(),
					effect: z.string().nullish(),
				}),
			),
		}),
		z.looseObject({
			taints: z.looseObject({
				key: z.string().nullish(),
				value: z.string().nullish(),
			}),
		}),
	]),
	'kubernetes.createNodePoolTaint': z.looseObject({
		taint: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			key: z.string().nullish(),
			value: z.string().nullish(),
			effect: z.string().nullish(),
		}),
	}),
	'kubernetes.getNodePoolTaint': z.looseObject({
		taint: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			key: z.string().nullish(),
			value: z.string().nullish(),
			effect: z.string().nullish(),
		}),
	}),
	'kubernetes.deleteNodePoolTaint': z.null(),
	'kubernetes.listNodePoolNodes': z
		.looseObject({
			worker_nodes: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					ip: z.string().nullish(),
					status: z.string().nullish(),
					region: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'worker_nodes'),
			'Expected worker_nodes collection',
		),
	'kubernetes.deleteNodePoolInstance': z.null(),
	'kubernetes.recycleNodePoolInstance': z.null(),
	'kubernetes.listVersions': z
		.looseObject({
			versions: z.array(z.string()),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'versions'),
			'Expected versions collection',
		),
	'billing.listHistory': z
		.looseObject({
			billing_history: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'billing_history'),
			'Expected billing_history collection',
		),
	'billing.listInvoices': z
		.looseObject({
			billing_invoices: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'billing_invoices'),
			'Expected billing_invoices collection',
		),
	'billing.getInvoice': z.looseObject({
		billing_invoice: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			date: z.string().nullish(),
			description: z.string().nullish(),
			amount: numeric.nullish(),
			balance: numeric.nullish(),
		}),
	}),
	'billing.listInvoiceItems': z
		.looseObject({
			invoice_items: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'invoice_items'),
			'Expected invoice_items collection',
		),
	'billing.getPendingCharges': z.looseObject({
		pending_charges: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				type: z.string().nullish(),
			}),
		),
	}),
	'databases.listPlans': z
		.looseObject({
			plans: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'plans'),
			'Expected plans collection',
		),
	'databases.listAvailableServices': z
		.union([
			z.looseObject({ databases: z.array(z.looseObject({})) }),
			z.record(z.string(), z.array(z.string())),
		])
		.refine(hasResult, 'Missing response fields'),
	'databases.list': z
		.looseObject({
			databases: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
			meta: z.looseObject({ total: numeric.nullish() }).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'databases'),
			'Expected databases collection',
		),
	'databases.create': z.looseObject({
		database: z.looseObject({
			password: z.string().nullish(),
			access_key: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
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
			vpc_id: z.union([z.string(), z.number()]).nullish(),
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
			kafka_rest_uri: z.union([z.string(), z.boolean()]).nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.union([z.string(), z.boolean()]).nullish(),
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
	'databases.get': z.looseObject({
		database: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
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
			vpc_id: z.union([z.string(), z.number()]).nullish(),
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
			kafka_rest_uri: z.union([z.string(), z.boolean()]).nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.union([z.string(), z.boolean()]).nullish(),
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
	'databases.update': z.looseObject({
		database: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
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
			vpc_id: z.union([z.string(), z.number()]).nullish(),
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
			kafka_rest_uri: z.union([z.string(), z.boolean()]).nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.union([z.string(), z.boolean()]).nullish(),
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
	'databases.delete': z.null(),
	'databases.getUsage': z.looseObject({
		usage: z.looseObject({
			disk: z.looseObject({}).nullish(),
			memory: z.looseObject({}).nullish(),
			cpu: z.looseObject({}).nullish(),
		}),
	}),
	'databases.listUsers': z
		.looseObject({
			users: z.array(z.looseObject({})),
			meta: z.looseObject({ total: numeric.nullish() }).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'users'),
			'Expected users collection',
		),
	'databases.createUser': z.looseObject({
		user: z.looseObject({
			password: z.string().nullish(),
			access_key: z.string().nullish(),
			username: z.string().nullish(),
			encryption: z.string().nullish(),
			access_control: z.looseObject({}).nullish(),
			permission: z.string().nullish(),
			access_cert: z.string().nullish(),
		}),
	}),
	'databases.getUser': z.looseObject({
		user: z.looseObject({
			username: z.string().nullish(),
			encryption: z.string().nullish(),
			access_control: z.looseObject({}).nullish(),
			permission: z.string().nullish(),
			access_cert: z.string().nullish(),
		}),
	}),
	'databases.updateUser': z.looseObject({
		user: z.looseObject({
			password: z.string().nullish(),
			username: z.string().nullish(),
			encryption: z.string().nullish(),
			access_control: z.looseObject({}).nullish(),
			permission: z.string().nullish(),
			access_cert: z.string().nullish(),
		}),
	}),
	'databases.deleteUser': z.null(),
	'databases.setUserAcl': z.looseObject({
		user: z.looseObject({
			username: z.string().nullish(),
			encryption: z.string().nullish(),
			access_control: z.looseObject({}).nullish(),
			permission: z.string().nullish(),
			access_cert: z.string().nullish(),
		}),
	}),
	'databases.listSchemas': z
		.looseObject({
			dbs: z.array(z.looseObject({ name: z.string().nullish() })),
			meta: z.looseObject({ total: numeric.nullish() }).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'dbs'),
			'Expected dbs collection',
		),
	'databases.createSchema': z.looseObject({
		db: z.looseObject({ name: z.string().nullish() }),
	}),
	'databases.getSchema': z.looseObject({
		db: z.looseObject({ name: z.string().nullish() }),
	}),
	'databases.deleteSchema': z.null(),
	'databases.listTopics': z
		.looseObject({
			topics: z.array(z.looseObject({ name: z.string().nullish() })),
			meta: z.looseObject({ total: numeric.nullish() }).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'topics'),
			'Expected topics collection',
		),
	'databases.createTopic': z.looseObject({
		topic: z.looseObject({
			name: z.string().nullish(),
			partitions: numeric.nullish(),
			replication: numeric.nullish(),
			retention_hours: numeric.nullish(),
			retention_bytes: numeric.nullish(),
		}),
	}),
	'databases.getTopic': z.looseObject({
		topic: z.looseObject({
			name: z.string().nullish(),
			partitions: numeric.nullish(),
			replication: numeric.nullish(),
			retention_hours: numeric.nullish(),
			retention_bytes: numeric.nullish(),
		}),
	}),
	'databases.updateTopic': z.looseObject({
		topic: z.looseObject({
			name: z.string().nullish(),
			partitions: numeric.nullish(),
			replication: numeric.nullish(),
			retention_hours: numeric.nullish(),
			retention_bytes: numeric.nullish(),
		}),
	}),
	'databases.deleteTopic': z.null(),
	'databases.listQuotas': z
		.looseObject({
			quotas: z.array(z.looseObject({})),
			meta: z.looseObject({ total: numeric.nullish() }).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'quotas'),
			'Expected quotas collection',
		),
	'databases.createQuota': z.looseObject({
		quota: z.looseObject({
			client_id: z.union([z.string(), z.number()]).nullish(),
			user: z.string().nullish(),
			consumer_byte_rate: numeric.nullish(),
			producer_byte_rate: numeric.nullish(),
			request_percentage: numeric.nullish(),
		}),
	}),
	'databases.getQuota': z.looseObject({
		quota: z.looseObject({
			client_id: z.union([z.string(), z.number()]).nullish(),
			user: z.string().nullish(),
			consumer_byte_rate: numeric.nullish(),
			producer_byte_rate: numeric.nullish(),
			request_percentage: numeric.nullish(),
		}),
	}),
	'databases.updateQuota': z.looseObject({
		quota: z.looseObject({
			client_id: z.union([z.string(), z.number()]).nullish(),
			user: z.string().nullish(),
			consumer_byte_rate: numeric.nullish(),
			producer_byte_rate: numeric.nullish(),
			request_percentage: numeric.nullish(),
		}),
	}),
	'databases.deleteQuota': z.null(),
	'databases.listAvailableConnectors': z
		.looseObject({
			available_connectors: z.array(
				z.looseObject({ type: z.string().nullish() }),
			),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'available_connectors'),
			'Expected available_connectors collection',
		),
	'databases.getConnectorConfigurationSchema': z.looseObject({
		configuration_schema: z.array(
			z.looseObject({ name: z.string().nullish(), type: z.string().nullish() }),
		),
	}),
	'databases.listConnectors': z
		.looseObject({
			connectors: z.array(z.looseObject({ name: z.string().nullish() })),
			meta: z.looseObject({ total: numeric.nullish() }).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'connectors'),
			'Expected connectors collection',
		),
	'databases.createConnector': z.looseObject({
		connector: z.looseObject({
			name: z.string().nullish(),
			class: z.string().nullish(),
			plugin: z.looseObject({ type: z.string().nullish() }).nullish(),
			topics: z.string().nullish(),
			config: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'databases.getConnector': z.looseObject({
		connector: z.looseObject({
			name: z.string().nullish(),
			class: z.string().nullish(),
			plugin: z.looseObject({ type: z.string().nullish() }).nullish(),
			topics: z.string().nullish(),
			config: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'databases.updateConnector': z.looseObject({
		connector: z.looseObject({
			name: z.string().nullish(),
			class: z.string().nullish(),
			plugin: z.looseObject({ type: z.string().nullish() }).nullish(),
			topics: z.string().nullish(),
			config: z.record(z.string(), z.json()).nullish(),
		}),
	}),
	'databases.deleteConnector': z.null(),
	'databases.getConnectorStatus': z.looseObject({
		connector_status: z.looseObject({
			state: z.string().nullish(),
			tasks: z.array(z.json()).nullish(),
		}),
	}),
	'databases.restartConnector': z.null(),
	'databases.pauseConnector': z.null(),
	'databases.resumeConnector': z.null(),
	'databases.restartConnectorTask': z.null(),
	'databases.listMaintenanceUpdates': z
		.looseObject({
			available_updates: z.array(z.string()),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'available_updates'),
			'Expected available_updates collection',
		),
	'databases.startMaintenanceUpdates': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.listAlerts': z.union([
		z.looseObject({
			alerts: z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				message_id: z.union([z.string(), z.number()]).nullish(),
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
	'databases.acknowledgeAlert': z.null(),
	'databases.getMigrationStatus': z.looseObject({
		migration: z.looseObject({
			status: z.string().nullish(),
			method: z.string().nullish(),
			error: z.string().nullish(),
		}),
	}),
	'databases.startMigration': z.looseObject({
		migration: z.looseObject({
			status: z.string().nullish(),
			method: z.string().nullish(),
			error: z.string().nullish(),
		}),
	}),
	'databases.detachMigration': z.null(),
	'databases.addReadReplica': z.looseObject({
		database: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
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
			vpc_id: z.union([z.string(), z.number()]).nullish(),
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
			kafka_rest_uri: z.union([z.string(), z.boolean()]).nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.union([z.string(), z.boolean()]).nullish(),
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
	'databases.promoteReadReplica': z.null(),
	'databases.getBackupInfo': z.looseObject({
		latest_backup: z.looseObject({
			date: z.string().nullish(),
			time: z.string().nullish(),
		}),
		oldest_backup: z
			.looseObject({ date: z.string().nullish(), time: z.string().nullish() })
			.nullish(),
	}),
	'databases.restoreFromBackup': z.looseObject({
		database: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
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
			vpc_id: z.union([z.string(), z.number()]).nullish(),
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
			kafka_rest_uri: z.union([z.string(), z.boolean()]).nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.union([z.string(), z.boolean()]).nullish(),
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
	'databases.fork': z.looseObject({
		database: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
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
			vpc_id: z.union([z.string(), z.number()]).nullish(),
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
			kafka_rest_uri: z.union([z.string(), z.boolean()]).nullish(),
			enable_schema_registry: z.boolean().nullish(),
			schema_registry_uri: z.union([z.string(), z.boolean()]).nullish(),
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
	'databases.listConnectionPools': z
		.looseObject({
			connections: z.looseObject({
				used: numeric.nullish(),
				available: numeric.nullish(),
				max: numeric.nullish(),
			}),
			connection_pools: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
			meta: z.looseObject({ total: numeric.nullish() }).nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'connection_pools'),
			'Expected connection_pools collection',
		),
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
	'databases.listAdvancedOptions': z
		.looseObject({
			available_options: z
				.array(z.union([z.string(), z.looseObject({})]))
				.nullish(),
			configured_options: z.record(z.string(), z.json()).nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'available_options'),
			'Expected available_options collection',
		),
	'databases.updateAdvancedOptions': z
		.looseObject({
			available_options: z
				.array(z.union([z.string(), z.looseObject({})]))
				.nullish(),
			configured_options: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.listAdvancedOptionsPgbouncer': z
		.looseObject({
			available_options: z
				.array(z.union([z.string(), z.looseObject({})]))
				.nullish(),
			configured_options: z.record(z.string(), z.json()).nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'available_options'),
			'Expected available_options collection',
		),
	'databases.updateAdvancedOptionsPgbouncer': z
		.looseObject({
			available_options: z
				.array(z.union([z.string(), z.looseObject({})]))
				.nullish(),
			configured_options: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.listAdvancedOptionsKafkaRest': z
		.looseObject({
			available_options: z
				.array(z.union([z.string(), z.looseObject({})]))
				.nullish(),
			configured_options: z.record(z.string(), z.json()).nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'available_options'),
			'Expected available_options collection',
		),
	'databases.updateAdvancedOptionsKafkaRest': z
		.looseObject({
			available_options: z
				.array(z.union([z.string(), z.looseObject({})]))
				.nullish(),
			configured_options: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.listAdvancedOptionsSchemaRegistry': z
		.looseObject({
			available_options: z
				.array(z.union([z.string(), z.looseObject({})]))
				.nullish(),
			configured_options: z.record(z.string(), z.json()).nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'available_options'),
			'Expected available_options collection',
		),
	'databases.updateAdvancedOptionsSchemaRegistry': z
		.looseObject({
			available_options: z
				.array(z.union([z.string(), z.looseObject({})]))
				.nullish(),
			configured_options: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.listAdvancedOptionsKafkaConnect': z
		.looseObject({
			available_options: z
				.array(z.union([z.string(), z.looseObject({})]))
				.nullish(),
			configured_options: z.record(z.string(), z.json()).nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'available_options'),
			'Expected available_options collection',
		),
	'databases.updateAdvancedOptionsKafkaConnect': z
		.looseObject({
			available_options: z
				.array(z.union([z.string(), z.looseObject({})]))
				.nullish(),
			configured_options: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'databases.listAvailableVersions': z
		.looseObject({
			available_versions: z.array(z.string()),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'available_versions'),
			'Expected available_versions collection',
		),
	'databases.startVersionUpgrade': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'tickets.list': z
		.looseObject({
			tickets: z.array(z.looseObject({ status: z.string().nullish() })),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'tickets'),
			'Expected tickets collection',
		),
	'tickets.create': z.looseObject({
		ticket: z.array(z.looseObject({ status: z.string().nullish() })),
	}),
	'tickets.requestSmtpPortUnblock': z
		.looseObject({
			reference: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'tickets.listSeverityOptions': z
		.looseObject({
			severity: z.array(z.looseObject({ value: z.string().nullish() })),
			severity_custom: z
				.array(z.looseObject({ value: z.string().nullish() }))
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'tickets.get': z.union([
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
	'tickets.close': z.null(),
	'tickets.resolve': z.null(),
	'tickets.requestTaxExemption': z
		.looseObject({
			reference: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'tickets.listReplies': z
		.looseObject({
			replies: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'replies'),
			'Expected replies collection',
		),
	'tickets.rateReply': z.null(),
	'tickets.getReplyAttachment': z.looseObject({
		attachment: z.array(
			z.looseObject({
				file: FileOutputSchema,
				filename: z.string().optional(),
			}),
		),
	}),
	'vfs.listRegions': z
		.looseObject({
			regions: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'regions'),
			'Expected regions collection',
		),
	'vfs.list': z
		.looseObject({
			vfs: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'vfs'),
			'Expected vfs collection',
		),
	'vfs.create': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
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
	'vfs.get': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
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
	'vfs.update': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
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
	'vfs.delete': z.null(),
	'vfs.listAttachments': z
		.looseObject({
			attachments: z.array(z.looseObject({ state: z.string().nullish() })),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'attachments'),
			'Expected attachments collection',
		),
	'vfs.createAttachment': z
		.looseObject({
			state: z.string().nullish(),
			vfs_id: z.union([z.string(), z.number()]).nullish(),
			target_id: z.union([z.string(), z.number()]).nullish(),
			target_label: z.string().nullish(),
			mount_tag: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'vfs.getAttachment': z
		.looseObject({
			state: z.string().nullish(),
			vfs_id: z.union([z.string(), z.number()]).nullish(),
			target_id: z.union([z.string(), z.number()]).nullish(),
			target_label: z.string().nullish(),
			mount_tag: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'vfs.deleteAttachment': z.null(),
	'policies.list': z
		.looseObject({
			policies: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'policies'),
			'Expected policies collection',
		),
	'policies.create': z.looseObject({
		policy: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			policy_document: z.record(z.string(), z.json()).nullish(),
			version: z.string().nullish(),
			date_created: z.string().nullish(),
			is_system_policy: z.boolean().nullish(),
		}),
	}),
	'policies.get': z.looseObject({
		policy: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			policy_document: z.record(z.string(), z.json()).nullish(),
			version: z.string().nullish(),
			date_created: z.string().nullish(),
			is_system_policy: z.boolean().nullish(),
		}),
	}),
	'policies.update': z.looseObject({
		policy: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			policy_document: z.record(z.string(), z.json()).nullish(),
			version: z.string().nullish(),
			date_created: z.string().nullish(),
			is_system_policy: z.boolean().nullish(),
		}),
	}),
	'policies.delete': z.null(),
	'policies.restore': z.looseObject({
		policy: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			policy_document: z.record(z.string(), z.json()).nullish(),
			version: z.string().nullish(),
			date_created: z.string().nullish(),
			is_system_policy: z.boolean().nullish(),
		}),
	}),
	'policies.listGroups': z
		.looseObject({
			policy_group_relationships: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) ||
				hasCollection(value, 'policy_group_relationships'),
			'Expected policy_group_relationships collection',
		),
	'policies.attachGroup': z.looseObject({
		policy_group_relationship: z.looseObject({
			group_id: z.union([z.string(), z.number()]).nullish(),
			group_name: z.string().nullish(),
			policy_id: z.union([z.string(), z.number()]).nullish(),
			policy_name: z.string().nullish(),
			policy_description: z.string().nullish(),
			date_assigned: z.string().nullish(),
			assigned_by: z.string().nullish(),
		}),
	}),
	'policies.detachGroup': z.null(),
	'policies.listUsers': z
		.looseObject({
			policy_user_relationships: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) ||
				hasCollection(value, 'policy_user_relationships'),
			'Expected policy_user_relationships collection',
		),
	'policies.attachUser': z.looseObject({
		policy_user_relationship: z.looseObject({
			user_id: z.union([z.string(), z.number()]).nullish(),
			policy_id: z.union([z.string(), z.number()]).nullish(),
			policy_name: z.string().nullish(),
			policy_description: z.string().nullish(),
			date_assigned: z.string().nullish(),
			assigned_by: z.string().nullish(),
		}),
	}),
	'policies.detachUser': z.null(),
	'roles.list': z
		.looseObject({
			roles: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'roles'),
			'Expected roles collection',
		),
	'roles.create': z.looseObject({
		role: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			role_type: z.string().nullish(),
			max_session_duration: numeric.nullish(),
			date_created: z.string().nullish(),
			policies: z.array(z.json()).nullish(),
		}),
	}),
	'roles.get': z.looseObject({
		role: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			role_type: z.string().nullish(),
			max_session_duration: numeric.nullish(),
			date_created: z.string().nullish(),
			policies: z.array(z.json()).nullish(),
		}),
	}),
	'roles.update': z.looseObject({
		role: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			role_type: z.string().nullish(),
			max_session_duration: numeric.nullish(),
			date_created: z.string().nullish(),
			policies: z.array(z.json()).nullish(),
		}),
	}),
	'roles.delete': z.null(),
	'roles.restore': z.looseObject({
		role: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			role_type: z.string().nullish(),
			max_session_duration: numeric.nullish(),
			date_created: z.string().nullish(),
			policies: z.array(z.json()).nullish(),
		}),
	}),
	'roles.listGroups': z
		.looseObject({
			role_group_relationships: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) ||
				hasCollection(value, 'role_group_relationships'),
			'Expected role_group_relationships collection',
		),
	'roles.assignGroup': z.looseObject({
		role_group_relationship: z.looseObject({
			group_id: z.union([z.string(), z.number()]).nullish(),
			group_name: z.string().nullish(),
			role_id: z.union([z.string(), z.number()]).nullish(),
			role_name: z.string().nullish(),
			role_description: z.string().nullish(),
			role_type: z.string().nullish(),
			date_assigned: z.string().nullish(),
			assigned_by: z.string().nullish(),
		}),
	}),
	'roles.removeGroup': z.null(),
	'roles.listUsers': z
		.looseObject({
			role_user_relationships: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'role_user_relationships'),
			'Expected role_user_relationships collection',
		),
	'roles.assignUser': z.looseObject({
		role_user_relationship: z.looseObject({
			user_id: z.union([z.string(), z.number()]).nullish(),
			role_id: z.union([z.string(), z.number()]).nullish(),
			role_name: z.string().nullish(),
			role_description: z.string().nullish(),
			role_type: z.string().nullish(),
			date_assigned: z.string().nullish(),
			assigned_by: z.string().nullish(),
		}),
	}),
	'roles.removeUser': z.null(),
	'roles.listPolicies': z
		.looseObject({
			role_policy_relationships: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) ||
				hasCollection(value, 'role_policy_relationships'),
			'Expected role_policy_relationships collection',
		),
	'roles.assignPolicy': z.looseObject({
		role_policy_relationship: z.looseObject({
			policy_id: z.union([z.string(), z.number()]).nullish(),
			policy_name: z.string().nullish(),
			role_id: z.union([z.string(), z.number()]).nullish(),
			role_name: z.string().nullish(),
			role_description: z.string().nullish(),
			role_type: z.string().nullish(),
			date_assigned: z.string().nullish(),
			assigned_by: z.string().nullish(),
		}),
	}),
	'roles.removePolicy': z.null(),
	'groups.list': z
		.looseObject({
			groups: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'groups'),
			'Expected groups collection',
		),
	'groups.create': z.looseObject({
		group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
			last_activity: z.string().nullish(),
			members: z.array(z.json()).nullish(),
		}),
	}),
	'groups.get': z.looseObject({
		group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
			last_activity: z.string().nullish(),
			members: z.array(z.json()).nullish(),
		}),
	}),
	'groups.update': z.looseObject({
		group: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
			last_activity: z.string().nullish(),
			members: z.array(z.json()).nullish(),
		}),
	}),
	'groups.delete': z.null(),
	'groups.listMembers': z
		.looseObject({
			members: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'members'),
			'Expected members collection',
		),
	'groups.addMember': z.looseObject({
		group_member: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'groups.getMember': z.looseObject({
		group_member: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'groups.removeMember': z.null(),
	'groups.restoreMember': z.looseObject({
		group_member: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'groups.listRoles': z
		.looseObject({
			role_group_relationships: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) ||
				hasCollection(value, 'role_group_relationships'),
			'Expected role_group_relationships collection',
		),
	'groups.listPolicies': z
		.looseObject({
			policy_group_relationships: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) ||
				hasCollection(value, 'policy_group_relationships'),
			'Expected policy_group_relationships collection',
		),
	'users.listCurrentGroups': z
		.looseObject({
			groups: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'groups'),
			'Expected groups collection',
		),
	'users.listCurrentRoles': z
		.looseObject({
			roles: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'roles'),
			'Expected roles collection',
		),
	'users.listCurrentPolicies': z
		.looseObject({
			policies: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'policies'),
			'Expected policies collection',
		),
	'users.listGroups': z
		.looseObject({
			groups: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					total: numeric.nullish(),
					links: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'groups'),
			'Expected groups collection',
		),
	'instances.setBackupSchedule': z.null(),
	'kubernetes.startUpgrade': z.null(),
};
