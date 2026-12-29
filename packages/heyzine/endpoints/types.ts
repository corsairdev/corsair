import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'flipbooks.convert': endpointSchemas['flipbooks.convert'].input,
	'flipbooks.convertAsync': endpointSchemas['flipbooks.convertAsync'].input,
	'flipbooks.get': endpointSchemas['flipbooks.get'].input,
	'flipbooks.list': endpointSchemas['flipbooks.list'].input,
	'flipbooks.updateDesign': endpointSchemas['flipbooks.updateDesign'].input,
	'flipbooks.delete': endpointSchemas['flipbooks.delete'].input,
	'flipbooks.setPublished': endpointSchemas['flipbooks.setPublished'].input,
	'bookshelves.list': endpointSchemas['bookshelves.list'].input,
	'bookshelves.listFlipbooks':
		endpointSchemas['bookshelves.listFlipbooks'].input,
	'bookshelves.addFlipbook': endpointSchemas['bookshelves.addFlipbook'].input,
	'bookshelves.removeFlipbook':
		endpointSchemas['bookshelves.removeFlipbook'].input,
	'flipbooks.updateSocial': endpointSchemas['flipbooks.updateSocial'].input,
	'bookshelves.updateSocial': endpointSchemas['bookshelves.updateSocial'].input,
	'access.configure': endpointSchemas['access.configure'].input,
	'access.grant': endpointSchemas['access.grant'].input,
	'access.revoke': endpointSchemas['access.revoke'].input,
	'embeds.get': endpointSchemas['embeds.get'].input,
};
export const EndpointOutputSchemas = {
	'flipbooks.convert': endpointSchemas['flipbooks.convert'].output,
	'flipbooks.convertAsync': endpointSchemas['flipbooks.convertAsync'].output,
	'flipbooks.get': endpointSchemas['flipbooks.get'].output,
	'flipbooks.list': endpointSchemas['flipbooks.list'].output,
	'flipbooks.updateDesign': endpointSchemas['flipbooks.updateDesign'].output,
	'flipbooks.delete': endpointSchemas['flipbooks.delete'].output,
	'flipbooks.setPublished': endpointSchemas['flipbooks.setPublished'].output,
	'bookshelves.list': endpointSchemas['bookshelves.list'].output,
	'bookshelves.listFlipbooks':
		endpointSchemas['bookshelves.listFlipbooks'].output,
	'bookshelves.addFlipbook': endpointSchemas['bookshelves.addFlipbook'].output,
	'bookshelves.removeFlipbook':
		endpointSchemas['bookshelves.removeFlipbook'].output,
	'flipbooks.updateSocial': endpointSchemas['flipbooks.updateSocial'].output,
	'bookshelves.updateSocial':
		endpointSchemas['bookshelves.updateSocial'].output,
	'access.configure': endpointSchemas['access.configure'].output,
	'access.grant': endpointSchemas['access.grant'].output,
	'access.revoke': endpointSchemas['access.revoke'].output,
	'embeds.get': endpointSchemas['embeds.get'].output,
};
export type HeyzineOperationId = keyof typeof EndpointInputSchemas;
export type HeyzineEndpointInputs = {
	[K in HeyzineOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type HeyzineEndpointOutputs = {
	[K in HeyzineOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
