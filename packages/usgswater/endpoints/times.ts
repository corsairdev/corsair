import { z } from 'zod';

const day = 24 * 60 * 60 * 1000;
const duration =
	/^P(?=\d|T\d)(?:\d+Y)?(?:\d+M)?(?:\d+W)?(?:\d+D)?(?:T(?=\d)(?:\d+H)?(?:\d+M)?(?:\d+S)?)?$/;
const clock = /^T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/;
const isDay = (text: string) => z.iso.date().safeParse(text).success;
const isMoment = (text: string) =>
	isDay(text.slice(0, 10)) &&
	(text.length === 10 || clock.test(text.slice(10))) &&
	!Number.isNaN(Date.parse(text));

/** The first and last moment of a time such as 2024-05-01 or 2024-05-01/... */
function ends(text: string) {
	const [from = '', to = from] = text.split('/');
	return [
		isDay(from) ? `${from}T00:00:00Z` : from,
		isDay(to) ? `${to}T23:59:59Z` : to,
	] as const;
}
function isTime(text: string, one: (part: string) => boolean) {
	if (duration.test(text)) return true;
	const parts = text.split('/');
	if (parts.length === 1) return one(text);
	const dated = parts.filter((part) => part !== '..');
	if (parts.length > 2 || !dated.length || !dated.every(one)) return false;
	const [from, to] = ends(text);
	return dated.length < 2 || Date.parse(from) <= Date.parse(to);
}
const text = z.string().trim();
const inexact =
	'use 2024-05-01, 2024-05-01/2024-05-31, 2024-05-01/.., P7D or times such as 2024-05-01T13:00:00Z, with the earlier one first';

/** For daily values, which have a date and no time of day. */
export const days = text.refine(
	(value) => isTime(value, isDay),
	'use 2024-05-01, 2024-05-01/2024-05-31, 2024-05-01/.. or P7D, with the earlier date first',
);
/** For visits. USGS reads a plain date as the whole day here. */
export const visits = text.refine((value) => isTime(value, isMoment), inexact);
/** For readings with a time of day. USGS reads a plain date as midnight UTC, so it becomes the whole day here. */
export const moments = text
	.refine((value) => isTime(value, isMoment), inexact)
	.transform((value) =>
		duration.test(value) || (!value.includes('/') && !isDay(value))
			? value
			: ends(value).join('/'),
	);

/** Hours from UTC in standard time, which is what USGS writes peaks in. */
const zones: Record<string, number> = {
	AST: -4,
	EST: -5,
	CST: -6,
	MST: -7,
	PST: -8,
	AKST: -9,
	HST: -10,
	'ZP-11': -11,
	GST: 10,
	UTC: 0,
};
/** The date and time at the station. Old peaks have no time, and their date is the local one. */
export function localTime(
	date: string,
	time?: string | null,
	zone?: string | null,
) {
	if (!time) return { local_date: date };
	const hours = zones[zone ?? ''];
	const moment = Date.parse(`${date}T${time}`);
	if (hours === undefined || Number.isNaN(moment)) return {};
	const local = new Date(moment + (hours * day) / 24).toISOString();
	return { local_date: local.slice(0, 10), local_time: local.slice(11, 16) };
}
