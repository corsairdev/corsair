import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type { Listed } from '../fields';
import { COLUMNS, FIELDS } from '../fields';

/** The server counts its records from 1. A number is taken as text too, so an id from a reply works as it is. */
const whole = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d{0,14}$/),
]);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** The id of another record. Dolibarr takes 0 for none, so only a real one passes. */
const ref = z.number().int().min(1);
/** Custom fields by name. A person sets up which there are, so their names are open. */
const custom = z
	.record(
		z.string().regex(/^\w{1,64}$/),
		z.union([z.string(), z.number(), z.boolean(), z.null()]),
	)
	.refine(
		(fields) => Object.keys(fields).length > 0,
		'Name at least one field',
	);
// Gets the value of a condition before its kind is known.
const VALUES: Record<string, (value: unknown) => boolean> = {
	id: (value) => z.number().int().min(0).safeParse(value).success,
	number: (value) => typeof value === 'number',
	text: (value) => typeof value === 'string' && value !== '',
	flag: (value) => typeof value === 'boolean',
	day: (value) => z.iso.date().safeParse(value).success,
	time: (value) =>
		z.iso.date().safeParse(value).success ||
		(z.iso.datetime({ local: true }).safeParse(value).success &&
			!String(value).endsWith('Z')),
};
const NAMES: Record<string, string> = {
	id: 'a whole number',
	number: 'a number',
	text: 'a text',
	flag: 'true or false',
	day: 'a day such as 2027-01-15',
	time: 'a day or a time such as 2027-01-15T10:00:00, without a time zone',
};
/** Only fields that lists can be filtered by pass, each with a value of its type. */
const filters = (kind: Listed) =>
	z
		.array(
			z
				.strictObject({
					field: names(kind),
					op: z.enum([
						'eq',
						'ne',
						'lt',
						'lte',
						'gt',
						'gte',
						'contains',
						'in',
						'isEmpty',
						'isNotEmpty',
					]),
					value: z
						.union([
							z.string(),
							z.number(),
							z.boolean(),
							z
								.array(z.union([z.string(), z.number()]))
								.min(1)
								.max(100),
						])
						.optional(),
				})
				.superRefine(({ field, op, value }, ctx) => {
					const say = (message: string) =>
						ctx.addIssue({ code: 'custom', message, path: ['value'] });
					const type = FIELDS[kind][field] ?? 'text';
					const plain = type === 'stamp' ? 'time' : type;
					const fits = VALUES[plain];
					if (!fits) return say('This field cannot be filtered');
					if (op === 'isEmpty' || op === 'isNotEmpty') {
						if (value !== undefined) say(`${op} takes no value`);
						return;
					}
					if (op === 'contains') {
						if (plain !== 'text') return say('contains works on texts only');
						if (!fits(value)) say('contains needs a text');
						return;
					}
					if (op === 'in') {
						if (!['id', 'number', 'text'].includes(plain))
							return say('in works on numbers and texts only');
						if (!Array.isArray(value) || !value.every(fits))
							say(`in needs a list, and each value has to be ${NAMES[plain]}`);
						return;
					}
					if (plain === 'flag' && op !== 'eq' && op !== 'ne')
						return say('Use eq or ne here');
					if (!fits(value)) say(`This field needs ${NAMES[plain]}`);
				}),
		)
		.min(1)
		.max(20);
const names = (kind: Listed) =>
	z.enum(Object.keys(COLUMNS[kind]) as [string, ...string[]]);

const userReply = z.looseObject({
	id: id.nullish(),
	login: text.nullish(),
	lastname: text.nullish(),
	firstname: text.nullish(),
	email: text.nullish(),
	job: text.nullish(),
	office_phone: text.nullish(),
	user_mobile: text.nullish(),
	gender: text.nullish(),
	admin: flag.nullish(),
	employee: flag.nullish(),
	status: flag.nullish(),
	fk_user: id.nullish(),
	socid: id.nullish(),
	datec: text.nullish(),
});
const groupReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	note: text.nullish(),
});
const companyReply = z.looseObject({
	name: text.nullish(),
	address: text.nullish(),
	zip: text.nullish(),
	town: text.nullish(),
	country_id: id.nullish(),
	country_code: text.nullish(),
	phone: text.nullish(),
	email: text.nullish(),
	url: text.nullish(),
	idprof1: text.nullish(),
	idprof2: text.nullish(),
	idprof3: text.nullish(),
	idprof4: text.nullish(),
	tva_intra: text.nullish(),
	tva_assuj: flag.nullish(),
	currency_code: text.nullish(),
});
const dictionaryReply = z.looseObject({
	id: id.nullish(),
	code: text.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	source: text.nullish(),
	country_id: id.nullish(),
	rate: count.nullish(),
	days: count.nullish(),
	active: flag.nullish(),
});
const customFieldReply = z.looseObject({
	name: text.nullish(),
	label: text.nullish(),
	type: text.nullish(),
	size: text.nullish(),
	required: flag.nullish(),
	elementtype: text.nullish(),
	values: map.nullish(),
});
const thirdpartyReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	name_alias: text.nullish(),
	ref_ext: text.nullish(),
	status: flag.nullish(),
	client: count.nullish(),
	fournisseur: flag.nullish(),
	code_client: text.nullish(),
	code_fournisseur: text.nullish(),
	address: text.nullish(),
	zip: text.nullish(),
	town: text.nullish(),
	country_id: id.nullish(),
	country_code: text.nullish(),
	phone: text.nullish(),
	phone_mobile: text.nullish(),
	fax: text.nullish(),
	email: text.nullish(),
	url: text.nullish(),
	idprof1: text.nullish(),
	idprof2: text.nullish(),
	idprof3: text.nullish(),
	idprof4: text.nullish(),
	tva_intra: text.nullish(),
	typent_id: id.nullish(),
	effectif_id: id.nullish(),
	forme_juridique_code: text.nullish(),
	stcomm_id: id.nullish(),
	status_prospect_label: text.nullish(),
	parent: id.nullish(),
	default_lang: text.nullish(),
	cond_reglement_id: id.nullish(),
	mode_reglement_id: id.nullish(),
	cond_reglement_supplier_id: id.nullish(),
	mode_reglement_supplier_id: id.nullish(),
	outstanding_limit: count.nullish(),
	order_min_amount: count.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_creation: text.nullish(),
	date_modification: text.nullish(),
	array_options: map.nullish(),
});
const changeReply = z.looseObject({
	changed: flag.nullish(),
	ref: text.nullish(),
	status: count.nullish(),
});
const outstandingReply = z.looseObject({
	amount: count.nullish(),
	open: z
		.array(z.looseObject({ id: id.nullish(), ref: text.nullish() }))
		.nullish(),
});
const contactReply = z.looseObject({
	id: id.nullish(),
	lastname: text.nullish(),
	firstname: text.nullish(),
	civility_code: text.nullish(),
	socid: id.nullish(),
	socname: text.nullish(),
	poste: text.nullish(),
	address: text.nullish(),
	zip: text.nullish(),
	town: text.nullish(),
	country_id: id.nullish(),
	country_code: text.nullish(),
	email: text.nullish(),
	phone_pro: text.nullish(),
	phone_perso: text.nullish(),
	phone_mobile: text.nullish(),
	fax: text.nullish(),
	birthday: text.nullish(),
	status: flag.nullish(),
	priv: flag.nullish(),
	ref_ext: text.nullish(),
	default_lang: text.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_creation: text.nullish(),
	date_modification: text.nullish(),
	array_options: map.nullish(),
});
const productReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	label: text.nullish(),
	type: count.nullish(),
	status: flag.nullish(),
	status_buy: flag.nullish(),
	description: text.nullish(),
	price: count.nullish(),
	price_ttc: count.nullish(),
	price_min: count.nullish(),
	price_base_type: text.nullish(),
	tva_tx: count.nullish(),
	cost_price: count.nullish(),
	pmp: count.nullish(),
	stock_reel: count.nullish(),
	seuil_stock_alerte: count.nullish(),
	desiredstock: count.nullish(),
	fk_default_warehouse: id.nullish(),
	barcode: text.nullish(),
	ref_ext: text.nullish(),
	url: text.nullish(),
	customcode: text.nullish(),
	country_id: id.nullish(),
	weight: count.nullish(),
	weight_units: count.nullish(),
	duration_value: count.nullish(),
	duration_unit: text.nullish(),
	finished: count.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_creation: text.nullish(),
	date_modification: text.nullish(),
	array_options: map.nullish(),
});
const stockReply = z.looseObject({
	stock_reel: count.nullish(),
	stock_theorique: count.nullish(),
	warehouses: z
		.array(
			z.looseObject({ warehouse_id: id.nullish(), stock: count.nullish() }),
		)
		.nullish(),
});
const componentReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	label: text.nullish(),
	qty: count.nullish(),
	incdec: flag.nullish(),
});
const purchasePriceReply = z.looseObject({
	id: id.nullish(),
	supplier_id: id.nullish(),
	supplier_name: text.nullish(),
	ref_fourn: text.nullish(),
	qty: count.nullish(),
	price: count.nullish(),
	unit_price: count.nullish(),
	remise_percent: count.nullish(),
	tva_tx: count.nullish(),
	delivery_time_days: count.nullish(),
	currency: text.nullish(),
});
const warehouseReply = z.looseObject({
	id: id.nullish(),
	label: text.nullish(),
	lieu: text.nullish(),
	description: text.nullish(),
	address: text.nullish(),
	zip: text.nullish(),
	town: text.nullish(),
	country_id: id.nullish(),
	country_code: text.nullish(),
	phone: text.nullish(),
	fax: text.nullish(),
	status: count.nullish(),
	fk_parent: id.nullish(),
	fk_project: id.nullish(),
	array_options: map.nullish(),
});
const stockMovementReply = z.looseObject({
	id: id.nullish(),
	product_id: id.nullish(),
	warehouse_id: id.nullish(),
	qty: count.nullish(),
	type: count.nullish(),
	price: count.nullish(),
	label: text.nullish(),
	inventorycode: text.nullish(),
	batch: text.nullish(),
	datem: text.nullish(),
	fk_user_author: id.nullish(),
	origin_type: text.nullish(),
	origin_id: id.nullish(),
});
const proposalLineReply = z.looseObject({
	id: id.nullish(),
	fk_product: id.nullish(),
	product_ref: text.nullish(),
	product_label: text.nullish(),
	label: text.nullish(),
	desc: text.nullish(),
	qty: count.nullish(),
	subprice: count.nullish(),
	tva_tx: count.nullish(),
	remise_percent: count.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	product_type: count.nullish(),
	date_start: text.nullish(),
	date_end: text.nullish(),
	fk_unit: id.nullish(),
	pa_ht: count.nullish(),
	rang: count.nullish(),
	array_options: map.nullish(),
});
const proposalReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	ref_ext: text.nullish(),
	socid: id.nullish(),
	ref_client: text.nullish(),
	fk_project: id.nullish(),
	status: count.nullish(),
	date: text.nullish(),
	fin_validite: text.nullish(),
	delivery_date: text.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	multicurrency_code: text.nullish(),
	multicurrency_total_ht: count.nullish(),
	multicurrency_total_tva: count.nullish(),
	multicurrency_total_ttc: count.nullish(),
	cond_reglement_id: id.nullish(),
	mode_reglement_id: id.nullish(),
	demand_reason_id: id.nullish(),
	availability_id: id.nullish(),
	shipping_method_id: id.nullish(),
	deposit_percent: count.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_creation: text.nullish(),
	date_validation: text.nullish(),
	user_author_id: id.nullish(),
	array_options: map.nullish(),
	lines: z.array(proposalLineReply).nullish(),
});
const orderLineReply = z.looseObject({
	id: id.nullish(),
	fk_product: id.nullish(),
	product_ref: text.nullish(),
	product_label: text.nullish(),
	label: text.nullish(),
	desc: text.nullish(),
	qty: count.nullish(),
	subprice: count.nullish(),
	tva_tx: count.nullish(),
	remise_percent: count.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	product_type: count.nullish(),
	date_start: text.nullish(),
	date_end: text.nullish(),
	fk_unit: id.nullish(),
	pa_ht: count.nullish(),
	rang: count.nullish(),
	array_options: map.nullish(),
});
const orderReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	ref_ext: text.nullish(),
	socid: id.nullish(),
	ref_client: text.nullish(),
	fk_project: id.nullish(),
	status: count.nullish(),
	billed: flag.nullish(),
	date: text.nullish(),
	delivery_date: text.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	multicurrency_code: text.nullish(),
	multicurrency_total_ht: count.nullish(),
	multicurrency_total_tva: count.nullish(),
	multicurrency_total_ttc: count.nullish(),
	cond_reglement_id: id.nullish(),
	mode_reglement_id: id.nullish(),
	demand_reason_id: id.nullish(),
	availability_id: id.nullish(),
	shipping_method_id: id.nullish(),
	warehouse_id: id.nullish(),
	fk_account: id.nullish(),
	deposit_percent: count.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_creation: text.nullish(),
	date_modification: text.nullish(),
	user_author_id: id.nullish(),
	array_options: map.nullish(),
	lines: z.array(orderLineReply).nullish(),
});
const invoiceLineReply = z.looseObject({
	id: id.nullish(),
	fk_product: id.nullish(),
	product_ref: text.nullish(),
	product_label: text.nullish(),
	label: text.nullish(),
	desc: text.nullish(),
	qty: count.nullish(),
	subprice: count.nullish(),
	tva_tx: count.nullish(),
	remise_percent: count.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	product_type: count.nullish(),
	date_start: text.nullish(),
	date_end: text.nullish(),
	fk_unit: id.nullish(),
	pa_ht: count.nullish(),
	rang: count.nullish(),
	array_options: map.nullish(),
});
const invoiceReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	ref_ext: text.nullish(),
	socid: id.nullish(),
	ref_client: text.nullish(),
	type: count.nullish(),
	fk_project: id.nullish(),
	status: count.nullish(),
	paye: flag.nullish(),
	date: text.nullish(),
	date_lim_reglement: text.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	multicurrency_code: text.nullish(),
	multicurrency_total_ht: count.nullish(),
	multicurrency_total_tva: count.nullish(),
	multicurrency_total_ttc: count.nullish(),
	totalpaid: count.nullish(),
	remaintopay: count.nullish(),
	cond_reglement_id: id.nullish(),
	mode_reglement_id: id.nullish(),
	fk_account: id.nullish(),
	close_code: text.nullish(),
	close_note: text.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_creation: text.nullish(),
	date_modification: text.nullish(),
	fk_user_author: id.nullish(),
	array_options: map.nullish(),
	lines: z.array(invoiceLineReply).nullish(),
});
const paymentReply = z.looseObject({
	ref: text.nullish(),
	amount: count.nullish(),
	type: text.nullish(),
	date: text.nullish(),
	num: text.nullish(),
	fk_bank_line: id.nullish(),
});
const supplierInvoiceLineReply = z.looseObject({
	id: id.nullish(),
	fk_product: id.nullish(),
	product_ref: text.nullish(),
	product_label: text.nullish(),
	label: text.nullish(),
	desc: text.nullish(),
	qty: count.nullish(),
	subprice: count.nullish(),
	tva_tx: count.nullish(),
	remise_percent: count.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	product_type: count.nullish(),
	date_start: text.nullish(),
	date_end: text.nullish(),
	fk_unit: id.nullish(),
	pa_ht: count.nullish(),
	rang: count.nullish(),
	array_options: map.nullish(),
});
const supplierInvoiceReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	ref_ext: text.nullish(),
	socid: id.nullish(),
	ref_supplier: text.nullish(),
	label: text.nullish(),
	type: count.nullish(),
	fk_project: id.nullish(),
	status: count.nullish(),
	paye: flag.nullish(),
	date: text.nullish(),
	date_echeance: text.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	multicurrency_code: text.nullish(),
	multicurrency_total_ht: count.nullish(),
	multicurrency_total_tva: count.nullish(),
	multicurrency_total_ttc: count.nullish(),
	cond_reglement_id: id.nullish(),
	mode_reglement_id: id.nullish(),
	close_code: text.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_creation: text.nullish(),
	date_modification: text.nullish(),
	array_options: map.nullish(),
	lines: z.array(supplierInvoiceLineReply).nullish(),
});
const supplierOrderLineReply = z.looseObject({
	id: id.nullish(),
	fk_product: id.nullish(),
	product_ref: text.nullish(),
	product_label: text.nullish(),
	label: text.nullish(),
	desc: text.nullish(),
	qty: count.nullish(),
	subprice: count.nullish(),
	tva_tx: count.nullish(),
	remise_percent: count.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	product_type: count.nullish(),
	date_start: text.nullish(),
	date_end: text.nullish(),
	fk_unit: id.nullish(),
	pa_ht: count.nullish(),
	rang: count.nullish(),
	array_options: map.nullish(),
});
const supplierOrderReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	socid: id.nullish(),
	ref_supplier: text.nullish(),
	fk_project: id.nullish(),
	status: count.nullish(),
	billed: flag.nullish(),
	date_commande: text.nullish(),
	delivery_date: text.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	multicurrency_code: text.nullish(),
	multicurrency_total_ht: count.nullish(),
	multicurrency_total_tva: count.nullish(),
	multicurrency_total_ttc: count.nullish(),
	cond_reglement_id: id.nullish(),
	mode_reglement_id: id.nullish(),
	fk_account: id.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_creation: text.nullish(),
	user_author_id: id.nullish(),
	array_options: map.nullish(),
	lines: z.array(supplierOrderLineReply).nullish(),
});
const shipmentLineReply = z.looseObject({
	id: id.nullish(),
	fk_product: id.nullish(),
	product_ref: text.nullish(),
	product_label: text.nullish(),
	origin_line_id: id.nullish(),
	qty: count.nullish(),
	qty_asked: count.nullish(),
	entrepot_id: id.nullish(),
	rang: count.nullish(),
});
const shipmentReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	ref_ext: text.nullish(),
	socid: id.nullish(),
	ref_customer: text.nullish(),
	fk_project: id.nullish(),
	origin_type: text.nullish(),
	origin_id: id.nullish(),
	status: count.nullish(),
	billed: flag.nullish(),
	date_shipping: text.nullish(),
	date_delivery: text.nullish(),
	shipping_method_id: id.nullish(),
	tracking_number: text.nullish(),
	trueWeight: count.nullish(),
	weight_units: count.nullish(),
	trueHeight: count.nullish(),
	trueWidth: count.nullish(),
	trueDepth: count.nullish(),
	size_units: count.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_creation: text.nullish(),
	array_options: map.nullish(),
	lines: z.array(shipmentLineReply).nullish(),
});
const contractLineReply = z.looseObject({
	id: id.nullish(),
	fk_product: id.nullish(),
	product_ref: text.nullish(),
	product_label: text.nullish(),
	desc: text.nullish(),
	qty: count.nullish(),
	subprice: count.nullish(),
	tva_tx: count.nullish(),
	remise_percent: count.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	status: count.nullish(),
	date_start: text.nullish(),
	date_start_real: text.nullish(),
	date_end: text.nullish(),
	date_end_real: text.nullish(),
	fk_unit: id.nullish(),
	pa_ht: count.nullish(),
	rang: count.nullish(),
	array_options: map.nullish(),
});
const contractReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	ref_ext: text.nullish(),
	socid: id.nullish(),
	ref_customer: text.nullish(),
	ref_supplier: text.nullish(),
	fk_project: id.nullish(),
	status: count.nullish(),
	date_contrat: text.nullish(),
	commercial_signature_id: id.nullish(),
	commercial_suivi_id: id.nullish(),
	nbofserviceswait: count.nullish(),
	nbofservicesopened: count.nullish(),
	nbofservicesexpired: count.nullish(),
	nbofservicesclosed: count.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	array_options: map.nullish(),
	lines: z.array(contractLineReply).nullish(),
});
const interventionLineReply = z.looseObject({
	id: id.nullish(),
	desc: text.nullish(),
	date: text.nullish(),
	duration: count.nullish(),
	rang: count.nullish(),
});
const interventionReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	ref_ext: text.nullish(),
	socid: id.nullish(),
	ref_client: text.nullish(),
	description: text.nullish(),
	fk_project: id.nullish(),
	status: count.nullish(),
	dateo: text.nullish(),
	datee: text.nullish(),
	duration: count.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	datec: text.nullish(),
	user_author_id: id.nullish(),
	array_options: map.nullish(),
	lines: z.array(interventionLineReply).nullish(),
});
const projectReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	socid: id.nullish(),
	fk_project: id.nullish(),
	status: count.nullish(),
	public: flag.nullish(),
	date_start: text.nullish(),
	date_end: text.nullish(),
	opp_status: count.nullish(),
	opp_percent: count.nullish(),
	opp_amount: count.nullish(),
	budget_amount: count.nullish(),
	usage_opportunity: flag.nullish(),
	usage_task: flag.nullish(),
	usage_bill_time: flag.nullish(),
	location: text.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_c: text.nullish(),
	date_m: text.nullish(),
	array_options: map.nullish(),
});
const timeEntryReply = z.looseObject({
	id: id.nullish(),
	time: text.nullish(),
	server_time: text.nullish(),
	duration: count.nullish(),
	user_id: id.nullish(),
	note: text.nullish(),
	task_id: id.nullish(),
	task_ref: text.nullish(),
	task_label: text.nullish(),
	project_id: id.nullish(),
	project_ref: text.nullish(),
	project_label: text.nullish(),
	socid: id.nullish(),
	thirdparty_name: text.nullish(),
});
const taskReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	fk_project: id.nullish(),
	fk_task_parent: id.nullish(),
	status: count.nullish(),
	date_start: text.nullish(),
	date_end: text.nullish(),
	planned_workload: count.nullish(),
	duration_effective: count.nullish(),
	progress: count.nullish(),
	priority: count.nullish(),
	budget_amount: count.nullish(),
	billable: flag.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_c: text.nullish(),
	array_options: map.nullish(),
});
const recordContactReply = z.looseObject({
	contact_id: id.nullish(),
	source: text.nullish(),
	role: text.nullish(),
	role_label: text.nullish(),
	lastname: text.nullish(),
	firstname: text.nullish(),
	email: text.nullish(),
	socid: id.nullish(),
});
const ticketMessageReply = z.looseObject({
	id: id.nullish(),
	fk_user_action: id.nullish(),
	datec: text.nullish(),
	subject: text.nullish(),
	message: text.nullish(),
	private: flag.nullish(),
});
const ticketReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	track_id: id.nullish(),
	subject: text.nullish(),
	message: text.nullish(),
	fk_soc: id.nullish(),
	fk_project: id.nullish(),
	fk_contract: id.nullish(),
	fk_user_create: id.nullish(),
	fk_user_assign: id.nullish(),
	status: count.nullish(),
	progress: count.nullish(),
	type_code: text.nullish(),
	type_label: text.nullish(),
	category_code: text.nullish(),
	category_label: text.nullish(),
	severity_code: text.nullish(),
	severity_label: text.nullish(),
	origin_email: text.nullish(),
	datec: text.nullish(),
	date_read: text.nullish(),
	date_close: text.nullish(),
	array_options: map.nullish(),
	messages: z.array(ticketMessageReply).nullish(),
});
const eventReply = z.looseObject({
	id: id.nullish(),
	type_code: text.nullish(),
	code: text.nullish(),
	label: text.nullish(),
	datep: text.nullish(),
	datef: text.nullish(),
	fulldayevent: flag.nullish(),
	percentage: count.nullish(),
	location: text.nullish(),
	note_private: text.nullish(),
	socid: id.nullish(),
	fk_project: id.nullish(),
	userownerid: count.nullish(),
	userassigned: z.array(count).nullish(),
	priority: count.nullish(),
	transparency: flag.nullish(),
	elementtype: text.nullish(),
	elementid: count.nullish(),
	authorid: count.nullish(),
	datec: text.nullish(),
	datem: text.nullish(),
	array_options: map.nullish(),
});
const bankAccountReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	label: text.nullish(),
	type: count.nullish(),
	status: count.nullish(),
	currency_code: text.nullish(),
	bank: text.nullish(),
	country_code: text.nullish(),
	balance: count.nullish(),
	min_allowed: count.nullish(),
	min_desired: count.nullish(),
	rappro: flag.nullish(),
	comment: text.nullish(),
});
const bankLineReply = z.looseObject({
	id: id.nullish(),
	fk_account: id.nullish(),
	dateo: text.nullish(),
	datev: text.nullish(),
	amount: count.nullish(),
	label: text.nullish(),
	fk_type: id.nullish(),
	num_releve: text.nullish(),
	rappro: flag.nullish(),
	datec: text.nullish(),
});
const movedReply = z.looseObject({
	line_from: count.nullish(),
	line_to: count.nullish(),
});
const expenseLineReply = z.looseObject({
	id: id.nullish(),
	fk_c_type_fees: id.nullish(),
	type_fees_code: text.nullish(),
	comments: text.nullish(),
	date: text.nullish(),
	qty: count.nullish(),
	value_unit: count.nullish(),
	vatrate: count.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	fk_project: id.nullish(),
});
const expenseReportReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	status: count.nullish(),
	fk_user_author: id.nullish(),
	fk_user_validator: id.nullish(),
	date_debut: text.nullish(),
	date_fin: text.nullish(),
	total_ht: count.nullish(),
	total_tva: count.nullish(),
	total_ttc: count.nullish(),
	multicurrency_code: text.nullish(),
	multicurrency_total_ht: count.nullish(),
	multicurrency_total_tva: count.nullish(),
	multicurrency_total_ttc: count.nullish(),
	paid: flag.nullish(),
	detail_refuse: text.nullish(),
	detail_cancel: text.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	date_create: text.nullish(),
	lines: z.array(expenseLineReply).nullish(),
});
const leaveReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	fk_user: id.nullish(),
	fk_type: id.nullish(),
	status: count.nullish(),
	date_debut: text.nullish(),
	date_fin: text.nullish(),
	halfday: count.nullish(),
	description: text.nullish(),
	fk_validator: id.nullish(),
	detail_refuse: text.nullish(),
	date_create: text.nullish(),
	array_options: map.nullish(),
});
const memberReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	ref_ext: text.nullish(),
	lastname: text.nullish(),
	firstname: text.nullish(),
	company: text.nullish(),
	civility_code: text.nullish(),
	gender: text.nullish(),
	morphy: text.nullish(),
	typeid: id.nullish(),
	type: text.nullish(),
	status: count.nullish(),
	login: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	phone_perso: text.nullish(),
	phone_mobile: text.nullish(),
	address: text.nullish(),
	zip: text.nullish(),
	town: text.nullish(),
	country_id: id.nullish(),
	birth: text.nullish(),
	socid: id.nullish(),
	public: flag.nullish(),
	url: text.nullish(),
	default_lang: text.nullish(),
	datefin: text.nullish(),
	note_public: text.nullish(),
	note_private: text.nullish(),
	datec: text.nullish(),
	array_options: map.nullish(),
});
const subscriptionReply = z.looseObject({
	id: id.nullish(),
	fk_adherent: id.nullish(),
	dateh: text.nullish(),
	datef: text.nullish(),
	amount: count.nullish(),
	note: text.nullish(),
	datec: text.nullish(),
});
const memberTypeReply = z.looseObject({
	id: id.nullish(),
	label: text.nullish(),
	morphy: text.nullish(),
	status: flag.nullish(),
	subscription: flag.nullish(),
	amount: count.nullish(),
	vote: flag.nullish(),
	duration_value: count.nullish(),
	duration_unit: text.nullish(),
	note_public: text.nullish(),
});
const categoryReply = z.looseObject({
	id: id.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	color: text.nullish(),
	fk_parent: id.nullish(),
	position: count.nullish(),
	ref_ext: text.nullish(),
	array_options: map.nullish(),
});
const documentReply = z.looseObject({
	name: text.nullish(),
	size: count.nullish(),
	date: text.nullish(),
	content_type: text.nullish(),
});
const articleReply = z.looseObject({
	id: id.nullish(),
	ref: text.nullish(),
	question: text.nullish(),
	answer: text.nullish(),
	lang: text.nullish(),
	status: count.nullish(),
	url: text.nullish(),
	fk_c_ticket_category: id.nullish(),
	date_creation: text.nullish(),
	array_options: map.nullish(),
});

export const dolibarrEndpointInputSchemas = {
	'users.me': z.strictObject({}),
	'users.list': z.strictObject({
		filter: filters('user')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment",
			),
		sort: names('user').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		category: ref
			.optional()
			.describe('Only records in this category, by id from categories.list'),
	}),
	'users.get': z.strictObject({ id: whole.describe('Id from users.list') }),
	'groups.list': z.strictObject({
		filter: filters('group')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment",
			),
		sort: names('group').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'groups.get': z.strictObject({ id: whole.describe('Id from groups.list') }),
	'setup.getVersion': z.strictObject({}),
	'setup.getCompany': z.strictObject({}),
	'setup.listModules': z.strictObject({}),
	'setup.listDictionary': z
		.strictObject({
			dictionary: z
				.enum([
					'availability',
					'civilities',
					'contact_types',
					'countries',
					'currencies',
					'event_types',
					'expensereport_types',
					'holiday_types',
					'incoterms',
					'legal_form',
					'ordering_methods',
					'ordering_origins',
					'payment_terms',
					'payment_types',
					'regions',
					'shipping_methods',
					'staff',
					'states',
					'thirdparty_types',
					'ticket_categories',
					'ticket_severities',
					'ticket_types',
					'units',
					'vat',
				])
				.describe('Which list'),
			type: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only values of this type. For contact_types the record, such as commande or project; for event_types such as user or system',
				),
			country: ref
				.optional()
				.describe(
					'Only values of this country, by its id from the list countries. For regions, states, legal_form and vat. Left out, vat gives those of your own country',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Records on one page. Left out, 100'),
			page: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Page. The first one is 0'),
		})
		.refine(
			(value) =>
				value.country === undefined ||
				['regions', 'states', 'legal_form', 'vat'].includes(value.dictionary),
			'country works for regions, states, legal_form and vat only',
		)
		.refine(
			(value) =>
				value.type === undefined ||
				['contact_types', 'event_types'].includes(value.dictionary),
			'type works for contact_types and event_types only',
		),
	'setup.listCustomFields': z.strictObject({
		elementtype: z
			.string()
			.regex(/^[a-z_]{2,64}$/)
			.optional()
			.describe(
				'Only fields of this kind of record, by its name in Dolibarr, such as societe, product, commande or facture',
			),
	}),
	'thirdparties.list': z.strictObject({
		filter: filters('thirdparty')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. client: 0 no customer, 1 customer, 2 prospect, 3 both",
			),
		sort: names('thirdparty').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		category: ref
			.optional()
			.describe('Only records in this category, by id from categories.list'),
	}),
	'thirdparties.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		name_alias: z.string().optional().describe('Other name, such as a brand'),
		client: z
			.literal([0, 1, 2, 3])
			.optional()
			.describe(
				'0 no customer, 1 customer, 2 prospect, 3 customer and prospect',
			),
		fournisseur: z.boolean().optional().describe('true if it is a supplier'),
		address: z.string().optional().describe('Street and number'),
		zip: z.string().optional().describe('Postcode'),
		town: z.string().optional().describe('Town'),
		country_id: ref
			.optional()
			.describe('Id of the country, from setup.listDictionary with countries'),
		phone: z.string().optional().describe('Phone number. Spaces are removed'),
		phone_mobile: z.string().optional().describe('Mobile number'),
		fax: z.string().optional().describe('Fax number'),
		email: z.email().optional().describe('Email address'),
		url: z
			.url({ protocol: /^https?$/ })
			.max(255)
			.optional()
			.describe('Website'),
		idprof1: z
			.string()
			.optional()
			.describe('First professional id. What it is depends on the country'),
		idprof2: z.string().optional().describe('Second professional id'),
		tva_intra: z.string().optional().describe('VAT number'),
		typent_id: ref
			.optional()
			.describe(
				'Id of the kind of organisation, from setup.listDictionary with thirdparty_types',
			),
		effectif_id: ref
			.optional()
			.describe('Id of the size, from setup.listDictionary with staff'),
		forme_juridique_code: z
			.string()
			.optional()
			.describe(
				'Code of the legal form, from setup.listDictionary with legal_form',
			),
		stcomm_id: id
			.optional()
			.describe(
				'State of a prospect: -1 do not contact, 0 never contacted, 1 to be contacted, 2 contact in progress, 3 contacted',
			),
		parent: ref
			.optional()
			.describe('Id of the parent company, from thirdparties.list'),
		default_lang: z
			.string()
			.regex(/^[a-z]{2}_[A-Z]{2}$/)
			.optional()
			.describe('Language, such as en_US or de_DE'),
		cond_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment terms, from setup.listDictionary with payment_terms',
			),
		mode_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment method, from setup.listDictionary with payment_types',
			),
		cond_reglement_supplier_id: ref
			.optional()
			.describe(
				'Id of the payment terms when you buy from it, from setup.listDictionary with payment_terms',
			),
		mode_reglement_supplier_id: ref
			.optional()
			.describe(
				'Id of the payment method when you buy from it, from setup.listDictionary with payment_types',
			),
		outstanding_limit: z
			.number()
			.min(0)
			.optional()
			.describe('Most it may owe you, in the main currency of your Dolibarr'),
		order_min_amount: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Smallest order it may place, in the main currency of your Dolibarr',
			),
		note_public: z
			.string()
			.optional()
			.describe('Note that can stand on the document'),
		note_private: z.string().optional().describe('Note for colleagues only'),
		ref_ext: z.string().optional().describe('Reference in another system'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
	}),
	'thirdparties.get': z.strictObject({
		id: whole.describe('Id from thirdparties.list'),
	}),
	'thirdparties.update': z
		.strictObject({
			id: whole.describe('Id from thirdparties.list'),
			name: z.string().min(1).optional().describe('Name'),
			name_alias: z
				.string()
				.nullable()
				.optional()
				.describe('Other name, such as a brand. null empties it'),
			client: z
				.literal([0, 1, 2, 3])
				.optional()
				.describe(
					'0 no customer, 1 customer, 2 prospect, 3 customer and prospect',
				),
			fournisseur: z.boolean().optional().describe('true if it is a supplier'),
			address: z
				.string()
				.nullable()
				.optional()
				.describe('Street and number. null empties it'),
			zip: z
				.string()
				.nullable()
				.optional()
				.describe('Postcode. null empties it'),
			town: z.string().nullable().optional().describe('Town. null empties it'),
			country_id: ref
				.optional()
				.describe(
					'Id of the country, from setup.listDictionary with countries',
				),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number. Spaces are removed. null empties it'),
			phone_mobile: z
				.string()
				.nullable()
				.optional()
				.describe('Mobile number. null empties it'),
			fax: z
				.string()
				.nullable()
				.optional()
				.describe('Fax number. null empties it'),
			email: z
				.email()
				.nullable()
				.optional()
				.describe('Email address. null empties it'),
			url: z
				.url({ protocol: /^https?$/ })
				.max(255)
				.nullable()
				.optional()
				.describe('Website. null empties it'),
			idprof1: z
				.string()
				.nullable()
				.optional()
				.describe(
					'First professional id. What it is depends on the country. null empties it',
				),
			idprof2: z
				.string()
				.nullable()
				.optional()
				.describe('Second professional id. null empties it'),
			tva_intra: z
				.string()
				.nullable()
				.optional()
				.describe('VAT number. null empties it'),
			typent_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the kind of organisation, from setup.listDictionary with thirdparty_types. null empties it',
				),
			effectif_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the size, from setup.listDictionary with staff. null empties it',
				),
			forme_juridique_code: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Code of the legal form, from setup.listDictionary with legal_form. null empties it',
				),
			stcomm_id: id
				.optional()
				.describe(
					'State of a prospect: -1 do not contact, 0 never contacted, 1 to be contacted, 2 contact in progress, 3 contacted',
				),
			parent: ref
				.nullable()
				.optional()
				.describe(
					'Id of the parent company, from thirdparties.list. null empties it',
				),
			default_lang: z
				.string()
				.regex(/^[a-z]{2}_[A-Z]{2}$/)
				.nullable()
				.optional()
				.describe('Language, such as en_US or de_DE. null empties it'),
			cond_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment terms, from setup.listDictionary with payment_terms. null empties it',
				),
			mode_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment method, from setup.listDictionary with payment_types. null empties it',
				),
			cond_reglement_supplier_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment terms when you buy from it, from setup.listDictionary with payment_terms. null empties it',
				),
			mode_reglement_supplier_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment method when you buy from it, from setup.listDictionary with payment_types. null empties it',
				),
			outstanding_limit: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Most it may owe you, in the main currency of your Dolibarr. null empties it',
				),
			order_min_amount: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Smallest order it may place, in the main currency of your Dolibarr. null empties it',
				),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			ref_ext: z
				.string()
				.nullable()
				.optional()
				.describe('Reference in another system. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
			status: z.boolean().optional().describe('false closes it'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'thirdparties.delete': z.strictObject({
		id: whole.describe('Id from thirdparties.list'),
	}),
	'thirdparties.merge': z
		.strictObject({
			id: whole.describe(
				'Id of the third party that stays, from thirdparties.list',
			),
			idtodelete: whole.describe(
				'Id of the third party that goes, from thirdparties.list',
			),
		})
		.refine(
			(value) => value.id !== value.idtodelete,
			'Give two different third parties',
		),
	'thirdparties.listRepresentatives': z.strictObject({
		id: whole.describe('Id from thirdparties.list'),
	}),
	'thirdparties.addRepresentative': z.strictObject({
		id: whole.describe('Id from thirdparties.list'),
		representative_id: whole.describe('Id of the user, from users.list'),
	}),
	'thirdparties.removeRepresentative': z.strictObject({
		id: whole.describe('Id from thirdparties.list'),
		representative_id: whole.describe('Id of the user, from users.list'),
	}),
	'thirdparties.getOutstanding': z.strictObject({
		id: whole.describe('Id from thirdparties.list'),
		kind: z
			.enum(['proposals', 'orders', 'invoices'])
			.describe('What to add up'),
		mode: z
			.enum(['customer', 'supplier'])
			.optional()
			.describe(
				'customer for what it owes you, supplier for what you owe it. Left out, customer',
			),
	}),
	'contacts.list': z.strictObject({
		filter: filters('contact')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment",
			),
		sort: names('contact').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		category: ref
			.optional()
			.describe('Only records in this category, by id from categories.list'),
	}),
	'contacts.create': z.strictObject({
		lastname: z.string().min(1).describe('Last name'),
		firstname: z.string().optional().describe('First name'),
		socid: ref
			.optional()
			.describe(
				'Id of the third party, which is a customer or supplier, from thirdparties.list',
			),
		civility_code: z
			.string()
			.optional()
			.describe('Code of the title, from setup.listDictionary with civilities'),
		poste: z.string().optional().describe('Job title'),
		address: z.string().optional().describe('Street and number'),
		zip: z.string().optional().describe('Postcode'),
		town: z.string().optional().describe('Town'),
		country_id: ref
			.optional()
			.describe('Id of the country, from setup.listDictionary with countries'),
		email: z.email().optional().describe('Email address'),
		phone_pro: z.string().optional().describe('Phone number at work'),
		phone_perso: z.string().optional().describe('Phone number at home'),
		phone_mobile: z.string().optional().describe('Mobile number'),
		fax: z.string().optional().describe('Fax number'),
		birthday: z.iso.date().optional().describe('Birthday'),
		priv: z
			.boolean()
			.optional()
			.describe('true shows the contact only to the user who created it'),
		default_lang: z
			.string()
			.regex(/^[a-z]{2}_[A-Z]{2}$/)
			.optional()
			.describe('Language, such as en_US or de_DE'),
		note_public: z
			.string()
			.optional()
			.describe('Note that can stand on the document'),
		note_private: z.string().optional().describe('Note for colleagues only'),
		ref_ext: z.string().optional().describe('Reference in another system'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
	}),
	'contacts.get': z.strictObject({
		id: whole.describe('Id from contacts.list'),
	}),
	'contacts.update': z
		.strictObject({
			id: whole.describe('Id from contacts.list'),
			lastname: z.string().min(1).optional().describe('Last name'),
			firstname: z
				.string()
				.nullable()
				.optional()
				.describe('First name. null empties it'),
			socid: ref
				.optional()
				.describe(
					'Id of the third party, which is a customer or supplier, from thirdparties.list',
				),
			civility_code: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Code of the title, from setup.listDictionary with civilities. null empties it',
				),
			poste: z
				.string()
				.nullable()
				.optional()
				.describe('Job title. null empties it'),
			address: z
				.string()
				.nullable()
				.optional()
				.describe('Street and number. null empties it'),
			zip: z
				.string()
				.nullable()
				.optional()
				.describe('Postcode. null empties it'),
			town: z.string().nullable().optional().describe('Town. null empties it'),
			country_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the country, from setup.listDictionary with countries. null empties it',
				),
			phone_pro: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number at work. null empties it'),
			phone_perso: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number at home. null empties it'),
			phone_mobile: z
				.string()
				.nullable()
				.optional()
				.describe('Mobile number. null empties it'),
			fax: z
				.string()
				.nullable()
				.optional()
				.describe('Fax number. null empties it'),
			birthday: z.iso
				.date()
				.nullable()
				.optional()
				.describe('Birthday. null empties it'),
			priv: z
				.boolean()
				.optional()
				.describe('true shows the contact only to the user who created it'),
			default_lang: z
				.string()
				.regex(/^[a-z]{2}_[A-Z]{2}$/)
				.nullable()
				.optional()
				.describe('Language, such as en_US or de_DE. null empties it'),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			ref_ext: z
				.string()
				.nullable()
				.optional()
				.describe('Reference in another system. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'contacts.updateEmail': z.strictObject({
		id: whole.describe('Id from contacts.list'),
		email: z.email().nullable().describe('Email address. null empties it'),
	}),
	'contacts.delete': z.strictObject({
		id: whole.describe('Id from contacts.list'),
	}),
	'products.list': z.strictObject({
		filter: filters('product')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. type: 0 product, 1 service. status: for sale",
			),
		sort: names('product').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		category: ref
			.optional()
			.describe('Only records in this category, by id from categories.list'),
	}),
	'products.create': z
		.strictObject({
			ref: z.string().min(1).describe('Reference, which has to be unique'),
			label: z.string().min(1).describe('Name'),
			description: z.string().optional().describe('Description'),
			price: z
				.number()
				.min(0)
				.describe('Price without tax, in the main currency of your Dolibarr'),
			tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
			price_min: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Lowest price without tax it may be sold at, in the main currency of your Dolibarr',
				),
			status: z.boolean().optional().describe('true if it is for sale'),
			status_buy: z.boolean().optional().describe('true if you buy it'),
			cost_price: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Cost price without tax, in the main currency of your Dolibarr',
				),
			seuil_stock_alerte: z
				.number()
				.min(0)
				.optional()
				.describe('Stock at which Dolibarr warns'),
			desiredstock: z
				.number()
				.min(0)
				.optional()
				.describe('Stock you want to have'),
			fk_default_warehouse: ref
				.optional()
				.describe('Id of the usual warehouse, from warehouses.list'),
			barcode: z.string().optional().describe('Barcode'),
			customcode: z.string().optional().describe('Customs code'),
			country_id: ref
				.optional()
				.describe(
					'Id of the country of origin, from setup.listDictionary with countries',
				),
			weight: z.number().min(0).optional().describe('Weight, in weight_units'),
			weight_units: z
				.literal([3, 0, -3, -6, 98, 99])
				.optional()
				.describe(
					'Unit of the weight: 3 tonnes, 0 kilograms, -3 grams, -6 milligrams, 98 ounces, 99 pounds',
				),
			finished: z
				.literal([0, 1])
				.optional()
				.describe('0 raw material, 1 finished product'),
			duration_value: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'How long a service lasts, in duration_unit. Needs duration_unit',
				),
			duration_unit: z
				.enum(['h', 'i', 'd', 'w', 'm', 'y'])
				.optional()
				.describe(
					'Unit of duration_value: i minutes, h hours, d days, w weeks, m months, y years',
				),
			url: z
				.url({ protocol: /^https?$/ })
				.max(255)
				.optional()
				.describe('Website'),
			note_public: z
				.string()
				.optional()
				.describe('Note that can stand on the document'),
			note_private: z.string().optional().describe('Note for colleagues only'),
			ref_ext: z.string().optional().describe('Reference in another system'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
			type: z.literal([0, 1]).describe('0 product, 1 service'),
		})
		.refine(
			(value) =>
				(value.duration_value === undefined) ===
				(value.duration_unit === undefined),
			'Give duration_value and duration_unit together',
		),
	'products.get': z.strictObject({
		id: whole.describe('Id from products.list'),
	}),
	'products.update': z
		.strictObject({
			id: whole.describe('Id from products.list'),
			ref: z
				.string()
				.min(1)
				.optional()
				.describe('Reference, which has to be unique'),
			label: z.string().min(1).optional().describe('Name'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Description. null empties it'),
			price: z
				.number()
				.min(0)
				.optional()
				.describe('Price without tax, in the main currency of your Dolibarr'),
			tva_tx: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('VAT rate in percent'),
			price_min: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Lowest price without tax it may be sold at, in the main currency of your Dolibarr. null empties it',
				),
			status: z.boolean().optional().describe('true if it is for sale'),
			status_buy: z.boolean().optional().describe('true if you buy it'),
			cost_price: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Cost price without tax, in the main currency of your Dolibarr. null empties it',
				),
			seuil_stock_alerte: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Stock at which Dolibarr warns. null empties it'),
			desiredstock: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Stock you want to have. null empties it'),
			fk_default_warehouse: ref
				.nullable()
				.optional()
				.describe(
					'Id of the usual warehouse, from warehouses.list. null empties it',
				),
			barcode: z
				.string()
				.nullable()
				.optional()
				.describe('Barcode. null empties it'),
			customcode: z
				.string()
				.nullable()
				.optional()
				.describe('Customs code. null empties it'),
			country_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the country of origin, from setup.listDictionary with countries. null empties it',
				),
			weight: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Weight, in weight_units. null empties it'),
			weight_units: z
				.literal([3, 0, -3, -6, 98, 99])
				.optional()
				.describe(
					'Unit of the weight: 3 tonnes, 0 kilograms, -3 grams, -6 milligrams, 98 ounces, 99 pounds',
				),
			finished: z
				.literal([0, 1])
				.optional()
				.describe('0 raw material, 1 finished product'),
			duration_value: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'How long a service lasts, in duration_unit. Needs duration_unit',
				),
			duration_unit: z
				.enum(['h', 'i', 'd', 'w', 'm', 'y'])
				.optional()
				.describe(
					'Unit of duration_value: i minutes, h hours, d days, w weeks, m months, y years',
				),
			url: z
				.url({ protocol: /^https?$/ })
				.max(255)
				.nullable()
				.optional()
				.describe('Website. null empties it'),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			ref_ext: z
				.string()
				.nullable()
				.optional()
				.describe('Reference in another system. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
			type: z.literal([0, 1]).optional().describe('0 product, 1 service'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				(value.duration_value === undefined) ===
				(value.duration_unit === undefined),
			'Give duration_value and duration_unit together',
		),
	'products.delete': z.strictObject({
		id: whole.describe('Id from products.list'),
	}),
	'products.getStock': z.strictObject({
		id: whole.describe('Id from products.list'),
	}),
	'products.listComponents': z.strictObject({
		id: whole.describe('Id from products.list'),
	}),
	'products.addComponent': z.strictObject({
		id: whole.describe('Id from products.list'),
		subproduct_id: ref.describe(
			'Id of the product that is part of it, from products.list',
		),
		qty: z.number().min(0).describe('How many of it are in one'),
		incdec: z
			.boolean()
			.optional()
			.describe(
				'true if its stock moves with the stock of the whole. Left out, false',
			),
	}),
	'products.removeComponent': z.strictObject({
		id: whole.describe('Id from products.list'),
		subproduct_id: whole.describe(
			'Id of the product to take out, from products.listComponents',
		),
	}),
	'products.listPurchasePrices': z.strictObject({
		id: whole.describe('Id from products.list'),
	}),
	'products.setPurchasePrice': z.strictObject({
		id: whole.describe('Id from products.list'),
		supplier_id: ref.describe('Id of the supplier, from thirdparties.list'),
		qty: z.number().min(0).describe('Smallest quantity this price is for'),
		price: z
			.number()
			.min(0)
			.describe(
				'Price without tax for that whole quantity, not for one, in the main currency of your Dolibarr',
			),
		tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
		ref_fourn: z
			.string()
			.min(1)
			.optional()
			.describe("The supplier's reference for the product"),
		remise_percent: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe('Discount in percent'),
		delivery_time_days: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Days until it comes'),
	}),
	'products.deletePurchasePrice': z.strictObject({
		id: whole.describe('Id from products.list'),
		priceid: whole.describe(
			'Id of the price, from products.listPurchasePrices',
		),
	}),
	'warehouses.list': z.strictObject({
		filter: filters('warehouse')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 closed, 1 open, 2 open inside the company only",
			),
		sort: names('warehouse').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		category: ref
			.optional()
			.describe('Only records in this category, by id from categories.list'),
	}),
	'warehouses.create': z.strictObject({
		label: z.string().min(1).describe('Short name, which has to be unique'),
		lieu: z.string().optional().describe('Place, such as a hall'),
		description: z.string().optional().describe('Description'),
		address: z.string().optional().describe('Street and number'),
		zip: z.string().optional().describe('Postcode'),
		town: z.string().optional().describe('Town'),
		country_id: ref
			.optional()
			.describe('Id of the country, from setup.listDictionary with countries'),
		phone: z.string().optional().describe('Phone number. Spaces are removed'),
		fax: z.string().optional().describe('Fax number'),
		status: z
			.literal([0, 1, 2])
			.optional()
			.describe(
				'0 closed, 1 open for everything, 2 open for moves inside the company only. A new one is open unless you say so',
			),
		fk_parent: ref.optional().describe('Id of the warehouse it is part of'),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
	}),
	'warehouses.get': z.strictObject({
		id: whole.describe('Id from warehouses.list'),
	}),
	'warehouses.update': z
		.strictObject({
			id: whole.describe('Id from warehouses.list'),
			label: z
				.string()
				.min(1)
				.optional()
				.describe('Short name, which has to be unique'),
			lieu: z
				.string()
				.nullable()
				.optional()
				.describe('Place, such as a hall. null empties it'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Description. null empties it'),
			address: z
				.string()
				.nullable()
				.optional()
				.describe('Street and number. null empties it'),
			zip: z
				.string()
				.nullable()
				.optional()
				.describe('Postcode. null empties it'),
			town: z.string().nullable().optional().describe('Town. null empties it'),
			country_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the country, from setup.listDictionary with countries. null empties it',
				),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number. Spaces are removed. null empties it'),
			fax: z
				.string()
				.nullable()
				.optional()
				.describe('Fax number. null empties it'),
			status: z
				.literal([0, 1, 2])
				.optional()
				.describe(
					'0 closed, 1 open for everything, 2 open for moves inside the company only. A new one is open unless you say so',
				),
			fk_parent: ref
				.nullable()
				.optional()
				.describe('Id of the warehouse it is part of. null empties it'),
			fk_project: ref
				.nullable()
				.optional()
				.describe('Id of the project, from projects.list. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'warehouses.delete': z.strictObject({
		id: whole.describe('Id from warehouses.list'),
	}),
	'warehouses.listProducts': z.strictObject({
		id: whole.describe('Id from warehouses.list'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'stockMovements.list': z.strictObject({
		filter: filters('stockMovement')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. qty: negative for goods going out",
			),
		sort: names('stockMovement').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'stockMovements.create': z
		.strictObject({
			product_id: ref.describe('Id of the product, from products.list'),
			warehouse_id: ref.describe('Id of the warehouse, from warehouses.list'),
			qty: z
				.number()
				.describe('How many come in. A negative number takes them out'),
			price: z
				.number()
				.min(0)
				.optional()
				.describe(
					'What one costs you, for the average cost, in the main currency of your Dolibarr',
				),
			label: z.string().optional().describe('Reason'),
			inventorycode: z
				.string()
				.optional()
				.describe('Code that groups moves of one stocktaking or transfer'),
		})
		.refine((value) => value.qty !== 0, 'qty cannot be 0'),
	'stockMovements.get': z.strictObject({
		id: whole.describe('Id from stockMovements.list'),
	}),
	'proposals.list': z.strictObject({
		filter: filters('proposal')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 draft, 1 validated, 2 signed, 3 refused, 4 invoiced",
			),
		sort: names('proposal').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'proposals.create': z.strictObject({
		socid: ref.describe(
			'Id of the third party, which is a customer or supplier, from thirdparties.list',
		),
		date: z.iso.date().describe('Day on the proposal'),
		duree_validite: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.describe('Days it is valid'),
		ref_client: z.string().optional().describe("The customer's reference"),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
		cond_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment terms, from setup.listDictionary with payment_terms',
			),
		mode_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment method, from setup.listDictionary with payment_types',
			),
		demand_reason_id: ref
			.optional()
			.describe(
				'Id of how the customer came to you, from setup.listDictionary with ordering_origins',
			),
		availability_id: ref
			.optional()
			.describe(
				'Id of the delivery time, from setup.listDictionary with availability',
			),
		shipping_method_id: ref
			.optional()
			.describe(
				'Id of the shipping method, from setup.listDictionary with shipping_methods',
			),
		deposit_percent: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe('Deposit in percent'),
		note_public: z
			.string()
			.optional()
			.describe('Note that can stand on the document'),
		note_private: z.string().optional().describe('Note for colleagues only'),
		ref_ext: z.string().optional().describe('Reference in another system'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
		lines: z
			.array(
				z.strictObject({
					fk_product: ref
						.optional()
						.describe(
							'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
						),
					desc: z
						.string()
						.optional()
						.describe('Text of the line. HTML, or plain text'),
					qty: z.number().describe('Quantity'),
					subprice: z
						.number()
						.describe(
							'Price of one without tax, in the main currency of your Dolibarr',
						),
					tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
					remise_percent: z
						.number()
						.min(0)
						.max(100)
						.optional()
						.describe('Discount in percent'),
					product_type: z
						.literal([0, 1])
						.optional()
						.describe(
							'For a line without a product: 0 goods, 1 service. Left out, 0',
						),
					date_start: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('First day or time of a service'),
					date_end: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('Last day or time of a service'),
					fk_unit: ref
						.optional()
						.describe('Id of the unit, from setup.listDictionary with units'),
					pa_ht: z
						.number()
						.min(0)
						.optional()
						.describe(
							'What one costs you, for the margin, in the main currency of your Dolibarr',
						),
					array_options: custom
						.optional()
						.describe(
							'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
						),
				}),
			)
			.min(1)
			.max(200)
			.optional()
			.describe('Lines. More can be added later'),
	}),
	'proposals.get': z.strictObject({
		id: whole.describe('Id from proposals.list'),
	}),
	'proposals.update': z
		.strictObject({
			id: whole.describe('Id from proposals.list'),
			date: z.iso.date().optional().describe('Day on the proposal'),
			ref_client: z
				.string()
				.nullable()
				.optional()
				.describe("The customer's reference. null empties it"),
			fk_project: ref
				.nullable()
				.optional()
				.describe('Id of the project, from projects.list. null empties it'),
			cond_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment terms, from setup.listDictionary with payment_terms. null empties it',
				),
			mode_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment method, from setup.listDictionary with payment_types. null empties it',
				),
			demand_reason_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of how the customer came to you, from setup.listDictionary with ordering_origins. null empties it',
				),
			availability_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the delivery time, from setup.listDictionary with availability. null empties it',
				),
			shipping_method_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the shipping method, from setup.listDictionary with shipping_methods. null empties it',
				),
			deposit_percent: z
				.number()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe('Deposit in percent. null empties it'),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			ref_ext: z
				.string()
				.nullable()
				.optional()
				.describe('Reference in another system. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
			fin_validite: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When it stops being valid'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'proposals.delete': z.strictObject({
		id: whole.describe('Id from proposals.list'),
	}),
	'proposals.addLine': z
		.strictObject({
			id: whole.describe('Id from proposals.list'),
			fk_product: ref
				.optional()
				.describe(
					'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
				),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().describe('Quantity'),
			subprice: z
				.number()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr, in the main currency of your Dolibarr, in the main currency of your Dolibarr',
				),
			tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			product_type: z
				.literal([0, 1])
				.optional()
				.describe(
					'For a line without a product: 0 goods, 1 service. Left out, 0',
				),
			date_start: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('First day or time of a service'),
			date_end: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Last day or time of a service'),
			fk_unit: ref
				.optional()
				.describe('Id of the unit, from setup.listDictionary with units'),
			pa_ht: z
				.number()
				.min(0)
				.optional()
				.describe(
					'What one costs you, for the margin, in the main currency of your Dolibarr, in the main currency of your Dolibarr, in the main currency of your Dolibarr',
				),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			(line) => line.fk_product !== undefined || Boolean(line.desc),
			'Give fk_product or desc',
		),
	'proposals.updateLine': z
		.strictObject({
			id: whole.describe('Id from proposals.list'),
			lineid: whole.describe('Id of the line, from proposals.get'),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().optional().describe('Quantity'),
			subprice: z
				.number()
				.optional()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr',
				),
			tva_tx: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			date_start: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('First day or time of a service. null empties it'),
			date_end: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Last day or time of a service. null empties it'),
			fk_unit: ref
				.nullable()
				.optional()
				.describe(
					'Id of the unit, from setup.listDictionary with units. null empties it',
				),
			pa_ht: z
				.number()
				.min(0)
				.optional()
				.describe(
					'What one costs you, for the margin, in the main currency of your Dolibarr',
				),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			({ id: _0, lineid: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'proposals.deleteLine': z.strictObject({
		id: whole.describe('Id from proposals.list'),
		lineid: whole.describe('Id of the line, from proposals.get'),
	}),
	'proposals.validate': z.strictObject({
		id: whole.describe('Id from proposals.list'),
	}),
	'proposals.setToDraft': z.strictObject({
		id: whole.describe('Id from proposals.list'),
	}),
	'proposals.close': z.strictObject({
		id: whole.describe('Id from proposals.list'),
		outcome: z
			.enum(['signed', 'refused'])
			.describe('What the customer decided'),
		note_private: z.string().optional().describe('Added to the private note'),
		note_public: z.string().optional().describe('Added to the public note'),
	}),
	'proposals.setInvoiced': z.strictObject({
		id: whole.describe('Id from proposals.list'),
	}),
	'orders.list': z.strictObject({
		filter: filters('order')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: -1 cancelled, 0 draft, 1 validated, 2 being shipped, 3 delivered",
			),
		sort: names('order').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'orders.create': z.strictObject({
		socid: ref.describe(
			'Id of the third party, which is a customer or supplier, from thirdparties.list',
		),
		date: z.iso.date().describe('Day of the order'),
		ref_client: z.string().optional().describe("The customer's reference"),
		delivery_date: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When it should be delivered'),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
		cond_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment terms, from setup.listDictionary with payment_terms',
			),
		mode_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment method, from setup.listDictionary with payment_types',
			),
		demand_reason_id: ref
			.optional()
			.describe(
				'Id of how the customer came to you, from setup.listDictionary with ordering_origins',
			),
		availability_id: ref
			.optional()
			.describe(
				'Id of the delivery time, from setup.listDictionary with availability',
			),
		shipping_method_id: ref
			.optional()
			.describe(
				'Id of the shipping method, from setup.listDictionary with shipping_methods',
			),
		warehouse_id: ref
			.optional()
			.describe('Id of the warehouse it ships from, from warehouses.list'),
		fk_account: ref
			.optional()
			.describe(
				'Id of the bank account the customer pays to, from bankAccounts.list',
			),
		deposit_percent: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe('Deposit in percent'),
		note_public: z
			.string()
			.optional()
			.describe('Note that can stand on the document'),
		note_private: z.string().optional().describe('Note for colleagues only'),
		ref_ext: z.string().optional().describe('Reference in another system'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
		lines: z
			.array(
				z.strictObject({
					fk_product: ref
						.optional()
						.describe(
							'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
						),
					desc: z
						.string()
						.optional()
						.describe('Text of the line. HTML, or plain text'),
					qty: z.number().describe('Quantity'),
					subprice: z
						.number()
						.describe(
							'Price of one without tax, in the main currency of your Dolibarr',
						),
					tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
					remise_percent: z
						.number()
						.min(0)
						.max(100)
						.optional()
						.describe('Discount in percent'),
					product_type: z
						.literal([0, 1])
						.optional()
						.describe(
							'For a line without a product: 0 goods, 1 service. Left out, 0',
						),
					date_start: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('First day or time of a service'),
					date_end: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('Last day or time of a service'),
					fk_unit: ref
						.optional()
						.describe('Id of the unit, from setup.listDictionary with units'),
					pa_ht: z
						.number()
						.min(0)
						.optional()
						.describe(
							'What one costs you, for the margin, in the main currency of your Dolibarr',
						),
					array_options: custom
						.optional()
						.describe(
							'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
						),
				}),
			)
			.min(1)
			.max(200)
			.optional()
			.describe('Lines. More can be added later'),
	}),
	'orders.get': z.strictObject({ id: whole.describe('Id from orders.list') }),
	'orders.update': z
		.strictObject({
			id: whole.describe('Id from orders.list'),
			date: z.iso.date().optional().describe('Day of the order'),
			ref_client: z
				.string()
				.nullable()
				.optional()
				.describe("The customer's reference. null empties it"),
			delivery_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('When it should be delivered. null empties it'),
			fk_project: ref
				.optional()
				.describe('Id of the project, from projects.list'),
			cond_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment terms, from setup.listDictionary with payment_terms. null empties it',
				),
			mode_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment method, from setup.listDictionary with payment_types. null empties it',
				),
			demand_reason_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of how the customer came to you, from setup.listDictionary with ordering_origins. null empties it',
				),
			availability_id: ref
				.optional()
				.describe(
					'Id of the delivery time, from setup.listDictionary with availability',
				),
			shipping_method_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the shipping method, from setup.listDictionary with shipping_methods. null empties it',
				),
			warehouse_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the warehouse it ships from, from warehouses.list. null empties it',
				),
			fk_account: ref
				.nullable()
				.optional()
				.describe(
					'Id of the bank account the customer pays to, from bankAccounts.list. null empties it',
				),
			deposit_percent: z
				.number()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe('Deposit in percent. null empties it'),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			ref_ext: z
				.string()
				.nullable()
				.optional()
				.describe('Reference in another system. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'orders.delete': z.strictObject({
		id: whole.describe('Id from orders.list'),
	}),
	'orders.addLine': z
		.strictObject({
			id: whole.describe('Id from orders.list'),
			fk_product: ref
				.optional()
				.describe(
					'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
				),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().describe('Quantity'),
			subprice: z
				.number()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr, in the main currency of your Dolibarr, in the main currency of your Dolibarr',
				),
			tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			product_type: z
				.literal([0, 1])
				.optional()
				.describe(
					'For a line without a product: 0 goods, 1 service. Left out, 0',
				),
			date_start: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('First day or time of a service'),
			date_end: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Last day or time of a service'),
			fk_unit: ref
				.optional()
				.describe('Id of the unit, from setup.listDictionary with units'),
			pa_ht: z
				.number()
				.min(0)
				.optional()
				.describe(
					'What one costs you, for the margin, in the main currency of your Dolibarr, in the main currency of your Dolibarr, in the main currency of your Dolibarr',
				),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			(line) => line.fk_product !== undefined || Boolean(line.desc),
			'Give fk_product or desc',
		),
	'orders.updateLine': z
		.strictObject({
			id: whole.describe('Id from orders.list'),
			lineid: whole.describe('Id of the line, from orders.get'),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().optional().describe('Quantity'),
			subprice: z
				.number()
				.optional()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr',
				),
			tva_tx: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			date_start: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('First day or time of a service. null empties it'),
			date_end: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Last day or time of a service. null empties it'),
			fk_unit: ref
				.nullable()
				.optional()
				.describe(
					'Id of the unit, from setup.listDictionary with units. null empties it',
				),
			pa_ht: z
				.number()
				.min(0)
				.optional()
				.describe(
					'What one costs you, for the margin, in the main currency of your Dolibarr',
				),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			({ id: _0, lineid: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'orders.deleteLine': z.strictObject({
		id: whole.describe('Id from orders.list'),
		lineid: whole.describe('Id of the line, from orders.get'),
	}),
	'orders.createFromProposal': z.strictObject({
		proposalid: whole.describe('Id of the proposal, from proposals.list'),
	}),
	'orders.validate': z.strictObject({
		id: whole.describe('Id from orders.list'),
		idwarehouse: ref
			.nullable()
			.describe(
				'Id of the warehouse stock moves in at this step, from warehouses.list. null moves no stock: right when your Dolibarr moves none here, but when it should, the stock stays wrong and Dolibarr does not say so',
			),
	}),
	'orders.setToDraft': z.strictObject({
		id: whole.describe('Id from orders.list'),
		idwarehouse: ref
			.nullable()
			.describe(
				'Id of the warehouse stock moves in at this step, from warehouses.list. null moves no stock: right when your Dolibarr moves none here, but when it should, the stock stays wrong and Dolibarr does not say so',
			),
	}),
	'orders.close': z.strictObject({ id: whole.describe('Id from orders.list') }),
	'orders.reopen': z.strictObject({
		id: whole.describe('Id from orders.list'),
	}),
	'orders.setInvoiced': z.strictObject({
		id: whole.describe('Id from orders.list'),
	}),
	'invoices.list': z.strictObject({
		filter: filters('invoice')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 draft, 1 validated, 2 closed, 3 abandoned. paye: paid. type: 0 standard, 1 replacement, 2 credit note, 3 deposit, 5 progress invoice",
			),
		sort: names('invoice').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'invoices.create': z.strictObject({
		socid: ref.describe(
			'Id of the third party, which is a customer or supplier, from thirdparties.list',
		),
		date: z.iso.date().describe('Day of the invoice'),
		type: z
			.literal([0, 3])
			.optional()
			.describe('0 standard, 3 deposit. Left out, 0'),
		date_lim_reglement: z.iso
			.date()
			.optional()
			.describe(
				'Day it is due. Left out, Dolibarr works it out from the payment terms',
			),
		date_pointoftax: z.iso
			.date()
			.optional()
			.describe(
				'Day of the supply, for the tax. invoices.get does not show it',
			),
		ref_client: z.string().optional().describe("The customer's reference"),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
		cond_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment terms, from setup.listDictionary with payment_terms',
			),
		mode_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment method, from setup.listDictionary with payment_types',
			),
		fk_account: ref
			.optional()
			.describe(
				'Id of the bank account the customer pays to, from bankAccounts.list',
			),
		note_public: z
			.string()
			.optional()
			.describe('Note that can stand on the document'),
		note_private: z.string().optional().describe('Note for colleagues only'),
		ref_ext: z.string().optional().describe('Reference in another system'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
		lines: z
			.array(
				z.strictObject({
					fk_product: ref
						.optional()
						.describe(
							'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
						),
					desc: z
						.string()
						.optional()
						.describe('Text of the line. HTML, or plain text'),
					qty: z.number().describe('Quantity'),
					subprice: z
						.number()
						.describe(
							'Price of one without tax, in the main currency of your Dolibarr',
						),
					tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
					remise_percent: z
						.number()
						.min(0)
						.max(100)
						.optional()
						.describe('Discount in percent'),
					product_type: z
						.literal([0, 1])
						.optional()
						.describe(
							'For a line without a product: 0 goods, 1 service. Left out, 0',
						),
					date_start: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('First day or time of a service'),
					date_end: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('Last day or time of a service'),
					fk_unit: ref
						.optional()
						.describe('Id of the unit, from setup.listDictionary with units'),
					pa_ht: z
						.number()
						.min(0)
						.optional()
						.describe(
							'What one costs you, for the margin, in the main currency of your Dolibarr',
						),
					array_options: custom
						.optional()
						.describe(
							'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
						),
				}),
			)
			.min(1)
			.max(200)
			.optional()
			.describe('Lines. More can be added later'),
	}),
	'invoices.get': z.strictObject({
		id: whole.describe('Id from invoices.list'),
	}),
	'invoices.update': z
		.strictObject({
			id: whole.describe('Id from invoices.list'),
			date: z.iso.date().optional().describe('Day of the invoice'),
			date_lim_reglement: z.iso
				.date()
				.optional()
				.describe(
					'Day it is due. Left out, it stays, unless the payment terms change',
				),
			date_pointoftax: z.iso
				.date()
				.nullable()
				.optional()
				.describe(
					'Day of the supply, for the tax. invoices.get does not show it. null empties it',
				),
			ref_client: z.string().optional().describe("The customer's reference"),
			fk_project: ref
				.optional()
				.describe('Id of the project, from projects.list'),
			cond_reglement_id: ref
				.optional()
				.describe(
					'Id of the payment terms, from setup.listDictionary with payment_terms',
				),
			mode_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment method, from setup.listDictionary with payment_types. null empties it',
				),
			fk_account: ref
				.optional()
				.describe(
					'Id of the bank account the customer pays to, from bankAccounts.list',
				),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			ref_ext: z
				.string()
				.nullable()
				.optional()
				.describe('Reference in another system. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'invoices.delete': z.strictObject({
		id: whole.describe('Id from invoices.list'),
	}),
	'invoices.addLine': z
		.strictObject({
			id: whole.describe('Id from invoices.list'),
			fk_product: ref
				.optional()
				.describe(
					'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
				),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().describe('Quantity'),
			subprice: z
				.number()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr, in the main currency of your Dolibarr, in the main currency of your Dolibarr',
				),
			tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			product_type: z
				.literal([0, 1])
				.optional()
				.describe(
					'For a line without a product: 0 goods, 1 service. Left out, 0',
				),
			date_start: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('First day or time of a service'),
			date_end: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Last day or time of a service'),
			fk_unit: ref
				.optional()
				.describe('Id of the unit, from setup.listDictionary with units'),
			pa_ht: z
				.number()
				.min(0)
				.optional()
				.describe(
					'What one costs you, for the margin, in the main currency of your Dolibarr, in the main currency of your Dolibarr, in the main currency of your Dolibarr',
				),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			(line) => line.fk_product !== undefined || Boolean(line.desc),
			'Give fk_product or desc',
		),
	'invoices.updateLine': z
		.strictObject({
			id: whole.describe('Id from invoices.list'),
			lineid: whole.describe('Id of the line, from invoices.get'),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().optional().describe('Quantity'),
			subprice: z
				.number()
				.optional()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr',
				),
			tva_tx: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			date_start: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('First day or time of a service. null empties it'),
			date_end: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Last day or time of a service. null empties it'),
			fk_unit: ref
				.nullable()
				.optional()
				.describe(
					'Id of the unit, from setup.listDictionary with units. null empties it',
				),
			pa_ht: z
				.number()
				.min(0)
				.optional()
				.describe(
					'What one costs you, for the margin, in the main currency of your Dolibarr',
				),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			({ id: _0, lineid: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'invoices.deleteLine': z.strictObject({
		id: whole.describe('Id from invoices.list'),
		lineid: whole.describe('Id of the line, from invoices.get'),
	}),
	'invoices.createFromOrder': z.strictObject({
		orderid: whole.describe('Id of the order, from orders.list'),
	}),
	'invoices.validate': z.strictObject({
		id: whole.describe('Id from invoices.list'),
		idwarehouse: ref
			.nullable()
			.describe(
				'Id of the warehouse stock moves in at this step, from warehouses.list. null moves no stock: right when your Dolibarr moves none here, but when it should, the stock stays wrong and Dolibarr does not say so',
			),
	}),
	'invoices.setToDraft': z.strictObject({
		id: whole.describe('Id from invoices.list'),
		idwarehouse: ref
			.nullable()
			.describe(
				'Id of the warehouse stock moves in at this step, from warehouses.list. null moves no stock: right when your Dolibarr moves none here, but when it should, the stock stays wrong and Dolibarr does not say so',
			),
	}),
	'invoices.markPaid': z.strictObject({
		id: whole.describe('Id from invoices.list'),
		close_code: z
			.enum(['discount_vat', 'badcustomer', 'abandon'])
			.optional()
			.describe(
				'Why it is closed without the full amount: discount_vat an early payment discount, badcustomer the customer does not pay, abandon for another reason',
			),
		close_note: z.string().optional().describe('Remark on that'),
	}),
	'invoices.markUnpaid': z.strictObject({
		id: whole.describe('Id from invoices.list'),
	}),
	'invoices.listPayments': z.strictObject({
		id: whole.describe('Id from invoices.list'),
	}),
	'invoices.addPayment': z.strictObject({
		id: ref.describe('Id of the invoice, from invoices.list'),
		date: z.iso.date().describe('Day of the payment'),
		paymentid: ref.describe(
			'Id of the payment method, from setup.listDictionary with payment_types',
		),
		amount: z
			.number()
			.min(0.01)
			.optional()
			.describe(
				'Amount with tax, in the main currency of your Dolibarr. Left out, all that is left to pay',
			),
		close: z
			.boolean()
			.optional()
			.describe(
				'true marks the invoice as paid when nothing is left to pay. Left out, true',
			),
		accountid: ref.describe(
			'Id of the bank account the money came in on, from bankAccounts.list',
		),
		num_payment: z
			.string()
			.optional()
			.describe('Number of the transfer or cheque'),
		comment: z.string().optional().describe('Remark'),
		chqemetteur: z
			.string()
			.optional()
			.describe('Who wrote the cheque. Needed when paying by cheque'),
		chqbank: z.string().optional().describe('Bank of the cheque'),
	}),
	'supplierInvoices.list': z.strictObject({
		filter: filters('supplierInvoice')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 draft, 1 validated, 2 closed, 3 abandoned. paye: paid",
			),
		sort: names('supplierInvoice').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'supplierInvoices.create': z.strictObject({
		socid: ref.describe(
			'Id of the third party, which is a customer or supplier, from thirdparties.list',
		),
		ref_supplier: z.string().min(1).describe("The supplier's invoice number"),
		date: z.iso.date().describe('Day of the invoice'),
		label: z.string().optional().describe('Short name'),
		date_echeance: z.iso.date().optional().describe('Day it is due'),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
		cond_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment terms, from setup.listDictionary with payment_terms',
			),
		mode_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment method, from setup.listDictionary with payment_types',
			),
		note_public: z
			.string()
			.optional()
			.describe('Note that can stand on the document'),
		note_private: z.string().optional().describe('Note for colleagues only'),
		ref_ext: z.string().optional().describe('Reference in another system'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
		lines: z
			.array(
				z.strictObject({
					fk_product: ref
						.optional()
						.describe(
							'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
						),
					desc: z
						.string()
						.optional()
						.describe('Text of the line. HTML, or plain text'),
					qty: z.number().describe('Quantity'),
					subprice: z
						.number()
						.describe(
							'Price of one without tax, in the main currency of your Dolibarr',
						),
					tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
					remise_percent: z
						.number()
						.min(0)
						.max(100)
						.optional()
						.describe('Discount in percent'),
					product_type: z
						.literal([0, 1])
						.optional()
						.describe(
							'For a line without a product: 0 goods, 1 service. Left out, 0',
						),
					date_start: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('First day or time of a service'),
					date_end: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('Last day or time of a service'),
					fk_unit: ref
						.optional()
						.describe('Id of the unit, from setup.listDictionary with units'),
					array_options: custom
						.optional()
						.describe(
							'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
						),
				}),
			)
			.min(1)
			.max(200)
			.optional()
			.describe('Lines. More can be added later'),
	}),
	'supplierInvoices.get': z.strictObject({
		id: whole.describe('Id from supplierInvoices.list'),
	}),
	'supplierInvoices.update': z
		.strictObject({
			id: whole.describe('Id from supplierInvoices.list'),
			ref_supplier: z
				.string()
				.min(1)
				.optional()
				.describe("The supplier's invoice number"),
			date: z.iso.date().optional().describe('Day of the invoice'),
			label: z
				.string()
				.nullable()
				.optional()
				.describe('Short name. null empties it'),
			date_echeance: z.iso
				.date()
				.nullable()
				.optional()
				.describe('Day it is due. null empties it'),
			fk_project: ref
				.nullable()
				.optional()
				.describe('Id of the project, from projects.list. null empties it'),
			cond_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment terms, from setup.listDictionary with payment_terms. null empties it',
				),
			mode_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment method, from setup.listDictionary with payment_types. null empties it',
				),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			ref_ext: z
				.string()
				.nullable()
				.optional()
				.describe('Reference in another system. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'supplierInvoices.delete': z.strictObject({
		id: whole.describe('Id from supplierInvoices.list'),
	}),
	'supplierInvoices.addLine': z
		.strictObject({
			id: whole.describe('Id from supplierInvoices.list'),
			fk_product: ref
				.optional()
				.describe(
					'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
				),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().describe('Quantity'),
			subprice: z
				.number()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr, in the main currency of your Dolibarr',
				),
			tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			product_type: z
				.literal([0, 1])
				.optional()
				.describe(
					'For a line without a product: 0 goods, 1 service. Left out, 0',
				),
			date_start: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('First day or time of a service'),
			date_end: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Last day or time of a service'),
			fk_unit: ref
				.optional()
				.describe('Id of the unit, from setup.listDictionary with units'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			(line) => line.fk_product !== undefined || Boolean(line.desc),
			'Give fk_product or desc',
		),
	'supplierInvoices.updateLine': z
		.strictObject({
			id: whole.describe('Id from supplierInvoices.list'),
			lineid: whole.describe('Id of the line, from supplierInvoices.get'),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().optional().describe('Quantity'),
			subprice: z
				.number()
				.optional()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr',
				),
			tva_tx: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			date_start: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('First day or time of a service. null empties it'),
			date_end: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Last day or time of a service. null empties it'),
			fk_unit: ref
				.nullable()
				.optional()
				.describe(
					'Id of the unit, from setup.listDictionary with units. null empties it',
				),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			({ id: _0, lineid: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'supplierInvoices.deleteLine': z.strictObject({
		id: whole.describe('Id from supplierInvoices.list'),
		lineid: whole.describe('Id of the line, from supplierInvoices.get'),
	}),
	'supplierInvoices.validate': z.strictObject({
		id: whole.describe('Id from supplierInvoices.list'),
		idwarehouse: ref
			.nullable()
			.describe(
				'Id of the warehouse stock moves in at this step, from warehouses.list. null moves no stock: right when your Dolibarr moves none here, but when it should, the stock stays wrong and Dolibarr does not say so',
			),
	}),
	'supplierInvoices.setToDraft': z.strictObject({
		id: whole.describe('Id from supplierInvoices.list'),
		idwarehouse: ref
			.nullable()
			.describe(
				'Id of the warehouse stock moves in at this step, from warehouses.list. null moves no stock: right when your Dolibarr moves none here, but when it should, the stock stays wrong and Dolibarr does not say so',
			),
	}),
	'supplierInvoices.markPaid': z.strictObject({
		id: whole.describe('Id from supplierInvoices.list'),
		close_code: z
			.enum(['discount_vat', 'abandon'])
			.optional()
			.describe(
				'Why it is closed without the full amount: discount_vat an early payment discount, abandon for another reason',
			),
		close_note: z.string().optional().describe('Remark on that'),
	}),
	'supplierInvoices.markUnpaid': z.strictObject({
		id: whole.describe('Id from supplierInvoices.list'),
	}),
	'supplierInvoices.listPayments': z.strictObject({
		id: whole.describe('Id from supplierInvoices.list'),
	}),
	'supplierInvoices.addPayment': z.strictObject({
		id: whole.describe('Id from supplierInvoices.list'),
		date: z.iso.date().describe('Day of the payment'),
		paymentid: ref.describe(
			'Id of the payment method, from setup.listDictionary with payment_types',
		),
		amount: z
			.number()
			.min(0.01)
			.describe(
				'Amount with tax, up to what is left to pay, in the main currency of your Dolibarr',
			),
		close: z
			.boolean()
			.optional()
			.describe(
				'true marks the invoice as paid when nothing is left to pay. Left out, true',
			),
		accountid: ref.describe(
			'Id of the bank account the money went out from, from bankAccounts.list',
		),
		num_payment: z
			.string()
			.optional()
			.describe('Number of the transfer or cheque'),
		comment: z.string().optional().describe('Remark'),
		chqemetteur: z
			.string()
			.optional()
			.describe('Who wrote the cheque. Needed when paying by cheque'),
		chqbank: z.string().optional().describe('Bank of the cheque'),
	}),
	'supplierOrders.list': z.strictObject({
		filter: filters('supplierOrder')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 draft, 1 validated, 2 approved, 3 ordered, 4 partly received, 5 received, 6 and 7 cancelled, 9 refused",
			),
		sort: names('supplierOrder').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'supplierOrders.create': z.strictObject({
		socid: ref.describe(
			'Id of the third party, which is a customer or supplier, from thirdparties.list',
		),
		ref_supplier: z.string().optional().describe("The supplier's reference"),
		delivery_date: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When it should come'),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
		cond_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment terms, from setup.listDictionary with payment_terms',
			),
		mode_reglement_id: ref
			.optional()
			.describe(
				'Id of the payment method, from setup.listDictionary with payment_types',
			),
		fk_account: ref
			.optional()
			.describe('Id of the bank account you pay from, from bankAccounts.list'),
		note_public: z
			.string()
			.optional()
			.describe('Note that can stand on the document'),
		note_private: z.string().optional().describe('Note for colleagues only'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
		lines: z
			.array(
				z.strictObject({
					fk_product: ref
						.optional()
						.describe(
							'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
						),
					desc: z
						.string()
						.optional()
						.describe('Text of the line. HTML, or plain text'),
					qty: z.number().describe('Quantity'),
					subprice: z
						.number()
						.describe(
							'Price of one without tax, in the main currency of your Dolibarr',
						),
					tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
					remise_percent: z
						.number()
						.min(0)
						.max(100)
						.optional()
						.describe('Discount in percent'),
					product_type: z
						.literal([0, 1])
						.optional()
						.describe(
							'For a line without a product: 0 goods, 1 service. Left out, 0',
						),
					date_start: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('First day or time of a service'),
					date_end: z.iso
						.datetime({ offset: true })
						.optional()
						.describe('Last day or time of a service'),
					fk_unit: ref
						.optional()
						.describe('Id of the unit, from setup.listDictionary with units'),
					array_options: custom
						.optional()
						.describe(
							'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
						),
				}),
			)
			.min(1)
			.max(200)
			.optional()
			.describe('Lines. More can be added later'),
	}),
	'supplierOrders.get': z.strictObject({
		id: whole.describe('Id from supplierOrders.list'),
	}),
	'supplierOrders.update': z
		.strictObject({
			id: whole.describe('Id from supplierOrders.list'),
			ref_supplier: z
				.string()
				.nullable()
				.optional()
				.describe("The supplier's reference. null empties it"),
			delivery_date: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('When it should come. null empties it'),
			fk_project: ref
				.nullable()
				.optional()
				.describe('Id of the project, from projects.list. null empties it'),
			cond_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment terms, from setup.listDictionary with payment_terms. null empties it',
				),
			mode_reglement_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the payment method, from setup.listDictionary with payment_types. null empties it',
				),
			fk_account: ref
				.nullable()
				.optional()
				.describe(
					'Id of the bank account you pay from, from bankAccounts.list. null empties it',
				),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
			ref_ext: z
				.string()
				.nullable()
				.optional()
				.describe('Reference in another system. null empties it'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'supplierOrders.delete': z.strictObject({
		id: whole.describe('Id from supplierOrders.list'),
	}),
	'supplierOrders.addLine': z
		.strictObject({
			id: whole.describe('Id from supplierOrders.list'),
			fk_product: ref
				.optional()
				.describe(
					'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
				),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().describe('Quantity'),
			subprice: z
				.number()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr, in the main currency of your Dolibarr',
				),
			tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			product_type: z
				.literal([0, 1])
				.optional()
				.describe(
					'For a line without a product: 0 goods, 1 service. Left out, 0',
				),
			date_start: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('First day or time of a service'),
			date_end: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Last day or time of a service'),
			fk_unit: ref
				.optional()
				.describe('Id of the unit, from setup.listDictionary with units'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			(line) => line.fk_product !== undefined || Boolean(line.desc),
			'Give fk_product or desc',
		),
	'supplierOrders.validate': z.strictObject({
		id: whole.describe('Id from supplierOrders.list'),
		idwarehouse: ref
			.nullable()
			.describe(
				'Id of the warehouse stock moves in at this step, from warehouses.list. null moves no stock: right when your Dolibarr moves none here, but when it should, the stock stays wrong and Dolibarr does not say so',
			),
	}),
	'supplierOrders.approve': z.strictObject({
		id: whole.describe('Id from supplierOrders.list'),
		idwarehouse: ref
			.nullable()
			.describe(
				'Id of the warehouse stock moves in at this step, from warehouses.list. null moves no stock: right when your Dolibarr moves none here, but when it should, the stock stays wrong and Dolibarr does not say so',
			),
		secondlevel: z
			.boolean()
			.optional()
			.describe(
				'true gives the second approval, if your Dolibarr asks for two',
			),
	}),
	'supplierOrders.markOrdered': z.strictObject({
		id: whole.describe('Id from supplierOrders.list'),
		date: z.iso.date().describe('Day it was ordered'),
		method: ref.describe(
			'Id of how it was ordered, from setup.listDictionary with ordering_methods',
		),
		comment: z.string().optional().describe('Remark'),
	}),
	'supplierOrders.receive': z.strictObject({
		id: whole.describe('Id from supplierOrders.list'),
		line_id: ref.describe(
			'Id of the line of the order, from supplierOrders.get',
		),
		qty: z.number().min(0.0001).describe('How many came'),
		warehouse_id: ref.describe(
			'Id of the warehouse they go to, from warehouses.list',
		),
		price: z
			.number()
			.min(0)
			.optional()
			.describe(
				'What one cost without tax, in the main currency of your Dolibarr. Left out, the price on the order',
			),
		comment: z.string().optional().describe('Remark on these goods'),
		batch: z
			.string()
			.optional()
			.describe('Batch or serial number, for products with one'),
		eatby: z.iso.date().optional().describe('Use-by date of the batch'),
		sellby: z.iso.date().optional().describe('Sell-by date of the batch'),
		close: z
			.boolean()
			.optional()
			.describe(
				'true closes the order when everything has come, and with more than was ordered only if your Dolibarr is set up so. Left out, false',
			),
		delivery_comment: z
			.string()
			.optional()
			.describe('Remark on the delivery, in the history of the order'),
	}),
	'shipments.list': z.strictObject({
		filter: filters('shipment')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: -1 cancelled, 0 draft, 1 validated, 2 closed, 3 on its way",
			),
		sort: names('shipment').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'shipments.create': z.strictObject({
		socid: ref.describe(
			'Id of the third party, which is a customer or supplier, from thirdparties.list',
		),
		order_id: ref.describe('Id of the order, from orders.list'),
		lines: z
			.array(
				z.strictObject({
					origin_line_id: ref.describe(
						'Id of the line of the order, from orders.get',
					),
					entrepot_id: ref.describe(
						'Id of the warehouse it leaves from, from warehouses.list',
					),
					qty: z.number().min(0).describe('Quantity to ship'),
				}),
			)
			.min(1)
			.max(200)
			.describe('What to ship'),
		ref_customer: z.string().optional().describe("The customer's reference"),
		date_delivery: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When it should arrive'),
		shipping_method_id: ref
			.optional()
			.describe(
				'Id of the shipping method, from setup.listDictionary with shipping_methods',
			),
		tracking_number: z.string().optional().describe('Tracking number'),
		trueWeight: z
			.number()
			.min(0)
			.optional()
			.describe('Weight, in weight_units'),
		weight_units: z
			.literal([3, 0, -3, -6, 98, 99])
			.optional()
			.describe(
				'Unit of the weight: 3 tonnes, 0 kilograms, -3 grams, -6 milligrams, 98 ounces, 99 pounds',
			),
		trueHeight: z.number().min(0).optional().describe('Height, in size_units'),
		trueWidth: z.number().min(0).optional().describe('Width, in size_units'),
		trueDepth: z.number().min(0).optional().describe('Depth, in size_units'),
		size_units: z
			.literal([0, -1, -2, -3, 98, 99])
			.optional()
			.describe(
				'Unit of the sizes: 0 metres, -1 decimetres, -2 centimetres, -3 millimetres, 98 feet, 99 inches',
			),
		note_public: z
			.string()
			.optional()
			.describe('Note that can stand on the document'),
		note_private: z.string().optional().describe('Note for colleagues only'),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
	}),
	'shipments.get': z.strictObject({
		id: whole.describe('Id from shipments.list'),
	}),
	'shipments.update': z
		.strictObject({
			id: whole.describe('Id from shipments.list'),
			ref_customer: z
				.string()
				.nullable()
				.optional()
				.describe("The customer's reference. null empties it"),
			date_delivery: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('When it should arrive. null empties it'),
			shipping_method_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the shipping method, from setup.listDictionary with shipping_methods. null empties it',
				),
			tracking_number: z
				.string()
				.nullable()
				.optional()
				.describe('Tracking number. null empties it'),
			trueWeight: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Weight, in weight_units. null empties it'),
			weight_units: z
				.literal([3, 0, -3, -6, 98, 99])
				.optional()
				.describe(
					'Unit of the weight: 3 tonnes, 0 kilograms, -3 grams, -6 milligrams, 98 ounces, 99 pounds',
				),
			trueHeight: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Height, in size_units. null empties it'),
			trueWidth: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Width, in size_units. null empties it'),
			trueDepth: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Depth, in size_units. null empties it'),
			size_units: z
				.literal([0, -1, -2, -3, 98, 99])
				.optional()
				.describe(
					'Unit of the sizes: 0 metres, -1 decimetres, -2 centimetres, -3 millimetres, 98 feet, 99 inches',
				),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			fk_project: ref
				.nullable()
				.optional()
				.describe('Id of the project, from projects.list. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'shipments.delete': z.strictObject({
		id: whole.describe('Id from shipments.list'),
	}),
	'shipments.validate': z.strictObject({
		id: whole.describe('Id from shipments.list'),
	}),
	'shipments.close': z.strictObject({
		id: whole.describe('Id from shipments.list'),
	}),
	'contracts.list': z.strictObject({
		filter: filters('contract')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 draft, 1 validated, 2 closed",
			),
		sort: names('contract').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'contracts.create': z.strictObject({
		socid: ref.describe(
			'Id of the third party, which is a customer or supplier, from thirdparties.list',
		),
		date_contrat: z.iso
			.datetime({ offset: true })
			.describe('Day of the contract'),
		commercial_signature_id: ref.describe(
			'Id of the user who signs, from users.list',
		),
		commercial_suivi_id: ref.describe(
			'Id of the user who looks after it, from users.list',
		),
		ref_customer: z.string().optional().describe("The customer's reference"),
		ref_supplier: z.string().optional().describe("The supplier's reference"),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
		note_public: z
			.string()
			.optional()
			.describe('Note that can stand on the document'),
		note_private: z.string().optional().describe('Note for colleagues only'),
		ref_ext: z.string().optional().describe('Reference in another system'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
	}),
	'contracts.get': z.strictObject({
		id: whole.describe('Id from contracts.list'),
	}),
	'contracts.update': z
		.strictObject({
			id: whole.describe('Id from contracts.list'),
			date_contrat: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Day of the contract'),
			ref_customer: z
				.string()
				.nullable()
				.optional()
				.describe("The customer's reference. null empties it"),
			ref_supplier: z
				.string()
				.nullable()
				.optional()
				.describe("The supplier's reference. null empties it"),
			fk_project: ref
				.nullable()
				.optional()
				.describe('Id of the project, from projects.list. null empties it'),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			ref_ext: z
				.string()
				.nullable()
				.optional()
				.describe('Reference in another system. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'contracts.delete': z.strictObject({
		id: whole.describe('Id from contracts.list'),
	}),
	'contracts.addLine': z
		.strictObject({
			id: whole.describe('Id from contracts.list'),
			fk_product: ref
				.optional()
				.describe(
					'Id of the product, from products.list. Its price and VAT are not taken over, so give them too',
				),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().describe('Quantity'),
			subprice: z
				.number()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr',
				),
			tva_tx: z.number().min(0).max(100).describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			date_start: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('First day or time of a service'),
			date_end: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Last day or time of a service'),
			fk_unit: ref
				.optional()
				.describe('Id of the unit, from setup.listDictionary with units'),
			pa_ht: z
				.number()
				.min(0)
				.optional()
				.describe(
					'What one costs you, for the margin, in the main currency of your Dolibarr',
				),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			(line) => line.fk_product !== undefined || Boolean(line.desc),
			'Give fk_product or desc',
		),
	'contracts.updateLine': z
		.strictObject({
			id: whole.describe('Id from contracts.list'),
			lineid: whole.describe('Id of the line, from contracts.get'),
			desc: z
				.string()
				.optional()
				.describe('Text of the line. HTML, or plain text'),
			qty: z.number().optional().describe('Quantity'),
			subprice: z
				.number()
				.optional()
				.describe(
					'Price of one without tax, in the main currency of your Dolibarr',
				),
			tva_tx: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('VAT rate in percent'),
			remise_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Discount in percent'),
			date_start: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('First day or time of a service. null empties it'),
			date_end: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Last day or time of a service. null empties it'),
			fk_unit: ref
				.nullable()
				.optional()
				.describe(
					'Id of the unit, from setup.listDictionary with units. null empties it',
				),
			pa_ht: z
				.number()
				.min(0)
				.optional()
				.describe(
					'What one costs you, for the margin, in the main currency of your Dolibarr',
				),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. A date goes in as 2027-01-15',
				),
		})
		.refine(
			({ id: _0, lineid: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'contracts.deleteLine': z.strictObject({
		id: whole.describe('Id from contracts.list'),
		lineid: whole.describe('Id of the line, from contracts.get'),
	}),
	'contracts.activateLine': z
		.strictObject({
			id: whole.describe('Id from contracts.list'),
			lineid: whole.describe('Id of the line, from contracts.get'),
			datestart: z.iso
				.datetime({ offset: true })
				.describe('When the service starts'),
			dateend: z.iso
				.datetime({ offset: true })
				.optional()
				.describe(
					'When it is planned to end. Left out, the planned end of the service stays',
				),
			comment: z
				.string()
				.optional()
				.describe(
					'Remark on the service. Replaces the one it has, and empties it when left out',
				),
		})
		.refine(
			(value) =>
				!value.datestart ||
				!value.dateend ||
				Date.parse(value.datestart) <= Date.parse(value.dateend),
			'datestart is after dateend',
		),
	'contracts.deactivateLine': z.strictObject({
		id: whole.describe('Id from contracts.list'),
		lineid: whole.describe('Id of the line, from contracts.get'),
		datestart: z.iso
			.datetime({ offset: true })
			.describe('When the service stops'),
		comment: z
			.string()
			.optional()
			.describe(
				'Remark on the service. Replaces the one it has, and empties it when left out',
			),
	}),
	'contracts.validate': z.strictObject({
		id: whole.describe('Id from contracts.list'),
	}),
	'contracts.close': z.strictObject({
		id: whole.describe('Id from contracts.list'),
	}),
	'interventions.list': z.strictObject({
		filter: filters('intervention')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 draft, 1 validated, 2 invoiced, 3 done",
			),
		sort: names('intervention').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'interventions.create': z.strictObject({
		socid: ref.describe(
			'Id of the third party, which is a customer or supplier, from thirdparties.list',
		),
		description: z.string().min(1).describe('What it is about'),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
		ref_client: z.string().optional().describe("The customer's reference"),
		note_public: z
			.string()
			.optional()
			.describe('Note that can stand on the document'),
		note_private: z.string().optional().describe('Note for colleagues only'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
	}),
	'interventions.get': z.strictObject({
		id: whole.describe('Id from interventions.list'),
	}),
	'interventions.update': z
		.strictObject({
			id: whole.describe('Id from interventions.list'),
			description: z.string().min(1).optional().describe('What it is about'),
			fk_project: ref
				.optional()
				.describe('Id of the project, from projects.list'),
			ref_client: z
				.string()
				.nullable()
				.optional()
				.describe("The customer's reference. null empties it"),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'interventions.delete': z.strictObject({
		id: whole.describe('Id from interventions.list'),
	}),
	'interventions.addLine': z.strictObject({
		id: whole.describe('Id from interventions.list'),
		description: z.string().min(1).describe('What was done'),
		date: z.iso.datetime({ offset: true }).describe('When'),
		duration: z.number().int().min(0).describe('Time in seconds'),
	}),
	'interventions.updateLine': z
		.strictObject({
			id: whole.describe('Id from interventions.list'),
			lineid: whole.describe('Id of the line, from interventions.get'),
			description: z.string().min(1).optional().describe('What was done'),
			date: z.iso.datetime({ offset: true }).optional().describe('When'),
			duration: z.number().int().min(0).optional().describe('Time in seconds'),
		})
		.refine(
			({ id: _0, lineid: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'interventions.deleteLine': z.strictObject({
		id: whole.describe('Id from interventions.list'),
		lineid: whole.describe('Id of the line, from interventions.get'),
	}),
	'interventions.validate': z.strictObject({
		id: whole.describe('Id from interventions.list'),
	}),
	'interventions.setToDraft': z.strictObject({
		id: whole.describe('Id from interventions.list'),
	}),
	'interventions.close': z.strictObject({
		id: whole.describe('Id from interventions.list'),
	}),
	'projects.list': z.strictObject({
		filter: filters('project')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 draft, 1 open, 2 closed",
			),
		sort: names('project').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		category: ref
			.optional()
			.describe('Only records in this category, by id from categories.list'),
	}),
	'projects.create': z
		.strictObject({
			ref: z.string().min(1).describe('Reference, or auto for the next number'),
			title: z.string().min(1).describe('Title'),
			description: z.string().optional().describe('Description'),
			socid: ref
				.optional()
				.describe(
					'Id of the third party, which is a customer or supplier, from thirdparties.list',
				),
			date_start: z.iso.date().optional().describe('First day'),
			date_end: z.iso.date().optional().describe('Last day'),
			public: z
				.boolean()
				.optional()
				.describe(
					'true if all colleagues may see it, false for the people on it only',
				),
			usage_task: z.boolean().optional().describe('true if it has tasks'),
			usage_opportunity: z
				.boolean()
				.optional()
				.describe('true if it is a sales opportunity'),
			usage_bill_time: z
				.boolean()
				.optional()
				.describe('true if time spent is billed'),
			opp_status: ref
				.optional()
				.describe(
					'Id of the state of the opportunity, as other projects show it',
				),
			opp_percent: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Chance to win in percent'),
			opp_amount: z
				.number()
				.min(0)
				.optional()
				.describe('Amount to win, in the main currency of your Dolibarr'),
			budget_amount: z
				.number()
				.min(0)
				.optional()
				.describe('Budget, in the main currency of your Dolibarr'),
			location: z.string().optional().describe('Place'),
			fk_project: ref.optional().describe('Id of the project it is part of'),
			note_public: z
				.string()
				.optional()
				.describe('Note that can stand on the document'),
			note_private: z.string().optional().describe('Note for colleagues only'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			(value) =>
				!value.date_start ||
				!value.date_end ||
				Date.parse(value.date_start) <= Date.parse(value.date_end),
			'date_start is after date_end',
		),
	'projects.get': z.strictObject({
		id: whole.describe('Id from projects.list'),
	}),
	'projects.update': z
		.strictObject({
			id: whole.describe('Id from projects.list'),
			title: z.string().min(1).optional().describe('Title'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Description. null empties it'),
			socid: ref
				.nullable()
				.optional()
				.describe(
					'Id of the third party, which is a customer or supplier, from thirdparties.list. null empties it',
				),
			date_start: z.iso
				.date()
				.nullable()
				.optional()
				.describe('First day. null empties it'),
			date_end: z.iso
				.date()
				.nullable()
				.optional()
				.describe('Last day. null empties it'),
			public: z
				.boolean()
				.optional()
				.describe(
					'true if all colleagues may see it, false for the people on it only',
				),
			usage_task: z.boolean().optional().describe('true if it has tasks'),
			usage_opportunity: z
				.boolean()
				.optional()
				.describe('true if it is a sales opportunity'),
			usage_bill_time: z
				.boolean()
				.optional()
				.describe('true if time spent is billed'),
			opp_status: ref
				.nullable()
				.optional()
				.describe(
					'Id of the state of the opportunity, as other projects show it. null empties it',
				),
			opp_percent: z
				.number()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe('Chance to win in percent. null empties it'),
			opp_amount: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Amount to win, in the main currency of your Dolibarr. null empties it',
				),
			budget_amount: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Budget, in the main currency of your Dolibarr. null empties it',
				),
			location: z
				.string()
				.nullable()
				.optional()
				.describe('Place. null empties it'),
			fk_project: ref
				.nullable()
				.optional()
				.describe('Id of the project it is part of. null empties it'),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
			status: z
				.literal([1, 2])
				.optional()
				.describe(
					'1 open, 2 closed. Only an open project can be closed, and only a closed one opened again. projects.validate opens a draft',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				!value.date_start ||
				!value.date_end ||
				Date.parse(value.date_start) <= Date.parse(value.date_end),
			'date_start is after date_end',
		),
	'projects.delete': z.strictObject({
		id: whole.describe('Id from projects.list'),
	}),
	'projects.validate': z.strictObject({
		id: whole.describe('Id from projects.list'),
	}),
	'projects.listTime': z.strictObject({
		filter: filters('timeEntry')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment",
			),
		sort: names('timeEntry').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'tasks.list': z.strictObject({
		filter: filters('task')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 draft, 1 validated, 2 going on, 3 closed, 4 moved, 9 cancelled",
			),
		sort: names('task').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'tasks.create': z
		.strictObject({
			ref: z.string().min(1).describe('Reference, or auto for the next number'),
			label: z.string().min(1).describe('Title'),
			fk_project: ref.describe('Id of the project, from projects.list'),
			fk_task_parent: ref.optional().describe('Id of the task it is part of'),
			description: z.string().optional().describe('Description'),
			date_start: z.iso.datetime({ offset: true }).optional().describe('Start'),
			date_end: z.iso.datetime({ offset: true }).optional().describe('End'),
			planned_workload: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Planned work in seconds'),
			progress: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('How much is done in percent'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('Priority. A higher number is more urgent'),
			budget_amount: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Budget in whole numbers, in the main currency of your Dolibarr',
				),
			note_public: z
				.string()
				.optional()
				.describe('Note that can stand on the document'),
			note_private: z.string().optional().describe('Note for colleagues only'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			(value) =>
				!value.date_start ||
				!value.date_end ||
				Date.parse(value.date_start) <= Date.parse(value.date_end),
			'date_start is after date_end',
		),
	'tasks.get': z.strictObject({ id: whole.describe('Id from tasks.list') }),
	'tasks.update': z
		.strictObject({
			id: whole.describe('Id from tasks.list'),
			label: z.string().min(1).optional().describe('Title'),
			fk_task_parent: ref.optional().describe('Id of the task it is part of'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Description. null empties it'),
			date_start: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Start. null empties it'),
			date_end: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('End. null empties it'),
			planned_workload: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Planned work in seconds. null empties it'),
			progress: z
				.number()
				.int()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe('How much is done in percent. null empties it'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe('Priority. A higher number is more urgent. null empties it'),
			budget_amount: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Budget in whole numbers, in the main currency of your Dolibarr. null empties it',
				),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				!value.date_start ||
				!value.date_end ||
				Date.parse(value.date_start) <= Date.parse(value.date_end),
			'date_start is after date_end',
		),
	'tasks.delete': z.strictObject({ id: whole.describe('Id from tasks.list') }),
	'tasks.listTime': z.strictObject({
		id: whole.describe('Id from tasks.list'),
	}),
	'tasks.addTime': z.strictObject({
		id: whole.describe('Id from tasks.list'),
		time: z.iso.datetime({ offset: true }).describe('When the work started'),
		duration: z.number().int().min(1).describe('Time spent in seconds'),
		user_id: ref
			.optional()
			.describe(
				'Id of the user who worked, from users.list. Left out, the user of the key',
			),
		note: z.string().optional().describe('What was done'),
		progress: z
			.number()
			.int()
			.min(0)
			.max(100)
			.optional()
			.describe('How much of the task is done now, in percent'),
	}),
	'tasks.updateTime': z
		.strictObject({
			id: whole.describe('Id from tasks.list'),
			timespent_id: whole.describe('Id of the entry, from tasks.listTime'),
			time: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When the work started'),
			duration: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Time spent in seconds'),
			user_id: ref
				.optional()
				.describe('Id of the user who worked, from users.list'),
			note: z.string().optional().describe('What was done'),
		})
		.refine(
			({ id: _0, timespent_id: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'tasks.deleteTime': z.strictObject({
		id: whole.describe('Id from tasks.list'),
		timespent_id: whole.describe('Id of the entry, from tasks.listTime'),
	}),
	'recordContacts.list': z.strictObject({
		record: z
			.enum([
				'proposal',
				'order',
				'invoice',
				'supplierOrder',
				'intervention',
				'project',
				'task',
			])
			.describe('What kind of record it is'),
		id: whole.describe('Id of the record'),
	}),
	'recordContacts.add': z.strictObject({
		record: z
			.enum([
				'proposal',
				'order',
				'invoice',
				'supplierOrder',
				'intervention',
				'project',
				'task',
			])
			.describe('What kind of record it is'),
		id: whole.describe('Id of the record'),
		contact_id: ref.describe(
			'Id of the contact, from contacts.list, or of the user, from users.list',
		),
		role: z
			.string()
			.min(1)
			.describe(
				'Code of the role, from setup.listDictionary with contact_types',
			),
		source: z
			.enum(['external', 'internal'])
			.describe('external for a contact, internal for a user of your Dolibarr'),
	}),
	'recordContacts.remove': z.strictObject({
		record: z
			.enum([
				'proposal',
				'order',
				'invoice',
				'supplierOrder',
				'intervention',
				'project',
				'task',
			])
			.describe('What kind of record it is'),
		id: whole.describe('Id of the record'),
		contact_id: ref.describe(
			'Id of the contact or user, from recordContacts.list',
		),
		role: z
			.string()
			.regex(/^\w{1,64}$/)
			.describe('Code of the role, from recordContacts.list'),
		source: z
			.enum(['external', 'internal'])
			.describe('external for a contact, internal for a user of your Dolibarr'),
	}),
	'tickets.list': z.strictObject({
		filter: filters('ticket')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 not read, 1 read, 2 assigned, 3 in progress, 5 needs more information, 7 on hold, 8 solved, 9 cancelled",
			),
		sort: names('ticket').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'tickets.create': z.strictObject({
		subject: z.string().min(1).describe('Subject'),
		message: z
			.string()
			.min(1)
			.describe('What it is about. HTML, or plain text'),
		fk_soc: ref
			.optional()
			.describe(
				'Id of the third party, which is a customer or supplier, from thirdparties.list',
			),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
		fk_contract: ref
			.optional()
			.describe('Id of the contract, from contracts.list'),
		fk_user_assign: ref
			.optional()
			.describe('Id of the user who takes care of it, from users.list'),
		type_code: z
			.string()
			.optional()
			.describe(
				'Code of the type, from setup.listDictionary with ticket_types',
			),
		category_code: z
			.string()
			.optional()
			.describe(
				'Code of the group, from setup.listDictionary with ticket_categories',
			),
		severity_code: z
			.string()
			.optional()
			.describe(
				'Code of the severity, from setup.listDictionary with ticket_severities',
			),
		origin_email: z
			.email()
			.optional()
			.describe('Email address of the person who asked'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
	}),
	'tickets.get': z.strictObject({ id: whole.describe('Id from tickets.list') }),
	'tickets.update': z
		.strictObject({
			id: whole.describe('Id from tickets.list'),
			subject: z.string().min(1).optional().describe('Subject'),
			message: z
				.string()
				.min(1)
				.optional()
				.describe('What it is about. HTML, or plain text'),
			fk_soc: ref
				.optional()
				.describe(
					'Id of the third party, which is a customer or supplier, from thirdparties.list',
				),
			fk_project: ref
				.nullable()
				.optional()
				.describe('Id of the project, from projects.list. null empties it'),
			fk_contract: ref
				.nullable()
				.optional()
				.describe('Id of the contract, from contracts.list. null empties it'),
			fk_user_assign: ref
				.nullable()
				.optional()
				.describe(
					'Id of the user who takes care of it, from users.list. null empties it',
				),
			type_code: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Code of the type, from setup.listDictionary with ticket_types. null empties it',
				),
			category_code: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Code of the group, from setup.listDictionary with ticket_categories. null empties it',
				),
			severity_code: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Code of the severity, from setup.listDictionary with ticket_severities. null empties it',
				),
			origin_email: z
				.email()
				.nullable()
				.optional()
				.describe('Email address of the person who asked. null empties it'),
			status: z
				.literal([0, 1, 2, 3, 5, 7, 8, 9])
				.optional()
				.describe(
					'0 not read, 1 read, 2 assigned, 3 in progress, 5 needs more information, 7 on hold, 8 solved, 9 cancelled',
				),
			progress: z
				.number()
				.int()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe('How much is done in percent. null empties it'),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'tickets.delete': z.strictObject({
		id: whole.describe('Id from tickets.list'),
	}),
	'tickets.addMessage': z.strictObject({
		id: ref.describe('Id of the ticket, from tickets.list'),
		message: z.string().min(1).describe('Text. HTML, or plain text'),
		private: z
			.boolean()
			.describe('true shows it to colleagues only, false also to the customer'),
	}),
	'events.list': z.strictObject({
		filter: filters('event')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. percentage: -1 not a to-do, 0 to do, 1 to 99 going on, 100 done",
			),
		sort: names('event').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'events.create': z
		.strictObject({
			type_code: z
				.string()
				.describe(
					'Code of the type, from setup.listDictionary with event_types',
				),
			label: z.string().min(1).optional().describe('Title'),
			datep: z.iso.datetime({ offset: true }).describe('Start'),
			datef: z.iso.datetime({ offset: true }).optional().describe('End'),
			fulldayevent: z
				.boolean()
				.optional()
				.describe('true if it takes the whole day'),
			percentage: z
				.number()
				.int()
				.min(-1)
				.max(100)
				.optional()
				.describe(
					'How much is done in percent. -1 for an event that is not a to-do',
				),
			location: z.string().optional().describe('Place'),
			userownerid: ref.describe(
				'Id of the user it belongs to, from users.list',
			),
			socid: ref
				.optional()
				.describe(
					'Id of the third party, which is a customer or supplier, from thirdparties.list',
				),
			contact_id: ref
				.optional()
				.describe(
					'Id of the contact, from contacts.list. events.get does not show it',
				),
			fk_project: ref
				.optional()
				.describe('Id of the project, from projects.list'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('Priority'),
			note_private: z
				.string()
				.optional()
				.describe('Notes. HTML, or plain text'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			(value) =>
				!value.datep ||
				!value.datef ||
				Date.parse(value.datep) <= Date.parse(value.datef),
			'datep is after datef',
		),
	'events.get': z.strictObject({ id: whole.describe('Id from events.list') }),
	'events.update': z
		.strictObject({
			id: whole.describe('Id from events.list'),
			type_code: z
				.string()
				.optional()
				.describe(
					'Code of the type, from setup.listDictionary with event_types',
				),
			label: z.string().min(1).optional().describe('Title'),
			datep: z.iso.datetime({ offset: true }).optional().describe('Start'),
			datef: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('End. null empties it'),
			fulldayevent: z
				.boolean()
				.optional()
				.describe('true if it takes the whole day'),
			percentage: z
				.number()
				.int()
				.min(-1)
				.max(100)
				.optional()
				.describe(
					'How much is done in percent. -1 for an event that is not a to-do',
				),
			location: z
				.string()
				.nullable()
				.optional()
				.describe('Place. null empties it'),
			userownerid: ref
				.optional()
				.describe('Id of the user it belongs to, from users.list'),
			socid: ref
				.nullable()
				.optional()
				.describe(
					'Id of the third party, which is a customer or supplier, from thirdparties.list. null empties it',
				),
			contact_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the contact, from contacts.list. events.get does not show it. null empties it',
				),
			fk_project: ref
				.nullable()
				.optional()
				.describe('Id of the project, from projects.list. null empties it'),
			priority: z
				.number()
				.int()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe('Priority. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Notes. HTML, or plain text. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				!value.datep ||
				!value.datef ||
				Date.parse(value.datep) <= Date.parse(value.datef),
			'datep is after datef',
		),
	'events.delete': z.strictObject({
		id: whole.describe('Id from events.list'),
	}),
	'bankAccounts.list': z.strictObject({
		filter: filters('bankAccount')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 open, 1 closed. type: 0 savings, 1 current, 2 cash",
			),
		sort: names('bankAccount').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		category: ref
			.optional()
			.describe('Only records in this category, by id from categories.list'),
	}),
	'bankAccounts.get': z.strictObject({
		id: whole.describe('Id from bankAccounts.list'),
	}),
	'bankAccounts.getBalance': z.strictObject({
		id: whole.describe('Id from bankAccounts.list'),
	}),
	'bankAccounts.listLines': z.strictObject({
		id: whole.describe('Id from bankAccounts.list'),
		filter: filters('bankLine')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment",
			),
	}),
	'bankAccounts.addLine': z.strictObject({
		id: whole.describe('Id from bankAccounts.list'),
		date: z.iso.date().describe('Day of the entry'),
		value_date: z.iso
			.date()
			.optional()
			.describe('Value date. Left out, the same day'),
		type: z
			.string()
			.regex(/^[A-Z0-9_]{2,12}$/)
			.describe(
				'Code of the payment method, from setup.listDictionary with payment_types',
			),
		label: z.string().min(1).describe('Text'),
		amount: z
			.number()
			.describe(
				'Amount in the currency of the account. A negative number is money going out',
			),
		cheque_number: z
			.string()
			.optional()
			.describe('Number of the cheque or transfer'),
		num_releve: z.string().optional().describe('Number of the bank statement'),
	}),
	'bankAccounts.transfer': z
		.strictObject({
			bankaccount_from_id: ref.describe(
				'Id of the account the money leaves, from bankAccounts.list',
			),
			bankaccount_to_id: ref.describe(
				'Id of the account it goes to, from bankAccounts.list',
			),
			date: z.iso.date().describe('Day of the transfer'),
			description: z.string().min(1).describe('Text on both entries'),
			amount: z
				.number()
				.min(0.01)
				.describe('Amount in the currency of the account it leaves'),
			amount_to: z
				.number()
				.min(0.01)
				.optional()
				.describe(
					'Amount that arrives, in the currency of the account it goes to. Only for accounts in two currencies',
				),
			cheque_number: z.string().optional().describe('Number of the transfer'),
		})
		.refine(
			(value) => value.bankaccount_from_id !== value.bankaccount_to_id,
			'Give two different accounts',
		),
	'expenseReports.list': z.strictObject({
		filter: filters('expenseReport')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 draft, 2 handed in, 4 cancelled, 5 approved, 6 paid, 99 refused",
			),
		sort: names('expenseReport').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'expenseReports.create': z
		.strictObject({
			fk_user_author: ref.describe(
				'Id of the user who spent the money, from users.list',
			),
			date_debut: z.iso.date().describe('First day'),
			date_fin: z.iso.date().describe('Last day'),
			fk_user_validator: ref
				.optional()
				.describe('Id of the user who approves it, from users.list'),
			note_public: z
				.string()
				.optional()
				.describe('Note that can stand on the document'),
			note_private: z.string().optional().describe('Note for colleagues only'),
		})
		.refine(
			(value) =>
				!value.date_debut ||
				!value.date_fin ||
				Date.parse(value.date_debut) <= Date.parse(value.date_fin),
			'date_debut is after date_fin',
		),
	'expenseReports.get': z.strictObject({
		id: whole.describe('Id from expenseReports.list'),
	}),
	'expenseReports.update': z
		.strictObject({
			id: whole.describe('Id from expenseReports.list'),
			date_debut: z.iso.date().optional().describe('First day'),
			date_fin: z.iso.date().optional().describe('Last day'),
			fk_user_validator: ref
				.nullable()
				.optional()
				.describe(
					'Id of the user who approves it, from users.list. null empties it',
				),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				!value.date_debut ||
				!value.date_fin ||
				Date.parse(value.date_debut) <= Date.parse(value.date_fin),
			'date_debut is after date_fin',
		),
	'expenseReports.delete': z.strictObject({
		id: whole.describe('Id from expenseReports.list'),
	}),
	'expenseReports.addLine': z.strictObject({
		id: whole.describe('Id from expenseReports.list'),
		fk_c_type_fees: ref.describe(
			'Id of the kind of expense, from setup.listDictionary with expensereport_types',
		),
		date: z.iso.date().describe('Day of the expense'),
		qty: z.number().min(0).describe('Quantity'),
		value_unit: z
			.number()
			.min(0)
			.describe('Price of one with tax, in the main currency of your Dolibarr'),
		vatrate: z.number().min(0).max(100).describe('VAT rate in percent'),
		comments: z.string().optional().describe('What it was for'),
		fk_project: ref
			.optional()
			.describe('Id of the project, from projects.list'),
	}),
	'expenseReports.updateLine': z
		.strictObject({
			id: whole.describe('Id from expenseReports.list'),
			lineid: whole.describe('Id of the line, from expenseReports.get'),
			fk_c_type_fees: ref
				.optional()
				.describe(
					'Id of the kind of expense, from setup.listDictionary with expensereport_types',
				),
			date: z.iso.date().optional().describe('Day of the expense'),
			qty: z.number().min(0).optional().describe('Quantity'),
			value_unit: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Price of one with tax, in the main currency of your Dolibarr',
				),
			vatrate: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('VAT rate in percent'),
			comments: z.string().optional().describe('What it was for'),
			fk_project: ref
				.nullable()
				.optional()
				.describe('Id of the project, from projects.list. null empties it'),
		})
		.refine(
			({ id: _0, lineid: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'expenseReports.deleteLine': z.strictObject({
		id: whole.describe('Id from expenseReports.list'),
		lineid: whole.describe('Id of the line, from expenseReports.get'),
	}),
	'expenseReports.validate': z.strictObject({
		id: whole.describe('Id from expenseReports.list'),
	}),
	'expenseReports.approve': z.strictObject({
		id: whole.describe('Id from expenseReports.list'),
	}),
	'expenseReports.refuse': z.strictObject({
		id: whole.describe('Id from expenseReports.list'),
		details: z.string().min(1).describe('Why'),
	}),
	'expenseReports.setToDraft': z.strictObject({
		id: whole.describe('Id from expenseReports.list'),
	}),
	'expenseReports.cancel': z.strictObject({
		id: whole.describe('Id from expenseReports.list'),
		detail: z.string().min(1).describe('Why'),
	}),
	'expenseReports.markPaid': z.strictObject({
		id: whole.describe('Id from expenseReports.list'),
	}),
	'leave.list': z.strictObject({
		filter: filters('leave')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 1 draft, 2 handed in, 3 approved, 4 cancelled, 5 refused",
			),
		sort: names('leave').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'leave.create': z
		.strictObject({
			fk_user: ref.describe('Id of the user who is away, from users.list'),
			fk_type: ref.describe(
				'Id of the kind of leave, from setup.listDictionary with holiday_types',
			),
			date_debut: z.iso.date().describe('First day'),
			date_fin: z.iso.date().describe('Last day'),
			halfday: z
				.literal([0, -1, 1, 2])
				.optional()
				.describe(
					'0 whole days, -1 starts in the afternoon, 1 ends at noon, 2 both. Left out, 0',
				),
			fk_validator: ref.describe(
				'Id of the user who approves it, from users.list',
			),
			description: z.string().optional().describe('Reason or remark'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			(value) =>
				!value.date_debut ||
				!value.date_fin ||
				Date.parse(value.date_debut) <= Date.parse(value.date_fin),
			'date_debut is after date_fin',
		),
	'leave.get': z.strictObject({ id: whole.describe('Id from leave.list') }),
	'leave.update': z
		.strictObject({
			id: whole.describe('Id from leave.list'),
			date_debut: z.iso.date().optional().describe('First day'),
			date_fin: z.iso.date().optional().describe('Last day'),
			halfday: z
				.literal([0, -1, 1, 2])
				.optional()
				.describe(
					'0 whole days, -1 starts in the afternoon, 1 ends at noon, 2 both',
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Reason or remark. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				!value.date_debut ||
				!value.date_fin ||
				Date.parse(value.date_debut) <= Date.parse(value.date_fin),
			'date_debut is after date_fin',
		),
	'leave.delete': z.strictObject({ id: whole.describe('Id from leave.list') }),
	'leave.validate': z.strictObject({
		id: whole.describe('Id from leave.list'),
	}),
	'leave.approve': z.strictObject({ id: whole.describe('Id from leave.list') }),
	'leave.refuse': z.strictObject({
		id: whole.describe('Id from leave.list'),
		detail_refuse: z.string().min(1).describe('Why'),
	}),
	'leave.cancel': z.strictObject({ id: whole.describe('Id from leave.list') }),
	'leave.reopen': z.strictObject({ id: whole.describe('Id from leave.list') }),
	'members.list': z.strictObject({
		filter: filters('member')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: -2 excluded, -1 draft, 0 ended, 1 active",
			),
		sort: names('member').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		category: ref
			.optional()
			.describe('Only records in this category, by id from categories.list'),
	}),
	'members.create': z
		.strictObject({
			typeid: ref.describe('Id of the member type, from members.listTypes'),
			morphy: z
				.enum(['phy', 'mor'])
				.describe('phy for a person, mor for an organisation'),
			lastname: z
				.string()
				.optional()
				.describe('Last name. Needed for a person'),
			firstname: z.string().optional().describe('First name'),
			company: z
				.string()
				.optional()
				.describe('Name of the organisation. Needed for one'),
			civility_code: z
				.string()
				.optional()
				.describe(
					'Code of the title, from setup.listDictionary with civilities',
				),
			gender: z.enum(['man', 'woman', 'other']).optional().describe('Gender'),
			email: z.email().optional().describe('Email address'),
			login: z
				.string()
				.optional()
				.describe('Name for the sign-in, which has to be unique'),
			address: z.string().optional().describe('Street and number'),
			zip: z.string().optional().describe('Postcode'),
			town: z.string().optional().describe('Town'),
			country_id: ref
				.optional()
				.describe(
					'Id of the country, from setup.listDictionary with countries',
				),
			phone: z.string().optional().describe('Phone number at work'),
			phone_perso: z.string().optional().describe('Phone number at home'),
			phone_mobile: z.string().optional().describe('Mobile number'),
			birth: z.iso.date().optional().describe('Birthday'),
			public: z
				.boolean()
				.optional()
				.describe('true if the member may be shown in public lists'),
			default_lang: z
				.string()
				.regex(/^[a-z]{2}_[A-Z]{2}$/)
				.optional()
				.describe('Language, such as en_US or de_DE'),
			url: z
				.url({ protocol: /^https?$/ })
				.max(255)
				.optional()
				.describe('Website'),
			note_public: z
				.string()
				.optional()
				.describe('Note that can stand on the document'),
			note_private: z.string().optional().describe('Note for colleagues only'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			(value) =>
				Boolean(value.morphy === 'mor' ? value.company : value.lastname),
			'Give lastname for a person, or company for an organisation',
		),
	'members.get': z.strictObject({ id: whole.describe('Id from members.list') }),
	'members.update': z
		.strictObject({
			id: whole.describe('Id from members.list'),
			typeid: ref
				.optional()
				.describe('Id of the member type, from members.listTypes'),
			morphy: z
				.enum(['phy', 'mor'])
				.optional()
				.describe('phy for a person, mor for an organisation'),
			lastname: z
				.string()
				.optional()
				.describe('Last name. Needed for a person'),
			firstname: z.string().optional().describe('First name'),
			company: z
				.string()
				.optional()
				.describe('Name of the organisation. Needed for one'),
			civility_code: z
				.string()
				.optional()
				.describe(
					'Code of the title, from setup.listDictionary with civilities',
				),
			gender: z
				.enum(['man', 'woman', 'other'])
				.nullable()
				.optional()
				.describe('Gender. null empties it'),
			address: z
				.string()
				.nullable()
				.optional()
				.describe('Street and number. null empties it'),
			zip: z
				.string()
				.nullable()
				.optional()
				.describe('Postcode. null empties it'),
			town: z.string().nullable().optional().describe('Town. null empties it'),
			country_id: ref
				.nullable()
				.optional()
				.describe(
					'Id of the country, from setup.listDictionary with countries. null empties it',
				),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number at work. null empties it'),
			phone_perso: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number at home. null empties it'),
			phone_mobile: z
				.string()
				.nullable()
				.optional()
				.describe('Mobile number. null empties it'),
			birth: z.iso
				.date()
				.nullable()
				.optional()
				.describe('Birthday. null empties it'),
			public: z
				.boolean()
				.optional()
				.describe('true if the member may be shown in public lists'),
			default_lang: z
				.string()
				.regex(/^[a-z]{2}_[A-Z]{2}$/)
				.nullable()
				.optional()
				.describe('Language, such as en_US or de_DE. null empties it'),
			url: z
				.url({ protocol: /^https?$/ })
				.max(255)
				.nullable()
				.optional()
				.describe('Website. null empties it'),
			note_public: z
				.string()
				.nullable()
				.optional()
				.describe('Note that can stand on the document. null empties it'),
			note_private: z
				.string()
				.nullable()
				.optional()
				.describe('Note for colleagues only. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'members.updateLogin': z
		.strictObject({
			id: whole.describe('Id from members.list'),
			email: z
				.email()
				.nullable()
				.optional()
				.describe('Email address. null empties it'),
			login: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Name for the sign-in, which has to be unique. null empties it',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'members.setStatus': z.strictObject({
		id: whole.describe('Id from members.list'),
		state: z
			.enum(['active', 'ended', 'excluded'])
			.describe(
				'active confirms the member, ended is for one who left, excluded for one you threw out',
			),
	}),
	'members.delete': z.strictObject({
		id: whole.describe('Id from members.list'),
	}),
	'members.listSubscriptions': z.strictObject({
		id: whole.describe('Id from members.list'),
	}),
	'members.addSubscription': z
		.strictObject({
			id: whole.describe('Id from members.list'),
			start_date: z.iso.date().describe('First day it covers'),
			end_date: z.iso.date().describe('Last day it covers'),
			amount: z
				.number()
				.min(0)
				.describe(
					'What the member pays, in the main currency of your Dolibarr. 0 for nothing',
				),
			label: z.string().optional().describe('Text'),
		})
		.refine(
			(value) =>
				!value.start_date ||
				!value.end_date ||
				Date.parse(value.start_date) <= Date.parse(value.end_date),
			'start_date is after end_date',
		),
	'members.listTypes': z.strictObject({
		filter: filters('memberType')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment",
			),
		sort: names('memberType').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'categories.list': z.strictObject({
		filter: filters('category')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. type: 0 product, 1 supplier, 2 customer, 3 member, 4 contact, 6 project",
			),
		sort: names('category').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		type: z
			.enum(['customer', 'supplier', 'product', 'contact', 'member', 'project'])
			.optional()
			.describe('What the category sorts'),
	}),
	'categories.create': z.strictObject({
		label: z.string().min(1).describe('Name'),
		type: z
			.enum(['customer', 'supplier', 'product', 'contact', 'member'])
			.describe('What it sorts'),
		description: z.string().optional().describe('Description'),
		color: z
			.string()
			.regex(/^[0-9a-f]{6}$/i)
			.optional()
			.describe('Colour as six hexadecimal digits'),
		fk_parent: ref.optional().describe('Id of the category it is under'),
		position: z.number().int().min(0).optional().describe('Place in the list'),
		ref_ext: z.string().optional().describe('Reference in another system'),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
	}),
	'categories.get': z.strictObject({
		id: whole.describe('Id from categories.list'),
	}),
	'categories.update': z
		.strictObject({
			id: whole.describe('Id from categories.list'),
			label: z.string().min(1).optional().describe('Name'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Description. null empties it'),
			color: z
				.string()
				.regex(/^[0-9a-f]{6}$/i)
				.nullable()
				.optional()
				.describe('Colour as six hexadecimal digits. null empties it'),
			fk_parent: ref
				.nullable()
				.optional()
				.describe('Id of the category it is under. null empties it'),
			position: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Place in the list. null empties it'),
			ref_ext: z
				.string()
				.nullable()
				.optional()
				.describe('Reference in another system. null empties it'),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'categories.delete': z.strictObject({
		id: whole.describe('Id from categories.list'),
	}),
	'categories.listRecords': z.strictObject({
		id: whole.describe('Id from categories.list'),
		type: z
			.enum(['customer', 'supplier', 'product', 'contact', 'member', 'project'])
			.describe('What the category sorts'),
	}),
	'categories.listForRecord': z.strictObject({
		type: z
			.enum(['customer', 'supplier', 'product', 'member', 'project'])
			.describe('What the category sorts'),
		id: whole.describe('Id of the record'),
	}),
	'categories.addRecord': z.strictObject({
		id: whole.describe('Id from categories.list'),
		type: z
			.enum(['customer', 'supplier', 'product', 'contact', 'member'])
			.describe('What the category sorts'),
		object_id: whole.describe('Id of the record'),
	}),
	'categories.removeRecord': z.strictObject({
		id: whole.describe('Id from categories.list'),
		type: z
			.enum(['customer', 'supplier', 'product', 'contact', 'member'])
			.describe('What the category sorts'),
		object_id: whole.describe('Id of the record'),
	}),
	'documents.list': z.strictObject({
		record: z
			.enum([
				'thirdparty',
				'product',
				'proposal',
				'order',
				'invoice',
				'supplierInvoice',
				'supplierOrder',
				'shipment',
				'contract',
				'intervention',
				'project',
				'task',
				'ticket',
				'expenseReport',
				'leave',
				'member',
			])
			.describe('What kind of record it is'),
		id: whole.describe('Id of the record'),
	}),
	'documents.delete': z.strictObject({
		record: z
			.enum([
				'thirdparty',
				'product',
				'proposal',
				'order',
				'invoice',
				'supplierInvoice',
				'supplierOrder',
				'shipment',
				'contract',
				'intervention',
				'project',
				'task',
				'ticket',
				'expenseReport',
				'leave',
				'member',
			])
			.describe('What kind of record it is'),
		id: whole.describe('Id of the record'),
		name: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[^\\/\u0000-\u001f]+$/)
			.describe('Name of the file, from documents.list'),
	}),
	'documents.download': z.strictObject({
		record: z
			.enum([
				'thirdparty',
				'product',
				'proposal',
				'order',
				'invoice',
				'supplierInvoice',
				'supplierOrder',
				'shipment',
				'contract',
				'intervention',
				'project',
				'task',
				'ticket',
				'expenseReport',
				'leave',
				'member',
			])
			.describe('What kind of record it is'),
		id: whole.describe('Id of the record'),
		name: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[^\\/\u0000-\u001f]+$/)
			.describe('Name of the file, from documents.list'),
	}),
	'documents.upload': z.strictObject({
		record: z
			.enum([
				'thirdparty',
				'product',
				'proposal',
				'order',
				'invoice',
				'supplierInvoice',
				'supplierOrder',
				'shipment',
				'contract',
				'intervention',
				'project',
				'task',
				'ticket',
				'expenseReport',
				'leave',
				'member',
			])
			.describe('What it belongs to'),
		id: ref.describe('Id of the record'),
		file: FileInputSchema.describe('The file, up to 10 MB'),
		name: z
			.string()
			.min(1)
			.max(200)
			.regex(/^[^\\/\u0000-\u001f]+$/)
			.optional()
			.describe('Name to keep it under. Left out, its own'),
	}),
	'documents.buildPdf': z.strictObject({
		record: z
			.enum([
				'proposal',
				'order',
				'invoice',
				'shipment',
				'contract',
				'expenseReport',
			])
			.describe('What to make the PDF of'),
		id: ref.describe('Id of the record'),
		language: z
			.string()
			.regex(/^[a-z]{2}_[A-Z]{2}$/)
			.optional()
			.describe('Language, such as en_US or de_DE'),
		template: z
			.string()
			.regex(/^\w{1,64}$/)
			.optional()
			.describe('Name of the PDF template. Left out, the usual one'),
	}),
	'articles.list': z.strictObject({
		filter: filters('article')
			.optional()
			.describe(
				"Conditions that all have to hold. op: eq, ne, lt, lte, gt, gte, contains (part of a text, where Dolibarr lets _ ( ) ' and : stand for any one character), in (a list), isEmpty and isNotEmpty (no value). Upper and lower case count as the same. A time is in the time zone of the server, and a day means its first moment. status: 0 draft, 1 published, 9 withdrawn",
			),
		sort: names('article').optional().describe('Field to sort by'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc, or desc for the newest or highest first. Left out, asc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Records on one page. Left out, 100'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		category: ref
			.optional()
			.describe('Only records in this category, by id from categories.list'),
	}),
	'articles.create': z.strictObject({
		question: z.string().min(1).describe('Question'),
		answer: z.string().min(1).describe('Answer. HTML, or plain text'),
		lang: z
			.string()
			.regex(/^[a-z]{2}_[A-Z]{2}$/)
			.optional()
			.describe('Language, such as en_US or de_DE'),
		fk_c_ticket_category: ref
			.optional()
			.describe(
				'Id of the ticket group it is about, from setup.listDictionary with ticket_categories',
			),
		array_options: custom
			.optional()
			.describe(
				'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
			),
	}),
	'articles.get': z.strictObject({
		id: whole.describe('Id from articles.list'),
	}),
	'articles.update': z
		.strictObject({
			id: whole.describe('Id from articles.list'),
			question: z.string().min(1).optional().describe('Question'),
			answer: z
				.string()
				.min(1)
				.optional()
				.describe('Answer. HTML, or plain text'),
			lang: z
				.string()
				.regex(/^[a-z]{2}_[A-Z]{2}$/)
				.nullable()
				.optional()
				.describe('Language, such as en_US or de_DE. null empties it'),
			fk_c_ticket_category: ref
				.nullable()
				.optional()
				.describe(
					'Id of the ticket group it is about, from setup.listDictionary with ticket_categories. null empties it',
				),
			array_options: custom
				.optional()
				.describe(
					'Custom fields by name, from setup.listCustomFields. Fields not named stay. A date goes in as 2027-01-15 and comes out in seconds since 1970',
				),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'articles.delete': z.strictObject({
		id: whole.describe('Id from articles.list'),
	}),
	'articles.validate': z.strictObject({
		id: whole.describe('Id from articles.list'),
	}),
	'articles.cancel': z.strictObject({
		id: whole.describe('Id from articles.list'),
	}),
};

export const dolibarrEndpointOutputSchemas = {
	'users.me': z.looseObject({
		id: id,
		login: text.nullish(),
		lastname: text.nullish(),
		firstname: text.nullish(),
		email: text.nullish(),
		job: text.nullish(),
		office_phone: text.nullish(),
		user_mobile: text.nullish(),
		gender: text.nullish(),
		admin: flag.nullish(),
		employee: flag.nullish(),
		status: flag.nullish(),
		fk_user: id.nullish(),
		socid: id.nullish(),
		datec: text.nullish(),
	}),
	'users.list': z.looseObject({
		items: z.array(userReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'users.get': z.looseObject({
		id: id,
		login: text.nullish(),
		lastname: text.nullish(),
		firstname: text.nullish(),
		email: text.nullish(),
		job: text.nullish(),
		office_phone: text.nullish(),
		user_mobile: text.nullish(),
		gender: text.nullish(),
		admin: flag.nullish(),
		employee: flag.nullish(),
		status: flag.nullish(),
		fk_user: id.nullish(),
		socid: id.nullish(),
		datec: text.nullish(),
	}),
	'groups.list': z.looseObject({
		items: z.array(groupReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'groups.get': z.looseObject({
		id: id,
		name: text.nullish(),
		note: text.nullish(),
	}),
	'setup.getVersion': z.looseObject({ version: text }),
	'setup.getCompany': companyReply,
	'setup.listModules': z.looseObject({ items: z.array(text) }),
	'setup.listDictionary': z.looseObject({
		items: z.array(dictionaryReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'setup.listCustomFields': z.looseObject({ items: z.array(customFieldReply) }),
	'thirdparties.list': z.looseObject({
		items: z.array(thirdpartyReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'thirdparties.create': z.looseObject({ id: id }),
	'thirdparties.get': z.looseObject({
		id: id,
		name: text.nullish(),
		name_alias: text.nullish(),
		ref_ext: text.nullish(),
		status: flag.nullish(),
		client: count.nullish(),
		fournisseur: flag.nullish(),
		code_client: text.nullish(),
		code_fournisseur: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		country_code: text.nullish(),
		phone: text.nullish(),
		phone_mobile: text.nullish(),
		fax: text.nullish(),
		email: text.nullish(),
		url: text.nullish(),
		idprof1: text.nullish(),
		idprof2: text.nullish(),
		idprof3: text.nullish(),
		idprof4: text.nullish(),
		tva_intra: text.nullish(),
		typent_id: id.nullish(),
		effectif_id: id.nullish(),
		forme_juridique_code: text.nullish(),
		stcomm_id: id.nullish(),
		status_prospect_label: text.nullish(),
		parent: id.nullish(),
		default_lang: text.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		cond_reglement_supplier_id: id.nullish(),
		mode_reglement_supplier_id: id.nullish(),
		outstanding_limit: count.nullish(),
		order_min_amount: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		array_options: map.nullish(),
	}),
	'thirdparties.update': z.looseObject({
		id: id,
		name: text.nullish(),
		name_alias: text.nullish(),
		ref_ext: text.nullish(),
		status: flag.nullish(),
		client: count.nullish(),
		fournisseur: flag.nullish(),
		code_client: text.nullish(),
		code_fournisseur: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		country_code: text.nullish(),
		phone: text.nullish(),
		phone_mobile: text.nullish(),
		fax: text.nullish(),
		email: text.nullish(),
		url: text.nullish(),
		idprof1: text.nullish(),
		idprof2: text.nullish(),
		idprof3: text.nullish(),
		idprof4: text.nullish(),
		tva_intra: text.nullish(),
		typent_id: id.nullish(),
		effectif_id: id.nullish(),
		forme_juridique_code: text.nullish(),
		stcomm_id: id.nullish(),
		status_prospect_label: text.nullish(),
		parent: id.nullish(),
		default_lang: text.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		cond_reglement_supplier_id: id.nullish(),
		mode_reglement_supplier_id: id.nullish(),
		outstanding_limit: count.nullish(),
		order_min_amount: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		array_options: map.nullish(),
	}),
	'thirdparties.delete': changeReply,
	'thirdparties.merge': changeReply,
	'thirdparties.listRepresentatives': z.looseObject({
		items: z.array(userReply),
	}),
	'thirdparties.addRepresentative': changeReply,
	'thirdparties.removeRepresentative': changeReply,
	'thirdparties.getOutstanding': outstandingReply,
	'contacts.list': z.looseObject({
		items: z.array(contactReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'contacts.create': z.looseObject({ id: id }),
	'contacts.get': z.looseObject({
		id: id,
		lastname: text.nullish(),
		firstname: text.nullish(),
		civility_code: text.nullish(),
		socid: id.nullish(),
		socname: text.nullish(),
		poste: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		country_code: text.nullish(),
		email: text.nullish(),
		phone_pro: text.nullish(),
		phone_perso: text.nullish(),
		phone_mobile: text.nullish(),
		fax: text.nullish(),
		birthday: text.nullish(),
		status: flag.nullish(),
		priv: flag.nullish(),
		ref_ext: text.nullish(),
		default_lang: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		array_options: map.nullish(),
	}),
	'contacts.update': z.looseObject({
		id: id,
		lastname: text.nullish(),
		firstname: text.nullish(),
		civility_code: text.nullish(),
		socid: id.nullish(),
		socname: text.nullish(),
		poste: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		country_code: text.nullish(),
		email: text.nullish(),
		phone_pro: text.nullish(),
		phone_perso: text.nullish(),
		phone_mobile: text.nullish(),
		fax: text.nullish(),
		birthday: text.nullish(),
		status: flag.nullish(),
		priv: flag.nullish(),
		ref_ext: text.nullish(),
		default_lang: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		array_options: map.nullish(),
	}),
	'contacts.updateEmail': z.looseObject({
		id: id,
		lastname: text.nullish(),
		firstname: text.nullish(),
		civility_code: text.nullish(),
		socid: id.nullish(),
		socname: text.nullish(),
		poste: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		country_code: text.nullish(),
		email: text.nullish(),
		phone_pro: text.nullish(),
		phone_perso: text.nullish(),
		phone_mobile: text.nullish(),
		fax: text.nullish(),
		birthday: text.nullish(),
		status: flag.nullish(),
		priv: flag.nullish(),
		ref_ext: text.nullish(),
		default_lang: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		array_options: map.nullish(),
	}),
	'contacts.delete': changeReply,
	'products.list': z.looseObject({
		items: z.array(productReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'products.create': z.looseObject({ id: id }),
	'products.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		label: text.nullish(),
		type: count.nullish(),
		status: flag.nullish(),
		status_buy: flag.nullish(),
		description: text.nullish(),
		price: count.nullish(),
		price_ttc: count.nullish(),
		price_min: count.nullish(),
		price_base_type: text.nullish(),
		tva_tx: count.nullish(),
		cost_price: count.nullish(),
		pmp: count.nullish(),
		stock_reel: count.nullish(),
		seuil_stock_alerte: count.nullish(),
		desiredstock: count.nullish(),
		fk_default_warehouse: id.nullish(),
		barcode: text.nullish(),
		ref_ext: text.nullish(),
		url: text.nullish(),
		customcode: text.nullish(),
		country_id: id.nullish(),
		weight: count.nullish(),
		weight_units: count.nullish(),
		duration_value: count.nullish(),
		duration_unit: text.nullish(),
		finished: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		array_options: map.nullish(),
	}),
	'products.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		label: text.nullish(),
		type: count.nullish(),
		status: flag.nullish(),
		status_buy: flag.nullish(),
		description: text.nullish(),
		price: count.nullish(),
		price_ttc: count.nullish(),
		price_min: count.nullish(),
		price_base_type: text.nullish(),
		tva_tx: count.nullish(),
		cost_price: count.nullish(),
		pmp: count.nullish(),
		stock_reel: count.nullish(),
		seuil_stock_alerte: count.nullish(),
		desiredstock: count.nullish(),
		fk_default_warehouse: id.nullish(),
		barcode: text.nullish(),
		ref_ext: text.nullish(),
		url: text.nullish(),
		customcode: text.nullish(),
		country_id: id.nullish(),
		weight: count.nullish(),
		weight_units: count.nullish(),
		duration_value: count.nullish(),
		duration_unit: text.nullish(),
		finished: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		array_options: map.nullish(),
	}),
	'products.delete': changeReply,
	'products.getStock': stockReply,
	'products.listComponents': z.looseObject({ items: z.array(componentReply) }),
	'products.addComponent': changeReply,
	'products.removeComponent': changeReply,
	'products.listPurchasePrices': z.looseObject({
		items: z.array(purchasePriceReply),
	}),
	'products.setPurchasePrice': changeReply,
	'products.deletePurchasePrice': changeReply,
	'warehouses.list': z.looseObject({
		items: z.array(warehouseReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'warehouses.create': z.looseObject({ id: id }),
	'warehouses.get': z.looseObject({
		id: id,
		label: text.nullish(),
		lieu: text.nullish(),
		description: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		country_code: text.nullish(),
		phone: text.nullish(),
		fax: text.nullish(),
		status: count.nullish(),
		fk_parent: id.nullish(),
		fk_project: id.nullish(),
		array_options: map.nullish(),
	}),
	'warehouses.update': z.looseObject({
		id: id,
		label: text.nullish(),
		lieu: text.nullish(),
		description: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		country_code: text.nullish(),
		phone: text.nullish(),
		fax: text.nullish(),
		status: count.nullish(),
		fk_parent: id.nullish(),
		fk_project: id.nullish(),
		array_options: map.nullish(),
	}),
	'warehouses.delete': changeReply,
	'warehouses.listProducts': z.looseObject({
		items: z.array(productReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'stockMovements.list': z.looseObject({
		items: z.array(stockMovementReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'stockMovements.create': z.looseObject({ id: id }),
	'stockMovements.get': z.looseObject({
		id: id,
		product_id: id.nullish(),
		warehouse_id: id.nullish(),
		qty: count.nullish(),
		type: count.nullish(),
		price: count.nullish(),
		label: text.nullish(),
		inventorycode: text.nullish(),
		batch: text.nullish(),
		datem: text.nullish(),
		fk_user_author: id.nullish(),
		origin_type: text.nullish(),
		origin_id: id.nullish(),
	}),
	'proposals.list': z.looseObject({
		items: z.array(proposalReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'proposals.create': z.looseObject({ id: id }),
	'proposals.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_client: text.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		date: text.nullish(),
		fin_validite: text.nullish(),
		delivery_date: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		demand_reason_id: id.nullish(),
		availability_id: id.nullish(),
		shipping_method_id: id.nullish(),
		deposit_percent: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_validation: text.nullish(),
		user_author_id: id.nullish(),
		array_options: map.nullish(),
		lines: z.array(proposalLineReply).nullish(),
	}),
	'proposals.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_client: text.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		date: text.nullish(),
		fin_validite: text.nullish(),
		delivery_date: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		demand_reason_id: id.nullish(),
		availability_id: id.nullish(),
		shipping_method_id: id.nullish(),
		deposit_percent: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_validation: text.nullish(),
		user_author_id: id.nullish(),
		array_options: map.nullish(),
		lines: z.array(proposalLineReply).nullish(),
	}),
	'proposals.delete': changeReply,
	'proposals.addLine': z.looseObject({ id: id }),
	'proposals.updateLine': changeReply,
	'proposals.deleteLine': changeReply,
	'proposals.validate': changeReply,
	'proposals.setToDraft': changeReply,
	'proposals.close': changeReply,
	'proposals.setInvoiced': changeReply,
	'orders.list': z.looseObject({
		items: z.array(orderReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'orders.create': z.looseObject({ id: id }),
	'orders.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_client: text.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		billed: flag.nullish(),
		date: text.nullish(),
		delivery_date: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		demand_reason_id: id.nullish(),
		availability_id: id.nullish(),
		shipping_method_id: id.nullish(),
		warehouse_id: id.nullish(),
		fk_account: id.nullish(),
		deposit_percent: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		user_author_id: id.nullish(),
		array_options: map.nullish(),
		lines: z.array(orderLineReply).nullish(),
	}),
	'orders.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_client: text.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		billed: flag.nullish(),
		date: text.nullish(),
		delivery_date: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		demand_reason_id: id.nullish(),
		availability_id: id.nullish(),
		shipping_method_id: id.nullish(),
		warehouse_id: id.nullish(),
		fk_account: id.nullish(),
		deposit_percent: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		user_author_id: id.nullish(),
		array_options: map.nullish(),
		lines: z.array(orderLineReply).nullish(),
	}),
	'orders.delete': changeReply,
	'orders.addLine': z.looseObject({ id: id }),
	'orders.updateLine': changeReply,
	'orders.deleteLine': changeReply,
	'orders.createFromProposal': z.looseObject({ id: id }),
	'orders.validate': changeReply,
	'orders.setToDraft': changeReply,
	'orders.close': changeReply,
	'orders.reopen': changeReply,
	'orders.setInvoiced': changeReply,
	'invoices.list': z.looseObject({
		items: z.array(invoiceReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'invoices.create': z.looseObject({ id: id }),
	'invoices.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_client: text.nullish(),
		type: count.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		paye: flag.nullish(),
		date: text.nullish(),
		date_lim_reglement: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		totalpaid: count.nullish(),
		remaintopay: count.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		fk_account: id.nullish(),
		close_code: text.nullish(),
		close_note: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		fk_user_author: id.nullish(),
		array_options: map.nullish(),
		lines: z.array(invoiceLineReply).nullish(),
	}),
	'invoices.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_client: text.nullish(),
		type: count.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		paye: flag.nullish(),
		date: text.nullish(),
		date_lim_reglement: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		totalpaid: count.nullish(),
		remaintopay: count.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		fk_account: id.nullish(),
		close_code: text.nullish(),
		close_note: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		fk_user_author: id.nullish(),
		array_options: map.nullish(),
		lines: z.array(invoiceLineReply).nullish(),
	}),
	'invoices.delete': changeReply,
	'invoices.addLine': z.looseObject({ id: id }),
	'invoices.updateLine': changeReply,
	'invoices.deleteLine': changeReply,
	'invoices.createFromOrder': z.looseObject({ id: id }),
	'invoices.validate': changeReply,
	'invoices.setToDraft': changeReply,
	'invoices.markPaid': changeReply,
	'invoices.markUnpaid': changeReply,
	'invoices.listPayments': z.looseObject({ items: z.array(paymentReply) }),
	'invoices.addPayment': z.looseObject({ id: id }),
	'supplierInvoices.list': z.looseObject({
		items: z.array(supplierInvoiceReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'supplierInvoices.create': z.looseObject({ id: id }),
	'supplierInvoices.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_supplier: text.nullish(),
		label: text.nullish(),
		type: count.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		paye: flag.nullish(),
		date: text.nullish(),
		date_echeance: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		close_code: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		array_options: map.nullish(),
		lines: z.array(supplierInvoiceLineReply).nullish(),
	}),
	'supplierInvoices.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_supplier: text.nullish(),
		label: text.nullish(),
		type: count.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		paye: flag.nullish(),
		date: text.nullish(),
		date_echeance: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		close_code: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		date_modification: text.nullish(),
		array_options: map.nullish(),
		lines: z.array(supplierInvoiceLineReply).nullish(),
	}),
	'supplierInvoices.delete': changeReply,
	'supplierInvoices.addLine': z.looseObject({ id: id }),
	'supplierInvoices.updateLine': changeReply,
	'supplierInvoices.deleteLine': changeReply,
	'supplierInvoices.validate': changeReply,
	'supplierInvoices.setToDraft': changeReply,
	'supplierInvoices.markPaid': changeReply,
	'supplierInvoices.markUnpaid': changeReply,
	'supplierInvoices.listPayments': z.looseObject({
		items: z.array(paymentReply),
	}),
	'supplierInvoices.addPayment': z.looseObject({ id: id }),
	'supplierOrders.list': z.looseObject({
		items: z.array(supplierOrderReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'supplierOrders.create': z.looseObject({ id: id }),
	'supplierOrders.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		socid: id.nullish(),
		ref_supplier: text.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		billed: flag.nullish(),
		date_commande: text.nullish(),
		delivery_date: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		fk_account: id.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		user_author_id: id.nullish(),
		array_options: map.nullish(),
		lines: z.array(supplierOrderLineReply).nullish(),
	}),
	'supplierOrders.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		socid: id.nullish(),
		ref_supplier: text.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		billed: flag.nullish(),
		date_commande: text.nullish(),
		delivery_date: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		cond_reglement_id: id.nullish(),
		mode_reglement_id: id.nullish(),
		fk_account: id.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		user_author_id: id.nullish(),
		array_options: map.nullish(),
		lines: z.array(supplierOrderLineReply).nullish(),
	}),
	'supplierOrders.delete': changeReply,
	'supplierOrders.addLine': z.looseObject({ id: id }),
	'supplierOrders.validate': changeReply,
	'supplierOrders.approve': changeReply,
	'supplierOrders.markOrdered': changeReply,
	'supplierOrders.receive': changeReply,
	'shipments.list': z.looseObject({
		items: z.array(shipmentReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'shipments.create': z.looseObject({ id: id }),
	'shipments.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_customer: text.nullish(),
		fk_project: id.nullish(),
		origin_type: text.nullish(),
		origin_id: id.nullish(),
		status: count.nullish(),
		billed: flag.nullish(),
		date_shipping: text.nullish(),
		date_delivery: text.nullish(),
		shipping_method_id: id.nullish(),
		tracking_number: text.nullish(),
		trueWeight: count.nullish(),
		weight_units: count.nullish(),
		trueHeight: count.nullish(),
		trueWidth: count.nullish(),
		trueDepth: count.nullish(),
		size_units: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		array_options: map.nullish(),
		lines: z.array(shipmentLineReply).nullish(),
	}),
	'shipments.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_customer: text.nullish(),
		fk_project: id.nullish(),
		origin_type: text.nullish(),
		origin_id: id.nullish(),
		status: count.nullish(),
		billed: flag.nullish(),
		date_shipping: text.nullish(),
		date_delivery: text.nullish(),
		shipping_method_id: id.nullish(),
		tracking_number: text.nullish(),
		trueWeight: count.nullish(),
		weight_units: count.nullish(),
		trueHeight: count.nullish(),
		trueWidth: count.nullish(),
		trueDepth: count.nullish(),
		size_units: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_creation: text.nullish(),
		array_options: map.nullish(),
		lines: z.array(shipmentLineReply).nullish(),
	}),
	'shipments.delete': changeReply,
	'shipments.validate': changeReply,
	'shipments.close': changeReply,
	'contracts.list': z.looseObject({
		items: z.array(contractReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'contracts.create': z.looseObject({ id: id }),
	'contracts.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_customer: text.nullish(),
		ref_supplier: text.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		date_contrat: text.nullish(),
		commercial_signature_id: id.nullish(),
		commercial_suivi_id: id.nullish(),
		nbofserviceswait: count.nullish(),
		nbofservicesopened: count.nullish(),
		nbofservicesexpired: count.nullish(),
		nbofservicesclosed: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		array_options: map.nullish(),
		lines: z.array(contractLineReply).nullish(),
	}),
	'contracts.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_customer: text.nullish(),
		ref_supplier: text.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		date_contrat: text.nullish(),
		commercial_signature_id: id.nullish(),
		commercial_suivi_id: id.nullish(),
		nbofserviceswait: count.nullish(),
		nbofservicesopened: count.nullish(),
		nbofservicesexpired: count.nullish(),
		nbofservicesclosed: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		array_options: map.nullish(),
		lines: z.array(contractLineReply).nullish(),
	}),
	'contracts.delete': changeReply,
	'contracts.addLine': z.looseObject({ id: id }),
	'contracts.updateLine': changeReply,
	'contracts.deleteLine': changeReply,
	'contracts.activateLine': changeReply,
	'contracts.deactivateLine': changeReply,
	'contracts.validate': changeReply,
	'contracts.close': changeReply,
	'interventions.list': z.looseObject({
		items: z.array(interventionReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'interventions.create': z.looseObject({ id: id }),
	'interventions.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_client: text.nullish(),
		description: text.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		dateo: text.nullish(),
		datee: text.nullish(),
		duration: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		datec: text.nullish(),
		user_author_id: id.nullish(),
		array_options: map.nullish(),
		lines: z.array(interventionLineReply).nullish(),
	}),
	'interventions.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		socid: id.nullish(),
		ref_client: text.nullish(),
		description: text.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		dateo: text.nullish(),
		datee: text.nullish(),
		duration: count.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		datec: text.nullish(),
		user_author_id: id.nullish(),
		array_options: map.nullish(),
		lines: z.array(interventionLineReply).nullish(),
	}),
	'interventions.delete': changeReply,
	'interventions.addLine': z.looseObject({ id: id }),
	'interventions.updateLine': changeReply,
	'interventions.deleteLine': changeReply,
	'interventions.validate': changeReply,
	'interventions.setToDraft': changeReply,
	'interventions.close': changeReply,
	'projects.list': z.looseObject({
		items: z.array(projectReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'projects.create': z.looseObject({ id: id }),
	'projects.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		socid: id.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		public: flag.nullish(),
		date_start: text.nullish(),
		date_end: text.nullish(),
		opp_status: count.nullish(),
		opp_percent: count.nullish(),
		opp_amount: count.nullish(),
		budget_amount: count.nullish(),
		usage_opportunity: flag.nullish(),
		usage_task: flag.nullish(),
		usage_bill_time: flag.nullish(),
		location: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_c: text.nullish(),
		date_m: text.nullish(),
		array_options: map.nullish(),
	}),
	'projects.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		socid: id.nullish(),
		fk_project: id.nullish(),
		status: count.nullish(),
		public: flag.nullish(),
		date_start: text.nullish(),
		date_end: text.nullish(),
		opp_status: count.nullish(),
		opp_percent: count.nullish(),
		opp_amount: count.nullish(),
		budget_amount: count.nullish(),
		usage_opportunity: flag.nullish(),
		usage_task: flag.nullish(),
		usage_bill_time: flag.nullish(),
		location: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_c: text.nullish(),
		date_m: text.nullish(),
		array_options: map.nullish(),
	}),
	'projects.delete': changeReply,
	'projects.validate': changeReply,
	'projects.listTime': z.looseObject({
		items: z.array(timeEntryReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'tasks.list': z.looseObject({
		items: z.array(taskReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'tasks.create': z.looseObject({ id: id }),
	'tasks.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		label: text.nullish(),
		description: text.nullish(),
		fk_project: id.nullish(),
		fk_task_parent: id.nullish(),
		status: count.nullish(),
		date_start: text.nullish(),
		date_end: text.nullish(),
		planned_workload: count.nullish(),
		duration_effective: count.nullish(),
		progress: count.nullish(),
		priority: count.nullish(),
		budget_amount: count.nullish(),
		billable: flag.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_c: text.nullish(),
		array_options: map.nullish(),
	}),
	'tasks.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		label: text.nullish(),
		description: text.nullish(),
		fk_project: id.nullish(),
		fk_task_parent: id.nullish(),
		status: count.nullish(),
		date_start: text.nullish(),
		date_end: text.nullish(),
		planned_workload: count.nullish(),
		duration_effective: count.nullish(),
		progress: count.nullish(),
		priority: count.nullish(),
		budget_amount: count.nullish(),
		billable: flag.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_c: text.nullish(),
		array_options: map.nullish(),
	}),
	'tasks.delete': changeReply,
	'tasks.listTime': z.looseObject({ items: z.array(timeEntryReply) }),
	'tasks.addTime': changeReply,
	'tasks.updateTime': changeReply,
	'tasks.deleteTime': changeReply,
	'recordContacts.list': z.looseObject({ items: z.array(recordContactReply) }),
	'recordContacts.add': changeReply,
	'recordContacts.remove': changeReply,
	'tickets.list': z.looseObject({
		items: z.array(ticketReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'tickets.create': z.looseObject({ id: id }),
	'tickets.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		track_id: id.nullish(),
		subject: text.nullish(),
		message: text.nullish(),
		fk_soc: id.nullish(),
		fk_project: id.nullish(),
		fk_contract: id.nullish(),
		fk_user_create: id.nullish(),
		fk_user_assign: id.nullish(),
		status: count.nullish(),
		progress: count.nullish(),
		type_code: text.nullish(),
		type_label: text.nullish(),
		category_code: text.nullish(),
		category_label: text.nullish(),
		severity_code: text.nullish(),
		severity_label: text.nullish(),
		origin_email: text.nullish(),
		datec: text.nullish(),
		date_read: text.nullish(),
		date_close: text.nullish(),
		array_options: map.nullish(),
		messages: z.array(ticketMessageReply).nullish(),
	}),
	'tickets.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		track_id: id.nullish(),
		subject: text.nullish(),
		message: text.nullish(),
		fk_soc: id.nullish(),
		fk_project: id.nullish(),
		fk_contract: id.nullish(),
		fk_user_create: id.nullish(),
		fk_user_assign: id.nullish(),
		status: count.nullish(),
		progress: count.nullish(),
		type_code: text.nullish(),
		type_label: text.nullish(),
		category_code: text.nullish(),
		category_label: text.nullish(),
		severity_code: text.nullish(),
		severity_label: text.nullish(),
		origin_email: text.nullish(),
		datec: text.nullish(),
		date_read: text.nullish(),
		date_close: text.nullish(),
		array_options: map.nullish(),
		messages: z.array(ticketMessageReply).nullish(),
	}),
	'tickets.delete': changeReply,
	'tickets.addMessage': changeReply,
	'events.list': z.looseObject({
		items: z.array(eventReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'events.create': z.looseObject({ id: id }),
	'events.get': z.looseObject({
		id: id,
		type_code: text.nullish(),
		code: text.nullish(),
		label: text.nullish(),
		datep: text.nullish(),
		datef: text.nullish(),
		fulldayevent: flag.nullish(),
		percentage: count.nullish(),
		location: text.nullish(),
		note_private: text.nullish(),
		socid: id.nullish(),
		fk_project: id.nullish(),
		userownerid: count.nullish(),
		userassigned: z.array(count).nullish(),
		priority: count.nullish(),
		transparency: flag.nullish(),
		elementtype: text.nullish(),
		elementid: count.nullish(),
		authorid: count.nullish(),
		datec: text.nullish(),
		datem: text.nullish(),
		array_options: map.nullish(),
	}),
	'events.update': z.looseObject({
		id: id,
		type_code: text.nullish(),
		code: text.nullish(),
		label: text.nullish(),
		datep: text.nullish(),
		datef: text.nullish(),
		fulldayevent: flag.nullish(),
		percentage: count.nullish(),
		location: text.nullish(),
		note_private: text.nullish(),
		socid: id.nullish(),
		fk_project: id.nullish(),
		userownerid: count.nullish(),
		userassigned: z.array(count).nullish(),
		priority: count.nullish(),
		transparency: flag.nullish(),
		elementtype: text.nullish(),
		elementid: count.nullish(),
		authorid: count.nullish(),
		datec: text.nullish(),
		datem: text.nullish(),
		array_options: map.nullish(),
	}),
	'events.delete': changeReply,
	'bankAccounts.list': z.looseObject({
		items: z.array(bankAccountReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'bankAccounts.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		label: text.nullish(),
		type: count.nullish(),
		status: count.nullish(),
		currency_code: text.nullish(),
		bank: text.nullish(),
		country_code: text.nullish(),
		balance: count.nullish(),
		min_allowed: count.nullish(),
		min_desired: count.nullish(),
		rappro: flag.nullish(),
		comment: text.nullish(),
	}),
	'bankAccounts.getBalance': z.looseObject({ balance: count }),
	'bankAccounts.listLines': z.looseObject({ items: z.array(bankLineReply) }),
	'bankAccounts.addLine': z.looseObject({ id: id }),
	'bankAccounts.transfer': movedReply,
	'expenseReports.list': z.looseObject({
		items: z.array(expenseReportReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'expenseReports.create': z.looseObject({ id: id }),
	'expenseReports.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		status: count.nullish(),
		fk_user_author: id.nullish(),
		fk_user_validator: id.nullish(),
		date_debut: text.nullish(),
		date_fin: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		paid: flag.nullish(),
		detail_refuse: text.nullish(),
		detail_cancel: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_create: text.nullish(),
		lines: z.array(expenseLineReply).nullish(),
	}),
	'expenseReports.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		status: count.nullish(),
		fk_user_author: id.nullish(),
		fk_user_validator: id.nullish(),
		date_debut: text.nullish(),
		date_fin: text.nullish(),
		total_ht: count.nullish(),
		total_tva: count.nullish(),
		total_ttc: count.nullish(),
		multicurrency_code: text.nullish(),
		multicurrency_total_ht: count.nullish(),
		multicurrency_total_tva: count.nullish(),
		multicurrency_total_ttc: count.nullish(),
		paid: flag.nullish(),
		detail_refuse: text.nullish(),
		detail_cancel: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		date_create: text.nullish(),
		lines: z.array(expenseLineReply).nullish(),
	}),
	'expenseReports.delete': changeReply,
	'expenseReports.addLine': z.looseObject({ id: id }),
	'expenseReports.updateLine': changeReply,
	'expenseReports.deleteLine': changeReply,
	'expenseReports.validate': changeReply,
	'expenseReports.approve': changeReply,
	'expenseReports.refuse': changeReply,
	'expenseReports.setToDraft': changeReply,
	'expenseReports.cancel': changeReply,
	'expenseReports.markPaid': changeReply,
	'leave.list': z.looseObject({
		items: z.array(leaveReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'leave.create': z.looseObject({ id: id }),
	'leave.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		fk_user: id.nullish(),
		fk_type: id.nullish(),
		status: count.nullish(),
		date_debut: text.nullish(),
		date_fin: text.nullish(),
		halfday: count.nullish(),
		description: text.nullish(),
		fk_validator: id.nullish(),
		detail_refuse: text.nullish(),
		date_create: text.nullish(),
		array_options: map.nullish(),
	}),
	'leave.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		fk_user: id.nullish(),
		fk_type: id.nullish(),
		status: count.nullish(),
		date_debut: text.nullish(),
		date_fin: text.nullish(),
		halfday: count.nullish(),
		description: text.nullish(),
		fk_validator: id.nullish(),
		detail_refuse: text.nullish(),
		date_create: text.nullish(),
		array_options: map.nullish(),
	}),
	'leave.delete': changeReply,
	'leave.validate': changeReply,
	'leave.approve': changeReply,
	'leave.refuse': changeReply,
	'leave.cancel': changeReply,
	'leave.reopen': changeReply,
	'members.list': z.looseObject({
		items: z.array(memberReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'members.create': z.looseObject({ id: id }),
	'members.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		lastname: text.nullish(),
		firstname: text.nullish(),
		company: text.nullish(),
		civility_code: text.nullish(),
		gender: text.nullish(),
		morphy: text.nullish(),
		typeid: id.nullish(),
		type: text.nullish(),
		status: count.nullish(),
		login: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		phone_perso: text.nullish(),
		phone_mobile: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		birth: text.nullish(),
		socid: id.nullish(),
		public: flag.nullish(),
		url: text.nullish(),
		default_lang: text.nullish(),
		datefin: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		datec: text.nullish(),
		array_options: map.nullish(),
	}),
	'members.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		lastname: text.nullish(),
		firstname: text.nullish(),
		company: text.nullish(),
		civility_code: text.nullish(),
		gender: text.nullish(),
		morphy: text.nullish(),
		typeid: id.nullish(),
		type: text.nullish(),
		status: count.nullish(),
		login: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		phone_perso: text.nullish(),
		phone_mobile: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		birth: text.nullish(),
		socid: id.nullish(),
		public: flag.nullish(),
		url: text.nullish(),
		default_lang: text.nullish(),
		datefin: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		datec: text.nullish(),
		array_options: map.nullish(),
	}),
	'members.updateLogin': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		lastname: text.nullish(),
		firstname: text.nullish(),
		company: text.nullish(),
		civility_code: text.nullish(),
		gender: text.nullish(),
		morphy: text.nullish(),
		typeid: id.nullish(),
		type: text.nullish(),
		status: count.nullish(),
		login: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		phone_perso: text.nullish(),
		phone_mobile: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		birth: text.nullish(),
		socid: id.nullish(),
		public: flag.nullish(),
		url: text.nullish(),
		default_lang: text.nullish(),
		datefin: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		datec: text.nullish(),
		array_options: map.nullish(),
	}),
	'members.setStatus': z.looseObject({
		id: id,
		ref: text.nullish(),
		ref_ext: text.nullish(),
		lastname: text.nullish(),
		firstname: text.nullish(),
		company: text.nullish(),
		civility_code: text.nullish(),
		gender: text.nullish(),
		morphy: text.nullish(),
		typeid: id.nullish(),
		type: text.nullish(),
		status: count.nullish(),
		login: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		phone_perso: text.nullish(),
		phone_mobile: text.nullish(),
		address: text.nullish(),
		zip: text.nullish(),
		town: text.nullish(),
		country_id: id.nullish(),
		birth: text.nullish(),
		socid: id.nullish(),
		public: flag.nullish(),
		url: text.nullish(),
		default_lang: text.nullish(),
		datefin: text.nullish(),
		note_public: text.nullish(),
		note_private: text.nullish(),
		datec: text.nullish(),
		array_options: map.nullish(),
	}),
	'members.delete': changeReply,
	'members.listSubscriptions': z.looseObject({
		items: z.array(subscriptionReply),
	}),
	'members.addSubscription': z.looseObject({ id: id }),
	'members.listTypes': z.looseObject({
		items: z.array(memberTypeReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'categories.list': z.looseObject({
		items: z.array(categoryReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'categories.create': z.looseObject({ id: id }),
	'categories.get': z.looseObject({
		id: id,
		label: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		color: text.nullish(),
		fk_parent: id.nullish(),
		position: count.nullish(),
		ref_ext: text.nullish(),
		array_options: map.nullish(),
	}),
	'categories.update': z.looseObject({
		id: id,
		label: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		color: text.nullish(),
		fk_parent: id.nullish(),
		position: count.nullish(),
		ref_ext: text.nullish(),
		array_options: map.nullish(),
	}),
	'categories.delete': changeReply,
	'categories.listRecords': z.looseObject({
		items: z.array(z.looseObject({ id: id.nullish() })),
	}),
	'categories.listForRecord': z.looseObject({ items: z.array(categoryReply) }),
	'categories.addRecord': changeReply,
	'categories.removeRecord': changeReply,
	'documents.list': z.looseObject({ items: z.array(documentReply) }),
	'documents.delete': changeReply,
	'documents.download': FileOutputSchema,
	'documents.upload': z.looseObject({ name: text }),
	'documents.buildPdf': FileOutputSchema,
	'articles.list': z.looseObject({
		items: z.array(articleReply),
		page: count.nullish(),
		total: count.nullish(),
	}),
	'articles.create': z.looseObject({ id: id }),
	'articles.get': z.looseObject({
		id: id,
		ref: text.nullish(),
		question: text.nullish(),
		answer: text.nullish(),
		lang: text.nullish(),
		status: count.nullish(),
		url: text.nullish(),
		fk_c_ticket_category: id.nullish(),
		date_creation: text.nullish(),
		array_options: map.nullish(),
	}),
	'articles.update': z.looseObject({
		id: id,
		ref: text.nullish(),
		question: text.nullish(),
		answer: text.nullish(),
		lang: text.nullish(),
		status: count.nullish(),
		url: text.nullish(),
		fk_c_ticket_category: id.nullish(),
		date_creation: text.nullish(),
		array_options: map.nullish(),
	}),
	'articles.delete': changeReply,
	'articles.validate': changeReply,
	'articles.cancel': changeReply,
};
