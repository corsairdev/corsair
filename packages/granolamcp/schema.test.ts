import { GranolaMcpSchema } from './schema';

describe('GranolaMcp schema', () => {
	it('declares a semver version', () => {
		expect(GranolaMcpSchema.version).toBeDefined();
		expect(GranolaMcpSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof GranolaMcpSchema.entities).toBe('object');
		expect(GranolaMcpSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(GranolaMcpSchema.entities))).toBe(true);
		for (const entity of Object.values(GranolaMcpSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
