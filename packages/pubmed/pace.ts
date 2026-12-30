import { mkdir, readdir, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

// NCBI's unauthenticated quota is per IP, across tenants. Atomic directory
// creation coordinates even independent Node processes sharing this tmpdir.
// Half-second slots allow at most three starts in any rolling second.
export async function pace() {
	const directory = tmpdir();
	const name = 'corsair-pubmed-' + (process.getuid?.() ?? 'user') + '-';
	const prefix = join(directory, name);
	// The previous worker may have exited before its unref'd timer ran.
	// Only remove empty, expired slots. Never follow links or recurse.
	const cutoff = Math.floor(Date.now() / 500) - 3;
	// Listing is optional on write/search-only temp directories. Acquiring a slot is mandatory.
	const entries = await readdir(directory, { withFileTypes: true }).catch(
		(error: NodeJS.ErrnoException) => {
			if (error.code === 'EACCES' || error.code === 'EPERM') return [];
			throw error;
		},
	);
	for (const entry of entries) {
		if (!entry.isDirectory() || !entry.name.startsWith(name)) continue;
		const suffix = entry.name.slice(name.length);
		if (/^\d+$/.test(suffix) && Number(suffix) < cutoff)
			await rmdir(join(directory, entry.name)).catch(() => {});
	}
	for (;;) {
		const slot = Math.floor(Date.now() / 500);
		const path = prefix + slot;
		try {
			await mkdir(path, { mode: 0o700 });
			setTimeout(() => {
				void rmdir(path).catch(() => {});
			}, 1500).unref();
			if (Math.floor(Date.now() / 500) === slot) return;
		} catch (error) {
			if (
				!(
					typeof error === 'object' &&
					error !== null &&
					'code' in error &&
					error.code === 'EEXIST'
				)
			)
				throw error;
			await wait(Math.max(1, (slot + 1) * 500 - Date.now()));
		}
	}
}
