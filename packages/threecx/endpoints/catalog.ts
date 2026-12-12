// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import {
	callResult,
	device,
	extension,
	participant,
	publicData,
} from './call-schemas';
import { define } from './define';

const operations = {
	'system.getVersion': define(
		'GET',
		'/xapi/v1/Defs',
		{},
		z.looseObject({ Id: z.number().nullish(), version: z.string().optional() }),
		{ version: true },
	),
	'groups.list': define(
		'GET',
		'/xapi/v1/Groups',
		{
			top: z.int().positive().optional(),
			skip: z.int().nonnegative().optional(),
			count: z.boolean().optional(),
			Name: z.string().min(1).optional(),
		},
		z.looseObject({
			'@odata.count': z.number().nullable().nullish(),
			value: z
				.array(
					z.looseObject({
						AllowCallService: z.unknown().nullish(),
						AnswerAfter: z.unknown().nullish(),
						BreakRoute: z.unknown().nullish(),
						BreakTime: z.unknown().nullish(),
						CallHandlingMode: z.unknown().nullish(),
						CurrentGroupHours: z.unknown().nullish(),
						CustomOperator: z.unknown().nullish(),
						CustomPrompt: z.unknown().nullish(),
						DisableCustomPrompt: z.unknown().nullish(),
						GloballyVisible: z.unknown().nullish(),
						HasMembers: z.unknown().nullish(),
						HolidaysRoute: z.unknown().nullish(),
						Hours: z.unknown().nullish(),
						IsDefault: z.unknown().nullish(),
						Language: z.unknown().nullish(),
						LastLoginTime: z.unknown().nullish(),
						Members: z.unknown().nullish(),
						MusicOnHold: z.unknown().nullish(),
						Name: z.unknown().nullish(),
						OfficeHolidays: z.unknown().nullish(),
						OfficeRoute: z.unknown().nullish(),
						OutOfOfficeRoute: z.unknown().nullish(),
						OverrideExpiresAt: z.unknown().nullish(),
						OverrideHolidays: z.unknown().nullish(),
						PromptSet: z.unknown().nullish(),
						Props: z.unknown().nullish(),
						Rights: z.unknown().nullish(),
						TimeZoneId: z.unknown().nullish(),
					}),
				)
				.nullish(),
		}),
		{ filter: 'Name' },
	),
	'groups.create': define(
		'POST',
		'/xapi/v1/Groups',
		{
			body: z.strictObject({
				Id: z.literal(0).optional(),
				AllowCallService: z.boolean().nullable().optional(),
				AnswerAfter: z
					.int()
					.min(-2147483648)
					.max(2147483647)
					.nullable()
					.optional(),
				BreakRoute: z
					.strictObject({
						IsPromptEnabled: z.boolean().nullable().optional(),
						Prompt: z.string().nullable().optional(),
						Route: z
							.strictObject({
								External: z.string().nullable().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								To: z
									.enum([
										'None',
										'VoiceMail',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'External',
										'Fax',
										'Boomerang',
										'Deflect',
										'VoiceMailOfDestination',
										'Callback',
										'RoutePoint',
										'ProceedWithNoExceptions',
									])
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
					})
					.nullable()
					.optional(),
				BreakTime: z
					.strictObject({
						IgnoreHolidays: z.boolean().nullable().optional(),
						Periods: z
							.array(
								z.strictObject({
									DayOfWeek: z
										.enum([
											'Sunday',
											'Monday',
											'Tuesday',
											'Wednesday',
											'Thursday',
											'Friday',
											'Saturday',
										])
										.optional(),
									Start: z.string().nullable().optional(),
									Stop: z.string().nullable().optional(),
								}),
							)
							.optional(),
						Type: z
							.enum([
								'AllHours',
								'OfficeHours',
								'OutOfOfficeHours',
								'SpecificHours',
								'SpecificHoursExcludingHolidays',
								'OutOfSpecificHours',
								'OutOfSpecificHoursIncludingHolidays',
								'Never',
								'BreakTime',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				CallHandlingMode: z
					.array(z.enum(['WelcomeMessageForIncomingCalls', 'HoldCall']))
					.optional(),
				CurrentGroupHours: z
					.enum([
						'Default',
						'ForceOpened',
						'ForceClosed',
						'ForceBreak',
						'ForceCustomOperator',
						'ForceHoliday',
						'HasForcedMask',
					])
					.optional(),
				CustomOperator: z
					.strictObject({
						External: z.string().nullable().optional(),
						Name: z.string().nullable().optional(),
						Number: z.string().nullable().optional(),
						Tags: z
							.array(
								z.enum([
									'MS',
									'Teams',
									'Google',
									'WakeUp',
									'FaxServer',
									'Principal',
									'WeakID',
									'WeakPass',
									'WM',
									'AI',
								]),
							)
							.optional(),
						To: z
							.enum([
								'None',
								'VoiceMail',
								'Extension',
								'Queue',
								'RingGroup',
								'IVR',
								'External',
								'Fax',
								'Boomerang',
								'Deflect',
								'VoiceMailOfDestination',
								'Callback',
								'RoutePoint',
								'ProceedWithNoExceptions',
							])
							.optional(),
						Type: z
							.enum([
								'None',
								'Extension',
								'Queue',
								'RingGroup',
								'IVR',
								'Fax',
								'Conference',
								'SpecialMenu',
								'Parking',
								'ExternalLine',
								'Group',
								'RoutePoint',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				CustomPrompt: z.string().nullable().optional(),
				DisableCustomPrompt: z.boolean().nullable().optional(),
				GloballyVisible: z.boolean().nullable().optional(),
				HasMembers: z.boolean().nullable().optional(),
				HolidaysRoute: z
					.strictObject({
						IsPromptEnabled: z.boolean().nullable().optional(),
						Prompt: z.string().nullable().optional(),
						Route: z
							.strictObject({
								External: z.string().nullable().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								To: z
									.enum([
										'None',
										'VoiceMail',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'External',
										'Fax',
										'Boomerang',
										'Deflect',
										'VoiceMailOfDestination',
										'Callback',
										'RoutePoint',
										'ProceedWithNoExceptions',
									])
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
					})
					.nullable()
					.optional(),
				Hours: z
					.strictObject({
						IgnoreHolidays: z.boolean().nullable().optional(),
						Periods: z
							.array(
								z.strictObject({
									DayOfWeek: z
										.enum([
											'Sunday',
											'Monday',
											'Tuesday',
											'Wednesday',
											'Thursday',
											'Friday',
											'Saturday',
										])
										.optional(),
									Start: z.string().nullable().optional(),
									Stop: z.string().nullable().optional(),
								}),
							)
							.optional(),
						Type: z
							.enum([
								'AllHours',
								'OfficeHours',
								'OutOfOfficeHours',
								'SpecificHours',
								'SpecificHoursExcludingHolidays',
								'OutOfSpecificHours',
								'OutOfSpecificHoursIncludingHolidays',
								'Never',
								'BreakTime',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				IsDefault: z.boolean().nullable().optional(),
				Language: z.string().nullable().optional(),
				LastLoginTime: z.iso.datetime({ offset: true }).nullable().optional(),
				Members: z
					.array(
						z.strictObject({
							CanDelete: z.boolean().nullable().optional(),
							GroupId: z
								.int()
								.min(-2147483648)
								.max(2147483647)
								.nullable()
								.optional(),
							GroupRights: z
								.strictObject({
									AllowIVR: z.boolean().nullable().optional(),
									AllowParking: z.boolean().nullable().optional(),
									AllowToChangePresence: z.boolean().nullable().optional(),
									AllowToManageCompanyBook: z.boolean().nullable().optional(),
									AssignClearOperations: z.boolean().nullable().optional(),
									CanBargeIn: z.boolean().nullable().optional(),
									CanIntercom: z.boolean().nullable().optional(),
									CanSeeGroupCalls: z.boolean().nullable().optional(),
									CanSeeGroupMembers: z.boolean().nullable().optional(),
									CanSeeGroupRecordings: z.boolean().nullable().optional(),
									Invalid: z.boolean().nullable().optional(),
									PerformOperations: z.boolean().nullable().optional(),
									RoleName: z.string().optional(),
									ShowMyCalls: z.boolean().nullable().optional(),
									ShowMyPresence: z.boolean().nullable().optional(),
									ShowMyPresenceOutside: z.boolean().nullable().optional(),
								})
								.nullable()
								.optional(),
							Id: z
								.int()
								.min(-2147483648)
								.max(2147483647)
								.nullable()
								.optional(),
							MemberName: z.string().nullable().optional(),
							Name: z.string().nullable().optional(),
							Number: z.string().nullable().optional(),
							Rights: z
								.strictObject({
									AllowIVR: z.boolean().nullable().optional(),
									AllowParking: z.boolean().nullable().optional(),
									AllowToChangePresence: z.boolean().nullable().optional(),
									AllowToManageCompanyBook: z.boolean().nullable().optional(),
									AssignClearOperations: z.boolean().nullable().optional(),
									CanBargeIn: z.boolean().nullable().optional(),
									CanIntercom: z.boolean().nullable().optional(),
									CanSeeGroupCalls: z.boolean().nullable().optional(),
									CanSeeGroupMembers: z.boolean().nullable().optional(),
									CanSeeGroupRecordings: z.boolean().nullable().optional(),
									Invalid: z.boolean().nullable().optional(),
									PerformOperations: z.boolean().nullable().optional(),
									RoleName: z.string().optional(),
									ShowMyCalls: z.boolean().nullable().optional(),
									ShowMyPresence: z.boolean().nullable().optional(),
									ShowMyPresenceOutside: z.boolean().nullable().optional(),
								})
								.nullable()
								.optional(),
							Tags: z
								.array(
									z.enum([
										'MS',
										'Teams',
										'Google',
										'WakeUp',
										'FaxServer',
										'Principal',
										'WeakID',
										'WeakPass',
										'WM',
										'AI',
									]),
								)
								.optional(),
							TranscriptionMode: z
								.enum(['Nothing', 'Voicemail', 'Recordings', 'Both', 'Inherit'])
								.optional(),
							Type: z
								.enum([
									'None',
									'Extension',
									'Queue',
									'RingGroup',
									'IVR',
									'Fax',
									'Conference',
									'SpecialMenu',
									'Parking',
									'ExternalLine',
									'Group',
									'RoutePoint',
								])
								.optional(),
						}),
					)
					.optional(),
				MusicOnHold: z.string().nullable().optional(),
				Name: z.string().nullable().optional(),
				OfficeHolidays: z
					.array(
						z.strictObject({
							Day: z.int().optional(),
							DayEnd: z.int().optional(),
							Group: z.string().nullable().optional(),
							HolidayPrompt: z.string().nullable().optional(),
							Id: z.int().min(-2147483648).max(2147483647).optional(),
							IsRecurrent: z.boolean().nullable().optional(),
							Month: z.int().optional(),
							MonthEnd: z.int().optional(),
							Name: z.string().optional(),
							TimeOfEndDate: z.string().optional(),
							TimeOfStartDate: z.string().optional(),
							Year: z.int().min(-2147483648).max(2147483647).optional(),
							YearEnd: z.int().min(-2147483648).max(2147483647).optional(),
						}),
					)
					.optional(),
				OfficeRoute: z
					.strictObject({
						IsPromptEnabled: z.boolean().nullable().optional(),
						Prompt: z.string().nullable().optional(),
						Route: z
							.strictObject({
								External: z.string().nullable().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								To: z
									.enum([
										'None',
										'VoiceMail',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'External',
										'Fax',
										'Boomerang',
										'Deflect',
										'VoiceMailOfDestination',
										'Callback',
										'RoutePoint',
										'ProceedWithNoExceptions',
									])
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
					})
					.nullable()
					.optional(),
				OutOfOfficeRoute: z
					.strictObject({
						IsPromptEnabled: z.boolean().nullable().optional(),
						Prompt: z.string().nullable().optional(),
						Route: z
							.strictObject({
								External: z.string().nullable().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								To: z
									.enum([
										'None',
										'VoiceMail',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'External',
										'Fax',
										'Boomerang',
										'Deflect',
										'VoiceMailOfDestination',
										'Callback',
										'RoutePoint',
										'ProceedWithNoExceptions',
									])
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
					})
					.nullable()
					.optional(),
				OverrideExpiresAt: z.iso
					.datetime({ offset: true })
					.nullable()
					.optional(),
				OverrideHolidays: z.boolean().nullable().optional(),
				PromptSet: z.string().nullable().optional(),
				Props: z
					.strictObject({
						DectMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						DepartmentContactsMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						Fqdn: z.string().nullable().optional(),
						LiveChatMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						OutboundRulesMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						PersonalContactsMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						PromptsMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						ResellerId: z.string().nullable().optional(),
						ResellerName: z.string().nullable().optional(),
						SbcMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						StartupLicense: z.enum(['Free', 'Pro']).optional(),
						StartupOwnerEmail: z.string().nullable().optional(),
						SubcriptionExpireDate: z.iso
							.datetime({ offset: true })
							.nullable()
							.optional(),
						Subscription: z.string().nullable().optional(),
						SubscriptionType: z.string().nullable().optional(),
						SystemNumberFrom: z.string().nullable().optional(),
						SystemNumberTo: z.string().nullable().optional(),
						TrunkNumberFrom: z.string().nullable().optional(),
						TrunkNumberTo: z.string().nullable().optional(),
						TrunksMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						UserNumberFrom: z.string().nullable().optional(),
						UserNumberTo: z.string().nullable().optional(),
					})
					.nullable()
					.optional(),
				Rights: z
					.array(
						z.strictObject({
							AllowIVR: z.boolean().nullable().optional(),
							AllowParking: z.boolean().nullable().optional(),
							AllowToChangePresence: z.boolean().nullable().optional(),
							AllowToManageCompanyBook: z.boolean().nullable().optional(),
							AssignClearOperations: z.boolean().nullable().optional(),
							CanBargeIn: z.boolean().nullable().optional(),
							CanIntercom: z.boolean().nullable().optional(),
							CanSeeGroupCalls: z.boolean().nullable().optional(),
							CanSeeGroupMembers: z.boolean().nullable().optional(),
							CanSeeGroupRecordings: z.boolean().nullable().optional(),
							Invalid: z.boolean().nullable().optional(),
							PerformOperations: z.boolean().nullable().optional(),
							RoleName: z.string().optional(),
							ShowMyCalls: z.boolean().nullable().optional(),
							ShowMyPresence: z.boolean().nullable().optional(),
							ShowMyPresenceOutside: z.boolean().nullable().optional(),
						}),
					)
					.optional(),
				TimeZoneId: z.string().nullable().optional(),
			}),
		},
		z.looseObject({
			AllowCallService: z.boolean().nullable().nullish(),
			AnswerAfter: z.number().nullable().nullish(),
			BreakRoute: z
				.looseObject({
					IsPromptEnabled: z.boolean().nullable().nullish(),
					Prompt: z.string().nullable().nullish(),
					Route: z.unknown().nullish(),
				})
				.nullable()
				.nullish(),
			BreakTime: z
				.looseObject({
					IgnoreHolidays: z.boolean().nullable().nullish(),
					Periods: z.array(z.unknown()).nullish(),
					Type: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			CallHandlingMode: z.array(z.string()).nullish(),
			CurrentGroupHours: z.string().nullish(),
			CustomOperator: z
				.looseObject({
					External: z.string().nullable().nullish(),
					Name: z.string().nullable().nullish(),
					Number: z.string().nullable().nullish(),
					Tags: z.array(z.unknown()).nullish(),
					To: z.unknown().nullish(),
					Type: z.unknown().nullish(),
				})
				.nullable()
				.nullish(),
			CustomPrompt: z.string().nullable().nullish(),
			DisableCustomPrompt: z.boolean().nullable().nullish(),
			GloballyVisible: z.boolean().nullable().nullish(),
			HasMembers: z.boolean().nullable().nullish(),
			HolidaysRoute: z
				.looseObject({
					IsPromptEnabled: z.boolean().nullable().nullish(),
					Prompt: z.string().nullable().nullish(),
					Route: z.unknown().nullish(),
				})
				.nullable()
				.nullish(),
			Hours: z
				.looseObject({
					IgnoreHolidays: z.boolean().nullable().nullish(),
					Periods: z.array(z.unknown()).nullish(),
					Type: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			IsDefault: z.boolean().nullable().nullish(),
			Language: z.string().nullable().nullish(),
			LastLoginTime: z.string().nullable().nullish(),
			Members: z
				.array(
					z.looseObject({
						CanDelete: z.boolean().nullable().nullish(),
						GroupId: z.number().nullable().nullish(),
						GroupRights: z.unknown().nullish(),
						Id: z.number().nullable().nullish(),
						MemberName: z.string().nullable().nullish(),
						Name: z.string().nullable().nullish(),
						Number: z.string().nullable().nullish(),
						Rights: z.unknown().nullish(),
						Tags: z.array(z.unknown()).nullish(),
						TranscriptionMode: z.unknown().nullish(),
						Type: z.unknown().nullish(),
					}),
				)
				.nullish(),
			MusicOnHold: z.string().nullable().nullish(),
			Name: z.string().nullable().nullish(),
			OfficeHolidays: z
				.array(
					z.looseObject({
						Day: z.number().nullish(),
						DayEnd: z.number().nullish(),
						Group: z.string().nullable().nullish(),
						HolidayPrompt: z.string().nullable().nullish(),
						Id: z.number().nullish(),
						IsRecurrent: z.boolean().nullable().nullish(),
						Month: z.number().nullish(),
						MonthEnd: z.number().nullish(),
						Name: z.string().nullish(),
						TimeOfEndDate: z.string().nullish(),
						TimeOfStartDate: z.string().nullish(),
						Year: z.number().nullish(),
						YearEnd: z.number().nullish(),
					}),
				)
				.nullish(),
			OfficeRoute: z
				.looseObject({
					IsPromptEnabled: z.boolean().nullable().nullish(),
					Prompt: z.string().nullable().nullish(),
					Route: z.unknown().nullish(),
				})
				.nullable()
				.nullish(),
			OutOfOfficeRoute: z
				.looseObject({
					IsPromptEnabled: z.boolean().nullable().nullish(),
					Prompt: z.string().nullable().nullish(),
					Route: z.unknown().nullish(),
				})
				.nullable()
				.nullish(),
			OverrideExpiresAt: z.string().nullable().nullish(),
			OverrideHolidays: z.boolean().nullable().nullish(),
			PromptSet: z.string().nullable().nullish(),
			Props: z
				.looseObject({
					DectMaxCount: z.number().nullable().nullish(),
					DepartmentContactsMaxCount: z.number().nullable().nullish(),
					Fqdn: z.string().nullable().nullish(),
					LiveChatMaxCount: z.number().nullable().nullish(),
					OutboundRulesMaxCount: z.number().nullable().nullish(),
					PersonalContactsMaxCount: z.number().nullable().nullish(),
					PromptsMaxCount: z.number().nullable().nullish(),
					ResellerId: z.string().nullable().nullish(),
					ResellerName: z.string().nullable().nullish(),
					SbcMaxCount: z.number().nullable().nullish(),
					StartupLicense: z.unknown().nullish(),
					StartupOwnerEmail: z.string().nullable().nullish(),
					SubcriptionExpireDate: z.string().nullable().nullish(),
					Subscription: z.string().nullable().nullish(),
					SubscriptionType: z.string().nullable().nullish(),
					SystemNumberFrom: z.string().nullable().nullish(),
					SystemNumberTo: z.string().nullable().nullish(),
					TrunkNumberFrom: z.string().nullable().nullish(),
					TrunkNumberTo: z.string().nullable().nullish(),
					TrunksMaxCount: z.number().nullable().nullish(),
					UserNumberFrom: z.string().nullable().nullish(),
					UserNumberTo: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			Rights: z
				.array(
					z.looseObject({
						AllowIVR: z.boolean().nullable().nullish(),
						AllowParking: z.boolean().nullable().nullish(),
						AllowToChangePresence: z.boolean().nullable().nullish(),
						AllowToManageCompanyBook: z.boolean().nullable().nullish(),
						AssignClearOperations: z.boolean().nullable().nullish(),
						CanBargeIn: z.boolean().nullable().nullish(),
						CanIntercom: z.boolean().nullable().nullish(),
						CanSeeGroupCalls: z.boolean().nullable().nullish(),
						CanSeeGroupMembers: z.boolean().nullable().nullish(),
						CanSeeGroupRecordings: z.boolean().nullable().nullish(),
						Invalid: z.boolean().nullable().nullish(),
						PerformOperations: z.boolean().nullable().nullish(),
						RoleName: z.string().nullish(),
						ShowMyCalls: z.boolean().nullable().nullish(),
						ShowMyPresence: z.boolean().nullable().nullish(),
						ShowMyPresenceOutside: z.boolean().nullable().nullish(),
					}),
				)
				.nullish(),
			TimeZoneId: z.string().nullable().nullish(),
		}),
		{ body: true, created: true },
	),
	'groups.get': define(
		'GET',
		'/xapi/v1/Groups({Id})',
		{ Id: z.int().positive(), includeMembers: z.boolean().optional() },
		z.looseObject({
			AllowCallService: z.boolean().nullable().nullish(),
			AnswerAfter: z.number().nullable().nullish(),
			BreakRoute: z
				.looseObject({
					IsPromptEnabled: z.boolean().nullable().nullish(),
					Prompt: z.string().nullable().nullish(),
					Route: z.unknown().nullish(),
				})
				.nullable()
				.nullish(),
			BreakTime: z
				.looseObject({
					IgnoreHolidays: z.boolean().nullable().nullish(),
					Periods: z.array(z.unknown()).nullish(),
					Type: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			CallHandlingMode: z.array(z.string()).nullish(),
			CurrentGroupHours: z.string().nullish(),
			CustomOperator: z
				.looseObject({
					External: z.string().nullable().nullish(),
					Name: z.string().nullable().nullish(),
					Number: z.string().nullable().nullish(),
					Tags: z.array(z.unknown()).nullish(),
					To: z.unknown().nullish(),
					Type: z.unknown().nullish(),
				})
				.nullable()
				.nullish(),
			CustomPrompt: z.string().nullable().nullish(),
			DisableCustomPrompt: z.boolean().nullable().nullish(),
			GloballyVisible: z.boolean().nullable().nullish(),
			HasMembers: z.boolean().nullable().nullish(),
			HolidaysRoute: z
				.looseObject({
					IsPromptEnabled: z.boolean().nullable().nullish(),
					Prompt: z.string().nullable().nullish(),
					Route: z.unknown().nullish(),
				})
				.nullable()
				.nullish(),
			Hours: z
				.looseObject({
					IgnoreHolidays: z.boolean().nullable().nullish(),
					Periods: z.array(z.unknown()).nullish(),
					Type: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			IsDefault: z.boolean().nullable().nullish(),
			Language: z.string().nullable().nullish(),
			LastLoginTime: z.string().nullable().nullish(),
			Members: z
				.array(
					z.looseObject({
						CanDelete: z.boolean().nullable().nullish(),
						GroupId: z.number().nullable().nullish(),
						GroupRights: z.unknown().nullish(),
						Id: z.number().nullable().nullish(),
						MemberName: z.string().nullable().nullish(),
						Name: z.string().nullable().nullish(),
						Number: z.string().nullable().nullish(),
						Rights: z.unknown().nullish(),
						Tags: z.array(z.unknown()).nullish(),
						TranscriptionMode: z.unknown().nullish(),
						Type: z.unknown().nullish(),
					}),
				)
				.nullish(),
			MusicOnHold: z.string().nullable().nullish(),
			Name: z.string().nullable().nullish(),
			OfficeHolidays: z
				.array(
					z.looseObject({
						Day: z.number().nullish(),
						DayEnd: z.number().nullish(),
						Group: z.string().nullable().nullish(),
						HolidayPrompt: z.string().nullable().nullish(),
						Id: z.number().nullish(),
						IsRecurrent: z.boolean().nullable().nullish(),
						Month: z.number().nullish(),
						MonthEnd: z.number().nullish(),
						Name: z.string().nullish(),
						TimeOfEndDate: z.string().nullish(),
						TimeOfStartDate: z.string().nullish(),
						Year: z.number().nullish(),
						YearEnd: z.number().nullish(),
					}),
				)
				.nullish(),
			OfficeRoute: z
				.looseObject({
					IsPromptEnabled: z.boolean().nullable().nullish(),
					Prompt: z.string().nullable().nullish(),
					Route: z.unknown().nullish(),
				})
				.nullable()
				.nullish(),
			OutOfOfficeRoute: z
				.looseObject({
					IsPromptEnabled: z.boolean().nullable().nullish(),
					Prompt: z.string().nullable().nullish(),
					Route: z.unknown().nullish(),
				})
				.nullable()
				.nullish(),
			OverrideExpiresAt: z.string().nullable().nullish(),
			OverrideHolidays: z.boolean().nullable().nullish(),
			PromptSet: z.string().nullable().nullish(),
			Props: z
				.looseObject({
					DectMaxCount: z.number().nullable().nullish(),
					DepartmentContactsMaxCount: z.number().nullable().nullish(),
					Fqdn: z.string().nullable().nullish(),
					LiveChatMaxCount: z.number().nullable().nullish(),
					OutboundRulesMaxCount: z.number().nullable().nullish(),
					PersonalContactsMaxCount: z.number().nullable().nullish(),
					PromptsMaxCount: z.number().nullable().nullish(),
					ResellerId: z.string().nullable().nullish(),
					ResellerName: z.string().nullable().nullish(),
					SbcMaxCount: z.number().nullable().nullish(),
					StartupLicense: z.unknown().nullish(),
					StartupOwnerEmail: z.string().nullable().nullish(),
					SubcriptionExpireDate: z.string().nullable().nullish(),
					Subscription: z.string().nullable().nullish(),
					SubscriptionType: z.string().nullable().nullish(),
					SystemNumberFrom: z.string().nullable().nullish(),
					SystemNumberTo: z.string().nullable().nullish(),
					TrunkNumberFrom: z.string().nullable().nullish(),
					TrunkNumberTo: z.string().nullable().nullish(),
					TrunksMaxCount: z.number().nullable().nullish(),
					UserNumberFrom: z.string().nullable().nullish(),
					UserNumberTo: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			Rights: z
				.array(
					z.looseObject({
						AllowIVR: z.boolean().nullable().nullish(),
						AllowParking: z.boolean().nullable().nullish(),
						AllowToChangePresence: z.boolean().nullable().nullish(),
						AllowToManageCompanyBook: z.boolean().nullable().nullish(),
						AssignClearOperations: z.boolean().nullable().nullish(),
						CanBargeIn: z.boolean().nullable().nullish(),
						CanIntercom: z.boolean().nullable().nullish(),
						CanSeeGroupCalls: z.boolean().nullable().nullish(),
						CanSeeGroupMembers: z.boolean().nullable().nullish(),
						CanSeeGroupRecordings: z.boolean().nullable().nullish(),
						Invalid: z.boolean().nullable().nullish(),
						PerformOperations: z.boolean().nullable().nullish(),
						RoleName: z.string().nullish(),
						ShowMyCalls: z.boolean().nullable().nullish(),
						ShowMyPresence: z.boolean().nullable().nullish(),
						ShowMyPresenceOutside: z.boolean().nullable().nullish(),
					}),
				)
				.nullish(),
			TimeZoneId: z.string().nullable().nullish(),
		}),
		{ expandMembers: true },
	),
	'groups.update': define(
		'PATCH',
		'/xapi/v1/Groups({Id})',
		{
			Id: z.int().positive(),
			body: z.strictObject({
				Id: z.int().positive().optional(),
				AllowCallService: z.boolean().nullable().optional(),
				AnswerAfter: z
					.int()
					.min(-2147483648)
					.max(2147483647)
					.nullable()
					.optional(),
				BreakRoute: z
					.strictObject({
						IsPromptEnabled: z.boolean().nullable().optional(),
						Prompt: z.string().nullable().optional(),
						Route: z
							.strictObject({
								External: z.string().nullable().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								To: z
									.enum([
										'None',
										'VoiceMail',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'External',
										'Fax',
										'Boomerang',
										'Deflect',
										'VoiceMailOfDestination',
										'Callback',
										'RoutePoint',
										'ProceedWithNoExceptions',
									])
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
					})
					.nullable()
					.optional(),
				BreakTime: z
					.strictObject({
						IgnoreHolidays: z.boolean().nullable().optional(),
						Periods: z
							.array(
								z.strictObject({
									DayOfWeek: z
										.enum([
											'Sunday',
											'Monday',
											'Tuesday',
											'Wednesday',
											'Thursday',
											'Friday',
											'Saturday',
										])
										.optional(),
									Start: z.string().nullable().optional(),
									Stop: z.string().nullable().optional(),
								}),
							)
							.optional(),
						Type: z
							.enum([
								'AllHours',
								'OfficeHours',
								'OutOfOfficeHours',
								'SpecificHours',
								'SpecificHoursExcludingHolidays',
								'OutOfSpecificHours',
								'OutOfSpecificHoursIncludingHolidays',
								'Never',
								'BreakTime',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				CallHandlingMode: z
					.array(z.enum(['WelcomeMessageForIncomingCalls', 'HoldCall']))
					.optional(),
				CurrentGroupHours: z
					.enum([
						'Default',
						'ForceOpened',
						'ForceClosed',
						'ForceBreak',
						'ForceCustomOperator',
						'ForceHoliday',
						'HasForcedMask',
					])
					.optional(),
				CustomOperator: z
					.strictObject({
						External: z.string().nullable().optional(),
						Name: z.string().nullable().optional(),
						Number: z.string().nullable().optional(),
						Tags: z
							.array(
								z.enum([
									'MS',
									'Teams',
									'Google',
									'WakeUp',
									'FaxServer',
									'Principal',
									'WeakID',
									'WeakPass',
									'WM',
									'AI',
								]),
							)
							.optional(),
						To: z
							.enum([
								'None',
								'VoiceMail',
								'Extension',
								'Queue',
								'RingGroup',
								'IVR',
								'External',
								'Fax',
								'Boomerang',
								'Deflect',
								'VoiceMailOfDestination',
								'Callback',
								'RoutePoint',
								'ProceedWithNoExceptions',
							])
							.optional(),
						Type: z
							.enum([
								'None',
								'Extension',
								'Queue',
								'RingGroup',
								'IVR',
								'Fax',
								'Conference',
								'SpecialMenu',
								'Parking',
								'ExternalLine',
								'Group',
								'RoutePoint',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				CustomPrompt: z.string().nullable().optional(),
				DisableCustomPrompt: z.boolean().nullable().optional(),
				GloballyVisible: z.boolean().nullable().optional(),
				HasMembers: z.boolean().nullable().optional(),
				HolidaysRoute: z
					.strictObject({
						IsPromptEnabled: z.boolean().nullable().optional(),
						Prompt: z.string().nullable().optional(),
						Route: z
							.strictObject({
								External: z.string().nullable().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								To: z
									.enum([
										'None',
										'VoiceMail',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'External',
										'Fax',
										'Boomerang',
										'Deflect',
										'VoiceMailOfDestination',
										'Callback',
										'RoutePoint',
										'ProceedWithNoExceptions',
									])
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
					})
					.nullable()
					.optional(),
				Hours: z
					.strictObject({
						IgnoreHolidays: z.boolean().nullable().optional(),
						Periods: z
							.array(
								z.strictObject({
									DayOfWeek: z
										.enum([
											'Sunday',
											'Monday',
											'Tuesday',
											'Wednesday',
											'Thursday',
											'Friday',
											'Saturday',
										])
										.optional(),
									Start: z.string().nullable().optional(),
									Stop: z.string().nullable().optional(),
								}),
							)
							.optional(),
						Type: z
							.enum([
								'AllHours',
								'OfficeHours',
								'OutOfOfficeHours',
								'SpecificHours',
								'SpecificHoursExcludingHolidays',
								'OutOfSpecificHours',
								'OutOfSpecificHoursIncludingHolidays',
								'Never',
								'BreakTime',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				IsDefault: z.boolean().nullable().optional(),
				Language: z.string().nullable().optional(),
				LastLoginTime: z.iso.datetime({ offset: true }).nullable().optional(),
				Members: z
					.array(
						z.strictObject({
							CanDelete: z.boolean().nullable().optional(),
							GroupId: z
								.int()
								.min(-2147483648)
								.max(2147483647)
								.nullable()
								.optional(),
							GroupRights: z
								.strictObject({
									AllowIVR: z.boolean().nullable().optional(),
									AllowParking: z.boolean().nullable().optional(),
									AllowToChangePresence: z.boolean().nullable().optional(),
									AllowToManageCompanyBook: z.boolean().nullable().optional(),
									AssignClearOperations: z.boolean().nullable().optional(),
									CanBargeIn: z.boolean().nullable().optional(),
									CanIntercom: z.boolean().nullable().optional(),
									CanSeeGroupCalls: z.boolean().nullable().optional(),
									CanSeeGroupMembers: z.boolean().nullable().optional(),
									CanSeeGroupRecordings: z.boolean().nullable().optional(),
									Invalid: z.boolean().nullable().optional(),
									PerformOperations: z.boolean().nullable().optional(),
									RoleName: z.string().optional(),
									ShowMyCalls: z.boolean().nullable().optional(),
									ShowMyPresence: z.boolean().nullable().optional(),
									ShowMyPresenceOutside: z.boolean().nullable().optional(),
								})
								.nullable()
								.optional(),
							Id: z
								.int()
								.min(-2147483648)
								.max(2147483647)
								.nullable()
								.optional(),
							MemberName: z.string().nullable().optional(),
							Name: z.string().nullable().optional(),
							Number: z.string().nullable().optional(),
							Rights: z
								.strictObject({
									AllowIVR: z.boolean().nullable().optional(),
									AllowParking: z.boolean().nullable().optional(),
									AllowToChangePresence: z.boolean().nullable().optional(),
									AllowToManageCompanyBook: z.boolean().nullable().optional(),
									AssignClearOperations: z.boolean().nullable().optional(),
									CanBargeIn: z.boolean().nullable().optional(),
									CanIntercom: z.boolean().nullable().optional(),
									CanSeeGroupCalls: z.boolean().nullable().optional(),
									CanSeeGroupMembers: z.boolean().nullable().optional(),
									CanSeeGroupRecordings: z.boolean().nullable().optional(),
									Invalid: z.boolean().nullable().optional(),
									PerformOperations: z.boolean().nullable().optional(),
									RoleName: z.string().optional(),
									ShowMyCalls: z.boolean().nullable().optional(),
									ShowMyPresence: z.boolean().nullable().optional(),
									ShowMyPresenceOutside: z.boolean().nullable().optional(),
								})
								.nullable()
								.optional(),
							Tags: z
								.array(
									z.enum([
										'MS',
										'Teams',
										'Google',
										'WakeUp',
										'FaxServer',
										'Principal',
										'WeakID',
										'WeakPass',
										'WM',
										'AI',
									]),
								)
								.optional(),
							TranscriptionMode: z
								.enum(['Nothing', 'Voicemail', 'Recordings', 'Both', 'Inherit'])
								.optional(),
							Type: z
								.enum([
									'None',
									'Extension',
									'Queue',
									'RingGroup',
									'IVR',
									'Fax',
									'Conference',
									'SpecialMenu',
									'Parking',
									'ExternalLine',
									'Group',
									'RoutePoint',
								])
								.optional(),
						}),
					)
					.optional(),
				MusicOnHold: z.string().nullable().optional(),
				Name: z.string().nullable().optional(),
				OfficeHolidays: z
					.array(
						z.strictObject({
							Day: z.int().optional(),
							DayEnd: z.int().optional(),
							Group: z.string().nullable().optional(),
							HolidayPrompt: z.string().nullable().optional(),
							Id: z.int().min(-2147483648).max(2147483647).optional(),
							IsRecurrent: z.boolean().nullable().optional(),
							Month: z.int().optional(),
							MonthEnd: z.int().optional(),
							Name: z.string().optional(),
							TimeOfEndDate: z.string().optional(),
							TimeOfStartDate: z.string().optional(),
							Year: z.int().min(-2147483648).max(2147483647).optional(),
							YearEnd: z.int().min(-2147483648).max(2147483647).optional(),
						}),
					)
					.optional(),
				OfficeRoute: z
					.strictObject({
						IsPromptEnabled: z.boolean().nullable().optional(),
						Prompt: z.string().nullable().optional(),
						Route: z
							.strictObject({
								External: z.string().nullable().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								To: z
									.enum([
										'None',
										'VoiceMail',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'External',
										'Fax',
										'Boomerang',
										'Deflect',
										'VoiceMailOfDestination',
										'Callback',
										'RoutePoint',
										'ProceedWithNoExceptions',
									])
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
					})
					.nullable()
					.optional(),
				OutOfOfficeRoute: z
					.strictObject({
						IsPromptEnabled: z.boolean().nullable().optional(),
						Prompt: z.string().nullable().optional(),
						Route: z
							.strictObject({
								External: z.string().nullable().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								To: z
									.enum([
										'None',
										'VoiceMail',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'External',
										'Fax',
										'Boomerang',
										'Deflect',
										'VoiceMailOfDestination',
										'Callback',
										'RoutePoint',
										'ProceedWithNoExceptions',
									])
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
					})
					.nullable()
					.optional(),
				OverrideExpiresAt: z.iso
					.datetime({ offset: true })
					.nullable()
					.optional(),
				OverrideHolidays: z.boolean().nullable().optional(),
				PromptSet: z.string().nullable().optional(),
				Props: z
					.strictObject({
						DectMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						DepartmentContactsMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						Fqdn: z.string().nullable().optional(),
						LiveChatMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						OutboundRulesMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						PersonalContactsMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						PromptsMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						ResellerId: z.string().nullable().optional(),
						ResellerName: z.string().nullable().optional(),
						SbcMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						StartupLicense: z.enum(['Free', 'Pro']).optional(),
						StartupOwnerEmail: z.string().nullable().optional(),
						SubcriptionExpireDate: z.iso
							.datetime({ offset: true })
							.nullable()
							.optional(),
						Subscription: z.string().nullable().optional(),
						SubscriptionType: z.string().nullable().optional(),
						SystemNumberFrom: z.string().nullable().optional(),
						SystemNumberTo: z.string().nullable().optional(),
						TrunkNumberFrom: z.string().nullable().optional(),
						TrunkNumberTo: z.string().nullable().optional(),
						TrunksMaxCount: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						UserNumberFrom: z.string().nullable().optional(),
						UserNumberTo: z.string().nullable().optional(),
					})
					.nullable()
					.optional(),
				Rights: z
					.array(
						z.strictObject({
							AllowIVR: z.boolean().nullable().optional(),
							AllowParking: z.boolean().nullable().optional(),
							AllowToChangePresence: z.boolean().nullable().optional(),
							AllowToManageCompanyBook: z.boolean().nullable().optional(),
							AssignClearOperations: z.boolean().nullable().optional(),
							CanBargeIn: z.boolean().nullable().optional(),
							CanIntercom: z.boolean().nullable().optional(),
							CanSeeGroupCalls: z.boolean().nullable().optional(),
							CanSeeGroupMembers: z.boolean().nullable().optional(),
							CanSeeGroupRecordings: z.boolean().nullable().optional(),
							Invalid: z.boolean().nullable().optional(),
							PerformOperations: z.boolean().nullable().optional(),
							RoleName: z.string().optional(),
							ShowMyCalls: z.boolean().nullable().optional(),
							ShowMyPresence: z.boolean().nullable().optional(),
							ShowMyPresenceOutside: z.boolean().nullable().optional(),
						}),
					)
					.optional(),
				TimeZoneId: z.string().nullable().optional(),
			}),
		},
		z.never(),
		{ body: true, matchBodyId: true },
	),
	'groups.delete': define(
		'DELETE',
		'/xapi/v1/Groups({Id})',
		{ Id: z.int().positive() },
		z.never(),
		{},
	),
	'groups.listMembers': define(
		'GET',
		'/xapi/v1/Groups({Id})/Members',
		{
			Id: z.int().positive(),
			top: z.int().positive().optional(),
			skip: z.int().nonnegative().optional(),
			count: z.boolean().optional(),
		},
		z.looseObject({
			'@odata.count': z.number().nullable().nullish(),
			value: z
				.array(
					z.looseObject({
						CanDelete: z.boolean().nullable().nullish(),
						GroupId: z.number().nullable().nullish(),
						GroupRights: z.unknown().nullish(),
						Id: z.number().nullable().nullish(),
						MemberName: z.string().nullable().nullish(),
						Name: z.string().nullable().nullish(),
						Number: z.string().nullable().nullish(),
						Rights: z.unknown().nullish(),
						Tags: z.array(z.unknown()).nullish(),
						TranscriptionMode: z.unknown().nullish(),
						Type: z.unknown().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'groups.deleteCompany': define(
		'POST',
		'/xapi/v1/Groups/Pbx.DeleteCompanyById',
		{ body: z.strictObject({ id: z.int().min(1) }) },
		z.never(),
		{ body: true },
	),
	'users.list': define(
		'GET',
		'/xapi/v1/Users',
		{
			top: z.int().positive().optional(),
			skip: z.int().nonnegative().optional(),
			count: z.boolean().optional(),
			EmailAddress: z.email().optional(),
		},
		z.looseObject({
			'@odata.count': z.number().nullable().nullish(),
			value: z
				.array(
					z.looseObject({
						AccessPassword: z.unknown().nullish(),
						AgentSettings: z.unknown().nullish(),
						AIAgent: z.unknown().nullish(),
						AllowLanOnly: z.unknown().nullish(),
						AllowOwnRecordings: z.unknown().nullish(),
						AuthID: z.unknown().nullish(),
						AuthPassword: z.unknown().nullish(),
						Blfs: z.unknown().nullish(),
						BlockTunnel: z.unknown().nullish(),
						BreakTime: z.unknown().nullish(),
						CallScreening: z.unknown().nullish(),
						ContactImage: z.unknown().nullish(),
						CurrentProfileName: z.unknown().nullish(),
						DatevEnabled: z.unknown().nullish(),
						DeskphonePassword: z.unknown().nullish(),
						DisplayName: z.unknown().nullish(),
						EmailAddress: z.unknown().nullish(),
						EmergencyAdditionalInfo: z.unknown().nullish(),
						EmergencyLocationId: z.unknown().nullish(),
						Enable2FA: z.unknown().nullish(),
						Enabled: z.unknown().nullish(),
						EnableHotdesking: z.unknown().nullish(),
						FirstName: z.unknown().nullish(),
						ForbidRecording: z.unknown().nullish(),
						ForwardingExceptions: z.unknown().nullish(),
						ForwardingProfiles: z.unknown().nullish(),
						GoogleCalendarEnabled: z.unknown().nullish(),
						GoogleContactsEnabled: z.unknown().nullish(),
						GoogleSignInEnabled: z.unknown().nullish(),
						Greetings: z.unknown().nullish(),
						HideInPhonebook: z.unknown().nullish(),
						HotdeskingAssignment: z.unknown().nullish(),
						Hours: z.unknown().nullish(),
						Internal: z.unknown().nullish(),
						IsRegistered: z.unknown().nullish(),
						IsRestricted: z.unknown().nullish(),
						Language: z.unknown().nullish(),
						LastName: z.unknown().nullish(),
						Mobile: z.unknown().nullish(),
						MS365CalendarEnabled: z.unknown().nullish(),
						MS365ContactsEnabled: z.unknown().nullish(),
						MS365SignInEnabled: z.unknown().nullish(),
						MS365TeamsEnabled: z.unknown().nullish(),
						MyPhoneAllowDeleteRecordings: z.unknown().nullish(),
						MyPhoneHideForwardings: z.unknown().nullish(),
						MyPhonePush: z.unknown().nullish(),
						MyPhoneShowRecordings: z.unknown().nullish(),
						OfficeHoursProps: z.unknown().nullish(),
						OutboundCallerID: z.unknown().nullish(),
						PbxDeliversAudio: z.unknown().nullish(),
						Phones: z.unknown().nullish(),
						PinProtected: z.unknown().nullish(),
						PinProtectTimeout: z.unknown().nullish(),
						PrimaryGroupId: z.unknown().nullish(),
						PromptSet: z.unknown().nullish(),
						QueueStatus: z.unknown().nullish(),
						RecordCalls: z.unknown().nullish(),
						RecordEmailNotify: z.unknown().nullish(),
						RecordExternalCallsOnly: z.unknown().nullish(),
						Require2FA: z.unknown().nullish(),
						SendEmailMissedCalls: z.unknown().nullish(),
						SIPID: z.unknown().nullish(),
						SRTPMode: z.unknown().nullish(),
						Tags: z.unknown().nullish(),
						VMDisablePinAuth: z.unknown().nullish(),
						VMEmailOptions: z.unknown().nullish(),
						VMEnabled: z.unknown().nullish(),
						VMPIN: z.unknown().nullish(),
						VMPlayCallerID: z.unknown().nullish(),
						VMPlayMsgDateTime: z.unknown().nullish(),
						WebMeetingApproveParticipants: z.unknown().nullish(),
						WebMeetingFriendlyName: z.unknown().nullish(),
					}),
				)
				.nullish(),
		}),
		{ filter: 'EmailAddress' },
	),
	'users.create': define(
		'POST',
		'/xapi/v1/Users',
		{
			body: z.strictObject({
				Number: z.string().min(1).optional(),
				AccessPassword: z.string().nullable().optional(),
				AgentSettings: z
					.strictObject({
						AbusiveCallerAction: z
							.strictObject({
								Action: z.string().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						AgentFallback: z
							.strictObject({
								Action: z.string().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						AgentType: z.string().nullable().optional(),
						AllowedExtensions: z.string().nullable().optional(),
						AllowWebsearch: z.boolean().nullable().optional(),
						BossInterruptionSettings: z
							.strictObject({
								Block: z
									.strictObject({
										Action: z.string().nullable().optional(),
										Instructions: z.string().nullable().optional(),
									})
									.nullable()
									.optional(),
								Interrupt: z
									.strictObject({
										Action: z.string().nullable().optional(),
										Instructions: z.string().nullable().optional(),
									})
									.nullable()
									.optional(),
								Notify: z
									.strictObject({
										Action: z.string().nullable().optional(),
										Instructions: z.string().nullable().optional(),
									})
									.nullable()
									.optional(),
							})
							.nullable()
							.optional(),
						CallerDoesNotRespondAction: z
							.strictObject({
								Action: z.string().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						CheckStatusBeforeTransfer: z.boolean().nullable().optional(),
						EnableNameMatching: z.boolean().nullable().optional(),
						FirstMessage: z.string().nullable().optional(),
						HumanHandoff: z
							.strictObject({
								Description: z.string().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						Knowledgebase: z.array(z.string()).optional(),
						Language: z.string().nullable().optional(),
						MaxCallDuration: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						PhonebookOverride: z
							.strictObject({
								Hidden: z.boolean().nullable().optional(),
								Id: z.int().min(-2147483648).max(2147483647).optional(),
								MemberOf: z
									.array(
										z.strictObject({
											GroupID: z
												.int()
												.min(-2147483648)
												.max(2147483647)
												.optional(),
											IsPrimary: z.boolean().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											RoleName: z.string().nullable().optional(),
										}),
									)
									.optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						RoutingDirectory: z
							.array(
								z.strictObject({
									Description: z.string().optional(),
									Name: z.string().nullable().optional(),
									Number: z.string().nullable().optional(),
									Tags: z
										.array(
											z.enum([
												'MS',
												'Teams',
												'Google',
												'WakeUp',
												'FaxServer',
												'Principal',
												'WeakID',
												'WeakPass',
												'WM',
												'AI',
											]),
										)
										.optional(),
									Type: z
										.enum([
											'None',
											'Extension',
											'Queue',
											'RingGroup',
											'IVR',
											'Fax',
											'Conference',
											'SpecialMenu',
											'Parking',
											'ExternalLine',
											'Group',
											'RoutePoint',
										])
										.optional(),
								}),
							)
							.optional(),
						SpamAction: z
							.strictObject({
								Action: z.string().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						SpamInstructions: z.string().nullable().optional(),
						SwitchLanguage: z.boolean().nullable().optional(),
						SystemPrompt: z.string().nullable().optional(),
						Voice: z.string().nullable().optional(),
					})
					.nullable()
					.optional(),
				AIAgent: z.boolean().nullable().optional(),
				AllowLanOnly: z.boolean().nullable().optional(),
				AllowOwnRecordings: z.boolean().nullable().optional(),
				AuthID: z.string().nullable().optional(),
				AuthPassword: z.string().nullable().optional(),
				Blfs: z.string().max(20480).nullable().optional(),
				BlockTunnel: z.boolean().nullable().optional(),
				BreakTime: z
					.strictObject({
						IgnoreHolidays: z.boolean().nullable().optional(),
						Periods: z
							.array(
								z.strictObject({
									DayOfWeek: z
										.enum([
											'Sunday',
											'Monday',
											'Tuesday',
											'Wednesday',
											'Thursday',
											'Friday',
											'Saturday',
										])
										.optional(),
									Start: z.string().nullable().optional(),
									Stop: z.string().nullable().optional(),
								}),
							)
							.optional(),
						Type: z
							.enum([
								'AllHours',
								'OfficeHours',
								'OutOfOfficeHours',
								'SpecificHours',
								'SpecificHoursExcludingHolidays',
								'OutOfSpecificHours',
								'OutOfSpecificHoursIncludingHolidays',
								'Never',
								'BreakTime',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				CallScreening: z.boolean().nullable().optional(),
				ContactImage: z.string().nullable().optional(),
				CurrentProfileName: z.string().nullable().optional(),
				DatevEnabled: z.boolean().nullable().optional(),
				DeskphonePassword: z.string().nullable().optional(),
				DisplayName: z.string().nullable().optional(),
				EmailAddress: z.string().nullable().optional(),
				EmergencyAdditionalInfo: z.string().nullable().optional(),
				EmergencyLocationId: z.string().nullable().optional(),
				Enable2FA: z.boolean().nullable().optional(),
				Enabled: z.boolean().nullable().optional(),
				EnableHotdesking: z.boolean().nullable().optional(),
				FirstName: z.string().nullable().optional(),
				ForbidRecording: z.boolean().nullable().optional(),
				ForwardingExceptions: z
					.array(
						z.strictObject({
							CallType: z
								.enum(['AllCalls', 'InternalCallsOnly', 'ExternalCallsOnly'])
								.optional(),
							Condition: z
								.enum([
									'NoAnswer',
									'PhoneBusy',
									'PhoneNotRegistered',
									'ForwardAll',
									'BasedOnCallerID',
									'BasedOnDID',
								])
								.optional(),
							Data: z.string().nullable().optional(),
							Destination: z
								.strictObject({
									External: z.string().nullable().optional(),
									Name: z.string().nullable().optional(),
									Number: z.string().nullable().optional(),
									Tags: z
										.array(
											z.enum([
												'MS',
												'Teams',
												'Google',
												'WakeUp',
												'FaxServer',
												'Principal',
												'WeakID',
												'WeakPass',
												'WM',
												'AI',
											]),
										)
										.optional(),
									To: z
										.enum([
											'None',
											'VoiceMail',
											'Extension',
											'Queue',
											'RingGroup',
											'IVR',
											'External',
											'Fax',
											'Boomerang',
											'Deflect',
											'VoiceMailOfDestination',
											'Callback',
											'RoutePoint',
											'ProceedWithNoExceptions',
										])
										.optional(),
									Type: z
										.enum([
											'None',
											'Extension',
											'Queue',
											'RingGroup',
											'IVR',
											'Fax',
											'Conference',
											'SpecialMenu',
											'Parking',
											'ExternalLine',
											'Group',
											'RoutePoint',
										])
										.optional(),
								})
								.nullable()
								.optional(),
							Enabled: z.boolean().nullable().optional(),
							Hours: z
								.strictObject({
									IgnoreHolidays: z.boolean().nullable().optional(),
									Periods: z
										.array(
											z.strictObject({
												DayOfWeek: z
													.enum([
														'Sunday',
														'Monday',
														'Tuesday',
														'Wednesday',
														'Thursday',
														'Friday',
														'Saturday',
													])
													.optional(),
												Start: z.string().nullable().optional(),
												Stop: z.string().nullable().optional(),
											}),
										)
										.optional(),
									Type: z
										.enum([
											'AllHours',
											'OfficeHours',
											'OutOfOfficeHours',
											'SpecificHours',
											'SpecificHoursExcludingHolidays',
											'OutOfSpecificHours',
											'OutOfSpecificHoursIncludingHolidays',
											'Never',
											'BreakTime',
										])
										.optional(),
								})
								.nullable()
								.optional(),
							Id: z.int().min(-2147483648).max(2147483647).optional(),
						}),
					)
					.optional(),
				ForwardingProfiles: z
					.array(
						z.strictObject({
							AcceptMultipleCalls: z.boolean().nullable().optional(),
							AvailableRoute: z
								.strictObject({
									BusyAllCalls: z.boolean().nullable().optional(),
									BusyExternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									BusyInternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									NoAnswerAllCalls: z.boolean().nullable().optional(),
									NoAnswerExternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									NoAnswerInternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									NotRegisteredAllCalls: z.boolean().nullable().optional(),
									NotRegisteredExternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									NotRegisteredInternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
								})
								.nullable()
								.optional(),
							AwayRoute: z
								.strictObject({
									AllHoursExternal: z.boolean().nullable().optional(),
									AllHoursInternal: z.boolean().nullable().optional(),
									External: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									Internal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
								})
								.nullable()
								.optional(),
							BlockPushCalls: z.boolean().nullable().optional(),
							CustomMessage: z.string().nullable().optional(),
							CustomName: z.string().nullable().optional(),
							DisableRingGroupCalls: z.boolean().nullable().optional(),
							Id: z.int().min(-2147483648).max(2147483647).optional(),
							Name: z.string().nullable().optional(),
							NoAnswerTimeout: z
								.int()
								.min(-2147483648)
								.max(2147483647)
								.nullable()
								.optional(),
							OfficeHoursAutoQueueLogOut: z.boolean().nullable().optional(),
							RingMyMobile: z.boolean().nullable().optional(),
						}),
					)
					.optional(),
				GoogleCalendarEnabled: z.boolean().nullable().optional(),
				GoogleContactsEnabled: z.boolean().nullable().optional(),
				GoogleSignInEnabled: z.boolean().nullable().optional(),
				Greetings: z
					.array(
						z.strictObject({
							DisplayName: z.string().nullable().optional(),
							Filename: z.string().nullable().optional(),
							Type: z
								.enum([
									'Default',
									'Available',
									'Away',
									'OutOfOffice',
									'Available2',
									'OutOfOffice2',
								])
								.optional(),
						}),
					)
					.optional(),
				HideInPhonebook: z.boolean().nullable().optional(),
				HotdeskingAssignment: z.string().nullable().optional(),
				Hours: z
					.strictObject({
						IgnoreHolidays: z.boolean().nullable().optional(),
						Periods: z
							.array(
								z.strictObject({
									DayOfWeek: z
										.enum([
											'Sunday',
											'Monday',
											'Tuesday',
											'Wednesday',
											'Thursday',
											'Friday',
											'Saturday',
										])
										.optional(),
									Start: z.string().nullable().optional(),
									Stop: z.string().nullable().optional(),
								}),
							)
							.optional(),
						Type: z
							.enum([
								'AllHours',
								'OfficeHours',
								'OutOfOfficeHours',
								'SpecificHours',
								'SpecificHoursExcludingHolidays',
								'OutOfSpecificHours',
								'OutOfSpecificHoursIncludingHolidays',
								'Never',
								'BreakTime',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				Internal: z.boolean().nullable().optional(),
				IsRegistered: z.boolean().nullable().optional(),
				IsRestricted: z.boolean().nullable().optional(),
				Language: z.string().nullable().optional(),
				LastName: z.string().nullable().optional(),
				Mobile: z.string().nullable().optional(),
				MS365CalendarEnabled: z.boolean().nullable().optional(),
				MS365ContactsEnabled: z.boolean().nullable().optional(),
				MS365SignInEnabled: z.boolean().nullable().optional(),
				MS365TeamsEnabled: z.boolean().nullable().optional(),
				MyPhoneAllowDeleteRecordings: z.boolean().nullable().optional(),
				MyPhoneHideForwardings: z.boolean().nullable().optional(),
				MyPhonePush: z.boolean().nullable().optional(),
				MyPhoneShowRecordings: z.boolean().nullable().optional(),
				OfficeHoursProps: z
					.array(
						z.enum([
							'GlobalSchedule',
							'AutoSwitchProfiles',
							'AutoQueueLogOut',
							'BlockOutboundCalls',
						]),
					)
					.optional(),
				OutboundCallerID: z.string().nullable().optional(),
				PbxDeliversAudio: z.boolean().nullable().optional(),
				Phones: z
					.array(
						z.strictObject({
							Id: z.int().min(-2147483648).max(2147483647).optional(),
							Interface: z.string().nullable().optional(),
							MacAddress: z.string().nullable().optional(),
							Name: z.string().nullable().optional(),
							ProvisioningLinkExt: z.string().nullable().optional(),
							ProvisioningLinkLocal: z.string().nullable().optional(),
							Settings: z
								.strictObject({
									AllowCustomQueueRingtones: z.boolean().nullable().optional(),
									Backlight: z.string().nullable().optional(),
									Codecs: z.array(z.string()).optional(),
									CustomLogo: z.string().nullable().optional(),
									CustomQueueRingtones: z
										.array(
											z.strictObject({
												Queue: z.string().nullable().optional(),
												Ringtone: z.string().nullable().optional(),
											}),
										)
										.optional(),
									DateFormat: z.string().nullable().optional(),
									Firmware: z.string().nullable().optional(),
									FirmwareLang: z.string().nullable().optional(),
									IsLogoCustomizable: z.boolean().nullable().optional(),
									IsSBC: z.boolean().nullable().optional(),
									LlDpInfo: z
										.strictObject({
											Configurable: z.boolean().nullable().optional(),
											Value: z.boolean().nullable().optional(),
										})
										.nullable()
										.optional(),
									LocalRTPPortEnd: z
										.int()
										.min(-2147483648)
										.max(2147483647)
										.nullable()
										.optional(),
									LocalRTPPortStart: z
										.int()
										.min(-2147483648)
										.max(2147483647)
										.nullable()
										.optional(),
									LocalSipPort: z
										.int()
										.min(-2147483648)
										.max(2147483647)
										.nullable()
										.optional(),
									LogoDescription: z.string().nullable().optional(),
									LogoFileExtensionAllowed: z.array(z.string()).optional(),
									PhoneLanguage: z.string().nullable().optional(),
									PowerLed: z.string().nullable().optional(),
									ProvisionExtendedData: z.string().nullable().optional(),
									ProvisionType: z
										.enum([
											'LocalLan',
											'RemoteExt',
											'RemoteExtSipProxyMgr',
											'SBC',
										])
										.optional(),
									QueueRingTone: z.string().nullable().optional(),
									RemoteSpmHost: z.string().nullable().optional(),
									RemoteSpmPort: z
										.int()
										.min(-2147483648)
										.max(2147483647)
										.nullable()
										.optional(),
									RingTone: z.string().nullable().optional(),
									RpsExpirationUTC: z.iso
										.datetime({ offset: true })
										.nullable()
										.optional(),
									SbcName: z.string().nullable().optional(),
									ScreenSaver: z.string().nullable().optional(),
									Secret: z.string().nullable().optional(),
									Srtp: z.string().nullable().optional(),
									TimeFormat: z.string().nullable().optional(),
									TimeZone: z.string().nullable().optional(),
									VlanInfos: z
										.array(
											z.strictObject({
												Configurable: z.boolean().nullable().optional(),
												Enabled: z.boolean().nullable().optional(),
												Priority: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
												PriorityConfigurable: z.boolean().nullable().optional(),
												PriorityMax: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
												PriorityMin: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
												Type: z.enum(['Wan', 'Pc']).optional(),
												VlanId: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
												VlanIdMax: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
												VlanIdMin: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
											}),
										)
										.optional(),
									XferType: z.enum(['BXfer', 'AttXfer']).optional(),
								})
								.nullable()
								.optional(),
							TemplateName: z.string().nullable().optional(),
						}),
					)
					.optional(),
				PinProtected: z.boolean().nullable().optional(),
				PinProtectTimeout: z
					.int()
					.min(-2147483648)
					.max(2147483647)
					.nullable()
					.optional(),
				PrimaryGroupId: z
					.int()
					.min(-2147483648)
					.max(2147483647)
					.nullable()
					.optional(),
				PromptSet: z.string().nullable().optional(),
				QueueStatus: z.enum(['LoggedOut', 'LoggedIn']).optional(),
				RecordCalls: z.boolean().nullable().optional(),
				RecordEmailNotify: z.boolean().nullable().optional(),
				RecordExternalCallsOnly: z.boolean().nullable().optional(),
				Require2FA: z.boolean().nullable().optional(),
				SendEmailMissedCalls: z.boolean().nullable().optional(),
				SIPID: z.string().nullable().optional(),
				SRTPMode: z
					.enum(['SRTPDisabled', 'SRTPEnabled', 'SRTPEnforced'])
					.optional(),
				Tags: z
					.array(
						z.enum([
							'MS',
							'Teams',
							'Google',
							'WakeUp',
							'FaxServer',
							'Principal',
							'WeakID',
							'WeakPass',
							'WM',
							'AI',
						]),
					)
					.optional(),
				VMDisablePinAuth: z.boolean().nullable().optional(),
				VMEmailOptions: z
					.enum([
						'None',
						'Notification',
						'Attachment',
						'AttachmentAndDelete',
						'VmailToMembers',
						'EmailToExtrasOnly',
					])
					.optional(),
				VMEnabled: z.boolean().nullable().optional(),
				VMPIN: z.string().nullable().optional(),
				VMPlayCallerID: z.boolean().nullable().optional(),
				VMPlayMsgDateTime: z.enum(['None', 'Play12Hr', 'Play24Hr']).optional(),
				WebMeetingApproveParticipants: z.boolean().nullable().optional(),
				WebMeetingFriendlyName: z.string().nullable().optional(),
			}),
		},
		z.looseObject({
			AccessPassword: z.string().nullable().nullish(),
			AgentSettings: z
				.looseObject({
					AbusiveCallerAction: z.unknown().nullish(),
					AgentFallback: z.unknown().nullish(),
					AgentType: z.string().nullable().nullish(),
					AllowedExtensions: z.string().nullable().nullish(),
					AllowWebsearch: z.boolean().nullable().nullish(),
					BossInterruptionSettings: z.unknown().nullish(),
					CallerDoesNotRespondAction: z.unknown().nullish(),
					CheckStatusBeforeTransfer: z.boolean().nullable().nullish(),
					EnableNameMatching: z.boolean().nullable().nullish(),
					FirstMessage: z.string().nullable().nullish(),
					HumanHandoff: z.unknown().nullish(),
					Knowledgebase: z.array(z.unknown()).nullish(),
					Language: z.string().nullable().nullish(),
					MaxCallDuration: z.number().nullable().nullish(),
					PhonebookOverride: z.unknown().nullish(),
					RoutingDirectory: z.array(z.unknown()).nullish(),
					SpamAction: z.unknown().nullish(),
					SpamInstructions: z.string().nullable().nullish(),
					SwitchLanguage: z.boolean().nullable().nullish(),
					SystemPrompt: z.string().nullable().nullish(),
					Voice: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			AIAgent: z.boolean().nullable().nullish(),
			AllowLanOnly: z.boolean().nullable().nullish(),
			AllowOwnRecordings: z.boolean().nullable().nullish(),
			AuthID: z.string().nullable().nullish(),
			AuthPassword: z.string().nullable().nullish(),
			Blfs: z.string().nullable().nullish(),
			BlockTunnel: z.boolean().nullable().nullish(),
			BreakTime: z
				.looseObject({
					IgnoreHolidays: z.boolean().nullable().nullish(),
					Periods: z.array(z.unknown()).nullish(),
					Type: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			CallScreening: z.boolean().nullable().nullish(),
			ContactImage: z.string().nullable().nullish(),
			CurrentProfileName: z.string().nullable().nullish(),
			DatevEnabled: z.boolean().nullable().nullish(),
			DeskphonePassword: z.string().nullable().nullish(),
			DisplayName: z.string().nullable().nullish(),
			EmailAddress: z.string().nullable().nullish(),
			EmergencyAdditionalInfo: z.string().nullable().nullish(),
			EmergencyLocationId: z.string().nullable().nullish(),
			Enable2FA: z.boolean().nullable().nullish(),
			Enabled: z.boolean().nullable().nullish(),
			EnableHotdesking: z.boolean().nullable().nullish(),
			FirstName: z.string().nullable().nullish(),
			ForbidRecording: z.boolean().nullable().nullish(),
			ForwardingExceptions: z
				.array(
					z.looseObject({
						CallType: z.unknown().nullish(),
						Condition: z.unknown().nullish(),
						Data: z.string().nullable().nullish(),
						Destination: z.unknown().nullish(),
						Enabled: z.boolean().nullable().nullish(),
						Hours: z.unknown().nullish(),
						Id: z.number().nullish(),
					}),
				)
				.nullish(),
			ForwardingProfiles: z
				.array(
					z.looseObject({
						AcceptMultipleCalls: z.boolean().nullable().nullish(),
						AvailableRoute: z.unknown().nullish(),
						AwayRoute: z.unknown().nullish(),
						BlockPushCalls: z.boolean().nullable().nullish(),
						CustomMessage: z.string().nullable().nullish(),
						CustomName: z.string().nullable().nullish(),
						DisableRingGroupCalls: z.boolean().nullable().nullish(),
						Id: z.number().nullish(),
						Name: z.string().nullable().nullish(),
						NoAnswerTimeout: z.number().nullable().nullish(),
						OfficeHoursAutoQueueLogOut: z.boolean().nullable().nullish(),
						RingMyMobile: z.boolean().nullable().nullish(),
					}),
				)
				.nullish(),
			GoogleCalendarEnabled: z.boolean().nullable().nullish(),
			GoogleContactsEnabled: z.boolean().nullable().nullish(),
			GoogleSignInEnabled: z.boolean().nullable().nullish(),
			Greetings: z
				.array(
					z.looseObject({
						DisplayName: z.string().nullable().nullish(),
						Filename: z.string().nullable().nullish(),
						Type: z.string().nullish(),
					}),
				)
				.nullish(),
			HideInPhonebook: z.boolean().nullable().nullish(),
			HotdeskingAssignment: z.string().nullable().nullish(),
			Hours: z
				.looseObject({
					IgnoreHolidays: z.boolean().nullable().nullish(),
					Periods: z.array(z.unknown()).nullish(),
					Type: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			Internal: z.boolean().nullable().nullish(),
			IsRegistered: z.boolean().nullable().nullish(),
			IsRestricted: z.boolean().nullable().nullish(),
			Language: z.string().nullable().nullish(),
			LastName: z.string().nullable().nullish(),
			Mobile: z.string().nullable().nullish(),
			MS365CalendarEnabled: z.boolean().nullable().nullish(),
			MS365ContactsEnabled: z.boolean().nullable().nullish(),
			MS365SignInEnabled: z.boolean().nullable().nullish(),
			MS365TeamsEnabled: z.boolean().nullable().nullish(),
			MyPhoneAllowDeleteRecordings: z.boolean().nullable().nullish(),
			MyPhoneHideForwardings: z.boolean().nullable().nullish(),
			MyPhonePush: z.boolean().nullable().nullish(),
			MyPhoneShowRecordings: z.boolean().nullable().nullish(),
			OfficeHoursProps: z.array(z.string()).nullish(),
			OutboundCallerID: z.string().nullable().nullish(),
			PbxDeliversAudio: z.boolean().nullable().nullish(),
			Phones: z
				.array(
					z.looseObject({
						Id: z.number().nullish(),
						Interface: z.string().nullable().nullish(),
						MacAddress: z.string().nullable().nullish(),
						Name: z.string().nullable().nullish(),
						ProvisioningLinkExt: z.string().nullable().nullish(),
						ProvisioningLinkLocal: z.string().nullable().nullish(),
						Settings: z.unknown().nullish(),
						TemplateName: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			PinProtected: z.boolean().nullable().nullish(),
			PinProtectTimeout: z.number().nullable().nullish(),
			PrimaryGroupId: z.number().nullable().nullish(),
			PromptSet: z.string().nullable().nullish(),
			QueueStatus: z.string().nullish(),
			RecordCalls: z.boolean().nullable().nullish(),
			RecordEmailNotify: z.boolean().nullable().nullish(),
			RecordExternalCallsOnly: z.boolean().nullable().nullish(),
			Require2FA: z.boolean().nullable().nullish(),
			SendEmailMissedCalls: z.boolean().nullable().nullish(),
			SIPID: z.string().nullable().nullish(),
			SRTPMode: z.string().nullish(),
			Tags: z.array(z.string()).nullish(),
			VMDisablePinAuth: z.boolean().nullable().nullish(),
			VMEmailOptions: z.string().nullish(),
			VMEnabled: z.boolean().nullable().nullish(),
			VMPIN: z.string().nullable().nullish(),
			VMPlayCallerID: z.boolean().nullable().nullish(),
			VMPlayMsgDateTime: z.string().nullish(),
			WebMeetingApproveParticipants: z.boolean().nullable().nullish(),
			WebMeetingFriendlyName: z.string().nullable().nullish(),
		}),
		{ body: true, created: true },
	),
	'users.get': define(
		'GET',
		'/xapi/v1/Users({Id})',
		{ Id: z.int().positive() },
		z.looseObject({
			AccessPassword: z.string().nullable().nullish(),
			AgentSettings: z
				.looseObject({
					AbusiveCallerAction: z.unknown().nullish(),
					AgentFallback: z.unknown().nullish(),
					AgentType: z.string().nullable().nullish(),
					AllowedExtensions: z.string().nullable().nullish(),
					AllowWebsearch: z.boolean().nullable().nullish(),
					BossInterruptionSettings: z.unknown().nullish(),
					CallerDoesNotRespondAction: z.unknown().nullish(),
					CheckStatusBeforeTransfer: z.boolean().nullable().nullish(),
					EnableNameMatching: z.boolean().nullable().nullish(),
					FirstMessage: z.string().nullable().nullish(),
					HumanHandoff: z.unknown().nullish(),
					Knowledgebase: z.array(z.unknown()).nullish(),
					Language: z.string().nullable().nullish(),
					MaxCallDuration: z.number().nullable().nullish(),
					PhonebookOverride: z.unknown().nullish(),
					RoutingDirectory: z.array(z.unknown()).nullish(),
					SpamAction: z.unknown().nullish(),
					SpamInstructions: z.string().nullable().nullish(),
					SwitchLanguage: z.boolean().nullable().nullish(),
					SystemPrompt: z.string().nullable().nullish(),
					Voice: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			AIAgent: z.boolean().nullable().nullish(),
			AllowLanOnly: z.boolean().nullable().nullish(),
			AllowOwnRecordings: z.boolean().nullable().nullish(),
			AuthID: z.string().nullable().nullish(),
			AuthPassword: z.string().nullable().nullish(),
			Blfs: z.string().nullable().nullish(),
			BlockTunnel: z.boolean().nullable().nullish(),
			BreakTime: z
				.looseObject({
					IgnoreHolidays: z.boolean().nullable().nullish(),
					Periods: z.array(z.unknown()).nullish(),
					Type: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			CallScreening: z.boolean().nullable().nullish(),
			ContactImage: z.string().nullable().nullish(),
			CurrentProfileName: z.string().nullable().nullish(),
			DatevEnabled: z.boolean().nullable().nullish(),
			DeskphonePassword: z.string().nullable().nullish(),
			DisplayName: z.string().nullable().nullish(),
			EmailAddress: z.string().nullable().nullish(),
			EmergencyAdditionalInfo: z.string().nullable().nullish(),
			EmergencyLocationId: z.string().nullable().nullish(),
			Enable2FA: z.boolean().nullable().nullish(),
			Enabled: z.boolean().nullable().nullish(),
			EnableHotdesking: z.boolean().nullable().nullish(),
			FirstName: z.string().nullable().nullish(),
			ForbidRecording: z.boolean().nullable().nullish(),
			ForwardingExceptions: z
				.array(
					z.looseObject({
						CallType: z.unknown().nullish(),
						Condition: z.unknown().nullish(),
						Data: z.string().nullable().nullish(),
						Destination: z.unknown().nullish(),
						Enabled: z.boolean().nullable().nullish(),
						Hours: z.unknown().nullish(),
						Id: z.number().nullish(),
					}),
				)
				.nullish(),
			ForwardingProfiles: z
				.array(
					z.looseObject({
						AcceptMultipleCalls: z.boolean().nullable().nullish(),
						AvailableRoute: z.unknown().nullish(),
						AwayRoute: z.unknown().nullish(),
						BlockPushCalls: z.boolean().nullable().nullish(),
						CustomMessage: z.string().nullable().nullish(),
						CustomName: z.string().nullable().nullish(),
						DisableRingGroupCalls: z.boolean().nullable().nullish(),
						Id: z.number().nullish(),
						Name: z.string().nullable().nullish(),
						NoAnswerTimeout: z.number().nullable().nullish(),
						OfficeHoursAutoQueueLogOut: z.boolean().nullable().nullish(),
						RingMyMobile: z.boolean().nullable().nullish(),
					}),
				)
				.nullish(),
			GoogleCalendarEnabled: z.boolean().nullable().nullish(),
			GoogleContactsEnabled: z.boolean().nullable().nullish(),
			GoogleSignInEnabled: z.boolean().nullable().nullish(),
			Greetings: z
				.array(
					z.looseObject({
						DisplayName: z.string().nullable().nullish(),
						Filename: z.string().nullable().nullish(),
						Type: z.string().nullish(),
					}),
				)
				.nullish(),
			HideInPhonebook: z.boolean().nullable().nullish(),
			HotdeskingAssignment: z.string().nullable().nullish(),
			Hours: z
				.looseObject({
					IgnoreHolidays: z.boolean().nullable().nullish(),
					Periods: z.array(z.unknown()).nullish(),
					Type: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			Internal: z.boolean().nullable().nullish(),
			IsRegistered: z.boolean().nullable().nullish(),
			IsRestricted: z.boolean().nullable().nullish(),
			Language: z.string().nullable().nullish(),
			LastName: z.string().nullable().nullish(),
			Mobile: z.string().nullable().nullish(),
			MS365CalendarEnabled: z.boolean().nullable().nullish(),
			MS365ContactsEnabled: z.boolean().nullable().nullish(),
			MS365SignInEnabled: z.boolean().nullable().nullish(),
			MS365TeamsEnabled: z.boolean().nullable().nullish(),
			MyPhoneAllowDeleteRecordings: z.boolean().nullable().nullish(),
			MyPhoneHideForwardings: z.boolean().nullable().nullish(),
			MyPhonePush: z.boolean().nullable().nullish(),
			MyPhoneShowRecordings: z.boolean().nullable().nullish(),
			OfficeHoursProps: z.array(z.string()).nullish(),
			OutboundCallerID: z.string().nullable().nullish(),
			PbxDeliversAudio: z.boolean().nullable().nullish(),
			Phones: z
				.array(
					z.looseObject({
						Id: z.number().nullish(),
						Interface: z.string().nullable().nullish(),
						MacAddress: z.string().nullable().nullish(),
						Name: z.string().nullable().nullish(),
						ProvisioningLinkExt: z.string().nullable().nullish(),
						ProvisioningLinkLocal: z.string().nullable().nullish(),
						Settings: z.unknown().nullish(),
						TemplateName: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			PinProtected: z.boolean().nullable().nullish(),
			PinProtectTimeout: z.number().nullable().nullish(),
			PrimaryGroupId: z.number().nullable().nullish(),
			PromptSet: z.string().nullable().nullish(),
			QueueStatus: z.string().nullish(),
			RecordCalls: z.boolean().nullable().nullish(),
			RecordEmailNotify: z.boolean().nullable().nullish(),
			RecordExternalCallsOnly: z.boolean().nullable().nullish(),
			Require2FA: z.boolean().nullable().nullish(),
			SendEmailMissedCalls: z.boolean().nullable().nullish(),
			SIPID: z.string().nullable().nullish(),
			SRTPMode: z.string().nullish(),
			Tags: z.array(z.string()).nullish(),
			VMDisablePinAuth: z.boolean().nullable().nullish(),
			VMEmailOptions: z.string().nullish(),
			VMEnabled: z.boolean().nullable().nullish(),
			VMPIN: z.string().nullable().nullish(),
			VMPlayCallerID: z.boolean().nullable().nullish(),
			VMPlayMsgDateTime: z.string().nullish(),
			WebMeetingApproveParticipants: z.boolean().nullable().nullish(),
			WebMeetingFriendlyName: z.string().nullable().nullish(),
		}),
		{},
	),
	'users.update': define(
		'PATCH',
		'/xapi/v1/Users({Id})',
		{
			Id: z.int().positive(),
			body: z.strictObject({
				Id: z.int().positive().optional(),
				Groups: z
					.array(
						z.strictObject({
							GroupId: z.int().positive(),
							Rights: z.strictObject({
								RoleName: z.enum([
									'system_owners',
									'system_admins',
									'group_owners',
									'managers',
									'group_admins',
									'receptionists',
									'users',
								]),
							}),
						}),
					)
					.optional(),
				AccessPassword: z.string().nullable().optional(),
				AgentSettings: z
					.strictObject({
						AbusiveCallerAction: z
							.strictObject({
								Action: z.string().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						AgentFallback: z
							.strictObject({
								Action: z.string().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						AgentType: z.string().nullable().optional(),
						AllowedExtensions: z.string().nullable().optional(),
						AllowWebsearch: z.boolean().nullable().optional(),
						BossInterruptionSettings: z
							.strictObject({
								Block: z
									.strictObject({
										Action: z.string().nullable().optional(),
										Instructions: z.string().nullable().optional(),
									})
									.nullable()
									.optional(),
								Interrupt: z
									.strictObject({
										Action: z.string().nullable().optional(),
										Instructions: z.string().nullable().optional(),
									})
									.nullable()
									.optional(),
								Notify: z
									.strictObject({
										Action: z.string().nullable().optional(),
										Instructions: z.string().nullable().optional(),
									})
									.nullable()
									.optional(),
							})
							.nullable()
							.optional(),
						CallerDoesNotRespondAction: z
							.strictObject({
								Action: z.string().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						CheckStatusBeforeTransfer: z.boolean().nullable().optional(),
						EnableNameMatching: z.boolean().nullable().optional(),
						FirstMessage: z.string().nullable().optional(),
						HumanHandoff: z
							.strictObject({
								Description: z.string().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						Knowledgebase: z.array(z.string()).optional(),
						Language: z.string().nullable().optional(),
						MaxCallDuration: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						PhonebookOverride: z
							.strictObject({
								Hidden: z.boolean().nullable().optional(),
								Id: z.int().min(-2147483648).max(2147483647).optional(),
								MemberOf: z
									.array(
										z.strictObject({
											GroupID: z
												.int()
												.min(-2147483648)
												.max(2147483647)
												.optional(),
											IsPrimary: z.boolean().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											RoleName: z.string().nullable().optional(),
										}),
									)
									.optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						RoutingDirectory: z
							.array(
								z.strictObject({
									Description: z.string().optional(),
									Name: z.string().nullable().optional(),
									Number: z.string().nullable().optional(),
									Tags: z
										.array(
											z.enum([
												'MS',
												'Teams',
												'Google',
												'WakeUp',
												'FaxServer',
												'Principal',
												'WeakID',
												'WeakPass',
												'WM',
												'AI',
											]),
										)
										.optional(),
									Type: z
										.enum([
											'None',
											'Extension',
											'Queue',
											'RingGroup',
											'IVR',
											'Fax',
											'Conference',
											'SpecialMenu',
											'Parking',
											'ExternalLine',
											'Group',
											'RoutePoint',
										])
										.optional(),
								}),
							)
							.optional(),
						SpamAction: z
							.strictObject({
								Action: z.string().optional(),
								Name: z.string().nullable().optional(),
								Number: z.string().nullable().optional(),
								Tags: z
									.array(
										z.enum([
											'MS',
											'Teams',
											'Google',
											'WakeUp',
											'FaxServer',
											'Principal',
											'WeakID',
											'WeakPass',
											'WM',
											'AI',
										]),
									)
									.optional(),
								Type: z
									.enum([
										'None',
										'Extension',
										'Queue',
										'RingGroup',
										'IVR',
										'Fax',
										'Conference',
										'SpecialMenu',
										'Parking',
										'ExternalLine',
										'Group',
										'RoutePoint',
									])
									.optional(),
							})
							.nullable()
							.optional(),
						SpamInstructions: z.string().nullable().optional(),
						SwitchLanguage: z.boolean().nullable().optional(),
						SystemPrompt: z.string().nullable().optional(),
						Voice: z.string().nullable().optional(),
					})
					.nullable()
					.optional(),
				AIAgent: z.boolean().nullable().optional(),
				AllowLanOnly: z.boolean().nullable().optional(),
				AllowOwnRecordings: z.boolean().nullable().optional(),
				AuthID: z.string().nullable().optional(),
				AuthPassword: z.string().nullable().optional(),
				Blfs: z.string().max(20480).nullable().optional(),
				BlockTunnel: z.boolean().nullable().optional(),
				BreakTime: z
					.strictObject({
						IgnoreHolidays: z.boolean().nullable().optional(),
						Periods: z
							.array(
								z.strictObject({
									DayOfWeek: z
										.enum([
											'Sunday',
											'Monday',
											'Tuesday',
											'Wednesday',
											'Thursday',
											'Friday',
											'Saturday',
										])
										.optional(),
									Start: z.string().nullable().optional(),
									Stop: z.string().nullable().optional(),
								}),
							)
							.optional(),
						Type: z
							.enum([
								'AllHours',
								'OfficeHours',
								'OutOfOfficeHours',
								'SpecificHours',
								'SpecificHoursExcludingHolidays',
								'OutOfSpecificHours',
								'OutOfSpecificHoursIncludingHolidays',
								'Never',
								'BreakTime',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				CallScreening: z.boolean().nullable().optional(),
				ContactImage: z.string().nullable().optional(),
				CurrentProfileName: z.string().nullable().optional(),
				DatevEnabled: z.boolean().nullable().optional(),
				DeskphonePassword: z.string().nullable().optional(),
				DisplayName: z.string().nullable().optional(),
				EmailAddress: z.string().nullable().optional(),
				EmergencyAdditionalInfo: z.string().nullable().optional(),
				EmergencyLocationId: z.string().nullable().optional(),
				Enable2FA: z.boolean().nullable().optional(),
				Enabled: z.boolean().nullable().optional(),
				EnableHotdesking: z.boolean().nullable().optional(),
				FirstName: z.string().nullable().optional(),
				ForbidRecording: z.boolean().nullable().optional(),
				ForwardingExceptions: z
					.array(
						z.strictObject({
							CallType: z
								.enum(['AllCalls', 'InternalCallsOnly', 'ExternalCallsOnly'])
								.optional(),
							Condition: z
								.enum([
									'NoAnswer',
									'PhoneBusy',
									'PhoneNotRegistered',
									'ForwardAll',
									'BasedOnCallerID',
									'BasedOnDID',
								])
								.optional(),
							Data: z.string().nullable().optional(),
							Destination: z
								.strictObject({
									External: z.string().nullable().optional(),
									Name: z.string().nullable().optional(),
									Number: z.string().nullable().optional(),
									Tags: z
										.array(
											z.enum([
												'MS',
												'Teams',
												'Google',
												'WakeUp',
												'FaxServer',
												'Principal',
												'WeakID',
												'WeakPass',
												'WM',
												'AI',
											]),
										)
										.optional(),
									To: z
										.enum([
											'None',
											'VoiceMail',
											'Extension',
											'Queue',
											'RingGroup',
											'IVR',
											'External',
											'Fax',
											'Boomerang',
											'Deflect',
											'VoiceMailOfDestination',
											'Callback',
											'RoutePoint',
											'ProceedWithNoExceptions',
										])
										.optional(),
									Type: z
										.enum([
											'None',
											'Extension',
											'Queue',
											'RingGroup',
											'IVR',
											'Fax',
											'Conference',
											'SpecialMenu',
											'Parking',
											'ExternalLine',
											'Group',
											'RoutePoint',
										])
										.optional(),
								})
								.nullable()
								.optional(),
							Enabled: z.boolean().nullable().optional(),
							Hours: z
								.strictObject({
									IgnoreHolidays: z.boolean().nullable().optional(),
									Periods: z
										.array(
											z.strictObject({
												DayOfWeek: z
													.enum([
														'Sunday',
														'Monday',
														'Tuesday',
														'Wednesday',
														'Thursday',
														'Friday',
														'Saturday',
													])
													.optional(),
												Start: z.string().nullable().optional(),
												Stop: z.string().nullable().optional(),
											}),
										)
										.optional(),
									Type: z
										.enum([
											'AllHours',
											'OfficeHours',
											'OutOfOfficeHours',
											'SpecificHours',
											'SpecificHoursExcludingHolidays',
											'OutOfSpecificHours',
											'OutOfSpecificHoursIncludingHolidays',
											'Never',
											'BreakTime',
										])
										.optional(),
								})
								.nullable()
								.optional(),
							Id: z.int().min(-2147483648).max(2147483647).optional(),
						}),
					)
					.optional(),
				ForwardingProfiles: z
					.array(
						z.strictObject({
							AcceptMultipleCalls: z.boolean().nullable().optional(),
							AvailableRoute: z
								.strictObject({
									BusyAllCalls: z.boolean().nullable().optional(),
									BusyExternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									BusyInternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									NoAnswerAllCalls: z.boolean().nullable().optional(),
									NoAnswerExternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									NoAnswerInternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									NotRegisteredAllCalls: z.boolean().nullable().optional(),
									NotRegisteredExternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									NotRegisteredInternal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
								})
								.nullable()
								.optional(),
							AwayRoute: z
								.strictObject({
									AllHoursExternal: z.boolean().nullable().optional(),
									AllHoursInternal: z.boolean().nullable().optional(),
									External: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
									Internal: z
										.strictObject({
											External: z.string().nullable().optional(),
											Name: z.string().nullable().optional(),
											Number: z.string().nullable().optional(),
											Tags: z
												.array(
													z.enum([
														'MS',
														'Teams',
														'Google',
														'WakeUp',
														'FaxServer',
														'Principal',
														'WeakID',
														'WeakPass',
														'WM',
														'AI',
													]),
												)
												.optional(),
											To: z
												.enum([
													'None',
													'VoiceMail',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'External',
													'Fax',
													'Boomerang',
													'Deflect',
													'VoiceMailOfDestination',
													'Callback',
													'RoutePoint',
													'ProceedWithNoExceptions',
												])
												.optional(),
											Type: z
												.enum([
													'None',
													'Extension',
													'Queue',
													'RingGroup',
													'IVR',
													'Fax',
													'Conference',
													'SpecialMenu',
													'Parking',
													'ExternalLine',
													'Group',
													'RoutePoint',
												])
												.optional(),
										})
										.nullable()
										.optional(),
								})
								.nullable()
								.optional(),
							BlockPushCalls: z.boolean().nullable().optional(),
							CustomMessage: z.string().nullable().optional(),
							CustomName: z.string().nullable().optional(),
							DisableRingGroupCalls: z.boolean().nullable().optional(),
							Id: z.int().min(-2147483648).max(2147483647).optional(),
							Name: z.string().nullable().optional(),
							NoAnswerTimeout: z
								.int()
								.min(-2147483648)
								.max(2147483647)
								.nullable()
								.optional(),
							OfficeHoursAutoQueueLogOut: z.boolean().nullable().optional(),
							RingMyMobile: z.boolean().nullable().optional(),
						}),
					)
					.optional(),
				GoogleCalendarEnabled: z.boolean().nullable().optional(),
				GoogleContactsEnabled: z.boolean().nullable().optional(),
				GoogleSignInEnabled: z.boolean().nullable().optional(),
				Greetings: z
					.array(
						z.strictObject({
							DisplayName: z.string().nullable().optional(),
							Filename: z.string().nullable().optional(),
							Type: z
								.enum([
									'Default',
									'Available',
									'Away',
									'OutOfOffice',
									'Available2',
									'OutOfOffice2',
								])
								.optional(),
						}),
					)
					.optional(),
				HideInPhonebook: z.boolean().nullable().optional(),
				HotdeskingAssignment: z.string().nullable().optional(),
				Hours: z
					.strictObject({
						IgnoreHolidays: z.boolean().nullable().optional(),
						Periods: z
							.array(
								z.strictObject({
									DayOfWeek: z
										.enum([
											'Sunday',
											'Monday',
											'Tuesday',
											'Wednesday',
											'Thursday',
											'Friday',
											'Saturday',
										])
										.optional(),
									Start: z.string().nullable().optional(),
									Stop: z.string().nullable().optional(),
								}),
							)
							.optional(),
						Type: z
							.enum([
								'AllHours',
								'OfficeHours',
								'OutOfOfficeHours',
								'SpecificHours',
								'SpecificHoursExcludingHolidays',
								'OutOfSpecificHours',
								'OutOfSpecificHoursIncludingHolidays',
								'Never',
								'BreakTime',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				Internal: z.boolean().nullable().optional(),
				IsRegistered: z.boolean().nullable().optional(),
				IsRestricted: z.boolean().nullable().optional(),
				Language: z.string().nullable().optional(),
				LastName: z.string().nullable().optional(),
				Mobile: z.string().nullable().optional(),
				MS365CalendarEnabled: z.boolean().nullable().optional(),
				MS365ContactsEnabled: z.boolean().nullable().optional(),
				MS365SignInEnabled: z.boolean().nullable().optional(),
				MS365TeamsEnabled: z.boolean().nullable().optional(),
				MyPhoneAllowDeleteRecordings: z.boolean().nullable().optional(),
				MyPhoneHideForwardings: z.boolean().nullable().optional(),
				MyPhonePush: z.boolean().nullable().optional(),
				MyPhoneShowRecordings: z.boolean().nullable().optional(),
				OfficeHoursProps: z
					.array(
						z.enum([
							'GlobalSchedule',
							'AutoSwitchProfiles',
							'AutoQueueLogOut',
							'BlockOutboundCalls',
						]),
					)
					.optional(),
				OutboundCallerID: z.string().nullable().optional(),
				PbxDeliversAudio: z.boolean().nullable().optional(),
				Phones: z
					.array(
						z.strictObject({
							Id: z.int().min(-2147483648).max(2147483647).optional(),
							Interface: z.string().nullable().optional(),
							MacAddress: z.string().nullable().optional(),
							Name: z.string().nullable().optional(),
							ProvisioningLinkExt: z.string().nullable().optional(),
							ProvisioningLinkLocal: z.string().nullable().optional(),
							Settings: z
								.strictObject({
									AllowCustomQueueRingtones: z.boolean().nullable().optional(),
									Backlight: z.string().nullable().optional(),
									Codecs: z.array(z.string()).optional(),
									CustomLogo: z.string().nullable().optional(),
									CustomQueueRingtones: z
										.array(
											z.strictObject({
												Queue: z.string().nullable().optional(),
												Ringtone: z.string().nullable().optional(),
											}),
										)
										.optional(),
									DateFormat: z.string().nullable().optional(),
									Firmware: z.string().nullable().optional(),
									FirmwareLang: z.string().nullable().optional(),
									IsLogoCustomizable: z.boolean().nullable().optional(),
									IsSBC: z.boolean().nullable().optional(),
									LlDpInfo: z
										.strictObject({
											Configurable: z.boolean().nullable().optional(),
											Value: z.boolean().nullable().optional(),
										})
										.nullable()
										.optional(),
									LocalRTPPortEnd: z
										.int()
										.min(-2147483648)
										.max(2147483647)
										.nullable()
										.optional(),
									LocalRTPPortStart: z
										.int()
										.min(-2147483648)
										.max(2147483647)
										.nullable()
										.optional(),
									LocalSipPort: z
										.int()
										.min(-2147483648)
										.max(2147483647)
										.nullable()
										.optional(),
									LogoDescription: z.string().nullable().optional(),
									LogoFileExtensionAllowed: z.array(z.string()).optional(),
									PhoneLanguage: z.string().nullable().optional(),
									PowerLed: z.string().nullable().optional(),
									ProvisionExtendedData: z.string().nullable().optional(),
									ProvisionType: z
										.enum([
											'LocalLan',
											'RemoteExt',
											'RemoteExtSipProxyMgr',
											'SBC',
										])
										.optional(),
									QueueRingTone: z.string().nullable().optional(),
									RemoteSpmHost: z.string().nullable().optional(),
									RemoteSpmPort: z
										.int()
										.min(-2147483648)
										.max(2147483647)
										.nullable()
										.optional(),
									RingTone: z.string().nullable().optional(),
									RpsExpirationUTC: z.iso
										.datetime({ offset: true })
										.nullable()
										.optional(),
									SbcName: z.string().nullable().optional(),
									ScreenSaver: z.string().nullable().optional(),
									Secret: z.string().nullable().optional(),
									Srtp: z.string().nullable().optional(),
									TimeFormat: z.string().nullable().optional(),
									TimeZone: z.string().nullable().optional(),
									VlanInfos: z
										.array(
											z.strictObject({
												Configurable: z.boolean().nullable().optional(),
												Enabled: z.boolean().nullable().optional(),
												Priority: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
												PriorityConfigurable: z.boolean().nullable().optional(),
												PriorityMax: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
												PriorityMin: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
												Type: z.enum(['Wan', 'Pc']).optional(),
												VlanId: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
												VlanIdMax: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
												VlanIdMin: z
													.int()
													.min(-2147483648)
													.max(2147483647)
													.nullable()
													.optional(),
											}),
										)
										.optional(),
									XferType: z.enum(['BXfer', 'AttXfer']).optional(),
								})
								.nullable()
								.optional(),
							TemplateName: z.string().nullable().optional(),
						}),
					)
					.optional(),
				PinProtected: z.boolean().nullable().optional(),
				PinProtectTimeout: z
					.int()
					.min(-2147483648)
					.max(2147483647)
					.nullable()
					.optional(),
				PrimaryGroupId: z
					.int()
					.min(-2147483648)
					.max(2147483647)
					.nullable()
					.optional(),
				PromptSet: z.string().nullable().optional(),
				QueueStatus: z.enum(['LoggedOut', 'LoggedIn']).optional(),
				RecordCalls: z.boolean().nullable().optional(),
				RecordEmailNotify: z.boolean().nullable().optional(),
				RecordExternalCallsOnly: z.boolean().nullable().optional(),
				Require2FA: z.boolean().nullable().optional(),
				SendEmailMissedCalls: z.boolean().nullable().optional(),
				SIPID: z.string().nullable().optional(),
				SRTPMode: z
					.enum(['SRTPDisabled', 'SRTPEnabled', 'SRTPEnforced'])
					.optional(),
				Tags: z
					.array(
						z.enum([
							'MS',
							'Teams',
							'Google',
							'WakeUp',
							'FaxServer',
							'Principal',
							'WeakID',
							'WeakPass',
							'WM',
							'AI',
						]),
					)
					.optional(),
				VMDisablePinAuth: z.boolean().nullable().optional(),
				VMEmailOptions: z
					.enum([
						'None',
						'Notification',
						'Attachment',
						'AttachmentAndDelete',
						'VmailToMembers',
						'EmailToExtrasOnly',
					])
					.optional(),
				VMEnabled: z.boolean().nullable().optional(),
				VMPIN: z.string().nullable().optional(),
				VMPlayCallerID: z.boolean().nullable().optional(),
				VMPlayMsgDateTime: z.enum(['None', 'Play12Hr', 'Play24Hr']).optional(),
				WebMeetingApproveParticipants: z.boolean().nullable().optional(),
				WebMeetingFriendlyName: z.string().nullable().optional(),
			}),
		},
		z.never(),
		{ body: true, matchBodyId: true },
	),
	'users.delete': define(
		'DELETE',
		'/xapi/v1/Users({Id})',
		{ Id: z.int().positive() },
		z.never(),
		{},
	),
	'users.deleteMany': define(
		'POST',
		'/xapi/v1/Users/Pbx.BatchDelete',
		{ body: z.strictObject({ Ids: z.array(z.int()).min(1) }) },
		z.looseObject({
			'@odata.count': z.number().nullable().nullish(),
			value: z
				.array(
					z.looseObject({
						Error: z.string().nullable().nullish(),
						ExtensionNumber: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: true },
	),
	'websiteLinks.list': define(
		'GET',
		'/xapi/v1/WebsiteLinks',
		{
			top: z.int().positive().optional(),
			skip: z.int().nonnegative().optional(),
			count: z.boolean().optional(),
			Link: z.string().min(1).optional(),
		},
		z.looseObject({
			'@odata.count': z.number().nullable().nullish(),
			value: z
				.array(
					z.looseObject({
						Advanced: z.unknown().nullish(),
						CallsEnabled: z.boolean().nullable().nullish(),
						ChatBox: z.unknown().nullish(),
						ChatEnabled: z.boolean().nullable().nullish(),
						DefaultRecord: z.boolean().nullable().nullish(),
						DN: z.unknown().nullish(),
						EnableReCaptcha: z.boolean().nullable().nullish(),
						General: z.unknown().nullish(),
						Group: z.string().nullable().nullish(),
						Hidden: z.boolean().nullable().nullish(),
						Id: z.number().nullable().nullish(),
						Link: z.string().nullish(),
						MeetingEnabled: z.boolean().nullable().nullish(),
						Name: z.string().nullable().nullish(),
						Styling: z.unknown().nullish(),
						Translations: z.unknown().nullish(),
						Website: z.array(z.unknown()).nullish(),
					}),
				)
				.nullish(),
		}),
		{ filter: 'Link' },
	),
	'websiteLinks.create': define(
		'POST',
		'/xapi/v1/WebsiteLinks',
		{
			body: z.strictObject({
				Advanced: z
					.strictObject({
						CallTitle: z.string().nullable().optional(),
						CommunicationOptions: z
							.enum([
								'ChatOnly',
								'PhoneAndChat',
								'PhoneOnly',
								'VideoPhoneAndChat',
							])
							.optional(),
						EnableDirectCall: z.boolean().nullable().optional(),
						IgnoreQueueOwnership: z.boolean().nullable().optional(),
					})
					.nullable()
					.optional(),
				CallsEnabled: z.boolean().nullable().optional(),
				ChatBox: z
					.strictObject({
						ButtonIconType: z
							.enum(['Url', 'Default', 'Bubble', 'DoubleBubble'])
							.optional(),
						ButtonIconUrl: z.string().nullable().optional(),
						ChatDelay: z
							.int()
							.min(-2147483648)
							.max(2147483647)
							.nullable()
							.optional(),
						Height: z.string().nullable().optional(),
						LiveChatLanguage: z
							.enum([
								'browser',
								'en',
								'es',
								'de',
								'fr',
								'it',
								'pl',
								'ru',
								'pt',
								'zh',
							])
							.optional(),
						LiveMessageUserinfoFormat: z
							.enum(['Avatar', 'Name', 'Both', 'None'])
							.optional(),
						MessageDateformat: z.enum(['Date', 'Time', 'Both']).optional(),
						MinimizedStyle: z
							.enum(['BubbleLeft', 'BubbleRight', 'BottomLeft', 'BottomRight'])
							.optional(),
						OperatorIcon: z.string().max(136533).nullable().optional(),
						OperatorName: z.string().nullable().optional(),
						ShowOperatorActualName: z.boolean().nullable().optional(),
						WindowIcon: z.string().max(136533).nullable().optional(),
					})
					.nullable()
					.optional(),
				ChatEnabled: z.boolean().nullable().optional(),
				DefaultRecord: z.boolean().nullable().optional(),
				DN: z
					.strictObject({
						Hidden: z.boolean().nullable().optional(),
						Id: z.int().min(-2147483648).max(2147483647).optional(),
						MemberOf: z
							.array(
								z.strictObject({
									GroupID: z.int().min(-2147483648).max(2147483647).optional(),
									IsPrimary: z.boolean().nullable().optional(),
									Name: z.string().nullable().optional(),
									Number: z.string().nullable().optional(),
									RoleName: z.string().nullable().optional(),
								}),
							)
							.optional(),
						Name: z.string().nullable().optional(),
						Number: z.string().nullable().optional(),
						Tags: z
							.array(
								z.enum([
									'MS',
									'Teams',
									'Google',
									'WakeUp',
									'FaxServer',
									'Principal',
									'WeakID',
									'WeakPass',
									'WM',
									'AI',
								]),
							)
							.optional(),
						Type: z
							.enum([
								'None',
								'Extension',
								'Queue',
								'RingGroup',
								'IVR',
								'Fax',
								'Conference',
								'SpecialMenu',
								'Parking',
								'ExternalLine',
								'Group',
								'RoutePoint',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				EnableReCaptcha: z.boolean().nullable().optional(),
				General: z
					.strictObject({
						AllowSoundNotifications: z.boolean().nullable().optional(),
						Authentication: z
							.enum(['Both', 'Name', 'Email', 'None'])
							.optional(),
						DisableOfflineMessages: z.boolean().nullable().optional(),
						EnableGA: z.boolean().nullable().optional(),
						EnableOnMobile: z.boolean().nullable().optional(),
						GdprEnabled: z.boolean().nullable().optional(),
						Greeting: z
							.enum([
								'Disabled',
								'OnlyOnDesktop',
								'OnlyOnMobile',
								'DesktopAndMobile',
							])
							.optional(),
					})
					.nullable()
					.optional(),
				Group: z.string().nullable().optional(),
				Hidden: z.boolean().nullable().optional(),
				Id: z.int().min(-2147483648).max(2147483647).nullable().optional(),
				Link: z.string().optional(),
				MeetingEnabled: z.boolean().nullable().optional(),
				Name: z.string().nullable().optional(),
				Styling: z
					.strictObject({
						Animation: z
							.enum(['SlideUp', 'SlideFromSide', 'FadeIn', 'NoAnimation'])
							.optional(),
						Minimized: z.boolean().nullable().optional(),
						Style: z.string().max(2048).nullable().optional(),
						UseRubik: z.boolean().nullable().optional(),
					})
					.nullable()
					.optional(),
				Translations: z
					.strictObject({
						AuthenticationMessage: z.string().nullable().optional(),
						EndingMessage: z.string().nullable().optional(),
						FirstResponseMessage: z.string().nullable().optional(),
						GdprMessage: z.string().nullable().optional(),
						GreetingMessage: z.string().nullable().optional(),
						GreetingOfflineMessage: z.string().nullable().optional(),
						InviteMessage: z.string().nullable().optional(),
						OfflineEmailMessage: z.string().nullable().optional(),
						OfflineFinishMessage: z.string().nullable().optional(),
						OfflineFormInvalidEmail: z.string().nullable().optional(),
						OfflineFormInvalidName: z.string().nullable().optional(),
						OfflineFormMaximumCharactersReached: z
							.string()
							.nullable()
							.optional(),
						OfflineNameMessage: z.string().nullable().optional(),
						StartChatButtonText: z.string().nullable().optional(),
						UnavailableMessage: z.string().nullable().optional(),
						WindowTitle: z.string().nullable().optional(),
					})
					.nullable()
					.optional(),
				Website: z.array(z.string()).optional(),
			}),
		},
		z.looseObject({
			Advanced: z
				.looseObject({
					CallTitle: z.string().nullable().nullish(),
					CommunicationOptions: z.string().nullish(),
					EnableDirectCall: z.boolean().nullable().nullish(),
					IgnoreQueueOwnership: z.boolean().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			CallsEnabled: z.boolean().nullable().nullish(),
			ChatBox: z
				.looseObject({
					ButtonIconType: z.string().nullish(),
					ButtonIconUrl: z.string().nullable().nullish(),
					ChatDelay: z.number().nullable().nullish(),
					Height: z.string().nullable().nullish(),
					LiveChatLanguage: z.string().nullish(),
					LiveMessageUserinfoFormat: z.string().nullish(),
					MessageDateformat: z.string().nullish(),
					MinimizedStyle: z.string().nullish(),
					OperatorIcon: z.string().nullable().nullish(),
					OperatorName: z.string().nullable().nullish(),
					ShowOperatorActualName: z.boolean().nullable().nullish(),
					WindowIcon: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			ChatEnabled: z.boolean().nullable().nullish(),
			DefaultRecord: z.boolean().nullable().nullish(),
			DN: z
				.looseObject({
					Hidden: z.boolean().nullable().nullish(),
					Id: z.number().nullish(),
					MemberOf: z
						.array(
							z.looseObject({
								GroupID: z.unknown().nullish(),
								IsPrimary: z.unknown().nullish(),
								Name: z.unknown().nullish(),
								Number: z.unknown().nullish(),
								RoleName: z.unknown().nullish(),
							}),
						)
						.nullish(),
					Name: z.string().nullable().nullish(),
					Number: z.string().nullable().nullish(),
					Tags: z.array(z.string()).nullish(),
					Type: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			EnableReCaptcha: z.boolean().nullable().nullish(),
			General: z
				.looseObject({
					AllowSoundNotifications: z.boolean().nullable().nullish(),
					Authentication: z.string().nullish(),
					DisableOfflineMessages: z.boolean().nullable().nullish(),
					EnableGA: z.boolean().nullable().nullish(),
					EnableOnMobile: z.boolean().nullable().nullish(),
					GdprEnabled: z.boolean().nullable().nullish(),
					Greeting: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			Group: z.string().nullable().nullish(),
			Hidden: z.boolean().nullable().nullish(),
			Id: z.number().nullable().nullish(),
			Link: z.string().nullish(),
			MeetingEnabled: z.boolean().nullable().nullish(),
			Name: z.string().nullable().nullish(),
			Styling: z
				.looseObject({
					Animation: z.string().nullish(),
					Minimized: z.boolean().nullable().nullish(),
					Style: z.string().nullable().nullish(),
					UseRubik: z.boolean().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			Translations: z
				.looseObject({
					AuthenticationMessage: z.string().nullable().nullish(),
					EndingMessage: z.string().nullable().nullish(),
					FirstResponseMessage: z.string().nullable().nullish(),
					GdprMessage: z.string().nullable().nullish(),
					GreetingMessage: z.string().nullable().nullish(),
					GreetingOfflineMessage: z.string().nullable().nullish(),
					InviteMessage: z.string().nullable().nullish(),
					OfflineEmailMessage: z.string().nullable().nullish(),
					OfflineFinishMessage: z.string().nullable().nullish(),
					OfflineFormInvalidEmail: z.string().nullable().nullish(),
					OfflineFormInvalidName: z.string().nullable().nullish(),
					OfflineFormMaximumCharactersReached: z.string().nullable().nullish(),
					OfflineNameMessage: z.string().nullable().nullish(),
					StartChatButtonText: z.string().nullable().nullish(),
					UnavailableMessage: z.string().nullable().nullish(),
					WindowTitle: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			Website: z.array(z.string()).nullish(),
		}),
		{ body: true, created: true },
	),
	'websiteLinks.validate': define(
		'POST',
		'/xapi/v1/WebsiteLinks/Pbx.ValidateLink',
		{
			body: z.strictObject({
				model: z
					.strictObject({
						FriendlyName: z.string().optional(),
						Pair: z.string().optional(),
					})
					.optional(),
			}),
		},
		z.never(),
		{ body: true },
	),
	'parkings.list': define(
		'GET',
		'/xapi/v1/Parkings',
		{
			top: z.int().positive().optional(),
			skip: z.int().nonnegative().optional(),
			count: z.boolean().optional(),
		},
		z.looseObject({
			'@odata.count': z.number().nullable().nullish(),
			value: z
				.array(
					z.looseObject({
						Groups: z.unknown().nullish(),
						Id: z.unknown().nullish(),
						Number: z.unknown().nullish(),
						TranscriptionMode: z.unknown().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'parkings.create': define(
		'POST',
		'/xapi/v1/Parkings',
		{
			body: z.strictObject({
				Id: z
					.union([z.literal(0), z.int().min(-2147483648).max(2147483647)])
					.optional(),
				Groups: z
					.array(
						z.strictObject({
							CanDelete: z.boolean().nullable().optional(),
							GroupId: z
								.int()
								.min(-2147483648)
								.max(2147483647)
								.nullable()
								.optional(),
							GroupRights: z
								.strictObject({
									AllowIVR: z.boolean().nullable().optional(),
									AllowParking: z.boolean().nullable().optional(),
									AllowToChangePresence: z.boolean().nullable().optional(),
									AllowToManageCompanyBook: z.boolean().nullable().optional(),
									AssignClearOperations: z.boolean().nullable().optional(),
									CanBargeIn: z.boolean().nullable().optional(),
									CanIntercom: z.boolean().nullable().optional(),
									CanSeeGroupCalls: z.boolean().nullable().optional(),
									CanSeeGroupMembers: z.boolean().nullable().optional(),
									CanSeeGroupRecordings: z.boolean().nullable().optional(),
									Invalid: z.boolean().nullable().optional(),
									PerformOperations: z.boolean().nullable().optional(),
									RoleName: z.string().optional(),
									ShowMyCalls: z.boolean().nullable().optional(),
									ShowMyPresence: z.boolean().nullable().optional(),
									ShowMyPresenceOutside: z.boolean().nullable().optional(),
								})
								.nullable()
								.optional(),
							Id: z
								.int()
								.min(-2147483648)
								.max(2147483647)
								.nullable()
								.optional(),
							MemberName: z.string().nullable().optional(),
							Name: z.string().nullable().optional(),
							Number: z.string().nullable().optional(),
							Rights: z
								.strictObject({
									AllowIVR: z.boolean().nullable().optional(),
									AllowParking: z.boolean().nullable().optional(),
									AllowToChangePresence: z.boolean().nullable().optional(),
									AllowToManageCompanyBook: z.boolean().nullable().optional(),
									AssignClearOperations: z.boolean().nullable().optional(),
									CanBargeIn: z.boolean().nullable().optional(),
									CanIntercom: z.boolean().nullable().optional(),
									CanSeeGroupCalls: z.boolean().nullable().optional(),
									CanSeeGroupMembers: z.boolean().nullable().optional(),
									CanSeeGroupRecordings: z.boolean().nullable().optional(),
									Invalid: z.boolean().nullable().optional(),
									PerformOperations: z.boolean().nullable().optional(),
									RoleName: z.string().optional(),
									ShowMyCalls: z.boolean().nullable().optional(),
									ShowMyPresence: z.boolean().nullable().optional(),
									ShowMyPresenceOutside: z.boolean().nullable().optional(),
								})
								.nullable()
								.optional(),
							Tags: z
								.array(
									z.enum([
										'MS',
										'Teams',
										'Google',
										'WakeUp',
										'FaxServer',
										'Principal',
										'WeakID',
										'WeakPass',
										'WM',
										'AI',
									]),
								)
								.optional(),
							TranscriptionMode: z
								.enum(['Nothing', 'Voicemail', 'Recordings', 'Both', 'Inherit'])
								.optional(),
							Type: z
								.enum([
									'None',
									'Extension',
									'Queue',
									'RingGroup',
									'IVR',
									'Fax',
									'Conference',
									'SpecialMenu',
									'Parking',
									'ExternalLine',
									'Group',
									'RoutePoint',
								])
								.optional(),
						}),
					)
					.optional(),
				Number: z.string().nullable().optional(),
				TranscriptionMode: z
					.enum(['Nothing', 'Voicemail', 'Recordings', 'Both', 'Inherit'])
					.optional(),
			}),
		},
		z.looseObject({
			Groups: z
				.array(
					z.looseObject({
						CanDelete: z.boolean().nullable().nullish(),
						GroupId: z.number().nullable().nullish(),
						GroupRights: z.unknown().nullish(),
						Id: z.number().nullable().nullish(),
						MemberName: z.string().nullable().nullish(),
						Name: z.string().nullable().nullish(),
						Number: z.string().nullable().nullish(),
						Rights: z.unknown().nullish(),
						Tags: z.array(z.unknown()).nullish(),
						TranscriptionMode: z.unknown().nullish(),
						Type: z.unknown().nullish(),
					}),
				)
				.nullish(),
			Id: z.number().nullish(),
			Number: z.string().nullable().nullish(),
			TranscriptionMode: z.string().nullish(),
		}),
		{ body: true, created: true },
	),
	'parkings.get': define(
		'GET',
		'/xapi/v1/Parkings({Id})',
		{ Id: z.int().positive() },
		z.looseObject({
			Groups: z
				.array(
					z.looseObject({
						CanDelete: z.boolean().nullable().nullish(),
						GroupId: z.number().nullable().nullish(),
						GroupRights: z.unknown().nullish(),
						Id: z.number().nullable().nullish(),
						MemberName: z.string().nullable().nullish(),
						Name: z.string().nullable().nullish(),
						Number: z.string().nullable().nullish(),
						Rights: z.unknown().nullish(),
						Tags: z.array(z.unknown()).nullish(),
						TranscriptionMode: z.unknown().nullish(),
						Type: z.unknown().nullish(),
					}),
				)
				.nullish(),
			Id: z.number().nullish(),
			Number: z.string().nullable().nullish(),
			TranscriptionMode: z.string().nullish(),
		}),
		{},
	),
	'parkings.delete': define(
		'DELETE',
		'/xapi/v1/Parkings({Id})',
		{ Id: z.int().positive() },
		z.never(),
		{},
	),
	'hotelRooms.assign': define(
		'POST',
		'/xapi/v1/HotelRooms({Id})/Pbx.Assign',
		{
			Id: z.int().positive(),
			body: z.strictObject({
				guest: z.strictObject({
					FirstName: z.string().min(1).max(50),
					LastName: z.string().max(50).optional(),
					Email: z.union([z.email(), z.literal('')]).optional(),
					Mobile: z.string().optional(),
				}),
			}),
		},
		z.never(),
		{ body: true },
	),
	'hotelRooms.clear': define(
		'POST',
		'/xapi/v1/HotelRooms({Id})/Pbx.Clear',
		{ Id: z.int().positive(), body: z.strictObject({}) },
		z.never(),
		{ body: true },
	),
	'queues.list': define(
		'GET',
		'/xapi/v1/Queues',
		{
			top: z.int().positive().optional(),
			skip: z.int().nonnegative().optional(),
			count: z.boolean().optional(),
		},
		z.looseObject({
			'@odata.count': z.number().nullable().nullish(),
			value: z
				.array(
					z.looseObject({
						AgentAvailabilityMode: z.unknown().nullish(),
						Agents: z.unknown().nullish(),
						AnnounceEstimatedWaitTime: z.unknown().nullish(),
						AnnounceEstimatedWaitTimeInterval: z.unknown().nullish(),
						AnnouncementInterval: z.unknown().nullish(),
						AnnounceQueuePosition: z.unknown().nullish(),
						AutoLogoutMissedCalls: z.unknown().nullish(),
						BreakRoute: z.unknown().nullish(),
						CallbackEnableTime: z.unknown().nullish(),
						CallbackOfferOnly: z.unknown().nullish(),
						CallbackOfferPrompt: z.unknown().nullish(),
						CallbackPrefix: z.unknown().nullish(),
						ComfortPrompts: z.unknown().nullish(),
						ComfortPromptsEnabled: z.unknown().nullish(),
						ComfortPromptsInterval: z.unknown().nullish(),
						DestinationNoAnswerPrompt: z.unknown().nullish(),
						EnableIntro: z.unknown().nullish(),
						ForwardNoAnswer: z.unknown().nullish(),
						GreetingFile: z.unknown().nullish(),
						HolidaysRoute: z.unknown().nullish(),
						IntroFile: z.unknown().nullish(),
						IsRegistered: z.unknown().nullish(),
						Managers: z.unknown().nullish(),
						MasterTimeout: z.unknown().nullish(),
						MaxCallersInQueue: z.unknown().nullish(),
						MaxWaitStrategyEnabled: z.unknown().nullish(),
						MaxWaitTimeSkillGroupValues: z.unknown().nullish(),
						Name: z.unknown().nullish(),
						NotifyCodes: z.unknown().nullish(),
						OnHoldFile: z.unknown().nullish(),
						OutOfOfficeRoute: z.unknown().nullish(),
						PlayFullPrompt: z.unknown().nullish(),
						PollingStrategy: z.unknown().nullish(),
						PriorityQueue: z.unknown().nullish(),
						PromptSet: z.unknown().nullish(),
						Recording: z.unknown().nullish(),
						ResetQueueStatisticsSchedule: z.unknown().nullish(),
						ResetStatisticsScheduleEnabled: z.unknown().nullish(),
						RingTimeout: z.unknown().nullish(),
						SkillBasedRingAllCumulativePollingEnabled: z.unknown().nullish(),
						SLATime: z.unknown().nullish(),
						StopBackgroundWhenPrompt: z.unknown().nullish(),
						TypeOfChatOwnershipType: z.unknown().nullish(),
						VMEmailList: z.unknown().nullish(),
						VMEmailOptions: z.unknown().nullish(),
						WrapUpTime: z.unknown().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'ringGroups.list': define(
		'GET',
		'/xapi/v1/RingGroups',
		{
			top: z.int().positive().optional(),
			skip: z.int().nonnegative().optional(),
			count: z.boolean().optional(),
		},
		z.looseObject({
			'@odata.count': z.number().nullable().nullish(),
			value: z
				.array(
					z.looseObject({
						BreakRoute: z.unknown().nullish(),
						ForwardNoAnswer: z.unknown().nullish(),
						GreetingFile: z.unknown().nullish(),
						HolidaysRoute: z.unknown().nullish(),
						IsRegistered: z.unknown().nullish(),
						Members: z.unknown().nullish(),
						MulticastAddress: z.unknown().nullish(),
						MulticastCodec: z.unknown().nullish(),
						MulticastPacketTime: z.unknown().nullish(),
						MulticastPort: z.unknown().nullish(),
						Name: z.unknown().nullish(),
						OutOfOfficeRoute: z.unknown().nullish(),
						RingStrategy: z.unknown().nullish(),
						RingTime: z.unknown().nullish(),
						VMEmailList: z.unknown().nullish(),
						VMEmailOptions: z.unknown().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'extensions.list': define('GET', '/callcontrol', {}, z.array(extension), {}),
	'extensions.get': define(
		'GET',
		'/callcontrol/{dnnumber}',
		{ dnnumber: z.string().min(1) },
		extension,
		{},
	),
	'devices.list': define(
		'GET',
		'/callcontrol/{dnnumber}/devices',
		{ dnnumber: z.string().min(1) },
		z.array(device),
		{},
	),
	'devices.get': define(
		'GET',
		'/callcontrol/{dnnumber}/devices/{deviceid}',
		{ dnnumber: z.string().min(1), deviceid: z.string().min(1) },
		device,
		{},
	),
	'participants.list': define(
		'GET',
		'/callcontrol/{dnnumber}/participants',
		{ dnnumber: z.string().min(1) },
		z.array(participant),
		{},
	),
	'participants.get': define(
		'GET',
		'/callcontrol/{dnnumber}/participants/{id}',
		{ dnnumber: z.string().min(1), id: z.int().nonnegative() },
		participant,
		{},
	),
	'calls.create': define(
		'POST',
		'/callcontrol/{dnnumber}/devices/{deviceid}/makecall',
		{
			dnnumber: z.string().min(1),
			deviceid: z.string().min(1),
			body: z.strictObject({
				destination: z.string().min(1),
				timeout: z.int().positive().max(600),
				attacheddata: publicData.optional(),
			}),
		},
		callResult,
		{ body: true, callTimeout: true },
	),
	'participants.answer': define(
		'POST',
		'/callcontrol/{dnnumber}/participants/{id}/answer',
		{ dnnumber: z.string().min(1), id: z.int().nonnegative() },
		callResult,
		{},
	),
	'participants.drop': define(
		'POST',
		'/callcontrol/{dnnumber}/participants/{id}/drop',
		{ dnnumber: z.string().min(1), id: z.int().nonnegative() },
		callResult,
		{},
	),
	'participants.divert': define(
		'POST',
		'/callcontrol/{dnnumber}/participants/{id}/divert',
		{
			dnnumber: z.string().min(1),
			id: z.int().nonnegative(),
			body: z.strictObject({
				destination: z.string().min(1),
				timeout: z.int().positive().max(600).optional(),
				reason: z
					.enum([
						'None',
						'NoAnswer',
						'PhoneBusy',
						'PhoneNotRegistered',
						'ForwardAll',
						'BasedOnCallerID',
						'BasedOnDID',
						'OutOfOfficeHours',
						'BreakTime',
						'Holiday',
						'OfficeHours',
						'NoDestinations',
						'Polling',
						'CallbackRequested',
						'Callback',
					])
					.optional(),
				attacheddata: publicData.optional(),
			}),
		},
		callResult,
		{ body: true, callTimeout: true },
	),
	'participants.route': define(
		'POST',
		'/callcontrol/{dnnumber}/participants/{id}/routeto',
		{
			dnnumber: z.string().min(1),
			id: z.int().nonnegative(),
			body: z.strictObject({
				destination: z.string().min(1),
				timeout: z.int().positive().max(600).optional(),
				reason: z
					.enum([
						'None',
						'NoAnswer',
						'PhoneBusy',
						'PhoneNotRegistered',
						'ForwardAll',
						'BasedOnCallerID',
						'BasedOnDID',
						'OutOfOfficeHours',
						'BreakTime',
						'Holiday',
						'OfficeHours',
						'NoDestinations',
						'Polling',
						'CallbackRequested',
						'Callback',
					])
					.optional(),
				attacheddata: publicData.optional(),
			}),
		},
		callResult,
		{ body: true, callTimeout: true },
	),
	'participants.transfer': define(
		'POST',
		'/callcontrol/{dnnumber}/participants/{id}/transferto',
		{
			dnnumber: z.string().min(1),
			id: z.int().nonnegative(),
			body: z.strictObject({
				destination: z.string().min(1),
				timeout: z.int().positive().max(600).optional(),
				reason: z
					.enum([
						'None',
						'NoAnswer',
						'PhoneBusy',
						'PhoneNotRegistered',
						'ForwardAll',
						'BasedOnCallerID',
						'BasedOnDID',
						'OutOfOfficeHours',
						'BreakTime',
						'Holiday',
						'OfficeHours',
						'NoDestinations',
						'Polling',
						'CallbackRequested',
						'Callback',
					])
					.optional(),
				attacheddata: publicData.optional(),
			}),
		},
		callResult,
		{ body: true, callTimeout: true },
	),
	'participants.attachData': define(
		'POST',
		'/callcontrol/{dnnumber}/participants/{id}/attach_participant_data',
		{
			dnnumber: z.string().min(1),
			id: z.int().nonnegative(),
			body: z.strictObject({ attacheddata: publicData }),
		},
		callResult,
		{ body: true },
	),
	'participants.attachPartyData': define(
		'POST',
		'/callcontrol/{dnnumber}/participants/{id}/attach_party_data',
		{
			dnnumber: z.string().min(1),
			id: z.int().nonnegative(),
			body: z.strictObject({ attacheddata: publicData }),
		},
		callResult,
		{ body: true },
	),
} as const;
export const endpoints = {
	system: {
		getVersion: operations['system.getVersion'].endpoint,
	},
	groups: {
		list: operations['groups.list'].endpoint,
		create: operations['groups.create'].endpoint,
		get: operations['groups.get'].endpoint,
		update: operations['groups.update'].endpoint,
		delete: operations['groups.delete'].endpoint,
		listMembers: operations['groups.listMembers'].endpoint,
		deleteCompany: operations['groups.deleteCompany'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		create: operations['users.create'].endpoint,
		get: operations['users.get'].endpoint,
		update: operations['users.update'].endpoint,
		delete: operations['users.delete'].endpoint,
		deleteMany: operations['users.deleteMany'].endpoint,
	},
	websiteLinks: {
		list: operations['websiteLinks.list'].endpoint,
		create: operations['websiteLinks.create'].endpoint,
		validate: operations['websiteLinks.validate'].endpoint,
	},
	parkings: {
		list: operations['parkings.list'].endpoint,
		create: operations['parkings.create'].endpoint,
		get: operations['parkings.get'].endpoint,
		delete: operations['parkings.delete'].endpoint,
	},
	hotelRooms: {
		assign: operations['hotelRooms.assign'].endpoint,
		clear: operations['hotelRooms.clear'].endpoint,
	},
	queues: {
		list: operations['queues.list'].endpoint,
	},
	ringGroups: {
		list: operations['ringGroups.list'].endpoint,
	},
	extensions: {
		list: operations['extensions.list'].endpoint,
		get: operations['extensions.get'].endpoint,
	},
	devices: {
		list: operations['devices.list'].endpoint,
		get: operations['devices.get'].endpoint,
	},
	participants: {
		list: operations['participants.list'].endpoint,
		get: operations['participants.get'].endpoint,
		answer: operations['participants.answer'].endpoint,
		drop: operations['participants.drop'].endpoint,
		divert: operations['participants.divert'].endpoint,
		route: operations['participants.route'].endpoint,
		transfer: operations['participants.transfer'].endpoint,
		attachData: operations['participants.attachData'].endpoint,
		attachPartyData: operations['participants.attachPartyData'].endpoint,
	},
	calls: {
		create: operations['calls.create'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'system.getVersion': {
		input: operations['system.getVersion'].input,
		output: operations['system.getVersion'].output,
	},
	'groups.list': {
		input: operations['groups.list'].input,
		output: operations['groups.list'].output,
	},
	'groups.create': {
		input: operations['groups.create'].input,
		output: operations['groups.create'].output,
	},
	'groups.get': {
		input: operations['groups.get'].input,
		output: operations['groups.get'].output,
	},
	'groups.update': {
		input: operations['groups.update'].input,
		output: operations['groups.update'].output,
	},
	'groups.delete': {
		input: operations['groups.delete'].input,
		output: operations['groups.delete'].output,
	},
	'groups.listMembers': {
		input: operations['groups.listMembers'].input,
		output: operations['groups.listMembers'].output,
	},
	'groups.deleteCompany': {
		input: operations['groups.deleteCompany'].input,
		output: operations['groups.deleteCompany'].output,
	},
	'users.list': {
		input: operations['users.list'].input,
		output: operations['users.list'].output,
	},
	'users.create': {
		input: operations['users.create'].input,
		output: operations['users.create'].output,
	},
	'users.get': {
		input: operations['users.get'].input,
		output: operations['users.get'].output,
	},
	'users.update': {
		input: operations['users.update'].input,
		output: operations['users.update'].output,
	},
	'users.delete': {
		input: operations['users.delete'].input,
		output: operations['users.delete'].output,
	},
	'users.deleteMany': {
		input: operations['users.deleteMany'].input,
		output: operations['users.deleteMany'].output,
	},
	'websiteLinks.list': {
		input: operations['websiteLinks.list'].input,
		output: operations['websiteLinks.list'].output,
	},
	'websiteLinks.create': {
		input: operations['websiteLinks.create'].input,
		output: operations['websiteLinks.create'].output,
	},
	'websiteLinks.validate': {
		input: operations['websiteLinks.validate'].input,
		output: operations['websiteLinks.validate'].output,
	},
	'parkings.list': {
		input: operations['parkings.list'].input,
		output: operations['parkings.list'].output,
	},
	'parkings.create': {
		input: operations['parkings.create'].input,
		output: operations['parkings.create'].output,
	},
	'parkings.get': {
		input: operations['parkings.get'].input,
		output: operations['parkings.get'].output,
	},
	'parkings.delete': {
		input: operations['parkings.delete'].input,
		output: operations['parkings.delete'].output,
	},
	'hotelRooms.assign': {
		input: operations['hotelRooms.assign'].input,
		output: operations['hotelRooms.assign'].output,
	},
	'hotelRooms.clear': {
		input: operations['hotelRooms.clear'].input,
		output: operations['hotelRooms.clear'].output,
	},
	'queues.list': {
		input: operations['queues.list'].input,
		output: operations['queues.list'].output,
	},
	'ringGroups.list': {
		input: operations['ringGroups.list'].input,
		output: operations['ringGroups.list'].output,
	},
	'extensions.list': {
		input: operations['extensions.list'].input,
		output: operations['extensions.list'].output,
	},
	'extensions.get': {
		input: operations['extensions.get'].input,
		output: operations['extensions.get'].output,
	},
	'devices.list': {
		input: operations['devices.list'].input,
		output: operations['devices.list'].output,
	},
	'devices.get': {
		input: operations['devices.get'].input,
		output: operations['devices.get'].output,
	},
	'participants.list': {
		input: operations['participants.list'].input,
		output: operations['participants.list'].output,
	},
	'participants.get': {
		input: operations['participants.get'].input,
		output: operations['participants.get'].output,
	},
	'calls.create': {
		input: operations['calls.create'].input,
		output: operations['calls.create'].output,
	},
	'participants.answer': {
		input: operations['participants.answer'].input,
		output: operations['participants.answer'].output,
	},
	'participants.drop': {
		input: operations['participants.drop'].input,
		output: operations['participants.drop'].output,
	},
	'participants.divert': {
		input: operations['participants.divert'].input,
		output: operations['participants.divert'].output,
	},
	'participants.route': {
		input: operations['participants.route'].input,
		output: operations['participants.route'].output,
	},
	'participants.transfer': {
		input: operations['participants.transfer'].input,
		output: operations['participants.transfer'].output,
	},
	'participants.attachData': {
		input: operations['participants.attachData'].input,
		output: operations['participants.attachData'].output,
	},
	'participants.attachPartyData': {
		input: operations['participants.attachPartyData'].input,
		output: operations['participants.attachPartyData'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'system.getVersion': {
		riskLevel: 'read',
		description: 'Read the PBX version from the X-3CX-Version response header.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List departments, optionally filtered by their exact name.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description: 'Create a department for PBX users and call routing.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Retrieve one department, including members when requested.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			'Update department settings, which can change call routing and membership.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description: 'Remove a department from the PBX.',
	},
	'groups.listMembers': {
		riskLevel: 'read',
		description: 'List department members with OData paging.',
	},
	'groups.deleteCompany': {
		riskLevel: 'destructive',
		description: 'Delete a company department and its configuration.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'List PBX users with OData paging or find users by their exact email.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create a PBX extension and set its user information.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve a user by its PBX record ID.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Update PBX user details, including department roles and sign-in settings when supplied.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description: 'Delete one PBX user by record ID.',
	},
	'users.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete several PBX users. Check the returned value array for per-user errors.',
	},
	'websiteLinks.list': {
		riskLevel: 'read',
		description:
			'List website links with OData paging or find a link by its exact name.',
	},
	'websiteLinks.create': {
		riskLevel: 'destructive',
		description:
			'Create a live chat link, which can make live chat accessible on a website.',
	},
	'websiteLinks.validate': {
		riskLevel: 'write',
		description: 'Validate a proposed website link.',
	},
	'parkings.list': {
		riskLevel: 'read',
		description: 'List shared parking extensions with OData paging.',
	},
	'parkings.create': {
		riskLevel: 'write',
		description: 'Create a shared parking extension.',
	},
	'parkings.get': {
		riskLevel: 'read',
		description: 'Retrieve a shared parking extension by its record ID.',
	},
	'parkings.delete': {
		riskLevel: 'destructive',
		description: 'Delete a shared parking extension.',
	},
	'hotelRooms.assign': {
		riskLevel: 'destructive',
		description:
			'Check in a guest and reset the room extension. This clears voicemail, recordings, call history, passwords, and settings.',
	},
	'hotelRooms.clear': {
		riskLevel: 'destructive',
		description:
			'Check out a guest and reset the room extension. This clears voicemail, recordings, call history, passwords, and settings.',
	},
	'queues.list': {
		riskLevel: 'read',
		description: 'List configured call queues with OData paging.',
	},
	'ringGroups.list': {
		riskLevel: 'read',
		description: 'List configured ring groups with OData paging.',
	},
	'extensions.list': {
		riskLevel: 'read',
		description: 'List directory numbers monitored by the application.',
	},
	'extensions.get': {
		riskLevel: 'read',
		description:
			'Read devices and participants on a monitored directory number.',
	},
	'devices.list': {
		riskLevel: 'read',
		description: 'List the devices registered to a directory number.',
	},
	'devices.get': {
		riskLevel: 'read',
		description: 'Read one device registered to a directory number.',
	},
	'participants.list': {
		riskLevel: 'read',
		description: 'List participants in calls on a directory number.',
	},
	'participants.get': {
		riskLevel: 'read',
		description: 'Read the current state of a call participant.',
	},
	'calls.create': {
		riskLevel: 'destructive',
		description:
			'Start an outbound call from a specific device. The call can incur PSTN charges.',
	},
	'participants.answer': {
		riskLevel: 'destructive',
		description: 'Answer a ringing call on a device with direct control.',
	},
	'participants.drop': {
		riskLevel: 'destructive',
		description: 'End this participant’s call.',
	},
	'participants.divert': {
		riskLevel: 'destructive',
		description:
			'Replace a ringing participant with the specified destination.',
	},
	'participants.route': {
		riskLevel: 'destructive',
		description:
			'Ring an alternative destination while keeping the participant on the call.',
	},
	'participants.transfer': {
		riskLevel: 'destructive',
		description:
			'Transfer a connected call and hold the other party until the transfer completes.',
	},
	'participants.attachData': {
		riskLevel: 'destructive',
		description:
			'Attach public data to this participant connection. Other PBX components can see it.',
	},
	'participants.attachPartyData': {
		riskLevel: 'destructive',
		description:
			'Attach public data to the remote party connection. Other PBX components can see it.',
	},
} as const;
