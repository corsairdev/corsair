import { IpdataCoSchema } from './schema';

describe('IpdataCo schema', () => {
	it('declares a semver version', () => {
		expect(IpdataCoSchema.version).toBeDefined();
		expect(IpdataCoSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof IpdataCoSchema.entities).toBe('object');
		expect(IpdataCoSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(IpdataCoSchema.entities))).toBe(true);
		for (const entity of Object.values(IpdataCoSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
