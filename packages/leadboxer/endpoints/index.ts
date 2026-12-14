import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { LeadBoxerContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		LeadBoxerContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid LeadBoxer ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid LeadBoxer ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const datasetId = z.string().trim().min(1).optional();
const domain = z
	.hostname()
	.max(253)
	.refine(
		(value) => value.includes('.') && !/^www[.]/i.test(value),
		'Use a bare domain without www',
	);
const name = z.string().trim().min(1).max(100).optional();
const datasets = z.object({
	data: z.array(
		z.object({
			datasetId: z.string().min(1),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
		}),
	),
});

const schemaOrganizationAddress = z.object({
	organizationStreetName: z.string().nullish(),
	organizationCity: z.string().nullish(),
	organizationState: z.string().nullish(),
	organizationPostalCode: z.string().nullish(),
	organizationCountry: z.string().nullish(),
	organizationCountryCode: z.string().nullish(),
	organizationPhone: z.string().nullish(),
});

const schemaOrganizationSocialLinks = z.object({
	organizationLinkedinUrl: z.string().nullish(),
});

const schemaDomainOrganizationDetails = z.object({
	organizationName: z.string().nullish(),
	organizationType: z.string().nullish(),
	organizationStatus: z.string().nullish(),
	organizationDomain: z.string().nullish(),
	organizationDomainAliases: z.array(z.string()).nullish(),
	organizationIndustryCode: z.string().nullish(),
	organizationIndustryGroup: z.string().nullish(),
	organizationIndustryName: z.string().nullish(),
	organizationEmployeeCountRangeCode: z.string().nullish(),
	organizationEmployeeCountRangeName: z.string().nullish(),
	organizationSource: z.string().nullish(),
	organizationReportDate: z.string().nullish(),
	organizationDescription: z.string().nullish(),
	organizationDescriptionShort: z.string().nullish(),
	organizationSpecialties: z.array(z.string()).nullish(),
	organizationAddress: schemaOrganizationAddress.nullish(),
	organizationSocialLinks: schemaOrganizationSocialLinks.nullish(),
});

const schemaIpLookupDetails = z.object({
	ipRange: z.string().nullish(),
	ipCountryCode: z.string().nullish(),
	ipCountryName: z.string().nullish(),
	ipSubContinent: z.string().nullish(),
	ipRegionName: z.string().nullish(),
	ipCity: z.string().nullish(),
	ipLatitude: z.string().nullish(),
	ipLongitude: z.string().nullish(),
	ipTimezone: z.string().nullish(),
	ipIsp: z.string().nullish(),
	ipOrganization: z.string().nullish(),
	ipDomain: z.string().nullish(),
	ipUsageType: z.string().nullish(),
	searchIp: z.string().nullish(),
	searchResponseTimeMs: z.int().nullish(),
});

const schemaLanguage = z.object({
	name: z.string().nullish(),
	proficiency: z.string().nullish(),
});

const schemaExperience = z.object({
	title: z.string().nullish(),
	companyName: z.string().nullish(),
	startYear: z.int().nullish(),
	endYear: z.int().nullish(),
	current: z.boolean().nullish(),
});

const schemaContactProfileDetails = z.object({
	email: z.string().nullish(),
	fullName: z.string().nullish(),
	headline: z.string().nullish(),
	linkedinUrl: z.string().nullish(),
	seniority: z.string().nullish(),
	jobFunction: z.string().nullish(),
	location: z.string().nullish(),
	languages: z.array(schemaLanguage).nullish(),
	experience: z.array(schemaExperience).nullish(),
});

const operations = {
	'datasets.list': operation(
		'datasets.list',
		'GET',
		'/v1/datasets',
		z.strictObject({}),
		datasets,
		'List all datasets for this account, oldest first, without spending credits.',
	),
	'companies.byDomain': operation(
		'companies.byDomain',
		'GET',
		'/v1/domain-lookup',
		z.strictObject({ domain, datasetId }),
		schemaDomainOrganizationDetails.extend({
			organizationDomain: z.string().min(1),
		}),
		'Look up a bare domain for 10 credits per call.',
	),
	'companies.byIp': operation(
		'companies.byIp',
		'GET',
		'/v1/ip-lookup',
		z.strictObject({ ip: z.union([z.ipv4(), z.ipv6()]), datasetId }),
		schemaIpLookupDetails.extend({ searchIp: z.string().min(1) }),
		'Look up an IPv4 or IPv6 address for up to 20 credits.',
	),
	'contacts.byEmail': operation(
		'contacts.byEmail',
		'POST',
		'/v1/email-lookup',
		z.strictObject({
			email: z.email().max(254),
			firstName: name,
			lastName: name,
			companyName: z.string().trim().min(1).max(200).optional(),
			companyDomain: domain.optional(),
			datasetId,
		}),
		schemaContactProfileDetails.extend({ email: z.string().min(1) }),
		'Get a professional profile for 50 credits per match. Unmatched addresses return HTTP 404 at no charge.',
	),
};
export const leadboxerEndpoints = {
	datasets: { list: operations['datasets.list'].endpoint },
	companies: {
		byDomain: operations['companies.byDomain'].endpoint,
		byIp: operations['companies.byIp'].endpoint,
	},
	contacts: { byEmail: operations['contacts.byEmail'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// Every ID keeps its own field. fromEntries loses this key/value relationship.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Each pair comes from the same operation. fromEntries widens the keys to string.
export const leadboxerEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// No IDs are filtered or renamed, so restore the per-ID metadata lost by fromEntries.
export const leadboxerEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const leadboxerEndpointInputSchemas = project('input');
export const leadboxerEndpointOutputSchemas = project('output');
