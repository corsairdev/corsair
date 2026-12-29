import { ZeroBounceSchema } from './schema';

describe('ZeroBounce schema', () => {
	it('declares a semver version', () => {
		expect(ZeroBounceSchema.version).toBeDefined();
		expect(ZeroBounceSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof ZeroBounceSchema.entities).toBe('object');
		expect(ZeroBounceSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(ZeroBounceSchema.entities))).toBe(true);
		for (const entity of Object.values(ZeroBounceSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
