// Generated from the ZohoMeeting API reference (https://www.zoho.com/meeting/api-integration.html,
// fetched 2026-12-08); zohomeeting-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type ZohoMeetingJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoMeetingJsonValue[]
	| { [key: string]: ZohoMeetingJsonValue | undefined };

export const ZOHOMEETING_OPERATION_IDS = [
	'departments.get',
	'departments.getByName',
	'departments.list',
	'departments.listAdmins',
	'departments.listMembers',
	'departments.listUsers',
	'languages.getCurrent',
	'languages.list',
	'licenses.get',
	'meetings.create',
	'meetings.delete',
	'meetings.get',
	'meetings.list',
	'meetings.listParticipants',
	'meetings.update',
	'polls.create',
	'polls.delete',
	'polls.list',
	'polls.update',
	'recordings.delete',
	'recordings.download',
	'recordings.get',
	'recordings.list',
	'reports.listAttendees',
	'reports.listPollResults',
	'reports.listQuestions',
	'sdkSessions.convert',
	'sdkSessions.get',
	'sdkSessions.list',
	'sdkSessions.schedule',
	'sdkSessions.start',
	'timeZones.list',
	'users.get',
	'users.list',
	'users.me',
	'webinars.create',
	'webinars.delete',
	'webinars.get',
	'webinars.list',
	'webinars.listAttendees',
	'webinars.listRegistrants',
	'webinars.registerMany',
	'webinars.update',
] as const;

export type ZohoMeetingOperationId = (typeof ZOHOMEETING_OPERATION_IDS)[number];

export type ZohoMeetingOperationInputs = {
	'departments.get': {
		orgId: string;
		departmentId: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'departments.getByName': {
		orgId: string;
		/** Organization or company name. */
		organizationName: string;
		departmentName: string;
	};
	'departments.list': {
		orgId: string;
		/** Organization or company name. */
		organizationName: string;
		index?: number;
		count?: number;
	};
	'departments.listAdmins': {
		orgId: string;
		departmentId: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'departments.listMembers': {
		orgId: string;
		departmentId: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'departments.listUsers': {
		orgId: string;
		departmentId: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'languages.getCurrent': {
		/** Organization or company name. */
		organizationName: string;
	};
	'languages.list': {
		/** Organization or company name. */
		organizationName: string;
		languageCode?: string;
	};
	'licenses.get': {
		orgId: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'meetings.create': {
		zsoid: string;
		/** Organization or company name. */
		organizationName: string;
		session: {
			topic: string;
			agenda?: string;
			startTime: string;
			timezone?: string;
			presenter: string | number;
			duration?: number;
			participants?: Array<{
				email: string;
			}>;
		};
	};
	'meetings.delete': {
		zsoid: string;
		meetingKey: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'meetings.get': {
		zsoid: string;
		meetingKey: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'meetings.list': {
		zsoid: string;
		/** Organization or company name. */
		organizationName: string;
		index: number;
		count: number;
		listtype: 'all' | 'past' | 'today' | 'upcoming';
	};
	'meetings.listParticipants': {
		zsoid: string;
		meetingKey: string;
		/** Organization or company name. */
		organizationName: string;
		index: number;
		count: number;
	};
	'meetings.update': {
		zsoid: string;
		meetingKey: string;
		/** Organization or company name. */
		organizationName: string;
		session: {
			topic?: string;
			agenda?: string;
			startTime?: string;
			timezone?: string;
			presenter?: string | number;
			duration?: number;
			participants?: Array<{
				email: string;
			}>;
		};
	};
	'polls.create': {
		zsoid: string;
		/** Organization or company name. */
		organizationName: string;
		webinarKey: string;
		instanceId?: string;
		poll: {
			question: string;
			category: 1 | 2 | 3;
			polloption?: Array<{
				index: number;
				text: string;
			}>;
			minLabel?: string;
			maxLabel?: string;
			totalStars?: number;
		};
	};
	'polls.delete': {
		zsoid: string;
		pollId: string;
		/** Organization or company name. */
		organizationName: string;
		webinarKey: string;
		instanceId?: string;
	};
	'polls.list': {
		zsoid: string;
		/** Organization or company name. */
		organizationName: string;
		webinarKey: string;
		instanceId?: string;
		index: number;
		count: number;
		category?: 1 | 2 | 3;
	};
	'polls.update': {
		zsoid: string;
		pollId: string;
		/** Organization or company name. */
		organizationName: string;
		webinarKey: string;
		instanceId?: string;
		poll: {
			question?: string;
			category?: 1 | 2 | 3;
			polloption?: Array<{
				index: number;
				text: string;
			}>;
			minLabel?: string;
			maxLabel?: string;
			totalStars?: number;
		};
	};
	'recordings.delete': {
		zsoid: string;
		erecordingId: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'recordings.download': {
		/** Organization or company name. */
		organizationName: string;
		recordingId: string;
		service: 'meeting' | 'meetinglab';
		clientMessage?: string;
	};
	'recordings.get': {
		zsoid: string;
		meetingKey: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'recordings.list': {
		zsoid: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'reports.listAttendees': {
		zsoid: string;
		/** Organization or company name. */
		organizationName: string;
		webinarKey: string;
		instanceId?: string;
		index: number;
		count: number;
	};
	'reports.listPollResults': {
		zsoid: string;
		/** Organization or company name. */
		organizationName: string;
		webinarKey: string;
		instanceId?: string;
		index: number;
		count: number;
		category?: 1 | 2 | 3;
	};
	'reports.listQuestions': {
		zsoid: string;
		/** Organization or company name. */
		organizationName: string;
		webinarKey: string;
		instanceId?: string;
		index: number;
		count: number;
	};
	'sdkSessions.convert': {
		orgId: string;
		sysId: string;
		/** Organization or company name. */
		organizationName: string;
		index?: number;
		count?: number;
		filterType?: 'sdkMeetingList';
		listtype?: 'upcoming' | 'past';
	};
	'sdkSessions.get': {
		orgId: string;
		meetingKey: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'sdkSessions.list': {
		orgId: string;
		/** Organization or company name. */
		organizationName: string;
		index?: number;
		count?: number;
		filterType?: 'sdkMeetingList';
		listtype?: 'upcoming' | 'past';
	};
	'sdkSessions.schedule': {
		orgId: string;
		/** Organization or company name. */
		organizationName: string;
		session: {
			topic: string;
			agenda?: string;
			startTime: string;
			timezone?: string;
			presenter: string | number;
			duration?: number;
			participants?: Array<{
				email: string;
			}>;
		};
	};
	'sdkSessions.start': {
		orgId: string;
		/** Organization or company name. */
		organizationName: string;
		session: {
			conferenceType: 'audio' | 'video';
		};
	};
	'timeZones.list': {
		/** Organization or company name. */
		organizationName: string;
		languageCode: string;
	};
	'users.get': {
		orgId: string;
		userId: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'users.list': {
		orgId: string;
		/** Organization or company name. */
		organizationName: string;
		index?: number;
		count?: number;
	};
	'users.me': {
		/** Organization or company name. */
		organizationName: string;
	};
	'webinars.create': {
		zsoid: string;
		/** Organization or company name. */
		organizationName: string;
		session: {
			topic: string;
			agenda?: string;
			startTime: string;
			timezone?: string;
			presenter?: string | number;
			duration?: number;
			participants?: Array<{
				email: string;
			}>;
		};
	};
	'webinars.delete': {
		zsoid: string;
		webinarKey: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'webinars.get': {
		zsoid: string;
		webinarKey: string;
		/** Organization or company name. */
		organizationName: string;
	};
	'webinars.list': {
		zsoid: string;
		/** Organization or company name. */
		organizationName: string;
		index: number;
		count: number;
		listtype: 'all' | 'past' | 'today' | 'upcoming';
	};
	'webinars.listAttendees': {
		zsoid: string;
		webinarKey: string;
		/** Organization or company name. */
		organizationName: string;
		index: number;
		count: number;
	};
	'webinars.listRegistrants': {
		zsoid: string;
		webinarKey: string;
		/** Organization or company name. */
		organizationName: string;
		index: number;
		count: number;
		status: 0 | 1 | 2 | 3;
		sysId?: string;
	};
	'webinars.registerMany': {
		zsoid: string;
		meetingKey: string;
		/** Organization or company name. */
		organizationName: string;
		instanceId?: string;
		sendMail?: boolean;
		registrant: Array<{
			email: string;
			firstName: string;
			lastName: string;
			[field: string]: ZohoMeetingJsonValue | undefined;
		}>;
	};
	'webinars.update': {
		zsoid: string;
		webinarKey: string;
		/** Organization or company name. */
		organizationName: string;
		session: {
			topic?: string;
			agenda?: string;
			startTime?: string;
			timezone?: string;
			presenter?: string | number;
			duration?: number;
			participants?: Array<{
				email: string;
			}>;
		};
	};
};

export type ZohoMeetingOperationOutputs = {
	'departments.get': {
		representation?: {
			departmentId?: string | null;
			departmentName?: string | null;
			source?: string | null;
			createdTime?: string | null;
			modifiedTime?: string | null;
			adminUserIds?: Array<string> | null;
			memberUserIds?: Array<string> | null;
		} | null;
		resourceType?: string | null;
	};
	'departments.getByName': {
		representation?: {
			departmentId?: string | null;
			departmentName?: string | null;
			source?: string | null;
			status?: number | null;
			createdTime?: string | null;
			modifiedTime?: string | null;
		} | null;
		resourceType?: string | null;
	};
	'departments.list': {
		representation?: Array<{
			departmentId?: string | null;
			departmentName?: string | null;
			source?: string | null;
			status?: number | null;
			createdTime?: string | null;
			modifiedTime?: string | null;
		}> | null;
		resourceType?: string | null;
	};
	'departments.listAdmins': {
		representation?: Array<{
			userId?: string | null;
			zuid?: string | null;
			status?: string | null;
			isConfirmed?: boolean | null;
			emailId?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			creatorUserId?: string | null;
			createdTime?: string | null;
			modifiedTime?: string | null;
			modifiedUserId?: string | null;
			meetingLicense?: string | null;
			webinarLicense?: string | null;
		}> | null;
		resourceType?: string | null;
	};
	'departments.listMembers': {
		representation?: Array<{
			userId?: string | null;
			zuid?: string | null;
			status?: string | null;
			isConfirmed?: boolean | null;
			emailId?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			creatorUserId?: string | null;
			createdTime?: string | null;
			modifiedTime?: string | null;
			modifiedUserId?: string | null;
			meetingLicense?: string | null;
			webinarLicense?: string | null;
		}> | null;
		resourceType?: string | null;
	};
	'departments.listUsers': {
		representation?: Array<{
			userId?: string | null;
			zuid?: string | null;
			status?: string | null;
			isConfirmed?: boolean | null;
			emailId?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			creatorUserId?: string | null;
			createdTime?: string | null;
			modifiedTime?: string | null;
			modifiedUserId?: string | null;
			meetingLicense?: string | null;
			webinarLicense?: string | null;
		}> | null;
		resourceType?: string | null;
	};
	'languages.getCurrent': {
		representation?: {
			languageCode?: string | null;
			displayName?: string | null;
		} | null;
		resourceType?: string | null;
	};
	'languages.list': {
		representation?: Array<{
			languageCode?: string | null;
			displayName?: string | null;
		}> | null;
		resourceType?: string | null;
	};
	'licenses.get': {
		representation?: {
			licenseType?: string | null;
			trialExpiryTime?: string | null;
			meetingAddon?: {
				licenseType?: string | null;
				edition?: string | null;
				noOfUsers?: string | null;
				participantCount?: string | null;
				noOfLicenseEnabled?: string | null;
				noOfLicenseLeft?: string | null;
			} | null;
			webinarAddon?: {
				licenseType?: string | null;
				edition?: string | null;
				noOfUsers?: string | null;
				attendeeCount?: string | null;
				noOfLicenseEnabled?: string | null;
				noOfLicenseLeft?: string | null;
			} | null;
			recordingAddon?: {
				enabled?: boolean | null;
			} | null;
			tollFreeAddon?: {
				enabled?: boolean | null;
			} | null;
		} | null;
		resourceType?: string | null;
	};
	'meetings.create': {
		session?: {
			meetingKey?: number | null;
			topic?: string | null;
			agenda?: string | null;
			presenter?: number | null;
			startTime?: string | null;
			endTime?: string | null;
			duration?: number | null;
			timezone?: string | null;
			offset?: number | null;
			pwd?: string | null;
			encryptPwd?: string | null;
			creatorZuid?: number | null;
			joinLink?: string | null;
			startLink?: string | null;
			participants?: Array<{
				id?: string | null;
				email?: string | null;
			}> | null;
		} | null;
	};
	'meetings.delete': {
		/** ZohoMeeting accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.get': {
		session?: {
			meetingKey?: number | null;
			topic?: string | null;
			agenda?: string | null;
			presenterEmail?: string | null;
			presenter?: number | null;
			presenterName?: string | null;
			startTime?: string | null;
			endTime?: string | null;
			duration?: number | null;
			timezone?: string | null;
			joinLink?: string | null;
			startLink?: string | null;
			pwd?: string | null;
			encryptPwd?: string | null;
			meetingEmbedUrl?: string | null;
		} | null;
	};
	'meetings.list': {
		session?: Array<{
			meetingKey?: number | null;
			topic?: string | null;
			presenterEmail?: string | null;
			presenterZuid?: number | null;
			startTime?: string | null;
			endTime?: string | null;
			duration?: number | null;
			timezone?: string | null;
			creatorZuid?: number | null;
			joinLink?: string | null;
			meetingEmbedUrl?: string | null;
			pwd?: string | null;
			encryptPwd?: string | null;
			sysId?: number | null;
		}> | null;
		count?: number | null;
	};
	'meetings.listParticipants': {
		participantsCount?: number | null;
		participants?: Array<{
			leaveTime?: number | null;
			duration?: number | null;
			role?: string | null;
			joinTime?: number | null;
			participantAvatar?: string | null;
			inAndOutTime?: string | null;
			source?: string | null;
			email?: string | null;
			memberId?: string | null;
		}> | null;
	};
	'meetings.update': {
		session?: {
			meetingKey?: number | null;
			topic?: string | null;
			agenda?: string | null;
			presenterEmail?: string | null;
			presenter?: number | null;
			presenterName?: string | null;
			startTime?: string | null;
			duration?: number | null;
			timezone?: string | null;
			joinLink?: string | null;
			startLink?: string | null;
			pwd?: string | null;
			encryptPwd?: string | null;
			meetingEmbedUrl?: string | null;
		} | null;
	};
	'polls.create': {
		poll?: {
			pollMappingId?: string | null;
			lastModifiedTime?: string | null;
			question?: string | null;
			sysId?: string | null;
			pollOption?: Array<{
				minLabel?: string | null;
				totalStars?: number | null;
				pollId?: string | null;
				id?: (string | number) | null;
				maxLabel?: string | null;
			}> | null;
			type?: string | null;
			zuid?: string | null;
			pollStatus?: number | null;
			instanceId?: string | null;
			pollId?: string | null;
			pollResultsShown?: string | null;
			time?: string | null;
			category?: string | null;
			zsoid?: string | null;
			meetingkey?: number | null;
		} | null;
	};
	'polls.delete': {
		/** ZohoMeeting accepted the call; it answered with no body. */
		success: true;
	};
	'polls.list': {
		polls?: Array<{
			pollMappingId?: string | null;
			lastModifiedTime?: string | null;
			question?: string | null;
			sysId?: string | null;
			pollOption?: Array<{
				pollId?: string | null;
				index?: string | null;
				id?: string | null;
				text?: string | null;
			}> | null;
			type?: string | null;
			zuid?: string | null;
			pollStatus?: number | null;
			instanceId?: string | null;
			pollId?: string | null;
			pollResultsShown?: string | null;
			time?: string | null;
			category?: string | null;
			zsoid?: string | null;
			meetingkey?: number | null;
		}> | null;
	};
	'polls.update': {
		poll?: {
			lastModifiedTime?: string | null;
			question?: string | null;
			sysId?: number | null;
			pollOption?: Array<{
				pollId?: string | null;
				index?: string | null;
				id?: string | null;
				text?: string | null;
			}> | null;
			type?: string | null;
			zuid?: string | null;
			instanceId?: string | null;
			pollId?: string | null;
			pollResultsShown?: string | null;
			time?: string | null;
			category?: string | null;
			zsoid?: string | null;
			meetingkey?: string | null;
		} | null;
	};
	'recordings.delete': {
		/** ZohoMeeting accepted the call; it answered with no body. */
		success: true;
	};
	'recordings.download': FileOutput;
	'recordings.get': {
		recordings?: Array<{
			erecordingId?: string | null;
			startTimeMillis?: string | null;
			summaryDownloadUrl?: string | null;
			uploadedTime?: number | null;
			creatorZuid?: number | null;
			downloadUrl?: string | null;
			transcriptionDownloadUrl?: string | null;
			isTranscriptGenerated?: boolean | null;
			isSummaryGenerated?: boolean | null;
			resourceName?: string | null;
			playUrl?: string | null;
			duration?: number | null;
			processingState?: string | null;
			endTimeMillis?: string | null;
			fileSize?: string | null;
			startTime?: string | null;
			shareUrl?: string | null;
			endTime?: string | null;
			status?: string | null;
			shareOption?: number | null;
		}> | null;
		count?: number | null;
	};
	'recordings.list': {
		recordings?: Array<{
			erecordingId?: string | null;
			datenTime?: string | null;
			departmentId?: string | null;
			isTranscriptionEnabled?: boolean | null;
			downloadUrl?: string | null;
			isSummaryGenerated?: boolean | null;
			zfs_mapping_id?: string | null;
			isOpenAIEnabled?: boolean | null;
			downloadAccess?: number | null;
			playUrl?: string | null;
			duration?: number | null;
			sePresence?: boolean | null;
			eventTime?: string | null;
			id?: string | null;
			sTime?: string | null;
			isGenerating?: boolean | null;
			departmentName?: string | null;
			generateSummaryAllowed?: boolean | null;
			isMeeting?: boolean | null;
			isTranscriptGenerated?: boolean | null;
			resourceName?: string | null;
			noAudioRecording?: boolean | null;
			summaryAccess?: number | null;
			durationInMins?: number | null;
			startTimeinMs?: number | null;
			transcriptAccess?: number | null;
			fileSize?: string | null;
			sDate?: string | null;
			short_meeting_key?: string | null;
			openAIStatus?: string | null;
			topic?: string | null;
			shareUrl?: string | null;
			recordingId?: string | null;
			meetingKey?: string | null;
			status?: string | null;
			FileSize?: string | null;
			shareOption?: number | null;
		}> | null;
		meta?: {
			recordingLimitStatus?: number | null;
			userCount?: number | null;
			allowedRecordings?: number | null;
			recordingCountBasedOnSession?: number | null;
			moreRecords?: boolean | null;
			userPlan?: {
				'user-type'?: string | null;
			} | null;
			count?: number | null;
		} | null;
	};
	'reports.listAttendees': {
		meta?: {
			count?: number | null;
		} | null;
		attendees?: Array<{
			approvalStatus?: string | null;
			lastName?: string | null;
			registerKey?: string | null;
			leftTimeInMillis?: number | null;
			questions?: string | null;
			polls?: string | null;
			registeredTimeInMillis?: number | null;
			userName?: string | null;
			duration?: number | null;
			firstName?: string | null;
			registeredTime?: string | null;
			registerId?: string | null;
			joinedTime?: string | null;
			joinedTimeInMillis?: number | null;
			leftTime?: string | null;
			countryName?: string | null;
			email?: string | null;
		}> | null;
	};
	'reports.listPollResults': {
		meta?: {
			count?: number | null;
		} | null;
		pollData?: Array<{
			question?: string | null;
			totalVotes?: string | null;
			pollId?: string | null;
			percentage?: number | null;
			options?: Array<{
				percentage?: number | null;
				count?: string | null;
				index?: string | null;
				id?: string | null;
				text?: string | null;
			}> | null;
			type?: string | null;
			category?: string | null;
		}> | null;
	};
	'reports.listQuestions': {
		meta?: {
			count?: number | null;
		} | null;
		questions?: Array<{
			questionId?: string | null;
			questionAssignedToId?: string | null;
			question?: string | null;
			questionAssignedById?: string | null;
			answers?: Array<{
				mode?: string | null;
				answerId?: string | null;
				answeredBy?: string | null;
				answer?: string | null;
				answeredById?: string | null;
				answeredTime?: string | null;
			}> | null;
			questionAssignedTo?: string | null;
			questionedById?: string | null;
			questionAssignedBy?: string | null;
			questionTime?: string | null;
			projectionStatus?: string | null;
			registerId?: string | null;
			questionerName?: string | null;
			isAnswered?: boolean | null;
			questionedBy?: string | null;
			questionType?: string | null;
		}> | null;
	};
	'sdkSessions.convert': {
		representation?: {
			status?: string | null;
		} | null;
		resourceType?: string | null;
	};
	'sdkSessions.get': {
		session?: Array<{
			sysId?: (string | number) | null;
			meetingKey?: (string | number) | null;
			topic?: string | null;
			duration?: number | null;
			joinLink?: string | null;
			startLink?: string | null;
		}> | null;
		count?: number | null;
	};
	'sdkSessions.list': {
		session?: Array<{
			sysId?: (string | number) | null;
			meetingKey?: (string | number) | null;
			topic?: string | null;
			duration?: number | null;
			joinLink?: string | null;
			startLink?: string | null;
		}> | null;
		count?: number | null;
	};
	'sdkSessions.schedule': {
		session?: {
			dialinUrl?: string | null;
			timezone?: string | null;
			departmentId?: string | null;
			addedParticipants?: string | null;
			webServer?: string | null;
			creatorZuid?: string | null;
			source?: string | null;
			endTimeMillisec?: number | null;
			encryptPwd?: string | null;
			duration?: number | null;
			sys_id?: string | null;
			accessCode?: string | null;
			sessionType?: string | null;
			startTime?: string | null;
			meeting?: {
				zsoid?: string | null;
			} | null;
			participants?: Array<{
				id?: string | null;
				email?: string | null;
			}> | null;
			departmentName?: string | null;
			creator?: string | null;
			presenter?: number | null;
			offset?: string | null;
			isRecurring?: boolean | null;
			joinLink?: string | null;
			agenda?: string | null;
			startLink?: string | null;
			UID?: number | null;
			startTimeMillisec?: number | null;
			topic?: string | null;
			endTime?: string | null;
			pwd?: string | null;
			meetingKey?: string | null;
			removedParticipants?: string | null;
			startDate?: string | null;
		} | null;
	};
	'sdkSessions.start': {
		session?: {
			sysId?: (string | number) | null;
			meetingKey?: (string | number) | null;
			topic?: string | null;
			duration?: number | null;
			joinLink?: string | null;
			startLink?: string | null;
			sys_id?: string | null;
		} | null;
		count?: number | null;
	};
	'timeZones.list': {
		representation?: Array<{
			timeZone?: string | null;
			offset?: string | null;
			timeZoneFullName?: string | null;
		}> | null;
		resourceType?: string | null;
	};
	'users.get': {
		representation?: {
			userId?: string | null;
			zuid?: string | null;
			role?: string | null;
			organization?: {
				orgId?: string | null;
				orgName?: string | null;
				link?: string | null;
			} | null;
			firstName?: string | null;
			lastName?: string | null;
			fullName?: string | null;
			meetingLicense?: {
				enabled?: boolean | null;
				edition?: string | null;
			} | null;
			webinarLicense?: {
				enabled?: boolean | null;
				edition?: string | null;
			} | null;
		} | null;
		resourceType?: string | null;
	};
	'users.list': {
		representation?: Array<{
			userId?: string | null;
			zuid?: string | null;
			role?: string | null;
			organization?: {
				orgId?: string | null;
				orgName?: string | null;
				link?: string | null;
			} | null;
			firstName?: string | null;
			lastName?: string | null;
			fullName?: string | null;
			emailId?: string | null;
			meetingLicense?: {
				enabled?: boolean | null;
				edition?: string | null;
			} | null;
			webinarLicense?: {
				enabled?: boolean | null;
				edition?: string | null;
			} | null;
		}> | null;
		totalCount?: number | null;
		resourceType?: string | null;
	};
	'users.me': {
		userDetails?: {
			redirectionServer?: string | null;
			isTrialUser?: boolean | null;
			isPrivilegedUser?: boolean | null;
			displayName?: string | null;
			isCRMMeetingUser?: boolean | null;
			edition?: string | null;
			isAdmin?: boolean | null;
			isfreeUser?: boolean | null;
			isTollfreeUser?: boolean | null;
			zuid?: number | null;
			isPaidUser?: boolean | null;
			isMeetingPaidUser?: boolean | null;
			userCount?: number | null;
			portalName?: string | null;
			participantCount?: number | null;
			daysLeft?: number | null;
			isWebinarPaidUser?: boolean | null;
			zsoid?: number | null;
			primaryEmail?: string | null;
			isRecordingAddonUser?: boolean | null;
		} | null;
	};
	'webinars.create': {
		session?: {
			meetingKey?: string | null;
			topic?: string | null;
			agenda?: string | null;
			presenter?: string | null;
			startTime?: string | null;
			endTime?: string | null;
			duration?: number | null;
			timezone?: string | null;
			offset?: number | null;
			creatorZuid?: number | null;
			registrationLink?: string | null;
			startLink?: string | null;
			participants?: Array<{
				email?: string | null;
			}> | null;
		} | null;
	};
	'webinars.delete': {
		/** ZohoMeeting accepted the call; it answered with no body. */
		success: true;
	};
	'webinars.get': {
		session?: {
			meetingKey?: string | null;
			topic?: string | null;
			agenda?: string | null;
			presenterEmail?: string | null;
			presenter?: string | null;
			displayName?: string | null;
			startTime?: string | null;
			endTime?: string | null;
			duration?: number | null;
			timezone?: string | null;
			offset?: number | null;
			registrationLink?: string | null;
			startLink?: string | null;
			creatorZuid?: number | null;
			instanceId?: number | null;
			attendeeCount?: number | null;
			registrationCount?: number | null;
			isSessionStarted?: boolean | null;
			isPastSession?: boolean | null;
		} | null;
	};
	'webinars.list': {
		session?: Array<{
			presenterZuid?: string | null;
			timezone?: string | null;
			creatorZuid?: number | null;
			registrationLink?: string | null;
			startLink?: string | null;
			duration?: number | null;
			topic?: string | null;
			startTime?: string | null;
			endTime?: string | null;
			meetingKey?: string | null;
			presenterEmail?: string | null;
			attendeeCount?: number | null;
			registrationUserCount?: number | null;
			sysId?: number | null;
			startTimeMillis?: number | null;
		}> | null;
		count?: number | null;
	};
	'webinars.listAttendees': {
		attendeeData?: Array<{
			name?: string | null;
			questions?: Array<string> | null;
			polls?: Array<{
				answer?: string | null;
				poll?: string | null;
				category?: string | null;
			}> | null;
			email?: string | null;
		}> | null;
		attendeesCount?: number | null;
	};
	'webinars.listRegistrants': {
		registrants?: Array<{
			approvalStatus?: string | null;
			registerKey?: string | null;
			registeredTimeInMilliSec?: number | null;
			regionName?: string | null;
			registrationCustomizedAnswers?: Record<
				string,
				ZohoMeetingJsonValue
			> | null;
			joinLink?: string | null;
			userName?: string | null;
			registeredTime?: string | null;
			registerId?: string | null;
			countryName?: string | null;
			registeredTimezone?: string | null;
			email?: string | null;
			status?: string | null;
		}> | null;
		meta?: {
			deniedCount?: number | null;
			pendingCount?: number | null;
			isAutoApprovalEnabled?: boolean | null;
			totalCount?: number | null;
			approvedCount?: number | null;
		} | null;
	};
	'webinars.registerMany': {
		registrant?: Array<{
			joinLink?: string | null;
			email?: string | null;
		}> | null;
		failedCount?: number | null;
		successCount?: number | null;
		totalCount?: number | null;
		registeredCount?: number | null;
	};
	'webinars.update': {
		session?: {
			meetingKey?: string | null;
			topic?: string | null;
			agenda?: string | null;
			presenterEmail?: string | null;
			presenter?: string | null;
			startTime?: string | null;
			endTime?: string | null;
			duration?: number | null;
			timezone?: string | null;
			offset?: number | null;
			registrationLink?: string | null;
			startLink?: string | null;
			creatorZuid?: number | null;
			participants?: Array<{
				id?: string | null;
				email?: string | null;
			}> | null;
		} | null;
	};
};
