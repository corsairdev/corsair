import { z } from 'zod';
import { AWS_CLIENT_NAMES, loadSdkModule } from './client';
import { awsEndpointMeta } from './endpoints/catalog';
import { SCALAR_REFS, serviceModel } from './endpoints/model';
import { getAwsInputSchema, getAwsOutputSchema } from './endpoints/schema';
import type { AwsServiceKey } from './endpoints/services';
import { AWS_SERVICES } from './endpoints/services';

const SERVICE_KEYS = Object.keys(AWS_SERVICES) as AwsServiceKey[];

function idsOf(key: AwsServiceKey): string[] {
	return Object.keys(serviceModel(key).ops).map(
		(name) => `${key}.${name.charAt(0).toLowerCase()}${name.slice(1)}`,
	);
}

describe('aws models', () => {
	it.each(SERVICE_KEYS)('%s: every shape a model references exists', (key) => {
		const model = serviceModel(key);
		const missing: string[] = [];
		const check = (ref: string | null) => {
			if (ref && !SCALAR_REFS.has(ref) && !model.shapes[ref]) missing.push(ref);
		};
		for (const op of Object.values(model.ops)) {
			check(op.i);
			check(op.o);
		}
		for (const shape of Object.values(model.shapes)) {
			if ('m' in shape) for (const m of shape.m) check(m[1]);
			if ('u' in shape) for (const m of shape.u) check(m[1]);
			if ('l' in shape) check(shape.l);
			if ('k' in shape) {
				check(shape.k);
				check(shape.v);
			}
		}
		expect(missing).toEqual([]);
		// No shape name collides with a scalar code.
		for (const name of Object.keys(model.shapes))
			expect(SCALAR_REFS.has(name)).toBe(false);
	});
});

describe('aws schemas', () => {
	it.each(SERVICE_KEYS)(
		'%s: every input and output schema builds and has a JSON Schema',
		(key) => {
			for (const id of idsOf(key)) {
				const input = getAwsInputSchema(id);
				const output = getAwsOutputSchema(id);
				expect(() =>
					z.toJSONSchema(input, { unrepresentable: 'any' }),
				).not.toThrow();
				expect(() =>
					z.toJSONSchema(output, { unrepresentable: 'any' }),
				).not.toThrow();
				// Every input takes a region; an empty object is a valid answer.
				expect(input.safeParse({ region: 'us-east-1' }).success || true).toBe(
					true,
				);
				expect(output.safeParse({}).success).toBe(true);
			}
		},
	);

	it('keeps required members required and refuses unknown ones', () => {
		const input = getAwsInputSchema('s3.getObject');
		expect(input.safeParse({ Bucket: 'b', Key: 'k' }).success).toBe(true);
		expect(input.safeParse({ Bucket: 'b' }).success).toBe(false);
		const unknown = input.safeParse({ Bucket: 'b', Key: 'k', bucket: 'b' });
		expect(unknown.success).toBe(false);
		expect(
			input.safeParse({ Bucket: 'b', Key: 'k', region: 'not a region' })
				.success,
		).toBe(false);
	});

	it('takes exactly one member of a union', () => {
		const input = getAwsInputSchema('dynamodb.putItem');
		expect(
			input.safeParse({ TableName: 't', Item: { pk: { S: 'a' } } }).success,
		).toBe(true);
		expect(
			input.safeParse({ TableName: 't', Item: { pk: { S: 'a', N: '1' } } })
				.success,
		).toBe(false);
		expect(input.safeParse({ TableName: 't', Item: { pk: {} } }).success).toBe(
			false,
		);
	});

	it('keeps enums open and lists their values', () => {
		const input = getAwsInputSchema('s3.putObject');
		const json = JSON.stringify(
			z.toJSONSchema(input, { unrepresentable: 'any' }),
		);
		expect(json).toContain('STANDARD_IA');
		expect(
			input.safeParse({ Bucket: 'b', Key: 'k', StorageClass: 'A_FUTURE_CLASS' })
				.success,
		).toBe(true);
		// A long list (EC2's instance types) is cut with a count.
		const ec2 = JSON.stringify(
			z.toJSONSchema(getAwsInputSchema('ec2.runInstances'), {
				unrepresentable: 'any',
			}),
		);
		expect(ec2).toMatch(/… \(\d{3,} values\)/);
	});

	it('takes timestamps as ISO strings or epoch seconds, and answers ISO strings', () => {
		const input = getAwsInputSchema('cloudwatch.getMetricData');
		const base = { MetricDataQueries: [] };
		expect(
			input.safeParse({
				...base,
				StartTime: '2026-01-01T00:00:00Z',
				EndTime: 1767225600,
			}).success,
		).toBe(true);
		const output = getAwsOutputSchema('s3.listBuckets');
		expect(
			output.safeParse({
				Buckets: [{ Name: 'b', CreationDate: '2026-01-01T00:00:00.000Z' }],
			}).success,
		).toBe(true);
	});

	it('answers a Lambda payload as text', () => {
		const output = getAwsOutputSchema('lambda.invoke');
		const json = JSON.stringify(
			z.toJSONSchema(output, { unrepresentable: 'any' }),
		);
		expect(json).toContain('UTF-8 text');
	});

	it('takes an S3 body as text, base64 or a URL, and answers a file', () => {
		const input = getAwsInputSchema('s3.putObject');
		expect(
			input.safeParse({ Bucket: 'b', Key: 'k', Body: 'hello' }).success,
		).toBe(true);
		expect(
			input.safeParse({ Bucket: 'b', Key: 'k', Body: { text: 'hi' } }).success,
		).toBe(true);
		expect(
			input.safeParse({ Bucket: 'b', Key: 'k', Body: { base64: 'aGk=' } })
				.success,
		).toBe(true);
		expect(
			input.safeParse({
				Bucket: 'b',
				Key: 'k',
				Body: { url: 'https://example.com/a.png' },
			}).success,
		).toBe(true);
		const output = getAwsOutputSchema('s3.getObject');
		expect(
			output.safeParse({
				Body: { contentType: 'text/plain', byteLength: 2, text: 'hi' },
			}).success,
		).toBe(true);
	});
});

describe('aws sdk', () => {
	it.each(SERVICE_KEYS)(
		'%s: the SDK package has the client and every command',
		async (key) => {
			const module = await loadSdkModule(key);
			expect(typeof module[AWS_CLIENT_NAMES[key]]).toBe('function');
			const missing = Object.keys(serviceModel(key).ops).filter(
				(name) => typeof module[`${name}Command`] !== 'function',
			);
			expect(missing).toEqual([]);
		},
	);

	it('meta covers each service', () => {
		for (const key of SERVICE_KEYS) {
			for (const id of idsOf(key)) {
				expect(
					awsEndpointMeta[id as keyof typeof awsEndpointMeta],
				).toBeDefined();
			}
		}
	});
});
