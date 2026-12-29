import type { z } from 'zod';
import {
	leadboxerEndpointInputSchemas,
	leadboxerEndpointOutputSchemas,
	leadboxerEndpointSchemas,
} from './index';

it('retains operation-specific schema types for contacts.byEmail', () => {
	type Input = z.input<
		(typeof leadboxerEndpointInputSchemas)['contacts.byEmail']
	>;
	const input: Input = {
		email: 'jane.doe@example.com',
		firstName: 'Jane',
		lastName: 'Doe',
		companyDomain: 'example.com',
		companyName: 'Example',
	};
	const data = {
		email: 'jane.doe@example.com',
		fullName: 'Jane Doe',
		experience: [
			{ title: 'Head of Marketing', startYear: 2021, current: true },
		],
	};
	expect(
		leadboxerEndpointSchemas['contacts.byEmail'].input.parse(input),
	).toEqual(input);
	expect(
		leadboxerEndpointInputSchemas['contacts.byEmail'].parse(input),
	).toEqual(input);
	expect(
		leadboxerEndpointSchemas['contacts.byEmail'].output.parse(data).email,
	).toBe('jane.doe@example.com');
	expect(
		leadboxerEndpointOutputSchemas['contacts.byEmail'].parse(data).email,
	).toBe('jane.doe@example.com');
});
