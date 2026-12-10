import { ApiError } from 'corsair/http';
import {
	setAwsClientConfigForTests,
	setAwsRetryDelaysForTests,
} from './client';
import { flattenQuery } from './endpoints/generic';
import {
	defaultHost,
	isAwsHost,
	setAwsFetchForTests,
} from './endpoints/signing';
import {
	endpointFor,
	fakeHandler,
	TEST_CREDENTIALS,
	testCtx,
} from './tests/fake-aws';

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: string;
};

function fakeFetch(reply: { status?: number; type?: string; body?: string }) {
	const sent: Sent[] = [];
	const fn = (async (url: string | URL, init?: RequestInit) => {
		const headers: Record<string, string> = {};
		for (const [k, v] of Object.entries(
			(init?.headers ?? {}) as Record<string, string>,
		)) {
			headers[k.toLowerCase()] = v;
		}
		sent.push({
			url: String(url),
			method: init?.method ?? 'GET',
			headers,
			body: typeof init?.body === 'string' ? init.body : '',
		});
		return new Response(reply.body ?? '', {
			status: reply.status ?? 200,
			headers: {
				'content-type': reply.type ?? 'application/json',
				'x-amzn-requestid': 'r1',
			},
		});
	}) as unknown as typeof fetch;
	setAwsFetchForTests(fn);
	return sent;
}

beforeAll(() => setAwsRetryDelaysForTests([0, 0]));
afterEach(() => {
	setAwsFetchForTests(undefined);
	setAwsClientConfigForTests(undefined);
});

describe('call', () => {
	it('runs a typed service through its operation (and checks the input)', async () => {
		const { handler, seen } = fakeHandler(() => ({
			body: '<GetCallerIdentityResponse><GetCallerIdentityResult><Account>123456789012</Account></GetCallerIdentityResult></GetCallerIdentityResponse>',
		}));
		setAwsClientConfigForTests({ requestHandler: handler });
		const out = await endpointFor('call')(testCtx(), {
			service: 'STS',
			operation: 'GetCallerIdentity',
		});
		expect(out).toEqual({
			service: 'sts',
			operation: 'GetCallerIdentity',
			region: 'eu-west-1',
			result: { Account: '123456789012' },
		});
		expect(seen).toHaveLength(1);
		await expect(
			endpointFor('call')(testCtx(), {
				service: 's3api',
				operation: 'GetObject',
				input: { Bucket: 'b' },
			}),
		).rejects.toThrow(/Key/);
		await expect(
			endpointFor('call')(testCtx(), {
				service: 's3',
				operation: 'NoSuchThing',
			}),
		).rejects.toThrow('S3 has no operation NoSuchThing');
	});

	it('signs a JSON API call with the target header (Step Functions)', async () => {
		const sent = fakeFetch({
			type: 'application/x-amz-json-1.0',
			body: '{"stateMachines":[]}',
		});
		const out = await endpointFor('call')(testCtx(), {
			service: 'stepfunctions',
			operation: 'listStateMachines',
			input: { maxResults: 5 },
			region: 'us-west-2',
		});
		expect(out).toEqual({
			service: 'sfn',
			operation: 'ListStateMachines',
			region: 'us-west-2',
			result: { stateMachines: [] },
		});
		expect(sent[0]?.url).toBe('https://states.us-west-2.amazonaws.com/');
		expect(sent[0]?.headers['x-amz-target']).toBe(
			'AWSStepFunctions.ListStateMachines',
		);
		expect(sent[0]?.headers['content-type']).toBe('application/x-amz-json-1.0');
		expect(sent[0]?.headers.authorization).toContain(
			`Credential=${TEST_CREDENTIALS.accessKeyId}/`,
		);
		expect(sent[0]?.headers.authorization).toContain(
			'/us-west-2/states/aws4_request',
		);
		expect(JSON.parse(sent[0]?.body ?? '')).toEqual({ maxResults: 5 });
	});

	it('flattens a Query API call and reads its XML result (Auto Scaling)', async () => {
		const sent = fakeFetch({
			type: 'text/xml',
			body: '<DescribeAutoScalingGroupsResponse><DescribeAutoScalingGroupsResult><AutoScalingGroups><member><AutoScalingGroupName>web</AutoScalingGroupName></member></AutoScalingGroups></DescribeAutoScalingGroupsResult></DescribeAutoScalingGroupsResponse>',
		});
		const out = (await endpointFor('call')(testCtx(), {
			service: 'autoscaling',
			operation: 'DescribeAutoScalingGroups',
			input: { AutoScalingGroupNames: ['web', 'api'], MaxRecords: 10 },
		})) as { result: unknown };
		const form = new URLSearchParams(sent[0]?.body ?? '');
		expect(form.get('Action')).toBe('DescribeAutoScalingGroups');
		expect(form.get('Version')).toBe('2011-01-01');
		expect(form.get('AutoScalingGroupNames.member.1')).toBe('web');
		expect(form.get('AutoScalingGroupNames.member.2')).toBe('api');
		expect(form.get('MaxRecords')).toBe('10');
		expect(out.result).toEqual({
			AutoScalingGroups: [{ AutoScalingGroupName: 'web' }],
		});
	});

	it('reports a JSON API error with its code and status', async () => {
		fakeFetch({
			status: 400,
			type: 'application/x-amz-json-1.1',
			body: '{"__type":"com.amazonaws.events#ResourceNotFoundException","message":"Rule r does not exist."}',
		});
		const error = (await endpointFor('call')(testCtx(), {
			service: 'events',
			operation: 'DescribeRule',
			input: { Name: 'r' },
		}).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(400);
		expect(error.body).toMatchObject({
			code: 'ResourceNotFoundException',
			message: 'Rule r does not exist.',
		});
	});

	it('points REST APIs to request, and refuses unknown services', async () => {
		const sent = fakeFetch({});
		await expect(
			endpointFor('call')(testCtx(), {
				service: 'bedrock-runtime',
				operation: 'InvokeModel',
			}),
		).rejects.toThrow(/REST API: call it with request/);
		await expect(
			endpointFor('call')(testCtx(), {
				service: 'not-a-service',
				operation: 'X',
			}),
		).rejects.toThrow(/unknown service/);
		expect(sent).toHaveLength(0);
	});

	it('flattens Query lists, maps and EC2 names', () => {
		expect(
			flattenQuery(
				{ Tags: [{ Key: 'a', Value: 'b' }], N: 1, On: true },
				'',
				false,
				{},
			),
		).toEqual({
			'Tags.member.1.Key': 'a',
			'Tags.member.1.Value': 'b',
			N: '1',
			On: 'true',
		});
		expect(
			flattenQuery(
				{ InstanceIds: ['i-1', 'i-2'], filter: [{ name: 'x' }] },
				'',
				true,
				{},
			),
		).toEqual({
			'InstanceIds.1': 'i-1',
			'InstanceIds.2': 'i-2',
			'Filter.1.Name': 'x',
		});
		expect(
			flattenQuery({ 'Filters.member.1.Name': 'x' }, '', false, {}),
		).toEqual({
			'Filters.member.1.Name': 'x',
		});
	});
});

describe('request', () => {
	it('refuses a host outside AWS before signing anything', async () => {
		const sent = fakeFetch({});
		await expect(
			endpointFor('request')(testCtx(), {
				service: 'execute-api',
				method: 'GET',
				path: '/',
				host: 'attacker.example.com',
			}),
		).rejects.toThrow(/^\[aws\] host must be an AWS endpoint/);
		await expect(
			endpointFor('request')(testCtx(), {
				service: 'execute-api',
				method: 'GET',
				path: '/',
				host: 'amazonaws.com.attacker.example.com',
			}),
		).rejects.toThrow(/host must be an AWS endpoint/);
		expect(sent).toHaveLength(0);
		expect(isAwsHost('bedrock-runtime.us-east-1.amazonaws.com')).toBe(true);
		expect(isAwsHost('abc123.execute-api.eu-west-1.amazonaws.com')).toBe(true);
		expect(isAwsHost('s3.cn-north-1.amazonaws.com.cn')).toBe(true);
		expect(isAwsHost('x.lambda-url.us-east-1.on.aws')).toBe(true);
		expect(isAwsHost('evil.com/.amazonaws.com')).toBe(false);
		expect(defaultHost('s3', 'cn-north-1')).toBe(
			's3.cn-north-1.amazonaws.com.cn',
		);
	});

	it('signs a JSON request and reads a JSON answer (Bedrock)', async () => {
		const sent = fakeFetch({ body: '{"modelSummaries":[]}' });
		const out = await endpointFor('request')(testCtx(), {
			service: 'bedrock',
			method: 'POST',
			path: '/model/anthropic.claude-test/invoke',
			host: 'bedrock-runtime.us-east-1.amazonaws.com',
			body: { prompt: 'hi' },
			headers: { Authorization: 'Bearer stolen', 'x-custom': '1' },
			region: 'us-east-1',
		});
		expect(sent[0]?.url).toBe(
			'https://bedrock-runtime.us-east-1.amazonaws.com/model/anthropic.claude-test/invoke',
		);
		expect(sent[0]?.headers['content-type']).toBe('application/json');
		expect(sent[0]?.headers['x-custom']).toBe('1');
		expect(sent[0]?.headers.authorization).toMatch(
			/^AWS4-HMAC-SHA256 Credential=AKIAIOSFODNN7EXAMPLE\/\d{8}\/us-east-1\/bedrock\/aws4_request/,
		);
		expect(out).toMatchObject({ status: 200, json: { modelSummaries: [] } });
	});

	it('reports an error answer as ApiError', async () => {
		fakeFetch({ status: 403, body: '{"message":"User is not authorized"}' });
		const error = (await endpointFor('request')(testCtx(), {
			service: 'apigateway',
			method: 'GET',
			path: '/restapis',
		}).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(403);
		expect(error.body.message).toBe('User is not authorized');
	});
});
