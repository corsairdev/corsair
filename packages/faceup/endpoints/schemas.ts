import { z } from 'zod';

const count = z.number().int().nonnegative();
const comparison = z.number().nullable();
const breakdown = z.record(z.string(), count);
const statisticsFields = {
	openReportsCount: count,
	archivedReportsCount: count,
	closedReportsCount: count,
	overdueReportsCount: count,
	reportsCount: count,
	averageViewTimePercentageChange: comparison,
	averageResolutionTimeChange: comparison,
	reportsCountChange: comparison,
	averageResolutionTime: comparison,
	averageViewTimeHours: comparison,
	reportCountByMonth: z.array(
		z.object({ month: z.string(), reportCount: count }),
	),
	reportsBullyingTypeByMonth: z.record(z.string(), breakdown),
	reportsByAssignee: breakdown,
	reportsByChannel: breakdown,
	reportsByCompany: breakdown,
	reportsByLabel: breakdown,
	reportsByProblems: breakdown,
	reportsBySource: breakdown,
	reportsByStatus: breakdown,
};
const fields = z.object(statisticsFields).keyof();
const date = z.union([z.iso.date(), z.iso.datetime({ offset: true })]);

export const statisticsInput = z.strictObject({
	dateFrom: date.optional(),
	dateTo: date.optional(),
	statuses: z.array(z.enum(['Archived', 'Closed', 'Open'])).optional(),
	creationOrigins: z
		.array(z.enum(['Member', 'Redaction', 'Reporter']))
		.optional(),
	deadline: z.enum(['Later', 'Overdue', 'Soon', 'Today']).optional(),
	justifications: z
		.array(z.enum(['Justified', 'Unjustified', 'Unknown']))
		.optional(),
	priorities: z.array(z.enum(['Low', 'Medium', 'High', 'Urgent'])).optional(),
	sources: z
		.array(
			z.enum([
				'Email',
				'Hotline',
				'InPerson',
				'Other',
				'Phone',
				'ReportingSystem',
			]),
		)
		.optional(),
	tag: z.string().min(1).optional(),
	rating: z.number().int().min(1).max(5).optional(),
	closingReasons: z
		.array(z.enum(['Resolved', 'Rejected', 'Spam', 'Other']))
		.optional(),
	fields: z
		.array(fields)
		.min(1)
		.max(Object.keys(statisticsFields).length)
		.optional(),
});
export const statisticsOutput = z.object(statisticsFields).partial();
export const syncEmployeesInput = z.strictObject({
	employees: z
		.array(
			z.strictObject({
				name: z.string().trim().min(1).max(255),
				email: z.email(),
				status: z.enum(['Active', 'Inactive']),
				location: z.string().max(255).nullish(),
				department: z.string().max(255).nullish(),
				jobTitle: z.string().max(255).nullish(),
				supervisor: z.string().max(255).nullish(),
			}),
		)
		.min(1)
		.max(1000),
});
export const syncEmployeesOutput = z.object({ success: z.literal(true) });
