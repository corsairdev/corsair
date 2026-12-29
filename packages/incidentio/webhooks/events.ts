export const eventGroups = {
	privateAlert: {
		alertCreated: ['private_alert.alert_created_v1'],
		alertResolved: ['private_alert.alert_resolved_v1'],
	},
	privateEscalation: {
		escalationCreated: [
			'private_escalation.escalation_created_v1',
			'private_escalation.escalation_created_v2',
		],
		escalationStatusUpdated: [
			'private_escalation.escalation_status_updated_v1',
			'private_escalation.escalation_status_updated_v2',
		],
	},
	privateIncident: {
		actionCreated: ['private_incident.action_created_v1'],
		actionUpdated: ['private_incident.action_updated_v1'],
		followUpCreated: [
			'private_incident.follow_up_created_v1',
			'private_incident.follow_up_created_v2',
		],
		followUpUpdated: [
			'private_incident.follow_up_updated_v1',
			'private_incident.follow_up_updated_v2',
		],
		incidentCreated: ['private_incident.incident_created_v2'],
		incidentUpdated: ['private_incident.incident_updated_v2'],
		membershipGranted: ['private_incident.membership_granted_v1'],
		membershipRevoked: ['private_incident.membership_revoked_v1'],
		postmortemDocumentStatusUpdated: [
			'private_incident.postmortem_document_status_updated_v1',
		],
	},
	publicAlert: {
		alertCreated: ['public_alert.alert_created_v1'],
		alertResolved: ['public_alert.alert_resolved_v1'],
	},
	publicEscalation: {
		escalationCreated: [
			'public_escalation.escalation_created_v1',
			'public_escalation.escalation_created_v2',
		],
		escalationStatusUpdated: [
			'public_escalation.escalation_status_updated_v1',
			'public_escalation.escalation_status_updated_v2',
		],
	},
	publicIncident: {
		actionCreated: ['public_incident.action_created_v1'],
		actionUpdated: ['public_incident.action_updated_v1'],
		followUpCreated: [
			'public_incident.follow_up_created_v1',
			'public_incident.follow_up_created_v2',
		],
		followUpUpdated: [
			'public_incident.follow_up_updated_v1',
			'public_incident.follow_up_updated_v2',
		],
		incidentCreated: ['public_incident.incident_created_v2'],
		incidentStatusUpdated: ['public_incident.incident_status_updated_v2'],
		incidentUpdated: ['public_incident.incident_updated_v2'],
		postmortemDocumentStatusUpdated: [
			'public_incident.postmortem_document_status_updated_v1',
		],
	},
	schedule: {
		created: ['schedule.created_v1'],
		deleted: ['schedule.deleted_v1'],
		shiftChange: ['schedule.shift_change_v1'],
		updated: ['schedule.updated_v1'],
	},
	statusPageIncident: {
		updateShared: ['status_page_incident.update_shared_v1'],
	},
} as const;
