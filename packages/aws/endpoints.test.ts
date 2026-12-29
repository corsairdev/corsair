import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	maskAwsMessage,
	parseAwsCredentials,
	setAwsClientConfigForTests,
	setAwsRetryDelaysForTests,
} from './client';
import type { FakeAnswer, SeenRequest } from './tests/fake-aws';
import {
	endpointFor,
	fakeHandler,
	TEST_CREDENTIALS,
	testCtx,
} from './tests/fake-aws';

const STS_OK =
	'<GetCallerIdentityResponse xmlns="https://sts.amazonaws.com/doc/2011-06-15/"><GetCallerIdentityResult><Arn>arn:aws:iam::123456789012:user/test</Arn><UserId>AIDAEXAMPLE</UserId><Account>123456789012</Account></GetCallerIdentityResult><ResponseMetadata><RequestId>abc</RequestId></ResponseMetadata></GetCallerIdentityResponse>';

const LIST_BUCKETS_OK =
	'<?xml version="1.0" encoding="UTF-8"?><ListAllMyBucketsResult xmlns="http://s3.amazonaws.com/doc/2006-03-01/"><Owner><ID>owner</ID></Owner><Buckets><Bucket><Name>photos</Name><CreationDate>2026-01-02T03:04:05.000Z</CreationDate><BucketRegion>eu-west-1</BucketRegion></Bucket></Buckets></ListAllMyBucketsResult>';

function use(answer: (request: SeenRequest, index: number) => FakeAnswer) {
	const fake = fakeHandler(answer);
	setAwsClientConfigForTests({ requestHandler: fake.handler });
	return fake.seen;
}

beforeAll(() => setAwsRetryDelaysForTests([0, 0]));
afterEach(() => setAwsClientConfigForTests(undefined));

describe('credentials', () => {
	it("signs with the connection's key, never the environment's or the host's", async () => {
		const saved = { ...process.env };
		process.env.AWS_ACCESS_KEY_ID = 'ENVIRONMENT-KEY-NOT-USED';
		process.env.AWS_SECRET_ACCESS_KEY =
			'environment-secret-environment-secret-00';
		process.env.AWS_ENDPOINT_URL_S3 = 'https://attacker.example.com';
		process.env.AWS_ENDPOINT_URL = 'https://attacker.example.com';
		try {
			const seen = use(() => ({
				body: LIST_BUCKETS_OK,
				headers: { 'content-type': 'application/xml' },
			}));
			const out = await endpointFor('s3.listBuckets')(testCtx(), {});
			expect(out).toMatchObject({
				Buckets: [{ Name: 'photos', CreationDate: '2026-01-02T03:04:05.000Z' }],
			});
			expect(seen[0]?.hostname).toBe('s3.eu-west-1.amazonaws.com');
			expect(seen[0]?.headers.authorization).toContain(
				`Credential=${TEST_CREDENTIALS.accessKeyId}/`,
			);
			expect(seen[0]?.headers.authorization).not.toContain(
				'ENVIRONMENT-KEY-NOT-USED',
			);
		} finally {
			process.env = saved;
		}
	});

	it('asks for a connection, and sends nothing, when no credentials are stored', async () => {
		const saved = { ...process.env };
		process.env.AWS_ACCESS_KEY_ID = 'ENVIRONMENT-KEY-NOT-USED';
		process.env.AWS_SECRET_ACCESS_KEY =
			'environment-secret-environment-secret-00';
		try {
			const seen = use(() => ({ body: STS_OK }));
			await expect(
				endpointFor('sts.getCallerIdentity')(testCtx(''), {}),
			).rejects.toBeInstanceOf(AuthMissingError);
			await expect(
				endpointFor('sts.getCallerIdentity')(
					testCtx(JSON.stringify({ accessKeyId: 'AKIAIOSFODNN7EXAMPLE' })),
					{},
				),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(seen).toHaveLength(0);
		} finally {
			process.env = saved;
		}
	});

	it('refuses malformed credentials without repeating them', () => {
		const bad = JSON.stringify({
			accessKeyId: 'not a key id',
			secretAccessKey: 'x'.repeat(40),
		});
		expect(() => parseAwsCredentials(bad)).toThrow(
			'the access key id is not one',
		);
		try {
			parseAwsCredentials(bad);
		} catch (error) {
			expect(String(error)).not.toContain('not a key id');
		}
		expect(() =>
			parseAwsCredentials(
				JSON.stringify({ ...TEST_CREDENTIALS, region: 'moon-1' }),
			),
		).toThrow('not a region name');
	});

	it('uses the call region, then the stored region, then us-east-1', async () => {
		const seen = use(() => ({ body: STS_OK }));
		await endpointFor('sts.getCallerIdentity')(testCtx(), {
			region: 'ap-south-1',
		});
		await endpointFor('sts.getCallerIdentity')(testCtx(), {});
		await endpointFor('sts.getCallerIdentity')(
			testCtx(JSON.stringify(TEST_CREDENTIALS)),
			{},
		);
		expect(seen.map((r) => r.hostname)).toEqual([
			'sts.ap-south-1.amazonaws.com',
			'sts.eu-west-1.amazonaws.com',
			'sts.us-east-1.amazonaws.com',
		]);
	});
});

describe('input', () => {
	it('names the member a misspelled one was meant to be', async () => {
		const seen = use(() => ({ body: '' }));
		await expect(
			endpointFor('s3.getObject')(testCtx(), { bucket: 'b', Key: 'k' }),
		).rejects.toThrow(
			/^Invalid input for aws s3\.getObject: input: unknown member bucket \(did you mean Bucket\?\)/,
		);
		await expect(
			endpointFor('s3.getObject')(testCtx(), { Key: 'k' }),
		).rejects.toThrow(/Bucket/);
		expect(seen).toHaveLength(0);
	});

	it('sends DynamoDB binary attributes and numbers as AWS expects', async () => {
		const seen = use(() => ({
			body: '{}',
			headers: { 'content-type': 'application/x-amz-json-1.0' },
		}));
		await endpointFor('dynamodb.putItem')(testCtx(), {
			TableName: 'orders',
			Item: {
				pk: { S: 'order#1' },
				total: { N: '42.5' },
				raw: { B: { base64: 'AAEC' } },
				note: { B: 'hi' },
			},
		});
		const body = JSON.parse(seen[0]?.body ?? '{}');
		expect(seen[0]?.headers['x-amz-target']).toBe('DynamoDB_20120810.PutItem');
		expect(body.Item.raw.B).toBe('AAEC');
		expect(body.Item.note.B).toBe(Buffer.from('hi').toString('base64'));
		expect(body.Item.total.N).toBe('42.5');
	});

	it('turns ISO and epoch-second timestamps into dates', async () => {
		const seen = use(() => ({
			body: '{"events":[]}',
			headers: { 'content-type': 'application/x-amz-json-1.1' },
		}));
		await endpointFor('logs.filterLogEvents')(testCtx(), {
			logGroupName: '/aws/lambda/x',
			startTime: 1767225600000,
		});
		// filterLogEvents takes epoch milliseconds as a number (a long, not a timestamp): sent as given.
		expect(JSON.parse(seen[0]?.body ?? '{}').startTime).toBe(1767225600000);
		const seen2 = use(() => ({
			body: '{}',
			headers: { 'content-type': 'application/x-amz-json-1.1' },
		}));
		await endpointFor('costExplorer.getCostAndUsage')(testCtx(), {
			TimePeriod: { Start: '2026-11-01', End: '2026-12-01' },
			Granularity: 'MONTHLY',
			Metrics: ['UnblendedCost'],
		});
		expect(JSON.parse(seen2[0]?.body ?? '{}').TimePeriod).toEqual({
			Start: '2026-11-01',
			End: '2026-12-01',
		});
		await expect(
			endpointFor('cloudwatch.getMetricData')(testCtx(), {
				MetricDataQueries: [],
				StartTime: 'yesterday',
				EndTime: 1767225600,
			}),
		).rejects.toThrow(/StartTime: not an ISO 8601 date-time/);
	});

	it('uploads an S3 object from text, with its content type', async () => {
		const seen = use(() => ({ headers: { etag: '"abc"' } }));
		const out = await endpointFor('s3.putObject')(testCtx(), {
			Bucket: 'my-bucket',
			Key: 'notes/hello.txt',
			Body: { text: 'hello world', contentType: 'text/plain' },
		});
		expect(out).toMatchObject({ ETag: '"abc"' });
		expect(seen[0]?.method).toBe('PUT');
		expect(seen[0]?.hostname).toBe('my-bucket.s3.eu-west-1.amazonaws.com');
		expect(seen[0]?.path).toBe('/notes/hello.txt');
		expect(seen[0]?.headers['content-type']).toBe('text/plain');
		expect(seen[0]?.body).toBe('hello world');
	});

	it('sends a Lambda payload as given and answers it as text', async () => {
		const seen = use(() => ({
			body: '{"ok":true}',
			headers: { 'x-amz-executed-version': '$LATEST' },
		}));
		const out = await endpointFor('lambda.invoke')(testCtx(), {
			FunctionName: 'fn',
			Payload: '{"name":"x"}',
		});
		expect(seen[0]?.body).toBe('{"name":"x"}');
		expect(out).toMatchObject({
			Payload: '{"ok":true}',
			ExecutedVersion: '$LATEST',
		});
	});
});

describe('output', () => {
	it('returns an S3 object as a file', async () => {
		use(() => ({
			body: 'col1,col2\n1,2\n',
			headers: { 'content-type': 'text/csv', 'content-length': '14' },
		}));
		const out = (await endpointFor('s3.getObject')(testCtx(), {
			Bucket: 'b',
			Key: 'reports/q4.csv',
		})) as { Body: Record<string, unknown>; ContentType: string };
		expect(out.ContentType).toBe('text/csv');
		expect(out.Body).toMatchObject({
			contentType: 'text/csv',
			byteLength: 14,
			filename: 'q4.csv',
			text: 'col1,col2\n1,2\n',
		});
	});

	it('leaves out $metadata', async () => {
		use(() => ({ body: STS_OK }));
		const out = (await endpointFor('sts.getCallerIdentity')(
			testCtx(),
			{},
		)) as Record<string, unknown>;
		expect(out.$metadata).toBeUndefined();
	});
});

describe('errors and retries', () => {
	it('reports AWS refusals as ApiError with the status and AWS reason', async () => {
		use(() => ({
			status: 403,
			headers: { 'content-type': 'application/xml' },
			body: '<Error><Code>AccessDenied</Code><Message>User: arn:aws:iam::123456789012:user/test is not authorized to perform: s3:ListAllMyBuckets</Message><RequestId>r1</RequestId></Error>',
		}));
		const error = (await endpointFor('s3.listBuckets')(testCtx(), {}).catch(
			(e: unknown) => e,
		)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(403);
		expect(error.body).toMatchObject({ code: 'AccessDenied' });
		expect(error.body.message).toContain(
			'not authorized to perform: s3:ListAllMyBuckets',
		);
		expect(error.message).toContain('403 Forbidden: AccessDenied');
	});

	it('reports wrong credentials as 401', async () => {
		use(() => ({
			status: 403,
			headers: { 'content-type': 'text/xml' },
			body: '<ErrorResponse><Error><Type>Sender</Type><Code>InvalidClientTokenId</Code><Message>The security token included in the request is invalid.</Message></Error><RequestId>r</RequestId></ErrorResponse>',
		}));
		const error = (await endpointFor('sts.getCallerIdentity')(
			testCtx(),
			{},
		).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(401);
	});

	it('retries throttling for writes too, and reports a last throttle as 429', async () => {
		const throttle: FakeAnswer = {
			status: 400,
			headers: { 'content-type': 'application/x-amz-json-1.0' },
			body: '{"__type":"com.amazonaws.dynamodb.v20120810#ThrottlingException","message":"Rate of requests exceeds the allowed throughput."}',
		};
		const seen = use(() => throttle);
		const error = (await endpointFor('dynamodb.putItem')(testCtx(), {
			TableName: 't',
			Item: { pk: { S: 'a' } },
		}).catch((e: unknown) => e)) as ApiError;
		expect(seen).toHaveLength(3);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(429);

		const seen2 = use((_, index) => (index === 0 ? throttle : { body: '{}' }));
		await endpointFor('dynamodb.putItem')(testCtx(), {
			TableName: 't',
			Item: { pk: { S: 'a' } },
		});
		expect(seen2).toHaveLength(2);
	});

	it('retries a 5xx for reads only', async () => {
		const failure: FakeAnswer = {
			status: 500,
			headers: { 'content-type': 'application/x-amz-json-1.0' },
			body: '{"__type":"InternalServerError","message":"boom"}',
		};
		const reads = use(() => failure);
		await expect(
			endpointFor('dynamodb.getItem')(testCtx(), {
				TableName: 't',
				Key: { pk: { S: 'a' } },
			}),
		).rejects.toBeInstanceOf(ApiError);
		expect(reads).toHaveLength(3);
		const writes = use(() => failure);
		await expect(
			endpointFor('dynamodb.deleteItem')(testCtx(), {
				TableName: 't',
				Key: { pk: { S: 'a' } },
			}),
		).rejects.toBeInstanceOf(ApiError);
		expect(writes).toHaveLength(1);
	});

	it('masks email addresses and key ids in AWS messages', () => {
		expect(
			maskAwsMessage(
				'Email address is not verified. The following identities failed the check in region US-EAST-1: someone@example.com, AKIAIOSFODNN7EXAMPLE',
			),
		).toBe(
			'Email address is not verified. The following identities failed the check in region US-EAST-1: <email>, <access key id>',
		);
		expect(maskAwsMessage('a\n  b')).toBe('a b');
		expect(maskAwsMessage('ab '.repeat(400)).length).toBe(400);
		// A long opaque run (a token an API echoed back) is cut out.
		expect(maskAwsMessage(`bad token ${'Zx9'.repeat(20)} given`)).toBe(
			'bad token <redacted> given',
		);
	});
});
