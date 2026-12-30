import { z } from 'zod';
import { action, file, operation, segment } from './operation';
import {
	bbox,
	cql,
	id,
	oneArea,
	oneAreaMessage,
	queryables,
	record,
	stacCollection,
	stacItem,
	stacLink,
	stacWhere,
	uuid,
} from './shared';

const stac = { host: 'stac', public: true } as const;
// A counted search of the whole archive can take over 10 seconds.
const odata = { host: 'odata', public: true, timeout: 60_000 } as const;
const nextPage = z.object({
	links: z.array(
		z.looseObject({
			rel: z.string(),
			body: z.looseObject({ token: z.string().optional() }).optional(),
		}),
	),
});
const found = z.looseObject({
	features: z.array(stacItem),
	numberReturned: z.number().nullish(),
	numberMatched: z.number().nullish(),
	links: z.array(stacLink).nullish(),
	nextToken: z
		.string()
		.optional()
		.describe('Pass as token to read the next page. Missing on the last one.'),
});

export const catalog = {
	listCollections: operation(
		'read',
		'List satellite data collections, such as Sentinel-1, Sentinel-2 and Copernicus land products. No account needed.',
		z.strictObject({
			limit: z.number().int().min(1).max(1000).optional(),
			offset: z.number().int().min(0).optional(),
			q: z.string().min(1).optional().describe('Free-text search.'),
		}),
		z.looseObject({
			collections: z.array(stacCollection),
			numberMatched: z.number().nullish(),
			numberReturned: z.number().nullish(),
			links: z.array(stacLink).nullish(),
		}),
		(query) => ({ ...stac, path: '/collections', query }),
	),
	getCollection: operation(
		'read',
		'Get one collection with its extent, bands and assets. No account needed.',
		z.strictObject({ collectionId: id }),
		stacCollection,
		(args) => ({ ...stac, path: `/collections/${segment(args.collectionId)}` }),
	),
	listQueryables: operation(
		'read',
		'List the properties a search can filter on, for one collection or for all. No account needed.',
		z.strictObject({ collectionId: id.optional() }),
		queryables,
		(args) => ({
			...stac,
			path: args.collectionId
				? `/collections/${segment(args.collectionId)}/queryables`
				: '/queryables',
		}),
	),
	search: operation(
		'read',
		'Find satellite images by place, time, cloud cover and other properties. No account needed. File links are left out unless includeAssets is true, because one image can list over 100.',
		z
			.strictObject({
				...stacWhere,
				datetime: stacWhere.datetime.optional(),
				collections: z
					.array(id)
					.min(1)
					.describe('Collection IDs, for example ["sentinel-2-l2a"].'),
				limit: z.number().int().min(1).max(1000).optional(),
				sortby: z
					.array(
						z.strictObject({
							field: id,
							direction: z.enum(['asc', 'desc']),
						}),
					)
					.optional()
					.describe('For example [{"field":"datetime","direction":"desc"}].'),
				includeAssets: z.boolean().optional(),
				token: z
					.string()
					.optional()
					.describe('nextToken from the previous page.'),
			})
			.refine(oneArea, oneAreaMessage),
		found,
		({ includeAssets, filter, fields, ...body }) => ({
			...stac,
			path: '/search',
			method: 'POST',
			body: {
				...body,
				...cql(filter),
				...(fields
					? { fields }
					: includeAssets
						? {}
						: { fields: { exclude: ['assets', 'links'] } }),
			},
		}),
		(result) => {
			const parsed = nextPage.safeParse(result);
			const nextToken = parsed.success
				? parsed.data.links.find((link) => link.rel === 'next')?.body?.token
				: undefined;
			return nextToken ? { ...(result as object), nextToken } : result;
		},
	),
	getItem: operation(
		'read',
		'Get one image from a collection with links to every file it contains. No account needed.',
		z.strictObject({ collectionId: id, itemId: id }),
		stacItem,
		(args) => ({
			...stac,
			path: `/collections/${segment(args.collectionId)}/items/${segment(args.itemId)}`,
		}),
	),
};

const when = z
	.union([z.iso.date(), z.iso.datetime({ offset: true })])
	.describe('A date (2026-06-01) or an RFC 3339 time.');
const checksum = z.looseObject({
	Algorithm: z.string().nullish(),
	Value: z.string().nullish(),
});
const attribute = z.looseObject({
	Name: z.string(),
	// Text, a number, a date or true or false, by ValueType.
	Value: z.union([z.string(), z.number(), z.boolean()]).nullish(),
	ValueType: z.string().nullish(),
});
const asset = z.looseObject({
	Id: z.string(),
	Type: z.string().nullish(),
	DownloadLink: z.string().nullish(),
});
export const product = z.looseObject({
	Id: z.string().nullish(),
	Name: z.string().nullish(),
	ContentLength: z.number().nullish(),
	PublicationDate: z.string().nullish(),
	Online: z.boolean().nullish(),
	S3Path: z.string().nullish(),
	Checksum: z.array(checksum).nullish(),
	ContentDate: z
		.looseObject({ Start: z.string().nullish(), End: z.string().nullish() })
		.nullish(),
	GeoFootprint: record.nullish(),
	Attributes: z.array(attribute).nullish(),
	Assets: z.array(asset).nullish(),
});
const deletedProduct = z.looseObject({
	Id: z.string(),
	Name: z.string(),
	DeletionDate: z.string().nullish(),
	DeletionCause: z.string().nullish(),
});

const quote = (value: string) => `'${value.replaceAll("'", "''")}'`;
const instant = (value: string) => new Date(value).toISOString();
const types = {
	String: 'StringAttribute',
	Double: 'DoubleAttribute',
	Integer: 'IntegerAttribute',
	DateTimeOffset: 'DateTimeOffsetAttribute',
	Boolean: 'BooleanAttribute',
} as const;
const attributeFilter = z.strictObject({
	name: id,
	op: z.enum(['eq', 'ne', 'lt', 'le', 'gt', 'ge']).default('eq'),
	value: z.union([z.string(), z.number(), z.boolean()]),
	type: z
		.enum(['String', 'Double', 'Integer', 'DateTimeOffset', 'Boolean'])
		.optional()
		.describe(
			"The attribute's ValueType from products.listAttributes. Defaults to String for text, Double for numbers and Boolean for true or false.",
		),
});

function attributeClause({
	name,
	op,
	value,
	type = typeof value === 'number'
		? 'Double'
		: typeof value === 'boolean'
			? 'Boolean'
			: 'String',
}: z.output<typeof attributeFilter>) {
	const kind = `OData.CSC.${types[type]}`;
	const literal =
		type === 'String'
			? quote(String(value))
			: type === 'DateTimeOffset'
				? instant(String(value))
				: type === 'Boolean'
					? String(value === true || value === 'true')
					: String(Number(value));
	return `Attributes/${kind}/any(att:att/Name eq ${quote(name)} and att/${kind}/Value ${op} ${literal})`;
}

const productWhere = {
	collection: id
		.optional()
		.describe('For example SENTINEL-1, SENTINEL-2, SENTINEL-3 or SENTINEL-5P.'),
	productType: id.optional().describe('For example S2MSI2A or IW_GRDH_1S.'),
	nameContains: id.optional(),
	sensedFrom: when.optional(),
	sensedTo: when.optional(),
	point: z
		.strictObject({
			latitude: z.number().min(-90).max(90),
			longitude: z.number().min(-180).max(180),
		})
		.optional()
		.describe('Products that cover this point.'),
	bbox: bbox.optional().describe('Products that overlap this box.'),
	wkt: z
		.string()
		.regex(/^[A-Z]+ ?\([-0-9.,() eE]+\)$/, 'Use WKT such as POLYGON((...)).')
		.optional()
		.describe('Products that overlap this WKT geometry in EPSG:4326.'),
	maxCloudCover: z.number().min(0).max(100).optional(),
	attributes: z.array(attributeFilter).optional(),
	filter: z
		.string()
		.min(1)
		.optional()
		.describe('A raw OData $filter, combined with the other fields.'),
};
const productPage = {
	orderBy: z
		.string()
		.min(1)
		.optional()
		.describe('For example ContentDate/Start desc.'),
	limit: z.number().int().min(1).max(1000).default(20),
	skip: z.number().int().min(0).max(10_000).optional(),
	count: z
		.boolean()
		.optional()
		.describe('Also count every match. Slower on broad searches.'),
	includeAttributes: z.boolean().optional(),
};
const onePlace = (args: { point?: object; bbox?: number[]; wkt?: string }) =>
	[args.point, args.bbox, args.wkt].filter(Boolean).length <= 1;
const onePlaceMessage = 'Use one of point, bbox or wkt.';
type Where = z.output<z.ZodObject<typeof productWhere>>;

function where(args: Where, extra: (string | false | undefined)[] = []) {
	const [west, south, east, north] = args.bbox ?? [];
	const wkt =
		args.wkt ??
		(args.point
			? `POINT(${args.point.longitude} ${args.point.latitude})`
			: args.bbox
				? `POLYGON((${west} ${south},${east} ${south},${east} ${north},${west} ${north},${west} ${south}))`
				: undefined);
	const clauses = [
		args.collection && `Collection/Name eq ${quote(args.collection)}`,
		args.productType &&
			attributeClause({
				name: 'productType',
				op: 'eq',
				value: args.productType,
				type: 'String',
			}),
		args.nameContains && `contains(Name,${quote(args.nameContains)})`,
		args.sensedFrom && `ContentDate/Start ge ${instant(args.sensedFrom)}`,
		args.sensedTo && `ContentDate/Start le ${instant(args.sensedTo)}`,
		wkt && `OData.CSC.Intersects(area=geography'SRID=4326;${wkt}')`,
		args.maxCloudCover !== undefined &&
			attributeClause({
				name: 'cloudCover',
				op: 'le',
				value: args.maxCloudCover,
				type: 'Double',
			}),
		...(args.attributes ?? []).map(attributeClause),
		...extra,
		args.filter && `(${args.filter})`,
	].filter(Boolean);
	return clauses.length ? clauses.join(' and ') : undefined;
}

const odataList = z.object({
	// Each operation's output schema checks the entries.
	value: z.array(z.unknown()),
	'@odata.count': z.number().optional(),
	'@odata.nextLink': z.string().optional(),
});
/** OData names its page `value` and links to the next one. Callers page with `skip`. */
function listed(result: unknown) {
	const parsed = odataList.safeParse(result);
	if (!parsed.success) return result;
	const next = parsed.data['@odata.nextLink'];
	const skip = next ? new URL(next).searchParams.get('$skip') : null;
	return {
		products: parsed.data.value,
		total: parsed.data['@odata.count'],
		nextSkip: skip ? Number(skip) : undefined,
	};
}
const pageOutput = {
	total: z.number().optional().describe('Every match, when count is true.'),
	nextSkip: z
		.number()
		.optional()
		.describe('Pass as skip to read the next page. Missing on the last one.'),
};
function pageQuery(args: z.output<z.ZodObject<typeof productPage>>) {
	return {
		$orderby: args.orderBy,
		$top: args.limit,
		$skip: args.skip,
		$count: args.count ? 'True' : undefined,
	};
}

const node = z.looseObject({
	Id: z.string().nullish(),
	Name: z.string(),
	ContentLength: z.number().nullish(),
	ChildrenNumber: z.number().nullish(),
});

export const products = {
	search: operation(
		'read',
		'Search the full product archive by collection, type, name, date, place and cloud cover. No account needed. sensedFrom and sensedTo match the start of sensing.',
		z
			.strictObject({
				...productWhere,
				online: z.boolean().optional(),
				...productPage,
				includeAssets: z
					.boolean()
					.optional()
					.describe('Add preview images for products.getQuicklook.'),
			})
			.refine(onePlace, onePlaceMessage),
		z.object({ products: z.array(product), ...pageOutput }),
		(args) => ({
			...odata,
			path: '/Products',
			query: {
				$filter: where(args, [
					args.online !== undefined && `Online eq ${args.online}`,
				]),
				...pageQuery(args),
				$expand: [
					...(args.includeAttributes ? ['Attributes'] : []),
					...(args.includeAssets ? ['Assets'] : []),
				],
			},
		}),
		listed,
	),
	get: operation(
		'read',
		'Get one product with its attributes and preview images. No account needed.',
		z.strictObject({ productId: uuid }),
		product,
		({ productId }) => ({
			...odata,
			path: `/Products(${productId})`,
			query: { $expand: ['Attributes', 'Assets'] },
		}),
	),
	findByNames: operation(
		'read',
		'Look up several products by exact name in one call. Names without a match are left out. No account needed.',
		z.strictObject({ names: z.array(id).min(1).max(1000) }),
		z.object({ products: z.array(product), ...pageOutput }),
		({ names }) => ({
			...odata,
			path: '/Products/OData.CSC.FilterList',
			method: 'POST',
			body: { FilterProducts: names.map((Name) => ({ Name })) },
		}),
		listed,
	),
	listAttributes: operation(
		'read',
		'List the attributes a collection can be filtered on, with their types. No account needed.',
		z.strictObject({
			collection: z
				.string()
				.regex(/^[A-Za-z0-9_-]+$/)
				.describe('For example SENTINEL-2.'),
		}),
		z.object({
			attributes: z.array(
				z.looseObject({ Name: z.string(), ValueType: z.string() }),
			),
		}),
		({ collection }) => ({ ...odata, path: `/Attributes(${collection})` }),
		(attributes) => ({ attributes }),
	),
	listFiles: operation(
		'read',
		'List the files and folders inside a product. Pass path to open a folder. No account needed.',
		z.strictObject({
			productId: uuid,
			path: z
				.array(id)
				.optional()
				.describe('Folder names from the product root, outermost first.'),
		}),
		z.object({ files: z.array(node) }),
		({ productId, path = [] }) => ({
			host: 'files',
			public: true,
			path: `/Products(${productId})/${path.map((name) => `Nodes(${segment(name)})/`).join('')}Nodes`,
		}),
		(result) => {
			// The output schema checks the entries.
			const parsed = z.object({ result: z.unknown() }).safeParse(result);
			return { files: parsed.success ? parsed.data.result : undefined };
		},
	),
	getQuicklook: file(
		'read',
		"Get a product's preview image. The asset ID comes from Assets in products.get. No account needed.",
		z.strictObject({ assetId: uuid }),
		({ assetId }) => ({
			...odata,
			path: `/Assets(${assetId})/$value`,
			binary: {},
		}),
		'quicklook',
	),
	listDeleted: operation(
		'read',
		'List products removed from the archive, with the date and cause. No account needed.',
		z
			.strictObject({
				...productWhere,
				deletedFrom: when.optional(),
				deletedTo: when.optional(),
				cause: z
					.enum([
						'Duplicated product',
						'Missing checksum',
						'Corrupted product',
						'Obsolete product or Other',
					])
					.optional(),
				...productPage,
			})
			.refine(onePlace, onePlaceMessage),
		z.object({ products: z.array(deletedProduct), ...pageOutput }),
		(args) => ({
			...odata,
			path: '/DeletedProducts',
			query: {
				$filter: where(args, [
					args.deletedFrom && `DeletionDate ge ${instant(args.deletedFrom)}`,
					args.deletedTo && `DeletionDate le ${instant(args.deletedTo)}`,
					args.cause && `DeletionCause eq ${quote(args.cause)}`,
				]),
				...pageQuery(args),
				$expand: args.includeAttributes ? ['Attributes'] : [],
			},
		}),
		listed,
	),
};

const trace = z.looseObject({
	id: z.string(),
	event: z.string(),
	timestamp: z.string().nullish(),
	origin: z.string().nullish(),
	obsolescence: z.string().nullish(),
	hash_algorithm: z.string().nullish(),
	product: z.looseObject({
		name: z.string(),
		hash: z.string().nullish(),
		size: z.number().nullish(),
	}),
});
const traceList = z.object({ traces: z.array(trace) });
// `unknown` because traceList checks the reply right after.
const asTraces = (traces: unknown) => ({ traces });
const tracing = { host: 'traces', public: true } as const;
const productName = id.describe(
	'The product name. History is kept for the archived file, so .zip is added to names that end in .SAFE or .SEN3.',
);
const archived = (name: string) =>
	segment(/\.(SAFE|SEN3)$/.test(name) ? `${name}.zip` : name);

export const traces = {
	getByProduct: operation(
		'read',
		"Get a product's recorded history, from creation to archive. No account needed.",
		z.strictObject({ productName }),
		traceList,
		(args) => ({
			...tracing,
			path: `/traces/name/${archived(args.productName)}`,
		}),
		asTraces,
	),
	getByHash: operation(
		'read',
		'Find the history of a file by its BLAKE3 hash. No account needed.',
		z.strictObject({ hash: id }),
		traceList,
		(args) => ({ ...tracing, path: `/traces/hash/${segment(args.hash)}` }),
		asTraces,
	),
	getById: operation(
		'read',
		'Get one trace by ID. No account needed.',
		z.strictObject({ traceId: id }),
		trace,
		(args) => ({ ...tracing, path: `/traces/${segment(args.traceId)}` }),
	),
	validate: operation(
		'read',
		'Check that a file you have matches the published product, by its BLAKE3 hash. No account needed.',
		z.strictObject({ productName, fileHash: id }),
		z.looseObject({ success: z.boolean(), message: z.string().nullish() }),
		(args) => ({
			...tracing,
			path: `/traces/${archived(args.productName)}/validate`,
			query: { filehash: args.fileHash },
		}),
	),
	listObsolete: operation(
		'read',
		'List traces of products that were replaced or withdrawn. No account needed.',
		z.strictObject({
			namePrefix: id.optional(),
			start: when.optional(),
			end: when.optional(),
			after: id.optional().describe('next from the previous page.'),
		}),
		z.looseObject({
			traces: z.array(trace),
			total: z.number().nullish(),
			next: z.string().nullish(),
		}),
		(args) => ({
			...tracing,
			path: '/traces/obsolete',
			query: {
				name_prefix: args.namePrefix,
				start: args.start && instant(args.start),
				end: args.end && instant(args.end),
				after: args.after,
			},
		}),
	),
};

const events = z
	.array(z.enum(['created', 'modified', 'deleted']))
	.min(1)
	.refine(
		(list) => !list.includes('deleted') || list.length === 1,
		'deleted cannot be combined with other events.',
	);
const subscription = z.looseObject({
	Id: z.string(),
	Status: z.string().nullish(),
	SubscriptionType: z.string().nullish(),
	SubscriptionEvent: z.array(z.string()).nullish(),
	FilterParam: z.string().nullish(),
	NotificationEndpoint: z.string().nullish(),
	SubmissionDate: z.string().nullish(),
	LastNotificationDate: z.string().nullish(),
});
const notification = z.looseObject({
	SubscriptionEvent: z.string().nullish(),
	ProductId: z.string().nullish(),
	ProductName: z.string().nullish(),
	NotificationDate: z.string().nullish(),
	AckId: z.string().nullish(),
	value: record.nullish(),
});
const push = {
	endpoint: z
		.url({ protocol: /^https$/ })
		.optional()
		.describe('Send notifications here instead of holding them in a queue.'),
	endpointUsername: z.string().optional(),
	endpointPassword: z.string().optional(),
};
const subscriptionId = { subscriptionId: uuid };
const own = { host: 'odata' } as const;

export const subscriptions = {
	list: operation(
		'read',
		'List your alerts for new, changed or deleted products.',
		z.strictObject({}),
		z.object({ subscriptions: z.array(subscription) }),
		() => ({ ...own, path: '/Subscriptions/Info' }),
		(result) => ({ subscriptions: result }),
	),
	get: operation(
		'read',
		'Get one alert with its filter and status.',
		z.strictObject(subscriptionId),
		subscription,
		(args) => ({ ...own, path: `/Subscriptions(${args.subscriptionId})` }),
	),
	create: operation(
		'write',
		'Create an alert for products that match a filter. Without an endpoint, notifications wait in a queue for subscriptions.readNotifications. An account can run 2 at once and hold 10.',
		z
			.strictObject({
				...productWhere,
				events: events.default(['created']),
				...push,
			})
			.refine(onePlace, onePlaceMessage),
		subscription,
		(args) => ({
			...own,
			path: '/Subscriptions',
			method: 'POST',
			body: {
				FilterParam: where(args) ?? '',
				StageOrder: true,
				Priority: 1,
				Status: 'running',
				SubscriptionEvent: args.events,
				SubscriptionType: args.endpoint ? 'push' : 'pull',
				NotificationEndpoint: args.endpoint,
				NotificationEpUsername: args.endpointUsername,
				NotificationEpPassword: args.endpointPassword,
			},
		}),
	),
	update: operation(
		'write',
		'Pause or resume an alert, or change where a push alert is sent.',
		z.strictObject({
			...subscriptionId,
			status: z.enum(['running', 'paused']).optional(),
			...push,
		}),
		subscription,
		(args) => ({
			...own,
			path: `/Subscriptions(${args.subscriptionId})`,
			method: 'PATCH',
			body: {
				Status: args.status,
				NotificationEndpoint: args.endpoint,
				NotificationEpUsername: args.endpointUsername,
				NotificationEpPassword: args.endpointPassword,
			},
		}),
	),
	readNotifications: operation(
		'read',
		'Read waiting notifications from a queue alert. They stay in the queue until you acknowledge them.',
		z.strictObject({
			...subscriptionId,
			limit: z.number().int().min(1).max(20).default(20),
		}),
		z.object({ notifications: z.array(notification) }),
		(args) => ({
			...own,
			path: `/Subscriptions(${args.subscriptionId})/Read`,
			query: { $top: args.limit },
		}),
		(result) => ({ notifications: result }),
	),
	acknowledge: operation(
		'destructive',
		'Remove notifications from a queue alert after handling them. This also removes every older notification in the queue.',
		z.strictObject({
			...subscriptionId,
			ackId: id.describe('AckId from subscriptions.readNotifications.'),
		}),
		z.looseObject({
			AckMessagesNum: z.number().nullish(),
			CurrentQueueLength: z.number().nullish(),
		}),
		(args) => ({
			...own,
			path: `/Subscriptions(${args.subscriptionId})/Ack`,
			method: 'POST',
			query: { $ackid: args.ackId },
		}),
	),
	cancel: action(
		'destructive',
		'Delete an alert and its waiting notifications.',
		z.strictObject(subscriptionId),
		(args) => ({
			...own,
			path: `/Subscriptions(${args.subscriptionId})`,
			method: 'DELETE',
		}),
	),
};
