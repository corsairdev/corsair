import {
	MEZMO_OPERATION_IDS,
	MezmoOperationDefinitions,
} from './endpoints/catalog';
import {
	MezmoEndpointInputSchemas,
	MezmoEndpointOutputSchemas,
} from './endpoints/types';
import { mezmo, mezmoEndpointSchemas } from './index';
import { validInputs, validOutputs } from './test-fixtures';

describe('Mezmo endpoint contracts', () => {
	it('keeps endpoint definitions and registered schemas in sync', () => {
		const expected = [...MEZMO_OPERATION_IDS].sort();
		const endpointMeta = mezmo().endpointMeta;
		if (!endpointMeta) throw new Error('Mezmo must register endpoint metadata');
		expect(Object.keys(MezmoOperationDefinitions).sort()).toEqual(expected);
		expect(Object.keys(MezmoEndpointInputSchemas).sort()).toEqual(expected);
		expect(Object.keys(MezmoEndpointOutputSchemas).sort()).toEqual(expected);
		expect(Object.keys(mezmoEndpointSchemas).sort()).toEqual(expected);
		for (const id of MEZMO_OPERATION_IDS) {
			expect(endpointMeta[id]?.riskLevel).toBe(
				MezmoOperationDefinitions[id].riskLevel,
			);
		}
		expect(endpointMeta['exclusions.create']?.riskLevel).toBe('destructive');
		expect(endpointMeta['exclusions.update']?.riskLevel).toBe('destructive');
		expect(endpointMeta['serviceAccounts.rotateKey']?.riskLevel).toBe(
			'destructive',
		);
		expect(endpointMeta['users.create']?.riskLevel).toBe('destructive');
	});

	for (const id of MEZMO_OPERATION_IDS) {
		describe(id, () => {
			it('accepts a minimal documented input and response', () => {
				expect(MezmoEndpointInputSchemas[id].parse(validInputs[id])).toEqual(
					validInputs[id],
				);
				expect(MezmoEndpointOutputSchemas[id].parse(validOutputs[id])).toEqual(
					validOutputs[id],
				);
			});

			it('rejects undocumented input properties and malformed output', () => {
				const invalidInput = Object.assign({}, validInputs[id], {
					undocumented_field: true,
				});
				expect(() =>
					MezmoEndpointInputSchemas[id].parse(invalidInput),
				).toThrow();
				expect(() => MezmoEndpointOutputSchemas[id].parse(null)).toThrow();
			});
		});
	}
});
