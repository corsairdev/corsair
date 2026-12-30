import type { z } from 'zod';
import {
	bulkemailcheckerEndpointInputSchemas,
	bulkemailcheckerEndpointOutputSchemas,
	bulkemailcheckerEndpointSchemas,
} from './index';

it('retains operation-specific schema types for emails.verify', () => {
	type Input = z.input<
		(typeof bulkemailcheckerEndpointInputSchemas)['emails.verify']
	>;
	const input: Input = {
		email: 'test+signup@example.com',
		label: 'Signup & checkout',
	};
	const data = {
		status: 'passed',
		event: 'mailbox_exists',
		details: 'The address provided passed all tests.',
		email: 'test+signup@example.com',
		emailSuggested: '',
		isDisposable: false,
		execution: '0.03',
		creditsRemaining: 99,
		hourlyQuotaRemaining: 2498,
		mxEnrichment: {
			mxIp: '192.0.2.1',
			mxCity: '',
			mxHostname: 'mx.example.com',
			mxAsn: 15169,
		},
	};
	expect(
		bulkemailcheckerEndpointSchemas['emails.verify'].input.parse(input),
	).toEqual(input);
	expect(
		bulkemailcheckerEndpointInputSchemas['emails.verify'].parse(input),
	).toEqual(input);
	expect(
		bulkemailcheckerEndpointSchemas['emails.verify'].output.parse(data).status,
	).toBe('passed');
	expect(
		bulkemailcheckerEndpointOutputSchemas['emails.verify'].parse(data).status,
	).toBe('passed');
});
