import { cloudformationModel } from './models/cloudformation';
import { cloudfrontModel } from './models/cloudfront';
import { cloudwatchModel } from './models/cloudwatch';
import { costExplorerModel } from './models/cost-explorer';
import { dynamodbModel } from './models/dynamodb';
import { ec2Model } from './models/ec2';
import { ecrModel } from './models/ecr';
import { ecsModel } from './models/ecs';
import { iamModel } from './models/iam';
import { kmsModel } from './models/kms';
import { lambdaModel } from './models/lambda';
import { logsModel } from './models/logs';
import { rdsModel } from './models/rds';
import { route53Model } from './models/route53';
import { s3Model } from './models/s3';
import { secretsManagerModel } from './models/secrets-manager';
import { sesv2Model } from './models/sesv2';
import { snsModel } from './models/sns';
import { sqsModel } from './models/sqs';
import { ssmModel } from './models/ssm';
import { stsModel } from './models/sts';
import type { AwsServiceKey } from './services';
import { AWS_SERVICES } from './services';

/**
 * Each service's Smithy model, cut down by gen.py to what the plugin needs:
 * its operations (input and output shape, summary, paging) and the shapes
 * they reach. A model is a JSON string that is parsed the first time one of
 * the service's operations runs, so an instance that calls S3 never builds
 * EC2's 862 operations.
 *
 * A shape reference is either a shape name or one of these scalar codes:
 * `s` string, `i` integer or long, `f` float or double, `b` boolean,
 * `t` timestamp, `B` blob, `S` streamed blob, `d` document (free-form JSON).
 */
export type AwsShapeRef = string;

/** `[name, shape, flags, documentation?]`. Flags: 1 required, 2 sensitive, 4 deprecated, 8 idempotency token (the SDK fills it in). */
export type AwsMember = [string, AwsShapeRef, number, string?];

export type AwsShape =
	// `df`: required members with a default, sent with it when left out.
	| { m: AwsMember[]; df?: Record<string, string | number | boolean | null> }
	| { u: AwsMember[] }
	| { l: AwsShapeRef }
	| { k: AwsShapeRef; v: AwsShapeRef }
	| { e: string[] }
	| { ie: number[] };

export type AwsOperationModel = {
	/** Input shape, or null when the operation takes nothing. */
	i: AwsShapeRef | null;
	/** Output shape, or null when it answers with nothing. */
	o: AwsShapeRef | null;
	/** Summary from AWS's documentation. */
	d: string;
	/** Paging members, when AWS documents the operation as paginated. */
	p?: {
		inputToken?: string;
		outputToken?: string;
		items?: string;
		pageSize?: string;
	};
	/** Blob output members that hold text (a Lambda function's answer). */
	tx?: string[];
};

export type AwsServiceModel = {
	ops: Record<string, AwsOperationModel>;
	shapes: Record<string, AwsShape>;
};

export const MEMBER_REQUIRED = 1;
export const MEMBER_SENSITIVE = 2;

export const SCALAR_REFS = new Set(['s', 'i', 'f', 'b', 't', 'B', 'S', 'd']);

const RAW_MODELS: Record<AwsServiceKey, string> = {
	s3: s3Model,
	ec2: ec2Model,
	lambda: lambdaModel,
	cloudwatch: cloudwatchModel,
	logs: logsModel,
	iam: iamModel,
	sts: stsModel,
	dynamodb: dynamodbModel,
	sqs: sqsModel,
	sns: snsModel,
	sesv2: sesv2Model,
	cloudformation: cloudformationModel,
	ecs: ecsModel,
	ecr: ecrModel,
	route53: route53Model,
	costExplorer: costExplorerModel,
	secretsManager: secretsManagerModel,
	ssm: ssmModel,
	rds: rdsModel,
	cloudfront: cloudfrontModel,
	kms: kmsModel,
};

type ParsedService = AwsServiceModel & {
	/** lowerCamel operation name (as in ids) -> AWS's name. */
	names: Map<string, string>;
};

const parsed = new Map<AwsServiceKey, ParsedService>();

export function isServiceKey(value: string): value is AwsServiceKey {
	return Object.hasOwn(AWS_SERVICES, value);
}

export function serviceModel(key: AwsServiceKey): ParsedService {
	const cached = parsed.get(key);
	if (cached) return cached;
	const model = JSON.parse(RAW_MODELS[key]) as AwsServiceModel;
	const names = new Map<string, string>();
	for (const name of Object.keys(model.ops)) {
		names.set(name.charAt(0).toLowerCase() + name.slice(1), name);
	}
	const service = { ...model, names };
	parsed.set(key, service);
	return service;
}

export type AwsOperationRef = {
	id: string;
	key: AwsServiceKey;
	/** AWS's operation name (`ListObjectsV2`). */
	name: string;
	service: (typeof AWS_SERVICES)[AwsServiceKey];
	model: ParsedService;
	operation: AwsOperationModel;
};

/** The model entry for an operation id (`s3.listObjectsV2`). */
export function operationFor(id: string): AwsOperationRef {
	const dot = id.indexOf('.');
	const key = id.slice(0, dot);
	if (dot <= 0 || !isServiceKey(key)) {
		throw new Error(`[aws] unknown operation ${id}`);
	}
	const model = serviceModel(key);
	const name = model.names.get(id.slice(dot + 1));
	const operation = name ? model.ops[name] : undefined;
	if (!name || !operation) throw new Error(`[aws] unknown operation ${id}`);
	return { id, key, name, service: AWS_SERVICES[key], model, operation };
}

/** The operation id for an AWS operation name, when the service has it. */
export function operationIdFor(
	key: AwsServiceKey,
	awsName: string,
): string | undefined {
	const model = serviceModel(key);
	if (!Object.hasOwn(model.ops, awsName)) return undefined;
	return `${key}.${awsName.charAt(0).toLowerCase()}${awsName.slice(1)}`;
}

/** The structure members of a shape, or undefined for any other kind. */
export function membersOf(
	model: AwsServiceModel,
	ref: AwsShapeRef | null,
): AwsMember[] | undefined {
	if (!ref || SCALAR_REFS.has(ref)) return undefined;
	const shape = model.shapes[ref];
	if (!shape) return undefined;
	if ('m' in shape) return shape.m;
	if ('u' in shape) return shape.u;
	return undefined;
}
