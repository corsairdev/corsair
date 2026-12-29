import type { FormcarryContext } from './context';
import { formcarryEndpointsNested as endpoints } from './endpoints';

const key = process.env.FORMCARRY_API_KEY;
const live = key ? it : it.skip;
const health = key || process.env.FORMCARRY_LIVE_HEALTH === '1' ? it : it.skip;
if (!key)
	console.warn(
		'FORMCARRY_API_KEY is not set. Skipping the authenticated Formcarry tests.',
	);

const ctx = {
	key,
	$getAccountId: async () => undefined,
} as unknown as FormcarryContext;

health('checks the public API health route', async () => {
	await expect(endpoints.health.check(ctx, {})).resolves.toMatchObject({
		status: 'ok',
	});
});

live('verifies the key and lists a page of forms', async () => {
	const identity = await endpoints.auth.verify(ctx, {});
	expect(typeof identity.type).toBe('string');
	const forms = await endpoints.forms.list(ctx, { limit: 1 });
	expect(forms.data.length).toBeLessThanOrEqual(1);
});

live('creates, reads, updates and deletes an isolated test form', async () => {
	const form = await endpoints.forms.create(ctx, {
		body: { name: 'Corsair API review test' },
	});
	const failures: unknown[] = [];
	try {
		await expect(
			endpoints.forms.get(ctx, { form_id: form.id }),
		).resolves.toMatchObject({ id: form.id });
		await expect(
			endpoints.forms.update(ctx, {
				form_id: form.id,
				body: { name: 'Corsair API review test updated' },
			}),
		).resolves.toMatchObject({ name: 'Corsair API review test updated' });
		await expect(
			endpoints.submissions.list(ctx, { form_id: form.id, limit: 5 }),
		).resolves.toMatchObject({ data: [] });
	} catch (error) {
		failures.push(error);
	}
	try {
		await expect(
			endpoints.forms.delete(ctx, { form_id: form.id }),
		).resolves.toMatchObject({ deleted: true });
	} catch (error) {
		failures.push(error);
	}
	if (failures.length > 1)
		throw new AggregateError(
			failures,
			'Formcarry lifecycle and cleanup both failed',
		);
	if (failures.length) throw failures[0];
});
