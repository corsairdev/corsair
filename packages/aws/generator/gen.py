"""Generate packages/aws from AWS's Smithy models (github.com/aws/api-models-aws).

Usage: python3 -I gen.py <models dir> <packages/aws dir>

Writes:
  endpoints/models/<service>.ts   compact model (ops + shapes) as a JSON string
  endpoints/types/<service>.ts    TypeScript input/output types
  endpoints/catalog.ts            nested endpoint tree, schemas and meta
  endpoints/types.ts              id -> input/output type maps
  endpoints/services.ts           service table (sdk ids, packages, protocols)
  <models dir>/../gen-report.json counts, risk verbs, dropped ops (beside the models, not in the package)
"""

import html
import json
import os
import re
import sys

MODELS, OUT = sys.argv[1], sys.argv[2]

# key: (model file, npm package, export prefix of the client, display name)
SERVICES = [
    ("s3", "s3", "@aws-sdk/client-s3", "S3"),
    ("ec2", "ec2", "@aws-sdk/client-ec2", "EC2"),
    ("lambda", "lambda", "@aws-sdk/client-lambda", "Lambda"),
    ("cloudwatch", "cloudwatch", "@aws-sdk/client-cloudwatch", "CloudWatch"),
    ("logs", "cloudwatch-logs", "@aws-sdk/client-cloudwatch-logs", "CloudWatch Logs"),
    ("iam", "iam", "@aws-sdk/client-iam", "IAM"),
    ("sts", "sts", "@aws-sdk/client-sts", "STS"),
    ("dynamodb", "dynamodb", "@aws-sdk/client-dynamodb", "DynamoDB"),
    ("sqs", "sqs", "@aws-sdk/client-sqs", "SQS"),
    ("sns", "sns", "@aws-sdk/client-sns", "SNS"),
    ("sesv2", "sesv2", "@aws-sdk/client-sesv2", "SES (v2)"),
    ("cloudformation", "cloudformation", "@aws-sdk/client-cloudformation", "CloudFormation"),
    ("ecs", "ecs", "@aws-sdk/client-ecs", "ECS"),
    ("ecr", "ecr", "@aws-sdk/client-ecr", "ECR"),
    ("route53", "route-53", "@aws-sdk/client-route-53", "Route 53"),
    ("costExplorer", "cost-explorer", "@aws-sdk/client-cost-explorer", "Cost Explorer"),
    ("secretsManager", "secrets-manager", "@aws-sdk/client-secrets-manager", "Secrets Manager"),
    ("ssm", "ssm", "@aws-sdk/client-ssm", "Systems Manager (SSM)"),
    ("rds", "rds", "@aws-sdk/client-rds", "RDS"),
    ("cloudfront", "cloudfront", "@aws-sdk/client-cloudfront", "CloudFront"),
    ("kms", "kms", "@aws-sdk/client-kms", "KMS"),
]

# Operations that answer with an event stream: no JSON form, left out.
EVENT_STREAM_OPS = set()

# Blob outputs that hold text (a Lambda function's JSON answer): returned as text.
TEXT_BLOB_OUTPUTS = {("lambda", "Invoke", "Payload")}

UNKNOWN = []

PRIMS = {
    "string": "s",
    "integer": "i",
    "long": "i",
    "short": "i",
    "byte": "i",
    "float": "f",
    "double": "f",
    "boolean": "b",
    "timestamp": "t",
    "blob": "B",
    "document": "d",
    "bigInteger": "s",
    "bigDecimal": "s",
}

# ---------------------------------------------------------------------------
# Risk levels (.github/PLUGIN_PR_RULES.md R8): reads, writes, and destructive
# for anything that sends a message, spends money, runs code, or can't be undone.

READ_VERBS = {
    "Describe", "List", "Get", "Head", "Search", "Lookup", "Query", "Scan",
    "Estimate", "Preview", "Validate", "Test", "Simulate", "Filter", "Check",
    "Decode", "Download", "Verify", "Decrypt", "Encrypt", "ReEncrypt",
    "Select", "Detect", "Batch Get", "Batch Describe", "Batch Check",
    "Calculate", "Compare", "View", "Find", "Analyze",
}
DESTRUCTIVE_VERBS = {
    "Delete", "Terminate", "Purge", "Revoke", "Detach", "Disassociate",
    "Deregister", "Disable", "Stop", "Reboot", "Cancel", "Reset", "Release",
    "Deprovision", "Unassign", "Withdraw", "Abort", "Reject", "Discard",
    "Send", "Publish", "Invoke", "Run", "Start", "Purchase", "Failover",
    "Schedule", "Execute", "Batch Delete", "Batch Execute", "Batch Stop",
    "Remove", "Unsubscribe", "Unlink", "Unmonitor", "Unshare", "Revert",
    "Rollback", "Rotate", "Force", "Switchover", "Shutdown", "Lock",
    "Request", "Allocate", "Provision", "Replace", "Exclude",
}
IRREVERSIBLE_VERBS = {
    "Delete", "Terminate", "Purge", "Send", "Publish", "Batch Delete",
    "Abort", "Discard", "Deprovision",
}
WRITE_VERBS = {
    "Create", "Put", "Update", "Modify", "Tag", "Untag", "Attach", "Associate",
    "Add", "Set", "Enable", "Register", "Import", "Copy", "Upload", "Change",
    "Apply", "Authorize", "Assign", "Accept", "Confirm", "Subscribe",
    "Restore", "Move", "Promote", "Rebuild", "Recover", "Retry", "Resume",
    "Restart", "Complete", "Generate", "Upgrade", "Batch Put", "Batch Update",
    "Batch Write", "Batch Create", "Batch Associate", "Batch Disassociate",
    "Batch Import", "Batch Apply", "Batch Modify", "Batch Enable",
    "Batch Disable", "Link", "Monitor", "Bundle", "Export", "Share",
    "Activate", "Deactivate", "Continue", "Signal", "Label", "Unlabel",
    "Override", "Provide", "Report", "Customize", "Sign", "Assume",
    "Change Message", "Receive", "Initialize", "Initiate", "Mount",
    "Cancel Rotate", "Merge", "Undeprecate", "Deprecate", "Unarchive",
    "Archive", "Opt", "Reorder", "Reload", "Grant", "Retire", "Disconnect",
    "Connect", "Commit", "Rename", "Stage", "Reboot",
}

# Per-operation overrides, decided one by one.
RISK_OVERRIDES = {
    # Reads whose verb says otherwise.
    ("sts", "GetCallerIdentity"): "read",
    ("sqs", "ReceiveMessage"): "write",  # hides the messages for the visibility timeout
    ("kms", "GenerateRandom"): "read",
    ("iam", "GenerateCredentialReport"): "write",
    ("iam", "GenerateServiceLastAccessedDetails"): "write",
    ("iam", "GenerateOrganizationsAccessReport"): "write",
    ("kms", "GenerateDataKey"): "read",
    ("kms", "GenerateDataKeyPair"): "read",
    ("kms", "GenerateDataKeyPairWithoutPlaintext"): "read",
    ("kms", "GenerateDataKeyWithoutPlaintext"): "read",
    ("kms", "GenerateMac"): "read",
    ("kms", "Sign"): "write",
    ("kms", "DeriveSharedSecret"): "read",
    ("kms", "ScheduleKeyDeletion"): "destructive",
    ("logs", "StartQuery"): "read",  # a Logs Insights query; read back with getQueryResults
    ("logs", "StopQuery"): "read",
    ("cloudwatch", "PutMetricData"): "write",
    ("dynamodb", "ExecuteStatement"): "destructive",  # PartiQL: may write
    ("dynamodb", "BatchExecuteStatement"): "destructive",
    ("dynamodb", "ExecuteTransaction"): "destructive",
    ("dynamodb", "TransactGetItems"): "read",
    ("dynamodb", "TransactWriteItems"): "destructive",  # can include Delete actions
    ("dynamodb", "BatchGetItem"): "read",
    ("dynamodb", "BatchWriteItem"): "destructive",  # may delete items
    ("ec2", "RunInstances"): "destructive",
    ("ec2", "RunScheduledInstances"): "destructive",
    ("ec2", "CreateFleet"): "destructive",
    ("ec2", "CreateNatGateway"): "destructive",
    ("ec2", "AllocateHosts"): "destructive",
    ("ec2", "CreateCapacityReservation"): "destructive",
    ("ec2", "CreateCapacityReservationFleet"): "destructive",
    ("ec2", "CreateTransitGateway"): "destructive",
    ("ec2", "CreateVpnConnection"): "destructive",
    ("ec2", "CreateClientVpnEndpoint"): "destructive",
    ("ec2", "CreateVpcEndpoint"): "destructive",
    ("ec2", "CreateIpam"): "destructive",
    ("ec2", "GetPasswordData"): "read",
    ("ec2", "ImportKeyPair"): "write",
    ("ec2", "CreateKeyPair"): "write",
    ("ec2", "ExportImage"): "write",
    ("rds", "CreateDBInstance"): "destructive",
    ("rds", "CreateDBCluster"): "destructive",
    ("rds", "CreateDBInstanceReadReplica"): "destructive",
    ("rds", "CreateBlueGreenDeployment"): "destructive",
    ("rds", "CreateGlobalCluster"): "destructive",
    ("rds", "CreateDBProxy"): "destructive",
    ("rds", "RestoreDBInstanceFromDBSnapshot"): "destructive",
    ("rds", "RestoreDBInstanceFromS3"): "destructive",
    ("rds", "RestoreDBInstanceToPointInTime"): "destructive",
    ("rds", "RestoreDBClusterFromSnapshot"): "destructive",
    ("rds", "RestoreDBClusterFromS3"): "destructive",
    ("rds", "RestoreDBClusterToPointInTime"): "destructive",
    ("rds", "ModifyDBInstance"): "destructive",  # can resize, restart or move the instance
    ("rds", "ModifyDBCluster"): "destructive",
    ("ecs", "CreateService"): "destructive",  # runs tasks
    ("ecs", "UpdateService"): "destructive",  # replaces running tasks
    ("lambda", "InvokeAsync"): "destructive",
    ("cloudformation", "CreateStack"): "destructive",  # creates whatever the template names
    ("cloudformation", "UpdateStack"): "destructive",
    ("cloudformation", "ExecuteChangeSet"): "destructive",
    ("cloudformation", "CreateStackSet"): "destructive",
    ("cloudformation", "UpdateStackSet"): "destructive",
    ("cloudformation", "CreateStackInstances"): "destructive",
    ("cloudformation", "UpdateStackInstances"): "destructive",
    ("cloudformation", "ImportStacksToStackSet"): "destructive",
    ("cloudformation", "ContinueUpdateRollback"): "destructive",
    ("cloudformation", "SignalResource"): "write",
    ("cloudformation", "EstimateTemplateCost"): "read",
    ("cloudfront", "CreateInvalidation"): "write",
    ("cloudfront", "CreateInvalidationForDistributionTenant"): "write",
    ("sesv2", "SendEmail"): "destructive",
    ("sesv2", "SendBulkEmail"): "destructive",
    ("sesv2", "SendCustomVerificationEmail"): "destructive",
    ("sesv2", "CreateDeliverabilityTestReport"): "destructive",  # sends the message to test inboxes
    ("sesv2", "TestRenderEmailTemplate"): "read",
    ("sns", "Publish"): "destructive",
    ("sns", "PublishBatch"): "destructive",
    ("sqs", "SendMessage"): "destructive",
    ("sqs", "SendMessageBatch"): "destructive",
    ("ssm", "SendCommand"): "destructive",
    ("ssm", "StartSession"): "destructive",
    ("ssm", "StartAutomationExecution"): "destructive",
    ("ssm", "StartChangeRequestExecution"): "destructive",
    ("ssm", "StartAssociationsOnce"): "destructive",
    ("ssm", "GetParameter"): "read",
    ("ssm", "GetParameters"): "read",
    ("ssm", "GetParametersByPath"): "read",
    ("secretsManager", "GetSecretValue"): "read",
    ("secretsManager", "BatchGetSecretValue"): "read",
    ("secretsManager", "RotateSecret"): "destructive",  # the old value stops working once rotation finishes
    ("iam", "UpdateLoginProfile"): "destructive",  # replaces the user's password
    ("iam", "ChangePassword"): "destructive",
    ("iam", "UpdateAccessKey"): "destructive",  # can deactivate the key
    ("iam", "UpdateAssumeRolePolicy"): "destructive",  # decides who can take on the role
    ("iam", "PutRolePolicy"): "destructive",
    ("iam", "PutUserPolicy"): "destructive",
    ("iam", "PutGroupPolicy"): "destructive",
    ("iam", "AttachRolePolicy"): "destructive",
    ("iam", "AttachUserPolicy"): "destructive",
    ("iam", "AttachGroupPolicy"): "destructive",
    ("iam", "CreatePolicyVersion"): "destructive",  # becomes the default when SetAsDefault
    ("iam", "SetDefaultPolicyVersion"): "destructive",
    ("iam", "AddUserToGroup"): "destructive",
    ("iam", "CreateRole"): "destructive",  # its trust policy can let another account in
    ("iam", "CreateUser"): "write",
    ("iam", "CreateServiceLinkedRole"): "write",
    ("iam", "AddRoleToInstanceProfile"): "destructive",
    ("iam", "UpdateRole"): "write",
    ("iam", "PutRolePermissionsBoundary"): "destructive",
    ("iam", "PutUserPermissionsBoundary"): "destructive",
    ("iam", "SimulateCustomPolicy"): "read",
    ("iam", "SimulatePrincipalPolicy"): "read",
    ("s3", "PutBucketPolicy"): "destructive",  # can make a bucket public
    ("s3", "PutBucketAcl"): "destructive",
    ("s3", "PutObjectAcl"): "destructive",
    ("s3", "PutPublicAccessBlock"): "destructive",
    ("s3", "DeletePublicAccessBlock"): "destructive",
    ("s3", "PutBucketLifecycleConfiguration"): "destructive",  # can expire objects
    ("s3", "PutObject"): "write",
    ("s3", "CopyObject"): "write",
    ("s3", "RestoreObject"): "write",
    ("s3", "SelectObjectContent"): "read",
    ("s3", "WriteGetObjectResponse"): "write",
    ("kms", "PutKeyPolicy"): "destructive",
    ("kms", "CreateGrant"): "destructive",
    ("kms", "DisableKey"): "destructive",
    ("kms", "CancelKeyDeletion"): "write",
    ("lambda", "AddPermission"): "destructive",  # resource policy: who may invoke
    ("lambda", "CreateFunctionUrlConfig"): "destructive",  # can open the function to the internet
    ("lambda", "UpdateFunctionUrlConfig"): "destructive",
    ("lambda", "UpdateFunctionCode"): "destructive",  # replaces running code
    ("lambda", "PublishVersion"): "write",
    ("lambda", "PublishLayerVersion"): "write",
    ("ecr", "SetRepositoryPolicy"): "destructive",
    ("ecr", "PutRegistryPolicy"): "destructive",
    ("sns", "SetTopicAttributes"): "destructive",  # includes the access policy
    ("sns", "AddPermission"): "destructive",
    ("sqs", "SetQueueAttributes"): "destructive",  # includes the access policy
    ("sqs", "AddPermission"): "destructive",
    ("route53", "ChangeResourceRecordSets"): "destructive",  # can change or remove live DNS
    ("route53", "ChangeTagsForResource"): "write",
    ("ec2", "AuthorizeSecurityGroupIngress"): "destructive",  # opens ports
    ("ec2", "ModifyInstanceAttribute"): "destructive",
    ("ec2", "ModifySnapshotAttribute"): "destructive",  # can share a snapshot publicly
    ("ec2", "ModifyImageAttribute"): "destructive",
    ("ec2", "ReplaceRoute"): "destructive",
    ("ec2", "CreateRoute"): "write",
    ("ec2", "GetConsoleOutput"): "read",
    ("ec2", "GetConsoleScreenshot"): "read",
    ("cloudwatch", "SetAlarmState"): "write",
    ("costExplorer", "StartCostAllocationTagBackfill"): "write",
    ("costExplorer", "StartSavingsPlansPurchaseRecommendationGeneration"): "write",
    ("costExplorer", "StartCommitmentPurchaseAnalysis"): "write",
    # Verbs seen once, decided by hand.
    ("ec2", "AdvertiseByoipCidr"): "write",
    ("ec2", "UnlockSnapshot"): "destructive",  # lifts the lock that stops deletion
    ("lambda", "CheckpointDurableExecution"): "write",
    ("lambda", "PauseDurableExecution"): "write",
    ("iam", "ResyncMFADevice"): "write",
    ("cloudformation", "RecordHandlerProgress"): "write",
    ("ecs", "DiscoverPollEndpoint"): "read",
    ("ecs", "SubmitAttachmentStateChanges"): "write",
    ("ecs", "SubmitContainerStateChange"): "write",
    ("ecs", "SubmitTaskStateChange"): "write",
    ("secretsManager", "ReplicateSecretToRegions"): "write",
    ("rds", "BacktrackDBCluster"): "destructive",  # rewinds the database: later writes are lost
    ("kms", "Decapsulate"): "read",
    ("kms", "Encapsulate"): "read",
    ("kms", "ReEncrypt"): "read",
    ("kms", "ReplicateKey"): "write",
    # Minting credentials or adding a way in is destructive, as Cloudflare's token minting is:
    # the agent ends up holding a key, or someone outside gains a path into the account.
    ("iam", "CreateAccessKey"): "destructive",
    ("iam", "CreateLoginProfile"): "destructive",
    ("iam", "CreateServiceSpecificCredential"): "destructive",
    ("iam", "UpdateServiceSpecificCredential"): "destructive",
    ("iam", "UploadSSHPublicKey"): "destructive",
    ("iam", "UpdateSSHPublicKey"): "destructive",
    ("iam", "UploadSigningCertificate"): "destructive",
    ("iam", "CreateOpenIDConnectProvider"): "destructive",
    ("iam", "AddClientIDToOpenIDConnectProvider"): "destructive",
    ("iam", "UpdateOpenIDConnectProvider"): "destructive",
    ("iam", "UpdateOpenIDConnectProviderThumbprint"): "destructive",
    ("iam", "CreateSAMLProvider"): "destructive",
    ("iam", "UpdateSAMLProvider"): "destructive",
    ("iam", "AcquireRole"): "destructive",
    ("iam", "CreateDelegationRequest"): "destructive",
    ("sts", "AssumeRole"): "destructive",
    ("sts", "AssumeRoleWithSAML"): "destructive",
    ("sts", "AssumeRoleWithWebIdentity"): "destructive",
    ("sts", "AssumeRoot"): "destructive",
    ("sts", "GetFederationToken"): "destructive",
    ("sts", "GetSessionToken"): "destructive",
    ("sts", "GetDelegatedAccessToken"): "destructive",
    ("sts", "GetScopedCredentials"): "destructive",
    ("sts", "GetWebIdentityToken"): "destructive",
    ("sts", "IssueWorkloadIdentityContext"): "destructive",
    ("ecr", "GetAuthorizationToken"): "destructive",
    # Sends or commits found in review (12-02).
    ("ec2", "AcceptCapacityReservationBillingOwnership"): "destructive",  # takes on another account's reservation charges
    ("sns", "CreateSMSSandboxPhoneNumber"): "destructive",  # sends a one-time code by SMS
    ("sns", "Subscribe"): "destructive",  # an email or SMS endpoint gets a confirmation message
    ("sesv2", "CreateEmailIdentity"): "destructive",  # an email address identity gets a verification email
    ("rds", "CreateDBCapacityReservation"): "destructive",
    ("logs", "PutRetentionPolicy"): "destructive",  # a shorter retention deletes older events
    ("route53", "CreateTrafficPolicyInstance"): "destructive",  # creates live DNS records
    ("route53", "UpdateTrafficPolicyInstance"): "destructive",  # replaces live DNS records
}

# ---------------------------------------------------------------------------


def text_of(doc, limit):
    """Smithy documentation (HTML) as plain text, cut at a sentence near `limit`."""
    if not doc:
        return ""
    t = re.sub(r"<code>(.*?)</code>", r"\1", doc, flags=re.S)
    t = re.sub(r"<a [^>]*>(.*?)</a>", r"\1", t, flags=re.S)
    t = re.sub(r"<[^>]+>", " ", t)
    t = html.unescape(t)
    t = re.sub(r"\s+", " ", t).strip()
    if len(t) <= limit:
        return t
    cut = t[:limit]
    end = max(cut.rfind(". "), cut.rfind(".) "))
    if end > limit * 0.4:
        return cut[: end + 1]
    return cut.rstrip() + "…"


def verb_of(op):
    words = re.findall(r"[A-Z][a-z0-9]*|[A-Z]+(?=[A-Z][a-z]|$)", op)
    if not words:
        return op
    if words[0] in ("Batch", "Change", "Cancel") and len(words) > 1:
        two = f"{words[0]} {words[1]}"
        return two
    return words[0]


POLICY_VERBS = {"Put", "Set", "Update", "Attach", "Add", "Create", "Replace", "Modify"}
PERMISSION_POLICY = re.compile(
    r"(Resource|Key|Bucket|Stack|Account|Identity|Authorization|Endpoint|Group|Role|User"
    r"|Destination|Password|Repository|Registry|Attestation|Access|Trust|Permissions?)Policy"
)


def risk_of(key, op, traits):
    if (key, op) in RISK_OVERRIDES:
        risk = RISK_OVERRIDES[(key, op)]
    elif PERMISSION_POLICY.search(op) and verb_of(op).split(" ")[0] in POLICY_VERBS:
        # Setting a resource, key, bucket, stack or identity policy decides who may do what.
        # Other "policies" (CloudFront cache policies, IPAM, traffic policies) are plain writes.
        risk = "destructive"
    elif "smithy.api#readonly" in traits:
        risk = "read"
    else:
        verb = verb_of(op)
        if verb in READ_VERBS:
            risk = "read"
        elif verb in DESTRUCTIVE_VERBS:
            risk = "destructive"
        elif verb in WRITE_VERBS:
            risk = "write"
        else:
            first = verb.split(" ")[0]
            if verb.startswith("Batch ") and verb.split(" ")[1] in READ_VERBS:
                risk = "read"
            elif first in READ_VERBS:
                risk = "read"
            elif first in DESTRUCTIVE_VERBS:
                risk = "destructive"
            elif first in WRITE_VERBS:
                risk = "write"
            else:
                risk = None  # reported; the generator stops
    verb = verb_of(op)
    irreversible = risk == "destructive" and (
        verb in IRREVERSIBLE_VERBS
        or verb.split(" ")[0] in IRREVERSIBLE_VERBS
        or (key, op) in {("kms", "ScheduleKeyDeletion"), ("sqs", "PurgeQueue"), ("rds", "BacktrackDBCluster")}
    )
    return risk, irreversible


def lower_camel(name):
    return name[0].lower() + name[1:]


def local(sid):
    return sid.split("#", 1)[1]


def build_service(key, model_file, package, display):
    doc = json.load(open(os.path.join(MODELS, model_file + ".json")))
    shapes = doc["shapes"]
    service_id = [k for k, v in shapes.items() if v["type"] == "service"][0]
    service = shapes[service_id]
    straits = service["traits"]
    protocol = [t.split("#")[1] for t in straits if t.startswith("aws.protocols#") and t != "aws.protocols#awsQueryCompatible"][0]
    sdk_id = straits["aws.api#service"]["sdkId"]
    signing = straits.get("aws.auth#sigv4", {}).get("name")
    endpoint_prefix = straits["aws.api#service"].get("endpointPrefix")

    # Every operation of the service, including those reached through resources.
    ops = set(local(o["target"]) for o in service.get("operations", []))
    def walk_resource(rid):
        r = shapes[rid]
        for k in ("create", "put", "read", "update", "delete", "list"):
            if k in r:
                ops.add(local(r[k]["target"]))
        for o in r.get("operations", []) + r.get("collectionOperations", []):
            ops.add(local(o["target"]))
        for sub in r.get("resources", []):
            walk_resource(sub["target"])
    for r in service.get("resources", []):
        walk_resource(r["target"])
    ns = service_id.split("#")[0]

    by_local = {}
    for sid in shapes:
        if sid.startswith(ns + "#"):
            by_local[local(sid)] = sid

    compact = {}
    used = set()
    streams = {sid for sid, v in shapes.items() if "smithy.api#streaming" in v.get("traits", {})}

    def ref(target, member_name=None, owner=None):
        if target.startswith("smithy.api#"):
            prim = local(target)
            if prim == "Unit":
                return None
            if prim == "Document":
                return "d"
            t = prim[0].lower() + prim[1:]
            t = {"primitiveInteger": "integer", "primitiveLong": "long", "primitiveBoolean": "boolean", "primitiveDouble": "double", "primitiveFloat": "float", "primitiveShort": "short", "primitiveByte": "byte"}.get(t, t)
            return PRIMS[t]
        s = shapes[target]
        t = s["type"]
        if target in streams and t == "blob":
            return "S"
        if t in PRIMS:
            return PRIMS[t]
        name = local(target)
        if name not in used:
            used.add(name)
            compact[name] = None  # placeholder for recursion
            compact[name] = shape_def(target)
        return name

    def member_flags(mem, mtarget):
        tr = mem.get("traits", {})
        f = 0
        # Required members are required here too, also where the model marks them
        # clientOptional (EC2, RDS, CloudFormation, CloudWatch: AWS still refuses the call
        # without them). A member with a default, or a token the SDK fills, is optional.
        if (
            "smithy.api#required" in tr
            and "smithy.api#default" not in tr
            and "smithy.api#idempotencyToken" not in tr
        ) or "smithy.api#httpLabel" in tr:
            f |= 1
        tgt_traits = shapes.get(mtarget, {}).get("traits", {})
        if "smithy.api#sensitive" in tgt_traits or "smithy.api#sensitive" in tr:
            f |= 2
        if "smithy.api#deprecated" in tr:
            f |= 4
        if "smithy.api#idempotencyToken" in tr:
            f |= 8
        return f

    def members_of(sid, limit):
        out = []
        for mname, mem in shapes[sid].get("members", {}).items():
            r = ref(mem["target"])
            if r is None:
                continue
            d = text_of(mem.get("traits", {}).get("smithy.api#documentation"), limit)
            entry = [mname, r, member_flags(mem, mem["target"])]
            if d:
                entry.append(d)
            out.append(entry)
        return out

    def shape_def(sid):
        s = shapes[sid]
        t = s["type"]
        if t == "structure":
            out = {"m": members_of(sid, 150)}
            # Required members with a default: the default is sent when the caller leaves
            # them out, as Smithy has clients do (Route 53 EvaluateTargetHealth, SSM Cutoff).
            df = {
                mn: mem["traits"]["smithy.api#default"]
                for mn, mem in s.get("members", {}).items()
                if "smithy.api#required" in mem.get("traits", {})
                and "smithy.api#default" in mem.get("traits", {})
            }
            if df:
                out["df"] = df
            return out
        if t == "union":
            return {"u": members_of(sid, 150)}
        if t in ("list", "set"):
            return {"l": ref(s["member"]["target"])}
        if t == "map":
            return {"k": ref(s["key"]["target"]), "v": ref(s["value"]["target"])}
        if t == "enum":
            return {"e": [m.get("traits", {}).get("smithy.api#enumValue", n) for n, m in s["members"].items()]}
        if t == "intEnum":
            return {"ie": [m["traits"]["smithy.api#enumValue"] for m in s["members"].values()]}
        raise SystemExit(f"unhandled shape type {t} in {sid}")

    op_out = {}
    report_dropped = []
    risks = {}
    for op in sorted(ops):
        sid = by_local[op]
        o = shapes[sid]
        traits = o.get("traits", {})
        if "smithy.api#deprecated" in traits:
            report_dropped.append([op, "deprecated"])
            continue
        inp = o.get("input", {}).get("target")
        out = o.get("output", {}).get("target")
        # Event streams have no JSON answer.
        has_event_stream = False
        for side in (inp, out):
            if side and side != "smithy.api#Unit":
                for mem in shapes[side].get("members", {}).values():
                    if mem["target"] in streams and shapes[mem["target"]]["type"] == "union":
                        has_event_stream = True
        if has_event_stream:
            report_dropped.append([op, "event stream"])
            continue
        in_ref = ref(inp) if inp and inp != "smithy.api#Unit" else None
        out_ref = ref(out) if out and out != "smithy.api#Unit" else None
        risk, irreversible = risk_of(key, op, traits)
        if risk is None:
            UNKNOWN.append(f"{key}.{op} ({verb_of(op)})")
            risk = "write"
        risks[op] = (risk, irreversible)
        pag = traits.get("smithy.api#paginated")
        spag = service["traits"].get("smithy.api#paginated", {})
        entry = {
            "i": in_ref,
            "o": out_ref,
            "d": text_of(traits.get("smithy.api#documentation"), 300),
        }
        if pag is not None:
            merged = {**spag, **pag}
            entry["p"] = {k: v for k, v in merged.items() if k in ("inputToken", "outputToken", "items", "pageSize")}
        text_outputs = [m for (k2, o2, m) in TEXT_BLOB_OUTPUTS if k2 == key and o2 == op]
        if text_outputs:
            entry["tx"] = text_outputs
        op_out[op] = entry

    return {
        "key": key,
        "package": package,
        "display": display,
        "sdkId": sdk_id,
        "protocol": protocol,
        "signingName": signing,
        "endpointPrefix": endpoint_prefix,
        "version": service.get("version"),
        "ops": op_out,
        "shapes": compact,
        "risks": risks,
        "dropped": report_dropped,
        "title": straits.get("smithy.api#title"),
    }


# ---------------------------------------------------------------------------
# TypeScript types

def ts_name(key, name):
    return f"{key[0].upper()}{key[1:]}_{name}"


def ts_ref(key, r, mode, tx=False):
    if r == "s":
        return "string"
    if r == "i" or r == "f":
        return "number"
    if r == "b":
        return "boolean"
    if r == "t":
        return "AwsTimestampInput" if mode == "in" else "string"
    if r == "B":
        if mode == "in":
            return "AwsBlobInput"
        return "AwsBlobOutput"
    if r == "S":
        return "AwsBodyInput" if mode == "in" else "FileOutput"
    if r == "d":
        return "AwsDocument"
    return ts_name(key, r) + ("Input" if mode == "in" else "Output")


def ts_service(svc):
    key = svc["key"]
    lines = []
    def q(name):
        return name if re.match(r"^[A-Za-z_$][A-Za-z0-9_$]*$", name) else json.dumps(name)
    for name, s in sorted(svc["shapes"].items()):
        for mode in ("in", "out"):
            tname = ts_name(key, name) + ("Input" if mode == "in" else "Output")
            if "u" in s and mode == "in":
                # Exactly one member: the others are `?: never`, or TypeScript lets
                # `{ S, N }` match the union of `{ S }` and `{ N }`.
                names = [m[0] for m in s["u"]]
                variants = []
                for m in s["u"]:
                    others = "; ".join(f"{q(o)}?: never" for o in names if o != m[0])
                    variants.append(f"{{ {q(m[0])}: {ts_ref(key, m[1], mode)}{'; ' + others if others else ''} }}")
                lines.append(f"export type {tname} = " + (" | ".join(variants) or "never") + ";")
                continue
            if "m" in s or "u" in s:
                mems = s["m"] if "m" in s else s["u"]
                body = []
                for m in mems:
                    mname, r, flags = m[0], m[1], m[2]
                    opt = "" if (mode == "in" and flags & 1 and "m" in s) else "?"
                    typ = ts_ref(key, r, mode)
                    if mode == "out":
                        typ += " | null"
                    body.append(f"\t{q(mname)}{opt}: {typ};")
                if mode == "out":
                    body.append("\t[key: string]: unknown;")
                lines.append(f"export type {tname} = {{\n" + "\n".join(body) + "\n};")
            elif "l" in s:
                inner = ts_ref(key, s["l"], mode)
                if mode == "out":
                    inner = f"({inner} | null)"
                lines.append(f"export type {tname} = Array<{inner}>;")
            elif "k" in s:
                lines.append(f"export type {tname} = Record<string, {ts_ref(key, s['v'], mode)}{' | null' if mode == 'out' else ''}>;")
            elif "e" in s:
                vals = " | ".join(json.dumps(v) for v in s["e"][:200])
                lines.append(f"export type {tname} = {vals} | (string & {{}});")
            elif "ie" in s:
                lines.append(f"export type {tname} = number;")
    body = "\n".join(lines) + "\n"
    header = ["// Generated by generator/gen.py from AWS's Smithy model; do not edit."]
    if re.search(r"\bFileOutput\b", body):
        header.append("import type { FileOutput } from 'corsair/http';")
    used = [n for n in ("AwsBlobInput", "AwsBlobOutput", "AwsBodyInput", "AwsDocument", "AwsTimestampInput") if re.search(r"\b" + n + r"\b", body)]
    if used:
        header.append("import type { " + ", ".join(used) + " } from '../values';")
    return "\n".join(header) + "\n\n" + body


def kebab(key):
    return re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", key).lower()


def write(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as fh:
        fh.write(content)


def main():
    built = [build_service(*s) for s in SERVICES]
    if UNKNOWN:
        raise SystemExit("no risk level for:\n" + "\n".join(UNKNOWN))
    report = {"services": {}, "total": 0, "verbs": {}}
    ids = []
    for svc in built:
        key = svc["key"]
        model = {
            "ops": svc["ops"],
            "shapes": svc["shapes"],
        }
        js = json.dumps(model, separators=(",", ":"), ensure_ascii=True)
        write(
            os.path.join(OUT, "endpoints", "models", f"{kebab(key)}.ts"),
            "// Generated by generator/gen.py from AWS's Smithy model "
            f"({svc['sdkId']} {svc['version']}); do not edit.\n"
            "// A JSON string: parsed the first time an operation of this service runs.\n"
            f"export const {key}Model = {json.dumps(js, ensure_ascii=True)};\n",
        )
        write(os.path.join(OUT, "endpoints", "types", f"{kebab(key)}.ts"), ts_service(svc))
        report["services"][key] = {"ops": len(svc["ops"]), "dropped": svc["dropped"], "bytes": len(js)}
        report["total"] += len(svc["ops"])
        for op in svc["ops"]:
            ids.append((key, op))
            v = verb_of(op)
            report["verbs"].setdefault(v, set()).add(svc["risks"][op][0])
    report["verbs"] = {k: sorted(v) for k, v in sorted(report["verbs"].items())}

    # services.ts: the table operations and aws.call look services up in.
    rows = []
    for svc in built:
        rows.append(
            "\t" + svc["key"] + ": {\n"
            f"\t\tdisplay: {json.dumps(svc['display'])},\n"
            f"\t\tsdkId: {json.dumps(svc['sdkId'])},\n"
            f"\t\tpackage: {json.dumps(svc['package'])},\n"
            f"\t\tprotocol: {json.dumps(svc['protocol'])},\n"
            f"\t\tsigningName: {json.dumps(svc['signingName'])},\n"
            f"\t\tendpointPrefix: {json.dumps(svc['endpointPrefix'])},\n"
            f"\t\tapiVersion: {json.dumps(svc['version'])},\n"
            "\t},"
        )
    write(
        os.path.join(OUT, "endpoints", "services.ts"),
        "// Generated by generator/gen.py; do not edit.\n"
        "/** The services this plugin has typed operations for, keyed as in operation ids (`s3.listBuckets`). */\n"
        "export const AWS_SERVICES = {\n" + "\n".join(rows) + "\n} as const;\n\n"
        "export type AwsServiceKey = keyof typeof AWS_SERVICES;\n",
    )

    # types.ts: operation id -> input/output types.
    imports = []
    inp_lines = []
    out_lines = []
    for svc in built:
        key = svc["key"]
        imports.append(f"import type * as {key} from './types/{kebab(key)}';")
        for op, e in sorted(svc["ops"].items()):
            oid = f"{key}.{lower_camel(op)}"
            i = f"{key}.{ts_name(key, e['i'])}Input & AwsCallOptions" if e["i"] else "AwsCallOptions"
            o = f"{key}.{ts_name(key, e['o'])}Output" if e["o"] else "AwsEmptyOutput"
            if e.get("tx"):
                o = f"AwsWithText<{o}, {' | '.join(json.dumps(x) for x in e['tx'])}>"
            inp_lines.append(f"\t'{oid}': {i};")
            out_lines.append(f"\t'{oid}': {o};")
    write(
        os.path.join(OUT, "endpoints", "types.ts"),
        "// Generated by generator/gen.py; do not edit.\n"
        "import type { z } from 'zod';\n"
        "import { awsEndpointSchemas } from './catalog';\n"
        "import type { AwsCallInput, AwsCallOutput, AwsRequestInput, AwsRequestOutput } from './generic-types';\n"
        "import type { AwsCallOptions, AwsEmptyOutput, AwsWithText } from './values';\n"
        + "\n".join(imports)
        + "\n\nexport type AwsEndpointInputs = {\n\tcall: AwsCallInput;\n\trequest: AwsRequestInput;\n"
        + "\n".join(inp_lines)
        + "\n};\n\nexport type AwsEndpointOutputs = {\n\tcall: AwsCallOutput;\n\trequest: AwsRequestOutput;\n"
        + "\n".join(out_lines)
        + "\n};\n\nexport type AwsOperationId = keyof AwsEndpointOutputs;\n\n"
        "function lazySchemas(side: 'input' | 'output'): Readonly<Record<AwsOperationId, z.ZodType>> {\n"
        "\tconst record = {} as Record<AwsOperationId, z.ZodType>;\n"
        "\tfor (const [id, entry] of Object.entries(awsEndpointSchemas)) {\n"
        "\t\tObject.defineProperty(record, id, { enumerable: true, get: () => entry[side] });\n"
        "\t}\n"
        "\treturn record;\n"
        "}\n\n"
        "/** Every operation's input schema by id, built when first read. */\n"
        "export const AwsEndpointInputSchemas = lazySchemas('input');\n\n"
        "/** Every operation's output schema by id, built when first read. */\n"
        "export const AwsEndpointOutputSchemas = lazySchemas('output');\n",
    )

    # catalog.ts: endpoint tree, schemas, meta.
    tree = ["export const awsEndpointsNested = {", "\tcall: callOperation,", "\trequest: requestOperation,"]
    schemas = [
        "export const awsEndpointSchemas = {",
        "\tcall: { input: AwsCallInputSchema, output: AwsCallOutputSchema },",
        "\trequest: { input: AwsRequestInputSchema, output: AwsRequestOutputSchema },",
    ]
    meta = [
        "export const awsEndpointMeta = {",
        "\tcall: {",
        "\t\triskLevel: 'destructive',",
        "\t\tdescription: CALL_DESCRIPTION,",
        "\t},",
        "\trequest: {",
        "\t\triskLevel: 'destructive',",
        "\t\tdescription: REQUEST_DESCRIPTION,",
        "\t},",
    ]
    for svc in built:
        key = svc["key"]
        tree.append(f"\t{key}: {{")
        for op, e in sorted(svc["ops"].items()):
            oid = f"{key}.{lower_camel(op)}"
            tree.append(f"\t\t{lower_camel(op)}: op('{oid}'),")
            schemas.append(f"\t'{oid}': awsSchemaEntry('{oid}'),")
            risk, irr = svc["risks"][op]
            desc = e["d"] or f"{svc['display']} {op}."
            meta.append(f"\t'{oid}': {{")
            meta.append(f"\t\triskLevel: '{risk}',")
            if irr:
                meta.append("\t\tirreversible: true,")
            meta.append(f"\t\tdescription: {json.dumps(desc, ensure_ascii=False)},")
            meta.append("\t},")
        tree.append("\t},")
    tree.append("} as const;")
    schemas.append("} as const satisfies RequiredPluginEndpointSchemas<typeof awsEndpointsNested>;")
    meta.append("} as const satisfies RequiredPluginEndpointMeta<typeof awsEndpointsNested>;")
    write(
        os.path.join(OUT, "endpoints", "catalog.ts"),
        "// Generated by generator/gen.py from AWS's Smithy models; do not edit.\n"
        "import type { RequiredPluginEndpointSchemas } from 'corsair/core';\n"
        "import {\n\tAwsCallInputSchema,\n\tAwsCallOutputSchema,\n\tAwsRequestInputSchema,\n\tAwsRequestOutputSchema,\n\tcallOperation,\n\trequestOperation,\n} from './generic';\n"
        "import { createAwsOperation as op } from './operations';\n"
        "import { awsSchemaEntry } from './schema';\n\n"
        "export { awsEndpointMeta } from './meta';\n\n"
        + "\n".join(tree)
        + "\n\n"
        + "\n".join(schemas)
        + "\n",
    )
    write(
        os.path.join(OUT, "endpoints", "meta.ts"),
        "// Generated by generator/gen.py from AWS's Smithy models; do not edit. Risk levels\n"
        "// follow .github/PLUGIN_PR_RULES.md (R8): the operation's verb, then the\n"
        "// per-operation decisions in generator/gen.py's RISK_OVERRIDES. Kept apart from\n"
        "// catalog.ts so operations can read it without importing the tree.\n"
        "import type { RequiredPluginEndpointMeta } from 'corsair/core';\n"
        "import type { awsEndpointsNested } from './catalog';\n"
        "import { CALL_DESCRIPTION, REQUEST_DESCRIPTION } from './descriptions';\n\n"
        + "\n".join(meta)
        + "\n",
    )
    print(json.dumps({k: v for k, v in report.items() if k != "verbs"}, indent=1))
    json.dump(report, open(os.path.join(os.path.dirname(os.path.abspath(MODELS)), "gen-report.json"), "w"), indent=1)


main()
