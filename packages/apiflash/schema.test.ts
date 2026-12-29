import { ApiFlashSchema } from './schema';

describe('ApiFlash schema', () => {
	it('declares a semver version', () => {
		expect(ApiFlashSchema.version).toBeDefined();
		expect(ApiFlashSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});
});

// Per .github/PLUGIN_PR_RULES.md (R2), every implemented endpoint
// needs a corresponding test.
