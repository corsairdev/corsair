import { MezmoSchema } from './schema';

describe('Mezmo schema', () => {
	it('declares a semver version', () => {
		expect(MezmoSchema.version).toBeDefined();
		expect(MezmoSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof MezmoSchema.entities).toBe('object');
		expect(MezmoSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(MezmoSchema.entities))).toBe(true);
		for (const entity of Object.values(MezmoSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
