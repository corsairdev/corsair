import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import * as queries from './queries';

describe('post queries', () => {
	it('date edits from contentUpdatedAt, never _updatedAt', () => {
		// _updatedAt moves on any edit (a link, a typo), so it would move the public date.
		for (const query of Object.values(queries)) {
			assert.equal(query.includes('_updatedAt'), false);
		}
		for (const query of [
			queries.allPostsQuery,
			queries.allPostsWithBodyQuery,
			queries.postBySlugQuery,
		]) {
			assert.match(query, /"updatedAt": contentUpdatedAt/);
		}
	});
});
