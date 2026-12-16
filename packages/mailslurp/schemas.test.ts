import type { z } from 'zod';
import {
	mailslurpEndpointInputSchemas,
	mailslurpEndpointOutputSchemas,
	mailslurpEndpointSchemas,
} from './index';

it('retains operation-specific schema types for inboxes.count', () => {
	type Input = z.input<(typeof mailslurpEndpointInputSchemas)['inboxes.count']>;
	const input: Input = {};
	const data = { totalElements: 1 };
	expect(mailslurpEndpointSchemas['inboxes.count'].input.parse(input)).toEqual(
		input,
	);
	expect(mailslurpEndpointInputSchemas['inboxes.count'].parse(input)).toEqual(
		input,
	);
	expect(
		mailslurpEndpointSchemas['inboxes.count'].output.parse(data).totalElements,
	).toBe(1);
	expect(
		mailslurpEndpointOutputSchemas['inboxes.count'].parse(data).totalElements,
	).toBe(1);
});
