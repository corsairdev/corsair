import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { NocrmContext } from '../context';
import { runOperation } from './run';

export const syncHelpSchema = {
	input: z.strictObject({
		leadId: z
			.number()
			.int()
			.positive()
			.optional()
			.describe(
				'Check email records attached to this lead. Omit for setup instructions only.',
			),
	}),
	output: z.object({
		setup: z.string(),
		alternative: z.string(),
		guideUrl: z.string(),
		bccGuideUrl: z.string(),
		lead: z
			.object({
				id: z.number(),
				emailCount: z.number(),
				recentEmails: z.array(
					z.object({
						commentId: z.union([z.number(), z.string()]).nullable(),
						subject: z.string().nullable(),
						sentAt: z.string().nullable(),
					}),
				),
				note: z.string(),
			})
			.optional(),
	}),
};

export const syncHelpMeta = {
	riskLevel: 'read',
	description:
		'Get mailbox synchronization instructions for sent email replies in noCRM. Optionally check a lead for attached emails. Only the user can connect the mailbox in noCRM. This action cannot read or change sync settings.',
} as const;

export const getSyncHelp: CorsairEndpoint<
	NocrmContext,
	z.input<typeof syncHelpSchema.input>,
	z.output<typeof syncHelpSchema.output>
> = async (ctx, input) => {
	const { leadId } = syncHelpSchema.input.parse(input ?? {});
	const guide = {
		setup:
			'On the Dream plan, open the envelope in noCRM, then Email settings → Email synchronization. Each user connects the inbox they reply from. Check Pending emails if a reply did not match a lead.',
		alternative:
			'For individual leads, find your personal Bcc address under Pending Bcc emails and Bcc it on future replies from your noCRM address or an approved alias. Check that folder for unmatched copies.',
		guideUrl:
			'https://help.nocrm.io/en/articles/51-connect-your-inbox-to-nocrm',
		bccGuideUrl: 'https://help.nocrm.io/en/articles/61-emails-bcc',
	};
	if (leadId === undefined) return syncHelpSchema.output.parse(guide);

	// The comments endpoint includes ordinary notes and full email bodies.
	// Only return the fields needed to recognize an attached message.
	const comments = await runOperation(ctx, 'leadComments.list', {
		leadId,
		direction: 'desc',
	});
	const emails = comments.flatMap((comment) => {
		const email = comment.action_item?.email;
		return email
			? [
					{
						commentId: comment.id ?? null,
						subject: email.subject ?? null,
						sentAt: email.sent_at ?? null,
					},
				]
			: [];
	});
	return syncHelpSchema.output.parse({
		...guide,
		lead: {
			id: leadId,
			emailCount: emails.length,
			recentEmails: emails.slice(0, 10),
			note: 'These are email records on this lead, newest comments first. Their presence or absence cannot establish mailbox sync status or how a message was attached.',
		},
	});
};
