import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { onshape } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

const secret = 'primary-key-of-the-company';
const now = '1767225600000';
beforeEach(() => jest.spyOn(Date, 'now').mockReturnValue(Number(now)));
// As in Onshape's help page: the time, a dot and the raw text, in Base64.
const sign = (body: string, time = now, key = secret) =>
	createHmac('SHA256', key)
		.update(time + '.' + body)
		.digest('base64');
const headersFor = (body: string, time = now, key = secret) => ({
	'X-onshape-webhook-timestamp': time,
	'X-onshape-webhook-signature-primary': sign(body, time, key),
});
const request = (
	body: string,
	headers: Record<string, string> = headersFor(body),
) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody: body,
	// Hub hands the names over in lower case.
	headers: Object.fromEntries(
		Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]),
	),
});
const changed = JSON.stringify({ event: 'onshape.model.lifecycle.changed' });

it('takes either key of a company and refuses anything else', () => {
	const ok = (body: string, headers?: Record<string, string>, key = secret) =>
		webhookContract.verify(request(body, headers), key);
	expect(ok(changed)).toBe(true);
	const both = {
		...headersFor(changed, now, 'the-other-key'),
		'X-onshape-webhook-signature-secondary': sign(changed),
	};
	expect(ok(changed, both)).toBe(true);
	expect(ok(changed, both, 'the-other-key')).toBe(true);
	expect(ok(changed, both, 'wrong')).toBe(false);
	expect(ok(changed, undefined, '')).toBe(false);
	expect(ok(changed + ' ', headersFor(changed))).toBe(false);
	expect(
		ok(changed, {
			...headersFor(changed),
			'X-onshape-webhook-timestamp': '1767225600001',
		}),
	).toBe(false);
	const { 'X-onshape-webhook-timestamp': _, ...untimed } = headersFor(changed);
	expect(ok(changed, untimed)).toBe(false);
	expect(ok(changed, { 'X-onshape-webhook-timestamp': now })).toBe(false);
	for (const bad of ['', 'abc', '!!!!'])
		expect(
			ok(changed, {
				...headersFor(changed),
				'X-onshape-webhook-signature-primary': bad,
			}),
		).toBe(false);
});
it('refuses an old message in every form of time', () => {
	const at = (time: string) =>
		webhookContract.verify(request(changed, headersFor(changed, time)), secret);
	for (const good of [
		now,
		'1767225600',
		'2026-01-01T00:00:00.000Z',
		'2025-12-31T19:01:00.000-0500',
	])
		expect([good, at(good)]).toEqual([good, true]);
	for (const old of ['1767225000000', '1767225000', '2025-12-31T23:50:00Z'])
		expect([old, at(old)]).toEqual([old, false]);
	// The signature covers the time, so one in an unknown form is still from Onshape.
	expect(at('Thu, first of January')).toBe(true);
});
it('answers the calls that check a webhook like any other, when they are signed', async () => {
	const app = createCorsair({ plugins: [onshape({ webhookSecret: secret })] });
	for (const [event, name] of [
		['webhook.register', 'webhookSubscriptions.registered'],
		['webhook.ping', 'webhookSubscriptions.pinged'],
		['webhook.unregister', 'webhookSubscriptions.unregistered'],
	]) {
		const body = JSON.stringify({ event, webhookId: 'a' });
		expect(webhookContract.eventName(request(body))).toBe(name);
		const good = await processWebhook(app, headersFor(body), body);
		expect(good).toMatchObject({
			plugin: 'onshape',
			response: { success: true },
		});
		const forged = await processWebhook(
			app,
			headersFor(body, now, 'wrong'),
			body,
		);
		expect(forged).toMatchObject({
			plugin: 'onshape',
			response: { success: false, statusCode: 401 },
		});
	}
	expect(webhookContract.eventName(request('not json'))).toBeNull();
	expect(
		webhookContract.eventName(request('{"event":"onshape.other"}')),
	).toBeNull();
});

// The messages of Onshape's API document, with every ID it lists.
const cases: [string, string, Record<string, unknown>][] = [
	[
		'models',
		'changed',
		{
			appElementSessionId: 'appElementSessionId-1',
			commentId: 'commentId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentState: 'documentState-1',
			documentType: 1,
			elementId: 'elementId-1',
			entryId: 'entryId-1',
			entryType: 'entryType-1',
			event: 'onshape.model.lifecycle.changed',
			messageId: 'messageId-1',
			metadataObjectType: 'metadataObjectType-1',
			newPermissionSet: ['READ'],
			oldPermissionSet: ['READ'],
			partId: 'partId-1',
			partIdentity: 'partIdentity-1',
			partNumber: 'partNumber-1',
			resourceType: 'resourceType-1',
			shareAction: 'shareAction-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			translationId: 'translationId-1',
			userId: 'userId-1',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'models',
		'metadataChanged',
		{
			appElementSessionId: 'appElementSessionId-1',
			commentId: 'commentId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentState: 'documentState-1',
			documentType: 1,
			elementId: 'elementId-1',
			entryId: 'entryId-1',
			entryType: 'entryType-1',
			event: 'onshape.model.lifecycle.metadata',
			messageId: 'messageId-1',
			metadataObjectType: 'metadataObjectType-1',
			newPermissionSet: ['READ'],
			oldPermissionSet: ['READ'],
			partId: 'partId-1',
			partIdentity: 'partIdentity-1',
			partNumber: 'partNumber-1',
			resourceType: 'resourceType-1',
			shareAction: 'shareAction-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			translationId: 'translationId-1',
			userId: 'userId-1',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'models',
		'referencesChanged',
		{
			appElementSessionId: 'appElementSessionId-1',
			commentId: 'commentId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentState: 'documentState-1',
			documentType: 1,
			elementId: 'elementId-1',
			entryId: 'entryId-1',
			entryType: 'entryType-1',
			event: 'onshape.model.lifecycle.changed.externalreferences',
			messageId: 'messageId-1',
			metadataObjectType: 'metadataObjectType-1',
			newPermissionSet: ['READ'],
			oldPermissionSet: ['READ'],
			partId: 'partId-1',
			partIdentity: 'partIdentity-1',
			partNumber: 'partNumber-1',
			resourceType: 'resourceType-1',
			shareAction: 'shareAction-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			translationId: 'translationId-1',
			userId: 'userId-1',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'models',
		'namedViewsChanged',
		{
			appElementSessionId: 'appElementSessionId-1',
			commentId: 'commentId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentState: 'documentState-1',
			documentType: 1,
			elementId: 'elementId-1',
			entryId: 'entryId-1',
			entryType: 'entryType-1',
			event: 'onshape.model.lifecycle.changed.namedviews',
			messageId: 'messageId-1',
			metadataObjectType: 'metadataObjectType-1',
			newPermissionSet: ['READ'],
			oldPermissionSet: ['READ'],
			partId: 'partId-1',
			partIdentity: 'partIdentity-1',
			partNumber: 'partNumber-1',
			resourceType: 'resourceType-1',
			shareAction: 'shareAction-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			translationId: 'translationId-1',
			userId: 'userId-1',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'elements',
		'created',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentType: 1,
			elementId: 'elementId-1',
			event: 'onshape.model.lifecycle.createelement',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'elements',
		'deleted',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentType: 1,
			elementId: 'elementId-1',
			event: 'onshape.model.lifecycle.deleteelement',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'versions',
		'created',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			event: 'onshape.model.lifecycle.createversion',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
		},
	],
	[
		'workspaces',
		'created',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentMicroversionId: 'documentMicroversionId-1',
			event: 'onshape.model.lifecycle.createworkspace',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'workspaces',
		'deleted',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentMicroversionId: 'documentMicroversionId-1',
			event: 'onshape.model.lifecycle.deleteworkspace',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'workspaces',
		'merged',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentMicroversionId: 'documentMicroversionId-1',
			event: 'onshape.model.lifecycle.mergeworkspace',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'workspaces',
		'restored',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentMicroversionId: 'documentMicroversionId-1',
			event: 'onshape.model.lifecycle.restoreworkspace',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'workspaces',
		'unitsChanged',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentMicroversionId: 'documentMicroversionId-1',
			event: 'onshape.model.lifecycle.updateworkspaceunits',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'translations',
		'completed',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			event: 'onshape.model.translation.complete',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			translationId: 'translationId-1',
			userId: 'userId-1',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'documents',
		'created',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentType: 1,
			event: 'onshape.document.lifecycle.created',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'documents',
		'stateChanged',
		{
			appElementSessionId: 'appElementSessionId-1',
			commentId: 'commentId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentState: 'documentState-1',
			documentType: 1,
			elementId: 'elementId-1',
			entryId: 'entryId-1',
			entryType: 'entryType-1',
			event: 'onshape.document.lifecycle.statechange',
			messageId: 'messageId-1',
			metadataObjectType: 'metadataObjectType-1',
			newPermissionSet: ['READ'],
			oldPermissionSet: ['READ'],
			partId: 'partId-1',
			partIdentity: 'partIdentity-1',
			partNumber: 'partNumber-1',
			resourceType: 'resourceType-1',
			shareAction: 'shareAction-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			translationId: 'translationId-1',
			userId: 'userId-1',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'documents',
		'shared',
		{
			appElementSessionId: 'appElementSessionId-1',
			commentId: 'commentId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentState: 'documentState-1',
			documentType: 1,
			elementId: 'elementId-1',
			entryId: 'entryId-1',
			entryType: 'entryType-1',
			event: 'onshape.document.lifecycle.shared',
			messageId: 'messageId-1',
			metadataObjectType: 'metadataObjectType-1',
			newPermissionSet: ['READ'],
			oldPermissionSet: ['READ'],
			partId: 'partId-1',
			partIdentity: 'partIdentity-1',
			partNumber: 'partNumber-1',
			resourceType: 'resourceType-1',
			shareAction: 'shareAction-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			translationId: 'translationId-1',
			userId: 'userId-1',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'documents',
		'imported',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			event: 'onshape.document.lifecycle.import',
			formatType: 'formatType-1',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'documents',
		'exported',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			event: 'onshape.document.lifecycle.export',
			formatType: 'formatType-1',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'documents',
		'exportedToCloud',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			event: 'onshape.document.lifecycle.exporttocloud',
			formatType: 'formatType-1',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'documents',
		'copied',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			event: 'onshape.document.lifecycle.copy',
			messageId: 'messageId-1',
			newDocumentId: 'newDocumentId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'documents',
		'madePublic',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			event: 'onshape.document.lifecycle.madepublic',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'documents',
		'madePrivate',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			event: 'onshape.document.lifecycle.madeprivate',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'comments',
		'created',
		{
			appElementSessionId: 'appElementSessionId-1',
			commentId: 'commentId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentType: 1,
			elementId: 'elementId-1',
			event: 'onshape.comment.create',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'comments',
		'updated',
		{
			appElementSessionId: 'appElementSessionId-1',
			commentId: 'commentId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentState: 'documentState-1',
			documentType: 1,
			elementId: 'elementId-1',
			entryId: 'entryId-1',
			entryType: 'entryType-1',
			event: 'onshape.comment.update',
			messageId: 'messageId-1',
			metadataObjectType: 'metadataObjectType-1',
			newPermissionSet: ['READ'],
			oldPermissionSet: ['READ'],
			partId: 'partId-1',
			partIdentity: 'partIdentity-1',
			partNumber: 'partNumber-1',
			resourceType: 'resourceType-1',
			shareAction: 'shareAction-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			translationId: 'translationId-1',
			userId: 'userId-1',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'comments',
		'deleted',
		{
			appElementSessionId: 'appElementSessionId-1',
			commentId: 'commentId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			documentType: 1,
			elementId: 'elementId-1',
			event: 'onshape.comment.delete',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
			workspaceId: 'workspaceId-1',
		},
	],
	[
		'revisions',
		'created',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			documentId: 'documentId-1',
			elementId: 'elementId-1',
			elementType: 1,
			event: 'onshape.revision.created',
			messageId: 'messageId-1',
			partNumber: 'partNumber-1',
			releaseId: 'releaseId-1',
			revisionId: 'revisionId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			versionId: 'versionId-1',
			webhookId: 'webhookId-1',
		},
	],
	[
		'workflows',
		'transitioned',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			event: 'onshape.workflow.transition',
			messageId: 'messageId-1',
			objectId: 'objectId-1',
			objectType: 'objectType-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			transitionName: 'transitionName-1',
			webhookId: 'webhookId-1',
			workflowId: 'workflowId-1',
		},
	],
	[
		'tasks',
		'created',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.task.created',
			messageId: 'messageId-1',
			taskId: 'taskId-1',
			taskType: 'taskType-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'tasks',
		'updated',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.task.updated',
			messageId: 'messageId-1',
			taskId: 'taskId-1',
			taskType: 'taskType-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'tasks',
		'deleted',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.task.deleted',
			messageId: 'messageId-1',
			taskId: 'taskId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'tasks',
		'transitioned',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.task.transition',
			messageId: 'messageId-1',
			objectId: 'objectId-1',
			sourceStateName: 'sourceStateName-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'teams',
		'created',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.team.created',
			messageId: 'messageId-1',
			teamId: 'teamId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'teams',
		'deleted',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.team.deleted',
			messageId: 'messageId-1',
			teamId: 'teamId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'teams',
		'memberAdded',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.team.addmember',
			messageId: 'messageId-1',
			targetUserId: 'targetUserId-1',
			teamId: 'teamId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'teams',
		'memberRemoved',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.team.removemember',
			messageId: 'messageId-1',
			targetUserId: 'targetUserId-1',
			teamId: 'teamId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'companies',
		'userAdded',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.user.lifecycle.addcompanyuser',
			messageId: 'messageId-1',
			targetUserId: 'targetUserId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'companies',
		'userRemoved',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.user.lifecycle.removecompanyuser',
			messageId: 'messageId-1',
			targetUserId: 'targetUserId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'companies',
		'permissionGranted',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.company.permission.grant',
			globalPermission: 1,
			identityId: 'identityId-1',
			identityType: 1,
			isGranted: true,
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			userId: 'userId-1',
			webhookId: 'webhookId-1',
		},
	],
	[
		'companies',
		'ssoPolicyChanged',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.company.ssopolicy.update',
			isSSOEnabled: true,
			messageId: 'messageId-1',
			ssoProviderId: 'ssoProviderId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			userId: 'userId-1',
			webhookId: 'webhookId-1',
		},
	],
	[
		'companies',
		'twoFactorPolicyChanged',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.company.2fapolicy.update',
			is2faEnabled: true,
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			userId: 'userId-1',
			webhookId: 'webhookId-1',
		},
	],
	[
		'companies',
		'passwordReset',
		{
			appElementSessionId: 'appElementSessionId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.user.password.reset',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			userId: 'userId-1',
			webhookId: 'webhookId-1',
		},
	],
	[
		'companies',
		'appAuthorized',
		{
			appElementSessionId: 'appElementSessionId-1',
			applicationId: 'applicationId-1',
			companyId: 'companyId-1',
			data: 'text of the webhook',
			event: 'onshape.app.authorized',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			userId: 'userId-1',
			webhookId: 'webhookId-1',
		},
	],
	[
		'integrations',
		'jobCreated',
		{
			appElementSessionId: 'appElementSessionId-1',
			capabilitiesChanged: true,
			data: 'text of the webhook',
			documentId: 'documentId-1',
			event: 'onshape.plm.job.created',
			jobId: 'jobId-1',
			jobType: 'jobType-1',
			mappingsRefreshed: true,
			messageId: 'messageId-1',
			settingsDisabled: true,
			settingsModified: true,
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'integrations',
		'settingsChanged',
		{
			appElementSessionId: 'appElementSessionId-1',
			capabilitiesChanged: true,
			data: 'text of the webhook',
			documentId: 'documentId-1',
			event: 'onshape.plm.settings.changed',
			jobId: 'jobId-1',
			jobType: 'jobType-1',
			mappingsRefreshed: true,
			messageId: 'messageId-1',
			settingsDisabled: true,
			settingsModified: true,
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'applications',
		'settingsChanged',
		{
			appElementSessionId: 'appElementSessionId-1',
			clientId: 'clientId-1',
			data: 'text of the webhook',
			event: 'onshape.user.lifecycle.updateappsettings',
			identityId: 'identityId-1',
			messageId: 'messageId-1',
			settingType: 'settingType-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'webhookSubscriptions',
		'registered',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			event: 'webhook.register',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'webhookSubscriptions',
		'pinged',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			event: 'webhook.ping',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
	[
		'webhookSubscriptions',
		'unregistered',
		{
			appElementSessionId: 'appElementSessionId-1',
			data: 'text of the webhook',
			event: 'webhook.unregister',
			messageId: 'messageId-1',
			timestamp: '2026-01-01T00:00:00.000Z',
			webhookId: 'webhookId-1',
		},
	],
];
it('covers every event it lists', () => {
	expect(cases.map(([g, a]) => g + '.' + a).sort()).toEqual(
		Object.keys(webhookSchemas).sort(),
	);
});
it.each(cases)('gives %s.%s the IDs', async (group, action, sample) => {
	const before = jest.fn(async (ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			onshape({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { before, after } } },
			}),
		],
	});
	const body = JSON.stringify(sample);
	const name = (group + '.' + action) as keyof typeof webhookSchemas;
	expect(webhookContract.eventName(request(body))).toBe(name);
	const { response } = await processWebhook(app, headersFor(body), body);
	expect(response).toMatchObject({ success: true });
	const { data } = after.mock.calls[0][1];
	const { data: note, ...ids } = sample;
	// The text that someone saved with the webhook stays out.
	expect(note).toBe('text of the webhook');
	expect(JSON.stringify(data)).not.toContain('text of the webhook');
	expect(ids).toMatchObject(data);
	for (const [field, value] of Object.entries(ids))
		if (
			/^(event|timestamp)$|Id$/.test(field) &&
			field !== 'appElementSessionId'
		)
			expect([field, data[field]]).toEqual([field, value]);
	const { payload } = before.mock.calls[0]![1];
	expect(webhookSchemas[name].payload.parse(payload)).toEqual(sample);
	// A forged message reaches neither hook.
	await processWebhook(app, headersFor(body + ' '), body);
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
