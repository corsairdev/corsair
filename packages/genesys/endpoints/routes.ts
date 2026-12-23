// Published Swagger 2.0 at https://api.mypurecloud.com/api/v2/docs/swagger.
// Operation names describe the resource within its group.
import data from './operations.json';
export type Parameter = [
	'path' | 'query' | 'header',
	string,
	boolean,
	string[]?,
];
export type Route = {
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE' | 'HEAD';
	path: string;
	description: string;
	scope?: string;
	permissions?: string;
	blocked?: string[];
	riskLevel: 'read' | 'write' | 'destructive';
	parameters: Record<string, Parameter>;
	body?: string;
	required?: boolean;
	accept?: string;
	contentType?: string;
	success: Record<string, string>;
};
// The generated parameter tuples are arrays in the JSON module's inferred type.
export const routes = data as unknown as Record<string, Route>;
