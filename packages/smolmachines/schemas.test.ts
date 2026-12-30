import type { z } from 'zod';
import {
	smolmachinesEndpointInputSchemas,
	smolmachinesEndpointOutputSchemas,
	smolmachinesEndpointSchemas,
} from './index';

it('retains operation-specific schema types for machines.metrics', () => {
	type Input = z.input<
		(typeof smolmachinesEndpointInputSchemas)['machines.metrics']
	>;
	const input: Input = { id: 'm_123' };
	const data = {
		machineId: 'm_123',
		at: '2026-01-01T00:00:00Z',
		state: 'running',
		vcpus: 1,
		memoryLimitMb: 1024,
	};
	expect(
		smolmachinesEndpointSchemas['machines.metrics'].input.parse(input),
	).toEqual(input);
	expect(
		smolmachinesEndpointInputSchemas['machines.metrics'].parse(input),
	).toEqual(input);
	expect(
		smolmachinesEndpointSchemas['machines.metrics'].output.parse(data).vcpus,
	).toBe(1);
	expect(
		smolmachinesEndpointOutputSchemas['machines.metrics'].parse(data).vcpus,
	).toBe(1);
});
