import { z } from 'zod';

const base = z.object({
	id: z.string().min(1),
	created_at: z.iso.datetime({ offset: true }),
});
const fields = z.record(z.string(), z.json());
export const topics = {
	'customers.updated': 'customers/update',
	'emails.unsubscribed': 'loyalty_emails/unsubscribe',
	'program.approachingPointsExpiration':
		'program_events/customer.approaching_points_expiration',
	'program.approachingRewardExpiration':
		'program_events/customer.approaching_reward_expiration',
	'program.claimedReward': 'program_events/customer.claimed_reward',
	'program.enrolled': 'program_events/customer.enrolled',
	'program.movedToAtRiskSegment':
		'program_events/customer.moved_to_at_risk_segment',
	'program.movedToDefectedSegment':
		'program_events/customer.moved_to_defected_segment',
	'program.movedToLoyalSegment':
		'program_events/customer.moved_to_loyal_segment',
	'program.pointsEarned': 'program_events/customer.points_earned',
	'program.receiptApproved': 'program_events/customer.receipt_approved',
	'program.receiptDeclined': 'program_events/customer.receipt_declined',
	'program.recurringRewardAvailableReminder':
		'program_events/customer.recurring_reward_available_reminder',
	'program.referralComplete': 'program_events/customer.referral_complete',
	'program.rewardAvailableNotification':
		'program_events/customer.reward_available_notification',
	'program.ruleCompleted': 'program_events/customer.rule_completed',
	'program.tierDowngraded': 'program_events/customer.tier_downgraded',
	'program.tierUpgraded': 'program_events/customer.tier_upgraded',
	'program.approachingTierUpgrade':
		'program_events/customer.approaching_tier_upgrade',
	'receipts.manualApprovalRequired': 'receipts/manual_approval_required',
} as const;
export const eventSchemas = {
	'customers.updated': base.extend({
		topic: z.literal(topics['customers.updated']),
		customer: fields,
	}),
	'emails.unsubscribed': base.extend({
		topic: z.literal(topics['emails.unsubscribed']),
		payload: fields,
	}),
	'program.approachingPointsExpiration': base.extend({
		topic: z.literal(topics['program.approachingPointsExpiration']),
		payload: fields,
	}),
	'program.approachingRewardExpiration': base.extend({
		topic: z.literal(topics['program.approachingRewardExpiration']),
		payload: fields,
	}),
	'program.claimedReward': base.extend({
		topic: z.literal(topics['program.claimedReward']),
		payload: fields,
	}),
	'program.enrolled': base.extend({
		topic: z.literal(topics['program.enrolled']),
		payload: fields,
	}),
	'program.movedToAtRiskSegment': base.extend({
		topic: z.literal(topics['program.movedToAtRiskSegment']),
		payload: fields,
	}),
	'program.movedToDefectedSegment': base.extend({
		topic: z.literal(topics['program.movedToDefectedSegment']),
		payload: fields,
	}),
	'program.movedToLoyalSegment': base.extend({
		topic: z.literal(topics['program.movedToLoyalSegment']),
		payload: fields,
	}),
	'program.pointsEarned': base.extend({
		topic: z.literal(topics['program.pointsEarned']),
		payload: fields,
	}),
	'program.receiptApproved': base.extend({
		topic: z.literal(topics['program.receiptApproved']),
		payload: fields,
	}),
	'program.receiptDeclined': base.extend({
		topic: z.literal(topics['program.receiptDeclined']),
		payload: fields,
	}),
	'program.recurringRewardAvailableReminder': base.extend({
		topic: z.literal(topics['program.recurringRewardAvailableReminder']),
		payload: fields,
	}),
	'program.referralComplete': base.extend({
		topic: z.literal(topics['program.referralComplete']),
		payload: fields,
	}),
	'program.rewardAvailableNotification': base.extend({
		topic: z.literal(topics['program.rewardAvailableNotification']),
		payload: fields,
	}),
	'program.ruleCompleted': base.extend({
		topic: z.literal(topics['program.ruleCompleted']),
		payload: fields,
	}),
	'program.tierDowngraded': base.extend({
		topic: z.literal(topics['program.tierDowngraded']),
		payload: fields,
	}),
	'program.tierUpgraded': base.extend({
		topic: z.literal(topics['program.tierUpgraded']),
		payload: fields,
	}),
	'program.approachingTierUpgrade': base.extend({
		topic: z.literal(topics['program.approachingTierUpgrade']),
		payload: fields,
	}),
	'receipts.manualApprovalRequired': base.extend({
		topic: z.literal(topics['receipts.manualApprovalRequired']),
		payload: fields,
	}),
};
