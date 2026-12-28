import { z } from 'zod';
import { traktEndpoints } from './endpoints';
import { inputError } from './endpoints/input-error';

type Call = (ctx: unknown, args: unknown) => Promise<unknown>;
const calls = (tree: object): Call[] =>
	Object.values(tree).flatMap((v) => (typeof v === 'function' ? v : calls(v)));

it('names the wrong field in every operation, never the value, and sends nothing', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error());
	const all = calls(traktEndpoints);
	expect(all.length).toBeGreaterThan(0);
	for (const call of all) {
		const error: Error = await call({ key: 'k' }, { made_up: 'a value' }).then(
			() => new Error('It was sent'),
			(e) => e,
		);
		expect(error.message).toMatch(/^Invalid .+ request\. .*made_up/);
		expect(error.message).not.toContain('a value');
	}
	expect(wire).not.toHaveBeenCalled();
});

it('lists the missing fields first, then what each one takes', async () => {
	await expect(
		// @ts-expect-error The fields under test are left out.
		traktEndpoints.users.watchlist({ key: 'k' }, { id: 'me' }),
	).rejects.toThrow(
		/^Invalid Trakt request\. Wrong or missing: type, sort_by, sort_how\. type: .*"movies".*; sort_by: .*"rank".*; sort_how: .*"asc"\|"desc"\.$/,
	);
});

it('hides a key that is not a field name and words a rule across fields', () => {
	const input = z
		.strictObject({
			people: z.record(z.string(), z.number()).optional(),
			a: z.string().optional(),
			b: z.string().optional(),
		})
		.refine((v) => !(v.a && v.b))
		.refine((v) => v.a !== 'x', 'Send b.');
	const message = (value: unknown) =>
		inputError('Demo', input.safeParse(value).error!).message;

	expect(message({ people: { 'bob@example.com': 'secret' } })).toBe(
		'Invalid Demo request. Wrong or missing: people.*. people.*: Invalid input: expected number, received string.',
	);
	expect(message({ 'bob@example.com': 1 })).toBe(
		'Invalid Demo request. It does not take *.',
	);
	expect(message({ a: 'x', b: 'y' })).toBe(
		'Invalid Demo request. These parameters do not go together; Send b.',
	);
});
