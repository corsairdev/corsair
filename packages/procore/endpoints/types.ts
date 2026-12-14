import type { FileOutput } from 'corsair/http';
import type { z } from 'zod';
import type { ProcoreFileDownloadInput } from './files';
import { procoreFileDownloadSchemas } from './files';
import { procoreInputSchemas, procoreOutputSchemas } from './openapi-schema';
import type {
	ProcoreOperationInputs,
	ProcoreOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accidentLogs.create`, `accidentLogs.delete`).

export type ProcoreEndpointInputs = ProcoreOperationInputs & {
	'files.download': ProcoreFileDownloadInput;
};
export type ProcoreEndpointOutputs = ProcoreOperationOutputs & {
	'files.download': FileOutput;
};

export type {
	ProcoreJsonValue,
	ProcoreOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
// files.download is hand-written (no manifest route): its schemas join the lazy records.
Object.defineProperty(procoreInputSchemas, 'files.download', {
	enumerable: true,
	get: () => procoreFileDownloadSchemas.input,
});
Object.defineProperty(procoreOutputSchemas, 'files.download', {
	enumerable: true,
	get: () => procoreFileDownloadSchemas.output,
});

export const ProcoreEndpointInputSchemas =
	procoreInputSchemas as unknown as Readonly<
		Record<keyof ProcoreEndpointInputs, z.ZodType>
	>;

export const ProcoreEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	procoreOutputSchemas as unknown as Readonly<
		Record<keyof ProcoreEndpointOutputs, z.ZodType>
	>;
