export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Input fields that travel as JSON text in the query. */
	json?: readonly string[];
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'nodes.list': {
		method: 'GET',
		path: '/nodes',
		query: ['parent_id'],
		riskLevel: 'read',
		description:
			'List the bullets directly under a node, or at the top level. They come in no order: sort them by priority. A date without a node yet gives "not found". A mirror can contain itself, so skip IDs you have already read.',
	},
	'nodes.get': {
		method: 'GET',
		path: '/nodes/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one bullet with its note and state. The ID can also be a word such as today, or a date.',
	},
	'nodes.export': {
		method: 'GET',
		path: '/nodes-export',
		query: [],
		riskLevel: 'read',
		description:
			'Read every bullet of the outline as one flat list. parent_id and priority give the tree. The reply can be very large, and Workflowy allows this once a minute.',
	},
	'nodes.create': {
		method: 'POST',
		path: '/nodes',
		query: [],
		riskLevel: 'write',
		description:
			'Add a bullet. An empty line in the name starts a child bullet under the first one. Markdown works: **bold**, [text](address), # heading, - [ ] to-do, [2027-01-15] for a date. A calendar day is made if it is not there yet. If the place is shared, everyone it is shared with sees it.',
	},
	'nodes.update': {
		method: 'POST',
		path: '/nodes/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the text, note or layout of a bullet. What you leave out stays, and new text replaces the old. The name takes HTML: <b>, <i>, <s>, <code> and <a>. A change to a mirror changes the original and every other mirror.',
	},
	'nodes.move': {
		method: 'POST',
		path: '/nodes/{id}/move',
		query: [],
		riskLevel: 'write',
		description:
			'Move a bullet with everything under it. Without position it goes to the top. It cannot go under itself, and under a mirror it goes under the original. If the new place is shared, everyone it is shared with sees the bullet and all that is under it.',
	},
	'nodes.complete': {
		method: 'POST',
		path: '/nodes/{id}/complete',
		query: [],
		riskLevel: 'write',
		description:
			'Mark a bullet as completed. For a mirror, the original is completed.',
	},
	'nodes.uncomplete': {
		method: 'POST',
		path: '/nodes/{id}/uncomplete',
		query: [],
		riskLevel: 'write',
		description: 'Mark a completed bullet as open again.',
	},
	'nodes.mirror': {
		method: 'POST',
		path: '/nodes/{id}/mirror',
		query: [],
		riskLevel: 'write',
		description:
			'Put a live copy of a bullet in another place. Editing one changes all of them. If the new place is shared, everyone it is shared with sees the bullet and all that is under it.',
	},
	'nodes.deleteMirror': {
		method: 'DELETE',
		path: '/nodes/{id}/mirror',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove a mirror. The original bullet stays.',
	},
	'nodes.delete': {
		method: 'DELETE',
		path: '/nodes/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Permanently delete a bullet with everything under it. This cannot be undone. If it is a mirror, the original stays. It is refused as long as it, or any bullet under it, still has mirrors: delete those first.',
	},
	'targets.list': {
		method: 'GET',
		path: '/targets',
		query: [],
		riskLevel: 'read',
		description:
			'List the shortcuts of the account, and built-in places such as the inbox.',
	},
} as const satisfies Record<string, Route>;
