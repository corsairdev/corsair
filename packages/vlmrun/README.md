# @corsair-dev/vlmrun

Run VLM Run visual agent executions, structured media extraction, and Gateway model requests. Manage files, skills and prediction results.

## Install

```bash
pnpm add @corsair-dev/vlmrun
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agentChat.create` | `vlmrun.api.agentChat.create` | `destructive` | Handle chat completion requests. Supports both authenticated and public (unauthenticated) requests. Guest users are limited to the playground UI path at $0.50/day per IP and browser fingerprint. Authenticated free users are not subject to a daily chat cap after they sign in. |
| `agentExecutions.create` | `vlmrun.api.agentExecutions.create` | `destructive` | Start a paid execution of a selected agent with a prompt and any referenced files. |
| `agentExecutions.get` | `vlmrun.api.agentExecutions.get` | `read` | Get agent execution by ID. |
| `agentExecutions.list` | `vlmrun.api.agentExecutions.list` | `read` | Get all agent executions for the user organization with pagination. |
| `agents.create` | `vlmrun.api.agents.create` | `destructive` | Save an agent definition in the organization for use in later executions. |
| `agents.getModel` | `vlmrun.api.agents.getModel` | `read` | Get model information. The request uses your VLM Run organization key. |
| `agents.list` | `vlmrun.api.agents.list` | `read` | List the configured agents accessible to your organization. |
| `agents.listModels` | `vlmrun.api.agents.listModels` | `read` | List all available models. |
| `agents.lookup` | `vlmrun.api.agents.lookup` | `read` | Find an existing agent using the lookup fields in the request. |
| `artifacts.download` | `vlmrun.api.artifacts.download` | `destructive` | Download a generated file using its object ID and either its chat session ID or agent execution ID. |
| `audio.generate` | `vlmrun.api.audio.generate` | `destructive` | Generate structured prediction for the given audio file. |
| `chats.list` | `vlmrun.api.chats.list` | `read` | List all chat threads for a user. |
| `chats.listMessages` | `vlmrun.api.chats.listMessages` | `read` | Get the chat messages or history for a session. Supports both authenticated and public (unauthenticated) requests. - Authenticated users can access their own chats or public chats - Guest users can only access public chats - Superusers can access any chat - Token-bearing sessions require a matching session_token for non-owner access. |
| `decisions.create` | `vlmrun.api.decisions.create` | `destructive` | Send state and typed questions to a Decision model and receive typed answers with probabilities. |
| `decisions.listModels` | `vlmrun.api.decisions.listModels` | `read` | List models that can answer structured Gateway Decisions requests. |
| `documents.generate` | `vlmrun.api.documents.generate` | `destructive` | Generate structured prediction for the given document. |
| `domains.getSchema` | `vlmrun.api.domains.getSchema` | `read` | Get the JSON schema for a given domain (document.invoice, document.receipt, etc). |
| `domains.list` | `vlmrun.api.domains.list` | `read` | Get the list of supported domains. |
| `embeddings.create` | `vlmrun.api.embeddings.create` | `destructive` | Generate and return embeddings for text or media using a Gateway model. |
| `evaluations.optimize` | `vlmrun.api.evaluations.optimize` | `destructive` | Optimize a skill using evaluation data. Fetches model responses and human corrections for the given skill, runs LLM-based optimization to improve the prompt and JSON schema, and saves a new skill version with the same name. |
| `evaluations.rerun` | `vlmrun.api.evaluations.rerun` | `destructive` | Re-run an evaluation with a different skill. If skill_id is omitted the source skill is optimized first. Returns the skill_id immediately while processing continues in the background. Poll the evaluation run by ID to check completion status. |
| `evaluations.run` | `vlmrun.api.evaluations.run` | `destructive` | Run evaluation with pluggable evaluators (field_accuracy, fuzzy_field_match, llm_judge, equals_expected). Set infer_corrections=true for notes-only feedback. Returns immediately with status=running. Poll by ID for completion. |
| `feedback.list` | `vlmrun.api.feedback.list` | `read` | Get all feedbacks for a specific entity by its ID. |
| `feedback.submit` | `vlmrun.api.feedback.submit` | `write` | Submit feedback for a request, execution, or chat by its ID. |
| `files.createUploadUrl` | `vlmrun.api.files.createUploadUrl` | `destructive` | Generate a presigned URL for file upload. |
| `files.delete` | `vlmrun.api.files.delete` | `destructive` | Delete a file by ID. Only available for Pro and Enterprise users. |
| `files.findByHash` | `vlmrun.api.files.findByHash` | `destructive` | Check if a file exists by its md5 hash. |
| `files.get` | `vlmrun.api.files.get` | `destructive` | Get a file by ID. The request uses your VLM Run organization key. |
| `files.list` | `vlmrun.api.files.list` | `destructive` | Get all files uploaded by the user with pagination. |
| `files.upload` | `vlmrun.api.files.upload` | `destructive` | Upload a file. The request uses your VLM Run organization key. |
| `files.verifyUpload` | `vlmrun.api.files.verifyUpload` | `destructive` | Verify file upload after presigned URL upload. |
| `gatewayChat.create` | `vlmrun.api.gatewayChat.create` | `destructive` | Generate a non-streamed chat completion with a Gateway vision or language model. |
| `gatewayCompletions.get` | `vlmrun.api.gatewayCompletions.get` | `read` | Read usage and cost details for a completion served by the Gateway. |
| `gatewayFiles.get` | `vlmrun.api.gatewayFiles.get` | `destructive` | Get information about a file previously uploaded to the Gateway. |
| `gatewayFiles.upload` | `vlmrun.api.gatewayFiles.upload` | `destructive` | Upload a file to use as a model input in a new Gateway request. |
| `gatewayModels.get` | `vlmrun.api.gatewayModels.get` | `read` | Retrieve capabilities and configuration for a Gateway model ID. |
| `gatewayModels.list` | `vlmrun.api.gatewayModels.list` | `read` | List the model IDs and capabilities available on the VLM Run Gateway. |
| `health.get` | `vlmrun.api.health.get` | `read` | Check the VLM Run Agents service health. |
| `hub.getVersion` | `vlmrun.api.hub.getVersion` | `read` | Read the version and basic metadata of the hosted schema hub. |
| `images.generate` | `vlmrun.api.images.generate` | `destructive` | Generate structured prediction for the given image. |
| `models.list` | `vlmrun.api.models.list` | `read` | Get the list of supported models. |
| `predictions.get` | `vlmrun.api.predictions.get` | `read` | Get prediction JSON by request ID. |
| `predictions.getDomain` | `vlmrun.api.predictions.getDomain` | `read` | Get the domain name and additional info for a prediction by its ID. |
| `predictions.list` | `vlmrun.api.predictions.list` | `read` | Get all predictions uploaded by the user with pagination. |
| `skills.create` | `vlmrun.api.skills.create` | `destructive` | Create a skill from a file, prompt, or chat session. Three creation modes (provide exactly one source): A. file_id: Use an already-uploaded skill zip (must contain SKILL.md). B. prompt (+ optional json_schema): Auto-generate SKILL.md and schema.json, package and upload. C. session_id: Retrieve chat history as the prompt, auto-generate SKILL.md. All modes produce a skill zip stored in GCS and deduplicate by content hash. |
| `skills.get` | `vlmrun.api.skills.get` | `read` | Get a skill by ID. - Authenticated user: can access their org's skills and public skills. - Guest / unauthenticated user: can only access public skills. |
| `skills.getDownloadUrl` | `vlmrun.api.skills.getDownloadUrl` | `destructive` | Get a presigned download URL for a skill zip file. |
| `skills.list` | `vlmrun.api.skills.list` | `read` | List all skills from the database. - Authenticated user: returns their org's skills + public skills. - Guest user: returns public skills only (guest org has no skills). Query parameters: - limit/offset: Pagination controls. - order_by: Sort field (created_at, updated_at, name). Default: created_at. - descending: Sort direction. Default: true. - grouped: When true, returns only the latest version of each skill name. |
| `skills.lookup` | `vlmrun.api.skills.lookup` | `read` | Lookup a skill by ID, name, or name+version. |
| `skills.update` | `vlmrun.api.skills.update` | `destructive` | Create a new version of an existing skill. This creates a NEW database record with: - A new unique ID - The same name as the original skill - A new auto-generated version (format: YYYYMMDD-<8-char-sha256>) Workflow: 1. Upload new skill zip via POST /v1/files -> get file_id 2. Call this endpoint with the original skill_id and new file_id to create a new version. |
| `transcriptions.create` | `vlmrun.api.transcriptions.create` | `destructive` | Upload a supported audio file and transcribe spoken audio with a Gateway model. |
| `videos.generate` | `vlmrun.api.videos.generate` | `destructive` | Generate structured prediction for the given video file. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/vlmrun

## License

Apache-2.0
