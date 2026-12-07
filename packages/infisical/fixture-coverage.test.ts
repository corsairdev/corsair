const { assertFixtureCoverage } = require('./scripts/fixture-coverage.cjs');

const endpoints = {
	environments: { restore: () => {} },
	syncs: { create: () => {}, delete: () => {} },
};
const fixtures = [
	{ name: 'environments.restore', input: {} },
	...['create', 'delete'].flatMap((method) =>
		['github', 'vercel'].map((destination) => ({
			name: 'syncs.' + method,
			input: { destination },
		})),
	),
];
const fields = () => ({ destination: { enum: ['github', 'vercel'] } });

it('accepts fixtures for every registered method and provider', () => {
	expect(() =>
		assertFixtureCoverage(endpoints, fixtures, fields),
	).not.toThrow();
});

it('rejects a missing method even if another fixture is duplicated', () => {
	const incomplete = [...fixtures.slice(1), fixtures[1]];
	expect(() => assertFixtureCoverage(endpoints, incomplete, fields)).toThrow(
		'environments.restore',
	);
});

it('rejects a missing provider on an individual method, even with complete create fixtures', () => {
	expect(() =>
		assertFixtureCoverage(endpoints, fixtures.slice(0, -1), fields),
	).toThrow('syncs.delete');
});
