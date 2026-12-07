import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { awsEndpointMeta, awsEndpointSchemas } from './endpoints/catalog';
import { serviceModel } from './endpoints/model';
import { AWS_SERVICES } from './endpoints/services';
import { errorHandlers } from './error-handlers';
import { aws, awsAuthConfig } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof aws>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

const KEY_ID = 'AKIAIOSFODNN7EXAMPLE';
const SECRET = 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY';

function allOperationIds(): string[] {
	const ids = ['call', 'request'];
	for (const key of Object.keys(
		AWS_SERVICES,
	) as (keyof typeof AWS_SERVICES)[]) {
		for (const name of Object.keys(serviceModel(key).ops)) {
			ids.push(`${key}.${name.charAt(0).toLowerCase()}${name.slice(1)}`);
		}
	}
	return ids.sort();
}

describe('aws plugin', () => {
	it('registers every modelled operation with meta and schemas', () => {
		const plugin = aws();
		expect(plugin.id).toBe('aws');
		const ids = allOperationIds();
		expect(ids.length).toBe(2651);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(Object.keys(awsEndpointSchemas).length).toBe(ids.length);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual(awsAuthConfig);
		expect(awsAuthConfig.api_key.account).toEqual([
			'secret_access_key',
			'region',
		]);
	});

	it('gives every operation a description and a risk level', () => {
		for (const [id, meta] of Object.entries(awsEndpointMeta)) {
			expect(['read', 'write', 'destructive']).toContain(meta.riskLevel);
			expect(typeof meta.description).toBe('string');
			expect((meta.description as string).length).toBeGreaterThan(5);
			// Only destructive operations are marked irreversible.
			if ('irreversible' in meta) expect(meta.riskLevel).toBe('destructive');
			expect(id).toMatch(/^([a-z][A-Za-z0-9]*\.)?[a-z][A-Za-z0-9]*$/);
		}
	});

	it.each([
		['s3.listBuckets', 'read', false],
		['s3.getObject', 'read', false],
		['s3.putObject', 'write', false],
		['s3.deleteObject', 'destructive', true],
		['s3.deleteBucket', 'destructive', true],
		['s3.putBucketPolicy', 'destructive', false],
		['ec2.describeInstances', 'read', false],
		['ec2.runInstances', 'destructive', false],
		['ec2.terminateInstances', 'destructive', true],
		['ec2.stopInstances', 'destructive', false],
		['ec2.authorizeSecurityGroupIngress', 'destructive', false],
		['lambda.invoke', 'destructive', false],
		['lambda.listFunctions', 'read', false],
		['iam.attachRolePolicy', 'destructive', false],
		['iam.listUsers', 'read', false],
		['iam.createAccessKey', 'destructive', false],
		['sts.assumeRole', 'destructive', false],
		['ecr.getAuthorizationToken', 'destructive', false],
		['sts.getCallerIdentity', 'read', false],
		['sqs.sendMessage', 'destructive', true],
		['sqs.receiveMessage', 'write', false],
		['sqs.purgeQueue', 'destructive', true],
		['sns.publish', 'destructive', true],
		['sesv2.sendEmail', 'destructive', true],
		['dynamodb.query', 'read', false],
		['dynamodb.putItem', 'write', false],
		['dynamodb.batchWriteItem', 'destructive', false],
		['dynamodb.executeStatement', 'destructive', false],
		['dynamodb.transactWriteItems', 'destructive', false],
		['sesv2.createDeliverabilityTestReport', 'destructive', false],
		['cloudformation.setStackPolicy', 'destructive', false],
		['cloudfront.createCachePolicy', 'write', false],
		['logs.filterLogEvents', 'read', false],
		['logs.startQuery', 'read', false],
		['cloudwatch.getMetricData', 'read', false],
		['costExplorer.getCostAndUsage', 'read', false],
		['secretsManager.getSecretValue', 'read', false],
		['secretsManager.deleteSecret', 'destructive', true],
		['ssm.sendCommand', 'destructive', true],
		['ssm.getParameter', 'read', false],
		['route53.changeResourceRecordSets', 'destructive', false],
		['cloudformation.createStack', 'destructive', false],
		['cloudformation.describeStacks', 'read', false],
		['rds.createDBInstance', 'destructive', false],
		['kms.scheduleKeyDeletion', 'destructive', true],
		['kms.decrypt', 'read', false],
		['cloudfront.createInvalidation', 'write', false],
		['ecs.runTask', 'destructive', false],
		['ecr.describeRepositories', 'read', false],
		['call', 'destructive', false],
		['request', 'destructive', false],
	])('%s is %s', (id, risk, irreversible) => {
		const meta = awsEndpointMeta[id as keyof typeof awsEndpointMeta];
		expect(meta.riskLevel).toBe(risk);
		expect('irreversible' in meta && meta.irreversible === true).toBe(
			irreversible,
		);
	});

	it('leaves out deprecated and event-stream operations', () => {
		const ids = new Set(Object.keys(awsEndpointMeta));
		expect(ids.has('lambda.invokeAsync')).toBe(false); // deprecated
		expect(ids.has('lambda.invokeWithResponseStream')).toBe(false); // event stream
		expect(ids.has('s3.selectObjectContent')).toBe(false);
		expect(ids.has('logs.startLiveTail')).toBe(false);
		expect(ids.has('logs.getLogObject')).toBe(false);
	});
});

describe('aws key builder', () => {
	it('signs with credentials from options, with the option region', async () => {
		const plugin = aws({
			credentials: { accessKeyId: KEY_ID, secretAccessKey: SECRET },
			region: 'eu-west-2',
		});
		const key = await keyBuilderOf(plugin)({ keys: {} }, 'endpoint');
		expect(JSON.parse(key)).toEqual({
			accessKeyId: KEY_ID,
			secretAccessKey: SECRET,
			region: 'eu-west-2',
		});
	});

	it('reads the stored access key, secret and region', async () => {
		const plugin = aws();
		const key = await keyBuilderOf(plugin)(
			{
				authType: 'api_key',
				keys: {
					get_api_key: () => Promise.resolve(KEY_ID),
					get_secret_access_key: () => Promise.resolve(SECRET),
					get_region: () => Promise.resolve('ap-south-1'),
				},
			},
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({
			accessKeyId: KEY_ID,
			secretAccessKey: SECRET,
			region: 'ap-south-1',
		});
	});

	it('works without a stored region', async () => {
		const plugin = aws();
		const key = await keyBuilderOf(plugin)(
			{
				authType: 'api_key',
				keys: {
					get_api_key: () => Promise.resolve(KEY_ID),
					get_secret_access_key: () => Promise.resolve(SECRET),
					get_region: () =>
						Promise.reject(new Error('No DEK found for account')),
				},
			},
			'endpoint',
		);
		expect(JSON.parse(key)).toEqual({
			accessKeyId: KEY_ID,
			secretAccessKey: SECRET,
		});
	});

	it('asks for a connection when the key or the secret is missing', async () => {
		const plugin = aws();
		await expect(
			keyBuilderOf(plugin)(
				{
					authType: 'api_key',
					keys: {
						get_api_key: () => Promise.resolve(KEY_ID),
						get_secret_access_key: () => Promise.resolve(null),
						get_region: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(plugin)(
				{
					authType: 'api_key',
					keys: {
						get_api_key: () => Promise.resolve(null),
						get_secret_access_key: () => Promise.resolve(SECRET),
						get_region: () => Promise.resolve(null),
					},
				},
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('ignores AWS credentials in the environment', async () => {
		const saved = { ...process.env };
		process.env.AWS_ACCESS_KEY_ID = 'ENVIRONMENT-KEY-NOT-USED';
		process.env.AWS_SECRET_ACCESS_KEY =
			'environment-secret-environment-secret-00';
		try {
			const plugin = aws();
			await expect(
				keyBuilderOf(plugin)(
					{
						authType: 'api_key',
						keys: {
							get_api_key: () => Promise.resolve(null),
							get_secret_access_key: () => Promise.resolve(null),
							get_region: () => Promise.resolve(null),
						},
					},
					'endpoint',
				),
			).rejects.toBeInstanceOf(AuthMissingError);
		} finally {
			process.env = saved;
		}
	});

	it('returns no key for webhooks (the plugin has none)', async () => {
		const plugin = aws({
			credentials: { accessKeyId: KEY_ID, secretAccessKey: SECRET },
		});
		await expect(keyBuilderOf(plugin)({ keys: {} }, 'webhook')).resolves.toBe(
			'',
		);
	});
});

describe('aws error handlers', () => {
	function apiError(status: number): ApiError {
		return new ApiError(
			{ method: 'POST', url: 'aws://s3/ListBuckets' },
			{
				url: 'aws://s3/ListBuckets',
				ok: false,
				status,
				statusText: 'x',
				body: {},
			},
			`AWS ${status}`,
		);
	}

	it.each([
		[429, 'RATE_LIMIT_ERROR'],
		[401, 'AUTH_ERROR'],
		[403, 'AUTH_ERROR'],
		[404, 'NOT_FOUND_ERROR'],
		[400, 'BAD_REQUEST_ERROR'],
		[409, 'BAD_REQUEST_ERROR'],
		[500, 'SERVER_ERROR'],
		[503, 'SERVER_ERROR'],
	])('%i goes to %s and is not retried again', async (status, name) => {
		const error = apiError(status);
		const first = Object.entries(errorHandlers).find(([, handler]) =>
			handler.match(error),
		);
		expect(first?.[0]).toBe(name);
		await expect(first?.[1].handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('keeps DEFAULT last', () => {
		const plugin = aws({
			errorHandlers: {
				DEFAULT: {
					match: () => true,
					handler: async () => ({ maxRetries: 0 }),
				},
				CUSTOM: {
					match: () => false,
					handler: async () => ({ maxRetries: 0 }),
				},
			},
		});
		const names = Object.keys(plugin.errorHandlers ?? {});
		expect(names[names.length - 1]).toBe('DEFAULT');
		expect(names).toContain('CUSTOM');
	});
});
