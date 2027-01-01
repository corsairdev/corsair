import { garminEndpointSchemas } from './endpoints/catalog';
import { garminOperations } from './endpoints/manifest';
import { getGarminInputSchema } from './endpoints/openapi-schema';
import type { GarminKeyBuilderContext, GarminPluginOptions } from './index';
import { garmin } from './index';

// The Personal API operations from the manifest plus the summaries operations.
const SUMMARIES_IDS = ['summaries.list', 'summaries.status'] as const;
const inputSchema = (id: string) =>
	id === 'summaries.list' || id === 'summaries.status'
		? garminEndpointSchemas[id].input
		: getGarminInputSchema(id);

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	domain: string;
	category: string;
	connect: { sign_in_runs: string[] };
	// `unknown` because example args are free-form YAML values.
	examples: Record<string, { path: string; args: Record<string, unknown> }>;
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

describe('plugin-docs.yaml', () => {
	it('names the vendor domain and category for the catalog', () => {
		expect(docs.domain).toBe('garmin.com');
		expect(docs.category).toBe('health');
	});

	it('says which operations a sign-in runs, as the plugin itself decides', async () => {
		const runs = docs.connect.sign_in_runs.map((entry) =>
			entry.replace(/\*$/, ''),
		);
		for (const id of Object.keys(docs.apiExamples)) {
			// Refused before any credential is read, so no keys are needed to tell.
			const refusal = async (authType: 'managed' | 'api_key') => {
				const options: GarminPluginOptions = { authType };
				const ctx = {
					authType,
					options,
					meteredOperationId: id,
				} as unknown as GarminKeyBuilderContext;
				try {
					await garmin(options).keyBuilder?.(ctx, 'endpoint');
					return '';
				} catch (error) {
					return error instanceof Error ? error.message : String(error);
				}
			};
			const signIn = runs.some((group) => id.startsWith(group));
			expect([id, /Personal API key/.test(await refusal('managed'))]).toEqual([
				id,
				!signIn,
			]);
			expect([
				id,
				/works only for accounts that signed in/.test(await refusal('api_key')),
			]).toEqual([id, signIn]);
		}
	});

	it('has one example per operation and nothing else', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			[...garminOperations.map((o) => o.id), ...SUMMARIES_IDS].sort(),
		);
	});

	it('gives examples every input schema accepts', () => {
		const failed: string[] = [];
		for (const [id, example] of Object.entries(docs.apiExamples)) {
			const parsed = inputSchema(id).safeParse(example.args);
			if (!parsed.success) failed.push(`${id}: ${parsed.error.message}`);
		}
		for (const example of Object.values(docs.examples)) {
			if (!inputSchema(example.path).safeParse(example.args).success) {
				failed.push(example.path);
			}
		}
		expect(failed).toEqual([]);
	});
});
