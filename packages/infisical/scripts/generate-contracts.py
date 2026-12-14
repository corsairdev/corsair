"""Regenerate with python scripts/generate-contracts.py <Infisical /api/docs/json file>.

Only current routes from the seven supported resource groups are considered.
Provider-specific operations share a public method when they have the same wire
layout. The selector is validated before it can become part of a URL.
"""

import json
import re
import subprocess
import sys
from collections import defaultdict
from itertools import product
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCHEMAS = ROOT / "endpoints" / "generated.ts"
NAMES = {
    "createManySecretsV4": "secrets.createMany",
    "updateManySecretsV4": "secrets.updateMany",
    "deleteManySecretsV4": "secrets.deleteMany",
    "moveSecretsV4": "secrets.move",
    "duplicateSecretV4": "secrets.duplicate",
    "getSecretReferencesV4": "secrets.getReferenceDependencies",
    "getSecretReferenceTreeV4": "secrets.getReferenceTree",
    "moveSecretFolder": "folders.move",
    "updateSecretFoldersBatch": "folders.updateMany",
    "getRawSecretsFromImports": "imports.getSecrets",
    "getEnvironmentById": "environments.get",
    "getEnvironmentBySlug": "environments.getBySlug",
    "createEnvironment": "environments.create",
    "updateEnvironment": "environments.update",
    "deleteEnvironment": "environments.delete",
    "restoreEnvironment": "environments.restore",
    "createSecretTag": "tags.create",
    "updateSecretTag": "tags.update",
    "deleteSecretTag": "tags.delete",
    "getSecretTagById": "tags.get",
    "getSecretTagBySlug": "tags.getBySlug",
    "listSecretTags": "tags.list",
}
ACTIONS = {
    "sync-secrets": "sync",
    "import-secrets": "importSecrets",
    "remove-secrets": "removeSecrets",
    "generated-credentials": "getGeneratedCredentials",
    "rotate-secrets": "rotate",
    "check-credentials": "checkCredentials",
    "reconcile": "reconcile",
    "move": "move",
}
FAMILIES = {
    "/api/v1/secret-syncs": ("syncs", "destination"),
    "/api/v2/secret-rotations": ("rotations", "rotationType"),
}
METHODS = {"get", "post", "delete", "patch", "put"}


def js(value):
    return json.dumps(value, ensure_ascii=True, separators=(",", ":"))


def ident(value):
    return "".join(
        word[:1].upper() + word[1:] for word in re.findall(r"[A-Za-z0-9]+", value)
    )


def route(path, method, operation):
    for base, (group, selector) in FAMILIES.items():
        if path == base:
            return group + ".list", path, None, None
        if not path.startswith(base + "/"):
            continue
        provider, *tail = path[len(base) + 1 :].split("/")
        if provider == "options":
            return group + ".listOptions", path, None, None
        if not tail:
            action = {"get": "listByProvider", "post": "create"}[method]
        elif tail[-1].endswith("Name}"):
            action = "getByName"
        elif tail[-1].endswith("Id}"):
            action = {"get": "get", "patch": "update", "delete": "delete"}[method]
        else:
            action = ACTIONS[tail[-1]]
        return (
            group + "." + action,
            base + "/{" + selector + "}" + ("/" + "/".join(tail) if tail else ""),
            selector,
            provider,
        )
    name = NAMES.get(operation.get("operationId"))
    if name:
        return name, path, None, None
    return None


def union(values):
    unique = list(dict.fromkeys(values))
    return unique[0] if len(unique) == 1 else "z.union([" + ", ".join(unique) + "])"


def combined_object_shape(parts):
    """Flatten an allOf of named fields before closing each complete request variant.

    Infisical splits AWS and Octopus configuration across a shared object and
    closed alternatives. Closing either fragment on its own rejects sibling keys.
    Schemas with explicit maps must keep their dynamic keys.
    """
    branches = []
    for combination in product(*(part.get("anyOf", [part]) for part in parts)):
        if not all(
            part.get("type") == "object"
            and part.get("properties")
            and part.get("additionalProperties") in (None, False)
            for part in combination
        ) or not any(part.get("additionalProperties") is False for part in combination):
            return None
        properties, required = {}, []
        for part in combination:
            for key, field in part["properties"].items():
                if key in properties and properties[key] != field:
                    field = {"allOf": [properties[key], field]}
                properties[key] = field
            required.extend(part.get("required", []))
        branches.append(
            {
                "type": "object",
                "properties": properties,
                "required": list(dict.fromkeys(required)),
                "additionalProperties": False,
            }
        )
    return branches[0] if len(branches) == 1 else {"anyOf": branches}


class Schemas:
    def __init__(self):
        self.expressions = {}
        self.lines = []
        self.names = set()

    def named(self, name, expr):
        if expr in self.expressions:
            return self.expressions[expr]
        preferred = name[:1].lower() + name[1:]
        key = preferred
        n = 1
        while key in self.names:
            n += 1
            key = preferred + str(n)
        self.names.add(key)
        self.expressions[expr] = key
        self.lines.append(f"const {key} = {expr};")
        return key

    def emit(self, s, name, mode, *, open_object=False):
        if s.get("nullable"):
            return (
                self.emit(
                    {k: v for k, v in s.items() if k != "nullable"},
                    name,
                    mode,
                    open_object=open_object,
                )
                + ".nullable()"
            )
        if s.get("pathSegment"):
            bounds = {
                key: value
                for key, value in s.items()
                if key in ("minLength", "maxLength", "pattern")
            }
            return (
                "pathSegment.pipe("
                + self.emit({"type": "string", **bounds}, name, mode)
                + ")"
                if bounds
                else "pathSegment"
            )
        if "enum" in s:
            vals = s["enum"]
            if len(vals) == 1:
                return "z.literal(" + js(vals[0]) + ")"
            if all(isinstance(v, str) for v in vals):
                return "z.enum(" + js(vals) + ")"
            return union(["z.literal(" + js(v) + ")" for v in vals])
        if "not" in s:
            assert s["not"] == {}
            return "z.never()"
        if "anyOf" in s:
            return self.named(
                name,
                union(
                    [
                        self.emit(
                            x,
                            name + "Variant" + str(i + 1),
                            mode,
                            open_object=open_object,
                        )
                        for i, x in enumerate(s["anyOf"])
                    ]
                ),
            )
        if "allOf" in s:
            combined = combined_object_shape(s["allOf"])
            if combined:
                return self.emit(combined, name, mode)
            left, right = s["allOf"]
            return self.named(
                name,
                "z.intersection("
                + self.emit(left, name + "Left", mode, open_object=True)
                + ", "
                + self.emit(right, name + "Right", mode, open_object=True)
                + ")",
            )
        kind = s.get("type")
        if kind == "object":
            props = s.get("properties", {})
            extra = s.get("additionalProperties")
            if not props and extra is not False:
                return (
                    "z.record(z.string(), "
                    + self.emit(
                        extra if isinstance(extra, dict) else {}, name + "Value", mode
                    )
                    + ")"
                )
            fields = []
            for k, sub in props.items():
                val = self.emit(sub, name + ident(k), mode)
                fields.append(
                    js(k)
                    + ": "
                    + val
                    + ("" if k in s.get("required", []) else ".optional()")
                )
            ctor = (
                "looseObject"
                if mode == "output" or open_object or extra is not False
                else "strictObject"
            )
            expr = "z." + ctor + "({" + ", ".join(fields) + "})"
            if isinstance(extra, dict):
                expr += ".catchall(" + self.emit(extra, name + "Extra", mode) + ")"
            return self.named(name, expr)
        if kind == "array":
            expr = "z.array(" + self.emit(s["items"], name + "Item", mode) + ")"
        elif kind == "string":
            expr = "z.string()"
            if mode == "input":
                fmt = s.get("format")
                if fmt in ("uuid", "email", "uri", "date-time"):
                    expr = {
                        "uuid": "z.uuid()",
                        "email": "z.email()",
                        "uri": "z.url()",
                        "date-time": "z.iso.datetime({ offset: true })",
                    }[fmt]
                if s.get("pattern"):
                    expr += ".regex(new RegExp(" + js(s["pattern"]) + "))"
        elif kind in ("integer", "number", "boolean"):
            expr = {
                "integer": "z.number().int()",
                "number": "z.number()",
                "boolean": "z.boolean()",
            }[kind]
        elif kind is None:
            return "unspecifiedValue"
        else:
            raise ValueError(s)
        for k, fn in (
            ("minLength", "min"),
            ("maxLength", "max"),
            ("minItems", "min"),
            ("maxItems", "max"),
            ("minimum", "min"),
            ("maximum", "max"),
        ):
            if k in s:
                if k == "minimum" and s.get("exclusiveMinimum"):
                    fn = "gt"
                expr += f".{fn}({s[k]})"
        return expr


class Types(Schemas):
    """Name shared OpenAPI types so SDK declarations stay small for TypeScript clients."""

    def named(self, name, expr):
        if expr in self.expressions:
            return self.expressions[expr]
        key = ident(name)
        n = 1
        while key in self.names:
            n += 1
            key = ident(name) + str(n)
        self.names.add(key)
        self.expressions[expr] = key
        self.lines.append(f"type {key} = {expr};")
        return key

    def emit(self, s, name, mode):
        if s.get("nullable"):
            return (
                "("
                + self.emit({k: v for k, v in s.items() if k != "nullable"}, name, mode)
                + " | null)"
            )
        if "enum" in s:
            return "(" + " | ".join(js(x) for x in s["enum"]) + ")"
        if "allOf" in s:
            combined = combined_object_shape(s["allOf"])
            if combined:
                return self.emit(combined, name, mode)
        for key, join in [("anyOf", " | "), ("allOf", " & ")]:
            if key in s:
                return self.named(
                    name,
                    join.join(
                        self.emit(x, name + "Variant" + str(i + 1), mode)
                        for i, x in enumerate(s[key])
                    ),
                )
        if "not" in s:
            return "never"
        kind = s.get("type")
        if kind == "object":
            props = s.get("properties", {})
            fields = [
                js(k)
                + ("" if k in s.get("required", []) else "?")
                + ": "
                + self.emit(v, name + ident(k), mode)
                + ";"
                for k, v in props.items()
            ]
            extra = s.get("additionalProperties")
            if extra is not False:
                fields.append(
                    "[key: string]: "
                    + self.emit(
                        extra if isinstance(extra, dict) else {}, name + "Value", mode
                    )
                    + ";"
                )
            return self.named(name, "{ " + " ".join(fields) + " }")
        if kind == "array":
            return "Array<" + self.emit(s["items"], name + "Item", mode) + ">"
        return {
            "integer": "number",
            "number": "number",
            "string": "string",
            "boolean": "boolean",
            None: "string" if s.get("pathSegment") else "UnspecifiedApiValue",
        }[kind]


def success(operation):
    responses = [
        (int(code), response)
        for code, response in operation["responses"].items()
        if code.startswith("2")
    ]
    [(status, response)] = responses
    if status in (204, 205) or not response.get("content"):
        return status, None
    return status, response["content"]["application/json"]["schema"]


def generate(spec):
    groups = defaultdict(list)
    for path, entry in spec["paths"].items():
        for method, op in entry.items():
            if method not in METHODS:
                continue
            match = route(path, method, op)
            if match:
                name, pattern, selector, provider = match
                groups[name].append((pattern, method, selector, provider, op))
    assert set(NAMES.values()) <= groups.keys()
    schemas = Schemas()
    types = Types()
    records = []
    for name, variants in sorted(groups.items()):
        pattern, method, selector, _, _ = variants[0]
        inputs, outputs = {}, {}
        form_props = defaultdict(list)
        form_required = None
        input_types, output_types = {}, []
        layouts = set()
        for _, _, _, provider, op in variants:
            body = (
                op.get("requestBody", {})
                .get("content", {})
                .get("application/json", {})
                .get("schema", {})
            )
            assert body.get("type", "object") == "object"
            props = {}
            required = []
            query = []
            for par in op.get("parameters", []):
                key = par["name"]
                schema = par["schema"]
                if par["in"] == "query":
                    query.append(key)
                    if set(schema.get("enum", [])) == {"true", "false"}:
                        schema = {"type": "boolean"}
                elif par["in"] == "path":
                    if schema.get("format") != "uuid":
                        schema = {**schema, "pathSegment": True}
                else:
                    raise ValueError(par)
                props[key] = schema
                if par.get("required"):
                    required.append(key)
            assert not props.keys() & body.get("properties", {}).keys()
            props.update(body.get("properties", {}))
            required += body.get("required", [])
            for key, prop in props.items():
                form_props[key].append(prop)
            form_required = (
                set(required)
                if form_required is None
                else form_required.intersection(required)
            )
            label = ident(name) + ident(provider or "")
            input_schema = {
                "type": "object",
                "properties": props,
                "required": required,
                "additionalProperties": False,
            }
            inp = schemas.emit(input_schema, label + "Input", "input")
            input_type = types.emit(input_schema, label + "Input", "input")
            input_types[provider] = input_type
            _, response_schema = success(op)
            if response_schema is None:
                # Also accept an empty text response from older credential-check endpoints.
                if name == "rotations.checkCredentials":
                    output_types.append('"" | undefined')
                    out = 'z.union([z.literal(""), z.undefined()])'
                else:
                    output_types.append("undefined")
                    out = "z.undefined()"
            else:
                output_types.append(
                    types.emit(response_schema, label + "Output", "output")
                )
                out = schemas.emit(response_schema, label + "Output", "output")
            inputs[provider] = inp
            outputs[provider] = out
            layouts.add((tuple(sorted(query)), bool(body)))
        assert len(layouts) == 1 and all(
            (v[0], v[1], v[2]) == (pattern, method, selector) for v in variants
        )
        query, has_body = layouts.pop()
        public_types = []
        input_variants = []
        for shape in dict.fromkeys(inputs.values()):
            providers = [p for p, v in inputs.items() if v == shape]
            base_type = input_types[providers[0]]
            public_types.append(
                base_type
                + (
                    " & { "
                    + selector
                    + ": "
                    + " | ".join(js(p) for p in providers)
                    + " }"
                    if selector
                    else ""
                )
            )
            if selector:
                enum = "z.enum(" + js(providers) + ")"
                shape = schemas.named(
                    ident(name) + "Args",
                    shape + ".extend({" + selector + ": " + enum + "})",
                )
            input_variants.append(shape)
        inp = (
            union(input_variants)
            if len(input_variants) == 1
            else "z.discriminatedUnion("
            + js(selector)
            + ", ["
            + ", ".join(input_variants)
            + "])"
        )
        if len(input_variants) > 1:
            # Hub's form renderer displays only the first member of a top-level union.
            # Keep the selector and all configuration fields visible while enforcing the exact variant.
            catalog = {}
            for key, choices in form_props.items():
                if {ch.get("type") for ch in choices} == {"integer", "number"}:
                    catalog[key] = {"type": "number"}
                elif any(
                    "properties" in ch or "anyOf" in ch or "allOf" in ch
                    for ch in choices
                ) and not all(ch == choices[0] for ch in choices):
                    catalog[key] = {"type": "object", "additionalProperties": True}
                else:
                    catalog[key] = choices[0]
            catalog[selector] = {"type": "string", "enum": list(inputs)}
            form = schemas.emit(
                {
                    "type": "object",
                    "properties": catalog,
                    "required": sorted(form_required | {selector}),
                    "additionalProperties": False,
                },
                ident(name) + "Form",
                "input",
            )
            inp = "providerForm(" + form + ", " + inp + ")"
        out = union(outputs.values())
        risk = (
            "read"
            if method == "get" or name == "rotations.checkCredentials"
            else "write"
        )
        if (
            method == "delete"
            or name
            in ("syncs.create", "syncs.update", "rotations.create", "rotations.update")
            or name.split(".")[1]
            in (
                "move",
                "duplicate",
                "rotate",
                "reconcile",
                "sync",
                "removeSecrets",
                "importSecrets",
                "deleteMany",
            )
        ):
            risk = "destructive"
        specific = ""
        if selector and len(set(outputs.values())) > 1:
            specific = (
                ", outputByProvider: { selector: "
                + js(selector)
                + ", schemas: { "
                + ", ".join(
                    js(provider) + ": " + shape for provider, shape in outputs.items()
                )
                + " } }"
            )
        records.append(
            (
                name,
                inp,
                out,
                method,
                pattern,
                query,
                has_body,
                risk,
                selector,
                specific,
                " | ".join(public_types),
                " | ".join(dict.fromkeys(output_types)),
            )
        )
    single_writes = spec["paths"]["/api/v4/secrets/{secretName}"]
    write_bodies = {}
    for action, method in (("create", "post"), ("update", "patch")):
        body = single_writes[method]["requestBody"]["content"]["application/json"][
            "schema"
        ]
        write_bodies[action] = schemas.emit(
            body, "SingleSecret" + ident(action) + "Body", "input"
        )
    header = "// Generated from Infisical's published OpenAPI document by scripts/generate-contracts.py.\n"
    type_lines = [
        header,
        "// Infisical leaves conflict payloads and reference-tree children unconstrained in OpenAPI.",
        "type UnspecifiedApiValue = unknown;",
        "",
        *types.lines,
        "",
        "export type ExpandedInputs = {",
        *[f"  {js(r[0])}: {r[-2]};" for r in records],
        "};",
        "export type ExpandedOutputs = {",
        *[f"  {js(r[0])}: {r[-1]};" for r in records],
        "};",
        "",
    ]
    (ROOT / "endpoints" / "generated-types.ts").write_text("\n".join(type_lines))
    lines = [
        header,
        "import type { WireContract } from './wire';",
        "import { providerForm } from './wire';",
        "import type { ExpandedInputs, ExpandedOutputs } from './generated-types';",
        "import { z } from 'zod';",
        "import { pathSegment } from './path-segment';",
        "",
        "// OpenAPI leaves these response values unspecified. Discovery forms also accept provider-defined",
        "// fields here until the selected destination or rotation schema validates them.",
        "const unspecifiedValue = z.unknown();",
        "",
        *schemas.lines,
        "",
        "export const singleSecretWriteBodies = { "
        + ", ".join(f"{action}: {schema}" for action, schema in write_bodies.items())
        + " };",
        "",
        "export const expandedContracts: { [K in keyof ExpandedInputs]: WireContract<ExpandedInputs[K], ExpandedOutputs[K]> } = {",
    ]
    for (
        name,
        inp,
        out,
        method,
        pattern,
        query,
        has_body,
        risk,
        selector,
        specific,
        _,
        _,
    ) in records:
        lines.append(
            f"  {js(name)}: {{ input: {inp}, output: {out}, method: {js(method.upper())}, url: {js(pattern)}, query: {js(query)}, body: {js(has_body)}, riskLevel: {js(risk)}{specific} }},"
        )
    lines += ["} as const;", ""]
    SCHEMAS.write_text("\n".join(lines))
    # Use the worktree’s pinned formatter so the checked-in output is reproducible.
    subprocess.run(
        [
            str(ROOT.parents[1] / "node_modules" / ".bin" / "biome"),
            "check",
            "--write",
            str(SCHEMAS),
            str(ROOT / "endpoints" / "generated-types.ts"),
        ],
        check=True,
    )
    print(
        f"{len(records)} SDK methods for {sum(map(len, groups.values()))} additional REST operations"
    )


if __name__ == "__main__":
    generate(json.loads(Path(sys.argv[1]).read_text()))
