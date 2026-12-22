import type { z } from 'zod';
import {
	mailvalidEndpointInputSchemas,
	mailvalidEndpointOutputSchemas,
	mailvalidEndpointSchemas,
} from './index';

it('retains operation-specific schema types for emails.verify', () => {
	type Input = z.input<(typeof mailvalidEndpointInputSchemas)['emails.verify']>;
	const input: Input = { email: 'john@example.com' };
	const data = {
		success: true,
		credits_used: 1,
		result: {
			email: 'john@example.com',
			status: 'valid',
			is_valid: true,
			status_reason: 'mailbox_confirmed',
			confidence_score: 95,
			mx_records: [{ priority: 1, host: 'mx.example.com' }],
			smtp_response_code: 250,
			cached: false,
		},
	};
	expect(mailvalidEndpointSchemas['emails.verify'].input.parse(input)).toEqual(
		input,
	);
	expect(mailvalidEndpointInputSchemas['emails.verify'].parse(input)).toEqual(
		input,
	);
	expect(
		mailvalidEndpointSchemas['emails.verify'].output.parse(data).result.status,
	).toBe('valid');
	expect(
		mailvalidEndpointOutputSchemas['emails.verify'].parse(data).result.status,
	).toBe('valid');
});
