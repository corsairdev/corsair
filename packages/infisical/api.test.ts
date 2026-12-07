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

	it('discovers environments, tags, rotation types and sync destinations', async () => {
		const found = (
			await api.environments.getBySlug({
				projectId: scope.projectId,
				envSlug: scope.environment,
			})
		).environment;
		expect(
			(
				await api.environments.get({
					projectId: scope.projectId,
					envId: found.id,
				})
			).environment.slug,
		).toBe(scope.environment);
		expect(
			Array.isArray((await api.tags.list({ projectId: scope.projectId })).tags),
		).toBe(true);
		expect(
			(await api.rotations.listOptions({})).secretRotationOptions.length,
		).toBeGreaterThan(0);
		expect(
			(await api.syncs.listOptions({})).secretSyncOptions.length,
		).toBeGreaterThan(0);
		expect(
			Array.isArray(
				(await api.syncs.list({ projectId: scope.projectId })).secretSyncs,
			),
		).toBe(true);
		expect(
			Array.isArray(
				(
					await api.syncs.listByProvider({
						projectId: scope.projectId,
						destination: 'aws-parameter-store',
					})
				).secretSyncs,
			),
		).toBe(true);
	});
	(process.env.INFISICAL_TEST_WRITES === '1' ? it : it.skip)(
		'creates, updates and removes a temporary project tag',
		async () => {
			const project = { projectId: scope.projectId };
			const slug = 'corsair-' + randomUUID().slice(0, 8);
			const { tag } = await api.tags.create({
				...project,
				slug,
				color: '#1569AC',
			});
			try {
				expect(
					(await api.tags.getBySlug({ ...project, tagSlug: slug })).tag.id,
				).toBe(tag.id);
				await api.tags.update({
					...project,
					tagId: tag.id,
					slug,
					color: '#AC6915',
				});
				expect(
					(
						await api.tags.get({ ...project, tagId: tag.id })
					).tag.color?.toLowerCase(),
				).toBe('#ac6915');
			} finally {
				await api.tags.delete({ ...project, tagId: tag.id });
			}
		},
	);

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
					secretMetadata: [{ key: 'service', value: 'create-test' }],
				});
				if (!('secret' in created))
					throw new Error(
						'Test project requires approval for secret creation.',
					);
				expect(
					(await api.secrets.getById({ secretId: created.secret.id })).secret
						.secretKey,
				).toBe('SDK_TEST');
				expect(
					(await api.secrets.get(namedSecret)).secret.secretMetadata,
				).toEqual(
					expect.arrayContaining([
						expect.objectContaining({ key: 'service', value: 'create-test' }),
					]),
				);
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
					secretMetadata: [{ key: 'service', value: 'update-test' }],
				});
				const updated = (await api.secrets.get(namedSecret)).secret;
				expect(updated.secretValue).toBe('second-test-value');
				expect(updated.secretMetadata).toEqual(
					expect.arrayContaining([
						expect.objectContaining({ key: 'service', value: 'update-test' }),
					]),
				);

				const target = await api.folders.create({
					...scope,
					name: name + '-target',
				});
				const destination = { ...scope, path: '/' + target.folder.name };
				try {
					const projectId = scope.projectId;
					await api.folders.updateMany({
						projectId,
						folders: [
							{ id: source.folder.id, name, environment: scope.environment },
						],
					});
					const transfer = {
						projectId,
						sourceEnvironment: scope.environment,
						sourceSecretPath: location.secretPath,
						destinationEnvironment: scope.environment,
						destinationSecretPath: destination.path,
					};
					const batch = await api.secrets.createMany({
						...location,
						secrets: [
							{ secretKey: 'SDK_COPY', secretValue: 'disposable' },
							{ secretKey: 'SDK_MOVE', secretValue: 'disposable' },
						],
					});
					if (!('secrets' in batch) || !Array.isArray(batch.secrets))
						throw new Error('Test batch needs approval.');
					const copy = batch.secrets.find((s) => s.secretKey === 'SDK_COPY'),
						move = batch.secrets.find((s) => s.secretKey === 'SDK_MOVE');
					if (!copy || !move)
						throw new Error('Test batch is missing its generated IDs.');
					await api.secrets.updateMany({
						...location,
						secrets: [{ secretKey: 'SDK_COPY', secretValue: 'updated' }],
					});
					await api.secrets.duplicate({ ...transfer, secretIds: [copy.id] });
					await api.secrets.move({ ...transfer, secretIds: [move.id] });
					const destinationKeys = (
						await api.secrets.list({
							...location,
							secretPath: destination.path,
							includeImports: false,
						})
					).secrets.map((s) => s.secretKey);
					expect(destinationKeys).toEqual(
						expect.arrayContaining(['SDK_COPY', 'SDK_MOVE']),
					);
					await api.secrets.deleteMany({
						...location,
						secrets: [{ secretKey: 'SDK_COPY' }],
					});
					const attached = await api.imports.create({
						...destination,
						import: {
							environment: scope.environment,
							path: location.secretPath,
						},
					});
					const secretImportId = attached.secretImport.id;
					const imported = (await api.imports.getSecrets(destination)).secrets;
					expect(
						imported.some((group) =>
							group.secrets.some((s) => s.secretKey === 'SDK_TEST'),
						),
					).toBe(true);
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
