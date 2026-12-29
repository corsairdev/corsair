import { hidden } from './address';

test.each([
	['https://example.org', 'https://example.org'],
	['https://example.org/', 'https://example.org/'],
	['https://example.org/hook/key', 'https://example.org/(hidden)'],
	// A URL parser turns these two into the bare host.
	['https://example.org/key/..', 'https://example.org/(hidden)'],
	['https://example.org\\key\\..', 'https://example.org/(hidden)'],
	['https://example.org?token=key', 'https://example.org/(hidden)'],
	['https://example.org#key', 'https://example.org/(hidden)'],
	['https://sam:key@example.org/', 'https://example.org/'],
	['https://sam:k@y@example.org:8443/a@b', 'https://example.org:8443/(hidden)'],
	['https://example.org/\nkey', 'https://example.org/(hidden)'],
	['key', '(hidden)'],
	['', '(hidden)'],
])('shows %j as %s', (raw, shown) => {
	expect(hidden(raw)).toBe(shown);
});
