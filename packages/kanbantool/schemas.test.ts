import type { z } from 'zod';
import {
	kanbantoolEndpointInputSchemas,
	kanbantoolEndpointOutputSchemas,
	kanbantoolEndpointSchemas,
} from './index';

it('retains operation-specific schema types for boards.getDetails', () => {
	type Input = z.input<
		(typeof kanbantoolEndpointInputSchemas)['boards.getDetails']
	>;
	const input: Input = { boardId: 2 };
	const data = {
		id: 2,
		name: 'Operations',
		tasks: [{ id: 7, board_id: 2, name: 'Check inventory' }],
	};
	expect(
		kanbantoolEndpointSchemas['boards.getDetails'].input.parse(input),
	).toEqual(input);
	expect(
		kanbantoolEndpointInputSchemas['boards.getDetails'].parse(input),
	).toEqual(input);
	expect(
		kanbantoolEndpointSchemas['boards.getDetails'].output.parse(data).tasks?.[0]
			?.name,
	).toBe('Check inventory');
	expect(
		kanbantoolEndpointOutputSchemas['boards.getDetails'].parse(data).tasks?.[0]
			?.name,
	).toBe('Check inventory');
});
