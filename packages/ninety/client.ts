import { z } from 'zod';
import { routes } from './endpoints/routes';
import { NinetyAPIError, notSent, run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

const WORDS: Partial<Record<number, string>> = {
	401: 'the token was not accepted. It may have run out',
	403: 'your role, team or plan in Ninety does not allow this',
	409: 'it is there already',
	502: 'Ninety could not finish it',
};

function request(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	return run(
		id,
		routes[id],
		{
			base: 'https://api.public.ninety.io',
			headers: { Authorization: `Bearer ${key}` },
			secrets: [key],
		},
		args,
		// Ninety explains a fault in a sentence, which can hold data, so only the status is used.
		(status) => ({ text: WORDS[status] }),
	);
}

/** null when nobody entered a score for the period yet. */
const current = z.looseObject({
	periodStartDate: z.string().min(1),
	value: z.union([z.number(), z.string(), z.null()]),
});

/** Sends one operation with a personal access token. */
export async function send(resolved: string, id: Id, args: Loose) {
	if (id === 'scores.create') {
		// Ninety overwrites a score that is there, without a word.
		const date = String(args.periodStartDate).slice(0, 10);
		const found = current.safeParse(
			await request(resolved, 'scores.get', { kpiId: args.kpiId, date }),
		);
		if (!found.success)
			throw new NinetyAPIError(
				`Ninety ${id}: the score there is now could not be read. Nothing was changed.`,
			);
		if (found.data.value !== null)
			throw notSent(
				id,
				'This period has a score already. Nothing was changed. Use scores.update to replace it.',
			);
		// The period that was looked at, not the day, which Ninety can take for the period beside it.
		return request(resolved, id, {
			...args,
			periodStartDate: found.data.periodStartDate,
		});
	}
	return request(resolved, id, args);
}
