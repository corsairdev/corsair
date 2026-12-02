/** What `call` and `request` do, as agents see it. */
export const CALL_DESCRIPTION =
	"Call any AWS API operation by service and operation name, for services and operations this plugin has no typed operation for. Prefer the typed operations (s3.listBuckets, ec2.describeInstances, …): they check the input first. Services with a typed operation run through it. Others work when the API is JSON (most newer services: Step Functions, EventBridge, Cognito, Organizations, Glue) or Query (Auto Scaling, Elastic Load Balancing, ElastiCache, Redshift); for REST APIs (API Gateway, Bedrock, Athena) use request. Input members are AWS's own names, as in the API reference. Runs any operation, so it always asks for approval in cautious mode.";

export const REQUEST_DESCRIPTION =
	"Send a signed HTTP request to any AWS API (Signature Version 4, the connection's credentials): for REST APIs that call can't reach (API Gateway, Bedrock, Athena, OpenSearch, Lambda URLs signed with IAM). Give the method and path from the API reference; the host defaults to <service>.<region>.amazonaws.com and must be an AWS host. Can do anything the credentials allow, so it always asks for approval in cautious mode.";
