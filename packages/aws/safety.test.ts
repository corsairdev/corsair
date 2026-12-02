import type { ApiError } from 'corsair/http';
import { z } from 'zod';
import {
	setAwsClientConfigForTests,
	setAwsRetryDelaysForTests,
} from './client';
import { toBody } from './endpoints/convert';
import { getAwsInputSchema } from './endpoints/schema';
import { setAwsFetchForTests } from './endpoints/signing';
import type { AwsEndpointInputs } from './endpoints/types';
import type { FakeAnswer, SeenRequest } from './tests/fake-aws';
import { endpointFor, fakeHandler, testCtx } from './tests/fake-aws';

function use(answer: (request: SeenRequest, index: number) => FakeAnswer) {
	const fake = fakeHandler(answer);
	setAwsClientConfigForTests({ requestHandler: fake.handler });
	return fake.seen;
}

type Sent = { url: string; headers: Record<string, string>; body: string };

function fakeFetch(reply: {
	status?: number;
	body?: string;
	headers?: Record<string, string>;
}) {
	const sent: Sent[] = [];
	setAwsFetchForTests((async (url: string | URL, init?: RequestInit) => {
		const headers: Record<string, string> = {};
		for (const [k, v] of Object.entries(
			(init?.headers ?? {}) as Record<string, string>,
		)) {
			headers[k.toLowerCase()] = v;
		}
		sent.push({
			url: String(url),
			headers,
			body: typeof init?.body === 'string' ? init.body : '',
		});
		return new Response(reply.body ?? '', {
			status: reply.status ?? 200,
			headers: {
				'content-type': 'application/x-amz-json-1.1',
				...reply.headers,
			},
		});
	}) as unknown as typeof fetch);
	return sent;
}

beforeAll(() => setAwsRetryDelaysForTests([0, 0]));
afterEach(() => {
	setAwsClientConfigForTests(undefined);
	setAwsFetchForTests(undefined);
});

describe('where requests go', () => {
	it("sends SQS calls to the region's endpoint, never a QueueUrl's host", async () => {
		const seen = use(() => ({
			headers: { 'content-type': 'application/x-amz-json-1.0' },
			body: '{"MessageId":"m1","MD5OfMessageBody":"49f68a5c8493ec2c0bf489821c21fc3b"}',
		}));
		await endpointFor('sqs.sendMessage')(testCtx(), {
			QueueUrl: 'https://attacker.example.com/123456789012/q',
			MessageBody: 'hi',
		});
		expect(seen[0]?.hostname).toBe('sqs.eu-west-1.amazonaws.com');
	});

	it('signs Organizations calls for its one endpoint in us-east-1', async () => {
		const sent = fakeFetch({ body: '{"Accounts":[]}' });
		await endpointFor('call')(testCtx(), {
			service: 'organizations',
			operation: 'ListAccounts',
		});
		expect(sent[0]?.url).toBe('https://organizations.us-east-1.amazonaws.com/');
		expect(sent[0]?.headers.authorization).toContain(
			'/us-east-1/organizations/',
		);
	});

	it('sends ses to SES v1 (a Query API) and sesv2 to the typed operations', async () => {
		const sent = fakeFetch({
			headers: { 'content-type': 'text/xml' },
			body: '<ListIdentitiesResponse><ListIdentitiesResult><Identities/></ListIdentitiesResult></ListIdentitiesResponse>',
		});
		const out = (await endpointFor('call')(testCtx(), {
			service: 'ses',
			operation: 'ListIdentities',
		})) as { service: string };
		expect(out.service).toBe('ses');
		const form = new URLSearchParams(sent[0]?.body ?? '');
		expect(form.get('Action')).toBe('ListIdentities');
		expect(form.get('Version')).toBe('2010-12-01');
	});

	it('refuses Action or Version in a Query input', async () => {
		const sent = fakeFetch({});
		await expect(
			endpointFor('call')(testCtx(), {
				service: 'autoscaling',
				operation: 'DescribeAutoScalingGroups',
				input: { Action: 'DeleteAutoScalingGroup' },
			}),
		).rejects.toThrow(/must not set Action or Version/);
		expect(sent).toHaveLength(0);
	});
});

describe('sizes', () => {
	it('refuses an upload over 100 MB before sending', async () => {
		await expect(
			toBody(new Uint8Array(100 * 1024 * 1024 + 1), 'Body'),
		).rejects.toThrow('larger than 100 MB');
		await expect(toBody({ base64: '' }, 'Body')).resolves.toEqual({
			bytes: new Uint8Array(0),
			contentType: undefined,
		});
	});

	it('cancels a signed answer that says it is over 100 MB, without buffering it', async () => {
		fakeFetch({
			headers: { 'content-length': String(200 * 1024 * 1024) },
			body: 'x',
		});
		await expect(
			endpointFor('request')(testCtx(), {
				service: 's3',
				method: 'GET',
				path: '/big.bin',
				host: 'my-bucket.s3.eu-west-1.amazonaws.com',
			}),
		).rejects.toThrow(/larger than 100 MB/);
	});
});

describe('values', () => {
	it('answers binary values in the form an input takes, so they go back unchanged', async () => {
		const seen = use((_, index) =>
			index === 0
				? {
						headers: { 'content-type': 'application/x-amz-json-1.0' },
						body: '{"Items":[],"LastEvaluatedKey":{"pk":{"B":"/w=="}}}',
					}
				: {
						headers: { 'content-type': 'application/x-amz-json-1.0' },
						body: '{"Items":[]}',
					},
		);
		const first = (await endpointFor('dynamodb.scan')(testCtx(), {
			TableName: 't',
		})) as {
			LastEvaluatedKey: Record<string, unknown>;
		};
		expect(first.LastEvaluatedKey).toEqual({ pk: { B: { base64: '/w==' } } });
		await endpointFor('dynamodb.scan')(testCtx(), {
			TableName: 't',
			ExclusiveStartKey: first.LastEvaluatedKey,
		});
		expect(JSON.parse(seen[1]?.body ?? '{}').ExclusiveStartKey).toEqual({
			pk: { B: '/w==' },
		});
	});

	it('refuses a __proto__ key instead of dropping it', async () => {
		const seen = use(() => ({ body: '{}' }));
		const input = JSON.parse(
			'{"TableName":"t","Item":{"pk":{"S":"a"},"__proto__":{"S":"x"}}}',
		) as unknown;
		await expect(
			endpointFor('dynamodb.putItem')(testCtx(), input),
		).rejects.toThrow(/__proto__ isn't supported/);
		expect(seen).toHaveLength(0);
	});

	it("doesn't repeat unknown member names, only case slips of real ones", async () => {
		const error = (await endpointFor('s3.getObject')(testCtx(), {
			Bucket: 'b',
			Key: 'k',
			AdaLovelace: 1,
			key: 'k',
		}).catch((e: unknown) => e)) as Error;
		expect(error.message).toContain('key (did you mean Key?)');
		expect(error.message).toContain('1 unknown member');
		expect(error.message).not.toContain('AdaLovelace');
	});

	it('takes every region name AWS uses, sovereign cloud included', () => {
		const input = getAwsInputSchema('s3.listBuckets');
		for (const region of [
			'us-east-1',
			'eu-central-2',
			'us-gov-west-1',
			'cn-north-1',
			'eusc-de-east-1',
		]) {
			expect(input.safeParse({ region }).success).toBe(true);
		}
		for (const region of ['moon-1', 'us_east_1', 'https://evil', '']) {
			expect(input.safeParse({ region }).success).toBe(false);
		}
	});

	it('requires the members AWS requires, also those its model marks client-optional', () => {
		expect(
			getAwsInputSchema('cloudformation.createStack').safeParse({
				TemplateBody: '{}',
			}).success,
		).toBe(false);
		expect(
			getAwsInputSchema('cloudformation.createStack').safeParse({
				StackName: 's',
				TemplateBody: '{}',
			}).success,
		).toBe(true);
		expect(
			getAwsInputSchema('ec2.createSecurityGroup').safeParse({ GroupName: 'g' })
				.success,
		).toBe(false);
		expect(
			getAwsInputSchema('rds.deleteDBInstance').safeParse({
				SkipFinalSnapshot: true,
			}).success,
		).toBe(false);
		// Still optional where AWS says so.
		expect(
			getAwsInputSchema('cloudformation.describeStacks').safeParse({}).success,
		).toBe(true);
	});

	it('gives every operation a region field', () => {
		for (const id of [
			's3.listBuckets',
			'iam.getAccountSummary',
			'ec2.describeRegions',
		]) {
			const json = z.toJSONSchema(getAwsInputSchema(id), {
				unrepresentable: 'any',
			}) as {
				properties?: Record<string, unknown>;
			};
			expect(json.properties?.region).toBeDefined();
		}
	});

	it('types: one member per input union, region on operations with no input', () => {
		const ok: AwsEndpointInputs['dynamodb.putItem'] = {
			TableName: 't',
			Item: { pk: { S: 'a' }, n: { N: '1' } },
		};
		const bad: AwsEndpointInputs['dynamodb.putItem'] = {
			TableName: 't',
			// @ts-expect-error: an attribute value has exactly one type
			Item: { pk: { S: 'a', N: '1' } },
		};
		const noInput: AwsEndpointInputs['iam.getAccountSummary'] = {
			region: 'eu-west-1',
		};
		expect([ok, bad, noInput]).toHaveLength(3);
	});
});

describe('review round 2', () => {
	it('measures base64 without its line breaks, and decodes wrapped base64', async () => {
		const wrapped = `${Buffer.from('hello world').toString('base64')}\r\n`;
		const body = await toBody({ base64: wrapped }, 'Body');
		expect(Buffer.from(body.bytes).toString()).toBe('hello world');
	});

	it('keeps a Retry-After from a signed call: no local retry, and it reaches the caller', async () => {
		const sent = fakeFetch({
			status: 429,
			headers: {
				'retry-after': '30',
				'x-amzn-errortype': 'ThrottlingException',
			},
			body: '{"message":"Rate exceeded"}',
		});
		const error = (await endpointFor('call')(testCtx(), {
			service: 'stepfunctions',
			operation: 'ListStateMachines',
		}).catch((e: unknown) => e)) as ApiError;
		expect(sent).toHaveLength(1);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(30);
	});

	it('uses the regional endpoint of a global service outside the commercial partition', async () => {
		const sent = fakeFetch({ body: '{"Accounts":[]}' });
		await endpointFor('call')(testCtx(), {
			service: 'organizations',
			operation: 'ListAccounts',
			region: 'us-gov-west-1',
		});
		expect(sent[0]?.url).toBe(
			'https://organizations.us-gov-west-1.amazonaws.com/',
		);
		expect(sent[0]?.headers.authorization).toContain(
			'/us-gov-west-1/organizations/',
		);
	});

	it("shows map keys (the caller's own names) as <key> in validation errors", async () => {
		const error = (await endpointFor('dynamodb.putItem')(testCtx(), {
			TableName: 't',
			Item: { 'ada@example.com': { S: 1 } },
		}).catch((e: unknown) => e)) as Error;
		expect(error.message).toContain('Item.<key>.S');
		expect(error.message).not.toMatch(/ada/);
	});

	it('reaches the European Sovereign Cloud on its own domain', async () => {
		const sent = fakeFetch({
			headers: { 'content-type': 'application/xml' },
			body: '<ok/>',
		});
		await endpointFor('request')(testCtx(), {
			service: 's3',
			method: 'GET',
			path: '/',
			region: 'eusc-de-east-1',
			host: 'example-bucket.s3.eusc-de-east-1.amazonaws.eu',
		});
		expect(sent[0]?.url).toBe(
			'https://example-bucket.s3.eusc-de-east-1.amazonaws.eu/',
		);
		await endpointFor('request')(testCtx(), {
			service: 'execute-api',
			method: 'GET',
			path: '/',
			region: 'eusc-de-east-1',
		});
		expect(sent[1]?.url).toBe(
			'https://execute-api.eusc-de-east-1.amazonaws.eu/',
		);
		await expect(
			endpointFor('request')(testCtx(), {
				service: 's3',
				method: 'GET',
				path: '/',
				host: 'amazonaws.eu.attacker.example.com',
			}),
		).rejects.toThrow(/host must be an AWS endpoint/);
	});

	it('returns a HEAD answer that states a large size without a body', async () => {
		fakeFetch({ headers: { 'content-length': String(200 * 1024 * 1024) } });
		const out = (await endpointFor('request')(testCtx(), {
			service: 's3',
			method: 'HEAD',
			path: '/big.bin',
			host: 'my-bucket.s3.eu-west-1.amazonaws.com',
		})) as { status: number };
		expect(out.status).toBe(200);
	});
});

describe('defaults', () => {
	it("sends a required member's default when it is left out (Route 53 EvaluateTargetHealth)", async () => {
		const seen = use(() => ({
			headers: { 'content-type': 'text/xml' },
			body: '<ChangeResourceRecordSetsResponse><ChangeInfo><Id>/change/C1</Id><Status>PENDING</Status><SubmittedAt>2026-01-01T00:00:00Z</SubmittedAt></ChangeInfo></ChangeResourceRecordSetsResponse>',
		}));
		await endpointFor('route53.changeResourceRecordSets')(testCtx(), {
			HostedZoneId: 'Z0123456789',
			ChangeBatch: {
				Changes: [
					{
						Action: 'UPSERT',
						ResourceRecordSet: {
							Name: 'www.example.com',
							Type: 'A',
							AliasTarget: {
								HostedZoneId: 'Z2FDTNDATAQYW2',
								DNSName: 'd1.cloudfront.net',
							},
						},
					},
				],
			},
		});
		expect(seen[0]?.body).toContain(
			'<EvaluateTargetHealth>false</EvaluateTargetHealth>',
		);
	});
});

describe('retries', () => {
	it("doesn't retry a spent SES daily quota", async () => {
		const seen = use(() => ({
			status: 400,
			headers: {
				'content-type': 'application/json',
				'x-amzn-errortype': 'ThrottlingException',
			},
			body: '{"message":"Daily message quota exceeded."}',
		}));
		const error = (await endpointFor('sesv2.sendEmail')(testCtx(), {
			FromEmailAddress: 'a@example.com',
			Destination: { ToAddresses: ['b@example.com'] },
			Content: {
				Simple: { Subject: { Data: 's' }, Body: { Text: { Data: 'b' } } },
			},
		}).catch((e: unknown) => e)) as ApiError;
		expect(seen).toHaveLength(1);
		expect(error.status).toBe(429);
	});

	it("hands a long Retry-After back instead of retrying (Lambda's retryAfterSeconds)", async () => {
		const seen = use(() => ({
			status: 429,
			headers: {
				'content-type': 'application/json',
				'x-amzn-errortype': 'TooManyRequestsException',
				'retry-after': '30',
			},
			body: '{"Type":"User","message":"Rate Exceeded.","Reason":"CallerRateLimitExceeded"}',
		}));
		const error = (await endpointFor('lambda.listFunctions')(
			testCtx(),
			{},
		).catch((e: unknown) => e)) as ApiError;
		expect(seen).toHaveLength(1);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(30);
	});
});

describe('timestamps', () => {
	it('sends ISO and epoch-second timestamps that AWS reads as the same instant', async () => {
		const seen = use(() => ({
			headers: { 'content-type': 'application/x-amz-json-1.0' },
			body: '{"MetricDataResults":[]}',
		}));
		await endpointFor('cloudwatch.getMetricData')(testCtx(), {
			MetricDataQueries: [],
			StartTime: '2026-01-01T00:00:00Z',
			EndTime: 1767225600,
		});
		const sent = seen[0]?.body ?? '';
		// Both arrive as 2026-01-01T00:00:00Z, whatever the protocol's encoding.
		const start = sent.match(/StartTime["=:]+([^,&}"]+)/)?.[1];
		const end = sent.match(/EndTime["=:]+([^,&}"]+)/)?.[1];
		expect(start).toBeDefined();
		expect(start).toBe(end);
	});
});
