import {
	maskCsvPrivateLinks,
	maskOpnFormOutput,
	maskPrivateLinks,
	scrubOpnFormError,
} from './privacy';

it('masks numeric and punctuation-only credentials in returned diagnostics', () => {
	expect(
		scrubOpnFormError(
			{ message: 'PIN 7942 and passcode !!! rejected', details: [7942, 521] },
			[],
			[{ PIN: 7942, passcode: '!!!', total: 521 }],
		),
	).toEqual({
		message: 'PIN [REDACTED] and passcode [REDACTED] rejected',
		details: ['[REDACTED]', 521],
	});
});

it('masks digit-only API credentials in string and numeric fields', () => {
	expect(
		scrubOpnFormError(
			{ message: 'rejected 4182', reference: 4182, amount: 41821 },
			['4182'],
			[],
		),
	).toEqual({
		message: 'rejected [REDACTED]',
		reference: '[REDACTED]',
		amount: 41821,
	});
});

it('scans a long run of URL-like text once and still removes signed URLs', () => {
	const publicText = 'https://a/'.repeat(16000);
	expect(
		maskPrivateLinks(
			publicText + ' https://example.test/file?x=1&amp;signature=private',
		),
	).toBe(publicText + ' [REDACTED]');
});

it('preserves opaque JSON-looking document text without rewriting large numeric values', () => {
	const text = '{ "id": 9007199254740993, "label": "Fixture" }';
	expect(maskOpnFormOutput({ text }, 'fixture-key')).toEqual({ text });
});

it('still masks known credentials that appear in raw document text', () => {
	expect(maskOpnFormOutput('{"note":"fixture-key"}', 'fixture-key')).toBe(
		'{"note":"[REDACTED]"}',
	);
});

it('masks signed URLs nested inside a public URL parameter', () => {
	const link =
		'https://public.example/?next=https://files.example/file?signature=private';
	expect(maskPrivateLinks(`attachment=${link}`)).toBe('attachment=[REDACTED]');
});

it('masks JSON-escaped signed URLs without rewriting the surrounding text', () => {
	const text = String.raw`{ "url": "https:\/\/files.example\/report?signature=private", "id": 9007199254740993 }`;
	expect(maskOpnFormOutput({ text }, 'fixture-key')).toEqual({
		text: '{ "url": "[REDACTED]", "id": 9007199254740993 }',
	});
});

it('handles a large quoted CSV field within the export byte limit', () => {
	const quoted = `"${'a'.repeat(10_000_000)}, ""second line""\r\ncontinued"`;
	const url = 'https://files.example/report?signature=secret';
	expect(maskCsvPrivateLinks(`${quoted},${url},approved\r\n`)).toBe(
		`${quoted},[REDACTED],approved\r\n`,
	);
});
