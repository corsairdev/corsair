// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';
import {
	output0,
	output1,
	output2,
	output3,
	output4,
	output5,
	output6,
	output7,
	output8,
	output9,
	output10,
	output11,
	output12,
	output13,
	output14,
	output15,
	output16,
	output17,
	output18,
	output19,
	output20,
	output21,
	output22,
	output23,
	output24,
	output25,
	output26,
	output27,
	output28,
	output29,
	output30,
	output31,
	output32,
	output33,
	output34,
	output35,
	output36,
	output37,
	output38,
	output39,
	output40,
	output41,
	output42,
	output43,
	output44,
	output45,
	output46,
	output47,
	output48,
	output49,
	output50,
	output51,
	output52,
	output53,
	output54,
	output55,
	output56,
	output57,
	output58,
	output59,
	output60,
	output61,
	output62,
	output63,
	output64,
	output65,
	output66,
	output67,
	output68,
	output69,
	output70,
	output71,
	output72,
	output73,
	output74,
	output75,
	output76,
	output77,
	output78,
	output79,
	output80,
	output81,
	output82,
	output83,
	output84,
	output85,
	output86,
	output87,
	output88,
	output89,
	output90,
	output91,
	output92,
	output93,
	output94,
	output95,
	output96,
	output97,
	output98,
	output99,
	output100,
	output101,
	output102,
	output103,
	output104,
	output105,
	output106,
	output107,
	output108,
	output109,
	output110,
	output111,
	output112,
	output113,
	output114,
	output115,
	output116,
	output117,
	output118,
	output119,
	output120,
	output121,
	output122,
	output123,
	output124,
	output125,
	output126,
	output127,
	output128,
	output129,
	output130,
	output131,
	output132,
} from './outputs';

const operations = {
	'aiPresets.list': define('GET', '/ai/presets', {}, output0, {}),
	'aiVideos.estimate': define(
		'POST',
		'/ai/video/estimate',
		{
			body: z.strictObject({
				prompt: z.string().optional(),
				imageRef: z.string().optional(),
				lastImageRef: z.string().optional(),
				references: z.array(z.json()).optional(),
				script: z.string().optional(),
				voice: z.string().optional(),
				audio: z.string().optional(),
				consent: z.boolean().optional(),
				duration: z.number().optional(),
				preset: z.string().optional(),
				look: z.string().optional(),
				aspect: z.string().optional(),
				fullHd: z.boolean().optional(),
				fresh: z.boolean().optional(),
				sync: z.boolean().optional(),
				webhook_url: z.url({ protocol: /^https?$/ }).optional(),
			}),
		},
		output1,
		{ body: 'body' },
	),
	'aiVideos.create': define(
		'POST',
		'/ai/video',
		{
			body: z.strictObject({
				prompt: z.string().optional(),
				imageRef: z.string().optional(),
				lastImageRef: z.string().optional(),
				references: z.array(z.json()).optional(),
				script: z.string().optional(),
				voice: z.string().optional(),
				audio: z.string().optional(),
				consent: z.boolean().optional(),
				duration: z.number().optional(),
				preset: z.string().optional(),
				look: z.string().optional(),
				aspect: z.string().optional(),
				fullHd: z.boolean().optional(),
				fresh: z.boolean().optional(),
				sync: z.boolean().optional(),
				webhook_url: z.url({ protocol: /^https?$/ }).optional(),
			}),
		},
		output2,
		{ body: 'body', longWait: true },
	),
	'comments.create': define(
		'POST',
		'/studio/templates/{templateId}/comments',
		{
			templateId: z.int(),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				body: z.string(),
				parentId: z.int().optional(),
				anchor: z.record(z.string(), z.json()).optional(),
				flow: z.string().optional(),
			}),
		},
		output3,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'comments.list': define(
		'GET',
		'/studio/templates/{templateId}/comments',
		{
			templateId: z.int(),
			includeResolved: z.boolean().optional(),
			cursor: z.string().optional(),
			limit: z.int().min(1).optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output4,
		{
			query: ['includeResolved', 'cursor', 'limit'],
			headers: ['X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'comments.delete': define(
		'DELETE',
		'/comments/{comment}',
		{
			comment: z.int(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output5,
		{ headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'comments.update': define(
		'PATCH',
		'/comments/{comment}',
		{
			comment: z.int(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ body: z.string() }),
		},
		output6,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'comments.resolve': define(
		'POST',
		'/comments/{comment}/resolve',
		{
			comment: z.int(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ resolved: z.boolean().optional() }),
		},
		output7,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalDecisions.approve': define(
		'POST',
		'/approval-flows/{flow}/items/{item}/approve',
		{
			flow: z.string().min(1),
			item: z.int(),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				reviewedVersion: z.string(),
				outputs: z.array(z.json()).optional(),
				conditions: z.record(z.string(), z.json()).optional(),
				comment: z.string().optional(),
			}),
		},
		output8,
		{ body: 'body', headers: ['Idempotency-Key', 'X-Session-Id'] },
	),
	'approvalDecisions.bulkApprove': define(
		'POST',
		'/approval-flows/{flow}/items/bulk-approve',
		{
			flow: z.string().min(1),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				items: z.array(
					z.strictObject({
						item: z.int().optional(),
						reviewedVersion: z.string().optional(),
					}),
				),
				outputs: z.array(z.json()).optional(),
				comment: z.string().optional(),
			}),
		},
		output9,
		{ body: 'body', headers: ['Idempotency-Key', 'X-Session-Id'] },
	),
	'approvalDecisions.requestChanges': define(
		'POST',
		'/approval-flows/{flow}/items/{item}/request-changes',
		{
			flow: z.string().min(1),
			item: z.int(),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				reviewedVersion: z.string(),
				comment: z.string().optional(),
			}),
		},
		output10,
		{ body: 'body', headers: ['Idempotency-Key', 'X-Session-Id'] },
	),
	'approvalDecisions.revoke': define(
		'POST',
		'/approval-flows/{flow}/items/{item}/revoke',
		{
			flow: z.string().min(1),
			item: z.int(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ reason: z.string().optional() }),
		},
		output11,
		{ body: 'body', headers: ['X-Session-Id'] },
	),
	'approvalActivity.list': define(
		'GET',
		'/activity',
		{
			templateId: z.int().optional(),
			flow: z.string().optional(),
			kind: z.string().optional(),
			cursor: z.string().optional(),
			limit: z.int().min(1).optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output12,
		{
			query: ['templateId', 'flow', 'kind', 'cursor', 'limit'],
			headers: ['X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalFlows.archive': define(
		'POST',
		'/approval-flows/{flow}/archive',
		{
			flow: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ confirm: z.boolean() }),
		},
		output13,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalFlows.create': define(
		'POST',
		'/approval-flows',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				name: z.string(),
				slug: z.string().optional(),
				description: z.string().optional(),
				color: z.string().optional(),
				blocksRenders: z.boolean().optional(),
				settings: z.record(z.string(), z.json()).optional(),
				stages: z.array(
					z.strictObject({
						name: z.string().optional(),
						category: z.string().optional(),
					}),
				),
			}),
		},
		output14,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalFlows.list': define(
		'GET',
		'/approval-flows',
		{
			includeArchived: z.boolean().optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output15,
		{
			query: ['includeArchived'],
			headers: ['X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalFlows.duplicate': define(
		'POST',
		'/approval-flows/{flow}/duplicate',
		{
			flow: z.string().min(1),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				targetWorkspaceId: z.int(),
				name: z.string().optional(),
				slug: z.string().optional(),
				includeGrants: z.boolean().optional(),
			}),
		},
		output16,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalFlows.createFromPreset': define(
		'POST',
		'/approval-flows/from-preset',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				preset: z.string(),
				version: z.int().optional(),
				name: z.string().optional(),
				slug: z.string().optional(),
			}),
		},
		output17,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalFlows.get': define(
		'GET',
		'/approval-flows/{flow}',
		{
			flow: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output18,
		{ headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalFlows.update': define(
		'PATCH',
		'/approval-flows/{flow}',
		{
			flow: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				color: z.string().optional(),
				blocksRenders: z.boolean().optional(),
				settings: z.record(z.string(), z.json()).optional(),
				makeDefault: z.boolean().optional(),
			}),
		},
		output19,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'workspaceGroups.archive': define(
		'POST',
		'/workspace-groups/{group}/archive',
		{
			group: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ confirm: z.boolean() }),
		},
		output20,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'workspaceGroups.create': define(
		'POST',
		'/workspace-groups',
		{
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ name: z.string(), slug: z.string().optional() }),
		},
		output21,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'workspaceGroups.list': define(
		'GET',
		'/workspace-groups',
		{
			includeArchived: z.boolean().optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output22,
		{
			query: ['includeArchived'],
			headers: ['X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'workspaceGroups.get': define(
		'GET',
		'/workspace-groups/{group}',
		{
			group: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output23,
		{ headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'workspaceGroups.update': define(
		'PATCH',
		'/workspace-groups/{group}',
		{
			group: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ name: z.string() }),
		},
		output24,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'workspaceGroupMembers.add': define(
		'POST',
		'/workspace-groups/{group}/members',
		{
			group: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ userIds: z.array(z.string()) }),
		},
		output25,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'workspaceGroupMembers.remove': define(
		'POST',
		'/workspace-groups/{group}/members/remove',
		{
			group: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ userIds: z.array(z.string()) }),
		},
		output25,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalInbox.get': define(
		'GET',
		'/approvals/inbox',
		{
			filter: z.string().optional(),
			cursor: z.string().optional(),
			limit: z.int().min(1).optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output26,
		{
			query: ['filter', 'cursor', 'limit'],
			headers: ['X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalItems.add': define(
		'POST',
		'/approval-flows/{flow}/items',
		{
			flow: z.string().min(1),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				templateId: z.int(),
				stage: z.string().optional(),
				comment: z.string().optional(),
				reviewedVersion: z.string().optional(),
			}),
		},
		output27,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalItems.list': define(
		'GET',
		'/approval-flows/{flow}/items',
		{
			flow: z.string().min(1),
			stage: z.string().optional(),
			q: z.string().optional(),
			cursor: z.string().optional(),
			limit: z.int().min(1).optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output28,
		{
			query: ['stage', 'q', 'cursor', 'limit'],
			headers: ['X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalItems.bulkAdd': define(
		'POST',
		'/approval-flows/{flow}/items/bulk',
		{
			flow: z.string().min(1),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				templateIds: z.array(z.int()),
				stage: z.string().optional(),
			}),
		},
		output29,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalItems.bulkMove': define(
		'POST',
		'/approval-flows/{flow}/items/bulk-move',
		{
			flow: z.string().min(1),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				items: z.array(
					z.strictObject({
						item: z.int().optional(),
						revision: z.int().optional(),
					}),
				),
				toStage: z.string(),
				comment: z.string().optional(),
			}),
		},
		output30,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalItems.finishEdit': define(
		'POST',
		'/approval-flows/{flow}/items/{item}/finish-edit',
		{
			flow: z.string().min(1),
			item: z.int(),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				action: z.string(),
				reviewedVersion: z.string().optional(),
				revision: z.int().optional(),
			}),
		},
		output27,
		{ body: 'body', headers: ['Idempotency-Key', 'X-Session-Id'] },
	),
	'approvalItems.move': define(
		'POST',
		'/approval-flows/{flow}/items/{item}/move',
		{
			flow: z.string().min(1),
			item: z.int(),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				toStage: z.string(),
				revision: z.int(),
				comment: z.string().optional(),
				after: z.int().optional(),
				reviewedVersion: z.string().optional(),
			}),
		},
		output11,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalItems.remove': define(
		'POST',
		'/approval-flows/{flow}/items/{item}/remove',
		{
			flow: z.string().min(1),
			item: z.int(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				reason: z.string().optional(),
				confirm: z.boolean(),
			}),
		},
		output31,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalItems.startEdit': define(
		'POST',
		'/approval-flows/{flow}/items/{item}/start-edit',
		{
			flow: z.string().min(1),
			item: z.int(),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ mode: z.string(), revision: z.int().optional() }),
		},
		output32,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'notifications.archive': define(
		'POST',
		'/notifications/archive',
		{
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ ids: z.array(z.int()) }),
		},
		output33,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'notifications.list': define(
		'GET',
		'/notifications',
		{
			unread: z.boolean().optional(),
			cursor: z.string().optional(),
			limit: z.int().min(1).optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output34,
		{
			query: ['unread', 'cursor', 'limit'],
			headers: ['X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'notifications.read': define(
		'POST',
		'/notifications/read',
		{
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				ids: z.array(z.int()).optional(),
				all: z.boolean().optional(),
			}),
		},
		output33,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalPeople.list': define(
		'GET',
		'/approvals/people',
		{
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output35,
		{ headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalPermissions.get': define(
		'GET',
		'/approval-flows/{flow}/permissions',
		{
			flow: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output36,
		{ headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalPermissions.set': define(
		'PUT',
		'/approval-flows/{flow}/permissions',
		{
			flow: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				grants: z.array(
					z.strictObject({
						stage: z.string().optional(),
						grantee: z
							.strictObject({
								type: z.string().optional(),
								id: z.string().optional(),
							})
							.optional(),
						permission: z.string().optional(),
					}),
				),
			}),
		},
		output37,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'notificationPreferences.get': define(
		'GET',
		'/notification-preferences',
		{
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output38,
		{ headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'notificationPreferences.set': define(
		'PUT',
		'/notification-preferences',
		{
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				workspaceId: z.int().positive().optional(),
				eventKind: z.string().optional(),
				channel: z.string().optional(),
				mode: z.string().optional(),
				preferences: z
					.array(
						z.strictObject({
							eventKind: z.string().optional(),
							channel: z.string().optional(),
							mode: z.string().optional(),
						}),
					)
					.optional(),
				timezone: z.string().optional(),
			}),
		},
		output39,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalPresets.list': define(
		'GET',
		'/approval-presets',
		{
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output40,
		{ headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalStages.archive': define(
		'POST',
		'/approval-flows/{flow}/stages/{stage}/archive',
		{
			flow: z.string().min(1),
			stage: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				moveItemsTo: z.string().optional(),
				confirm: z.boolean(),
			}),
		},
		output41,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalStages.create': define(
		'POST',
		'/approval-flows/{flow}/stages',
		{
			flow: z.string().min(1),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				name: z.string(),
				slug: z.string().optional(),
				category: z.string(),
				color: z.string().optional(),
				rules: z.record(z.string(), z.json()).optional(),
				after: z.string().optional(),
			}),
		},
		output42,
		{
			body: 'body',
			headers: ['Idempotency-Key', 'X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalStages.list': define(
		'GET',
		'/approval-flows/{flow}/stages',
		{
			flow: z.string().min(1),
			includeArchived: z.boolean().optional(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output43,
		{
			query: ['includeArchived'],
			headers: ['X-Orshot-User-Id', 'X-Session-Id'],
		},
	),
	'approvalStages.reorder': define(
		'PUT',
		'/approval-flows/{flow}/stages/order',
		{
			flow: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ order: z.array(z.string()) }),
		},
		output44,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'approvalStages.update': define(
		'PATCH',
		'/approval-flows/{flow}/stages/{stage}',
		{
			flow: z.string().min(1),
			stage: z.string().min(1),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				name: z.string().optional(),
				color: z.string().nullable().optional(),
				category: z.string().optional(),
				rules: z.record(z.string(), z.json()).optional(),
			}),
		},
		output45,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'templateApprovals.get': define(
		'GET',
		'/studio/templates/{templateId}/approval',
		{
			templateId: z.int(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
		},
		output46,
		{ headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'templateWatchers.set': define(
		'PUT',
		'/studio/templates/{templateId}/watch',
		{
			templateId: z.int(),
			'X-Orshot-User-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			'X-Session-Id': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({ state: z.string() }),
		},
		output47,
		{ body: 'body', headers: ['X-Orshot-User-Id', 'X-Session-Id'] },
	),
	'renderJobs.cancel': define(
		'POST',
		'/studio/render-jobs/{id}/cancel',
		{ id: z.union([z.string().min(1), z.int().positive()]) },
		output48,
		{},
	),
	'renderJobs.get': define(
		'GET',
		'/studio/render-jobs/{id}',
		{ id: z.union([z.string().min(1), z.int().positive()]) },
		output49,
		{},
	),
	'renderJobs.list': define(
		'GET',
		'/studio/render-jobs',
		{
			status: z.string().optional(),
			limit: z.number().optional(),
			cursor: z.number().optional(),
		},
		output50,
		{ query: ['status', 'limit', 'cursor'] },
	),
	'brandImages.delete': define(
		'DELETE',
		'/brand-assets/images/delete/{id}',
		{
			id: z.number(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output51,
		{ query: ['embedId', 'embedUserId'] },
	),
	'brandImages.list': define(
		'GET',
		'/brand-assets/images/get',
		{
			tag: z.string().optional(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output52,
		{ query: ['tag', 'embedId', 'embedUserId'] },
	),
	'brandImages.create': define(
		'POST',
		'/brand-assets/images/add',
		{
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
			body: z.strictObject({
				file: z.string(),
				fileName: z.string().optional(),
				fileType: z.string().optional(),
				tags: z.array(z.string()).optional(),
				meta: z.record(z.string(), z.json()).optional(),
			}),
		},
		output53,
		{ body: 'body', query: ['embedId', 'embedUserId'] },
	),
	'brandAssets.search': define(
		'GET',
		'/brand-assets/search',
		{
			query: z.string().optional(),
			types: z.string().optional(),
			page: z.number().optional(),
			limit: z.number().optional(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output54,
		{ query: ['query', 'types', 'page', 'limit', 'embedId', 'embedUserId'] },
	),
	'brandImages.update': define(
		'PATCH',
		'/brand-assets/images/update/{id}',
		{
			id: z.number(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
			body: z.strictObject({ tags: z.array(z.string()) }),
		},
		output55,
		{ body: 'body', query: ['embedId', 'embedUserId'] },
	),
	'brandAudio.delete': define(
		'DELETE',
		'/brand-assets/audio/delete/{id}',
		{
			id: z.number(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output51,
		{ query: ['embedId', 'embedUserId'] },
	),
	'brandAudio.list': define(
		'GET',
		'/brand-assets/audio/get',
		{
			tag: z.string().optional(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output56,
		{ query: ['tag', 'embedId', 'embedUserId'] },
	),
	'brandAudio.create': define(
		'POST',
		'/brand-assets/audio/add',
		{
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
			body: z.strictObject({
				file: z.string(),
				name: z.string().optional(),
				tags: z.array(z.string()).optional(),
				metadata: z.record(z.string(), z.json()).optional(),
			}),
		},
		output57,
		{ body: 'body', query: ['embedId', 'embedUserId'] },
	),
	'brandAudio.update': define(
		'PATCH',
		'/brand-assets/audio/update/{id}',
		{
			id: z.number(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
			body: z.strictObject({ tags: z.array(z.string()) }),
		},
		output58,
		{ body: 'body', query: ['embedId', 'embedUserId'] },
	),
	'brandColors.delete': define(
		'DELETE',
		'/brand-assets/colors/delete/{id}',
		{
			id: z.number(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output51,
		{ query: ['embedId', 'embedUserId'] },
	),
	'brandColors.list': define(
		'GET',
		'/brand-assets/colors/get',
		{
			tag: z.string().optional(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output59,
		{ query: ['tag', 'embedId', 'embedUserId'] },
	),
	'brandColors.create': define(
		'POST',
		'/brand-assets/colors/add',
		{
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
			body: z.strictObject({
				value: z.string(),
				type: z.string().optional(),
				tags: z.array(z.string()).optional(),
			}),
		},
		output60,
		{ body: 'body', query: ['embedId', 'embedUserId'] },
	),
	'brandColors.update': define(
		'PATCH',
		'/brand-assets/colors/update/{id}',
		{
			id: z.number(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
			body: z.strictObject({ tags: z.array(z.string()) }),
		},
		output60,
		{ body: 'body', query: ['embedId', 'embedUserId'] },
	),
	'brandVideos.delete': define(
		'DELETE',
		'/brand-assets/videos/delete/{id}',
		{
			id: z.number(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output51,
		{ query: ['embedId', 'embedUserId'] },
	),
	'brandVideos.list': define(
		'GET',
		'/brand-assets/videos/get',
		{
			tag: z.string().optional(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output61,
		{ query: ['tag', 'embedId', 'embedUserId'] },
	),
	'brandVideos.create': define(
		'POST',
		'/brand-assets/videos/add',
		{
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
			body: z.strictObject({
				file: z.string(),
				name: z.string().optional(),
				tags: z.array(z.string()).optional(),
				metadata: z.record(z.string(), z.json()).optional(),
			}),
		},
		output62,
		{ body: 'body', query: ['embedId', 'embedUserId'] },
	),
	'brandVideos.update': define(
		'PATCH',
		'/brand-assets/videos/update/{id}',
		{
			id: z.number(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
			body: z.strictObject({ tags: z.array(z.string()) }),
		},
		output63,
		{ body: 'body', query: ['embedId', 'embedUserId'] },
	),
	'brandFonts.delete': define(
		'DELETE',
		'/brand-assets/fonts/delete/{id}',
		{
			id: z.number(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output51,
		{ query: ['embedId', 'embedUserId'] },
	),
	'brandFonts.list': define(
		'GET',
		'/brand-assets/fonts/get',
		{
			tag: z.string().optional(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output64,
		{ query: ['tag', 'embedId', 'embedUserId'] },
	),
	'brandFonts.create': define(
		'POST',
		'/brand-assets/fonts/add',
		{
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
			body: z.strictObject({
				file: z.string(),
				name: z.string().optional(),
				tags: z.array(z.string()).optional(),
				readFromFile: z.boolean().optional(),
			}),
		},
		output65,
		{ body: 'body', query: ['embedId', 'embedUserId'] },
	),
	'brandFonts.update': define(
		'PATCH',
		'/brand-assets/fonts/update/{id}',
		{
			id: z.number(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
			body: z.strictObject({ tags: z.array(z.string()) }),
		},
		output66,
		{ body: 'body', query: ['embedId', 'embedUserId'] },
	),
	'templates.importCanva': define(
		'POST',
		'/studio/templates/import/canva',
		{
			includeThumbnails: z.boolean().optional(),
			body: z.strictObject({
				url: z.string(),
				name: z.string().optional(),
				convertPlaceholders: z.boolean().optional(),
				tags: z.array(z.string()).optional(),
				dryRun: z.boolean().optional(),
			}),
		},
		output67,
		{ body: 'body', query: ['includeThumbnails'] },
	),
	'templates.generateVariants': define(
		'POST',
		'/studio/templates/{templateId}/generate-variants',
		{
			templateId: z.string().min(1),
			includeThumbnails: z.boolean().optional(),
			body: z.strictObject({
				variants: z.array(
					z.strictObject({
						width: z.int().optional(),
						height: z.int().optional(),
					}),
				),
				page_number: z.int().optional(),
				output: z.string().optional(),
			}),
		},
		output68,
		{ body: 'body', query: ['includeThumbnails'] },
	),
	'templates.bulkCreate': define(
		'POST',
		'/studio/templates/bulk-create',
		{
			includeThumbnails: z.boolean().optional(),
			body: z.strictObject({
				templates: z.array(
					z.strictObject({
						name: z.string().optional(),
						description: z.string().optional(),
						canvas_width: z.int().optional(),
						canvas_height: z.int().optional(),
						pages_data: z
							.array(
								z.strictObject({
									id: z.string().optional(),
									name: z.string().optional(),
									canvas: z
										.strictObject({
											width: z.int().optional(),
											height: z.int().optional(),
											backgroundColor: z.string().optional(),
										})
										.optional(),
									elements: z
										.array(
											z.strictObject({
												id: z.string().optional(),
												type: z.string().optional(),
												position: z
													.strictObject({
														x: z.int().optional(),
														y: z.int().optional(),
													})
													.optional(),
												dimensions: z
													.strictObject({
														width: z.int().optional(),
														height: z.int().optional(),
													})
													.optional(),
												content: z.string().optional(),
												parameterId: z.string().optional(),
												parameterizable: z.boolean().optional(),
											}),
										)
										.optional(),
								}),
							)
							.optional(),
					}),
				),
			}),
		},
		output69,
		{ body: 'body', query: ['includeThumbnails'] },
	),
	'templates.create': define(
		'POST',
		'/studio/templates/create',
		{
			includeThumbnails: z.boolean().optional(),
			includeVideoThumbnails: z.boolean().optional(),
			body: z.strictObject({
				name: z.string(),
				description: z.string().optional(),
				canvas_width: z.int(),
				canvas_height: z.int(),
				pages_data: z
					.array(
						z.strictObject({
							id: z.string().optional(),
							name: z.string().optional(),
							canvas: z
								.strictObject({
									width: z.int().optional(),
									height: z.int().optional(),
									backgroundColor: z.string().optional(),
								})
								.optional(),
							elements: z
								.array(
									z.strictObject({
										id: z.string().optional(),
										name: z.string().optional(),
										type: z.string().optional(),
										position: z
											.strictObject({
												x: z.int().optional(),
												y: z.int().optional(),
											})
											.optional(),
										dimensions: z
											.strictObject({
												width: z.int().optional(),
												height: z.int().optional(),
											})
											.optional(),
										content: z.string().optional(),
										parameterId: z.string().optional(),
										parameterizable: z.boolean().optional(),
									}),
								)
								.optional(),
							modifications: z.array(z.json()).optional(),
						}),
					)
					.optional(),
				film: z.record(z.string(), z.json()).optional(),
				tags: z.array(z.json()).optional(),
				thumbnail_url: z.url({ protocol: /^https?$/ }).optional(),
				embed_user_id: z.string().optional(),
			}),
		},
		output70,
		{ body: 'body', query: ['includeThumbnails', 'includeVideoThumbnails'] },
	),
	'templates.update': define(
		'PATCH',
		'/studio/templates/{templateId}/update',
		{
			templateId: z.string().min(1),
			includeThumbnails: z.boolean().optional(),
			includeVideoThumbnails: z.boolean().optional(),
			body: z.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				tags: z.array(z.string()).optional(),
				canvas_width: z.int().optional(),
				canvas_height: z.int().optional(),
				pages_data: z
					.array(
						z.strictObject({
							id: z.string().optional(),
							name: z.string().optional(),
							canvas: z
								.strictObject({
									width: z.int().optional(),
									height: z.int().optional(),
									backgroundColor: z.string().optional(),
								})
								.optional(),
							elements: z
								.array(
									z.strictObject({
										id: z.string().optional(),
										type: z.string().optional(),
										position: z
											.strictObject({
												x: z.int().optional(),
												y: z.int().optional(),
											})
											.optional(),
										dimensions: z
											.strictObject({
												width: z.int().optional(),
												height: z.int().optional(),
											})
											.optional(),
										content: z.string().optional(),
										parameterId: z.string().optional(),
										parameterizable: z.boolean().optional(),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
				film: z.record(z.string(), z.json()).optional(),
				embed_user_id: z.string().optional(),
				base_updated_at: z.string().optional(),
			}),
		},
		output71,
		{ body: 'body', query: ['includeThumbnails', 'includeVideoThumbnails'] },
	),
	'templates.updateLayers': define(
		'PATCH',
		'/studio/templates/{templateId}/update-layers',
		{
			templateId: z.string().min(1),
			includeThumbnails: z.boolean().optional(),
			includeVideoThumbnails: z.boolean().optional(),
			body: z.strictObject({
				operations: z.array(
					z.strictObject({
						op: z.string().optional(),
						parameter_id: z.string().optional(),
						page_id: z.string().optional(),
						set: z
							.strictObject({
								transitions: z
									.strictObject({
										enter: z
											.strictObject({
												type: z.string().optional(),
												duration: z.number().optional(),
											})
											.optional(),
										showAt: z.number().optional(),
									})
									.optional(),
								style: z
									.strictObject({ color: z.string().optional() })
									.optional(),
							})
							.optional(),
						page: z.int().optional(),
						element: z
							.strictObject({
								type: z.string().optional(),
								content: z.string().optional(),
								x: z.int().optional(),
								y: z.int().optional(),
								width: z.int().optional(),
								height: z.int().optional(),
							})
							.optional(),
						position: z
							.union([
								z.strictObject({
									above: z.string().optional(),
									below: z.string().optional(),
								}),
								z.string(),
							])
							.optional(),
						element_id: z.string().optional(),
					}),
				),
				base_updated_at: z.string().optional(),
				embed_user_id: z.string().optional(),
			}),
		},
		output72,
		{ body: 'body', query: ['includeThumbnails', 'includeVideoThumbnails'] },
	),
	'templates.updateModifications': define(
		'PATCH',
		'/studio/templates/{templateId}/update-modifications',
		{
			templateId: z.string().min(1),
			includeThumbnails: z.boolean().optional(),
			body: z.strictObject({
				data: z.array(
					z.strictObject({
						page: z.int().optional(),
						modifications: z
							.strictObject({
								headline: z.string().optional(),
								subtitle: z.string().optional(),
								product_image: z.string().optional(),
								price: z.string().optional(),
								hero_image: z.string().optional(),
								product_1: z.string().optional(),
								product_2: z.string().optional(),
								email: z.string().optional(),
								phone: z.string().optional(),
								discount: z.string().optional(),
								'headline.fontSize': z.int().optional(),
								'headline.color': z.string().optional(),
								'discount.backgroundColor': z.string().optional(),
								'discount.color': z.string().optional(),
							})
							.optional(),
						page_id: z.string().optional(),
					}),
				),
				embed_user_id: z.string().optional(),
				base_updated_at: z.string().optional(),
				modifications: z.record(z.string(), z.json()).optional(),
			}),
		},
		output73,
		{ body: 'body', query: ['includeThumbnails'] },
	),
	'templates.updatePages': define(
		'PATCH',
		'/studio/templates/{templateId}/update-pages',
		{
			templateId: z.string().min(1),
			includeThumbnails: z.boolean().optional(),
			includeVideoThumbnails: z.boolean().optional(),
			body: z.strictObject({
				operations: z.array(
					z.strictObject({
						op: z.string().optional(),
						page_data: z
							.strictObject({
								name: z.string().optional(),
								canvas: z
									.strictObject({
										width: z.int().optional(),
										height: z.int().optional(),
										backgroundColor: z.string().optional(),
									})
									.optional(),
								elements: z
									.array(
										z.strictObject({
											type: z.string().optional(),
											content: z.string().optional(),
											x: z.int().optional(),
											y: z.int().optional(),
											width: z.int().optional(),
											height: z.int().optional(),
											parameterizable: z.boolean().optional(),
											parameterId: z.string().optional(),
										}),
									)
									.optional(),
							})
							.optional(),
						page_id: z.string().optional(),
						set: z
							.strictObject({
								name: z.string().optional(),
								canvas: z
									.strictObject({ backgroundColor: z.string().optional() })
									.optional(),
							})
							.optional(),
						page: z.int().optional(),
						position: z.int().optional(),
					}),
				),
				allow_reindex: z.boolean().optional(),
				base_updated_at: z.string().optional(),
				embed_user_id: z.string().optional(),
			}),
		},
		output74,
		{ body: 'body', query: ['includeThumbnails', 'includeVideoThumbnails'] },
	),
	'profile.get': define('GET', '/me', {}, output75, {}),
	'profile.update': define(
		'PATCH',
		'/me',
		{
			body: z.strictObject({
				full_name: z.string().optional(),
				work_role: z.string().optional(),
				work_url: z.url({ protocol: /^https?$/ }).optional(),
			}),
		},
		output76,
		{ body: 'body' },
	),
	'renders.create': define(
		'POST',
		'/studio/render',
		{
			body: z.strictObject({
				templateId: z.number(),
				modifications: z.record(z.string(), z.json()).optional(),
				response: z
					.strictObject({
						type: z.enum(['url', 'base64', 'binary']).optional(),
						mode: z.enum(['sync', 'async']).optional(),
						format: z.string().optional(),
						includePages: z.array(z.int().min(1)).min(1).optional(),
						width: z.int().min(10).max(5000).optional(),
						height: z.int().min(10).max(5000).optional(),
						size: z
							.union([
								z.string(),
								z.strictObject({
									width: z.int().min(10).max(5000),
									height: z.int().min(10).max(5000),
								}),
							])
							.optional(),
					})
					.optional(),
				pdfOptions: z.record(z.string(), z.json()).optional(),
				videoOptions: z.record(z.string(), z.json()).optional(),
				publish: z.record(z.string(), z.json()).optional(),
				connections: z.array(z.json()).optional(),
				lang: z.string().optional(),
				translate: z.string().optional(),
				webhook_url: z.url({ protocol: /^https?$/ }).optional(),
				metadata: z.string().max(1024).optional(),
				source: z.string().optional(),
			}),
		},
		z.union([output77, FileOutputSchema]),
		{ body: 'body', longWait: true, binary: true },
	),
	'renders.createFromUtility': define(
		'POST',
		'/generate/{renderType}',
		{
			renderType: z.enum(['images', 'pdfs', 'videos']),
			body: z.strictObject({
				templateId: z.string().min(1),
				response: z.record(z.string(), z.json()).optional(),
				modifications: z.record(z.string(), z.json()).optional(),
				source: z.string().optional(),
			}),
		},
		z.union([output78, FileOutputSchema]),
		{ body: 'body', longWait: true, binary: true },
	),
	'socialAccounts.disconnect': define(
		'DELETE',
		'/social/accounts/{accountId}',
		{ accountId: z.int() },
		output79,
		{},
	),
	'socialAccounts.list': define('GET', '/social/accounts', {}, output80, {}),
	'socialAnalytics.accounts': define(
		'GET',
		'/social/analytics/accounts',
		{
			from: z.string().optional(),
			to: z.string().optional(),
			refresh: z.string().optional(),
		},
		output81,
		{ query: ['from', 'to', 'refresh'] },
	),
	'socialAnalytics.daily': define(
		'GET',
		'/social/analytics/daily',
		{
			platform: z.string().optional(),
			account_id: z.int().optional(),
			source: z.string().optional(),
			from: z.string().optional(),
			to: z.string().optional(),
			refresh: z.string().optional(),
		},
		output82,
		{ query: ['platform', 'account_id', 'source', 'from', 'to', 'refresh'] },
	),
	'socialAnalytics.insights': define(
		'GET',
		'/social/analytics/insights',
		{
			platform: z.string().optional(),
			account_id: z.int().optional(),
			source: z.string().optional(),
			refresh: z.string().optional(),
		},
		output83,
		{ query: ['platform', 'account_id', 'source', 'refresh'] },
	),
	'socialAnalytics.list': define(
		'GET',
		'/social/analytics',
		{
			platform: z.string().optional(),
			account_id: z.int().optional(),
			source: z.string().optional(),
			from: z.string().optional(),
			to: z.string().optional(),
			sort: z.string().optional(),
			page: z.int().min(1).optional(),
			refresh: z.string().optional(),
		},
		output84,
		{
			query: [
				'platform',
				'account_id',
				'source',
				'from',
				'to',
				'sort',
				'page',
				'refresh',
			],
		},
	),
	'socialAnalytics.post': define(
		'GET',
		'/social/analytics/posts/{postId}',
		{
			postId: z.string().min(1),
			from: z.string().optional(),
			to: z.string().optional(),
			refresh: z.string().optional(),
		},
		output85,
		{ query: ['from', 'to', 'refresh'] },
	),
	'community.list': define(
		'GET',
		'/social/community',
		{
			state: z.string().optional(),
			kind: z.string().optional(),
			platform: z.string().optional(),
			accountId: z.int().optional(),
			postId: z.int().optional(),
			q: z.string().optional(),
			limit: z.int().min(1).optional(),
			cursor: z.string().optional(),
		},
		output86,
		{
			query: [
				'state',
				'kind',
				'platform',
				'accountId',
				'postId',
				'q',
				'limit',
				'cursor',
			],
		},
	),
	'community.countOpen': define(
		'GET',
		'/social/community/summary',
		{},
		output87,
		{},
	),
	'community.get': define(
		'GET',
		'/social/community/{id}',
		{ id: z.int() },
		output88,
		{},
	),
	'community.moderate': define(
		'PATCH',
		'/social/community/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				hidden: z.boolean().optional(),
				liked: z.boolean().optional(),
				state: z.string().optional(),
			}),
		},
		output88,
		{ body: 'body' },
	),
	'community.delete': define(
		'DELETE',
		'/social/community/{id}',
		{ id: z.string().min(1) },
		output89,
		{},
	),
	'community.reply': define(
		'POST',
		'/social/community/{id}/reply',
		{
			id: z.string().min(1),
			body: z.strictObject({
				text: z.string(),
				attachmentUrl: z.string().optional(),
			}),
		},
		output90,
		{ body: 'body' },
	),
	'community.privateReply': define(
		'POST',
		'/social/community/{id}/private-reply',
		{ id: z.string().min(1), body: z.strictObject({ text: z.string() }) },
		output90,
		{ body: 'body' },
	),
	'connectSessions.cancel': define(
		'DELETE',
		'/social/connect-sessions/{sessionId}',
		{ sessionId: z.string().min(1) },
		output91,
		{},
	),
	'connectSessions.get': define(
		'GET',
		'/social/connect-sessions/{sessionId}',
		{ sessionId: z.string().min(1) },
		output92,
		{},
	),
	'conversations.list': define(
		'GET',
		'/social/conversations',
		{
			state: z.string().optional(),
			platform: z.string().optional(),
			accountId: z.int().optional(),
			unread: z.boolean().optional(),
			q: z.string().optional(),
			limit: z.int().min(1).optional(),
			cursor: z.string().optional(),
		},
		output93,
		{
			query: [
				'state',
				'platform',
				'accountId',
				'unread',
				'q',
				'limit',
				'cursor',
			],
		},
	),
	'conversations.get': define(
		'GET',
		'/social/conversations/{id}',
		{ id: z.int() },
		output94,
		{},
	),
	'conversations.markDoneOrRead': define(
		'PATCH',
		'/social/conversations/{id}',
		{
			id: z.union([z.string().min(1), z.int().positive()]),
			body: z.strictObject({
				state: z.enum(['open', 'done']).optional(),
				read: z.boolean().optional(),
			}),
		},
		output94,
		{ body: 'body' },
	),
	'messages.list': define(
		'GET',
		'/social/conversations/{id}/messages',
		{
			id: z.union([z.string().min(1), z.int().positive()]),
			limit: z.int().min(1).max(100).optional(),
			cursor: z.string().min(1).optional(),
		},
		output95,
		{ query: ['limit', 'cursor'] },
	),
	'messages.send': define(
		'POST',
		'/social/conversations/{id}/messages',
		{
			id: z.union([z.string().min(1), z.int().positive()]),
			'Idempotency-Key': z
				.string()
				.min(1)
				.max(255)
				.regex(/^[!-~]+$/)
				.optional(),
			body: z.strictObject({
				text: z.string().optional(),
				attachmentUrl: z.url({ protocol: /^https?$/ }).optional(),
				attachmentType: z.enum(['image', 'video', 'file']).optional(),
			}),
		},
		output96,
		{ body: 'body', headers: ['Idempotency-Key'] },
	),
	'socialPosts.discard': define(
		'DELETE',
		'/social/posts/{postId}',
		{ postId: z.string().min(1) },
		output97,
		{},
	),
	'socialPosts.get': define(
		'GET',
		'/social/posts/{postId}',
		{ postId: z.string().min(1) },
		output98,
		{},
	),
	'socialPosts.update': define(
		'PATCH',
		'/social/posts/{postId}',
		{
			postId: z.string().min(1),
			body: z.strictObject({
				content: z.string().optional(),
				media_urls: z.array(z.json()).optional(),
				media_url: z.url({ protocol: /^https?$/ }).optional(),
				accounts: z.array(z.json()).optional(),
				platforms: z.array(z.json()).optional(),
				status: z.string().optional(),
				scheduled_for: z.iso.datetime({ offset: true }).optional(),
				timezone: z.string().optional(),
				platformOptions: z.record(z.string(), z.json()).optional(),
				tiktokSettings: z.record(z.string(), z.json()).optional(),
				tags: z.array(z.json()).optional(),
			}),
		},
		output99,
		{ body: 'body' },
	),
	'socialPosts.publish': define(
		'POST',
		'/social/posts/{postId}/publish',
		{ postId: z.string().min(1) },
		output100,
		{},
	),
	'socialPosts.list': define(
		'GET',
		'/social/posts',
		{
			status: z.string().optional(),
			platform: z.string().optional(),
			account_id: z.int().optional(),
			limit: z.int().min(1).optional(),
			cursor: z.int().optional(),
		},
		output101,
		{ query: ['status', 'platform', 'account_id', 'limit', 'cursor'] },
	),
	'socialPosts.publishNow': define(
		'POST',
		'/social/publish',
		{
			body: z.strictObject({
				accounts: z.array(z.int()).optional(),
				platforms: z.array(z.string()).optional(),
				content: z.string().optional(),
				media_url: z.url({ protocol: /^https?$/ }).optional(),
				media_urls: z.array(z.json()).optional(),
				status: z.string().optional(),
				scheduled_for: z.iso.datetime({ offset: true }).optional(),
				timezone: z.string().optional(),
				platformOptions: z.record(z.string(), z.json()).optional(),
				tiktokSettings: z.record(z.string(), z.json()).optional(),
				tags: z.array(z.string()).optional(),
			}),
		},
		output102,
		{ body: 'body' },
	),
	'templates.delete': define(
		'DELETE',
		'/studio/templates/{templateId}/delete',
		{ templateId: z.int() },
		output51,
		{},
	),
	'templates.duplicate': define(
		'POST',
		'/studio/templates/{templateId}/duplicate',
		{
			templateId: z.string().min(1),
			body: z.strictObject({
				workspaceId: z.int().optional(),
				name: z.string().optional(),
				description: z.string().optional(),
				embed_user_id: z.string().optional(),
			}),
		},
		output103,
		{ body: 'body' },
	),
	'templates.get': define(
		'GET',
		'/studio/templates/{templateId}',
		{ templateId: z.string().min(1) },
		output104,
		{},
	),
	'templates.list': define(
		'GET',
		'/studio/templates/all',
		{
			page: z.int().min(1).optional(),
			limit: z.int().min(1).max(40).optional(),
			search: z.string().optional(),
			tags: z.string().optional(),
			embedId: z.string().optional(),
			embedUserId: z.string().optional(),
		},
		output105,
		{ query: ['page', 'limit', 'search', 'tags', 'embedId', 'embedUserId'] },
	),
	'templates.move': define(
		'PATCH',
		'/studio/templates/{templateId}/folder',
		{
			templateId: z.int(),
			body: z.strictObject({ folder_id: z.int().nullable() }),
		},
		output106,
		{ body: 'body' },
	),
	'folders.delete': define(
		'DELETE',
		'/studio/folders/{folderId}',
		{ folderId: z.int() },
		output89,
		{},
	),
	'folders.update': define(
		'PATCH',
		'/studio/folders/{folderId}',
		{ folderId: z.int(), body: z.strictObject({ name: z.string() }) },
		output107,
		{ body: 'body' },
	),
	'folders.list': define('GET', '/studio/folders', {}, output108, {}),
	'folders.create': define(
		'POST',
		'/studio/folders',
		{ body: z.strictObject({ name: z.string() }) },
		output109,
		{ body: 'body' },
	),
	'templateSharing.get': define(
		'GET',
		'/studio/templates/{templateId}/share',
		{ templateId: z.int() },
		output110,
		{},
	),
	'templateSharing.post': define(
		'POST',
		'/studio/templates/{templateId}/share',
		{
			templateId: z.int(),
			body: z.strictObject({
				enabled: z.boolean().optional(),
				allow_duplication: z.boolean().optional(),
			}),
		},
		output110,
		{ body: 'body' },
	),
	'versions.create': define(
		'POST',
		'/studio/templates/{templateId}/versions',
		{
			templateId: z.string().min(1),
			body: z.strictObject({ label: z.string() }),
		},
		output111,
		{ body: 'body' },
	),
	'versions.list': define(
		'GET',
		'/studio/templates/{templateId}/versions',
		{ templateId: z.string().min(1) },
		output112,
		{},
	),
	'versions.delete': define(
		'DELETE',
		'/studio/templates/{templateId}/versions/{versionId}',
		{ templateId: z.string().min(1), versionId: z.string().min(1) },
		output113,
		{},
	),
	'versions.get': define(
		'GET',
		'/studio/templates/{templateId}/versions/{versionId}',
		{
			templateId: z.string().min(1),
			versionId: z.string().min(1),
			snapshot: z.boolean().optional(),
		},
		output114,
		{ query: ['snapshot'] },
	),
	'versions.update': define(
		'PATCH',
		'/studio/templates/{templateId}/versions/{versionId}',
		{
			templateId: z.string().min(1),
			versionId: z.string().min(1),
			body: z.strictObject({ label: z.string() }),
		},
		output115,
		{ body: 'body' },
	),
	'versions.duplicate': define(
		'POST',
		'/studio/templates/{templateId}/versions/{versionId}/duplicate',
		{
			templateId: z.string().min(1),
			versionId: z.string().min(1),
			body: z.strictObject({ name: z.string().optional() }),
		},
		output116,
		{ body: 'body' },
	),
	'versions.restore': define(
		'POST',
		'/studio/templates/{templateId}/versions/{versionId}/restore',
		{ templateId: z.string().min(1), versionId: z.string().min(1) },
		output117,
		{},
	),
	'workflows.create': define(
		'POST',
		'/workflows',
		{
			body: z.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				steps: z.array(
					z.strictObject({
						key: z.string().optional(),
						type: z.string().optional(),
						config: z
							.strictObject({
								folderId: z.string().optional(),
								'': z.json().optional(),
								pollInterval: z.int().optional(),
								templateId: z.string().optional(),
								format: z.string().optional(),
								mapping: z
									.strictObject({
										headline: z.string().optional(),
										hero_image: z.string().optional(),
									})
									.optional(),
							})
							.optional(),
					}),
				),
				status: z.string().optional(),
				metadata: z.record(z.string(), z.json()).optional(),
			}),
		},
		output118,
		{ body: 'body' },
	),
	'workflows.list': define(
		'GET',
		'/workflows',
		{
			status: z.string().optional(),
			limit: z.int().min(1).optional(),
			offset: z.int().optional(),
		},
		output119,
		{ query: ['status', 'limit', 'offset'] },
	),
	'workflows.delete': define(
		'DELETE',
		'/workflows/{id}',
		{ id: z.int() },
		output120,
		{},
	),
	'workflows.get': define(
		'GET',
		'/workflows/{id}',
		{ id: z.int() },
		output121,
		{},
	),
	'workflows.update': define(
		'PATCH',
		'/workflows/{id}',
		{
			id: z.int(),
			body: z.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				steps: z.array(z.json()).optional(),
				status: z.string().optional(),
				metadata: z.record(z.string(), z.json()).optional(),
			}),
		},
		output122,
		{ body: 'body' },
	),
	'workflowRuns.get': define(
		'GET',
		'/workflows/{id}/runs/{runId}',
		{ id: z.int(), runId: z.int() },
		output123,
		{},
	),
	'workflowRuns.create': define(
		'POST',
		'/workflows/{id}/run',
		{ id: z.int() },
		output124,
		{},
	),
	'workflowRuns.list': define(
		'GET',
		'/workflows/{id}/runs',
		{ id: z.int(), limit: z.int().min(1).optional() },
		output125,
		{ query: ['limit'] },
	),
	'workflowSharing.get': define(
		'GET',
		'/workflows/{id}/share',
		{ id: z.int() },
		output126,
		{},
	),
	'workflowSharing.post': define(
		'POST',
		'/workflows/{id}/share',
		{
			id: z.int(),
			body: z.strictObject({
				enabled: z.boolean().optional(),
				includeTemplate: z.boolean().optional(),
			}),
		},
		output126,
		{ body: 'body' },
	),
	'workspace.get': define('GET', '/workspace', {}, output127, {}),
	'workspace.update': define(
		'PATCH',
		'/workspace',
		{
			body: z.strictObject({
				title: z.string().optional(),
				slug: z.string().optional(),
			}),
		},
		output128,
		{ body: 'body' },
	),
	'workspaceLogs.list': define(
		'GET',
		'/workspace/logs',
		{
			limit: z.number().optional(),
			cursor: z.number().optional(),
			status: z.string().optional(),
			source: z.string().optional(),
			source_client: z.string().optional(),
			template_id: z.string().optional(),
			format: z.string().optional(),
			from: z.string().optional(),
			to: z.string().optional(),
		},
		output129,
		{
			query: [
				'limit',
				'cursor',
				'status',
				'source',
				'source_client',
				'template_id',
				'format',
				'from',
				'to',
			],
		},
	),
	'webhookEndpoints.list': define('GET', '/webhooks', {}, output130, {}),
	'webhookEndpoints.create': define(
		'POST',
		'/webhooks',
		{
			body: z.strictObject({
				url: z.url({ protocol: /^https?$/ }),
				events: z
					.array(
						z.enum([
							'social.comment.received',
							'social.review.received',
							'social.message.received',
							'approval.item.added',
							'approval.item.moved',
							'approval.item.removed',
							'approval.decision.created',
							'approval.decision.revoked',
							'approval.edit.started',
							'approval.override.used',
							'template.render_gate.changed',
							'comment.created',
							'comment.resolved',
						]),
					)
					.min(1),
				description: z.string().optional(),
			}),
		},
		output131,
		{ body: 'body' },
	),
	'webhookEndpoints.get': define(
		'GET',
		'/webhooks/{id}',
		{ id: z.string().min(1) },
		output131,
		{},
	),
	'webhookEndpoints.update': define(
		'PATCH',
		'/webhooks/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				url: z.url({ protocol: /^https?$/ }).optional(),
				events: z
					.array(
						z.enum([
							'social.comment.received',
							'social.review.received',
							'social.message.received',
							'approval.item.added',
							'approval.item.moved',
							'approval.item.removed',
							'approval.decision.created',
							'approval.decision.revoked',
							'approval.edit.started',
							'approval.override.used',
							'template.render_gate.changed',
							'comment.created',
							'comment.resolved',
						]),
					)
					.min(1)
					.optional(),
				description: z.string().optional(),
				active: z.boolean().optional(),
				rotateSecret: z.boolean().optional(),
			}),
		},
		output131,
		{ body: 'body' },
	),
	'webhookEndpoints.delete': define(
		'DELETE',
		'/webhooks/{id}',
		{ id: z.string().min(1) },
		output89,
		{},
	),
	'webhookEndpoints.sendTest': define(
		'POST',
		'/webhooks/{id}/test',
		{ id: z.string().min(1) },
		output89,
		{},
	),
	'webhookEndpoints.listDeliveries': define(
		'GET',
		'/webhooks/{id}/deliveries',
		{
			limit: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
			status: z.enum(['pending', 'delivered', 'failed']).optional(),
			id: z.string().min(1),
		},
		output132,
		{ query: ['limit', 'cursor', 'status'] },
	),
} as const;
export const endpoints = {
	aiPresets: {
		list: operations['aiPresets.list'].endpoint,
	},
	aiVideos: {
		estimate: operations['aiVideos.estimate'].endpoint,
		create: operations['aiVideos.create'].endpoint,
	},
	comments: {
		create: operations['comments.create'].endpoint,
		list: operations['comments.list'].endpoint,
		delete: operations['comments.delete'].endpoint,
		update: operations['comments.update'].endpoint,
		resolve: operations['comments.resolve'].endpoint,
	},
	approvalDecisions: {
		approve: operations['approvalDecisions.approve'].endpoint,
		bulkApprove: operations['approvalDecisions.bulkApprove'].endpoint,
		requestChanges: operations['approvalDecisions.requestChanges'].endpoint,
		revoke: operations['approvalDecisions.revoke'].endpoint,
	},
	approvalActivity: {
		list: operations['approvalActivity.list'].endpoint,
	},
	approvalFlows: {
		archive: operations['approvalFlows.archive'].endpoint,
		create: operations['approvalFlows.create'].endpoint,
		list: operations['approvalFlows.list'].endpoint,
		duplicate: operations['approvalFlows.duplicate'].endpoint,
		createFromPreset: operations['approvalFlows.createFromPreset'].endpoint,
		get: operations['approvalFlows.get'].endpoint,
		update: operations['approvalFlows.update'].endpoint,
	},
	workspaceGroups: {
		archive: operations['workspaceGroups.archive'].endpoint,
		create: operations['workspaceGroups.create'].endpoint,
		list: operations['workspaceGroups.list'].endpoint,
		get: operations['workspaceGroups.get'].endpoint,
		update: operations['workspaceGroups.update'].endpoint,
	},
	workspaceGroupMembers: {
		add: operations['workspaceGroupMembers.add'].endpoint,
		remove: operations['workspaceGroupMembers.remove'].endpoint,
	},
	approvalInbox: {
		get: operations['approvalInbox.get'].endpoint,
	},
	approvalItems: {
		add: operations['approvalItems.add'].endpoint,
		list: operations['approvalItems.list'].endpoint,
		bulkAdd: operations['approvalItems.bulkAdd'].endpoint,
		bulkMove: operations['approvalItems.bulkMove'].endpoint,
		finishEdit: operations['approvalItems.finishEdit'].endpoint,
		move: operations['approvalItems.move'].endpoint,
		remove: operations['approvalItems.remove'].endpoint,
		startEdit: operations['approvalItems.startEdit'].endpoint,
	},
	notifications: {
		archive: operations['notifications.archive'].endpoint,
		list: operations['notifications.list'].endpoint,
		read: operations['notifications.read'].endpoint,
	},
	approvalPeople: {
		list: operations['approvalPeople.list'].endpoint,
	},
	approvalPermissions: {
		get: operations['approvalPermissions.get'].endpoint,
		set: operations['approvalPermissions.set'].endpoint,
	},
	notificationPreferences: {
		get: operations['notificationPreferences.get'].endpoint,
		set: operations['notificationPreferences.set'].endpoint,
	},
	approvalPresets: {
		list: operations['approvalPresets.list'].endpoint,
	},
	approvalStages: {
		archive: operations['approvalStages.archive'].endpoint,
		create: operations['approvalStages.create'].endpoint,
		list: operations['approvalStages.list'].endpoint,
		reorder: operations['approvalStages.reorder'].endpoint,
		update: operations['approvalStages.update'].endpoint,
	},
	templateApprovals: {
		get: operations['templateApprovals.get'].endpoint,
	},
	templateWatchers: {
		set: operations['templateWatchers.set'].endpoint,
	},
	renderJobs: {
		cancel: operations['renderJobs.cancel'].endpoint,
		get: operations['renderJobs.get'].endpoint,
		list: operations['renderJobs.list'].endpoint,
	},
	brandImages: {
		delete: operations['brandImages.delete'].endpoint,
		list: operations['brandImages.list'].endpoint,
		create: operations['brandImages.create'].endpoint,
		update: operations['brandImages.update'].endpoint,
	},
	brandAssets: {
		search: operations['brandAssets.search'].endpoint,
	},
	brandAudio: {
		delete: operations['brandAudio.delete'].endpoint,
		list: operations['brandAudio.list'].endpoint,
		create: operations['brandAudio.create'].endpoint,
		update: operations['brandAudio.update'].endpoint,
	},
	brandColors: {
		delete: operations['brandColors.delete'].endpoint,
		list: operations['brandColors.list'].endpoint,
		create: operations['brandColors.create'].endpoint,
		update: operations['brandColors.update'].endpoint,
	},
	brandVideos: {
		delete: operations['brandVideos.delete'].endpoint,
		list: operations['brandVideos.list'].endpoint,
		create: operations['brandVideos.create'].endpoint,
		update: operations['brandVideos.update'].endpoint,
	},
	brandFonts: {
		delete: operations['brandFonts.delete'].endpoint,
		list: operations['brandFonts.list'].endpoint,
		create: operations['brandFonts.create'].endpoint,
		update: operations['brandFonts.update'].endpoint,
	},
	templates: {
		importCanva: operations['templates.importCanva'].endpoint,
		generateVariants: operations['templates.generateVariants'].endpoint,
		bulkCreate: operations['templates.bulkCreate'].endpoint,
		create: operations['templates.create'].endpoint,
		update: operations['templates.update'].endpoint,
		updateLayers: operations['templates.updateLayers'].endpoint,
		updateModifications: operations['templates.updateModifications'].endpoint,
		updatePages: operations['templates.updatePages'].endpoint,
		delete: operations['templates.delete'].endpoint,
		duplicate: operations['templates.duplicate'].endpoint,
		get: operations['templates.get'].endpoint,
		list: operations['templates.list'].endpoint,
		move: operations['templates.move'].endpoint,
	},
	profile: {
		get: operations['profile.get'].endpoint,
		update: operations['profile.update'].endpoint,
	},
	renders: {
		create: operations['renders.create'].endpoint,
		createFromUtility: operations['renders.createFromUtility'].endpoint,
	},
	socialAccounts: {
		disconnect: operations['socialAccounts.disconnect'].endpoint,
		list: operations['socialAccounts.list'].endpoint,
	},
	socialAnalytics: {
		accounts: operations['socialAnalytics.accounts'].endpoint,
		daily: operations['socialAnalytics.daily'].endpoint,
		insights: operations['socialAnalytics.insights'].endpoint,
		list: operations['socialAnalytics.list'].endpoint,
		post: operations['socialAnalytics.post'].endpoint,
	},
	community: {
		list: operations['community.list'].endpoint,
		countOpen: operations['community.countOpen'].endpoint,
		get: operations['community.get'].endpoint,
		moderate: operations['community.moderate'].endpoint,
		delete: operations['community.delete'].endpoint,
		reply: operations['community.reply'].endpoint,
		privateReply: operations['community.privateReply'].endpoint,
	},
	connectSessions: {
		cancel: operations['connectSessions.cancel'].endpoint,
		get: operations['connectSessions.get'].endpoint,
	},
	conversations: {
		list: operations['conversations.list'].endpoint,
		get: operations['conversations.get'].endpoint,
		markDoneOrRead: operations['conversations.markDoneOrRead'].endpoint,
	},
	messages: {
		list: operations['messages.list'].endpoint,
		send: operations['messages.send'].endpoint,
	},
	socialPosts: {
		discard: operations['socialPosts.discard'].endpoint,
		get: operations['socialPosts.get'].endpoint,
		update: operations['socialPosts.update'].endpoint,
		publish: operations['socialPosts.publish'].endpoint,
		list: operations['socialPosts.list'].endpoint,
		publishNow: operations['socialPosts.publishNow'].endpoint,
	},
	folders: {
		delete: operations['folders.delete'].endpoint,
		update: operations['folders.update'].endpoint,
		list: operations['folders.list'].endpoint,
		create: operations['folders.create'].endpoint,
	},
	templateSharing: {
		get: operations['templateSharing.get'].endpoint,
		post: operations['templateSharing.post'].endpoint,
	},
	versions: {
		create: operations['versions.create'].endpoint,
		list: operations['versions.list'].endpoint,
		delete: operations['versions.delete'].endpoint,
		get: operations['versions.get'].endpoint,
		update: operations['versions.update'].endpoint,
		duplicate: operations['versions.duplicate'].endpoint,
		restore: operations['versions.restore'].endpoint,
	},
	workflows: {
		create: operations['workflows.create'].endpoint,
		list: operations['workflows.list'].endpoint,
		delete: operations['workflows.delete'].endpoint,
		get: operations['workflows.get'].endpoint,
		update: operations['workflows.update'].endpoint,
	},
	workflowRuns: {
		get: operations['workflowRuns.get'].endpoint,
		create: operations['workflowRuns.create'].endpoint,
		list: operations['workflowRuns.list'].endpoint,
	},
	workflowSharing: {
		get: operations['workflowSharing.get'].endpoint,
		post: operations['workflowSharing.post'].endpoint,
	},
	workspace: {
		get: operations['workspace.get'].endpoint,
		update: operations['workspace.update'].endpoint,
	},
	workspaceLogs: {
		list: operations['workspaceLogs.list'].endpoint,
	},
	webhookEndpoints: {
		list: operations['webhookEndpoints.list'].endpoint,
		create: operations['webhookEndpoints.create'].endpoint,
		get: operations['webhookEndpoints.get'].endpoint,
		update: operations['webhookEndpoints.update'].endpoint,
		delete: operations['webhookEndpoints.delete'].endpoint,
		sendTest: operations['webhookEndpoints.sendTest'].endpoint,
		listDeliveries: operations['webhookEndpoints.listDeliveries'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'aiPresets.list': {
		input: operations['aiPresets.list'].input,
		output: operations['aiPresets.list'].output,
	},
	'aiVideos.estimate': {
		input: operations['aiVideos.estimate'].input,
		output: operations['aiVideos.estimate'].output,
	},
	'aiVideos.create': {
		input: operations['aiVideos.create'].input,
		output: operations['aiVideos.create'].output,
	},
	'comments.create': {
		input: operations['comments.create'].input,
		output: operations['comments.create'].output,
	},
	'comments.list': {
		input: operations['comments.list'].input,
		output: operations['comments.list'].output,
	},
	'comments.delete': {
		input: operations['comments.delete'].input,
		output: operations['comments.delete'].output,
	},
	'comments.update': {
		input: operations['comments.update'].input,
		output: operations['comments.update'].output,
	},
	'comments.resolve': {
		input: operations['comments.resolve'].input,
		output: operations['comments.resolve'].output,
	},
	'approvalDecisions.approve': {
		input: operations['approvalDecisions.approve'].input,
		output: operations['approvalDecisions.approve'].output,
	},
	'approvalDecisions.bulkApprove': {
		input: operations['approvalDecisions.bulkApprove'].input,
		output: operations['approvalDecisions.bulkApprove'].output,
	},
	'approvalDecisions.requestChanges': {
		input: operations['approvalDecisions.requestChanges'].input,
		output: operations['approvalDecisions.requestChanges'].output,
	},
	'approvalDecisions.revoke': {
		input: operations['approvalDecisions.revoke'].input,
		output: operations['approvalDecisions.revoke'].output,
	},
	'approvalActivity.list': {
		input: operations['approvalActivity.list'].input,
		output: operations['approvalActivity.list'].output,
	},
	'approvalFlows.archive': {
		input: operations['approvalFlows.archive'].input,
		output: operations['approvalFlows.archive'].output,
	},
	'approvalFlows.create': {
		input: operations['approvalFlows.create'].input,
		output: operations['approvalFlows.create'].output,
	},
	'approvalFlows.list': {
		input: operations['approvalFlows.list'].input,
		output: operations['approvalFlows.list'].output,
	},
	'approvalFlows.duplicate': {
		input: operations['approvalFlows.duplicate'].input,
		output: operations['approvalFlows.duplicate'].output,
	},
	'approvalFlows.createFromPreset': {
		input: operations['approvalFlows.createFromPreset'].input,
		output: operations['approvalFlows.createFromPreset'].output,
	},
	'approvalFlows.get': {
		input: operations['approvalFlows.get'].input,
		output: operations['approvalFlows.get'].output,
	},
	'approvalFlows.update': {
		input: operations['approvalFlows.update'].input,
		output: operations['approvalFlows.update'].output,
	},
	'workspaceGroups.archive': {
		input: operations['workspaceGroups.archive'].input,
		output: operations['workspaceGroups.archive'].output,
	},
	'workspaceGroups.create': {
		input: operations['workspaceGroups.create'].input,
		output: operations['workspaceGroups.create'].output,
	},
	'workspaceGroups.list': {
		input: operations['workspaceGroups.list'].input,
		output: operations['workspaceGroups.list'].output,
	},
	'workspaceGroups.get': {
		input: operations['workspaceGroups.get'].input,
		output: operations['workspaceGroups.get'].output,
	},
	'workspaceGroups.update': {
		input: operations['workspaceGroups.update'].input,
		output: operations['workspaceGroups.update'].output,
	},
	'workspaceGroupMembers.add': {
		input: operations['workspaceGroupMembers.add'].input,
		output: operations['workspaceGroupMembers.add'].output,
	},
	'workspaceGroupMembers.remove': {
		input: operations['workspaceGroupMembers.remove'].input,
		output: operations['workspaceGroupMembers.remove'].output,
	},
	'approvalInbox.get': {
		input: operations['approvalInbox.get'].input,
		output: operations['approvalInbox.get'].output,
	},
	'approvalItems.add': {
		input: operations['approvalItems.add'].input,
		output: operations['approvalItems.add'].output,
	},
	'approvalItems.list': {
		input: operations['approvalItems.list'].input,
		output: operations['approvalItems.list'].output,
	},
	'approvalItems.bulkAdd': {
		input: operations['approvalItems.bulkAdd'].input,
		output: operations['approvalItems.bulkAdd'].output,
	},
	'approvalItems.bulkMove': {
		input: operations['approvalItems.bulkMove'].input,
		output: operations['approvalItems.bulkMove'].output,
	},
	'approvalItems.finishEdit': {
		input: operations['approvalItems.finishEdit'].input,
		output: operations['approvalItems.finishEdit'].output,
	},
	'approvalItems.move': {
		input: operations['approvalItems.move'].input,
		output: operations['approvalItems.move'].output,
	},
	'approvalItems.remove': {
		input: operations['approvalItems.remove'].input,
		output: operations['approvalItems.remove'].output,
	},
	'approvalItems.startEdit': {
		input: operations['approvalItems.startEdit'].input,
		output: operations['approvalItems.startEdit'].output,
	},
	'notifications.archive': {
		input: operations['notifications.archive'].input,
		output: operations['notifications.archive'].output,
	},
	'notifications.list': {
		input: operations['notifications.list'].input,
		output: operations['notifications.list'].output,
	},
	'notifications.read': {
		input: operations['notifications.read'].input,
		output: operations['notifications.read'].output,
	},
	'approvalPeople.list': {
		input: operations['approvalPeople.list'].input,
		output: operations['approvalPeople.list'].output,
	},
	'approvalPermissions.get': {
		input: operations['approvalPermissions.get'].input,
		output: operations['approvalPermissions.get'].output,
	},
	'approvalPermissions.set': {
		input: operations['approvalPermissions.set'].input,
		output: operations['approvalPermissions.set'].output,
	},
	'notificationPreferences.get': {
		input: operations['notificationPreferences.get'].input,
		output: operations['notificationPreferences.get'].output,
	},
	'notificationPreferences.set': {
		input: operations['notificationPreferences.set'].input,
		output: operations['notificationPreferences.set'].output,
	},
	'approvalPresets.list': {
		input: operations['approvalPresets.list'].input,
		output: operations['approvalPresets.list'].output,
	},
	'approvalStages.archive': {
		input: operations['approvalStages.archive'].input,
		output: operations['approvalStages.archive'].output,
	},
	'approvalStages.create': {
		input: operations['approvalStages.create'].input,
		output: operations['approvalStages.create'].output,
	},
	'approvalStages.list': {
		input: operations['approvalStages.list'].input,
		output: operations['approvalStages.list'].output,
	},
	'approvalStages.reorder': {
		input: operations['approvalStages.reorder'].input,
		output: operations['approvalStages.reorder'].output,
	},
	'approvalStages.update': {
		input: operations['approvalStages.update'].input,
		output: operations['approvalStages.update'].output,
	},
	'templateApprovals.get': {
		input: operations['templateApprovals.get'].input,
		output: operations['templateApprovals.get'].output,
	},
	'templateWatchers.set': {
		input: operations['templateWatchers.set'].input,
		output: operations['templateWatchers.set'].output,
	},
	'renderJobs.cancel': {
		input: operations['renderJobs.cancel'].input,
		output: operations['renderJobs.cancel'].output,
	},
	'renderJobs.get': {
		input: operations['renderJobs.get'].input,
		output: operations['renderJobs.get'].output,
	},
	'renderJobs.list': {
		input: operations['renderJobs.list'].input,
		output: operations['renderJobs.list'].output,
	},
	'brandImages.delete': {
		input: operations['brandImages.delete'].input,
		output: operations['brandImages.delete'].output,
	},
	'brandImages.list': {
		input: operations['brandImages.list'].input,
		output: operations['brandImages.list'].output,
	},
	'brandImages.create': {
		input: operations['brandImages.create'].input,
		output: operations['brandImages.create'].output,
	},
	'brandAssets.search': {
		input: operations['brandAssets.search'].input,
		output: operations['brandAssets.search'].output,
	},
	'brandImages.update': {
		input: operations['brandImages.update'].input,
		output: operations['brandImages.update'].output,
	},
	'brandAudio.delete': {
		input: operations['brandAudio.delete'].input,
		output: operations['brandAudio.delete'].output,
	},
	'brandAudio.list': {
		input: operations['brandAudio.list'].input,
		output: operations['brandAudio.list'].output,
	},
	'brandAudio.create': {
		input: operations['brandAudio.create'].input,
		output: operations['brandAudio.create'].output,
	},
	'brandAudio.update': {
		input: operations['brandAudio.update'].input,
		output: operations['brandAudio.update'].output,
	},
	'brandColors.delete': {
		input: operations['brandColors.delete'].input,
		output: operations['brandColors.delete'].output,
	},
	'brandColors.list': {
		input: operations['brandColors.list'].input,
		output: operations['brandColors.list'].output,
	},
	'brandColors.create': {
		input: operations['brandColors.create'].input,
		output: operations['brandColors.create'].output,
	},
	'brandColors.update': {
		input: operations['brandColors.update'].input,
		output: operations['brandColors.update'].output,
	},
	'brandVideos.delete': {
		input: operations['brandVideos.delete'].input,
		output: operations['brandVideos.delete'].output,
	},
	'brandVideos.list': {
		input: operations['brandVideos.list'].input,
		output: operations['brandVideos.list'].output,
	},
	'brandVideos.create': {
		input: operations['brandVideos.create'].input,
		output: operations['brandVideos.create'].output,
	},
	'brandVideos.update': {
		input: operations['brandVideos.update'].input,
		output: operations['brandVideos.update'].output,
	},
	'brandFonts.delete': {
		input: operations['brandFonts.delete'].input,
		output: operations['brandFonts.delete'].output,
	},
	'brandFonts.list': {
		input: operations['brandFonts.list'].input,
		output: operations['brandFonts.list'].output,
	},
	'brandFonts.create': {
		input: operations['brandFonts.create'].input,
		output: operations['brandFonts.create'].output,
	},
	'brandFonts.update': {
		input: operations['brandFonts.update'].input,
		output: operations['brandFonts.update'].output,
	},
	'templates.importCanva': {
		input: operations['templates.importCanva'].input,
		output: operations['templates.importCanva'].output,
	},
	'templates.generateVariants': {
		input: operations['templates.generateVariants'].input,
		output: operations['templates.generateVariants'].output,
	},
	'templates.bulkCreate': {
		input: operations['templates.bulkCreate'].input,
		output: operations['templates.bulkCreate'].output,
	},
	'templates.create': {
		input: operations['templates.create'].input,
		output: operations['templates.create'].output,
	},
	'templates.update': {
		input: operations['templates.update'].input,
		output: operations['templates.update'].output,
	},
	'templates.updateLayers': {
		input: operations['templates.updateLayers'].input,
		output: operations['templates.updateLayers'].output,
	},
	'templates.updateModifications': {
		input: operations['templates.updateModifications'].input,
		output: operations['templates.updateModifications'].output,
	},
	'templates.updatePages': {
		input: operations['templates.updatePages'].input,
		output: operations['templates.updatePages'].output,
	},
	'profile.get': {
		input: operations['profile.get'].input,
		output: operations['profile.get'].output,
	},
	'profile.update': {
		input: operations['profile.update'].input,
		output: operations['profile.update'].output,
	},
	'renders.create': {
		input: operations['renders.create'].input,
		output: operations['renders.create'].output,
	},
	'renders.createFromUtility': {
		input: operations['renders.createFromUtility'].input,
		output: operations['renders.createFromUtility'].output,
	},
	'socialAccounts.disconnect': {
		input: operations['socialAccounts.disconnect'].input,
		output: operations['socialAccounts.disconnect'].output,
	},
	'socialAccounts.list': {
		input: operations['socialAccounts.list'].input,
		output: operations['socialAccounts.list'].output,
	},
	'socialAnalytics.accounts': {
		input: operations['socialAnalytics.accounts'].input,
		output: operations['socialAnalytics.accounts'].output,
	},
	'socialAnalytics.daily': {
		input: operations['socialAnalytics.daily'].input,
		output: operations['socialAnalytics.daily'].output,
	},
	'socialAnalytics.insights': {
		input: operations['socialAnalytics.insights'].input,
		output: operations['socialAnalytics.insights'].output,
	},
	'socialAnalytics.list': {
		input: operations['socialAnalytics.list'].input,
		output: operations['socialAnalytics.list'].output,
	},
	'socialAnalytics.post': {
		input: operations['socialAnalytics.post'].input,
		output: operations['socialAnalytics.post'].output,
	},
	'community.list': {
		input: operations['community.list'].input,
		output: operations['community.list'].output,
	},
	'community.countOpen': {
		input: operations['community.countOpen'].input,
		output: operations['community.countOpen'].output,
	},
	'community.get': {
		input: operations['community.get'].input,
		output: operations['community.get'].output,
	},
	'community.moderate': {
		input: operations['community.moderate'].input,
		output: operations['community.moderate'].output,
	},
	'community.delete': {
		input: operations['community.delete'].input,
		output: operations['community.delete'].output,
	},
	'community.reply': {
		input: operations['community.reply'].input,
		output: operations['community.reply'].output,
	},
	'community.privateReply': {
		input: operations['community.privateReply'].input,
		output: operations['community.privateReply'].output,
	},
	'connectSessions.cancel': {
		input: operations['connectSessions.cancel'].input,
		output: operations['connectSessions.cancel'].output,
	},
	'connectSessions.get': {
		input: operations['connectSessions.get'].input,
		output: operations['connectSessions.get'].output,
	},
	'conversations.list': {
		input: operations['conversations.list'].input,
		output: operations['conversations.list'].output,
	},
	'conversations.get': {
		input: operations['conversations.get'].input,
		output: operations['conversations.get'].output,
	},
	'conversations.markDoneOrRead': {
		input: operations['conversations.markDoneOrRead'].input,
		output: operations['conversations.markDoneOrRead'].output,
	},
	'messages.list': {
		input: operations['messages.list'].input,
		output: operations['messages.list'].output,
	},
	'messages.send': {
		input: operations['messages.send'].input,
		output: operations['messages.send'].output,
	},
	'socialPosts.discard': {
		input: operations['socialPosts.discard'].input,
		output: operations['socialPosts.discard'].output,
	},
	'socialPosts.get': {
		input: operations['socialPosts.get'].input,
		output: operations['socialPosts.get'].output,
	},
	'socialPosts.update': {
		input: operations['socialPosts.update'].input,
		output: operations['socialPosts.update'].output,
	},
	'socialPosts.publish': {
		input: operations['socialPosts.publish'].input,
		output: operations['socialPosts.publish'].output,
	},
	'socialPosts.list': {
		input: operations['socialPosts.list'].input,
		output: operations['socialPosts.list'].output,
	},
	'socialPosts.publishNow': {
		input: operations['socialPosts.publishNow'].input,
		output: operations['socialPosts.publishNow'].output,
	},
	'templates.delete': {
		input: operations['templates.delete'].input,
		output: operations['templates.delete'].output,
	},
	'templates.duplicate': {
		input: operations['templates.duplicate'].input,
		output: operations['templates.duplicate'].output,
	},
	'templates.get': {
		input: operations['templates.get'].input,
		output: operations['templates.get'].output,
	},
	'templates.list': {
		input: operations['templates.list'].input,
		output: operations['templates.list'].output,
	},
	'templates.move': {
		input: operations['templates.move'].input,
		output: operations['templates.move'].output,
	},
	'folders.delete': {
		input: operations['folders.delete'].input,
		output: operations['folders.delete'].output,
	},
	'folders.update': {
		input: operations['folders.update'].input,
		output: operations['folders.update'].output,
	},
	'folders.list': {
		input: operations['folders.list'].input,
		output: operations['folders.list'].output,
	},
	'folders.create': {
		input: operations['folders.create'].input,
		output: operations['folders.create'].output,
	},
	'templateSharing.get': {
		input: operations['templateSharing.get'].input,
		output: operations['templateSharing.get'].output,
	},
	'templateSharing.post': {
		input: operations['templateSharing.post'].input,
		output: operations['templateSharing.post'].output,
	},
	'versions.create': {
		input: operations['versions.create'].input,
		output: operations['versions.create'].output,
	},
	'versions.list': {
		input: operations['versions.list'].input,
		output: operations['versions.list'].output,
	},
	'versions.delete': {
		input: operations['versions.delete'].input,
		output: operations['versions.delete'].output,
	},
	'versions.get': {
		input: operations['versions.get'].input,
		output: operations['versions.get'].output,
	},
	'versions.update': {
		input: operations['versions.update'].input,
		output: operations['versions.update'].output,
	},
	'versions.duplicate': {
		input: operations['versions.duplicate'].input,
		output: operations['versions.duplicate'].output,
	},
	'versions.restore': {
		input: operations['versions.restore'].input,
		output: operations['versions.restore'].output,
	},
	'workflows.create': {
		input: operations['workflows.create'].input,
		output: operations['workflows.create'].output,
	},
	'workflows.list': {
		input: operations['workflows.list'].input,
		output: operations['workflows.list'].output,
	},
	'workflows.delete': {
		input: operations['workflows.delete'].input,
		output: operations['workflows.delete'].output,
	},
	'workflows.get': {
		input: operations['workflows.get'].input,
		output: operations['workflows.get'].output,
	},
	'workflows.update': {
		input: operations['workflows.update'].input,
		output: operations['workflows.update'].output,
	},
	'workflowRuns.get': {
		input: operations['workflowRuns.get'].input,
		output: operations['workflowRuns.get'].output,
	},
	'workflowRuns.create': {
		input: operations['workflowRuns.create'].input,
		output: operations['workflowRuns.create'].output,
	},
	'workflowRuns.list': {
		input: operations['workflowRuns.list'].input,
		output: operations['workflowRuns.list'].output,
	},
	'workflowSharing.get': {
		input: operations['workflowSharing.get'].input,
		output: operations['workflowSharing.get'].output,
	},
	'workflowSharing.post': {
		input: operations['workflowSharing.post'].input,
		output: operations['workflowSharing.post'].output,
	},
	'workspace.get': {
		input: operations['workspace.get'].input,
		output: operations['workspace.get'].output,
	},
	'workspace.update': {
		input: operations['workspace.update'].input,
		output: operations['workspace.update'].output,
	},
	'workspaceLogs.list': {
		input: operations['workspaceLogs.list'].input,
		output: operations['workspaceLogs.list'].output,
	},
	'webhookEndpoints.list': {
		input: operations['webhookEndpoints.list'].input,
		output: operations['webhookEndpoints.list'].output,
	},
	'webhookEndpoints.create': {
		input: operations['webhookEndpoints.create'].input,
		output: operations['webhookEndpoints.create'].output,
	},
	'webhookEndpoints.get': {
		input: operations['webhookEndpoints.get'].input,
		output: operations['webhookEndpoints.get'].output,
	},
	'webhookEndpoints.update': {
		input: operations['webhookEndpoints.update'].input,
		output: operations['webhookEndpoints.update'].output,
	},
	'webhookEndpoints.delete': {
		input: operations['webhookEndpoints.delete'].input,
		output: operations['webhookEndpoints.delete'].output,
	},
	'webhookEndpoints.sendTest': {
		input: operations['webhookEndpoints.sendTest'].input,
		output: operations['webhookEndpoints.sendTest'].output,
	},
	'webhookEndpoints.listDeliveries': {
		input: operations['webhookEndpoints.listDeliveries'].input,
		output: operations['webhookEndpoints.listDeliveries'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'aiPresets.list': {
		riskLevel: 'read',
		description:
			'The role and look presets for AI video, with preview clips, plus the current AI credit rate card.',
	},
	'aiVideos.estimate': {
		riskLevel: 'write',
		description:
			'Send the same body as Generate an AI Video and get the credits it would cost, without generating anything.',
	},
	'aiVideos.create': {
		riskLevel: 'destructive',
		description:
			'Generate a short clip from a prompt, animate an image, or make a photo speak. This operation can use workspace credits.',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description:
			'Adds a comment or a reply (parentId) to a template, optionally pinned to a page or element.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Lists comment threads on a template, oldest first, with replies and resolved state.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description: 'Deletes your own comment.',
	},
	'comments.update': {
		riskLevel: 'destructive',
		description: 'Edits the text of a comment the signed-in person wrote.',
	},
	'comments.resolve': {
		riskLevel: 'destructive',
		description:
			'Marks a comment thread resolved, or reopens it with resolved: false.',
	},
	'approvalDecisions.approve': {
		riskLevel: 'destructive',
		description: 'Approves a template in its current review stage.',
	},
	'approvalDecisions.bulkApprove': {
		riskLevel: 'destructive',
		description:
			'Approves up to 100 templates at once, each with the reviewedVersion the person looked at.',
	},
	'approvalDecisions.requestChanges': {
		riskLevel: 'destructive',
		description:
			'Sends a template back with changes requested, from its current review stage.',
	},
	'approvalDecisions.revoke': {
		riskLevel: 'destructive',
		description:
			"Withdraws the signed-in person's own approval of a template in the current round.",
	},
	'approvalActivity.list': {
		riskLevel: 'read',
		description:
			'The audit history: who added, moved, approved or commented, when, and through which channel or agent.',
	},
	'approvalFlows.archive': {
		riskLevel: 'destructive',
		description:
			'Archives an approval flow: it disappears from the sidebar, its templates stop being gated by it, and its slug can be reused.',
	},
	'approvalFlows.create': {
		riskLevel: 'destructive',
		description: 'Creates an approval flow with the stages you list, in order.',
	},
	'approvalFlows.list': {
		riskLevel: 'read',
		description:
			"Lists the workspace's approval flows (for example Brand, Legal) in sidebar order, without stages.",
	},
	'approvalFlows.duplicate': {
		riskLevel: 'destructive',
		description:
			"Copies an approval flow's structure (stages, rules, and approvers matched by email) into another workspace you manage.",
	},
	'approvalFlows.createFromPreset': {
		riskLevel: 'destructive',
		description:
			'Creates an approval flow from a ready-made preset (simple, brand-legal, agency-client, marketing; see list presets).',
	},
	'approvalFlows.get': {
		riskLevel: 'read',
		description:
			"Returns one approval flow with its stages in board order, each stage's rules and how many templates sit in it.",
	},
	'approvalFlows.update': {
		riskLevel: 'destructive',
		description:
			"Changes an approval flow's name, description, colour, whether it blocks API renders, or its settings (how templates enter).",
	},
	'workspaceGroups.archive': {
		riskLevel: 'destructive',
		description: 'Archives a group; its approval grants stop applying.',
	},
	'workspaceGroups.create': {
		riskLevel: 'destructive',
		description: 'Creates an empty group of workspace members.',
	},
	'workspaceGroups.list': {
		riskLevel: 'read',
		description:
			"Lists the workspace's groups of members (for example Legal), used as approvers.",
	},
	'workspaceGroups.get': {
		riskLevel: 'read',
		description:
			"Returns one group of workspace members (for example Legal) with everyone in it, by the group's id or slug.",
	},
	'workspaceGroups.update': {
		riskLevel: 'destructive',
		description: 'Renames a group of workspace members.',
	},
	'workspaceGroupMembers.add': {
		riskLevel: 'destructive',
		description: 'Adds workspace members to a group by user id.',
	},
	'workspaceGroupMembers.remove': {
		riskLevel: 'destructive',
		description: 'Removes people from a group.',
	},
	'approvalInbox.get': {
		riskLevel: 'read',
		description:
			'Lists what needs the signed-in person: templates waiting on their approval (default), comments that mention them, or everything.',
	},
	'approvalItems.add': {
		riskLevel: 'destructive',
		description:
			'Puts a template into an approval flow at its entry stage (or the stage you name).',
	},
	'approvalItems.list': {
		riskLevel: 'read',
		description:
			'Lists templates in an approval flow, one board column at a time when stage is given (50 per page, follow nextCursor).',
	},
	'approvalItems.bulkAdd': {
		riskLevel: 'destructive',
		description: 'Adds up to 200 templates to an approval flow in one call.',
	},
	'approvalItems.bulkMove': {
		riskLevel: 'destructive',
		description:
			'Moves up to 200 templates to one stage, with the same comment rules as a single move.',
	},
	'approvalItems.finishEdit': {
		riskLevel: 'destructive',
		description:
			'Ends an edit started with start editing an approved template.',
	},
	'approvalItems.move': {
		riskLevel: 'destructive',
		description:
			'Moves a template to another stage, for example "Submit for review" into a review stage.',
	},
	'approvalItems.remove': {
		riskLevel: 'destructive',
		description: 'Takes a template out of an approval flow.',
	},
	'approvalItems.startEdit': {
		riskLevel: 'destructive',
		description:
			'Starts editing a template that is ready for automation, once the person picks what happens after the edit.',
	},
	'notifications.archive': {
		riskLevel: 'destructive',
		description:
			"Archives the signed-in person's notifications by id so they leave the inbox.",
	},
	'notifications.list': {
		riskLevel: 'read',
		description:
			"Lists the signed-in person's in-app notifications, newest first, across the workspaces this connection can reach.",
	},
	'notifications.read': {
		riskLevel: 'destructive',
		description:
			'Marks notifications read by id, or all of them with all: true.',
	},
	'approvalPeople.list': {
		riskLevel: 'read',
		description:
			'Lists the people you can @mention in a comment or an approval note: the workspace team and reviewers, sorted by name.',
	},
	'approvalPermissions.get': {
		riskLevel: 'read',
		description:
			'Lists who may manage, approve, review, contribute to or watch an approval flow, per flow or per stage.',
	},
	'approvalPermissions.set': {
		riskLevel: 'destructive',
		description: 'Replaces the full list of grants on an approval flow.',
	},
	'notificationPreferences.get': {
		riskLevel: 'read',
		description:
			'Returns how the signed-in person is notified per channel (instant, daily digest, off) and their time zone for the digest.',
	},
	'notificationPreferences.set': {
		riskLevel: 'destructive',
		description:
			'Changes how the signed-in person gets approval emails: instant, daily digest or off, optionally per workspace and event kind.',
	},
	'approvalPresets.list': {
		riskLevel: 'read',
		description:
			'Lists ready-made approval flow structures (simple, brand-legal, agency-client, marketing) with their stages.',
	},
	'approvalStages.archive': {
		riskLevel: 'destructive',
		description: 'Archives a stage.',
	},
	'approvalStages.create': {
		riskLevel: 'destructive',
		description: 'Adds a stage to an approval flow.',
	},
	'approvalStages.list': {
		riskLevel: 'read',
		description:
			"Lists an approval flow's stages in board order with their rules and template counts.",
	},
	'approvalStages.reorder': {
		riskLevel: 'destructive',
		description: "Sets the board order of an approval flow's stages.",
	},
	'approvalStages.update': {
		riskLevel: 'destructive',
		description:
			'Renames a stage or changes its color (null for none), category or rules (partial rules are merged).',
	},
	'templateApprovals.get': {
		riskLevel: 'read',
		description:
			'Tells you where a template stands: which approval flows it is in, its stage in each and who it waits on.',
	},
	'templateWatchers.set': {
		riskLevel: 'destructive',
		description:
			'Follows a template (get its notifications), mutes it, or clears the choice with none.',
	},
	'renderJobs.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel an async render job that has not started yet. This operation can use workspace credits.',
	},
	'renderJobs.get': {
		riskLevel: 'read',
		description:
			'Poll a single async render job by id until it finalizes, then read its result or its actionable error.',
	},
	'renderJobs.list': {
		riskLevel: 'read',
		description:
			"List your workspace's async render jobs, newest first, with optional status filter and cursor pagination.",
	},
	'brandImages.delete': {
		riskLevel: 'destructive',
		description: 'Learn how to delete brand assets from your workspace.',
	},
	'brandImages.list': {
		riskLevel: 'read',
		description: 'Learn how to retrieve brand assets from your workspace.',
	},
	'brandImages.create': {
		riskLevel: 'destructive',
		description: 'Learn how to upload brand assets to your workspace.',
	},
	'brandAssets.search': {
		riskLevel: 'read',
		description:
			'Search across all brand asset types (images, colors, fonts, videos, audio) in your workspace.',
	},
	'brandImages.update': {
		riskLevel: 'write',
		description: 'Learn how to update tags on a brand asset image.',
	},
	'brandAudio.delete': {
		riskLevel: 'destructive',
		description: 'Learn how to delete a brand audio file from your workspace.',
	},
	'brandAudio.list': {
		riskLevel: 'read',
		description: 'Learn how to retrieve brand audio from your workspace.',
	},
	'brandAudio.create': {
		riskLevel: 'destructive',
		description: 'Learn how to upload brand audio to your workspace.',
	},
	'brandAudio.update': {
		riskLevel: 'destructive',
		description: 'Learn how to update tags on a brand audio file.',
	},
	'brandColors.delete': {
		riskLevel: 'destructive',
		description: 'Learn how to delete a saved brand color from your workspace.',
	},
	'brandColors.list': {
		riskLevel: 'read',
		description:
			'Learn how to retrieve saved brand colors from your workspace.',
	},
	'brandColors.create': {
		riskLevel: 'write',
		description: 'Learn how to save brand colors to your workspace.',
	},
	'brandColors.update': {
		riskLevel: 'write',
		description: 'Learn how to update tags on a saved brand color.',
	},
	'brandVideos.delete': {
		riskLevel: 'destructive',
		description: 'Learn how to delete a brand video from your workspace.',
	},
	'brandVideos.list': {
		riskLevel: 'read',
		description: 'Learn how to retrieve brand videos from your workspace.',
	},
	'brandVideos.create': {
		riskLevel: 'destructive',
		description: 'Learn how to upload brand videos to your workspace.',
	},
	'brandVideos.update': {
		riskLevel: 'destructive',
		description: 'Learn how to update tags on a brand video.',
	},
	'brandFonts.delete': {
		riskLevel: 'destructive',
		description: 'Learn how to delete a custom font from your workspace.',
	},
	'brandFonts.list': {
		riskLevel: 'read',
		description: 'Learn how to retrieve custom fonts from your workspace.',
	},
	'brandFonts.create': {
		riskLevel: 'destructive',
		description: 'Learn how to upload custom fonts to your workspace.',
	},
	'brandFonts.update': {
		riskLevel: 'destructive',
		description: 'Learn how to update tags on a custom font.',
	},
	'templates.importCanva': {
		riskLevel: 'destructive',
		description:
			'Turn a public Canva share link into a studio template with one API call.',
	},
	'templates.generateVariants': {
		riskLevel: 'destructive',
		description:
			'Generate multiple size variants of a template using AI\n\nAvailable only to Enterprise-plan workspaces and first-party clients. This operation can use workspace credits.',
	},
	'templates.bulkCreate': {
		riskLevel: 'destructive',
		description:
			'Create up to 50 studio templates in one JSON request\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'templates.create': {
		riskLevel: 'destructive',
		description:
			'Create a single studio template programmatically via API\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'templates.update': {
		riskLevel: 'destructive',
		description:
			'Update template metadata, dimensions or complete page structure\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'templates.updateLayers': {
		riskLevel: 'destructive',
		description:
			"Add, duplicate, replace, edit, delete or restack layers on a template's pages, including saved animation timing\n\nAvailable only to Enterprise-plan workspaces and first-party clients.",
	},
	'templates.updateModifications': {
		riskLevel: 'destructive',
		description:
			'Update text, images, videos, styles and spoken narration in template layers\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'templates.updatePages': {
		riskLevel: 'destructive',
		description:
			'Add, duplicate, replace, edit, delete or reorder pages of a template without re-sending the whole design\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'profile.get': {
		riskLevel: 'read',
		description:
			'Retrieve your profile and workspace details using your API key or OAuth token.',
	},
	'profile.update': {
		riskLevel: 'write',
		description:
			'Update the profile name, work role and work URL using your API key or OAuth token.',
	},
	'renders.create': {
		riskLevel: 'destructive',
		description:
			"Render any template you've designed in Orshot Studio by making a POST request — as an image, PDF, or video, at any size, and optionally publish it. This operation can use workspace credits.",
	},
	'renders.createFromUtility': {
		riskLevel: 'destructive',
		description:
			'Learn how you can make a POST request to render from a template. This operation can use workspace credits.',
	},
	'socialAccounts.disconnect': {
		riskLevel: 'destructive',
		description: 'Remove a connected social account from your workspace.',
	},
	'socialAccounts.list': {
		riskLevel: 'read',
		description: 'Retrieve connected social accounts for your workspace.',
	},
	'socialAnalytics.accounts': {
		riskLevel: 'read',
		description:
			'Follower counts, growth and daily follower history per connected account.',
	},
	'socialAnalytics.daily': {
		riskLevel: 'read',
		description:
			'Day-by-day metrics across your accounts, with a per-platform breakdown.',
	},
	'socialAnalytics.insights': {
		riskLevel: 'read',
		description:
			'Best time to post, posting frequency and engagement decay, computed from your own history.',
	},
	'socialAnalytics.list': {
		riskLevel: 'read',
		description: 'Cross-account analytics for your social posts.',
	},
	'socialAnalytics.post': {
		riskLevel: 'read',
		description: "One post's full metrics plus its day-by-day timeline.",
	},
	'community.list': {
		riskLevel: 'read',
		description:
			'List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts.',
	},
	'community.countOpen': {
		riskLevel: 'read',
		description:
			'List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts.',
	},
	'community.get': {
		riskLevel: 'read',
		description:
			'List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts.',
	},
	'community.moderate': {
		riskLevel: 'destructive',
		description:
			'List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts.',
	},
	'community.delete': {
		riskLevel: 'destructive',
		description:
			'List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts.',
	},
	'community.reply': {
		riskLevel: 'destructive',
		description:
			'List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts.',
	},
	'community.privateReply': {
		riskLevel: 'destructive',
		description:
			'List, reply to, hide, like, resolve and delete comments, mentions and reviews on your connected social accounts.',
	},
	'connectSessions.cancel': {
		riskLevel: 'destructive',
		description:
			'Stop a connect link from working\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'connectSessions.get': {
		riskLevel: 'read',
		description:
			'Read the status and outcome of a connect link\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'Read and answer direct messages on Instagram, Messenger, WhatsApp, TikTok and Telegram.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description:
			'Read and answer direct messages on Instagram, Messenger, WhatsApp, TikTok and Telegram.',
	},
	'conversations.markDoneOrRead': {
		riskLevel: 'destructive',
		description:
			'Read and answer direct messages on Instagram, Messenger, WhatsApp, TikTok and Telegram.',
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			'Read and answer direct messages on Instagram, Messenger, WhatsApp, TikTok and Telegram.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description:
			'Read and answer direct messages on Instagram, Messenger, WhatsApp, TikTok and Telegram.',
	},
	'socialPosts.discard': {
		riskLevel: 'destructive',
		description: 'Delete a draft or cancel a scheduled post.',
	},
	'socialPosts.get': {
		riskLevel: 'read',
		description:
			'Read one social post, including per-account status and live post URLs.',
	},
	'socialPosts.update': {
		riskLevel: 'destructive',
		description: 'Change a draft or scheduled post before it goes out.',
	},
	'socialPosts.publish': {
		riskLevel: 'destructive',
		description: 'Send a draft or scheduled post to its platforms now.',
	},
	'socialPosts.list': {
		riskLevel: 'read',
		description: 'List the social posts in your workspace, newest first.',
	},
	'socialPosts.publishNow': {
		riskLevel: 'destructive',
		description:
			'Publish images or videos directly to connected social accounts.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description: 'Learn how to delete a studio template from your workspace.',
	},
	'templates.duplicate': {
		riskLevel: 'write',
		description:
			'Duplicate a studio template to create a new one\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific studio template by ID.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'Retrieve studio templates from your workspace with pagination.',
	},
	'templates.move': {
		riskLevel: 'write',
		description:
			'Move a studio template into a folder, or out of its current folder.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description: 'Delete a template folder from your workspace.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Rename a template folder in your workspace.',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'List all template folders in your workspace.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create a new template folder in your workspace.',
	},
	'templateSharing.get': {
		riskLevel: 'read',
		description:
			'Get the public sharing state, links and stats for a studio template.',
	},
	'templateSharing.post': {
		riskLevel: 'write',
		description:
			'Enable or disable public sharing and duplication for a studio template.',
	},
	'versions.create': {
		riskLevel: 'write',
		description: 'Keep the template as it is now under a name.',
	},
	'versions.list': {
		riskLevel: 'read',
		description:
			'The version timeline of a studio template, with what each version changed and whether your plan can restore it\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'versions.delete': {
		riskLevel: 'destructive',
		description:
			"Remove one version from a template's timeline\n\nAvailable only to Enterprise-plan workspaces and first-party clients.",
	},
	'versions.get': {
		riskLevel: 'read',
		description:
			'One version of a studio template, optionally with its full design\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'versions.update': {
		riskLevel: 'write',
		description:
			'Give a version a name, or rename a named version\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'versions.duplicate': {
		riskLevel: 'destructive',
		description:
			'Create a new template from an earlier version without touching the live template\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'versions.restore': {
		riskLevel: 'destructive',
		description:
			'Put an earlier design back on the template as a new step on its timeline\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'workflows.create': {
		riskLevel: 'destructive',
		description:
			'Create a workflow programmatically\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			'List all workflows in your workspace\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'workflows.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a workflow from your workspace\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description:
			'Get a single workflow with its full steps\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'workflows.update': {
		riskLevel: 'destructive',
		description:
			"Update a workflow's steps, status or details\n\nAvailable only to Enterprise-plan workspaces and first-party clients.",
	},
	'workflowRuns.get': {
		riskLevel: 'read',
		description:
			"Get one run's step-by-step detail to see which step failed and why\n\nAvailable only to Enterprise-plan workspaces and first-party clients.",
	},
	'workflowRuns.create': {
		riskLevel: 'destructive',
		description:
			'Trigger a workflow run manually\n\nAvailable only to Enterprise-plan workspaces and first-party clients. This operation can use workspace credits.',
	},
	'workflowRuns.list': {
		riskLevel: 'read',
		description:
			'List recent runs of a workflow with their results\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'workflowSharing.get': {
		riskLevel: 'read',
		description:
			'Get the public sharing state and links for a workflow\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'workflowSharing.post': {
		riskLevel: 'destructive',
		description:
			'Enable or disable public sharing for a workflow\n\nAvailable only to Enterprise-plan workspaces and first-party clients.',
	},
	'workspace.get': {
		riskLevel: 'read',
		description: "Retrieve the active workspace's details.",
	},
	'workspace.update': {
		riskLevel: 'destructive',
		description: 'Rename the workspace or change its slug.',
	},
	'workspaceLogs.list': {
		riskLevel: 'read',
		description:
			'Retrieve a paginated, trimmed list of render and API logs for your workspace.',
	},
	'webhookEndpoints.list': {
		riskLevel: 'read',
		description: 'List workspace webhook endpoints.',
	},
	'webhookEndpoints.create': {
		riskLevel: 'destructive',
		description: 'Subscribe an HTTPS endpoint to Orshot workspace events.',
	},
	'webhookEndpoints.get': {
		riskLevel: 'read',
		description: 'Get the configuration of one workspace webhook endpoint.',
	},
	'webhookEndpoints.update': {
		riskLevel: 'destructive',
		description:
			'Change webhook delivery settings or rotate its signing secret.',
	},
	'webhookEndpoints.delete': {
		riskLevel: 'destructive',
		description: 'Delete a workspace webhook endpoint.',
	},
	'webhookEndpoints.sendTest': {
		riskLevel: 'destructive',
		description: 'Send a webhook.test event to the endpoint immediately.',
	},
	'webhookEndpoints.listDeliveries': {
		riskLevel: 'read',
		description: 'List recent delivery outcomes.',
	},
} as const;
