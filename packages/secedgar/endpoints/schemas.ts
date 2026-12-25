import { z } from 'zod';

// Companies fill in different fields, and the SEC leaves many of them empty.
export const text = z.string().nullish();
const amount = z.number().nullish();
const flag = z.union([z.number(), z.boolean()]).nullish();
const address = z
	.looseObject({
		street1: text,
		street2: text,
		city: text,
		stateOrCountry: text,
		stateOrCountryDescription: text,
		zipCode: text,
		country: text,
		countryCode: text,
	})
	.nullish();
const value = z.looseObject({
	start: text,
	end: text,
	val: z.union([z.number(), z.string()]).nullish(),
	accn: text,
	fy: amount,
	fp: text,
	form: text,
	filed: text,
	frame: text,
});
const units = z.record(z.string(), value.array());
const fact = z.looseObject({ label: text, description: text, units });
const texts = z.string().nullable().array().nullish();
const buckets = z
	.looseObject({
		sum_other_doc_count: amount,
		buckets: z.looseObject({ key: z.string(), doc_count: z.number() }).array(),
	})
	.nullish();
const olderFile = z.looseObject({
	name: z.string(),
	filingCount: amount,
	filingFrom: text,
	filingTo: text,
});

export const Tickers = z.record(
	z.string(),
	z.looseObject({ cik_str: z.number(), ticker: z.string(), title: z.string() }),
);
export const Found = z.object({
	note: text,
	total: z.number(),
	companies: z
		.object({ cik: z.number(), ticker: z.string(), title: z.string() })
		.array(),
});
export const Company = z.looseObject({
	cik: z.string(),
	name: z.string(),
	entityType: text,
	sic: text,
	sicDescription: text,
	ownerOrg: text,
	tickers: texts,
	exchanges: texts,
	ein: text,
	lei: text,
	description: text,
	website: text,
	investorWebsite: text,
	category: text,
	fiscalYearEnd: text,
	stateOfIncorporation: text,
	stateOfIncorporationDescription: text,
	addresses: z.looseObject({ mailing: address, business: address }).nullish(),
	phone: text,
	flags: text,
	formerNames: z
		.looseObject({ name: text, from: text, to: text })
		.array()
		.nullish(),
	insiderTransactionForOwnerExists: flag,
	insiderTransactionForIssuerExists: flag,
});
// The SEC sends a table as one list for each column.
export const Columns = z
	.looseObject({
		accessionNumber: z.string().array(),
		form: z.string().array(),
		filingDate: z.string().array(),
		primaryDocument: z.string().array(),
	})
	.catchall(z.union([z.string(), z.number(), z.null()]).array());
export const Submissions = z.looseObject({
	filings: z.looseObject({ recent: Columns, files: olderFile.array() }),
});
export const FilingList = z.object({
	note: text,
	total: z.number(),
	filings: z
		.looseObject({
			accessionNumber: z.string(),
			form: z.string(),
			filingDate: z.string(),
			reportDate: text,
			acceptanceDateTime: text,
			items: text,
			size: amount,
			primaryDocument: text,
			primaryDocDescription: text,
			url: z.string(),
		})
		.array(),
	older_files: olderFile.array().optional(),
});
export const SearchPage = z.looseObject({
	note: text,
	hits: z.looseObject({
		total: z.looseObject({ value: z.number(), relation: text }),
		hits: z
			.looseObject({
				_id: z.string(),
				_score: amount,
				_source: z.looseObject({
					adsh: z.string(),
					ciks: texts,
					display_names: texts,
					form: text,
					root_forms: texts,
					file_date: text,
					period_ending: text,
					file_type: text,
					file_description: text,
					items: texts,
					sics: texts,
					biz_states: texts,
					biz_locations: texts,
					inc_states: texts,
					file_num: texts,
					film_num: texts,
				}),
			})
			.array(),
	}),
	aggregations: z
		.looseObject({
			entity_filter: buckets,
			form_filter: buckets,
			sic_filter: buckets,
			biz_states_filter: buckets,
		})
		.nullish(),
});
export const Folder = z.looseObject({
	directory: z.looseObject({
		name: text,
		item: z
			.looseObject({
				name: z.string(),
				type: text,
				size: text,
				'last-modified': text,
			})
			.array(),
	}),
});
export const Facts = z.looseObject({
	cik: z.union([z.number(), z.string()]),
	entityName: text,
	facts: z.record(z.string(), z.record(z.string(), fact)),
});
export const ConceptList = z.object({
	note: text,
	cik: z.union([z.number(), z.string()]),
	entityName: text,
	concepts: z
		.object({
			taxonomy: z.string(),
			concept: z.string(),
			label: text,
			units: z.string().array(),
		})
		.array(),
});
export const Concept = z.looseObject({
	cik: z.union([z.number(), z.string()]),
	taxonomy: z.string(),
	tag: z.string(),
	label: text,
	description: text,
	entityName: text,
	units,
});
export const Frame = z.looseObject({
	taxonomy: z.string(),
	tag: z.string(),
	ccp: z.string(),
	uom: z.string(),
	label: text,
	description: text,
	pts: amount,
	data: z
		.looseObject({
			accn: text,
			cik: z.number(),
			entityName: text,
			loc: text,
			start: text,
			end: text,
			val: z.union([z.number(), z.string()]).nullish(),
		})
		.array(),
});
