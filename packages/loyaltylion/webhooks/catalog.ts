import { event } from './index';
import { eventSchemas } from './topics';
export const webhooks = {
	customers: {
		updated: event('customers.updated'),
	},
	emails: {
		unsubscribed: event('emails.unsubscribed'),
	},
	program: {
		approachingPointsExpiration: event('program.approachingPointsExpiration'),
		approachingRewardExpiration: event('program.approachingRewardExpiration'),
		claimedReward: event('program.claimedReward'),
		enrolled: event('program.enrolled'),
		movedToAtRiskSegment: event('program.movedToAtRiskSegment'),
		movedToDefectedSegment: event('program.movedToDefectedSegment'),
		movedToLoyalSegment: event('program.movedToLoyalSegment'),
		pointsEarned: event('program.pointsEarned'),
		receiptApproved: event('program.receiptApproved'),
		receiptDeclined: event('program.receiptDeclined'),
		recurringRewardAvailableReminder: event(
			'program.recurringRewardAvailableReminder',
		),
		referralComplete: event('program.referralComplete'),
		rewardAvailableNotification: event('program.rewardAvailableNotification'),
		ruleCompleted: event('program.ruleCompleted'),
		tierDowngraded: event('program.tierDowngraded'),
		tierUpgraded: event('program.tierUpgraded'),
		approachingTierUpgrade: event('program.approachingTierUpgrade'),
	},
	receipts: {
		manualApprovalRequired: event('receipts.manualApprovalRequired'),
	},
} as const;
export const webhookSchemas = {
	'customers.updated': { payload: eventSchemas['customers.updated'] },
	'emails.unsubscribed': { payload: eventSchemas['emails.unsubscribed'] },
	'program.approachingPointsExpiration': {
		payload: eventSchemas['program.approachingPointsExpiration'],
	},
	'program.approachingRewardExpiration': {
		payload: eventSchemas['program.approachingRewardExpiration'],
	},
	'program.claimedReward': { payload: eventSchemas['program.claimedReward'] },
	'program.enrolled': { payload: eventSchemas['program.enrolled'] },
	'program.movedToAtRiskSegment': {
		payload: eventSchemas['program.movedToAtRiskSegment'],
	},
	'program.movedToDefectedSegment': {
		payload: eventSchemas['program.movedToDefectedSegment'],
	},
	'program.movedToLoyalSegment': {
		payload: eventSchemas['program.movedToLoyalSegment'],
	},
	'program.pointsEarned': { payload: eventSchemas['program.pointsEarned'] },
	'program.receiptApproved': {
		payload: eventSchemas['program.receiptApproved'],
	},
	'program.receiptDeclined': {
		payload: eventSchemas['program.receiptDeclined'],
	},
	'program.recurringRewardAvailableReminder': {
		payload: eventSchemas['program.recurringRewardAvailableReminder'],
	},
	'program.referralComplete': {
		payload: eventSchemas['program.referralComplete'],
	},
	'program.rewardAvailableNotification': {
		payload: eventSchemas['program.rewardAvailableNotification'],
	},
	'program.ruleCompleted': { payload: eventSchemas['program.ruleCompleted'] },
	'program.tierDowngraded': { payload: eventSchemas['program.tierDowngraded'] },
	'program.tierUpgraded': { payload: eventSchemas['program.tierUpgraded'] },
	'program.approachingTierUpgrade': {
		payload: eventSchemas['program.approachingTierUpgrade'],
	},
	'receipts.manualApprovalRequired': {
		payload: eventSchemas['receipts.manualApprovalRequired'],
	},
};
