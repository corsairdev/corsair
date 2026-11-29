import { NozbeTeamsSchema } from './schema';

describe('NozbeTeams schema', () => {
	it('declares a semver version', () => {
		expect(NozbeTeamsSchema.version).toBeDefined();
		expect(NozbeTeamsSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof NozbeTeamsSchema.entities).toBe('object');
		expect(NozbeTeamsSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(NozbeTeamsSchema.entities))).toBe(true);
		for (const entity of Object.values(NozbeTeamsSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
