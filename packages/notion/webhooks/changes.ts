import type { EntityChange } from 'corsair/core';
import type { PageEvent } from './types';

type NotionPageObject = {
	id: string;
	parent?: { type?: string; [key: string]: unknown };
	properties?: unknown;
	[key: string]: unknown;
};

export function toPageDeleteChanges(event: PageEvent): EntityChange[] {
	return [{ type: 'pages', id: event.entity.id, deleted: true }];
}

// `page` is the live object from GET /v1/pages/:id; events carry ids only.
export function toPageChanges(page: NotionPageObject): EntityChange[] {
	const parent = page.parent;
	const parentId =
		parent?.type && typeof parent[parent.type] === 'string'
			? (parent[parent.type] as string)
			: undefined;
	return [
		{
			type: 'pages',
			id: page.id,
			data: {
				...page,
				database_id: parent?.type === 'database_id' ? parentId : undefined,
				parent_id: parentId,
				parent_type: parent?.type,
				properties_json: JSON.stringify(page.properties ?? {}),
			},
			newerBy: 'last_edited_time',
		},
	];
}
