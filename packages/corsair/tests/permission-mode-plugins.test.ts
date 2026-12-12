import { activeMode, hasAccountModes, runWithMode } from '../core/permissions';

const slack = { id: 'a1', ref: 'a1' };

describe('permission mode per plugin', () => {
	const link = {
		mode: 'cautious' as const,
		plugins: { slack: 'readonly' as const },
	};

	it("stands in for the link mode on that plugin's calls", () => {
		expect(runWithMode(link, () => activeMode('slack', slack))).toBe(
			'readonly',
		);
		expect(runWithMode(link, () => activeMode('slack'))).toBe('readonly');
	});

	it('leaves every other plugin on the link mode', () => {
		expect(runWithMode(link, () => activeMode('github', slack))).toBe(
			'cautious',
		);
		expect(runWithMode(link, () => activeMode('github'))).toBe('cautious');
	});

	it('may be looser than the link mode', () => {
		const loose = {
			mode: 'readonly' as const,
			plugins: { slack: 'open' as const },
		};
		expect(runWithMode(loose, () => activeMode('slack', slack))).toBe('open');
		expect(runWithMode(loose, () => activeMode('github'))).toBe('readonly');
	});

	it("gives way to an account's own mode", () => {
		const scope = {
			mode: 'cautious' as const,
			plugins: { slack: 'readonly' as const },
			accounts: { slack: { a1: 'open' as const } },
		};
		expect(runWithMode(scope, () => activeMode('slack', slack))).toBe('open');
		expect(
			runWithMode(scope, () => activeMode('slack', { id: 'a2', ref: 'a2' })),
		).toBe('readonly');
	});

	it('takes the strictest of the plugin mode and its account modes without the account', () => {
		const scope = {
			mode: 'open' as const,
			plugins: { slack: 'strict' as const },
			accounts: { slack: { a1: 'readonly' as const } },
		};
		expect(runWithMode(scope, () => activeMode('slack'))).toBe('readonly');
		const loose = {
			mode: 'readonly' as const,
			plugins: { slack: 'open' as const },
			accounts: { slack: { a1: 'cautious' as const } },
		};
		expect(runWithMode(loose, () => activeMode('slack'))).toBe('cautious');
	});

	it('takes the strictest of every mode when no plugin is given', () => {
		const scope = {
			mode: 'open' as const,
			plugins: { slack: 'strict' as const, github: 'cautious' as const },
		};
		expect(runWithMode(scope, () => activeMode())).toBe('strict');
	});

	it('never widens inside an outer scope', () => {
		const seen = runWithMode('readonly', () =>
			runWithMode({ plugins: { slack: 'open' } }, () =>
				activeMode('slack', slack),
			),
		);
		expect(seen).toBe('readonly');
	});

	it('is not an account mode', () => {
		expect(runWithMode(link, () => hasAccountModes('slack'))).toBe(false);
	});

	it('reads only modes the scope itself sets', () => {
		const scope = { mode: 'cautious' as const, plugins: {}, accounts: {} };
		expect(runWithMode(scope, () => activeMode('constructor', slack))).toBe(
			'cautious',
		);
		expect(runWithMode(scope, () => activeMode('toString'))).toBe('cautious');
	});
});
