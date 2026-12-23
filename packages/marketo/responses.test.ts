import { marketoEndpointOutputSchemas as outputs } from './endpoints';

// https://github.com/AdobeDocs/marketo-developer.en/tree/4b0aef5a58e9e2e0ec749cc38922141dba4e361f/help/rest-api
// Adobe REST guide responses, including CSV files as text and base64. Fixed JSON punctuation and omitted ellipses. Sample emails and credentials are placeholders.
const examples = require('./test-fixtures/responses.json') as Array<{
	id: keyof typeof outputs;
	response: unknown;
}>;

it('retains all 321 documented success examples', () => {
	expect(examples).toHaveLength(321);
});

it.each(examples)('$id accepts the documented response', ({ id, response }) => {
	const parsed = outputs[id].safeParse(response);
	if (!parsed.success) throw parsed.error;
	expect(parsed.success).toBe(true);
});
