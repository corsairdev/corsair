import { extractMicrosoftGraphValidationToken } from '../core/webhooks/tenant-match-utils';

describe('extractMicrosoftGraphValidationToken', () => {
	it('decodes a valid percent-encoded validationtoken header', () => {
		expect(
			extractMicrosoftGraphValidationToken({
				headers: { validationtoken: 'abc%20123' },
			}),
		).toBe('abc 123');
	});

	it('returns null instead of throwing URIError for a malformed validationtoken header', () => {
		expect(
			extractMicrosoftGraphValidationToken({
				headers: { validationtoken: '%' },
			}),
		).toBeNull();
	});

	it('falls back to other validation sources when validationtoken header is malformed', () => {
		expect(
			extractMicrosoftGraphValidationToken({
				headers: { validationtoken: '%' },
				query: { validationToken: 'fallback-token' },
			}),
		).toBe('fallback-token');
	});
});
