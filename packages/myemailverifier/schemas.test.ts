import type { z } from 'zod';
import {
	myemailverifierEndpointInputSchemas,
	myemailverifierEndpointOutputSchemas,
	myemailverifierEndpointSchemas,
} from './index';

it('retains operation-specific schema types for emails.verify', () => {
	type Input = z.input<
		(typeof myemailverifierEndpointInputSchemas)['emails.verify']
	>;
	const input: Input = { email: 'test+form@example.com' };
	const data = {
		Address: 'test+form@example.com',
		catch_all: 'false',
		Status: 'Valid',
		Disposable_Domain: 'false',
		Role_Based: 'true',
		Free_Domain: 'false',
		Greylisted: 'false',
		Diagnosis: 'Mailbox Exists and Active',
	};
	expect(
		myemailverifierEndpointSchemas['emails.verify'].input.parse(input),
	).toEqual(input);
	expect(
		myemailverifierEndpointInputSchemas['emails.verify'].parse(input),
	).toEqual(input);
	expect(
		myemailverifierEndpointSchemas['emails.verify'].output.parse(data)
			.Role_Based,
	).toBe('true');
	expect(
		myemailverifierEndpointOutputSchemas['emails.verify'].parse(data)
			.Role_Based,
	).toBe('true');
});
