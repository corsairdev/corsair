import { maskStackbyOutput, scrubStackbyError } from './privacy';

it('preserves opaque JSON-looking document text without rewriting large numeric values', () => {
	const text = '{ "id": 9007199254740993, "label": "Fixture" }';
	expect(maskStackbyOutput({ text }, 'fixture-key')).toEqual({ text });
});

it('still masks known credentials that appear in raw document text', () => {
	expect(maskStackbyOutput('{"note":"fixture-key"}', 'fixture-key')).toBe(
		'{"note":"[REDACTED]"}',
	);
});

it('masks a private URL with literal commas in its path', () => {
	const url = 'https://files.example.test/a,b?token=opaque-secret-42';
	expect(maskStackbyOutput(url, 'fixture-key')).toBe('[REDACTED]');
	expect(
		scrubStackbyError({ message: `File ${url} unavailable` }, [], []),
	).toEqual({
		message: 'File [REDACTED] unavailable',
	});
});
