import { readDesearchBody, requestDesearch } from '../client';
import type { DesearchEndpoint } from '../index';
import { desearchEndpointSchemas } from './types';

const page: DesearchEndpoint<'extract.page'> = async (ctx, input) => {
	const schema = desearchEndpointSchemas['extract.page'];
	const query = schema.input.parse(input);
	const response = await requestDesearch(ctx.key, {
		method: 'GET',
		path: '/web/extract',
		query,
	});
	return readDesearchBody(response, 'text', schema.output);
};

export const Extract = { page };
