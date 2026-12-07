import { z } from 'zod';

/**
 * GTmetrix records kept locally when a database is configured. Report files
 * (HAR, screenshots, PDFs) and test credentials are never stored.
 */

const Text = z.string().nullable().optional();
const Num = z.number().nullable().optional();
const Ids = z.array(z.string()).nullable().optional();

export const GtmetrixTestEntity = z.object({
	id: z.string().min(1),
	url: Text,
	page: Text,
	report: Text,
	state: Text,
	error: Text,
	source: Text,
	location: Text,
	browser: Text,
	created: Num,
	finished: Num,
});

export const GtmetrixReportEntity = z.object({
	id: z.string().min(1),
	url: Text,
	page: Text,
	test: Text,
	source: Text,
	browser: Text,
	location: Text,
	created: Num,
	expires: Num,
	gtmetrix_grade: Text,
	performance_score: Num,
	structure_score: Num,
	largest_contentful_paint: Num,
	total_blocking_time: Num,
	cumulative_layout_shift: Num,
	fully_loaded_time: Num,
	page_bytes: Num,
	page_requests: Num,
});

export const GtmetrixPageEntity = z.object({
	id: z.string().min(1),
	url: Text,
	created: Num,
	browser: Text,
	location: Text,
	latest_report: Text,
	latest_report_time: Num,
	report_count: Num,
	monitored: Text,
	page_tags: Ids,
});

export const GtmetrixTagEntity = z.object({
	id: z.string().min(1),
	name: Text,
	description: Text,
	color: Text,
});

export type GtmetrixTestEntity = z.infer<typeof GtmetrixTestEntity>;
export type GtmetrixReportEntity = z.infer<typeof GtmetrixReportEntity>;
export type GtmetrixPageEntity = z.infer<typeof GtmetrixPageEntity>;
export type GtmetrixTagEntity = z.infer<typeof GtmetrixTagEntity>;
