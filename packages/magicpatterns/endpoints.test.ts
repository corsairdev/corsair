import { logEventFromContext } from 'corsair/core';
import * as client from './client';
import { magicpatternsEndpointsNested } from './endpoints/catalog';
import { magicpatternsOperations } from './endpoints/manifest';
import type { MagicpatternsContext } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

jest.mock('./client', () => {
	const actual = jest.requireActual('./client');
	return { ...actual, callMagicpatternsTool: jest.fn() };
});

const mockedCall = jest.mocked(client.callMagicpatternsTool);
const mockedLogEvent = jest.mocked(logEventFromContext);

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const ctx: MagicpatternsContext = {
	endpoints: {},
	$getAccountId: () => Promise.resolve('test-account'),
	key: 'mp_test',
	options: {},
	keys: {
		get_dek: () => Promise.resolve('test-dek'),
		issue_new_dek: () => Promise.resolve('test-dek'),
		get_api_key: () => Promise.resolve('mp_test'),
		set_api_key: () => Promise.resolve(),
		get_webhook_signature: () => Promise.resolve(null),
		set_webhook_signature: () => Promise.resolve(),
	},
	db: {},
};

// `unknown` is necessary because the table drives all 47 operations, each with its own input and output type, through one signature.
type AnyEndpoint = (
	context: MagicpatternsContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	const [group, action] = id.split('.') as [string, string];
	const endpoint =
		// `unknown` is necessary because the nested endpoint tree is indexed by strings from the manifest, which its literal type cannot express.
		(
			magicpatternsEndpointsNested as unknown as Record<
				string,
				Record<string, AnyEndpoint>
			>
		)[group]?.[action];
	if (!endpoint) throw new Error(`no endpoint ${id}`);
	return endpoint;
}

// What the mocked client returns: a text result for text tools, and for
// structured tools an object holding every required field of the tool's
// output schema (built from the schema) plus a field the schema doesn't list.
// `unknown` is necessary because results are JSON values of any shape.
function sampleResult(id: string): Record<string, unknown> {
	const operation = magicpatternsOperations.find((entry) => entry.id === id);
	if (operation?.result === 'text') {
		return { text: 'ok', images: [] };
	}
	const output = operation?.output as {
		required?: string[];
		properties?: Record<string, { type?: string | string[] }>;
	};
	const sample: Record<string, unknown> = { zzUnknownField: 'kept' };
	for (const name of output.required ?? []) {
		const declared = output.properties?.[name]?.type;
		const type = Array.isArray(declared) ? declared[0] : declared;
		sample[name] =
			type === 'array'
				? []
				: type === 'boolean'
					? false
					: type === 'number' || type === 'integer'
						? 1
						: type === 'object'
							? {}
							: 'x';
	}
	return sample;
}

beforeEach(() => {
	mockedCall.mockReset();
	mockedLogEvent.mockReset();
});

describe('every operation', () => {
	it.each(
		magicpatternsOperations.map((operation) => [
			operation.id,
			operation.tool,
			operation.result,
		]),
	)(
		'%s calls the %s tool with its validated example and parses the %s result',
		async (id, tool, kind) => {
			const args = docs.apiExamples[id]?.args;
			const sample = sampleResult(id);
			mockedCall.mockResolvedValue(sample);

			const result = await endpointFor(id)(ctx, args);

			expect(mockedCall).toHaveBeenCalledTimes(1);
			expect(mockedCall).toHaveBeenCalledWith(
				tool,
				args,
				'mp_test',
				kind === 'structured',
			);
			expect(result).toMatchObject(sample);
			expect(mockedLogEvent).toHaveBeenCalledWith(
				ctx,
				'magicpatterns.operation',
				{ operationId: id },
				'completed',
			);
		},
	);
});

describe('validation', () => {
	it('rejects input missing a required field before calling Magic Patterns', async () => {
		await expect(
			endpointFor('files.read')(ctx, { path: 'index.tsx' }),
		).rejects.toThrow();
		expect(mockedCall).not.toHaveBeenCalled();
	});

	it('rejects a value outside an enum', async () => {
		await expect(
			endpointFor('designs.preview')(ctx, {
				osId: 'o',
				osFile: 'f',
				viewport: 'watch',
			}),
		).rejects.toThrow();
		expect(mockedCall).not.toHaveBeenCalled();
	});

	it('defaults a missing input to an empty object', async () => {
		mockedCall.mockResolvedValue({ text: '', images: [] });
		await endpointFor('projects.list')(ctx, undefined);
		expect(mockedCall).toHaveBeenCalledWith('list_os', {}, 'mp_test', false);
	});

	it('sends the validated arguments, not the caller object', async () => {
		mockedCall.mockResolvedValue({ text: 'created', images: [] });
		const input = { name: 'Checkout' };
		await endpointFor('projects.create')(ctx, input);
		expect(mockedCall.mock.calls[0]?.[1]).toEqual(input);
		expect(mockedCall.mock.calls[0]?.[1]).not.toBe(input);
	});

	it('fails a structured result whose field has the wrong type', async () => {
		mockedCall.mockResolvedValue({
			isGenerating: 'yes',
			activeArtifactId: null,
			availableFiles: [],
		});
		await expect(
			endpointFor('legacy.getDesignStatus')(ctx, { editorId: 'e' }),
		).rejects.toThrow();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('fails a result that breaks its output schema', async () => {
		mockedCall.mockResolvedValue({ text: 42, images: [] });
		await expect(endpointFor('projects.list')(ctx, {})).rejects.toThrow();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('logs only the operation id, never the arguments', async () => {
		mockedCall.mockResolvedValue({ text: 'written', images: [] });
		await endpointFor('files.write')(ctx, {
			osId: 'o',
			osFile: 'f',
			path: 'index.tsx',
			content: 'secret launch copy',
		});
		expect(JSON.stringify(mockedLogEvent.mock.calls)).not.toContain(
			'secret launch copy',
		);
	});
});
