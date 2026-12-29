import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'renders.createBatch': endpointSchemas['renders.createBatch'].input,
	'renders.createForCollection':
		endpointSchemas['renders.createForCollection'].input,
	'catalogs.list': endpointSchemas['catalogs.list'].input,
	'catalogs.create': endpointSchemas['catalogs.create'].input,
	'effects.createEmbroidery': endpointSchemas['effects.createEmbroidery'].input,
	'collections.list': endpointSchemas['collections.list'].input,
	'collections.create': endpointSchemas['collections.create'].input,
	'mockups.list': endpointSchemas['mockups.list'].input,
	'mockups.get': endpointSchemas['mockups.get'].input,
	'aiMockups.create': endpointSchemas['aiMockups.create'].input,
	'aiMockups.getStatus': endpointSchemas['aiMockups.getStatus'].input,
	'products.search': endpointSchemas['products.search'].input,
	'products.get': endpointSchemas['products.get'].input,
	'styles.list': endpointSchemas['styles.list'].input,
	'motionMockups.create': endpointSchemas['motionMockups.create'].input,
	'motionMockups.getStatus': endpointSchemas['motionMockups.getStatus'].input,
	'motionMockups.listModels': endpointSchemas['motionMockups.listModels'].input,
	'psdFiles.upload': endpointSchemas['psdFiles.upload'].input,
	'psdFiles.delete': endpointSchemas['psdFiles.delete'].input,
	'renders.create': endpointSchemas['renders.create'].input,
	'renders.createPrintFiles': endpointSchemas['renders.createPrintFiles'].input,
};
export const EndpointOutputSchemas = {
	'renders.createBatch': endpointSchemas['renders.createBatch'].output,
	'renders.createForCollection':
		endpointSchemas['renders.createForCollection'].output,
	'catalogs.list': endpointSchemas['catalogs.list'].output,
	'catalogs.create': endpointSchemas['catalogs.create'].output,
	'effects.createEmbroidery':
		endpointSchemas['effects.createEmbroidery'].output,
	'collections.list': endpointSchemas['collections.list'].output,
	'collections.create': endpointSchemas['collections.create'].output,
	'mockups.list': endpointSchemas['mockups.list'].output,
	'mockups.get': endpointSchemas['mockups.get'].output,
	'aiMockups.create': endpointSchemas['aiMockups.create'].output,
	'aiMockups.getStatus': endpointSchemas['aiMockups.getStatus'].output,
	'products.search': endpointSchemas['products.search'].output,
	'products.get': endpointSchemas['products.get'].output,
	'styles.list': endpointSchemas['styles.list'].output,
	'motionMockups.create': endpointSchemas['motionMockups.create'].output,
	'motionMockups.getStatus': endpointSchemas['motionMockups.getStatus'].output,
	'motionMockups.listModels':
		endpointSchemas['motionMockups.listModels'].output,
	'psdFiles.upload': endpointSchemas['psdFiles.upload'].output,
	'psdFiles.delete': endpointSchemas['psdFiles.delete'].output,
	'renders.create': endpointSchemas['renders.create'].output,
	'renders.createPrintFiles':
		endpointSchemas['renders.createPrintFiles'].output,
};
export type DynamicmockupsOperationId = keyof typeof EndpointInputSchemas;
export type DynamicmockupsEndpointInputs = {
	[K in DynamicmockupsOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type DynamicmockupsEndpointOutputs = {
	[K in DynamicmockupsOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
