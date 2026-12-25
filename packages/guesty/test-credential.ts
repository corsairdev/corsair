import { createHash } from 'node:crypto';

/** What the key builder hands over, with a token that is still good. */
export const credential = (clientSecret = 'secret') =>
	JSON.stringify({
		clientId: 'client',
		clientSecret,
		saved: JSON.stringify({
			app: createHash('sha256')
				.update(JSON.stringify(['client', clientSecret]))
				.digest('hex'),
			token: 'mock-access',
			since: Date.now(),
			until: Date.now() + 86_400_000,
		}),
	});
