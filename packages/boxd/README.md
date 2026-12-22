# boxd plugin for Corsair

Create, run, hibernate, fork and snapshot [boxd](https://boxd.sh?ref=corsair)
machines from Corsair. A boxd machine is a full Ubuntu 24.04 VM (user `boxd`
with sudo, Docker, Node, Python, Go and git) with a persistent disk and a
public HTTPS URL, so an agent can run code or tests in a fresh machine, keep it
hibernated between tasks and delete it after.

The plugin wraps boxd's official TypeScript SDK
([`@boxd-sh/sdk` on npm](https://www.npmjs.com/package/@boxd-sh/sdk)), which
talks gRPC to boxd, so it runs on Node 20 or newer. The SDK is imported the
first time an operation runs.

## Install and configure

```bash
pnpm add @corsair-dev/boxd
```

Create an API key with `boxd auth keys create <name> --org <org>` (or in the
boxd console) and store it as the account's API key. For a single key you can
pass it directly:

```ts
import { boxd } from '@corsair-dev/boxd';

const plugin = boxd({
	key: process.env.BOXD_API_KEY,
	region: 'fra', // optional: "fra", "nyc", ...
	org: 'acme', // optional: defaults to the key's own org
});
```

Every call builds its own SDK client from those values and closes it
afterwards. The host process's `BOXD_API_KEY`, `BOXD_TOKEN`, `BOXD_BASE_URL`
and `BOXD_REGION` are not used for an account. Each operation also takes
`region`, and `machines.list`, `machines.create` and `snapshots.list`, `get` and
`delete` take `org`; both win over the plugin options.

## Operations (35)

| Group | Ops | What |
| --- | ---: | --- |
| `machines` | 14 | list, get, create (fresh or `fromSnapshot`), delete, start, stop, pause, resume, hibernate, wake, fork, waitUntilReady, updateLabels, exec |
| `files` | 6 | upload, download (text or base64), list, stat, makeDirectory, remove |
| `snapshots` | 4 | list, get, create, delete |
| `proxies` | 4 | list, create, setPort, delete: HTTPS routes `https://<name>.<machine>.boxd.sh` to a port in the machine |
| `ports` | 3 | list, expose, unexpose: raw TCP/UDP forwards on a public port |
| `checkpoints` | 4 | list, create, restore, delete: save one machine and put it back in place |

- `machines.create` makes an isolated machine unless it gets
  `isolated: false`, and `create`, `fork`, `start` and `wake` wait until the
  machine answers a command unless `waitUntilReady` is false.
- `machines.exec` runs a shell line or an argv array with `env` and `cwd`,
  returns the exit code, stdout and stderr (each capped at `maxOutputBytes`),
  and ends the command after `timeoutMs` (5 minutes by default, 30 at most).
- A running machine bills. Creating, forking, starting, waking, resuming and
  running commands are marked `destructive`, like stop, every delete and
  `snapshots.create` (saving over a name changes what later restores get).
  Hibernating keeps memory and processes on disk without using compute.
  `checkpoints.restore` (everything since the checkpoint is lost),
  `proxies.delete` and `ports.unexpose` are `destructive` too.
- A named route from `proxies.create` answers once its TLS certificate is
  issued (about 15 seconds) and has no bot protection, so API clients and
  webhooks reach it. The machine's default URL keeps its bot protection
  (`botProtection` on a machine).

Errors are core `ApiError`s with an HTTP-like status: 401 for a wrong key,
404 for a missing machine, snapshot or path, 409 for a machine in the wrong
state (exec on a stopped machine, resume on a running one), 413 for a download
over `maxBytes`, 429 for rate limits and quotas, 504 for an exec timeout.
When a machine was made but the wait for it to be ready failed, the error
carries its `machineId`. Only reads are retried (a connection failure, a plain
rate limit); writes and multi-step operations are sent once.

## Tests

```bash
pnpm --filter @corsair-dev/boxd test          # mocked, no network
BOXD_API_KEY=... pnpm --filter @corsair-dev/boxd test:live
```

The live suite makes four isolated machines of the default size in
`BOXD_LIVE_REGION` (default `fra`): one for most steps, one restored from a
snapshot of it, one fork, and one through `createCorsair`. It deletes each
one in its own step and deletes the snapshot at the end
(`BOXD_LIVE_KEEP_SNAPSHOT=1` keeps it). A machine a failed run leaves behind
is hibernated and its id printed. A run takes about two minutes.
