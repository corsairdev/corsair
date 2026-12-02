import type { FileOutput } from 'corsair/http';

export type AwsCallInput = {
	/** The service: its CLI or SDK name (`s3`, `stepfunctions`, `events`, `cognito-idp`). */
	service: string;
	/** The operation as AWS names it (`ListStateMachines`). */
	operation: string;
	/** The operation's input, with AWS's member names. */
	input?: Record<string, unknown>;
	/** The region for this call. */
	region?: string;
};

export type AwsCallOutput = {
	service: string;
	operation: string;
	region: string;
	/** AWS's answer. */
	result: unknown;
};

export type AwsRequestInput = {
	/** The name requests are signed for (`bedrock`, `execute-api`, `es`). */
	service: string;
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD';
	/** The path, starting with `/`, each value URL-encoded. */
	path: string;
	query?: Record<string, string | string[]>;
	headers?: Record<string, string>;
	/** A string as is, or JSON. */
	body?: string | Record<string, unknown> | unknown[];
	/** Defaults to `<service>.<region>.amazonaws.com`; must be an AWS host. */
	host?: string;
	region?: string;
};

export type AwsRequestOutput = {
	status: number;
	headers: Record<string, string>;
	json?: unknown;
	text?: string;
	file?: FileOutput;
};
