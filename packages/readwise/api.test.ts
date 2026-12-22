import { createReadwiseOperation } from './endpoints';
import type { ReadwiseContext } from './index';

// A Readwise access token (readwise.io/access_token).
const key = process.env.READWISE_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Readwise live test. Set READWISE_API_KEY to a Readwise access token.\n',
	);

(key ? it : it.skip)(
	'checks the token and reads one page of books and of Reader documents',
	async () => {
		const ctx = {
			key,
			options: {},
			db: {},
			$getAccountId: () => Promise.resolve('live-test'),
			// `unknown` because a test context fills only the fields endpoints read.
		} as unknown as ReadwiseContext;
		await expect(
			createReadwiseOperation('auth.check')(ctx, {}),
		).resolves.toEqual({ success: true });
		const books = await createReadwiseOperation('books.list')(ctx, {
			page_size: 1,
		});
		expect(books.count).toEqual(expect.any(Number));
		const documents = await createReadwiseOperation('documents.list')(ctx, {
			limit: 1,
		});
		expect(Array.isArray(documents.results)).toBe(true);
	},
	30_000,
);
