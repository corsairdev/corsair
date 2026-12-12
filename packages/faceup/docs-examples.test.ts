import type { FaceupOperationId } from './index';
import { FACEUP_OPERATION_IDS, getFaceupInputSchema } from './index';

const docs = require('./plugin-docs.yaml') as {
	domain: string;
	apiExamples: Record<FaceupOperationId, { args: object }>;
};

it('has a valid documentation example for each FaceUp operation', () => {
	expect(docs.domain).toBe('faceup.com');
	expect(Object.keys(docs.apiExamples).sort()).toEqual(
		[...FACEUP_OPERATION_IDS].sort(),
	);
	for (const id of FACEUP_OPERATION_IDS)
		expect(
			getFaceupInputSchema(id).safeParse(docs.apiExamples[id].args).success,
		).toBe(true);
});
