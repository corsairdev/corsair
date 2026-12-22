/**
 * Live run against a real AWS account. Skips (with a warning) unless these are set:
 *   AWS_TEST_ACCESS_KEY_ID, AWS_TEST_SECRET_ACCESS_KEY, AWS_TEST_REGION (default us-east-1)
 * Corsair's run uses a sandbox account kept for this (1Password item AWS_PLUGIN_TEST):
 *   opa run --env-file ~/Corsair/corsair-brain/kits/env/corsair.env.tpl -- pnpm test:live
 *
 * Every resource it makes is named corsair-plugin-test-<run> and deleted at the end, even
 * after a failure. Cost: a Cost Explorer query ($0.01) and seconds of Lambda, DynamoDB
 * on-demand and S3; a Route 53 zone deleted within 12 hours is not charged.
 */
import 'dotenv/config';
import { ApiError } from 'corsair/http';
import { setAwsClientConfigForTests } from './client';
import type { AnyEndpoint } from './tests/fake-aws';
import { endpointFor, testCtx } from './tests/fake-aws';

const ACCESS_KEY_ID = process.env.AWS_TEST_ACCESS_KEY_ID;
const SECRET_ACCESS_KEY = process.env.AWS_TEST_SECRET_ACCESS_KEY;
const REGION = process.env.AWS_TEST_REGION || 'us-east-1';
const live = Boolean(ACCESS_KEY_ID && SECRET_ACCESS_KEY);
if (!live) {
	console.warn(
		'[aws] api.test.ts skipped: set AWS_TEST_ACCESS_KEY_ID and AWS_TEST_SECRET_ACCESS_KEY to run it live',
	);
}
const describeLive = live ? describe : describe.skip;

const RUN = `corsair-plugin-test-${Date.now().toString(36)}`;
const ctx = () =>
	testCtx(
		JSON.stringify({
			accessKeyId: ACCESS_KEY_ID,
			secretAccessKey: SECRET_ACCESS_KEY,
			region: REGION,
		}),
	);

type Out = Record<string, any>;
const run = (id: string, input: Record<string, unknown> = {}) =>
	(endpointFor(id) as AnyEndpoint)(ctx(), input) as Promise<Out>;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Cleanup steps, run in reverse at the end whatever happened. */
const cleanup: Array<[string, () => Promise<unknown>]> = [];
const later = (name: string, fn: () => Promise<unknown>) =>
	cleanup.push([name, fn]);

/** Waits for `check` to be true, polling every `every` ms, up to `tries` times. */
async function until(check: () => Promise<boolean>, tries = 30, every = 2000) {
	for (let i = 0; i < tries; i++) {
		if (await check()) return;
		await sleep(every);
	}
	throw new Error('timed out waiting');
}

/** A tally of every operation the run called, printed at the end. */
const called = new Set<string>();
const wrapRun = async (id: string, input: Record<string, unknown> = {}) => {
	called.add(id);
	return run(id, input);
};

jest.setTimeout(300_000);

describeLive('aws live', () => {
	afterAll(async () => {
		const failures: string[] = [];
		for (const [name, fn] of cleanup.reverse()) {
			try {
				await fn();
			} catch (error) {
				failures.push(`${name}: ${(error as Error).message.slice(0, 160)}`);
			}
		}
		setAwsClientConfigForTests(undefined);
		console.log(
			`[aws live] ${called.size} operations called; cleanup failures: ${failures.length}`,
		);
		for (const failure of failures) console.log(`  cleanup failed: ${failure}`);
	});

	it('sts: who am I', async () => {
		const me = await wrapRun('sts.getCallerIdentity');
		expect(me.Account).toMatch(/^\d{12}$/);
		expect(me.Arn).toMatch(/^arn:aws:iam::\d{12}:/);
	});

	it('s3: bucket, put text, list, get as file, head, delete', async () => {
		const Bucket = RUN;
		await wrapRun('s3.createBucket', { Bucket });
		later('s3 bucket', () => wrapRun('s3.deleteBucket', { Bucket }));
		const put = await wrapRun('s3.putObject', {
			Bucket,
			Key: 'notes/hello.txt',
			Body: { text: 'hello from corsair', contentType: 'text/plain' },
		});
		expect(put.ETag).toMatch(/^"[0-9a-f]+"$/);
		later('s3 object', () =>
			wrapRun('s3.deleteObject', { Bucket, Key: 'notes/hello.txt' }),
		);
		const list = await wrapRun('s3.listObjectsV2', {
			Bucket,
			Prefix: 'notes/',
		});
		expect(list.KeyCount).toBe(1);
		expect(list.Contents[0].Key).toBe('notes/hello.txt');
		expect(list.Contents[0].LastModified).toMatch(/^\d{4}-\d\d-\d\dT/);
		const get = await wrapRun('s3.getObject', {
			Bucket,
			Key: 'notes/hello.txt',
		});
		expect(get.ContentType).toBe('text/plain');
		expect(get.Body).toMatchObject({
			text: 'hello from corsair',
			filename: 'hello.txt',
		});
		const head = await wrapRun('s3.headObject', {
			Bucket,
			Key: 'notes/hello.txt',
		});
		expect(head.ContentLength).toBe(18);
		const buckets = await wrapRun('s3.listBuckets');
		expect(buckets.Buckets.map((b: Out) => b.Name)).toContain(Bucket);
		const missing = await run('s3.getObject', {
			Bucket,
			Key: 'nope.txt',
		}).catch((e: unknown) => e);
		expect(missing).toBeInstanceOf(ApiError);
		expect((missing as ApiError).status).toBe(404);
		expect((missing as ApiError).body.code).toBe('NoSuchKey');
	});

	it('dynamodb: on-demand table, put with binary and numbers, get, query, delete', async () => {
		const TableName = RUN;
		await wrapRun('dynamodb.createTable', {
			TableName,
			BillingMode: 'PAY_PER_REQUEST',
			AttributeDefinitions: [{ AttributeName: 'pk', AttributeType: 'S' }],
			KeySchema: [{ AttributeName: 'pk', KeyType: 'HASH' }],
		});
		later('dynamodb table', () =>
			wrapRun('dynamodb.deleteTable', { TableName }),
		);
		await until(
			async () =>
				(await wrapRun('dynamodb.describeTable', { TableName })).Table
					.TableStatus === 'ACTIVE',
		);
		await wrapRun('dynamodb.putItem', {
			TableName,
			Item: {
				pk: { S: 'order#1' },
				total: { N: '42.5' },
				raw: { B: { base64: 'AAEC' } },
			},
		});
		const item = await wrapRun('dynamodb.getItem', {
			TableName,
			Key: { pk: { S: 'order#1' } },
		});
		expect(item.Item).toEqual({
			pk: { S: 'order#1' },
			total: { N: '42.5' },
			raw: { B: { base64: 'AAEC' } },
		});
		// A binary key read back goes in again as it is (pagination keys do this).
		const again = await wrapRun('dynamodb.getItem', {
			TableName,
			Key: { pk: item.Item.pk },
		});
		expect(again.Item.raw).toEqual({ B: { base64: 'AAEC' } });
		const query = await wrapRun('dynamodb.query', {
			TableName,
			KeyConditionExpression: 'pk = :pk',
			ExpressionAttributeValues: { ':pk': { S: 'order#1' } },
		});
		expect(query.Count).toBe(1);
	});

	it('sqs: queue, send, receive, delete message, delete queue', async () => {
		const created = await wrapRun('sqs.createQueue', { QueueName: RUN });
		const QueueUrl = created.QueueUrl as string;
		later('sqs queue', () => wrapRun('sqs.deleteQueue', { QueueUrl }));
		const sent = await wrapRun('sqs.sendMessage', {
			QueueUrl,
			MessageBody: '{"hello":"corsair"}',
		});
		expect(sent.MessageId).toBeTruthy();
		let message: Out | undefined;
		await until(
			async () => {
				const got = await wrapRun('sqs.receiveMessage', {
					QueueUrl,
					WaitTimeSeconds: 2,
				});
				message = got.Messages?.[0];
				return Boolean(message);
			},
			10,
			0,
		);
		expect(message?.Body).toBe('{"hello":"corsair"}');
		await wrapRun('sqs.deleteMessage', {
			QueueUrl,
			ReceiptHandle: message?.ReceiptHandle,
		});
	});

	it('sns: topic, attributes, delete', async () => {
		const topic = await wrapRun('sns.createTopic', { Name: RUN });
		const TopicArn = topic.TopicArn as string;
		later('sns topic', () => wrapRun('sns.deleteTopic', { TopicArn }));
		const attributes = await wrapRun('sns.getTopicAttributes', { TopicArn });
		expect(attributes.Attributes.TopicArn).toBe(TopicArn);
	});

	it('iam + lambda: role, function from a zip, invoke, answer as text', async () => {
		const RoleName = RUN;
		const role = await wrapRun('iam.createRole', {
			RoleName,
			AssumeRolePolicyDocument: JSON.stringify({
				Version: '2012-10-17',
				Statement: [
					{
						Effect: 'Allow',
						Principal: { Service: 'lambda.amazonaws.com' },
						Action: 'sts:AssumeRole',
					},
				],
			}),
		});
		later('iam role', () => wrapRun('iam.deleteRole', { RoleName }));
		// index.mjs: export const handler = async (event) => ({ hello: event.name, from: 'corsair' });
		const zip =
			'UEsDBBQAAAAIAAAAIVww8R8LTgAAAFIAAAAJAAAAaW5kZXgubWpzHchBCoAgEAXQfaf4OxWiAxh2F7EJA52JUaKI7h70lo+uQ7QjCbeOHHktpAiI7eYESydxdwgL7INMpYjHfxPHSiM2lephkmiLuxq8bh4+UEsBAhQDFAAAAAgAAAAhXDDxHwtOAAAAUgAAAAkAAAAAAAAAAAAAAKQBAAAAAGluZGV4Lm1qc1BLBQYAAAAAAQABADcAAAB1AAAAAAA=';
		const FunctionName = RUN;
		await until(
			async () => {
				try {
					await wrapRun('lambda.createFunction', {
						FunctionName,
						Runtime: 'nodejs22.x',
						Role: role.Role.Arn,
						Handler: 'index.handler',
						Code: { ZipFile: { base64: zip } },
					});
					return true;
				} catch (error) {
					// A new role takes a few seconds before Lambda can assume it.
					if (
						/cannot be assumed|role defined for the function/i.test(
							String(error),
						)
					)
						return false;
					throw error;
				}
			},
			15,
			3000,
		);
		later('lambda function', () =>
			wrapRun('lambda.deleteFunction', { FunctionName }),
		);
		await until(
			async () =>
				(await wrapRun('lambda.getFunction', { FunctionName })).Configuration
					.State === 'Active',
		);
		const answer = await wrapRun('lambda.invoke', {
			FunctionName,
			Payload: '{"name":"world"}',
		});
		expect(answer.StatusCode).toBe(200);
		expect(JSON.parse(answer.Payload)).toEqual({
			hello: 'world',
			from: 'corsair',
		});
		const fns = await wrapRun('lambda.listFunctions');
		expect(fns.Functions.map((f: Out) => f.FunctionName)).toContain(
			FunctionName,
		);
	});

	it('logs: group, stream, put events, filter, delete', async () => {
		const logGroupName = `/corsair/${RUN}`;
		await wrapRun('logs.createLogGroup', { logGroupName });
		later('log group', () => wrapRun('logs.deleteLogGroup', { logGroupName }));
		await wrapRun('logs.createLogStream', {
			logGroupName,
			logStreamName: 'run',
		});
		await wrapRun('logs.putLogEvents', {
			logGroupName,
			logStreamName: 'run',
			logEvents: [{ timestamp: Date.now(), message: 'hello from corsair' }],
		});
		await until(
			async () => {
				const found = await wrapRun('logs.filterLogEvents', {
					logGroupName,
					filterPattern: 'corsair',
				});
				return (found.events ?? []).length === 1;
			},
			20,
			3000,
		);
	});

	it('cloudwatch: put a metric, list metrics', async () => {
		await wrapRun('cloudwatch.putMetricData', {
			Namespace: 'Corsair/PluginTest',
			MetricData: [
				{
					MetricName: 'Runs',
					Value: 1,
					Unit: 'Count',
					Timestamp: new Date().toISOString(),
				},
			],
		});
		const alarms = await wrapRun('cloudwatch.describeAlarms', {
			MaxRecords: 5,
		});
		expect(Array.isArray(alarms.MetricAlarms)).toBe(true);
	});

	it('ssm + secrets manager: parameter and secret round trips', async () => {
		const Name = `/corsair/${RUN}`;
		await wrapRun('ssm.putParameter', {
			Name,
			Value: 'v1',
			Type: 'SecureString',
		});
		later('ssm parameter', () => wrapRun('ssm.deleteParameter', { Name }));
		const param = await wrapRun('ssm.getParameter', {
			Name,
			WithDecryption: true,
		});
		expect(param.Parameter.Value).toBe('v1');
		const secret = await wrapRun('secretsManager.createSecret', {
			Name: RUN,
			SecretString: 's3cr3t',
		});
		later('secret', () =>
			wrapRun('secretsManager.deleteSecret', {
				SecretId: secret.ARN,
				ForceDeleteWithoutRecovery: true,
			}),
		);
		const value = await wrapRun('secretsManager.getSecretValue', {
			SecretId: secret.ARN,
		});
		expect(value.SecretString).toBe('s3cr3t');
		expect(value.CreatedDate).toMatch(/^\d{4}-/);
	});

	it('ecs + ecr: cluster and repository', async () => {
		const cluster = await wrapRun('ecs.createCluster', { clusterName: RUN });
		later('ecs cluster', () => wrapRun('ecs.deleteCluster', { cluster: RUN }));
		expect(cluster.cluster.status).toBe('ACTIVE');
		const repo = await wrapRun('ecr.createRepository', { repositoryName: RUN });
		later('ecr repository', () =>
			wrapRun('ecr.deleteRepository', { repositoryName: RUN, force: true }),
		);
		expect(repo.repository.repositoryUri).toContain(RUN);
	});

	it('route 53: hosted zone, records, delete', async () => {
		const zone = await wrapRun('route53.createHostedZone', {
			Name: `${RUN}.example`,
			CallerReference: RUN,
		});
		const Id = zone.HostedZone.Id as string;
		later('route53 zone', () => wrapRun('route53.deleteHostedZone', { Id }));
		const records = await wrapRun('route53.listResourceRecordSets', {
			HostedZoneId: Id,
		});
		expect(records.ResourceRecordSets.map((r: Out) => r.Type)).toEqual(
			expect.arrayContaining(['NS', 'SOA']),
		);
	});

	it('reads across ec2, rds, cloudformation, cloudfront, kms, sesv2, iam, cost explorer', async () => {
		const regions = await wrapRun('ec2.describeRegions');
		expect(regions.Regions.length).toBeGreaterThan(10);
		const vpcs = await wrapRun('ec2.describeVpcs');
		expect(Array.isArray(vpcs.Vpcs)).toBe(true);
		const instances = await wrapRun('ec2.describeInstances', { MaxResults: 5 });
		expect(Array.isArray(instances.Reservations)).toBe(true);
		await wrapRun('rds.describeDBInstances', { MaxRecords: 20 });
		await wrapRun('cloudformation.listStacks');
		const validated = await wrapRun('cloudformation.validateTemplate', {
			TemplateBody: JSON.stringify({
				Resources: { Q: { Type: 'AWS::SQS::Queue' } },
			}),
		});
		expect(validated.Parameters).toEqual([]);
		await wrapRun('cloudfront.listDistributions');
		await wrapRun('kms.listKeys', { Limit: 5 });
		const ses = await wrapRun('sesv2.getAccount');
		expect(typeof ses.SendingEnabled).toBe('boolean');
		const users = await wrapRun('iam.listUsers');
		expect(users.Users.length).toBeGreaterThan(0);
		const cost = await wrapRun('costExplorer.getCostAndUsage', {
			TimePeriod: {
				Start: new Date(Date.now() - 7 * 86400_000).toISOString().slice(0, 10),
				End: new Date().toISOString().slice(0, 10),
			},
			Granularity: 'DAILY',
			Metrics: ['UnblendedCost'],
		});
		expect(Array.isArray(cost.ResultsByTime)).toBe(true);
	});

	it('call and request reach services without typed operations', async () => {
		const sfn = await wrapRun('call', {
			service: 'stepfunctions',
			operation: 'ListStateMachines',
		});
		expect(sfn.result).toHaveProperty('stateMachines');
		const asg = await wrapRun('call', {
			service: 'autoscaling',
			operation: 'DescribeAutoScalingGroups',
		});
		expect(asg.service).toBe('auto-scaling');
		const elb = await wrapRun('call', {
			service: 'elbv2',
			operation: 'DescribeLoadBalancers',
		});
		expect(elb.operation).toBe('DescribeLoadBalancers');
		const typed = await wrapRun('call', {
			service: 'sts',
			operation: 'GetCallerIdentity',
		});
		expect(typed.result.Account).toMatch(/^\d{12}$/);
		const models = await wrapRun('request', {
			service: 'bedrock',
			method: 'GET',
			path: '/foundation-models',
			query: { byOutputModality: 'TEXT' },
		});
		expect(models.status).toBe(200);
		expect(Array.isArray(models.json.modelSummaries)).toBe(true);
	});

	it('wrong credentials answer 401', async () => {
		const bad = testCtx(
			JSON.stringify({
				accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
				secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
				region: REGION,
			}),
		);
		const error = await (endpointFor('sts.getCallerIdentity') as AnyEndpoint)(
			bad,
			{},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
	});
});
