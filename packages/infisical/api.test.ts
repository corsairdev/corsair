import { randomUUID } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { infisical } from './index';

const token = process.env.INFISICAL_TOKEN;
const projectId = process.env.INFISICAL_PROJECT_ID;
const environment = process.env.INFISICAL_ENVIRONMENT;
const enabled = Boolean(token && projectId && environment);
if (!enabled)
	console.warn(
		'Skipping Infisical live tests. Set INFISICAL_TOKEN, INFISICAL_PROJECT_ID and INFISICAL_ENVIRONMENT.',
	);
(enabled ? describe : describe.skip)('Infisical live', () => {
	const api = createCorsair({
		plugins: [
			infisical({
				key: token,
				siteUrl: process.env.INFISICAL_SITE_URL,
				permissions: { mode: 'open' },
			}),
		],
	}).infisical.api;
	const scope = { projectId: projectId!, environment: environment! };

	it('lists project folders', async () => {
		expect(Array.isArray((await api.folders.list(scope)).folders)).toBe(true);
	});

	(process.env.INFISICAL_TEST_WRITES === '1' ? it : it.skip)(
		'manages temporary folders, a secret and an import',
		async () => {
			const name = 'corsair-' + randomUUID();
			const source = await api.folders.create({ ...scope, name });
			const location = { ...scope, secretPath: '/' + name };
			const namedSecret = { ...location, secretName: 'SDK_TEST' };
			try {
				expect(
					(await api.folders.get({ folderId: source.folder.id })).folder.name,
				).toBe(name);
				await api.folders.update({
					...scope,
					folderId: source.folder.id,
					name,
					description: 'Corsair integration test',
				});
				const created = await api.secrets.create({
					...namedSecret,
					secretValue: 'first-test-value',
				});
				if (!('secret' in created))
					throw new Error(
						'Test project requires approval for secret creation.',
					);
				expect(
					(await api.secrets.getById({ secretId: created.secret.id })).secret
						.secretKey,
				).toBe('SDK_TEST');
				const listed = await api.secrets.list({
					...location,
					includeImports: false,
				});
				expect(
					listed.secrets.some(
						(s) =>
							s.id === created.secret.id &&
							s.secretValue !== 'first-test-value',
					),
				).toBe(true);
				await api.secrets.update({
					...namedSecret,
					secretValue: 'second-test-value',
				});
				expect((await api.secrets.get(namedSecret)).secret.secretValue).toBe(
					'second-test-value',
				);

				const target = await api.folders.create({
					...scope,
					name: name + '-target',
				});
				const destination = { ...scope, path: '/' + target.folder.name };
				try {
					const attached = await api.imports.create({
						...destination,
						import: {
							environment: scope.environment,
							path: location.secretPath,
						},
					});
					const secretImportId = attached.secretImport.id;
					expect(
						(await api.imports.get({ secretImportId })).secretImport.id,
					).toBe(secretImportId);
					expect(
						(await api.imports.list(destination)).secretImports.some(
							(i) => i.id === secretImportId,
						),
					).toBe(true);
					await api.imports.update({
						...destination,
						secretImportId,
						import: { path: location.secretPath },
					});
					expect(
						(await api.imports.delete({ ...destination, secretImportId }))
							.secretImport.id,
					).toBe(secretImportId);
				} finally {
					await api.folders.delete({
						...scope,
						folderIdOrName: target.folder.id,
						forceDelete: true,
					});
				}
				const removed = await api.secrets.delete(namedSecret);
				expect(
					'secret' in removed && removed.secret.id === created.secret.id,
				).toBe(true);
			} finally {
				await api.folders.delete({
					...scope,
					folderIdOrName: source.folder.id,
					forceDelete: true,
				});
			}
		},
		90000,
	);
});
