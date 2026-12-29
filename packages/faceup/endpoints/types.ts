import type { z } from 'zod';
import { faceupEndpointSchemas } from './catalog';

type SchemaMap = typeof faceupEndpointSchemas;
export type FaceupOperationId = keyof SchemaMap;
export const FACEUP_OPERATION_IDS = [
	'statistics.get',
	'employees.sync',
] as const;
export type FaceupEndpointInputs = {
	[Id in FaceupOperationId]: z.input<SchemaMap[Id]['input']>;
};
export type FaceupEndpointOutputs = {
	[Id in FaceupOperationId]: z.output<SchemaMap[Id]['output']>;
};
export const FaceupEndpointInputSchemas = {
	'statistics.get': faceupEndpointSchemas['statistics.get'].input,
	'employees.sync': faceupEndpointSchemas['employees.sync'].input,
};
export const FaceupEndpointOutputSchemas = {
	'statistics.get': faceupEndpointSchemas['statistics.get'].output,
	'employees.sync': faceupEndpointSchemas['employees.sync'].output,
};
export function getFaceupInputSchema<Id extends FaceupOperationId>(id: Id) {
	return FaceupEndpointInputSchemas[id];
}
export function getFaceupOutputSchema<Id extends FaceupOperationId>(id: Id) {
	return FaceupEndpointOutputSchemas[id];
}
