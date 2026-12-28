import { jiraservicemanagementEndpoints } from './endpoints';

// unknown: every operation has its own input, output and context type, and these
// calls break the input type on purpose.
type Call = (ctx: unknown, args: unknown) => Promise<unknown>;
const calls = (tree: object): Call[] =>
	Object.values(tree).flatMap((v) => (typeof v === 'function' ? v : calls(v)));

it('names the wrong field in every operation, never the value, and sends nothing', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error());
	const all = calls(jiraservicemanagementEndpoints);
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
