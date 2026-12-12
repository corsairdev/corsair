import { maskStackbyOutput } from './privacy';

it('preserves opaque JSON-looking document text without rewriting large numeric values', () => {
	const text = '{ "id": 9007199254740993, "label": "Fixture" }';
	expect(maskStackbyOutput({ text }, 'fixture-key')).toEqual({ text });
});

it('still masks known credentials that appear in raw document text', () => {
	expect(maskStackbyOutput('{"note":"fixture-key"}', 'fixture-key')).toBe(
		'{"note":"[REDACTED]"}',
	);
});
