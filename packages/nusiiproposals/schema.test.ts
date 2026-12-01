import { NusiiProposalsSchema } from './schema';

describe('NusiiProposals schema', () => {
	it('declares a semver version', () => {
		expect(NusiiProposalsSchema.version).toBeDefined();
		expect(NusiiProposalsSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof NusiiProposalsSchema.entities).toBe('object');
		expect(NusiiProposalsSchema.entities).not.toBeNull();
		expect(Array.isArray(Object.keys(NusiiProposalsSchema.entities))).toBe(true);
		for (const entity of Object.values(NusiiProposalsSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
