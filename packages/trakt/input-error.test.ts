import { z } from 'zod';
import { traktEndpoints } from './endpoints';
import { inputError } from './endpoints/input-error';

// unknown: every operation has its own input, output and context type, and these
// calls break the input type on purpose.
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

describe('inputError', () => {
	const text = z.strictObject({ kind: z.literal('text'), body: z.string() });
	const image = z.strictObject({
		kind: z.literal('image'),
		url: z.string(),
		'size.width': z.number().optional(),
	});
	const input = z
		.strictObject({
			people: z.record(z.string(), z.number()).optional(),
			blocks: z.array(z.union([text, image])).optional(),
			when: z.union([z.literal('now'), z.iso.date()]).optional(),
			range: z
				.strictObject({ from: z.number(), to: z.number() })
				.refine((v) => v.from < v.to)
				.optional(),
			a: z.string().optional(),
			b: z.string().optional(),
		})
		.refine((v) => !(v.a && v.b))
		.refine((v) => v.a !== 'x', 'Send b.');

	it.each([
		// A key someone chose is hidden, whatever it looks like.
		[
			{ people: { bob_smith: 'secret' } },
			'Wrong or missing: people.*. people.*: Invalid input: expected number, received string.',
		],
		[{ 'bob@example.com': 1, 2125550100: 1 }, 'It does not take *, *.'],
		[{ made_up: 1 }, 'It does not take made_up.'],
		// The fault is named inside the kind of record that was meant.
		[
			{ blocks: [{ kind: 'image', ur: 'x', 'size.width': 'wide' }] },
			'blocks.0 does not take ur. Wrong or missing: blocks.0.url, blocks.0.size.width. blocks.0.url: Invalid input: expected string, received undefined; blocks.0.size.width: Invalid input: expected number, received string.',
		],
		[
			{ when: true },
			'Wrong or missing: when. when: Invalid input: expected "now" or Invalid input: expected string, received boolean.',
		],
		[
			{ range: { from: 2, to: 1 } },
			'Wrong or missing: range. range: These parameters do not go together.',
		],
		[{ a: 'x', b: 'y' }, 'These parameters do not go together; Send b.'],
	])('%j', (value, message) => {
		const { error } = input.safeParse(value);
		expect(error && inputError('Demo', input, error).message).toBe(
			`Invalid Demo request. ${message}`,
		);
	});
});
