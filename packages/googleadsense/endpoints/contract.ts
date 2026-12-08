import type { OperationId } from './types';

const reports = new Set<OperationId>([
	'reports.generate',
	'reports.generateCsv',
	'savedReports.generate',
	'savedReports.generateCsv',
]);

export function validateRequest(
	id: OperationId,
	args: Record<string, unknown>,
) {
	if (!reports.has(id)) return;
	for (const prefix of ['startDate', 'endDate']) {
		const year = args[`${prefix}.year`];
		const month = args[`${prefix}.month`];
		const day = args[`${prefix}.day`];
		if (
			year === undefined &&
			month === undefined &&
			day === undefined &&
			args.dateRange !== undefined &&
			args.dateRange !== 'CUSTOM' &&
			args.dateRange !== 'REPORTING_DATE_RANGE_UNSPECIFIED'
		)
			continue;
		if (
			typeof year === 'number' &&
			typeof month === 'number' &&
			typeof day === 'number' &&
			year >= 1 &&
			year <= 9999 &&
			month >= 1 &&
			month <= 12 &&
			day >= 1
		) {
			const date = new Date(0);
			date.setUTCFullYear(year, month - 1, day);
			if (date.getUTCMonth() === month - 1 && date.getUTCFullYear() === year)
				continue;
		}
		throw new Error(
			`Invalid input for Google operation ${id}: ${prefix} must be a complete calendar date`,
		);
	}
}
