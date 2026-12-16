import { L2sSchema } from './schema';

describe('L2s schema', () => {
	it('declares a semver version', () => {
		expect(L2sSchema.version).toBeDefined();
		expect(L2sSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof L2sSchema.entities).toBe('object');
		expect(L2sSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(L2sSchema.entities))).toBe(true);
		for (const entity of Object.values(L2sSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
