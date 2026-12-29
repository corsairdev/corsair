import { z } from 'zod';
import { operation } from './operation';
import {
	AnimalEvent,
	CompleteResponseLetter,
	CosmeticEvent,
	CovidMirna,
	CovidSerologyTest,
	counts,
	Device510k,
	DeviceClassification,
	DeviceEvent,
	DevicePma,
	DeviceRecall,
	DeviceRegistration,
	DeviceUdi,
	DrugApproval,
	DrugEvent,
	DrugLabel,
	DrugNdc,
	DrugOrangeBook,
	DrugShortage,
	Enforcement,
	FoodEvent,
	HistoricalDocument,
	MentholSurvey,
	NdcMarketing,
	records,
	SmokefreeTraffic,
	Substance,
	search_after,
	TobaccoDigitalAd,
	TobaccoPreventionAd,
	TobaccoProblem,
	Unii,
} from './schemas';

// Every dataset takes the same inputs, so they are written once.
const words = z.string().trim().min(1);
const field = z
	.string()
	.regex(
		/^[A-Za-z0-9_.]+$/,
		'use a field name such as openfda.brand_name.exact',
	);
/** Quoted phrases, or a plus between two terms. Pluses come from the openFDA docs, where they are encoded spaces. A plus that starts a term stays. */
const phraseOrPlus = /"(?:[^"\\]|\\.)*"|(?<=[^\s+(:[{\\])\+(?=\S)/g;
/** A small operator before a bracket or a field. openFDA reads it as a word. */
const smallOperator = /(?:^|[\s()])(?:and|or|not)(?:\s*\(|\s+[+-]?[\w.]+:)/;
const search = words
	.transform((text) =>
		text.replace(phraseOrPlus, (part) => (part === '+' ? ' ' : part)),
	)
	.refine(
		(text) => !smallOperator.test(text.replace(phraseOrPlus, '""')),
		'write AND, OR and NOT in capitals',
	);
const paging = 'use skip or search_after, not both';

const operations = {
	'drugEvents.search': operation(
		'Search side effect and medication error reports for medicines (FAERS). A report does not prove that the medicine caused the reaction. Conditions on patient.drug fields can be met by different medicines of one report, so check each hit. serious is 1 for yes and 2 for no. patientonsetage is in the unit of patientonsetageunit (800 decades, 801 years, 802 months, 803 weeks, 804 days, 805 hours), patientweight in kilograms, and dose units are 001 kg, 002 g, 003 mg and 004 µg.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: patient.drug.medicinalproduct, patient.reaction.reactionmeddrapt, receivedate, serious, occurcountry.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DrugEvent),
		(query) => ({ path: '/drug/event.json', query }),
	),
	'drugEvents.count': operation(
		"Count side effect and medication error reports for medicines (FAERS), by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as patient.reaction.reactionmeddrapt.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/drug/event.json', query }),
	),
	'drugLabels.search': operation(
		'Search package inserts and labels of prescription and over-the-counter medicines. Records are long, so ask for a few at a time.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: openfda.brand_name, openfda.generic_name, indications_and_usage, warnings, drug_interactions, effective_time.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DrugLabel),
		(query) => ({ path: '/drug/label.json', query }),
	),
	'drugLabels.count': operation(
		"Count package inserts and labels of prescription and over-the-counter medicines, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as openfda.manufacturer_name.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/drug/label.json', query }),
	),
	'drugNdc.search': operation(
		'Search the National Drug Code directory: products, packages, labelers and active ingredients.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: product_ndc, brand_name, generic_name, labeler_name, route, marketing_category.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DrugNdc),
		(query) => ({ path: '/drug/ndc.json', query }),
	),
	'drugNdc.count': operation(
		"Count the National Drug Code directory: products, packages, labelers and active ingredients, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as dosage_form.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/drug/ndc.json', query }),
	),
	'drugEnforcement.search': operation(
		'Search medicine recall enforcement reports. Class I is the most serious.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: classification, reason_for_recall, recalling_firm, product_description, status, report_date.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(Enforcement),
		(query) => ({ path: '/drug/enforcement.json', query }),
	),
	'drugEnforcement.count': operation(
		"Count medicine recall enforcement reports, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as classification.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/drug/enforcement.json', query }),
	),
	'drugApprovals.search': operation(
		'Search most medicines approved since 1939 (Drugs@FDA), with their products and submissions.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: application_number, sponsor_name, products.brand_name, submissions.submission_status_date.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DrugApproval),
		(query) => ({ path: '/drug/drugsfda.json', query }),
	),
	'drugApprovals.count': operation(
		"Count most medicines approved since 1939 (Drugs@FDA), with their products and submissions, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by, such as sponsor_name. Text fields need .exact at the end to count whole phrases.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/drug/drugsfda.json', query }),
	),
	'drugShortages.search': operation(
		'Search current, resolved and discontinued medicine shortages.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: generic_name, status, therapeutic_category, company_name, update_date.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DrugShortage),
		(query) => ({ path: '/drug/shortages.json', query }),
	),
	'drugShortages.count': operation(
		"Count current, resolved and discontinued medicine shortages, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by, such as status. Text fields need .exact at the end to count whole phrases.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/drug/shortages.json', query }),
	),
	'drugOrangeBook.search': operation(
		'Search the Orange Book: approved products with their patents and exclusivity.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: products.brand_name, products.active_ingredients.name, patents.patent_number, approval_date.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DrugOrangeBook),
		(query) => ({ path: '/drug/orangebook.json', query }),
	),
	'drugOrangeBook.count': operation(
		"Count the Orange Book: approved products with their patents and exclusivity, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as products.dosage_form.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/drug/orangebook.json', query }),
	),
	'deviceEvents.search': operation(
		'Search medical device reports of injuries, deaths and malfunctions (MAUDE). A report does not prove that the device caused the event. patient_age and patient_weight name their unit in the text, such as 73 YR.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: device.brand_name, device.generic_name, event_type, date_received, product_problems.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DeviceEvent),
		(query) => ({ path: '/device/event.json', query }),
	),
	'deviceEvents.count': operation(
		"Count medical device reports of injuries, deaths and malfunctions (MAUDE), by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as event_type.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/device/event.json', query }),
	),
	'deviceClassifications.search': operation(
		'Search device types with their class, regulation number and medical specialty.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: device_name, device_class, product_code, regulation_number.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DeviceClassification),
		(query) => ({ path: '/device/classification.json', query }),
	),
	'deviceClassifications.count': operation(
		"Count device types with their class, regulation number and medical specialty, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as medical_specialty_description.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/device/classification.json', query }),
	),
	'device510k.search': operation(
		'Search 510(k) clearances of medical devices.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: applicant, device_name, k_number, decision_date, product_code.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(Device510k),
		(query) => ({ path: '/device/510k.json', query }),
	),
	'device510k.count': operation(
		"Count 510(k) clearances of medical devices, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as advisory_committee_description.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/device/510k.json', query }),
	),
	'deviceEnforcement.search': operation(
		'Search device recall enforcement reports. Class I is the most serious.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: classification, reason_for_recall, recalling_firm, product_description, status, report_date.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(Enforcement),
		(query) => ({ path: '/device/enforcement.json', query }),
	),
	'deviceEnforcement.count': operation(
		"Count device recall enforcement reports, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as classification.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/device/enforcement.json', query }),
	),
	'deviceRecalls.search': operation(
		'Search device recalls with their root cause and what the maker did.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: product_code, recalling_firm, root_cause_description, recall_status, event_date_initiated.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DeviceRecall),
		(query) => ({ path: '/device/recall.json', query }),
	),
	'deviceRecalls.count': operation(
		"Count device recalls with their root cause and what the maker did, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as root_cause_description.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/device/recall.json', query }),
	),
	'deviceRegistrations.search': operation(
		'Search device makers, their sites and the products they list.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: registration.name, registration.iso_country_code, products.product_code, proprietary_name.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DeviceRegistration),
		(query) => ({ path: '/device/registrationlisting.json', query }),
	),
	'deviceRegistrations.count': operation(
		"Count device makers, their sites and the products they list, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by, such as registration.iso_country_code. Text fields need .exact at the end to count whole phrases.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/device/registrationlisting.json', query }),
	),
	'deviceUdi.search': operation(
		'Search the device identification database (GUDID): one record for each device model. Sizes and storage limits have their unit next to them. The names and definitions in gmdn_terms belong to the GMDN Agency: using them in a product or to train AI needs its license.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: brand_name, company_name, identifiers.id, product_codes.code, mri_safety.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DeviceUdi),
		(query) => ({ path: '/device/udi.json', query }),
	),
	'deviceUdi.count': operation(
		"Count the device identification database (GUDID): one record for each device model, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as mri_safety.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/device/udi.json', query }),
	),
	'devicePma.search': operation(
		'Search premarket approvals of high-risk devices, with their supplements.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: pma_number, applicant, trade_name, product_code, decision_date.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(DevicePma),
		(query) => ({ path: '/device/pma.json', query }),
	),
	'devicePma.count': operation(
		"Count premarket approvals of high-risk devices, with their supplements, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as advisory_committee_description.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/device/pma.json', query }),
	),
	'covidSerologyTests.search': operation(
		'Search results of COVID-19 antibody tests that were checked in a government lab. days_from_symptom is in days.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: manufacturer, device, igg_result, antibody_truth.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(CovidSerologyTest),
		(query) => ({ path: '/device/covid19serology.json', query }),
	),
	'covidSerologyTests.count': operation(
		"Count results of COVID-19 antibody tests that were checked in a government lab, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as manufacturer.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/device/covid19serology.json', query }),
	),
	'foodEnforcement.search': operation(
		'Search food recall enforcement reports. Class I is the most serious.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: classification, reason_for_recall, recalling_firm, product_description, status, report_date.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(Enforcement),
		(query) => ({ path: '/food/enforcement.json', query }),
	),
	'foodEnforcement.count': operation(
		"Count food recall enforcement reports, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as classification.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/food/enforcement.json', query }),
	),
	'foodEvents.search': operation(
		'Search side effect and complaint reports for food, supplements and cosmetics (CAERS). A report does not prove that the product caused the reaction. consumer.age is in the unit of consumer.age_unit.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: products.name_brand, products.industry_name, reactions, outcomes, date_started.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(FoodEvent),
		(query) => ({ path: '/food/event.json', query }),
	),
	'foodEvents.count': operation(
		"Count side effect and complaint reports for food, supplements and cosmetics (CAERS), by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as reactions.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/food/event.json', query }),
	),
	'cosmeticEvents.search': operation(
		'Search side effect reports for cosmetics. A report does not prove that the product caused the reaction. patient.age is in the unit of patient.age_unit.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: products.product_name, reactions, outcomes, latest_received_date.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(CosmeticEvent),
		(query) => ({ path: '/cosmetic/event.json', query }),
	),
	'cosmeticEvents.count': operation(
		"Count side effect reports for cosmetics, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as reactions.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/cosmetic/event.json', query }),
	),
	'animalEvents.search': operation(
		'Search side effect reports for animal medicines and devices. A report does not prove that the product caused the reaction. Age, weight and duration each have their unit next to them.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: animal.species, drug.active_ingredients.name, reaction.veddra_term_name, original_receive_date.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(AnimalEvent),
		(query) => ({ path: '/animalandveterinary/event.json', query }),
	),
	'animalEvents.count': operation(
		"Count side effect reports for animal medicines and devices, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by, such as animal.species. Text fields need .exact at the end to count whole phrases.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/animalandveterinary/event.json', query }),
	),
	'tobaccoProblems.search': operation(
		'Search reports of health or product problems with tobacco and vaping products.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: tobacco_products, reported_health_problems, date_submitted.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(TobaccoProblem),
		(query) => ({ path: '/tobacco/problem.json', query }),
	),
	'tobaccoProblems.count': operation(
		"Count reports of health or product problems with tobacco and vaping products, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as tobacco_products.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/tobacco/problem.json', query }),
	),
	'completeResponseLetters.search': operation(
		'Search letters in which FDA declined to approve a medicine as submitted, with their full text.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: company_name, letter_date, letter_type, application_number, text.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(CompleteResponseLetter),
		(query) => ({ path: '/transparency/crl.json', query }),
	),
	'completeResponseLetters.count': operation(
		"Count letters in which FDA declined to approve a medicine as submitted, with their full text, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by, such as letter_year. Text fields need .exact at the end to count whole phrases.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/transparency/crl.json', query }),
	),
	'substances.search': operation(
		'Search the substance registry: names, codes, structures and relationships of ingredients. A code of type SUPERSEDED was replaced by another one. molecular_weight is in grams per mole, and amounts have their unit next to them.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: names.name, unii, substance_class, codes.code.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(Substance),
		(query) => ({ path: '/other/substance.json', query }),
	),
	'substances.count': operation(
		"Count the substance registry: names, codes, structures and relationships of ingredients, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by, such as substance_class. Text fields need .exact at the end to count whole phrases.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/other/substance.json', query }),
	),
	'unii.search': operation(
		'Search ingredient names with their UNII code.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: unii, substance_name.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(Unii),
		(query) => ({ path: '/other/unii.json', query }),
	),
	'unii.count': operation(
		"Count ingredient names with their UNII code, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as substance_name.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/other/unii.json', query }),
	),
	'ndcMarketing.search': operation(
		'Search package codes with their marketing dates and billing unit (NSDE).',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: package_ndc11, proprietary_name, marketing_category, marketing_start_date.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(NdcMarketing),
		(query) => ({ path: '/other/nsde.json', query }),
	),
	'ndcMarketing.count': operation(
		"Count package codes with their marketing dates and billing unit (NSDE), by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by, such as dosage_form. Text fields need .exact at the end to count whole phrases.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/other/nsde.json', query }),
	),
	'historicalDocuments.search': operation(
		'Search the text of FDA press releases and other historical documents. Records hold the whole text.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: doc_type, year, text.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(HistoricalDocument),
		(query) => ({ path: '/other/historicaldocument.json', query }),
	),
	'historicalDocuments.count': operation(
		"Count the text of FDA press releases and other historical documents, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by, such as year. Text fields need .exact at the end to count whole phrases.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/other/historicaldocument.json', query }),
	),
	'tobaccoDigitalAds.search': operation(
		'Search a study of how much attention digital anti-tobacco ads get.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: ad_number, channel_or_format.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(TobaccoDigitalAd),
		(query) => ({ path: '/research/tobaccodigitalads.json', query }),
	),
	'tobaccoDigitalAds.count': operation(
		"Count a study of how much attention digital anti-tobacco ads get, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as channel_or_format.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/research/tobaccodigitalads.json', query }),
	),
	'tobaccoPreventionAds.search': operation(
		'Search a study of how people rate anti-tobacco ads. Records are long, so ask for a few at a time.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: study_name, age_group, gender.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(TobaccoPreventionAd),
		(query) => ({ path: '/research/tobaccopreventionads.json', query }),
	),
	'tobaccoPreventionAds.count': operation(
		"Count a study of how people rate anti-tobacco ads, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as study_name.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/research/tobaccopreventionads.json', query }),
	),
	'mentholSurvey.search': operation(
		'Search a survey on smoking, vaping and menthol, one record for each person. current_use is the number of days in the past 30 days, and times_quit counts the past 12 months.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: age_group, current_use.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(MentholSurvey),
		(query) => ({ path: '/research/tobaccoharmmenthol.json', query }),
	),
	'mentholSurvey.count': operation(
		"Count a survey on smoking, vaping and menthol, one record for each person, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as relative_addiction_menthol.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/research/tobaccoharmmenthol.json', query }),
	),
	'smokefreeTraffic.search': operation(
		'Search visits to the Smokefree.gov websites by where they came from.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: metric, traffic_referral_group.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(SmokefreeTraffic),
		(query) => ({ path: '/research/tobaccosmokefree.json', query }),
	),
	'smokefreeTraffic.count': operation(
		"Count visits to the Smokefree.gov websites by where they came from, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as metric.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/research/tobaccosmokefree.json', query }),
	),
	'covidMirna.search': operation(
		'Search lab measurements of microRNA and proteins in COVID-19 patients. age is in years. One record is about 250 KB, so ask for one or two.',
		z
			.strictObject({
				search: search
					.optional()
					.describe(
						'Which records to return. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals. Useful fields: severity, sex, age.',
					),
				sort: z
					.string()
					.regex(
						/^[A-Za-z0-9_.]+:(?:asc|desc)$/,
						'write field:asc or field:desc',
					)
					.optional()
					.describe(
						'Order, as field:asc or field:desc. Date and code fields work, text fields need .exact.',
					),
				limit: z
					.number()
					.int()
					.min(1)
					.max(1000)
					.optional()
					.describe(
						'How many records to return, up to 1000. openFDA returns 1 without it.',
					),
				skip: z
					.number()
					.int()
					.min(0)
					.max(25000)
					.optional()
					.describe(
						'How many records to skip, up to 25000. To go further, start without skip and follow search_after.',
					),
				search_after: words
					.optional()
					.describe(
						'The search_after value of the last reply, for the next page. Replies to a call with a skip above 0 have none. Keep search, sort and limit the same.',
					),
			})
			.refine((a) => a.skip === undefined || a.search_after === undefined, {
				message: paging,
				path: ['skip'],
			}),
		records(CovidMirna),
		(query) => ({ path: '/research/covidmirnaandproteomics.json', query }),
	),
	'covidMirna.count': operation(
		"Count lab measurements of microRNA and proteins in COVID-19 patients, by the values of one field, most frequent first. A date field gives one count for each day. Only the top values come back, so don't add them up for a total: meta.results.total of a search has it.",
		z.strictObject({
			count: field.describe(
				'The field to count by. Add .exact to count whole phrases instead of single words, such as severity.exact.',
			),
			search: search
				.optional()
				.describe(
					'Count only the records that match. Write field:term, field:"exact phrase" or field:[20240101 TO 20241231], and join terms with AND, OR and NOT in capitals. Terms with only a space between them match either one, so always write AND. Put a value of several words in quotes. Fields with .exact at the end mind capitals.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(999)
				.optional()
				.describe(
					'How many values to return, up to 999. openFDA returns the 100 most frequent without it.',
				),
		}),
		counts,
		(query) => ({ path: '/research/covidmirnaandproteomics.json', query }),
	),
};

export const openfdaEndpoints = {
	drugEvents: {
		search: operations['drugEvents.search'].endpoint,
		count: operations['drugEvents.count'].endpoint,
	},
	drugLabels: {
		search: operations['drugLabels.search'].endpoint,
		count: operations['drugLabels.count'].endpoint,
	},
	drugNdc: {
		search: operations['drugNdc.search'].endpoint,
		count: operations['drugNdc.count'].endpoint,
	},
	drugEnforcement: {
		search: operations['drugEnforcement.search'].endpoint,
		count: operations['drugEnforcement.count'].endpoint,
	},
	drugApprovals: {
		search: operations['drugApprovals.search'].endpoint,
		count: operations['drugApprovals.count'].endpoint,
	},
	drugShortages: {
		search: operations['drugShortages.search'].endpoint,
		count: operations['drugShortages.count'].endpoint,
	},
	drugOrangeBook: {
		search: operations['drugOrangeBook.search'].endpoint,
		count: operations['drugOrangeBook.count'].endpoint,
	},
	deviceEvents: {
		search: operations['deviceEvents.search'].endpoint,
		count: operations['deviceEvents.count'].endpoint,
	},
	deviceClassifications: {
		search: operations['deviceClassifications.search'].endpoint,
		count: operations['deviceClassifications.count'].endpoint,
	},
	device510k: {
		search: operations['device510k.search'].endpoint,
		count: operations['device510k.count'].endpoint,
	},
	deviceEnforcement: {
		search: operations['deviceEnforcement.search'].endpoint,
		count: operations['deviceEnforcement.count'].endpoint,
	},
	deviceRecalls: {
		search: operations['deviceRecalls.search'].endpoint,
		count: operations['deviceRecalls.count'].endpoint,
	},
	deviceRegistrations: {
		search: operations['deviceRegistrations.search'].endpoint,
		count: operations['deviceRegistrations.count'].endpoint,
	},
	deviceUdi: {
		search: operations['deviceUdi.search'].endpoint,
		count: operations['deviceUdi.count'].endpoint,
	},
	devicePma: {
		search: operations['devicePma.search'].endpoint,
		count: operations['devicePma.count'].endpoint,
	},
	covidSerologyTests: {
		search: operations['covidSerologyTests.search'].endpoint,
		count: operations['covidSerologyTests.count'].endpoint,
	},
	foodEnforcement: {
		search: operations['foodEnforcement.search'].endpoint,
		count: operations['foodEnforcement.count'].endpoint,
	},
	foodEvents: {
		search: operations['foodEvents.search'].endpoint,
		count: operations['foodEvents.count'].endpoint,
	},
	cosmeticEvents: {
		search: operations['cosmeticEvents.search'].endpoint,
		count: operations['cosmeticEvents.count'].endpoint,
	},
	animalEvents: {
		search: operations['animalEvents.search'].endpoint,
		count: operations['animalEvents.count'].endpoint,
	},
	tobaccoProblems: {
		search: operations['tobaccoProblems.search'].endpoint,
		count: operations['tobaccoProblems.count'].endpoint,
	},
	completeResponseLetters: {
		search: operations['completeResponseLetters.search'].endpoint,
		count: operations['completeResponseLetters.count'].endpoint,
	},
	substances: {
		search: operations['substances.search'].endpoint,
		count: operations['substances.count'].endpoint,
	},
	unii: {
		search: operations['unii.search'].endpoint,
		count: operations['unii.count'].endpoint,
	},
	ndcMarketing: {
		search: operations['ndcMarketing.search'].endpoint,
		count: operations['ndcMarketing.count'].endpoint,
	},
	historicalDocuments: {
		search: operations['historicalDocuments.search'].endpoint,
		count: operations['historicalDocuments.count'].endpoint,
	},
	tobaccoDigitalAds: {
		search: operations['tobaccoDigitalAds.search'].endpoint,
		count: operations['tobaccoDigitalAds.count'].endpoint,
	},
	tobaccoPreventionAds: {
		search: operations['tobaccoPreventionAds.search'].endpoint,
		count: operations['tobaccoPreventionAds.count'].endpoint,
	},
	mentholSurvey: {
		search: operations['mentholSurvey.search'].endpoint,
		count: operations['mentholSurvey.count'].endpoint,
	},
	smokefreeTraffic: {
		search: operations['smokefreeTraffic.search'].endpoint,
		count: operations['smokefreeTraffic.count'].endpoint,
	},
	covidMirna: {
		search: operations['covidMirna.search'].endpoint,
		count: operations['covidMirna.count'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type OpenFdaEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type OpenFdaEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const openfdaEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const openfdaEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const openfdaEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const openfdaEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
