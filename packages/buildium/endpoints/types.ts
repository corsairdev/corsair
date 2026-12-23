import { z } from 'zod';

// Custom fields have customer-defined names. Retain new vendor fields in replies.
const identifier = z.union([z.number(), z.string().min(1)]);
const segment = identifier.refine(
	(v) => !/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(v)),
);
const numeric = z.union([z.number(), z.string()]);
const scalar = z.union([numeric, z.boolean()]);
const map = z.record(z.string(), z.json());
const page = z.looseObject({
	items: z.array(z.json()),
	total: z.number().nullish(),
});
export const buildiumEndpointInputSchemas = {
	'applicationTransactions.list': z.strictObject({
		ids: z.array(identifier).optional(),
		transactiondatefrom: z.string().optional(),
		transactiondateto: z.string().optional(),
		transactiontypes: z.array(z.string()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		applicationId: segment,
	}),
	'associations.list': z.strictObject({
		ids: z.array(identifier).optional(),
		location: z.string().optional(),
		status: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		operatingbankaccountids: z.array(z.number()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'associations.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			OperatingBankAccountId: identifier,
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			IsActive: z.boolean().nullish(),
			Reserve: z.number().nullish(),
			Description: z.string().nullish(),
			YearBuilt: z.number().nullish(),
			PropertyManagerId: identifier.nullish(),
			TaxInformation: z
				.looseObject({
					TaxPayerId: identifier.nullish(),
					TaxPayerType: z.string().nullish(),
					TaxPayerName1: z.string().nullish(),
					TaxPayerName2: z.string().nullish(),
					Address: z
						.looseObject({
							AddressLine1: z.string(),
							AddressLine2: z.string().nullish(),
							AddressLine3: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							PostalCode: z.string(),
							Country: z.string(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'committees.list': z.strictObject({
		ids: z.array(identifier).optional(),
		committeename: z.string().optional(),
		committeedescription: z.string().optional(),
		committeestatuses: z.array(z.string()).optional(),
		createddatetimefrom: z.string().optional(),
		createddatetimeto: z.string().optional(),
		lastupdateddatetimefrom: z.string().optional(),
		lastupdateddatetimeto: z.string().optional(),
		startdatefrom: z.string().optional(),
		startdateto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		associationId: segment,
	}),
	'ownershipAccountTransactions.getOwnershipAccountLedger': z.strictObject({
		transactiondatefrom: z.string().optional(),
		transactiondateto: z.string().optional(),
		transactiontypes: z.array(z.string()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		ownershipAccountId: segment,
	}),
	'architecturalRequests.list': z.strictObject({
		associationids: z.array(z.number()).optional(),
		ownershipaccountids: z.array(z.number()).optional(),
		ids: z.array(identifier).optional(),
		statuses: z.array(z.string()).optional(),
		decisions: z.array(z.string()).optional(),
		createddatetimefrom: z.string().optional(),
		createddatetimeto: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		submitteddatetimefrom: z.string().optional(),
		submitteddatetimeto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'architecturalRequests.create': z.strictObject({
		body: z.strictObject({
			AssociationId: identifier,
			OwnershipAccountId: identifier,
			Name: z.string(),
			SubmittedDateTime: z.string(),
			Status: z.string().nullish(),
			Decision: z.string().nullish(),
		}),
	}),
	'files.list': z.strictObject({
		entityid: z.number().optional(),
		entitytype: z.string().optional(),
		categoryid: z.number().optional(),
		titleordescription: z.string().optional(),
		uploadedfrom: z.string().optional(),
		uploadedto: z.string().optional(),
		physicalfilenames: z.array(z.string()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'inventoryAndAssets.getInventoryAssets': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		unitids: z.array(z.number()).optional(),
		inventorystorageids: z.array(z.number()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'leases.list': z.strictObject({
		propertyids: z.array(z.number()).optional(),
		rentalownerids: z.array(z.number()).optional(),
		unitnumber: z.string().optional(),
		tenantname: z.string().optional(),
		leasedatefrom: z.string().optional(),
		leasedateto: z.string().optional(),
		leasetypes: z.array(z.string()).optional(),
		leasestatuses: z.array(z.string()).optional(),
		createddatetimefrom: z.string().optional(),
		createddatetimeto: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'leases.create': z.strictObject({
		body: z.strictObject({
			LeaseType: z.string(),
			UnitId: identifier,
			LeaseFromDate: z.string(),
			LeaseToDate: z.string().nullish(),
			SendWelcomeEmail: z.boolean(),
			Tenants: z
				.array(
					z.looseObject({
						FirstName: z.string(),
						LastName: z.string(),
						Email: z.string().nullish(),
						AlternateEmail: z.string().nullish(),
						PhoneNumbers: z
							.looseObject({
								Home: z.string().nullish(),
								Work: z.string().nullish(),
								Mobile: z.string().nullish(),
								Fax: z.string().nullish(),
							})
							.nullish(),
						DateOfBirth: z.string().nullish(),
						Comment: z.string().nullish(),
						TaxId: identifier.nullish(),
						EmergencyContact: z
							.looseObject({
								Name: z.string().nullish(),
								RelationshipDescription: z.string().nullish(),
								Phone: z.string().nullish(),
								Email: z.string().nullish(),
							})
							.nullish(),
						Address: z.looseObject({
							AddressLine1: z.string(),
							AddressLine2: z.string().nullish(),
							AddressLine3: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							PostalCode: z.string(),
							Country: z.string(),
						}),
						AlternateAddress: z
							.looseObject({
								AddressLine1: z.string(),
								AddressLine2: z.string().nullish(),
								AddressLine3: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								PostalCode: z.string(),
								Country: z.string(),
							})
							.nullish(),
						MailingPreference: z.string().nullish(),
					}),
				)
				.nullish(),
			TenantIds: z.array(identifier).nullish(),
			ApplicantIds: z.array(identifier).nullish(),
			Cosigners: z
				.array(
					z.looseObject({
						FirstName: z.string(),
						LastName: z.string(),
						Email: z.string().nullish(),
						AlternateEmail: z.string().nullish(),
						PhoneNumbers: z
							.looseObject({
								Home: z.string().nullish(),
								Work: z.string().nullish(),
								Mobile: z.string().nullish(),
								Fax: z.string().nullish(),
							})
							.nullish(),
						Address: z
							.looseObject({
								AddressLine1: z.string(),
								AddressLine2: z.string().nullish(),
								AddressLine3: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								PostalCode: z.string(),
								Country: z.string(),
							})
							.nullish(),
						AlternateAddress: z
							.looseObject({
								AddressLine1: z.string(),
								AddressLine2: z.string().nullish(),
								AddressLine3: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								PostalCode: z.string(),
								Country: z.string(),
							})
							.nullish(),
						MailingPreference: z.string().nullish(),
					}),
				)
				.nullish(),
			Rent: z
				.looseObject({
					Cycle: z.string(),
					Charges: z.array(
						z.looseObject({
							Amount: z.number(),
							GlAccountId: identifier,
							NextDueDate: z.string(),
							Memo: z.string().nullish(),
						}),
					),
				})
				.nullish(),
			SecurityDeposit: z
				.looseObject({ DueDate: z.string(), Amount: z.number() })
				.nullish(),
			ProratedFirstMonthRent: z.number().nullish(),
			ProratedLastMonthRent: z.number().nullish(),
		}),
	}),
	'leaseTransactions.getLeaseLedgers': z.strictObject({
		transactiondatefrom: z.string().optional(),
		transactiondateto: z.string().optional(),
		transactiontypes: z.array(z.string()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		leaseId: segment,
	}),
	'rentalProperties.list': z.strictObject({
		location: z.string().optional(),
		types: z.array(z.string()).optional(),
		subtypes: z.array(z.string()).optional(),
		status: z.string().optional(),
		rentalownerids: z.array(z.number()).optional(),
		propertyids: z.array(z.number()).optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'rentalProperties.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			StructureDescription: z.string().nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			RentalSubType: z.string(),
			RentalOwnerIds: z.array(identifier).nullish(),
			OperatingBankAccountId: identifier,
			PropertyManagerId: identifier.nullish(),
			Reserve: z.number().nullish(),
			YearBuilt: z.number().nullish(),
			Units: z
				.array(
					z.looseObject({
						UnitNumber: z.string(),
						UnitSize: z.number().nullish(),
						MarketRent: z.number().nullish(),
						Address: z.looseObject({
							AddressLine1: z.string(),
							AddressLine2: z.string().nullish(),
							AddressLine3: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							PostalCode: z.string(),
							Country: z.string(),
						}),
						UnitBedrooms: z.string().nullish(),
						UnitBathrooms: z.string().nullish(),
						Description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'listings.list': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'administration.listUsers': z.strictObject({
		roleids: z.array(z.number()).optional(),
		usertypes: z.array(z.string()).optional(),
		status: z.string().optional(),
		name: z.string().optional(),
		email: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'applicationTransactions.getLeaseLedgerTransaction': z.strictObject({
		applicationId: segment,
		transactionId: segment,
	}),
	'associations.get': z.strictObject({ associationId: segment }),
	'associations.update': z.strictObject({
		associationId: segment,
		body: z.strictObject({
			Name: z.string(),
			Description: z.string().nullish(),
			YearBuilt: z.number().nullish(),
			OperatingBankAccountId: identifier,
			Reserve: z.number().nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			PropertyManagerId: identifier.nullish(),
			FiscalYearEndDay: z.number(),
			FiscalYearEndMonth: z.number(),
		}),
	}),
	'committees.get': z.strictObject({
		associationId: segment,
		committeeId: segment,
	}),
	'ownershipAccountTransactions.get': z.strictObject({
		ownershipAccountId: segment,
		transactionId: segment,
	}),
	'architecturalRequests.get': z.strictObject({
		architecturalRequestId: segment,
	}),
	'files.get': z.strictObject({ fileId: segment }),
	'files.update': z.strictObject({
		fileId: segment,
		body: z.strictObject({
			Title: z.string(),
			Description: z.string().nullish(),
			CategoryId: identifier,
		}),
	}),
	'leases.get': z.strictObject({ leaseId: segment }),
	'leases.update': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			LeaseType: z.string(),
			UnitId: identifier,
			LeaseFromDate: z.string(),
			LeaseToDate: z.string().nullish(),
			IsEvictionPending: z.boolean(),
			AutomaticallyMoveOutTenants: z.boolean().nullish(),
		}),
	}),
	'leaseTransactions.getLeaseLedgerTransaction': z.strictObject({
		leaseId: segment,
		transactionId: segment,
	}),
	'rentalProperties.get': z.strictObject({ propertyId: segment }),
	'rentalProperties.update': z.strictObject({
		propertyId: segment,
		body: z.strictObject({
			Name: z.string(),
			StructureDescription: z.string().nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			RentalSubType: z.string(),
			OperatingBankAccountId: identifier,
			PropertyManagerId: identifier.nullish(),
			Reserve: z.number().nullish(),
			YearBuilt: z.number().nullish(),
		}),
	}),
	'listings.getForUnit': z.strictObject({ unitId: segment }),
	'listings.upsert': z.strictObject({
		unitId: segment,
		body: z.strictObject({
			Rent: z.number(),
			Deposit: z.number().nullish(),
			LeaseTerms: z.string().nullish(),
			AvailableDate: z.string(),
			ContactId: identifier.nullish(),
			IsManagedExternally: z.boolean(),
		}),
	}),
	'listings.delistUnit': z.strictObject({ unitId: segment }),
	'administration.getUser': z.strictObject({ userId: segment }),
	'applicationTransactions.getApplicationOutstandingBalances': z.strictObject({
		applicationstatuses: z.array(z.string()).optional(),
		applicationids: z.array(z.number()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'architecturalRequests.getFilesHistoryPaged': z.strictObject({
		ids: z.array(identifier).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		architecturalRequestId: segment,
	}),
	'ownershipAccountTransactions.getOwnershipAccountOutstandingBalances':
		z.strictObject({
			associationid: z.number().optional(),
			ownershipaccountstatuses: z.array(z.string()).optional(),
			ownershipaccountids: z.array(z.number()).optional(),
			pastdueemail: z.string().optional(),
			balanceduration: z.string().optional(),
			orderby: z.string().optional(),
			offset: z.number().optional(),
			limit: z.number().optional(),
		}),
	'associationUnits.list': z.strictObject({
		associationids: z.array(z.number()).optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'associationUnits.create': z.strictObject({
		body: z.strictObject({
			UnitNumber: z.string(),
			AssociationId: identifier,
			UnitSize: z.number().nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			UnitBedrooms: z.string().nullish(),
			UnitBathrooms: z.string().nullish(),
		}),
	}),
	'inventoryAndAssets.createInventoryAsset': z.strictObject({
		body: z.strictObject({
			EntityType: z.string(),
			Name: z.string(),
			CategoryId: identifier,
			Make: z.string().nullish(),
			Model: z.string().nullish(),
			Description: z.string().nullish(),
			ItemType: z.string(),
			EntityId: identifier,
			UnitId: identifier.nullish(),
			InventoryStorageId: identifier.nullish(),
			Status: z.string(),
			ItemId: identifier.nullish(),
			SerialNumber: z.string().nullish(),
			WarrantyEndDate: z.string().nullish(),
			Quantity: z.number().nullish(),
			MinimumQuantityInStorage: z.number().nullish(),
		}),
	}),
	'leaseTransactions.getLeaseOutstandingBalances': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		leasestatuses: z.array(z.string()).optional(),
		leaseids: z.array(z.number()).optional(),
		pastdueemail: z.string().optional(),
		balanceduration: z.string().optional(),
		evictionstatus: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'listings.listContacts': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'listings.createContact': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			Email: z.string().nullish(),
			PhoneNumber: z.string().nullish(),
			Website: z.string().nullish(),
		}),
	}),
	'administration.listUserRoles': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'applicationTransactions.getApplicationCharges': z.strictObject({
		chargeids: z.array(z.number()).optional(),
		transactiondatefrom: z.string().optional(),
		transactiondateto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		applicationId: segment,
	}),
	'applicationTransactions.createApplicationLedgerCharge': z.strictObject({
		applicationId: segment,
		body: z.strictObject({
			Date: z.string(),
			Memo: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						Amount: z.number(),
						GLAccountId: identifier,
						Memo: z.string().nullish(),
						ReferenceNumber: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'ownershipAccountTransactions.listOwnershipAccountCharges': z.strictObject({
		transactiondatefrom: z.string().optional(),
		transactiondateto: z.string().optional(),
		billids: z.array(z.number()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		ownershipAccountId: segment,
	}),
	'ownershipAccountTransactions.createCharge': z.strictObject({
		ownershipAccountId: segment,
		body: z.strictObject({
			Date: z.string(),
			Memo: z.string().nullish(),
			BillId: identifier.nullish(),
			Lines: z.array(
				z.looseObject({ Amount: z.number(), GlAccountId: identifier }),
			),
		}),
	}),
	'associationUnits.get': z.strictObject({ unitId: segment }),
	'associationUnits.update': z.strictObject({
		unitId: segment,
		body: z.strictObject({
			UnitNumber: z.string(),
			UnitSize: z.number().nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			UnitBedrooms: z.string().nullish(),
			UnitBathrooms: z.string().nullish(),
		}),
	}),
	'files.getDownloadUrl': z.strictObject({ fileId: segment }),
	'inventoryAndAssets.updateInventoryAsset': z.strictObject({
		inventoryAssetId: segment,
		body: z.strictObject({
			EntityType: z.string(),
			Name: z.string(),
			CategoryId: identifier,
			Make: z.string().nullish(),
			Model: z.string().nullish(),
			Description: z.string().nullish(),
			EntityId: identifier,
			UnitId: identifier.nullish(),
			InventoryStorageId: identifier.nullish(),
			Status: z.string(),
			ItemId: identifier.nullish(),
			SerialNumber: z.string().nullish(),
			WarrantyEndDate: z.string().nullish(),
			Quantity: z.number().nullish(),
			MinimumQuantityInStorage: z.number().nullish(),
		}),
	}),
	'inventoryAndAssets.getInventoryAsset': z.strictObject({
		inventoryAssetId: segment,
	}),
	'inventoryAndAssets.deleteInventoryAsset': z.strictObject({
		inventoryAssetId: segment,
	}),
	'leaseTransactions.listCharges': z.strictObject({
		transactiondatefrom: z.string().optional(),
		transactiondateto: z.string().optional(),
		billids: z.array(z.number()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		leaseId: segment,
	}),
	'leaseTransactions.createCharge': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			Date: z.string().nullish(),
			Memo: z.string().nullish(),
			BillId: identifier.nullish(),
			Lines: z
				.array(
					z.looseObject({
						Amount: z.number(),
						GLAccountId: identifier,
						ReferenceNumber: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'listings.getContact': z.strictObject({ listingContactId: segment }),
	'listings.updateContact': z.strictObject({
		listingContactId: segment,
		body: z.strictObject({
			Name: z.string(),
			Email: z.string().nullish(),
			PhoneNumber: z.string().nullish(),
			Website: z.string().nullish(),
		}),
	}),
	'administration.getUserRole': z.strictObject({ userRoleId: segment }),
	'applicationTransactions.getApplicationLedgerCharge': z.strictObject({
		applicationId: segment,
		transactionId: segment,
	}),
	'applicationTransactions.updateApplicationLedgerCharge': z.strictObject({
		applicationId: segment,
		transactionId: segment,
		body: z.strictObject({
			Date: z.string(),
			Memo: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						Amount: z.number(),
						GLAccountId: identifier,
						Memo: z.string().nullish(),
						ReferenceNumber: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'ownershipAccounts.list': z.strictObject({
		ids: z.array(identifier).optional(),
		associationids: z.array(z.number()).optional(),
		unitorowner: z.string().optional(),
		datefrom: z.string().optional(),
		dateto: z.string().optional(),
		status: z.array(z.string()).optional(),
		delinquencystatuses: z.array(z.string()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'ownershipAccounts.createAssociation': z.strictObject({
		body: z.strictObject({
			UnitId: identifier,
			DateOfPurchase: z.string(),
			AssociationFee: z.number().nullish(),
			RecurringFrequency: z.string().nullish(),
			AssociationOwnerIds: z.array(identifier).nullish(),
			AssociationOwners: z
				.array(
					z.looseObject({
						FirstName: z.string(),
						LastName: z.string(),
						PrimaryAddress: z.looseObject({
							AddressLine1: z.string(),
							AddressLine2: z.string().nullish(),
							AddressLine3: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							PostalCode: z.string(),
							Country: z.string(),
						}),
						AlternateAddress: z
							.looseObject({
								AddressLine1: z.string(),
								AddressLine2: z.string().nullish(),
								AddressLine3: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								PostalCode: z.string(),
								Country: z.string(),
							})
							.nullish(),
						BoardMemberTerm: z
							.looseObject({
								BoardPositionType: z.string(),
								StartDate: z.string().nullish(),
								EndDate: z.string().nullish(),
							})
							.nullish(),
						IsOwnerOccupied: z.boolean(),
						Email: z.string().nullish(),
						AlternateEmail: z.string().nullish(),
						PhoneNumbers: z
							.looseObject({
								Home: z.string().nullish(),
								Work: z.string().nullish(),
								Mobile: z.string().nullish(),
								Fax: z.string().nullish(),
							})
							.nullish(),
						DateOfBirth: z.string().nullish(),
						EmergencyContact: z
							.looseObject({
								Name: z.string().nullish(),
								RelationshipDescription: z.string().nullish(),
								Phone: z.string().nullish(),
								Email: z.string().nullish(),
							})
							.nullish(),
						Comment: z.string().nullish(),
						MailingPreference: z.string().nullish(),
						TaxId: identifier.nullish(),
					}),
				)
				.nullish(),
			SendWelcomeEmail: z.boolean(),
			ReplaceExistingOwnershipAccount: z.boolean(),
		}),
	}),
	'ownershipAccountTransactions.getOwnershipAccountCharge': z.strictObject({
		ownershipAccountId: segment,
		chargeId: segment,
	}),
	'ownershipAccountTransactions.updateOwnershipAccountCharge': z.strictObject({
		ownershipAccountId: segment,
		chargeId: segment,
		body: z.strictObject({
			Date: z.string(),
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					Amount: z.number(),
					GLAccountId: identifier,
					ReferenceNumber: z.string().nullish(),
				}),
			),
		}),
	}),
	'leaseTransactions.getCharge': z.strictObject({
		leaseId: segment,
		chargeId: segment,
	}),
	'leaseTransactions.updateLeaseCharge': z.strictObject({
		leaseId: segment,
		chargeId: segment,
		body: z.strictObject({
			Date: z.string(),
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					Amount: z.number(),
					GLAccountId: identifier,
					ReferenceNumber: z.string().nullish(),
				}),
			),
		}),
	}),
	'leases.getMoveOutInformation': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		leaseId: segment,
	}),
	'leases.createMoveOutData': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			TenantId: identifier,
			MoveOutDate: z.string(),
			NoticeGivenDate: z.string().nullish(),
		}),
	}),
	'rentalProperties.inactivate': z.strictObject({ propertyId: segment }),
	'inventoryAndAssets.getAssetServiceHistory': z.strictObject({
		offset: z.number().optional(),
		limit: z.number().optional(),
		inventoryAssetId: segment,
	}),
	'inventoryAndAssets.createAssetServiceHistory': z.strictObject({
		inventoryAssetId: segment,
		body: z.strictObject({
			EventType: z.string().nullish(),
			EventDate: z.string().nullish(),
			Details: z.string().nullish(),
		}),
	}),
	'ownershipAccounts.get': z.strictObject({ ownershipAccountId: segment }),
	'ownershipAccounts.updateAssociation': z.strictObject({
		ownershipAccountId: segment,
		body: z.strictObject({ DateOfPurchase: z.string() }),
	}),
	'leases.getMoveOutData': z.strictObject({
		leaseId: segment,
		tenantId: segment,
	}),
	'leases.undoTenantMoveout': z.strictObject({
		leaseId: segment,
		tenantId: segment,
	}),
	'rentalProperties.reactivate': z.strictObject({ propertyId: segment }),
	'inventoryAndAssets.getAssetServiceHistoryById': z.strictObject({
		inventoryAssetId: segment,
		assetServiceHistoryId: segment,
	}),
	'associationOwners.list': z.strictObject({
		name: z.string().optional(),
		phone: z.string().optional(),
		email: z.string().optional(),
		associationids: z.array(z.number()).optional(),
		statuses: z.array(z.string()).optional(),
		createddatetimeto: z.string().optional(),
		createddatetimefrom: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'associationOwners.create': z.strictObject({
		body: z.strictObject({
			OwnershipAccountId: identifier,
			SendWelcomeEmail: z.boolean(),
			PrimaryAddress: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			AlternateAddress: z
				.looseObject({
					AddressLine1: z.string(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string(),
					Country: z.string(),
				})
				.nullish(),
			FirstName: z.string(),
			LastName: z.string(),
			BoardMemberTerm: z
				.looseObject({
					BoardPositionType: z.string(),
					StartDate: z.string().nullish(),
					EndDate: z.string().nullish(),
				})
				.nullish(),
			IsOwnerOccupied: z.boolean(),
			Email: z.string().nullish(),
			AlternateEmail: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			DateOfBirth: z.string().nullish(),
			EmergencyContact: z
				.looseObject({
					Name: z.string().nullish(),
					RelationshipDescription: z.string().nullish(),
					Phone: z.string().nullish(),
					Email: z.string().nullish(),
				})
				.nullish(),
			Comment: z.string().nullish(),
			MailingPreference: z.string().nullish(),
			TaxId: identifier.nullish(),
		}),
	}),
	'ownershipAccountTransactions.createOwnershipAccountLedgerPayment':
		z.strictObject({
			ownershipAccountId: segment,
			body: z.strictObject({
				Date: z.string(),
				PaymentMethod: z.string(),
				PayeeUserId: identifier.nullish(),
				Memo: z.string().nullish(),
				ReferenceNumber: z.string().nullish(),
				SendEmailReceipt: z.boolean(),
				Lines: z.array(
					z.looseObject({ Amount: z.number(), GLAccountId: identifier }),
				),
			}),
		}),
	'rentalProperties.getPreferredVendors': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		propertyId: segment,
	}),
	'rentalProperties.updatePreferredVendors': z.strictObject({
		propertyId: segment,
		body: z.strictObject({ VendorIds: z.array(identifier) }),
	}),
	'applicationTransactions.createApplicationLedgerPayment': z.strictObject({
		applicationId: segment,
		body: z.strictObject({
			Date: z.string(),
			PaymentMethod: z.string(),
			Memo: z.string().nullish(),
			ReferenceNumber: z.string().nullish(),
			SendEmailReceipt: z.boolean(),
			Lines: z.array(
				z.looseObject({ Amount: z.number(), GLAccountId: identifier }),
			),
		}),
	}),
	'associationOwners.get': z.strictObject({ ownerId: segment }),
	'associationOwners.update': z.strictObject({
		ownerId: segment,
		body: z.strictObject({
			FirstName: z.string(),
			LastName: z.string(),
			PrimaryAddress: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			AlternateAddress: z
				.looseObject({
					AddressLine1: z.string(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string(),
					Country: z.string(),
				})
				.nullish(),
			Email: z.string().nullish(),
			AlternateEmail: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			EmergencyContact: z
				.looseObject({
					Name: z.string().nullish(),
					RelationshipDescription: z.string().nullish(),
					Phone: z.string().nullish(),
					Email: z.string().nullish(),
				})
				.nullish(),
			Comment: z.string().nullish(),
			MailingPreference: z.string().nullish(),
			TaxId: identifier.nullish(),
		}),
	}),
	'ownershipAccountTransactions.createOwnershipAccountAutoAllocatedPayment':
		z.strictObject({
			ownershipAccountId: segment,
			body: z.strictObject({
				Date: z.string(),
				PaymentMethod: z.string(),
				PayeeUserId: identifier.nullish(),
				Memo: z.string().nullish(),
				ReferenceNumber: z.string().nullish(),
				SendEmailReceipt: z.boolean(),
				TotalAmount: z.number(),
			}),
		}),
	'leaseTransactions.createPayment': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			Date: z.string(),
			PaymentMethod: z.string(),
			PayeeUserId: identifier.nullish(),
			Memo: z.string().nullish(),
			ReferenceNumber: z.string().nullish(),
			SendEmailReceipt: z.boolean(),
			Lines: z.array(
				z.looseObject({ Amount: z.number(), GLAccountId: identifier }),
			),
		}),
	}),
	'applicationTransactions.createApplicationAutoAllocatedPayment':
		z.strictObject({
			applicationId: segment,
			body: z.strictObject({
				Date: z.string(),
				PaymentMethod: z.string(),
				Memo: z.string().nullish(),
				ReferenceNumber: z.string().nullish(),
				SendEmailReceipt: z.boolean(),
				TotalAmount: z.number(),
			}),
		}),
	'inventoryAndAssets.listAssetCategories': z.strictObject({
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'ownershipAccountTransactions.updateOwnershipAccountLedgerPayment':
		z.strictObject({
			ownershipAccountId: segment,
			paymentId: segment,
			body: z.strictObject({
				Date: z.string(),
				PaymentMethod: z.string(),
				PayeeUserId: identifier.nullish(),
				Memo: z.string().nullish(),
				ReferenceNumber: z.string().nullish(),
				Lines: z.array(
					z.looseObject({ Amount: z.number(), GLAccountId: identifier }),
				),
			}),
		}),
	'associationTenants.list': z.strictObject({
		name: z.string().optional(),
		phone: z.string().optional(),
		email: z.string().optional(),
		associationids: z.array(z.number()).optional(),
		statuses: z.array(z.string()).optional(),
		createddatetimeto: z.string().optional(),
		createddatetimefrom: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'associationTenants.create': z.strictObject({
		body: z.strictObject({
			FirstName: z.string(),
			LastName: z.string(),
			Email: z.string().nullish(),
			AlternateEmail: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			DateOfBirth: z.string().nullish(),
			Comment: z.string().nullish(),
			EmergencyContact: z
				.looseObject({
					Name: z.string().nullish(),
					RelationshipDescription: z.string().nullish(),
					Phone: z.string().nullish(),
					Email: z.string().nullish(),
				})
				.nullish(),
			PrimaryAddress: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			AlternateAddress: z
				.looseObject({
					AddressLine1: z.string(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string(),
					Country: z.string(),
				})
				.nullish(),
			MoveInDate: z.string().nullish(),
			MoveOutDate: z.string().nullish(),
			OwnershipAccountId: identifier,
		}),
	}),
	'leaseTransactions.createLeaseAutoAllocatedPayment': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			Date: z.string(),
			PaymentMethod: z.string(),
			PayeeUserId: identifier.nullish(),
			Memo: z.string().nullish(),
			ReferenceNumber: z.string().nullish(),
			SendEmailReceipt: z.boolean(),
			TotalAmount: z.number(),
		}),
	}),
	'leases.getNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		leaseId: segment,
	}),
	'leases.createNote': z.strictObject({
		leaseId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'applicationTransactions.updateApplicationLedgerPayment': z.strictObject({
		applicationId: segment,
		transactionId: segment,
		body: z.strictObject({
			Date: z.string(),
			PaymentMethod: z.string(),
			Memo: z.string().nullish(),
			ReferenceNumber: z.string().nullish(),
			Lines: z.array(
				z.looseObject({ Amount: z.number(), GLAccountId: identifier }),
			),
		}),
	}),
	'ownershipAccountTransactions.createOwnershipAccountCredit': z.strictObject({
		ownershipAccountId: segment,
		body: z.strictObject({
			Date: z.string(),
			Memo: z.string().nullish(),
			CreditType: z.string(),
			OffsettingGLAccountId: identifier.nullish(),
			Lines: z.array(
				z.looseObject({ Amount: z.number(), GlAccountId: identifier }),
			),
		}),
	}),
	'associationTenants.get': z.strictObject({ tenantId: segment }),
	'associationTenants.update': z.strictObject({
		tenantId: segment,
		body: z.strictObject({
			FirstName: z.string(),
			LastName: z.string(),
			Email: z.string().nullish(),
			AlternateEmail: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			DateOfBirth: z.string().nullish(),
			Comment: z.string().nullish(),
			EmergencyContact: z
				.looseObject({
					Name: z.string().nullish(),
					RelationshipDescription: z.string().nullish(),
					Phone: z.string().nullish(),
					Email: z.string().nullish(),
				})
				.nullish(),
			PrimaryAddress: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			AlternateAddress: z
				.looseObject({
					AddressLine1: z.string(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string(),
					Country: z.string(),
				})
				.nullish(),
			MoveOutDate: z.string().nullish(),
		}),
	}),
	'inventoryAndAssets.getInventoryStorages': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'leases.getNote': z.strictObject({ leaseId: segment, noteId: segment }),
	'leases.updateNote': z.strictObject({
		leaseId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'leaseTransactions.updateLeaseLedgerPayment': z.strictObject({
		leaseId: segment,
		paymentId: segment,
		body: z.strictObject({
			Date: z.string(),
			PaymentMethod: z.string(),
			PayeeUserId: identifier.nullish(),
			Memo: z.string().nullish(),
			ReferenceNumber: z.string().nullish(),
			Lines: z.array(
				z.looseObject({ Amount: z.number(), GLAccountId: identifier }),
			),
		}),
	}),
	'leaseTransactions.createLeaseReversePayment': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			PaymentTransactionId: identifier,
			NSFCharge: z
				.looseObject({ GLAccountId: identifier, TotalAmount: z.number() })
				.nullish(),
			BankFee: z
				.looseObject({ GLAccountId: identifier, TotalAmount: z.number() })
				.nullish(),
		}),
	}),
	'applicationTransactions.createApplicationLedgerReversePayment':
		z.strictObject({
			applicationId: segment,
			body: z.strictObject({
				EntryDate: z.string(),
				PaymentTransactionId: identifier,
				NSFCharge: z
					.looseObject({ GLAccountId: identifier, TotalAmount: z.number() })
					.nullish(),
				BankFee: z
					.looseObject({ GLAccountId: identifier, TotalAmount: z.number() })
					.nullish(),
				DepositTrustAccountBankFee: z
					.looseObject({ GLAccountId: identifier, TotalAmount: z.number() })
					.nullish(),
			}),
		}),
	'ownershipAccountTransactions.getOwnershipAccountRefund': z.strictObject({
		ownershipAccountId: segment,
		refundId: segment,
	}),
	'leaseTransactions.getLeaseLedgerRefund': z.strictObject({
		leaseId: segment,
		refundId: segment,
	}),
	'applicationTransactions.getApplicationLedgerRefund': z.strictObject({
		applicationId: segment,
		transactionId: segment,
	}),
	'ownershipAccountTransactions.createOwnershipAccountRefund': z.strictObject({
		ownershipAccountId: segment,
		body: z.strictObject({
			Date: z.string(),
			PayeeUserIds: z.array(identifier),
			Memo: z.string().nullish(),
			CheckNumber: z.string().nullish(),
			BankAccountId: identifier,
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			Lines: z.array(
				z.looseObject({ Amount: z.number(), GLAccountId: identifier }),
			),
		}),
	}),
	'leaseTransactions.createLeaseLedgerRefund': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			Date: z.string(),
			PayeeUserIds: z.array(identifier),
			Memo: z.string().nullish(),
			CheckNumber: z.string().nullish(),
			BankAccountId: identifier,
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			Lines: z.array(
				z.looseObject({ Amount: z.number(), GLAccountId: identifier }),
			),
		}),
	}),
	'applicationTransactions.createApplicationLedgerRefund': z.strictObject({
		applicationId: segment,
		body: z.strictObject({
			Date: z.string(),
			Memo: z.string().nullish(),
			CheckNumber: z.string().nullish(),
			BankAccountId: identifier,
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			Lines: z.array(
				z.looseObject({ Amount: z.number(), GLAccountId: identifier }),
			),
		}),
	}),
	'ownershipAccountTransactions.createOwnershipAccountDepositWithholding':
		z.strictObject({
			ownershipAccountId: segment,
			body: z.strictObject({
				EntryDate: z.string(),
				DepositLiabilityGLAccountId: identifier,
				Memo: z.string().nullish(),
				Lines: z
					.array(z.looseObject({ Amount: z.number(), GLAccountId: identifier }))
					.nullish(),
			}),
		}),
	'leaseTransactions.createLeaseCredit': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			Date: z.string(),
			Memo: z.string().nullish(),
			CreditType: z.string(),
			OffsettingGLAccountId: identifier.nullish(),
			Lines: z.array(
				z.looseObject({ Amount: z.number(), GlAccountId: identifier }),
			),
		}),
	}),
	'leases.listRenewalsForAllProperties': z.strictObject({
		propertyids: z.array(z.number()).optional(),
		rentalownerids: z.array(z.number()).optional(),
		esignaturestatuses: z.array(z.string()),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'ownershipAccountTransactions.updateOwnershipAccountDepositWithholding':
		z.strictObject({
			ownershipAccountId: segment,
			depositId: segment,
			body: z.strictObject({
				EntryDate: z.string(),
				DepositLiabilityGLAccountId: identifier,
				Memo: z.string().nullish(),
				Lines: z
					.array(z.looseObject({ Amount: z.number(), GLAccountId: identifier }))
					.nullish(),
			}),
		}),
	'leaseTransactions.createLeaseLedgerDepositWithholding': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			DepositLiabilityGLAccountId: identifier,
			Memo: z.string().nullish(),
			Lines: z
				.array(z.looseObject({ Amount: z.number(), GLAccountId: identifier }))
				.nullish(),
		}),
	}),
	'leases.listRenewals': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		leaseId: segment,
	}),
	'leases.createRenewal': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			LeaseType: z.string(),
			LeaseToDate: z.string().nullish(),
			AutomaticallyMoveOutTenants: z.boolean().nullish(),
			Rent: z.looseObject({
				Cycle: z.string(),
				Charges: z.array(
					z.looseObject({
						Amount: z.number(),
						GlAccountId: identifier,
						NextDueDate: z.string(),
						Memo: z.string().nullish(),
					}),
				),
			}),
			Cosigners: z
				.array(
					z.looseObject({
						FirstName: z.string(),
						LastName: z.string(),
						Email: z.string().nullish(),
						AlternateEmail: z.string().nullish(),
						PhoneNumbers: z
							.looseObject({
								Home: z.string().nullish(),
								Work: z.string().nullish(),
								Mobile: z.string().nullish(),
								Fax: z.string().nullish(),
							})
							.nullish(),
						Address: z
							.looseObject({
								AddressLine1: z.string(),
								AddressLine2: z.string().nullish(),
								AddressLine3: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								PostalCode: z.string(),
								Country: z.string(),
							})
							.nullish(),
						AlternateAddress: z
							.looseObject({
								AddressLine1: z.string(),
								AddressLine2: z.string().nullish(),
								AddressLine3: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								PostalCode: z.string(),
								Country: z.string(),
							})
							.nullish(),
						MailingPreference: z.string().nullish(),
					}),
				)
				.nullish(),
			TenantIds: z.array(identifier).nullish(),
			Tenants: z
				.array(
					z.looseObject({
						FirstName: z.string(),
						LastName: z.string(),
						Email: z.string().nullish(),
						AlternateEmail: z.string().nullish(),
						PhoneNumbers: z
							.looseObject({
								Home: z.string().nullish(),
								Work: z.string().nullish(),
								Mobile: z.string().nullish(),
								Fax: z.string().nullish(),
							})
							.nullish(),
						DateOfBirth: z.string().nullish(),
						Comment: z.string().nullish(),
						TaxId: identifier.nullish(),
						EmergencyContact: z
							.looseObject({
								Name: z.string().nullish(),
								RelationshipDescription: z.string().nullish(),
								Phone: z.string().nullish(),
								Email: z.string().nullish(),
							})
							.nullish(),
						Address: z.looseObject({
							AddressLine1: z.string(),
							AddressLine2: z.string().nullish(),
							AddressLine3: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							PostalCode: z.string(),
							Country: z.string(),
						}),
						AlternateAddress: z
							.looseObject({
								AddressLine1: z.string(),
								AddressLine2: z.string().nullish(),
								AddressLine3: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								PostalCode: z.string(),
								Country: z.string(),
							})
							.nullish(),
						MailingPreference: z.string().nullish(),
					}),
				)
				.nullish(),
			SendWelcomeEmail: z.boolean(),
			RecurringChargesToStop: z.array(z.number()).nullish(),
			RecurringChargesToCreate: z
				.array(
					z.looseObject({
						GLAccountId: identifier,
						Amount: z.number(),
						Memo: z.string().nullish(),
						FirstOccurrenceDate: z.string(),
						PostDaysInAdvance: z.number(),
						Frequency: z.string(),
						Duration: z.string().nullish(),
						NumberOfOccurrences: z.number().nullish(),
					}),
				)
				.nullish(),
			RecurringChargesToUpdate: z
				.array(
					z.looseObject({
						Id: identifier,
						GLAccountId: identifier,
						Amount: z.number(),
						Memo: z.string().nullish(),
						FirstOccurrenceDate: z.string(),
						PostDaysInAdvance: z.number(),
						Frequency: z.string(),
						Duration: z.string().nullish(),
						NumberOfOccurrences: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'ownershipAccountTransactions.getAssociationRecurringTransaction':
		z.strictObject({
			orderby: z.string().optional(),
			offset: z.number().optional(),
			limit: z.number().optional(),
			ownershipAccountId: segment,
		}),
	'leaseTransactions.updateDepositWithholding': z.strictObject({
		leaseId: segment,
		depositId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			DepositLiabilityGLAccountId: identifier,
			Memo: z.string().nullish(),
			Lines: z
				.array(z.looseObject({ Amount: z.number(), GLAccountId: identifier }))
				.nullish(),
		}),
	}),
	'leases.getRenewal': z.strictObject({ leaseId: segment, renewalId: segment }),
	'leaseTransactions.getLeaseRecurringTransactions': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		leaseId: segment,
	}),
	'account.get': z.strictObject({}),
	'administration.getAccountingLockPeriodSettings': z.strictObject({}),
	'administration.getGlobalPartialPaymentSettings': z.strictObject({}),
	'administration.patchGlobalPartialPaymentSettings': z.strictObject({
		body: z
			.array(
				z.strictObject({
					op: z.string(),
					path: z.string(),
					from: z.string().optional(),
					value: z.json().optional(),
				}),
			)
			.min(1),
	}),
	'applicants.list': z.strictObject({
		entityid: z.number().optional(),
		entitytype: z.string().optional(),
		applicationstatuses: z.array(z.string()).optional(),
		unitids: z.array(z.number()).optional(),
		name: z.string().optional(),
		email: z.string().optional(),
		applicationsubmittedstartdate: z.string().optional(),
		applicationsubmittedenddate: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'applicants.create': z.strictObject({
		body: z.strictObject({
			UnitId: identifier.nullish(),
			FirstName: z.string(),
			LastName: z.string(),
			Email: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			SendRentalApplicationEmail: z.literal(false).default(false),
		}),
	}),
	'applicants.get': z.strictObject({ applicantId: segment }),
	'applicants.update': z.strictObject({
		applicantId: segment,
		body: z.strictObject({
			UnitId: identifier.nullish(),
			FirstName: z.string(),
			LastName: z.string(),
			Email: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'applicants.getApplications': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		applicantId: segment,
	}),
	'applicants.getApplication': z.strictObject({
		applicantId: segment,
		applicationId: segment,
	}),
	'applicants.updateApplication': z.strictObject({
		applicantId: segment,
		applicationId: segment,
		body: z.strictObject({ ApplicationStatus: z.string() }),
	}),
	'applicants.listNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		applicantId: segment,
	}),
	'applicants.createNote': z.strictObject({
		applicantId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'applicants.getNote': z.strictObject({
		applicantId: segment,
		noteId: segment,
	}),
	'applicants.getGroups': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		applicationgroupstatuses: z.array(z.string()).optional(),
		unitids: z.array(z.number()).optional(),
		name: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'applicants.createGroup': z.strictObject({
		body: z.strictObject({
			UnitId: identifier.nullish(),
			ApplicantIds: z.array(identifier),
		}),
	}),
	'applicants.getGroup': z.strictObject({ applicantGroupId: segment }),
	'applicants.updateGroup': z.strictObject({
		applicantGroupId: segment,
		body: z.strictObject({
			UnitId: identifier.nullish(),
			ApplicantGroupStatus: z.string(),
			ApplicantIds: z.array(identifier),
		}),
	}),
	'applicants.getGroupNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		applicantGroupId: segment,
	}),
	'applicants.createApplicationGroupNote': z.strictObject({
		applicantGroupId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'applicants.getGroupNote': z.strictObject({
		applicantGroupId: segment,
		noteId: segment,
	}),
	'applicants.updateApplicationGroupNote': z.strictObject({
		applicantGroupId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'boardMembers.listAssociation': z.strictObject({
		statuses: z.array(z.string()).optional(),
		boardpositiontypes: z.array(z.string()).optional(),
		createddatetimeto: z.string().optional(),
		createddatetimefrom: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		associationId: segment,
	}),
	'boardMembers.create': z.strictObject({
		associationId: segment,
		body: z.strictObject({
			AssociationOwnerId: identifier,
			BoardPositionType: z.string(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
		}),
	}),
	'boardMembers.getAssociation': z.strictObject({
		associationId: segment,
		boardMemberId: segment,
	}),
	'boardMembers.update': z.strictObject({
		associationId: segment,
		boardMemberId: segment,
		body: z.strictObject({
			BoardPositionType: z.string(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
		}),
	}),
	'boardMembers.delete': z.strictObject({
		associationId: segment,
		boardMemberId: segment,
	}),
	'associations.getEPaySettings': z.strictObject({ associationId: segment }),
	'associations.updateEPaySettings': z.strictObject({
		associationId: segment,
		body: z.strictObject({
			EFTPayments: z.looseObject({ PaymentsEnabled: z.boolean() }),
			CreditCardPayments: z.looseObject({ PaymentsEnabled: z.boolean() }),
			OfflinePayments: z.looseObject({
				DisplayInfoInResidentCenter: z.boolean(),
				DisplayCompanyAddress: z.boolean(),
				PaymentInstructions: z.string().nullish(),
			}),
		}),
	}),
	'associations.inactivate': z.strictObject({ associationId: segment }),
	'associationMeterReadings.getMeterReadingsForAssociation': z.strictObject({
		readingdatefrom: z.string(),
		readingdateto: z.string(),
		metertypes: z.array(z.string()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		associationId: segment,
	}),
	'associationMeterReadings.deleteMeterReadingDetailsForAssociation':
		z.strictObject({
			readingdate: z.string(),
			metertype: z.string(),
			associationId: segment,
		}),
	'associationMeterReadings.getDetails': z.strictObject({
		readingdate: z.string(),
		metertype: z.string(),
		associationId: segment,
	}),
	'associationMeterReadings.upsertDetails': z.strictObject({
		readingdate: z.string().optional(),
		metertype: z.string().optional(),
		associationId: segment,
		body: z.strictObject({
			ReadingDate: z.string(),
			MeterType: z.string(),
			Details: z.array(
				z.looseObject({
					Id: identifier.nullish(),
					UnitId: identifier,
					PriorValue: z.number(),
					Value: z.number(),
				}),
			),
		}),
	}),
	'associations.getNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		associationId: segment,
	}),
	'associations.createNote': z.strictObject({
		associationId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'associations.getNote': z.strictObject({
		associationId: segment,
		noteId: segment,
	}),
	'associations.updateNote': z.strictObject({
		associationId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'associations.reactivate': z.strictObject({ associationId: segment }),
	'associations.getPreferredVendors': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		associationId: segment,
	}),
	'associations.updatePreferredVendors': z.strictObject({
		associationId: segment,
		body: z.strictObject({ VendorIds: z.array(identifier) }),
	}),
	'associations.getBankLockBoxData': z.strictObject({
		associationids: z.array(z.number()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'associationOwners.getNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		ownerId: segment,
	}),
	'associationOwners.createNote': z.strictObject({
		ownerId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'associationOwners.getNote': z.strictObject({
		ownerId: segment,
		noteId: segment,
	}),
	'associationOwners.updateNote': z.strictObject({
		ownerId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'associationOwners.getUnitOccupancyStatuses': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		ownerId: segment,
	}),
	'associationOwners.getUnitOccupancyStatusesById': z.strictObject({
		ownerId: segment,
		unitId: segment,
	}),
	'associationOwners.updateOccupancyStatus': z.strictObject({
		ownerId: segment,
		unitId: segment,
		body: z.strictObject({ IsOccupied: z.boolean() }),
	}),
	'ownershipAccounts.getAssociationNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		ownershipAccountId: segment,
	}),
	'ownershipAccounts.createAssociationNote': z.strictObject({
		ownershipAccountId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'ownershipAccounts.getAssociationNote': z.strictObject({
		ownershipAccountId: segment,
		noteId: segment,
	}),
	'ownershipAccounts.updateAssociationNote': z.strictObject({
		ownershipAccountId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'ownershipAccounts.getPartialPaymentSettings': z.strictObject({
		ownershipAccountId: segment,
	}),
	'ownershipAccounts.patchPartialPayment': z.strictObject({
		ownershipAccountId: segment,
		body: z
			.array(
				z.strictObject({
					op: z.string(),
					path: z.string(),
					from: z.string().optional(),
					value: z.json().optional(),
				}),
			)
			.min(1),
	}),
	'ownershipAccountTransactions.createOwnershipAccountsChargeRecurringTransaction':
		z.strictObject({
			ownershipAccountId: segment,
			body: z.strictObject({
				GLAccountId: identifier,
				Amount: z.number(),
				Memo: z.string().nullish(),
				FirstOccurrenceDate: z.string(),
				PostDaysInAdvance: z.number(),
				Frequency: z.string(),
				Duration: z.string().nullish(),
				NumberOfOccurrences: z.number().nullish(),
			}),
		}),
	'ownershipAccountTransactions.getOwnershipAccountsChargeRecurringTransaction':
		z.strictObject({ ownershipAccountId: segment, transactionId: segment }),
	'ownershipAccountTransactions.createOwnershipAccountCreditRecurringTransaction':
		z.strictObject({
			ownershipAccountId: segment,
			body: z.strictObject({
				CreditType: z.string(),
				OffsettingGLAccountId: identifier.nullish(),
				PostingRuleGlAccountId: identifier.nullish(),
				Lines: z
					.array(z.looseObject({ GLAccountId: identifier, Amount: z.number() }))
					.nullish(),
				PostDaysInAdvance: z.number(),
				Frequency: z.string(),
				Duration: z.string().nullish(),
				NumberOfOccurrences: z.number().nullish(),
				FirstOccurrenceDate: z.string(),
				Memo: z.string().nullish(),
			}),
		}),
	'ownershipAccountTransactions.getOwnershipAccountRecurringCredit':
		z.strictObject({ ownershipAccountId: segment, transactionId: segment }),
	'ownershipAccountTransactions.createOwnershipAccountRecurringPayment':
		z.strictObject({
			ownershipAccountId: segment,
			body: z.strictObject({
				PayerUserId: identifier.nullish(),
				PaymentMethod: z.string(),
				Lines: z
					.array(z.looseObject({ GLAccountId: identifier, Amount: z.number() }))
					.nullish(),
				Memo: z.string().nullish(),
				FirstOccurrenceDate: z.string(),
				PostDaysInAdvance: z.number(),
				Frequency: z.string(),
				Duration: z.string().nullish(),
				NumberOfOccurrences: z.number().nullish(),
			}),
		}),
	'ownershipAccountTransactions.getRecurringOwnershipAccountPayments':
		z.strictObject({ ownershipAccountId: segment, paymentId: segment }),
	'architecturalRequests.getFile': z.strictObject({
		architecturalRequestId: segment,
		fileId: segment,
	}),
	'architecturalRequests.downloadFile': z.strictObject({
		architecturalRequestId: segment,
		fileId: segment,
	}),
	'ownershipAccountTransactions.getRecurringTransactionsForAllOwnershipAccounts':
		z.strictObject({
			ownershipaccountids: z.array(z.number()).optional(),
			createddatetimefrom: z.string().optional(),
			createddatetimeto: z.string().optional(),
			lastupdatedfrom: z.string().optional(),
			lastupdatedto: z.string().optional(),
			orderby: z.string().optional(),
			offset: z.number().optional(),
			limit: z.number().optional(),
		}),
	'associationTenants.getNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		tenantId: segment,
	}),
	'associationTenants.createNote': z.strictObject({
		tenantId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'associationTenants.getNote': z.strictObject({
		tenantId: segment,
		noteId: segment,
	}),
	'associationTenants.updateNote': z.strictObject({
		tenantId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'associationUnits.getNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		unitId: segment,
	}),
	'associationUnits.createNote': z.strictObject({
		unitId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'associationUnits.getNote': z.strictObject({
		unitId: segment,
		noteId: segment,
	}),
	'associationUnits.updateNote': z.strictObject({
		unitId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'bankAccounts.list': z.strictObject({
		bankaccountstatus: z.string().optional(),
		bankname: z.string().optional(),
		routingnumbers: z.array(z.string()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'bankAccounts.create': z.strictObject({
		body: z.strictObject({
			CheckPrintingInfo: z
				.looseObject({
					EnableRemoteCheckPrinting: z.boolean().nullish(),
					EnableLocalCheckPrinting: z.boolean().nullish(),
					CheckLayoutType: z.string().nullish(),
					SignatureHeading: z.string().nullish(),
					FractionalNumber: z.string().nullish(),
					BankInformationLine1: z.string().nullish(),
					BankInformationLine2: z.string().nullish(),
					BankInformationLine3: z.string().nullish(),
					BankInformationLine4: z.string().nullish(),
					BankInformationLine5: z.string().nullish(),
					CompanyInformationLine1: z.string().nullish(),
					CompanyInformationLine2: z.string().nullish(),
					CompanyInformationLine3: z.string().nullish(),
					CompanyInformationLine4: z.string().nullish(),
					CompanyInformationLine5: z.string().nullish(),
				})
				.nullish(),
			Name: z.string(),
			Description: z.string().nullish(),
			BankAccountType: z.string(),
			Country: z.string(),
			AccountNumber: z.string().nullish(),
			RoutingNumber: z.string().nullish(),
		}),
	}),
	'bankAccounts.get': z.strictObject({ bankAccountId: segment }),
	'bankAccounts.update': z.strictObject({
		bankAccountId: segment,
		body: z.strictObject({
			CheckPrintingInfo: z.looseObject({
				EnableRemoteCheckPrinting: z.boolean(),
				EnableLocalCheckPrinting: z.boolean(),
				CheckLayoutType: z.string(),
				SignatureHeading: z.string().nullish(),
				FractionalNumber: z.string().nullish(),
				BankInformationLine1: z.string().nullish(),
				BankInformationLine2: z.string().nullish(),
				BankInformationLine3: z.string().nullish(),
				BankInformationLine4: z.string().nullish(),
				BankInformationLine5: z.string().nullish(),
				CompanyInformationLine1: z.string().nullish(),
				CompanyInformationLine2: z.string().nullish(),
				CompanyInformationLine3: z.string().nullish(),
				CompanyInformationLine4: z.string().nullish(),
				CompanyInformationLine5: z.string().nullish(),
			}),
			Name: z.string(),
			Description: z.string().nullish(),
			BankAccountType: z.string(),
			Country: z.string(),
			AccountNumber: z
				.string()
				.refine((number) => !number.includes('*'), 'Use AccountNumberUnmasked')
				.nullish(),
			RoutingNumber: z.string().nullish(),
		}),
	}),
	'bankAccounts.getChecks': z.strictObject({
		startdate: z.string(),
		enddate: z.string(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		bankAccountId: segment,
	}),
	'bankAccounts.createCheck': z.strictObject({
		bankAccountId: segment,
		body: z.strictObject({
			Payee: z.looseObject({ Id: identifier, Type: z.string() }),
			CheckNumber: z.string().nullish(),
			EntryDate: z.string(),
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					GLAccountId: identifier,
					AccountingEntity: z.looseObject({
						Id: identifier,
						AccountingEntityType: z.string(),
						UnitId: identifier.nullish(),
					}),
					Memo: z.string().nullish(),
					ReferenceNumber: z.string().nullish(),
					Amount: z.number(),
				}),
			),
		}),
	}),
	'bankAccounts.getCheck': z.strictObject({
		bankAccountId: segment,
		checkId: segment,
	}),
	'bankAccounts.updateCheck': z.strictObject({
		bankAccountId: segment,
		checkId: segment,
		body: z.strictObject({
			Payee: z.looseObject({ Id: identifier, Type: z.string() }),
			CheckNumber: z.string().nullish(),
			EntryDate: z.string(),
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					GLAccountId: identifier,
					AccountingEntity: z.looseObject({
						Id: identifier,
						AccountingEntityType: z.string(),
						UnitId: identifier.nullish(),
					}),
					Memo: z.string().nullish(),
					ReferenceNumber: z.string().nullish(),
					Amount: z.number(),
				}),
			),
		}),
	}),
	'bankAccounts.getFilesForCheck': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		bankAccountId: segment,
		checkId: segment,
	}),
	'bankAccounts.getCheckFile': z.strictObject({
		bankAccountId: segment,
		checkId: segment,
		fileId: segment,
	}),
	'bankAccounts.deleteCheckFile': z.strictObject({
		bankAccountId: segment,
		checkId: segment,
		fileId: segment,
	}),
	'bankAccounts.downloadCheckFile': z.strictObject({
		bankAccountId: segment,
		checkId: segment,
		fileId: segment,
	}),
	'bankAccounts.getDeposits': z.strictObject({
		startdate: z.string(),
		enddate: z.string(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		bankAccountId: segment,
	}),
	'bankAccounts.createDeposit': z.strictObject({
		bankAccountId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			Memo: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						GLAccountId: identifier.nullish(),
						AccountingEntity: z
							.looseObject({
								Id: identifier,
								AccountingEntityType: z.string(),
								UnitId: identifier.nullish(),
							})
							.nullish(),
						Memo: z.string().nullish(),
						ReferenceNumber: z.string().nullish(),
						Amount: z.number().nullish(),
					}),
				)
				.nullish(),
			PaymentTransactionIds: z.array(identifier).nullish(),
		}),
	}),
	'bankAccounts.getDeposit': z.strictObject({
		bankAccountId: segment,
		depositId: segment,
	}),
	'bankAccounts.updateDeposit': z.strictObject({
		bankAccountId: segment,
		depositId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			Memo: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						GLAccountId: identifier.nullish(),
						AccountingEntity: z
							.looseObject({
								Id: identifier,
								AccountingEntityType: z.string(),
								UnitId: identifier.nullish(),
							})
							.nullish(),
						Memo: z.string().nullish(),
						ReferenceNumber: z.string().nullish(),
						Amount: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'bankAccounts.listQuickDeposits': z.strictObject({
		startdate: z.string(),
		enddate: z.string(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		bankAccountId: segment,
	}),
	'bankAccounts.createQuickDeposit': z.strictObject({
		bankAccountId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			OffsetGLAccountId: identifier,
			Amount: z.number(),
			Memo: z.string().nullish(),
			AccountingEntity: z.looseObject({
				Id: identifier,
				AccountingEntityType: z.string(),
				UnitId: identifier.nullish(),
			}),
		}),
	}),
	'bankAccounts.getQuickDeposit': z.strictObject({
		bankAccountId: segment,
		quickDepositId: segment,
	}),
	'bankAccounts.updateQuickDeposit': z.strictObject({
		bankAccountId: segment,
		quickDepositId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			OffsetGLAccountId: identifier,
			Amount: z.number(),
			Memo: z.string().nullish(),
			AccountingEntity: z.looseObject({
				Id: identifier,
				AccountingEntityType: z.string(),
				UnitId: identifier.nullish(),
			}),
		}),
	}),
	'bankAccounts.createPendingReconciliations': z.strictObject({
		bankAccountId: segment,
		body: z.strictObject({
			StatementEndingDate: z.string(),
			TotalChecksAndWithdrawals: z.number().nullish(),
			TotalDepositsAndAdditions: z.number().nullish(),
			EndingBalance: z.number(),
		}),
	}),
	'bankAccounts.getReconciliations': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		bankAccountId: segment,
	}),
	'bankAccounts.getReconciliation': z.strictObject({
		bankAccountId: segment,
		reconciliationId: segment,
	}),
	'bankAccounts.updateReconciliation': z.strictObject({
		bankAccountId: segment,
		reconciliationId: segment,
		body: z.strictObject({ StatementEndingDate: z.string() }),
	}),
	'bankAccounts.getReconciliationBalance': z.strictObject({
		bankAccountId: segment,
		reconciliationId: segment,
	}),
	'bankAccounts.updateReconciliationBalances': z.strictObject({
		bankAccountId: segment,
		reconciliationId: segment,
		body: z.strictObject({
			TotalChecksAndWithdrawals: z.number(),
			TotalDepositsAndAdditions: z.number(),
			EndingBalance: z.number(),
		}),
	}),
	'bankAccounts.clearTransactions': z.strictObject({
		bankAccountId: segment,
		reconciliationId: segment,
		body: z.strictObject({ TransactionIds: z.array(identifier) }),
	}),
	'bankAccounts.finalizeReconciliation': z.strictObject({
		bankAccountId: segment,
		reconciliationId: segment,
	}),
	'bankAccounts.getReconciliationTransactions': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		bankAccountId: segment,
		reconciliationId: segment,
	}),
	'bankAccounts.unclearTransactions': z.strictObject({
		bankAccountId: segment,
		reconciliationId: segment,
		body: z.strictObject({ TransactionIds: z.array(identifier) }),
	}),
	'bankAccounts.getTransactions': z.strictObject({
		selectionentityid: z.number().optional(),
		selectionentitytype: z.string().optional(),
		startdate: z.string(),
		enddate: z.string(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		bankAccountId: segment,
	}),
	'bankAccounts.getTransaction': z.strictObject({
		bankAccountId: segment,
		transactionId: segment,
	}),
	'bankAccounts.getTransfers': z.strictObject({
		startdate: z.string(),
		enddate: z.string(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		bankAccountId: segment,
	}),
	'bankAccounts.createTransfer': z.strictObject({
		bankAccountId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			TransferToBankAccountId: identifier,
			TotalAmount: z.number(),
			Memo: z.string().nullish(),
			AccountingEntity: z.looseObject({
				Id: identifier,
				AccountingEntityType: z.string(),
				UnitId: identifier.nullish(),
			}),
		}),
	}),
	'bankAccounts.getTransfer': z.strictObject({
		bankAccountId: segment,
		transferId: segment,
	}),
	'bankAccounts.updateTransfer': z.strictObject({
		bankAccountId: segment,
		transferId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			TransferToBankAccountId: identifier,
			TotalAmount: z.number(),
			Memo: z.string().nullish(),
			AccountingEntity: z.looseObject({
				Id: identifier,
				AccountingEntityType: z.string(),
				UnitId: identifier.nullish(),
			}),
		}),
	}),
	'bankAccounts.getUndepositedFunds': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		bankAccountId: segment,
	}),
	'bankAccounts.getWithdrawals': z.strictObject({
		startdate: z.string(),
		enddate: z.string(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		bankAccountId: segment,
	}),
	'bankAccounts.createWithdrawal': z.strictObject({
		bankAccountId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			OffsetGLAccountId: identifier,
			Amount: z.number(),
			Memo: z.string().nullish(),
			AccountingEntity: z.looseObject({
				Id: identifier,
				AccountingEntityType: z.string(),
				UnitId: identifier.nullish(),
			}),
		}),
	}),
	'bankAccounts.getWithdrawal': z.strictObject({
		bankAccountId: segment,
		withdrawalId: segment,
	}),
	'bankAccounts.updateWithdrawal': z.strictObject({
		bankAccountId: segment,
		withdrawalId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			OffsetGLAccountId: identifier,
			Amount: z.number(),
			Memo: z.string().nullish(),
			AccountingEntity: z.looseObject({
				Id: identifier,
				AccountingEntityType: z.string(),
				UnitId: identifier.nullish(),
			}),
		}),
	}),
	'bills.list': z.strictObject({
		entityid: z.number().optional(),
		entitytype: z.string().optional(),
		vendorid: z.number().optional(),
		referencenumber: z.string().optional(),
		paidstatus: z.string().optional(),
		frompaiddate: z.string().optional(),
		topaiddate: z.string().optional(),
		approvalstatuses: z.array(z.string()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'bills.create': z.strictObject({
		body: z.strictObject({
			Date: z.string(),
			DueDate: z.string(),
			Memo: z.string().nullish(),
			VendorId: identifier,
			WorkOrderId: identifier.nullish(),
			ReferenceNumber: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					AccountingEntity: z.looseObject({
						Id: identifier,
						AccountingEntityType: z.string(),
						UnitId: identifier.nullish(),
					}),
					GlAccountId: identifier,
					Amount: z.number(),
					Markup: z
						.looseObject({ Amount: z.number(), Type: z.string() })
						.nullish(),
					Memo: z.string().nullish(),
				}),
			),
		}),
	}),
	'bills.get': z.strictObject({ billId: segment }),
	'bills.update': z.strictObject({
		billId: segment,
		body: z.strictObject({
			Date: z.string(),
			DueDate: z.string(),
			Memo: z.string().nullish(),
			VendorId: identifier,
			ReferenceNumber: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						Id: identifier.nullish(),
						AccountingEntity: z.looseObject({
							Id: identifier,
							AccountingEntityType: z.string(),
							UnitId: identifier.nullish(),
						}),
						GlAccountId: identifier,
						Amount: z.number(),
						Markup: z
							.looseObject({ Amount: z.number(), Type: z.string() })
							.nullish(),
						Memo: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'bills.patch': z.strictObject({
		billId: segment,
		body: z
			.array(
				z.strictObject({
					op: z.string(),
					path: z.string(),
					from: z.string().optional(),
					value: z.json().optional(),
				}),
			)
			.min(1),
	}),
	'bills.listFiles': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		billId: segment,
	}),
	'bills.getFile': z.strictObject({ billId: segment, fileId: segment }),
	'bills.deleteFile': z.strictObject({ billId: segment, fileId: segment }),
	'bills.downloadFile': z.strictObject({ billId: segment, fileId: segment }),
	'bills.getPayments': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		billId: segment,
	}),
	'bills.createPayment': z.strictObject({
		billId: segment,
		body: z.strictObject({
			BankAccountId: identifier,
			EntryDate: z.string(),
			Memo: z.string().nullish(),
			CheckNumber: z.string().nullish(),
			Lines: z.array(
				z.looseObject({ BillLineId: identifier, Amount: z.number() }),
			),
			VendorCreditIds: z.array(identifier).nullish(),
		}),
	}),
	'bills.getPayment': z.strictObject({ billId: segment, paymentId: segment }),
	'bills.createMultiplePayments': z.strictObject({
		body: z.strictObject({
			BankAccountId: identifier,
			EntryDate: z.string(),
			QueueChecksForPrinting: z.boolean().nullish(),
			BillIds: z.array(identifier),
			VendorCreditIds: z.array(identifier).nullish(),
			PaymentAllocations: z
				.array(
					z.looseObject({
						BillId: identifier.nullish(),
						Lines: z
							.array(z.looseObject({ BillLineId: z.json(), Amount: z.json() }))
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'budgets.list': z.strictObject({
		propertyids: z.array(z.number()).optional(),
		fiscalyear: z.number().optional(),
		name: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'budgets.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			PropertyId: identifier,
			StartMonth: z.string(),
			FiscalYear: z.number(),
			Details: z.array(
				z.looseObject({
					GLAccountId: identifier,
					MonthlyAmounts: z.looseObject({
						January: z.number(),
						February: z.number(),
						March: z.number(),
						April: z.number(),
						May: z.number(),
						June: z.number(),
						July: z.number(),
						August: z.number(),
						September: z.number(),
						October: z.number(),
						November: z.number(),
						December: z.number(),
					}),
				}),
			),
		}),
	}),
	'budgets.get': z.strictObject({ budgetId: segment }),
	'budgets.update': z.strictObject({
		budgetId: segment,
		body: z.strictObject({
			Name: z.string(),
			Details: z.array(
				z.looseObject({
					GLAccountId: identifier,
					MonthlyAmounts: z.looseObject({
						January: z.number(),
						February: z.number(),
						March: z.number(),
						April: z.number(),
						May: z.number(),
						June: z.number(),
						July: z.number(),
						August: z.number(),
						September: z.number(),
						October: z.number(),
						November: z.number(),
						December: z.number(),
					}),
				}),
			),
		}),
	}),
	'clientLeads.list': z.strictObject({
		leadstatuses: z.array(z.string()).optional(),
		propertytypes: z.array(z.string()).optional(),
		datereceivedfrom: z.string().optional(),
		datereceivedto: z.string().optional(),
		includecreditedleads: z.boolean().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'clientLeads.getProspectiveClient': z.strictObject({ clientLeadId: segment }),
	'communications.listAnnouncements': z.strictObject({
		announcementdatefrom: z.string().optional(),
		announcementdateto: z.string().optional(),
		entityid: z.number().optional(),
		entitytype: z.string().optional(),
		senderid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'communications.createAnnouncement': z.strictObject({
		body: z.strictObject({
			Subject: z.string(),
			Body: z.string(),
			ExpirationDate: z.string().nullish(),
			NotifyAssociationTenants: z.boolean(),
			IncludeAlternateEmail: z.boolean(),
			PropertyIds: z.array(identifier),
		}),
	}),
	'communications.getAnnouncement': z.strictObject({ announcementId: segment }),
	'communications.expireAnnouncement': z.strictObject({
		announcementId: segment,
	}),
	'communications.getAnnouncementProperties': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		announcementId: segment,
	}),
	'communications.getEmails': z.strictObject({
		sentdatetimefrom: z.string(),
		sentdatetimeto: z.string(),
		subject: z.string().optional(),
		recipientnameoremail: z.string().optional(),
		senderuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'communications.createEmail': z.strictObject({
		body: z.strictObject({
			TemplateId: identifier,
			Subject: z.string(),
			IncludeAlternateEmails: z.boolean(),
			ExcludeDelinquentRecipients: z.boolean(),
			IncludeAssociationTenants: z.boolean(),
			PropertyIds: z.array(identifier).nullish(),
			RecipientIds: z.array(identifier).nullish(),
		}),
	}),
	'communications.getEmail': z.strictObject({ emailId: segment }),
	'communications.getEmailRecipients': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		emailId: segment,
	}),
	'communications.getPhoneLogs': z.strictObject({
		fromdate: z.string().optional(),
		todate: z.string().optional(),
		loggedbystaffuserids: z.array(z.number()).optional(),
		subject: z.string().optional(),
		participantentityid: z.number().optional(),
		participantentitytype: z.string().optional(),
		unitagreementid: z.number().optional(),
		unitagreementtype: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'communications.createPhoneLog': z.strictObject({
		body: z.strictObject({
			Participant: z.looseObject({
				EntityType: z.string(),
				EntityId: identifier,
				UnitAgreement: z
					.looseObject({ Id: identifier.nullish(), Type: z.string().nullish() })
					.nullish(),
			}),
			Subject: z.string(),
			Description: z.string(),
			CallDateTime: z.string(),
		}),
	}),
	'communications.getPhoneLog': z.strictObject({ phoneLogId: segment }),
	'communications.updatePhoneLog': z.strictObject({
		phoneLogId: segment,
		body: z.strictObject({
			Subject: z.string(),
			Description: z.string(),
			CallDateTime: z.string(),
		}),
	}),
	'communications.getMailingTemplates': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'communications.getMailingTemplatesById': z.strictObject({
		templateId: segment,
	}),
	'creditCardAccounts.list': z.strictObject({
		creditcardaccountstatus: z.string().optional(),
		name: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'creditCardAccounts.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			Description: z.string().nullish(),
			PaymentDueDay: z.number().nullish(),
			CreditLimit: z.number().nullish(),
		}),
	}),
	'creditCardAccounts.get': z.strictObject({ creditCardAccountId: segment }),
	'creditCardAccounts.update': z.strictObject({
		creditCardAccountId: segment,
		body: z.strictObject({
			Name: z.string(),
			Description: z.string().nullish(),
			PaymentDueDay: z.number().nullish(),
			CreditLimit: z.number().nullish(),
		}),
	}),
	'creditCardAccounts.createBalancePayment': z.strictObject({
		creditCardAccountId: segment,
		body: z.strictObject({
			BankAccountId: identifier,
			EntryDate: z.string(),
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					AccountingEntity: z.looseObject({
						Id: identifier,
						AccountingEntityType: z.string(),
						UnitId: identifier.nullish(),
					}),
					Amount: z.number(),
					Memo: z.string().nullish(),
					ReferenceNumber: z.string().nullish(),
				}),
			),
		}),
	}),
	'creditCardAccounts.editBalancePayment': z.strictObject({
		creditCardAccountId: segment,
		journalId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					AccountingEntity: z.looseObject({
						Id: identifier,
						AccountingEntityType: z.string(),
						UnitId: identifier.nullish(),
					}),
					Amount: z.number(),
					Memo: z.string().nullish(),
					ReferenceNumber: z.string().nullish(),
				}),
			),
		}),
	}),
	'creditCardAccounts.getBalancePayment': z.strictObject({
		creditCardAccountId: segment,
		journalId: segment,
	}),
	'creditCardAccounts.createAccountPurchase': z.strictObject({
		creditCardAccountId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			PayeeUserId: identifier,
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					GLAccountId: identifier,
					AccountingEntity: z.looseObject({
						Id: identifier,
						AccountingEntityType: z.string(),
						UnitId: identifier.nullish(),
					}),
					Memo: z.string().nullish(),
					Amount: z.number(),
				}),
			),
		}),
	}),
	'creditCardAccounts.getPurchase': z.strictObject({
		creditCardAccountId: segment,
		journalId: segment,
	}),
	'creditCardAccounts.editPurchase': z.strictObject({
		creditCardAccountId: segment,
		journalId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			PayeeUserId: identifier,
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					GLAccountId: identifier,
					AccountingEntity: z.looseObject({
						Id: identifier,
						AccountingEntityType: z.string(),
						UnitId: identifier.nullish(),
					}),
					Memo: z.string().nullish(),
					Amount: z.number(),
				}),
			),
		}),
	}),
	'creditCardAccounts.getTransactions': z.strictObject({
		selectionentityid: z.number().optional(),
		selectionentitytype: z.string().optional(),
		startdate: z.string(),
		enddate: z.string(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		creditCardAccountId: segment,
	}),
	'creditCardAccounts.getTransaction': z.strictObject({
		creditCardAccountId: segment,
		transactionId: segment,
	}),
	'customFields.getDefinition': z.strictObject({ definitionId: segment }),
	'customFields.patchDefinition': z.strictObject({
		definitionId: segment,
		body: z
			.array(
				z.strictObject({
					op: z.string(),
					path: z.string(),
					from: z.string().optional(),
					value: z.json().optional(),
				}),
			)
			.min(1),
	}),
	'customFields.deleteDefinition': z.strictObject({ definitionId: segment }),
	'customFields.getDefinitionsByEntityType': z.strictObject({
		name: z.string().optional(),
		groupid: z.number().optional(),
		isactive: z.boolean().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		entityType: segment,
	}),
	'customFields.createDefinition': z.strictObject({
		entityType: segment,
		body: z.strictObject({
			GroupId: identifier.nullish(),
			Name: z.string().nullish(),
			IsRequired: z.boolean().nullish(),
			Configuration: z
				.looseObject({
					FieldType: z.string().nullish(),
					Options: z
						.array(
							z.looseObject({
								Id: identifier.nullish(),
								Text: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'customFields.getValues': z.strictObject({
		offset: z.number().optional(),
		limit: z.number().optional(),
		entityType: segment,
		entityId: segment,
	}),
	'customFields.upsertValues': z.strictObject({
		entityType: segment,
		entityId: segment,
		body: z.array(
			z.looseObject({
				Id: identifier.nullish(),
				DefinitionId: identifier.nullish(),
				RawValue: z.string().nullish(),
			}),
		),
	}),
	'customFields.getGroups': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		entityType: segment,
	}),
	'customFields.createGroup': z.strictObject({
		entityType: segment,
		body: z.strictObject({
			Name: z.string().nullish(),
			EntityType: z.string().nullish(),
		}),
	}),
	'customFields.getGroup': z.strictObject({ groupId: segment }),
	'customFields.patchGroup': z.strictObject({
		groupId: segment,
		body: z
			.array(
				z.strictObject({
					op: z.string(),
					path: z.string(),
					from: z.string().optional(),
					value: z.json().optional(),
				}),
			)
			.min(1),
	}),
	'files.getShareSettings': z.strictObject({ fileId: segment }),
	'files.updateSharingSetting': z.strictObject({
		fileId: segment,
		body: z.strictObject({
			Account: z
				.looseObject({
					AllResidents: z.boolean().nullish(),
					PropertyIds: z.array(identifier).nullish(),
					AllRentalOwners: z.boolean().nullish(),
					RentalOwnerIds: z.array(identifier).nullish(),
					WebsiteVisitors: z.boolean().nullish(),
				})
				.nullish(),
			Rental: z
				.looseObject({
					RentalOwners: z.boolean().nullish(),
					Tenants: z.boolean().nullish(),
				})
				.nullish(),
			RentalUnit: z
				.looseObject({
					RentalOwners: z.boolean().nullish(),
					Tenants: z.boolean().nullish(),
				})
				.nullish(),
			Lease: z
				.looseObject({
					Tenants: z.boolean().nullish(),
					RentalOwners: z.boolean().nullish(),
				})
				.nullish(),
			Tenant: z
				.looseObject({
					Tenants: z.boolean().nullish(),
					RentalOwners: z.boolean().nullish(),
				})
				.nullish(),
			RentalOwner: z
				.looseObject({ RentalOwner: z.boolean().nullish() })
				.nullish(),
			Association: z
				.looseObject({
					AssociationOwners: z.boolean().nullish(),
					BoardMembers: z.boolean().nullish(),
				})
				.nullish(),
			AssociationUnit: z
				.looseObject({
					AssociationOwners: z.boolean().nullish(),
					BoardMembers: z.boolean().nullish(),
				})
				.nullish(),
			OwnershipAccount: z
				.looseObject({
					AssociationOwners: z.boolean().nullish(),
					BoardMembers: z.boolean().nullish(),
				})
				.nullish(),
			AssociationOwner: z
				.looseObject({ AssociationOwner: z.boolean().nullish() })
				.nullish(),
			Vendor: z.looseObject({ Vendor: z.boolean().nullish() }).nullish(),
			Committee: z
				.looseObject({
					AssociationOwners: z.boolean().nullish(),
					BoardMembers: z.boolean().nullish(),
					Committee: z.boolean().nullish(),
				})
				.nullish(),
		}),
	}),
	'files.getCategories': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'files.createCategory': z.strictObject({
		body: z.strictObject({ Name: z.string() }),
	}),
	'files.getCategory': z.strictObject({ fileCategoryId: segment }),
	'files.updateCategory': z.strictObject({
		fileCategoryId: segment,
		body: z.strictObject({ Name: z.string() }),
	}),
	'generalLedger.getEntries': z.strictObject({
		accountingbasis: z.string(),
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		glaccountids: z.array(z.number()),
		startdate: z.string(),
		enddate: z.string(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'generalLedger.createGeneralJournalEntry': z.strictObject({
		body: z.strictObject({
			AccountingEntity: z.looseObject({
				Id: identifier,
				AccountingEntityType: z.string(),
				UnitId: identifier.nullish(),
			}),
			Date: z.string(),
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					GLAccountId: identifier,
					Memo: z.string().nullish(),
					PostingType: z.string(),
					Amount: z.number(),
				}),
			),
		}),
	}),
	'generalLedger.updateGeneralJournalEntry': z.strictObject({
		journalEntryId: segment,
		body: z.strictObject({
			AccountingEntity: z.looseObject({
				Id: identifier,
				AccountingEntityType: z.string(),
				UnitId: identifier.nullish(),
			}),
			Date: z.string(),
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					GLAccountId: identifier,
					Memo: z.string().nullish(),
					PostingType: z.string(),
					Amount: z.number(),
				}),
			),
		}),
	}),
	'generalLedger.listTransactions': z.strictObject({
		selectionentityid: z.number().optional(),
		selectionentitytype: z.string().optional(),
		startdate: z.string(),
		enddate: z.string(),
		glaccountids: z.array(z.number()),
		selectionentityunitid: z.number().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'generalLedger.getTransaction': z.strictObject({ transactionId: segment }),
	'generalLedger.listGLAccounts': z.strictObject({
		accounttypes: z.array(z.string()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'generalLedger.createAccount': z.strictObject({
		body: z.strictObject({
			SubType: z.string(),
			IsCashAsset: z.boolean().nullish(),
			Name: z.string(),
			AccountNumber: z.string(),
			Description: z.string().nullish(),
			IsContraAccount: z.boolean().nullish(),
			CashFlowClassification: z.string().nullish(),
			ParentGLAccountId: identifier.nullish(),
		}),
	}),
	'generalLedger.getGlAccount': z.strictObject({ glAccountId: segment }),
	'generalLedger.updateGLAccount': z.strictObject({
		glAccountId: segment,
		body: z.strictObject({
			Name: z.string(),
			SubType: z.string(),
			ParentGLAccountId: identifier.nullish(),
			IsCashAsset: z.boolean().nullish(),
			AccountNumber: z.string().nullish(),
			Description: z.string().nullish(),
			IsContraAccount: z.boolean().nullish(),
			CashFlowClassification: z.string().nullish(),
		}),
	}),
	'generalLedger.getGlAccountBalances': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		glaccountids: z.array(z.number()).optional(),
		accountingbasis: z.string(),
		asofdate: z.string(),
		aggregatebalancesbyunitid: z.boolean().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'leases.getEpaySettings': z.strictObject({ leaseId: segment }),
	'leases.updateEpaySettings': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			EFTPayments: z.looseObject({ PaymentsEnabled: z.boolean() }),
			CreditCardPayments: z.looseObject({ PaymentsEnabled: z.boolean() }),
			OfflinePayments: z.looseObject({
				DisplayInfoInResidentCenter: z.boolean(),
				DisplayCompanyAddress: z.boolean(),
				PaymentInstructions: z.string().nullish(),
			}),
		}),
	}),
	'leases.getPartialPaymentSettings': z.strictObject({ leaseId: segment }),
	'leases.patchPartialPaymentSettings': z.strictObject({
		leaseId: segment,
		body: z
			.array(
				z.strictObject({
					op: z.string(),
					path: z.string(),
					from: z.string().optional(),
					value: z.json().optional(),
				}),
			)
			.min(1),
	}),
	'leaseTransactions.createLeaseChargeRecurringTransaction': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			GLAccountId: identifier,
			Amount: z.number(),
			Memo: z.string().nullish(),
			FirstOccurrenceDate: z.string(),
			PostDaysInAdvance: z.number(),
			Frequency: z.string(),
			Duration: z.string().nullish(),
			NumberOfOccurrences: z.number().nullish(),
		}),
	}),
	'leaseTransactions.getLeaseChargeRecurringTransaction': z.strictObject({
		leaseId: segment,
		transactionId: segment,
	}),
	'leaseTransactions.createLeaseCreditRecurringTransaction': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			CreditType: z.string(),
			OffsettingGLAccountId: identifier.nullish(),
			PostingRuleGlAccountId: identifier.nullish(),
			Lines: z
				.array(z.looseObject({ GLAccountId: identifier, Amount: z.number() }))
				.nullish(),
			PostDaysInAdvance: z.number(),
			Frequency: z.string(),
			Duration: z.string().nullish(),
			NumberOfOccurrences: z.number().nullish(),
			FirstOccurrenceDate: z.string(),
			Memo: z.string().nullish(),
		}),
	}),
	'leaseTransactions.getLeaseRecurringCredit': z.strictObject({
		leaseId: segment,
		transactionId: segment,
	}),
	'leaseTransactions.createLeaseRecurringPayment': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			PayerUserId: identifier.nullish(),
			PaymentMethod: z.string(),
			Lines: z
				.array(z.looseObject({ GLAccountId: identifier, Amount: z.number() }))
				.nullish(),
			Memo: z.string().nullish(),
			FirstOccurrenceDate: z.string(),
			PostDaysInAdvance: z.number(),
			Frequency: z.string(),
			Duration: z.string().nullish(),
			NumberOfOccurrences: z.number().nullish(),
		}),
	}),
	'leaseTransactions.getRecurringLeasePayments': z.strictObject({
		leaseId: segment,
		paymentId: segment,
	}),
	'leases.getRent': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		leaseId: segment,
	}),
	'leases.createRentSchedule': z.strictObject({
		leaseId: segment,
		body: z.strictObject({
			StartDate: z.string().nullish(),
			RentCycle: z.string(),
			BackdateCharges: z.boolean(),
			Charges: z.array(
				z.looseObject({
					GlAccountId: identifier,
					Amount: z.number(),
					Memo: z.string().nullish(),
					PostDaysInAdvance: z.number().nullish(),
					NextDueDate: z.string(),
				}),
			),
		}),
	}),
	'leases.getRentById': z.strictObject({ leaseId: segment, rentId: segment }),
	'leases.updateRentSchedule': z.strictObject({
		leaseId: segment,
		rentId: segment,
		body: z.strictObject({
			RentCycle: z.string(),
			BackdateCharges: z.boolean(),
			Charges: z.array(
				z.looseObject({
					GlAccountId: identifier,
					Amount: z.number(),
					Memo: z.string().nullish(),
					PostDaysInAdvance: z.number().nullish(),
					NextDueDate: z.string(),
				}),
			),
		}),
	}),
	'leases.getRentersInsurancePolicies': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		leaseId: segment,
	}),
	'leases.getRentersInsurancePolicy': z.strictObject({
		leaseId: segment,
		policyId: segment,
	}),
	'leaseTransactions.getRecurringTransactionsForAllLeases': z.strictObject({
		leaseids: z.array(z.number()).optional(),
		createddatetimefrom: z.string().optional(),
		createddatetimeto: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'leases.getRenewalHistory': z.strictObject({
		leaseids: z.array(z.number()).optional(),
		createddatetimefrom: z.string().optional(),
		createddatetimeto: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'leases.getRentPaged': z.strictObject({
		leaseids: z.array(z.number()).optional(),
		createddatetimefrom: z.string().optional(),
		createddatetimeto: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'rentalTenants.listTenants': z.strictObject({
		buildingstatuses: z.array(z.string()).optional(),
		leasetermstatuses: z.array(z.string()).optional(),
		unitnumber: z.string().optional(),
		name: z.string().optional(),
		phone: z.string().optional(),
		email: z.string().optional(),
		propertyids: z.array(z.number()).optional(),
		rentalownerids: z.array(z.number()).optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		unitids: z.array(z.number()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'rentalTenants.create': z.strictObject({
		body: z.strictObject({
			LeaseId: identifier,
			FirstName: z.string(),
			LastName: z.string(),
			Email: z.string().nullish(),
			AlternateEmail: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			DateOfBirth: z.string().nullish(),
			Comment: z.string().nullish(),
			TaxId: identifier.nullish(),
			EmergencyContact: z
				.looseObject({
					Name: z.string().nullish(),
					RelationshipDescription: z.string().nullish(),
					Phone: z.string().nullish(),
					Email: z.string().nullish(),
				})
				.nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			AlternateAddress: z
				.looseObject({
					AddressLine1: z.string(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string(),
					Country: z.string(),
				})
				.nullish(),
			MailingPreference: z.string().nullish(),
		}),
	}),
	'rentalTenants.getTenant': z.strictObject({ tenantId: segment }),
	'rentalTenants.update': z.strictObject({
		tenantId: segment,
		body: z.strictObject({
			FirstName: z.string(),
			LastName: z.string(),
			Email: z.string().nullish(),
			AlternateEmail: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			DateOfBirth: z.string().nullish(),
			Comment: z.string().nullish(),
			TaxId: identifier.nullish(),
			EmergencyContact: z
				.looseObject({
					Name: z.string().nullish(),
					RelationshipDescription: z.string().nullish(),
					Phone: z.string().nullish(),
					Email: z.string().nullish(),
				})
				.nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			AlternateAddress: z
				.looseObject({
					AddressLine1: z.string(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string(),
					Country: z.string(),
				})
				.nullish(),
			MailingPreference: z.string().nullish(),
		}),
	}),
	'rentalTenants.listTenantNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		tenantId: segment,
	}),
	'rentalTenants.createTenantNote': z.strictObject({
		tenantId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'rentalTenants.getTenantNote': z.strictObject({
		tenantId: segment,
		noteId: segment,
	}),
	'rentalTenants.updateLeaseTenantNote': z.strictObject({
		tenantId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'propertyGroups.list': z.strictObject({
		propertyids: z.array(z.number()).optional(),
		nameordescription: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'propertyGroups.create': z.strictObject({
		body: z.strictObject({
			Name: z.string(),
			Description: z.string().nullish(),
			PropertyIds: z.array(identifier),
		}),
	}),
	'propertyGroups.get': z.strictObject({ propertyGroupId: segment }),
	'propertyGroups.update': z.strictObject({
		propertyGroupId: segment,
		body: z.strictObject({
			Name: z.string(),
			Description: z.string().nullish(),
			PropertyIds: z.array(identifier),
		}),
	}),
	'rentalProperties.getFeatures': z.strictObject({ propertyId: segment }),
	'rentalProperties.updateFeatures': z.strictObject({
		propertyId: segment,
		body: z.strictObject({
			Features: z.array(z.string()).nullish(),
			IncludedInRent: z.array(z.string()).nullish(),
		}),
	}),
	'rentalProperties.getEPaySettings': z.strictObject({ propertyId: segment }),
	'rentalProperties.updateEPaySettings': z.strictObject({
		propertyId: segment,
		body: z.strictObject({
			EFTPayments: z.looseObject({ PaymentsEnabled: z.boolean() }),
			CreditCardPayments: z.looseObject({ PaymentsEnabled: z.boolean() }),
			OfflinePayments: z.looseObject({
				DisplayInfoInResidentCenter: z.boolean(),
				DisplayCompanyAddress: z.boolean(),
				PaymentInstructions: z.string().nullish(),
			}),
		}),
	}),
	'rentalProperties.getImages': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		propertyId: segment,
	}),
	'rentalProperties.getImage': z.strictObject({
		propertyId: segment,
		imageId: segment,
	}),
	'rentalProperties.updateImage': z.strictObject({
		propertyId: segment,
		imageId: segment,
		body: z.strictObject({
			Description: z.string().nullish(),
			ShowInListing: z.boolean(),
		}),
	}),
	'rentalProperties.deleteImage': z.strictObject({
		propertyId: segment,
		imageId: segment,
	}),
	'rentalProperties.getImageDownloadUrl': z.strictObject({
		propertyId: segment,
		imageId: segment,
	}),
	'rentalProperties.reorderImages': z.strictObject({
		propertyId: segment,
		body: z.strictObject({ Ids: z.array(identifier) }),
	}),
	'rentalProperties.createVideoLinkRequest': z.strictObject({
		propertyId: segment,
		body: z.strictObject({ VideoUrl: z.string(), ShowInListing: z.boolean() }),
	}),
	'rentalMeterReadings.getMeterReadingsForRental': z.strictObject({
		readingdatefrom: z.string(),
		readingdateto: z.string(),
		metertypes: z.array(z.string()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		propertyId: segment,
	}),
	'rentalMeterReadings.deleteMeterReadingDetailsForRental': z.strictObject({
		readingdate: z.string(),
		metertype: z.string(),
		propertyId: segment,
	}),
	'rentalMeterReadings.getMeterReadingDetailsForRental': z.strictObject({
		readingdate: z.string(),
		metertype: z.string(),
		propertyId: segment,
	}),
	'rentalMeterReadings.upsertMeterReadingDetailsForRental': z.strictObject({
		readingdate: z.string().optional(),
		metertype: z.string().optional(),
		propertyId: segment,
		body: z.strictObject({
			ReadingDate: z.string(),
			MeterType: z.string(),
			Details: z.array(
				z.looseObject({
					Id: identifier.nullish(),
					UnitId: identifier,
					PriorValue: z.number(),
					Value: z.number(),
				}),
			),
		}),
	}),
	'rentalProperties.getNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		propertyId: segment,
	}),
	'rentalProperties.createNote': z.strictObject({
		propertyId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'rentalProperties.getNote': z.strictObject({
		propertyId: segment,
		noteId: segment,
	}),
	'rentalProperties.updateNote': z.strictObject({
		propertyId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'rentalOwners.list': z.strictObject({
		propertyids: z.array(z.number()).optional(),
		status: z.string().optional(),
		agreementdaysremaining: z.number().optional(),
		ownername: z.string().optional(),
		phone: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'rentalOwners.create': z.strictObject({
		body: z.strictObject({
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			IsCompany: z.boolean(),
			CompanyName: z.string().nullish(),
			DateOfBirth: z.string().nullish(),
			ManagementAgreementStartDate: z.string().nullish(),
			ManagementAgreementEndDate: z.string().nullish(),
			Email: z.string().nullish(),
			AlternateEmail: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			Comment: z.string().nullish(),
			PropertyIds: z.array(identifier),
			TaxInformation: z
				.looseObject({
					TaxPayerId: identifier.nullish(),
					TaxPayerType: z.string().nullish(),
					TaxPayerName1: z.string().nullish(),
					TaxPayerName2: z.string().nullish(),
					Address: z
						.looseObject({
							AddressLine1: z.string(),
							AddressLine2: z.string().nullish(),
							AddressLine3: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							PostalCode: z.string(),
							Country: z.string(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'rentalOwners.get': z.strictObject({ rentalOwnerId: segment }),
	'rentalOwners.update': z.strictObject({
		rentalOwnerId: segment,
		body: z.strictObject({
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			IsCompany: z.boolean(),
			CompanyName: z.string().nullish(),
			DateOfBirth: z.string().nullish(),
			ManagementAgreementStartDate: z.string().nullish(),
			ManagementAgreementEndDate: z.string().nullish(),
			Email: z.string().nullish(),
			AlternateEmail: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			Comment: z.string().nullish(),
			PropertyIds: z.array(identifier),
		}),
	}),
	'rentalOwners.getNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		rentalOwnerId: segment,
	}),
	'rentalOwners.createNote': z.strictObject({
		rentalOwnerId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'rentalOwners.getNote': z.strictObject({
		rentalOwnerId: segment,
		noteId: segment,
	}),
	'rentalOwners.updateNote': z.strictObject({
		rentalOwnerId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'rentalUnits.list': z.strictObject({
		propertyids: z.array(z.number()).optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'rentalUnits.create': z.strictObject({
		body: z.strictObject({
			UnitNumber: z.string(),
			PropertyId: identifier,
			UnitSize: z.number().nullish(),
			MarketRent: z.number().nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			UnitBedrooms: z.string().nullish(),
			UnitBathrooms: z.string().nullish(),
			Description: z.string().nullish(),
		}),
	}),
	'rentalUnits.get': z.strictObject({ unitId: segment }),
	'rentalUnits.update': z.strictObject({
		unitId: segment,
		body: z.strictObject({
			UnitNumber: z.string(),
			UnitSize: z.number().nullish(),
			MarketRent: z.number().nullish(),
			Address: z.looseObject({
				AddressLine1: z.string(),
				AddressLine2: z.string().nullish(),
				AddressLine3: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				PostalCode: z.string(),
				Country: z.string(),
			}),
			UnitBedrooms: z.string().nullish(),
			UnitBathrooms: z.string().nullish(),
			Description: z.string().nullish(),
		}),
	}),
	'rentalUnits.getFeatures': z.strictObject({ unitId: segment }),
	'rentalUnits.updateFeatures': z.strictObject({
		unitId: segment,
		body: z.strictObject({ Features: z.array(z.string()).nullish() }),
	}),
	'rentalUnits.getImages': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		unitId: segment,
	}),
	'rentalUnits.getImage': z.strictObject({ unitId: segment, imageId: segment }),
	'rentalUnits.updateImage': z.strictObject({
		unitId: segment,
		imageId: segment,
		body: z.strictObject({
			Description: z.string().nullish(),
			ShowInListing: z.boolean(),
		}),
	}),
	'rentalUnits.deleteImage': z.strictObject({
		unitId: segment,
		imageId: segment,
	}),
	'rentalUnits.getImageDownloadUrl': z.strictObject({
		unitId: segment,
		imageId: segment,
	}),
	'rentalUnits.reorderImages': z.strictObject({
		unitId: segment,
		body: z.strictObject({ Ids: z.array(identifier) }),
	}),
	'rentalUnits.createUnitVideoLinkRequest': z.strictObject({
		unitId: segment,
		body: z.strictObject({ VideoUrl: z.string(), ShowInListing: z.boolean() }),
	}),
	'rentalUnits.getNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		unitId: segment,
	}),
	'rentalUnits.createNote': z.strictObject({
		unitId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'rentalUnits.getNote': z.strictObject({ unitId: segment, noteId: segment }),
	'rentalUnits.updateNote': z.strictObject({
		unitId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'residentCenter.getUsers': z.strictObject({
		unitagreementids: z.array(z.number()).optional(),
		userids: z.array(z.number()).optional(),
		usertypes: z.array(z.string()).optional(),
		residentcenteruserstatuses: z.array(z.string()).optional(),
		isautopayenabled: z.boolean().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'residentCenter.getRetailCashUsers': z.strictObject({
		entityid: z.number().optional(),
		entitytype: z.string().optional(),
		statuses: z.array(z.string()).optional(),
		name: z.string().optional(),
		unitaddress: z.string().optional(),
		isaccountcreated: z.boolean().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'residentCenter.getRetailCashUser': z.strictObject({
		userId: segment,
		unitAgreementId: segment,
	}),
	'residentCenter.updateRetailCashUser': z.strictObject({
		userId: segment,
		unitAgreementId: segment,
		body: z.strictObject({ IsEnabled: z.boolean() }),
	}),
	'tasks.list': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		statuses: z.array(z.string()).optional(),
		type: z.string().optional(),
		unitid: z.number().optional(),
		unitagreementid: z.number().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		duedatefrom: z.string().optional(),
		duedateto: z.string().optional(),
		taskcategoryid: z.number().optional(),
		priorities: z.array(z.string()).optional(),
		assignedtoid: z.number().optional(),
		tasktitle: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'tasks.get': z.strictObject({ taskId: segment }),
	'tasks.getHistories': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		taskId: segment,
	}),
	'tasks.getHistory': z.strictObject({
		taskId: segment,
		taskHistoryId: segment,
	}),
	'tasks.updateHistory': z.strictObject({
		taskId: segment,
		taskHistoryId: segment,
		body: z.strictObject({ Message: z.string() }),
	}),
	'tasks.listHistoryFiles': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		taskId: segment,
		taskHistoryId: segment,
	}),
	'tasks.getHistoryFile': z.strictObject({
		taskId: segment,
		taskHistoryId: segment,
		fileId: segment,
	}),
	'tasks.deleteHistoryFile': z.strictObject({
		taskId: segment,
		taskHistoryId: segment,
		fileId: segment,
	}),
	'tasks.getFileDownloadRequest': z.strictObject({
		taskId: segment,
		taskHistoryId: segment,
		fileId: segment,
	}),
	'tasks.listCategories': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'tasks.createCategory': z.strictObject({
		body: z.strictObject({ Name: z.string() }),
	}),
	'tasks.getCategory': z.strictObject({ taskCategoryId: segment }),
	'tasks.updateCategory': z.strictObject({
		taskCategoryId: segment,
		body: z.strictObject({ Name: z.string() }),
	}),
	'contactRequests.getTasks': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		statuses: z.array(z.string()).optional(),
		unitid: z.number().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		duedatefrom: z.string().optional(),
		duedateto: z.string().optional(),
		taskcategoryid: z.number().optional(),
		priorities: z.array(z.string()).optional(),
		assignedtoid: z.number().optional(),
		tasktitle: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'contactRequests.createTask': z.strictObject({
		body: z.strictObject({
			Title: z.string(),
			Description: z.string().nullish(),
			CategoryId: identifier.nullish(),
			SubCategoryId: identifier.nullish(),
			PropertyId: identifier.nullish(),
			UnitId: identifier.nullish(),
			AssignedToUserId: identifier,
			TaskStatus: z.string(),
			Priority: z.string(),
			DueDate: z.string().nullish(),
			ContactDetail: z.looseObject({
				FirstName: z.string(),
				LastName: z.string().nullish(),
				Email: z.string().nullish(),
				PhoneNumbers: z
					.looseObject({
						Home: z.string().nullish(),
						Work: z.string().nullish(),
						Mobile: z.string().nullish(),
					})
					.nullish(),
			}),
		}),
	}),
	'contactRequests.getTask': z.strictObject({ contactRequestTaskId: segment }),
	'contactRequests.updateTask': z.strictObject({
		contactRequestTaskId: segment,
		body: z.strictObject({
			Title: z.string(),
			Message: z.string().nullish(),
			CategoryId: identifier.nullish(),
			SubCategoryId: identifier.nullish(),
			PropertyId: identifier.nullish(),
			UnitId: identifier.nullish(),
			AssignedToUserId: identifier,
			TaskStatus: z.string(),
			Priority: z.string(),
			DueDate: z.string().nullish(),
			ContactDetail: z.looseObject({
				FirstName: z.string(),
				LastName: z.string().nullish(),
				Email: z.string().nullish(),
				PhoneNumbers: z
					.looseObject({
						Home: z.string().nullish(),
						Work: z.string().nullish(),
						Mobile: z.string().nullish(),
					})
					.nullish(),
			}),
		}),
	}),
	'rentalOwnerRequests.listTasks': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		statuses: z.array(z.string()).optional(),
		unitid: z.number().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		duedatefrom: z.string().optional(),
		duedateto: z.string().optional(),
		taskcategoryid: z.number().optional(),
		priorities: z.array(z.string()).optional(),
		assignedtoid: z.number().optional(),
		tasktitle: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'rentalOwnerRequests.createTask': z.strictObject({
		body: z.strictObject({
			Title: z.string(),
			Description: z.string().nullish(),
			CategoryId: identifier.nullish(),
			SubCategoryId: identifier.nullish(),
			PropertyId: identifier.nullish(),
			UnitId: identifier.nullish(),
			AssignedToUserId: identifier.nullish(),
			TaskStatus: z.string(),
			Priority: z.string(),
			DueDate: z.string().nullish(),
			RequestedByRentalOwnerId: identifier,
		}),
	}),
	'rentalOwnerRequests.getTask': z.strictObject({
		rentalOwnerRequestTaskId: segment,
	}),
	'rentalOwnerRequests.updateTask': z.strictObject({
		rentalOwnerRequestTaskId: segment,
		body: z.strictObject({
			Title: z.string(),
			Message: z.string().nullish(),
			CategoryId: identifier.nullish(),
			SubCategoryId: identifier.nullish(),
			PropertyId: identifier.nullish(),
			UnitId: identifier.nullish(),
			AssignedToUserId: identifier.nullish(),
			TaskStatus: z.string(),
			Priority: z.string(),
			DueDate: z.string().nullish(),
		}),
	}),
	'rentalOwnerRequests.getTaskContributionData': z.strictObject({
		rentalOwnerRequestTaskId: segment,
	}),
	'rentalOwnerRequests.updateTaskContributionData': z.strictObject({
		rentalOwnerRequestTaskId: segment,
		body: z.strictObject({
			ContributionRequests: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Amount: z.number().nullish(),
					}),
				)
				.nullish(),
			ReminderSettings: z
				.looseObject({
					IsActive: z.boolean().nullish(),
					RecurrenceDays: z.number().nullish(),
				})
				.nullish(),
		}),
	}),
	'residentRequests.getTasks': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		statuses: z.array(z.string()).optional(),
		unitid: z.number().optional(),
		unitagreementid: z.number().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		duedatefrom: z.string().optional(),
		duedateto: z.string().optional(),
		taskcategoryid: z.number().optional(),
		priorities: z.array(z.string()).optional(),
		assignedtoid: z.number().optional(),
		tasktitle: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'residentRequests.createResource': z.strictObject({
		body: z.strictObject({
			Title: z.string(),
			Description: z.string().nullish(),
			CategoryId: identifier.nullish(),
			SubCategoryId: identifier.nullish(),
			UnitAgreementId: identifier,
			RequestedByEntityId: identifier,
			AssignedToUserId: identifier.nullish(),
			TaskStatus: z.string(),
			Priority: z.string(),
			DueDate: z.string().nullish(),
			IsEntryPermittedByResident: z.boolean().nullish(),
			DoesResidentHavePets: z.boolean().nullish(),
			ResidentEntryNotes: z.string().nullish(),
			ShareWithRentalOwners: z.boolean().nullish(),
			ShareWithBoardMembers: z.boolean().nullish(),
		}),
	}),
	'residentRequests.getTask': z.strictObject({
		residentRequestTaskId: segment,
	}),
	'residentRequests.updateResource': z.strictObject({
		residentRequestTaskId: segment,
		body: z.strictObject({
			Title: z.string(),
			Message: z.string().nullish(),
			CategoryId: identifier.nullish(),
			SubCategoryId: identifier.nullish(),
			AssignedToUserId: identifier.nullish(),
			TaskStatus: z.string(),
			Priority: z.string(),
			DueDate: z.string().nullish(),
		}),
	}),
	'toDoRequests.getToDoTasks': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		statuses: z.array(z.string()).optional(),
		unitid: z.number().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		duedatefrom: z.string().optional(),
		duedateto: z.string().optional(),
		taskcategoryid: z.number().optional(),
		priorities: z.array(z.string()).optional(),
		assignedtoid: z.number().optional(),
		tasktitle: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'toDoRequests.createToDoTask': z.strictObject({
		body: z.strictObject({
			Title: z.string(),
			Description: z.string().nullish(),
			CategoryId: identifier.nullish(),
			SubCategoryId: identifier.nullish(),
			PropertyId: identifier.nullish(),
			UnitId: identifier.nullish(),
			AssignedToUserId: identifier,
			TaskStatus: z.string(),
			Priority: z.string(),
			DueDate: z.string().nullish(),
		}),
	}),
	'toDoRequests.getToDoTask': z.strictObject({ toDoTaskId: segment }),
	'toDoRequests.updateToDoTask': z.strictObject({
		toDoTaskId: segment,
		body: z.strictObject({
			Title: z.string(),
			Message: z.string().nullish(),
			CategoryId: identifier.nullish(),
			SubCategoryId: identifier.nullish(),
			PropertyId: identifier.nullish(),
			UnitId: identifier.nullish(),
			AssignedToUserId: identifier,
			TaskStatus: z.string(),
			Priority: z.string(),
			DueDate: z.string().nullish(),
		}),
	}),
	'vendors.list': z.strictObject({
		status: z.string().optional(),
		email: z.string().optional(),
		website: z.string().optional(),
		name: z.string().optional(),
		insuranceexpiration: z.string().optional(),
		phone: z.string().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'vendors.create': z.strictObject({
		body: z.strictObject({
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			IsCompany: z.boolean(),
			CompanyName: z.string().nullish(),
			PrimaryEmail: z.string().nullish(),
			AlternateEmail: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			Address: z
				.looseObject({
					AddressLine1: z.string(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string(),
					Country: z.string(),
				})
				.nullish(),
			CategoryId: identifier,
			ExpenseGlAccountId: identifier.nullish(),
			AccountNumber: z.string().nullish(),
			Website: z.string().nullish(),
			VendorInsurance: z
				.looseObject({
					Provider: z.string().nullish(),
					PolicyNumber: z.string().nullish(),
					ExpirationDate: z.string().nullish(),
				})
				.nullish(),
			Comments: z.string().nullish(),
			TaxInformation: z
				.looseObject({
					TaxPayerId: identifier.nullish(),
					TaxPayerType: z.string().nullish(),
					TaxPayerName1: z.string().nullish(),
					TaxPayerName2: z.string().nullish(),
					Address: z
						.looseObject({
							AddressLine1: z.string(),
							AddressLine2: z.string().nullish(),
							AddressLine3: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							PostalCode: z.string(),
							Country: z.string(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'vendors.get': z.strictObject({ vendorId: segment }),
	'vendors.update': z.strictObject({
		vendorId: segment,
		body: z.strictObject({
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			IsCompany: z.boolean(),
			CompanyName: z.string().nullish(),
			PrimaryEmail: z.string().nullish(),
			AlternateEmail: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			Address: z
				.looseObject({
					AddressLine1: z.string(),
					AddressLine2: z.string().nullish(),
					AddressLine3: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string(),
					Country: z.string(),
				})
				.nullish(),
			CategoryId: identifier,
			ExpenseGlAccountId: identifier.nullish(),
			AccountNumber: z.string().nullish(),
			Website: z.string().nullish(),
			VendorInsurance: z
				.looseObject({
					Provider: z.string().nullish(),
					PolicyNumber: z.string().nullish(),
					ExpirationDate: z.string().nullish(),
				})
				.nullish(),
			Comments: z.string().nullish(),
			TaxInformation: z
				.looseObject({
					TaxPayerId: identifier.nullish(),
					TaxPayerType: z.string().nullish(),
					TaxPayerName1: z.string().nullish(),
					TaxPayerName2: z.string().nullish(),
					IncludeIn1099: z.boolean(),
					Address: z
						.looseObject({
							AddressLine1: z.string(),
							AddressLine2: z.string().nullish(),
							AddressLine3: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							PostalCode: z.string(),
							Country: z.string(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'vendors.createCredit': z.strictObject({
		vendorId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			ReferenceNumber: z.string().nullish(),
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					GLAccountId: identifier,
					Amount: z.number(),
					Memo: z.string().nullish(),
					AccountingEntity: z.looseObject({
						Id: identifier,
						AccountingEntityType: z.string(),
						UnitId: identifier.nullish(),
					}),
				}),
			),
		}),
	}),
	'vendors.getCredit': z.strictObject({
		vendorId: segment,
		vendorCreditId: segment,
	}),
	'vendors.getNotes': z.strictObject({
		updateddatetimefrom: z.string().optional(),
		updateddatetimeto: z.string().optional(),
		lastupdatedbyuserid: z.number().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		vendorId: segment,
	}),
	'vendors.createNote': z.strictObject({
		vendorId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'vendors.getNote': z.strictObject({ vendorId: segment, noteId: segment }),
	'vendors.updateNote': z.strictObject({
		vendorId: segment,
		noteId: segment,
		body: z.strictObject({ Note: z.string() }),
	}),
	'vendors.createRefund': z.strictObject({
		vendorId: segment,
		body: z.strictObject({
			EntryDate: z.string(),
			BankAccountId: identifier.nullish(),
			CreditCardAccountId: identifier.nullish(),
			PaymentMethod: z.string(),
			ReferenceNumber: z.string().nullish(),
			Memo: z.string().nullish(),
			Lines: z.array(
				z.looseObject({
					GLAccountId: identifier,
					Amount: z.number(),
					Memo: z.string().nullish(),
					AccountingEntity: z.looseObject({
						Id: identifier,
						AccountingEntityType: z.string(),
						UnitId: identifier.nullish(),
					}),
				}),
			),
		}),
	}),
	'vendors.getRefund': z.strictObject({
		vendorId: segment,
		vendorRefundId: segment,
	}),
	'vendors.listTransactions': z.strictObject({
		transactiondatefrom: z.string(),
		transactiondateto: z.string(),
		transactiontypes: z.array(z.string()).optional(),
		referencenumber: z.string().optional(),
		memo: z.string().optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
		vendorId: segment,
	}),
	'vendors.listCategories': z.strictObject({
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'vendors.createCategory': z.strictObject({
		body: z.strictObject({ Name: z.string() }),
	}),
	'vendors.getCategory': z.strictObject({ vendorCategoryId: segment }),
	'vendors.updateCategory': z.strictObject({
		vendorCategoryId: segment,
		body: z.strictObject({ Name: z.string() }),
	}),
	'workOrders.list': z.strictObject({
		entitytype: z.string().optional(),
		entityid: z.number().optional(),
		statuses: z.array(z.string()).optional(),
		type: z.string().optional(),
		unitid: z.number().optional(),
		unitagreementid: z.number().optional(),
		lastupdatedfrom: z.string().optional(),
		lastupdatedto: z.string().optional(),
		duedatefrom: z.string().optional(),
		duedateto: z.string().optional(),
		taskcategoryid: z.number().optional(),
		priorities: z.array(z.string()).optional(),
		assignedtoid: z.number().optional(),
		vendorids: z.array(z.number()).optional(),
		amountfrom: z.number().optional(),
		amountto: z.number().optional(),
		isbilled: z.boolean().optional(),
		title: z.string().optional(),
		taskids: z.array(z.number()).optional(),
		orderby: z.string().optional(),
		offset: z.number().optional(),
		limit: z.number().optional(),
	}),
	'workOrders.create': z.strictObject({
		body: z.strictObject({
			Title: z.string().nullish(),
			WorkDetails: z.string().nullish(),
			InvoiceNumber: z.string().nullish(),
			ChargeableTo: z.string().nullish(),
			EntryAllowed: z.string(),
			EntryNotes: z.string().nullish(),
			VendorId: identifier,
			VendorNotes: z.string().nullish(),
			EntryContactId: identifier.nullish(),
			EntryContactIds: z.array(identifier).nullish(),
			LineItems: z
				.array(
					z.looseObject({
						GlAccountId: identifier.nullish(),
						Quantity: z.number(),
						Memo: z.string().nullish(),
						UnitPrice: z.number(),
					}),
				)
				.nullish(),
			TaskId: identifier.nullish(),
			Task: z
				.looseObject({
					Title: z.string(),
					DueDate: z.string().nullish(),
					Priority: z.string(),
					Status: z.string(),
					PropertyId: identifier.nullish(),
					UnitId: identifier.nullish(),
					AssignedToUserId: identifier,
				})
				.nullish(),
		}),
	}),
	'workOrders.get': z.strictObject({ workOrderId: segment }),
	'workOrders.update': z.strictObject({
		workOrderId: segment,
		body: z.strictObject({
			Title: z.string().nullish(),
			WorkDetails: z.string().nullish(),
			InvoiceNumber: z.string().nullish(),
			ChargeableTo: z.string().nullish(),
			EntryAllowed: z.string(),
			EntryNotes: z.string().nullish(),
			VendorId: identifier,
			VendorNotes: z.string().nullish(),
			EntryContactId: identifier.nullish(),
			EntryContactIds: z.array(identifier).nullish(),
			LineItems: z
				.array(
					z.looseObject({
						GlAccountId: identifier.nullish(),
						Quantity: z.number(),
						Memo: z.string().nullish(),
						UnitPrice: z.number(),
					}),
				)
				.nullish(),
		}),
	}),
	'architecturalRequests.startUpload': z.strictObject({
		architecturalRequestId: segment,
		body: z.strictObject({ FileName: z.string() }),
	}),
	'bankAccounts.startUpload': z.strictObject({
		bankAccountId: segment,
		checkId: segment,
		body: z.strictObject({ FileName: z.string() }),
	}),
	'bills.startUpload': z.strictObject({
		billId: segment,
		body: z.strictObject({ FileName: z.string() }),
	}),
	'files.startUpload': z.strictObject({
		body: z.strictObject({
			EntityType: z.string(),
			EntityId: identifier.nullish(),
			FileName: z.string(),
			Title: z.string(),
			Description: z.string().nullish(),
			CategoryId: identifier,
		}),
	}),
	'rentalProperties.startUpload': z.strictObject({
		propertyId: segment,
		body: z.strictObject({
			FileName: z.string(),
			Description: z.string().nullish(),
			ShowInListing: z.boolean(),
		}),
	}),
	'rentalUnits.startUpload': z.strictObject({
		unitId: segment,
		body: z.strictObject({
			FileName: z.string(),
			Description: z.string().nullish(),
			ShowInListing: z.boolean(),
		}),
	}),
	'tasks.startUpload': z.strictObject({
		taskId: segment,
		taskHistoryId: segment,
		body: z.strictObject({ FileName: z.string() }),
	}),
	'applicants.createAndEmail': z.strictObject({
		body: z.strictObject({
			UnitId: identifier.nullish(),
			FirstName: z.string(),
			LastName: z.string(),
			Email: z.string().nullish(),
			PhoneNumbers: z
				.looseObject({
					Home: z.string().nullish(),
					Work: z.string().nullish(),
					Mobile: z.string().nullish(),
					Fax: z.string().nullish(),
				})
				.nullish(),
			SendRentalApplicationEmail: z.literal(true).default(true),
		}),
	}),
};
export const buildiumEndpointOutputSchemas = {
	'applicationTransactions.list': page,
	'associations.list': page,
	'associations.create': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Reserve: numeric.nullish(),
		Description: scalar.nullish(),
		YearBuilt: numeric.nullish(),
		OperatingBankAccount: scalar.nullish(),
		OperatingBankAccountId: identifier.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AssociationManager: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				CompanyName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				ProfilePhotoUrl: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumbers: z.json().nullish(),
			})
			.nullish(),
		FiscalYearEndDay: numeric.nullish(),
		FiscalYearEndMonth: numeric.nullish(),
		TaxInformation: z
			.looseObject({
				TaxPayerIdType: z.json().nullish(),
				TaxPayerId: z.json().nullish(),
				TaxPayerName1: z.json().nullish(),
				TaxPayerName2: z.json().nullish(),
				Address: z.json().nullish(),
			})
			.nullish(),
	}),
	'committees.list': page,
	'ownershipAccountTransactions.getOwnershipAccountLedger': page,
	'architecturalRequests.list': page,
	'architecturalRequests.create': z.looseObject({
		Id: identifier.nullish(),
		AssociationId: identifier.nullish(),
		OwnershipAccountId: identifier.nullish(),
		Name: scalar.nullish(),
		SubmittedDateTime: scalar.nullish(),
		Status: scalar.nullish(),
		Decision: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		CreatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'files.list': page,
	'inventoryAndAssets.getInventoryAssets': page,
	'leases.list': page,
	'leases.create': z.looseObject({
		Id: identifier.nullish(),
		PropertyId: identifier.nullish(),
		UnitId: identifier.nullish(),
		UnitNumber: scalar.nullish(),
		LeaseFromDate: scalar.nullish(),
		LeaseToDate: scalar.nullish(),
		LeaseType: scalar.nullish(),
		LeaseStatus: scalar.nullish(),
		IsEvictionPending: z.union([z.boolean(), numeric]).nullish(),
		TermType: scalar.nullish(),
		RenewalOfferStatus: scalar.nullish(),
		CurrentTenants: z.array(z.json()).nullish(),
		CurrentNumberOfOccupants: numeric.nullish(),
		AccountDetails: z
			.looseObject({
				SecurityDeposit: z.json().nullish(),
				Rent: z.json().nullish(),
			})
			.nullish(),
		Cosigners: z.array(z.json()).nullish(),
		AutomaticallyMoveOutTenants: z.union([z.boolean(), numeric]).nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		MoveOutData: z.array(z.json()).nullish(),
		PaymentDueDay: numeric.nullish(),
		Tenants: z.array(z.json()).nullish(),
	}),
	'leaseTransactions.getLeaseLedgers': page,
	'rentalProperties.list': page,
	'rentalProperties.create': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		StructureDescription: scalar.nullish(),
		NumberUnits: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		OperatingBankAccountId: identifier.nullish(),
		Reserve: numeric.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		YearBuilt: numeric.nullish(),
		RentalType: scalar.nullish(),
		RentalSubType: scalar.nullish(),
		RentalManager: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				CompanyName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				ProfilePhotoUrl: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumbers: z.json().nullish(),
			})
			.nullish(),
	}),
	'listings.list': page,
	'administration.listUsers': page,
	'applicationTransactions.getLeaseLedgerTransaction': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		ApplicationId: identifier.nullish(),
		PayeeApplicantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'associations.get': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Reserve: numeric.nullish(),
		Description: scalar.nullish(),
		YearBuilt: numeric.nullish(),
		OperatingBankAccount: scalar.nullish(),
		OperatingBankAccountId: identifier.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AssociationManager: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				CompanyName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				ProfilePhotoUrl: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumbers: z.json().nullish(),
			})
			.nullish(),
		FiscalYearEndDay: numeric.nullish(),
		FiscalYearEndMonth: numeric.nullish(),
		TaxInformation: z
			.looseObject({
				TaxPayerIdType: z.json().nullish(),
				TaxPayerId: z.json().nullish(),
				TaxPayerName1: z.json().nullish(),
				TaxPayerName2: z.json().nullish(),
				Address: z.json().nullish(),
			})
			.nullish(),
	}),
	'associations.update': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Reserve: numeric.nullish(),
		Description: scalar.nullish(),
		YearBuilt: numeric.nullish(),
		OperatingBankAccount: scalar.nullish(),
		OperatingBankAccountId: identifier.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AssociationManager: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				CompanyName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				ProfilePhotoUrl: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumbers: z.json().nullish(),
			})
			.nullish(),
		FiscalYearEndDay: numeric.nullish(),
		FiscalYearEndMonth: numeric.nullish(),
		TaxInformation: z
			.looseObject({
				TaxPayerIdType: z.json().nullish(),
				TaxPayerId: z.json().nullish(),
				TaxPayerName1: z.json().nullish(),
				TaxPayerName2: z.json().nullish(),
				Address: z.json().nullish(),
			})
			.nullish(),
	}),
	'committees.get': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		Status: scalar.nullish(),
		StartDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		CreatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'ownershipAccountTransactions.get': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		OwnershipAccountId: identifier.nullish(),
		PayeeAssociationOwnerId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'architecturalRequests.get': z.looseObject({
		Id: identifier.nullish(),
		AssociationId: identifier.nullish(),
		OwnershipAccountId: identifier.nullish(),
		Name: scalar.nullish(),
		SubmittedDateTime: scalar.nullish(),
		Status: scalar.nullish(),
		Decision: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		CreatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'files.get': z.looseObject({
		Id: identifier.nullish(),
		FileEntity: z
			.looseObject({
				Id: z.json().nullish(),
				EntityType: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		CategoryId: identifier.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Size: numeric.nullish(),
		ContentType: scalar.nullish(),
		UploadedDateTime: scalar.nullish(),
	}),
	'files.update': z.looseObject({
		Id: identifier.nullish(),
		FileEntity: z
			.looseObject({
				Id: z.json().nullish(),
				EntityType: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		CategoryId: identifier.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Size: numeric.nullish(),
		ContentType: scalar.nullish(),
		UploadedDateTime: scalar.nullish(),
	}),
	'leases.get': z.looseObject({
		Id: identifier.nullish(),
		PropertyId: identifier.nullish(),
		UnitId: identifier.nullish(),
		UnitNumber: scalar.nullish(),
		LeaseFromDate: scalar.nullish(),
		LeaseToDate: scalar.nullish(),
		LeaseType: scalar.nullish(),
		LeaseStatus: scalar.nullish(),
		IsEvictionPending: z.union([z.boolean(), numeric]).nullish(),
		TermType: scalar.nullish(),
		RenewalOfferStatus: scalar.nullish(),
		CurrentTenants: z.array(z.json()).nullish(),
		CurrentNumberOfOccupants: numeric.nullish(),
		AccountDetails: z
			.looseObject({
				SecurityDeposit: z.json().nullish(),
				Rent: z.json().nullish(),
			})
			.nullish(),
		Cosigners: z.array(z.json()).nullish(),
		AutomaticallyMoveOutTenants: z.union([z.boolean(), numeric]).nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		MoveOutData: z.array(z.json()).nullish(),
		PaymentDueDay: numeric.nullish(),
		Tenants: z.array(z.json()).nullish(),
	}),
	'leases.update': z.looseObject({
		Id: identifier.nullish(),
		PropertyId: identifier.nullish(),
		UnitId: identifier.nullish(),
		UnitNumber: scalar.nullish(),
		LeaseFromDate: scalar.nullish(),
		LeaseToDate: scalar.nullish(),
		LeaseType: scalar.nullish(),
		LeaseStatus: scalar.nullish(),
		IsEvictionPending: z.union([z.boolean(), numeric]).nullish(),
		TermType: scalar.nullish(),
		RenewalOfferStatus: scalar.nullish(),
		CurrentTenants: z.array(z.json()).nullish(),
		CurrentNumberOfOccupants: numeric.nullish(),
		AccountDetails: z
			.looseObject({
				SecurityDeposit: z.json().nullish(),
				Rent: z.json().nullish(),
			})
			.nullish(),
		Cosigners: z.array(z.json()).nullish(),
		AutomaticallyMoveOutTenants: z.union([z.boolean(), numeric]).nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		MoveOutData: z.array(z.json()).nullish(),
		PaymentDueDay: numeric.nullish(),
		Tenants: z.array(z.json()).nullish(),
	}),
	'leaseTransactions.getLeaseLedgerTransaction': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		LeaseId: identifier.nullish(),
		PayeeTenantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'rentalProperties.get': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		StructureDescription: scalar.nullish(),
		NumberUnits: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		OperatingBankAccountId: identifier.nullish(),
		Reserve: numeric.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		YearBuilt: numeric.nullish(),
		RentalType: scalar.nullish(),
		RentalSubType: scalar.nullish(),
		RentalManager: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				CompanyName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				ProfilePhotoUrl: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumbers: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalProperties.update': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		StructureDescription: scalar.nullish(),
		NumberUnits: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		OperatingBankAccountId: identifier.nullish(),
		Reserve: numeric.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		YearBuilt: numeric.nullish(),
		RentalType: scalar.nullish(),
		RentalSubType: scalar.nullish(),
		RentalManager: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				CompanyName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				ProfilePhotoUrl: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumbers: z.json().nullish(),
			})
			.nullish(),
	}),
	'listings.getForUnit': z.looseObject({
		ListingDate: scalar.nullish(),
		Rent: numeric.nullish(),
		Deposit: numeric.nullish(),
		LeaseTerms: scalar.nullish(),
		AvailableDate: scalar.nullish(),
		IsManagedExternally: z.union([z.boolean(), numeric]).nullish(),
		RentalApplicationUrl: scalar.nullish(),
		Contact: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumber: z.json().nullish(),
				Website: z.json().nullish(),
			})
			.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Address: z.json().nullish(),
				NumberUnits: z.json().nullish(),
				StructureDescription: z.json().nullish(),
				YearBuilt: z.json().nullish(),
				Features: z.json().nullish(),
				IncludedInRent: z.json().nullish(),
				Files: z.json().nullish(),
			})
			.nullish(),
		Unit: z
			.looseObject({
				Id: z.json().nullish(),
				UnitNumber: z.json().nullish(),
				Address: z.json().nullish(),
				UnitBedrooms: z.json().nullish(),
				UnitBathrooms: z.json().nullish(),
				UnitSize: z.json().nullish(),
				Description: z.json().nullish(),
				MarketRent: z.json().nullish(),
				Features: z.json().nullish(),
				Files: z.json().nullish(),
			})
			.nullish(),
	}),
	'listings.upsert': z.looseObject({
		ListingDate: scalar.nullish(),
		Rent: numeric.nullish(),
		Deposit: numeric.nullish(),
		LeaseTerms: scalar.nullish(),
		AvailableDate: scalar.nullish(),
		IsManagedExternally: z.union([z.boolean(), numeric]).nullish(),
		RentalApplicationUrl: scalar.nullish(),
		Contact: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumber: z.json().nullish(),
				Website: z.json().nullish(),
			})
			.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Address: z.json().nullish(),
				NumberUnits: z.json().nullish(),
				StructureDescription: z.json().nullish(),
				YearBuilt: z.json().nullish(),
				Features: z.json().nullish(),
				IncludedInRent: z.json().nullish(),
				Files: z.json().nullish(),
			})
			.nullish(),
		Unit: z
			.looseObject({
				Id: z.json().nullish(),
				UnitNumber: z.json().nullish(),
				Address: z.json().nullish(),
				UnitBedrooms: z.json().nullish(),
				UnitBathrooms: z.json().nullish(),
				UnitSize: z.json().nullish(),
				Description: z.json().nullish(),
				MarketRent: z.json().nullish(),
				Features: z.json().nullish(),
				Files: z.json().nullish(),
			})
			.nullish(),
	}),
	'listings.delistUnit': map.nullable(),
	'administration.getUser': z.looseObject({
		Id: identifier.nullish(),
		UserTypes: z.array(z.json()).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		LastLogin: scalar.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		CompanyName: scalar.nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		UserRole: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Description: z.json().nullish(),
				NumberOfUsers: z.json().nullish(),
			})
			.nullish(),
		IsCompany: z.union([z.boolean(), numeric]).nullish(),
	}),
	'applicationTransactions.getApplicationOutstandingBalances': page,
	'architecturalRequests.getFilesHistoryPaged': z.union([
		page,
		z.looseObject({
			Id: identifier,
			Title: scalar.nullish(),
			PhysicalFileName: scalar.nullish(),
			Size: numeric.nullish(),
			ContentType: scalar.nullish(),
			UploadedDateTime: scalar.nullish(),
		}),
	]),
	'ownershipAccountTransactions.getOwnershipAccountOutstandingBalances': page,
	'associationUnits.list': page,
	'associationUnits.create': z.looseObject({
		Id: identifier.nullish(),
		AssociationId: identifier.nullish(),
		AssociationName: scalar.nullish(),
		UnitNumber: scalar.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		UnitBedrooms: scalar.nullish(),
		UnitBathrooms: scalar.nullish(),
		UnitSize: numeric.nullish(),
	}),
	'inventoryAndAssets.createInventoryAsset': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		CategoryId: identifier.nullish(),
		CategoryName: scalar.nullish(),
		Make: scalar.nullish(),
		Model: scalar.nullish(),
		Description: scalar.nullish(),
		ItemType: scalar.nullish(),
		PropertyId: identifier.nullish(),
		PropertyName: scalar.nullish(),
		AccountingBookId: identifier.nullish(),
		CompanyName: scalar.nullish(),
		UnitId: identifier.nullish(),
		UnitNumber: scalar.nullish(),
		InventoryStorageId: identifier.nullish(),
		InventoryStorageName: scalar.nullish(),
		Status: scalar.nullish(),
		ItemId: identifier.nullish(),
		SerialNumber: scalar.nullish(),
		WarrantyEndDate: scalar.nullish(),
		Quantity: numeric.nullish(),
		MinimumQuantityInStorage: numeric.nullish(),
	}),
	'leaseTransactions.getLeaseOutstandingBalances': page,
	'listings.listContacts': page,
	'listings.createContact': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumber: scalar.nullish(),
		Website: scalar.nullish(),
	}),
	'administration.listUserRoles': page,
	'applicationTransactions.getApplicationCharges': page,
	'applicationTransactions.createApplicationLedgerCharge': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		ApplicationId: identifier.nullish(),
		PayeeApplicantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'ownershipAccountTransactions.listOwnershipAccountCharges': page,
	'ownershipAccountTransactions.createCharge': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		OwnershipAccountId: identifier.nullish(),
		PayeeAssociationOwnerId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'associationUnits.get': z.looseObject({
		Id: identifier.nullish(),
		AssociationId: identifier.nullish(),
		AssociationName: scalar.nullish(),
		UnitNumber: scalar.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		UnitBedrooms: scalar.nullish(),
		UnitBathrooms: scalar.nullish(),
		UnitSize: numeric.nullish(),
	}),
	'associationUnits.update': z.looseObject({
		Id: identifier.nullish(),
		AssociationId: identifier.nullish(),
		AssociationName: scalar.nullish(),
		UnitNumber: scalar.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		UnitBedrooms: scalar.nullish(),
		UnitBathrooms: scalar.nullish(),
		UnitSize: numeric.nullish(),
	}),
	'files.getDownloadUrl': z.looseObject({ DownloadUrl: scalar.nullish() }),
	'inventoryAndAssets.updateInventoryAsset': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		CategoryId: identifier.nullish(),
		CategoryName: scalar.nullish(),
		Make: scalar.nullish(),
		Model: scalar.nullish(),
		Description: scalar.nullish(),
		ItemType: scalar.nullish(),
		PropertyId: identifier.nullish(),
		PropertyName: scalar.nullish(),
		AccountingBookId: identifier.nullish(),
		CompanyName: scalar.nullish(),
		UnitId: identifier.nullish(),
		UnitNumber: scalar.nullish(),
		InventoryStorageId: identifier.nullish(),
		InventoryStorageName: scalar.nullish(),
		Status: scalar.nullish(),
		ItemId: identifier.nullish(),
		SerialNumber: scalar.nullish(),
		WarrantyEndDate: scalar.nullish(),
		Quantity: numeric.nullish(),
		MinimumQuantityInStorage: numeric.nullish(),
	}),
	'inventoryAndAssets.getInventoryAsset': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		CategoryId: identifier.nullish(),
		CategoryName: scalar.nullish(),
		Make: scalar.nullish(),
		Model: scalar.nullish(),
		Description: scalar.nullish(),
		ItemType: scalar.nullish(),
		PropertyId: identifier.nullish(),
		PropertyName: scalar.nullish(),
		AccountingBookId: identifier.nullish(),
		CompanyName: scalar.nullish(),
		UnitId: identifier.nullish(),
		UnitNumber: scalar.nullish(),
		InventoryStorageId: identifier.nullish(),
		InventoryStorageName: scalar.nullish(),
		Status: scalar.nullish(),
		ItemId: identifier.nullish(),
		SerialNumber: scalar.nullish(),
		WarrantyEndDate: scalar.nullish(),
		Quantity: numeric.nullish(),
		MinimumQuantityInStorage: numeric.nullish(),
	}),
	'inventoryAndAssets.deleteInventoryAsset': map.nullable(),
	'leaseTransactions.listCharges': page,
	'leaseTransactions.createCharge': z.array(
		z.looseObject({
			Id: z.json().nullish(),
			Date: z.json().nullish(),
			TransactionType: z.json().nullish(),
			TransactionTypeEnum: z.json().nullish(),
			TotalAmount: z.json().nullish(),
			CheckNumber: z.json().nullish(),
			LeaseId: z.json().nullish(),
			PayeeTenantId: z.json().nullish(),
			PaymentMethod: z.json().nullish(),
			Journal: z.json().nullish(),
		}),
	),
	'listings.getContact': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumber: scalar.nullish(),
		Website: scalar.nullish(),
	}),
	'listings.updateContact': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumber: scalar.nullish(),
		Website: scalar.nullish(),
	}),
	'administration.getUserRole': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		NumberOfUsers: numeric.nullish(),
	}),
	'applicationTransactions.getApplicationLedgerCharge': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Memo: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'applicationTransactions.updateApplicationLedgerCharge': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		ApplicationId: identifier.nullish(),
		PayeeApplicantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'ownershipAccounts.list': page,
	'ownershipAccounts.createAssociation': z.looseObject({
		Id: identifier.nullish(),
		AssociationId: identifier.nullish(),
		UnitId: identifier.nullish(),
		Status: scalar.nullish(),
		DateOfPurchase: scalar.nullish(),
		DateOfSale: scalar.nullish(),
		Comments: scalar.nullish(),
		AssociationOwnerIds: z.array(z.json()).nullish(),
		DelinquencyStatus: scalar.nullish(),
	}),
	'ownershipAccountTransactions.getOwnershipAccountCharge': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Memo: scalar.nullish(),
		BillId: identifier.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'ownershipAccountTransactions.updateOwnershipAccountCharge': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		OwnershipAccountId: identifier.nullish(),
		PayeeAssociationOwnerId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'leaseTransactions.getCharge': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Memo: scalar.nullish(),
		BillId: identifier.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'leaseTransactions.updateLeaseCharge': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		LeaseId: identifier.nullish(),
		PayeeTenantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'leases.getMoveOutInformation': page,
	'leases.createMoveOutData': z.looseObject({
		TenantId: identifier.nullish(),
		MoveOutDate: scalar.nullish(),
		NoticeGivenDate: scalar.nullish(),
	}),
	'rentalProperties.inactivate': map.nullable(),
	'inventoryAndAssets.getAssetServiceHistory': page,
	'inventoryAndAssets.createAssetServiceHistory': z.looseObject({
		Id: identifier.nullish(),
		EventType: scalar.nullish(),
		EventDate: scalar.nullish(),
		Details: scalar.nullish(),
	}),
	'ownershipAccounts.get': z.looseObject({
		Id: identifier.nullish(),
		AssociationId: identifier.nullish(),
		UnitId: identifier.nullish(),
		Status: scalar.nullish(),
		DateOfPurchase: scalar.nullish(),
		DateOfSale: scalar.nullish(),
		Comments: scalar.nullish(),
		AssociationOwnerIds: z.array(z.json()).nullish(),
		DelinquencyStatus: scalar.nullish(),
	}),
	'ownershipAccounts.updateAssociation': z.looseObject({
		Id: identifier.nullish(),
		AssociationId: identifier.nullish(),
		UnitId: identifier.nullish(),
		Status: scalar.nullish(),
		DateOfPurchase: scalar.nullish(),
		DateOfSale: scalar.nullish(),
		Comments: scalar.nullish(),
		AssociationOwnerIds: z.array(z.json()).nullish(),
		DelinquencyStatus: scalar.nullish(),
	}),
	'leases.getMoveOutData': z.looseObject({
		TenantId: identifier.nullish(),
		MoveOutDate: scalar.nullish(),
		NoticeGivenDate: scalar.nullish(),
	}),
	'leases.undoTenantMoveout': map.nullable(),
	'rentalProperties.reactivate': map.nullable(),
	'inventoryAndAssets.getAssetServiceHistoryById': z.looseObject({
		Id: identifier.nullish(),
		EventType: scalar.nullish(),
		EventDate: scalar.nullish(),
		Details: scalar.nullish(),
	}),
	'associationOwners.list': page,
	'associationOwners.create': z.looseObject({
		Id: identifier.nullish(),
		UserLeases: z.array(z.json()).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		PrimaryAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AlternateAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		Comment: scalar.nullish(),
		EmergencyContact: z
			.looseObject({
				Name: z.json().nullish(),
				RelationshipDescription: z.json().nullish(),
				Phone: z.json().nullish(),
				Email: z.json().nullish(),
			})
			.nullish(),
		OwnershipAccounts: z.array(z.json()).nullish(),
		MailingPreference: scalar.nullish(),
		Vehicles: z.array(z.json()).nullish(),
		OccupiesUnit: z.union([z.boolean(), numeric]).nullish(),
		BoardMemberTerms: z.array(z.json()).nullish(),
		CreatedDateTime: scalar.nullish(),
		TaxId: identifier.nullish(),
		DelinquencyStatus: scalar.nullish(),
	}),
	'ownershipAccountTransactions.createOwnershipAccountLedgerPayment':
		z.looseObject({
			Id: identifier.nullish(),
			Date: scalar.nullish(),
			TransactionType: scalar.nullish(),
			TransactionTypeEnum: scalar.nullish(),
			TotalAmount: numeric.nullish(),
			CheckNumber: scalar.nullish(),
			OwnershipAccountId: identifier.nullish(),
			PayeeAssociationOwnerId: identifier.nullish(),
			PaymentMethod: scalar.nullish(),
			Journal: z
				.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
				.nullish(),
		}),
	'rentalProperties.getPreferredVendors': page,
	'rentalProperties.updatePreferredVendors': z.array(
		z.looseObject({
			Id: z.json().nullish(),
			FirstName: z.json().nullish(),
			LastName: z.json().nullish(),
			CompanyName: z.json().nullish(),
			PrimaryEmail: z.json().nullish(),
			AlternateEmail: z.json().nullish(),
			PhoneNumbers: z.json().nullish(),
			Website: z.json().nullish(),
			IsCompany: z.json().nullish(),
		}),
	),
	'applicationTransactions.createApplicationLedgerPayment': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		ApplicationId: identifier.nullish(),
		PayeeApplicantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'associationOwners.get': z.looseObject({
		Id: identifier.nullish(),
		UserLeases: z.array(z.json()).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		PrimaryAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AlternateAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		Comment: scalar.nullish(),
		EmergencyContact: z
			.looseObject({
				Name: z.json().nullish(),
				RelationshipDescription: z.json().nullish(),
				Phone: z.json().nullish(),
				Email: z.json().nullish(),
			})
			.nullish(),
		OwnershipAccounts: z.array(z.json()).nullish(),
		MailingPreference: scalar.nullish(),
		Vehicles: z.array(z.json()).nullish(),
		OccupiesUnit: z.union([z.boolean(), numeric]).nullish(),
		BoardMemberTerms: z.array(z.json()).nullish(),
		CreatedDateTime: scalar.nullish(),
		TaxId: identifier.nullish(),
		DelinquencyStatus: scalar.nullish(),
	}),
	'associationOwners.update': z.looseObject({
		Id: identifier.nullish(),
		UserLeases: z.array(z.json()).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		PrimaryAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AlternateAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		Comment: scalar.nullish(),
		EmergencyContact: z
			.looseObject({
				Name: z.json().nullish(),
				RelationshipDescription: z.json().nullish(),
				Phone: z.json().nullish(),
				Email: z.json().nullish(),
			})
			.nullish(),
		OwnershipAccounts: z.array(z.json()).nullish(),
		MailingPreference: scalar.nullish(),
		Vehicles: z.array(z.json()).nullish(),
		OccupiesUnit: z.union([z.boolean(), numeric]).nullish(),
		BoardMemberTerms: z.array(z.json()).nullish(),
		CreatedDateTime: scalar.nullish(),
		TaxId: identifier.nullish(),
		DelinquencyStatus: scalar.nullish(),
	}),
	'ownershipAccountTransactions.createOwnershipAccountAutoAllocatedPayment':
		z.looseObject({
			Id: identifier.nullish(),
			Date: scalar.nullish(),
			TransactionType: scalar.nullish(),
			TransactionTypeEnum: scalar.nullish(),
			TotalAmount: numeric.nullish(),
			CheckNumber: scalar.nullish(),
			OwnershipAccountId: identifier.nullish(),
			PayeeAssociationOwnerId: identifier.nullish(),
			PaymentMethod: scalar.nullish(),
			Journal: z
				.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
				.nullish(),
		}),
	'leaseTransactions.createPayment': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		LeaseId: identifier.nullish(),
		PayeeTenantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'applicationTransactions.createApplicationAutoAllocatedPayment':
		z.looseObject({
			Id: identifier.nullish(),
			Date: scalar.nullish(),
			TransactionTypeEnum: scalar.nullish(),
			TotalAmount: numeric.nullish(),
			CheckNumber: scalar.nullish(),
			ApplicationId: identifier.nullish(),
			PayeeApplicantId: identifier.nullish(),
			PaymentMethod: scalar.nullish(),
			Journal: z
				.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
				.nullish(),
		}),
	'inventoryAndAssets.listAssetCategories': page,
	'ownershipAccountTransactions.updateOwnershipAccountLedgerPayment':
		z.looseObject({
			Id: identifier.nullish(),
			Date: scalar.nullish(),
			TransactionType: scalar.nullish(),
			TransactionTypeEnum: scalar.nullish(),
			TotalAmount: numeric.nullish(),
			CheckNumber: scalar.nullish(),
			OwnershipAccountId: identifier.nullish(),
			PayeeAssociationOwnerId: identifier.nullish(),
			PaymentMethod: scalar.nullish(),
			Journal: z
				.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
				.nullish(),
		}),
	'associationTenants.list': page,
	'associationTenants.create': z.looseObject({
		Id: identifier.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		PrimaryAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AlternateAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		Comment: scalar.nullish(),
		EmergencyContact: z
			.looseObject({
				Name: z.json().nullish(),
				RelationshipDescription: z.json().nullish(),
				Phone: z.json().nullish(),
				Email: z.json().nullish(),
			})
			.nullish(),
		OwnershipAccounts: z.array(z.json()).nullish(),
		MoveInDate: scalar.nullish(),
		MoveOutDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
	}),
	'leaseTransactions.createLeaseAutoAllocatedPayment': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		LeaseId: identifier.nullish(),
		PayeeTenantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'leases.getNotes': page,
	'leases.createNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'applicationTransactions.updateApplicationLedgerPayment': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		ApplicationId: identifier.nullish(),
		PayeeApplicantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'ownershipAccountTransactions.createOwnershipAccountCredit': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		OwnershipAccountId: identifier.nullish(),
		PayeeAssociationOwnerId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'associationTenants.get': z.looseObject({
		Id: identifier.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		PrimaryAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AlternateAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		Comment: scalar.nullish(),
		EmergencyContact: z
			.looseObject({
				Name: z.json().nullish(),
				RelationshipDescription: z.json().nullish(),
				Phone: z.json().nullish(),
				Email: z.json().nullish(),
			})
			.nullish(),
		OwnershipAccounts: z.array(z.json()).nullish(),
		MoveInDate: scalar.nullish(),
		MoveOutDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
	}),
	'associationTenants.update': z.looseObject({
		Id: identifier.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		PrimaryAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AlternateAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		Comment: scalar.nullish(),
		EmergencyContact: z
			.looseObject({
				Name: z.json().nullish(),
				RelationshipDescription: z.json().nullish(),
				Phone: z.json().nullish(),
				Email: z.json().nullish(),
			})
			.nullish(),
		OwnershipAccounts: z.array(z.json()).nullish(),
		MoveInDate: scalar.nullish(),
		MoveOutDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
	}),
	'inventoryAndAssets.getInventoryStorages': page,
	'leases.getNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'leases.updateNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'leaseTransactions.updateLeaseLedgerPayment': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		LeaseId: identifier.nullish(),
		PayeeTenantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'leaseTransactions.createLeaseReversePayment': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		LeaseId: identifier.nullish(),
		PayeeTenantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'applicationTransactions.createApplicationLedgerReversePayment':
		z.looseObject({
			Id: identifier.nullish(),
			Date: scalar.nullish(),
			TransactionTypeEnum: scalar.nullish(),
			TotalAmount: numeric.nullish(),
			CheckNumber: scalar.nullish(),
			ApplicationId: identifier.nullish(),
			PayeeApplicantId: identifier.nullish(),
			PaymentMethod: scalar.nullish(),
			Journal: z
				.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
				.nullish(),
		}),
	'ownershipAccountTransactions.getOwnershipAccountRefund': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		Payees: z.array(z.json()).nullish(),
		Memo: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'leaseTransactions.getLeaseLedgerRefund': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		Payees: z.array(z.json()).nullish(),
		Memo: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'applicationTransactions.getApplicationLedgerRefund': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		Payees: z.array(z.json()).nullish(),
		Memo: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'ownershipAccountTransactions.createOwnershipAccountRefund': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		Payees: z.array(z.json()).nullish(),
		Memo: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'leaseTransactions.createLeaseLedgerRefund': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		Payees: z.array(z.json()).nullish(),
		Memo: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'applicationTransactions.createApplicationLedgerRefund': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		Payees: z.array(z.json()).nullish(),
		Memo: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'ownershipAccountTransactions.createOwnershipAccountDepositWithholding':
		z.looseObject({
			Id: identifier.nullish(),
			Date: scalar.nullish(),
			TransactionType: scalar.nullish(),
			TransactionTypeEnum: scalar.nullish(),
			TotalAmount: numeric.nullish(),
			CheckNumber: scalar.nullish(),
			OwnershipAccountId: identifier.nullish(),
			PayeeAssociationOwnerId: identifier.nullish(),
			PaymentMethod: scalar.nullish(),
			Journal: z
				.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
				.nullish(),
		}),
	'leaseTransactions.createLeaseCredit': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		LeaseId: identifier.nullish(),
		PayeeTenantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'leases.listRenewalsForAllProperties': page,
	'ownershipAccountTransactions.updateOwnershipAccountDepositWithholding':
		z.looseObject({
			Id: identifier.nullish(),
			Date: scalar.nullish(),
			TransactionType: scalar.nullish(),
			TransactionTypeEnum: scalar.nullish(),
			TotalAmount: numeric.nullish(),
			CheckNumber: scalar.nullish(),
			OwnershipAccountId: identifier.nullish(),
			PayeeAssociationOwnerId: identifier.nullish(),
			PaymentMethod: scalar.nullish(),
			Journal: z
				.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
				.nullish(),
		}),
	'leaseTransactions.createLeaseLedgerDepositWithholding': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		LeaseId: identifier.nullish(),
		PayeeTenantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'leases.listRenewals': page,
	'leases.createRenewal': z.looseObject({
		Id: identifier.nullish(),
		LeaseStatus: scalar.nullish(),
		LeaseFromDate: scalar.nullish(),
		LeaseToDate: scalar.nullish(),
		LeaseType: scalar.nullish(),
		Rent: numeric.nullish(),
		RentId: identifier.nullish(),
		TenantIds: z.array(z.json()).nullish(),
	}),
	'ownershipAccountTransactions.getAssociationRecurringTransaction': page,
	'leaseTransactions.updateDepositWithholding': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TransactionTypeEnum: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		LeaseId: identifier.nullish(),
		PayeeTenantId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
	}),
	'leases.getRenewal': z.looseObject({
		Id: identifier.nullish(),
		LeaseStatus: scalar.nullish(),
		LeaseFromDate: scalar.nullish(),
		LeaseToDate: scalar.nullish(),
		LeaseType: scalar.nullish(),
		Rent: numeric.nullish(),
		RentId: identifier.nullish(),
		TenantIds: z.array(z.json()).nullish(),
	}),
	'leaseTransactions.getLeaseRecurringTransactions': page,
	'account.get': z.looseObject({
		Id: identifier.nullish(),
		CompanyName: scalar.nullish(),
		Url: scalar.nullish(),
		Contact: z
			.looseObject({
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Address: z.json().nullish(),
				PhoneNumber: z.json().nullish(),
			})
			.nullish(),
		AccountingSettings: z
			.looseObject({
				AccountingBookId: z.json().nullish(),
				DefaultBankAccountId: z.json().nullish(),
				DefaultAccountingBasis: z.json().nullish(),
				TrustAccountWarning: z.json().nullish(),
				FiscalYearEndMonth: z.json().nullish(),
				FiscalYearEndDay: z.json().nullish(),
			})
			.nullish(),
	}),
	'administration.getAccountingLockPeriodSettings': z.looseObject({
		Global: z.looseObject({ LockDate: z.json().nullish() }).nullish(),
		Overrides: z.array(z.json()).nullish(),
		FinancialAdministratorUserIds: z.array(z.json()).nullish(),
	}),
	'administration.getGlobalPartialPaymentSettings': z.looseObject({
		RequirePaymentsInFull: z.union([z.boolean(), numeric]).nullish(),
	}),
	'administration.patchGlobalPartialPaymentSettings': z.looseObject({
		RequirePaymentsInFull: z.union([z.boolean(), numeric]).nullish(),
	}),
	'applicants.list': page,
	'applicants.create': z.looseObject({
		Id: identifier.nullish(),
		ApplicantGroupId: identifier.nullish(),
		PropertyId: identifier.nullish(),
		UnitId: identifier.nullish(),
		TenantId: identifier.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		Status: scalar.nullish(),
		Applications: z.array(z.json()).nullish(),
		UnsubmittedApplications: z.array(z.json()).nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'applicants.get': z.looseObject({
		Id: identifier.nullish(),
		ApplicantGroupId: identifier.nullish(),
		PropertyId: identifier.nullish(),
		UnitId: identifier.nullish(),
		TenantId: identifier.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		Status: scalar.nullish(),
		Applications: z.array(z.json()).nullish(),
		UnsubmittedApplications: z.array(z.json()).nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'applicants.update': z.looseObject({
		Id: identifier.nullish(),
		ApplicantGroupId: identifier.nullish(),
		PropertyId: identifier.nullish(),
		UnitId: identifier.nullish(),
		TenantId: identifier.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		Status: scalar.nullish(),
		Applications: z.array(z.json()).nullish(),
		UnsubmittedApplications: z.array(z.json()).nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'applicants.getApplications': page,
	'applicants.getApplication': z.looseObject({
		Id: identifier.nullish(),
		ApplicationNumber: scalar.nullish(),
		ApplicationStatus: scalar.nullish(),
		ApplicationSubmittedDateTime: scalar.nullish(),
		Application: z.array(z.json()).nullish(),
	}),
	'applicants.updateApplication': z.looseObject({
		Id: identifier.nullish(),
		ApplicationNumber: scalar.nullish(),
		ApplicationStatus: scalar.nullish(),
		ApplicationSubmittedDateTime: scalar.nullish(),
		Application: z.array(z.json()).nullish(),
	}),
	'applicants.listNotes': page,
	'applicants.createNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'applicants.getNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'applicants.getGroups': page,
	'applicants.createGroup': z.looseObject({
		Id: identifier.nullish(),
		PropertyId: identifier.nullish(),
		UnitId: identifier.nullish(),
		ApplicationGroupStatus: scalar.nullish(),
		Applicants: z.array(z.json()).nullish(),
	}),
	'applicants.getGroup': z.looseObject({
		Id: identifier.nullish(),
		PropertyId: identifier.nullish(),
		UnitId: identifier.nullish(),
		ApplicationGroupStatus: scalar.nullish(),
		Applicants: z.array(z.json()).nullish(),
	}),
	'applicants.updateGroup': z.looseObject({
		Id: identifier.nullish(),
		PropertyId: identifier.nullish(),
		UnitId: identifier.nullish(),
		ApplicationGroupStatus: scalar.nullish(),
		Applicants: z.array(z.json()).nullish(),
	}),
	'applicants.getGroupNotes': page,
	'applicants.createApplicationGroupNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'applicants.getGroupNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'applicants.updateApplicationGroupNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'boardMembers.listAssociation': page,
	'boardMembers.create': z.looseObject({
		Id: identifier.nullish(),
		AssociationOwnerId: identifier.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		BoardPositionType: scalar.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
	}),
	'boardMembers.getAssociation': z.looseObject({
		Id: identifier.nullish(),
		AssociationOwnerId: identifier.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		BoardPositionType: scalar.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
	}),
	'boardMembers.update': z.looseObject({
		Id: identifier.nullish(),
		AssociationOwnerId: identifier.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		BoardPositionType: scalar.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
	}),
	'boardMembers.delete': map.nullable(),
	'associations.getEPaySettings': z.looseObject({
		EFTPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		CreditCardPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		OfflinePayments: z
			.looseObject({
				DisplayInfoInResidentCenter: z.json().nullish(),
				DisplayCompanyAddress: z.json().nullish(),
				PaymentInstructions: z.json().nullish(),
			})
			.nullish(),
	}),
	'associations.updateEPaySettings': z.looseObject({
		EFTPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		CreditCardPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		OfflinePayments: z
			.looseObject({
				DisplayInfoInResidentCenter: z.json().nullish(),
				DisplayCompanyAddress: z.json().nullish(),
				PaymentInstructions: z.json().nullish(),
			})
			.nullish(),
	}),
	'associations.inactivate': map.nullable(),
	'associationMeterReadings.getMeterReadingsForAssociation': page,
	'associationMeterReadings.deleteMeterReadingDetailsForAssociation':
		map.nullable(),
	'associationMeterReadings.getDetails': z.looseObject({
		ReadingDate: scalar.nullish(),
		MeterType: scalar.nullish(),
		Details: z.array(z.json()).nullish(),
	}),
	'associationMeterReadings.upsertDetails': z.looseObject({
		ReadingDate: scalar.nullish(),
		MeterType: scalar.nullish(),
		Details: z.array(z.json()).nullish(),
	}),
	'associations.getNotes': page,
	'associations.createNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associations.getNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associations.updateNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associations.reactivate': map.nullable(),
	'associations.getPreferredVendors': page,
	'associations.updatePreferredVendors': z.array(
		z.looseObject({
			Id: z.json().nullish(),
			FirstName: z.json().nullish(),
			LastName: z.json().nullish(),
			CompanyName: z.json().nullish(),
			PrimaryEmail: z.json().nullish(),
			AlternateEmail: z.json().nullish(),
			PhoneNumbers: z.json().nullish(),
			Website: z.json().nullish(),
			IsCompany: z.json().nullish(),
		}),
	),
	'associations.getBankLockBoxData': page,
	'associationOwners.getNotes': page,
	'associationOwners.createNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associationOwners.getNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associationOwners.updateNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associationOwners.getUnitOccupancyStatuses': page,
	'associationOwners.getUnitOccupancyStatusesById': z.looseObject({
		UnitId: identifier.nullish(),
		IsOccupied: z.union([z.boolean(), numeric]).nullish(),
	}),
	'associationOwners.updateOccupancyStatus': z.looseObject({
		UnitId: identifier.nullish(),
		IsOccupied: z.union([z.boolean(), numeric]).nullish(),
	}),
	'ownershipAccounts.getAssociationNotes': page,
	'ownershipAccounts.createAssociationNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'ownershipAccounts.getAssociationNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'ownershipAccounts.updateAssociationNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'ownershipAccounts.getPartialPaymentSettings': z.looseObject({
		RequirePaymentsInFull: z.union([z.boolean(), numeric]).nullish(),
	}),
	'ownershipAccounts.patchPartialPayment': z.looseObject({
		RequirePaymentsInFull: z.union([z.boolean(), numeric]).nullish(),
	}),
	'ownershipAccountTransactions.createOwnershipAccountsChargeRecurringTransaction':
		z.looseObject({
			Id: identifier.nullish(),
			OwnershipAccountId: identifier.nullish(),
			GLAccountId: identifier.nullish(),
			RentId: identifier.nullish(),
			Amount: numeric.nullish(),
			Memo: scalar.nullish(),
			FirstOccurrenceDate: scalar.nullish(),
			NextOccurrenceDate: scalar.nullish(),
			PostDaysInAdvance: numeric.nullish(),
			OccurrencesRemaining: numeric.nullish(),
			Frequency: scalar.nullish(),
			Duration: scalar.nullish(),
		}),
	'ownershipAccountTransactions.getOwnershipAccountsChargeRecurringTransaction':
		z.looseObject({
			Id: identifier.nullish(),
			OwnershipAccountId: identifier.nullish(),
			GLAccountId: identifier.nullish(),
			RentId: identifier.nullish(),
			Amount: numeric.nullish(),
			Memo: scalar.nullish(),
			FirstOccurrenceDate: scalar.nullish(),
			NextOccurrenceDate: scalar.nullish(),
			PostDaysInAdvance: numeric.nullish(),
			OccurrencesRemaining: numeric.nullish(),
			Frequency: scalar.nullish(),
			Duration: scalar.nullish(),
		}),
	'ownershipAccountTransactions.createOwnershipAccountCreditRecurringTransaction':
		z.looseObject({
			Id: identifier.nullish(),
			OwnershipAccountId: identifier.nullish(),
			CreditType: scalar.nullish(),
			OffsettingGLAccountId: identifier.nullish(),
			PostingRuleGLAccountId: identifier.nullish(),
			Lines: z.array(z.json()).nullish(),
			Amount: numeric.nullish(),
			OccurrencesRemaining: numeric.nullish(),
			FirstOccurrenceDate: scalar.nullish(),
			NextOccurrenceDate: scalar.nullish(),
			PostDaysInAdvance: numeric.nullish(),
			Memo: scalar.nullish(),
			Frequency: scalar.nullish(),
			Duration: scalar.nullish(),
		}),
	'ownershipAccountTransactions.getOwnershipAccountRecurringCredit':
		z.looseObject({
			Id: identifier.nullish(),
			OwnershipAccountId: identifier.nullish(),
			CreditType: scalar.nullish(),
			OffsettingGLAccountId: identifier.nullish(),
			PostingRuleGLAccountId: identifier.nullish(),
			Lines: z.array(z.json()).nullish(),
			Amount: numeric.nullish(),
			OccurrencesRemaining: numeric.nullish(),
			FirstOccurrenceDate: scalar.nullish(),
			NextOccurrenceDate: scalar.nullish(),
			PostDaysInAdvance: numeric.nullish(),
			Memo: scalar.nullish(),
			Frequency: scalar.nullish(),
			Duration: scalar.nullish(),
		}),
	'ownershipAccountTransactions.createOwnershipAccountRecurringPayment':
		z.looseObject({
			Id: identifier.nullish(),
			OwnershipAccountId: identifier.nullish(),
			Payer: z
				.looseObject({
					Id: z.json().nullish(),
					Name: z.json().nullish(),
					Type: z.json().nullish(),
					Href: z.json().nullish(),
				})
				.nullish(),
			PaymentMethod: scalar.nullish(),
			Lines: z.array(z.json()).nullish(),
			Amount: numeric.nullish(),
			FirstOccurrenceDate: scalar.nullish(),
			NextOccurrenceDate: scalar.nullish(),
			PostDaysInAdvance: numeric.nullish(),
			Frequency: scalar.nullish(),
			Duration: scalar.nullish(),
			OccurrencesRemaining: numeric.nullish(),
			Memo: scalar.nullish(),
		}),
	'ownershipAccountTransactions.getRecurringOwnershipAccountPayments':
		z.looseObject({
			Id: identifier.nullish(),
			OwnershipAccountId: identifier.nullish(),
			Payer: z
				.looseObject({
					Id: z.json().nullish(),
					Name: z.json().nullish(),
					Type: z.json().nullish(),
					Href: z.json().nullish(),
				})
				.nullish(),
			PaymentMethod: scalar.nullish(),
			Lines: z.array(z.json()).nullish(),
			Amount: numeric.nullish(),
			FirstOccurrenceDate: scalar.nullish(),
			NextOccurrenceDate: scalar.nullish(),
			PostDaysInAdvance: numeric.nullish(),
			Frequency: scalar.nullish(),
			Duration: scalar.nullish(),
			OccurrencesRemaining: numeric.nullish(),
			Memo: scalar.nullish(),
		}),
	'architecturalRequests.getFile': z.looseObject({
		Id: identifier.nullish(),
		Title: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Size: numeric.nullish(),
		ContentType: scalar.nullish(),
		UploadedDateTime: scalar.nullish(),
	}),
	'architecturalRequests.downloadFile': z.looseObject({
		DownloadUrl: scalar.nullish(),
	}),
	'ownershipAccountTransactions.getRecurringTransactionsForAllOwnershipAccounts':
		page,
	'associationTenants.getNotes': page,
	'associationTenants.createNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associationTenants.getNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associationTenants.updateNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associationUnits.getNotes': page,
	'associationUnits.createNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associationUnits.getNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'associationUnits.updateNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'bankAccounts.list': page,
	'bankAccounts.create': z.looseObject({
		Id: identifier.nullish(),
		GLAccount: z
			.looseObject({
				Id: z.json().nullish(),
				AccountNumber: z.json().nullish(),
				Name: z.json().nullish(),
				Description: z.json().nullish(),
				Type: z.json().nullish(),
				SubType: z.json().nullish(),
				IsDefaultGLAccount: z.json().nullish(),
				DefaultAccountName: z.json().nullish(),
				IsContraAccount: z.json().nullish(),
				IsBankAccount: z.json().nullish(),
				CashFlowClassification: z.json().nullish(),
				ExcludeFromCashBalances: z.json().nullish(),
				SubAccounts: z.json().nullish(),
				IsActive: z.json().nullish(),
				ParentGLAccountId: z.json().nullish(),
				IsCreditCardAccount: z.json().nullish(),
			})
			.nullish(),
		CheckPrintingInfo: z
			.looseObject({
				EnableRemoteCheckPrinting: z.json().nullish(),
				EnableLocalCheckPrinting: z.json().nullish(),
				CheckLayoutType: z.json().nullish(),
				SignatureHeading: z.json().nullish(),
				FractionalNumber: z.json().nullish(),
				BankInformationLine1: z.json().nullish(),
				BankInformationLine2: z.json().nullish(),
				BankInformationLine3: z.json().nullish(),
				BankInformationLine4: z.json().nullish(),
				BankInformationLine5: z.json().nullish(),
				CompanyInformationLine1: z.json().nullish(),
				CompanyInformationLine2: z.json().nullish(),
				CompanyInformationLine3: z.json().nullish(),
				CompanyInformationLine4: z.json().nullish(),
				CompanyInformationLine5: z.json().nullish(),
			})
			.nullish(),
		ElectronicPayments: z
			.looseObject({
				DebitTransactionLimit: z.json().nullish(),
				CreditTransactionLimit: z.json().nullish(),
				DebitMonthlyLimit: z.json().nullish(),
				CreditMonthlyLimit: z.json().nullish(),
				ResidentEFTConvienceFeeAmount: z.json().nullish(),
				ResidentCreditCardConvenienceFeeAmount: z.json().nullish(),
				CreditCardServiceFeePercentage: z.json().nullish(),
				IsCreditCardServiceFeePaidByResident: z.json().nullish(),
			})
			.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		BankAccountType: scalar.nullish(),
		Country: scalar.nullish(),
		AccountNumber: scalar.nullish(),
		RoutingNumber: scalar.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Balance: numeric.nullish(),
		AccountNumberUnmasked: scalar.nullish(),
	}),
	'bankAccounts.get': z.looseObject({
		Id: identifier.nullish(),
		GLAccount: z
			.looseObject({
				Id: z.json().nullish(),
				AccountNumber: z.json().nullish(),
				Name: z.json().nullish(),
				Description: z.json().nullish(),
				Type: z.json().nullish(),
				SubType: z.json().nullish(),
				IsDefaultGLAccount: z.json().nullish(),
				DefaultAccountName: z.json().nullish(),
				IsContraAccount: z.json().nullish(),
				IsBankAccount: z.json().nullish(),
				CashFlowClassification: z.json().nullish(),
				ExcludeFromCashBalances: z.json().nullish(),
				SubAccounts: z.json().nullish(),
				IsActive: z.json().nullish(),
				ParentGLAccountId: z.json().nullish(),
				IsCreditCardAccount: z.json().nullish(),
			})
			.nullish(),
		CheckPrintingInfo: z
			.looseObject({
				EnableRemoteCheckPrinting: z.json().nullish(),
				EnableLocalCheckPrinting: z.json().nullish(),
				CheckLayoutType: z.json().nullish(),
				SignatureHeading: z.json().nullish(),
				FractionalNumber: z.json().nullish(),
				BankInformationLine1: z.json().nullish(),
				BankInformationLine2: z.json().nullish(),
				BankInformationLine3: z.json().nullish(),
				BankInformationLine4: z.json().nullish(),
				BankInformationLine5: z.json().nullish(),
				CompanyInformationLine1: z.json().nullish(),
				CompanyInformationLine2: z.json().nullish(),
				CompanyInformationLine3: z.json().nullish(),
				CompanyInformationLine4: z.json().nullish(),
				CompanyInformationLine5: z.json().nullish(),
			})
			.nullish(),
		ElectronicPayments: z
			.looseObject({
				DebitTransactionLimit: z.json().nullish(),
				CreditTransactionLimit: z.json().nullish(),
				DebitMonthlyLimit: z.json().nullish(),
				CreditMonthlyLimit: z.json().nullish(),
				ResidentEFTConvienceFeeAmount: z.json().nullish(),
				ResidentCreditCardConvenienceFeeAmount: z.json().nullish(),
				CreditCardServiceFeePercentage: z.json().nullish(),
				IsCreditCardServiceFeePaidByResident: z.json().nullish(),
			})
			.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		BankAccountType: scalar.nullish(),
		Country: scalar.nullish(),
		AccountNumber: scalar.nullish(),
		RoutingNumber: scalar.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Balance: numeric.nullish(),
		AccountNumberUnmasked: scalar.nullish(),
	}),
	'bankAccounts.update': z.looseObject({
		Id: identifier.nullish(),
		GLAccount: z
			.looseObject({
				Id: z.json().nullish(),
				AccountNumber: z.json().nullish(),
				Name: z.json().nullish(),
				Description: z.json().nullish(),
				Type: z.json().nullish(),
				SubType: z.json().nullish(),
				IsDefaultGLAccount: z.json().nullish(),
				DefaultAccountName: z.json().nullish(),
				IsContraAccount: z.json().nullish(),
				IsBankAccount: z.json().nullish(),
				CashFlowClassification: z.json().nullish(),
				ExcludeFromCashBalances: z.json().nullish(),
				SubAccounts: z.json().nullish(),
				IsActive: z.json().nullish(),
				ParentGLAccountId: z.json().nullish(),
				IsCreditCardAccount: z.json().nullish(),
			})
			.nullish(),
		CheckPrintingInfo: z
			.looseObject({
				EnableRemoteCheckPrinting: z.json().nullish(),
				EnableLocalCheckPrinting: z.json().nullish(),
				CheckLayoutType: z.json().nullish(),
				SignatureHeading: z.json().nullish(),
				FractionalNumber: z.json().nullish(),
				BankInformationLine1: z.json().nullish(),
				BankInformationLine2: z.json().nullish(),
				BankInformationLine3: z.json().nullish(),
				BankInformationLine4: z.json().nullish(),
				BankInformationLine5: z.json().nullish(),
				CompanyInformationLine1: z.json().nullish(),
				CompanyInformationLine2: z.json().nullish(),
				CompanyInformationLine3: z.json().nullish(),
				CompanyInformationLine4: z.json().nullish(),
				CompanyInformationLine5: z.json().nullish(),
			})
			.nullish(),
		ElectronicPayments: z
			.looseObject({
				DebitTransactionLimit: z.json().nullish(),
				CreditTransactionLimit: z.json().nullish(),
				DebitMonthlyLimit: z.json().nullish(),
				CreditMonthlyLimit: z.json().nullish(),
				ResidentEFTConvienceFeeAmount: z.json().nullish(),
				ResidentCreditCardConvenienceFeeAmount: z.json().nullish(),
				CreditCardServiceFeePercentage: z.json().nullish(),
				IsCreditCardServiceFeePaidByResident: z.json().nullish(),
			})
			.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		BankAccountType: scalar.nullish(),
		Country: scalar.nullish(),
		AccountNumber: scalar.nullish(),
		RoutingNumber: scalar.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Balance: numeric.nullish(),
		AccountNumberUnmasked: scalar.nullish(),
	}),
	'bankAccounts.getChecks': page,
	'bankAccounts.createCheck': z.looseObject({
		Id: identifier.nullish(),
		Payee: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		CheckNumber: scalar.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'bankAccounts.getCheck': z.looseObject({
		Id: identifier.nullish(),
		Payee: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		CheckNumber: scalar.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'bankAccounts.updateCheck': z.looseObject({
		Id: identifier.nullish(),
		Payee: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		CheckNumber: scalar.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'bankAccounts.getFilesForCheck': page,
	'bankAccounts.getCheckFile': z.looseObject({
		Id: identifier.nullish(),
		Title: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Size: numeric.nullish(),
		ContentType: scalar.nullish(),
		UploadedDateTime: scalar.nullish(),
	}),
	'bankAccounts.deleteCheckFile': map.nullable(),
	'bankAccounts.downloadCheckFile': z.looseObject({
		DownloadUrl: scalar.nullish(),
	}),
	'bankAccounts.getDeposits': page,
	'bankAccounts.createDeposit': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
		PaymentTransactionIds: z.array(z.json()).nullish(),
	}),
	'bankAccounts.getDeposit': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
		PaymentTransactionIds: z.array(z.json()).nullish(),
	}),
	'bankAccounts.updateDeposit': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
		PaymentTransactionIds: z.array(z.json()).nullish(),
	}),
	'bankAccounts.listQuickDeposits': page,
	'bankAccounts.createQuickDeposit': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		AccountingEntity: z
			.looseObject({
				Id: z.json().nullish(),
				AccountingEntityType: z.json().nullish(),
				Href: z.json().nullish(),
				Unit: z.json().nullish(),
			})
			.nullish(),
		OffsetGLAccountId: identifier.nullish(),
	}),
	'bankAccounts.getQuickDeposit': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		AccountingEntity: z
			.looseObject({
				Id: z.json().nullish(),
				AccountingEntityType: z.json().nullish(),
				Href: z.json().nullish(),
				Unit: z.json().nullish(),
			})
			.nullish(),
		OffsetGLAccountId: identifier.nullish(),
	}),
	'bankAccounts.updateQuickDeposit': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		AccountingEntity: z
			.looseObject({
				Id: z.json().nullish(),
				AccountingEntityType: z.json().nullish(),
				Href: z.json().nullish(),
				Unit: z.json().nullish(),
			})
			.nullish(),
		OffsetGLAccountId: identifier.nullish(),
	}),
	'bankAccounts.createPendingReconciliations': z.looseObject({
		Id: identifier.nullish(),
		IsFinished: z.union([z.boolean(), numeric]).nullish(),
		StatementEndingDate: scalar.nullish(),
	}),
	'bankAccounts.getReconciliations': page,
	'bankAccounts.getReconciliation': z.looseObject({
		Id: identifier.nullish(),
		IsFinished: z.union([z.boolean(), numeric]).nullish(),
		StatementEndingDate: scalar.nullish(),
	}),
	'bankAccounts.updateReconciliation': z.looseObject({
		Id: identifier.nullish(),
		IsFinished: z.union([z.boolean(), numeric]).nullish(),
		StatementEndingDate: scalar.nullish(),
	}),
	'bankAccounts.getReconciliationBalance': z.looseObject({
		Difference: numeric.nullish(),
		StatementBalance: z
			.looseObject({
				TotalChecksAndWithdrawals: z.json().nullish(),
				TotalDepositsAndAdditions: z.json().nullish(),
				EndingBalance: z.json().nullish(),
				BeginningBalance: z.json().nullish(),
			})
			.nullish(),
		ClearedBalance: z
			.looseObject({
				TotalChecksAndWithdrawals: z.json().nullish(),
				TotalDepositsAndAdditions: z.json().nullish(),
				EndingBalance: z.json().nullish(),
				BeginningBalance: z.json().nullish(),
			})
			.nullish(),
	}),
	'bankAccounts.updateReconciliationBalances': z.looseObject({
		Difference: numeric.nullish(),
		StatementBalance: z
			.looseObject({
				TotalChecksAndWithdrawals: z.json().nullish(),
				TotalDepositsAndAdditions: z.json().nullish(),
				EndingBalance: z.json().nullish(),
				BeginningBalance: z.json().nullish(),
			})
			.nullish(),
		ClearedBalance: z
			.looseObject({
				TotalChecksAndWithdrawals: z.json().nullish(),
				TotalDepositsAndAdditions: z.json().nullish(),
				EndingBalance: z.json().nullish(),
				BeginningBalance: z.json().nullish(),
			})
			.nullish(),
	}),
	'bankAccounts.clearTransactions': map.nullable(),
	'bankAccounts.finalizeReconciliation': map.nullable(),
	'bankAccounts.getReconciliationTransactions': page,
	'bankAccounts.unclearTransactions': map.nullable(),
	'bankAccounts.getTransactions': page,
	'bankAccounts.getTransaction': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		TransactionType: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		Memo: scalar.nullish(),
		Amount: numeric.nullish(),
		ReconciliationStatus: scalar.nullish(),
		PaidBy: z.array(z.json()).nullish(),
		PaidTo: z.array(z.json()).nullish(),
		Balance: numeric.nullish(),
	}),
	'bankAccounts.getTransfers': page,
	'bankAccounts.createTransfer': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		AccountingEntity: z
			.looseObject({
				Id: z.json().nullish(),
				AccountingEntityType: z.json().nullish(),
				Href: z.json().nullish(),
				Unit: z.json().nullish(),
			})
			.nullish(),
		TotalAmount: numeric.nullish(),
		TransferToBankAccountId: identifier.nullish(),
	}),
	'bankAccounts.getTransfer': z.looseObject({
		Id: identifier.nullish(),
		GLAccount: z
			.looseObject({
				Id: z.json().nullish(),
				AccountNumber: z.json().nullish(),
				Name: z.json().nullish(),
				Description: z.json().nullish(),
				Type: z.json().nullish(),
				SubType: z.json().nullish(),
				IsDefaultGLAccount: z.json().nullish(),
				DefaultAccountName: z.json().nullish(),
				IsContraAccount: z.json().nullish(),
				IsBankAccount: z.json().nullish(),
				CashFlowClassification: z.json().nullish(),
				ExcludeFromCashBalances: z.json().nullish(),
				SubAccounts: z.json().nullish(),
				IsActive: z.json().nullish(),
				ParentGLAccountId: z.json().nullish(),
				IsCreditCardAccount: z.json().nullish(),
			})
			.nullish(),
		CheckPrintingInfo: z
			.looseObject({
				EnableRemoteCheckPrinting: z.json().nullish(),
				EnableLocalCheckPrinting: z.json().nullish(),
				CheckLayoutType: z.json().nullish(),
				SignatureHeading: z.json().nullish(),
				FractionalNumber: z.json().nullish(),
				BankInformationLine1: z.json().nullish(),
				BankInformationLine2: z.json().nullish(),
				BankInformationLine3: z.json().nullish(),
				BankInformationLine4: z.json().nullish(),
				BankInformationLine5: z.json().nullish(),
				CompanyInformationLine1: z.json().nullish(),
				CompanyInformationLine2: z.json().nullish(),
				CompanyInformationLine3: z.json().nullish(),
				CompanyInformationLine4: z.json().nullish(),
				CompanyInformationLine5: z.json().nullish(),
			})
			.nullish(),
		ElectronicPayments: z
			.looseObject({
				DebitTransactionLimit: z.json().nullish(),
				CreditTransactionLimit: z.json().nullish(),
				DebitMonthlyLimit: z.json().nullish(),
				CreditMonthlyLimit: z.json().nullish(),
				ResidentEFTConvienceFeeAmount: z.json().nullish(),
				ResidentCreditCardConvenienceFeeAmount: z.json().nullish(),
				CreditCardServiceFeePercentage: z.json().nullish(),
				IsCreditCardServiceFeePaidByResident: z.json().nullish(),
			})
			.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		BankAccountType: scalar.nullish(),
		Country: scalar.nullish(),
		AccountNumber: scalar.nullish(),
		RoutingNumber: scalar.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Balance: numeric.nullish(),
		AccountNumberUnmasked: scalar.nullish(),
	}),
	'bankAccounts.updateTransfer': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		AccountingEntity: z
			.looseObject({
				Id: z.json().nullish(),
				AccountingEntityType: z.json().nullish(),
				Href: z.json().nullish(),
				Unit: z.json().nullish(),
			})
			.nullish(),
		TotalAmount: numeric.nullish(),
		TransferToBankAccountId: identifier.nullish(),
	}),
	'bankAccounts.getUndepositedFunds': page,
	'bankAccounts.getWithdrawals': page,
	'bankAccounts.createWithdrawal': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		AccountingEntity: z
			.looseObject({
				Id: z.json().nullish(),
				AccountingEntityType: z.json().nullish(),
				Href: z.json().nullish(),
				Unit: z.json().nullish(),
			})
			.nullish(),
		OffsetGLAccountId: identifier.nullish(),
	}),
	'bankAccounts.getWithdrawal': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		AccountingEntity: z
			.looseObject({
				Id: z.json().nullish(),
				AccountingEntityType: z.json().nullish(),
				Href: z.json().nullish(),
				Unit: z.json().nullish(),
			})
			.nullish(),
		OffsetGLAccountId: identifier.nullish(),
	}),
	'bankAccounts.updateWithdrawal': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		AccountingEntity: z
			.looseObject({
				Id: z.json().nullish(),
				AccountingEntityType: z.json().nullish(),
				Href: z.json().nullish(),
				Unit: z.json().nullish(),
			})
			.nullish(),
		OffsetGLAccountId: identifier.nullish(),
	}),
	'bills.list': page,
	'bills.create': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		DueDate: scalar.nullish(),
		PaidDate: scalar.nullish(),
		Memo: scalar.nullish(),
		VendorId: identifier.nullish(),
		WorkOrderId: identifier.nullish(),
		ReferenceNumber: scalar.nullish(),
		ApprovalStatus: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'bills.get': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		DueDate: scalar.nullish(),
		PaidDate: scalar.nullish(),
		Memo: scalar.nullish(),
		VendorId: identifier.nullish(),
		WorkOrderId: identifier.nullish(),
		ReferenceNumber: scalar.nullish(),
		ApprovalStatus: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'bills.update': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		DueDate: scalar.nullish(),
		PaidDate: scalar.nullish(),
		Memo: scalar.nullish(),
		VendorId: identifier.nullish(),
		WorkOrderId: identifier.nullish(),
		ReferenceNumber: scalar.nullish(),
		ApprovalStatus: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'bills.patch': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		DueDate: scalar.nullish(),
		PaidDate: scalar.nullish(),
		Memo: scalar.nullish(),
		VendorId: identifier.nullish(),
		WorkOrderId: identifier.nullish(),
		ReferenceNumber: scalar.nullish(),
		ApprovalStatus: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'bills.listFiles': page,
	'bills.getFile': z.looseObject({
		Id: identifier.nullish(),
		Title: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Size: numeric.nullish(),
		ContentType: scalar.nullish(),
		UploadedDateTime: scalar.nullish(),
	}),
	'bills.deleteFile': map.nullable(),
	'bills.downloadFile': z.looseObject({ DownloadUrl: scalar.nullish() }),
	'bills.getPayments': page,
	'bills.createPayment': z.looseObject({
		Id: identifier.nullish(),
		BankAccountId: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		PaidBillIds: z.array(z.json()).nullish(),
		AppliedVendorCredits: z.array(z.json()).nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'bills.getPayment': z.looseObject({
		Id: identifier.nullish(),
		BankAccountId: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		PaidBillIds: z.array(z.json()).nullish(),
		AppliedVendorCredits: z.array(z.json()).nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'bills.createMultiplePayments': z.looseObject({
		Id: identifier.nullish(),
		BankAccountId: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Memo: scalar.nullish(),
		CheckNumber: scalar.nullish(),
		PaidBillIds: z.array(z.json()).nullish(),
		AppliedVendorCredits: z.array(z.json()).nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'budgets.list': page,
	'budgets.create': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Details: z.array(z.json()).nullish(),
	}),
	'budgets.get': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Details: z.array(z.json()).nullish(),
	}),
	'budgets.update': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Details: z.array(z.json()).nullish(),
	}),
	'clientLeads.list': page,
	'clientLeads.getProspectiveClient': z.looseObject({
		Id: identifier.nullish(),
		DateReceived: scalar.nullish(),
		Name: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumber: scalar.nullish(),
		PricePaid: numeric.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		PropertyType: scalar.nullish(),
		Comments: scalar.nullish(),
		LeadStatus: scalar.nullish(),
		CreditRequest: z
			.looseObject({
				CreditStatus: z.json().nullish(),
				CreditReason: z.json().nullish(),
				Comments: z.json().nullish(),
				RequestDate: z.json().nullish(),
			})
			.nullish(),
	}),
	'communications.listAnnouncements': page,
	'communications.createAnnouncement': z.looseObject({
		Id: identifier.nullish(),
		Subject: scalar.nullish(),
		Body: scalar.nullish(),
		AnnouncementDate: scalar.nullish(),
		ExpirationDate: scalar.nullish(),
		Channels: z.array(z.json()).nullish(),
		Sender: z
			.looseObject({
				Id: z.json().nullish(),
				DisplayName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
	}),
	'communications.getAnnouncement': z.looseObject({
		Id: identifier.nullish(),
		Subject: scalar.nullish(),
		Body: scalar.nullish(),
		AnnouncementDate: scalar.nullish(),
		ExpirationDate: scalar.nullish(),
		Channels: z.array(z.json()).nullish(),
		Sender: z
			.looseObject({
				Id: z.json().nullish(),
				DisplayName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
	}),
	'communications.expireAnnouncement': map.nullable(),
	'communications.getAnnouncementProperties': page,
	'communications.getEmails': page,
	'communications.createEmail': map.nullable(),
	'communications.getEmail': z.looseObject({
		Id: identifier.nullish(),
		SentDateTime: scalar.nullish(),
		Subject: scalar.nullish(),
		Sender: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
	}),
	'communications.getEmailRecipients': page,
	'communications.getPhoneLogs': page,
	'communications.createPhoneLog': z.looseObject({
		Id: identifier.nullish(),
		Participant: z
			.looseObject({
				EntityId: z.json().nullish(),
				EntityResources: z.json().nullish(),
				UnitAgreement: z.json().nullish(),
			})
			.nullish(),
		LoggedByStaffUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Subject: scalar.nullish(),
		Description: scalar.nullish(),
		CallDateTime: scalar.nullish(),
	}),
	'communications.getPhoneLog': z.looseObject({
		Id: identifier.nullish(),
		Participant: z
			.looseObject({
				EntityId: z.json().nullish(),
				EntityResources: z.json().nullish(),
				UnitAgreement: z.json().nullish(),
			})
			.nullish(),
		LoggedByStaffUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Subject: scalar.nullish(),
		Description: scalar.nullish(),
		CallDateTime: scalar.nullish(),
	}),
	'communications.updatePhoneLog': z.looseObject({
		Id: identifier.nullish(),
		Participant: z
			.looseObject({
				EntityId: z.json().nullish(),
				EntityResources: z.json().nullish(),
				UnitAgreement: z.json().nullish(),
			})
			.nullish(),
		LoggedByStaffUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Subject: scalar.nullish(),
		Description: scalar.nullish(),
		CallDateTime: scalar.nullish(),
	}),
	'communications.getMailingTemplates': page,
	'communications.getMailingTemplatesById': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		RecipientType: scalar.nullish(),
	}),
	'creditCardAccounts.list': page,
	'creditCardAccounts.create': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		PaymentDueDay: scalar.nullish(),
		CreditLimit: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Balance: numeric.nullish(),
	}),
	'creditCardAccounts.get': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		PaymentDueDay: scalar.nullish(),
		CreditLimit: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Balance: numeric.nullish(),
	}),
	'creditCardAccounts.update': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		PaymentDueDay: scalar.nullish(),
		CreditLimit: numeric.nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Balance: numeric.nullish(),
	}),
	'creditCardAccounts.createBalancePayment': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'creditCardAccounts.editBalancePayment': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'creditCardAccounts.getBalancePayment': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'creditCardAccounts.createAccountPurchase': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Payee: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'creditCardAccounts.getPurchase': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Payee: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'creditCardAccounts.editPurchase': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		Payee: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Memo: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'creditCardAccounts.getTransactions': page,
	'creditCardAccounts.getTransaction': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		TransactionType: scalar.nullish(),
		Memo: scalar.nullish(),
		Amount: numeric.nullish(),
		PaidBy: z.array(z.json()).nullish(),
		PaidTo: z.array(z.json()).nullish(),
		Balance: numeric.nullish(),
	}),
	'customFields.getDefinition': z.looseObject({
		Id: identifier.nullish(),
		GroupId: identifier.nullish(),
		Name: scalar.nullish(),
		EntityTypeName: scalar.nullish(),
		IsRequired: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Configuration: z
			.looseObject({
				FieldType: z.json().nullish(),
				Options: z.json().nullish(),
			})
			.nullish(),
	}),
	'customFields.patchDefinition': z.looseObject({
		Id: identifier.nullish(),
		GroupId: identifier.nullish(),
		Name: scalar.nullish(),
		EntityTypeName: scalar.nullish(),
		IsRequired: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Configuration: z
			.looseObject({
				FieldType: z.json().nullish(),
				Options: z.json().nullish(),
			})
			.nullish(),
	}),
	'customFields.deleteDefinition': map.nullable(),
	'customFields.getDefinitionsByEntityType': page,
	'customFields.createDefinition': z.looseObject({
		Id: identifier.nullish(),
		GroupId: identifier.nullish(),
		Name: scalar.nullish(),
		EntityTypeName: scalar.nullish(),
		IsRequired: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		Configuration: z
			.looseObject({
				FieldType: z.json().nullish(),
				Options: z.json().nullish(),
			})
			.nullish(),
	}),
	'customFields.getValues': page,
	'customFields.upsertValues': z.array(
		z.looseObject({
			Id: z.json().nullish(),
			DefinitionId: z.json().nullish(),
			RawValue: z.json().nullish(),
		}),
	),
	'customFields.getGroups': page,
	'customFields.createGroup': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		EntityType: scalar.nullish(),
		SortOrder: numeric.nullish(),
	}),
	'customFields.getGroup': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		EntityType: scalar.nullish(),
		SortOrder: numeric.nullish(),
		EntityTypeName: scalar.nullish(),
	}),
	'customFields.patchGroup': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		EntityType: scalar.nullish(),
		SortOrder: numeric.nullish(),
	}),
	'files.getShareSettings': z.looseObject({
		Account: z
			.looseObject({
				AllResidents: z.json().nullish(),
				PropertyIds: z.json().nullish(),
				AllRentalOwners: z.json().nullish(),
				RentalOwnerIds: z.json().nullish(),
				WebsiteVisitors: z.json().nullish(),
			})
			.nullish(),
		Rental: z
			.looseObject({
				RentalOwners: z.json().nullish(),
				Tenants: z.json().nullish(),
			})
			.nullish(),
		RentalUnit: z
			.looseObject({
				RentalOwners: z.json().nullish(),
				Tenants: z.json().nullish(),
			})
			.nullish(),
		Lease: z
			.looseObject({
				Tenants: z.json().nullish(),
				RentalOwners: z.json().nullish(),
			})
			.nullish(),
		Tenant: z
			.looseObject({
				Tenants: z.json().nullish(),
				RentalOwners: z.json().nullish(),
			})
			.nullish(),
		RentalOwner: z.looseObject({ RentalOwner: z.json().nullish() }).nullish(),
		Association: z
			.looseObject({
				AssociationOwners: z.json().nullish(),
				BoardMembers: z.json().nullish(),
			})
			.nullish(),
		AssociationUnit: z
			.looseObject({
				AssociationOwners: z.json().nullish(),
				BoardMembers: z.json().nullish(),
			})
			.nullish(),
		OwnershipAccount: z
			.looseObject({
				AssociationOwners: z.json().nullish(),
				BoardMembers: z.json().nullish(),
			})
			.nullish(),
		AssociationOwner: z
			.looseObject({ AssociationOwner: z.json().nullish() })
			.nullish(),
		Vendor: z.looseObject({ Vendor: z.json().nullish() }).nullish(),
		Committee: z
			.looseObject({
				AssociationOwners: z.json().nullish(),
				BoardMembers: z.json().nullish(),
				Committee: z.json().nullish(),
			})
			.nullish(),
	}),
	'files.updateSharingSetting': z.looseObject({
		Account: z
			.looseObject({
				AllResidents: z.json().nullish(),
				PropertyIds: z.json().nullish(),
				AllRentalOwners: z.json().nullish(),
				RentalOwnerIds: z.json().nullish(),
				WebsiteVisitors: z.json().nullish(),
			})
			.nullish(),
		Rental: z
			.looseObject({
				RentalOwners: z.json().nullish(),
				Tenants: z.json().nullish(),
			})
			.nullish(),
		RentalUnit: z
			.looseObject({
				RentalOwners: z.json().nullish(),
				Tenants: z.json().nullish(),
			})
			.nullish(),
		Lease: z
			.looseObject({
				Tenants: z.json().nullish(),
				RentalOwners: z.json().nullish(),
			})
			.nullish(),
		Tenant: z
			.looseObject({
				Tenants: z.json().nullish(),
				RentalOwners: z.json().nullish(),
			})
			.nullish(),
		RentalOwner: z.looseObject({ RentalOwner: z.json().nullish() }).nullish(),
		Association: z
			.looseObject({
				AssociationOwners: z.json().nullish(),
				BoardMembers: z.json().nullish(),
			})
			.nullish(),
		AssociationUnit: z
			.looseObject({
				AssociationOwners: z.json().nullish(),
				BoardMembers: z.json().nullish(),
			})
			.nullish(),
		OwnershipAccount: z
			.looseObject({
				AssociationOwners: z.json().nullish(),
				BoardMembers: z.json().nullish(),
			})
			.nullish(),
		AssociationOwner: z
			.looseObject({ AssociationOwner: z.json().nullish() })
			.nullish(),
		Vendor: z.looseObject({ Vendor: z.json().nullish() }).nullish(),
		Committee: z
			.looseObject({
				AssociationOwners: z.json().nullish(),
				BoardMembers: z.json().nullish(),
				Committee: z.json().nullish(),
			})
			.nullish(),
	}),
	'files.getCategories': page,
	'files.createCategory': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsEditable: z.union([z.boolean(), numeric]).nullish(),
	}),
	'files.getCategory': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsEditable: z.union([z.boolean(), numeric]).nullish(),
	}),
	'files.updateCategory': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsEditable: z.union([z.boolean(), numeric]).nullish(),
	}),
	'generalLedger.getEntries': page,
	'generalLedger.createGeneralJournalEntry': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		UnitAgreement: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		UnitNumber: scalar.nullish(),
		PaymentDetail: z
			.looseObject({
				PaymentMethod: z.json().nullish(),
				Payee: z.json().nullish(),
				IsInternalTransaction: z.json().nullish(),
				InternalTransactionStatus: z.json().nullish(),
			})
			.nullish(),
		DepositDetails: z
			.looseObject({
				BankGLAccountId: z.json().nullish(),
				PaymentTransactions: z.json().nullish(),
			})
			.nullish(),
		Application: z
			.looseObject({ Id: z.json().nullish(), Href: z.json().nullish() })
			.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'generalLedger.updateGeneralJournalEntry': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		UnitAgreement: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		UnitNumber: scalar.nullish(),
		PaymentDetail: z
			.looseObject({
				PaymentMethod: z.json().nullish(),
				Payee: z.json().nullish(),
				IsInternalTransaction: z.json().nullish(),
				InternalTransactionStatus: z.json().nullish(),
			})
			.nullish(),
		DepositDetails: z
			.looseObject({
				BankGLAccountId: z.json().nullish(),
				PaymentTransactions: z.json().nullish(),
			})
			.nullish(),
		Application: z
			.looseObject({ Id: z.json().nullish(), Href: z.json().nullish() })
			.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'generalLedger.listTransactions': page,
	'generalLedger.getTransaction': z.looseObject({
		Id: identifier.nullish(),
		Date: scalar.nullish(),
		TransactionType: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		CheckNumber: scalar.nullish(),
		UnitAgreement: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		UnitNumber: scalar.nullish(),
		PaymentDetail: z
			.looseObject({
				PaymentMethod: z.json().nullish(),
				Payee: z.json().nullish(),
				IsInternalTransaction: z.json().nullish(),
				InternalTransactionStatus: z.json().nullish(),
			})
			.nullish(),
		DepositDetails: z
			.looseObject({
				BankGLAccountId: z.json().nullish(),
				PaymentTransactions: z.json().nullish(),
			})
			.nullish(),
		Application: z
			.looseObject({ Id: z.json().nullish(), Href: z.json().nullish() })
			.nullish(),
		Journal: z
			.looseObject({ Memo: z.json().nullish(), Lines: z.json().nullish() })
			.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'generalLedger.listGLAccounts': page,
	'generalLedger.createAccount': z.looseObject({
		Id: identifier.nullish(),
		AccountNumber: scalar.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		Type: scalar.nullish(),
		SubType: scalar.nullish(),
		IsDefaultGLAccount: z.union([z.boolean(), numeric]).nullish(),
		DefaultAccountName: scalar.nullish(),
		IsContraAccount: z.union([z.boolean(), numeric]).nullish(),
		IsBankAccount: z.union([z.boolean(), numeric]).nullish(),
		CashFlowClassification: scalar.nullish(),
		ExcludeFromCashBalances: z.union([z.boolean(), numeric]).nullish(),
		SubAccounts: z.array(z.json()).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		ParentGLAccountId: identifier.nullish(),
		IsCreditCardAccount: z.union([z.boolean(), numeric]).nullish(),
	}),
	'generalLedger.getGlAccount': z.looseObject({
		Id: identifier.nullish(),
		AccountNumber: scalar.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		Type: scalar.nullish(),
		SubType: scalar.nullish(),
		IsDefaultGLAccount: z.union([z.boolean(), numeric]).nullish(),
		DefaultAccountName: scalar.nullish(),
		IsContraAccount: z.union([z.boolean(), numeric]).nullish(),
		IsBankAccount: z.union([z.boolean(), numeric]).nullish(),
		CashFlowClassification: scalar.nullish(),
		ExcludeFromCashBalances: z.union([z.boolean(), numeric]).nullish(),
		SubAccounts: z.array(z.json()).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		ParentGLAccountId: identifier.nullish(),
		IsCreditCardAccount: z.union([z.boolean(), numeric]).nullish(),
	}),
	'generalLedger.updateGLAccount': z.looseObject({
		Id: identifier.nullish(),
		AccountNumber: scalar.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		Type: scalar.nullish(),
		SubType: scalar.nullish(),
		IsDefaultGLAccount: z.union([z.boolean(), numeric]).nullish(),
		DefaultAccountName: scalar.nullish(),
		IsContraAccount: z.union([z.boolean(), numeric]).nullish(),
		IsBankAccount: z.union([z.boolean(), numeric]).nullish(),
		CashFlowClassification: scalar.nullish(),
		ExcludeFromCashBalances: z.union([z.boolean(), numeric]).nullish(),
		SubAccounts: z.array(z.json()).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		ParentGLAccountId: identifier.nullish(),
		IsCreditCardAccount: z.union([z.boolean(), numeric]).nullish(),
	}),
	'generalLedger.getGlAccountBalances': page,
	'leases.getEpaySettings': z.looseObject({
		EFTPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		CreditCardPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		OfflinePayments: z
			.looseObject({
				DisplayInfoInResidentCenter: z.json().nullish(),
				DisplayCompanyAddress: z.json().nullish(),
				PaymentInstructions: z.json().nullish(),
			})
			.nullish(),
	}),
	'leases.updateEpaySettings': z.looseObject({
		EFTPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		CreditCardPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		OfflinePayments: z
			.looseObject({
				DisplayInfoInResidentCenter: z.json().nullish(),
				DisplayCompanyAddress: z.json().nullish(),
				PaymentInstructions: z.json().nullish(),
			})
			.nullish(),
	}),
	'leases.getPartialPaymentSettings': z.looseObject({
		RequirePaymentsInFull: z.union([z.boolean(), numeric]).nullish(),
	}),
	'leases.patchPartialPaymentSettings': z.looseObject({
		RequirePaymentsInFull: z.union([z.boolean(), numeric]).nullish(),
	}),
	'leaseTransactions.createLeaseChargeRecurringTransaction': z.looseObject({
		Id: identifier.nullish(),
		LeaseId: identifier.nullish(),
		GLAccountId: identifier.nullish(),
		RentId: identifier.nullish(),
		Amount: numeric.nullish(),
		Memo: scalar.nullish(),
		OccurrencesRemaining: numeric.nullish(),
		FirstOccurrenceDate: scalar.nullish(),
		NextOccurrenceDate: scalar.nullish(),
		PostDaysInAdvance: numeric.nullish(),
		Frequency: scalar.nullish(),
		Duration: scalar.nullish(),
	}),
	'leaseTransactions.getLeaseChargeRecurringTransaction': z.looseObject({
		Id: identifier.nullish(),
		LeaseId: identifier.nullish(),
		GLAccountId: identifier.nullish(),
		RentId: identifier.nullish(),
		Amount: numeric.nullish(),
		Memo: scalar.nullish(),
		OccurrencesRemaining: numeric.nullish(),
		FirstOccurrenceDate: scalar.nullish(),
		NextOccurrenceDate: scalar.nullish(),
		PostDaysInAdvance: numeric.nullish(),
		Frequency: scalar.nullish(),
		Duration: scalar.nullish(),
	}),
	'leaseTransactions.createLeaseCreditRecurringTransaction': z.looseObject({
		Id: identifier.nullish(),
		LeaseId: identifier.nullish(),
		CreditType: scalar.nullish(),
		OffsettingGLAccountId: identifier.nullish(),
		PostingRuleGLAccountId: identifier.nullish(),
		Lines: z.array(z.json()).nullish(),
		Amount: numeric.nullish(),
		OccurrencesRemaining: numeric.nullish(),
		FirstOccurrenceDate: scalar.nullish(),
		NextOccurrenceDate: scalar.nullish(),
		PostDaysInAdvance: numeric.nullish(),
		Memo: scalar.nullish(),
		Frequency: scalar.nullish(),
		Duration: scalar.nullish(),
	}),
	'leaseTransactions.getLeaseRecurringCredit': z.looseObject({
		Id: identifier.nullish(),
		LeaseId: identifier.nullish(),
		CreditType: scalar.nullish(),
		OffsettingGLAccountId: identifier.nullish(),
		PostingRuleGLAccountId: identifier.nullish(),
		Lines: z.array(z.json()).nullish(),
		Amount: numeric.nullish(),
		OccurrencesRemaining: numeric.nullish(),
		FirstOccurrenceDate: scalar.nullish(),
		NextOccurrenceDate: scalar.nullish(),
		PostDaysInAdvance: numeric.nullish(),
		Memo: scalar.nullish(),
		Frequency: scalar.nullish(),
		Duration: scalar.nullish(),
	}),
	'leaseTransactions.createLeaseRecurringPayment': z.looseObject({
		Id: identifier.nullish(),
		LeaseId: identifier.nullish(),
		Payer: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		PaymentMethod: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
		Amount: numeric.nullish(),
		OccurrencesRemaining: numeric.nullish(),
		FirstOccurrenceDate: scalar.nullish(),
		NextOccurrenceDate: scalar.nullish(),
		PostDaysInAdvance: numeric.nullish(),
		Frequency: scalar.nullish(),
		Duration: scalar.nullish(),
		Memo: scalar.nullish(),
	}),
	'leaseTransactions.getRecurringLeasePayments': z.looseObject({
		Id: identifier.nullish(),
		LeaseId: identifier.nullish(),
		Payer: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		PaymentMethod: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
		Amount: numeric.nullish(),
		OccurrencesRemaining: numeric.nullish(),
		FirstOccurrenceDate: scalar.nullish(),
		NextOccurrenceDate: scalar.nullish(),
		PostDaysInAdvance: numeric.nullish(),
		Frequency: scalar.nullish(),
		Duration: scalar.nullish(),
		Memo: scalar.nullish(),
	}),
	'leases.getRent': page,
	'leases.createRentSchedule': z.looseObject({
		Id: identifier.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		RentCycle: scalar.nullish(),
		BackdateCharges: z.union([z.boolean(), numeric]).nullish(),
		CreatedDateTime: scalar.nullish(),
		CreatedByUserId: identifier.nullish(),
		Charges: z.array(z.json()).nullish(),
	}),
	'leases.getRentById': z.looseObject({
		Id: identifier.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		RentCycle: scalar.nullish(),
		BackdateCharges: z.union([z.boolean(), numeric]).nullish(),
		CreatedDateTime: scalar.nullish(),
		CreatedByUserId: identifier.nullish(),
		Charges: z.array(z.json()).nullish(),
	}),
	'leases.updateRentSchedule': z.looseObject({
		Id: identifier.nullish(),
		StartDate: scalar.nullish(),
		EndDate: scalar.nullish(),
		TotalAmount: numeric.nullish(),
		RentCycle: scalar.nullish(),
		BackdateCharges: z.union([z.boolean(), numeric]).nullish(),
		CreatedDateTime: scalar.nullish(),
		CreatedByUserId: identifier.nullish(),
		Charges: z.array(z.json()).nullish(),
	}),
	'leases.getRentersInsurancePolicies': page,
	'leases.getRentersInsurancePolicy': z.looseObject({
		Id: identifier.nullish(),
		InsuranceCompany: scalar.nullish(),
		CarrierType: scalar.nullish(),
		PolicyIdentifier: scalar.nullish(),
		EffectiveDate: scalar.nullish(),
		ExpirationDate: scalar.nullish(),
		CancellationDate: scalar.nullish(),
		InsuredTenants: z.array(z.json()).nullish(),
	}),
	'leaseTransactions.getRecurringTransactionsForAllLeases': page,
	'leases.getRenewalHistory': page,
	'leases.getRentPaged': page,
	'rentalTenants.listTenants': page,
	'rentalTenants.create': z.looseObject({
		Id: identifier.nullish(),
		UserLeaseId: identifier.nullish(),
		UserLeases: z.array(z.json()).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		CreatedDateTime: scalar.nullish(),
		EmergencyContact: z
			.looseObject({
				Name: z.json().nullish(),
				RelationshipDescription: z.json().nullish(),
				Phone: z.json().nullish(),
				Email: z.json().nullish(),
			})
			.nullish(),
		DateOfBirth: scalar.nullish(),
		SMSOptInStatus: scalar.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AlternateAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		MailingPreference: scalar.nullish(),
		Leases: z.array(z.json()).nullish(),
		Comment: scalar.nullish(),
		TaxId: identifier.nullish(),
	}),
	'rentalTenants.getTenant': z.looseObject({
		Id: identifier.nullish(),
		UserLeaseId: identifier.nullish(),
		UserLeases: z.array(z.json()).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		CreatedDateTime: scalar.nullish(),
		EmergencyContact: z
			.looseObject({
				Name: z.json().nullish(),
				RelationshipDescription: z.json().nullish(),
				Phone: z.json().nullish(),
				Email: z.json().nullish(),
			})
			.nullish(),
		DateOfBirth: scalar.nullish(),
		SMSOptInStatus: scalar.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AlternateAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		MailingPreference: scalar.nullish(),
		Leases: z.array(z.json()).nullish(),
		Comment: scalar.nullish(),
		TaxId: identifier.nullish(),
	}),
	'rentalTenants.update': z.looseObject({
		Id: identifier.nullish(),
		UserLeaseId: identifier.nullish(),
		UserLeases: z.array(z.json()).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		CreatedDateTime: scalar.nullish(),
		EmergencyContact: z
			.looseObject({
				Name: z.json().nullish(),
				RelationshipDescription: z.json().nullish(),
				Phone: z.json().nullish(),
				Email: z.json().nullish(),
			})
			.nullish(),
		DateOfBirth: scalar.nullish(),
		SMSOptInStatus: scalar.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		AlternateAddress: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		MailingPreference: scalar.nullish(),
		Leases: z.array(z.json()).nullish(),
		Comment: scalar.nullish(),
		TaxId: identifier.nullish(),
	}),
	'rentalTenants.listTenantNotes': page,
	'rentalTenants.createTenantNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalTenants.getTenantNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalTenants.updateLeaseTenantNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'propertyGroups.list': page,
	'propertyGroups.create': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		Properties: z.array(z.json()).nullish(),
		CreatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
	}),
	'propertyGroups.get': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		Properties: z.array(z.json()).nullish(),
		CreatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
	}),
	'propertyGroups.update': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		Description: scalar.nullish(),
		Properties: z.array(z.json()).nullish(),
		CreatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalProperties.getFeatures': z.looseObject({
		Features: z.array(z.json()).nullish(),
		IncludedInRent: z.array(z.json()).nullish(),
	}),
	'rentalProperties.updateFeatures': z.looseObject({
		Features: z.array(z.json()).nullish(),
		IncludedInRent: z.array(z.json()).nullish(),
	}),
	'rentalProperties.getEPaySettings': z.looseObject({
		EFTPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		CreditCardPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		OfflinePayments: z
			.looseObject({
				DisplayInfoInResidentCenter: z.json().nullish(),
				DisplayCompanyAddress: z.json().nullish(),
				PaymentInstructions: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalProperties.updateEPaySettings': z.looseObject({
		EFTPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		CreditCardPayments: z
			.looseObject({ PaymentsEnabled: z.json().nullish() })
			.nullish(),
		OfflinePayments: z
			.looseObject({
				DisplayInfoInResidentCenter: z.json().nullish(),
				DisplayCompanyAddress: z.json().nullish(),
				PaymentInstructions: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalProperties.getImages': page,
	'rentalProperties.getImage': z.looseObject({
		Id: identifier.nullish(),
		Description: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Provider: scalar.nullish(),
		ShowInListing: z.union([z.boolean(), numeric]).nullish(),
	}),
	'rentalProperties.updateImage': z.looseObject({
		Id: identifier.nullish(),
		Description: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Provider: scalar.nullish(),
		ShowInListing: z.union([z.boolean(), numeric]).nullish(),
	}),
	'rentalProperties.deleteImage': map.nullable(),
	'rentalProperties.getImageDownloadUrl': z.looseObject({
		DownloadUrl: scalar.nullish(),
	}),
	'rentalProperties.reorderImages': z.array(
		z.looseObject({
			Id: z.json().nullish(),
			Description: z.json().nullish(),
			PhysicalFileName: z.json().nullish(),
			Provider: z.json().nullish(),
			ShowInListing: z.json().nullish(),
		}),
	),
	'rentalProperties.createVideoLinkRequest': z.looseObject({
		Id: identifier.nullish(),
		Description: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Provider: scalar.nullish(),
		ShowInListing: z.union([z.boolean(), numeric]).nullish(),
	}),
	'rentalMeterReadings.getMeterReadingsForRental': page,
	'rentalMeterReadings.deleteMeterReadingDetailsForRental': map.nullable(),
	'rentalMeterReadings.getMeterReadingDetailsForRental': z.looseObject({
		ReadingDate: scalar.nullish(),
		MeterType: scalar.nullish(),
		Details: z.array(z.json()).nullish(),
	}),
	'rentalMeterReadings.upsertMeterReadingDetailsForRental': z.looseObject({
		ReadingDate: scalar.nullish(),
		MeterType: scalar.nullish(),
		Details: z.array(z.json()).nullish(),
	}),
	'rentalProperties.getNotes': page,
	'rentalProperties.createNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalProperties.getNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalProperties.updateNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalOwners.list': page,
	'rentalOwners.create': z.looseObject({
		Id: identifier.nullish(),
		IsCompany: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		Comment: scalar.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		ManagementAgreementStartDate: scalar.nullish(),
		ManagementAgreementEndDate: scalar.nullish(),
		CompanyName: scalar.nullish(),
		PropertyIds: z.array(z.json()).nullish(),
		TaxInformation: z
			.looseObject({
				TaxPayerIdType: z.json().nullish(),
				TaxPayerId: z.json().nullish(),
				TaxPayerName1: z.json().nullish(),
				TaxPayerName2: z.json().nullish(),
				IncludeIn1099: z.json().nullish(),
				Address: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalOwners.get': z.looseObject({
		Id: identifier.nullish(),
		IsCompany: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		Comment: scalar.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		ManagementAgreementStartDate: scalar.nullish(),
		ManagementAgreementEndDate: scalar.nullish(),
		CompanyName: scalar.nullish(),
		PropertyIds: z.array(z.json()).nullish(),
		TaxInformation: z
			.looseObject({
				TaxPayerIdType: z.json().nullish(),
				TaxPayerId: z.json().nullish(),
				TaxPayerName1: z.json().nullish(),
				TaxPayerName2: z.json().nullish(),
				IncludeIn1099: z.json().nullish(),
				Address: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalOwners.update': z.looseObject({
		Id: identifier.nullish(),
		IsCompany: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		Email: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		Comment: scalar.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		ManagementAgreementStartDate: scalar.nullish(),
		ManagementAgreementEndDate: scalar.nullish(),
		CompanyName: scalar.nullish(),
		PropertyIds: z.array(z.json()).nullish(),
		TaxInformation: z
			.looseObject({
				TaxPayerIdType: z.json().nullish(),
				TaxPayerId: z.json().nullish(),
				TaxPayerName1: z.json().nullish(),
				TaxPayerName2: z.json().nullish(),
				IncludeIn1099: z.json().nullish(),
				Address: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalOwners.getNotes': page,
	'rentalOwners.createNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalOwners.getNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalOwners.updateNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalUnits.list': page,
	'rentalUnits.create': z.looseObject({
		Id: identifier.nullish(),
		PropertyId: identifier.nullish(),
		BuildingName: scalar.nullish(),
		UnitNumber: scalar.nullish(),
		Description: scalar.nullish(),
		MarketRent: numeric.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		UnitBedrooms: scalar.nullish(),
		UnitBathrooms: scalar.nullish(),
		UnitSize: numeric.nullish(),
		IsUnitListed: z.union([z.boolean(), numeric]).nullish(),
		IsUnitOccupied: z.union([z.boolean(), numeric]).nullish(),
	}),
	'rentalUnits.get': z.looseObject({
		Id: identifier.nullish(),
		PropertyId: identifier.nullish(),
		BuildingName: scalar.nullish(),
		UnitNumber: scalar.nullish(),
		Description: scalar.nullish(),
		MarketRent: numeric.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		UnitBedrooms: scalar.nullish(),
		UnitBathrooms: scalar.nullish(),
		UnitSize: numeric.nullish(),
		IsUnitListed: z.union([z.boolean(), numeric]).nullish(),
		IsUnitOccupied: z.union([z.boolean(), numeric]).nullish(),
	}),
	'rentalUnits.update': z.looseObject({
		Id: identifier.nullish(),
		PropertyId: identifier.nullish(),
		BuildingName: scalar.nullish(),
		UnitNumber: scalar.nullish(),
		Description: scalar.nullish(),
		MarketRent: numeric.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		UnitBedrooms: scalar.nullish(),
		UnitBathrooms: scalar.nullish(),
		UnitSize: numeric.nullish(),
		IsUnitListed: z.union([z.boolean(), numeric]).nullish(),
		IsUnitOccupied: z.union([z.boolean(), numeric]).nullish(),
	}),
	'rentalUnits.getFeatures': z.looseObject({
		Features: z.array(z.json()).nullish(),
	}),
	'rentalUnits.updateFeatures': z.looseObject({
		Features: z.array(z.json()).nullish(),
	}),
	'rentalUnits.getImages': page,
	'rentalUnits.getImage': z.looseObject({
		Id: identifier.nullish(),
		Description: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Provider: scalar.nullish(),
		ShowInListing: z.union([z.boolean(), numeric]).nullish(),
	}),
	'rentalUnits.updateImage': z.looseObject({
		Id: identifier.nullish(),
		Description: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Provider: scalar.nullish(),
		ShowInListing: z.union([z.boolean(), numeric]).nullish(),
	}),
	'rentalUnits.deleteImage': map.nullable(),
	'rentalUnits.getImageDownloadUrl': z.looseObject({
		DownloadUrl: scalar.nullish(),
	}),
	'rentalUnits.reorderImages': z.array(
		z.looseObject({
			Id: z.json().nullish(),
			Description: z.json().nullish(),
			PhysicalFileName: z.json().nullish(),
			Provider: z.json().nullish(),
			ShowInListing: z.json().nullish(),
		}),
	),
	'rentalUnits.createUnitVideoLinkRequest': z.looseObject({
		Id: identifier.nullish(),
		Description: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Provider: scalar.nullish(),
		ShowInListing: z.union([z.boolean(), numeric]).nullish(),
	}),
	'rentalUnits.getNotes': page,
	'rentalUnits.createNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalUnits.getNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalUnits.updateNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'residentCenter.getUsers': page,
	'residentCenter.getRetailCashUsers': page,
	'residentCenter.getRetailCashUser': z.looseObject({
		UnitAgreement: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		User: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Email: z.json().nullish(),
				Phone: z.json().nullish(),
				UserType: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Unit: z
			.looseObject({
				Id: z.json().nullish(),
				UnitNumber: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		IsAccountCreated: z.union([z.boolean(), numeric]).nullish(),
		IsEvictionPending: z.union([z.boolean(), numeric]).nullish(),
		IsEnabled: z.union([z.boolean(), numeric]).nullish(),
	}),
	'residentCenter.updateRetailCashUser': z.looseObject({
		UnitAgreement: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		User: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Email: z.json().nullish(),
				Phone: z.json().nullish(),
				UserType: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		Unit: z
			.looseObject({
				Id: z.json().nullish(),
				UnitNumber: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		IsAccountCreated: z.union([z.boolean(), numeric]).nullish(),
		IsEvictionPending: z.union([z.boolean(), numeric]).nullish(),
		IsEnabled: z.union([z.boolean(), numeric]).nullish(),
	}),
	'tasks.list': page,
	'tasks.get': z.looseObject({
		Id: identifier.nullish(),
		TaskType: scalar.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		UnitAgreement: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		RequestedByUserEntity: z
			.looseObject({
				Type: z.json().nullish(),
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'tasks.getHistories': page,
	'tasks.getHistory': z.looseObject({
		Id: identifier.nullish(),
		Priority: scalar.nullish(),
		TaskStatus: scalar.nullish(),
		AssignedToUserId: identifier.nullish(),
		DueDate: scalar.nullish(),
		Message: scalar.nullish(),
		SharedWith: z.array(z.json()).nullish(),
		FileIds: z.array(z.json()).nullish(),
		CreatedDateTIme: scalar.nullish(),
		CreatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UserType: z.json().nullish(),
			})
			.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UserType: z.json().nullish(),
			})
			.nullish(),
	}),
	'tasks.updateHistory': z.looseObject({
		Id: identifier.nullish(),
		Priority: scalar.nullish(),
		TaskStatus: scalar.nullish(),
		AssignedToUserId: identifier.nullish(),
		DueDate: scalar.nullish(),
		Message: scalar.nullish(),
		SharedWith: z.array(z.json()).nullish(),
		FileIds: z.array(z.json()).nullish(),
		CreatedDateTIme: scalar.nullish(),
		CreatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UserType: z.json().nullish(),
			})
			.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UserType: z.json().nullish(),
			})
			.nullish(),
	}),
	'tasks.listHistoryFiles': page,
	'tasks.getHistoryFile': z.looseObject({
		Id: identifier.nullish(),
		Title: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Size: numeric.nullish(),
		ContentType: scalar.nullish(),
		UploadedDateTime: scalar.nullish(),
	}),
	'tasks.deleteHistoryFile': map.nullable(),
	'tasks.getFileDownloadRequest': z.looseObject({
		DownloadUrl: scalar.nullish(),
	}),
	'tasks.listCategories': page,
	'tasks.createCategory': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsSystemCategory: z.union([z.boolean(), numeric]).nullish(),
		SubCategories: z.array(z.json()).nullish(),
	}),
	'tasks.getCategory': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsSystemCategory: z.union([z.boolean(), numeric]).nullish(),
		SubCategories: z.array(z.json()).nullish(),
	}),
	'tasks.updateCategory': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsSystemCategory: z.union([z.boolean(), numeric]).nullish(),
		SubCategories: z.array(z.json()).nullish(),
	}),
	'contactRequests.getTasks': page,
	'contactRequests.createTask': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		ContactDetail: z
			.looseObject({
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumbers: z.json().nullish(),
			})
			.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'contactRequests.getTask': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		ContactDetail: z
			.looseObject({
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumbers: z.json().nullish(),
			})
			.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'contactRequests.updateTask': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		ContactDetail: z
			.looseObject({
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Email: z.json().nullish(),
				PhoneNumbers: z.json().nullish(),
			})
			.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'rentalOwnerRequests.listTasks': page,
	'rentalOwnerRequests.createTask': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		RequestedByUserEntity: z
			.looseObject({
				Type: z.json().nullish(),
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'rentalOwnerRequests.getTask': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		RequestedByUserEntity: z
			.looseObject({
				Type: z.json().nullish(),
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'rentalOwnerRequests.updateTask': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		RequestedByUserEntity: z
			.looseObject({
				Type: z.json().nullish(),
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'rentalOwnerRequests.getTaskContributionData': z.looseObject({
		ContributionRequests: z.array(z.json()).nullish(),
		ReminderSettings: z
			.looseObject({
				IsActive: z.json().nullish(),
				RecurrenceDays: z.json().nullish(),
			})
			.nullish(),
	}),
	'rentalOwnerRequests.updateTaskContributionData': z.looseObject({
		ContributionRequests: z.array(z.json()).nullish(),
		ReminderSettings: z
			.looseObject({
				IsActive: z.json().nullish(),
				RecurrenceDays: z.json().nullish(),
			})
			.nullish(),
	}),
	'residentRequests.getTasks': page,
	'residentRequests.createResource': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		UnitAgreement: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		RequestedByUserEntity: z
			.looseObject({
				Type: z.json().nullish(),
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		Appliance: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Make: z.json().nullish(),
				Model: z.json().nullish(),
				Description: z.json().nullish(),
			})
			.nullish(),
		IsEntryPermittedByResident: z.union([z.boolean(), numeric]).nullish(),
		DoesResidentHavePets: z.union([z.boolean(), numeric]).nullish(),
		ResidentEntryNotes: scalar.nullish(),
	}),
	'residentRequests.getTask': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		UnitAgreement: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		RequestedByUserEntity: z
			.looseObject({
				Type: z.json().nullish(),
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		Appliance: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Make: z.json().nullish(),
				Model: z.json().nullish(),
				Description: z.json().nullish(),
			})
			.nullish(),
		IsEntryPermittedByResident: z.union([z.boolean(), numeric]).nullish(),
		DoesResidentHavePets: z.union([z.boolean(), numeric]).nullish(),
		ResidentEntryNotes: scalar.nullish(),
	}),
	'residentRequests.updateResource': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		UnitAgreement: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		RequestedByUserEntity: z
			.looseObject({
				Type: z.json().nullish(),
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				IsCompany: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
		Appliance: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Make: z.json().nullish(),
				Model: z.json().nullish(),
				Description: z.json().nullish(),
			})
			.nullish(),
		IsEntryPermittedByResident: z.union([z.boolean(), numeric]).nullish(),
		DoesResidentHavePets: z.union([z.boolean(), numeric]).nullish(),
		ResidentEntryNotes: scalar.nullish(),
	}),
	'toDoRequests.getToDoTasks': page,
	'toDoRequests.createToDoTask': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'toDoRequests.getToDoTask': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'toDoRequests.updateToDoTask': z.looseObject({
		Id: identifier.nullish(),
		Category: z
			.looseObject({
				Id: z.json().nullish(),
				Name: z.json().nullish(),
				Href: z.json().nullish(),
				SubCategory: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		Description: scalar.nullish(),
		Property: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				Href: z.json().nullish(),
			})
			.nullish(),
		UnitId: identifier.nullish(),
		AssignedToUserId: identifier.nullish(),
		TaskStatus: scalar.nullish(),
		Priority: scalar.nullish(),
		DueDate: scalar.nullish(),
		CreatedDateTime: scalar.nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
	'vendors.list': page,
	'vendors.create': z.looseObject({
		Id: identifier.nullish(),
		IsCompany: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		PrimaryEmail: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		CompanyName: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		Website: scalar.nullish(),
		Category: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		VendorInsurance: z
			.looseObject({
				Provider: z.json().nullish(),
				PolicyNumber: z.json().nullish(),
				ExpirationDate: z.json().nullish(),
			})
			.nullish(),
		Comments: scalar.nullish(),
		AccountNumber: scalar.nullish(),
		ExpenseGLAccountId: identifier.nullish(),
		TaxInformation: z
			.looseObject({
				TaxPayerIdType: z.json().nullish(),
				TaxPayerId: z.json().nullish(),
				TaxPayerName1: z.json().nullish(),
				TaxPayerName2: z.json().nullish(),
				IncludeIn1099: z.json().nullish(),
				Address: z.json().nullish(),
			})
			.nullish(),
	}),
	'vendors.get': z.looseObject({
		Id: identifier.nullish(),
		IsCompany: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		PrimaryEmail: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		CompanyName: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		Website: scalar.nullish(),
		Category: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		VendorInsurance: z
			.looseObject({
				Provider: z.json().nullish(),
				PolicyNumber: z.json().nullish(),
				ExpirationDate: z.json().nullish(),
			})
			.nullish(),
		Comments: scalar.nullish(),
		AccountNumber: scalar.nullish(),
		ExpenseGLAccountId: identifier.nullish(),
		TaxInformation: z
			.looseObject({
				TaxPayerIdType: z.json().nullish(),
				TaxPayerId: z.json().nullish(),
				TaxPayerName1: z.json().nullish(),
				TaxPayerName2: z.json().nullish(),
				IncludeIn1099: z.json().nullish(),
				Address: z.json().nullish(),
			})
			.nullish(),
	}),
	'vendors.update': z.looseObject({
		Id: identifier.nullish(),
		IsCompany: z.union([z.boolean(), numeric]).nullish(),
		IsActive: z.union([z.boolean(), numeric]).nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		PrimaryEmail: scalar.nullish(),
		AlternateEmail: scalar.nullish(),
		CompanyName: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		Website: scalar.nullish(),
		Category: z
			.looseObject({ Id: z.json().nullish(), Name: z.json().nullish() })
			.nullish(),
		Address: z
			.looseObject({
				AddressLine1: z.json().nullish(),
				AddressLine2: z.json().nullish(),
				AddressLine3: z.json().nullish(),
				City: z.json().nullish(),
				State: z.json().nullish(),
				PostalCode: z.json().nullish(),
				Country: z.json().nullish(),
			})
			.nullish(),
		VendorInsurance: z
			.looseObject({
				Provider: z.json().nullish(),
				PolicyNumber: z.json().nullish(),
				ExpirationDate: z.json().nullish(),
			})
			.nullish(),
		Comments: scalar.nullish(),
		AccountNumber: scalar.nullish(),
		ExpenseGLAccountId: identifier.nullish(),
		TaxInformation: z
			.looseObject({
				TaxPayerIdType: z.json().nullish(),
				TaxPayerId: z.json().nullish(),
				TaxPayerName1: z.json().nullish(),
				TaxPayerName2: z.json().nullish(),
				IncludeIn1099: z.json().nullish(),
				Address: z.json().nullish(),
			})
			.nullish(),
	}),
	'vendors.createCredit': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		ReferenceNumber: scalar.nullish(),
		Memo: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'vendors.getCredit': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		ReferenceNumber: scalar.nullish(),
		Memo: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'vendors.getNotes': page,
	'vendors.createNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'vendors.getNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'vendors.updateNote': z.looseObject({
		Id: identifier.nullish(),
		Note: scalar.nullish(),
		LastUpdatedByUser: z
			.looseObject({
				Id: z.json().nullish(),
				FirstName: z.json().nullish(),
				LastName: z.json().nullish(),
				Href: z.json().nullish(),
				UpdatedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'vendors.createRefund': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		CreditCardAccountId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		ReferenceNumber: scalar.nullish(),
		Memo: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'vendors.getRefund': z.looseObject({
		Id: identifier.nullish(),
		EntryDate: scalar.nullish(),
		BankAccountId: identifier.nullish(),
		CreditCardAccountId: identifier.nullish(),
		PaymentMethod: scalar.nullish(),
		ReferenceNumber: scalar.nullish(),
		Memo: scalar.nullish(),
		Lines: z.array(z.json()).nullish(),
	}),
	'vendors.listTransactions': page,
	'vendors.listCategories': page,
	'vendors.createCategory': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsSystemCategory: z.union([z.boolean(), numeric]).nullish(),
	}),
	'vendors.getCategory': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsSystemCategory: z.union([z.boolean(), numeric]).nullish(),
	}),
	'vendors.updateCategory': z.looseObject({
		Id: identifier.nullish(),
		Name: scalar.nullish(),
		IsSystemCategory: z.union([z.boolean(), numeric]).nullish(),
	}),
	'workOrders.list': page,
	'workOrders.create': z.looseObject({
		Id: identifier.nullish(),
		Task: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				UnitId: z.json().nullish(),
				UnitAgreement: z.json().nullish(),
				Title: z.json().nullish(),
				DueDate: z.json().nullish(),
				Priority: z.json().nullish(),
				Status: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		DueDate: scalar.nullish(),
		Priority: scalar.nullish(),
		Status: scalar.nullish(),
		WorkDetails: scalar.nullish(),
		InvoiceNumber: scalar.nullish(),
		ChargeableTo: scalar.nullish(),
		EntryAllowed: scalar.nullish(),
		EntryNotes: scalar.nullish(),
		VendorId: identifier.nullish(),
		VendorNotes: scalar.nullish(),
		EntryContact: z
			.looseObject({ Id: z.json().nullish(), Resources: z.json().nullish() })
			.nullish(),
		EntryContacts: z.array(z.json()).nullish(),
		BillTransactionId: identifier.nullish(),
		BillTransactionIds: z.array(z.json()).nullish(),
		Amount: numeric.nullish(),
		LineItems: z.array(z.json()).nullish(),
	}),
	'workOrders.get': z.looseObject({
		Id: identifier.nullish(),
		Task: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				UnitId: z.json().nullish(),
				UnitAgreement: z.json().nullish(),
				Title: z.json().nullish(),
				DueDate: z.json().nullish(),
				Priority: z.json().nullish(),
				Status: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		DueDate: scalar.nullish(),
		Priority: scalar.nullish(),
		Status: scalar.nullish(),
		WorkDetails: scalar.nullish(),
		InvoiceNumber: scalar.nullish(),
		ChargeableTo: scalar.nullish(),
		EntryAllowed: scalar.nullish(),
		EntryNotes: scalar.nullish(),
		VendorId: identifier.nullish(),
		VendorNotes: scalar.nullish(),
		EntryContact: z
			.looseObject({ Id: z.json().nullish(), Resources: z.json().nullish() })
			.nullish(),
		EntryContacts: z.array(z.json()).nullish(),
		BillTransactionId: identifier.nullish(),
		BillTransactionIds: z.array(z.json()).nullish(),
		Amount: numeric.nullish(),
		LineItems: z.array(z.json()).nullish(),
	}),
	'workOrders.update': z.looseObject({
		Id: identifier.nullish(),
		Task: z
			.looseObject({
				Id: z.json().nullish(),
				Type: z.json().nullish(),
				UnitId: z.json().nullish(),
				UnitAgreement: z.json().nullish(),
				Title: z.json().nullish(),
				DueDate: z.json().nullish(),
				Priority: z.json().nullish(),
				Status: z.json().nullish(),
			})
			.nullish(),
		Title: scalar.nullish(),
		DueDate: scalar.nullish(),
		Priority: scalar.nullish(),
		Status: scalar.nullish(),
		WorkDetails: scalar.nullish(),
		InvoiceNumber: scalar.nullish(),
		ChargeableTo: scalar.nullish(),
		EntryAllowed: scalar.nullish(),
		EntryNotes: scalar.nullish(),
		VendorId: identifier.nullish(),
		VendorNotes: scalar.nullish(),
		EntryContact: z
			.looseObject({ Id: z.json().nullish(), Resources: z.json().nullish() })
			.nullish(),
		EntryContacts: z.array(z.json()).nullish(),
		BillTransactionId: identifier.nullish(),
		BillTransactionIds: z.array(z.json()).nullish(),
		Amount: numeric.nullish(),
		LineItems: z.array(z.json()).nullish(),
	}),
	'architecturalRequests.startUpload': z.looseObject({
		UploadUrl: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Headers: map.nullish(),
	}),
	'bankAccounts.startUpload': z.union([
		z.looseObject({
			BucketUrl: scalar.nullish(),
			FormData: map.nullish(),
			PhysicalFileName: scalar.nullish(),
		}),
		z.looseObject({ UploadUrl: z.string(), Headers: map }),
	]),
	'bills.startUpload': z.looseObject({
		UploadUrl: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Headers: map.nullish(),
	}),
	'files.startUpload': z.looseObject({
		UploadUrl: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Headers: map.nullish(),
	}),
	'rentalProperties.startUpload': z.looseObject({
		UploadUrl: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Headers: map.nullish(),
	}),
	'rentalUnits.startUpload': z.looseObject({
		UploadUrl: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Headers: map.nullish(),
	}),
	'tasks.startUpload': z.looseObject({
		UploadUrl: scalar.nullish(),
		PhysicalFileName: scalar.nullish(),
		Headers: map.nullish(),
	}),
	'applicants.createAndEmail': z.looseObject({
		Id: identifier.nullish(),
		ApplicantGroupId: identifier.nullish(),
		PropertyId: identifier.nullish(),
		UnitId: identifier.nullish(),
		TenantId: identifier.nullish(),
		FirstName: scalar.nullish(),
		LastName: scalar.nullish(),
		Email: scalar.nullish(),
		PhoneNumbers: z.array(z.json()).nullish(),
		Status: scalar.nullish(),
		Applications: z.array(z.json()).nullish(),
		UnsubmittedApplications: z.array(z.json()).nullish(),
		LastUpdatedDateTime: scalar.nullish(),
	}),
};
