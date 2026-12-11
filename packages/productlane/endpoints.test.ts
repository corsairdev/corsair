import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import * as client from './client';
import { ProductlaneEndpointOperations } from './endpoints';
import type { ProductlaneOperationDefinition } from './endpoints/types';
import { ProductlaneEndpointContracts } from './endpoints/types';
import type { ProductlaneContext } from './index';
import { productlane } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});
jest.mock('./client', () => {
	const actual = jest.requireActual('./client');
	return { ...actual, makeProductlaneRequest: jest.fn() };
});
const mockedRequest = jest.mocked(client.makeProductlaneRequest);
const mockedLogEvent = jest.mocked(logEventFromContext);

describe('paid AI translation risk metadata', () => {
	const plugin = productlane();

	it.each([
		'changelogs.translateAChangelog',
		'docs.translateAHelpCenterArticle',
	] as const)(
		'%s is destructive in its contract and runtime metadata',
		(id) => {
			expect(ProductlaneEndpointContracts[id].riskLevel).toBe('destructive');
			expect(plugin.endpointMeta?.[id]?.riskLevel).toBe('destructive');
		},
	);
});

// `unknown` is used for runtime-selected JSON property values; each endpoint schema narrows them.
type ProductlaneHandler<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
> = CorsairEndpoint<ProductlaneContext, z.output<I>, z.output<O>>;

function buildContext(): ProductlaneContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: 'pl_v2_test-key',
		options: {},
		keys: {
			get_dek: () => Promise.resolve('test-dek'),
			issue_new_dek: () => Promise.resolve('test-dek'),
			get_api_key: () => Promise.resolve('pl_v2_test-key'),
			set_api_key: () => Promise.resolve(),
			get_webhook_signature: () => Promise.resolve(null),
			set_webhook_signature: () => Promise.resolve(),
		},
		db: {},
	};
}
const context = buildContext();

// `unknown` is required because the request projection starts from schema-validated JSON values with endpoint-specific nested shapes.
function projectBody(
	input: Record<string, unknown>,
	keys: readonly string[],
): Record<string, unknown> {
	const body: Record<string, unknown> = {};
	for (const key of keys) if (input[key] !== undefined) body[key] = input[key];
	return body;
}
// `unknown` because query projection reads dynamically selected, schema-validated fields.
function projectQuery(
	input: Record<string, unknown>,
	keys: readonly string[],
): Record<string, string | number | boolean | undefined> | undefined {
	if (keys.length === 0) return undefined;
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const key of keys) {
		const value = input[key];
		if (value === undefined) continue;
		if (
			typeof value !== 'string' &&
			typeof value !== 'number' &&
			typeof value !== 'boolean'
		)
			throw new TypeError('Expected documented scalar query value');
		query[key] = value;
	}
	return query;
}

// `unknown` in schema object constraints models provider JSON values before contract-specific parsing.
async function verifyRequest<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	definition: ProductlaneOperationDefinition<I, O>,
	endpoint: ProductlaneHandler<I, O>,
): Promise<void> {
	const operation = definition.operationId.slice('productlane.'.length);
	const input = definition.input.parse(
		inputFixture(operation, definition.input),
	);
	const response = definition.output.parse(sampleValue(definition.output));
	mockedRequest.mockResolvedValue(response);
	const result = await endpoint(context, input);
	const path = definition.path.replace(/\{([^}]+)\}/g, (_match, key: string) =>
		encodeURIComponent(String(input[key])),
	);
	const options = {
		method: definition.method,
		query: projectQuery(input, definition.queryKeys),
		...(definition.hasBody
			? { body: projectBody(input, definition.bodyKeys) }
			: {}),
	};
	expect(result).toEqual(response);
	expect(mockedRequest).toHaveBeenCalledWith(path, context.key, options);
	expect(mockedLogEvent).toHaveBeenCalledWith(
		context,
		definition.operationId,
		{ status: 'completed' },
		'completed',
	);
	const payload = mockedLogEvent.mock.calls[0]?.[2];
	expect(payload).toEqual({ status: 'completed' });
	expect(JSON.stringify(payload)).not.toContain('sample-id');
}

// `unknown` in schema object constraints models provider JSON values before contract-specific parsing.
async function rejectUndocumentedInput<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	definition: ProductlaneOperationDefinition<I, O>,
	endpoint: ProductlaneHandler<I, O>,
): Promise<void> {
	const operation = definition.operationId.slice('productlane.'.length);
	const input = definition.input.parse(
		inputFixture(operation, definition.input),
	);
	const invalidInput = { ...input, undocumented_field: 'not accepted' };
	await expect(endpoint(context, invalidInput)).rejects.toThrow();
	expect(mockedRequest).not.toHaveBeenCalled();
	expect(mockedLogEvent).not.toHaveBeenCalled();
}

// `unknown` because schemas must narrow synthetic JSON values in the same way they narrow provider responses.
function sampleValue(schema: z.ZodType): unknown {
	if (schema instanceof z.ZodOptional) return undefined;
	if (schema instanceof z.ZodNullable) return null;
	if (schema instanceof z.ZodObject) {
		// `unknown` because this object is built from runtime-selected Zod properties.
		const value: Record<string, unknown> = {};
		for (const key of schema.keyof().options) {
			const field = schema.shape[key];
			if (field.isOptional()) continue;
			const item = sampleValue(field);
			if (item !== undefined) value[key] = item;
		}
		return value;
	}
	if (schema instanceof z.ZodArray) return [];
	if (schema instanceof z.ZodUnion) {
		for (const candidate of [null, 'contact', 0, true, {}])
			if (schema.safeParse(candidate).success) return candidate;
		return null;
	}
	if (schema instanceof z.ZodEnum) return schema.options[0];
	if (schema instanceof z.ZodLiteral) return schema.value;
	if (schema instanceof z.ZodString) {
		for (const candidate of [
			'https://productlane.com',
			'agent@acme.invalid',
			'2025-01-01T00:00:00.000Z',
			'sample-id',
			'content',
		]) {
			if (schema.safeParse(candidate).success) return candidate;
		}
		return 'content';
	}
	if (schema instanceof z.ZodNumber) return 1;
	if (schema instanceof z.ZodBoolean) return true;
	if (schema instanceof z.ZodRecord) return {};
	if (schema instanceof z.ZodUnknown) return null;
	return null;
}

// `unknown` because the returned input fixture is assembled from a dynamic schema then parsed before use.
function inputFixture(operation: string, schema: z.ZodType): unknown {
	const base = sampleValue(schema);
	if (typeof base !== 'object' || base === null || Array.isArray(base))
		return base;
	// `unknown` because properties are assembled from the dynamic input schema.
	const input: Record<string, unknown> = { ...base };
	if (operation === 'threads.createThread')
		Object.assign(input, {
			text: 'Imported support request',
			contact_email: 'agent@acme.invalid',
		});
	if (operation === 'changelogs.createAChangelogTag') input.color = '#667788';
	if (operation === 'changelogs.sendAChangelogBroadcast') input.email = true;
	if (operation === 'tags.createTag' || operation === 'tags.createTagGroup')
		input.color = '#667788';
	if (operation === 'threads.linkThreadToIssuesOrProjects')
		input.issue_ids = ['issue_sample'];
	if (operation === 'files.importAFile') input.url = 'https://productlane.com';
	if (operation === 'docs.createDocsArticle') input.group_id = 'group_sample';
	return input;
}

beforeEach(() => {
	mockedRequest.mockReset();
	mockedLogEvent.mockReset();
});
describe('Productlane REST operations', () => {
	describe('agent.acceptAnAgentRecommendation', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['agent.acceptAnAgentRecommendation'],
				ProductlaneEndpointOperations['agent.acceptAnAgentRecommendation'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['agent.acceptAnAgentRecommendation'],
				ProductlaneEndpointOperations['agent.acceptAnAgentRecommendation'],
			));
	});
	describe('agent.declineAnAgentRecommendation', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['agent.declineAnAgentRecommendation'],
				ProductlaneEndpointOperations['agent.declineAnAgentRecommendation'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['agent.declineAnAgentRecommendation'],
				ProductlaneEndpointOperations['agent.declineAnAgentRecommendation'],
			));
	});
	describe('agent.getAnAgentRecommendation', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['agent.getAnAgentRecommendation'],
				ProductlaneEndpointOperations['agent.getAnAgentRecommendation'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['agent.getAnAgentRecommendation'],
				ProductlaneEndpointOperations['agent.getAnAgentRecommendation'],
			));
	});
	describe('agent.listAgentRecommendations', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['agent.listAgentRecommendations'],
				ProductlaneEndpointOperations['agent.listAgentRecommendations'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['agent.listAgentRecommendations'],
				ProductlaneEndpointOperations['agent.listAgentRecommendations'],
			));
	});
	describe('billing.cancelTheSubscription', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['billing.cancelTheSubscription'],
				ProductlaneEndpointOperations['billing.cancelTheSubscription'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['billing.cancelTheSubscription'],
				ProductlaneEndpointOperations['billing.cancelTheSubscription'],
			));
	});
	describe('billing.getSubscription', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['billing.getSubscription'],
				ProductlaneEndpointOperations['billing.getSubscription'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['billing.getSubscription'],
				ProductlaneEndpointOperations['billing.getSubscription'],
			));
	});
	describe('billing.listInvoices', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['billing.listInvoices'],
				ProductlaneEndpointOperations['billing.listInvoices'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['billing.listInvoices'],
				ProductlaneEndpointOperations['billing.listInvoices'],
			));
	});
	describe('billing.resumeACancellingSubscription', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['billing.resumeACancellingSubscription'],
				ProductlaneEndpointOperations['billing.resumeACancellingSubscription'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['billing.resumeACancellingSubscription'],
				ProductlaneEndpointOperations['billing.resumeACancellingSubscription'],
			));
	});
	describe('changelogs.createAChangelogTag', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.createAChangelogTag'],
				ProductlaneEndpointOperations['changelogs.createAChangelogTag'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.createAChangelogTag'],
				ProductlaneEndpointOperations['changelogs.createAChangelogTag'],
			));
	});
	describe('changelogs.createChangelog', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.createChangelog'],
				ProductlaneEndpointOperations['changelogs.createChangelog'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.createChangelog'],
				ProductlaneEndpointOperations['changelogs.createChangelog'],
			));
	});
	describe('changelogs.deleteAChangelogTag', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.deleteAChangelogTag'],
				ProductlaneEndpointOperations['changelogs.deleteAChangelogTag'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.deleteAChangelogTag'],
				ProductlaneEndpointOperations['changelogs.deleteAChangelogTag'],
			));
	});
	describe('changelogs.deleteChangelog', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.deleteChangelog'],
				ProductlaneEndpointOperations['changelogs.deleteChangelog'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.deleteChangelog'],
				ProductlaneEndpointOperations['changelogs.deleteChangelog'],
			));
	});
	describe('changelogs.getChangelog', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.getChangelog'],
				ProductlaneEndpointOperations['changelogs.getChangelog'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.getChangelog'],
				ProductlaneEndpointOperations['changelogs.getChangelog'],
			));
	});
	describe('changelogs.listChangelogTags', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.listChangelogTags'],
				ProductlaneEndpointOperations['changelogs.listChangelogTags'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.listChangelogTags'],
				ProductlaneEndpointOperations['changelogs.listChangelogTags'],
			));
	});
	describe('changelogs.listChangelogs', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.listChangelogs'],
				ProductlaneEndpointOperations['changelogs.listChangelogs'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.listChangelogs'],
				ProductlaneEndpointOperations['changelogs.listChangelogs'],
			));
	});
	describe('changelogs.sendAChangelogBroadcast', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.sendAChangelogBroadcast'],
				ProductlaneEndpointOperations['changelogs.sendAChangelogBroadcast'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.sendAChangelogBroadcast'],
				ProductlaneEndpointOperations['changelogs.sendAChangelogBroadcast'],
			));
	});
	describe('changelogs.translateAChangelog', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.translateAChangelog'],
				ProductlaneEndpointOperations['changelogs.translateAChangelog'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.translateAChangelog'],
				ProductlaneEndpointOperations['changelogs.translateAChangelog'],
			));
	});
	describe('changelogs.updateAChangelogTag', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.updateAChangelogTag'],
				ProductlaneEndpointOperations['changelogs.updateAChangelogTag'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.updateAChangelogTag'],
				ProductlaneEndpointOperations['changelogs.updateAChangelogTag'],
			));
	});
	describe('changelogs.updateChangelog', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['changelogs.updateChangelog'],
				ProductlaneEndpointOperations['changelogs.updateChangelog'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['changelogs.updateChangelog'],
				ProductlaneEndpointOperations['changelogs.updateChangelog'],
			));
	});
	describe('codingAgent.getCodingAgentRun', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['codingAgent.getCodingAgentRun'],
				ProductlaneEndpointOperations['codingAgent.getCodingAgentRun'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['codingAgent.getCodingAgentRun'],
				ProductlaneEndpointOperations['codingAgent.getCodingAgentRun'],
			));
	});
	describe('codingAgent.listCodingAgentRuns', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['codingAgent.listCodingAgentRuns'],
				ProductlaneEndpointOperations['codingAgent.listCodingAgentRuns'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['codingAgent.listCodingAgentRuns'],
				ProductlaneEndpointOperations['codingAgent.listCodingAgentRuns'],
			));
	});
	describe('codingAgent.sendAFollowUpToACodingAgentRun', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts[
					'codingAgent.sendAFollowUpToACodingAgentRun'
				],
				ProductlaneEndpointOperations[
					'codingAgent.sendAFollowUpToACodingAgentRun'
				],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts[
					'codingAgent.sendAFollowUpToACodingAgentRun'
				],
				ProductlaneEndpointOperations[
					'codingAgent.sendAFollowUpToACodingAgentRun'
				],
			));
	});
	describe('codingAgent.startACodingAgentRun', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['codingAgent.startACodingAgentRun'],
				ProductlaneEndpointOperations['codingAgent.startACodingAgentRun'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['codingAgent.startACodingAgentRun'],
				ProductlaneEndpointOperations['codingAgent.startACodingAgentRun'],
			));
	});
	describe('codingAgent.stopACodingAgentRun', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['codingAgent.stopACodingAgentRun'],
				ProductlaneEndpointOperations['codingAgent.stopACodingAgentRun'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['codingAgent.stopACodingAgentRun'],
				ProductlaneEndpointOperations['codingAgent.stopACodingAgentRun'],
			));
	});
	describe('companies.createCompany', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['companies.createCompany'],
				ProductlaneEndpointOperations['companies.createCompany'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['companies.createCompany'],
				ProductlaneEndpointOperations['companies.createCompany'],
			));
	});
	describe('companies.deleteCompany', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['companies.deleteCompany'],
				ProductlaneEndpointOperations['companies.deleteCompany'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['companies.deleteCompany'],
				ProductlaneEndpointOperations['companies.deleteCompany'],
			));
	});
	describe('companies.getCompany', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['companies.getCompany'],
				ProductlaneEndpointOperations['companies.getCompany'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['companies.getCompany'],
				ProductlaneEndpointOperations['companies.getCompany'],
			));
	});
	describe('companies.getLinearCustomerOptions', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['companies.getLinearCustomerOptions'],
				ProductlaneEndpointOperations['companies.getLinearCustomerOptions'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['companies.getLinearCustomerOptions'],
				ProductlaneEndpointOperations['companies.getLinearCustomerOptions'],
			));
	});
	describe('companies.listCompanies', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['companies.listCompanies'],
				ProductlaneEndpointOperations['companies.listCompanies'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['companies.listCompanies'],
				ProductlaneEndpointOperations['companies.listCompanies'],
			));
	});
	describe('companies.mergeACompanyIntoAnother', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['companies.mergeACompanyIntoAnother'],
				ProductlaneEndpointOperations['companies.mergeACompanyIntoAnother'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['companies.mergeACompanyIntoAnother'],
				ProductlaneEndpointOperations['companies.mergeACompanyIntoAnother'],
			));
	});
	describe('companies.updateCompany', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['companies.updateCompany'],
				ProductlaneEndpointOperations['companies.updateCompany'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['companies.updateCompany'],
				ProductlaneEndpointOperations['companies.updateCompany'],
			));
	});
	describe('contacts.addAContactToACompany', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.addAContactToACompany'],
				ProductlaneEndpointOperations['contacts.addAContactToACompany'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.addAContactToACompany'],
				ProductlaneEndpointOperations['contacts.addAContactToACompany'],
			));
	});
	describe('contacts.blockASender', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.blockASender'],
				ProductlaneEndpointOperations['contacts.blockASender'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.blockASender'],
				ProductlaneEndpointOperations['contacts.blockASender'],
			));
	});
	describe('contacts.createContact', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.createContact'],
				ProductlaneEndpointOperations['contacts.createContact'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.createContact'],
				ProductlaneEndpointOperations['contacts.createContact'],
			));
	});
	describe('contacts.deleteContact', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.deleteContact'],
				ProductlaneEndpointOperations['contacts.deleteContact'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.deleteContact'],
				ProductlaneEndpointOperations['contacts.deleteContact'],
			));
	});
	describe('contacts.getContact', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.getContact'],
				ProductlaneEndpointOperations['contacts.getContact'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.getContact'],
				ProductlaneEndpointOperations['contacts.getContact'],
			));
	});
	describe('contacts.listBlockedSenders', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.listBlockedSenders'],
				ProductlaneEndpointOperations['contacts.listBlockedSenders'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.listBlockedSenders'],
				ProductlaneEndpointOperations['contacts.listBlockedSenders'],
			));
	});
	describe('contacts.listContactCompanies', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.listContactCompanies'],
				ProductlaneEndpointOperations['contacts.listContactCompanies'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.listContactCompanies'],
				ProductlaneEndpointOperations['contacts.listContactCompanies'],
			));
	});
	describe('contacts.listContactIssues', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.listContactIssues'],
				ProductlaneEndpointOperations['contacts.listContactIssues'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.listContactIssues'],
				ProductlaneEndpointOperations['contacts.listContactIssues'],
			));
	});
	describe('contacts.listContactProjects', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.listContactProjects'],
				ProductlaneEndpointOperations['contacts.listContactProjects'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.listContactProjects'],
				ProductlaneEndpointOperations['contacts.listContactProjects'],
			));
	});
	describe('contacts.listContacts', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.listContacts'],
				ProductlaneEndpointOperations['contacts.listContacts'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.listContacts'],
				ProductlaneEndpointOperations['contacts.listContacts'],
			));
	});
	describe('contacts.removeAContactFromACompany', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.removeAContactFromACompany'],
				ProductlaneEndpointOperations['contacts.removeAContactFromACompany'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.removeAContactFromACompany'],
				ProductlaneEndpointOperations['contacts.removeAContactFromACompany'],
			));
	});
	describe('contacts.unblockASender', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.unblockASender'],
				ProductlaneEndpointOperations['contacts.unblockASender'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.unblockASender'],
				ProductlaneEndpointOperations['contacts.unblockASender'],
			));
	});
	describe('contacts.updateContact', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['contacts.updateContact'],
				ProductlaneEndpointOperations['contacts.updateContact'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['contacts.updateContact'],
				ProductlaneEndpointOperations['contacts.updateContact'],
			));
	});
	describe('docs.acceptDocsDraft', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.acceptDocsDraft'],
				ProductlaneEndpointOperations['docs.acceptDocsDraft'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.acceptDocsDraft'],
				ProductlaneEndpointOperations['docs.acceptDocsDraft'],
			));
	});
	describe('docs.createDocsArticle', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.createDocsArticle'],
				ProductlaneEndpointOperations['docs.createDocsArticle'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.createDocsArticle'],
				ProductlaneEndpointOperations['docs.createDocsArticle'],
			));
	});
	describe('docs.createDocsDraft', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.createDocsDraft'],
				ProductlaneEndpointOperations['docs.createDocsDraft'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.createDocsDraft'],
				ProductlaneEndpointOperations['docs.createDocsDraft'],
			));
	});
	describe('docs.createDocsGroup', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.createDocsGroup'],
				ProductlaneEndpointOperations['docs.createDocsGroup'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.createDocsGroup'],
				ProductlaneEndpointOperations['docs.createDocsGroup'],
			));
	});
	describe('docs.createDocsTab', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.createDocsTab'],
				ProductlaneEndpointOperations['docs.createDocsTab'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.createDocsTab'],
				ProductlaneEndpointOperations['docs.createDocsTab'],
			));
	});
	describe('docs.declineDocsDraft', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.declineDocsDraft'],
				ProductlaneEndpointOperations['docs.declineDocsDraft'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.declineDocsDraft'],
				ProductlaneEndpointOperations['docs.declineDocsDraft'],
			));
	});
	describe('docs.deleteDocsArticle', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.deleteDocsArticle'],
				ProductlaneEndpointOperations['docs.deleteDocsArticle'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.deleteDocsArticle'],
				ProductlaneEndpointOperations['docs.deleteDocsArticle'],
			));
	});
	describe('docs.deleteDocsGroup', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.deleteDocsGroup'],
				ProductlaneEndpointOperations['docs.deleteDocsGroup'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.deleteDocsGroup'],
				ProductlaneEndpointOperations['docs.deleteDocsGroup'],
			));
	});
	describe('docs.deleteDocsTab', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.deleteDocsTab'],
				ProductlaneEndpointOperations['docs.deleteDocsTab'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.deleteDocsTab'],
				ProductlaneEndpointOperations['docs.deleteDocsTab'],
			));
	});
	describe('docs.getDocsArticle', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.getDocsArticle'],
				ProductlaneEndpointOperations['docs.getDocsArticle'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.getDocsArticle'],
				ProductlaneEndpointOperations['docs.getDocsArticle'],
			));
	});
	describe('docs.getDocsDraft', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.getDocsDraft'],
				ProductlaneEndpointOperations['docs.getDocsDraft'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.getDocsDraft'],
				ProductlaneEndpointOperations['docs.getDocsDraft'],
			));
	});
	describe('docs.getDocsGroup', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.getDocsGroup'],
				ProductlaneEndpointOperations['docs.getDocsGroup'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.getDocsGroup'],
				ProductlaneEndpointOperations['docs.getDocsGroup'],
			));
	});
	describe('docs.getDocsTab', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.getDocsTab'],
				ProductlaneEndpointOperations['docs.getDocsTab'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.getDocsTab'],
				ProductlaneEndpointOperations['docs.getDocsTab'],
			));
	});
	describe('docs.listDocsArticles', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.listDocsArticles'],
				ProductlaneEndpointOperations['docs.listDocsArticles'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.listDocsArticles'],
				ProductlaneEndpointOperations['docs.listDocsArticles'],
			));
	});
	describe('docs.listDocsDrafts', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.listDocsDrafts'],
				ProductlaneEndpointOperations['docs.listDocsDrafts'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.listDocsDrafts'],
				ProductlaneEndpointOperations['docs.listDocsDrafts'],
			));
	});
	describe('docs.listDocsGroups', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.listDocsGroups'],
				ProductlaneEndpointOperations['docs.listDocsGroups'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.listDocsGroups'],
				ProductlaneEndpointOperations['docs.listDocsGroups'],
			));
	});
	describe('docs.listDocsTabs', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.listDocsTabs'],
				ProductlaneEndpointOperations['docs.listDocsTabs'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.listDocsTabs'],
				ProductlaneEndpointOperations['docs.listDocsTabs'],
			));
	});
	describe('docs.moveArticlesToAGroup', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.moveArticlesToAGroup'],
				ProductlaneEndpointOperations['docs.moveArticlesToAGroup'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.moveArticlesToAGroup'],
				ProductlaneEndpointOperations['docs.moveArticlesToAGroup'],
			));
	});
	describe('docs.searchDocsArticles', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.searchDocsArticles'],
				ProductlaneEndpointOperations['docs.searchDocsArticles'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.searchDocsArticles'],
				ProductlaneEndpointOperations['docs.searchDocsArticles'],
			));
	});
	describe('docs.syncApiReference', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.syncApiReference'],
				ProductlaneEndpointOperations['docs.syncApiReference'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.syncApiReference'],
				ProductlaneEndpointOperations['docs.syncApiReference'],
			));
	});
	describe('docs.translateAHelpCenterArticle', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.translateAHelpCenterArticle'],
				ProductlaneEndpointOperations['docs.translateAHelpCenterArticle'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.translateAHelpCenterArticle'],
				ProductlaneEndpointOperations['docs.translateAHelpCenterArticle'],
			));
	});
	describe('docs.updateDocsArticle', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.updateDocsArticle'],
				ProductlaneEndpointOperations['docs.updateDocsArticle'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.updateDocsArticle'],
				ProductlaneEndpointOperations['docs.updateDocsArticle'],
			));
	});
	describe('docs.updateDocsGroup', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.updateDocsGroup'],
				ProductlaneEndpointOperations['docs.updateDocsGroup'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.updateDocsGroup'],
				ProductlaneEndpointOperations['docs.updateDocsGroup'],
			));
	});
	describe('docs.updateDocsTab', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['docs.updateDocsTab'],
				ProductlaneEndpointOperations['docs.updateDocsTab'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['docs.updateDocsTab'],
				ProductlaneEndpointOperations['docs.updateDocsTab'],
			));
	});
	describe('files.importAFile', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['files.importAFile'],
				ProductlaneEndpointOperations['files.importAFile'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['files.importAFile'],
				ProductlaneEndpointOperations['files.importAFile'],
			));
	});
	describe('integrations.disconnectAnIntegration', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['integrations.disconnectAnIntegration'],
				ProductlaneEndpointOperations['integrations.disconnectAnIntegration'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['integrations.disconnectAnIntegration'],
				ProductlaneEndpointOperations['integrations.disconnectAnIntegration'],
			));
	});
	describe('integrations.getCursorCloudSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['integrations.getCursorCloudSettings'],
				ProductlaneEndpointOperations['integrations.getCursorCloudSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['integrations.getCursorCloudSettings'],
				ProductlaneEndpointOperations['integrations.getCursorCloudSettings'],
			));
	});
	describe('integrations.getGithubConnection', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['integrations.getGithubConnection'],
				ProductlaneEndpointOperations['integrations.getGithubConnection'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['integrations.getGithubConnection'],
				ProductlaneEndpointOperations['integrations.getGithubConnection'],
			));
	});
	describe('integrations.getLinearConnection', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['integrations.getLinearConnection'],
				ProductlaneEndpointOperations['integrations.getLinearConnection'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['integrations.getLinearConnection'],
				ProductlaneEndpointOperations['integrations.getLinearConnection'],
			));
	});
	describe('integrations.listLinearTeamMembers', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['integrations.listLinearTeamMembers'],
				ProductlaneEndpointOperations['integrations.listLinearTeamMembers'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['integrations.listLinearTeamMembers'],
				ProductlaneEndpointOperations['integrations.listLinearTeamMembers'],
			));
	});
	describe('integrations.listLinearTeams', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['integrations.listLinearTeams'],
				ProductlaneEndpointOperations['integrations.listLinearTeams'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['integrations.listLinearTeams'],
				ProductlaneEndpointOperations['integrations.listLinearTeams'],
			));
	});
	describe('integrations.updateCursorCloudSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['integrations.updateCursorCloudSettings'],
				ProductlaneEndpointOperations['integrations.updateCursorCloudSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['integrations.updateCursorCloudSettings'],
				ProductlaneEndpointOperations['integrations.updateCursorCloudSettings'],
			));
	});
	describe('issues.createIssue', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['issues.createIssue'],
				ProductlaneEndpointOperations['issues.createIssue'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['issues.createIssue'],
				ProductlaneEndpointOperations['issues.createIssue'],
			));
	});
	describe('issues.deleteIssue', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['issues.deleteIssue'],
				ProductlaneEndpointOperations['issues.deleteIssue'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['issues.deleteIssue'],
				ProductlaneEndpointOperations['issues.deleteIssue'],
			));
	});
	describe('issues.getIssue', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['issues.getIssue'],
				ProductlaneEndpointOperations['issues.getIssue'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['issues.getIssue'],
				ProductlaneEndpointOperations['issues.getIssue'],
			));
	});
	describe('issues.listIssues', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['issues.listIssues'],
				ProductlaneEndpointOperations['issues.listIssues'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['issues.listIssues'],
				ProductlaneEndpointOperations['issues.listIssues'],
			));
	});
	describe('issues.listWorkflows', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['issues.listWorkflows'],
				ProductlaneEndpointOperations['issues.listWorkflows'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['issues.listWorkflows'],
				ProductlaneEndpointOperations['issues.listWorkflows'],
			));
	});
	describe('issues.updateIssue', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['issues.updateIssue'],
				ProductlaneEndpointOperations['issues.updateIssue'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['issues.updateIssue'],
				ProductlaneEndpointOperations['issues.updateIssue'],
			));
	});
	describe('members.cancelAPendingInvite', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['members.cancelAPendingInvite'],
				ProductlaneEndpointOperations['members.cancelAPendingInvite'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['members.cancelAPendingInvite'],
				ProductlaneEndpointOperations['members.cancelAPendingInvite'],
			));
	});
	describe('members.changeAMemberSRole', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['members.changeAMemberSRole'],
				ProductlaneEndpointOperations['members.changeAMemberSRole'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['members.changeAMemberSRole'],
				ProductlaneEndpointOperations['members.changeAMemberSRole'],
			));
	});
	describe('members.inviteAMember', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['members.inviteAMember'],
				ProductlaneEndpointOperations['members.inviteAMember'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['members.inviteAMember'],
				ProductlaneEndpointOperations['members.inviteAMember'],
			));
	});
	describe('members.listMembers', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['members.listMembers'],
				ProductlaneEndpointOperations['members.listMembers'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['members.listMembers'],
				ProductlaneEndpointOperations['members.listMembers'],
			));
	});
	describe('members.listPendingInvites', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['members.listPendingInvites'],
				ProductlaneEndpointOperations['members.listPendingInvites'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['members.listPendingInvites'],
				ProductlaneEndpointOperations['members.listPendingInvites'],
			));
	});
	describe('members.removeAMember', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['members.removeAMember'],
				ProductlaneEndpointOperations['members.removeAMember'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['members.removeAMember'],
				ProductlaneEndpointOperations['members.removeAMember'],
			));
	});
	describe('meta.getAuthenticatedIdentity', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['meta.getAuthenticatedIdentity'],
				ProductlaneEndpointOperations['meta.getAuthenticatedIdentity'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['meta.getAuthenticatedIdentity'],
				ProductlaneEndpointOperations['meta.getAuthenticatedIdentity'],
			));
	});
	describe('portal.createAPortalInstance', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['portal.createAPortalInstance'],
				ProductlaneEndpointOperations['portal.createAPortalInstance'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['portal.createAPortalInstance'],
				ProductlaneEndpointOperations['portal.createAPortalInstance'],
			));
	});
	describe('portal.deleteAPortalInstance', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['portal.deleteAPortalInstance'],
				ProductlaneEndpointOperations['portal.deleteAPortalInstance'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['portal.deleteAPortalInstance'],
				ProductlaneEndpointOperations['portal.deleteAPortalInstance'],
			));
	});
	describe('portal.getAPortalInstance', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['portal.getAPortalInstance'],
				ProductlaneEndpointOperations['portal.getAPortalInstance'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['portal.getAPortalInstance'],
				ProductlaneEndpointOperations['portal.getAPortalInstance'],
			));
	});
	describe('portal.getTheCustomerPortalViewForAContact', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts[
					'portal.getTheCustomerPortalViewForAContact'
				],
				ProductlaneEndpointOperations[
					'portal.getTheCustomerPortalViewForAContact'
				],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts[
					'portal.getTheCustomerPortalViewForAContact'
				],
				ProductlaneEndpointOperations[
					'portal.getTheCustomerPortalViewForAContact'
				],
			));
	});
	describe('portal.getThePublicRoadmap', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['portal.getThePublicRoadmap'],
				ProductlaneEndpointOperations['portal.getThePublicRoadmap'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['portal.getThePublicRoadmap'],
				ProductlaneEndpointOperations['portal.getThePublicRoadmap'],
			));
	});
	describe('portal.listPortalInstances', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['portal.listPortalInstances'],
				ProductlaneEndpointOperations['portal.listPortalInstances'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['portal.listPortalInstances'],
				ProductlaneEndpointOperations['portal.listPortalInstances'],
			));
	});
	describe('portal.moveRoadmapItemsToAnotherPortal', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['portal.moveRoadmapItemsToAnotherPortal'],
				ProductlaneEndpointOperations['portal.moveRoadmapItemsToAnotherPortal'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['portal.moveRoadmapItemsToAnotherPortal'],
				ProductlaneEndpointOperations['portal.moveRoadmapItemsToAnotherPortal'],
			));
	});
	describe('portal.updateAPortalInstance', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['portal.updateAPortalInstance'],
				ProductlaneEndpointOperations['portal.updateAPortalInstance'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['portal.updateAPortalInstance'],
				ProductlaneEndpointOperations['portal.updateAPortalInstance'],
			));
	});
	describe('projects.createProject', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['projects.createProject'],
				ProductlaneEndpointOperations['projects.createProject'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['projects.createProject'],
				ProductlaneEndpointOperations['projects.createProject'],
			));
	});
	describe('projects.deleteProject', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['projects.deleteProject'],
				ProductlaneEndpointOperations['projects.deleteProject'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['projects.deleteProject'],
				ProductlaneEndpointOperations['projects.deleteProject'],
			));
	});
	describe('projects.getProject', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['projects.getProject'],
				ProductlaneEndpointOperations['projects.getProject'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['projects.getProject'],
				ProductlaneEndpointOperations['projects.getProject'],
			));
	});
	describe('projects.listProjects', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['projects.listProjects'],
				ProductlaneEndpointOperations['projects.listProjects'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['projects.listProjects'],
				ProductlaneEndpointOperations['projects.listProjects'],
			));
	});
	describe('projects.listStatuses', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['projects.listStatuses'],
				ProductlaneEndpointOperations['projects.listStatuses'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['projects.listStatuses'],
				ProductlaneEndpointOperations['projects.listStatuses'],
			));
	});
	describe('projects.updateProject', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['projects.updateProject'],
				ProductlaneEndpointOperations['projects.updateProject'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['projects.updateProject'],
				ProductlaneEndpointOperations['projects.updateProject'],
			));
	});
	describe('reporting.getAiParticipationAndResolutionRate', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts[
					'reporting.getAiParticipationAndResolutionRate'
				],
				ProductlaneEndpointOperations[
					'reporting.getAiParticipationAndResolutionRate'
				],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts[
					'reporting.getAiParticipationAndResolutionRate'
				],
				ProductlaneEndpointOperations[
					'reporting.getAiParticipationAndResolutionRate'
				],
			));
	});
	describe('reporting.getAiSpendAndLimits', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['reporting.getAiSpendAndLimits'],
				ProductlaneEndpointOperations['reporting.getAiSpendAndLimits'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['reporting.getAiSpendAndLimits'],
				ProductlaneEndpointOperations['reporting.getAiSpendAndLimits'],
			));
	});
	describe('reporting.getConversationCountsByTag', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['reporting.getConversationCountsByTag'],
				ProductlaneEndpointOperations['reporting.getConversationCountsByTag'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['reporting.getConversationCountsByTag'],
				ProductlaneEndpointOperations['reporting.getConversationCountsByTag'],
			));
	});
	describe('reporting.getConversationVolume', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['reporting.getConversationVolume'],
				ProductlaneEndpointOperations['reporting.getConversationVolume'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['reporting.getConversationVolume'],
				ProductlaneEndpointOperations['reporting.getConversationVolume'],
			));
	});
	describe('reporting.getPerMemberConversationCounts', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts[
					'reporting.getPerMemberConversationCounts'
				],
				ProductlaneEndpointOperations[
					'reporting.getPerMemberConversationCounts'
				],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts[
					'reporting.getPerMemberConversationCounts'
				],
				ProductlaneEndpointOperations[
					'reporting.getPerMemberConversationCounts'
				],
			));
	});
	describe('reporting.getResponseAndResolutionTimes', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['reporting.getResponseAndResolutionTimes'],
				ProductlaneEndpointOperations[
					'reporting.getResponseAndResolutionTimes'
				],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['reporting.getResponseAndResolutionTimes'],
				ProductlaneEndpointOperations[
					'reporting.getResponseAndResolutionTimes'
				],
			));
	});
	describe('settings.createApiKey', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.createApiKey'],
				ProductlaneEndpointOperations['settings.createApiKey'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.createApiKey'],
				ProductlaneEndpointOperations['settings.createApiKey'],
			));
	});
	describe('settings.createCustomConnector', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.createCustomConnector'],
				ProductlaneEndpointOperations['settings.createCustomConnector'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.createCustomConnector'],
				ProductlaneEndpointOperations['settings.createCustomConnector'],
			));
	});
	describe('settings.deleteAllowedEmailDomain', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.deleteAllowedEmailDomain'],
				ProductlaneEndpointOperations['settings.deleteAllowedEmailDomain'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.deleteAllowedEmailDomain'],
				ProductlaneEndpointOperations['settings.deleteAllowedEmailDomain'],
			));
	});
	describe('settings.deleteCustomConnector', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.deleteCustomConnector'],
				ProductlaneEndpointOperations['settings.deleteCustomConnector'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.deleteCustomConnector'],
				ProductlaneEndpointOperations['settings.deleteCustomConnector'],
			));
	});
	describe('settings.deleteWebhook', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.deleteWebhook'],
				ProductlaneEndpointOperations['settings.deleteWebhook'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.deleteWebhook'],
				ProductlaneEndpointOperations['settings.deleteWebhook'],
			));
	});
	describe('settings.getAiAgentSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.getAiAgentSettings'],
				ProductlaneEndpointOperations['settings.getAiAgentSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.getAiAgentSettings'],
				ProductlaneEndpointOperations['settings.getAiAgentSettings'],
			));
	});
	describe('settings.getCustomConnector', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.getCustomConnector'],
				ProductlaneEndpointOperations['settings.getCustomConnector'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.getCustomConnector'],
				ProductlaneEndpointOperations['settings.getCustomConnector'],
			));
	});
	describe('settings.getSsoSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.getSsoSettings'],
				ProductlaneEndpointOperations['settings.getSsoSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.getSsoSettings'],
				ProductlaneEndpointOperations['settings.getSsoSettings'],
			));
	});
	describe('settings.getWidgetSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.getWidgetSettings'],
				ProductlaneEndpointOperations['settings.getWidgetSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.getWidgetSettings'],
				ProductlaneEndpointOperations['settings.getWidgetSettings'],
			));
	});
	describe('settings.getWorkspaceSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.getWorkspaceSettings'],
				ProductlaneEndpointOperations['settings.getWorkspaceSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.getWorkspaceSettings'],
				ProductlaneEndpointOperations['settings.getWorkspaceSettings'],
			));
	});
	describe('settings.listAllowedEmailDomains', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.listAllowedEmailDomains'],
				ProductlaneEndpointOperations['settings.listAllowedEmailDomains'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.listAllowedEmailDomains'],
				ProductlaneEndpointOperations['settings.listAllowedEmailDomains'],
			));
	});
	describe('settings.listApiKeys', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.listApiKeys'],
				ProductlaneEndpointOperations['settings.listApiKeys'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.listApiKeys'],
				ProductlaneEndpointOperations['settings.listApiKeys'],
			));
	});
	describe('settings.listCustomConnectorTools', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.listCustomConnectorTools'],
				ProductlaneEndpointOperations['settings.listCustomConnectorTools'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.listCustomConnectorTools'],
				ProductlaneEndpointOperations['settings.listCustomConnectorTools'],
			));
	});
	describe('settings.listCustomConnectors', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.listCustomConnectors'],
				ProductlaneEndpointOperations['settings.listCustomConnectors'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.listCustomConnectors'],
				ProductlaneEndpointOperations['settings.listCustomConnectors'],
			));
	});
	describe('settings.listEmailAddresses', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.listEmailAddresses'],
				ProductlaneEndpointOperations['settings.listEmailAddresses'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.listEmailAddresses'],
				ProductlaneEndpointOperations['settings.listEmailAddresses'],
			));
	});
	describe('settings.listIntegrationConnections', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.listIntegrationConnections'],
				ProductlaneEndpointOperations['settings.listIntegrationConnections'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.listIntegrationConnections'],
				ProductlaneEndpointOperations['settings.listIntegrationConnections'],
			));
	});
	describe('settings.listWebhooks', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.listWebhooks'],
				ProductlaneEndpointOperations['settings.listWebhooks'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.listWebhooks'],
				ProductlaneEndpointOperations['settings.listWebhooks'],
			));
	});
	describe('settings.removeTheCustomDomain', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.removeTheCustomDomain'],
				ProductlaneEndpointOperations['settings.removeTheCustomDomain'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.removeTheCustomDomain'],
				ProductlaneEndpointOperations['settings.removeTheCustomDomain'],
			));
	});
	describe('settings.revokeApiKey', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.revokeApiKey'],
				ProductlaneEndpointOperations['settings.revokeApiKey'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.revokeApiKey'],
				ProductlaneEndpointOperations['settings.revokeApiKey'],
			));
	});
	describe('settings.rotateTheSsoSecret', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.rotateTheSsoSecret'],
				ProductlaneEndpointOperations['settings.rotateTheSsoSecret'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.rotateTheSsoSecret'],
				ProductlaneEndpointOperations['settings.rotateTheSsoSecret'],
			));
	});
	describe('settings.rotateWebhookSigningSecret', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.rotateWebhookSigningSecret'],
				ProductlaneEndpointOperations['settings.rotateWebhookSigningSecret'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.rotateWebhookSigningSecret'],
				ProductlaneEndpointOperations['settings.rotateWebhookSigningSecret'],
			));
	});
	describe('settings.setCustomConnectorToolPolicy', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.setCustomConnectorToolPolicy'],
				ProductlaneEndpointOperations['settings.setCustomConnectorToolPolicy'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.setCustomConnectorToolPolicy'],
				ProductlaneEndpointOperations['settings.setCustomConnectorToolPolicy'],
			));
	});
	describe('settings.setTheCustomDomain', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.setTheCustomDomain'],
				ProductlaneEndpointOperations['settings.setTheCustomDomain'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.setTheCustomDomain'],
				ProductlaneEndpointOperations['settings.setTheCustomDomain'],
			));
	});
	describe('settings.updateAiAgentSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.updateAiAgentSettings'],
				ProductlaneEndpointOperations['settings.updateAiAgentSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.updateAiAgentSettings'],
				ProductlaneEndpointOperations['settings.updateAiAgentSettings'],
			));
	});
	describe('settings.updateCustomConnector', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.updateCustomConnector'],
				ProductlaneEndpointOperations['settings.updateCustomConnector'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.updateCustomConnector'],
				ProductlaneEndpointOperations['settings.updateCustomConnector'],
			));
	});
	describe('settings.updateEmailAddressSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.updateEmailAddressSettings'],
				ProductlaneEndpointOperations['settings.updateEmailAddressSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.updateEmailAddressSettings'],
				ProductlaneEndpointOperations['settings.updateEmailAddressSettings'],
			));
	});
	describe('settings.updateSsoSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.updateSsoSettings'],
				ProductlaneEndpointOperations['settings.updateSsoSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.updateSsoSettings'],
				ProductlaneEndpointOperations['settings.updateSsoSettings'],
			));
	});
	describe('settings.updateWebhook', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.updateWebhook'],
				ProductlaneEndpointOperations['settings.updateWebhook'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.updateWebhook'],
				ProductlaneEndpointOperations['settings.updateWebhook'],
			));
	});
	describe('settings.updateWidgetSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.updateWidgetSettings'],
				ProductlaneEndpointOperations['settings.updateWidgetSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.updateWidgetSettings'],
				ProductlaneEndpointOperations['settings.updateWidgetSettings'],
			));
	});
	describe('settings.updateWorkspaceSettings', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['settings.updateWorkspaceSettings'],
				ProductlaneEndpointOperations['settings.updateWorkspaceSettings'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['settings.updateWorkspaceSettings'],
				ProductlaneEndpointOperations['settings.updateWorkspaceSettings'],
			));
	});
	describe('snippets.createSnippet', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['snippets.createSnippet'],
				ProductlaneEndpointOperations['snippets.createSnippet'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['snippets.createSnippet'],
				ProductlaneEndpointOperations['snippets.createSnippet'],
			));
	});
	describe('snippets.deleteSnippet', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['snippets.deleteSnippet'],
				ProductlaneEndpointOperations['snippets.deleteSnippet'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['snippets.deleteSnippet'],
				ProductlaneEndpointOperations['snippets.deleteSnippet'],
			));
	});
	describe('snippets.getSnippet', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['snippets.getSnippet'],
				ProductlaneEndpointOperations['snippets.getSnippet'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['snippets.getSnippet'],
				ProductlaneEndpointOperations['snippets.getSnippet'],
			));
	});
	describe('snippets.listSnippetFolders', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['snippets.listSnippetFolders'],
				ProductlaneEndpointOperations['snippets.listSnippetFolders'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['snippets.listSnippetFolders'],
				ProductlaneEndpointOperations['snippets.listSnippetFolders'],
			));
	});
	describe('snippets.listSnippets', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['snippets.listSnippets'],
				ProductlaneEndpointOperations['snippets.listSnippets'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['snippets.listSnippets'],
				ProductlaneEndpointOperations['snippets.listSnippets'],
			));
	});
	describe('snippets.updateSnippet', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['snippets.updateSnippet'],
				ProductlaneEndpointOperations['snippets.updateSnippet'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['snippets.updateSnippet'],
				ProductlaneEndpointOperations['snippets.updateSnippet'],
			));
	});
	describe('tags.createTagGroup', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['tags.createTagGroup'],
				ProductlaneEndpointOperations['tags.createTagGroup'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['tags.createTagGroup'],
				ProductlaneEndpointOperations['tags.createTagGroup'],
			));
	});
	describe('tags.createTag', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['tags.createTag'],
				ProductlaneEndpointOperations['tags.createTag'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['tags.createTag'],
				ProductlaneEndpointOperations['tags.createTag'],
			));
	});
	describe('tags.deleteTagGroup', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['tags.deleteTagGroup'],
				ProductlaneEndpointOperations['tags.deleteTagGroup'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['tags.deleteTagGroup'],
				ProductlaneEndpointOperations['tags.deleteTagGroup'],
			));
	});
	describe('tags.deleteTag', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['tags.deleteTag'],
				ProductlaneEndpointOperations['tags.deleteTag'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['tags.deleteTag'],
				ProductlaneEndpointOperations['tags.deleteTag'],
			));
	});
	describe('tags.getTagGroup', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['tags.getTagGroup'],
				ProductlaneEndpointOperations['tags.getTagGroup'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['tags.getTagGroup'],
				ProductlaneEndpointOperations['tags.getTagGroup'],
			));
	});
	describe('tags.getTag', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['tags.getTag'],
				ProductlaneEndpointOperations['tags.getTag'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['tags.getTag'],
				ProductlaneEndpointOperations['tags.getTag'],
			));
	});
	describe('tags.listTagGroups', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['tags.listTagGroups'],
				ProductlaneEndpointOperations['tags.listTagGroups'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['tags.listTagGroups'],
				ProductlaneEndpointOperations['tags.listTagGroups'],
			));
	});
	describe('tags.listTags', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['tags.listTags'],
				ProductlaneEndpointOperations['tags.listTags'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['tags.listTags'],
				ProductlaneEndpointOperations['tags.listTags'],
			));
	});
	describe('tags.updateTagGroup', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['tags.updateTagGroup'],
				ProductlaneEndpointOperations['tags.updateTagGroup'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['tags.updateTagGroup'],
				ProductlaneEndpointOperations['tags.updateTagGroup'],
			));
	});
	describe('tags.updateTag', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['tags.updateTag'],
				ProductlaneEndpointOperations['tags.updateTag'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['tags.updateTag'],
				ProductlaneEndpointOperations['tags.updateTag'],
			));
	});
	describe('threads.createATimelineEvent', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.createATimelineEvent'],
				ProductlaneEndpointOperations['threads.createATimelineEvent'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.createATimelineEvent'],
				ProductlaneEndpointOperations['threads.createATimelineEvent'],
			));
	});
	describe('threads.createThread', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.createThread'],
				ProductlaneEndpointOperations['threads.createThread'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.createThread'],
				ProductlaneEndpointOperations['threads.createThread'],
			));
	});
	describe('threads.deleteAnInternalComment', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.deleteAnInternalComment'],
				ProductlaneEndpointOperations['threads.deleteAnInternalComment'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.deleteAnInternalComment'],
				ProductlaneEndpointOperations['threads.deleteAnInternalComment'],
			));
	});
	describe('threads.deleteThread', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.deleteThread'],
				ProductlaneEndpointOperations['threads.deleteThread'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.deleteThread'],
				ProductlaneEndpointOperations['threads.deleteThread'],
			));
	});
	describe('threads.deleteThreadsInBulk', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.deleteThreadsInBulk'],
				ProductlaneEndpointOperations['threads.deleteThreadsInBulk'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.deleteThreadsInBulk'],
				ProductlaneEndpointOperations['threads.deleteThreadsInBulk'],
			));
	});
	describe('threads.getThreadContext', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.getThreadContext'],
				ProductlaneEndpointOperations['threads.getThreadContext'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.getThreadContext'],
				ProductlaneEndpointOperations['threads.getThreadContext'],
			));
	});
	describe('threads.getThread', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.getThread'],
				ProductlaneEndpointOperations['threads.getThread'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.getThread'],
				ProductlaneEndpointOperations['threads.getThread'],
			));
	});
	describe('threads.linkThreadToIssuesOrProjects', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.linkThreadToIssuesOrProjects'],
				ProductlaneEndpointOperations['threads.linkThreadToIssuesOrProjects'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.linkThreadToIssuesOrProjects'],
				ProductlaneEndpointOperations['threads.linkThreadToIssuesOrProjects'],
			));
	});
	describe('threads.listInternalComments', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.listInternalComments'],
				ProductlaneEndpointOperations['threads.listInternalComments'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.listInternalComments'],
				ProductlaneEndpointOperations['threads.listInternalComments'],
			));
	});
	describe('threads.listThreadMessages', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.listThreadMessages'],
				ProductlaneEndpointOperations['threads.listThreadMessages'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.listThreadMessages'],
				ProductlaneEndpointOperations['threads.listThreadMessages'],
			));
	});
	describe('threads.listThreads', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.listThreads'],
				ProductlaneEndpointOperations['threads.listThreads'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.listThreads'],
				ProductlaneEndpointOperations['threads.listThreads'],
			));
	});
	describe('threads.listTimelineEvents', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.listTimelineEvents'],
				ProductlaneEndpointOperations['threads.listTimelineEvents'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.listTimelineEvents'],
				ProductlaneEndpointOperations['threads.listTimelineEvents'],
			));
	});
	describe('threads.postAnInternalComment', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.postAnInternalComment'],
				ProductlaneEndpointOperations['threads.postAnInternalComment'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.postAnInternalComment'],
				ProductlaneEndpointOperations['threads.postAnInternalComment'],
			));
	});
	describe('threads.sendAMessage', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.sendAMessage'],
				ProductlaneEndpointOperations['threads.sendAMessage'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.sendAMessage'],
				ProductlaneEndpointOperations['threads.sendAMessage'],
			));
	});
	describe('threads.updateAnInternalComment', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.updateAnInternalComment'],
				ProductlaneEndpointOperations['threads.updateAnInternalComment'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.updateAnInternalComment'],
				ProductlaneEndpointOperations['threads.updateAnInternalComment'],
			));
	});
	describe('threads.updateThread', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.updateThread'],
				ProductlaneEndpointOperations['threads.updateThread'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.updateThread'],
				ProductlaneEndpointOperations['threads.updateThread'],
			));
	});
	describe('threads.updateThreadsInBulk', () => {
		it('sends the documented route and parses the response', async () =>
			verifyRequest(
				ProductlaneEndpointContracts['threads.updateThreadsInBulk'],
				ProductlaneEndpointOperations['threads.updateThreadsInBulk'],
			));
		it('rejects undocumented request fields before network I/O', async () =>
			rejectUndocumentedInput(
				ProductlaneEndpointContracts['threads.updateThreadsInBulk'],
				ProductlaneEndpointOperations['threads.updateThreadsInBulk'],
			));
	});
	it('percent-encodes path ids before transport', async () => {
		const definition = ProductlaneEndpointContracts['threads.getThread'];
		const input = definition.input.parse({ id: 'thread id/with?characters' });
		const response = definition.output.parse(sampleValue(definition.output));
		mockedRequest.mockResolvedValue(response);
		await ProductlaneEndpointOperations['threads.getThread'](context, input);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/threads/thread%20id%2Fwith%3Fcharacters',
			context.key,
			{ method: 'GET', query: {} },
		);
	});
	it('keeps the operation, input/output schema and endpoint registries in sync', () => {
		const keys = Object.keys(ProductlaneEndpointContracts).sort();
		expect(keys).toHaveLength(172);
		expect(Object.keys(ProductlaneEndpointOperations).sort()).toEqual(keys);
		expect(Object.keys(ProductlaneEndpointContracts).sort()).toEqual(keys);
	});
});
