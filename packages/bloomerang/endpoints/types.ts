import { z } from 'zod';

// Custom fields have customer-defined names. Retain new vendor fields in replies.
const identifier = z.union([z.number(), z.string().min(1)]);
const segment = identifier.refine(
	(v) => !/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(v)),
);
const numeric = z.union([z.number(), z.string()]);
const scalar = z.union([numeric, z.boolean()]);
const map = z.record(z.string(), z.json());

export const bloomerangEndpointInputSchemas = {
	'users.getDatabase': z.strictObject({}),
	'users.current': z.strictObject({}),
	'users.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		isActive: z.boolean().optional(),
		username: z.array(z.string()).optional(),
		name: z.array(z.string()).optional(),
		email: z.array(z.string()).optional(),
		id: z.array(identifier).optional(),
	}),
	'users.search': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		search: z.string().optional(),
		isActive: z.boolean().optional(),
	}),
	'funds.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		id: z.array(identifier).optional(),
		isActive: z.boolean().optional(),
		isDefault: z.boolean().optional(),
		search: z.string().optional(),
	}),
	'funds.create': z.strictObject({
		body: z.strictObject({
			GeneralLedgerClass: z.string().nullish(),
			DefaultQuickbooksAccountId: identifier.nullish(),
			QuickbooksAccountIds: z.array(identifier).nullish(),
			SortIndex: z.number().nullish(),
			Name: z.string(),
			IsDefault: z.boolean().nullish(),
			IsActive: z.boolean().nullish(),
		}),
	}),
	'funds.get': z.strictObject({ id: segment }),
	'funds.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			GeneralLedgerClass: z.string().nullish(),
			DefaultQuickbooksAccountId: identifier.nullish(),
			QuickbooksAccountIds: z.array(identifier).nullish(),
			SortIndex: z.number().nullish(),
			Name: z.string().nullish(),
			IsDefault: z.boolean().nullish(),
			IsActive: z.boolean().nullish(),
		}),
	}),
	'emailInterests.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		id: z.array(identifier).optional(),
		isActive: z.boolean().optional(),
	}),
	'emailInterests.get': z.strictObject({ id: segment }),
	'campaigns.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		id: z.array(identifier).optional(),
		isActive: z.boolean().optional(),
		search: z.string().optional(),
		hasGoal: z.boolean().optional(),
	}),
	'campaigns.create': z.strictObject({
		body: z.strictObject({
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			Goal: z.number().nullish(),
			Name: z.string(),
			IsActive: z.boolean().nullish(),
			SortIndex: z.number().nullish(),
		}),
	}),
	'campaigns.get': z.strictObject({ id: segment }),
	'campaigns.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			Goal: z.number().nullish(),
			Name: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			SortIndex: z.number().nullish(),
		}),
	}),
	'campaigns.refreshSummaries': z.strictObject({}),
	'appeals.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		id: z.array(identifier).optional(),
		isActive: z.boolean().optional(),
		search: z.string().optional(),
	}),
	'appeals.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			IsActive: z.boolean().nullish(),
			SortIndex: z.number().nullish(),
		}),
	}),
	'appeals.get': z.strictObject({ id: segment }),
	'appeals.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			Name: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			SortIndex: z.number().nullish(),
		}),
	}),
	'tributes.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		id: z.array(identifier).optional(),
		isActive: z.boolean().optional(),
	}),
	'tributes.create': z.strictObject({
		body: z.strictObject({
			Note: z.string().nullish(),
			TributeType: z.string(),
			NotificantAccountIds: z.array(identifier).nullish(),
			Name: z.string(),
			IsDefault: z.boolean().nullish(),
			IsActive: z.boolean().nullish(),
		}),
	}),
	'tributes.get': z.strictObject({ id: segment }),
	'tributes.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			Note: z.string().nullish(),
			TributeType: z.string().nullish(),
			NotificantAccountIds: z.array(identifier).nullish(),
			Name: z.string().nullish(),
			IsDefault: z.boolean().nullish(),
			IsActive: z.boolean().nullish(),
		}),
	}),
	'tributes.search': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		search: z.string().optional(),
	}),
	'processors.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		id: z.array(identifier).optional(),
		isActive: z.boolean().optional(),
	}),
	'processors.get': z.strictObject({ id: segment }),
	'relationships.create': z.strictObject({
		body: z.strictObject({
			Id: identifier.nullish(),
			AccountId1: z.number(),
			AccountId2: z.number(),
			Note: z.string().nullish(),
			RelationshipRoleId1: z.number(),
			RelationshipRoleId2: z.number(),
		}),
	}),
	'relationships.get': z.strictObject({ id: segment }),
	'relationships.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			AccountId1: z.number().nullish(),
			AccountId2: z.number().nullish(),
			Note: z.string().nullish(),
			RelationshipRoleId1: z.number().nullish(),
			RelationshipRoleId2: z.number().nullish(),
		}),
	}),
	'relationships.remove': z.strictObject({ id: segment }),
	'relationshipRoles.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		id: z.array(identifier).optional(),
		name: z.array(z.string()).optional(),
		isActive: z.boolean().optional(),
	}),
	'relationshipRoles.get': z.strictObject({ id: segment }),
	'constituents.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		isFavorite: z.boolean().optional(),
		type: z.string().optional(),
		id: z.array(identifier).optional(),
		orderBy: z.string().optional(),
		orderDirection: z.string().optional(),
		customFieldId: identifier.optional(),
		customFieldValue: z.string().optional(),
	}),
	'constituents.create': z.strictObject({
		body: z.strictObject({
			Type: z.string(),
			Status: z.string().nullish(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			MiddleName: z.string().nullish(),
			Prefix: z.string().nullish(),
			Suffix: z.string().nullish(),
			FullName: z.string().nullish(),
			InformalName: z.string().nullish(),
			FormalName: z.string().nullish(),
			EnvelopeName: z.string().nullish(),
			RecognitionName: z.string().nullish(),
			JobTitle: z.string().nullish(),
			Employer: z.string().nullish(),
			Website: z.string().nullish(),
			FacebookId: identifier.nullish(),
			TwitterId: identifier.nullish(),
			LinkedInId: identifier.nullish(),
			Gender: z.string().nullish(),
			Birthdate: z.string().nullish(),
			ProfilePictureType: z.string().nullish(),
			PrimaryAddress: z
				.looseObject({
					Id: identifier.nullish(),
					AccountId: identifier.nullish(),
					Type: z.string().nullish(),
					Street: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
					Country: z.string().nullish(),
					IsPrimary: z.boolean().nullish(),
					IsBad: z.boolean().nullish(),
				})
				.nullish(),
			SecondaryAddresses: z
				.array(
					z.looseObject({
						Id: identifier.nullish(),
						AccountId: identifier.nullish(),
						Type: z.string().nullish(),
						Street: z.string().nullish(),
						City: z.string().nullish(),
						State: z.string().nullish(),
						PostalCode: z.string().nullish(),
						Country: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
						IsBad: z.boolean().nullish(),
					}),
				)
				.nullish(),
			PrimaryEmail: z
				.looseObject({
					Id: identifier.nullish(),
					AccountId: identifier.nullish(),
					Type: z.string().nullish(),
					Value: z.string().nullish(),
					IsPrimary: z.boolean().nullish(),
					IsBad: z.boolean().nullish(),
				})
				.nullish(),
			SecondaryEmails: z
				.array(
					z.looseObject({
						Id: identifier.nullish(),
						AccountId: identifier.nullish(),
						Type: z.string().nullish(),
						Value: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
						IsBad: z.boolean().nullish(),
					}),
				)
				.nullish(),
			PrimaryPhone: z
				.looseObject({
					Id: identifier.nullish(),
					AccountId: identifier.nullish(),
					Type: z.string().nullish(),
					Extension: z.string().nullish(),
					Number: z.string().nullish(),
					IsPrimary: z.boolean().nullish(),
					AuditTrail: z
						.looseObject({
							CreatedDate: z.string().nullish(),
							CreatedName: z.string().nullish(),
							LastModifiedDate: z.string().nullish(),
							LastModifiedName: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			SecondaryPhones: z
				.array(
					z.looseObject({
						Id: identifier.nullish(),
						AccountId: identifier.nullish(),
						Type: z.string().nullish(),
						Extension: z.string().nullish(),
						Number: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
						AuditTrail: z
							.looseObject({
								CreatedDate: z.string().nullish(),
								CreatedName: z.string().nullish(),
								LastModifiedDate: z.string().nullish(),
								LastModifiedName: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			FullCustomProfileImage: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
					}),
				)
				.nullish(),
			CroppedCustomProfileImage: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
					}),
				)
				.nullish(),
			CustomValues: z
				.array(
					z.looseObject({
						FieldId: identifier.nullish(),
						Value: z.string().nullish(),
						ValueId: identifier.nullish(),
						ValueIds: z.array(identifier).nullish(),
					}),
				)
				.nullish(),
			HouseholdId: identifier.nullish(),
			PreferredCommunicationChannel: z.string().nullish(),
			CommunicationRestrictions: z.array(z.string()).nullish(),
			EmailInterestType: z.string().nullish(),
			CustomEmailInterestIds: z.array(identifier).nullish(),
		}),
	}),
	'constituents.findDuplicates': z.strictObject({
		firstName: z.string().optional(),
		lastName: z.string().optional(),
		organizationName: z.string().optional(),
		street: z.string().optional(),
		phoneNumber: z.string().optional(),
		emailAddress: z.string().optional(),
		type: z.string().optional(),
	}),
	'constituents.checkDuplicates': z.strictObject({
		body: z.strictObject({
			Type: z.string().nullish(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			OrganizationName: z.string().nullish(),
			Street: z.string().nullish(),
			PhoneNumber: z.string().nullish(),
			EmailAddress: z.string().nullish(),
		}),
	}),
	'constituents.merge': z.strictObject({
		body: z.strictObject({
			Type: z.string().nullish(),
			Status: z.string().nullish(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			MiddleName: z.string().nullish(),
			Prefix: z.string().nullish(),
			Suffix: z.string().nullish(),
			FullName: z.string().nullish(),
			InformalName: z.string().nullish(),
			FormalName: z.string().nullish(),
			EnvelopeName: z.string().nullish(),
			RecognitionName: z.string().nullish(),
			JobTitle: z.string().nullish(),
			Employer: z.string().nullish(),
			Website: z.string().nullish(),
			FacebookId: identifier.nullish(),
			TwitterId: identifier.nullish(),
			LinkedInId: identifier.nullish(),
			Gender: z.string().nullish(),
			Birthdate: z.string().nullish(),
			ProfilePictureType: z.string().nullish(),
			PrimaryAddress: z
				.looseObject({
					Id: identifier.nullish(),
					AccountId: identifier.nullish(),
					Type: z.string().nullish(),
					Street: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
					Country: z.string().nullish(),
					IsPrimary: z.boolean().nullish(),
					IsBad: z.boolean().nullish(),
				})
				.nullish(),
			PrimaryEmail: z
				.looseObject({
					Id: identifier.nullish(),
					AccountId: identifier.nullish(),
					Type: z.string().nullish(),
					Value: z.string().nullish(),
					IsPrimary: z.boolean().nullish(),
					IsBad: z.boolean().nullish(),
				})
				.nullish(),
			PrimaryPhone: z
				.looseObject({
					Id: identifier.nullish(),
					AccountId: identifier.nullish(),
					Type: z.string().nullish(),
					Extension: z.string().nullish(),
					Number: z.string().nullish(),
					IsPrimary: z.boolean().nullish(),
					AuditTrail: z
						.looseObject({
							CreatedDate: z.string().nullish(),
							CreatedName: z.string().nullish(),
							LastModifiedDate: z.string().nullish(),
							LastModifiedName: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			FullCustomProfileImage: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
					}),
				)
				.nullish(),
			CroppedCustomProfileImage: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
					}),
				)
				.nullish(),
			CustomValues: z
				.array(
					z.looseObject({
						FieldId: identifier.nullish(),
						Value: z.string().nullish(),
						ValueId: identifier.nullish(),
						ValueIds: z.array(identifier).nullish(),
					}),
				)
				.nullish(),
			EmailInterestType: z.string().nullish(),
			CustomEmailInterestIds: z
				.array(
					z.looseObject({
						Id: identifier.nullish(),
						Name: z.string().nullish(),
					}),
				)
				.nullish(),
			CommunicationRestrictions: z.array(z.string()).nullish(),
		}),
	}),
	'constituents.search': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		search: z.string().optional(),
		type: z.string().optional(),
	}),
	'constituents.get': z.strictObject({ id: segment }),
	'constituents.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Type: z.string().nullish(),
			Status: z.string().nullish(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			MiddleName: z.string().nullish(),
			Prefix: z.string().nullish(),
			Suffix: z.string().nullish(),
			FullName: z.string().nullish(),
			InformalName: z.string().nullish(),
			FormalName: z.string().nullish(),
			EnvelopeName: z.string().nullish(),
			RecognitionName: z.string().nullish(),
			JobTitle: z.string().nullish(),
			Employer: z.string().nullish(),
			Website: z.string().nullish(),
			FacebookId: identifier.nullish(),
			TwitterId: identifier.nullish(),
			LinkedInId: identifier.nullish(),
			Gender: z.string().nullish(),
			Birthdate: z.string().nullish(),
			ProfilePictureType: z.string().nullish(),
			PrimaryAddress: z
				.looseObject({
					Id: identifier.nullish(),
					AccountId: identifier.nullish(),
					Type: z.string().nullish(),
					Street: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
					Country: z.string().nullish(),
					IsPrimary: z.boolean().nullish(),
					IsBad: z.boolean().nullish(),
				})
				.nullish(),
			SecondaryAddresses: z
				.array(
					z.looseObject({
						Id: identifier.nullish(),
						AccountId: identifier.nullish(),
						Type: z.string().nullish(),
						Street: z.string().nullish(),
						City: z.string().nullish(),
						State: z.string().nullish(),
						PostalCode: z.string().nullish(),
						Country: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
						IsBad: z.boolean().nullish(),
					}),
				)
				.nullish(),
			PrimaryEmail: z
				.looseObject({
					Id: identifier.nullish(),
					AccountId: identifier.nullish(),
					Type: z.string().nullish(),
					Value: z.string().nullish(),
					IsPrimary: z.boolean().nullish(),
					IsBad: z.boolean().nullish(),
				})
				.nullish(),
			SecondaryEmails: z
				.array(
					z.looseObject({
						Id: identifier.nullish(),
						AccountId: identifier.nullish(),
						Type: z.string().nullish(),
						Value: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
						IsBad: z.boolean().nullish(),
					}),
				)
				.nullish(),
			PrimaryPhone: z
				.looseObject({
					Id: identifier.nullish(),
					AccountId: identifier.nullish(),
					Type: z.string().nullish(),
					Extension: z.string().nullish(),
					Number: z.string().nullish(),
					IsPrimary: z.boolean().nullish(),
					AuditTrail: z
						.looseObject({
							CreatedDate: z.string().nullish(),
							CreatedName: z.string().nullish(),
							LastModifiedDate: z.string().nullish(),
							LastModifiedName: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			SecondaryPhones: z
				.array(
					z.looseObject({
						Id: identifier.nullish(),
						AccountId: identifier.nullish(),
						Type: z.string().nullish(),
						Extension: z.string().nullish(),
						Number: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
						AuditTrail: z
							.looseObject({
								CreatedDate: z.string().nullish(),
								CreatedName: z.string().nullish(),
								LastModifiedDate: z.string().nullish(),
								LastModifiedName: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			FullCustomProfileImage: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
					}),
				)
				.nullish(),
			CroppedCustomProfileImage: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
					}),
				)
				.nullish(),
			CustomValues: z
				.array(
					z.looseObject({
						FieldId: identifier.nullish(),
						Value: z.string().nullish(),
						ValueId: identifier.nullish(),
						ValueIds: z.array(identifier).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'constituents.remove': z.strictObject({ id: segment }),
	'constituents.listRelationships': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		id: segment,
	}),
	'constituents.listTimeline': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		id: segment,
	}),
	'constituents.updateCommunicationSettings': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			CommunicationRestrictions: z
				.looseObject({
					UpdateReason: z.string(),
					CommunicationRestrictions: z.array(z.string()),
				})
				.nullish(),
			PreferredChannel: z
				.looseObject({ PreferredCommunicationChannel: z.string() })
				.nullish(),
			EmailInterests: z
				.looseObject({
					UpdateReason: z.string(),
					EmailInterestType: z.string(),
					CustomEmailInterestIds: z.array(identifier).nullish(),
				})
				.nullish(),
		}),
	}),
	'households.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		id: z.array(identifier).optional(),
	}),
	'households.create': z.strictObject({
		body: z.strictObject({
			FullName: z.string(),
			SortName: z.string(),
			InformalName: z.string(),
			FormalName: z.string(),
			EnvelopeName: z.string(),
			RecognitionName: z.string(),
			Head: z.looseObject({
				Type: z.string().nullish(),
				Status: z.string().nullish(),
				FirstName: z.string().nullish(),
				LastName: z.string().nullish(),
				MiddleName: z.string().nullish(),
				Prefix: z.string().nullish(),
				Suffix: z.string().nullish(),
				FullName: z.string().nullish(),
				InformalName: z.string().nullish(),
				FormalName: z.string().nullish(),
				EnvelopeName: z.string().nullish(),
				RecognitionName: z.string().nullish(),
				JobTitle: z.string().nullish(),
				Employer: z.string().nullish(),
				Website: z.string().nullish(),
				FacebookId: identifier.nullish(),
				TwitterId: identifier.nullish(),
				LinkedInId: identifier.nullish(),
				Gender: z.string().nullish(),
				Birthdate: z.string().nullish(),
				ProfilePictureType: z.string().nullish(),
				PrimaryAddress: z
					.looseObject({
						Id: identifier.nullish(),
						AccountId: identifier.nullish(),
						Type: z.string().nullish(),
						Street: z.string().nullish(),
						City: z.string().nullish(),
						State: z.string().nullish(),
						PostalCode: z.string().nullish(),
						Country: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
						IsBad: z.boolean().nullish(),
					})
					.nullish(),
				SecondaryAddresses: z
					.array(
						z.looseObject({
							Id: identifier.nullish(),
							AccountId: identifier.nullish(),
							Type: z.string().nullish(),
							Street: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							PostalCode: z.string().nullish(),
							Country: z.string().nullish(),
							IsPrimary: z.boolean().nullish(),
							IsBad: z.boolean().nullish(),
						}),
					)
					.nullish(),
				PrimaryEmail: z
					.looseObject({
						Id: identifier.nullish(),
						AccountId: identifier.nullish(),
						Type: z.string().nullish(),
						Value: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
						IsBad: z.boolean().nullish(),
					})
					.nullish(),
				SecondaryEmails: z
					.array(
						z.looseObject({
							Id: identifier.nullish(),
							AccountId: identifier.nullish(),
							Type: z.string().nullish(),
							Value: z.string().nullish(),
							IsPrimary: z.boolean().nullish(),
							IsBad: z.boolean().nullish(),
						}),
					)
					.nullish(),
				PrimaryPhone: z
					.looseObject({
						Id: identifier.nullish(),
						AccountId: identifier.nullish(),
						Type: z.string().nullish(),
						Extension: z.string().nullish(),
						Number: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
						AuditTrail: z
							.looseObject({
								CreatedDate: z.string().nullish(),
								CreatedName: z.string().nullish(),
								LastModifiedDate: z.string().nullish(),
								LastModifiedName: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				SecondaryPhones: z
					.array(
						z.looseObject({
							Id: identifier.nullish(),
							AccountId: identifier.nullish(),
							Type: z.string().nullish(),
							Extension: z.string().nullish(),
							Number: z.string().nullish(),
							IsPrimary: z.boolean().nullish(),
							AuditTrail: z
								.looseObject({
									CreatedDate: z.json().nullish(),
									CreatedName: z.json().nullish(),
									LastModifiedDate: z.json().nullish(),
									LastModifiedName: z.json().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				FullCustomProfileImage: z
					.array(
						z.looseObject({
							Guid: z.string().nullish(),
							Name: z.string().nullish(),
							Extension: z.string().nullish(),
						}),
					)
					.nullish(),
				CroppedCustomProfileImage: z
					.array(
						z.looseObject({
							Guid: z.string().nullish(),
							Name: z.string().nullish(),
							Extension: z.string().nullish(),
						}),
					)
					.nullish(),
				CustomValues: z
					.array(
						z.looseObject({
							FieldId: identifier.nullish(),
							Value: z.string().nullish(),
							ValueId: identifier.nullish(),
							ValueIds: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
			}),
			Members: z
				.array(
					z.looseObject({
						Type: z.string().nullish(),
						Status: z.string().nullish(),
						FirstName: z.string().nullish(),
						LastName: z.string().nullish(),
						MiddleName: z.string().nullish(),
						Prefix: z.string().nullish(),
						Suffix: z.string().nullish(),
						FullName: z.string().nullish(),
						InformalName: z.string().nullish(),
						FormalName: z.string().nullish(),
						EnvelopeName: z.string().nullish(),
						RecognitionName: z.string().nullish(),
						JobTitle: z.string().nullish(),
						Employer: z.string().nullish(),
						Website: z.string().nullish(),
						FacebookId: identifier.nullish(),
						TwitterId: identifier.nullish(),
						LinkedInId: identifier.nullish(),
						Gender: z.string().nullish(),
						Birthdate: z.string().nullish(),
						ProfilePictureType: z.string().nullish(),
						PrimaryAddress: z
							.looseObject({
								Id: identifier.nullish(),
								AccountId: identifier.nullish(),
								Type: z.string().nullish(),
								Street: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								PostalCode: z.string().nullish(),
								Country: z.string().nullish(),
								IsPrimary: z.boolean().nullish(),
								IsBad: z.boolean().nullish(),
							})
							.nullish(),
						SecondaryAddresses: z
							.array(
								z.looseObject({
									Id: z.json().nullish(),
									AccountId: z.json().nullish(),
									Type: z.json().nullish(),
									Street: z.json().nullish(),
									City: z.json().nullish(),
									State: z.json().nullish(),
									PostalCode: z.json().nullish(),
									Country: z.json().nullish(),
									IsPrimary: z.json().nullish(),
									IsBad: z.json().nullish(),
								}),
							)
							.nullish(),
						PrimaryEmail: z
							.looseObject({
								Id: identifier.nullish(),
								AccountId: identifier.nullish(),
								Type: z.string().nullish(),
								Value: z.string().nullish(),
								IsPrimary: z.boolean().nullish(),
								IsBad: z.boolean().nullish(),
							})
							.nullish(),
						SecondaryEmails: z
							.array(
								z.looseObject({
									Id: z.json().nullish(),
									AccountId: z.json().nullish(),
									Type: z.json().nullish(),
									Value: z.json().nullish(),
									IsPrimary: z.json().nullish(),
									IsBad: z.json().nullish(),
								}),
							)
							.nullish(),
						PrimaryPhone: z
							.looseObject({
								Id: identifier.nullish(),
								AccountId: identifier.nullish(),
								Type: z.string().nullish(),
								Extension: z.string().nullish(),
								Number: z.string().nullish(),
								IsPrimary: z.boolean().nullish(),
								AuditTrail: z
									.looseObject({
										CreatedDate: z.json().nullish(),
										CreatedName: z.json().nullish(),
										LastModifiedDate: z.json().nullish(),
										LastModifiedName: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						SecondaryPhones: z
							.array(
								z.looseObject({
									Id: z.json().nullish(),
									AccountId: z.json().nullish(),
									Type: z.json().nullish(),
									Extension: z.json().nullish(),
									Number: z.json().nullish(),
									IsPrimary: z.json().nullish(),
									AuditTrail: z.json().nullish(),
								}),
							)
							.nullish(),
						FullCustomProfileImage: z
							.array(
								z.looseObject({
									Guid: z.json().nullish(),
									Name: z.json().nullish(),
									Extension: z.json().nullish(),
								}),
							)
							.nullish(),
						CroppedCustomProfileImage: z
							.array(
								z.looseObject({
									Guid: z.json().nullish(),
									Name: z.json().nullish(),
									Extension: z.json().nullish(),
								}),
							)
							.nullish(),
						CustomValues: z
							.array(
								z.looseObject({
									FieldId: z.json().nullish(),
									Value: z.json().nullish(),
									ValueId: z.json().nullish(),
									ValueIds: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'households.get': z.strictObject({ id: segment }),
	'households.remove': z.strictObject({ id: segment }),
	'households.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			FullName: z.string().nullish(),
			SortName: z.string().nullish(),
			InformalName: z.string().nullish(),
			FormalName: z.string().nullish(),
			EnvelopeName: z.string().nullish(),
			RecognitionName: z.string().nullish(),
			Head: z
				.looseObject({
					Type: z.string().nullish(),
					Status: z.string().nullish(),
					FirstName: z.string().nullish(),
					LastName: z.string().nullish(),
					MiddleName: z.string().nullish(),
					Prefix: z.string().nullish(),
					Suffix: z.string().nullish(),
					FullName: z.string().nullish(),
					InformalName: z.string().nullish(),
					FormalName: z.string().nullish(),
					EnvelopeName: z.string().nullish(),
					RecognitionName: z.string().nullish(),
					JobTitle: z.string().nullish(),
					Employer: z.string().nullish(),
					Website: z.string().nullish(),
					FacebookId: identifier.nullish(),
					TwitterId: identifier.nullish(),
					LinkedInId: identifier.nullish(),
					Gender: z.string().nullish(),
					Birthdate: z.string().nullish(),
					ProfilePictureType: z.string().nullish(),
					PrimaryAddress: z
						.looseObject({
							Id: identifier.nullish(),
							AccountId: identifier.nullish(),
							Type: z.string().nullish(),
							Street: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							PostalCode: z.string().nullish(),
							Country: z.string().nullish(),
							IsPrimary: z.boolean().nullish(),
							IsBad: z.boolean().nullish(),
						})
						.nullish(),
					SecondaryAddresses: z
						.array(
							z.looseObject({
								Id: identifier.nullish(),
								AccountId: identifier.nullish(),
								Type: z.string().nullish(),
								Street: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								PostalCode: z.string().nullish(),
								Country: z.string().nullish(),
								IsPrimary: z.boolean().nullish(),
								IsBad: z.boolean().nullish(),
							}),
						)
						.nullish(),
					PrimaryEmail: z
						.looseObject({
							Id: identifier.nullish(),
							AccountId: identifier.nullish(),
							Type: z.string().nullish(),
							Value: z.string().nullish(),
							IsPrimary: z.boolean().nullish(),
							IsBad: z.boolean().nullish(),
						})
						.nullish(),
					SecondaryEmails: z
						.array(
							z.looseObject({
								Id: identifier.nullish(),
								AccountId: identifier.nullish(),
								Type: z.string().nullish(),
								Value: z.string().nullish(),
								IsPrimary: z.boolean().nullish(),
								IsBad: z.boolean().nullish(),
							}),
						)
						.nullish(),
					PrimaryPhone: z
						.looseObject({
							Id: identifier.nullish(),
							AccountId: identifier.nullish(),
							Type: z.string().nullish(),
							Extension: z.string().nullish(),
							Number: z.string().nullish(),
							IsPrimary: z.boolean().nullish(),
							AuditTrail: z
								.looseObject({
									CreatedDate: z.string().nullish(),
									CreatedName: z.string().nullish(),
									LastModifiedDate: z.string().nullish(),
									LastModifiedName: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					SecondaryPhones: z
						.array(
							z.looseObject({
								Id: identifier.nullish(),
								AccountId: identifier.nullish(),
								Type: z.string().nullish(),
								Extension: z.string().nullish(),
								Number: z.string().nullish(),
								IsPrimary: z.boolean().nullish(),
								AuditTrail: z
									.looseObject({
										CreatedDate: z.json().nullish(),
										CreatedName: z.json().nullish(),
										LastModifiedDate: z.json().nullish(),
										LastModifiedName: z.json().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					FullCustomProfileImage: z
						.array(
							z.looseObject({
								Guid: z.string().nullish(),
								Name: z.string().nullish(),
								Extension: z.string().nullish(),
							}),
						)
						.nullish(),
					CroppedCustomProfileImage: z
						.array(
							z.looseObject({
								Guid: z.string().nullish(),
								Name: z.string().nullish(),
								Extension: z.string().nullish(),
							}),
						)
						.nullish(),
					CustomValues: z
						.array(
							z.looseObject({
								FieldId: identifier.nullish(),
								Value: z.string().nullish(),
								ValueId: identifier.nullish(),
								ValueIds: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			Members: z
				.array(
					z.looseObject({
						Type: z.string().nullish(),
						Status: z.string().nullish(),
						FirstName: z.string().nullish(),
						LastName: z.string().nullish(),
						MiddleName: z.string().nullish(),
						Prefix: z.string().nullish(),
						Suffix: z.string().nullish(),
						FullName: z.string().nullish(),
						InformalName: z.string().nullish(),
						FormalName: z.string().nullish(),
						EnvelopeName: z.string().nullish(),
						RecognitionName: z.string().nullish(),
						JobTitle: z.string().nullish(),
						Employer: z.string().nullish(),
						Website: z.string().nullish(),
						FacebookId: identifier.nullish(),
						TwitterId: identifier.nullish(),
						LinkedInId: identifier.nullish(),
						Gender: z.string().nullish(),
						Birthdate: z.string().nullish(),
						ProfilePictureType: z.string().nullish(),
						PrimaryAddress: z
							.looseObject({
								Id: identifier.nullish(),
								AccountId: identifier.nullish(),
								Type: z.string().nullish(),
								Street: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								PostalCode: z.string().nullish(),
								Country: z.string().nullish(),
								IsPrimary: z.boolean().nullish(),
								IsBad: z.boolean().nullish(),
							})
							.nullish(),
						SecondaryAddresses: z
							.array(
								z.looseObject({
									Id: z.json().nullish(),
									AccountId: z.json().nullish(),
									Type: z.json().nullish(),
									Street: z.json().nullish(),
									City: z.json().nullish(),
									State: z.json().nullish(),
									PostalCode: z.json().nullish(),
									Country: z.json().nullish(),
									IsPrimary: z.json().nullish(),
									IsBad: z.json().nullish(),
								}),
							)
							.nullish(),
						PrimaryEmail: z
							.looseObject({
								Id: identifier.nullish(),
								AccountId: identifier.nullish(),
								Type: z.string().nullish(),
								Value: z.string().nullish(),
								IsPrimary: z.boolean().nullish(),
								IsBad: z.boolean().nullish(),
							})
							.nullish(),
						SecondaryEmails: z
							.array(
								z.looseObject({
									Id: z.json().nullish(),
									AccountId: z.json().nullish(),
									Type: z.json().nullish(),
									Value: z.json().nullish(),
									IsPrimary: z.json().nullish(),
									IsBad: z.json().nullish(),
								}),
							)
							.nullish(),
						PrimaryPhone: z
							.looseObject({
								Id: identifier.nullish(),
								AccountId: identifier.nullish(),
								Type: z.string().nullish(),
								Extension: z.string().nullish(),
								Number: z.string().nullish(),
								IsPrimary: z.boolean().nullish(),
								AuditTrail: z
									.looseObject({
										CreatedDate: z.json().nullish(),
										CreatedName: z.json().nullish(),
										LastModifiedDate: z.json().nullish(),
										LastModifiedName: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						SecondaryPhones: z
							.array(
								z.looseObject({
									Id: z.json().nullish(),
									AccountId: z.json().nullish(),
									Type: z.json().nullish(),
									Extension: z.json().nullish(),
									Number: z.json().nullish(),
									IsPrimary: z.json().nullish(),
									AuditTrail: z.json().nullish(),
								}),
							)
							.nullish(),
						FullCustomProfileImage: z
							.array(
								z.looseObject({
									Guid: z.json().nullish(),
									Name: z.json().nullish(),
									Extension: z.json().nullish(),
								}),
							)
							.nullish(),
						CroppedCustomProfileImage: z
							.array(
								z.looseObject({
									Guid: z.json().nullish(),
									Name: z.json().nullish(),
									Extension: z.json().nullish(),
								}),
							)
							.nullish(),
						CustomValues: z
							.array(
								z.looseObject({
									FieldId: z.json().nullish(),
									Value: z.json().nullish(),
									ValueId: z.json().nullish(),
									ValueIds: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'households.updateCommunicationSettings': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			CommunicationRestrictions: z.looseObject({
				UpdateReason: z.string(),
				CommunicationRestrictions: z.array(z.string()),
			}),
		}),
	}),
	'addresses.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		constituent: z.array(z.number()).optional(),
		id: z.array(identifier).optional(),
	}),
	'addresses.create': z.strictObject({
		body: z.strictObject({
			Id: identifier.nullish(),
			AccountId: identifier,
			Type: z.string(),
			Street: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			PostalCode: z.string().nullish(),
			Country: z.string(),
			IsPrimary: z.boolean().nullish(),
			IsBad: z.boolean().nullish(),
		}),
	}),
	'addresses.get': z.strictObject({ id: segment }),
	'addresses.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			AccountId: identifier.nullish(),
			Type: z.string().nullish(),
			Street: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			PostalCode: z.string().nullish(),
			Country: z.string().nullish(),
			IsPrimary: z.boolean().nullish(),
			IsBad: z.boolean().nullish(),
		}),
	}),
	'addresses.remove': z.strictObject({ id: segment }),
	'emailAddresses.create': z.strictObject({
		body: z.strictObject({
			Id: identifier.nullish(),
			AccountId: identifier,
			Type: z.string(),
			Value: z.string(),
			IsPrimary: z.boolean().nullish(),
			IsBad: z.boolean().nullish(),
		}),
	}),
	'emailAddresses.get': z.strictObject({ id: segment }),
	'emailAddresses.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			AccountId: identifier.nullish(),
			Type: z.string().nullish(),
			Value: z.string().nullish(),
			IsPrimary: z.boolean().nullish(),
			IsBad: z.boolean().nullish(),
		}),
	}),
	'emailAddresses.remove': z.strictObject({ id: segment }),
	'emailAddresses.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		constituent: z.array(z.number()).optional(),
		id: z.array(identifier).optional(),
	}),
	'phones.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		constituent: z.array(z.number()).optional(),
		id: z.array(identifier).optional(),
	}),
	'phones.create': z.strictObject({
		body: z.strictObject({
			Id: identifier.nullish(),
			AccountId: identifier,
			Type: z.string(),
			Extension: z.string().nullish(),
			Number: z.string(),
			IsPrimary: z.boolean().nullish(),
		}),
	}),
	'phones.get': z.strictObject({ id: segment }),
	'phones.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			AccountId: identifier.nullish(),
			Type: z.string().nullish(),
			Extension: z.string().nullish(),
			Number: z.string().nullish(),
			IsPrimary: z.boolean().nullish(),
			AuditTrail: z
				.looseObject({
					CreatedDate: z.string().nullish(),
					CreatedName: z.string().nullish(),
					LastModifiedDate: z.string().nullish(),
					LastModifiedName: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'phones.remove': z.strictObject({ id: segment }),
	'interactions.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		channel: z.array(z.string()).optional(),
		purpose: z.array(z.string()).optional(),
		constituent: z.array(z.number()).optional(),
		id: z.array(identifier).optional(),
		orderBy: z.string().optional(),
		orderDirection: z.string().optional(),
	}),
	'interactions.create': z.strictObject({
		body: z.strictObject({
			AccountId: identifier,
			Date: z.string(),
			Note: z.string().nullish(),
			Channel: z.string(),
			Purpose: z.string(),
			Subject: z.string(),
			IsInbound: z.boolean().nullish(),
			CustomValues: z
				.array(
					z.looseObject({
						FieldId: identifier.nullish(),
						Value: z.string().nullish(),
						ValueId: identifier.nullish(),
						ValueIds: z.array(identifier).nullish(),
					}),
				)
				.nullish(),
			Attachments: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
						Url: z.string().nullish(),
						Id: identifier.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'interactions.get': z.strictObject({ id: segment }),
	'interactions.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Date: z.string().nullish(),
			Note: z.string().nullish(),
			Channel: z.string().nullish(),
			Purpose: z.string().nullish(),
			Subject: z.string().nullish(),
			IsInbound: z.boolean().nullish(),
			CustomValues: z
				.array(
					z.looseObject({
						FieldId: identifier.nullish(),
						Value: z.string().nullish(),
						ValueId: identifier.nullish(),
						ValueIds: z.array(identifier).nullish(),
					}),
				)
				.nullish(),
			Attachments: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
						Url: z.string().nullish(),
						Id: identifier.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'interactions.remove': z.strictObject({ id: segment }),
	'pledges.listInstallments': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		id: segment,
	}),
	'pledges.previewInstallments': z.strictObject({
		pledgeAmount: z.number(),
		installmentAmount: z.number(),
		firstInstallmentDate: z.string(),
		frequency: z.string(),
		day1: z.number().optional(),
		day2: z.number().optional(),
	}),
	'pledges.listPayments': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		id: segment,
	}),
	'pledges.listPaymentFailures': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		id: segment,
	}),
	'pledges.writeOff': z.strictObject({ id: segment }),
	'transactions.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		transactionNumber: z.array(z.number()).optional(),
		accountId: z.array(identifier).optional(),
		id: z.array(identifier).optional(),
		type: z.array(z.string()).optional(),
		minAmount: z.number().optional(),
		maxAmount: z.number().optional(),
		orderBy: z.string().optional(),
		orderDirection: z.string().optional(),
		customFieldId: identifier.optional(),
		customFieldValue: z.string().optional(),
	}),
	'transactions.create': z.strictObject({
		body: z.looseObject({
			AccountId: identifier.nullish(),
			Date: z.string().nullish(),
			Amount: z.number().nullish(),
			FeeAmount: z.number().nullish(),
			Method: z.string().nullish(),
			IntegrationUrl: z.string().nullish(),
			Designations: z
				.array(
					z.looseObject({
						Amount: z.number().nullish(),
						Note: z.string().nullish(),
						FundId: identifier.nullish(),
						CampaignId: identifier.nullish(),
						AppealId: identifier.nullish(),
						TributeId: identifier.nullish(),
						AcknowledgementStatus: z.string().nullish(),
						AcknowledgementInteractionIds: z.array(identifier).nullish(),
						Attachments: z
							.array(
								z.looseObject({
									Guid: z.json().nullish(),
									Name: z.json().nullish(),
									Extension: z.json().nullish(),
									Url: z.json().nullish(),
									Id: z.json().nullish(),
								}),
							)
							.nullish(),
						CustomValues: z
							.array(
								z.looseObject({
									FieldId: z.json().nullish(),
									Value: z.json().nullish(),
									ValueId: z.json().nullish(),
									ValueIds: z.json().nullish(),
								}),
							)
							.nullish(),
						Type: z.string().nullish(),
						NonDeductibleAmount: z.number().nullish(),
						QuickbooksAccountId: identifier.nullish(),
						SoftCredits: z
							.array(z.looseObject({ Amount: z.json(), AccountId: z.json() }))
							.nullish(),
						PledgeFrequency: z.string().nullish(),
						PledgeInstallments: z
							.array(
								z.looseObject({
									Date: z.json().nullish(),
									Amount: z.json().nullish(),
								}),
							)
							.nullish(),
						PledgeId: identifier.nullish(),
						RecurringDonationEndDate: z.string().nullish(),
						RecurringDonationFrequency: z.string().nullish(),
						RecurringDonationDay1: z.number().nullish(),
						RecurringDonationDay2: z.number().nullish(),
						RecurringDonationStartDate: z.string().nullish(),
						RecurringDonationId: identifier.nullish(),
						IsExtraPayment: z.boolean().nullish(),
					}),
				)
				.nullish(),
			Attachments: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
						Url: z.string().nullish(),
					}),
				)
				.nullish(),
			CheckNumber: z.string().nullish(),
			CheckDate: z.string().nullish(),
			InKindDescription: z.string().nullish(),
			InKindType: z.string().nullish(),
			InKindMarketValue: z.number().nullish(),
			WalletItemId: identifier.nullish(),
			CreditCardType: z.string().nullish(),
			CreditCardLastFourDigits: z.string().nullish(),
			CreditCardExpMonth: z.number().nullish(),
			CreditCardExpYear: z.number().nullish(),
			EftAccountType: z.string().nullish(),
			EftLastFourDigits: z.string().nullish(),
			EftRoutingNumber: z.string().nullish(),
		}),
	}),
	'transactions.get': z.strictObject({ id: segment }),
	'transactions.update': z.strictObject({
		id: segment,
		body: z.looseObject({
			AccountId: identifier.nullish(),
			Date: z.string().nullish(),
			Amount: z.number().nullish(),
			FeeAmount: z.number().nullish(),
			Method: z.string().nullish(),
			IntegrationUrl: z.string().nullish(),
			Designations: z
				.array(
					z.looseObject({
						Amount: z.number().nullish(),
						Note: z.string().nullish(),
						FundId: identifier.nullish(),
						CampaignId: identifier.nullish(),
						AppealId: identifier.nullish(),
						TributeId: identifier.nullish(),
						AcknowledgementStatus: z.string().nullish(),
						AcknowledgementInteractionIds: z.array(identifier).nullish(),
						Attachments: z
							.array(
								z.looseObject({
									Guid: z.json().nullish(),
									Name: z.json().nullish(),
									Extension: z.json().nullish(),
									Url: z.json().nullish(),
									Id: z.json().nullish(),
								}),
							)
							.nullish(),
						CustomValues: z
							.array(
								z.looseObject({
									FieldId: z.json().nullish(),
									Value: z.json().nullish(),
									ValueId: z.json().nullish(),
									ValueIds: z.json().nullish(),
								}),
							)
							.nullish(),
						Type: z.string().nullish(),
						NonDeductibleAmount: z.number().nullish(),
						QuickbooksAccountId: identifier.nullish(),
						SoftCredits: z
							.array(z.looseObject({ Amount: z.json(), AccountId: z.json() }))
							.nullish(),
						PledgeFrequency: z.string().nullish(),
						PledgeInstallments: z
							.array(
								z.looseObject({
									Date: z.json().nullish(),
									Amount: z.json().nullish(),
								}),
							)
							.nullish(),
						PledgeId: identifier.nullish(),
						RecurringDonationEndDate: z.string().nullish(),
						RecurringDonationFrequency: z.string().nullish(),
						RecurringDonationDay1: z.number().nullish(),
						RecurringDonationDay2: z.number().nullish(),
						RecurringDonationStartDate: z.string().nullish(),
						RecurringDonationId: identifier.nullish(),
						IsExtraPayment: z.boolean().nullish(),
					}),
				)
				.nullish(),
			Attachments: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
						Url: z.string().nullish(),
					}),
				)
				.nullish(),
			CheckNumber: z.string().nullish(),
			CheckDate: z.string().nullish(),
			InKindDescription: z.string().nullish(),
			InKindType: z.string().nullish(),
			InKindMarketValue: z.number().nullish(),
			WalletItemId: identifier.nullish(),
			CreditCardType: z.string().nullish(),
			CreditCardLastFourDigits: z.string().nullish(),
			CreditCardExpMonth: z.number().nullish(),
			CreditCardExpYear: z.number().nullish(),
			EftAccountType: z.string().nullish(),
			EftLastFourDigits: z.string().nullish(),
			EftRoutingNumber: z.string().nullish(),
		}),
	}),
	'transactions.remove': z.strictObject({ id: segment }),
	'transactions.listDesignations': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		designationNumbers: z.array(z.number()).optional(),
		transactionIds: z.array(identifier).optional(),
		id: z.array(identifier).optional(),
		orderBy: z.string().optional(),
		orderDirection: z.string().optional(),
	}),
	'transactions.getDesignation': z.strictObject({ id: segment }),
	'softCredits.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		constituent: z.array(z.number()).optional(),
		id: z.array(identifier).optional(),
		orderBy: z.string().optional(),
		orderDirection: z.string().optional(),
	}),
	'softCredits.create': z.strictObject({
		body: z.strictObject({
			Amount: z.number(),
			AccountId: identifier,
			DesignationId: identifier,
		}),
	}),
	'softCredits.get': z.strictObject({ id: segment }),
	'softCredits.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			Amount: z.number().nullish(),
			AccountId: identifier.nullish(),
		}),
	}),
	'softCredits.remove': z.strictObject({ id: segment }),
	'refunds.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		lastModified: z.string().optional(),
		transactionId: z.array(identifier).optional(),
		id: z.array(identifier).optional(),
		orderBy: z.string().optional(),
		orderDirection: z.string().optional(),
	}),
	'refunds.create': z.strictObject({
		body: z.strictObject({
			TransactionId: identifier,
			Note: z.string().nullish(),
			RunProcessorRefund: z.boolean().nullish(),
		}),
	}),
	'refunds.get': z.strictObject({ id: segment }),
	'refunds.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			Id: identifier.nullish(),
			Date: z.string().nullish(),
			TransactionId: identifier.nullish(),
			Note: z.string().nullish(),
		}),
	}),
	'refunds.remove': z.strictObject({ id: segment }),
	'notes.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		constituent: z.array(z.number()).optional(),
		id: z.array(identifier).optional(),
		orderBy: z.string().optional(),
		orderDirection: z.string().optional(),
	}),
	'notes.create': z.strictObject({
		body: z.strictObject({
			AccountId: identifier,
			Date: z.string(),
			Note: z.string(),
			CustomValues: z
				.array(
					z.looseObject({
						FieldId: identifier.nullish(),
						Value: z.string().nullish(),
						ValueId: identifier.nullish(),
						ValueIds: z.array(identifier).nullish(),
					}),
				)
				.nullish(),
			Attachments: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
						Url: z.string().nullish(),
						Id: identifier.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'notes.get': z.strictObject({ id: segment }),
	'notes.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			AccountId: identifier.nullish(),
			Date: z.string().nullish(),
			Note: z.string().nullish(),
			CustomValues: z
				.array(
					z.looseObject({
						FieldId: identifier.nullish(),
						Value: z.string().nullish(),
						ValueId: identifier.nullish(),
						ValueIds: z.array(identifier).nullish(),
					}),
				)
				.nullish(),
			Attachments: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
						Url: z.string().nullish(),
						Id: identifier.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'notes.remove': z.strictObject({ id: segment }),
	'walletItems.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		requireActiveProcessor: z.boolean().optional(),
		type: z.string().optional(),
		constituent: z.array(z.number()).optional(),
		id: z.array(identifier).optional(),
	}),
	'walletItems.create': z.strictObject({
		body: z.strictObject({
			AccountId: identifier,
			TransactionProcessorAccountId: identifier,
			Type: z.string(),
			Token: z.string(),
			IsSpreedlyToken: z.boolean(),
			EftAccountType: z.string().nullish(),
			EftAccountLastFour: z.string().nullish(),
			EftRoutingNumber: z.string().nullish(),
			CreditCardType: z.string().nullish(),
		}),
	}),
	'walletItems.get': z.strictObject({ id: segment }),
	'walletItems.remove': z.strictObject({ id: segment }),
	'tasks.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
		status: z.array(z.string()).optional(),
		minDueDate: z.string().optional(),
		maxDueDate: z.string().optional(),
		assignee: z.array(z.number()).optional(),
		channel: z.array(z.string()).optional(),
		purpose: z.array(z.string()).optional(),
		constituent: z.array(z.number()).optional(),
		id: z.array(identifier).optional(),
		orderBy: z.string().optional(),
		orderDirection: z.string().optional(),
	}),
	'tasks.create': z.strictObject({
		sendNotifications: z.literal(false).default(false),
		body: z.strictObject({
			DueDate: z.string(),
			Subject: z.string(),
			Note: z.string().nullish(),
			Channel: z.string(),
			Purpose: z.string().nullish(),
			UserId: identifier,
			AccountId: identifier.nullish(),
			Attachments: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
						Url: z.string().nullish(),
						Id: identifier.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'tasks.get': z.strictObject({ id: segment }),
	'tasks.update': z.strictObject({
		sendNotifications: z.boolean().optional(),
		id: segment,
		body: z.strictObject({
			DueDate: z.string().nullish(),
			Subject: z.string().nullish(),
			Note: z.string().nullish(),
			Channel: z.string().nullish(),
			Purpose: z.string().nullish(),
			UserId: identifier.nullish(),
			Attachments: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
						Url: z.string().nullish(),
						Id: identifier.nullish(),
					}),
				)
				.nullish(),
			AccountId: identifier.nullish(),
			CompletedDate: z.string().nullish(),
		}),
	}),
	'tasks.remove': z.strictObject({ id: segment }),
	'tasks.complete': z.strictObject({
		saveAsInteraction: z.boolean().optional(),
		completedDate: z.string().optional(),
		id: segment,
	}),
	'customFields.listCategories': z.strictObject({ type: segment }),
	'customFields.list': z.strictObject({
		isActive: z.boolean().optional(),
		lastModified: z.string().optional(),
		type: segment,
	}),
	'customFields.listValues': z.strictObject({
		isActive: z.boolean().optional(),
		lastModified: z.string().optional(),
		type: segment,
	}),
	'customFields.getValues': z.strictObject({
		isActive: z.boolean().optional(),
		lastModified: z.string().optional(),
		type: segment,
		fieldId: segment,
	}),
	'groups.list': z.strictObject({
		skip: z.number().optional(),
		take: z.number().optional(),
	}),
	'tasks.createAndNotify': z.strictObject({
		sendNotifications: z.literal(true).default(true),
		body: z.strictObject({
			DueDate: z.string(),
			Subject: z.string(),
			Note: z.string().nullish(),
			Channel: z.string(),
			Purpose: z.string().nullish(),
			UserId: identifier,
			AccountId: identifier.nullish(),
			Attachments: z
				.array(
					z.looseObject({
						Guid: z.string().nullish(),
						Name: z.string().nullish(),
						Extension: z.string().nullish(),
						Url: z.string().nullish(),
						Id: identifier.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
};
// Each page exposes its own record shape. Custom values and newly added fields pass through.
const users_listItem = z.looseObject({
	Id: identifier.nullish(),
	Name: z.string().nullish(),
	Email: z.string().nullish(),
	IsActive: z.boolean().nullish(),
	SendTaskEmails: z.boolean().nullish(),
	UserName: z.string().nullish(),
	PendingEmail: z.string().nullish(),
	BccEmail: z.string().nullish(),
	PermissionLevel: z.string().nullish(),
	Phone: z.string().nullish(),
	UserTimeZone: map.nullish(),
});
const funds_listItem = z.looseObject({
	Id: identifier.nullish(),
	GeneralLedgerClass: z.string().nullish(),
	DefaultQuickbooksAccountId: identifier.nullish(),
	QuickbooksAccountIds: z.array(z.json()).nullish(),
	SortIndex: numeric.nullish(),
	Name: z.string().nullish(),
	IsDefault: z.boolean().nullish(),
	IsActive: z.boolean().nullish(),
});
const emailInterests_listItem = z.looseObject({
	Id: identifier.nullish(),
	IsSurveyEmailInterest: z.boolean().nullish(),
	SortIndex: numeric.nullish(),
	Name: z.string().nullish(),
	IsDefault: z.boolean().nullish(),
	IsActive: z.boolean().nullish(),
});
const campaigns_listItem = z.looseObject({
	Id: identifier.nullish(),
	Raised: numeric.nullish(),
	RaisedCalculationMode: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	Goal: numeric.nullish(),
	Name: z.string().nullish(),
	SortIndex: numeric.nullish(),
	IsActive: z.boolean().nullish(),
	AuditTrail: map.nullish(),
});
const appeals_listItem = z.looseObject({
	Id: identifier.nullish(),
	Name: z.string().nullish(),
	SortIndex: numeric.nullish(),
	IsActive: z.boolean().nullish(),
	AuditTrail: map.nullish(),
});
const tributes_listItem = z.looseObject({
	Id: identifier.nullish(),
	SortIndex: numeric.nullish(),
	Note: z.string().nullish(),
	TributeType: z.string().nullish(),
	NotificantAccountIds: z.array(z.json()).nullish(),
	Name: z.string().nullish(),
	IsDefault: z.boolean().nullish(),
	IsActive: z.boolean().nullish(),
});
const processors_listItem = z.looseObject({
	Id: identifier.nullish(),
	Type: z.string().nullish(),
	SortIndex: numeric.nullish(),
	Name: z.string().nullish(),
	IsDefault: z.boolean().nullish(),
	IsActive: z.boolean().nullish(),
	PublicKey: z.string().nullish(),
	IsStripeConnect: z.boolean().nullish(),
	BloomerangPaymentsProcessorId: identifier.nullish(),
	Status: z.string().nullish(),
	IsBloomerangPaymentsOnboarding: z.boolean().nullish(),
});
const relationshipRoles_listItem = z.looseObject({
	Id: identifier.nullish(),
	AuditTrail: map.nullish(),
	SortIndex: numeric.nullish(),
	Name: z.string().nullish(),
	IsDefault: z.boolean().nullish(),
	IsActive: z.boolean().nullish(),
});
const constituents_listItem = z.looseObject({
	Id: identifier.nullish(),
	AccountNumber: numeric.nullish(),
	IsInHousehold: z.boolean().nullish(),
	IsHeadOfHousehold: z.boolean().nullish(),
	IsFavorite: z.boolean().nullish(),
	FullCustomProfileImageId: identifier.nullish(),
	FullCustomProfileImageUrl: z.string().nullish(),
	CroppedCustomProfileImageId: identifier.nullish(),
	CroppedCustomProfileImageUrl: z.string().nullish(),
	Type: z.string().nullish(),
	Status: z.string().nullish(),
	FirstName: z.string().nullish(),
	LastName: z.string().nullish(),
	MiddleName: z.string().nullish(),
	Prefix: z.string().nullish(),
	Suffix: z.string().nullish(),
	FullName: z.string().nullish(),
	InformalName: z.string().nullish(),
	FormalName: z.string().nullish(),
	EnvelopeName: z.string().nullish(),
	RecognitionName: z.string().nullish(),
	JobTitle: z.string().nullish(),
	Employer: z.string().nullish(),
	Website: z.string().nullish(),
	FacebookId: identifier.nullish(),
	TwitterId: identifier.nullish(),
	LinkedInId: identifier.nullish(),
	Gender: z.string().nullish(),
	Birthdate: z.string().nullish(),
	ProfilePictureType: z.string().nullish(),
	HouseholdId: identifier.nullish(),
	PreferredCommunicationChannel: z.string().nullish(),
	CommunicationRestrictions: z.array(z.json()).nullish(),
	CommunicationRestrictionsUpdateReason: z.string().nullish(),
	EmailInterestType: z.string().nullish(),
	CustomEmailInterests: z.array(z.json()).nullish(),
	EmailInterestsUpdateReason: z.string().nullish(),
	PrimaryAddress: map.nullish(),
	PrimaryEmail: map.nullish(),
	PrimaryPhone: map.nullish(),
	EngagementScore: z.string().nullish(),
	EngagementScoreLabel: z.string().nullish(),
	DonorSearchInfo: map.nullish(),
	AddressIds: z.array(z.json()).nullish(),
	EmailIds: z.array(z.json()).nullish(),
	PhoneIds: z.array(z.json()).nullish(),
	CustomValues: z.array(z.json()).nullish(),
	AuditTrail: map.nullish(),
	Membership: z.array(z.json()).nullish(),
});
const constituents_findDuplicatesItem = z.looseObject({
	Id: identifier.nullish(),
	AccountNumber: numeric.nullish(),
	IsInHousehold: z.boolean().nullish(),
	IsHeadOfHousehold: z.boolean().nullish(),
	IsFavorite: z.boolean().nullish(),
	FullCustomProfileImageId: identifier.nullish(),
	FullCustomProfileImageUrl: z.string().nullish(),
	CroppedCustomProfileImageId: identifier.nullish(),
	CroppedCustomProfileImageUrl: z.string().nullish(),
	Type: z.string().nullish(),
	Status: z.string().nullish(),
	FirstName: z.string().nullish(),
	LastName: z.string().nullish(),
	MiddleName: z.string().nullish(),
	Prefix: z.string().nullish(),
	Suffix: z.string().nullish(),
	FullName: z.string().nullish(),
	InformalName: z.string().nullish(),
	FormalName: z.string().nullish(),
	EnvelopeName: z.string().nullish(),
	RecognitionName: z.string().nullish(),
	JobTitle: z.string().nullish(),
	Employer: z.string().nullish(),
	Website: z.string().nullish(),
	FacebookId: identifier.nullish(),
	TwitterId: identifier.nullish(),
	LinkedInId: identifier.nullish(),
	Gender: z.string().nullish(),
	Birthdate: z.string().nullish(),
	ProfilePictureType: z.string().nullish(),
	HouseholdId: identifier.nullish(),
	PreferredCommunicationChannel: z.string().nullish(),
	CommunicationRestrictions: z.array(z.json()).nullish(),
	CommunicationRestrictionsUpdateReason: z.string().nullish(),
	EmailInterestType: z.string().nullish(),
	CustomEmailInterests: z.array(z.json()).nullish(),
	EmailInterestsUpdateReason: z.string().nullish(),
	PrimaryAddress: map.nullish(),
	PrimaryEmail: map.nullish(),
	PrimaryPhone: map.nullish(),
	EngagementScore: z.string().nullish(),
	EngagementScoreLabel: z.string().nullish(),
	DonorSearchInfo: map.nullish(),
	AddressIds: z.array(z.json()).nullish(),
	EmailIds: z.array(z.json()).nullish(),
	PhoneIds: z.array(z.json()).nullish(),
	CustomValues: z.array(z.json()).nullish(),
	AuditTrail: map.nullish(),
});
const constituents_searchItem = z.looseObject({
	Id: identifier.nullish(),
	AccountNumber: numeric.nullish(),
	IsInHousehold: z.boolean().nullish(),
	IsHeadOfHousehold: z.boolean().nullish(),
	IsFavorite: z.boolean().nullish(),
	FullCustomProfileImageId: identifier.nullish(),
	FullCustomProfileImageUrl: z.string().nullish(),
	CroppedCustomProfileImageId: identifier.nullish(),
	CroppedCustomProfileImageUrl: z.string().nullish(),
	Type: z.string().nullish(),
	Status: z.string().nullish(),
	FirstName: z.string().nullish(),
	LastName: z.string().nullish(),
	MiddleName: z.string().nullish(),
	Prefix: z.string().nullish(),
	Suffix: z.string().nullish(),
	FullName: z.string().nullish(),
	InformalName: z.string().nullish(),
	FormalName: z.string().nullish(),
	EnvelopeName: z.string().nullish(),
	RecognitionName: z.string().nullish(),
	JobTitle: z.string().nullish(),
	Employer: z.string().nullish(),
	Website: z.string().nullish(),
	FacebookId: identifier.nullish(),
	TwitterId: identifier.nullish(),
	LinkedInId: identifier.nullish(),
	Gender: z.string().nullish(),
	Birthdate: z.string().nullish(),
	ProfilePictureType: z.string().nullish(),
	HouseholdId: identifier.nullish(),
	PreferredCommunicationChannel: z.string().nullish(),
	CommunicationRestrictions: z.array(z.json()).nullish(),
	CommunicationRestrictionsUpdateReason: z.string().nullish(),
	EmailInterestType: z.string().nullish(),
	CustomEmailInterests: z.array(z.json()).nullish(),
	EmailInterestsUpdateReason: z.string().nullish(),
	PrimaryAddress: map.nullish(),
	PrimaryEmail: map.nullish(),
	PrimaryPhone: map.nullish(),
	EngagementScore: z.string().nullish(),
	EngagementScoreLabel: z.string().nullish(),
	DonorSearchInfo: map.nullish(),
	AddressIds: z.array(z.json()).nullish(),
	EmailIds: z.array(z.json()).nullish(),
	PhoneIds: z.array(z.json()).nullish(),
	CustomValues: z.array(z.json()).nullish(),
	AuditTrail: map.nullish(),
	SortName: z.string().nullish(),
	HeadId: identifier.nullish(),
	MemberIds: z.array(z.json()).nullish(),
});
const constituents_listRelationshipsItem = z.looseObject({
	Id: identifier.nullish(),
	AccountId1: numeric.nullish(),
	AccountId2: numeric.nullish(),
	Note: z.string().nullish(),
	RelationshipRole1: map.nullish(),
	RelationshipRole2: map.nullish(),
});
const constituents_listTimelineItem = z.looseObject({
	Id: identifier.nullish(),
	AccountId: identifier.nullish(),
	Type: z.string().nullish(),
	CreatedDate: z.string().nullish(),
	Date: z.string().nullish(),
});
const households_listItem = z.looseObject({
	FullName: z.string().nullish(),
	SortName: z.string().nullish(),
	InformalName: z.string().nullish(),
	FormalName: z.string().nullish(),
	EnvelopeName: z.string().nullish(),
	RecognitionName: z.string().nullish(),
	Id: identifier.nullish(),
	AccountNumber: numeric.nullish(),
	Type: z.string().nullish(),
	Status: z.string().nullish(),
	HeadId: identifier.nullish(),
	MemberIds: z.array(z.json()).nullish(),
	CommunicationRestrictions: z.array(z.json()).nullish(),
	AuditTrail: map.nullish(),
	IsFavorite: z.boolean().nullish(),
	EngagementScore: z.string().nullish(),
});
const addresses_listItem = z.looseObject({
	Id: identifier.nullish(),
	AccountId: identifier.nullish(),
	Type: z.string().nullish(),
	Street: z.string().nullish(),
	City: z.string().nullish(),
	State: z.string().nullish(),
	PostalCode: z.string().nullish(),
	Country: z.string().nullish(),
	IsPrimary: z.boolean().nullish(),
	IsBad: z.boolean().nullish(),
	AuditTrail: map.nullish(),
	StateAbbreviation: z.string().nullish(),
	CountryCode: z.string().nullish(),
});
const emailAddresses_listItem = z.looseObject({
	Id: identifier.nullish(),
	AccountId: identifier.nullish(),
	Type: z.string().nullish(),
	Value: z.string().nullish(),
	IsPrimary: z.boolean().nullish(),
	IsBad: z.boolean().nullish(),
	AuditTrail: map.nullish(),
});
const phones_listItem = z.looseObject({
	Id: identifier.nullish(),
	AccountId: identifier.nullish(),
	Type: z.string().nullish(),
	Extension: z.string().nullish(),
	Number: z.string().nullish(),
	IsPrimary: z.boolean().nullish(),
	AuditTrail: map.nullish(),
});
const interactions_listItem = z.looseObject({
	Id: identifier.nullish(),
	Date: z.string().nullish(),
	Note: z.string().nullish(),
	Channel: z.string().nullish(),
	Purpose: z.string().nullish(),
	Subject: z.string().nullish(),
	IsInbound: z.boolean().nullish(),
	AccountId: identifier.nullish(),
	TweetId: identifier.nullish(),
	IsBcc: z.boolean().nullish(),
	EmailAddress: z.string().nullish(),
	AttachmentIds: z.array(z.json()).nullish(),
	LetterAttachmentIds: z.array(z.json()).nullish(),
	SurveyLapsedResponses: z.array(z.json()).nullish(),
	IsEngagementSurveyResponse: z.boolean().nullish(),
	SurveyEmailInteractionId: identifier.nullish(),
	IsEngagementSurveyEmail: z.boolean().nullish(),
	SurveyResponseInteractionId: identifier.nullish(),
	CustomValues: z.array(z.json()).nullish(),
	AuditTrail: map.nullish(),
});
const pledges_listInstallmentsItem = z.looseObject({
	Id: identifier.nullish(),
	PledgeId: identifier.nullish(),
	Date: z.string().nullish(),
	Amount: numeric.nullish(),
});
const transactions_listItem = z.looseObject({
	Id: identifier.nullish(),
	TransactionNumber: numeric.nullish(),
	AccountId: identifier.nullish(),
	Date: z.string().nullish(),
	Amount: numeric.nullish(),
	NonDeductibleAmount: numeric.nullish(),
	FeeAmount: numeric.nullish(),
	Method: z.string().nullish(),
	CheckNumber: z.string().nullish(),
	CheckDate: z.string().nullish(),
	CreditCardType: z.string().nullish(),
	CreditCardLastFourDigits: z.string().nullish(),
	CreditCardExpMonth: numeric.nullish(),
	CreditCardExpYear: numeric.nullish(),
	EftAccountType: z.string().nullish(),
	EftLastFourDigits: z.string().nullish(),
	EftRoutingNumber: z.string().nullish(),
	InKindDescription: z.string().nullish(),
	InKindType: z.string().nullish(),
	InKindMarketValue: numeric.nullish(),
	IntegrationUrl: z.string().nullish(),
	Designations: z.array(z.json()).nullish(),
	AttachmentIds: z.array(z.json()).nullish(),
	IsRefunded: z.string().nullish(),
	RefundIds: z.array(z.json()).nullish(),
	AuditTrail: map.nullish(),
});
const transactions_listDesignationsItem = z.looseObject({
	Id: identifier.nullish(),
	DesignationNumber: numeric.nullish(),
	TransactionId: identifier.nullish(),
	Amount: numeric.nullish(),
	NonDeductibleAmount: numeric.nullish(),
	Note: z.string().nullish(),
	AcknowledgementStatus: z.string().nullish(),
	AcknowledgementInteractionIds: z.array(z.json()).nullish(),
	Fund: map.nullish(),
	QuickbooksAccount: map.nullish(),
	Campaign: map.nullish(),
	Appeal: map.nullish(),
	Tribute: map.nullish(),
	TributeType: z.string().nullish(),
	SoftCreditIds: z.array(z.json()).nullish(),
	Raised: numeric.nullish(),
	Revenue: numeric.nullish(),
	IsPledgePaymentViaSoftCredit: z.boolean().nullish(),
	RaisedCalculationMode: z.string().nullish(),
	AttachmentIds: z.array(z.json()).nullish(),
	CustomValues: z.array(z.json()).nullish(),
	QuickBooksOnlineStatus: z.string().nullish(),
	AuditTrail: map.nullish(),
	Fundraiser: map.nullish(),
	Type: z.string().nullish(),
	PledgePaymentIds: z.array(z.json()).nullish(),
	PledgeInstallments: z.array(z.json()).nullish(),
	PledgeBalance: numeric.nullish(),
	LastPaymentStatus: z.string().nullish(),
	PledgeStatus: z.string().nullish(),
	PledgeWriteOffs: z.array(z.json()).nullish(),
	PledgeAmountInArrears: numeric.nullish(),
	PledgeNextInstallmentDate: z.string().nullish(),
	PledgeFrequencyIsEditable: z.boolean().nullish(),
	PledgeId: identifier.nullish(),
	RecurringDonationEndDate: z.string().nullish(),
	RecurringDonationFrequency: z.string().nullish(),
	RecurringDonationDay1: numeric.nullish(),
	RecurringDonationDay2: numeric.nullish(),
	RecurringDonationStartDate: z.string().nullish(),
	RecurringDonationPaymentIds: z.array(z.json()).nullish(),
	RecurringDonationNextInstallmentDate: z.string().nullish(),
	RecurringDonationLastPaymentStatus: z.string().nullish(),
	RecurringDonationStatus: z.string().nullish(),
	RecurringDonationId: identifier.nullish(),
});
const softCredits_listItem = z.looseObject({
	Id: identifier.nullish(),
	DesignationId: identifier.nullish(),
	TransactionId: identifier.nullish(),
	PledgeId: identifier.nullish(),
	IsAppliedToPledge: z.boolean().nullish(),
	Amount: numeric.nullish(),
	AccountId: identifier.nullish(),
	AuditTrail: map.nullish(),
});
const refunds_listItem = z.looseObject({
	Id: identifier.nullish(),
	TransactionId: identifier.nullish(),
	Note: z.string().nullish(),
	Date: z.string().nullish(),
	Amount: numeric.nullish(),
	AuditTrail: map.nullish(),
});
const notes_listItem = z.looseObject({
	Id: identifier.nullish(),
	AttachmentIds: z.array(z.json()).nullish(),
	AccountId: identifier.nullish(),
	Date: z.string().nullish(),
	Note: z.string().nullish(),
	CustomValues: z.array(z.json()).nullish(),
	AuditTrail: map.nullish(),
});
const walletItems_listItem = z.looseObject({
	Id: identifier.nullish(),
	AccountId: identifier.nullish(),
	TransactionProcessorAccountId: identifier.nullish(),
	Type: z.string().nullish(),
	CreditCardType: z.string().nullish(),
	CreditCardLastFour: z.string().nullish(),
	CreditCardExpiration: z.string().nullish(),
	EftAccountType: z.string().nullish(),
	EftAccountLastFour: z.string().nullish(),
	EftRoutingNumber: z.string().nullish(),
});
const tasks_listItem = z.looseObject({
	Id: identifier.nullish(),
	AccountId: identifier.nullish(),
	Status: z.string().nullish(),
	CompletedDate: z.string().nullish(),
	DueDate: z.string().nullish(),
	Subject: z.string().nullish(),
	Note: z.string().nullish(),
	Channel: z.string().nullish(),
	Purpose: z.string().nullish(),
	UserId: identifier.nullish(),
	InteractionId: identifier.nullish(),
	AttachmentIds: z.array(z.json()).nullish(),
	AuditTrail: map.nullish(),
});
const groups_listItem = z.looseObject({
	Id: identifier.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
});
export const bloomerangEndpointOutputSchemas = {
	'users.getDatabase': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Flavor: scalar.nullish(),
		BaseLicenseProvider: scalar.nullish(),
		AccountingIntegration: scalar.nullish(),
		CurrentFiscalYearStartDate: scalar.nullish(),
	}),
	'users.current': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Email: scalar.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		SendTaskEmails: z.union([z.boolean(), numeric]).nullish(),
		UserName: scalar.nullish(),
		PendingEmail: scalar.nullish(),
		BccEmail: scalar.nullish(),
		PermissionLevel: scalar.nullish(),
		Phone: scalar.nullish(),
		UserTimeZone: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				UtcOffset: z.json().nullish(),
			})
			.nullish(),
	}),
	'users.list': z.looseObject({
		Results: z.array(users_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'users.search': z.looseObject({
		Results: z.array(users_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'funds.list': z.looseObject({
		Results: z.array(funds_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'funds.create': z.looseObject({
		Id: identifier.nullish(),
		GeneralLedgerClass: scalar.nullish(),
		DefaultQuickbooksAccountId: identifier.nullish(),
		QuickbooksAccountIds: z.array(z.json()).nullish(),
		SortIndex: numeric.nullish(),
		Name: scalar.nullish(),
		IsDefault: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'funds.get': z.looseObject({
		Id: identifier.nullish(),
		GeneralLedgerClass: scalar.nullish(),
		DefaultQuickbooksAccountId: identifier.nullish(),
		QuickbooksAccountIds: z.array(z.json()).nullish(),
		SortIndex: numeric.nullish(),
		Name: scalar.nullish(),
		IsDefault: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'funds.update': z.looseObject({
		Id: identifier.nullish(),
		GeneralLedgerClass: scalar.nullish(),
		DefaultQuickbooksAccountId: identifier.nullish(),
		QuickbooksAccountIds: z.array(z.json()).nullish(),
		SortIndex: numeric.nullish(),
		Name: scalar.nullish(),
		IsDefault: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'emailInterests.list': z.looseObject({
		Results: z.array(emailInterests_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'emailInterests.get': z.looseObject({
		Id: identifier.nullish(),
		IsSurveyEmailInterest: z.union([z.boolean(), numeric]).nullish(),
		SortIndex: numeric.nullish(),
		Name: scalar.nullish(),
		IsDefault: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'campaigns.list': z.looseObject({
		Results: z.array(campaigns_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'campaigns.create': z.looseObject({
		Id: identifier.nullish(),
		Raised: numeric.nullish(),
		RaisedCalculationMode: scalar.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		Goal: numeric.nullish(),
		Name: scalar.nullish(),
		SortIndex: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'campaigns.get': z.looseObject({
		Id: identifier.nullish(),
		Raised: numeric.nullish(),
		RaisedCalculationMode: scalar.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		Goal: numeric.nullish(),
		Name: scalar.nullish(),
		SortIndex: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'campaigns.update': z.looseObject({
		Id: identifier.nullish(),
		Raised: numeric.nullish(),
		RaisedCalculationMode: scalar.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		Goal: numeric.nullish(),
		Name: scalar.nullish(),
		SortIndex: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'campaigns.refreshSummaries': z.looseObject({
		Results: z.array(campaigns_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'appeals.list': z.looseObject({
		Results: z.array(appeals_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'appeals.create': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		SortIndex: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'appeals.get': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		SortIndex: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'appeals.update': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		SortIndex: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'tributes.list': z.looseObject({
		Results: z.array(tributes_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'tributes.create': z.looseObject({
		Id: identifier.nullish(),
		SortIndex: numeric.nullish(),
		Note: scalar.nullish(),
		TributeType: scalar.nullish(),
		NotificantAccountIds: z.array(z.json()).nullish(),
		Name: scalar.nullish(),
		IsDefault: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'tributes.get': z.looseObject({
		Id: identifier.nullish(),
		SortIndex: numeric.nullish(),
		Note: scalar.nullish(),
		TributeType: scalar.nullish(),
		NotificantAccountIds: z.array(z.json()).nullish(),
		Name: scalar.nullish(),
		IsDefault: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'tributes.update': z.looseObject({
		Id: identifier.nullish(),
		SortIndex: numeric.nullish(),
		Note: scalar.nullish(),
		TributeType: scalar.nullish(),
		NotificantAccountIds: z.array(z.json()).nullish(),
		Name: scalar.nullish(),
		IsDefault: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'tributes.search': z.looseObject({
		Results: z.array(tributes_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'processors.list': z.looseObject({
		Results: z.array(processors_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'processors.get': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		SortIndex: numeric.nullish(),
		Name: scalar.nullish(),
		IsDefault: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		PublicKey: scalar.nullish(),
		IsStripeConnect: z.union([z.boolean(), numeric]).nullish(),
		BloomerangPaymentsProcessorId: identifier.nullish(),
		Status: scalar.nullish(),
		IsBloomerangPaymentsOnboarding: z.union([z.boolean(), numeric]).nullish(),
	}),
	'relationships.create': z.looseObject({
		Id: identifier.nullish(),
		AccountId1: numeric.nullish(),
		AccountId2: numeric.nullish(),
		Note: scalar.nullish(),
		RelationshipRole1: z
			.looseObject({
				Id: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				SortIndex: z.json().nullish(),
				Name: z.json().nullish(),
				IsDefault: z.json().nullish(),
				IsActive: z.json().nullish(),
			})
			.nullish(),
		RelationshipRole2: z
			.looseObject({
				Id: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				SortIndex: z.json().nullish(),
				Name: z.json().nullish(),
				IsDefault: z.json().nullish(),
				IsActive: z.json().nullish(),
			})
			.nullish(),
	}),
	'relationships.get': z.looseObject({
		Id: identifier.nullish(),
		AccountId1: numeric.nullish(),
		AccountId2: numeric.nullish(),
		Note: scalar.nullish(),
		RelationshipRole1: z
			.looseObject({
				Id: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				SortIndex: z.json().nullish(),
				Name: z.json().nullish(),
				IsDefault: z.json().nullish(),
				IsActive: z.json().nullish(),
			})
			.nullish(),
		RelationshipRole2: z
			.looseObject({
				Id: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				SortIndex: z.json().nullish(),
				Name: z.json().nullish(),
				IsDefault: z.json().nullish(),
				IsActive: z.json().nullish(),
			})
			.nullish(),
	}),
	'relationships.update': z.looseObject({
		Id: identifier.nullish(),
		AccountId1: numeric.nullish(),
		AccountId2: numeric.nullish(),
		Note: scalar.nullish(),
		RelationshipRole1: z
			.looseObject({
				Id: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				SortIndex: z.json().nullish(),
				Name: z.json().nullish(),
				IsDefault: z.json().nullish(),
				IsActive: z.json().nullish(),
			})
			.nullish(),
		RelationshipRole2: z
			.looseObject({
				Id: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				SortIndex: z.json().nullish(),
				Name: z.json().nullish(),
				IsDefault: z.json().nullish(),
				IsActive: z.json().nullish(),
			})
			.nullish(),
	}),
	'relationships.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'relationshipRoles.list': z.looseObject({
		Results: z.array(relationshipRoles_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'relationshipRoles.get': z.looseObject({
		Id: identifier.nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		SortIndex: numeric.nullish(),
		Name: scalar.nullish(),
		IsDefault: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'constituents.list': z.looseObject({
		Results: z.array(constituents_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'constituents.create': z.looseObject({
		Id: identifier.nullish(),
		AccountNumber: numeric.nullish(),
		IsInHousehold: z.union([z.boolean(), numeric]).nullish(),
		IsHeadOfHousehold: z.union([z.boolean(), numeric]).nullish(),
		IsFavorite: z.union([z.boolean(), numeric]).nullish(),
		FullCustomProfileImageId: identifier.nullish(),
		FullCustomProfileImageUrl: scalar.nullish(),
		CroppedCustomProfileImageId: identifier.nullish(),
		CroppedCustomProfileImageUrl: scalar.nullish(),
		Type: scalar.nullish(),
		Status: scalar.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		MiddleName: scalar.nullish(),
		Prefix: scalar.nullish(),
		Suffix: scalar.nullish(),
		FullName: scalar.nullish(),
		InformalName: scalar.nullish(),
		FormalName: scalar.nullish(),
		EnvelopeName: scalar.nullish(),
		RecognitionName: scalar.nullish(),
		JobTitle: scalar.nullish(),
		Employer: scalar.nullish(),
		Website: scalar.nullish(),
		FacebookId: identifier.nullish(),
		TwitterId: identifier.nullish(),
		LinkedInId: identifier.nullish(),
		Gender: scalar.nullish(),
		Birthdate: scalar.nullish(),
		ProfilePictureType: scalar.nullish(),
		HouseholdId: identifier.nullish(),
		PreferredCommunicationChannel: scalar.nullish(),
		CommunicationRestrictions: z.array(z.json()).nullish(),
		CommunicationRestrictionsUpdateReason: scalar.nullish(),
		EmailInterestType: scalar.nullish(),
		CustomEmailInterests: z.array(z.json()).nullish(),
		EmailInterestsUpdateReason: scalar.nullish(),
		PrimaryAddress: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Street: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				IsBad: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				StateAbbreviation: z.json().nullish(),
				CountryCode: z.json().nullish(),
			})
			.nullish(),
		PrimaryEmail: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Value: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				IsBad: z.json().nullish(),
				AuditTrail: z.json().nullish(),
			})
			.nullish(),
		PrimaryPhone: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Extension: z.json().nullish(),
				Number: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				AuditTrail: z.json().nullish(),
			})
			.nullish(),
		EngagementScore: scalar.nullish(),
		EngagementScoreLabel: scalar.nullish(),
		DonorSearchInfo: z
			.looseObject({
				Id: z.json().nullish(),
				GenerosityScore: z.json().nullish(),
				GenerosityScoreLabel: z.json().nullish(),
				AnnualFundLikelihood: z.json().nullish(),
				MajorGiftLikelihood: z.json().nullish(),
				Quality: z.json().nullish(),
				LargestGiftMin: z.json().nullish(),
				LargestGiftMax: z.json().nullish(),
				WealthAskMin: z.json().nullish(),
				WealthAskMax: z.json().nullish(),
				BusinessExecutive: z.json().nullish(),
				NamesScreened: z.json().nullish(),
				DateTimeScreenedUtc: z.json().nullish(),
				DemocraticContributionCount: z.json().nullish(),
				RepublicanContributionCount: z.json().nullish(),
				IndependentContributionCount: z.json().nullish(),
				BusinessRevenues: z.json().nullish(),
				LargestGiftOrg: z.json().nullish(),
				TotalGiftAmount: z.json().nullish(),
				RealEstateCount: z.json().nullish(),
				Foundations: z.json().nullish(),
			})
			.nullish(),
		AddressIds: z.array(z.json()).nullish(),
		EmailIds: z.array(z.json()).nullish(),
		PhoneIds: z.array(z.json()).nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'constituents.findDuplicates': z.looseObject({
		Results: z.array(constituents_findDuplicatesItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'constituents.checkDuplicates': z.looseObject({
		Results: z.array(constituents_findDuplicatesItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'constituents.merge': z.looseObject({
		Id: identifier.nullish(),
		AccountNumber: numeric.nullish(),
		IsInHousehold: z.union([z.boolean(), numeric]).nullish(),
		IsHeadOfHousehold: z.union([z.boolean(), numeric]).nullish(),
		IsFavorite: z.union([z.boolean(), numeric]).nullish(),
		FullCustomProfileImageId: identifier.nullish(),
		FullCustomProfileImageUrl: scalar.nullish(),
		CroppedCustomProfileImageId: identifier.nullish(),
		CroppedCustomProfileImageUrl: scalar.nullish(),
		Type: scalar.nullish(),
		Status: scalar.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		MiddleName: scalar.nullish(),
		Prefix: scalar.nullish(),
		Suffix: scalar.nullish(),
		FullName: scalar.nullish(),
		InformalName: scalar.nullish(),
		FormalName: scalar.nullish(),
		EnvelopeName: scalar.nullish(),
		RecognitionName: scalar.nullish(),
		JobTitle: scalar.nullish(),
		Employer: scalar.nullish(),
		Website: scalar.nullish(),
		FacebookId: identifier.nullish(),
		TwitterId: identifier.nullish(),
		LinkedInId: identifier.nullish(),
		Gender: scalar.nullish(),
		Birthdate: scalar.nullish(),
		ProfilePictureType: scalar.nullish(),
		HouseholdId: identifier.nullish(),
		PreferredCommunicationChannel: scalar.nullish(),
		CommunicationRestrictions: z.array(z.json()).nullish(),
		CommunicationRestrictionsUpdateReason: scalar.nullish(),
		EmailInterestType: scalar.nullish(),
		CustomEmailInterests: z.array(z.json()).nullish(),
		EmailInterestsUpdateReason: scalar.nullish(),
		PrimaryAddress: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Street: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				IsBad: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				StateAbbreviation: z.json().nullish(),
				CountryCode: z.json().nullish(),
			})
			.nullish(),
		PrimaryEmail: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Value: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				IsBad: z.json().nullish(),
				AuditTrail: z.json().nullish(),
			})
			.nullish(),
		PrimaryPhone: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Extension: z.json().nullish(),
				Number: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				AuditTrail: z.json().nullish(),
			})
			.nullish(),
		EngagementScore: scalar.nullish(),
		EngagementScoreLabel: scalar.nullish(),
		DonorSearchInfo: z
			.looseObject({
				Id: z.json().nullish(),
				GenerosityScore: z.json().nullish(),
				GenerosityScoreLabel: z.json().nullish(),
				AnnualFundLikelihood: z.json().nullish(),
				MajorGiftLikelihood: z.json().nullish(),
				Quality: z.json().nullish(),
				LargestGiftMin: z.json().nullish(),
				LargestGiftMax: z.json().nullish(),
				WealthAskMin: z.json().nullish(),
				WealthAskMax: z.json().nullish(),
				BusinessExecutive: z.json().nullish(),
				NamesScreened: z.json().nullish(),
				DateTimeScreenedUtc: z.json().nullish(),
				DemocraticContributionCount: z.json().nullish(),
				RepublicanContributionCount: z.json().nullish(),
				IndependentContributionCount: z.json().nullish(),
				BusinessRevenues: z.json().nullish(),
				LargestGiftOrg: z.json().nullish(),
				TotalGiftAmount: z.json().nullish(),
				RealEstateCount: z.json().nullish(),
				Foundations: z.json().nullish(),
			})
			.nullish(),
		AddressIds: z.array(z.json()).nullish(),
		EmailIds: z.array(z.json()).nullish(),
		PhoneIds: z.array(z.json()).nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'constituents.search': z.looseObject({
		Results: z.array(constituents_searchItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'constituents.get': z.looseObject({
		Id: identifier.nullish(),
		AccountNumber: numeric.nullish(),
		IsInHousehold: z.union([z.boolean(), numeric]).nullish(),
		IsHeadOfHousehold: z.union([z.boolean(), numeric]).nullish(),
		IsFavorite: z.union([z.boolean(), numeric]).nullish(),
		FullCustomProfileImageId: identifier.nullish(),
		FullCustomProfileImageUrl: scalar.nullish(),
		CroppedCustomProfileImageId: identifier.nullish(),
		CroppedCustomProfileImageUrl: scalar.nullish(),
		Type: scalar.nullish(),
		Status: scalar.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		MiddleName: scalar.nullish(),
		Prefix: scalar.nullish(),
		Suffix: scalar.nullish(),
		FullName: scalar.nullish(),
		InformalName: scalar.nullish(),
		FormalName: scalar.nullish(),
		EnvelopeName: scalar.nullish(),
		RecognitionName: scalar.nullish(),
		JobTitle: scalar.nullish(),
		Employer: scalar.nullish(),
		Website: scalar.nullish(),
		FacebookId: identifier.nullish(),
		TwitterId: identifier.nullish(),
		LinkedInId: identifier.nullish(),
		Gender: scalar.nullish(),
		Birthdate: scalar.nullish(),
		ProfilePictureType: scalar.nullish(),
		HouseholdId: identifier.nullish(),
		PreferredCommunicationChannel: scalar.nullish(),
		CommunicationRestrictions: z.array(z.json()).nullish(),
		CommunicationRestrictionsUpdateReason: scalar.nullish(),
		EmailInterestType: scalar.nullish(),
		CustomEmailInterests: z.array(z.json()).nullish(),
		EmailInterestsUpdateReason: scalar.nullish(),
		PrimaryAddress: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Street: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				IsBad: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				StateAbbreviation: z.json().nullish(),
				CountryCode: z.json().nullish(),
			})
			.nullish(),
		PrimaryEmail: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Value: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				IsBad: z.json().nullish(),
				AuditTrail: z.json().nullish(),
			})
			.nullish(),
		PrimaryPhone: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Extension: z.json().nullish(),
				Number: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				AuditTrail: z.json().nullish(),
			})
			.nullish(),
		EngagementScore: scalar.nullish(),
		EngagementScoreLabel: scalar.nullish(),
		DonorSearchInfo: z
			.looseObject({
				Id: z.json().nullish(),
				GenerosityScore: z.json().nullish(),
				GenerosityScoreLabel: z.json().nullish(),
				AnnualFundLikelihood: z.json().nullish(),
				MajorGiftLikelihood: z.json().nullish(),
				Quality: z.json().nullish(),
				LargestGiftMin: z.json().nullish(),
				LargestGiftMax: z.json().nullish(),
				WealthAskMin: z.json().nullish(),
				WealthAskMax: z.json().nullish(),
				BusinessExecutive: z.json().nullish(),
				NamesScreened: z.json().nullish(),
				DateTimeScreenedUtc: z.json().nullish(),
				DemocraticContributionCount: z.json().nullish(),
				RepublicanContributionCount: z.json().nullish(),
				IndependentContributionCount: z.json().nullish(),
				BusinessRevenues: z.json().nullish(),
				LargestGiftOrg: z.json().nullish(),
				TotalGiftAmount: z.json().nullish(),
				RealEstateCount: z.json().nullish(),
				Foundations: z.json().nullish(),
			})
			.nullish(),
		AddressIds: z.array(z.json()).nullish(),
		EmailIds: z.array(z.json()).nullish(),
		PhoneIds: z.array(z.json()).nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		Membership: z.array(z.json()).nullish(),
	}),
	'constituents.update': z.looseObject({
		Id: identifier.nullish(),
		AccountNumber: numeric.nullish(),
		IsInHousehold: z.union([z.boolean(), numeric]).nullish(),
		IsHeadOfHousehold: z.union([z.boolean(), numeric]).nullish(),
		IsFavorite: z.union([z.boolean(), numeric]).nullish(),
		FullCustomProfileImageId: identifier.nullish(),
		FullCustomProfileImageUrl: scalar.nullish(),
		CroppedCustomProfileImageId: identifier.nullish(),
		CroppedCustomProfileImageUrl: scalar.nullish(),
		Type: scalar.nullish(),
		Status: scalar.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		MiddleName: scalar.nullish(),
		Prefix: scalar.nullish(),
		Suffix: scalar.nullish(),
		FullName: scalar.nullish(),
		InformalName: scalar.nullish(),
		FormalName: scalar.nullish(),
		EnvelopeName: scalar.nullish(),
		RecognitionName: scalar.nullish(),
		JobTitle: scalar.nullish(),
		Employer: scalar.nullish(),
		Website: scalar.nullish(),
		FacebookId: identifier.nullish(),
		TwitterId: identifier.nullish(),
		LinkedInId: identifier.nullish(),
		Gender: scalar.nullish(),
		Birthdate: scalar.nullish(),
		ProfilePictureType: scalar.nullish(),
		HouseholdId: identifier.nullish(),
		PreferredCommunicationChannel: scalar.nullish(),
		CommunicationRestrictions: z.array(z.json()).nullish(),
		CommunicationRestrictionsUpdateReason: scalar.nullish(),
		EmailInterestType: scalar.nullish(),
		CustomEmailInterests: z.array(z.json()).nullish(),
		EmailInterestsUpdateReason: scalar.nullish(),
		PrimaryAddress: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Street: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				IsBad: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				StateAbbreviation: z.json().nullish(),
				CountryCode: z.json().nullish(),
			})
			.nullish(),
		PrimaryEmail: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Value: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				IsBad: z.json().nullish(),
				AuditTrail: z.json().nullish(),
			})
			.nullish(),
		PrimaryPhone: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Extension: z.json().nullish(),
				Number: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				AuditTrail: z.json().nullish(),
			})
			.nullish(),
		EngagementScore: scalar.nullish(),
		EngagementScoreLabel: scalar.nullish(),
		DonorSearchInfo: z
			.looseObject({
				Id: z.json().nullish(),
				GenerosityScore: z.json().nullish(),
				GenerosityScoreLabel: z.json().nullish(),
				AnnualFundLikelihood: z.json().nullish(),
				MajorGiftLikelihood: z.json().nullish(),
				Quality: z.json().nullish(),
				LargestGiftMin: z.json().nullish(),
				LargestGiftMax: z.json().nullish(),
				WealthAskMin: z.json().nullish(),
				WealthAskMax: z.json().nullish(),
				BusinessExecutive: z.json().nullish(),
				NamesScreened: z.json().nullish(),
				DateTimeScreenedUtc: z.json().nullish(),
				DemocraticContributionCount: z.json().nullish(),
				RepublicanContributionCount: z.json().nullish(),
				IndependentContributionCount: z.json().nullish(),
				BusinessRevenues: z.json().nullish(),
				LargestGiftOrg: z.json().nullish(),
				TotalGiftAmount: z.json().nullish(),
				RealEstateCount: z.json().nullish(),
				Foundations: z.json().nullish(),
			})
			.nullish(),
		AddressIds: z.array(z.json()).nullish(),
		EmailIds: z.array(z.json()).nullish(),
		PhoneIds: z.array(z.json()).nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'constituents.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'constituents.listRelationships': z.looseObject({
		Results: z.array(constituents_listRelationshipsItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'constituents.listTimeline': z.looseObject({
		Results: z.array(constituents_listTimelineItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'constituents.updateCommunicationSettings': z.looseObject({
		Id: identifier.nullish(),
		AccountNumber: numeric.nullish(),
		IsInHousehold: z.union([z.boolean(), numeric]).nullish(),
		IsHeadOfHousehold: z.union([z.boolean(), numeric]).nullish(),
		IsFavorite: z.union([z.boolean(), numeric]).nullish(),
		FullCustomProfileImageId: identifier.nullish(),
		FullCustomProfileImageUrl: scalar.nullish(),
		CroppedCustomProfileImageId: identifier.nullish(),
		CroppedCustomProfileImageUrl: scalar.nullish(),
		Type: scalar.nullish(),
		Status: scalar.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		MiddleName: scalar.nullish(),
		Prefix: scalar.nullish(),
		Suffix: scalar.nullish(),
		FullName: scalar.nullish(),
		InformalName: scalar.nullish(),
		FormalName: scalar.nullish(),
		EnvelopeName: scalar.nullish(),
		RecognitionName: scalar.nullish(),
		JobTitle: scalar.nullish(),
		Employer: scalar.nullish(),
		Website: scalar.nullish(),
		FacebookId: identifier.nullish(),
		TwitterId: identifier.nullish(),
		LinkedInId: identifier.nullish(),
		Gender: scalar.nullish(),
		Birthdate: scalar.nullish(),
		ProfilePictureType: scalar.nullish(),
		HouseholdId: identifier.nullish(),
		PreferredCommunicationChannel: scalar.nullish(),
		CommunicationRestrictions: z.array(z.json()).nullish(),
		CommunicationRestrictionsUpdateReason: scalar.nullish(),
		EmailInterestType: scalar.nullish(),
		CustomEmailInterests: z.array(z.json()).nullish(),
		EmailInterestsUpdateReason: scalar.nullish(),
		PrimaryAddress: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Street: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				IsBad: z.json().nullish(),
				AuditTrail: z.json().nullish(),
				StateAbbreviation: z.json().nullish(),
				CountryCode: z.json().nullish(),
			})
			.nullish(),
		PrimaryEmail: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Value: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				IsBad: z.json().nullish(),
				AuditTrail: z.json().nullish(),
			})
			.nullish(),
		PrimaryPhone: z
			.looseObject({
				Id: z.json().nullish(),
				AccountId: z.json().nullish(),
				Type: z.json().nullish(),
				Extension: z.json().nullish(),
				Number: z.json().nullish(),
				IsPrimary: z.json().nullish(),
				AuditTrail: z.json().nullish(),
			})
			.nullish(),
		EngagementScore: scalar.nullish(),
		EngagementScoreLabel: scalar.nullish(),
		DonorSearchInfo: z
			.looseObject({
				Id: z.json().nullish(),
				GenerosityScore: z.json().nullish(),
				GenerosityScoreLabel: z.json().nullish(),
				AnnualFundLikelihood: z.json().nullish(),
				MajorGiftLikelihood: z.json().nullish(),
				Quality: z.json().nullish(),
				LargestGiftMin: z.json().nullish(),
				LargestGiftMax: z.json().nullish(),
				WealthAskMin: z.json().nullish(),
				WealthAskMax: z.json().nullish(),
				BusinessExecutive: z.json().nullish(),
				NamesScreened: z.json().nullish(),
				DateTimeScreenedUtc: z.json().nullish(),
				DemocraticContributionCount: z.json().nullish(),
				RepublicanContributionCount: z.json().nullish(),
				IndependentContributionCount: z.json().nullish(),
				BusinessRevenues: z.json().nullish(),
				LargestGiftOrg: z.json().nullish(),
				TotalGiftAmount: z.json().nullish(),
				RealEstateCount: z.json().nullish(),
				Foundations: z.json().nullish(),
			})
			.nullish(),
		AddressIds: z.array(z.json()).nullish(),
		EmailIds: z.array(z.json()).nullish(),
		PhoneIds: z.array(z.json()).nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'households.list': z.looseObject({
		Results: z.array(households_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'households.create': z.looseObject({
		FullName: scalar.nullish(),
		SortName: scalar.nullish(),
		InformalName: scalar.nullish(),
		FormalName: scalar.nullish(),
		EnvelopeName: scalar.nullish(),
		RecognitionName: scalar.nullish(),
		Id: identifier.nullish(),
		AccountNumber: numeric.nullish(),
		Type: scalar.nullish(),
		Status: scalar.nullish(),
		HeadId: identifier.nullish(),
		MemberIds: z.array(z.json()).nullish(),
		CommunicationRestrictions: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		IsFavorite: z.union([z.boolean(), numeric]).nullish(),
		EngagementScore: scalar.nullish(),
	}),
	'households.get': z.looseObject({
		FullName: scalar.nullish(),
		SortName: scalar.nullish(),
		InformalName: scalar.nullish(),
		FormalName: scalar.nullish(),
		EnvelopeName: scalar.nullish(),
		RecognitionName: scalar.nullish(),
		Id: identifier.nullish(),
		AccountNumber: numeric.nullish(),
		Type: scalar.nullish(),
		Status: scalar.nullish(),
		HeadId: identifier.nullish(),
		MemberIds: z.array(z.json()).nullish(),
		CommunicationRestrictions: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		IsFavorite: z.union([z.boolean(), numeric]).nullish(),
		EngagementScore: scalar.nullish(),
	}),
	'households.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'households.update': z.looseObject({
		FullName: scalar.nullish(),
		SortName: scalar.nullish(),
		InformalName: scalar.nullish(),
		FormalName: scalar.nullish(),
		EnvelopeName: scalar.nullish(),
		RecognitionName: scalar.nullish(),
		Id: identifier.nullish(),
		AccountNumber: numeric.nullish(),
		Type: scalar.nullish(),
		Status: scalar.nullish(),
		HeadId: identifier.nullish(),
		MemberIds: z.array(z.json()).nullish(),
		CommunicationRestrictions: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		IsFavorite: z.union([z.boolean(), numeric]).nullish(),
		EngagementScore: scalar.nullish(),
	}),
	'households.updateCommunicationSettings': z.looseObject({
		FullName: scalar.nullish(),
		SortName: scalar.nullish(),
		InformalName: scalar.nullish(),
		FormalName: scalar.nullish(),
		EnvelopeName: scalar.nullish(),
		RecognitionName: scalar.nullish(),
		Id: identifier.nullish(),
		AccountNumber: numeric.nullish(),
		Type: scalar.nullish(),
		Status: scalar.nullish(),
		HeadId: identifier.nullish(),
		MemberIds: z.array(z.json()).nullish(),
		CommunicationRestrictions: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		IsFavorite: z.union([z.boolean(), numeric]).nullish(),
		EngagementScore: scalar.nullish(),
	}),
	'addresses.list': z.looseObject({
		Results: z.array(addresses_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'addresses.create': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Type: scalar.nullish(),
		Street: scalar.nullish(),
		City: scalar.nullish(),
		State: scalar.nullish(),
		PostalCode: scalar.nullish(),
		Country: scalar.nullish(),
		IsPrimary: z.union([z.boolean(), numeric]).nullish(),
		IsBad: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		StateAbbreviation: scalar.nullish(),
		CountryCode: scalar.nullish(),
	}),
	'addresses.get': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Type: scalar.nullish(),
		Street: scalar.nullish(),
		City: scalar.nullish(),
		State: scalar.nullish(),
		PostalCode: scalar.nullish(),
		Country: scalar.nullish(),
		IsPrimary: z.union([z.boolean(), numeric]).nullish(),
		IsBad: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		StateAbbreviation: scalar.nullish(),
		CountryCode: scalar.nullish(),
	}),
	'addresses.update': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Type: scalar.nullish(),
		Street: scalar.nullish(),
		City: scalar.nullish(),
		State: scalar.nullish(),
		PostalCode: scalar.nullish(),
		Country: scalar.nullish(),
		IsPrimary: z.union([z.boolean(), numeric]).nullish(),
		IsBad: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		StateAbbreviation: scalar.nullish(),
		CountryCode: scalar.nullish(),
	}),
	'addresses.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'emailAddresses.create': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Type: scalar.nullish(),
		Value: scalar.nullish(),
		IsPrimary: z.union([z.boolean(), numeric]).nullish(),
		IsBad: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'emailAddresses.get': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Type: scalar.nullish(),
		Value: scalar.nullish(),
		IsPrimary: z.union([z.boolean(), numeric]).nullish(),
		IsBad: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'emailAddresses.update': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Type: scalar.nullish(),
		Value: scalar.nullish(),
		IsPrimary: z.union([z.boolean(), numeric]).nullish(),
		IsBad: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'emailAddresses.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'emailAddresses.list': z.looseObject({
		Results: z.array(emailAddresses_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'phones.list': z.looseObject({
		Results: z.array(phones_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'phones.create': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Type: scalar.nullish(),
		Extension: scalar.nullish(),
		Number: scalar.nullish(),
		IsPrimary: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'phones.get': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Type: scalar.nullish(),
		Extension: scalar.nullish(),
		Number: scalar.nullish(),
		IsPrimary: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'phones.update': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Type: scalar.nullish(),
		Extension: scalar.nullish(),
		Number: scalar.nullish(),
		IsPrimary: z.union([z.boolean(), numeric]).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'phones.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'interactions.list': z.looseObject({
		Results: z.array(interactions_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'interactions.create': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		Note: scalar.nullish(),
		Channel: scalar.nullish(),
		Purpose: scalar.nullish(),
		Subject: scalar.nullish(),
		IsInbound: z.union([z.boolean(), numeric]).nullish(),
		AccountId: identifier.nullish(),
		TweetId: identifier.nullish(),
		IsBcc: z.union([z.boolean(), numeric]).nullish(),
		EmailAddress: scalar.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		LetterAttachmentIds: z.array(z.json()).nullish(),
		SurveyLapsedResponses: z.array(z.json()).nullish(),
		IsEngagementSurveyResponse: z.union([z.boolean(), numeric]).nullish(),
		SurveyEmailInteractionId: identifier.nullish(),
		IsEngagementSurveyEmail: z.union([z.boolean(), numeric]).nullish(),
		SurveyResponseInteractionId: identifier.nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'interactions.get': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		Note: scalar.nullish(),
		Channel: scalar.nullish(),
		Purpose: scalar.nullish(),
		Subject: scalar.nullish(),
		IsInbound: z.union([z.boolean(), numeric]).nullish(),
		AccountId: identifier.nullish(),
		TweetId: identifier.nullish(),
		IsBcc: z.union([z.boolean(), numeric]).nullish(),
		EmailAddress: scalar.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		LetterAttachmentIds: z.array(z.json()).nullish(),
		SurveyLapsedResponses: z.array(z.json()).nullish(),
		IsEngagementSurveyResponse: z.union([z.boolean(), numeric]).nullish(),
		SurveyEmailInteractionId: identifier.nullish(),
		IsEngagementSurveyEmail: z.union([z.boolean(), numeric]).nullish(),
		SurveyResponseInteractionId: identifier.nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'interactions.update': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		Note: scalar.nullish(),
		Channel: scalar.nullish(),
		Purpose: scalar.nullish(),
		Subject: scalar.nullish(),
		IsInbound: z.union([z.boolean(), numeric]).nullish(),
		AccountId: identifier.nullish(),
		TweetId: identifier.nullish(),
		IsBcc: z.union([z.boolean(), numeric]).nullish(),
		EmailAddress: scalar.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		LetterAttachmentIds: z.array(z.json()).nullish(),
		SurveyLapsedResponses: z.array(z.json()).nullish(),
		IsEngagementSurveyResponse: z.union([z.boolean(), numeric]).nullish(),
		SurveyEmailInteractionId: identifier.nullish(),
		IsEngagementSurveyEmail: z.union([z.boolean(), numeric]).nullish(),
		SurveyResponseInteractionId: identifier.nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'interactions.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'pledges.listInstallments': z.looseObject({
		Results: z.array(pledges_listInstallmentsItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'pledges.previewInstallments': z.array(
		z.looseObject({ Date: z.json().nullish(), Amount: z.json().nullish() }),
	),
	'pledges.listPayments': z.union([
		z.array(
			z.looseObject({
				Id: identifier,
				DesignationNumber: numeric.nullish(),
				TransactionId: identifier.nullish(),
				Amount: numeric.nullish(),
				NonDeductibleAmount: numeric.nullish(),
				Note: scalar.nullish(),
				AcknowledgementStatus: scalar.nullish(),
				AcknowledgementInteractionIds: z.array(z.json()).nullish(),
				Fund: z
					.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
					.nullish(),
				QuickbooksAccount: z
					.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
					.nullish(),
				Campaign: z
					.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
					.nullish(),
				Appeal: z
					.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
					.nullish(),
				Tribute: z
					.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
					.nullish(),
				TributeType: scalar.nullish(),
				SoftCreditIds: z.array(z.json()).nullish(),
				Raised: numeric.nullish(),
				Revenue: numeric.nullish(),
				IsPledgePaymentViaSoftCredit: z.union([z.boolean(), numeric]).nullish(),
				RaisedCalculationMode: scalar.nullish(),
				AttachmentIds: z.array(z.json()).nullish(),
				CustomValues: z.array(z.json()).nullish(),
				QuickBooksOnlineStatus: scalar.nullish(),
				AuditTrail: z
					.looseObject({
						CreatedDate: z.json().nullish(),
						CreatedName: z.json().nullish(),
						LastModifiedDate: z.json().nullish(),
						LastModifiedName: z.json().nullish(),
					})
					.nullish(),
				Fundraiser: z
					.looseObject({
						FundraiserName: z.json().nullish(),
						AccountId: z.json().nullish(),
						UserId: z.json().nullish(),
					})
					.nullish(),
				Type: scalar.nullish(),
				PledgeId: identifier.nullish(),
			}),
		),
		z.looseObject({
			Id: identifier,
			DesignationNumber: numeric.nullish(),
			TransactionId: identifier.nullish(),
			Amount: numeric.nullish(),
			NonDeductibleAmount: numeric.nullish(),
			Note: scalar.nullish(),
			AcknowledgementStatus: scalar.nullish(),
			AcknowledgementInteractionIds: z.array(z.json()).nullish(),
			Fund: z
				.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
				.nullish(),
			QuickbooksAccount: z
				.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
				.nullish(),
			Campaign: z
				.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
				.nullish(),
			Appeal: z
				.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
				.nullish(),
			Tribute: z
				.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
				.nullish(),
			TributeType: scalar.nullish(),
			SoftCreditIds: z.array(z.json()).nullish(),
			Raised: numeric.nullish(),
			Revenue: numeric.nullish(),
			IsPledgePaymentViaSoftCredit: z.union([z.boolean(), numeric]).nullish(),
			RaisedCalculationMode: scalar.nullish(),
			AttachmentIds: z.array(z.json()).nullish(),
			CustomValues: z.array(z.json()).nullish(),
			QuickBooksOnlineStatus: scalar.nullish(),
			AuditTrail: z
				.looseObject({
					CreatedDate: z.json().nullish(),
					CreatedName: z.json().nullish(),
					LastModifiedDate: z.json().nullish(),
					LastModifiedName: z.json().nullish(),
				})
				.nullish(),
			Fundraiser: z
				.looseObject({
					FundraiserName: z.json().nullish(),
					AccountId: z.json().nullish(),
					UserId: z.json().nullish(),
				})
				.nullish(),
			Type: scalar.nullish(),
			PledgeId: identifier.nullish(),
		}),
	]),
	'pledges.listPaymentFailures': z.union([
		z.array(
			z.looseObject({
				Id: identifier,
				PledgeId: identifier.nullish(),
				InstallmentId: identifier.nullish(),
				Date: scalar.nullish(),
				Amount: numeric.nullish(),
				Reason: scalar.nullish(),
				IsResolved: z.union([z.boolean(), numeric]).nullish(),
				IsSuppressed: z.union([z.boolean(), numeric]).nullish(),
			}),
		),
		z.looseObject({
			Id: identifier,
			PledgeId: identifier.nullish(),
			InstallmentId: identifier.nullish(),
			Date: scalar.nullish(),
			Amount: numeric.nullish(),
			Reason: scalar.nullish(),
			IsResolved: z.union([z.boolean(), numeric]).nullish(),
			IsSuppressed: z.union([z.boolean(), numeric]).nullish(),
		}),
	]),
	'pledges.writeOff': z.looseObject({
		Id: identifier.nullish(),
		DesignationNumber: numeric.nullish(),
		TransactionId: identifier.nullish(),
		Amount: numeric.nullish(),
		NonDeductibleAmount: numeric.nullish(),
		Note: scalar.nullish(),
		AcknowledgementStatus: scalar.nullish(),
		AcknowledgementInteractionIds: z.array(z.json()).nullish(),
		Fund: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		QuickbooksAccount: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		Campaign: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		Appeal: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		Tribute: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		TributeType: scalar.nullish(),
		SoftCreditIds: z.array(z.json()).nullish(),
		Raised: numeric.nullish(),
		Revenue: numeric.nullish(),
		IsPledgePaymentViaSoftCredit: z.union([z.boolean(), numeric]).nullish(),
		RaisedCalculationMode: scalar.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		CustomValues: z.array(z.json()).nullish(),
		QuickBooksOnlineStatus: scalar.nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		Fundraiser: z
			.looseObject({
				FundraiserName: z.json().nullish(),
				AccountId: z.json().nullish(),
				UserId: z.json().nullish(),
			})
			.nullish(),
	}),
	'transactions.list': z.looseObject({
		Results: z.array(transactions_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'transactions.create': z.looseObject({
		Id: identifier.nullish(),
		TransactionNumber: numeric.nullish(),
		AccountId: identifier.nullish(),
		Date: scalar.nullish(),
		Amount: numeric.nullish(),
		NonDeductibleAmount: numeric.nullish(),
		FeeAmount: numeric.nullish(),
		Method: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		CheckDate: scalar.nullish(),
		CreditCardType: scalar.nullish(),
		CreditCardLastFourDigits: scalar.nullish(),
		CreditCardExpMonth: numeric.nullish(),
		CreditCardExpYear: numeric.nullish(),
		EftAccountType: scalar.nullish(),
		EftLastFourDigits: scalar.nullish(),
		EftRoutingNumber: scalar.nullish(),
		InKindDescription: scalar.nullish(),
		InKindType: scalar.nullish(),
		InKindMarketValue: numeric.nullish(),
		IntegrationUrl: scalar.nullish(),
		Designations: z.array(z.json()).nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		IsRefunded: scalar.nullish(),
		RefundIds: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'transactions.get': z.looseObject({
		Id: identifier.nullish(),
		TransactionNumber: numeric.nullish(),
		AccountId: identifier.nullish(),
		Date: scalar.nullish(),
		Amount: numeric.nullish(),
		NonDeductibleAmount: numeric.nullish(),
		FeeAmount: numeric.nullish(),
		Method: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		CheckDate: scalar.nullish(),
		CreditCardType: scalar.nullish(),
		CreditCardLastFourDigits: scalar.nullish(),
		CreditCardExpMonth: numeric.nullish(),
		CreditCardExpYear: numeric.nullish(),
		EftAccountType: scalar.nullish(),
		EftLastFourDigits: scalar.nullish(),
		EftRoutingNumber: scalar.nullish(),
		InKindDescription: scalar.nullish(),
		InKindType: scalar.nullish(),
		InKindMarketValue: numeric.nullish(),
		IntegrationUrl: scalar.nullish(),
		Designations: z.array(z.json()).nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		IsRefunded: scalar.nullish(),
		RefundIds: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'transactions.update': z.looseObject({
		Id: identifier.nullish(),
		TransactionNumber: numeric.nullish(),
		AccountId: identifier.nullish(),
		Date: scalar.nullish(),
		Amount: numeric.nullish(),
		NonDeductibleAmount: numeric.nullish(),
		FeeAmount: numeric.nullish(),
		Method: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		CheckDate: scalar.nullish(),
		CreditCardType: scalar.nullish(),
		CreditCardLastFourDigits: scalar.nullish(),
		CreditCardExpMonth: numeric.nullish(),
		CreditCardExpYear: numeric.nullish(),
		EftAccountType: scalar.nullish(),
		EftLastFourDigits: scalar.nullish(),
		EftRoutingNumber: scalar.nullish(),
		InKindDescription: scalar.nullish(),
		InKindType: scalar.nullish(),
		InKindMarketValue: numeric.nullish(),
		IntegrationUrl: scalar.nullish(),
		Designations: z.array(z.json()).nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		IsRefunded: scalar.nullish(),
		RefundIds: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'transactions.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'transactions.listDesignations': z.looseObject({
		Results: z.array(transactions_listDesignationsItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'transactions.getDesignation': z.looseObject({
		Id: identifier.nullish(),
		DesignationNumber: numeric.nullish(),
		TransactionId: identifier.nullish(),
		Amount: numeric.nullish(),
		NonDeductibleAmount: numeric.nullish(),
		Note: scalar.nullish(),
		AcknowledgementStatus: scalar.nullish(),
		AcknowledgementInteractionIds: z.array(z.json()).nullish(),
		Fund: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		QuickbooksAccount: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		Campaign: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		Appeal: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		Tribute: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		TributeType: scalar.nullish(),
		SoftCreditIds: z.array(z.json()).nullish(),
		Raised: numeric.nullish(),
		Revenue: numeric.nullish(),
		IsPledgePaymentViaSoftCredit: z.union([z.boolean(), numeric]).nullish(),
		RaisedCalculationMode: scalar.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		CustomValues: z.array(z.json()).nullish(),
		QuickBooksOnlineStatus: scalar.nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
		Fundraiser: z
			.looseObject({
				FundraiserName: z.json().nullish(),
				AccountId: z.json().nullish(),
				UserId: z.json().nullish(),
			})
			.nullish(),
		Type: scalar.nullish(),
		PledgePaymentIds: z.array(z.json()).nullish(),
		PledgeInstallments: z.array(z.json()).nullish(),
		PledgeBalance: numeric.nullish(),
		LastPaymentStatus: scalar.nullish(),
		PledgeStatus: scalar.nullish(),
		PledgeWriteOffs: z.array(z.json()).nullish(),
		PledgeAmountInArrears: numeric.nullish(),
		PledgeNextInstallmentDate: scalar.nullish(),
		PledgeFrequencyIsEditable: z.union([z.boolean(), numeric]).nullish(),
		PledgeId: identifier.nullish(),
		RecurringDonationEndDate: scalar.nullish(),
		RecurringDonationFrequency: scalar.nullish(),
		RecurringDonationDay1: numeric.nullish(),
		RecurringDonationDay2: numeric.nullish(),
		RecurringDonationStartDate: scalar.nullish(),
		RecurringDonationPaymentIds: z.array(z.json()).nullish(),
		RecurringDonationNextInstallmentDate: scalar.nullish(),
		RecurringDonationLastPaymentStatus: scalar.nullish(),
		RecurringDonationStatus: scalar.nullish(),
		RecurringDonationId: identifier.nullish(),
	}),
	'softCredits.list': z.looseObject({
		Results: z.array(softCredits_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'softCredits.create': z.looseObject({
		Id: identifier.nullish(),
		DesignationId: identifier.nullish(),
		TransactionId: identifier.nullish(),
		PledgeId: identifier.nullish(),
		IsAppliedToPledge: z.union([z.boolean(), numeric]).nullish(),
		Amount: numeric.nullish(),
		AccountId: identifier.nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'softCredits.get': z.looseObject({
		Id: identifier.nullish(),
		DesignationId: identifier.nullish(),
		TransactionId: identifier.nullish(),
		PledgeId: identifier.nullish(),
		IsAppliedToPledge: z.union([z.boolean(), numeric]).nullish(),
		Amount: numeric.nullish(),
		AccountId: identifier.nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'softCredits.update': z.looseObject({
		Id: identifier.nullish(),
		DesignationId: identifier.nullish(),
		TransactionId: identifier.nullish(),
		PledgeId: identifier.nullish(),
		IsAppliedToPledge: z.union([z.boolean(), numeric]).nullish(),
		Amount: numeric.nullish(),
		AccountId: identifier.nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'softCredits.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'refunds.list': z.looseObject({
		Results: z.array(refunds_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'refunds.create': z.looseObject({
		Id: identifier.nullish(),
		TransactionId: identifier.nullish(),
		Note: scalar.nullish(),
		Date: scalar.nullish(),
		Amount: numeric.nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'refunds.get': z.looseObject({
		Id: identifier.nullish(),
		TransactionId: identifier.nullish(),
		Note: scalar.nullish(),
		Date: scalar.nullish(),
		Amount: numeric.nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'refunds.update': z.looseObject({
		Id: identifier.nullish(),
		TransactionId: identifier.nullish(),
		Note: scalar.nullish(),
		Date: scalar.nullish(),
		Amount: numeric.nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'refunds.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'notes.list': z.looseObject({
		Results: z.array(notes_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'notes.create': z.looseObject({
		Id: identifier.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		AccountId: identifier.nullish(),
		Date: scalar.nullish(),
		Note: scalar.nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'notes.get': z.looseObject({
		Id: identifier.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		AccountId: identifier.nullish(),
		Date: scalar.nullish(),
		Note: scalar.nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'notes.update': z.looseObject({
		Id: identifier.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		AccountId: identifier.nullish(),
		Date: scalar.nullish(),
		Note: scalar.nullish(),
		CustomValues: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'notes.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'walletItems.list': z.looseObject({
		Results: z.array(walletItems_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'walletItems.create': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		TransactionProcessorAccountId: identifier.nullish(),
		Type: scalar.nullish(),
		CreditCardType: scalar.nullish(),
		CreditCardLastFour: scalar.nullish(),
		CreditCardExpiration: scalar.nullish(),
		EftAccountType: scalar.nullish(),
		EftAccountLastFour: scalar.nullish(),
		EftRoutingNumber: scalar.nullish(),
	}),
	'walletItems.get': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		TransactionProcessorAccountId: identifier.nullish(),
		Type: scalar.nullish(),
		CreditCardType: scalar.nullish(),
		CreditCardLastFour: scalar.nullish(),
		CreditCardExpiration: scalar.nullish(),
		EftAccountType: scalar.nullish(),
		EftAccountLastFour: scalar.nullish(),
		EftRoutingNumber: scalar.nullish(),
	}),
	'walletItems.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'tasks.list': z.looseObject({
		Results: z.array(tasks_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'tasks.create': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Status: scalar.nullish(),
		CompletedDate: scalar.nullish(),
		DueDate: scalar.nullish(),
		Subject: scalar.nullish(),
		Note: scalar.nullish(),
		Channel: scalar.nullish(),
		Purpose: scalar.nullish(),
		UserId: identifier.nullish(),
		InteractionId: identifier.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'tasks.get': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Status: scalar.nullish(),
		CompletedDate: scalar.nullish(),
		DueDate: scalar.nullish(),
		Subject: scalar.nullish(),
		Note: scalar.nullish(),
		Channel: scalar.nullish(),
		Purpose: scalar.nullish(),
		UserId: identifier.nullish(),
		InteractionId: identifier.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'tasks.update': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Status: scalar.nullish(),
		CompletedDate: scalar.nullish(),
		DueDate: scalar.nullish(),
		Subject: scalar.nullish(),
		Note: scalar.nullish(),
		Channel: scalar.nullish(),
		Purpose: scalar.nullish(),
		UserId: identifier.nullish(),
		InteractionId: identifier.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'tasks.remove': z.looseObject({
		Id: identifier.nullish(),
		Type: scalar.nullish(),
		Deleted: z.union([z.boolean(), numeric]).nullish(),
	}),
	'tasks.complete': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Status: scalar.nullish(),
		CompletedDate: scalar.nullish(),
		DueDate: scalar.nullish(),
		Subject: scalar.nullish(),
		Note: scalar.nullish(),
		Channel: scalar.nullish(),
		Purpose: scalar.nullish(),
		UserId: identifier.nullish(),
		InteractionId: identifier.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
	'customFields.listCategories': z.array(
		z.looseObject({
			Id: z.json().nullish(),
			Name: z.json().nullish(),
			SortIndex: z.json().nullish(),
		}),
	),
	'customFields.list': z.array(
		z.looseObject({
			Id: z.json().nullish(),
			CategoryId: z.json().nullish(),
			Name: z.json().nullish(),
			IsRequired: z.json().nullish(),
			IsActive: z.json().nullish(),
			DataType: z.json().nullish(),
			PickType: z.json().nullish(),
			SortIndex: z.json().nullish(),
			AuditTrail: z.json().nullish(),
		}),
	),
	'customFields.listValues': z.array(
		z.looseObject({
			Id: z.json().nullish(),
			FieldId: z.json().nullish(),
			Value: z.json().nullish(),
			IsActive: z.json().nullish(),
			AuditTrail: z.json().nullish(),
		}),
	),
	'customFields.getValues': z.array(
		z.looseObject({
			Id: z.json().nullish(),
			FieldId: z.json().nullish(),
			Value: z.json().nullish(),
			IsActive: z.json().nullish(),
			AuditTrail: z.json().nullish(),
		}),
	),
	'groups.list': z.looseObject({
		Results: z.array(groups_listItem),
		Total: numeric.nullish(),
		TotalFiltered: numeric.nullish(),
		Start: numeric.nullish(),
		ResultCount: numeric.nullish(),
	}),
	'tasks.createAndNotify': z.looseObject({
		Id: identifier.nullish(),
		AccountId: identifier.nullish(),
		Status: scalar.nullish(),
		CompletedDate: scalar.nullish(),
		DueDate: scalar.nullish(),
		Subject: scalar.nullish(),
		Note: scalar.nullish(),
		Channel: scalar.nullish(),
		Purpose: scalar.nullish(),
		UserId: identifier.nullish(),
		InteractionId: identifier.nullish(),
		AttachmentIds: z.array(z.json()).nullish(),
		AuditTrail: z
			.looseObject({
				CreatedDate: z.json().nullish(),
				CreatedName: z.json().nullish(),
				LastModifiedDate: z.json().nullish(),
				LastModifiedName: z.json().nullish(),
			})
			.nullish(),
	}),
};
