// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { contentful, contentfulEndpointSchemas as contracts } from './index';

const config = { key: 'management', deliveryToken: 'delivery' };
const api = createCorsair({ plugins: [contentful(config)] }).contentful.api;
const mock = () => jest.spyOn(globalThis, 'fetch');

type Name = keyof typeof contracts;
const examples = (
	require('./plugin-docs.yaml') as {
		apiExamples: Record<Name, { args: unknown }>;
	}
).apiExamples;
const replies = require('./responses.json') as Record<Name, unknown>;
const cases: Record<
	Name,
	{
		invoke: () => Promise<unknown>;
		method: string;
		path: string;
		query: Record<string, string | string[]>;
		body: unknown;
		status: number;
		headers: Record<string, string>;
	}
> = {
	'connection.check': {
		invoke: () => api.connection.check({}),
		method: 'GET',
		path: 'https://api.contentful.com/users/me',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'spaces.list': {
		invoke: () => api.spaces.list({ limit: 10, skip: 0 }),
		method: 'GET',
		path: 'https://api.contentful.com/spaces',
		query: { limit: '10', skip: '0' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'spaces.get': {
		invoke: () => api.spaces.get({ spaceId: 'demo' }),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'delivery.space': {
		invoke: () => api.delivery.space({ spaceId: 'demo' }),
		method: 'GET',
		path: 'https://cdn.contentful.com/spaces/demo',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'environments.list': {
		invoke: () =>
			api.environments.list({ spaceId: 'demo', limit: 10, skip: 0 }),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments',
		query: { limit: '10', skip: '0' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'environments.get': {
		invoke: () =>
			api.environments.get({ spaceId: 'demo', environmentId: 'master' }),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'organizations.list': {
		invoke: () => api.organizations.list({ limit: 10, skip: 0 }),
		method: 'GET',
		path: 'https://api.contentful.com/organizations',
		query: { limit: '10', skip: '0' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'entries.list': {
		invoke: () =>
			api.entries.list({
				spaceId: 'demo',
				environmentId: 'master',
				limit: 10,
				skip: 0,
			}),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master/entries',
		query: { limit: '10', skip: '0' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'entries.get': {
		invoke: () =>
			api.entries.get({
				spaceId: 'demo',
				environmentId: 'master',
				entryId: 'sample',
			}),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master/entries/sample',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'delivery.entries': {
		invoke: () =>
			api.delivery.entries({
				spaceId: 'demo',
				environmentId: 'master',
				skip: 0,
				limit: 10,
				content_type: 'article',
				locale: 'en-US',
				include: 2,
				filters: { 'fields.title[match]': 'Guide' },
			}),
		method: 'GET',
		path: 'https://cdn.contentful.com/spaces/demo/environments/master/entries',
		query: {
			skip: '0',
			limit: '10',
			content_type: 'article',
			locale: 'en-US',
			include: '2',
			'fields.title[match]': 'Guide',
		},
		body: undefined,
		status: 200,
		headers: {},
	},
	'delivery.entry': {
		invoke: () =>
			api.delivery.entry({
				spaceId: 'demo',
				environmentId: 'master',
				entryId: 'sample',
				locale: 'en-US',
			}),
		method: 'GET',
		path: 'https://cdn.contentful.com/spaces/demo/environments/master/entries/sample',
		query: { locale: 'en-US' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'entries.create': {
		invoke: () =>
			api.entries.create({
				spaceId: 'demo',
				environmentId: 'master',
				body: { fields: { title: { 'en-US': 'Field guide' } } },
				contentType: 'article',
			}),
		method: 'POST',
		path: 'https://api.contentful.com/spaces/demo/environments/master/entries',
		query: {},
		body: { fields: { title: { 'en-US': 'Field guide' } } },
		status: 201,
		headers: {
			'content-type': 'application/vnd.contentful.management.v1+json',
			'x-contentful-content-type': 'article',
		},
	},
	'entries.update': {
		invoke: () =>
			api.entries.update({
				spaceId: 'demo',
				environmentId: 'master',
				entryId: 'sample',
				body: { fields: { title: { 'en-US': 'Field guide' } } },
				version: 3,
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/environments/master/entries/sample',
		query: {},
		body: { fields: { title: { 'en-US': 'Field guide' } } },
		status: 200,
		headers: {
			'content-type': 'application/vnd.contentful.management.v1+json',
			'x-contentful-version': '3',
		},
	},
	'entries.publish': {
		invoke: () =>
			api.entries.publish({
				spaceId: 'demo',
				environmentId: 'master',
				entryId: 'sample',
				version: 3,
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/environments/master/entries/sample/published',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'x-contentful-version': '3' },
	},
	'entries.unpublish': {
		invoke: () =>
			api.entries.unpublish({
				spaceId: 'demo',
				environmentId: 'master',
				entryId: 'sample',
				version: 3,
			}),
		method: 'DELETE',
		path: 'https://api.contentful.com/spaces/demo/environments/master/entries/sample/published',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'x-contentful-version': '3' },
	},
	'entries.archive': {
		invoke: () =>
			api.entries.archive({
				spaceId: 'demo',
				environmentId: 'master',
				entryId: 'sample',
				version: 3,
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/environments/master/entries/sample/archived',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'x-contentful-version': '3' },
	},
	'entries.unarchive': {
		invoke: () =>
			api.entries.unarchive({
				spaceId: 'demo',
				environmentId: 'master',
				entryId: 'sample',
				version: 3,
			}),
		method: 'DELETE',
		path: 'https://api.contentful.com/spaces/demo/environments/master/entries/sample/archived',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'x-contentful-version': '3' },
	},
	'entries.delete': {
		invoke: () =>
			api.entries.delete({
				spaceId: 'demo',
				environmentId: 'master',
				entryId: 'sample',
				version: 3,
			}),
		method: 'DELETE',
		path: 'https://api.contentful.com/spaces/demo/environments/master/entries/sample',
		query: {},
		body: undefined,
		status: 204,
		headers: { 'x-contentful-version': '3' },
	},
	'assets.list': {
		invoke: () =>
			api.assets.list({
				spaceId: 'demo',
				environmentId: 'master',
				limit: 10,
				skip: 0,
			}),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master/assets',
		query: { limit: '10', skip: '0' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'assets.get': {
		invoke: () =>
			api.assets.get({
				spaceId: 'demo',
				environmentId: 'master',
				assetId: 'sample',
			}),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master/assets/sample',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'delivery.assets': {
		invoke: () =>
			api.delivery.assets({
				spaceId: 'demo',
				environmentId: 'master',
				skip: 0,
				limit: 10,
			}),
		method: 'GET',
		path: 'https://cdn.contentful.com/spaces/demo/environments/master/assets',
		query: { skip: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'delivery.asset': {
		invoke: () =>
			api.delivery.asset({
				spaceId: 'demo',
				environmentId: 'master',
				assetId: 'sample',
				locale: 'en-US',
			}),
		method: 'GET',
		path: 'https://cdn.contentful.com/spaces/demo/environments/master/assets/sample',
		query: { locale: 'en-US' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'assets.create': {
		invoke: () =>
			api.assets.create({
				spaceId: 'demo',
				environmentId: 'master',
				body: {
					fields: {
						title: { 'en-US': 'Guide' },
						file: {
							'en-US': {
								fileName: 'guide.pdf',
								contentType: 'application/pdf',
								uploadFrom: {
									sys: { type: 'Link', linkType: 'Upload', id: 'upload-id' },
								},
							},
						},
					},
				},
			}),
		method: 'POST',
		path: 'https://api.contentful.com/spaces/demo/environments/master/assets',
		query: {},
		body: {
			fields: {
				title: { 'en-US': 'Guide' },
				file: {
					'en-US': {
						fileName: 'guide.pdf',
						contentType: 'application/pdf',
						uploadFrom: {
							sys: { type: 'Link', linkType: 'Upload', id: 'upload-id' },
						},
					},
				},
			},
		},
		status: 201,
		headers: {
			'content-type': 'application/vnd.contentful.management.v1+json',
		},
	},
	'assets.update': {
		invoke: () =>
			api.assets.update({
				spaceId: 'demo',
				environmentId: 'master',
				assetId: 'sample',
				body: {
					fields: {
						title: { 'en-US': 'Guide' },
						file: {
							'en-US': {
								fileName: 'guide.pdf',
								contentType: 'application/pdf',
								uploadFrom: {
									sys: { type: 'Link', linkType: 'Upload', id: 'upload-id' },
								},
							},
						},
					},
				},
				version: 3,
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/environments/master/assets/sample',
		query: {},
		body: {
			fields: {
				title: { 'en-US': 'Guide' },
				file: {
					'en-US': {
						fileName: 'guide.pdf',
						contentType: 'application/pdf',
						uploadFrom: {
							sys: { type: 'Link', linkType: 'Upload', id: 'upload-id' },
						},
					},
				},
			},
		},
		status: 200,
		headers: {
			'content-type': 'application/vnd.contentful.management.v1+json',
			'x-contentful-version': '3',
		},
	},
	'assets.publish': {
		invoke: () =>
			api.assets.publish({
				spaceId: 'demo',
				environmentId: 'master',
				assetId: 'sample',
				version: 3,
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/environments/master/assets/sample/published',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'x-contentful-version': '3' },
	},
	'assets.unpublish': {
		invoke: () =>
			api.assets.unpublish({
				spaceId: 'demo',
				environmentId: 'master',
				assetId: 'sample',
				version: 3,
			}),
		method: 'DELETE',
		path: 'https://api.contentful.com/spaces/demo/environments/master/assets/sample/published',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'x-contentful-version': '3' },
	},
	'assets.archive': {
		invoke: () =>
			api.assets.archive({
				spaceId: 'demo',
				environmentId: 'master',
				assetId: 'sample',
				version: 3,
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/environments/master/assets/sample/archived',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'x-contentful-version': '3' },
	},
	'assets.unarchive': {
		invoke: () =>
			api.assets.unarchive({
				spaceId: 'demo',
				environmentId: 'master',
				assetId: 'sample',
				version: 3,
			}),
		method: 'DELETE',
		path: 'https://api.contentful.com/spaces/demo/environments/master/assets/sample/archived',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'x-contentful-version': '3' },
	},
	'assets.delete': {
		invoke: () =>
			api.assets.delete({
				spaceId: 'demo',
				environmentId: 'master',
				assetId: 'sample',
				version: 3,
			}),
		method: 'DELETE',
		path: 'https://api.contentful.com/spaces/demo/environments/master/assets/sample',
		query: {},
		body: undefined,
		status: 204,
		headers: { 'x-contentful-version': '3' },
	},
	'contentTypes.list': {
		invoke: () =>
			api.contentTypes.list({
				spaceId: 'demo',
				environmentId: 'master',
				limit: 10,
				skip: 0,
			}),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master/contentTypes',
		query: { limit: '10', skip: '0' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'contentTypes.get': {
		invoke: () =>
			api.contentTypes.get({
				spaceId: 'demo',
				environmentId: 'master',
				contentTypeId: 'sample',
			}),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master/contentTypes/sample',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'delivery.contentTypes': {
		invoke: () =>
			api.delivery.contentTypes({
				spaceId: 'demo',
				environmentId: 'master',
				skip: 0,
				limit: 10,
			}),
		method: 'GET',
		path: 'https://cdn.contentful.com/spaces/demo/environments/master/contentTypes',
		query: { skip: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'delivery.contentType': {
		invoke: () =>
			api.delivery.contentType({
				spaceId: 'demo',
				environmentId: 'master',
				contentTypeId: 'sample',
			}),
		method: 'GET',
		path: 'https://cdn.contentful.com/spaces/demo/environments/master/contentTypes/sample',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'contentTypes.create': {
		invoke: () =>
			api.contentTypes.create({
				spaceId: 'demo',
				environmentId: 'master',
				body: {
					name: 'Article',
					displayField: 'title',
					fields: [
						{ id: 'title', name: 'Title', type: 'Symbol', required: true },
					],
				},
			}),
		method: 'POST',
		path: 'https://api.contentful.com/spaces/demo/environments/master/contentTypes',
		query: {},
		body: {
			name: 'Article',
			displayField: 'title',
			fields: [{ id: 'title', name: 'Title', type: 'Symbol', required: true }],
		},
		status: 201,
		headers: {
			'content-type': 'application/vnd.contentful.management.v1+json',
		},
	},
	'contentTypes.update': {
		invoke: () =>
			api.contentTypes.update({
				spaceId: 'demo',
				environmentId: 'master',
				contentTypeId: 'sample',
				body: {
					name: 'Article',
					displayField: 'title',
					fields: [
						{ id: 'title', name: 'Title', type: 'Symbol', required: true },
					],
				},
				version: 3,
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/environments/master/contentTypes/sample',
		query: {},
		body: {
			name: 'Article',
			displayField: 'title',
			fields: [{ id: 'title', name: 'Title', type: 'Symbol', required: true }],
		},
		status: 200,
		headers: {
			'content-type': 'application/vnd.contentful.management.v1+json',
			'x-contentful-version': '3',
		},
	},
	'contentTypes.activate': {
		invoke: () =>
			api.contentTypes.activate({
				spaceId: 'demo',
				environmentId: 'master',
				contentTypeId: 'sample',
				version: 3,
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/environments/master/contentTypes/sample/published',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'x-contentful-version': '3' },
	},
	'contentTypes.deactivate': {
		invoke: () =>
			api.contentTypes.deactivate({
				spaceId: 'demo',
				environmentId: 'master',
				contentTypeId: 'sample',
				version: 3,
			}),
		method: 'DELETE',
		path: 'https://api.contentful.com/spaces/demo/environments/master/contentTypes/sample/published',
		query: {},
		body: undefined,
		status: 200,
		headers: { 'x-contentful-version': '3' },
	},
	'contentTypes.delete': {
		invoke: () =>
			api.contentTypes.delete({
				spaceId: 'demo',
				environmentId: 'master',
				contentTypeId: 'sample',
				version: 3,
			}),
		method: 'DELETE',
		path: 'https://api.contentful.com/spaces/demo/environments/master/contentTypes/sample',
		query: {},
		body: undefined,
		status: 204,
		headers: { 'x-contentful-version': '3' },
	},
	'locales.list': {
		invoke: () =>
			api.locales.list({
				spaceId: 'demo',
				environmentId: 'master',
				limit: 10,
				skip: 0,
			}),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master/locales',
		query: { limit: '10', skip: '0' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'locales.get': {
		invoke: () =>
			api.locales.get({
				spaceId: 'demo',
				environmentId: 'master',
				localeId: 'sample',
			}),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master/locales/sample',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'delivery.locales': {
		invoke: () =>
			api.delivery.locales({
				spaceId: 'demo',
				environmentId: 'master',
				skip: 0,
				limit: 10,
			}),
		method: 'GET',
		path: 'https://cdn.contentful.com/spaces/demo/environments/master/locales',
		query: { skip: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'tags.list': {
		invoke: () =>
			api.tags.list({
				spaceId: 'demo',
				environmentId: 'master',
				limit: 10,
				skip: 0,
			}),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master/tags',
		query: { limit: '10', skip: '0' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'tags.get': {
		invoke: () =>
			api.tags.get({
				spaceId: 'demo',
				environmentId: 'master',
				tagId: 'sample',
			}),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/environments/master/tags/sample',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'tags.delete': {
		invoke: () =>
			api.tags.delete({
				spaceId: 'demo',
				environmentId: 'master',
				tagId: 'sample',
				version: 3,
			}),
		method: 'DELETE',
		path: 'https://api.contentful.com/spaces/demo/environments/master/tags/sample',
		query: {},
		body: undefined,
		status: 204,
		headers: { 'x-contentful-version': '3' },
	},
	'assets.process': {
		invoke: () =>
			api.assets.process({
				spaceId: 'demo',
				environmentId: 'master',
				assetId: 'sample',
				locale: 'en-US',
				version: 3,
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/environments/master/assets/sample/files/en-US/process',
		query: {},
		body: undefined,
		status: 204,
		headers: { 'x-contentful-version': '3' },
	},
	'tags.create': {
		invoke: () =>
			api.tags.create({
				spaceId: 'demo',
				environmentId: 'master',
				tagId: 'sample',
				body: { name: 'News' },
				visibility: 'private',
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/environments/master/tags/sample',
		query: {},
		body: { name: 'News' },
		status: 200,
		headers: {
			'content-type': 'application/vnd.contentful.management.v1+json',
			'x-contentful-tag-visibility': 'private',
		},
	},
	'delivery.sync': {
		invoke: () =>
			api.delivery.sync({
				spaceId: 'demo',
				environmentId: 'master',
				initial: true,
				limit: 20,
			}),
		method: 'GET',
		path: 'https://cdn.contentful.com/spaces/demo/environments/master/sync',
		query: { initial: 'true', limit: '20' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'webhooks.list': {
		invoke: () => api.webhooks.list({ spaceId: 'demo', limit: 10, skip: 0 }),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/webhook_definitions',
		query: { limit: '10', skip: '0' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'webhooks.get': {
		invoke: () => api.webhooks.get({ spaceId: 'demo', webhookId: 'sample' }),
		method: 'GET',
		path: 'https://api.contentful.com/spaces/demo/webhook_definitions/sample',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'webhooks.create': {
		invoke: () =>
			api.webhooks.create({
				spaceId: 'demo',
				body: {
					name: 'Publish events',
					url: 'https://example.org/hooks/contentful',
					active: true,
					topics: ['Entry.publish'],
				},
			}),
		method: 'POST',
		path: 'https://api.contentful.com/spaces/demo/webhook_definitions',
		query: {},
		body: {
			name: 'Publish events',
			url: 'https://example.org/hooks/contentful',
			active: true,
			topics: ['Entry.publish'],
		},
		status: 200,
		headers: {
			'content-type': 'application/vnd.contentful.management.v1+json',
		},
	},
	'webhooks.replace': {
		invoke: () =>
			api.webhooks.replace({
				spaceId: 'demo',
				webhookId: 'sample',
				body: {
					name: 'Publish events',
					url: 'https://example.org/hooks/contentful',
					active: true,
					topics: ['Entry.publish'],
					filters: [
						{ equals: [{ doc: 'sys.environment.sys.id' }, 'master'] },
						{
							not: {
								in: [{ doc: 'sys.contentType.sys.id' }, ['draft', 'sample']],
							},
						},
						{ regexp: [{ doc: 'sys.id' }, { pattern: '^news' }] },
					],
				},
				version: 3,
			}),
		method: 'PUT',
		path: 'https://api.contentful.com/spaces/demo/webhook_definitions/sample',
		query: {},
		body: {
			name: 'Publish events',
			url: 'https://example.org/hooks/contentful',
			active: true,
			topics: ['Entry.publish'],
			filters: [
				{ equals: [{ doc: 'sys.environment.sys.id' }, 'master'] },
				{
					not: { in: [{ doc: 'sys.contentType.sys.id' }, ['draft', 'sample']] },
				},
				{ regexp: [{ doc: 'sys.id' }, { pattern: '^news' }] },
			],
		},
		status: 200,
		headers: {
			'content-type': 'application/vnd.contentful.management.v1+json',
			'x-contentful-version': '3',
		},
	},
	'webhooks.delete': {
		invoke: () =>
			api.webhooks.delete({ spaceId: 'demo', webhookId: 'sample', version: 3 }),
		method: 'DELETE',
		path: 'https://api.contentful.com/spaces/demo/webhook_definitions/sample',
		query: {},
		body: undefined,
		status: 204,
		headers: { 'x-contentful-version': '3' },
	},
};
it.each(Object.keys(cases) as Name[])(
	'checks %s through createCorsair',
	async (name) => {
		const c = cases[name];
		expect(contracts[name].input.safeParse(examples[name].args).success).toBe(
			true,
		);
		const value = replies[name];
		const wire = mock().mockResolvedValueOnce(
			value === null
				? new Response(null, { status: c.status })
				: Response.json(value, { status: c.status }),
		);
		const result = await c.invoke();
		expect(result).toEqual(
			contracts[name].output.parse(value ?? { status: c.status }),
		);
		const [target, init] = wire.mock.calls.at(-1) ?? [];
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe(
			c.path.startsWith('https://cdn.')
				? 'Bearer delivery'
				: 'Bearer management',
		);
		for (const [k, v] of Object.entries(c.headers))
			expect(headers.get(k)).toBe(v);
		const params = new URLSearchParams();
		for (const [k, v] of Object.entries(c.query))
			for (const val of [v].flat()) params.append(k, val);
		expect([...url.searchParams].sort()).toEqual([...params].sort());
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.body,
		);
	},
);
it('keeps status and retry delay without returning vendor errors or following redirects', async () => {
	const wire = mock();
	for (const status of [429, 302, 500]) {
		wire.mockResolvedValueOnce(
			Response.json(
				{ error: 'sensitive' },
				{
					status,
					headers: { 'Retry-After': '4', location: 'https://example.org/' },
				},
			),
		);
		const failed = await cases['entries.create']
			.invoke()
			.catch((e: unknown) => e);
		expect(failed).toBeInstanceOf(ApiError);
		expect(failed).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(failed)).not.toContain('sensitive');
	}
	expect(
		wire.mock.calls.filter(
			([url]) => String(url) === cases['entries.create'].path,
		),
	).toHaveLength(3);
});
it('rejects malformed results for every contract', () => {
	for (const op of Object.values(contracts)) {
		expect(op.output.safeParse({ invalid: true }).success).toBe(false);
		expect(op.input.safeParse({ unexpected: true }).success).toBe(false);
	}
});
it('sanitizes malformed JSON and transport failures', async () => {
	mock()
		.mockResolvedValueOnce(new Response('<sensitive>'))
		.mockRejectedValueOnce(new Error('sensitive'))
		.mockRejectedValueOnce(new Error('sensitive'))
		.mockRejectedValueOnce(new Error('sensitive'))
		.mockResolvedValueOnce(Response.json({ invalid: true }));
	for (let i = 0; i < 3; i++)
		await expect(cases['connection.check'].invoke()).rejects.toThrow(
			/response/,
		);
});

it('uses only the configured token for each host and removes subscription secrets', async () => {
	const wire = mock().mockResolvedValueOnce(
		Response.json({
			...(replies['webhooks.get'] as object),
			headers: [{ value: 'sensitive' }],
			httpBasicPassword: 'sensitive',
			url: 'https://example.org/?sensitive',
		}),
	);
	const got = await api.webhooks.get({ spaceId: 'demo', webhookId: 'ref' });
	expect(JSON.stringify(got)).not.toContain('sensitive');
	const management = createCorsair({
		plugins: [contentful({ key: 'managed' })],
	}).contentful.api;
	await expect(management.delivery.space({ spaceId: 'demo' })).rejects.toThrow(
		/Delivery token/,
	);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('supports delivery-only accounts with a real space check and enforces region and space', async () => {
	const wire = mock().mockResolvedValueOnce(
		Response.json(replies['delivery.space']),
	);
	const client = createCorsair({
		plugins: [
			contentful({ key: 'public', deliverySpaceId: 'demo', region: 'eu' }),
		],
	}).contentful.api;
	await client.connection.check({});
	expect(wire.mock.calls[0]?.[0]).toBe(
		'https://cdn.eu.contentful.com/spaces/demo',
	);
	expect(
		new Headers(wire.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer public');
	await expect(client.spaces.list({})).rejects.toThrow(/Management token/);
	await expect(client.delivery.space({ spaceId: 'other' })).rejects.toThrow(
		/configured delivery space/,
	);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('blocks traversal, reserved parameters, insecure receivers and conflicting sync modes', async () => {
	const wire = mock();
	for (const spaceId of ['..', '%2e', 'x/y', '//example.org'])
		await expect(api.spaces.get({ spaceId })).rejects.toThrow();
	await expect(
		api.delivery.entries({
			spaceId: 'a',
			environmentId: 'b',
			filters: { access_token: 'invalid' },
		}),
	).rejects.toThrow();
	await expect(
		api.delivery.sync({
			spaceId: 'a',
			environmentId: 'b',
			initial: true,
			sync_token: 'invalid',
		}),
	).rejects.toThrow();
	await expect(
		api.webhooks.create({
			spaceId: 'demo',
			body: {
				url: 'http://example.org',
				active: true,
				topics: ['Entry.save'],
				name: 'example',
			},
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('isolates account fields and resolves partial stored credentials', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'contentful', 'default');
		const app = createCorsair({
			plugins: [contentful(config)],
			database: db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 5).toString('base64'),
		});
		const account = app.withTenant('default').contentful;
		const wire = mock()
			.mockResolvedValueOnce(Response.json(replies['spaces.list']))
			.mockResolvedValueOnce(Response.json(replies['delivery.space']));
		await expect(
			app.withTenant('other').contentful.api.spaces.list({}),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			app
				.withTenant('default', { accounts: { contentful: 'other' } })
				.contentful.api.spaces.list({}),
		).rejects.toThrow();
		expect(wire).not.toHaveBeenCalled();
		await account.keys.issue_new_dek();
		await account.keys.set_api_key('stored');
		await account.api.spaces.list({});
		await account.api.delivery.space({ spaceId: 'demo' });
		expect(
			wire.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer stored', 'Bearer delivery']);
	} finally {
		cleanup();
	}
});
it('refuses unsafe file sources and secret-bearing continuation links', () => {
	const operation = contracts['assets.create'];
	const file = {
		fileName: 'guide.pdf',
		contentType: 'application/pdf',
		upload: 'http://example.org/guide.pdf',
	};
	expect(
		operation.input.safeParse({
			spaceId: 'demo',
			environmentId: 'master',
			body: {
				fields: { title: { 'en-US': 'Guide' }, file: { 'en-US': file } },
			},
		}).success,
	).toBe(false);
	expect(
		contracts['delivery.sync'].output.safeParse({
			items: [],
			nextPageUrl:
				'https://cdn.contentful.com/sync?sync_token=next&access_token=invalid',
		}).success,
	).toBe(false);
});
it('waits for the provider reset before retrying a throttled read', async () => {
	jest.useFakeTimers();
	try {
		const wire = mock()
			.mockResolvedValueOnce(
				Response.json(
					{},
					{ status: 429, headers: { 'x-contentful-ratelimit-reset': '2' } },
				),
			)
			.mockResolvedValueOnce(Response.json(replies['spaces.list']));
		const read = api.spaces.list({});
		await jest.advanceTimersByTimeAsync(1999);
		expect(wire).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await expect(read).resolves.toBeDefined();
		expect(wire).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});

import { contentfulAuthorizationUrl } from './index';

it('requests scoped OAuth consent with state over HTTPS', () => {
	const opts = {
		clientId: 'demo',
		redirectUri: 'https://example.org/callback',
		scope: 'content_management_read' as const,
		state: 'nonce',
	};
	const url = new URL(contentfulAuthorizationUrl(opts));
	expect(url.origin).toBe('https://be.contentful.com');
	expect(Object.fromEntries(url.searchParams)).toMatchObject({
		response_type: 'token',
		state: 'nonce',
		scope: opts.scope,
		redirect_uri: opts.redirectUri,
	});
	expect(() =>
		contentfulAuthorizationUrl({ ...opts, redirectUri: 'http://example.org' }),
	).toThrow();
});

it('rejects invalid webhook comparisons before transport', () => {
	const sample = { spaceId: 'demo', webhookId: 'sample', version: 3 };
	for (const filter of [
		{ equals: [{ doc: 'fields.title' }, 'x'] },
		{ in: [{ doc: 'sys.id' }, []] },
		{ regexp: [{ doc: 'sys.id' }, 'x'] },
	]) {
		const body = {
			name: 'Events',
			active: true,
			url: 'https://example.org/hooks',
			topics: ['Entry.publish'],
			filters: [filter],
		};
		expect(
			contracts['webhooks.replace'].input.safeParse({ ...sample, body })
				.success,
		).toBe(false);
	}
});

it.each([
	'sys.createdBy.sys.id',
	'sys.updatedBy.sys.id',
	'sys.updated.sys.id',
	'sys.deletedBy.sys.id',
])(
	'retains webhook actor filters on detail and page reads for %s',
	async (doc) => {
		const filters = [{ equals: [{ doc }, 'user'] }];
		const hook = { ...(replies['webhooks.get'] as object), filters };
		mock()
			.mockResolvedValueOnce(Response.json(hook))
			.mockResolvedValueOnce(
				Response.json({ items: [hook], total: 1, limit: 10, skip: 0 }),
			);
		await expect(
			api.webhooks.get({ spaceId: 'demo', webhookId: 'sample' }),
		).resolves.toMatchObject({ filters });
		await expect(api.webhooks.list({ spaceId: 'demo' })).resolves.toMatchObject(
			{ items: [{ filters }] },
		);
	},
);
