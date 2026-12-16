import { createVincereOperation } from './endpoints/operations';
import type { VincereContext } from './index';

it('returns Vincere’s mixed-window throttle once', async () => {
	const ctx = {
		key: JSON.stringify({
			key: 'mock-vincere-key',
			tenant: 'vincere-rec',
			idToken: 'mock-vincere-id',
		}),
	} as VincereContext;
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				status: 'FAILED',
				httpStatus: '429',
				errors: ['You have exceeded the rate limit of API requests.'],
			},
			{ status: 429 },
		),
	);
	await expect(
		createVincereOperation('candidates.get')(ctx, { id: 18220 }),
	).rejects.toMatchObject({
		status: 429,
		message: 'Vincere 429: You have exceeded the rate limit of API requests.',
	});
	expect(mock).toHaveBeenCalledTimes(1);
});
