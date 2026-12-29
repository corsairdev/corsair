import { randomBytes, randomInt, randomUUID } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zotero } from './index';

async function stored(key: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'zotero');
		const { zotero: account } = createCorsair({
			plugins: [zotero()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const { result } = await account.api.keys.current({});
		if (!result.access.user?.library)
			throw new Error(
				'A key with personal library read permission is required.',
			);
		return {
			api: account.api,
			scope: { libraryType: 'user' as const, libraryId: result.userID },
			access: result.access.user,
			cleanup,
		};
	} catch (error) {
		cleanup();
		throw error;
	}
}

export async function privateReads(key: string) {
	const { api, scope, cleanup } = await stored(key);
	try {
		await api.collections.list({ ...scope, limit: 2 });
		await api.items.list({ ...scope, limit: 2 });
		await api.tags.list({ ...scope, limit: 2 });
		await api.searches.list({ ...scope, limit: 2 });
	} finally {
		cleanup();
	}
}

export async function privateWrites(key: string) {
	const { api, scope, access, cleanup } = await stored(key);
	try {
		if (!access.write)
			throw new Error('A dedicated library with write permission is required.');
		const alphabet = '23456789ABCDEFGHIJKLMNPQRSTUVWXYZ';
		const collectionKey = Array.from(
			{ length: 8 },
			() => alphabet[randomInt(alphabet.length)],
		).join('');
		const name = 'Corsair test ' + randomUUID();
		const renamed = name + ' revised';
		const args = { ...scope, collectionKey };
		async function find() {
			try {
				return (await api.collections.get(args)).result;
			} catch (error) {
				if (error instanceof ApiError && error.status === 404) return;
				throw error;
			}
		}
		if (await find()) throw new Error('Zotero test key already exists.');
		const { lastModifiedVersion } = await api.collections.list({
			...scope,
			limit: 1,
		});
		if (lastModifiedVersion === undefined)
			throw new Error('Missing initial library version.');
		try {
			const { result } = await api.collections.create({
				...scope,
				libraryVersion: lastModifiedVersion,
				records: [{ name, key: collectionKey, parentCollection: false }],
			});
			if (Object.keys(result.failed).length)
				throw new Error('Zotero declined the test collection.');
			const created = await find();
			if (!created || created.data.name !== name)
				throw new Error('Zotero did not confirm creation.');
			await api.collections.update({
				...args,
				version: created.version,
				data: { name: renamed, parentCollection: false },
			});
			const updated = await find();
			if (updated?.data.name !== renamed || updated.version <= created.version)
				throw new Error('Zotero did not confirm the edit.');
		} finally {
			// Check both the random name and key, even if the create response was lost.
			const item = await find();
			if (item) {
				if (
					item.key !== collectionKey ||
					![name, renamed].includes(item.data.name) ||
					item.meta?.numItems ||
					item.meta?.numCollections
				)
					throw new Error(
						'The test collection changed unexpectedly. Cleanup stopped.',
					);
				await api.collections.delete({ ...args, version: item.version });
				if (await find()) throw new Error('Zotero did not confirm removal.');
			}
		}
	} finally {
		cleanup();
	}
}
