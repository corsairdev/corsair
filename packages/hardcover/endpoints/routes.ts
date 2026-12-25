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
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | readonly string[]>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The GraphQL text, and where its answer sits under data. */
	graphql: string;
	at: string;
	/** Input fields that become conditions: the column and the operator. */
	where?: Readonly<Record<string, readonly [column: string, operator: string]>>;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description: 'Read the Hardcover user this connection acts as.',
		graphql:
			'query Me { me { id username name bio location flair pro books_count account_privacy_setting_id activity_privacy_settings_id } }',
		at: 'me.0',
	},
	'catalog.search': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Search books, authors, series, characters or publishers by name. The reply holds IDs only, the best match first: read them with books.getMany, authors.get, series.get, characters.get or publishers.get. An empty reply can also mean a wrong query_type or spelling.',
		graphql:
			'query Search($query: String!, $query_type: String, $per_page: Int, $page: Int) { search(query: $query, query_type: $query_type, per_page: $per_page, page: $page) { error ids page per_page query query_type } }',
		at: 'search',
	},
	'books.get': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Read one book. The reply is null if there is none with this ID.',
		graphql:
			'query Book($book_id: Int!) { books_by_pk(id: $book_id) { id title subtitle slug description release_date release_year pages audio_seconds contributions(limit: 20) { contribution author { id name } } book_series(limit: 5) { position series { id name } } } }',
		at: 'books_by_pk',
	},
	'books.getMany': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Read up to 100 books by ID, such as the ones in a list. An ID that Hardcover does not have is left out of the reply.',
		graphql:
			'query Books($where: books_bool_exp!, $limit: Int = 100) { books(where: $where, limit: $limit) { id title slug release_year pages contributions(limit: 20) { contribution author { id name } } } }',
		at: 'books',
		where: { book_ids: ['id', '_in'] },
	},
	'books.listEditions': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description: 'List the editions of a book, the newest first.',
		graphql:
			'query Editions($where: editions_bool_exp!, $limit: Int = 25, $offset: Int) { editions(where: $where, limit: $limit, offset: $offset, order_by: {release_date: desc_nulls_last}) { id book_id title subtitle isbn_10 isbn_13 asin pages audio_seconds edition_format physical_format release_date contributions(limit: 20) { contribution author { id name } } publisher { id name } language { id language } reading_format { id format } } }',
		at: 'editions',
		where: { book_id: ['book_id', '_eq'] },
	},
	'editions.get': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Read one edition. The reply is null if there is none with this ID.',
		graphql:
			'query Edition($edition_id: Int!) { editions_by_pk(id: $edition_id) { id book_id title subtitle isbn_10 isbn_13 asin pages audio_seconds edition_format physical_format release_date contributions(limit: 20) { contribution author { id name } } publisher { id name } language { id language } reading_format { id format } } }',
		at: 'editions_by_pk',
	},
	'editions.findByIsbn': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Find the edition and its book by ISBN. An empty reply means that Hardcover does not know this ISBN, not that the book is missing: try catalog.search.',
		graphql:
			'query ByIsbn($isbn: String!) { editions(where: {_or: [{isbn_13: {_eq: $isbn}}, {isbn_10: {_eq: $isbn}}]}, limit: 10) { id book_id title subtitle isbn_10 isbn_13 asin pages audio_seconds edition_format physical_format release_date contributions(limit: 20) { contribution author { id name } } publisher { id name } language { id language } reading_format { id format } book { id title slug release_year pages contributions(limit: 20) { contribution author { id name } } } } }',
		at: 'editions',
	},
	'authors.get': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Read one author. The reply is null if there is none with this ID.',
		graphql:
			'query Author($author_id: Int!) { authors_by_pk(id: $author_id) { id name name_personal slug title bio born_date born_year death_date death_year location books_count links } }',
		at: 'authors_by_pk',
	},
	'authors.listBooks': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description: 'List the books of an author, the newest first.',
		graphql:
			'query AuthorBooks($author_id: Int!, $limit: Int = 25, $offset: Int) { books(where: {contributions: {author_id: {_eq: $author_id}}, canonical_id: {_is_null: true}}, limit: $limit, offset: $offset, order_by: {release_date: desc_nulls_last}) { id title slug release_year pages contributions(limit: 20) { contribution author { id name } } } }',
		at: 'books',
	},
	'series.get': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Read one series. The reply is null if there is none with this ID.',
		graphql:
			'query Series($series_id: Int!) { series_by_pk(id: $series_id) { id name slug description books_count primary_books_count is_completed author { id name } } }',
		at: 'series_by_pk',
	},
	'series.listBooks': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'List the books of a series in order. Some positions hold several versions of a book.',
		graphql:
			'query SeriesBooks($series_id: Int!, $limit: Int = 25, $offset: Int) { book_series(where: {series_id: {_eq: $series_id}}, limit: $limit, offset: $offset, order_by: {position: asc}) { id position details featured book { id title slug release_year pages contributions(limit: 20) { contribution author { id name } } } } }',
		at: 'book_series',
	},
	'characters.get': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Read one character. The reply is null if there is none with this ID.',
		graphql:
			'query Character($character_id: bigint!) { characters_by_pk(id: $character_id) { id name slug biography books_count } }',
		at: 'characters_by_pk',
	},
	'publishers.get': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Read one publisher. The reply is null if there is none with this ID.',
		graphql:
			'query Publisher($publisher_id: bigint!) { publishers_by_pk(id: $publisher_id) { id name slug editions_count } }',
		at: 'publishers_by_pk',
	},
	'library.list': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'List the books in your library, the last changed first. Filter by status or by date.',
		graphql:
			'query Library($where: user_books_bool_exp!, $limit: Int = 25, $offset: Int) { me { user_books(where: $where, limit: $limit, offset: $offset, order_by: {updated_at: desc}) { id book_id edition_id status_id rating owned read_count date_added first_started_reading_date last_read_date has_review review_has_spoilers review_markdown private_notes recommended_by recommended_for privacy_setting_id created_at updated_at book { id title slug release_year pages contributions(limit: 20) { contribution author { id name } } } } } }',
		at: 'me.0.user_books',
		where: {
			status_id: ['status_id', '_eq'],
			updated_since: ['updated_at', '_gte'],
			min_rating: ['rating', '_gte'],
			owned: ['owned', '_eq'],
		},
	},
	'library.getBook': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Read your library entry for a book, with every time you read it. The reply is empty if the book is not in your library.',
		graphql:
			'query LibraryBook($where: user_books_bool_exp!) { me { user_books(where: $where, limit: 5) { id book_id edition_id status_id rating owned read_count date_added first_started_reading_date last_read_date has_review review_has_spoilers review_markdown private_notes recommended_by recommended_for privacy_setting_id created_at updated_at user_book_reads(order_by: {id: desc}) { id user_book_id edition_id started_at paused_at finished_at finished_at_precision progress progress_pages progress_seconds } } } }',
		at: 'me.0.user_books',
		where: { book_id: ['book_id', '_eq'] },
	},
	'library.addBook': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'write',
		description:
			'Put a book in your library. Status 2 starts a read and status 3 finishes one, with entries in your journal. For a book that is there already, use library.update. Followers can see it if your Hardcover settings share your activity.',
		graphql:
			'mutation AddBook($object: UserBookCreateInput!) { insert_user_book(object: $object) { id error user_book { id book_id edition_id status_id rating owned read_count date_added first_started_reading_date last_read_date has_review review_has_spoilers review_markdown private_notes recommended_by recommended_for privacy_setting_id created_at updated_at } } }',
		at: 'insert_user_book',
	},
	'library.update': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'write',
		description:
			'Change the status, rating, edition or private notes of a book in your library. Status 2 starts a read, or a new one if you read it before. Status 3 finishes it. Hardcover writes the journal entries by itself. If you leave a setting out, check in the reply that it stayed: Hardcover does not say so. Followers can see it if your Hardcover settings share your activity.',
		graphql:
			'mutation UpdateBook($user_book_id: Int!, $object: UserBookUpdateInput!) { update_user_book(id: $user_book_id, object: $object) { id error user_book { id book_id edition_id status_id rating owned read_count date_added first_started_reading_date last_read_date has_review review_has_spoilers review_markdown private_notes recommended_by recommended_for privacy_setting_id created_at updated_at } } }',
		at: 'update_user_book',
	},
	'library.publishReview': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write or replace your review of a book. Others can read it, unless the library entry is private.',
		graphql:
			'mutation Review($user_book_id: Int!, $object: UserBookUpdateInput!) { update_user_book(id: $user_book_id, object: $object) { id error user_book { id book_id edition_id status_id rating owned read_count date_added first_started_reading_date last_read_date has_review review_has_spoilers review_markdown private_notes recommended_by recommended_for privacy_setting_id created_at updated_at } } }',
		at: 'update_user_book',
	},
	'library.setPrivacy': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description:
			'Decide who can see a book in your library with its rating and review.',
		graphql:
			'mutation Privacy($user_book_id: Int!, $object: UserBookUpdateInput!) { update_user_book(id: $user_book_id, object: $object) { id error user_book { id book_id edition_id status_id rating owned read_count date_added first_started_reading_date last_read_date has_review review_has_spoilers review_markdown private_notes recommended_by recommended_for privacy_setting_id created_at updated_at } } }',
		at: 'update_user_book',
	},
	'library.removeBook': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a book out of your library, with its rating, review, notes and reading dates.',
		graphql:
			'mutation RemoveBook($user_book_id: Int!) { delete_user_book(id: $user_book_id) { id book_id } }',
		at: 'delete_user_book',
	},
	'reads.add': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'write',
		description:
			'Record an earlier time you read a book, with its dates. To start reading now, set status 2 with library.update instead. Hardcover writes the journal entries by itself.',
		graphql:
			'mutation AddRead($user_book_id: Int!, $object: DatesReadInput!) { insert_user_book_read(user_book_id: $user_book_id, user_book_read: $object) { id error user_book_read { id user_book_id edition_id started_at paused_at finished_at finished_at_precision progress progress_pages progress_seconds } } }',
		at: 'insert_user_book_read',
	},
	'reads.update': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'write',
		description:
			'Log progress on a read, or correct its dates. What you leave out stays, and null clears a date. Progress to the end of the edition finishes the read and marks the book as read. Followers can see it if your Hardcover settings share your activity.',
		graphql:
			'mutation UpdateRead($read_id: Int!, $object: DatesReadInput!) { update_user_book_read(id: $read_id, object: $object) { id error user_book_read { id user_book_id edition_id started_at paused_at finished_at finished_at_precision progress progress_pages progress_seconds } } }',
		at: 'update_user_book_read',
	},
	'reads.delete': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete one time you read a book, with its dates and progress.',
		graphql:
			'mutation DeleteRead($read_id: Int!) { delete_user_book_read(id: $read_id) { id error } }',
		at: 'delete_user_book_read',
	},
	'journal.listForBook': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'List your journal for a book: progress, notes and quotes, newest first.',
		graphql:
			'query Journal($where: user_books_bool_exp!, $limit: Int = 25, $offset: Int) { me { user_books(where: $where, limit: 1) { id book_id reading_journals(limit: $limit, offset: $offset, order_by: {action_at: desc}) { id book_id edition_id event entry action_at metadata privacy_setting_id created_at updated_at } } } }',
		at: 'me.0.user_books',
		where: { book_id: ['book_id', '_eq'] },
	},
	'journal.add': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'write',
		description:
			'Write a note or save a quote for a book. Only you can see it. journal.setPrivacy shares it. Add the book to your library first: journal.listForBook reads the entries of library books only.',
		graphql:
			'mutation AddJournal($object: ReadingJournalCreateType!) { insert_reading_journal(object: $object) { id errors reading_journal { id book_id edition_id event entry action_at metadata privacy_setting_id created_at updated_at } } }',
		at: 'insert_reading_journal',
		fixed: { privacy_setting_id: 3, tags: [] },
	},
	'journal.update': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the text or day of a journal entry. If the entry is shared, others see the new text at once: journal.listForBook shows its privacy_setting_id. What you leave out stays.',
		graphql:
			'mutation UpdateJournal($journal_id: Int!, $object: ReadingJournalUpdateType!) { update_reading_journal(id: $journal_id, object: $object) { id errors reading_journal { id book_id edition_id event entry action_at metadata privacy_setting_id created_at updated_at } } }',
		at: 'update_reading_journal',
	},
	'journal.setPrivacy': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description: 'Decide who can read a journal entry.',
		graphql:
			'mutation JournalPrivacy($journal_id: Int!, $object: ReadingJournalUpdateType!) { update_reading_journal(id: $journal_id, object: $object) { id errors reading_journal { id book_id edition_id event entry action_at metadata privacy_setting_id created_at updated_at } } }',
		at: 'update_reading_journal',
	},
	'journal.delete': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a journal entry.',
		graphql:
			'mutation DeleteJournal($journal_id: Int!) { delete_reading_journal(id: $journal_id) { id } }',
		at: 'delete_reading_journal',
	},
	'lists.list': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description: 'List your own lists.',
		graphql:
			'query Lists($limit: Int = 25, $offset: Int) { me { lists(limit: $limit, offset: $offset, order_by: {updated_at: desc}) { id name description slug books_count ranked public privacy_setting_id created_at updated_at } } }',
		at: 'me.0.lists',
	},
	'lists.get': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description:
			'Read one of your lists with the IDs of its books. Pass them to books.getMany for the titles. The reply is empty if you have no such list.',
		graphql:
			'query List($where: lists_bool_exp!, $limit: Int = 100, $offset: Int) { me { lists(where: $where, limit: 1) { id name description slug books_count ranked public privacy_setting_id created_at updated_at list_books(limit: $limit, offset: $offset, order_by: {position: asc}) { id book_id edition_id position date_added } } } }',
		at: 'me.0.lists',
		where: { list_id: ['id', '_eq'] },
	},
	'lists.create': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'write',
		description:
			'Create a list that only you can see. lists.setPrivacy shares it.',
		graphql:
			'mutation CreateList($object: ListInput!) { insert_list(object: $object) { id errors list { id name description slug books_count ranked public privacy_setting_id created_at updated_at } } }',
		at: 'insert_list',
		fixed: { privacy_setting_id: 3 },
	},
	'lists.update': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name, description or ranking of a list. If the list is shared, others see the change at once. If you leave a setting out, check in the reply that it stayed: Hardcover does not say so.',
		graphql:
			'mutation UpdateList($list_id: Int!, $object: ListInput!) { update_list(id: $list_id, object: $object) { id errors list { id name description slug books_count ranked public privacy_setting_id created_at updated_at } } }',
		at: 'update_list',
	},
	'lists.setPrivacy': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description: 'Decide who can see a list with its books.',
		graphql:
			'mutation ListPrivacy($list_id: Int!, $object: ListInput!) { update_list(id: $list_id, object: $object) { id errors list { id name description slug books_count ranked public privacy_setting_id created_at updated_at } } }',
		at: 'update_list',
	},
	'lists.delete': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a list for good, and take all books off it.',
		graphql:
			'mutation DeleteList($list_id: Int!) { delete_list(id: $list_id) { success } }',
		at: 'delete_list',
	},
	'lists.addBookToShared': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put a book on a list that others can see. Hardcover also writes an entry in your journal and does not say who can see that one.',
		graphql:
			'mutation AddToList($object: ListBookInput!) { insert_list_book(object: $object) { id list_book { id list_id book_id edition_id position } } }',
		at: 'insert_list_book',
	},
	'lists.removeBook': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a book off a list. If the list is shared, others see it at once. Adding it again gives it a new date.',
		graphql:
			'mutation RemoveFromList($list_book_id: Int!) { delete_list_book(id: $list_book_id) { id list_id } }',
		at: 'delete_list_book',
	},
	'goals.list': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description: 'List your reading goals with their progress.',
		graphql:
			'query Goals($limit: Int = 25, $offset: Int) { me { goals(limit: $limit, offset: $offset, order_by: {end_date: desc}) { id description metric goal progress state start_date end_date completed_at archived privacy_setting_id conditions } } }',
		at: 'me.0.goals',
	},
	'goals.create': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'write',
		description: 'Set a reading goal. Only you can see it.',
		graphql:
			'mutation CreateGoal($object: GoalInput!) { insert_goal(object: $object) { id errors goal { id description metric goal progress state start_date end_date completed_at archived privacy_setting_id conditions } } }',
		at: 'insert_goal',
		fixed: { privacy_setting_id: 3 },
	},
	'goals.update': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a reading goal, and decide who can see it. Send every field: Hardcover needs them all, and new conditions replace the old ones.',
		graphql:
			'mutation UpdateGoal($goal_id: Int!, $object: GoalInput!) { update_goal(id: $goal_id, object: $object) { id errors goal { id description metric goal progress state start_date end_date completed_at archived privacy_setting_id conditions } } }',
		at: 'update_goal',
	},
	'goals.delete': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a reading goal.',
		graphql:
			'mutation DeleteGoal($goal_id: Int!) { delete_goal(id: $goal_id) { id errors } }',
		at: 'delete_goal',
	},
	'notifications.list': {
		method: 'POST',
		path: '/v1/graphql',
		query: [],
		riskLevel: 'read',
		description: 'List your Hardcover notifications, newest first.',
		graphql:
			'query Notifications($limit: Int = 25, $offset: Int) { me { notification_deliveries(limit: $limit, offset: $offset, order_by: {id: desc}) { id read read_at sent_at notification { id title description link created_at } } } }',
		at: 'me.0.notification_deliveries',
	},
} as const satisfies Record<string, Route>;
