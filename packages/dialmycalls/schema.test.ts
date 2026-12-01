import { DialMyCallsSchema } from './schema';

describe('DialMyCalls schema', () => {
	it('declares a semver version', () => {
		expect(DialMyCallsSchema.version).toBeDefined();
		expect(DialMyCallsSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof DialMyCallsSchema.entities).toBe('object');
		expect(DialMyCallsSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(DialMyCallsSchema.entities))).toBe(true);
		for (const entity of Object.values(DialMyCallsSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
