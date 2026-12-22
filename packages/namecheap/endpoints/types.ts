// https://github.com/namecheap/go-namecheap-sdk/blob/master/docs/namecheap-api-v2.md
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

const pathId = z.union([segment, z.number().int()]);
export const namecheapEndpointInputSchemas = {
	'domains.list': z.strictObject({
		Page: z.number().int().positive().optional(),
		PageSize: z.number().int().positive().optional(),
		SearchTerm: z.string().min(1).optional(),
		SortBy: z.string().min(1).optional(),
		ListType: z.string().min(1).optional(),
	}),
	'domains.check': z.strictObject({ DomainList: z.string().min(1) }),
	'domains.get': z.strictObject({ DomainName: z.string().min(1) }),
	'domains.listTlds': z.strictObject({}),
	'domains.getRegistrarLock': z.strictObject({ DomainName: z.string().min(1) }),
	'domains.setRegistrarLock': z.strictObject({
		DomainName: z.string().min(1),
		LockAction: z.enum(['LOCK', 'UNLOCK']),
	}),
	'domains.renew': z.strictObject({
		IsPremiumDomain: z.boolean().optional(),
		PremiumPrice: z.union([z.string(), z.number()]).optional(),
		DomainName: z.string().min(1),
		Years: z.number().int().positive(),
	}),
	'dns.getEmailForwarding': z.strictObject({ DomainName: z.string().min(1) }),
	'dns.listNameservers': z.strictObject({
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
	'dns.setHosts': z
		.strictObject({
			EmailType: z.enum(['NONE', 'MXE', 'MX', 'FWD', 'OX', 'GMAIL']).optional(),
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
		})
		.refine(
			({ records, EmailType }) =>
				records.every((r) => {
					const type = r.RecordType.trim().toUpperCase();
					return type === 'MX'
						? EmailType === 'MX' && r.MXPref !== undefined
						: type !== 'MXE' || EmailType === 'MXE' || EmailType === 'MX';
				}),
			'Set the matching EmailType for mail records',
		),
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
	'ns.get': z.strictObject({
		SLD: z.string().min(1),
		TLD: z.string().min(1),
		Nameserver: z.string().min(1),
	}),
	'transfer.getStatus': z.strictObject({
		TransferID: z.union([z.string().min(1), z.number().int()]),
	}),
	'transfer.list': z.strictObject({
		Page: z.number().int().positive().optional(),
		PageSize: z.number().int().positive().optional(),
	}),
	'users.getBalances': z.strictObject({}),
	'domains.create': z.strictObject({
		DomainName: z.string().min(1),
		Years: z.number().int().positive(),
		RegistrantFirstName: z.string().min(1),
		RegistrantLastName: z.string().min(1),
		RegistrantOrganizationName: z.string().min(1).optional(),
		RegistrantJobTitle: z.string().min(1).optional(),
		RegistrantAddress1: z.string().min(1),
		RegistrantAddress2: z.string().min(1).optional(),
		RegistrantCity: z.string().min(1),
		RegistrantStateProvince: z.string().min(1),
		RegistrantCountry: z.string().min(1),
		RegistrantPhone: z.string().min(1),
		RegistrantEmailAddress: z.string().min(1),
		Nameservers: z.string().min(1).optional(),
		AddFreeWhoisguard: z.string().min(1).optional(),
		WGEnabled: z.string().min(1).optional(),
		IsPremiumDomain: z.string().min(1).optional(),
		PremiumPrice: z.string().min(1).optional(),
		EapFee: z.string().min(1).optional(),
		RegistrantPostalCode: z.string().min(1),
		TechFirstName: z.string().min(1),
		TechLastName: z.string().min(1),
		TechAddress1: z.string().min(1),
		TechCity: z.string().min(1),
		TechStateProvince: z.string().min(1),
		TechPostalCode: z.string().min(1),
		TechCountry: z.string().min(1),
		TechPhone: z.string().min(1),
		TechEmailAddress: z.string().min(1),
		AdminFirstName: z.string().min(1),
		AdminLastName: z.string().min(1),
		AdminAddress1: z.string().min(1),
		AdminCity: z.string().min(1),
		AdminStateProvince: z.string().min(1),
		AdminPostalCode: z.string().min(1),
		AdminCountry: z.string().min(1),
		AdminPhone: z.string().min(1),
		AdminEmailAddress: z.string().min(1),
		AuxBillingFirstName: z.string().min(1),
		AuxBillingLastName: z.string().min(1),
		AuxBillingAddress1: z.string().min(1),
		AuxBillingCity: z.string().min(1),
		AuxBillingStateProvince: z.string().min(1),
		AuxBillingPostalCode: z.string().min(1),
		AuxBillingCountry: z.string().min(1),
		AuxBillingPhone: z.string().min(1),
		AuxBillingEmailAddress: z.string().min(1),
	}),
	'dns.setEmailForwarding': z.union([
		z.strictObject({
			DomainName: z.string().min(1),
			clearAll: z.literal(true),
		}),
		z.strictObject({
			additionalRules: z
				.array(
					z.strictObject({
						MailBox: z.string().min(1),
						ForwardTo: z.string().min(1),
					}),
				)
				.optional(),
			DomainName: z.string().min(1),
			MailBox1: z.string().min(1),
			ForwardTo1: z.string().min(1),
		}),
	]),
	'domains.getContacts': z.strictObject({ DomainName: z.string().min(1) }),
	'domains.reactivate': z.strictObject({
		DomainName: z.string().min(1),
		YearsToAdd: z.string().min(1).optional(),
		IsPremiumDomain: z.string().min(1).optional(),
		PremiumPrice: z.string().min(1).optional(),
	}),
	'domains.setContacts': z.strictObject({
		DomainName: z.string().min(1),
		RegistrantFirstName: z.string().min(1),
		RegistrantLastName: z.string().min(1),
		RegistrantAddress1: z.string().min(1),
		RegistrantCity: z.string().min(1),
		RegistrantStateProvince: z.string().min(1),
		RegistrantCountry: z.string().min(1),
		RegistrantPhone: z.string().min(1),
		RegistrantEmailAddress: z.string().min(1),
		RegistrantPostalCode: z.string().min(1),
		TechFirstName: z.string().min(1),
		TechLastName: z.string().min(1),
		TechAddress1: z.string().min(1),
		TechCity: z.string().min(1),
		TechStateProvince: z.string().min(1),
		TechPostalCode: z.string().min(1),
		TechCountry: z.string().min(1),
		TechPhone: z.string().min(1),
		TechEmailAddress: z.string().min(1),
		AdminFirstName: z.string().min(1),
		AdminLastName: z.string().min(1),
		AdminAddress1: z.string().min(1),
		AdminCity: z.string().min(1),
		AdminStateProvince: z.string().min(1),
		AdminPostalCode: z.string().min(1),
		AdminCountry: z.string().min(1),
		AdminPhone: z.string().min(1),
		AdminEmailAddress: z.string().min(1),
		AuxBillingFirstName: z.string().min(1),
		AuxBillingLastName: z.string().min(1),
		AuxBillingAddress1: z.string().min(1),
		AuxBillingCity: z.string().min(1),
		AuxBillingStateProvince: z.string().min(1),
		AuxBillingPostalCode: z.string().min(1),
		AuxBillingCountry: z.string().min(1),
		AuxBillingPhone: z.string().min(1),
		AuxBillingEmailAddress: z.string().min(1),
	}),
	'transfer.create': z.strictObject({
		DomainName: z.string().min(1),
		Years: z.number().int().positive(),
		EPPCode: z.string().min(1),
		AddFreeWhoisguard: z.string().min(1).optional(),
		WGenable: z.string().min(1).optional(),
	}),
	'transfer.updateStatus': z.strictObject({
		TransferID: z.union([z.string().min(1), z.number().int()]),
		Resubmit: z.string().min(1),
	}),
	'ssl.activate': z.strictObject({
		CertificateID: z.union([z.string().min(1), z.number().int()]),
		CSR: z.string().min(1),
		AdminEmailAddress: z.string().min(1),
		WebServerType: z.string().min(1).optional(),
		UniqueValue: z.string().min(1).optional(),
	}),
	'ssl.create': z.strictObject({
		Years: z.number().int().positive(),
		Type: z.string().min(1),
		SANStoADD: z.string().min(1).optional(),
	}),
	'ssl.editDcvMethod': z
		.strictObject({
			CertificateID: z.union([z.string().min(1), z.number().int()]),
			DCVMethod: z.string().min(1).optional(),
			DNSNames: z.string().min(1).optional(),
			DCVMethods: z.string().min(1).optional(),
		})
		.refine((x) =>
			x.DCVMethod
				? !x.DNSNames && !x.DCVMethods
				: Boolean(
						x.DNSNames &&
							x.DCVMethods &&
							x.DNSNames.split(',').length === x.DCVMethods.split(',').length,
					),
		),
	'ssl.listApproverEmails': z.strictObject({
		DomainName: z.string().min(1),
		CertificateType: z.string().min(1),
	}),
	'ssl.get': z.strictObject({
		CertificateID: z.union([z.string().min(1), z.number().int()]),
		Returncertificate: z.string().min(1).optional(),
		Returntype: z.string().min(1).optional(),
	}),
	'ssl.list': z.strictObject({
		ListType: z.string().min(1).optional(),
		SearchTerm: z.string().min(1).optional(),
		Page: z.number().int().positive().optional(),
		PageSize: z.number().int().positive().optional(),
		SortBy: z.string().min(1).optional(),
	}),
	'ssl.parseCsr': z.strictObject({ csr: z.string().min(1) }),
	'ssl.purchaseAdditionalSans': z.strictObject({
		CertificateID: z.union([z.string().min(1), z.number().int()]),
		NumberOfSANSToAdd: z.string().min(1),
	}),
	'ssl.reissue': z.strictObject({
		CertificateID: z.union([z.string().min(1), z.number().int()]),
		CSR: z.string().min(1),
		AdminEmailAddress: z.string().min(1).optional(),
		WebServerType: z.string().min(1).optional(),
		UniqueValue: z.string().min(1).optional(),
	}),
	'ssl.renew': z.strictObject({
		CertificateID: z.union([z.string().min(1), z.number().int()]),
		Years: z.number().int().positive(),
		SSLType: z.string().min(1),
	}),
	'ssl.resendApproverEmail': z.strictObject({
		CertificateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'ssl.resendFulfillmentEmail': z.strictObject({
		CertificateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'ssl.revoke': z.strictObject({
		CertificateID: z.union([z.string().min(1), z.number().int()]),
		CertificateType: z.string().min(1),
	}),
	'address.create': z.strictObject({
		AddressName: z.string().min(1),
		DefaultYN: z.string().min(1).optional(),
		EmailAddress: z.string().min(1),
		FirstName: z.string().min(1),
		LastName: z.string().min(1),
		JobTitle: z.string().min(1).optional(),
		Organization: z.string().min(1).optional(),
		Address1: z.string().min(1),
		Address2: z.string().min(1).optional(),
		City: z.string().min(1),
		StateProvince: z.string().min(1),
		StateProvinceChoice: z.string().min(1),
		Zip: z.string().min(1),
		Country: z.string().min(1),
		Phone: z.string().min(1),
		PhoneExt: z.string().min(1).optional(),
		Fax: z.string().min(1).optional(),
	}),
	'address.delete': z.strictObject({
		AddressId: z.union([z.string().min(1), z.number().int()]),
	}),
	'address.get': z.strictObject({
		AddressId: z.union([z.string().min(1), z.number().int()]),
	}),
	'address.list': z.strictObject({}),
	'address.setDefault': z.strictObject({
		AddressId: z.union([z.string().min(1), z.number().int()]),
	}),
	'address.update': z.strictObject({
		AddressId: z.union([z.string().min(1), z.number().int()]),
		AddressName: z.string().min(1),
		DefaultYN: z.string().min(1).optional(),
		EmailAddress: z.string().min(1),
		FirstName: z.string().min(1),
		LastName: z.string().min(1),
		JobTitle: z.string().min(1).optional(),
		Organization: z.string().min(1).optional(),
		Address1: z.string().min(1),
		Address2: z.string().min(1).optional(),
		City: z.string().min(1),
		StateProvince: z.string().min(1),
		StateProvinceChoice: z.string().min(1),
		Zip: z.string().min(1),
		Country: z.string().min(1),
		Phone: z.string().min(1),
		PhoneExt: z.string().min(1).optional(),
		Fax: z.string().min(1).optional(),
	}),
	'users.getPricing': z.strictObject({
		ProductType: z.string().min(1),
		ProductCategory: z.string().min(1).optional(),
		ActionName: z.string().min(1).optional(),
		ProductName: z.string().min(1).optional(),
	}),
	'users.update': z.strictObject({
		FirstName: z.string().min(1),
		LastName: z.string().min(1),
		JobTitle: z.string().min(1).optional(),
		Organization: z.string().min(1).optional(),
		Address1: z.string().min(1),
		Address2: z.string().min(1).optional(),
		City: z.string().min(1),
		StateProvince: z.string().min(1),
		Zip: z.string().min(1),
		Country: z.string().min(1),
		EmailAddress: z.string().min(1),
		Phone: z.string().min(1),
		PhoneExt: z.string().min(1).optional(),
		Fax: z.string().min(1).optional(),
	}),
	'whoisguard.changeEmailAddress': z.strictObject({
		WhoisguardID: z.union([z.string().min(1), z.number().int()]),
	}),
	'whoisguard.disable': z.strictObject({
		WhoisguardID: z.union([z.string().min(1), z.number().int()]),
	}),
	'whoisguard.enable': z.strictObject({
		WhoisguardID: z.union([z.string().min(1), z.number().int()]),
		ForwardedToEmail: z.string().min(1),
	}),
	'whoisguard.list': z.strictObject({
		ListType: z.string().min(1).optional(),
		Page: z.number().int().positive().optional(),
		PageSize: z.number().int().positive().optional(),
	}),
};
export const namecheapEndpointOutputSchemas = {
	'domains.list': z.object({
		result: z.literal('DomainGetListResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.check': z.object({
		result: z.literal('DomainCheckResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.get': z.object({
		result: z.literal('DomainGetInfoResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.listTlds': z.object({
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
	'dns.listNameservers': z.object({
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
	'ns.get': z.object({
		result: z.literal('DomainNSInfoResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'transfer.getStatus': z.object({
		result: z.literal('DomainTransferGetStatusResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'transfer.list': z.object({
		result: z.literal('TransferGetListResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'users.getBalances': z.object({
		result: z.literal('UserGetBalancesResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.create': z.object({
		result: z.literal('DomainCreateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'dns.setEmailForwarding': z.object({
		result: z.literal('DomainDNSSetEmailForwardingResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.getContacts': z.object({
		result: z.literal('DomainContactsResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.reactivate': z.object({
		result: z.literal('DomainReactivateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'domains.setContacts': z.object({
		result: z.literal('DomainSetContactResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'transfer.create': z.object({
		result: z.literal('DomainTransferCreateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'transfer.updateStatus': z.object({
		result: z.literal('DomainTransferUpdateStatusResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.activate': z.object({
		result: z.literal('SSLActivateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.create': z.object({
		result: z.literal('SSLCreateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.editDcvMethod': z.object({
		result: z.literal('SSLEditDCVMethodResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.listApproverEmails': z.object({
		result: z.literal('GetApproverEmailListResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.get': z.object({
		result: z.literal('SSLGetInfoResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.list': z.object({
		result: z.literal('SSLListResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.parseCsr': z.object({
		result: z.literal('SSLParseCSRResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.purchaseAdditionalSans': z.object({
		result: z.literal('SSLPurchaseMoreSansResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.reissue': z.object({
		result: z.literal('SSLReissueResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.renew': z.object({
		result: z.literal('SSLRenewResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.resendApproverEmail': z.object({
		result: z.literal('SSLResendApproverEmailResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.resendFulfillmentEmail': z.object({
		result: z.literal('SSLResendFulfillmentEmailResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'ssl.revoke': z.object({
		result: z.literal('SSLRevokeCertificateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'address.create': z.object({
		result: z.literal('AddressCreateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'address.delete': z.object({
		result: z.literal('AddressDeleteResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'address.get': z.object({
		result: z.literal('GetAddressInfoResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'address.list': z.object({
		result: z.literal('AddressGetListResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'address.setDefault': z.object({
		result: z.literal('AddressSetDefaultResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'address.update': z.object({
		result: z.literal('AddressUpdateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'users.getPricing': z.object({
		result: z.literal('UserGetPricingResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'users.update': z.object({
		result: z.literal('UserUpdateResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'whoisguard.changeEmailAddress': z.object({
		result: z.literal('WhoisguardChangeEmailAddressResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'whoisguard.disable': z.object({
		result: z.literal('WhoisguardDisableResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'whoisguard.enable': z.object({
		result: z.literal('WhoisguardEnableResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
	'whoisguard.list': z.object({
		result: z.literal('WhoisguardGetListResult'),
		items: z.array(node).min(1),
		paging: z.record(z.string(), z.string()).optional(),
	}),
};
