const assert = require('node:assert/strict');

// Expected methods and provider choices come from the built SDK. The fixture
// producer reads the vendor spec independently, so missing routes are observable.
function assertFixtureCoverage(endpoints, fixtures, inputFieldsFor) {
	assert.ok(fixtures.length, 'No Infisical routes found');
	const byName = Map.groupBy(fixtures, (fixture) => fixture.name);
	const expected = new Set();
	for (const [group, methods] of Object.entries(endpoints)) {
		for (const method of Object.keys(methods)) {
			const name = group + '.' + method;
			expected.add(name);
			const cases = byName.get(name);
			assert.ok(cases, 'Missing fixture for ' + name);

			const selector = { rotations: 'rotationType', syncs: 'destination' }[
				group
			];
			if (!selector) continue;
			const fields = inputFieldsFor(name);
			assert.ok(fields, 'Missing SDK input schema for ' + name);
			const choices = fields[selector]?.enum ?? [undefined];
			const covered = new Set(cases.map(({ input }) => input[selector]));
			assert.deepEqual(
				covered,
				new Set(choices),
				name + ' provider fixture coverage',
			);
		}
	}
	assert.deepEqual(
		new Set(byName.keys()),
		expected,
		'SDK method fixture coverage',
	);
}

exports.assertFixtureCoverage = assertFixtureCoverage;
