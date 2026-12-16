// Generated with endpoints/operation-types.ts from Brilliantdirectories's OpenAPI spec:
// one entry per operation in brilliantdirectories-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { brilliantdirectoriesSchemaEntry } from './openapi-schema';
import { createBrilliantdirectoriesOperation as op } from './operations';

export const brilliantdirectoriesEndpointsNested = {
	albums: {
		count: op('albums.count'),
		create: op('albums.create'),
		delete: op('albums.delete'),
		get: op('albums.get'),
		list: op('albums.list'),
		listFields: op('albums.listFields'),
		search: op('albums.search'),
		update: op('albums.update'),
	},
	contacts: {
		count: op('contacts.count'),
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		listFields: op('contacts.listFields'),
		update: op('contacts.update'),
	},
	formInquiries: {
		count: op('formInquiries.count'),
		create: op('formInquiries.create'),
		delete: op('formInquiries.delete'),
		get: op('formInquiries.get'),
		list: op('formInquiries.list'),
		listFields: op('formInquiries.listFields'),
		update: op('formInquiries.update'),
	},
	forms: {
		count: op('forms.count'),
		create: op('forms.create'),
		delete: op('forms.delete'),
		get: op('forms.get'),
		list: op('forms.list'),
		listFields: op('forms.listFields'),
		update: op('forms.update'),
	},
	leads: {
		count: op('leads.count'),
		create: op('leads.create'),
		delete: op('leads.delete'),
		get: op('leads.get'),
		list: op('leads.list'),
		listFields: op('leads.listFields'),
		match: op('leads.match'),
		update: op('leads.update'),
	},
	memberships: {
		count: op('memberships.count'),
		create: op('memberships.create'),
		delete: op('memberships.delete'),
		get: op('memberships.get'),
		list: op('memberships.list'),
		listFields: op('memberships.listFields'),
		update: op('memberships.update'),
	},
	messages: {
		count: op('messages.count'),
		create: op('messages.create'),
		delete: op('messages.delete'),
		get: op('messages.get'),
		list: op('messages.list'),
		listFields: op('messages.listFields'),
		update: op('messages.update'),
	},
	photos: {
		count: op('photos.count'),
		create: op('photos.create'),
		delete: op('photos.delete'),
		get: op('photos.get'),
		list: op('photos.list'),
		listFields: op('photos.listFields'),
		update: op('photos.update'),
	},
	postTypes: {
		count: op('postTypes.count'),
		create: op('postTypes.create'),
		delete: op('postTypes.delete'),
		get: op('postTypes.get'),
		list: op('postTypes.list'),
		listCustomFields: op('postTypes.listCustomFields'),
		listFields: op('postTypes.listFields'),
		update: op('postTypes.update'),
	},
	posts: {
		count: op('posts.count'),
		create: op('posts.create'),
		delete: op('posts.delete'),
		get: op('posts.get'),
		list: op('posts.list'),
		listFields: op('posts.listFields'),
		search: op('posts.search'),
		update: op('posts.update'),
	},
	reviews: {
		count: op('reviews.count'),
		create: op('reviews.create'),
		delete: op('reviews.delete'),
		get: op('reviews.get'),
		list: op('reviews.list'),
		listFields: op('reviews.listFields'),
		search: op('reviews.search'),
		update: op('reviews.update'),
	},
	site: {
		get: op('site.get'),
	},
	unsubscribes: {
		count: op('unsubscribes.count'),
		create: op('unsubscribes.create'),
		delete: op('unsubscribes.delete'),
		get: op('unsubscribes.get'),
		list: op('unsubscribes.list'),
		listFields: op('unsubscribes.listFields'),
		update: op('unsubscribes.update'),
	},
	userClicks: {
		count: op('userClicks.count'),
		create: op('userClicks.create'),
		delete: op('userClicks.delete'),
		get: op('userClicks.get'),
		list: op('userClicks.list'),
		listFields: op('userClicks.listFields'),
		update: op('userClicks.update'),
	},
	users: {
		count: op('users.count'),
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		list: op('users.list'),
		listFields: op('users.listFields'),
		listSubscriptions: op('users.listSubscriptions'),
		listTransactions: op('users.listTransactions'),
		search: op('users.search'),
		sendTemplate: op('users.sendTemplate'),
		update: op('users.update'),
	},
} as const;

export const brilliantdirectoriesEndpointSchemas = {
	'albums.count': brilliantdirectoriesSchemaEntry('albums.count'),
	'albums.create': brilliantdirectoriesSchemaEntry('albums.create'),
	'albums.delete': brilliantdirectoriesSchemaEntry('albums.delete'),
	'albums.get': brilliantdirectoriesSchemaEntry('albums.get'),
	'albums.list': brilliantdirectoriesSchemaEntry('albums.list'),
	'albums.listFields': brilliantdirectoriesSchemaEntry('albums.listFields'),
	'albums.search': brilliantdirectoriesSchemaEntry('albums.search'),
	'albums.update': brilliantdirectoriesSchemaEntry('albums.update'),
	'contacts.count': brilliantdirectoriesSchemaEntry('contacts.count'),
	'contacts.create': brilliantdirectoriesSchemaEntry('contacts.create'),
	'contacts.delete': brilliantdirectoriesSchemaEntry('contacts.delete'),
	'contacts.get': brilliantdirectoriesSchemaEntry('contacts.get'),
	'contacts.list': brilliantdirectoriesSchemaEntry('contacts.list'),
	'contacts.listFields': brilliantdirectoriesSchemaEntry('contacts.listFields'),
	'contacts.update': brilliantdirectoriesSchemaEntry('contacts.update'),
	'formInquiries.count': brilliantdirectoriesSchemaEntry('formInquiries.count'),
	'formInquiries.create': brilliantdirectoriesSchemaEntry(
		'formInquiries.create',
	),
	'formInquiries.delete': brilliantdirectoriesSchemaEntry(
		'formInquiries.delete',
	),
	'formInquiries.get': brilliantdirectoriesSchemaEntry('formInquiries.get'),
	'formInquiries.list': brilliantdirectoriesSchemaEntry('formInquiries.list'),
	'formInquiries.listFields': brilliantdirectoriesSchemaEntry(
		'formInquiries.listFields',
	),
	'formInquiries.update': brilliantdirectoriesSchemaEntry(
		'formInquiries.update',
	),
	'forms.count': brilliantdirectoriesSchemaEntry('forms.count'),
	'forms.create': brilliantdirectoriesSchemaEntry('forms.create'),
	'forms.delete': brilliantdirectoriesSchemaEntry('forms.delete'),
	'forms.get': brilliantdirectoriesSchemaEntry('forms.get'),
	'forms.list': brilliantdirectoriesSchemaEntry('forms.list'),
	'forms.listFields': brilliantdirectoriesSchemaEntry('forms.listFields'),
	'forms.update': brilliantdirectoriesSchemaEntry('forms.update'),
	'leads.count': brilliantdirectoriesSchemaEntry('leads.count'),
	'leads.create': brilliantdirectoriesSchemaEntry('leads.create'),
	'leads.delete': brilliantdirectoriesSchemaEntry('leads.delete'),
	'leads.get': brilliantdirectoriesSchemaEntry('leads.get'),
	'leads.list': brilliantdirectoriesSchemaEntry('leads.list'),
	'leads.listFields': brilliantdirectoriesSchemaEntry('leads.listFields'),
	'leads.match': brilliantdirectoriesSchemaEntry('leads.match'),
	'leads.update': brilliantdirectoriesSchemaEntry('leads.update'),
	'memberships.count': brilliantdirectoriesSchemaEntry('memberships.count'),
	'memberships.create': brilliantdirectoriesSchemaEntry('memberships.create'),
	'memberships.delete': brilliantdirectoriesSchemaEntry('memberships.delete'),
	'memberships.get': brilliantdirectoriesSchemaEntry('memberships.get'),
	'memberships.list': brilliantdirectoriesSchemaEntry('memberships.list'),
	'memberships.listFields': brilliantdirectoriesSchemaEntry(
		'memberships.listFields',
	),
	'memberships.update': brilliantdirectoriesSchemaEntry('memberships.update'),
	'messages.count': brilliantdirectoriesSchemaEntry('messages.count'),
	'messages.create': brilliantdirectoriesSchemaEntry('messages.create'),
	'messages.delete': brilliantdirectoriesSchemaEntry('messages.delete'),
	'messages.get': brilliantdirectoriesSchemaEntry('messages.get'),
	'messages.list': brilliantdirectoriesSchemaEntry('messages.list'),
	'messages.listFields': brilliantdirectoriesSchemaEntry('messages.listFields'),
	'messages.update': brilliantdirectoriesSchemaEntry('messages.update'),
	'photos.count': brilliantdirectoriesSchemaEntry('photos.count'),
	'photos.create': brilliantdirectoriesSchemaEntry('photos.create'),
	'photos.delete': brilliantdirectoriesSchemaEntry('photos.delete'),
	'photos.get': brilliantdirectoriesSchemaEntry('photos.get'),
	'photos.list': brilliantdirectoriesSchemaEntry('photos.list'),
	'photos.listFields': brilliantdirectoriesSchemaEntry('photos.listFields'),
	'photos.update': brilliantdirectoriesSchemaEntry('photos.update'),
	'postTypes.count': brilliantdirectoriesSchemaEntry('postTypes.count'),
	'postTypes.create': brilliantdirectoriesSchemaEntry('postTypes.create'),
	'postTypes.delete': brilliantdirectoriesSchemaEntry('postTypes.delete'),
	'postTypes.get': brilliantdirectoriesSchemaEntry('postTypes.get'),
	'postTypes.list': brilliantdirectoriesSchemaEntry('postTypes.list'),
	'postTypes.listCustomFields': brilliantdirectoriesSchemaEntry(
		'postTypes.listCustomFields',
	),
	'postTypes.listFields': brilliantdirectoriesSchemaEntry(
		'postTypes.listFields',
	),
	'postTypes.update': brilliantdirectoriesSchemaEntry('postTypes.update'),
	'posts.count': brilliantdirectoriesSchemaEntry('posts.count'),
	'posts.create': brilliantdirectoriesSchemaEntry('posts.create'),
	'posts.delete': brilliantdirectoriesSchemaEntry('posts.delete'),
	'posts.get': brilliantdirectoriesSchemaEntry('posts.get'),
	'posts.list': brilliantdirectoriesSchemaEntry('posts.list'),
	'posts.listFields': brilliantdirectoriesSchemaEntry('posts.listFields'),
	'posts.search': brilliantdirectoriesSchemaEntry('posts.search'),
	'posts.update': brilliantdirectoriesSchemaEntry('posts.update'),
	'reviews.count': brilliantdirectoriesSchemaEntry('reviews.count'),
	'reviews.create': brilliantdirectoriesSchemaEntry('reviews.create'),
	'reviews.delete': brilliantdirectoriesSchemaEntry('reviews.delete'),
	'reviews.get': brilliantdirectoriesSchemaEntry('reviews.get'),
	'reviews.list': brilliantdirectoriesSchemaEntry('reviews.list'),
	'reviews.listFields': brilliantdirectoriesSchemaEntry('reviews.listFields'),
	'reviews.search': brilliantdirectoriesSchemaEntry('reviews.search'),
	'reviews.update': brilliantdirectoriesSchemaEntry('reviews.update'),
	'site.get': brilliantdirectoriesSchemaEntry('site.get'),
	'unsubscribes.count': brilliantdirectoriesSchemaEntry('unsubscribes.count'),
	'unsubscribes.create': brilliantdirectoriesSchemaEntry('unsubscribes.create'),
	'unsubscribes.delete': brilliantdirectoriesSchemaEntry('unsubscribes.delete'),
	'unsubscribes.get': brilliantdirectoriesSchemaEntry('unsubscribes.get'),
	'unsubscribes.list': brilliantdirectoriesSchemaEntry('unsubscribes.list'),
	'unsubscribes.listFields': brilliantdirectoriesSchemaEntry(
		'unsubscribes.listFields',
	),
	'unsubscribes.update': brilliantdirectoriesSchemaEntry('unsubscribes.update'),
	'userClicks.count': brilliantdirectoriesSchemaEntry('userClicks.count'),
	'userClicks.create': brilliantdirectoriesSchemaEntry('userClicks.create'),
	'userClicks.delete': brilliantdirectoriesSchemaEntry('userClicks.delete'),
	'userClicks.get': brilliantdirectoriesSchemaEntry('userClicks.get'),
	'userClicks.list': brilliantdirectoriesSchemaEntry('userClicks.list'),
	'userClicks.listFields': brilliantdirectoriesSchemaEntry(
		'userClicks.listFields',
	),
	'userClicks.update': brilliantdirectoriesSchemaEntry('userClicks.update'),
	'users.count': brilliantdirectoriesSchemaEntry('users.count'),
	'users.create': brilliantdirectoriesSchemaEntry('users.create'),
	'users.delete': brilliantdirectoriesSchemaEntry('users.delete'),
	'users.get': brilliantdirectoriesSchemaEntry('users.get'),
	'users.list': brilliantdirectoriesSchemaEntry('users.list'),
	'users.listFields': brilliantdirectoriesSchemaEntry('users.listFields'),
	'users.listSubscriptions': brilliantdirectoriesSchemaEntry(
		'users.listSubscriptions',
	),
	'users.listTransactions': brilliantdirectoriesSchemaEntry(
		'users.listTransactions',
	),
	'users.search': brilliantdirectoriesSchemaEntry('users.search'),
	'users.sendTemplate': brilliantdirectoriesSchemaEntry('users.sendTemplate'),
	'users.update': brilliantdirectoriesSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof brilliantdirectoriesEndpointsNested
>;

export const brilliantdirectoriesEndpointMeta = {
	'albums.count': {
		riskLevel: 'read',
		description:
			'Count matching albums records using the same filters as the list operation.',
	},
	'albums.create': {
		riskLevel: 'destructive',
		description:
			'The data_type parameter is required. The value can be obtained from the Post Types endpoint ( data_categories/get ).',
	},
	'albums.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an Album Group using the directory’s users_portfolio_groups resource.',
	},
	'albums.get': {
		riskLevel: 'read',
		description:
			'Retrieve an Album Group using the directory’s users_portfolio_groups resource.',
	},
	'albums.list': {
		riskLevel: 'read',
		description:
			'List Album Groups using the directory’s users_portfolio_groups resource.',
	},
	'albums.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the users_portfolio_groups resource.',
	},
	'albums.search': {
		riskLevel: 'read',
		description:
			'Search Album Groups using the directory’s users_portfolio_groups resource.',
	},
	'albums.update': {
		riskLevel: 'destructive',
		description:
			'Update an Album Group using the directory’s users_portfolio_groups resource.',
	},
	'contacts.count': {
		riskLevel: 'read',
		description:
			'Count matching contacts records using the same filters as the list operation.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create a Contact using the directory’s contacts resource.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Contact using the directory’s contacts resource.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Retrieve a Contact using the directory’s contacts resource.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List Contacts using the directory’s contacts resource.',
	},
	'contacts.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the contacts resource.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Update a Contact using the directory’s contacts resource.',
	},
	'formInquiries.count': {
		riskLevel: 'read',
		description:
			'Count matching formInquiries records using the same filters as the list operation.',
	},
	'formInquiries.create': {
		riskLevel: 'destructive',
		description:
			'Create a Form Inquiry using the directory’s form_inquiries resource.',
	},
	'formInquiries.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Form Inquiry using the directory’s form_inquiries resource.',
	},
	'formInquiries.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Form Inquiry using the directory’s form_inquiries resource.',
	},
	'formInquiries.list': {
		riskLevel: 'read',
		description: 'Returns a paginated list of form inquiry records.',
	},
	'formInquiries.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the form_inquiries resource.',
	},
	'formInquiries.update': {
		riskLevel: 'destructive',
		description:
			'Update a Form Inquiry using the directory’s form_inquiries resource.',
	},
	'forms.count': {
		riskLevel: 'read',
		description:
			'Count matching forms records using the same filters as the list operation.',
	},
	'forms.create': {
		riskLevel: 'destructive',
		description: 'Create a Form using the directory’s form resource.',
	},
	'forms.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Form using the directory’s form resource.',
	},
	'forms.get': {
		riskLevel: 'read',
		description: 'Retrieve a Form using the directory’s form resource.',
	},
	'forms.list': {
		riskLevel: 'read',
		description: 'Returns a paginated list of form records.',
	},
	'forms.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the form resource.',
	},
	'forms.update': {
		riskLevel: 'destructive',
		description: 'Update a Form using the directory’s form resource.',
	},
	'leads.count': {
		riskLevel: 'read',
		description:
			'Count matching leads records using the same filters as the list operation.',
	},
	'leads.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new lead. A lead created through the API is silent by default: it is not matched to any member and no email is sent unless you pass the options below.',
	},
	'leads.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Lead using the directory’s leads resource.',
	},
	'leads.get': {
		riskLevel: 'read',
		description: 'Retrieve a Lead using the directory’s leads resource.',
	},
	'leads.list': {
		riskLevel: 'read',
		description: 'List Leads using the directory’s leads resource.',
	},
	'leads.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the leads resource.',
	},
	'leads.match': {
		riskLevel: 'destructive',
		description:
			'Matches an existing lead to the members you list in users_to_match . Only those members are matched; this endpoint does not search by category, location or service area. To auto-match by those criteria, pass auto_match=1 when you create the lead .',
	},
	'leads.update': {
		riskLevel: 'destructive',
		description:
			"A top_id , sub_id or sub_sub_id that does not exist, or is not under the parent sent with it, is not saved: the lead keeps its current value, the rest of the update is saved, and the response notices names each skipped ID. A valid sub_id sent without a valid top_id sets top_id to that sub category's top category.",
	},
	'memberships.count': {
		riskLevel: 'read',
		description:
			'Count matching memberships records using the same filters as the list operation.',
	},
	'memberships.create': {
		riskLevel: 'destructive',
		description:
			'Create a Membership Plan using the directory’s subscription_types resource.',
	},
	'memberships.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Membership Plan using the directory’s subscription_types resource.',
	},
	'memberships.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Membership Plan using the directory’s subscription_types resource.',
	},
	'memberships.list': {
		riskLevel: 'read',
		description:
			'List Membership Plans using the directory’s subscription_types resource.',
	},
	'memberships.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the subscription_types resource.',
	},
	'memberships.update': {
		riskLevel: 'destructive',
		description:
			"Both stored plan columns and plan dashboard settings can be updated through this endpoint — a setting such as show_profile_photo is written to the plan's key/value store exactly as a column such as monthly_amount is written to the table.",
	},
	'messages.count': {
		riskLevel: 'read',
		description:
			'Count matching messages records using the same filters as the list operation.',
	},
	'messages.create': {
		riskLevel: 'destructive',
		description: 'Create a Message using the directory’s messages resource.',
	},
	'messages.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Message using the directory’s messages resource.',
	},
	'messages.get': {
		riskLevel: 'read',
		description: 'Retrieve a Message using the directory’s messages resource.',
	},
	'messages.list': {
		riskLevel: 'read',
		description: 'List Messages using the directory’s messages resource.',
	},
	'messages.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the messages resource.',
	},
	'messages.update': {
		riskLevel: 'destructive',
		description: 'Update a Message using the directory’s messages resource.',
	},
	'photos.count': {
		riskLevel: 'read',
		description:
			'Count matching photos records using the same filters as the list operation.',
	},
	'photos.create': {
		riskLevel: 'destructive',
		description:
			'Create an Album Photo using the directory’s users_portfolio resource.',
	},
	'photos.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an Album Photo using the directory’s users_portfolio resource.',
	},
	'photos.get': {
		riskLevel: 'read',
		description:
			'Retrieve an Album Photo using the directory’s users_portfolio resource.',
	},
	'photos.list': {
		riskLevel: 'read',
		description:
			'List Album Photos using the directory’s users_portfolio resource.',
	},
	'photos.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the users_portfolio resource.',
	},
	'photos.update': {
		riskLevel: 'destructive',
		description:
			'Update an Album Photo using the directory’s users_portfolio resource.',
	},
	'postTypes.count': {
		riskLevel: 'read',
		description:
			'Count matching postTypes records using the same filters as the list operation.',
	},
	'postTypes.create': {
		riskLevel: 'destructive',
		description:
			'Create a Post Type using the directory’s data_categories resource.',
	},
	'postTypes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Post Type using the directory’s data_categories resource.',
	},
	'postTypes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Post Type using the directory’s data_categories resource.',
	},
	'postTypes.list': {
		riskLevel: 'read',
		description:
			'List Post Types using the directory’s data_categories resource.',
	},
	'postTypes.listCustomFields': {
		riskLevel: 'read',
		description:
			'Returns the custom fields configured for a specific post type form.',
	},
	'postTypes.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the data_categories resource.',
	},
	'postTypes.update': {
		riskLevel: 'destructive',
		description:
			'Update a Post Type using the directory’s data_categories resource.',
	},
	'posts.count': {
		riskLevel: 'read',
		description:
			'Count matching posts records using the same filters as the list operation.',
	},
	'posts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new post. The user_id , data_id (post type ID), and data_type are required. The data_type value can be obtained from the Post Types endpoint ( data_categories/get ).',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Post using the directory’s data_posts resource.',
	},
	'posts.get': {
		riskLevel: 'read',
		description: 'Retrieve a Post using the directory’s data_posts resource.',
	},
	'posts.list': {
		riskLevel: 'read',
		description: 'List Posts using the directory’s data_posts resource.',
	},
	'posts.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the data_posts resource.',
	},
	'posts.search': {
		riskLevel: 'read',
		description:
			'Performs a full-text post search with category and location filtering. Results vary by post type configuration -- passing data_id to scope the search to a specific post type is strongly recommended. Some post types may require additional parameters depending on their configuration.',
	},
	'posts.update': {
		riskLevel: 'destructive',
		description: 'Update a Post using the directory’s data_posts resource.',
	},
	'reviews.count': {
		riskLevel: 'read',
		description:
			'Count matching reviews records using the same filters as the list operation.',
	},
	'reviews.create': {
		riskLevel: 'destructive',
		description:
			'Create a Review using the directory’s users_reviews resource.',
	},
	'reviews.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Review using the directory’s users_reviews resource.',
	},
	'reviews.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Review using the directory’s users_reviews resource.',
	},
	'reviews.list': {
		riskLevel: 'read',
		description: 'List Reviews using the directory’s users_reviews resource.',
	},
	'reviews.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the users_reviews resource.',
	},
	'reviews.search': {
		riskLevel: 'read',
		description: 'Search Reviews using the directory’s users_reviews resource.',
	},
	'reviews.update': {
		riskLevel: 'destructive',
		description:
			'Update a Review using the directory’s users_reviews resource.',
	},
	'site.get': {
		riskLevel: 'read',
		description:
			"Returns the current website's curated configuration as a single object. Takes no parameters beyond authentication.",
	},
	'unsubscribes.count': {
		riskLevel: 'read',
		description:
			'Count matching unsubscribes records using the same filters as the list operation.',
	},
	'unsubscribes.create': {
		riskLevel: 'destructive',
		description:
			'Adds an email address to the unsubscribe list. The date , code , and website_id fields are set automatically.',
	},
	'unsubscribes.delete': {
		riskLevel: 'destructive',
		description:
			'Removes an email from the unsubscribe list, re-enabling emails to that address.',
	},
	'unsubscribes.get': {
		riskLevel: 'read',
		description:
			'Retrieve an Unsubscribe Record using the directory’s unsubscribe_list resource.',
	},
	'unsubscribes.list': {
		riskLevel: 'read',
		description:
			'List Unsubscribe Records using the directory’s unsubscribe_list resource.',
	},
	'unsubscribes.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the unsubscribe_list resource.',
	},
	'unsubscribes.update': {
		riskLevel: 'destructive',
		description:
			'Update an Unsubscribe Record using the directory’s unsubscribe_list resource.',
	},
	'userClicks.count': {
		riskLevel: 'read',
		description:
			'Count matching userClicks records using the same filters as the list operation.',
	},
	'userClicks.create': {
		riskLevel: 'write',
		description:
			'Create a Click Record using the directory’s users_clicks resource.',
	},
	'userClicks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Click Record using the directory’s users_clicks resource.',
	},
	'userClicks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Click Record using the directory’s users_clicks resource.',
	},
	'userClicks.list': {
		riskLevel: 'read',
		description:
			'List Users Clicked Links using the directory’s users_clicks resource.',
	},
	'userClicks.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the users_clicks resource.',
	},
	'userClicks.update': {
		riskLevel: 'write',
		description:
			'Update a Click Record using the directory’s users_clicks resource.',
	},
	'users.count': {
		riskLevel: 'read',
		description:
			'Count matching users records using the same filters as the list operation.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new user. The email , password , and subscription_id fields are required.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description:
			"Permanently deletes a user and all associated data. The user_id is required. Set delete_images to 1 to also remove the user's uploaded image files.",
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Returns a single user by their user_id .',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of users. Supports filtering and sorting via query parameters. Add include_labels=1 to also return the labels of Dropdown, Checkbox and Radio fields on every row (see Select-Field Labels below).',
	},
	'users.listFields': {
		riskLevel: 'read',
		description:
			'List writable fields and their metadata for the user resource.',
	},
	'users.listSubscriptions': {
		riskLevel: 'read',
		description:
			'Returns the billing subscriptions for a specific member, current and ended, each with its invoices.',
	},
	'users.listTransactions': {
		riskLevel: 'read',
		description:
			'Returns every billing invoice for a specific member, each with the subscription it belongs to.',
	},
	'users.search': {
		riskLevel: 'read',
		description:
			'Performs a full member directory search with keyword, category, and location filtering. This endpoint mirrors the front-end member search functionality.',
	},
	'users.sendTemplate': {
		riskLevel: 'destructive',
		description:
			'Renders an existing email template and sends it to one or more members of the site, on demand. The email goes out at the moment the call is made rather than waiting on an automated site event, which makes this the endpoint to use for approval notices, requests for more information, and any other member-facing email an integration needs to trigger itself.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing user. The user_id is required in the request body. Only include the fields you want to change.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof brilliantdirectoriesEndpointsNested
>;
