import { amazonsellingpartnerEndpointMeta } from './endpoints/catalog';
import {
	AmazonSellingPartnerManifestSchema,
	amazonsellingpartnerDefinitions,
	amazonsellingpartnerManifest,
	amazonsellingpartnerOperations,
} from './endpoints/manifest';
import {
	getAmazonSellingPartnerInputSchema,
	getAmazonSellingPartnerOutputSchema,
} from './endpoints/openapi-schema';
import { AMAZONSELLINGPARTNER_OPERATION_IDS } from './endpoints/operation-types';

const ids = amazonsellingpartnerOperations.map((operation) => operation.id);
const OPERATION_COUNT = 351;

describe('amazonsellingpartner-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			AmazonSellingPartnerManifestSchema.safeParse(amazonsellingpartnerManifest)
				.error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...AMAZONSELLINGPARTNER_OPERATION_IDS].sort()).toEqual(
			[...ids].sort(),
		);
		const routes = new Set(
			amazonsellingpartnerOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!(inner in amazonsellingpartnerDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(amazonsellingpartnerManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of amazonsellingpartnerOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !required.has(name)) {
					loose.push(`${operation.id}.${name}`);
				}
			}
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const wire = match[1];
				const declared = Object.entries(properties).some(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-name'] ?? name) === wire,
				);
				if (!declared) loose.push(`${operation.id}: {${wire}} undeclared`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getAmazonSellingPartnerInputSchema(id);
				getAmazonSellingPartnerOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters', () => {
		const withPath = amazonsellingpartnerOperations.filter((o) =>
			/\{[\w.-]+\}/.test(o.path),
		);
		expect(withPath.length).toBeGreaterThan(0);
		const loose = withPath
			.filter(
				(o) => getAmazonSellingPartnerInputSchema(o.id).safeParse({}).success,
			)
			.map((o) => o.id);
		expect(loose).toEqual([]);
	});

	it('refuses unknown keys on every route (Y36)', () => {
		const open = amazonsellingpartnerOperations
			.filter(
				(o) =>
					!getAmazonSellingPartnerInputSchema(o.id)
						.safeParse({ __not_a_field__: 1 })
						.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
			)
			.map((o) => o.id);
		expect(open).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const objects = amazonsellingpartnerOperations.filter((o) => {
			const output = o.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (amazonsellingpartnerDefinitions[output.$ref] ?? {})
					: output;
			return (
				o.response === 'json' &&
				resolved.type === 'object' &&
				resolved.properties !== undefined
			);
		});
		expect(objects.length).toBeGreaterThan(0);
		const failed = objects
			.filter((o) => {
				const parsed = getAmazonSellingPartnerOutputSchema(o.id).safeParse({
					__added_later__: { nested: true },
				});
				return (
					!parsed.success ||
					JSON.stringify(parsed.data).indexOf('__added_later__') === -1
				);
			})
			.map((o) => o.id);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = amazonsellingpartnerOperations.filter(
			(o) => o.method === 'DELETE',
		);
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					amazonsellingpartnerEndpointMeta[
						o.id as keyof typeof amazonsellingpartnerEndpointMeta
					].riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = amazonsellingpartnerOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					amazonsellingpartnerEndpointMeta[
						o.id as keyof typeof amazonsellingpartnerEndpointMeta
					].riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'aplusContent.validateContentDocumentAsinRelations',
			'awd.checkInboundEligibility',
			'easyShip.listHandoverSlots',
			'fulfillmentOutbound.deliveryOffers',
			'fulfillmentOutbound.getFulfillmentPreview',
			'fulfillmentOutbound.getOffers',
			'fulfillmentOutbound.getOrderPreview',
			'merchantFulfillment.getAdditionalSellerInputs',
			'merchantFulfillment.getEligibleShipmentServices',
			'productFees.getMyFeesEstimateForASIN',
			'productFees.getMyFeesEstimateForSKU',
			'productFees.getMyFeesEstimates',
			'productPricing.getCompetitiveSummary',
			'productPricing.getFeaturedOfferExpectedPriceBatch',
			'productPricing.getItemOffersBatch',
			'productPricing.getListingOffersBatch',
			'replenishment.getSellingPartnerMetrics',
			'replenishment.listOfferMetrics',
			'replenishment.listOffers',
			'services.getFixedSlotCapacity',
			'services.getRangeSlotCapacity',
			'shipping.getCarrierAccounts',
			'shipping.getCollectionFormHistory',
			'shipping.getRates',
			'shipping.getUnmanifestedShipments',
			'shippingV1.getRates',
			'shippingV1.retrieveShippingLabel',
			'support.listCases',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					amazonsellingpartnerEndpointMeta[
						id as keyof typeof amazonsellingpartnerEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
