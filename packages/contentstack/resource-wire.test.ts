import { createCorsair } from 'corsair/core';
import { contentstack } from './index';

const api = createCorsair({
	plugins: [contentstack({ stackKey: 'mock-stack', key: 'mock-management' })],
}).contentstack.api;
const article = {
	content_type_uid: 'article',
	entry_uid: 'blt8c734851da83deb2',
};
const asset = { asset_uid: 'blt91af1e5af9c3639f' };
const folder = { folder_uid: 'blt91af1e5af9c3639f' };
const content_type = {
	uid: 'sample_content',
	title: 'Sample Content',
	schema: [{ display_name: 'Title', uid: 'title', data_type: 'text' as const }],
};
const global_field = {
	...content_type,
	uid: 'nested_global_field',
	title: 'Nested Global Field',
};
const locale = {
	code: 'ar-bh',
	name: 'Arabic - Bahrain',
	fallback_locale: 'en-us',
};
const environment = {
	name: 'development',
	urls: [{ locale: 'en-us', url: 'https://www.contentstack.com/' }],
};
const entryPublish = {
	entry: { locales: ['en-us'], environments: ['development'] },
	version: 1,
};
const assetPublish = {
	asset: { locales: ['en-us'], environments: ['development'] },
	version: 1,
};
const notice = { notice: 'The requested action has been performed.' };

type Case = [
	operation: () => Promise<unknown>,
	method: string,
	route: string,
	response: object,
	request?: object,
];

const cases: Case[] = [
	[
		() => api.entries.get(article),
		'GET',
		'/v3/content_types/article/entries/blt8c734851da83deb2',
		{
			entry: {
				uid: article.entry_uid,
				title: 'Navigate the Heart of London via the Iconic London Tube',
				locale: 'en-us',
			},
		},
	],
	[
		() => api.entries.update({ ...article, entry: { title: 'Entry title' } }),
		'PUT',
		'/v3/content_types/article/entries/blt8c734851da83deb2',
		{ entry: { uid: article.entry_uid, title: 'Entry title' } },
		{ entry: { title: 'Entry title' } },
	],
	[
		() => api.entries.listVersions(article),
		'GET',
		'/v3/content_types/article/entries/blt8c734851da83deb2/versions',
		{ versions: [{ _version: 2 }] },
	],
	[
		() => api.entries.listReferences(article),
		'GET',
		'/v3/content_types/article/entries/blt8c734851da83deb2/references',
		{ references: [{ uid: article.entry_uid, locale: 'en-us' }] },
	],
	[
		() => api.entries.listLocales(article),
		'GET',
		'/v3/content_types/article/entries/blt8c734851da83deb2/locales',
		{ locales: [{ code: 'ja-jp', localized: true }] },
	],
	[
		() => api.entries.unpublish({ ...article, ...entryPublish }),
		'POST',
		'/v3/content_types/article/entries/blt8c734851da83deb2/unpublish',
		notice,
		entryPublish,
	],
	[
		() => api.assets.list({ include_folders: true }),
		'GET',
		'/v3/assets?include_folders=true',
		{ assets: [{ uid: asset.asset_uid, title: 'image.png' }] },
	],
	[
		() => api.assets.get(asset),
		'GET',
		'/v3/assets/blt91af1e5af9c3639f',
		{ asset: { uid: asset.asset_uid, title: 'image.png' } },
	],
	[
		() =>
			api.assets.update({
				...asset,
				asset: { title: 'Title', description: 'Description' },
				version: 3,
			}),
		'PUT',
		'/v3/assets/blt91af1e5af9c3639f',
		{ asset: { uid: asset.asset_uid, title: 'Title' } },
		{ asset: { title: 'Title', description: 'Description' }, version: 3 },
	],
	[
		() => api.assets.delete(asset),
		'DELETE',
		'/v3/assets/blt91af1e5af9c3639f',
		{ notice: 'Asset deleted successfully.' },
	],
	[
		() => api.assets.listVersions(asset),
		'GET',
		'/v3/assets/blt91af1e5af9c3639f/versions',
		{ versions: [{ _version: 1 }] },
	],
	[
		() => api.assets.listReferences(asset),
		'GET',
		'/v3/assets/blt91af1e5af9c3639f/references',
		{ references: [{ uid: article.entry_uid, locale: 'en-us' }] },
	],
	[
		() => api.assets.publish({ ...asset, ...assetPublish }),
		'POST',
		'/v3/assets/blt91af1e5af9c3639f/publish',
		{ notice: 'Asset sent for publishing.' },
		assetPublish,
	],
	[
		() => api.assets.unpublish({ ...asset, ...assetPublish }),
		'POST',
		'/v3/assets/blt91af1e5af9c3639f/unpublish',
		{ notice: 'Asset sent for unpublishing.' },
		assetPublish,
	],
	[
		() => api.folders.get(folder),
		'GET',
		'/v3/assets/folders/blt91af1e5af9c3639f',
		{ asset: { uid: folder.folder_uid, is_dir: true } },
	],
	[
		() => api.folders.create({ asset: { name: 'Demo' } }),
		'POST',
		'/v3/assets/folders',
		{ asset: { uid: folder.folder_uid, is_dir: true } },
		{ asset: { name: 'Demo' } },
	],
	[
		() => api.folders.update({ ...folder, asset: { name: 'Demo' } }),
		'PUT',
		'/v3/assets/folders/blt91af1e5af9c3639f',
		{ asset: { uid: folder.folder_uid, is_dir: true } },
		{ asset: { name: 'Demo' } },
	],
	[
		() => api.folders.delete(folder),
		'DELETE',
		'/v3/assets/folders/blt91af1e5af9c3639f',
		notice,
	],
	[
		() => api.contentTypes.list({}),
		'GET',
		'/v3/content_types',
		{ content_types: [content_type] },
	],
	[
		() => api.contentTypes.get({ content_type_uid: 'sample_content' }),
		'GET',
		'/v3/content_types/sample_content',
		{ content_type },
	],
	[
		() => api.contentTypes.create({ content_type }),
		'POST',
		'/v3/content_types',
		{ content_type },
		{ content_type },
	],
	[
		() =>
			api.contentTypes.update({
				content_type_uid: 'sample_content',
				content_type,
			}),
		'PUT',
		'/v3/content_types/sample_content',
		{ content_type },
		{ content_type },
	],
	[
		() => api.contentTypes.delete({ content_type_uid: 'sample_content' }),
		'DELETE',
		'/v3/content_types/sample_content',
		notice,
	],
	[
		() => api.globalFields.list({}),
		'GET',
		'/v3/global_fields',
		{ global_fields: [global_field] },
	],
	[
		() => api.globalFields.get({ global_field_uid: 'nested_global_field' }),
		'GET',
		'/v3/global_fields/nested_global_field',
		{ global_field },
	],
	[
		() => api.globalFields.create({ global_field }),
		'POST',
		'/v3/global_fields',
		{ global_field },
		{ global_field },
	],
	[
		() =>
			api.globalFields.update({
				global_field_uid: 'nested_global_field',
				global_field,
			}),
		'PUT',
		'/v3/global_fields/nested_global_field',
		{ global_field },
		{ global_field },
	],
	[
		() => api.globalFields.delete({ global_field_uid: 'nested_global_field' }),
		'DELETE',
		'/v3/global_fields/nested_global_field',
		notice,
	],
	[() => api.locales.list({}), 'GET', '/v3/locales', { locales: [locale] }],
	[
		() => api.locales.get({ code: 'ar-bh' }),
		'GET',
		'/v3/locales/ar-bh',
		{ locale },
	],
	[
		() => api.locales.create({ locale }),
		'POST',
		'/v3/locales',
		{ locale },
		{ locale },
	],
	[
		() =>
			api.locales.update({
				code: 'ar-bh',
				locale: { name: 'Arabic - Bahrain' },
			}),
		'PUT',
		'/v3/locales/ar-bh',
		{ locale },
		{ locale: { name: 'Arabic - Bahrain' } },
	],
	[
		() => api.locales.delete({ code: 'ar-bh' }),
		'DELETE',
		'/v3/locales/ar-bh',
		notice,
	],
	[
		() => api.environments.list({}),
		'GET',
		'/v3/environments',
		{ environments: [environment] },
	],
	[
		() => api.environments.get({ environment_name: 'development' }),
		'GET',
		'/v3/environments/development',
		{ environment },
	],
	[
		() => api.environments.create({ environment }),
		'POST',
		'/v3/environments',
		{ environment },
		{ environment },
	],
	[
		() =>
			api.environments.update({ environment_name: 'development', environment }),
		'PUT',
		'/v3/environments/development',
		{ environment },
		{ environment },
	],
	[
		() => api.environments.delete({ environment_name: 'development' }),
		'DELETE',
		'/v3/environments/development',
		notice,
	],
];

it.each(
	cases.map(([call, method, path, response, body]) => ({
		call,
		method,
		path,
		response,
		body,
	})),
)('sends $method $path', async ({ call, method, path, response, body }) => {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(response));
	await expect(call()).resolves.toEqual(response);
	expect(fetch).toHaveBeenCalledTimes(1);
	const [url, request] = jest.mocked(fetch).mock.lastCall ?? [];
	expect(String(url)).toBe('https://api.contentstack.io' + path);
	expect(request?.method).toBe(method);
	expect(new Headers(request?.headers).get('api_key')).toBe('mock-stack');
	expect(new Headers(request?.headers).get('authorization')).toBe(
		'mock-management',
	);
	if (body) expect(JSON.parse(String(request?.body))).toEqual(body);
	else expect(request?.body).toBeUndefined();
});
