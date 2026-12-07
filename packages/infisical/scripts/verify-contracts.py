"""Verify every supported REST binding with synthetic requests and responses.
Run `pnpm --filter @corsair-dev/infisical... build` to build the plugin and its
workspace dependencies, including corsair/core. Pass the published OpenAPI JSON as argv[1].
No credentials or network access are used by this test.
"""

import json
import runpy
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
route = runpy.run_path(str(ROOT / "scripts" / "generate-contracts.py"))["route"]
uid = "00000000-0000-4000-8000-000000000001"

RESOURCES = (
    "/api/v4/secrets",
    "/api/v2/folders",
    "/api/v2/secret-imports",
    "/api/v1/projects/{projectId}/environments",
    "/api/v1/projects/{projectId}/tags",
    "/api/v2/secret-rotations",
    "/api/v1/secret-syncs",
)
EXISTING = {
    "listSecretsV4": "secrets.list",
    "getSecretByNameV4": "secrets.get",
    "getSecretByIdV4": "secrets.getById",
    "createSecretV4": "secrets.create",
    "updateSecretV4": "secrets.update",
    "deleteSecretV4": "secrets.delete",
    "listSecretFolders": "folders.list",
    "getSecretFolderById": "folders.get",
    "createSecretFolder": "folders.create",
    "updateSecretFolder": "folders.update",
    "deleteSecretFolder": "folders.delete",
    "listSecretImports": "imports.list",
    "getSecretImport": "imports.get",
    "createSecretImport": "imports.create",
    "updateSecretImport": "imports.update",
    "deleteSecretImport": "imports.delete",
}


def sample(s, k=""):
    if s.get("enum"):
        return s["enum"][0]
    if "anyOf" in s:
        return sample(next((x for x in s["anyOf"] if "not" not in x), {}), k)
    if "allOf" in s:
        return {k: v for x in s["allOf"] for k, v in sample(x).items()}
    if s.get("type") == "object":
        return {k: sample(s["properties"][k], k) for k in s.get("required", [])}
    if s.get("type") == "array":
        return [
            sample(s.get("items", {}), k[:-1])
            for _ in range(max(1, s.get("minItems", 0)))
        ]
    if s.get("type") == "boolean":
        return False
    if s.get("type") in ("number", "integer"):
        return max(1, s.get("minimum", 0) + int(bool(s.get("exclusiveMinimum"))))
    if s.get("format") == "uuid":
        return uid
    if s.get("format") == "email":
        return "operator@example.org"
    if s.get("format") == "uri":
        return "https://example.org"
    if s.get("format") == "date-time":
        return "2026-01-01T00:00:00Z"
    pat = s.get("pattern", "")
    if pat.startswith("^org"):
        return "org-test"
    if pat == r"^\d+$":
        return "123"
    if pat.startswith("^\\/") or "path" in k.lower():
        return "/billing"
    if pat.startswith("[!@"):
        return "_"
    if k.lower().endswith("id"):
        return uid[: s.get("maxLength", len(uid))]
    if k in ["color"]:
        return "#389879"
    if k in ["sourceEnvironment", "environment", "envSlug"]:
        return "dev"
    if k == "destinationEnvironment":
        return "staging"
    if k in ["username1", "username2", "username"]:
        return "billing_" + k
    if k.lower().startswith("secretkey") or k == "secretName":
        return "API_URL"
    if k == "secretValue":
        return "https://example.org"
    if k == "initialSyncBehavior":
        return "import-prioritize-source"
    if k in ["name", "slug", "rotationName", "syncName", "tagSlug"]:
        return "billing"
    if s.get("type", "unknown") == "string":
        return ("sample" + ("x" * s.get("minLength", 0)))[: s.get("maxLength", 50)]
    if s.get("nullable"):
        return None
    return {}


def fixtures(spec):
    for path, entry in spec["paths"].items():
        for method, op in entry.items():
            if method not in {"get", "post", "put", "delete", "patch"}:
                continue
            if not any(
                path == prefix or path.startswith(prefix + "/") for prefix in RESOURCES
            ):
                continue
            name = EXISTING.get(op.get("operationId"))
            selector = provider = None
            if not name:
                match = route(path, method, op)
                if not match:
                    raise ValueError(f"No SDK method for {method.upper()} {path}")
                name, _, selector, provider = match
            body_schema = (
                op.get("requestBody", {})
                .get("content", {})
                .get("application/json", {})
                .get("schema")
            )
            body = sample(body_schema) if body_schema else None
            args = {**({selector: provider} if selector else {}), **(body or {})}
            url = path
            query = {}
            for param in op.get("parameters", []):
                key = param["name"]
                value = sample(param["schema"], key)
                if set(param["schema"].get("enum", [])) == {"true", "false"}:
                    value = False
                if param["in"] == "path":
                    url = url.replace("{" + key + "}", str(value))
                elif param["in"] == "query":
                    query[key] = value
                args["folderId" if name == "folders.get" and key == "id" else key] = (
                    value
                )
            status, response = next(
                (int(code), response)
                for code, response in op["responses"].items()
                if code.startswith("2")
            )
            fixture = {
                "name": name,
                "method": method.upper(),
                "path": url,
                "query": query,
                "body": body,
                "input": args,
                "status": status,
            }
            if status not in (204, 205) and response.get("content"):
                fixture["output"] = sample(
                    response["content"]["application/json"]["schema"]
                )
            yield fixture
            # A true deletion flag has different effects; exercise each flag independently.
            for flag in (
                "hardDelete",
                "deleteSecrets",
                "revokeGeneratedCredentials",
                "removeSecrets",
            ):
                if query.get(flag) is False:
                    yield {
                        **fixture,
                        "query": {**query, flag: True},
                        "input": {**args, flag: True},
                    }


if __name__ == "__main__":
    spec = json.loads(Path(sys.argv[1]).read_text())
    subprocess.run(
        ["node", str(ROOT / "scripts" / "verify-contracts.mjs")],
        input=json.dumps(list(fixtures(spec))),
        text=True,
        check=True,
    )
