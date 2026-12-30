import { fiberaiEndpointMeta } from './endpoints/catalog';
import {
	FiberAiManifestSchema,
	fiberaiManifest,
	fiberaiOperations,
} from './endpoints/manifest';
import {
	getFiberAiInputSchema,
	getFiberAiOutputSchema,
} from './endpoints/openapi-schema';

it('initializes the schemas of all 280 documented API operations', () => {
	expect(
		FiberAiManifestSchema.safeParse(fiberaiManifest).error?.issues ?? [],
	).toEqual([]);
	expect(fiberaiOperations).toHaveLength(280);
	for (const { id } of fiberaiOperations) {
		expect(getFiberAiInputSchema(id)).toBeDefined();
		expect(getFiberAiOutputSchema(id)).toBeDefined();
	}
});

it('gates exported data, active tracking and top-ups', () => {
	expect(fiberaiEndpointMeta['audiences.exportProspects'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['tracker.createTrackerPersonList'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['account.updateAutoTopupSettings'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['search.companySearch'].riskLevel).toBe('read');
});

it('keeps paid starts and membership changes behind their intended permission levels', () => {
	expect(fiberaiEndpointMeta['googleMaps.startSearch'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['googleMaps.checkSearch'].riskLevel).toBe('read');
	expect(fiberaiEndpointMeta['googleMaps.pollSearch'].riskLevel).toBe('read');
	expect(fiberaiEndpointMeta['audiences.buildAudience'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['jobChanges.addProfilesToList'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['jobChanges.deleteJobChangeList'].riskLevel).toBe(
		'destructive',
	);
	expect(
		fiberaiEndpointMeta['exclusions.addCompaniesToExclusionList'].riskLevel,
	).toBe('write');
	expect(fiberaiEndpointMeta['companyInfo.pollDepthChart'].riskLevel).toBe(
		'read',
	);
});

it('checks known multi-source search variants against their declared tags', () => {
	const search = getFiberAiOutputSchema('agenticSearch.multiSourceSearch');
	const output = {
		data: { type: 'prospects', results: [{ firstName: 7 }] },
		message: 'Results',
	};
	expect(search.safeParse({ output }).success).toBe(false);
	expect(
		search.safeParse({
			output: {
				...output,
				data: { type: 'prospects', results: [{ firstName: 'Jane' }] },
			},
		}).success,
	).toBe(true);
	expect(
		search.safeParse({
			output: {
				...output,
				data: { type: 'future-kind', results: [{ customField: 1 }] },
			},
		}).success,
	).toBe(true);
});

it('keeps every request default inside the caps the plugin sends (Y68)', () => {
	const checked: string[] = [];
	const outside: string[] = [];
	const visit = (node: unknown, where: string, seen: ReadonlySet<string>) => {
		if (Array.isArray(node)) {
			for (const item of node) visit(item, where, seen);
			return;
		}
		if (node === null || typeof node !== 'object') return;
		const schema = node as Record<string, unknown>;
		if (typeof schema.$ref === 'string') {
			if (seen.has(schema.$ref)) return;
			visit(
				fiberaiManifest.definitions[schema.$ref],
				where,
				new Set([...seen, schema.$ref]),
			);
			return;
		}
		if ('default' in schema) {
			const value = schema.default;
			checked.push(where);
			if (
				(typeof value === 'number' &&
					((typeof schema.maximum === 'number' && value > schema.maximum) ||
						(typeof schema.minimum === 'number' && value < schema.minimum))) ||
				(Array.isArray(schema.enum) && !schema.enum.includes(value)) ||
				(Array.isArray(value) &&
					typeof schema.maxItems === 'number' &&
					value.length > schema.maxItems)
			)
				outside.push(`${where} = ${JSON.stringify(value)}`);
		}
		for (const [name, child] of Object.entries(schema))
			if (name !== 'default')
				visit(child, name === 'properties' ? where : `${where}.${name}`, seen);
	};
	for (const operation of fiberaiManifest.operations)
		visit(operation.input, operation.id, new Set());
	expect(checked.length).toBeGreaterThan(50);
	expect(outside).toEqual([]);
});
