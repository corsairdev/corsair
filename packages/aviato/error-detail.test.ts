import { errorEchoInput } from './endpoints/error-echo-input';
import { redactProviderText } from './error-detail';

it('leaves an empty value under secret and ordinary fields out of the echo scrub', () => {
	const scrub = redactProviderText('mock-key', { api_key: '', freeText: '' });
	expect(scrub('Invalid value: add a value, then retry.')).toBe(
		'Invalid value: add a value, then retry.',
	);
});

it('preserves the support address before masking a caller-supplied domain', () => {
	const scrub = redactProviderText(
		'mock-key',
		{ company: 'vendor.example' },
		'vendor.example',
	);
	expect(scrub('Check vendor.example. Contact help@vendor.example.')).toBe(
		'Check [REDACTED]. Contact help@vendor.example.',
	);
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

it('applies schema and model exceptions in path and multipart fields', () => {
	const values = errorEchoInput(
		{
			format: 'png',
			model: 'vendor-model',
			schema: {
				enum: ['allowed'],
				const: 'fixed',
				description: 'Private label',
			},
		},
		{
			properties: {
				format: { enum: ['png', 'pdf'], 'x-corsair-in': 'path' },
				model: { 'x-corsair-in': 'body' },
			},
		},
	);
	const scrub = redactProviderText('mock-key', values);
	expect(
		scrub(
			'Unsupported format png with model vendor-model. Schema options allowed and fixed. Private label is invalid.',
		),
	).toBe(
		'Unsupported format png with model vendor-model. Schema options allowed and fixed. [REDACTED] is invalid.',
	);
});
