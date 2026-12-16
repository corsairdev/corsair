import type { LangfuseContext } from './index';
import { createLangfuseOperation } from './index';

const publicKey = process.env.LANGFUSE_PUBLIC_KEY;
const secretKey = process.env.LANGFUSE_SECRET_KEY;
const instanceUrl = process.env.LANGFUSE_INSTANCE_URL;

if (!publicKey || !secretKey)
	process.stderr.write(
		'Skipping Langfuse live test. Set LANGFUSE_PUBLIC_KEY and LANGFUSE_SECRET_KEY.\n',
	);

(publicKey && secretKey ? describe : describe.skip)(
	'Langfuse Public API',
	() => {
		it('lists accessible projects', async () => {
			const result = await createLangfuseOperation('projects.list')(
				{
					key: `${publicKey}:${secretKey}`,
					options: { instanceUrl },
					$getAccountId: async () => 'test-account',
				} as LangfuseContext,
				{},
			);
			expect(result?.data).toBeInstanceOf(Array);
		});
	},
);
