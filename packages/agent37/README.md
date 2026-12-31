# @corsair-dev/agent37

Agent37 plugin for Corsair: create, run, sleep, fork and save persistent Linux sandboxes and VMs.

## Install

```bash
pnpm add @corsair-dev/agent37
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `files.read` | `agent37.api.files.read` | `read` | Read a file of up to 380,000 bytes. It wakes a sleeping sandbox. |
| `files.write` | `agent37.api.files.write` | `write` | Write a file of up to 380,000 bytes. It makes missing folders and replaces a file that exists. It wakes a sleeping sandbox. |
| `ports.publish` | `agent37.api.ports.publish` | `write` | Give a port of a sandbox a public HTTPS URL. Anyone with the URL can reach the port, and a request to it wakes a sleeping sandbox. |
| `sandboxes.create` | `agent37.api.sandboxes.create` | `destructive` | Create a sandbox from a template and wait until it runs. It is billed until you delete it. |
| `sandboxes.delete` | `agent37.api.sandboxes.delete` | `destructive` | Delete a sandbox with its files, memory and backups. It cannot be brought back. |
| `sandboxes.exec` | `agent37.api.sandboxes.exec` | `destructive` | Run a shell command and get its exit code, stdout and stderr. It wakes a sleeping sandbox. |
| `sandboxes.fork` | `agent37.api.sandboxes.fork` | `destructive` | Copy a sandbox with its files into a second one and wait until it runs. Running programs are not copied. The copy is billed until you delete it. |
| `sandboxes.get` | `agent37.api.sandboxes.get` | `read` | Get one sandbox: status, size, template, URL and public ports. |
| `sandboxes.list` | `agent37.api.sandboxes.list` | `read` | List the sandboxes of the workspace. |
| `sandboxes.restart` | `agent37.api.sandboxes.restart` | `destructive` | Restart a running or sleeping sandbox. Files are kept. Memory and running programs are lost. |
| `sandboxes.sleep` | `agent37.api.sandboxes.sleep` | `write` | Put a running sandbox to sleep. Files, memory and programs are kept. A command, a request to its URL or sandboxes.start wakes it. |
| `sandboxes.start` | `agent37.api.sandboxes.start` | `destructive` | Start a stopped sandbox or wake a sleeping one, and wait until it runs. Compute is billed from then on. |
| `sandboxes.stop` | `agent37.api.sandboxes.stop` | `destructive` | Stop a sandbox until sandboxes.start. Files are kept. Memory and running programs are lost: use sandboxes.sleep to keep them. |
| `templates.create` | `agent37.api.templates.create` | `destructive` | Save the files of a sandbox as a template and wait until it is ready. Its storage is billed until you delete it in Agent37. A name that exists gets a new revision. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/agent37

## License

Apache-2.0
