import { z } from 'zod';

// Custom fields have customer-defined names. Retain new vendor fields in replies.
const identifier = z.union([z.number(), z.string().min(1)]);
const segment = identifier.refine(
	(v) => !/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(v)),
);
const numeric = z.union([z.number(), z.string()]);
const scalar = z.union([numeric, z.boolean()]);
const map = z.record(z.string(), z.json());

export const neoncrmEndpointInputSchemas = {
	'accounts.list': z.strictObject({
		currentPage: z.number().optional(),
		email: z.string().optional(),
		firstName: z.string().optional(),
		lastName: z.string().optional(),
		pageSize: z.number().optional(),
		userType: z.string().optional(),
	}),
	'accounts.create': z.strictObject({
		body: z.strictObject({
			individualAccount: z
				.looseObject({
					accountId: identifier.nullish(),
					noSolicitation: z.boolean().nullish(),
					login: z
						.looseObject({
							username: z.string().nullish(),
							password: z.string().nullish(),
						})
						.nullish(),
					url: z.string().nullish(),
					timestamps: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdDateTime: z.string().nullish(),
							lastModifiedBy: z.string().nullish(),
							lastModifiedDateTime: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							email: z.string().nullish(),
							phone: z.string().nullish(),
							mail: z.string().nullish(),
							sms: z.string().nullish(),
							dataSharing: z.string().nullish(),
						})
						.nullish(),
					accountCustomFields: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								name: z.string().nullish(),
								optionValues: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
					source: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					primaryContact: z
						.looseObject({
							accountId: identifier.nullish(),
							contactId: identifier.nullish(),
							firstName: z.string().nullish(),
							middleName: z.string().nullish(),
							lastName: z.string().nullish(),
							prefix: z.string().nullish(),
							suffix: z.string().nullish(),
							salutation: z.string().nullish(),
							preferredName: z.string().nullish(),
							dob: z
								.looseObject({
									day: z.string().nullish(),
									month: z.string().nullish(),
									year: z.string().nullish(),
								})
								.nullish(),
							gender: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							email1: z.string().nullish(),
							email2: z.string().nullish(),
							email3: z.string().nullish(),
							deceased: z.boolean().nullish(),
							department: z.string().nullish(),
							title: z.string().nullish(),
							primaryContact: z.boolean().nullish(),
							currentEmployer: z.boolean().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							addresses: z
								.array(
									z.looseObject({
										addressId: z.json().nullish(),
										isPrimaryAddress: z.json().nullish(),
										type: z.json().nullish(),
										validAddress: z.json().nullish(),
										addressLine1: z.json().nullish(),
										startDate: z.json().nullish(),
										addressLine2: z.json().nullish(),
										endDate: z.json().nullish(),
										addressLine3: z.json().nullish(),
										addressLine4: z.json().nullish(),
										city: z.json().nullish(),
										stateProvince: z.json().nullish(),
										country: z.json().nullish(),
										territory: z.json().nullish(),
										county: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										phone1: z.json().nullish(),
										phone1Type: z.json().nullish(),
										phone2: z.json().nullish(),
										phone2Type: z.json().nullish(),
										phone3: z.json().nullish(),
										phone3Type: z.json().nullish(),
										fax: z.json().nullish(),
										faxType: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					sendSystemEmail: z.literal(false).default(false),
					email1OptOut: z.boolean().nullish(),
					origin: z
						.looseObject({
							originDetail: z.string().nullish(),
							originCategory: z.string().nullish(),
						})
						.nullish(),
					sendTextOptIn: z.boolean().nullish(),
					smsNumber: z.string().nullish(),
					company: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					facebookPage: z.string().nullish(),
					twitterPage: z.string().nullish(),
					individualTypes: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							}),
						)
						.nullish(),
					roleVoList: z
						.array(
							z.looseObject({
								id: identifier,
								name: z.string().nullish(),
								description: z.string().nullish(),
								color: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			companyAccount: z
				.looseObject({
					accountId: identifier.nullish(),
					noSolicitation: z.boolean().nullish(),
					login: z
						.looseObject({
							username: z.string().nullish(),
							password: z.string().nullish(),
						})
						.nullish(),
					url: z.string().nullish(),
					timestamps: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdDateTime: z.string().nullish(),
							lastModifiedBy: z.string().nullish(),
							lastModifiedDateTime: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							email: z.string().nullish(),
							phone: z.string().nullish(),
							mail: z.string().nullish(),
							sms: z.string().nullish(),
							dataSharing: z.string().nullish(),
						})
						.nullish(),
					accountCustomFields: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								name: z.string().nullish(),
								optionValues: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
					source: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					primaryContact: z
						.looseObject({
							accountId: identifier.nullish(),
							contactId: identifier.nullish(),
							firstName: z.string().nullish(),
							middleName: z.string().nullish(),
							lastName: z.string().nullish(),
							prefix: z.string().nullish(),
							suffix: z.string().nullish(),
							salutation: z.string().nullish(),
							preferredName: z.string().nullish(),
							dob: z
								.looseObject({
									day: z.string().nullish(),
									month: z.string().nullish(),
									year: z.string().nullish(),
								})
								.nullish(),
							gender: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							email1: z.string().nullish(),
							email2: z.string().nullish(),
							email3: z.string().nullish(),
							deceased: z.boolean().nullish(),
							department: z.string().nullish(),
							title: z.string().nullish(),
							primaryContact: z.boolean().nullish(),
							currentEmployer: z.boolean().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							addresses: z
								.array(
									z.looseObject({
										addressId: z.json().nullish(),
										isPrimaryAddress: z.json().nullish(),
										type: z.json().nullish(),
										validAddress: z.json().nullish(),
										addressLine1: z.json().nullish(),
										startDate: z.json().nullish(),
										addressLine2: z.json().nullish(),
										endDate: z.json().nullish(),
										addressLine3: z.json().nullish(),
										addressLine4: z.json().nullish(),
										city: z.json().nullish(),
										stateProvince: z.json().nullish(),
										country: z.json().nullish(),
										territory: z.json().nullish(),
										county: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										phone1: z.json().nullish(),
										phone1Type: z.json().nullish(),
										phone2: z.json().nullish(),
										phone2Type: z.json().nullish(),
										phone3: z.json().nullish(),
										phone3Type: z.json().nullish(),
										fax: z.json().nullish(),
										faxType: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					sendSystemEmail: z.literal(false).default(false),
					email1OptOut: z.boolean().nullish(),
					origin: z
						.looseObject({
							originDetail: z.string().nullish(),
							originCategory: z.string().nullish(),
						})
						.nullish(),
					sendTextOptIn: z.boolean().nullish(),
					smsNumber: z.string().nullish(),
					name: z.string(),
					primaryContactAccountId: identifier.nullish(),
					companyTypes: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							}),
						)
						.nullish(),
					shippingAddresses: z
						.array(
							z.looseObject({
								addressId: identifier.nullish(),
								shippingCompanyName: z.string().nullish(),
								shippingDeliverTo: z.string().nullish(),
								type: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									})
									.nullish(),
								addressLine1: z.string().nullish(),
								addressLine2: z.string().nullish(),
								addressLine3: z.string().nullish(),
								addressLine4: z.string().nullish(),
								city: z.string().nullish(),
								stateProvince: z
									.looseObject({
										code: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									})
									.nullish(),
								country: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									})
									.nullish(),
								territory: z.string().nullish(),
								county: z.string().nullish(),
								zipCode: z.string().nullish(),
								zipCodeSuffix: z.string().nullish(),
								phone1: z.string().nullish(),
								phone1Type: z.string().nullish(),
								phone2: z.string().nullish(),
								phone2Type: z.string().nullish(),
								phone3: z.string().nullish(),
								phone3Type: z.string().nullish(),
								fax: z.string().nullish(),
								faxType: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'accounts.link': z.strictObject({
		body: z.strictObject({
			individualContactId: identifier.nullish(),
			isPrimaryContact: z.boolean().nullish(),
			companyAccountId: identifier.nullish(),
			isCurrentEmployee: z.boolean().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			address: z
				.looseObject({
					addressId: identifier.nullish(),
					isPrimaryAddress: z.boolean().nullish(),
					type: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					validAddress: z.boolean().nullish(),
					addressLine1: z.string().nullish(),
					startDate: z.string().nullish(),
					addressLine2: z.string().nullish(),
					endDate: z.string().nullish(),
					addressLine3: z.string().nullish(),
					addressLine4: z.string().nullish(),
					city: z.string().nullish(),
					stateProvince: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					country: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					territory: z.string().nullish(),
					county: z.string().nullish(),
					zipCode: z.string().nullish(),
					zipCodeSuffix: z.string().nullish(),
					phone1: z.string().nullish(),
					phone1Type: z.string().nullish(),
					phone2: z.string().nullish(),
					phone2Type: z.string().nullish(),
					phone3: z.string().nullish(),
					phone3Type: z.string().nullish(),
					fax: z.string().nullish(),
					faxType: z.string().nullish(),
				})
				.nullish(),
			department: z.string().nullish(),
			title: z.string().nullish(),
			companyEmail: z.string().nullish(),
		}),
	}),
	'accounts.search': z.strictObject({
		body: z.strictObject({
			searchFields: z
				.array(
					z.looseObject({
						field: identifier.nullish(),
						operator: z.string().nullish(),
						value: z.string().nullish(),
						valueList: z.array(z.union([z.string(), z.number()])).nullish(),
					}),
				)
				.nullish(),
			outputFields: z.array(z.union([z.string(), z.number()])).nullish(),
			pagination: z
				.looseObject({
					currentPage: z.number().nullish(),
					pageSize: z.number().nullish(),
					sortColumn: z.string().nullish(),
					sortDirection: z.string().nullish(),
					totalPages: z.number().nullish(),
					totalResults: z.number().nullish(),
				})
				.nullish(),
		}),
	}),
	'accounts.outputFields': z.strictObject({ searchKey: z.string().optional() }),
	'accounts.searchFields': z.strictObject({ searchKey: z.string().optional() }),
	'accounts.unlink': z.strictObject({
		body: z.strictObject({
			individualContactId: identifier.nullish(),
			companyAccountId: identifier.nullish(),
		}),
	}),
	'windfall.deleteWindfallAll': z.strictObject({}),
	'accounts.get': z.strictObject({ id: segment }),
	'accounts.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				individualAccount: z
					.looseObject({
						accountId: identifier.nullish(),
						noSolicitation: z.boolean().nullish(),
						login: z
							.looseObject({
								username: z.string().nullish(),
								password: z.string().nullish(),
							})
							.nullish(),
						url: z.string().nullish(),
						timestamps: z
							.looseObject({
								createdBy: z.string().nullish(),
								createdDateTime: z.string().nullish(),
								lastModifiedBy: z.string().nullish(),
								lastModifiedDateTime: z.string().nullish(),
							})
							.nullish(),
						consent: z
							.looseObject({
								email: z.string().nullish(),
								phone: z.string().nullish(),
								mail: z.string().nullish(),
								sms: z.string().nullish(),
								dataSharing: z.string().nullish(),
							})
							.nullish(),
						accountCustomFields: z
							.array(
								z.looseObject({
									id: identifier.nullish(),
									value: z.string().nullish(),
									name: z.string().nullish(),
									optionValues: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						primaryContact: z
							.looseObject({
								accountId: identifier.nullish(),
								contactId: identifier.nullish(),
								firstName: z.string().nullish(),
								middleName: z.string().nullish(),
								lastName: z.string().nullish(),
								prefix: z.string().nullish(),
								suffix: z.string().nullish(),
								salutation: z.string().nullish(),
								preferredName: z.string().nullish(),
								dob: z
									.looseObject({
										day: z.string().nullish(),
										month: z.string().nullish(),
										year: z.string().nullish(),
									})
									.nullish(),
								gender: z
									.looseObject({
										code: z.string().nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
								email1: z.string().nullish(),
								email2: z.string().nullish(),
								email3: z.string().nullish(),
								deceased: z.boolean().nullish(),
								department: z.string().nullish(),
								title: z.string().nullish(),
								primaryContact: z.boolean().nullish(),
								currentEmployer: z.boolean().nullish(),
								startDate: z.string().nullish(),
								endDate: z.string().nullish(),
								addresses: z
									.array(
										z.looseObject({
											addressId: z.json().nullish(),
											isPrimaryAddress: z.json().nullish(),
											type: z.json().nullish(),
											validAddress: z.json().nullish(),
											addressLine1: z.json().nullish(),
											startDate: z.json().nullish(),
											addressLine2: z.json().nullish(),
											endDate: z.json().nullish(),
											addressLine3: z.json().nullish(),
											addressLine4: z.json().nullish(),
											city: z.json().nullish(),
											stateProvince: z.json().nullish(),
											country: z.json().nullish(),
											territory: z.json().nullish(),
											county: z.json().nullish(),
											zipCode: z.json().nullish(),
											zipCodeSuffix: z.json().nullish(),
											phone1: z.json().nullish(),
											phone1Type: z.json().nullish(),
											phone2: z.json().nullish(),
											phone2Type: z.json().nullish(),
											phone3: z.json().nullish(),
											phone3Type: z.json().nullish(),
											fax: z.json().nullish(),
											faxType: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						sendSystemEmail: z.boolean().nullish(),
						email1OptOut: z.boolean().nullish(),
						origin: z
							.looseObject({
								originDetail: z.string().nullish(),
								originCategory: z.string().nullish(),
							})
							.nullish(),
						sendTextOptIn: z.boolean().nullish(),
						smsNumber: z.string().nullish(),
						company: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						facebookPage: z.string().nullish(),
						twitterPage: z.string().nullish(),
						individualTypes: z
							.array(
								z.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								}),
							)
							.nullish(),
						roleVoList: z
							.array(
								z.looseObject({
									id: identifier,
									name: z.string().nullish(),
									description: z.string().nullish(),
									color: z
										.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											status: z.json().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				companyAccount: z
					.looseObject({
						accountId: identifier.nullish(),
						noSolicitation: z.boolean().nullish(),
						login: z
							.looseObject({
								username: z.string().nullish(),
								password: z.string().nullish(),
							})
							.nullish(),
						url: z.string().nullish(),
						timestamps: z
							.looseObject({
								createdBy: z.string().nullish(),
								createdDateTime: z.string().nullish(),
								lastModifiedBy: z.string().nullish(),
								lastModifiedDateTime: z.string().nullish(),
							})
							.nullish(),
						consent: z
							.looseObject({
								email: z.string().nullish(),
								phone: z.string().nullish(),
								mail: z.string().nullish(),
								sms: z.string().nullish(),
								dataSharing: z.string().nullish(),
							})
							.nullish(),
						accountCustomFields: z
							.array(
								z.looseObject({
									id: identifier.nullish(),
									value: z.string().nullish(),
									name: z.string().nullish(),
									optionValues: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						primaryContact: z
							.looseObject({
								accountId: identifier.nullish(),
								contactId: identifier.nullish(),
								firstName: z.string().nullish(),
								middleName: z.string().nullish(),
								lastName: z.string().nullish(),
								prefix: z.string().nullish(),
								suffix: z.string().nullish(),
								salutation: z.string().nullish(),
								preferredName: z.string().nullish(),
								dob: z
									.looseObject({
										day: z.string().nullish(),
										month: z.string().nullish(),
										year: z.string().nullish(),
									})
									.nullish(),
								gender: z
									.looseObject({
										code: z.string().nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
								email1: z.string().nullish(),
								email2: z.string().nullish(),
								email3: z.string().nullish(),
								deceased: z.boolean().nullish(),
								department: z.string().nullish(),
								title: z.string().nullish(),
								primaryContact: z.boolean().nullish(),
								currentEmployer: z.boolean().nullish(),
								startDate: z.string().nullish(),
								endDate: z.string().nullish(),
								addresses: z
									.array(
										z.looseObject({
											addressId: z.json().nullish(),
											isPrimaryAddress: z.json().nullish(),
											type: z.json().nullish(),
											validAddress: z.json().nullish(),
											addressLine1: z.json().nullish(),
											startDate: z.json().nullish(),
											addressLine2: z.json().nullish(),
											endDate: z.json().nullish(),
											addressLine3: z.json().nullish(),
											addressLine4: z.json().nullish(),
											city: z.json().nullish(),
											stateProvince: z.json().nullish(),
											country: z.json().nullish(),
											territory: z.json().nullish(),
											county: z.json().nullish(),
											zipCode: z.json().nullish(),
											zipCodeSuffix: z.json().nullish(),
											phone1: z.json().nullish(),
											phone1Type: z.json().nullish(),
											phone2: z.json().nullish(),
											phone2Type: z.json().nullish(),
											phone3: z.json().nullish(),
											phone3Type: z.json().nullish(),
											fax: z.json().nullish(),
											faxType: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						sendSystemEmail: z.boolean().nullish(),
						email1OptOut: z.boolean().nullish(),
						origin: z
							.looseObject({
								originDetail: z.string().nullish(),
								originCategory: z.string().nullish(),
							})
							.nullish(),
						sendTextOptIn: z.boolean().nullish(),
						smsNumber: z.string().nullish(),
						name: z.string(),
						primaryContactAccountId: identifier.nullish(),
						companyTypes: z
							.array(
								z.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								}),
							)
							.nullish(),
						shippingAddresses: z
							.array(
								z.looseObject({
									addressId: identifier.nullish(),
									shippingCompanyName: z.string().nullish(),
									shippingDeliverTo: z.string().nullish(),
									type: z
										.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											status: z.json().nullish(),
										})
										.nullish(),
									addressLine1: z.string().nullish(),
									addressLine2: z.string().nullish(),
									addressLine3: z.string().nullish(),
									addressLine4: z.string().nullish(),
									city: z.string().nullish(),
									stateProvince: z
										.looseObject({
											code: z.json().nullish(),
											name: z.json().nullish(),
											status: z.json().nullish(),
										})
										.nullish(),
									country: z
										.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											status: z.json().nullish(),
										})
										.nullish(),
									territory: z.string().nullish(),
									county: z.string().nullish(),
									zipCode: z.string().nullish(),
									zipCodeSuffix: z.string().nullish(),
									phone1: z.string().nullish(),
									phone1Type: z.string().nullish(),
									phone2: z.string().nullish(),
									phone2Type: z.string().nullish(),
									phone3: z.string().nullish(),
									phone3Type: z.string().nullish(),
									fax: z.string().nullish(),
									faxType: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'accounts.getContacts': z.strictObject({
		currentPage: z.number().optional(),
		id: segment,
	}),
	'accounts.createContact': z.strictObject({
		id: segment,
		body: z.strictObject({
			accountId: identifier.nullish(),
			contactId: identifier.nullish(),
			firstName: z.string().nullish(),
			middleName: z.string().nullish(),
			lastName: z.string().nullish(),
			prefix: z.string().nullish(),
			suffix: z.string().nullish(),
			salutation: z.string().nullish(),
			preferredName: z.string().nullish(),
			dob: z
				.looseObject({
					day: z.string().nullish(),
					month: z.string().nullish(),
					year: z.string().nullish(),
				})
				.nullish(),
			gender: z
				.looseObject({
					code: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			email1: z.string().nullish(),
			email2: z.string().nullish(),
			email3: z.string().nullish(),
			deceased: z.boolean().nullish(),
			department: z.string().nullish(),
			title: z.string().nullish(),
			primaryContact: z.boolean().nullish(),
			currentEmployer: z.boolean().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			addresses: z
				.array(
					z.looseObject({
						addressId: identifier.nullish(),
						isPrimaryAddress: z.boolean().nullish(),
						type: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						validAddress: z.boolean().nullish(),
						addressLine1: z.string().nullish(),
						startDate: z.string().nullish(),
						addressLine2: z.string().nullish(),
						endDate: z.string().nullish(),
						addressLine3: z.string().nullish(),
						addressLine4: z.string().nullish(),
						city: z.string().nullish(),
						stateProvince: z
							.looseObject({
								code: z.string().nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						country: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						territory: z.string().nullish(),
						county: z.string().nullish(),
						zipCode: z.string().nullish(),
						zipCodeSuffix: z.string().nullish(),
						phone1: z.string().nullish(),
						phone1Type: z.string().nullish(),
						phone2: z.string().nullish(),
						phone2Type: z.string().nullish(),
						phone3: z.string().nullish(),
						phone3Type: z.string().nullish(),
						fax: z.string().nullish(),
						faxType: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'accounts.getContact': z.strictObject({ id: segment, contactId: segment }),
	'accounts.patchContact': z.strictObject({
		id: segment,
		contactId: segment,
		body: z
			.strictObject({
				accountId: identifier.nullish(),
				contactId: identifier.nullish(),
				firstName: z.string().nullish(),
				middleName: z.string().nullish(),
				lastName: z.string().nullish(),
				prefix: z.string().nullish(),
				suffix: z.string().nullish(),
				salutation: z.string().nullish(),
				preferredName: z.string().nullish(),
				dob: z
					.looseObject({
						day: z.string().nullish(),
						month: z.string().nullish(),
						year: z.string().nullish(),
					})
					.nullish(),
				gender: z
					.looseObject({
						code: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				email1: z.string().nullish(),
				email2: z.string().nullish(),
				email3: z.string().nullish(),
				deceased: z.boolean().nullish(),
				department: z.string().nullish(),
				title: z.string().nullish(),
				primaryContact: z.boolean().nullish(),
				currentEmployer: z.boolean().nullish(),
				startDate: z.string().nullish(),
				endDate: z.string().nullish(),
				addresses: z
					.array(
						z.looseObject({
							addressId: identifier.nullish(),
							isPrimaryAddress: z.boolean().nullish(),
							type: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							validAddress: z.boolean().nullish(),
							addressLine1: z.string().nullish(),
							startDate: z.string().nullish(),
							addressLine2: z.string().nullish(),
							endDate: z.string().nullish(),
							addressLine3: z.string().nullish(),
							addressLine4: z.string().nullish(),
							city: z.string().nullish(),
							stateProvince: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							country: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							territory: z.string().nullish(),
							county: z.string().nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							phone1: z.string().nullish(),
							phone1Type: z.string().nullish(),
							phone2: z.string().nullish(),
							phone2Type: z.string().nullish(),
							phone3: z.string().nullish(),
							phone3Type: z.string().nullish(),
							fax: z.string().nullish(),
							faxType: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.partial(),
	}),
	'accounts.getDonations': z.strictObject({
		currentPage: z.number().optional(),
		sortColumn: z.string().optional(),
		sortDirection: z.string().optional(),
		id: segment,
	}),
	'accounts.getEventRegistrations': z.strictObject({
		currentPage: z.number().optional(),
		eventId: identifier.optional(),
		sortColumn: z.string().optional(),
		sortDirection: z.string().optional(),
		id: segment,
	}),
	'accounts.listMembership': z.strictObject({
		currentPage: z.number().optional(),
		pageSize: z.number().optional(),
		sortColumn: z.string().optional(),
		sortDirection: z.string().optional(),
		isActive: z.boolean().optional(),
		primaryActiveMembership: z.boolean().optional(),
		id: segment,
	}),
	'accounts.listOrder': z.strictObject({
		currentPage: z.number().optional(),
		pageSize: z.number().optional(),
		sortColumn: z.string().optional(),
		sortDirection: z.string().optional(),
		transactionTypes: z.array(z.string()).optional(),
		id: segment,
	}),
	'accounts.getPledges': z.strictObject({
		currentPage: z.number().optional(),
		sortColumn: z.string().optional(),
		sortDirection: z.string().optional(),
		id: segment,
	}),
	'windfall.getWindfall': z.strictObject({ id: segment }),
	'windfall.create': z.strictObject({
		id: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			windfall_id: identifier.nullish(),
			net_worth: z.number().nullish(),
			low_confidence_net_worth: z.number().nullish(),
			high_confidence_net_worth: z.number().nullish(),
			net_worth_last_calculated: z.string().nullish(),
			recent_mover: z.boolean().nullish(),
			recently_divorced: z.boolean().nullish(),
			recent_death_in_family: z.boolean().nullish(),
			political_affiliation: z.string().nullish(),
			political_donor: z.boolean().nullish(),
			boat_owner: z.boolean().nullish(),
			plane_owner: z.boolean().nullish(),
			small_business_owner: z.boolean().nullish(),
			philanthropic_giver: z.boolean().nullish(),
			philanthropic_cause: z.array(z.string()).nullish(),
			philanthropic_focus: z.array(z.string()).nullish(),
			'multi-property_owner': z.boolean().nullish(),
			foundation_association: z.boolean().nullish(),
			foundation_officer: z.boolean().nullish(),
			trust_association: z.boolean().nullish(),
			nonprofit_board_member: z.boolean().nullish(),
			top_political_donor: z.boolean().nullish(),
			match_confidence: z.number().nullish(),
			sec_money_in_motion: z.boolean().nullish(),
			liquidity_trigger: z.boolean().nullish(),
			luxury_car_owner: z.boolean().nullish(),
			imported_car_owner: z.boolean().nullish(),
			recent_mortgage: z.boolean().nullish(),
			primary_address_incorrect: z.boolean().nullish(),
		}),
	}),
	'windfall.delete': z.strictObject({ id: segment }),
	'activities.create': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			subject: z.string(),
			note: z.string().nullish(),
			activityDates: z.looseObject({
				startDate: z.string(),
				endDate: z.string().nullish(),
				startTime: z.string().nullish(),
				endTime: z.string().nullish(),
				timeZone: z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
			}),
			clientAccount: z
				.array(
					z.looseObject({
						accountId: identifier.nullish(),
						companyContactId: identifier.nullish(),
					}),
				)
				.nullish(),
			systemUserId: z.array(identifier).nullish(),
			grantId: identifier.nullish(),
			prospectId: identifier.nullish(),
			eventId: identifier.nullish(),
			activityType: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			location: z.string().nullish(),
			solicitationMethod: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			reminders: z
				.looseObject({
					sendTo: z.array(z.string()).nullish(),
					leadTime: z
						.looseObject({
							value: z.number().nullish(),
							unit: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			recurrence: z
				.looseObject({
					pattern: z.string().nullish(),
					interval: z.number().nullish(),
					endsOn: z.string().nullish(),
					endsAfterOccurrences: z.number().nullish(),
					daysOfWeek: z.array(z.string()).nullish(),
					monthlyType: z.string().nullish(),
					applyTo: z.string().nullish(),
				})
				.nullish(),
			status: z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
			}),
			customStatus: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			priority: z.string(),
			activityCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'activities.search': z.strictObject({
		body: z.strictObject({
			searchFields: z
				.array(
					z.looseObject({
						field: identifier.nullish(),
						operator: z.string().nullish(),
						value: z.string().nullish(),
						valueList: z.array(z.union([z.string(), z.number()])).nullish(),
					}),
				)
				.nullish(),
			outputFields: z.array(z.union([z.string(), z.number()])).nullish(),
			pagination: z
				.looseObject({
					currentPage: z.number().nullish(),
					pageSize: z.number().nullish(),
					sortColumn: z.string().nullish(),
					sortDirection: z.string().nullish(),
					totalPages: z.number().nullish(),
					totalResults: z.number().nullish(),
				})
				.nullish(),
		}),
	}),
	'activities.outputFields': z.strictObject({
		searchKey: z.string().optional(),
	}),
	'activities.searchFields': z.strictObject({
		searchKey: z.string().optional(),
	}),
	'activities.get': z.strictObject({ id: segment }),
	'activities.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				subject: z.string(),
				note: z.string().nullish(),
				activityDates: z.looseObject({
					startDate: z.string(),
					endDate: z.string().nullish(),
					startTime: z.string().nullish(),
					endTime: z.string().nullish(),
					timeZone: z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				}),
				clientAccount: z
					.array(
						z.looseObject({
							accountId: identifier.nullish(),
							companyContactId: identifier.nullish(),
						}),
					)
					.nullish(),
				systemUserId: z.array(identifier).nullish(),
				grantId: identifier.nullish(),
				prospectId: identifier.nullish(),
				eventId: identifier.nullish(),
				activityType: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				location: z.string().nullish(),
				solicitationMethod: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				reminders: z
					.looseObject({
						sendTo: z.array(z.string()).nullish(),
						leadTime: z
							.looseObject({
								value: z.number().nullish(),
								unit: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				recurrence: z
					.looseObject({
						pattern: z.string().nullish(),
						interval: z.number().nullish(),
						endsOn: z.string().nullish(),
						endsAfterOccurrences: z.number().nullish(),
						daysOfWeek: z.array(z.string()).nullish(),
						monthlyType: z.string().nullish(),
						applyTo: z.string().nullish(),
					})
					.nullish(),
				status: z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
				customStatus: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				priority: z.string(),
				activityCustomFields: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							value: z.string().nullish(),
							name: z.string().nullish(),
							optionValues: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				timestamps: z
					.looseObject({
						createdBy: z.string().nullish(),
						createdDateTime: z.string().nullish(),
						lastModifiedBy: z.string().nullish(),
						lastModifiedDateTime: z.string().nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'activities.delete': z.strictObject({ id: segment }),
	'addresses.create': z.strictObject({
		body: z.strictObject({
			accountId: identifier.nullish(),
			addressId: identifier.nullish(),
			isPrimaryAddress: z.boolean().nullish(),
			contactId: identifier.nullish(),
			type: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			validAddress: z.boolean().nullish(),
			addressLine1: z.string().nullish(),
			startDate: z.string().nullish(),
			addressLine2: z.string().nullish(),
			endDate: z.string().nullish(),
			addressLine3: z.string().nullish(),
			addressLine4: z.string().nullish(),
			city: z.string().nullish(),
			stateProvince: z
				.looseObject({
					code: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			country: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			territory: z.string().nullish(),
			county: z.string().nullish(),
			zipCode: z.string().nullish(),
			zipCodeSuffix: z.string().nullish(),
			phone1: z.string().nullish(),
			phone1Type: z.string().nullish(),
			phone2: z.string().nullish(),
			phone2Type: z.string().nullish(),
			phone3: z.string().nullish(),
			phone3Type: z.string().nullish(),
			fax: z.string().nullish(),
			faxType: z.string().nullish(),
		}),
	}),
	'addresses.get': z.strictObject({ addressId: segment }),
	'addresses.update': z.strictObject({
		addressId: segment,
		body: z.strictObject({
			addressId: identifier.nullish(),
			isPrimaryAddress: z.boolean().nullish(),
			type: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			validAddress: z.boolean().nullish(),
			addressLine1: z.string().nullish(),
			startDate: z.string().nullish(),
			addressLine2: z.string().nullish(),
			endDate: z.string().nullish(),
			addressLine3: z.string().nullish(),
			addressLine4: z.string().nullish(),
			city: z.string().nullish(),
			stateProvince: z
				.looseObject({
					code: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			country: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			territory: z.string().nullish(),
			county: z.string().nullish(),
			zipCode: z.string().nullish(),
			zipCodeSuffix: z.string().nullish(),
			phone1: z.string().nullish(),
			phone1Type: z.string().nullish(),
			phone2: z.string().nullish(),
			phone2Type: z.string().nullish(),
			phone3: z.string().nullish(),
			phone3Type: z.string().nullish(),
			fax: z.string().nullish(),
			faxType: z.string().nullish(),
		}),
	}),
	'addresses.delete': z.strictObject({ addressId: segment }),
	'addresses.updateAddresses': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				addressId: identifier.nullish(),
				isPrimaryAddress: z.boolean().nullish(),
				type: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				validAddress: z.boolean().nullish(),
				addressLine1: z.string().nullish(),
				startDate: z.string().nullish(),
				addressLine2: z.string().nullish(),
				endDate: z.string().nullish(),
				addressLine3: z.string().nullish(),
				addressLine4: z.string().nullish(),
				city: z.string().nullish(),
				stateProvince: z
					.looseObject({
						code: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				country: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				territory: z.string().nullish(),
				county: z.string().nullish(),
				zipCode: z.string().nullish(),
				zipCodeSuffix: z.string().nullish(),
				phone1: z.string().nullish(),
				phone1Type: z.string().nullish(),
				phone2: z.string().nullish(),
				phone2Type: z.string().nullish(),
				phone3: z.string().nullish(),
				phone3Type: z.string().nullish(),
				fax: z.string().nullish(),
				faxType: z.string().nullish(),
			})
			.partial(),
	}),
	'campaigns.listCampaigns': z.strictObject({}),
	'campaigns.createCampaign': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			code: z.string().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			fund: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			purpose: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			parentCampaign: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			pageContent: z.string().nullish(),
			status: z.literal('INACTIVE').default('INACTIVE'),
			goal: z.number().nullish(),
			campaignPageUrl: z.string().nullish(),
			donationFormUrl: z.string().nullish(),
			statistics: z
				.looseObject({
					donationCount: z.number().nullish(),
					donationAmount: z.number().nullish(),
					pledgeCount: z.number().nullish(),
					pledgeAmount: z.number().nullish(),
					eventRegistrationCount: z.number().nullish(),
					eventRegistrationAmount: z.number().nullish(),
					grandTotal: z.number().nullish(),
				})
				.nullish(),
			socialFundraising: z
				.looseObject({
					enabled: z.boolean().nullish(),
					fundraisersCount: z.number().nullish(),
					createFundraiserUrl: z.string().nullish(),
					fundraiserListUrl: z.string().nullish(),
					fundraisingPageContent: z.string().nullish(),
					statistics: z
						.looseObject({
							donationCount: z.number().nullish(),
							donationAmount: z.number().nullish(),
							pledgeCount: z.number().nullish(),
							pledgeAmount: z.number().nullish(),
							eventRegistrationCount: z.number().nullish(),
							eventRegistrationAmount: z.number().nullish(),
							grandTotal: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'campaigns.getCampaign': z.strictObject({ id: segment }),
	'campaigns.delete': z.strictObject({ id: segment }),
	'campaigns.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				code: z.string().nullish(),
				startDate: z.string().nullish(),
				endDate: z.string().nullish(),
				fund: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				purpose: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				parentCampaign: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				pageContent: z.string().nullish(),
				status: z.string().nullish(),
				goal: z.number().nullish(),
				campaignPageUrl: z.string().nullish(),
				donationFormUrl: z.string().nullish(),
				statistics: z
					.looseObject({
						donationCount: z.number().nullish(),
						donationAmount: z.number().nullish(),
						pledgeCount: z.number().nullish(),
						pledgeAmount: z.number().nullish(),
						eventRegistrationCount: z.number().nullish(),
						eventRegistrationAmount: z.number().nullish(),
						grandTotal: z.number().nullish(),
					})
					.nullish(),
				socialFundraising: z
					.looseObject({
						enabled: z.boolean().nullish(),
						fundraisersCount: z.number().nullish(),
						createFundraiserUrl: z.string().nullish(),
						fundraiserListUrl: z.string().nullish(),
						fundraisingPageContent: z.string().nullish(),
						statistics: z
							.looseObject({
								donationCount: z.number().nullish(),
								donationAmount: z.number().nullish(),
								pledgeCount: z.number().nullish(),
								pledgeAmount: z.number().nullish(),
								eventRegistrationCount: z.number().nullish(),
								eventRegistrationAmount: z.number().nullish(),
								grandTotal: z.number().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				craInfo: z
					.looseObject({
						advantageAmount: z.number().nullish(),
						advantageDescription: z.string().nullish(),
					})
					.nullish(),
				taxDeductibleInfo: z
					.looseObject({
						nonDeductibleAmount: z.number().nullish(),
						nonDeductibleDescription: z.string().nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'campaigns.getPeer2PeerFundraiser': z.strictObject({
		currentPage: z.number().optional(),
		pageSize: z.number().optional(),
		id: segment,
	}),
	'campaigns.addFundraiserToCampaign': z.strictObject({
		id: segment,
		body: z.strictObject({
			accountId: identifier.nullish(),
			pageTitle: z.string().nullish(),
			goal: z.number().nullish(),
		}),
	}),
	'craReceipt.list': z.strictObject({
		accountId: identifier.optional(),
		orderId: identifier.optional(),
		ngOrderId: identifier.optional(),
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
	}),
	'customFields.listCustomFields': z.strictObject({
		category: z.string(),
		isEventSpecificField: z.boolean().optional(),
		attendeeQuestion: z.boolean().optional(),
	}),
	'customFields.create': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			displayName: z.string().nullish(),
			groupId: identifier.nullish(),
			displayType: z.string().nullish(),
			dataType: z.string().nullish(),
			constituentReadOnly: z.boolean().nullish(),
			component: z.string().nullish(),
			optionValues: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						visibleOnPublicForms: z.boolean().nullish(),
						visibleOnConstituentForms: z.boolean().nullish(),
					}),
				)
				.nullish(),
			accountSettings: z
				.looseObject({ accountType: z.string().nullish() })
				.nullish(),
			eventSettings: z
				.looseObject({
					isEventSpecificField: z.boolean().nullish(),
					eventId: identifier.nullish(),
					attendeeQuestion: z.boolean().nullish(),
					constituentRequired: z.boolean().nullish(),
					publicRequired: z.boolean().nullish(),
					constituentVisible: z.boolean().nullish(),
					publicVisible: z.boolean().nullish(),
				})
				.nullish(),
			membershipSettings: z
				.looseObject({
					membershipLevels: z
						.array(z.looseObject({ id: identifier.nullish() }))
						.nullish(),
				})
				.nullish(),
			productSettings: z
				.looseObject({
					showOnProductDetail: z.boolean().nullish(),
					showOnStorefront: z.boolean().nullish(),
					productTypes: z
						.array(z.looseObject({ id: identifier.nullish() }))
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'customFields.moveToGroup': z.strictObject({
		body: z.strictObject({
			groupId: identifier.nullish(),
			customFields: z.array(z.string()).nullish(),
		}),
	}),
	'customFields.list': z.strictObject({ component: z.string() }),
	'customFields.createGroups': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			displayName: z.string(),
			description: z.string().nullish(),
			component: z.string(),
		}),
	}),
	'customFields.get': z.strictObject({ id: segment }),
	'customFields.updateCustomFields': z.strictObject({
		id: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			displayName: z.string().nullish(),
			groupId: identifier.nullish(),
			displayType: z.string().nullish(),
			dataType: z.string().nullish(),
			constituentReadOnly: z.boolean().nullish(),
			component: z.string().nullish(),
			optionValues: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						visibleOnPublicForms: z.boolean().nullish(),
						visibleOnConstituentForms: z.boolean().nullish(),
					}),
				)
				.nullish(),
			accountSettings: z
				.looseObject({ accountType: z.string().nullish() })
				.nullish(),
			eventSettings: z
				.looseObject({
					isEventSpecificField: z.boolean().nullish(),
					eventId: identifier.nullish(),
					attendeeQuestion: z.boolean().nullish(),
					constituentRequired: z.boolean().nullish(),
					publicRequired: z.boolean().nullish(),
					constituentVisible: z.boolean().nullish(),
					publicVisible: z.boolean().nullish(),
				})
				.nullish(),
			membershipSettings: z
				.looseObject({
					membershipLevels: z
						.array(z.looseObject({ id: identifier.nullish() }))
						.nullish(),
				})
				.nullish(),
			productSettings: z
				.looseObject({
					showOnProductDetail: z.boolean().nullish(),
					showOnStorefront: z.boolean().nullish(),
					productTypes: z
						.array(z.looseObject({ id: identifier.nullish() }))
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'customFields.removeCustomFields': z.strictObject({ id: segment }),
	'donations.create': z.strictObject({
		body: z.strictObject({
			batchNumber: z.string().nullish(),
			publicRecognitionName: z.string().nullish(),
			id: identifier.nullish(),
			accountId: identifier.nullish(),
			date: z.string().nullish(),
			sendAcknowledgeEmail: z.boolean().nullish(),
			amount: z.number().nullish(),
			anonymousType: z.string().nullish(),
			sendAcknowledgeLetter: z.boolean().nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			purpose: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			source: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			campaign: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			donorCoveredFee: z.number().nullish(),
			solicitationMethod: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			acknowledgee: z
				.looseObject({
					accountId: identifier.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					address: z
						.looseObject({
							addressId: identifier.nullish(),
							isPrimaryAddress: z.boolean().nullish(),
							type: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							validAddress: z.boolean().nullish(),
							addressLine1: z.string().nullish(),
							startDate: z.string().nullish(),
							addressLine2: z.string().nullish(),
							endDate: z.string().nullish(),
							addressLine3: z.string().nullish(),
							addressLine4: z.string().nullish(),
							city: z.string().nullish(),
							stateProvince: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							country: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							territory: z.string().nullish(),
							county: z.string().nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							phone1: z.string().nullish(),
							phone1Type: z.string().nullish(),
							phone2: z.string().nullish(),
							phone2Type: z.string().nullish(),
							phone3: z.string().nullish(),
							phone3Type: z.string().nullish(),
							fax: z.string().nullish(),
							faxType: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			fund: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			payLater: z.boolean().nullish(),
			payments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						amount: z.number().nullish(),
						paymentStatus: z.string().nullish(),
						note: z.string().nullish(),
						tenderType: z.number().nullish(),
						receivedDate: z.string().nullish(),
						creditCardOnline: z
							.looseObject({
								token: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						creditCardOffline: z
							.looseObject({
								cardNumberLastFour: z.string().nullish(),
								expirationMonth: z.number().nullish(),
								expirationYear: z.number().nullish(),
								cardTypeCode: z.string().nullish(),
								cardHolderName: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						ach: z
							.looseObject({
								token: z.string().nullish(),
								plaidAccountId: identifier.nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
								accountHolderEmail: z.string().nullish(),
							})
							.nullish(),
						check: z
							.looseObject({
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
							})
							.nullish(),
						wire: z
							.looseObject({
								wireNumber: z.string().nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
							})
							.nullish(),
						inKind: z
							.looseObject({
								fairMarketValue: z.number().nullish(),
								nccDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
			tribute: z
				.looseObject({ name: z.string().nullish(), type: z.string().nullish() })
				.nullish(),
			donationCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			solicitor: z.looseObject({ accountId: identifier.nullish() }).nullish(),
			fundraiserAccountId: identifier.nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
			origin: z
				.looseObject({
					originDetail: z.string().nullish(),
					originCategory: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'donations.search': z.strictObject({
		body: z.strictObject({
			searchFields: z
				.array(
					z.looseObject({
						field: identifier.nullish(),
						operator: z.string().nullish(),
						value: z.string().nullish(),
						valueList: z.array(z.union([z.string(), z.number()])).nullish(),
					}),
				)
				.nullish(),
			outputFields: z.array(z.union([z.string(), z.number()])).nullish(),
			pagination: z
				.looseObject({
					currentPage: z.number().nullish(),
					pageSize: z.number().nullish(),
					sortColumn: z.string().nullish(),
					sortDirection: z.string().nullish(),
					totalPages: z.number().nullish(),
					totalResults: z.number().nullish(),
				})
				.nullish(),
		}),
	}),
	'donations.outputFields': z.strictObject({
		searchKey: z.string().optional(),
	}),
	'donations.searchFields': z.strictObject({
		searchKey: z.string().optional(),
	}),
	'donations.addPayment': z.strictObject({
		donationId: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			amount: z.number().nullish(),
			paymentStatus: z.string().nullish(),
			note: z.string().nullish(),
			tenderType: z.number().nullish(),
			receivedDate: z.string().nullish(),
			creditCardOnline: z
				.looseObject({
					token: z.string().nullish(),
					cardHolderEmail: z.string().nullish(),
					billingAddress: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							stateProvinceCode: z.string().nullish(),
							territory: z.string().nullish(),
							countryId: identifier.nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							catalog: z
								.looseObject({
									displaySequence: z.number().nullish(),
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							idNamePairs: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			creditCardOffline: z
				.looseObject({
					cardNumberLastFour: z.string().nullish(),
					expirationMonth: z.number().nullish(),
					expirationYear: z.number().nullish(),
					cardTypeCode: z.string().nullish(),
					cardHolderName: z.string().nullish(),
					cardHolderEmail: z.string().nullish(),
					billingAddress: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							stateProvinceCode: z.string().nullish(),
							territory: z.string().nullish(),
							countryId: identifier.nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							catalog: z
								.looseObject({
									displaySequence: z.number().nullish(),
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							idNamePairs: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			ach: z
				.looseObject({
					token: z.string().nullish(),
					plaidAccountId: identifier.nullish(),
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
					checkNumber: z.string().nullish(),
					accountType: z.string().nullish(),
					accountHolderEmail: z.string().nullish(),
				})
				.nullish(),
			check: z
				.looseObject({
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
					checkNumber: z.string().nullish(),
					accountType: z.string().nullish(),
				})
				.nullish(),
			wire: z
				.looseObject({
					wireNumber: z.string().nullish(),
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
				})
				.nullish(),
			inKind: z
				.looseObject({
					fairMarketValue: z.number().nullish(),
					nccDescription: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'donations.get': z.strictObject({ id: segment }),
	'donations.delete': z.strictObject({ id: segment }),
	'donations.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				batchNumber: z.string().nullish(),
				publicRecognitionName: z.string().nullish(),
				id: identifier.nullish(),
				accountId: identifier.nullish(),
				date: z.string().nullish(),
				sendAcknowledgeEmail: z.boolean().nullish(),
				amount: z.number().nullish(),
				anonymousType: z.string().nullish(),
				sendAcknowledgeLetter: z.boolean().nullish(),
				donorCoveredFeeFlag: z.boolean().nullish(),
				purpose: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				source: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				campaign: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				donorCoveredFee: z.number().nullish(),
				solicitationMethod: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				acknowledgee: z
					.looseObject({
						accountId: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						address: z
							.looseObject({
								addressId: identifier.nullish(),
								isPrimaryAddress: z.boolean().nullish(),
								type: z
									.looseObject({
										id: identifier.nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
								validAddress: z.boolean().nullish(),
								addressLine1: z.string().nullish(),
								startDate: z.string().nullish(),
								addressLine2: z.string().nullish(),
								endDate: z.string().nullish(),
								addressLine3: z.string().nullish(),
								addressLine4: z.string().nullish(),
								city: z.string().nullish(),
								stateProvince: z
									.looseObject({
										code: z.string().nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
								country: z
									.looseObject({
										id: identifier.nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
								territory: z.string().nullish(),
								county: z.string().nullish(),
								zipCode: z.string().nullish(),
								zipCodeSuffix: z.string().nullish(),
								phone1: z.string().nullish(),
								phone1Type: z.string().nullish(),
								phone2: z.string().nullish(),
								phone2Type: z.string().nullish(),
								phone3: z.string().nullish(),
								phone3Type: z.string().nullish(),
								fax: z.string().nullish(),
								faxType: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				fund: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				payLater: z.boolean().nullish(),
				payments: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							amount: z.number().nullish(),
							paymentStatus: z.string().nullish(),
							note: z.string().nullish(),
							tenderType: z.number().nullish(),
							receivedDate: z.string().nullish(),
							creditCardOnline: z
								.looseObject({
									token: z.string().nullish(),
									cardHolderEmail: z.string().nullish(),
									billingAddress: z
										.looseObject({
											addressLine1: z.json().nullish(),
											addressLine2: z.json().nullish(),
											city: z.json().nullish(),
											stateProvinceCode: z.json().nullish(),
											territory: z.json().nullish(),
											countryId: z.json().nullish(),
											zipCode: z.json().nullish(),
											zipCodeSuffix: z.json().nullish(),
											catalog: z.json().nullish(),
											idNamePairs: z.json().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							creditCardOffline: z
								.looseObject({
									cardNumberLastFour: z.string().nullish(),
									expirationMonth: z.number().nullish(),
									expirationYear: z.number().nullish(),
									cardTypeCode: z.string().nullish(),
									cardHolderName: z.string().nullish(),
									cardHolderEmail: z.string().nullish(),
									billingAddress: z
										.looseObject({
											addressLine1: z.json().nullish(),
											addressLine2: z.json().nullish(),
											city: z.json().nullish(),
											stateProvinceCode: z.json().nullish(),
											territory: z.json().nullish(),
											countryId: z.json().nullish(),
											zipCode: z.json().nullish(),
											zipCodeSuffix: z.json().nullish(),
											catalog: z.json().nullish(),
											idNamePairs: z.json().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							ach: z
								.looseObject({
									token: z.string().nullish(),
									plaidAccountId: identifier.nullish(),
									institution: z.string().nullish(),
									routingNumber: z.string().nullish(),
									accountNumber: z.string().nullish(),
									accountOwner: z.string().nullish(),
									checkNumber: z.string().nullish(),
									accountType: z.string().nullish(),
									accountHolderEmail: z.string().nullish(),
								})
								.nullish(),
							check: z
								.looseObject({
									institution: z.string().nullish(),
									routingNumber: z.string().nullish(),
									accountNumber: z.string().nullish(),
									accountOwner: z.string().nullish(),
									checkNumber: z.string().nullish(),
									accountType: z.string().nullish(),
								})
								.nullish(),
							wire: z
								.looseObject({
									wireNumber: z.string().nullish(),
									institution: z.string().nullish(),
									routingNumber: z.string().nullish(),
									accountNumber: z.string().nullish(),
									accountOwner: z.string().nullish(),
								})
								.nullish(),
							inKind: z
								.looseObject({
									fairMarketValue: z.number().nullish(),
									nccDescription: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				timestamps: z
					.looseObject({
						createdBy: z.string().nullish(),
						createdDateTime: z.string().nullish(),
						lastModifiedBy: z.string().nullish(),
						lastModifiedDateTime: z.string().nullish(),
					})
					.nullish(),
				tribute: z
					.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				donationCustomFields: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							value: z.string().nullish(),
							name: z.string().nullish(),
							optionValues: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				solicitor: z.looseObject({ accountId: identifier.nullish() }).nullish(),
				fundraiserAccountId: identifier.nullish(),
				craInfo: z
					.looseObject({
						advantageAmount: z.number().nullish(),
						advantageDescription: z.string().nullish(),
					})
					.nullish(),
				taxDeductibleInfo: z
					.looseObject({
						nonDeductibleAmount: z.number().nullish(),
						nonDeductibleDescription: z.string().nullish(),
					})
					.nullish(),
				origin: z
					.looseObject({
						originDetail: z.string().nullish(),
						originCategory: z.string().nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'eventRegistrations.createEventRegistration': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			eventId: identifier,
			registrationDateTime: z.string().nullish(),
			couponCode: z.string().nullish(),
			sendSystemEmail: z.boolean().nullish(),
			registrationAmount: z.number().nullish(),
			ignoreCapacity: z.boolean().nullish(),
			registrantAccountId: identifier,
			fundraiserAccountId: identifier.nullish(),
			registrantCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			tickets: z
				.array(
					z.looseObject({
						ticketId: identifier.nullish(),
						ticketSequence: z.number().nullish(),
						attendees: z
							.array(
								z.looseObject({
									attendeeId: z.json().nullish(),
									accountId: z.json().nullish(),
									prefix: z.json().nullish(),
									firstName: z.json().nullish(),
									lastName: z.json().nullish(),
									markedAttended: z.json().nullish(),
									attendeeCustomFields: z.json().nullish(),
									registrantAccountId: z.json().nullish(),
									registrationStatus: z.json().nullish(),
									registrationDate: z.json().nullish(),
									email: z.json().nullish(),
									companyName: z.json().nullish(),
									addressLine1: z.json().nullish(),
									city: z.json().nullish(),
									stateProvince: z.json().nullish(),
									zipCode: z.json().nullish(),
									phone1: z.json().nullish(),
									phone1Type: z.json().nullish(),
									dob: z.json().nullish(),
									eventName: z.json().nullish(),
									registrationId: z.json().nullish(),
									ticketName: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			source: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			origin: z
				.looseObject({
					originDetail: z.string().nullish(),
					originCategory: z.string().nullish(),
				})
				.nullish(),
			totalCharge: z.number().nullish(),
			totalDiscount: z.number().nullish(),
			payments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						amount: z.number().nullish(),
						paymentStatus: z.string().nullish(),
						note: z.string().nullish(),
						tenderType: z.number().nullish(),
						receivedDate: z.string().nullish(),
						creditCardOnline: z
							.looseObject({
								token: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						creditCardOffline: z
							.looseObject({
								cardNumberLastFour: z.string().nullish(),
								expirationMonth: z.number().nullish(),
								expirationYear: z.number().nullish(),
								cardTypeCode: z.string().nullish(),
								cardHolderName: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						ach: z
							.looseObject({
								token: z.string().nullish(),
								plaidAccountId: identifier.nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
								accountHolderEmail: z.string().nullish(),
							})
							.nullish(),
						check: z
							.looseObject({
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
							})
							.nullish(),
						wire: z
							.looseObject({
								wireNumber: z.string().nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
							})
							.nullish(),
						inKind: z
							.looseObject({
								fairMarketValue: z.number().nullish(),
								nccDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			donorCoveredFee: z.number().nullish(),
			payLater: z.boolean().nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
			discounts: z
				.array(
					z.looseObject({
						orderItemId: identifier.nullish(),
						orderItemName: z.string().nullish(),
						orderItemType: z.string().nullish(),
						discountId: identifier.nullish(),
						discountName: z.string().nullish(),
						discount: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'eventRegistrations.calculateEventRegistration': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			eventId: identifier,
			registrationDateTime: z.string().nullish(),
			couponCode: z.string().nullish(),
			sendSystemEmail: z.boolean().nullish(),
			registrationAmount: z.number().nullish(),
			ignoreCapacity: z.boolean().nullish(),
			registrantAccountId: identifier,
			fundraiserAccountId: identifier.nullish(),
			registrantCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			tickets: z
				.array(
					z.looseObject({
						ticketId: identifier.nullish(),
						ticketSequence: z.number().nullish(),
						attendees: z
							.array(
								z.looseObject({
									attendeeId: z.json().nullish(),
									accountId: z.json().nullish(),
									prefix: z.json().nullish(),
									firstName: z.json().nullish(),
									lastName: z.json().nullish(),
									markedAttended: z.json().nullish(),
									attendeeCustomFields: z.json().nullish(),
									registrantAccountId: z.json().nullish(),
									registrationStatus: z.json().nullish(),
									registrationDate: z.json().nullish(),
									email: z.json().nullish(),
									companyName: z.json().nullish(),
									addressLine1: z.json().nullish(),
									city: z.json().nullish(),
									stateProvince: z.json().nullish(),
									zipCode: z.json().nullish(),
									phone1: z.json().nullish(),
									phone1Type: z.json().nullish(),
									dob: z.json().nullish(),
									eventName: z.json().nullish(),
									registrationId: z.json().nullish(),
									ticketName: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			source: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			origin: z
				.looseObject({
					originDetail: z.string().nullish(),
					originCategory: z.string().nullish(),
				})
				.nullish(),
			totalCharge: z.number().nullish(),
			totalDiscount: z.number().nullish(),
			payments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						amount: z.number().nullish(),
						paymentStatus: z.string().nullish(),
						note: z.string().nullish(),
						tenderType: z.number().nullish(),
						receivedDate: z.string().nullish(),
						creditCardOnline: z
							.looseObject({
								token: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						creditCardOffline: z
							.looseObject({
								cardNumberLastFour: z.string().nullish(),
								expirationMonth: z.number().nullish(),
								expirationYear: z.number().nullish(),
								cardTypeCode: z.string().nullish(),
								cardHolderName: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						ach: z
							.looseObject({
								token: z.string().nullish(),
								plaidAccountId: identifier.nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
								accountHolderEmail: z.string().nullish(),
							})
							.nullish(),
						check: z
							.looseObject({
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
							})
							.nullish(),
						wire: z
							.looseObject({
								wireNumber: z.string().nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
							})
							.nullish(),
						inKind: z
							.looseObject({
								fairMarketValue: z.number().nullish(),
								nccDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			donorCoveredFee: z.number().nullish(),
			payLater: z.boolean().nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
			discounts: z
				.array(
					z.looseObject({
						orderItemId: identifier.nullish(),
						orderItemName: z.string().nullish(),
						orderItemType: z.string().nullish(),
						discountId: identifier.nullish(),
						discountName: z.string().nullish(),
						discount: z.number().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'eventRegistrations.get': z.strictObject({ registrationId: segment }),
	'eventRegistrations.delete': z.strictObject({ registrationId: segment }),
	'eventRegistrations.update': z.strictObject({
		registrationId: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				eventId: identifier,
				registrationDateTime: z.string().nullish(),
				couponCode: z.string().nullish(),
				sendSystemEmail: z.boolean().nullish(),
				registrationAmount: z.number().nullish(),
				ignoreCapacity: z.boolean().nullish(),
				registrantAccountId: identifier,
				fundraiserAccountId: identifier.nullish(),
				registrantCustomFields: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							value: z.string().nullish(),
							name: z.string().nullish(),
							optionValues: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				tickets: z
					.array(
						z.looseObject({
							ticketId: identifier.nullish(),
							ticketSequence: z.number().nullish(),
							attendees: z
								.array(
									z.looseObject({
										attendeeId: z.json().nullish(),
										accountId: z.json().nullish(),
										prefix: z.json().nullish(),
										firstName: z.json().nullish(),
										lastName: z.json().nullish(),
										markedAttended: z.json().nullish(),
										attendeeCustomFields: z.json().nullish(),
										registrantAccountId: z.json().nullish(),
										registrationStatus: z.json().nullish(),
										registrationDate: z.json().nullish(),
										email: z.json().nullish(),
										companyName: z.json().nullish(),
										addressLine1: z.json().nullish(),
										city: z.json().nullish(),
										stateProvince: z.json().nullish(),
										zipCode: z.json().nullish(),
										phone1: z.json().nullish(),
										phone1Type: z.json().nullish(),
										dob: z.json().nullish(),
										eventName: z.json().nullish(),
										registrationId: z.json().nullish(),
										ticketName: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				source: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				origin: z
					.looseObject({
						originDetail: z.string().nullish(),
						originCategory: z.string().nullish(),
					})
					.nullish(),
				totalCharge: z.number().nullish(),
				totalDiscount: z.number().nullish(),
				payments: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							amount: z.number().nullish(),
							paymentStatus: z.string().nullish(),
							note: z.string().nullish(),
							tenderType: z.number().nullish(),
							receivedDate: z.string().nullish(),
							creditCardOnline: z
								.looseObject({
									token: z.string().nullish(),
									cardHolderEmail: z.string().nullish(),
									billingAddress: z
										.looseObject({
											addressLine1: z.json().nullish(),
											addressLine2: z.json().nullish(),
											city: z.json().nullish(),
											stateProvinceCode: z.json().nullish(),
											territory: z.json().nullish(),
											countryId: z.json().nullish(),
											zipCode: z.json().nullish(),
											zipCodeSuffix: z.json().nullish(),
											catalog: z.json().nullish(),
											idNamePairs: z.json().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							creditCardOffline: z
								.looseObject({
									cardNumberLastFour: z.string().nullish(),
									expirationMonth: z.number().nullish(),
									expirationYear: z.number().nullish(),
									cardTypeCode: z.string().nullish(),
									cardHolderName: z.string().nullish(),
									cardHolderEmail: z.string().nullish(),
									billingAddress: z
										.looseObject({
											addressLine1: z.json().nullish(),
											addressLine2: z.json().nullish(),
											city: z.json().nullish(),
											stateProvinceCode: z.json().nullish(),
											territory: z.json().nullish(),
											countryId: z.json().nullish(),
											zipCode: z.json().nullish(),
											zipCodeSuffix: z.json().nullish(),
											catalog: z.json().nullish(),
											idNamePairs: z.json().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							ach: z
								.looseObject({
									token: z.string().nullish(),
									plaidAccountId: identifier.nullish(),
									institution: z.string().nullish(),
									routingNumber: z.string().nullish(),
									accountNumber: z.string().nullish(),
									accountOwner: z.string().nullish(),
									checkNumber: z.string().nullish(),
									accountType: z.string().nullish(),
									accountHolderEmail: z.string().nullish(),
								})
								.nullish(),
							check: z
								.looseObject({
									institution: z.string().nullish(),
									routingNumber: z.string().nullish(),
									accountNumber: z.string().nullish(),
									accountOwner: z.string().nullish(),
									checkNumber: z.string().nullish(),
									accountType: z.string().nullish(),
								})
								.nullish(),
							wire: z
								.looseObject({
									wireNumber: z.string().nullish(),
									institution: z.string().nullish(),
									routingNumber: z.string().nullish(),
									accountNumber: z.string().nullish(),
									accountOwner: z.string().nullish(),
								})
								.nullish(),
							inKind: z
								.looseObject({
									fairMarketValue: z.number().nullish(),
									nccDescription: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				donorCoveredFeeFlag: z.boolean().nullish(),
				donorCoveredFee: z.number().nullish(),
				payLater: z.boolean().nullish(),
				craInfo: z
					.looseObject({
						advantageAmount: z.number().nullish(),
						advantageDescription: z.string().nullish(),
					})
					.nullish(),
				taxDeductibleInfo: z
					.looseObject({
						nonDeductibleAmount: z.number().nullish(),
						nonDeductibleDescription: z.string().nullish(),
					})
					.nullish(),
				discounts: z
					.array(
						z.looseObject({
							orderItemId: identifier.nullish(),
							orderItemName: z.string().nullish(),
							orderItemType: z.string().nullish(),
							discountId: identifier.nullish(),
							discountName: z.string().nullish(),
							discount: z.number().nullish(),
						}),
					)
					.nullish(),
			})
			.partial(),
	}),
	'eventRegistrations.addPayment': z.strictObject({
		registrationId: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			amount: z.number().nullish(),
			paymentStatus: z.string().nullish(),
			note: z.string().nullish(),
			tenderType: z.number().nullish(),
			receivedDate: z.string().nullish(),
			creditCardOnline: z
				.looseObject({
					token: z.string().nullish(),
					cardHolderEmail: z.string().nullish(),
					billingAddress: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							stateProvinceCode: z.string().nullish(),
							territory: z.string().nullish(),
							countryId: identifier.nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							catalog: z
								.looseObject({
									displaySequence: z.number().nullish(),
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							idNamePairs: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			creditCardOffline: z
				.looseObject({
					cardNumberLastFour: z.string().nullish(),
					expirationMonth: z.number().nullish(),
					expirationYear: z.number().nullish(),
					cardTypeCode: z.string().nullish(),
					cardHolderName: z.string().nullish(),
					cardHolderEmail: z.string().nullish(),
					billingAddress: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							stateProvinceCode: z.string().nullish(),
							territory: z.string().nullish(),
							countryId: identifier.nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							catalog: z
								.looseObject({
									displaySequence: z.number().nullish(),
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							idNamePairs: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			ach: z
				.looseObject({
					token: z.string().nullish(),
					plaidAccountId: identifier.nullish(),
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
					checkNumber: z.string().nullish(),
					accountType: z.string().nullish(),
					accountHolderEmail: z.string().nullish(),
				})
				.nullish(),
			check: z
				.looseObject({
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
					checkNumber: z.string().nullish(),
					accountType: z.string().nullish(),
				})
				.nullish(),
			wire: z
				.looseObject({
					wireNumber: z.string().nullish(),
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
				})
				.nullish(),
			inKind: z
				.looseObject({
					fairMarketValue: z.number().nullish(),
					nccDescription: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'grants.create': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			accountId: identifier.nullish(),
			status: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			systemUserId: identifier.nullish(),
			grantName: z.string().nullish(),
			dueDate: z.string().nullish(),
			closeDate: z.string().nullish(),
			askAmount: z.number().nullish(),
			fundedDate: z.string().nullish(),
			fundedAmount: z.number().nullish(),
			note: z.string().nullish(),
			campaign: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			fund: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			purpose: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			grantCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			linkedTransactionId: identifier.nullish(),
			committedDate: z.string().nullish(),
			committedAmount: z.number().nullish(),
		}),
	}),
	'grants.search': z.strictObject({
		body: z.strictObject({
			searchFields: z
				.array(
					z.looseObject({
						field: identifier.nullish(),
						operator: z.string().nullish(),
						value: z.string().nullish(),
						valueList: z.array(z.union([z.string(), z.number()])).nullish(),
					}),
				)
				.nullish(),
			outputFields: z.array(z.union([z.string(), z.number()])).nullish(),
			pagination: z
				.looseObject({
					currentPage: z.number().nullish(),
					pageSize: z.number().nullish(),
					sortColumn: z.string().nullish(),
					sortDirection: z.string().nullish(),
					totalPages: z.number().nullish(),
					totalResults: z.number().nullish(),
				})
				.nullish(),
		}),
	}),
	'events.list': z.strictObject({
		archived: z.boolean().optional(),
		currentPage: z.number().optional(),
		endDateAfter: z.string().optional(),
		endDateBefore: z.string().optional(),
		eventCategory: z.string().optional(),
		eventId: identifier.optional(),
		eventName: z.string().optional(),
		pageSize: z.number().optional(),
		publishedEvent: z.boolean().optional(),
		startDateAfter: z.string().optional(),
		startDateBefore: z.string().optional(),
	}),
	'events.create': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			summary: z.string().nullish(),
			code: z.string().nullish(),
			maximumAttendees: z.number().nullish(),
			category: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			topic: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			campaign: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			publishEvent: z.boolean().nullish(),
			enableEventRegistrationForm: z.boolean().nullish(),
			archived: z.boolean().nullish(),
			enableWaitListing: z.boolean().nullish(),
			createAccountsforAttendees: z.boolean().nullish(),
			eventDescription: z.string().nullish(),
			eventDates: z
				.looseObject({
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
					startTime: z.string().nullish(),
					endTime: z.string().nullish(),
					registrationOpenDate: z.string().nullish(),
					registrationCloseDate: z.string().nullish(),
					timeZone: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			financialSettings: z
				.looseObject({
					feeType: z.string().nullish(),
					admissionFee: z
						.looseObject({
							fee: z.number().nullish(),
							taxDeductiblePercent: z.number().nullish(),
							craInfo: z
								.looseObject({
									advantageAmount: z.number().nullish(),
									advantageDescription: z.string().nullish(),
								})
								.nullish(),
							taxDeductibleInfo: z
								.looseObject({
									nonDeductibleAmount: z.number().nullish(),
									nonDeductibleDescription: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					ticketsPerRegistration: z
						.looseObject({
							number: z.number().nullish(),
							operator: z.string().nullish(),
						})
						.nullish(),
					fund: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					taxDeductiblePortion: z
						.looseObject({
							fund: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							purpose: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					donations: z
						.looseObject({
							type: z.string().nullish(),
							label: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			location: z
				.looseObject({
					name: z.string().nullish(),
					roomNumber: z.string().nullish(),
					buildingNumber: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					stateProvince: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					country: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					zipCode: z.string().nullish(),
					zipCodeSuffix: z.string().nullish(),
				})
				.nullish(),
			thumbnailUrl: z.string().nullish(),
		}),
	}),
	'events.listCategories': z.strictObject({}),
	'events.createCategory': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string(),
			status: z.string().nullish(),
		}),
	}),
	'events.deleteCategory': z.strictObject({ categoryId: segment }),
	'events.updateCategory': z.strictObject({
		categoryId: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				name: z.string(),
				status: z.string().nullish(),
			})
			.partial(),
	}),
	'events.search': z.strictObject({
		body: z.strictObject({
			searchFields: z
				.array(
					z.looseObject({
						field: identifier.nullish(),
						operator: z.string().nullish(),
						value: z.string().nullish(),
						valueList: z.array(z.union([z.string(), z.number()])).nullish(),
					}),
				)
				.nullish(),
			outputFields: z.array(z.union([z.string(), z.number()])).nullish(),
			pagination: z
				.looseObject({
					currentPage: z.number().nullish(),
					pageSize: z.number().nullish(),
					sortColumn: z.string().nullish(),
					sortDirection: z.string().nullish(),
					totalPages: z.number().nullish(),
					totalResults: z.number().nullish(),
				})
				.nullish(),
		}),
	}),
	'events.outputFields': z.strictObject({ searchKey: z.string().optional() }),
	'events.searchFields': z.strictObject({ searchKey: z.string().optional() }),
	'events.listTaxZones': z.strictObject({ id: z.array(identifier).optional() }),
	'events.getTaxZone': z.strictObject({ id: segment }),
	'grants.get': z.strictObject({ id: segment }),
	'grants.delete': z.strictObject({ id: segment }),
	'grants.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				accountId: identifier.nullish(),
				status: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				systemUserId: identifier.nullish(),
				grantName: z.string().nullish(),
				dueDate: z.string().nullish(),
				closeDate: z.string().nullish(),
				askAmount: z.number().nullish(),
				fundedDate: z.string().nullish(),
				fundedAmount: z.number().nullish(),
				note: z.string().nullish(),
				campaign: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				fund: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				purpose: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				grantCustomFields: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							value: z.string().nullish(),
							name: z.string().nullish(),
							optionValues: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				linkedTransactionId: identifier.nullish(),
				committedDate: z.string().nullish(),
				committedAmount: z.number().nullish(),
			})
			.partial(),
	}),
	'events.get': z.strictObject({ id: segment }),
	'events.delete': z.strictObject({ id: segment }),
	'events.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				summary: z.string().nullish(),
				code: z.string().nullish(),
				maximumAttendees: z.number().nullish(),
				category: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				topic: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				campaign: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				publishEvent: z.boolean().nullish(),
				enableEventRegistrationForm: z.boolean().nullish(),
				archived: z.boolean().nullish(),
				enableWaitListing: z.boolean().nullish(),
				createAccountsforAttendees: z.boolean().nullish(),
				eventDescription: z.string().nullish(),
				eventDates: z
					.looseObject({
						startDate: z.string().nullish(),
						endDate: z.string().nullish(),
						startTime: z.string().nullish(),
						endTime: z.string().nullish(),
						registrationOpenDate: z.string().nullish(),
						registrationCloseDate: z.string().nullish(),
						timeZone: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				financialSettings: z
					.looseObject({
						feeType: z.string().nullish(),
						admissionFee: z
							.looseObject({
								fee: z.number().nullish(),
								taxDeductiblePercent: z.number().nullish(),
								craInfo: z
									.looseObject({
										advantageAmount: z.number().nullish(),
										advantageDescription: z.string().nullish(),
									})
									.nullish(),
								taxDeductibleInfo: z
									.looseObject({
										nonDeductibleAmount: z.number().nullish(),
										nonDeductibleDescription: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						ticketsPerRegistration: z
							.looseObject({
								number: z.number().nullish(),
								operator: z.string().nullish(),
							})
							.nullish(),
						fund: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						taxDeductiblePortion: z
							.looseObject({
								fund: z
									.looseObject({
										id: identifier.nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
								purpose: z
									.looseObject({
										id: identifier.nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						donations: z
							.looseObject({
								type: z.string().nullish(),
								label: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				location: z
					.looseObject({
						name: z.string().nullish(),
						roomNumber: z.string().nullish(),
						buildingNumber: z.string().nullish(),
						address: z.string().nullish(),
						city: z.string().nullish(),
						stateProvince: z
							.looseObject({
								code: z.string().nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						country: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						zipCode: z.string().nullish(),
						zipCodeSuffix: z.string().nullish(),
					})
					.nullish(),
				thumbnailUrl: z.string().nullish(),
			})
			.partial(),
	}),
	'events.getEventAttendees': z.strictObject({
		currentPage: z.number().optional(),
		id: segment,
	}),
	'grants.searchFields': z.strictObject({ searchKey: z.string() }),
	'grants.outputFields': z.strictObject({ searchKey: z.string() }),
	'events.getEventRegistrations': z.strictObject({
		page: z.number().optional(),
		pageSize: z.number().optional(),
		registrantAccountId: identifier.optional(),
		sortDirection: z.string().optional(),
		sortField: z.string().optional(),
		id: segment,
	}),
	'events.getEventTickets': z.strictObject({ id: segment }),
	'events.createEventTicket': z.strictObject({
		id: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			fee: z.number().nullish(),
			maxNumberAvailable: z.number().nullish(),
			numberRemaining: z.number().nullish(),
			attendeesPerTicketType: z.string().nullish(),
			attendeesPerTicketNumber: z.number().nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'events.getEventTicket': z.strictObject({ id: segment, ticketId: segment }),
	'events.deleteTicket': z.strictObject({ id: segment, ticketId: segment }),
	'events.updateTickets': z.strictObject({
		id: segment,
		ticketId: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				fee: z.number().nullish(),
				maxNumberAvailable: z.number().nullish(),
				numberRemaining: z.number().nullish(),
				attendeesPerTicketType: z.string().nullish(),
				attendeesPerTicketNumber: z.number().nullish(),
				craInfo: z
					.looseObject({
						advantageAmount: z.number().nullish(),
						advantageDescription: z.string().nullish(),
					})
					.nullish(),
				taxDeductibleInfo: z
					.looseObject({
						nonDeductibleAmount: z.number().nullish(),
						nonDeductibleDescription: z.string().nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'memberships.create': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			parentId: identifier.nullish(),
			accountId: identifier.nullish(),
			membershipLevel: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			membershipTerm: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			autoRenewal: z.boolean().nullish(),
			source: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			termUnit: z.string().nullish(),
			termDuration: z.number().nullish(),
			enrollType: z.string().nullish(),
			transactionDate: z.string().nullish(),
			termStartDate: z.string().nullish(),
			termEndDate: z.string().nullish(),
			fee: z.number().nullish(),
			sendAcknowledgeEmail: z.boolean().nullish(),
			status: z.string().nullish(),
			complimentary: z.number().nullish(),
			membershipCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
			origin: z
				.looseObject({
					originDetail: z.string().nullish(),
					originCategory: z.string().nullish(),
				})
				.nullish(),
			sendAutoRenewalEnabledEmail: z.boolean().nullish(),
			subMembers: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						parentId: identifier.nullish(),
						accountId: identifier.nullish(),
						membershipLevel: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						membershipTerm: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						autoRenewal: z.boolean().nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						termUnit: z.string().nullish(),
						termDuration: z.number().nullish(),
						enrollType: z.string().nullish(),
						transactionDate: z.string().nullish(),
						termStartDate: z.string().nullish(),
						termEndDate: z.string().nullish(),
						fee: z.number().nullish(),
						couponCode: z.string().nullish(),
						sendAcknowledgeEmail: z.boolean().nullish(),
						status: z.string().nullish(),
						complimentary: z.number().nullish(),
						membershipCustomFields: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									value: z.json().nullish(),
									name: z.json().nullish(),
									optionValues: z.json().nullish(),
								}),
							)
							.nullish(),
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
						timestamps: z
							.looseObject({
								createdBy: z.string().nullish(),
								createdDateTime: z.string().nullish(),
								lastModifiedBy: z.string().nullish(),
								lastModifiedDateTime: z.string().nullish(),
							})
							.nullish(),
						origin: z
							.looseObject({
								originDetail: z.string().nullish(),
								originCategory: z.string().nullish(),
							})
							.nullish(),
						sendAutoRenewalEnabledEmail: z.boolean().nullish(),
						isCurrentEmployee: z.boolean().nullish(),
					}),
				)
				.nullish(),
			payLater: z.boolean().nullish(),
			payments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						amount: z.number().nullish(),
						paymentStatus: z.string().nullish(),
						note: z.string().nullish(),
						tenderType: z.number().nullish(),
						receivedDate: z.string().nullish(),
						creditCardOnline: z
							.looseObject({
								token: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						creditCardOffline: z
							.looseObject({
								cardNumberLastFour: z.string().nullish(),
								expirationMonth: z.number().nullish(),
								expirationYear: z.number().nullish(),
								cardTypeCode: z.string().nullish(),
								cardHolderName: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						ach: z
							.looseObject({
								token: z.string().nullish(),
								plaidAccountId: identifier.nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
								accountHolderEmail: z.string().nullish(),
							})
							.nullish(),
						check: z
							.looseObject({
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
							})
							.nullish(),
						wire: z
							.looseObject({
								wireNumber: z.string().nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
							})
							.nullish(),
						inKind: z
							.looseObject({
								fairMarketValue: z.number().nullish(),
								nccDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			donorCoveredFee: z.number().nullish(),
			totalCharge: z.number().nullish(),
			totalDiscount: z.number().nullish(),
			discounts: z
				.array(
					z.looseObject({
						orderItemId: identifier.nullish(),
						orderItemName: z.string().nullish(),
						orderItemType: z.string().nullish(),
						discountId: identifier.nullish(),
						discountName: z.string().nullish(),
						discount: z.number().nullish(),
					}),
				)
				.nullish(),
			isActive: z.boolean().nullish(),
			primaryActiveMembership: z.boolean().nullish(),
		}),
	}),
	'memberships.calculateDates': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			parentId: identifier.nullish(),
			accountId: identifier.nullish(),
			membershipLevel: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			membershipTerm: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			autoRenewal: z.boolean().nullish(),
			source: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			termUnit: z.string().nullish(),
			termDuration: z.number().nullish(),
			enrollType: z.string().nullish(),
			transactionDate: z.string().nullish(),
			termStartDate: z.string().nullish(),
			termEndDate: z.string().nullish(),
			fee: z.number().nullish(),
			couponCode: z.string().nullish(),
			sendAcknowledgeEmail: z.boolean().nullish(),
			status: z.string().nullish(),
			complimentary: z.number().nullish(),
			membershipCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
			origin: z
				.looseObject({
					originDetail: z.string().nullish(),
					originCategory: z.string().nullish(),
				})
				.nullish(),
			sendAutoRenewalEnabledEmail: z.boolean().nullish(),
		}),
	}),
	'memberships.calculateFee': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			parentId: identifier.nullish(),
			accountId: identifier.nullish(),
			membershipLevel: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			membershipTerm: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			autoRenewal: z.boolean().nullish(),
			source: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			termUnit: z.string().nullish(),
			termDuration: z.number().nullish(),
			enrollType: z.string().nullish(),
			transactionDate: z.string().nullish(),
			termStartDate: z.string().nullish(),
			termEndDate: z.string().nullish(),
			fee: z.number().nullish(),
			sendAcknowledgeEmail: z.boolean().nullish(),
			status: z.string().nullish(),
			complimentary: z.number().nullish(),
			membershipCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
			origin: z
				.looseObject({
					originDetail: z.string().nullish(),
					originCategory: z.string().nullish(),
				})
				.nullish(),
			sendAutoRenewalEnabledEmail: z.boolean().nullish(),
			subMembers: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						parentId: identifier.nullish(),
						accountId: identifier.nullish(),
						membershipLevel: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						membershipTerm: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						autoRenewal: z.boolean().nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						termUnit: z.string().nullish(),
						termDuration: z.number().nullish(),
						enrollType: z.string().nullish(),
						transactionDate: z.string().nullish(),
						termStartDate: z.string().nullish(),
						termEndDate: z.string().nullish(),
						fee: z.number().nullish(),
						couponCode: z.string().nullish(),
						sendAcknowledgeEmail: z.boolean().nullish(),
						status: z.string().nullish(),
						complimentary: z.number().nullish(),
						membershipCustomFields: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									value: z.json().nullish(),
									name: z.json().nullish(),
									optionValues: z.json().nullish(),
								}),
							)
							.nullish(),
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
						timestamps: z
							.looseObject({
								createdBy: z.string().nullish(),
								createdDateTime: z.string().nullish(),
								lastModifiedBy: z.string().nullish(),
								lastModifiedDateTime: z.string().nullish(),
							})
							.nullish(),
						origin: z
							.looseObject({
								originDetail: z.string().nullish(),
								originCategory: z.string().nullish(),
							})
							.nullish(),
						sendAutoRenewalEnabledEmail: z.boolean().nullish(),
						isCurrentEmployee: z.boolean().nullish(),
					}),
				)
				.nullish(),
			payLater: z.boolean().nullish(),
			payments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						amount: z.number().nullish(),
						paymentStatus: z.string().nullish(),
						note: z.string().nullish(),
						tenderType: z.number().nullish(),
						receivedDate: z.string().nullish(),
						creditCardOnline: z
							.looseObject({
								token: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						creditCardOffline: z
							.looseObject({
								cardNumberLastFour: z.string().nullish(),
								expirationMonth: z.number().nullish(),
								expirationYear: z.number().nullish(),
								cardTypeCode: z.string().nullish(),
								cardHolderName: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						ach: z
							.looseObject({
								token: z.string().nullish(),
								plaidAccountId: identifier.nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
								accountHolderEmail: z.string().nullish(),
							})
							.nullish(),
						check: z
							.looseObject({
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
							})
							.nullish(),
						wire: z
							.looseObject({
								wireNumber: z.string().nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
							})
							.nullish(),
						inKind: z
							.looseObject({
								fairMarketValue: z.number().nullish(),
								nccDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			donorCoveredFee: z.number().nullish(),
			totalCharge: z.number().nullish(),
			totalDiscount: z.number().nullish(),
			discounts: z
				.array(
					z.looseObject({
						orderItemId: identifier.nullish(),
						orderItemName: z.string().nullish(),
						orderItemType: z.string().nullish(),
						discountId: identifier.nullish(),
						discountName: z.string().nullish(),
						discount: z.number().nullish(),
					}),
				)
				.nullish(),
			isActive: z.boolean().nullish(),
			primaryActiveMembership: z.boolean().nullish(),
		}),
	}),
	'memberships.listMembershipLevels': z.strictObject({
		currentPage: z.number().optional(),
		pageSize: z.number().optional(),
		status: z.string().optional(),
	}),
	'memberships.listMembershipTerms': z.strictObject({
		currentPage: z.number().optional(),
		levelId: identifier.optional(),
		pageSize: z.number().optional(),
	}),
	'memberships.getMembership': z.strictObject({ membershipId: segment }),
	'memberships.deleteMembership': z.strictObject({ membershipId: segment }),
	'memberships.update': z.strictObject({
		membershipId: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				parentId: identifier.nullish(),
				accountId: identifier.nullish(),
				membershipLevel: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				membershipTerm: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				autoRenewal: z.boolean().nullish(),
				source: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				termUnit: z.string().nullish(),
				termDuration: z.number().nullish(),
				enrollType: z.string().nullish(),
				transactionDate: z.string().nullish(),
				termStartDate: z.string().nullish(),
				termEndDate: z.string().nullish(),
				fee: z.number().nullish(),
				couponCode: z.string().nullish(),
				sendAcknowledgeEmail: z.boolean().nullish(),
				status: z.string().nullish(),
				complimentary: z.number().nullish(),
				membershipCustomFields: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							value: z.string().nullish(),
							name: z.string().nullish(),
							optionValues: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				craInfo: z
					.looseObject({
						advantageAmount: z.number().nullish(),
						advantageDescription: z.string().nullish(),
					})
					.nullish(),
				taxDeductibleInfo: z
					.looseObject({
						nonDeductibleAmount: z.number().nullish(),
						nonDeductibleDescription: z.string().nullish(),
					})
					.nullish(),
				timestamps: z
					.looseObject({
						createdBy: z.string().nullish(),
						createdDateTime: z.string().nullish(),
						lastModifiedBy: z.string().nullish(),
						lastModifiedDateTime: z.string().nullish(),
					})
					.nullish(),
				origin: z
					.looseObject({
						originDetail: z.string().nullish(),
						originCategory: z.string().nullish(),
					})
					.nullish(),
				sendAutoRenewalEnabledEmail: z.boolean().nullish(),
			})
			.partial(),
	}),
	'memberships.getAutoRenewal': z.strictObject({ membershipId: segment }),
	'memberships.autoRenewal': z.strictObject({
		membershipId: segment,
		body: z.strictObject({
			membershipId: identifier.nullish(),
			autoRenewal: z.boolean().nullish(),
			creditCardOnline: z
				.looseObject({
					token: z.string().nullish(),
					cardHolderEmail: z.string().nullish(),
					billingAddress: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							stateProvinceCode: z.string().nullish(),
							territory: z.string().nullish(),
							countryId: identifier.nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							catalog: z
								.looseObject({
									displaySequence: z.number().nullish(),
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							idNamePairs: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			ach: z
				.looseObject({
					token: z.string().nullish(),
					plaidAccountId: identifier.nullish(),
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
					checkNumber: z.string().nullish(),
					accountType: z.string().nullish(),
					accountHolderEmail: z.string().nullish(),
				})
				.nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			sendAutoRenewalEnabledEmail: z.boolean().nullish(),
		}),
	}),
	'memberships.addPayment': z.strictObject({
		membershipId: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			amount: z.number().nullish(),
			paymentStatus: z.string().nullish(),
			note: z.string().nullish(),
			tenderType: z.number().nullish(),
			receivedDate: z.string().nullish(),
			creditCardOnline: z
				.looseObject({
					token: z.string().nullish(),
					cardHolderEmail: z.string().nullish(),
					billingAddress: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							stateProvinceCode: z.string().nullish(),
							territory: z.string().nullish(),
							countryId: identifier.nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							catalog: z
								.looseObject({
									displaySequence: z.number().nullish(),
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							idNamePairs: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			creditCardOffline: z
				.looseObject({
					cardNumberLastFour: z.string().nullish(),
					expirationMonth: z.number().nullish(),
					expirationYear: z.number().nullish(),
					cardTypeCode: z.string().nullish(),
					cardHolderName: z.string().nullish(),
					cardHolderEmail: z.string().nullish(),
					billingAddress: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							stateProvinceCode: z.string().nullish(),
							territory: z.string().nullish(),
							countryId: identifier.nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							catalog: z
								.looseObject({
									displaySequence: z.number().nullish(),
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							idNamePairs: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			ach: z
				.looseObject({
					token: z.string().nullish(),
					plaidAccountId: identifier.nullish(),
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
					checkNumber: z.string().nullish(),
					accountType: z.string().nullish(),
					accountHolderEmail: z.string().nullish(),
				})
				.nullish(),
			check: z
				.looseObject({
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
					checkNumber: z.string().nullish(),
					accountType: z.string().nullish(),
				})
				.nullish(),
			wire: z
				.looseObject({
					wireNumber: z.string().nullish(),
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
				})
				.nullish(),
			inKind: z
				.looseObject({
					fairMarketValue: z.number().nullish(),
					nccDescription: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'memberships.renew': z.strictObject({
		membershipId: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			parentId: identifier.nullish(),
			accountId: identifier.nullish(),
			membershipLevel: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			membershipTerm: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			autoRenewal: z.boolean().nullish(),
			source: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			termUnit: z.string().nullish(),
			termDuration: z.number().nullish(),
			enrollType: z.string().nullish(),
			transactionDate: z.string().nullish(),
			termStartDate: z.string().nullish(),
			termEndDate: z.string().nullish(),
			fee: z.number().nullish(),
			sendAcknowledgeEmail: z.boolean().nullish(),
			status: z.string().nullish(),
			complimentary: z.number().nullish(),
			membershipCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
			origin: z
				.looseObject({
					originDetail: z.string().nullish(),
					originCategory: z.string().nullish(),
				})
				.nullish(),
			sendAutoRenewalEnabledEmail: z.boolean().nullish(),
			subMembers: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						parentId: identifier.nullish(),
						accountId: identifier.nullish(),
						membershipLevel: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						membershipTerm: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						autoRenewal: z.boolean().nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						termUnit: z.string().nullish(),
						termDuration: z.number().nullish(),
						enrollType: z.string().nullish(),
						transactionDate: z.string().nullish(),
						termStartDate: z.string().nullish(),
						termEndDate: z.string().nullish(),
						fee: z.number().nullish(),
						couponCode: z.string().nullish(),
						sendAcknowledgeEmail: z.boolean().nullish(),
						status: z.string().nullish(),
						complimentary: z.number().nullish(),
						membershipCustomFields: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									value: z.json().nullish(),
									name: z.json().nullish(),
									optionValues: z.json().nullish(),
								}),
							)
							.nullish(),
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
						timestamps: z
							.looseObject({
								createdBy: z.string().nullish(),
								createdDateTime: z.string().nullish(),
								lastModifiedBy: z.string().nullish(),
								lastModifiedDateTime: z.string().nullish(),
							})
							.nullish(),
						origin: z
							.looseObject({
								originDetail: z.string().nullish(),
								originCategory: z.string().nullish(),
							})
							.nullish(),
						sendAutoRenewalEnabledEmail: z.boolean().nullish(),
						isCurrentEmployee: z.boolean().nullish(),
					}),
				)
				.nullish(),
			payLater: z.boolean().nullish(),
			payments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						amount: z.number().nullish(),
						paymentStatus: z.string().nullish(),
						note: z.string().nullish(),
						tenderType: z.number().nullish(),
						receivedDate: z.string().nullish(),
						creditCardOnline: z
							.looseObject({
								token: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						creditCardOffline: z
							.looseObject({
								cardNumberLastFour: z.string().nullish(),
								expirationMonth: z.number().nullish(),
								expirationYear: z.number().nullish(),
								cardTypeCode: z.string().nullish(),
								cardHolderName: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						ach: z
							.looseObject({
								token: z.string().nullish(),
								plaidAccountId: identifier.nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
								accountHolderEmail: z.string().nullish(),
							})
							.nullish(),
						check: z
							.looseObject({
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
							})
							.nullish(),
						wire: z
							.looseObject({
								wireNumber: z.string().nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
							})
							.nullish(),
						inKind: z
							.looseObject({
								fairMarketValue: z.number().nullish(),
								nccDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			donorCoveredFee: z.number().nullish(),
			totalCharge: z.number().nullish(),
			totalDiscount: z.number().nullish(),
			discounts: z
				.array(
					z.looseObject({
						orderItemId: identifier.nullish(),
						orderItemName: z.string().nullish(),
						orderItemType: z.string().nullish(),
						discountId: identifier.nullish(),
						discountName: z.string().nullish(),
						discount: z.number().nullish(),
					}),
				)
				.nullish(),
			isActive: z.boolean().nullish(),
			primaryActiveMembership: z.boolean().nullish(),
		}),
	}),
	'memberships.getSubMembership': z.strictObject({
		isCurrentEmployee: z.boolean().optional(),
		membershipId: segment,
	}),
	'payments.create': z.strictObject({
		body: z.strictObject({
			transactionId: identifier,
			transactionType: z.string(),
			payment: z
				.looseObject({
					id: identifier.nullish(),
					amount: z.number().nullish(),
					paymentStatus: z.string().nullish(),
					note: z.string().nullish(),
					tenderType: z.number().nullish(),
					receivedDate: z.string().nullish(),
					creditCardOnline: z
						.looseObject({
							token: z.string().nullish(),
							cardHolderEmail: z.string().nullish(),
							billingAddress: z
								.looseObject({
									addressLine1: z.string().nullish(),
									addressLine2: z.string().nullish(),
									city: z.string().nullish(),
									stateProvinceCode: z.string().nullish(),
									territory: z.string().nullish(),
									countryId: identifier.nullish(),
									zipCode: z.string().nullish(),
									zipCodeSuffix: z.string().nullish(),
									catalog: z
										.looseObject({
											displaySequence: z.json().nullish(),
											id: z.json().nullish(),
											name: z.json().nullish(),
											status: z.json().nullish(),
										})
										.nullish(),
									idNamePairs: z.array(z.json()).nullish(),
								})
								.nullish(),
						})
						.nullish(),
					creditCardOffline: z
						.looseObject({
							cardNumberLastFour: z.string().nullish(),
							expirationMonth: z.number().nullish(),
							expirationYear: z.number().nullish(),
							cardTypeCode: z.string().nullish(),
							cardHolderName: z.string().nullish(),
							cardHolderEmail: z.string().nullish(),
							billingAddress: z
								.looseObject({
									addressLine1: z.string().nullish(),
									addressLine2: z.string().nullish(),
									city: z.string().nullish(),
									stateProvinceCode: z.string().nullish(),
									territory: z.string().nullish(),
									countryId: identifier.nullish(),
									zipCode: z.string().nullish(),
									zipCodeSuffix: z.string().nullish(),
									catalog: z
										.looseObject({
											displaySequence: z.json().nullish(),
											id: z.json().nullish(),
											name: z.json().nullish(),
											status: z.json().nullish(),
										})
										.nullish(),
									idNamePairs: z.array(z.json()).nullish(),
								})
								.nullish(),
						})
						.nullish(),
					ach: z
						.looseObject({
							token: z.string().nullish(),
							plaidAccountId: identifier.nullish(),
							institution: z.string().nullish(),
							routingNumber: z.string().nullish(),
							accountNumber: z.string().nullish(),
							accountOwner: z.string().nullish(),
							checkNumber: z.string().nullish(),
							accountType: z.string().nullish(),
							accountHolderEmail: z.string().nullish(),
						})
						.nullish(),
					check: z
						.looseObject({
							institution: z.string().nullish(),
							routingNumber: z.string().nullish(),
							accountNumber: z.string().nullish(),
							accountOwner: z.string().nullish(),
							checkNumber: z.string().nullish(),
							accountType: z.string().nullish(),
						})
						.nullish(),
					wire: z
						.looseObject({
							wireNumber: z.string().nullish(),
							institution: z.string().nullish(),
							routingNumber: z.string().nullish(),
							accountNumber: z.string().nullish(),
							accountOwner: z.string().nullish(),
						})
						.nullish(),
					inKind: z
						.looseObject({
							fairMarketValue: z.number().nullish(),
							nccDescription: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'payments.refund': z.strictObject({ id: segment }),
	'membershipDiscounts.list': z.strictObject({}),
	'membershipDiscounts.create': z.strictObject({
		body: z.strictObject({
			couponCodeDiscount: z
				.looseObject({
					id: identifier.nullish(),
					termId: identifier.nullish(),
					percentage: z.number().nullish(),
					price: z.number().nullish(),
					applicableGroup: z.boolean().nullish(),
					discountAmountType: z.string(),
					availableForAllTerm: z.boolean().nullish(),
					couponCode: z.string(),
					maxUsers: z.number().nullish(),
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				})
				.nullish(),
			priceOffDiscount: z
				.looseObject({
					id: identifier.nullish(),
					termId: identifier.nullish(),
					percentage: z.number().nullish(),
					price: z.number().nullish(),
					applicableGroup: z.boolean().nullish(),
					discountAmountType: z.string(),
					availableForAllTerm: z.boolean().nullish(),
					startDate: z.string(),
					endDate: z.string(),
					startTime: z.string(),
					endTime: z.string(),
				})
				.nullish(),
		}),
	}),
	'membershipDiscounts.get': z.strictObject({ id: segment }),
	'membershipDiscounts.delete': z.strictObject({ id: segment }),
	'membershipDiscounts.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				couponCodeDiscount: z
					.looseObject({
						id: identifier.nullish(),
						termId: identifier.nullish(),
						percentage: z.number().nullish(),
						price: z.number().nullish(),
						applicableGroup: z.boolean().nullish(),
						discountAmountType: z.string(),
						availableForAllTerm: z.boolean().nullish(),
						couponCode: z.string(),
						maxUsers: z.number().nullish(),
						startDate: z.string().nullish(),
						endDate: z.string().nullish(),
					})
					.nullish(),
				priceOffDiscount: z
					.looseObject({
						id: identifier.nullish(),
						termId: identifier.nullish(),
						percentage: z.number().nullish(),
						price: z.number().nullish(),
						applicableGroup: z.boolean().nullish(),
						discountAmountType: z.string(),
						availableForAllTerm: z.boolean().nullish(),
						startDate: z.string(),
						endDate: z.string(),
						startTime: z.string(),
						endTime: z.string(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'orders.create': z.strictObject({
		body: z.strictObject({
			donations: z
				.array(
					z.looseObject({
						publicRecognitionName: z.string().nullish(),
						id: identifier.nullish(),
						sendAcknowledgeEmail: z.boolean().nullish(),
						accountId: identifier.nullish(),
						batchNumber: z.string().nullish(),
						date: z.string().nullish(),
						amount: z.number().nullish(),
						anonymousType: z.string().nullish(),
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
						origin: z
							.looseObject({
								originDetail: z.string().nullish(),
								originCategory: z.string().nullish(),
							})
							.nullish(),
						purpose: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						campaign: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						solicitationMethod: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						acknowledgee: z
							.looseObject({
								accountId: identifier.nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
								address: z
									.looseObject({
										addressId: z.json().nullish(),
										isPrimaryAddress: z.json().nullish(),
										type: z.json().nullish(),
										validAddress: z.json().nullish(),
										addressLine1: z.json().nullish(),
										startDate: z.json().nullish(),
										addressLine2: z.json().nullish(),
										endDate: z.json().nullish(),
										addressLine3: z.json().nullish(),
										addressLine4: z.json().nullish(),
										city: z.json().nullish(),
										stateProvince: z.json().nullish(),
										country: z.json().nullish(),
										territory: z.json().nullish(),
										county: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										phone1: z.json().nullish(),
										phone1Type: z.json().nullish(),
										phone2: z.json().nullish(),
										phone2Type: z.json().nullish(),
										phone3: z.json().nullish(),
										phone3Type: z.json().nullish(),
										fax: z.json().nullish(),
										faxType: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						fund: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						timestamps: z
							.looseObject({
								createdBy: z.string().nullish(),
								createdDateTime: z.string().nullish(),
								lastModifiedBy: z.string().nullish(),
								lastModifiedDateTime: z.string().nullish(),
							})
							.nullish(),
						tribute: z
							.looseObject({
								name: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						donationCustomFields: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									value: z.json().nullish(),
									name: z.json().nullish(),
									optionValues: z.json().nullish(),
								}),
							)
							.nullish(),
						solicitor: z
							.looseObject({ accountId: identifier.nullish() })
							.nullish(),
						fundraiserAccountId: identifier.nullish(),
					}),
				)
				.nullish(),
			id: identifier.nullish(),
			eventRegistrations: z
				.array(
					z.looseObject({
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
						id: identifier.nullish(),
						eventId: identifier.nullish(),
						registrationDateTime: z.string().nullish(),
						couponCode: z.string().nullish(),
						sendSystemEmail: z.boolean().nullish(),
						registrationAmount: z.number().nullish(),
						ignoreCapacity: z.boolean().nullish(),
						registrantAccountId: identifier.nullish(),
						fundraiserAccountId: identifier.nullish(),
						registrantCustomFields: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									value: z.json().nullish(),
									name: z.json().nullish(),
									optionValues: z.json().nullish(),
								}),
							)
							.nullish(),
						tickets: z
							.array(
								z.looseObject({
									ticketId: z.json().nullish(),
									ticketSequence: z.json().nullish(),
									attendees: z.json().nullish(),
								}),
							)
							.nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			orderDate: z.string(),
			accountId: identifier,
			products: z
				.array(
					z.looseObject({
						productId: identifier,
						unitPrice: z.number().nullish(),
						optionSelections: z
							.array(z.looseObject({ optionId: z.json(), itemId: z.json() }))
							.nullish(),
						quantity: z.number().nullish(),
						sendAcknowledgeEmail: z.boolean().nullish(),
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			memberships: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						subMembers: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									parentId: z.json().nullish(),
									accountId: z.json().nullish(),
									membershipLevel: z.json().nullish(),
									membershipTerm: z.json().nullish(),
									autoRenewal: z.json().nullish(),
									source: z.json().nullish(),
									termUnit: z.json().nullish(),
									termDuration: z.json().nullish(),
									enrollType: z.json().nullish(),
									transactionDate: z.json().nullish(),
									termStartDate: z.json().nullish(),
									termEndDate: z.json().nullish(),
									fee: z.json().nullish(),
									couponCode: z.json().nullish(),
									sendAcknowledgeEmail: z.json().nullish(),
									status: z.json().nullish(),
									complimentary: z.json().nullish(),
									membershipCustomFields: z.json().nullish(),
									craInfo: z.json().nullish(),
									taxDeductibleInfo: z.json().nullish(),
									timestamps: z.json().nullish(),
									origin: z.json().nullish(),
									sendAutoRenewalEnabledEmail: z.json().nullish(),
									isCurrentEmployee: z.json().nullish(),
								}),
							)
							.nullish(),
						parentId: identifier.nullish(),
						accountId: identifier.nullish(),
						membershipLevel: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						membershipTerm: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						autoRenewal: z.boolean().nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						termUnit: z.string().nullish(),
						termDuration: z.number().nullish(),
						enrollType: z.string().nullish(),
						transactionDate: z.string().nullish(),
						termStartDate: z.string().nullish(),
						termEndDate: z.string().nullish(),
						fee: z.number().nullish(),
						couponCode: z.string().nullish(),
						sendAcknowledgeEmail: z.boolean().nullish(),
						status: z.string().nullish(),
						complimentary: z.number().nullish(),
						membershipCustomFields: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									value: z.json().nullish(),
									name: z.json().nullish(),
									optionValues: z.json().nullish(),
								}),
							)
							.nullish(),
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
						timestamps: z
							.looseObject({
								createdBy: z.string().nullish(),
								createdDateTime: z.string().nullish(),
								lastModifiedBy: z.string().nullish(),
								lastModifiedDateTime: z.string().nullish(),
							})
							.nullish(),
						origin: z
							.looseObject({
								originDetail: z.string().nullish(),
								originCategory: z.string().nullish(),
							})
							.nullish(),
						sendAutoRenewalEnabledEmail: z.boolean().nullish(),
					}),
				)
				.nullish(),
			totalCharge: z.number().nullish(),
			needShipping: z.boolean().nullish(),
			shipping: z
				.looseObject({
					shippingMethodName: z.string(),
					shippingDate: z.string().nullish(),
					shippingCompanyName: z.string().nullish(),
					shippingDeliverTo: z.string(),
					city: z.string().nullish(),
					stateProvince: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					country: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					county: z.string().nullish(),
					zipCode: z.string(),
					zipCodeSuffix: z.string().nullish(),
					addressLine1: z.string(),
					addressLine2: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.nullish(),
			tax: z.number().nullish(),
			discounts: z
				.array(
					z.looseObject({
						orderItemId: identifier.nullish(),
						orderItemName: z.string().nullish(),
						orderItemType: z.string().nullish(),
						discountId: identifier.nullish(),
						discountName: z.string().nullish(),
						discount: z.number().nullish(),
					}),
				)
				.nullish(),
			totalDiscount: z.number().nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			shippingHandlingFee: z.number().nullish(),
			donorCoveredFee: z.number().nullish(),
			payLater: z.boolean().nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						amount: z.number().nullish(),
						paymentStatus: z.string().nullish(),
						note: z.string().nullish(),
						tenderType: z.number().nullish(),
						receivedDate: z.string().nullish(),
						creditCardOnline: z
							.looseObject({
								token: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						creditCardOffline: z
							.looseObject({
								cardNumberLastFour: z.string().nullish(),
								expirationMonth: z.number().nullish(),
								expirationYear: z.number().nullish(),
								cardTypeCode: z.string().nullish(),
								cardHolderName: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						ach: z
							.looseObject({
								token: z.string().nullish(),
								plaidAccountId: identifier.nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
								accountHolderEmail: z.string().nullish(),
							})
							.nullish(),
						check: z
							.looseObject({
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
							})
							.nullish(),
						wire: z
							.looseObject({
								wireNumber: z.string().nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
							})
							.nullish(),
						inKind: z
							.looseObject({
								fairMarketValue: z.number().nullish(),
								nccDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'orders.calculate': z.strictObject({
		body: z.strictObject({
			donations: z
				.array(
					z.looseObject({
						publicRecognitionName: z.string().nullish(),
						id: identifier.nullish(),
						sendAcknowledgeEmail: z.boolean().nullish(),
						accountId: identifier.nullish(),
						batchNumber: z.string().nullish(),
						date: z.string().nullish(),
						amount: z.number().nullish(),
						anonymousType: z.string().nullish(),
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
						origin: z
							.looseObject({
								originDetail: z.string().nullish(),
								originCategory: z.string().nullish(),
							})
							.nullish(),
						purpose: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						campaign: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						solicitationMethod: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						acknowledgee: z
							.looseObject({
								accountId: identifier.nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
								address: z
									.looseObject({
										addressId: z.json().nullish(),
										isPrimaryAddress: z.json().nullish(),
										type: z.json().nullish(),
										validAddress: z.json().nullish(),
										addressLine1: z.json().nullish(),
										startDate: z.json().nullish(),
										addressLine2: z.json().nullish(),
										endDate: z.json().nullish(),
										addressLine3: z.json().nullish(),
										addressLine4: z.json().nullish(),
										city: z.json().nullish(),
										stateProvince: z.json().nullish(),
										country: z.json().nullish(),
										territory: z.json().nullish(),
										county: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										phone1: z.json().nullish(),
										phone1Type: z.json().nullish(),
										phone2: z.json().nullish(),
										phone2Type: z.json().nullish(),
										phone3: z.json().nullish(),
										phone3Type: z.json().nullish(),
										fax: z.json().nullish(),
										faxType: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						fund: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						timestamps: z
							.looseObject({
								createdBy: z.string().nullish(),
								createdDateTime: z.string().nullish(),
								lastModifiedBy: z.string().nullish(),
								lastModifiedDateTime: z.string().nullish(),
							})
							.nullish(),
						tribute: z
							.looseObject({
								name: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						donationCustomFields: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									value: z.json().nullish(),
									name: z.json().nullish(),
									optionValues: z.json().nullish(),
								}),
							)
							.nullish(),
						solicitor: z
							.looseObject({ accountId: identifier.nullish() })
							.nullish(),
						fundraiserAccountId: identifier.nullish(),
					}),
				)
				.nullish(),
			id: identifier.nullish(),
			eventRegistrations: z
				.array(
					z.looseObject({
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
						id: identifier.nullish(),
						eventId: identifier.nullish(),
						registrationDateTime: z.string().nullish(),
						couponCode: z.string().nullish(),
						sendSystemEmail: z.boolean().nullish(),
						registrationAmount: z.number().nullish(),
						ignoreCapacity: z.boolean().nullish(),
						registrantAccountId: identifier.nullish(),
						fundraiserAccountId: identifier.nullish(),
						registrantCustomFields: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									value: z.json().nullish(),
									name: z.json().nullish(),
									optionValues: z.json().nullish(),
								}),
							)
							.nullish(),
						tickets: z
							.array(
								z.looseObject({
									ticketId: z.json().nullish(),
									ticketSequence: z.json().nullish(),
									attendees: z.json().nullish(),
								}),
							)
							.nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			orderDate: z.string(),
			accountId: identifier,
			products: z
				.array(
					z.looseObject({
						productId: identifier,
						unitPrice: z.number().nullish(),
						optionSelections: z
							.array(z.looseObject({ optionId: z.json(), itemId: z.json() }))
							.nullish(),
						quantity: z.number().nullish(),
						sendAcknowledgeEmail: z.boolean().nullish(),
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			memberships: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						subMembers: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									parentId: z.json().nullish(),
									accountId: z.json().nullish(),
									membershipLevel: z.json().nullish(),
									membershipTerm: z.json().nullish(),
									autoRenewal: z.json().nullish(),
									source: z.json().nullish(),
									termUnit: z.json().nullish(),
									termDuration: z.json().nullish(),
									enrollType: z.json().nullish(),
									transactionDate: z.json().nullish(),
									termStartDate: z.json().nullish(),
									termEndDate: z.json().nullish(),
									fee: z.json().nullish(),
									couponCode: z.json().nullish(),
									sendAcknowledgeEmail: z.json().nullish(),
									status: z.json().nullish(),
									complimentary: z.json().nullish(),
									membershipCustomFields: z.json().nullish(),
									craInfo: z.json().nullish(),
									taxDeductibleInfo: z.json().nullish(),
									timestamps: z.json().nullish(),
									origin: z.json().nullish(),
									sendAutoRenewalEnabledEmail: z.json().nullish(),
									isCurrentEmployee: z.json().nullish(),
								}),
							)
							.nullish(),
						parentId: identifier.nullish(),
						accountId: identifier.nullish(),
						membershipLevel: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						membershipTerm: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						autoRenewal: z.boolean().nullish(),
						source: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						termUnit: z.string().nullish(),
						termDuration: z.number().nullish(),
						enrollType: z.string().nullish(),
						transactionDate: z.string().nullish(),
						termStartDate: z.string().nullish(),
						termEndDate: z.string().nullish(),
						fee: z.number().nullish(),
						couponCode: z.string().nullish(),
						sendAcknowledgeEmail: z.boolean().nullish(),
						status: z.string().nullish(),
						complimentary: z.number().nullish(),
						membershipCustomFields: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									value: z.json().nullish(),
									name: z.json().nullish(),
									optionValues: z.json().nullish(),
								}),
							)
							.nullish(),
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
						timestamps: z
							.looseObject({
								createdBy: z.string().nullish(),
								createdDateTime: z.string().nullish(),
								lastModifiedBy: z.string().nullish(),
								lastModifiedDateTime: z.string().nullish(),
							})
							.nullish(),
						origin: z
							.looseObject({
								originDetail: z.string().nullish(),
								originCategory: z.string().nullish(),
							})
							.nullish(),
						sendAutoRenewalEnabledEmail: z.boolean().nullish(),
					}),
				)
				.nullish(),
			totalCharge: z.number().nullish(),
			needShipping: z.boolean().nullish(),
			shipping: z
				.looseObject({
					shippingMethodName: z.string(),
					shippingDate: z.string().nullish(),
					shippingCompanyName: z.string().nullish(),
					shippingDeliverTo: z.string(),
					city: z.string().nullish(),
					stateProvince: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					country: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					county: z.string().nullish(),
					zipCode: z.string(),
					zipCodeSuffix: z.string().nullish(),
					addressLine1: z.string(),
					addressLine2: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.nullish(),
			tax: z.number().nullish(),
			discounts: z
				.array(
					z.looseObject({
						orderItemId: identifier.nullish(),
						orderItemName: z.string().nullish(),
						orderItemType: z.string().nullish(),
						discountId: identifier.nullish(),
						discountName: z.string().nullish(),
						discount: z.number().nullish(),
					}),
				)
				.nullish(),
			totalDiscount: z.number().nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			shippingHandlingFee: z.number().nullish(),
			donorCoveredFee: z.number().nullish(),
			payLater: z.boolean().nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						amount: z.number().nullish(),
						paymentStatus: z.string().nullish(),
						note: z.string().nullish(),
						tenderType: z.number().nullish(),
						receivedDate: z.string().nullish(),
						creditCardOnline: z
							.looseObject({
								token: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						creditCardOffline: z
							.looseObject({
								cardNumberLastFour: z.string().nullish(),
								expirationMonth: z.number().nullish(),
								expirationYear: z.number().nullish(),
								cardTypeCode: z.string().nullish(),
								cardHolderName: z.string().nullish(),
								cardHolderEmail: z.string().nullish(),
								billingAddress: z
									.looseObject({
										addressLine1: z.json().nullish(),
										addressLine2: z.json().nullish(),
										city: z.json().nullish(),
										stateProvinceCode: z.json().nullish(),
										territory: z.json().nullish(),
										countryId: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										catalog: z.json().nullish(),
										idNamePairs: z.json().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						ach: z
							.looseObject({
								token: z.string().nullish(),
								plaidAccountId: identifier.nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
								accountHolderEmail: z.string().nullish(),
							})
							.nullish(),
						check: z
							.looseObject({
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
								checkNumber: z.string().nullish(),
								accountType: z.string().nullish(),
							})
							.nullish(),
						wire: z
							.looseObject({
								wireNumber: z.string().nullish(),
								institution: z.string().nullish(),
								routingNumber: z.string().nullish(),
								accountNumber: z.string().nullish(),
								accountOwner: z.string().nullish(),
							})
							.nullish(),
						inKind: z
							.looseObject({
								fairMarketValue: z.number().nullish(),
								nccDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'orders.search': z.strictObject({
		body: z.strictObject({
			searchFields: z
				.array(
					z.looseObject({
						field: identifier.nullish(),
						operator: z.string().nullish(),
						value: z.string().nullish(),
						valueList: z.array(z.union([z.string(), z.number()])).nullish(),
					}),
				)
				.nullish(),
			outputFields: z.array(z.union([z.string(), z.number()])).nullish(),
			pagination: z
				.looseObject({
					currentPage: z.number().nullish(),
					pageSize: z.number().nullish(),
					sortColumn: z.string().nullish(),
					sortDirection: z.string().nullish(),
					totalPages: z.number().nullish(),
					totalResults: z.number().nullish(),
				})
				.nullish(),
		}),
	}),
	'orders.outputFields': z.strictObject({ searchKey: z.string().optional() }),
	'orders.searchFields': z.strictObject({ searchKey: z.string().optional() }),
	'orders.listShippingMethod': z.strictObject({
		body: z.strictObject({
			countryId: identifier,
			zipCode: z.string(),
			products: z
				.array(
					z.looseObject({
						productId: identifier,
						unitPrice: z.number().nullish(),
						optionSelections: z
							.array(z.looseObject({ optionId: z.json(), itemId: z.json() }))
							.nullish(),
						quantity: z.number().nullish(),
						sendAcknowledgeEmail: z.boolean().nullish(),
						craInfo: z
							.looseObject({
								advantageAmount: z.number().nullish(),
								advantageDescription: z.string().nullish(),
							})
							.nullish(),
						taxDeductibleInfo: z
							.looseObject({
								nonDeductibleAmount: z.number().nullish(),
								nonDeductibleDescription: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'orders.get': z.strictObject({ id: segment }),
	'orders.delete': z.strictObject({ id: segment }),
	'orders.retrieveCraReceipt': z.strictObject({ id: segment }),
	'orders.addPayment': z.strictObject({
		orderId: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			amount: z.number().nullish(),
			paymentStatus: z.string().nullish(),
			note: z.string().nullish(),
			tenderType: z.number().nullish(),
			receivedDate: z.string().nullish(),
			creditCardOnline: z
				.looseObject({
					token: z.string().nullish(),
					cardHolderEmail: z.string().nullish(),
					billingAddress: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							stateProvinceCode: z.string().nullish(),
							territory: z.string().nullish(),
							countryId: identifier.nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							catalog: z
								.looseObject({
									displaySequence: z.number().nullish(),
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							idNamePairs: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			creditCardOffline: z
				.looseObject({
					cardNumberLastFour: z.string().nullish(),
					expirationMonth: z.number().nullish(),
					expirationYear: z.number().nullish(),
					cardTypeCode: z.string().nullish(),
					cardHolderName: z.string().nullish(),
					cardHolderEmail: z.string().nullish(),
					billingAddress: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							stateProvinceCode: z.string().nullish(),
							territory: z.string().nullish(),
							countryId: identifier.nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							catalog: z
								.looseObject({
									displaySequence: z.number().nullish(),
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							idNamePairs: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			ach: z
				.looseObject({
					token: z.string().nullish(),
					plaidAccountId: identifier.nullish(),
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
					checkNumber: z.string().nullish(),
					accountType: z.string().nullish(),
					accountHolderEmail: z.string().nullish(),
				})
				.nullish(),
			check: z
				.looseObject({
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
					checkNumber: z.string().nullish(),
					accountType: z.string().nullish(),
				})
				.nullish(),
			wire: z
				.looseObject({
					wireNumber: z.string().nullish(),
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
				})
				.nullish(),
			inKind: z
				.looseObject({
					fairMarketValue: z.number().nullish(),
					nccDescription: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'payments.listCreditCardTypes': z.strictObject({}),
	'payments.calcDonorCoveredFees': z.strictObject({
		transactionAmount: z.number(),
		transactionType: z.string(),
	}),
	'payments.retrievePaymentProcessSetting': z.strictObject({}),
	'payments.listTenders': z.strictObject({}),
	'pledges.create': z.strictObject({
		body: z.strictObject({
			publicRecognitionName: z.string().nullish(),
			id: identifier.nullish(),
			matchedDonationId: identifier.nullish(),
			accountId: identifier.nullish(),
			date: z.string().nullish(),
			amount: z.number().nullish(),
			anonymousType: z.string().nullish(),
			purpose: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			source: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			campaign: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			solicitationMethod: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			acknowledgee: z
				.looseObject({
					accountId: identifier.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					address: z
						.looseObject({
							addressId: identifier.nullish(),
							isPrimaryAddress: z.boolean().nullish(),
							type: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							validAddress: z.boolean().nullish(),
							addressLine1: z.string().nullish(),
							startDate: z.string().nullish(),
							addressLine2: z.string().nullish(),
							endDate: z.string().nullish(),
							addressLine3: z.string().nullish(),
							addressLine4: z.string().nullish(),
							city: z.string().nullish(),
							stateProvince: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							country: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							territory: z.string().nullish(),
							county: z.string().nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							phone1: z.string().nullish(),
							phone1Type: z.string().nullish(),
							phone2: z.string().nullish(),
							phone2Type: z.string().nullish(),
							phone3: z.string().nullish(),
							phone3Type: z.string().nullish(),
							fax: z.string().nullish(),
							faxType: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			fund: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
			tribute: z
				.looseObject({ name: z.string().nullish(), type: z.string().nullish() })
				.nullish(),
			donationCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			solicitor: z.looseObject({ accountId: identifier.nullish() }).nullish(),
			fundraiserAccountId: identifier.nullish(),
			expectedDate: z.string().nullish(),
		}),
	}),
	'pledges.get': z.strictObject({ id: segment }),
	'pledges.delete': z.strictObject({ id: segment }),
	'pledges.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				publicRecognitionName: z.string().nullish(),
				id: identifier.nullish(),
				matchedDonationId: identifier.nullish(),
				accountId: identifier.nullish(),
				date: z.string().nullish(),
				amount: z.number().nullish(),
				anonymousType: z.string().nullish(),
				purpose: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				source: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				campaign: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				solicitationMethod: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				acknowledgee: z
					.looseObject({
						accountId: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						address: z
							.looseObject({
								addressId: identifier.nullish(),
								isPrimaryAddress: z.boolean().nullish(),
								type: z
									.looseObject({
										id: identifier.nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
								validAddress: z.boolean().nullish(),
								addressLine1: z.string().nullish(),
								startDate: z.string().nullish(),
								addressLine2: z.string().nullish(),
								endDate: z.string().nullish(),
								addressLine3: z.string().nullish(),
								addressLine4: z.string().nullish(),
								city: z.string().nullish(),
								stateProvince: z
									.looseObject({
										code: z.string().nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
								country: z
									.looseObject({
										id: identifier.nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
								territory: z.string().nullish(),
								county: z.string().nullish(),
								zipCode: z.string().nullish(),
								zipCodeSuffix: z.string().nullish(),
								phone1: z.string().nullish(),
								phone1Type: z.string().nullish(),
								phone2: z.string().nullish(),
								phone2Type: z.string().nullish(),
								phone3: z.string().nullish(),
								phone3Type: z.string().nullish(),
								fax: z.string().nullish(),
								faxType: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				fund: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				timestamps: z
					.looseObject({
						createdBy: z.string().nullish(),
						createdDateTime: z.string().nullish(),
						lastModifiedBy: z.string().nullish(),
						lastModifiedDateTime: z.string().nullish(),
					})
					.nullish(),
				tribute: z
					.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				donationCustomFields: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							value: z.string().nullish(),
							name: z.string().nullish(),
							optionValues: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				solicitor: z.looseObject({ accountId: identifier.nullish() }).nullish(),
				fundraiserAccountId: identifier.nullish(),
				expectedDate: z.string().nullish(),
			})
			.partial(),
	}),
	'pledges.listPledgePayments': z.strictObject({ id: segment }),
	'pledges.createPledgePayment': z.strictObject({
		id: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			pledgeId: identifier.nullish(),
			date: z.string().nullish(),
			installmentId: identifier.nullish(),
			payment: z
				.looseObject({
					id: identifier.nullish(),
					amount: z.number().nullish(),
					paymentStatus: z.string().nullish(),
					note: z.string().nullish(),
					tenderType: z.number().nullish(),
					receivedDate: z.string().nullish(),
					creditCardOnline: z
						.looseObject({
							token: z.string().nullish(),
							cardHolderEmail: z.string().nullish(),
							billingAddress: z
								.looseObject({
									addressLine1: z.string().nullish(),
									addressLine2: z.string().nullish(),
									city: z.string().nullish(),
									stateProvinceCode: z.string().nullish(),
									territory: z.string().nullish(),
									countryId: identifier.nullish(),
									zipCode: z.string().nullish(),
									zipCodeSuffix: z.string().nullish(),
									catalog: z
										.looseObject({
											displaySequence: z.json().nullish(),
											id: z.json().nullish(),
											name: z.json().nullish(),
											status: z.json().nullish(),
										})
										.nullish(),
									idNamePairs: z.array(z.json()).nullish(),
								})
								.nullish(),
						})
						.nullish(),
					creditCardOffline: z
						.looseObject({
							cardNumberLastFour: z.string().nullish(),
							expirationMonth: z.number().nullish(),
							expirationYear: z.number().nullish(),
							cardTypeCode: z.string().nullish(),
							cardHolderName: z.string().nullish(),
							cardHolderEmail: z.string().nullish(),
							billingAddress: z
								.looseObject({
									addressLine1: z.string().nullish(),
									addressLine2: z.string().nullish(),
									city: z.string().nullish(),
									stateProvinceCode: z.string().nullish(),
									territory: z.string().nullish(),
									countryId: identifier.nullish(),
									zipCode: z.string().nullish(),
									zipCodeSuffix: z.string().nullish(),
									catalog: z
										.looseObject({
											displaySequence: z.json().nullish(),
											id: z.json().nullish(),
											name: z.json().nullish(),
											status: z.json().nullish(),
										})
										.nullish(),
									idNamePairs: z.array(z.json()).nullish(),
								})
								.nullish(),
						})
						.nullish(),
					ach: z
						.looseObject({
							token: z.string().nullish(),
							plaidAccountId: identifier.nullish(),
							institution: z.string().nullish(),
							routingNumber: z.string().nullish(),
							accountNumber: z.string().nullish(),
							accountOwner: z.string().nullish(),
							checkNumber: z.string().nullish(),
							accountType: z.string().nullish(),
							accountHolderEmail: z.string().nullish(),
						})
						.nullish(),
					check: z
						.looseObject({
							institution: z.string().nullish(),
							routingNumber: z.string().nullish(),
							accountNumber: z.string().nullish(),
							accountOwner: z.string().nullish(),
							checkNumber: z.string().nullish(),
							accountType: z.string().nullish(),
						})
						.nullish(),
					wire: z
						.looseObject({
							wireNumber: z.string().nullish(),
							institution: z.string().nullish(),
							routingNumber: z.string().nullish(),
							accountNumber: z.string().nullish(),
							accountOwner: z.string().nullish(),
						})
						.nullish(),
					inKind: z
						.looseObject({
							fairMarketValue: z.number().nullish(),
							nccDescription: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			donorCoveredFee: z.number().nullish(),
			origin: z
				.looseObject({
					originDetail: z.string().nullish(),
					originCategory: z.string().nullish(),
				})
				.nullish(),
			sendMatchedDonorEmail: z.boolean().nullish(),
			sendMatchedDonorLetter: z.boolean().nullish(),
			sendAcknowledgeEmail: z.boolean().nullish(),
			sendAcknowledgeLetter: z.boolean().nullish(),
		}),
	}),
	'pledges.getPledgePayment': z.strictObject({
		id: segment,
		paymentId: segment,
	}),
	'pledges.deletePledgePayment': z.strictObject({
		id: segment,
		paymentId: segment,
	}),
	'pledges.retrieveInstallments': z.strictObject({ pledgeId: segment }),
	'pledges.createInstallment': z.strictObject({
		pledgeId: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			expectedDate: z.string(),
			amount: z.number(),
			pledgeId: identifier.nullish(),
			pledgePaymentIds: z.array(identifier).nullish(),
		}),
	}),
	'pledges.retrieveInstallment': z.strictObject({
		pledgeId: segment,
		id: segment,
	}),
	'pledges.updateInstallment': z.strictObject({
		pledgeId: segment,
		id: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			expectedDate: z.string(),
			amount: z.number(),
			pledgeId: identifier.nullish(),
			pledgePaymentIds: z.array(identifier).nullish(),
		}),
	}),
	'pledges.deleteInstallment': z.strictObject({
		pledgeId: segment,
		id: segment,
	}),
	'prospects.create': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			accountId: identifier,
			status: z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
			}),
			customStatus: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			solicitorId: identifier.nullish(),
			fundraiserId: identifier.nullish(),
			prospectName: z.string().nullish(),
			askDate: z.string().nullish(),
			askAmount: z.number().nullish(),
			pledgeDate: z.string().nullish(),
			pledgeAmount: z.number().nullish(),
			note: z.string().nullish(),
			campaign: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			fund: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			purpose: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			prospectCustomFields: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						value: z.string().nullish(),
						name: z.string().nullish(),
						optionValues: z
							.array(
								z.looseObject({
									id: z.json().nullish(),
									name: z.json().nullish(),
									status: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'prospects.search': z.strictObject({
		body: z.strictObject({
			searchFields: z
				.array(
					z.looseObject({
						field: identifier.nullish(),
						operator: z.string().nullish(),
						value: z.string().nullish(),
						valueList: z.array(z.union([z.string(), z.number()])).nullish(),
					}),
				)
				.nullish(),
			outputFields: z.array(z.union([z.string(), z.number()])).nullish(),
			pagination: z
				.looseObject({
					currentPage: z.number().nullish(),
					pageSize: z.number().nullish(),
					sortColumn: z.string().nullish(),
					sortDirection: z.string().nullish(),
					totalPages: z.number().nullish(),
					totalResults: z.number().nullish(),
				})
				.nullish(),
		}),
	}),
	'prospects.outputFields': z.strictObject({ searchKey: z.string() }),
	'prospects.searchFields': z.strictObject({ searchKey: z.string() }),
	'prospects.get': z.strictObject({ id: segment }),
	'prospects.delete': z.strictObject({ id: segment }),
	'prospects.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				accountId: identifier,
				status: z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
				customStatus: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				solicitorId: identifier.nullish(),
				fundraiserId: identifier.nullish(),
				prospectName: z.string().nullish(),
				askDate: z.string().nullish(),
				askAmount: z.number().nullish(),
				pledgeDate: z.string().nullish(),
				pledgeAmount: z.number().nullish(),
				note: z.string().nullish(),
				campaign: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				fund: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				purpose: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				prospectCustomFields: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							value: z.string().nullish(),
							name: z.string().nullish(),
							optionValues: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			})
			.partial(),
	}),
	'properties.listActivityCustomStatuses': z.strictObject({}),
	'properties.listActivityStatuses': z.strictObject({}),
	'properties.listActivityTypes': z.strictObject({}),
	'properties.listAddressTypes': z.strictObject({}),
	'properties.listCompanyTypes': z.strictObject({}),
	'properties.listCountries': z.strictObject({}),
	'properties.currentSystemUser': z.strictObject({}),
	'properties.listEventCategories': z.strictObject({}),
	'properties.createEventCategory': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
		}),
	}),
	'properties.listEventTopic': z.strictObject({}),
	'properties.listFunds': z.strictObject({}),
	'properties.listGenders': z.strictObject({}),
	'properties.listIndividualTypes': z.strictObject({}),
	'properties.getOrganizationProfile': z.strictObject({}),
	'properties.listPrefixes': z.strictObject({}),
	'properties.listProspectCustomStatuses': z.strictObject({}),
	'properties.listProspectStatuses': z.strictObject({}),
	'properties.listPurposes': z.strictObject({}),
	'properties.listRelationTypes': z.strictObject({
		relationTypeCategory: z.string().optional(),
	}),
	'properties.listSolicitationMethods': z.strictObject({}),
	'properties.listSources': z.strictObject({}),
	'properties.listStates': z.strictObject({}),
	'properties.listSystemTimezones': z.strictObject({}),
	'properties.listSystemUsers': z.strictObject({}),
	'recurringDonations.listRecurring': z.strictObject({
		accountId: identifier.optional(),
		cardExpirationFrom: z.string().optional(),
		cardExpirationTo: z.string().optional(),
		currentPage: z.number().optional(),
		nextRecurringFrom: z.string().optional(),
		nextRecurringTo: z.string().optional(),
		pageSize: z.number().optional(),
		setupDateFrom: z.string().optional(),
		setupDateTo: z.string().optional(),
		sortColumn: z.string().optional(),
		sortDirection: z.string().optional(),
		status: z.string().optional(),
	}),
	'recurringDonations.createRecurring': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			recurringPeriod: z.number().nullish(),
			accountId: identifier.nullish(),
			recurringPeriodType: z.string().nullish(),
			amount: z.number().nullish(),
			nextDate: z.string().nullish(),
			endDate: z.string().nullish(),
			purpose: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			campaign: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			creditCardOnline: z
				.looseObject({
					token: z.string().nullish(),
					cardHolderEmail: z.string().nullish(),
					billingAddress: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							stateProvinceCode: z.string().nullish(),
							territory: z.string().nullish(),
							countryId: identifier.nullish(),
							zipCode: z.string().nullish(),
							zipCodeSuffix: z.string().nullish(),
							catalog: z
								.looseObject({
									displaySequence: z.number().nullish(),
									id: identifier.nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							idNamePairs: z
								.array(
									z.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			ach: z
				.looseObject({
					token: z.string().nullish(),
					plaidAccountId: identifier.nullish(),
					institution: z.string().nullish(),
					routingNumber: z.string().nullish(),
					accountNumber: z.string().nullish(),
					accountOwner: z.string().nullish(),
					checkNumber: z.string().nullish(),
					accountType: z.string().nullish(),
					accountHolderEmail: z.string().nullish(),
				})
				.nullish(),
			fund: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			donorCoveredFeeFlag: z.boolean().nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
			fundraiserAccountId: identifier.nullish(),
		}),
	}),
	'recurringDonations.getRecurring': z.strictObject({ id: segment }),
	'recurringDonations.deleteRecurring': z.strictObject({ id: segment }),
	'recurringDonations.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				recurringPeriod: z.number().nullish(),
				accountId: identifier.nullish(),
				recurringPeriodType: z.string().nullish(),
				amount: z.number().nullish(),
				nextDate: z.string().nullish(),
				endDate: z.string().nullish(),
				purpose: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				campaign: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				creditCardOnline: z
					.looseObject({
						token: z.string().nullish(),
						cardHolderEmail: z.string().nullish(),
						billingAddress: z
							.looseObject({
								addressLine1: z.string().nullish(),
								addressLine2: z.string().nullish(),
								city: z.string().nullish(),
								stateProvinceCode: z.string().nullish(),
								territory: z.string().nullish(),
								countryId: identifier.nullish(),
								zipCode: z.string().nullish(),
								zipCodeSuffix: z.string().nullish(),
								catalog: z
									.looseObject({
										displaySequence: z.number().nullish(),
										id: identifier.nullish(),
										name: z.string().nullish(),
										status: z.string().nullish(),
									})
									.nullish(),
								idNamePairs: z
									.array(
										z.looseObject({
											id: z.json().nullish(),
											name: z.json().nullish(),
											status: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				ach: z
					.looseObject({
						token: z.string().nullish(),
						plaidAccountId: identifier.nullish(),
						institution: z.string().nullish(),
						routingNumber: z.string().nullish(),
						accountNumber: z.string().nullish(),
						accountOwner: z.string().nullish(),
						checkNumber: z.string().nullish(),
						accountType: z.string().nullish(),
						accountHolderEmail: z.string().nullish(),
					})
					.nullish(),
				fund: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				donorCoveredFeeFlag: z.boolean().nullish(),
				timestamps: z
					.looseObject({
						createdBy: z.string().nullish(),
						createdDateTime: z.string().nullish(),
						lastModifiedBy: z.string().nullish(),
						lastModifiedDateTime: z.string().nullish(),
					})
					.nullish(),
				fundraiserAccountId: identifier.nullish(),
			})
			.partial(),
	}),
	'shippingAddresses.create': z.strictObject({
		body: z.strictObject({
			accountId: identifier.nullish(),
			addressId: identifier.nullish(),
			shippingCompanyName: z.string().nullish(),
			shippingDeliverTo: z.string().nullish(),
			type: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			addressLine1: z.string().nullish(),
			addressLine2: z.string().nullish(),
			addressLine3: z.string().nullish(),
			addressLine4: z.string().nullish(),
			city: z.string().nullish(),
			stateProvince: z
				.looseObject({
					code: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			country: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			territory: z.string().nullish(),
			county: z.string().nullish(),
			zipCode: z.string().nullish(),
			zipCodeSuffix: z.string().nullish(),
			phone1: z.string().nullish(),
			phone1Type: z.string().nullish(),
			phone2: z.string().nullish(),
			phone2Type: z.string().nullish(),
			phone3: z.string().nullish(),
			phone3Type: z.string().nullish(),
			fax: z.string().nullish(),
			faxType: z.string().nullish(),
		}),
	}),
	'shippingAddresses.get': z.strictObject({ addressId: segment }),
	'shippingAddresses.update': z.strictObject({
		addressId: segment,
		body: z.strictObject({
			addressId: identifier.nullish(),
			shippingCompanyName: z.string().nullish(),
			shippingDeliverTo: z.string().nullish(),
			type: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			addressLine1: z.string().nullish(),
			addressLine2: z.string().nullish(),
			addressLine3: z.string().nullish(),
			addressLine4: z.string().nullish(),
			city: z.string().nullish(),
			stateProvince: z
				.looseObject({
					code: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			country: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			territory: z.string().nullish(),
			county: z.string().nullish(),
			zipCode: z.string().nullish(),
			zipCodeSuffix: z.string().nullish(),
			phone1: z.string().nullish(),
			phone1Type: z.string().nullish(),
			phone2: z.string().nullish(),
			phone2Type: z.string().nullish(),
			phone3: z.string().nullish(),
			phone3Type: z.string().nullish(),
			fax: z.string().nullish(),
			faxType: z.string().nullish(),
		}),
	}),
	'shippingAddresses.delete': z.strictObject({ addressId: segment }),
	'shippingAddresses.updateShippingAddresses': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				addressId: identifier.nullish(),
				shippingCompanyName: z.string().nullish(),
				shippingDeliverTo: z.string().nullish(),
				type: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				addressLine1: z.string().nullish(),
				addressLine2: z.string().nullish(),
				addressLine3: z.string().nullish(),
				addressLine4: z.string().nullish(),
				city: z.string().nullish(),
				stateProvince: z
					.looseObject({
						code: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				country: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				territory: z.string().nullish(),
				county: z.string().nullish(),
				zipCode: z.string().nullish(),
				zipCodeSuffix: z.string().nullish(),
				phone1: z.string().nullish(),
				phone1Type: z.string().nullish(),
				phone2: z.string().nullish(),
				phone2Type: z.string().nullish(),
				phone3: z.string().nullish(),
				phone3Type: z.string().nullish(),
				fax: z.string().nullish(),
				faxType: z.string().nullish(),
			})
			.partial(),
	}),
	'softCredits.getList': z.strictObject({
		accountId: identifier.optional(),
		currentPage: z.number().optional(),
		donationId: identifier.optional(),
		eventRegistrationId: identifier.optional(),
		membershipId: identifier.optional(),
		orderId: identifier.optional(),
		pageSize: z.number().optional(),
	}),
	'softCredits.create': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			recipientAccountId: identifier.nullish(),
			amount: z.number().nullish(),
			donationId: identifier.nullish(),
			eventRegistrationId: identifier.nullish(),
			membershipId: identifier.nullish(),
		}),
	}),
	'softCredits.get': z.strictObject({ id: segment }),
	'softCredits.delete': z.strictObject({ id: segment }),
	'softCredits.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				recipientAccountId: identifier.nullish(),
				amount: z.number().nullish(),
				donationId: identifier.nullish(),
				eventRegistrationId: identifier.nullish(),
				membershipId: identifier.nullish(),
			})
			.partial(),
	}),
	'onlineStore.listCatalog': z.strictObject({}),
	'onlineStore.listCategory': z.strictObject({}),
	'onlineStore.listProduct': z.strictObject({
		catalogId: identifier.optional(),
		categoryId: identifier.optional(),
		code: z.string().optional(),
		currentPage: z.number().optional(),
		keyword: z.string().optional(),
		name: z.string().optional(),
		pageSize: z.number().optional(),
		status: z.string().optional(),
	}),
	'onlineStore.getProduct': z.strictObject({ productId: segment }),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			trigger: z.string().nullish(),
			contentType: z.string().nullish(),
			triggerSelfImport: z.boolean().nullish(),
			httpBasic: z
				.looseObject({
					userName: z.string().nullish(),
					password: z.string().nullish(),
				})
				.nullish(),
			customParameters: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'webhooks.get': z.strictObject({ id: segment }),
	'webhooks.delete': z.strictObject({ id: segment }),
	'webhooks.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				url: z.string().nullish(),
				trigger: z.string().nullish(),
				contentType: z.string().nullish(),
				triggerSelfImport: z.boolean().nullish(),
				httpBasic: z
					.looseObject({
						userName: z.string().nullish(),
						password: z.string().nullish(),
					})
					.nullish(),
				customParameters: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.partial(),
	}),
	'volunteers.pageVolunteers': z.strictObject({
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
		opportunityIds: z.array(identifier).optional(),
		shiftIds: z.array(identifier).optional(),
		groupIds: z.array(identifier).optional(),
		roleIds: z.array(identifier).optional(),
	}),
	'volunteerGroups.get': z.strictObject({ id: segment }),
	'volunteerGroups.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string(),
			description: z.string().nullish(),
			totalVolunteers: z.number().nullish(),
			hours: z.number().nullish(),
			expenses: z.number().nullish(),
			mileages: z.number().nullish(),
		}),
	}),
	'volunteerGroups.delete': z.strictObject({ id: segment }),
	'volunteerGroups.addVolunteers': z.strictObject({
		id: segment,
		body: z.strictObject({ accountIds: z.array(identifier) }),
	}),
	'volunteerGroups.pageVolunteers': z.strictObject({
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
		opportunityIds: z.array(identifier).optional(),
		shiftIds: z.array(identifier).optional(),
		roleIds: z.array(identifier).optional(),
		id: segment,
	}),
	'volunteerGroups.list': z.strictObject({
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
		groupIds: z.string().optional(),
		groupName: z.string().optional(),
	}),
	'volunteerGroups.removeVolunteers': z.strictObject({
		id: segment,
		body: z.strictObject({ accountIds: z.array(identifier) }),
	}),
	'volunteerOpportunities.list': z.strictObject({
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
		eventId: identifier.optional(),
		ngEventId: identifier.optional(),
	}),
	'volunteerOpportunities.create': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			sysUserAccountId: identifier.nullish(),
			contactId: identifier.nullish(),
			eventId: identifier.nullish(),
			ngEventId: identifier.nullish(),
			categories: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			name: z.string(),
			description: z.string().nullish(),
			startDate: z.string(),
			endDate: z.string(),
			maxVolunteers: z.number().nullish(),
			mileageEnabled: z.boolean().nullish(),
			expensesEnabled: z.boolean().nullish(),
			shiftEnabled: z.boolean().nullish(),
			status: z.string().nullish(),
			availableOnline: z.boolean().nullish(),
			locationName: z.string().nullish(),
			address: z
				.looseObject({
					addressId: identifier.nullish(),
					isPrimaryAddress: z.boolean().nullish(),
					type: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					validAddress: z.boolean().nullish(),
					addressLine1: z.string().nullish(),
					startDate: z.string().nullish(),
					addressLine2: z.string().nullish(),
					endDate: z.string().nullish(),
					addressLine3: z.string().nullish(),
					addressLine4: z.string().nullish(),
					city: z.string().nullish(),
					stateProvince: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					country: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					territory: z.string().nullish(),
					county: z.string().nullish(),
					zipCode: z.string().nullish(),
					zipCodeSuffix: z.string().nullish(),
					phone1: z.string().nullish(),
					phone1Type: z.string().nullish(),
					phone2: z.string().nullish(),
					phone2Type: z.string().nullish(),
					phone3: z.string().nullish(),
					phone3Type: z.string().nullish(),
					fax: z.string().nullish(),
					faxType: z.string().nullish(),
				})
				.nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'volunteerOpportunities.get': z.strictObject({ id: segment }),
	'volunteerOpportunities.delete': z.strictObject({ id: segment }),
	'volunteerOpportunities.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				sysUserAccountId: identifier.nullish(),
				contactId: identifier.nullish(),
				eventId: identifier.nullish(),
				ngEventId: identifier.nullish(),
				categories: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
				name: z.string(),
				description: z.string().nullish(),
				startDate: z.string(),
				endDate: z.string(),
				maxVolunteers: z.number().nullish(),
				mileageEnabled: z.boolean().nullish(),
				expensesEnabled: z.boolean().nullish(),
				shiftEnabled: z.boolean().nullish(),
				status: z.string().nullish(),
				availableOnline: z.boolean().nullish(),
				locationName: z.string().nullish(),
				address: z
					.looseObject({
						addressId: identifier.nullish(),
						isPrimaryAddress: z.boolean().nullish(),
						type: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						validAddress: z.boolean().nullish(),
						addressLine1: z.string().nullish(),
						startDate: z.string().nullish(),
						addressLine2: z.string().nullish(),
						endDate: z.string().nullish(),
						addressLine3: z.string().nullish(),
						addressLine4: z.string().nullish(),
						city: z.string().nullish(),
						stateProvince: z
							.looseObject({
								code: z.string().nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						country: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						territory: z.string().nullish(),
						county: z.string().nullish(),
						zipCode: z.string().nullish(),
						zipCodeSuffix: z.string().nullish(),
						phone1: z.string().nullish(),
						phone1Type: z.string().nullish(),
						phone2: z.string().nullish(),
						phone2Type: z.string().nullish(),
						phone3: z.string().nullish(),
						phone3Type: z.string().nullish(),
						fax: z.string().nullish(),
						faxType: z.string().nullish(),
					})
					.nullish(),
				timestamps: z
					.looseObject({
						createdBy: z.string().nullish(),
						createdDateTime: z.string().nullish(),
						lastModifiedBy: z.string().nullish(),
						lastModifiedDateTime: z.string().nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'volunteerOpportunities.pageVolunteers': z.strictObject({
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
		shiftIds: z.array(identifier).optional(),
		groupIds: z.array(identifier).optional(),
		roleIds: z.array(identifier).optional(),
		id: segment,
	}),
	'volunteerOpportunities.addVolunteers': z.strictObject({
		id: segment,
		body: z.strictObject({
			volunteers: z.array(
				z.looseObject({
					accountId: identifier.nullish(),
					shifts: z
						.array(
							z.looseObject({
								shiftId: z.json().nullish(),
								roleIds: z.json().nullish(),
							}),
						)
						.nullish(),
					opportunityRoles: z.array(z.string()).nullish(),
				}),
			),
		}),
	}),
	'volunteerOpportunities.removeVolunteers': z.strictObject({
		id: segment,
		body: z.strictObject({ accountIds: z.array(identifier) }),
	}),
	'volunteerRoles.list': z.strictObject({
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
	}),
	'volunteerRoles.get': z.strictObject({ id: segment }),
	'volunteerRoles.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string(),
			description: z.string().nullish(),
			statusColor: z.string(),
			status: z.string(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'volunteerRoles.delete': z.strictObject({ id: segment }),
	'volunteerRoles.pageVolunteers': z.strictObject({
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
		opportunityIds: z.array(identifier).optional(),
		shiftIds: z.array(identifier).optional(),
		groupIds: z.array(identifier).optional(),
		id: segment,
	}),
	'volunteerShifts.listByOpportunityId': z.strictObject({
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
		occurrenceId: identifier.optional(),
		ngOccurrenceId: identifier.optional(),
		opportunityId: segment,
	}),
	'volunteerShifts.create': z.strictObject({
		opportunityId: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			occurrenceId: identifier.nullish(),
			ngOccurrenceId: identifier.nullish(),
			name: z.string(),
			startDate: z.string(),
			endDate: z.string(),
			description: z.string().nullish(),
			timezoneId: identifier.nullish(),
			maxVolunteer: z.number().nullish(),
			locationName: z.string().nullish(),
			syncLocation: z.boolean().nullish(),
			address: z
				.looseObject({
					addressId: identifier.nullish(),
					isPrimaryAddress: z.boolean().nullish(),
					type: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					validAddress: z.boolean().nullish(),
					addressLine1: z.string().nullish(),
					startDate: z.string().nullish(),
					addressLine2: z.string().nullish(),
					endDate: z.string().nullish(),
					addressLine3: z.string().nullish(),
					addressLine4: z.string().nullish(),
					city: z.string().nullish(),
					stateProvince: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					country: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					territory: z.string().nullish(),
					county: z.string().nullish(),
					zipCode: z.string().nullish(),
					zipCodeSuffix: z.string().nullish(),
					phone1: z.string().nullish(),
					phone1Type: z.string().nullish(),
					phone2: z.string().nullish(),
					phone2Type: z.string().nullish(),
					phone3: z.string().nullish(),
					phone3Type: z.string().nullish(),
					fax: z.string().nullish(),
					faxType: z.string().nullish(),
				})
				.nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'volunteerShifts.get': z.strictObject({
		opportunityId: segment,
		shiftId: segment,
	}),
	'volunteerShifts.delete': z.strictObject({
		opportunityId: segment,
		shiftId: segment,
	}),
	'volunteerShifts.update': z.strictObject({
		opportunityId: segment,
		shiftId: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				occurrenceId: identifier.nullish(),
				ngOccurrenceId: identifier.nullish(),
				name: z.string(),
				startDate: z.string(),
				endDate: z.string(),
				description: z.string().nullish(),
				timezoneId: identifier.nullish(),
				maxVolunteer: z.number().nullish(),
				locationName: z.string().nullish(),
				syncLocation: z.boolean().nullish(),
				address: z
					.looseObject({
						addressId: identifier.nullish(),
						isPrimaryAddress: z.boolean().nullish(),
						type: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						validAddress: z.boolean().nullish(),
						addressLine1: z.string().nullish(),
						startDate: z.string().nullish(),
						addressLine2: z.string().nullish(),
						endDate: z.string().nullish(),
						addressLine3: z.string().nullish(),
						addressLine4: z.string().nullish(),
						city: z.string().nullish(),
						stateProvince: z
							.looseObject({
								code: z.string().nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						country: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						territory: z.string().nullish(),
						county: z.string().nullish(),
						zipCode: z.string().nullish(),
						zipCodeSuffix: z.string().nullish(),
						phone1: z.string().nullish(),
						phone1Type: z.string().nullish(),
						phone2: z.string().nullish(),
						phone2Type: z.string().nullish(),
						phone3: z.string().nullish(),
						phone3Type: z.string().nullish(),
						fax: z.string().nullish(),
						faxType: z.string().nullish(),
					})
					.nullish(),
				timestamps: z
					.looseObject({
						createdBy: z.string().nullish(),
						createdDateTime: z.string().nullish(),
						lastModifiedBy: z.string().nullish(),
						lastModifiedDateTime: z.string().nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'volunteerShifts.pageVolunteers': z.strictObject({
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
		groupIds: z.array(identifier).optional(),
		roleIds: z.array(identifier).optional(),
		opportunityId: segment,
		id: segment,
	}),
	'volunteerShifts.addVolunteers': z.strictObject({
		opportunityId: segment,
		id: segment,
		body: z.strictObject({
			volunteers: z
				.array(
					z.looseObject({
						accountId: identifier.nullish(),
						shiftRoles: z.array(z.string()).nullish(),
						opportunityRoles: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'volunteerShifts.removeVolunteers': z.strictObject({
		opportunityId: segment,
		id: segment,
		body: z.strictObject({ accountIds: z.array(identifier) }),
	}),
	'volunteerTimeSheets.list': z.strictObject({
		pageSize: z.number().optional(),
		currentPage: z.number().optional(),
		ids: z.string().optional(),
		accountIds: z.string().optional(),
		projectIds: z.string().optional(),
		volunteerGroups: z.string().optional(),
		roleIds: z.string().optional(),
		shiftIds: z.string().optional(),
		statusList: z.array(z.string()).optional(),
	}),
	'volunteerTimeSheets.get': z.strictObject({ id: segment }),
	'volunteerTimeSheets.delete': z.strictObject({ id: segment }),
	'volunteerTimeSheets.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				id: identifier.nullish(),
				accountId: identifier,
				projectId: identifier.nullish(),
				weekOf: z.string(),
				timeSheetItems: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							timeSheetId: identifier.nullish(),
							shiftId: identifier.nullish(),
							roleId: identifier.nullish(),
							date: z.string().nullish(),
							hours: z.number().nullish(),
							expenses: z.number().nullish(),
							mileages: z.number().nullish(),
							timestamps: z
								.looseObject({
									createdBy: z.string().nullish(),
									createdDateTime: z.string().nullish(),
									lastModifiedBy: z.string().nullish(),
									lastModifiedDateTime: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				status: z.string(),
				totalHours: z.number().nullish(),
				totalExpenses: z.number().nullish(),
				totalMileages: z.number().nullish(),
				approvalDatetime: z.string().nullish(),
				approvalBy: z.string().nullish(),
				timestamps: z
					.looseObject({
						createdBy: z.string().nullish(),
						createdDateTime: z.string().nullish(),
						lastModifiedBy: z.string().nullish(),
						lastModifiedDateTime: z.string().nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'customObjects.get': z.strictObject({ idOrApiAlias: segment }),
	'customObjects.delete': z.strictObject({ idOrApiAlias: segment }),
	'customObjects.update': z.strictObject({
		idOrApiAlias: segment,
		body: z
			.strictObject({
				objectLabel: z.string().nullish(),
				objectDescription: z.string().nullish(),
				allowActivity: z.boolean().nullish(),
				allowReport: z.boolean().nullish(),
				addToNavigation: z.boolean().nullish(),
				createWebhook: z.string().nullish(),
				updateWebhook: z.string().nullish(),
				deleteWebhook: z.string().nullish(),
				isActive: z.boolean().nullish(),
			})
			.partial(),
	}),
	'customObjects.list': z.strictObject({
		currentPage: z.number().optional(),
		pageSize: z.number().optional(),
	}),
	'customObjects.create': z.strictObject({
		body: z.strictObject({
			objectLabel: z.string().nullish(),
			objectDescription: z.string().nullish(),
			allowActivity: z.boolean().nullish(),
			allowReport: z.boolean().nullish(),
			addToNavigation: z.boolean().nullish(),
			createWebhook: z.string().nullish(),
			updateWebhook: z.string().nullish(),
			deleteWebhook: z.string().nullish(),
			objectRecordName: z.string().nullish(),
			objectRecordDataType: z.string().nullish(),
			objectRecordStartNumber: z.number().nullish(),
			objectRecordDisplayFormat: z.string().nullish(),
		}),
	}),
	'customObjects.statusUpdate': z.strictObject({
		idOrApiAlias: segment,
		body: z.strictObject({ isActive: z.boolean().nullish() }),
	}),
	'customObjects.emailNotification': z.strictObject({
		idOrApiAlias: segment,
		body: z.strictObject({
			notificationType: z.string().nullish(),
			enable: z.boolean().nullish(),
		}),
	}),
	'customObjectFields.get': z.strictObject({
		idOrApiAlias: segment,
		fieldAlias: segment,
	}),
	'customObjectFields.delete': z.strictObject({
		idOrApiAlias: segment,
		fieldAlias: segment,
	}),
	'customObjectFields.update': z.strictObject({
		idOrApiAlias: segment,
		fieldAlias: segment,
		body: z
			.strictObject({
				fieldLabel: z.string().nullish(),
				fieldDescription: z.string().nullish(),
				fieldHelpText: z.string().nullish(),
				isInternal: z.boolean().nullish(),
				autoNumberAttribute: z
					.looseObject({
						startingNumber: z.number().nullish(),
						displayFormat: z.string().nullish(),
					})
					.nullish(),
				formulaAttribute: z
					.looseObject({
						returnDataType: z.string().nullish(),
						returnDataDecimalLength: z.number().nullish(),
						emptyFieldTreatAs: z.string().nullish(),
						formulaExpression: z.string().nullish(),
					})
					.nullish(),
				masterDetailAttribute: z
					.looseObject({
						relatedObjectApiName: z.string().nullish(),
						reparentAllow: z.boolean().nullish(),
						relationFilter: z
							.looseObject({
								active: z.boolean().nullish(),
								errorMessage: z.string().nullish(),
								lookupWindowText: z.string().nullish(),
								filterCriteria: z
									.array(
										z.looseObject({
											criteriaField: z.json().nullish(),
											operator: z.json().nullish(),
											type: z.json().nullish(),
											searchField: z.json().nullish(),
											searchValue: z.json().nullish(),
											groupId: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						addSystemRelatedList: z.boolean().nullish(),
						relatedListLabel: z.string().nullish(),
						deleteAction: z.string().nullish(),
					})
					.nullish(),
				lookupAttribute: z
					.looseObject({
						relatedObjectApiName: z.string().nullish(),
						reparentAllow: z.boolean().nullish(),
						relationFilter: z
							.looseObject({
								active: z.boolean().nullish(),
								errorMessage: z.string().nullish(),
								lookupWindowText: z.string().nullish(),
								filterCriteria: z
									.array(
										z.looseObject({
											criteriaField: z.json().nullish(),
											operator: z.json().nullish(),
											type: z.json().nullish(),
											searchField: z.json().nullish(),
											searchValue: z.json().nullish(),
											groupId: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						addSystemRelatedList: z.boolean().nullish(),
						relatedListLabel: z.string().nullish(),
					})
					.nullish(),
				textAttribute: z
					.looseObject({
						defaultValue: z.string().nullish(),
						isRequired: z.boolean().nullish(),
						isUnique: z.boolean().nullish(),
						length: z.number().nullish(),
					})
					.nullish(),
				numberAttribute: z
					.looseObject({
						defaultValue: z.string().nullish(),
						isRequired: z.boolean().nullish(),
						length: z.number().nullish(),
						decimalLength: z.number().nullish(),
						isUnique: z.boolean().nullish(),
						displayFormat: z.string().nullish(),
					})
					.nullish(),
				percentAttribute: z
					.looseObject({
						defaultValue: z.string().nullish(),
						isRequired: z.boolean().nullish(),
						length: z.number().nullish(),
						decimalLength: z.number().nullish(),
					})
					.nullish(),
				emailAttribute: z
					.looseObject({
						defaultValue: z.string().nullish(),
						isRequired: z.boolean().nullish(),
					})
					.nullish(),
				phoneAttribute: z
					.looseObject({
						defaultValue: z.string().nullish(),
						isRequired: z.boolean().nullish(),
					})
					.nullish(),
				urlAttribute: z
					.looseObject({
						defaultValue: z.string().nullish(),
						isRequired: z.boolean().nullish(),
					})
					.nullish(),
				textareaShortAttribute: z
					.looseObject({
						defaultValue: z.string().nullish(),
						isRequired: z.boolean().nullish(),
						length: z.number().nullish(),
					})
					.nullish(),
				textareaAttribute: z
					.looseObject({
						defaultValue: z.string().nullish(),
						isRequired: z.boolean().nullish(),
						length: z.number().nullish(),
					})
					.nullish(),
				dateAttribute: z
					.looseObject({
						defaultValue: z.string().nullish(),
						isRequired: z.boolean().nullish(),
						displayFormat: z.string().nullish(),
					})
					.nullish(),
				dateTimeAttribute: z
					.looseObject({
						defaultValue: z.string().nullish(),
						isRequired: z.boolean().nullish(),
						displayFormat: z.string().nullish(),
					})
					.nullish(),
				checkboxSingleAttribute: z
					.looseObject({ isRequired: z.boolean().nullish() })
					.nullish(),
				checkboxAttribute: z
					.looseObject({
						isRequired: z.boolean().nullish(),
						fieldOptionValues: z
							.array(
								z.looseObject({
									optionId: identifier.nullish(),
									optionValue: z.string().nullish(),
									sequence: z.number().nullish(),
									isActive: z.boolean().nullish(),
									isDefault: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				dropdownAttribute: z
					.looseObject({
						isRequired: z.boolean().nullish(),
						fieldOptionValues: z
							.array(
								z.looseObject({
									optionId: identifier.nullish(),
									optionValue: z.string().nullish(),
									sequence: z.number().nullish(),
									isActive: z.boolean().nullish(),
									isDefault: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				radioAttribute: z
					.looseObject({
						isRequired: z.boolean().nullish(),
						fieldOptionValues: z
							.array(
								z.looseObject({
									optionId: identifier.nullish(),
									optionValue: z.string().nullish(),
									sequence: z.number().nullish(),
									isActive: z.boolean().nullish(),
									isDefault: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				fileAttribute: z
					.looseObject({
						isRequired: z.boolean().nullish(),
						maxFileSize: z.number().nullish(),
						allowFileTypes: z.string().nullish(),
						availableToPublic: z.boolean().nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'customObjectFields.list': z.strictObject({
		currentPage: z.number().optional(),
		pageSize: z.number().optional(),
		idOrApiAlias: segment,
	}),
	'customObjectFields.create': z.strictObject({
		idOrApiAlias: segment,
		body: z.strictObject({
			fieldLabel: z.string().nullish(),
			fieldDataType: z.string().nullish(),
			fieldDescription: z.string().nullish(),
			fieldHelpText: z.string().nullish(),
			isInternal: z.boolean().nullish(),
			autoNumberAttribute: z
				.looseObject({
					startingNumber: z.number().nullish(),
					displayFormat: z.string().nullish(),
				})
				.nullish(),
			formulaAttribute: z
				.looseObject({
					returnDataType: z.string().nullish(),
					returnDataDecimalLength: z.number().nullish(),
					emptyFieldTreatAs: z.string().nullish(),
					formulaExpression: z.string().nullish(),
				})
				.nullish(),
			masterDetailAttribute: z
				.looseObject({
					relatedObjectApiName: z.string().nullish(),
					reparentAllow: z.boolean().nullish(),
					relationFilter: z
						.looseObject({
							active: z.boolean().nullish(),
							errorMessage: z.string().nullish(),
							lookupWindowText: z.string().nullish(),
							filterCriteria: z
								.array(
									z.looseObject({
										criteriaField: z.json().nullish(),
										operator: z.json().nullish(),
										type: z.json().nullish(),
										searchField: z.json().nullish(),
										searchValue: z.json().nullish(),
										groupId: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					addSystemRelatedList: z.boolean().nullish(),
					relatedListLabel: z.string().nullish(),
					deleteAction: z.string().nullish(),
				})
				.nullish(),
			lookupAttribute: z
				.looseObject({
					relatedObjectApiName: z.string().nullish(),
					reparentAllow: z.boolean().nullish(),
					relationFilter: z
						.looseObject({
							active: z.boolean().nullish(),
							errorMessage: z.string().nullish(),
							lookupWindowText: z.string().nullish(),
							filterCriteria: z
								.array(
									z.looseObject({
										criteriaField: z.json().nullish(),
										operator: z.json().nullish(),
										type: z.json().nullish(),
										searchField: z.json().nullish(),
										searchValue: z.json().nullish(),
										groupId: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					addSystemRelatedList: z.boolean().nullish(),
					relatedListLabel: z.string().nullish(),
				})
				.nullish(),
			textAttribute: z
				.looseObject({
					defaultValue: z.string().nullish(),
					isRequired: z.boolean().nullish(),
					isUnique: z.boolean().nullish(),
					length: z.number().nullish(),
				})
				.nullish(),
			numberAttribute: z
				.looseObject({
					defaultValue: z.string().nullish(),
					isRequired: z.boolean().nullish(),
					length: z.number().nullish(),
					decimalLength: z.number().nullish(),
					isUnique: z.boolean().nullish(),
					displayFormat: z.string().nullish(),
				})
				.nullish(),
			percentAttribute: z
				.looseObject({
					defaultValue: z.string().nullish(),
					isRequired: z.boolean().nullish(),
					length: z.number().nullish(),
					decimalLength: z.number().nullish(),
				})
				.nullish(),
			emailAttribute: z
				.looseObject({
					defaultValue: z.string().nullish(),
					isRequired: z.boolean().nullish(),
				})
				.nullish(),
			phoneAttribute: z
				.looseObject({
					defaultValue: z.string().nullish(),
					isRequired: z.boolean().nullish(),
				})
				.nullish(),
			urlAttribute: z
				.looseObject({
					defaultValue: z.string().nullish(),
					isRequired: z.boolean().nullish(),
				})
				.nullish(),
			textareaShortAttribute: z
				.looseObject({
					defaultValue: z.string().nullish(),
					isRequired: z.boolean().nullish(),
					length: z.number().nullish(),
				})
				.nullish(),
			textareaAttribute: z
				.looseObject({
					defaultValue: z.string().nullish(),
					isRequired: z.boolean().nullish(),
					length: z.number().nullish(),
				})
				.nullish(),
			dateAttribute: z
				.looseObject({
					defaultValue: z.string().nullish(),
					isRequired: z.boolean().nullish(),
					displayFormat: z.string().nullish(),
				})
				.nullish(),
			dateTimeAttribute: z
				.looseObject({
					defaultValue: z.string().nullish(),
					isRequired: z.boolean().nullish(),
					displayFormat: z.string().nullish(),
				})
				.nullish(),
			checkboxSingleAttribute: z
				.looseObject({ isRequired: z.boolean().nullish() })
				.nullish(),
			checkboxAttribute: z
				.looseObject({
					isRequired: z.boolean().nullish(),
					fieldOptionValues: z
						.array(
							z.looseObject({
								optionId: identifier.nullish(),
								optionValue: z.string().nullish(),
								sequence: z.number().nullish(),
								isActive: z.boolean().nullish(),
								isDefault: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			dropdownAttribute: z
				.looseObject({
					isRequired: z.boolean().nullish(),
					fieldOptionValues: z
						.array(
							z.looseObject({
								optionId: identifier.nullish(),
								optionValue: z.string().nullish(),
								sequence: z.number().nullish(),
								isActive: z.boolean().nullish(),
								isDefault: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			radioAttribute: z
				.looseObject({
					isRequired: z.boolean().nullish(),
					fieldOptionValues: z
						.array(
							z.looseObject({
								optionId: identifier.nullish(),
								optionValue: z.string().nullish(),
								sequence: z.number().nullish(),
								isActive: z.boolean().nullish(),
								isDefault: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			fileAttribute: z
				.looseObject({
					isRequired: z.boolean().nullish(),
					maxFileSize: z.number().nullish(),
					allowFileTypes: z.string().nullish(),
					availableToPublic: z.boolean().nullish(),
				})
				.nullish(),
		}),
	}),
	'customObjectFields.masterDetailObjects': z.strictObject({
		idOrApiAlias: segment,
	}),
	'customObjectFields.lookupObjects': z.strictObject({}),
	'customObjectFormLayouts.get': z.strictObject({
		apiAlias: segment,
		id: segment,
	}),
	'customObjectFormLayouts.delete': z.strictObject({
		apiAlias: segment,
		id: segment,
	}),
	'customObjectFormLayouts.update': z.strictObject({
		apiAlias: segment,
		id: segment,
		body: z
			.strictObject({
				layoutName: z.string().nullish(),
				isDefault: z.boolean().nullish(),
				formFields: z
					.looseObject({
						layoutField: z
							.array(
								z.looseObject({
									objectApiName: z.string().nullish(),
									fieldApiName: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				childTables: z
					.looseObject({
						customObjectRelation: z
							.array(
								z.looseObject({
									objectApiName: z.string().nullish(),
									objectLabel: z.string().nullish(),
									relationId: identifier.nullish(),
									relateListLabel: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'customObjectFormLayouts.list': z.strictObject({
		currentPage: z.number().optional(),
		pageSize: z.number().optional(),
		apiAlias: segment,
	}),
	'customObjectFormLayouts.create': z.strictObject({
		apiAlias: segment,
		body: z.strictObject({
			layoutName: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			formFields: z
				.looseObject({
					layoutField: z
						.array(
							z.looseObject({
								objectApiName: z.string().nullish(),
								fieldApiName: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			childTables: z
				.looseObject({
					customObjectRelation: z
						.array(
							z.looseObject({
								objectApiName: z.string().nullish(),
								objectLabel: z.string().nullish(),
								relationId: identifier.nullish(),
								relateListLabel: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'customObjectListLayouts.get': z.strictObject({
		apiAlias: segment,
		id: segment,
	}),
	'customObjectListLayouts.delete': z.strictObject({
		apiAlias: segment,
		id: segment,
	}),
	'customObjectListLayouts.update': z.strictObject({
		apiAlias: segment,
		id: segment,
		body: z
			.strictObject({
				layoutName: z.string().nullish(),
				isDefault: z.boolean().nullish(),
				searchCriteriaFields: z
					.looseObject({
						layoutField: z
							.array(
								z.looseObject({
									objectApiName: z.string().nullish(),
									fieldApiName: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				listFields: z
					.looseObject({
						layoutField: z
							.array(
								z.looseObject({
									objectApiName: z.string().nullish(),
									fieldApiName: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.partial(),
	}),
	'customObjectListLayouts.list': z.strictObject({
		currentPage: z.number().optional(),
		pageSize: z.number().optional(),
		apiAlias: segment,
	}),
	'customObjectListLayouts.create': z.strictObject({
		apiAlias: segment,
		body: z.strictObject({
			layoutName: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			searchCriteriaFields: z
				.looseObject({
					layoutField: z
						.array(
							z.looseObject({
								objectApiName: z.string().nullish(),
								fieldApiName: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			listFields: z
				.looseObject({
					layoutField: z
						.array(
							z.looseObject({
								objectApiName: z.string().nullish(),
								fieldApiName: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'customObjectRecords.get': z.strictObject({
		idOrApiAlias: segment,
		id: segment,
	}),
	'customObjectRecords.delete': z.strictObject({
		idOrApiAlias: segment,
		id: segment,
	}),
	'customObjectRecords.update': z.strictObject({
		idOrApiAlias: segment,
		id: segment,
		body: z
			.strictObject({
				nameValuePair: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.string().nullish(),
							dateFormat: z.string().nullish(),
							optionValues: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.partial(),
	}),
	'customObjectRecords.create': z.strictObject({
		idOrApiAlias: segment,
		body: z.strictObject({
			nameValuePair: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
						dateFormat: z.string().nullish(),
						optionValues: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'customObjectRecords.list': z.strictObject({
		idOrApiAlias: segment,
		body: z.strictObject({
			searchCriteriaList: z
				.array(
					z.looseObject({
						criteriaField: z.string().nullish(),
						operator: z.string().nullish(),
						value: z.string().nullish(),
						valueList: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
			outputColumnList: z.array(z.string()).nullish(),
			pageParam: z
				.looseObject({
					currentPage: z.number().nullish(),
					pageSize: z.number().nullish(),
					sortColumn: z.string().nullish(),
					sortDirection: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'customObjectRelations.listRelations': z.strictObject({ apiAlias: segment }),
	'customObjectValidators.get': z.strictObject({
		idOrApiAlias: segment,
		id: segment,
	}),
	'customObjectValidators.delete': z.strictObject({
		idOrApiAlias: segment,
		id: segment,
	}),
	'customObjectValidators.update': z.strictObject({
		idOrApiAlias: segment,
		id: segment,
		body: z
			.strictObject({
				validatorName: z.string().nullish(),
				errorMessage: z.string().nullish(),
				description: z.string().nullish(),
				validatorExpression: z.string().nullish(),
				isActive: z.boolean().nullish(),
			})
			.partial(),
	}),
	'customObjectValidators.list': z.strictObject({
		currentPage: z.number().optional(),
		pageSize: z.number().optional(),
		idOrApiAlias: segment,
	}),
	'customObjectValidators.create': z.strictObject({
		idOrApiAlias: segment,
		body: z.strictObject({
			validatorName: z.string().nullish(),
			errorMessage: z.string().nullish(),
			description: z.string().nullish(),
			validatorExpression: z.string().nullish(),
			isActive: z.boolean().nullish(),
		}),
	}),
	'households.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string(),
			salutation: z.string().nullish(),
			contacts: z.array(
				z.looseObject({
					accountId: identifier,
					relationType: z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
					isPrimaryHouseHoldContact: z.boolean().nullish(),
					confirmDelete: z.boolean().nullish(),
				}),
			),
		}),
	}),
	'households.delete': z.strictObject({ id: segment }),
	'households.create': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string(),
			salutation: z.string().nullish(),
			contacts: z.array(
				z.looseObject({
					accountId: identifier,
					relationType: z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
					isPrimaryHouseHoldContact: z.boolean().nullish(),
					confirmDelete: z.boolean().nullish(),
				}),
			),
		}),
	}),
	'households.listRelationTypes': z.strictObject({
		relationTypeCategory: z.string(),
	}),
	'households.listHousehold': z.strictObject({
		householdId: identifier.optional(),
		accountId: identifier.optional(),
	}),
	'accounts.deleteContact': z.strictObject({ id: segment, contactId: segment }),
	'customFields.deleteGroup': z.strictObject({ groupId: segment }),
	'customFields.updateGroup': z.strictObject({
		groupId: segment,
		body: z.strictObject({
			id: identifier.nullish(),
			displayName: z.string(),
			description: z.string().nullish(),
		}),
	}),
	'volunteerGroups.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			description: z.string().nullish(),
			totalVolunteers: z.number().nullish(),
			hours: z.number().nullish(),
			expenses: z.number().nullish(),
			mileages: z.number().nullish(),
		}),
	}),
	'volunteerRoles.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			description: z.string().nullish(),
			statusColor: z.string(),
			status: z.string(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'volunteerTimeSheets.create': z.strictObject({
		body: z.strictObject({
			accountId: identifier,
			projectId: identifier.nullish(),
			weekOf: z.string(),
			timeSheetItems: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						timeSheetId: identifier.nullish(),
						shiftId: identifier.nullish(),
						roleId: identifier.nullish(),
						date: z.string().nullish(),
						hours: z.number().nullish(),
						expenses: z.number().nullish(),
						mileages: z.number().nullish(),
						timestamps: z
							.looseObject({
								createdBy: z.string().nullish(),
								createdDateTime: z.string().nullish(),
								lastModifiedBy: z.string().nullish(),
								lastModifiedDateTime: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			status: z.string(),
			totalHours: z.number().nullish(),
			totalExpenses: z.number().nullish(),
			totalMileages: z.number().nullish(),
			approvalDatetime: z.string().nullish(),
			approvalBy: z.string().nullish(),
			timestamps: z
				.looseObject({
					createdBy: z.string().nullish(),
					createdDateTime: z.string().nullish(),
					lastModifiedBy: z.string().nullish(),
					lastModifiedDateTime: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'accounts.createWithEmail': z.strictObject({
		body: z.strictObject({
			individualAccount: z
				.looseObject({
					accountId: identifier.nullish(),
					noSolicitation: z.boolean().nullish(),
					login: z
						.looseObject({
							username: z.string().nullish(),
							password: z.string().nullish(),
						})
						.nullish(),
					url: z.string().nullish(),
					timestamps: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdDateTime: z.string().nullish(),
							lastModifiedBy: z.string().nullish(),
							lastModifiedDateTime: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							email: z.string().nullish(),
							phone: z.string().nullish(),
							mail: z.string().nullish(),
							sms: z.string().nullish(),
							dataSharing: z.string().nullish(),
						})
						.nullish(),
					accountCustomFields: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								name: z.string().nullish(),
								optionValues: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
					source: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					primaryContact: z
						.looseObject({
							accountId: identifier.nullish(),
							contactId: identifier.nullish(),
							firstName: z.string().nullish(),
							middleName: z.string().nullish(),
							lastName: z.string().nullish(),
							prefix: z.string().nullish(),
							suffix: z.string().nullish(),
							salutation: z.string().nullish(),
							preferredName: z.string().nullish(),
							dob: z
								.looseObject({
									day: z.string().nullish(),
									month: z.string().nullish(),
									year: z.string().nullish(),
								})
								.nullish(),
							gender: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							email1: z.string().nullish(),
							email2: z.string().nullish(),
							email3: z.string().nullish(),
							deceased: z.boolean().nullish(),
							department: z.string().nullish(),
							title: z.string().nullish(),
							primaryContact: z.boolean().nullish(),
							currentEmployer: z.boolean().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							addresses: z
								.array(
									z.looseObject({
										addressId: z.json().nullish(),
										isPrimaryAddress: z.json().nullish(),
										type: z.json().nullish(),
										validAddress: z.json().nullish(),
										addressLine1: z.json().nullish(),
										startDate: z.json().nullish(),
										addressLine2: z.json().nullish(),
										endDate: z.json().nullish(),
										addressLine3: z.json().nullish(),
										addressLine4: z.json().nullish(),
										city: z.json().nullish(),
										stateProvince: z.json().nullish(),
										country: z.json().nullish(),
										territory: z.json().nullish(),
										county: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										phone1: z.json().nullish(),
										phone1Type: z.json().nullish(),
										phone2: z.json().nullish(),
										phone2Type: z.json().nullish(),
										phone3: z.json().nullish(),
										phone3Type: z.json().nullish(),
										fax: z.json().nullish(),
										faxType: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					sendSystemEmail: z.boolean().nullish(),
					email1OptOut: z.boolean().nullish(),
					origin: z
						.looseObject({
							originDetail: z.string().nullish(),
							originCategory: z.string().nullish(),
						})
						.nullish(),
					sendTextOptIn: z.boolean().nullish(),
					smsNumber: z.string().nullish(),
					company: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					facebookPage: z.string().nullish(),
					twitterPage: z.string().nullish(),
					individualTypes: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							}),
						)
						.nullish(),
					roleVoList: z
						.array(
							z.looseObject({
								id: identifier,
								name: z.string().nullish(),
								description: z.string().nullish(),
								color: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			companyAccount: z
				.looseObject({
					accountId: identifier.nullish(),
					noSolicitation: z.boolean().nullish(),
					login: z
						.looseObject({
							username: z.string().nullish(),
							password: z.string().nullish(),
						})
						.nullish(),
					url: z.string().nullish(),
					timestamps: z
						.looseObject({
							createdBy: z.string().nullish(),
							createdDateTime: z.string().nullish(),
							lastModifiedBy: z.string().nullish(),
							lastModifiedDateTime: z.string().nullish(),
						})
						.nullish(),
					consent: z
						.looseObject({
							email: z.string().nullish(),
							phone: z.string().nullish(),
							mail: z.string().nullish(),
							sms: z.string().nullish(),
							dataSharing: z.string().nullish(),
						})
						.nullish(),
					accountCustomFields: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								value: z.string().nullish(),
								name: z.string().nullish(),
								optionValues: z.array(z.json()).nullish(),
							}),
						)
						.nullish(),
					source: z
						.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					primaryContact: z
						.looseObject({
							accountId: identifier.nullish(),
							contactId: identifier.nullish(),
							firstName: z.string().nullish(),
							middleName: z.string().nullish(),
							lastName: z.string().nullish(),
							prefix: z.string().nullish(),
							suffix: z.string().nullish(),
							salutation: z.string().nullish(),
							preferredName: z.string().nullish(),
							dob: z
								.looseObject({
									day: z.string().nullish(),
									month: z.string().nullish(),
									year: z.string().nullish(),
								})
								.nullish(),
							gender: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							email1: z.string().nullish(),
							email2: z.string().nullish(),
							email3: z.string().nullish(),
							deceased: z.boolean().nullish(),
							department: z.string().nullish(),
							title: z.string().nullish(),
							primaryContact: z.boolean().nullish(),
							currentEmployer: z.boolean().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							addresses: z
								.array(
									z.looseObject({
										addressId: z.json().nullish(),
										isPrimaryAddress: z.json().nullish(),
										type: z.json().nullish(),
										validAddress: z.json().nullish(),
										addressLine1: z.json().nullish(),
										startDate: z.json().nullish(),
										addressLine2: z.json().nullish(),
										endDate: z.json().nullish(),
										addressLine3: z.json().nullish(),
										addressLine4: z.json().nullish(),
										city: z.json().nullish(),
										stateProvince: z.json().nullish(),
										country: z.json().nullish(),
										territory: z.json().nullish(),
										county: z.json().nullish(),
										zipCode: z.json().nullish(),
										zipCodeSuffix: z.json().nullish(),
										phone1: z.json().nullish(),
										phone1Type: z.json().nullish(),
										phone2: z.json().nullish(),
										phone2Type: z.json().nullish(),
										phone3: z.json().nullish(),
										phone3Type: z.json().nullish(),
										fax: z.json().nullish(),
										faxType: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					sendSystemEmail: z.boolean().nullish(),
					email1OptOut: z.boolean().nullish(),
					origin: z
						.looseObject({
							originDetail: z.string().nullish(),
							originCategory: z.string().nullish(),
						})
						.nullish(),
					sendTextOptIn: z.boolean().nullish(),
					smsNumber: z.string().nullish(),
					name: z.string(),
					primaryContactAccountId: identifier.nullish(),
					companyTypes: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								status: z.string().nullish(),
							}),
						)
						.nullish(),
					shippingAddresses: z
						.array(
							z.looseObject({
								addressId: identifier.nullish(),
								shippingCompanyName: z.string().nullish(),
								shippingDeliverTo: z.string().nullish(),
								type: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									})
									.nullish(),
								addressLine1: z.string().nullish(),
								addressLine2: z.string().nullish(),
								addressLine3: z.string().nullish(),
								addressLine4: z.string().nullish(),
								city: z.string().nullish(),
								stateProvince: z
									.looseObject({
										code: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									})
									.nullish(),
								country: z
									.looseObject({
										id: z.json().nullish(),
										name: z.json().nullish(),
										status: z.json().nullish(),
									})
									.nullish(),
								territory: z.string().nullish(),
								county: z.string().nullish(),
								zipCode: z.string().nullish(),
								zipCodeSuffix: z.string().nullish(),
								phone1: z.string().nullish(),
								phone1Type: z.string().nullish(),
								phone2: z.string().nullish(),
								phone2Type: z.string().nullish(),
								phone3: z.string().nullish(),
								phone3Type: z.string().nullish(),
								fax: z.string().nullish(),
								faxType: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'campaigns.createActive': z.strictObject({
		body: z.strictObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			code: z.string().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			fund: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			purpose: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			parentCampaign: z
				.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			pageContent: z.string().nullish(),
			status: z.string().nullish(),
			goal: z.number().nullish(),
			campaignPageUrl: z.string().nullish(),
			donationFormUrl: z.string().nullish(),
			statistics: z
				.looseObject({
					donationCount: z.number().nullish(),
					donationAmount: z.number().nullish(),
					pledgeCount: z.number().nullish(),
					pledgeAmount: z.number().nullish(),
					eventRegistrationCount: z.number().nullish(),
					eventRegistrationAmount: z.number().nullish(),
					grandTotal: z.number().nullish(),
				})
				.nullish(),
			socialFundraising: z
				.looseObject({
					enabled: z.boolean().nullish(),
					fundraisersCount: z.number().nullish(),
					createFundraiserUrl: z.string().nullish(),
					fundraiserListUrl: z.string().nullish(),
					fundraisingPageContent: z.string().nullish(),
					statistics: z
						.looseObject({
							donationCount: z.number().nullish(),
							donationAmount: z.number().nullish(),
							pledgeCount: z.number().nullish(),
							pledgeAmount: z.number().nullish(),
							eventRegistrationCount: z.number().nullish(),
							eventRegistrationAmount: z.number().nullish(),
							grandTotal: z.number().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			craInfo: z
				.looseObject({
					advantageAmount: z.number().nullish(),
					advantageDescription: z.string().nullish(),
				})
				.nullish(),
			taxDeductibleInfo: z
				.looseObject({
					nonDeductibleAmount: z.number().nullish(),
					nonDeductibleDescription: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
};
export const neoncrmEndpointOutputSchemas = {
	'accounts.list': z.looseObject({
		accounts: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'accounts.create': z.looseObject({ id: identifier.nullish() }).nullable(),
	'accounts.link': z
		.looseObject({ accountId: identifier.nullish() })
		.nullable(),
	'accounts.search': z
		.looseObject({
			searchResults: z.array(z.json()),
			pagination: map.nullish(),
		})
		.nullable(),
	'accounts.outputFields': z.looseObject({
		standardFields: z.array(z.json()).nullish(),
		customFields: z.array(z.json()).nullish(),
	}),
	'accounts.searchFields': z.looseObject({
		standardFields: z.array(z.json()),
		customFields: z.array(z.json()).nullish(),
	}),
	'accounts.unlink': z
		.looseObject({ accountId: identifier.nullish() })
		.nullable(),
	'windfall.deleteWindfallAll': map.nullable(),
	'accounts.get': z.looseObject({
		individualAccount: z
			.looseObject({
				accountId: z.json().nullish(),
				noSolicitation: z.json().nullish(),
				login: z.json().nullish(),
				url: z.json().nullish(),
				timestamps: z.json().nullish(),
				consent: z.json().nullish(),
				accountCustomFields: z.json().nullish(),
				source: z.json().nullish(),
				primaryContact: z.json().nullish(),
				sendSystemEmail: z.json().nullish(),
				email1OptOut: z.json().nullish(),
				origin: z.json().nullish(),
				accountCurrentMembershipStatus: z.json().nullish(),
				generosityIndicator: z.json().nullish(),
				sendTextOptIn: z.json().nullish(),
				smsNumber: z.json().nullish(),
				company: z.json().nullish(),
				facebookPage: z.json().nullish(),
				twitterPage: z.json().nullish(),
				individualTypes: z.json().nullish(),
				roleVoList: z.json().nullish(),
			})
			.nullish(),
		companyAccount: z
			.looseObject({
				accountId: z.json().nullish(),
				noSolicitation: z.json().nullish(),
				login: z.json().nullish(),
				url: z.json().nullish(),
				timestamps: z.json().nullish(),
				consent: z.json().nullish(),
				accountCustomFields: z.json().nullish(),
				source: z.json().nullish(),
				primaryContact: z.json().nullish(),
				sendSystemEmail: z.json().nullish(),
				email1OptOut: z.json().nullish(),
				origin: z.json().nullish(),
				accountCurrentMembershipStatus: z.json().nullish(),
				generosityIndicator: z.json().nullish(),
				sendTextOptIn: z.json().nullish(),
				smsNumber: z.json().nullish(),
				name: z.json().nullish(),
				primaryContactAccountId: z.json().nullish(),
				companyTypes: z.json().nullish(),
				shippingAddresses: z.json().nullish(),
			})
			.nullish(),
	}),
	'accounts.update': z
		.looseObject({ accountId: identifier.nullish() })
		.nullable(),
	'accounts.getContacts': z.looseObject({
		contacts: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'accounts.createContact': z
		.looseObject({ id: identifier.nullish(), accountId: identifier.nullish() })
		.nullable(),
	'accounts.getContact': z.looseObject({
		accountId: identifier.nullish(),
		contactId: identifier.nullish(),
		firstName: scalar.nullish(),
		middleName: scalar.nullish(),
		lastName: scalar.nullish(),
		prefix: scalar.nullish(),
		suffix: scalar.nullish(),
		salutation: scalar.nullish(),
		preferredName: scalar.nullish(),
		dob: z
			.looseObject({
				day: z.json().nullish(),
				month: z.json().nullish(),
				year: z.json().nullish(),
			})
			.nullish(),
		gender: z
			.looseObject({
				code: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		email1: scalar.nullish(),
		email2: scalar.nullish(),
		email3: scalar.nullish(),
		deceased: z.union([z.boolean(), numeric]).nullish(),
		department: scalar.nullish(),
		title: scalar.nullish(),
		primaryContact: z.union([z.boolean(), numeric]).nullish(),
		currentEmployer: z.union([z.boolean(), numeric]).nullish(),
		startDate: scalar.nullish(),
		endDate: scalar.nullish(),
		addresses: z.array(z.json()).nullish(),
	}),
	'accounts.patchContact': z
		.looseObject({ accountId: identifier.nullish() })
		.nullable(),
	'accounts.getDonations': z.looseObject({
		donations: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'accounts.getEventRegistrations': z.looseObject({
		eventRegistrations: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'accounts.listMembership': z.looseObject({
		memberships: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'accounts.listOrder': z.looseObject({
		orders: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'accounts.getPledges': z.looseObject({
		pledges: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'windfall.getWindfall': z.looseObject({
		id: identifier.nullish(),
		windfall_id: identifier.nullish(),
		net_worth: numeric.nullish(),
		low_confidence_net_worth: numeric.nullish(),
		high_confidence_net_worth: numeric.nullish(),
		net_worth_last_calculated: scalar.nullish(),
		recent_mover: z.union([z.boolean(), numeric]).nullish(),
		recently_divorced: z.union([z.boolean(), numeric]).nullish(),
		recent_death_in_family: z.union([z.boolean(), numeric]).nullish(),
		political_affiliation: scalar.nullish(),
		political_donor: z.union([z.boolean(), numeric]).nullish(),
		boat_owner: z.union([z.boolean(), numeric]).nullish(),
		plane_owner: z.union([z.boolean(), numeric]).nullish(),
		small_business_owner: z.union([z.boolean(), numeric]).nullish(),
		philanthropic_giver: z.union([z.boolean(), numeric]).nullish(),
		philanthropic_cause: z.array(z.json()).nullish(),
		philanthropic_focus: z.array(z.json()).nullish(),
		'multi-property_owner': z.union([z.boolean(), numeric]).nullish(),
		foundation_association: z.union([z.boolean(), numeric]).nullish(),
		foundation_officer: z.union([z.boolean(), numeric]).nullish(),
		trust_association: z.union([z.boolean(), numeric]).nullish(),
		nonprofit_board_member: z.union([z.boolean(), numeric]).nullish(),
		top_political_donor: z.union([z.boolean(), numeric]).nullish(),
		match_confidence: numeric.nullish(),
		sec_money_in_motion: z.union([z.boolean(), numeric]).nullish(),
		liquidity_trigger: z.union([z.boolean(), numeric]).nullish(),
		luxury_car_owner: z.union([z.boolean(), numeric]).nullish(),
		imported_car_owner: z.union([z.boolean(), numeric]).nullish(),
		recent_mortgage: z.union([z.boolean(), numeric]).nullish(),
		primary_address_incorrect: z.union([z.boolean(), numeric]).nullish(),
	}),
	'windfall.create': map.nullable(),
	'windfall.delete': map.nullable(),
	'activities.create': z
		.looseObject({ id: identifier.nullish(), ids: z.array(z.json()).nullish() })
		.nullable(),
	'activities.search': z
		.looseObject({
			searchResults: z.array(z.json()),
			pagination: map.nullish(),
		})
		.nullable(),
	'activities.outputFields': z.looseObject({
		standardFields: z.array(z.json()).nullish(),
		customFields: z.array(z.json()).nullish(),
	}),
	'activities.searchFields': z.looseObject({
		standardFields: z.array(z.json()),
		customFields: z.array(z.json()).nullish(),
	}),
	'activities.get': z.looseObject({
		id: identifier.nullish(),
		subject: scalar.nullish(),
		note: scalar.nullish(),
		activityDates: z
			.looseObject({
				startDate: z.json().nullish(),
				endDate: z.json().nullish(),
				startTime: z.json().nullish(),
				endTime: z.json().nullish(),
				timeZone: z.json().nullish(),
			})
			.nullish(),
		clientAccount: z.array(z.json()).nullish(),
		systemUserId: z.array(z.json()).nullish(),
		grantId: identifier.nullish(),
		prospectId: identifier.nullish(),
		eventId: identifier.nullish(),
		activityType: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		location: scalar.nullish(),
		solicitationMethod: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		reminders: z
			.looseObject({ sendTo: z.json().nullish(), leadTime: z.json().nullish() })
			.nullish(),
		recurrence: z
			.looseObject({
				pattern: z.json().nullish(),
				interval: z.json().nullish(),
				endsOn: z.json().nullish(),
				endsAfterOccurrences: z.json().nullish(),
				daysOfWeek: z.json().nullish(),
				monthlyType: z.json().nullish(),
				applyTo: z.json().nullish(),
			})
			.nullish(),
		status: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		customStatus: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		priority: scalar.nullish(),
		activityCustomFields: z.array(z.json()).nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'activities.update': z
		.looseObject({ id: identifier.nullish(), ids: z.array(z.json()).nullish() })
		.nullable(),
	'activities.delete': z.looseObject({ id: identifier.nullish() }).nullable(),
	'addresses.create': z
		.looseObject({ id: identifier.nullish(), accountId: identifier.nullish() })
		.nullable(),
	'addresses.get': z.looseObject({
		addressId: identifier.nullish(),
		isPrimaryAddress: z.union([z.boolean(), numeric]).nullish(),
		type: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		validAddress: z.union([z.boolean(), numeric]).nullish(),
		addressLine1: scalar.nullish(),
		startDate: scalar.nullish(),
		addressLine2: scalar.nullish(),
		endDate: scalar.nullish(),
		addressLine3: scalar.nullish(),
		addressLine4: scalar.nullish(),
		city: scalar.nullish(),
		stateProvince: z
			.looseObject({
				code: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		country: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		territory: scalar.nullish(),
		county: scalar.nullish(),
		zipCode: scalar.nullish(),
		zipCodeSuffix: scalar.nullish(),
		phone1: scalar.nullish(),
		phone1Type: scalar.nullish(),
		phone2: scalar.nullish(),
		phone2Type: scalar.nullish(),
		phone3: scalar.nullish(),
		phone3Type: scalar.nullish(),
		fax: scalar.nullish(),
		faxType: scalar.nullish(),
	}),
	'addresses.update': map.nullable(),
	'addresses.delete': map.nullable(),
	'addresses.updateAddresses': map.nullable(),
	'campaigns.listCampaigns': z.array(
		z.looseObject({
			code: z.json().nullish(),
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
			isDefault: z.json().nullish(),
		}),
	),
	'campaigns.createCampaign': z
		.looseObject({ id: identifier.nullish() })
		.nullable(),
	'campaigns.getCampaign': z.looseObject({
		id: identifier.nullish(),
		name: scalar.nullish(),
		code: scalar.nullish(),
		startDate: scalar.nullish(),
		endDate: scalar.nullish(),
		fund: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		purpose: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		parentCampaign: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		pageContent: scalar.nullish(),
		status: scalar.nullish(),
		goal: numeric.nullish(),
		campaignPageUrl: scalar.nullish(),
		donationFormUrl: scalar.nullish(),
		statistics: z
			.looseObject({
				donationCount: z.json().nullish(),
				donationAmount: z.json().nullish(),
				pledgeCount: z.json().nullish(),
				pledgeAmount: z.json().nullish(),
				eventRegistrationCount: z.json().nullish(),
				eventRegistrationAmount: z.json().nullish(),
				grandTotal: z.json().nullish(),
			})
			.nullish(),
		socialFundraising: z
			.looseObject({
				enabled: z.json().nullish(),
				fundraisersCount: z.json().nullish(),
				createFundraiserUrl: z.json().nullish(),
				fundraiserListUrl: z.json().nullish(),
				fundraisingPageContent: z.json().nullish(),
				statistics: z.json().nullish(),
			})
			.nullish(),
		craInfo: z
			.looseObject({
				advantageAmount: z.json().nullish(),
				eligibleAmount: z.json().nullish(),
				advantageDescription: z.json().nullish(),
			})
			.nullish(),
		taxDeductibleInfo: z
			.looseObject({
				nonDeductibleAmount: z.json().nullish(),
				taxDeducibleAmount: z.json().nullish(),
				nonDeductibleDescription: z.json().nullish(),
			})
			.nullish(),
	}),
	'campaigns.delete': map.nullable(),
	'campaigns.update': map.nullable(),
	'campaigns.getPeer2PeerFundraiser': map,
	'campaigns.addFundraiserToCampaign': map.nullable(),
	'craReceipt.list': z.looseObject({
		receiptList: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'customFields.listCustomFields': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
			displayName: z.json().nullish(),
			groupId: z.json().nullish(),
			displayType: z.json().nullish(),
			dataType: z.json().nullish(),
			constituentReadOnly: z.json().nullish(),
			component: z.json().nullish(),
			optionValues: z.json().nullish(),
			accountSettings: z.json().nullish(),
			eventSettings: z.json().nullish(),
			membershipSettings: z.json().nullish(),
			productSettings: z.json().nullish(),
		}),
	),
	'customFields.create': z.looseObject({ id: identifier.nullish() }).nullable(),
	'customFields.moveToGroup': map.nullable(),
	'customFields.list': z.array(
		z.looseObject({
			id: z.json().nullish(),
			displayName: z.json().nullish(),
			description: z.json().nullish(),
			component: z.json().nullish(),
		}),
	),
	'customFields.createGroups': z
		.looseObject({ id: identifier.nullish() })
		.nullable(),
	'customFields.get': z.looseObject({
		id: identifier.nullish(),
		name: scalar.nullish(),
		status: scalar.nullish(),
		displayName: scalar.nullish(),
		groupId: identifier.nullish(),
		displayType: scalar.nullish(),
		dataType: scalar.nullish(),
		constituentReadOnly: z.union([z.boolean(), numeric]).nullish(),
		component: scalar.nullish(),
		optionValues: z.array(z.json()).nullish(),
		accountSettings: z
			.looseObject({ accountType: z.json().nullish() })
			.nullish(),
		eventSettings: z
			.looseObject({
				isEventSpecificField: z.json().nullish(),
				eventId: z.json().nullish(),
				attendeeQuestion: z.json().nullish(),
				constituentRequired: z.json().nullish(),
				publicRequired: z.json().nullish(),
				constituentVisible: z.json().nullish(),
				publicVisible: z.json().nullish(),
			})
			.nullish(),
		membershipSettings: z
			.looseObject({ membershipLevels: z.json().nullish() })
			.nullish(),
		productSettings: z
			.looseObject({
				showOnProductDetail: z.json().nullish(),
				showOnStorefront: z.json().nullish(),
				productTypes: z.json().nullish(),
			})
			.nullish(),
	}),
	'customFields.updateCustomFields': map.nullable(),
	'customFields.removeCustomFields': map.nullable(),
	'donations.create': z
		.looseObject({
			id: identifier.nullish(),
			accountId: identifier.nullish(),
			status: scalar.nullish(),
			paymentResponse: z
				.looseObject({
					id: z.json().nullish(),
					status: z.json().nullish(),
					statusMessage: z.json().nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'donations.search': z
		.looseObject({
			searchResults: z.array(z.json()),
			pagination: map.nullish(),
		})
		.nullable(),
	'donations.outputFields': z.looseObject({
		standardFields: z.array(z.json()).nullish(),
		customFields: z.array(z.json()).nullish(),
	}),
	'donations.searchFields': z.looseObject({
		standardFields: z.array(z.json()),
		customFields: z.array(z.json()).nullish(),
	}),
	'donations.addPayment': z
		.looseObject({
			id: identifier.nullish(),
			status: scalar.nullish(),
			statusMessage: scalar.nullish(),
		})
		.nullable(),
	'donations.get': z.looseObject({
		batchNumber: scalar.nullish(),
		publicRecognitionName: scalar.nullish(),
		id: identifier.nullish(),
		accountId: identifier.nullish(),
		date: scalar.nullish(),
		sendAcknowledgeEmail: z.union([z.boolean(), numeric]).nullish(),
		amount: numeric.nullish(),
		anonymousType: scalar.nullish(),
		sendAcknowledgeLetter: z.union([z.boolean(), numeric]).nullish(),
		donorCoveredFeeFlag: z.union([z.boolean(), numeric]).nullish(),
		purpose: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		source: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		campaign: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		donorCoveredFee: numeric.nullish(),
		solicitationMethod: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		acknowledgee: z
			.looseObject({
				accountId: z.json().nullish(),
				name: z.json().nullish(),
				email: z.json().nullish(),
				address: z.json().nullish(),
			})
			.nullish(),
		fund: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		payLater: z.union([z.boolean(), numeric]).nullish(),
		payments: z.array(z.json()).nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
		tribute: z
			.looseObject({ name: z.json().nullish(), type: z.json().nullish() })
			.nullish(),
		donationCustomFields: z.array(z.json()).nullish(),
		solicitor: z
			.looseObject({
				accountId: z.json().nullish(),
				solicitorName: z.json().nullish(),
			})
			.nullish(),
		fundraiserAccountId: identifier.nullish(),
		status: scalar.nullish(),
		craInfo: z
			.looseObject({
				advantageAmount: z.json().nullish(),
				eligibleAmount: z.json().nullish(),
				advantageDescription: z.json().nullish(),
			})
			.nullish(),
		taxDeductibleInfo: z
			.looseObject({
				nonDeductibleAmount: z.json().nullish(),
				taxDeducibleAmount: z.json().nullish(),
				nonDeductibleDescription: z.json().nullish(),
			})
			.nullish(),
		origin: z
			.looseObject({
				originDetail: z.json().nullish(),
				originCategory: z.json().nullish(),
			})
			.nullish(),
	}),
	'donations.delete': map.nullable(),
	'donations.update': z
		.looseObject({
			id: identifier.nullish(),
			accountId: identifier.nullish(),
			status: scalar.nullish(),
			paymentResponse: z
				.looseObject({
					id: z.json().nullish(),
					status: z.json().nullish(),
					statusMessage: z.json().nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'eventRegistrations.createEventRegistration': z
		.looseObject({
			id: identifier.nullish(),
			accountId: identifier.nullish(),
			status: scalar.nullish(),
			paymentResponse: z
				.looseObject({
					id: z.json().nullish(),
					status: z.json().nullish(),
					statusMessage: z.json().nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'eventRegistrations.calculateEventRegistration': z
		.looseObject({ totalCharge: numeric.nullish() })
		.nullable(),
	'eventRegistrations.get': z.looseObject({
		id: identifier.nullish(),
		eventId: identifier.nullish(),
		registrationDateTime: scalar.nullish(),
		couponCode: scalar.nullish(),
		sendSystemEmail: z.union([z.boolean(), numeric]).nullish(),
		registrationAmount: numeric.nullish(),
		ignoreCapacity: z.union([z.boolean(), numeric]).nullish(),
		registrantAccountId: identifier.nullish(),
		fundraiserAccountId: identifier.nullish(),
		registrantCustomFields: z.array(z.json()).nullish(),
		tickets: z.array(z.json()).nullish(),
		source: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		origin: z
			.looseObject({
				originDetail: z.json().nullish(),
				originCategory: z.json().nullish(),
			})
			.nullish(),
		totalCharge: numeric.nullish(),
		totalDiscount: numeric.nullish(),
		payments: z.array(z.json()).nullish(),
		donorCoveredFeeFlag: z.union([z.boolean(), numeric]).nullish(),
		donorCoveredFee: numeric.nullish(),
		payLater: z.union([z.boolean(), numeric]).nullish(),
		craInfo: z
			.looseObject({
				advantageAmount: z.json().nullish(),
				eligibleAmount: z.json().nullish(),
				advantageDescription: z.json().nullish(),
			})
			.nullish(),
		taxDeductibleInfo: z
			.looseObject({
				nonDeductibleAmount: z.json().nullish(),
				taxDeducibleAmount: z.json().nullish(),
				nonDeductibleDescription: z.json().nullish(),
			})
			.nullish(),
		discounts: z.array(z.json()).nullish(),
	}),
	'eventRegistrations.delete': map.nullable(),
	'eventRegistrations.update': z
		.looseObject({
			id: identifier.nullish(),
			accountId: identifier.nullish(),
			status: scalar.nullish(),
			paymentResponse: z
				.looseObject({
					id: z.json().nullish(),
					status: z.json().nullish(),
					statusMessage: z.json().nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'eventRegistrations.addPayment': z
		.looseObject({
			id: identifier.nullish(),
			status: scalar.nullish(),
			statusMessage: scalar.nullish(),
		})
		.nullable(),
	'grants.create': z.looseObject({ id: identifier.nullish() }),
	'grants.search': z.looseObject({
		searchResults: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'events.list': z.looseObject({
		events: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'events.create': z.looseObject({ id: identifier.nullish() }).nullable(),
	'events.listCategories': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'events.createCategory': z
		.looseObject({ id: identifier.nullish() })
		.nullable(),
	'events.deleteCategory': map.nullable(),
	'events.updateCategory': z.looseObject({ id: identifier.nullish() }),
	'events.search': z
		.looseObject({
			searchResults: z.array(z.json()),
			pagination: map.nullish(),
		})
		.nullable(),
	'events.outputFields': z.looseObject({
		standardFields: z.array(z.json()).nullish(),
		customFields: z.array(z.json()).nullish(),
	}),
	'events.searchFields': z.looseObject({
		standardFields: z.array(z.json()),
		customFields: z.array(z.json()).nullish(),
	}),
	'events.listTaxZones': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			rate: z.json().nullish(),
			taxId: z.json().nullish(),
			state: z.json().nullish(),
			description: z.json().nullish(),
			status: z.json().nullish(),
			timestamps: z.json().nullish(),
		}),
	),
	'events.getTaxZone': z.looseObject({
		id: identifier.nullish(),
		name: scalar.nullish(),
		rate: numeric.nullish(),
		taxId: identifier.nullish(),
		state: scalar.nullish(),
		description: scalar.nullish(),
		status: scalar.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'grants.get': z.looseObject({
		id: identifier.nullish(),
		accountId: identifier.nullish(),
		status: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		systemUserId: identifier.nullish(),
		grantName: scalar.nullish(),
		dueDate: scalar.nullish(),
		closeDate: scalar.nullish(),
		askAmount: numeric.nullish(),
		fundedDate: scalar.nullish(),
		fundedAmount: numeric.nullish(),
		note: scalar.nullish(),
		campaign: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		fund: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		purpose: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		grantCustomFields: z.array(z.json()).nullish(),
		linkedTransactionId: identifier.nullish(),
		createdBy: scalar.nullish(),
		createdDate: scalar.nullish(),
		lastModifiedBy: scalar.nullish(),
		lastModifiedDate: scalar.nullish(),
		parentGrantId: identifier.nullish(),
		committedDate: scalar.nullish(),
		committedAmount: numeric.nullish(),
	}),
	'grants.delete': scalar,
	'grants.update': z.looseObject({ id: identifier.nullish() }),
	'events.get': z.looseObject({
		id: identifier.nullish(),
		name: scalar.nullish(),
		summary: scalar.nullish(),
		code: scalar.nullish(),
		maximumAttendees: numeric.nullish(),
		category: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		topic: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		campaign: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		publishEvent: z.union([z.boolean(), numeric]).nullish(),
		enableEventRegistrationForm: z.union([z.boolean(), numeric]).nullish(),
		archived: z.union([z.boolean(), numeric]).nullish(),
		enableWaitListing: z.union([z.boolean(), numeric]).nullish(),
		createAccountsforAttendees: z.union([z.boolean(), numeric]).nullish(),
		eventDescription: scalar.nullish(),
		eventDates: z
			.looseObject({
				startDate: z.json().nullish(),
				endDate: z.json().nullish(),
				startTime: z.json().nullish(),
				endTime: z.json().nullish(),
				registrationOpenDate: z.json().nullish(),
				registrationCloseDate: z.json().nullish(),
				timeZone: z.json().nullish(),
			})
			.nullish(),
		financialSettings: z
			.looseObject({
				feeType: z.json().nullish(),
				admissionFee: z.json().nullish(),
				ticketsPerRegistration: z.json().nullish(),
				fund: z.json().nullish(),
				taxDeductiblePortion: z.json().nullish(),
				donations: z.json().nullish(),
			})
			.nullish(),
		location: z
			.looseObject({
				name: z.json().nullish(),
				roomNumber: z.json().nullish(),
				buildingNumber: z.json().nullish(),
				address: z.json().nullish(),
				city: z.json().nullish(),
				stateProvince: z.json().nullish(),
				country: z.json().nullish(),
				zipCode: z.json().nullish(),
				zipCodeSuffix: z.json().nullish(),
			})
			.nullish(),
		thumbnailUrl: scalar.nullish(),
	}),
	'events.delete': map.nullable(),
	'events.update': z.looseObject({ id: identifier.nullish() }).nullable(),
	'events.getEventAttendees': z.looseObject({
		attendees: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'grants.searchFields': z.looseObject({
		standardFields: z.array(z.json()),
		customFields: z.array(z.json()).nullish(),
	}),
	'grants.outputFields': z.looseObject({
		standardFields: z.array(z.json()).nullish(),
		customFields: z.array(z.json()).nullish(),
	}),
	'events.getEventRegistrations': z.looseObject({
		eventRegistrations: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'events.getEventTickets': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			description: z.json().nullish(),
			fee: z.json().nullish(),
			maxNumberAvailable: z.json().nullish(),
			numberRemaining: z.json().nullish(),
			attendeesPerTicketType: z.json().nullish(),
			attendeesPerTicketNumber: z.json().nullish(),
			craInfo: z.json().nullish(),
			taxDeductibleInfo: z.json().nullish(),
		}),
	),
	'events.createEventTicket': map.nullable(),
	'events.getEventTicket': z.looseObject({
		id: identifier.nullish(),
		name: scalar.nullish(),
		description: scalar.nullish(),
		fee: numeric.nullish(),
		maxNumberAvailable: numeric.nullish(),
		numberRemaining: numeric.nullish(),
		attendeesPerTicketType: scalar.nullish(),
		attendeesPerTicketNumber: numeric.nullish(),
		craInfo: z
			.looseObject({
				advantageAmount: z.json().nullish(),
				eligibleAmount: z.json().nullish(),
				advantageDescription: z.json().nullish(),
			})
			.nullish(),
		taxDeductibleInfo: z
			.looseObject({
				nonDeductibleAmount: z.json().nullish(),
				taxDeducibleAmount: z.json().nullish(),
				nonDeductibleDescription: z.json().nullish(),
			})
			.nullish(),
	}),
	'events.deleteTicket': map.nullable(),
	'events.updateTickets': map.nullable(),
	'memberships.create': z
		.looseObject({
			id: identifier.nullish(),
			subMembershipResponses: z.array(z.json()).nullish(),
			accountId: identifier.nullish(),
			paymentResponse: z
				.looseObject({
					id: z.json().nullish(),
					status: z.json().nullish(),
					statusMessage: z.json().nullish(),
				})
				.nullish(),
			membershipLevel: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					status: z.json().nullish(),
				})
				.nullish(),
			membershipTerm: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					status: z.json().nullish(),
				})
				.nullish(),
			status: scalar.nullish(),
		})
		.nullable(),
	'memberships.calculateDates': z
		.looseObject({
			transactionDate: scalar.nullish(),
			termStartDate: scalar.nullish(),
			termEndDate: scalar.nullish(),
		})
		.nullable(),
	'memberships.calculateFee': z
		.looseObject({
			subTotal: numeric.nullish(),
			totalDiscount: numeric.nullish(),
			totalCharge: numeric.nullish(),
			discounts: z.array(z.json()).nullish(),
		})
		.nullable(),
	'memberships.listMembershipLevels': z.looseObject({
		membershipLevels: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'memberships.listMembershipTerms': z.looseObject({
		membershipTerms: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'memberships.getMembership': z.looseObject({
		id: identifier.nullish(),
		parentId: identifier.nullish(),
		accountId: identifier.nullish(),
		membershipLevel: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		membershipTerm: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		autoRenewal: z.union([z.boolean(), numeric]).nullish(),
		source: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		changeType: scalar.nullish(),
		termUnit: scalar.nullish(),
		termDuration: numeric.nullish(),
		enrollType: scalar.nullish(),
		transactionDate: scalar.nullish(),
		termStartDate: scalar.nullish(),
		termEndDate: scalar.nullish(),
		fee: numeric.nullish(),
		sendAcknowledgeEmail: z.union([z.boolean(), numeric]).nullish(),
		status: scalar.nullish(),
		complimentary: numeric.nullish(),
		membershipCustomFields: z.array(z.json()).nullish(),
		craInfo: z
			.looseObject({
				advantageAmount: z.json().nullish(),
				eligibleAmount: z.json().nullish(),
				advantageDescription: z.json().nullish(),
			})
			.nullish(),
		taxDeductibleInfo: z
			.looseObject({
				nonDeductibleAmount: z.json().nullish(),
				taxDeducibleAmount: z.json().nullish(),
				nonDeductibleDescription: z.json().nullish(),
			})
			.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
		origin: z
			.looseObject({
				originDetail: z.json().nullish(),
				originCategory: z.json().nullish(),
			})
			.nullish(),
		sendAutoRenewalEnabledEmail: z.union([z.boolean(), numeric]).nullish(),
		subMembers: z.array(z.json()).nullish(),
		payLater: z.union([z.boolean(), numeric]).nullish(),
		payments: z.array(z.json()).nullish(),
		donorCoveredFeeFlag: z.union([z.boolean(), numeric]).nullish(),
		donorCoveredFee: numeric.nullish(),
		totalCharge: numeric.nullish(),
		totalDiscount: numeric.nullish(),
		discounts: z.array(z.json()).nullish(),
		isActive: z.union([z.boolean(), numeric]).nullish(),
		primaryActiveMembership: z.union([z.boolean(), numeric]).nullish(),
	}),
	'memberships.deleteMembership': map.nullable(),
	'memberships.update': z
		.looseObject({
			id: identifier.nullish(),
			subMembershipResponses: z.array(z.json()).nullish(),
			accountId: identifier.nullish(),
			paymentResponse: z
				.looseObject({
					id: z.json().nullish(),
					status: z.json().nullish(),
					statusMessage: z.json().nullish(),
				})
				.nullish(),
			membershipLevel: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					status: z.json().nullish(),
				})
				.nullish(),
			membershipTerm: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					status: z.json().nullish(),
				})
				.nullish(),
			status: scalar.nullish(),
		})
		.nullable(),
	'memberships.getAutoRenewal': z.looseObject({
		membershipId: identifier.nullish(),
		autoRenewal: z.union([z.boolean(), numeric]).nullish(),
		creditCardOnline: z
			.looseObject({
				token: z.json().nullish(),
				cardNumberLastFour: z.json().nullish(),
				expirationMonth: z.json().nullish(),
				expirationYear: z.json().nullish(),
				cardTypeCode: z.json().nullish(),
				cardHolderName: z.json().nullish(),
				cardHolderEmail: z.json().nullish(),
				billingAddress: z.json().nullish(),
				transactionNumber: z.json().nullish(),
			})
			.nullish(),
		ach: z
			.looseObject({
				token: z.json().nullish(),
				plaidAccountId: z.json().nullish(),
				institution: z.json().nullish(),
				routingNumber: z.json().nullish(),
				accountNumber: z.json().nullish(),
				accountOwner: z.json().nullish(),
				checkNumber: z.json().nullish(),
				accountType: z.json().nullish(),
				transactionNumber: z.json().nullish(),
				accountHolderEmail: z.json().nullish(),
			})
			.nullish(),
		donorCoveredFeeFlag: z.union([z.boolean(), numeric]).nullish(),
		sendAutoRenewalEnabledEmail: z.union([z.boolean(), numeric]).nullish(),
	}),
	'memberships.autoRenewal': map.nullable(),
	'memberships.addPayment': z
		.looseObject({
			id: identifier.nullish(),
			status: scalar.nullish(),
			statusMessage: scalar.nullish(),
		})
		.nullable(),
	'memberships.renew': z
		.looseObject({
			id: identifier.nullish(),
			subMembershipResponses: z.array(z.json()).nullish(),
			accountId: identifier.nullish(),
			paymentResponse: z
				.looseObject({
					id: z.json().nullish(),
					status: z.json().nullish(),
					statusMessage: z.json().nullish(),
				})
				.nullish(),
			membershipLevel: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					status: z.json().nullish(),
				})
				.nullish(),
			membershipTerm: z
				.looseObject({
					id: z.json().nullish(),
					name: z.json().nullish(),
					status: z.json().nullish(),
				})
				.nullish(),
			status: scalar.nullish(),
		})
		.nullable(),
	'memberships.getSubMembership': z.array(
		z.looseObject({
			id: z.json().nullish(),
			parentId: z.json().nullish(),
			accountId: z.json().nullish(),
			membershipLevel: z.json().nullish(),
			membershipTerm: z.json().nullish(),
			autoRenewal: z.json().nullish(),
			source: z.json().nullish(),
			changeType: z.json().nullish(),
			termUnit: z.json().nullish(),
			termDuration: z.json().nullish(),
			enrollType: z.json().nullish(),
			transactionDate: z.json().nullish(),
			termStartDate: z.json().nullish(),
			termEndDate: z.json().nullish(),
			fee: z.json().nullish(),
			couponCode: z.json().nullish(),
			sendAcknowledgeEmail: z.json().nullish(),
			status: z.json().nullish(),
			complimentary: z.json().nullish(),
			membershipCustomFields: z.json().nullish(),
			craInfo: z.json().nullish(),
			taxDeductibleInfo: z.json().nullish(),
			timestamps: z.json().nullish(),
			origin: z.json().nullish(),
			sendAutoRenewalEnabledEmail: z.json().nullish(),
			isCurrentEmployee: z.json().nullish(),
		}),
	),
	'payments.create': z.array(
		z.looseObject({
			id: z.json().nullish(),
			parentId: z.json().nullish(),
			accountId: z.json().nullish(),
			membershipLevel: z.json().nullish(),
			membershipTerm: z.json().nullish(),
			autoRenewal: z.json().nullish(),
			source: z.json().nullish(),
			changeType: z.json().nullish(),
			termUnit: z.json().nullish(),
			termDuration: z.json().nullish(),
			enrollType: z.json().nullish(),
			transactionDate: z.json().nullish(),
			termStartDate: z.json().nullish(),
			termEndDate: z.json().nullish(),
			fee: z.json().nullish(),
			couponCode: z.json().nullish(),
			sendAcknowledgeEmail: z.json().nullish(),
			status: z.json().nullish(),
			complimentary: z.json().nullish(),
			membershipCustomFields: z.json().nullish(),
			craInfo: z.json().nullish(),
			taxDeductibleInfo: z.json().nullish(),
			timestamps: z.json().nullish(),
			origin: z.json().nullish(),
			sendAutoRenewalEnabledEmail: z.json().nullish(),
			isCurrentEmployee: z.json().nullish(),
		}),
	),
	'payments.refund': z.array(
		z.looseObject({
			id: z.json().nullish(),
			parentId: z.json().nullish(),
			accountId: z.json().nullish(),
			membershipLevel: z.json().nullish(),
			membershipTerm: z.json().nullish(),
			autoRenewal: z.json().nullish(),
			source: z.json().nullish(),
			changeType: z.json().nullish(),
			termUnit: z.json().nullish(),
			termDuration: z.json().nullish(),
			enrollType: z.json().nullish(),
			transactionDate: z.json().nullish(),
			termStartDate: z.json().nullish(),
			termEndDate: z.json().nullish(),
			fee: z.json().nullish(),
			couponCode: z.json().nullish(),
			sendAcknowledgeEmail: z.json().nullish(),
			status: z.json().nullish(),
			complimentary: z.json().nullish(),
			membershipCustomFields: z.json().nullish(),
			craInfo: z.json().nullish(),
			taxDeductibleInfo: z.json().nullish(),
			timestamps: z.json().nullish(),
			origin: z.json().nullish(),
			sendAutoRenewalEnabledEmail: z.json().nullish(),
			isCurrentEmployee: z.json().nullish(),
		}),
	),
	'membershipDiscounts.list': z.array(
		z.looseObject({
			couponCodeDiscount: z.json().nullish(),
			priceOffDiscount: z.json().nullish(),
		}),
	),
	'membershipDiscounts.create': z
		.looseObject({ id: identifier.nullish() })
		.nullable(),
	'membershipDiscounts.get': z.looseObject({
		couponCodeDiscount: z
			.looseObject({
				id: z.json().nullish(),
				termId: z.json().nullish(),
				percentage: z.json().nullish(),
				price: z.json().nullish(),
				applicableGroup: z.json().nullish(),
				discountAmountType: z.json().nullish(),
				availableForAllTerm: z.json().nullish(),
				couponCode: z.json().nullish(),
				maxUsers: z.json().nullish(),
				startDate: z.json().nullish(),
				endDate: z.json().nullish(),
			})
			.nullish(),
		priceOffDiscount: z
			.looseObject({
				id: z.json().nullish(),
				termId: z.json().nullish(),
				percentage: z.json().nullish(),
				price: z.json().nullish(),
				applicableGroup: z.json().nullish(),
				discountAmountType: z.json().nullish(),
				availableForAllTerm: z.json().nullish(),
				startDate: z.json().nullish(),
				endDate: z.json().nullish(),
				startTime: z.json().nullish(),
				endTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'membershipDiscounts.delete': z
		.looseObject({ id: identifier.nullish() })
		.nullable(),
	'membershipDiscounts.update': z.looseObject({ id: identifier.nullish() }),
	'orders.create': z
		.looseObject({
			id: identifier.nullish(),
			accountId: identifier.nullish(),
			status: scalar.nullish(),
			paymentResponse: z
				.looseObject({
					id: z.json().nullish(),
					status: z.json().nullish(),
					statusMessage: z.json().nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'orders.calculate': z
		.looseObject({
			totalCharge: numeric.nullish(),
			subTotal: numeric.nullish(),
			tax: numeric.nullish(),
			totalDiscount: numeric.nullish(),
			shippingHandlingFee: numeric.nullish(),
			discounts: z.array(z.json()).nullish(),
		})
		.nullable(),
	'orders.search': z
		.looseObject({
			searchResults: z.array(z.json()),
			pagination: map.nullish(),
		})
		.nullable(),
	'orders.outputFields': z.looseObject({
		standardFields: z.array(z.json()).nullish(),
		customFields: z.array(z.json()).nullish(),
	}),
	'orders.searchFields': z.looseObject({
		standardFields: z.array(z.json()),
		customFields: z.array(z.json()).nullish(),
	}),
	'orders.listShippingMethod': z
		.array(
			z.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				fee: z.json().nullish(),
			}),
		)
		.nullable(),
	'orders.get': z.looseObject({
		donations: z.array(z.json()).nullish(),
		id: identifier.nullish(),
		eventRegistrations: z.array(z.json()).nullish(),
		orderDate: scalar.nullish(),
		accountId: identifier.nullish(),
		products: z.array(z.json()).nullish(),
		memberships: z.array(z.json()).nullish(),
		totalCharge: numeric.nullish(),
		needShipping: z.union([z.boolean(), numeric]).nullish(),
		subTotal: numeric.nullish(),
		shipping: z
			.looseObject({
				shippingMethodName: z.json().nullish(),
				shippingDate: z.json().nullish(),
				shippingCompanyName: z.json().nullish(),
				shippingDeliverTo: z.json().nullish(),
				city: z.json().nullish(),
				stateProvince: z.json().nullish(),
				country: z.json().nullish(),
				county: z.json().nullish(),
				zipCode: z.json().nullish(),
				zipCodeSuffix: z.json().nullish(),
				addressLine1: z.json().nullish(),
				addressLine2: z.json().nullish(),
				phone: z.json().nullish(),
			})
			.nullish(),
		tax: numeric.nullish(),
		discounts: z.array(z.json()).nullish(),
		totalDiscount: numeric.nullish(),
		donorCoveredFeeFlag: z.union([z.boolean(), numeric]).nullish(),
		shippingHandlingFee: numeric.nullish(),
		donorCoveredFee: numeric.nullish(),
		status: scalar.nullish(),
		payLater: z.union([z.boolean(), numeric]).nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
		payments: z.array(z.json()).nullish(),
	}),
	'orders.delete': map.nullable(),
	'orders.retrieveCraReceipt': z.array(
		z.looseObject({
			receiptId: z.json().nullish(),
			accountId: z.json().nullish(),
			orderId: z.json().nullish(),
			ngOrderId: z.json().nullish(),
			issueDate: z.json().nullish(),
			issueBy: z.json().nullish(),
			voidDate: z.json().nullish(),
			voidBy: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'orders.addPayment': z
		.looseObject({
			id: identifier.nullish(),
			status: scalar.nullish(),
			statusMessage: scalar.nullish(),
		})
		.nullable(),
	'payments.listCreditCardTypes': z.array(
		z.looseObject({
			code: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'payments.calcDonorCoveredFees': z.looseObject({
		creditCardFee: numeric.nullish(),
		creditCardAmExFee: numeric.nullish(),
		creditCardMasterCardFee: numeric.nullish(),
		achFee: numeric.nullish(),
		additionalFees: z.looseObject({ p2p_fee: z.json().nullish() }).nullish(),
	}),
	'payments.retrievePaymentProcessSetting': z.looseObject({
		neonPaySetting: z
			.looseObject({
				merchantId: z.json().nullish(),
				publicKey: z.json().nullish(),
			})
			.nullish(),
	}),
	'payments.listTenders': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'pledges.create': z
		.looseObject({ id: identifier.nullish(), accountId: identifier.nullish() })
		.nullable(),
	'pledges.get': z.looseObject({
		publicRecognitionName: scalar.nullish(),
		id: identifier.nullish(),
		matchedDonationId: identifier.nullish(),
		accountId: identifier.nullish(),
		date: scalar.nullish(),
		amount: numeric.nullish(),
		pledgeStatus: scalar.nullish(),
		anonymousType: scalar.nullish(),
		purpose: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		source: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		campaign: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		solicitationMethod: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		acknowledgee: z
			.looseObject({
				accountId: z.json().nullish(),
				name: z.json().nullish(),
				email: z.json().nullish(),
				address: z.json().nullish(),
			})
			.nullish(),
		fund: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
		tribute: z
			.looseObject({ name: z.json().nullish(), type: z.json().nullish() })
			.nullish(),
		donationCustomFields: z.array(z.json()).nullish(),
		solicitor: z
			.looseObject({
				accountId: z.json().nullish(),
				solicitorName: z.json().nullish(),
			})
			.nullish(),
		fundraiserAccountId: identifier.nullish(),
		expectedDate: scalar.nullish(),
		dafpay: z
			.looseObject({
				distributionId: z.json().nullish(),
				grantId: z.json().nullish(),
				totalFees: z.json().nullish(),
				status: z.json().nullish(),
				advisor: z.json().nullish(),
				note: z.json().nullish(),
			})
			.nullish(),
	}),
	'pledges.delete': map.nullable(),
	'pledges.update': z
		.looseObject({ accountId: identifier.nullish() })
		.nullable(),
	'pledges.listPledgePayments': z.array(
		z.looseObject({
			id: z.json().nullish(),
			pledgeId: z.json().nullish(),
			date: z.json().nullish(),
			installmentId: z.json().nullish(),
			payment: z.json().nullish(),
			timestamps: z.json().nullish(),
			craInfo: z.json().nullish(),
			taxDeductibleInfo: z.json().nullish(),
			donorCoveredFeeFlag: z.json().nullish(),
			donorCoveredFee: z.json().nullish(),
			origin: z.json().nullish(),
			sendMatchedDonorEmail: z.json().nullish(),
			sendMatchedDonorLetter: z.json().nullish(),
			sendAcknowledgeEmail: z.json().nullish(),
			sendAcknowledgeLetter: z.json().nullish(),
		}),
	),
	'pledges.createPledgePayment': z
		.looseObject({
			pledgePaymentId: identifier.nullish(),
			balance: numeric.nullish(),
			total: numeric.nullish(),
			installmentId: identifier.nullish(),
			paymentResponse: z
				.looseObject({
					id: z.json().nullish(),
					status: z.json().nullish(),
					statusMessage: z.json().nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'pledges.getPledgePayment': z.looseObject({
		id: identifier.nullish(),
		pledgeId: identifier.nullish(),
		date: scalar.nullish(),
		installmentId: identifier.nullish(),
		payment: z
			.looseObject({
				id: z.json().nullish(),
				amount: z.json().nullish(),
				paymentStatus: z.json().nullish(),
				note: z.json().nullish(),
				tenderType: z.json().nullish(),
				receivedDate: z.json().nullish(),
				creditCardOnline: z.json().nullish(),
				creditCardOffline: z.json().nullish(),
				ach: z.json().nullish(),
				check: z.json().nullish(),
				wire: z.json().nullish(),
				inKind: z.json().nullish(),
				dafpay: z.json().nullish(),
			})
			.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
		craInfo: z
			.looseObject({
				advantageAmount: z.json().nullish(),
				eligibleAmount: z.json().nullish(),
				advantageDescription: z.json().nullish(),
			})
			.nullish(),
		taxDeductibleInfo: z
			.looseObject({
				nonDeductibleAmount: z.json().nullish(),
				taxDeducibleAmount: z.json().nullish(),
				nonDeductibleDescription: z.json().nullish(),
			})
			.nullish(),
		donorCoveredFeeFlag: z.union([z.boolean(), numeric]).nullish(),
		donorCoveredFee: numeric.nullish(),
		origin: z
			.looseObject({
				originDetail: z.json().nullish(),
				originCategory: z.json().nullish(),
			})
			.nullish(),
		sendMatchedDonorEmail: z.union([z.boolean(), numeric]).nullish(),
		sendMatchedDonorLetter: z.union([z.boolean(), numeric]).nullish(),
		sendAcknowledgeEmail: z.union([z.boolean(), numeric]).nullish(),
		sendAcknowledgeLetter: z.union([z.boolean(), numeric]).nullish(),
	}),
	'pledges.deletePledgePayment': map.nullable(),
	'pledges.retrieveInstallments': z.array(
		z.looseObject({
			id: z.json().nullish(),
			expectedDate: z.json().nullish(),
			amount: z.json().nullish(),
			pledgeId: z.json().nullish(),
			pledgePaymentIds: z.json().nullish(),
		}),
	),
	'pledges.createInstallment': z
		.looseObject({
			id: identifier.nullish(),
			expectedDate: scalar.nullish(),
			amount: numeric.nullish(),
			pledgeId: identifier.nullish(),
			pledgePaymentIds: z.array(z.json()).nullish(),
		})
		.nullable(),
	'pledges.retrieveInstallment': z.looseObject({
		id: identifier.nullish(),
		expectedDate: scalar.nullish(),
		amount: numeric.nullish(),
		pledgeId: identifier.nullish(),
		pledgePaymentIds: z.array(z.json()).nullish(),
	}),
	'pledges.updateInstallment': z
		.looseObject({
			id: identifier.nullish(),
			expectedDate: scalar.nullish(),
			amount: numeric.nullish(),
			pledgeId: identifier.nullish(),
			pledgePaymentIds: z.array(z.json()).nullish(),
		})
		.nullable(),
	'pledges.deleteInstallment': map.nullable(),
	'prospects.create': z.looseObject({ id: identifier.nullish() }).nullable(),
	'prospects.search': z
		.looseObject({
			searchResults: z.array(z.json()),
			pagination: map.nullish(),
		})
		.nullable(),
	'prospects.outputFields': z.looseObject({
		standardFields: z.array(z.json()).nullish(),
		customFields: z.array(z.json()).nullish(),
	}),
	'prospects.searchFields': z.looseObject({
		standardFields: z.array(z.json()),
		customFields: z.array(z.json()).nullish(),
	}),
	'prospects.get': z.looseObject({
		id: identifier.nullish(),
		accountId: identifier.nullish(),
		status: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		customStatus: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		solicitorId: identifier.nullish(),
		fundraiserId: identifier.nullish(),
		prospectName: scalar.nullish(),
		askDate: scalar.nullish(),
		askAmount: numeric.nullish(),
		pledgeDate: scalar.nullish(),
		pledgeAmount: numeric.nullish(),
		note: scalar.nullish(),
		campaign: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		fund: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		purpose: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		prospectCustomFields: z.array(z.json()).nullish(),
		createdBy: scalar.nullish(),
		createdDate: scalar.nullish(),
		lastModifiedBy: scalar.nullish(),
		lastModifiedDate: scalar.nullish(),
	}),
	'prospects.delete': scalar,
	'prospects.update': z.looseObject({ id: identifier.nullish() }).nullable(),
	'properties.listActivityCustomStatuses': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listActivityStatuses': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listActivityTypes': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listAddressTypes': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listCompanyTypes': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listCountries': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.currentSystemUser': z.looseObject({
		id: identifier.nullish(),
		firstName: scalar.nullish(),
		lastName: scalar.nullish(),
		middleName: scalar.nullish(),
	}),
	'properties.listEventCategories': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.createEventCategory': z.looseObject({ id: identifier.nullish() }),
	'properties.listEventTopic': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listFunds': z.array(
		z.looseObject({
			code: z.json().nullish(),
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
			isDefault: z.json().nullish(),
		}),
	),
	'properties.listGenders': z.array(
		z.looseObject({
			code: z.json().nullish(),
			description: z.json().nullish(),
			status: z.json().nullish(),
			position: z.json().nullish(),
		}),
	),
	'properties.listIndividualTypes': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.getOrganizationProfile': z.looseObject({
		name: scalar.nullish(),
		orgId: identifier.nullish(),
		appUrl: scalar.nullish(),
	}),
	'properties.listPrefixes': z.array(scalar),
	'properties.listProspectCustomStatuses': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listProspectStatuses': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listPurposes': z.array(
		z.looseObject({
			code: z.json().nullish(),
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
			isDefault: z.json().nullish(),
		}),
	),
	'properties.listRelationTypes': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listSolicitationMethods': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listSources': z.array(
		z.looseObject({
			code: z.json().nullish(),
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listStates': z.array(
		z.looseObject({
			code: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listSystemTimezones': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'properties.listSystemUsers': z.array(
		z.looseObject({
			id: z.json().nullish(),
			firstName: z.json().nullish(),
			lastName: z.json().nullish(),
			middleName: z.json().nullish(),
		}),
	),
	'recurringDonations.listRecurring': z.looseObject({
		recurringDonations: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'recurringDonations.createRecurring': z
		.looseObject({ id: identifier.nullish(), accountId: identifier.nullish() })
		.nullable(),
	'recurringDonations.getRecurring': z.looseObject({
		id: identifier.nullish(),
		recurringPeriod: numeric.nullish(),
		accountId: identifier.nullish(),
		recurringPeriodType: scalar.nullish(),
		amount: numeric.nullish(),
		nextDate: scalar.nullish(),
		endDate: scalar.nullish(),
		purpose: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		campaign: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		creditCardOnline: z
			.looseObject({
				token: z.json().nullish(),
				cardNumberLastFour: z.json().nullish(),
				expirationMonth: z.json().nullish(),
				expirationYear: z.json().nullish(),
				cardTypeCode: z.json().nullish(),
				cardHolderName: z.json().nullish(),
				cardHolderEmail: z.json().nullish(),
				billingAddress: z.json().nullish(),
				transactionNumber: z.json().nullish(),
			})
			.nullish(),
		ach: z
			.looseObject({
				token: z.json().nullish(),
				plaidAccountId: z.json().nullish(),
				institution: z.json().nullish(),
				routingNumber: z.json().nullish(),
				accountNumber: z.json().nullish(),
				accountOwner: z.json().nullish(),
				checkNumber: z.json().nullish(),
				accountType: z.json().nullish(),
				transactionNumber: z.json().nullish(),
				accountHolderEmail: z.json().nullish(),
			})
			.nullish(),
		fund: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		donorCoveredFeeFlag: z.union([z.boolean(), numeric]).nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
		fundraiserAccountId: identifier.nullish(),
	}),
	'recurringDonations.deleteRecurring': map.nullable(),
	'recurringDonations.update': map.nullable(),
	'shippingAddresses.create': z
		.looseObject({ id: identifier.nullish(), accountId: identifier.nullish() })
		.nullable(),
	'shippingAddresses.get': z.looseObject({
		addressId: identifier.nullish(),
		shippingCompanyName: scalar.nullish(),
		shippingDeliverTo: scalar.nullish(),
		type: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		addressLine1: scalar.nullish(),
		addressLine2: scalar.nullish(),
		addressLine3: scalar.nullish(),
		addressLine4: scalar.nullish(),
		city: scalar.nullish(),
		stateProvince: z
			.looseObject({
				code: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		country: z
			.looseObject({
				id: z.json().nullish(),
				name: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		territory: scalar.nullish(),
		county: scalar.nullish(),
		zipCode: scalar.nullish(),
		zipCodeSuffix: scalar.nullish(),
		phone1: scalar.nullish(),
		phone1Type: scalar.nullish(),
		phone2: scalar.nullish(),
		phone2Type: scalar.nullish(),
		phone3: scalar.nullish(),
		phone3Type: scalar.nullish(),
		fax: scalar.nullish(),
		faxType: scalar.nullish(),
	}),
	'shippingAddresses.update': map.nullable(),
	'shippingAddresses.delete': map.nullable(),
	'shippingAddresses.updateShippingAddresses': map.nullable(),
	'softCredits.getList': z.looseObject({
		softCredits: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'softCredits.create': z.looseObject({ id: identifier.nullish() }).nullable(),
	'softCredits.get': z.looseObject({
		id: identifier.nullish(),
		recipientAccountId: identifier.nullish(),
		amount: numeric.nullish(),
		donationId: identifier.nullish(),
		eventRegistrationId: identifier.nullish(),
		membershipId: identifier.nullish(),
	}),
	'softCredits.delete': map.nullable(),
	'softCredits.update': z.looseObject({ id: identifier.nullish() }).nullable(),
	'onlineStore.listCatalog': z.array(
		z.looseObject({
			displaySequence: z.json().nullish(),
			id: z.json().nullish(),
			name: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'onlineStore.listCategory': z.array(
		z.looseObject({
			code: z.json().nullish(),
			id: z.json().nullish(),
			description: z.json().nullish(),
			name: z.json().nullish(),
			displaySequence: z.json().nullish(),
			status: z.json().nullish(),
		}),
	),
	'onlineStore.listProduct': z.looseObject({
		products: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'onlineStore.getProduct': z.looseObject({
		catalogs: z.array(z.json()).nullish(),
		id: identifier.nullish(),
		category: z
			.looseObject({
				code: z.json().nullish(),
				id: z.json().nullish(),
				description: z.json().nullish(),
				name: z.json().nullish(),
				displaySequence: z.json().nullish(),
				status: z.json().nullish(),
			})
			.nullish(),
		name: scalar.nullish(),
		code: scalar.nullish(),
		status: scalar.nullish(),
		keyword: scalar.nullish(),
		description: scalar.nullish(),
		unitPrice: numeric.nullish(),
		downloadURL: scalar.nullish(),
		isApplyOnSiteTax: z.union([z.boolean(), numeric]).nullish(),
		isFrontEndDisplay: z.union([z.boolean(), numeric]).nullish(),
		shipping: z
			.looseObject({
				shippingRequired: z.json().nullish(),
				defaultShippingCost: z.json().nullish(),
				pounds: z.json().nullish(),
				ounces: z.json().nullish(),
				daysToShip: z.json().nullish(),
			})
			.nullish(),
		priceOffDiscount: numeric.nullish(),
		isDiscountInPercentage: z.union([z.boolean(), numeric]).nullish(),
		hasOptions: z.union([z.boolean(), numeric]).nullish(),
		priceOffDiscountStartDate: scalar.nullish(),
		priceOffDiscountEndDate: scalar.nullish(),
		images: z.array(z.json()).nullish(),
		options: z.array(z.json()).nullish(),
		customFields: z.array(z.json()).nullish(),
		craInfo: z
			.looseObject({
				advantageAmount: z.json().nullish(),
				eligibleAmount: z.json().nullish(),
				advantageDescription: z.json().nullish(),
			})
			.nullish(),
		taxDeductibleInfo: z
			.looseObject({
				nonDeductibleAmount: z.json().nullish(),
				taxDeducibleAmount: z.json().nullish(),
				nonDeductibleDescription: z.json().nullish(),
			})
			.nullish(),
	}),
	'webhooks.list': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			url: z.json().nullish(),
			trigger: z.json().nullish(),
			contentType: z.json().nullish(),
			triggerSelfImport: z.json().nullish(),
			httpBasic: z.json().nullish(),
			customParameters: z.json().nullish(),
		}),
	),
	'webhooks.create': z.looseObject({ id: identifier.nullish() }).nullable(),
	'webhooks.get': z.looseObject({
		id: identifier.nullish(),
		name: scalar.nullish(),
		url: scalar.nullish(),
		trigger: scalar.nullish(),
		contentType: scalar.nullish(),
		triggerSelfImport: z.union([z.boolean(), numeric]).nullish(),
		httpBasic: z
			.looseObject({
				userName: z.json().nullish(),
				password: z.json().nullish(),
			})
			.nullish(),
		customParameters: z.array(z.json()).nullish(),
	}),
	'webhooks.delete': map.nullable(),
	'webhooks.update': map.nullable(),
	'volunteers.pageVolunteers': z.looseObject({
		volunteerList: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'volunteerGroups.get': z.looseObject({
		id: identifier.nullish(),
		name: scalar.nullish(),
		description: scalar.nullish(),
		totalVolunteers: numeric.nullish(),
		hours: numeric.nullish(),
		expenses: numeric.nullish(),
		mileages: numeric.nullish(),
	}),
	'volunteerGroups.update': z.looseObject({ id: identifier.nullish() }),
	'volunteerGroups.delete': scalar,
	'volunteerGroups.addVolunteers': z.looseObject({ id: identifier.nullish() }),
	'volunteerGroups.pageVolunteers': z.looseObject({
		volunteerList: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'volunteerGroups.list': z.looseObject({
		groupList: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'volunteerGroups.removeVolunteers': z.looseObject({
		id: identifier.nullish(),
	}),
	'volunteerOpportunities.list': z.looseObject({
		opportunityList: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'volunteerOpportunities.create': z.looseObject({ id: identifier.nullish() }),
	'volunteerOpportunities.get': z.looseObject({
		id: identifier.nullish(),
		sysUserAccountId: identifier.nullish(),
		contactId: identifier.nullish(),
		eventId: identifier.nullish(),
		ngEventId: identifier.nullish(),
		categories: z.array(z.json()).nullish(),
		name: scalar.nullish(),
		description: scalar.nullish(),
		startDate: scalar.nullish(),
		endDate: scalar.nullish(),
		maxVolunteers: numeric.nullish(),
		mileageEnabled: z.union([z.boolean(), numeric]).nullish(),
		expensesEnabled: z.union([z.boolean(), numeric]).nullish(),
		shiftEnabled: z.union([z.boolean(), numeric]).nullish(),
		status: scalar.nullish(),
		availableOnline: z.union([z.boolean(), numeric]).nullish(),
		locationName: scalar.nullish(),
		address: z
			.looseObject({
				addressId: z.json().nullish(),
				isPrimaryAddress: z.json().nullish(),
				type: z.json().nullish(),
				validAddress: z.json().nullish(),
				addressLine1: z.json().nullish(),
				startDate: z.json().nullish(),
				addressLine2: z.json().nullish(),
				endDate: z.json().nullish(),
				addressLine3: z.json().nullish(),
				addressLine4: z.json().nullish(),
				city: z.json().nullish(),
				stateProvince: z.json().nullish(),
				country: z.json().nullish(),
				territory: z.json().nullish(),
				county: z.json().nullish(),
				zipCode: z.json().nullish(),
				zipCodeSuffix: z.json().nullish(),
				phone1: z.json().nullish(),
				phone1Type: z.json().nullish(),
				phone2: z.json().nullish(),
				phone2Type: z.json().nullish(),
				phone3: z.json().nullish(),
				phone3Type: z.json().nullish(),
				fax: z.json().nullish(),
				faxType: z.json().nullish(),
			})
			.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'volunteerOpportunities.delete': z.looseObject({ id: identifier.nullish() }),
	'volunteerOpportunities.update': z.looseObject({ id: identifier.nullish() }),
	'volunteerOpportunities.pageVolunteers': z.looseObject({
		volunteerList: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'volunteerOpportunities.addVolunteers': z.looseObject({
		id: identifier.nullish(),
	}),
	'volunteerOpportunities.removeVolunteers': z.looseObject({
		id: identifier.nullish(),
	}),
	'volunteerRoles.list': z.looseObject({
		volunteerRoleApis: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'volunteerRoles.get': z.looseObject({
		id: identifier.nullish(),
		name: scalar.nullish(),
		description: scalar.nullish(),
		statusColor: scalar.nullish(),
		status: scalar.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'volunteerRoles.update': z.looseObject({ id: identifier.nullish() }),
	'volunteerRoles.delete': scalar,
	'volunteerRoles.pageVolunteers': z.looseObject({
		volunteerList: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'volunteerShifts.listByOpportunityId': z.looseObject({
		opportunityShiftList: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'volunteerShifts.create': z.looseObject({ id: identifier.nullish() }),
	'volunteerShifts.get': z.looseObject({
		id: identifier.nullish(),
		occurrenceId: identifier.nullish(),
		ngOccurrenceId: identifier.nullish(),
		name: scalar.nullish(),
		startDate: scalar.nullish(),
		endDate: scalar.nullish(),
		description: scalar.nullish(),
		timezoneId: identifier.nullish(),
		maxVolunteer: numeric.nullish(),
		locationName: scalar.nullish(),
		syncLocation: z.union([z.boolean(), numeric]).nullish(),
		address: z
			.looseObject({
				addressId: z.json().nullish(),
				isPrimaryAddress: z.json().nullish(),
				type: z.json().nullish(),
				validAddress: z.json().nullish(),
				addressLine1: z.json().nullish(),
				startDate: z.json().nullish(),
				addressLine2: z.json().nullish(),
				endDate: z.json().nullish(),
				addressLine3: z.json().nullish(),
				addressLine4: z.json().nullish(),
				city: z.json().nullish(),
				stateProvince: z.json().nullish(),
				country: z.json().nullish(),
				territory: z.json().nullish(),
				county: z.json().nullish(),
				zipCode: z.json().nullish(),
				zipCodeSuffix: z.json().nullish(),
				phone1: z.json().nullish(),
				phone1Type: z.json().nullish(),
				phone2: z.json().nullish(),
				phone2Type: z.json().nullish(),
				phone3: z.json().nullish(),
				phone3Type: z.json().nullish(),
				fax: z.json().nullish(),
				faxType: z.json().nullish(),
			})
			.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'volunteerShifts.delete': z.looseObject({ id: identifier.nullish() }),
	'volunteerShifts.update': z.looseObject({ id: identifier.nullish() }),
	'volunteerShifts.pageVolunteers': z.looseObject({
		volunteerList: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'volunteerShifts.addVolunteers': z.looseObject({ id: identifier.nullish() }),
	'volunteerShifts.removeVolunteers': z.looseObject({
		id: identifier.nullish(),
	}),
	'volunteerTimeSheets.list': z.looseObject({
		timeSheetApiList: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'volunteerTimeSheets.get': z.looseObject({
		id: identifier.nullish(),
		accountId: identifier.nullish(),
		projectId: identifier.nullish(),
		weekOf: scalar.nullish(),
		timeSheetItems: z.array(z.json()).nullish(),
		status: scalar.nullish(),
		totalHours: numeric.nullish(),
		totalExpenses: numeric.nullish(),
		totalMileages: numeric.nullish(),
		approvalDatetime: scalar.nullish(),
		approvalBy: scalar.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'volunteerTimeSheets.delete': scalar,
	'volunteerTimeSheets.update': z.looseObject({ id: identifier.nullish() }),
	'customObjects.get': z.looseObject({
		objectId: identifier.nullish(),
		objectName: scalar.nullish(),
		objectLabel: scalar.nullish(),
		objectDescription: scalar.nullish(),
		objectApiName: scalar.nullish(),
		objectRecordName: scalar.nullish(),
		objectRecordDataType: scalar.nullish(),
		objectRecordDataLength: numeric.nullish(),
		objectRecordStartingNumber: scalar.nullish(),
		objectRecordDisplayFormat: scalar.nullish(),
		addToNavigation: z.union([z.boolean(), numeric]).nullish(),
		allowActivity: z.union([z.boolean(), numeric]).nullish(),
		allowReport: z.union([z.boolean(), numeric]).nullish(),
		isActive: z.union([z.boolean(), numeric]).nullish(),
		createWebhook: scalar.nullish(),
		updateWebhook: scalar.nullish(),
		deleteWebhook: scalar.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'customObjects.delete': z.looseObject({ id: identifier.nullish() }),
	'customObjects.update': z.looseObject({
		objectId: identifier.nullish(),
		objectName: scalar.nullish(),
		objectLabel: scalar.nullish(),
		objectDescription: scalar.nullish(),
		objectApiName: scalar.nullish(),
		objectRecordName: scalar.nullish(),
		objectRecordDataType: scalar.nullish(),
		objectRecordDataLength: numeric.nullish(),
		objectRecordStartingNumber: scalar.nullish(),
		objectRecordDisplayFormat: scalar.nullish(),
		addToNavigation: z.union([z.boolean(), numeric]).nullish(),
		allowActivity: z.union([z.boolean(), numeric]).nullish(),
		allowReport: z.union([z.boolean(), numeric]).nullish(),
		isActive: z.union([z.boolean(), numeric]).nullish(),
		createWebhook: scalar.nullish(),
		updateWebhook: scalar.nullish(),
		deleteWebhook: scalar.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'customObjects.list': z.looseObject({
		results: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'customObjects.create': z.looseObject({
		objectId: identifier.nullish(),
		objectName: scalar.nullish(),
		objectLabel: scalar.nullish(),
		objectDescription: scalar.nullish(),
		objectApiName: scalar.nullish(),
		objectRecordName: scalar.nullish(),
		objectRecordDataType: scalar.nullish(),
		objectRecordDataLength: numeric.nullish(),
		objectRecordStartingNumber: scalar.nullish(),
		objectRecordDisplayFormat: scalar.nullish(),
		addToNavigation: z.union([z.boolean(), numeric]).nullish(),
		allowActivity: z.union([z.boolean(), numeric]).nullish(),
		allowReport: z.union([z.boolean(), numeric]).nullish(),
		isActive: z.union([z.boolean(), numeric]).nullish(),
		createWebhook: scalar.nullish(),
		updateWebhook: scalar.nullish(),
		deleteWebhook: scalar.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'customObjects.statusUpdate': z.looseObject({
		objectId: identifier.nullish(),
		objectName: scalar.nullish(),
		objectLabel: scalar.nullish(),
		objectDescription: scalar.nullish(),
		objectApiName: scalar.nullish(),
		objectRecordName: scalar.nullish(),
		objectRecordDataType: scalar.nullish(),
		objectRecordDataLength: numeric.nullish(),
		objectRecordStartingNumber: scalar.nullish(),
		objectRecordDisplayFormat: scalar.nullish(),
		addToNavigation: z.union([z.boolean(), numeric]).nullish(),
		allowActivity: z.union([z.boolean(), numeric]).nullish(),
		allowReport: z.union([z.boolean(), numeric]).nullish(),
		isActive: z.union([z.boolean(), numeric]).nullish(),
		createWebhook: scalar.nullish(),
		updateWebhook: scalar.nullish(),
		deleteWebhook: scalar.nullish(),
		timestamps: z
			.looseObject({
				createdBy: z.json().nullish(),
				createdDateTime: z.json().nullish(),
				lastModifiedBy: z.json().nullish(),
				lastModifiedDateTime: z.json().nullish(),
			})
			.nullish(),
	}),
	'customObjects.emailNotification': z.looseObject({
		notificationType: scalar.nullish(),
		enable: z.union([z.boolean(), numeric]).nullish(),
	}),
	'customObjectFields.get': z.looseObject({
		id: identifier.nullish(),
		fieldLabel: scalar.nullish(),
		apiName: scalar.nullish(),
		fieldDataType: scalar.nullish(),
		fieldDescription: scalar.nullish(),
		fieldHelpText: scalar.nullish(),
		isInternal: z.union([z.boolean(), numeric]).nullish(),
		attribute: map.nullish(),
	}),
	'customObjectFields.delete': z.looseObject({ id: identifier.nullish() }),
	'customObjectFields.update': z.looseObject({
		id: identifier.nullish(),
		fieldLabel: scalar.nullish(),
		apiName: scalar.nullish(),
		fieldDataType: scalar.nullish(),
		fieldDescription: scalar.nullish(),
		fieldHelpText: scalar.nullish(),
		isInternal: z.union([z.boolean(), numeric]).nullish(),
		attribute: map.nullish(),
	}),
	'customObjectFields.list': z.looseObject({
		results: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'customObjectFields.create': z.looseObject({
		id: identifier.nullish(),
		fieldLabel: scalar.nullish(),
		apiName: scalar.nullish(),
		fieldDataType: scalar.nullish(),
		fieldDescription: scalar.nullish(),
		fieldHelpText: scalar.nullish(),
		isInternal: z.union([z.boolean(), numeric]).nullish(),
		attribute: map.nullish(),
	}),
	'customObjectFields.masterDetailObjects': z.looseObject({
		results: z.array(z.json()),
	}),
	'customObjectFields.lookupObjects': z.looseObject({
		results: z.array(z.json()),
	}),
	'customObjectFormLayouts.get': z.looseObject({
		layoutName: scalar.nullish(),
		isDefault: z.union([z.boolean(), numeric]).nullish(),
		formFields: z.looseObject({ layoutField: z.json().nullish() }).nullish(),
		childTables: z
			.looseObject({ customObjectRelation: z.json().nullish() })
			.nullish(),
		objectApiName: scalar.nullish(),
	}),
	'customObjectFormLayouts.delete': z.looseObject({ id: identifier.nullish() }),
	'customObjectFormLayouts.update': z.looseObject({
		layoutName: scalar.nullish(),
		isDefault: z.union([z.boolean(), numeric]).nullish(),
		formFields: z.looseObject({ layoutField: z.json().nullish() }).nullish(),
		childTables: z
			.looseObject({ customObjectRelation: z.json().nullish() })
			.nullish(),
		objectApiName: scalar.nullish(),
		layoutId: identifier.nullish(),
	}),
	'customObjectFormLayouts.list': z.looseObject({
		results: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'customObjectFormLayouts.create': z.looseObject({
		layoutName: scalar.nullish(),
		isDefault: z.union([z.boolean(), numeric]).nullish(),
		formFields: z.looseObject({ layoutField: z.json().nullish() }).nullish(),
		childTables: z
			.looseObject({ customObjectRelation: z.json().nullish() })
			.nullish(),
		objectApiName: scalar.nullish(),
		layoutId: identifier.nullish(),
	}),
	'customObjectListLayouts.get': z.looseObject({
		layoutName: scalar.nullish(),
		isDefault: z.union([z.boolean(), numeric]).nullish(),
		searchCriteriaFields: z
			.looseObject({ layoutField: z.json().nullish() })
			.nullish(),
		listFields: z.looseObject({ layoutField: z.json().nullish() }).nullish(),
		objectApiName: scalar.nullish(),
	}),
	'customObjectListLayouts.delete': z.looseObject({ id: identifier.nullish() }),
	'customObjectListLayouts.update': z.looseObject({
		layoutName: scalar.nullish(),
		isDefault: z.union([z.boolean(), numeric]).nullish(),
		searchCriteriaFields: z
			.looseObject({ layoutField: z.json().nullish() })
			.nullish(),
		listFields: z.looseObject({ layoutField: z.json().nullish() }).nullish(),
		objectApiName: scalar.nullish(),
		layoutId: identifier.nullish(),
	}),
	'customObjectListLayouts.list': z.looseObject({
		results: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'customObjectListLayouts.create': z.looseObject({
		layoutName: scalar.nullish(),
		isDefault: z.union([z.boolean(), numeric]).nullish(),
		searchCriteriaFields: z
			.looseObject({ layoutField: z.json().nullish() })
			.nullish(),
		listFields: z.looseObject({ layoutField: z.json().nullish() }).nullish(),
		objectApiName: scalar.nullish(),
		layoutId: identifier.nullish(),
	}),
	'customObjectRecords.get': z.looseObject({
		recordId: identifier.nullish(),
		recordData: z.array(z.json()).nullish(),
	}),
	'customObjectRecords.delete': z.looseObject({ id: identifier.nullish() }),
	'customObjectRecords.update': z.looseObject({
		recordId: identifier.nullish(),
		recordData: z.array(z.json()).nullish(),
	}),
	'customObjectRecords.create': z.looseObject({
		recordId: identifier.nullish(),
		recordData: z.array(z.json()).nullish(),
	}),
	'customObjectRecords.list': z.looseObject({
		results: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'customObjectRelations.listRelations': z.looseObject({
		customObjectRelation: z.array(z.json()),
	}),
	'customObjectValidators.get': z.looseObject({
		id: identifier.nullish(),
		validatorName: scalar.nullish(),
		errorMessage: scalar.nullish(),
		description: scalar.nullish(),
		validatorExpression: scalar.nullish(),
		isActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'customObjectValidators.delete': z.looseObject({
		id: identifier.nullish(),
		validatorName: scalar.nullish(),
		errorMessage: scalar.nullish(),
		description: scalar.nullish(),
		validatorExpression: scalar.nullish(),
		isActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'customObjectValidators.update': z.looseObject({
		id: identifier.nullish(),
		validatorName: scalar.nullish(),
		errorMessage: scalar.nullish(),
		description: scalar.nullish(),
		validatorExpression: scalar.nullish(),
		isActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'customObjectValidators.list': z.looseObject({
		results: z.array(z.json()),
		pagination: map.nullish(),
	}),
	'customObjectValidators.create': z.looseObject({
		id: identifier.nullish(),
		validatorName: scalar.nullish(),
		errorMessage: scalar.nullish(),
		description: scalar.nullish(),
		validatorExpression: scalar.nullish(),
		isActive: z.union([z.boolean(), numeric]).nullish(),
	}),
	'households.update': z.looseObject({ id: identifier.nullish() }),
	'households.delete': z.looseObject({ id: identifier.nullish() }),
	'households.create': z.looseObject({ id: identifier.nullish() }),
	'households.listRelationTypes': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			isSymmetric: z.json().nullish(),
			pairRelationType: z.json().nullish(),
			status: z.json().nullish(),
			isDefault: z.json().nullish(),
			category: z.json().nullish(),
		}),
	),
	'households.listHousehold': z.array(
		z.looseObject({
			id: z.json().nullish(),
			name: z.json().nullish(),
			salutation: z.json().nullish(),
			contacts: z.json().nullish(),
		}),
	),
	'accounts.deleteContact': z
		.looseObject({ accountId: identifier.nullish() })
		.nullable(),
	'customFields.deleteGroup': map.nullable(),
	'customFields.updateGroup': map.nullable(),
	'volunteerGroups.create': z.looseObject({ id: identifier.nullish() }),
	'volunteerRoles.create': z.looseObject({ id: identifier.nullish() }),
	'volunteerTimeSheets.create': z.looseObject({
		id: identifier.nullish(),
	}),
	'accounts.createWithEmail': z
		.looseObject({ id: identifier.nullish() })
		.nullable(),
	'campaigns.createActive': z
		.looseObject({ id: identifier.nullish() })
		.nullable(),
};
