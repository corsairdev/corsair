import { errorEchoInput } from './endpoints/error-echo-input';
import { redactProviderText } from './error-detail';

it.each([
	['empty', ''],
	['space', ' '],
	['dash', '-'],
	['quotes', '""'],
])(
	'leaves a %s value under secret, identifier, name and ordinary fields out of the echo scrub',
	(_label, value) => {
		const scrub = redactProviderText('mock-key', {
			api_key: value,
			record_id: value,
			first_name: value,
			freeText: value,
		});
		const message = 'Invalid value: "" (empty) - add a value, then retry.';
		expect(scrub(message)).toBe(message);
	},
);

it('keeps the vendor address and hosts but still masks the rest of a sent value', () => {
	const scrub = redactProviderText(
		'mock-key',
		{
			company: 'vendor.example',
			note: 'Private Client help@vendor.example',
			email: 'bob@notvendor.example',
			website: 'vendor.example.evil.net',
			slug: 'acme-private',
		},
		'vendor.example',
	);
	expect(
		scrub(
			'Private Client help@vendor.example was refused; bob@notvendor.example and vendor.example.evil.net are unknown. See https://docs.vendor.example/errors and https://vendor.example/orgs/acme-private, or write to help@vendor.example.',
		),
	).toBe(
		'[REDACTED] help@vendor.example was refused; [REDACTED] and [REDACTED] are unknown. See https://docs.vendor.example/errors and https://vendor.example/orgs/[REDACTED], or write to help@vendor.example.',
	);
});

it('masks other addresses at the vendor domain the call did not send', () => {
	const scrub = redactProviderText('mock-key', {}, 'vendor.example');
	expect(
		scrub(
			'jane@vendor.example and xsupport@vendor.example are not support@vendor.example.',
		),
	).toBe('[REDACTED] and [REDACTED] are not support@vendor.example.');
});

it('keeps amounts and coordinates while masking an actual identifier', () => {
	const scrub = redactProviderText('mock-key', {
		resourceId: 40,
		lat: 0,
		lng: -74,
		amount: 98,
	});
	expect(
		scrub('Radius 0 to 40,000; coordinate -74; amount 98; record 40.'),
	).toBe('Radius 0 to 40,000; coordinate -74; amount 98; record [REDACTED].');
});

it('keeps the vendor service hosts but masks a caller subdomain of the vendor domain', () => {
	const scrub = redactProviderText(
		'mock-key',
		{ domain: 'customer.vendor.example', site: 'x.docs.vendor.example' },
		'vendor.example',
	);
	expect(
		scrub(
			'Unknown host customer.vendor.example or x.docs.vendor.example; see https://docs.vendor.example/hosts or api.vendor.example.',
		),
	).toBe(
		'Unknown host [REDACTED] or [REDACTED]; see https://docs.vendor.example/hosts or api.vendor.example.',
	);
});

it('masks internationalized email addresses the call did not send', () => {
	const scrub = redactProviderText('mock-key', {}, 'vendor.example');
	expect(scrub('Owner δοκιμή@παράδειγμα.ελ and jo_e@exämple.de refused.')).toBe(
		'Owner [REDACTED] and [REDACTED] refused.',
	);
});

it('masks a sent number inside a list but keeps a thousands group and a decimal part', () => {
	const scrub = redactProviderText('mock-key', { id: '1441', count: '98765' });
	expect(
		scrub('Invalid IDs: 1441,1442 (of 1441.5k); 98765,1 rows; 2,441 left.'),
	).toBe(
		'Invalid IDs: [REDACTED],1442 (of 1441.5k); [REDACTED],1 rows; 2,441 left.',
	);
});
