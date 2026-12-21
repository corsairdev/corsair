// https://github.com/namecheap/go-namecheap-sdk/blob/master/docs/namecheap-api-v2.md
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
const node = z.object({
	attributes: z.record(z.string(), z.string()),
	text: z.string(),
	children: z.array(
		z.object({
			name: z.string(),
			text: z.string(),
			attributes: z.record(z.string(), z.string()),
			children: z.array(z.json()),
		}),
	),
});
export const namecheapEndpointInputSchemas = {
	'domains.getList': z.strictObject({
		Page: z.number().int().positive().optional(),
		PageSize: z.number().int().positive().optional(),
		SearchTerm: z.string().min(1).optional(),
		SortBy: z.string().min(1).optional(),
		ListType: z.string().min(1).optional(),
	}),
	'domains.check': z.strictObject({ DomainList: z.string().min(1) }),
	'domains.getInfo': z.strictObject({ DomainName: z.string().min(1) }),
	'domains.getTldList': z.strictObject({}),
	'domains.getRegistrarLock': z.strictObject({ DomainName: z.string().min(1) }),
	'domains.setRegistrarLock': z.strictObject({
		DomainName: z.string().min(1),
		LockAction: z.enum(['LOCK', 'UNLOCK']),
	}),
	'domains.renew': z.strictObject({
		DomainName: z.string().min(1),
		Years: z.number().int().positive(),
	}),
	'dns.getEmailForwarding': z.strictObject({ DomainName: z.string().min(1) }),
	'dns.getList': z.strictObject({
		SLD: z.string().min(1),
		TLD: z.string().min(1),
	}),
	'dns.getHosts': z.strictObject({
		SLD: z.string().min(1),
		TLD: z.string().min(1),
	}),
	'dns.setDefault': z.strictObject({
		SLD: z.string().min(1),
		TLD: z.string().min(1),
	}),
	'dns.setCustom': z.strictObject({
		SLD: z.string().min(1),
		TLD: z.string().min(1),
		Nameservers: z.string().min(1),
	}),
	'dns.setHosts': z.strictObject({
		SLD: z.string().min(1),
		TLD: z.string().min(1),
		records: z
			.array(
				z.strictObject({
					HostName: z.string().min(1),
					RecordType: z.string().min(1),
					Address: z.string().min(1),
					TTL: z.number().int().optional(),
					MXPref: z.number().int().optional(),
				}),
			)
			.min(1),
	}),
	'ns.create': z.strictObject({
		SLD: z.string().min(1),
		TLD: z.string().min(1),
		Nameserver: z.string().min(1),
		IP: z.string().min(1),
	}),
	'ns.delete': z.strictObject({
		SLD: z.string().min(1),
		TLD: z.string().min(1),
		Nameserver: z.string().min(1),
	}),
	'ns.update': z.strictObject({
		SLD: z.string().min(1),
		TLD: z.string().min(1),
		Nameserver: z.string().min(1),
		OldIP: z.string().min(1),
		IP: z.string().min(1),
	}),
	'ns.getInfo': z.strictObject({
		SLD: z.string().min(1),
		TLD: z.string().min(1),
		Nameserver: z.string().min(1),
	}),
	'transfer.getStatus': z.strictObject({ TransferID: z.string().min(1) }),
	'transfer.getList': z.strictObject({
		Page: z.number().int().positive().optional(),
		PageSize: z.number().int().positive().optional(),
	}),
	'users.getBalances': z.strictObject({}),
};
export const namecheapEndpointOutputSchemas = {
	'domains.getList': z.object({
		result: z.literal('DomainGetListResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.check': z.object({
		result: z.literal('DomainCheckResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.getInfo': z.object({
		result: z.literal('DomainGetInfoResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.getTldList': z.object({
		result: z.literal('Tlds'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.getRegistrarLock': z.object({
		result: z.literal('DomainGetRegistrarLockResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.setRegistrarLock': z.object({
		result: z.literal('DomainSetRegistrarLockResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.renew': z.object({
		result: z.literal('DomainRenewResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'dns.getEmailForwarding': z.object({
		result: z.literal('DomainDNSGetEmailForwardingResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'dns.getList': z.object({
		result: z.literal('DomainDNSGetListResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'dns.getHosts': z.object({
		result: z.literal('DomainDNSGetHostsResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'dns.setDefault': z.object({
		result: z.literal('DomainDNSSetDefaultResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'dns.setCustom': z.object({
		result: z.literal('DomainDNSSetCustomResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'dns.setHosts': z.object({
		result: z.literal('DomainDNSSetHostsResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ns.create': z.object({
		result: z.literal('DomainNSCreateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ns.delete': z.object({
		result: z.literal('DomainNSDeleteResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ns.update': z.object({
		result: z.literal('DomainNSUpdateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ns.getInfo': z.object({
		result: z.literal('DomainNSInfoResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'transfer.getStatus': z.object({
		result: z.literal('DomainTransferGetStatusResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'transfer.getList': z.object({
		result: z.literal('TransferGetListResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'users.getBalances': z.object({
		result: z.literal('UserGetBalancesResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
};
