import { z } from 'zod';

// Response shapes from Kroger's public Postman collection.
export const responses = {
	profile: z.looseObject({
		data: z
			.looseObject({
				id: z.looseObject({}).nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				pagination: z
					.looseObject({
						total: z.number().nullish(),
						start: z.number().nullish(),
						limit: z.number().nullish(),
					})
					.nullish(),
				warnings: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	productList: z.looseObject({
		data: z
			.array(
				z.looseObject({
					productId: z.string().nullish(),
					aisleLocations: z
						.array(
							z.looseObject({
								bayNumber: z.string().nullish(),
								description: z.string().nullish(),
								number: z.string().nullish(),
								numberOfFacings: z.string().nullish(),
								sequenceNumber: z.string().nullish(),
								side: z.string().nullish(),
								shelfNumber: z.string().nullish(),
								shelfPositionInBay: z.string().nullish(),
							}),
						)
						.nullish(),
					brand: z.string().nullish(),
					categories: z.array(z.string()).nullish(),
					countryOrigin: z.string().nullish(),
					description: z.string().nullish(),
					items: z
						.array(
							z.looseObject({
								itemId: z.string().nullish(),
								inventory: z
									.looseObject({
										stockLevel: z.string().nullish(),
									})
									.nullish(),
								favorite: z.boolean().nullish(),
								fulfillment: z
									.looseObject({
										curbside: z.boolean().nullish(),
										delivery: z.boolean().nullish(),
									})
									.nullish(),
								price: z
									.looseObject({
										regular: z.number().nullish(),
										promo: z.number().nullish(),
									})
									.nullish(),
								size: z.string().nullish(),
							}),
						)
						.nullish(),
					itemInformation: z
						.looseObject({
							depth: z.string().nullish(),
							height: z.string().nullish(),
							width: z.string().nullish(),
						})
						.nullish(),
					temperature: z
						.looseObject({
							indicator: z.string().nullish(),
							heatSensitive: z.boolean().nullish(),
						})
						.nullish(),
					images: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								default: z.boolean().nullish(),
							}),
						)
						.nullish(),
					upc: z.string().nullish(),
				}),
			)
			.nullish(),
		meta: z
			.looseObject({
				pagination: z
					.looseObject({
						total: z.number().nullish(),
						start: z.number().nullish(),
						limit: z.number().nullish(),
					})
					.nullish(),
				warnings: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	product: z.looseObject({
		data: z
			.looseObject({
				productId: z.string().nullish(),
				aisleLocations: z
					.array(
						z.looseObject({
							bayNumber: z.string().nullish(),
							description: z.string().nullish(),
							number: z.string().nullish(),
							numberOfFacings: z.string().nullish(),
							sequenceNumber: z.string().nullish(),
							side: z.string().nullish(),
							shelfNumber: z.string().nullish(),
							shelfPositionInBay: z.string().nullish(),
						}),
					)
					.nullish(),
				brand: z.string().nullish(),
				categories: z.array(z.string()).nullish(),
				countryOrigin: z.string().nullish(),
				description: z.string().nullish(),
				items: z
					.array(
						z.looseObject({
							itemId: z.string().nullish(),
							inventory: z
								.looseObject({
									stockLevel: z.string().nullish(),
								})
								.nullish(),
							favorite: z.boolean().nullish(),
							fulfillment: z
								.looseObject({
									curbside: z.boolean().nullish(),
									delivery: z.boolean().nullish(),
								})
								.nullish(),
							price: z
								.looseObject({
									regular: z.number().nullish(),
									promo: z.number().nullish(),
								})
								.nullish(),
							size: z.string().nullish(),
						}),
					)
					.nullish(),
				itemInformation: z
					.looseObject({
						depth: z.string().nullish(),
						height: z.string().nullish(),
						width: z.string().nullish(),
					})
					.nullish(),
				temperature: z
					.looseObject({
						indicator: z.string().nullish(),
						heatSensitive: z.boolean().nullish(),
					})
					.nullish(),
				images: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							default: z.boolean().nullish(),
						}),
					)
					.nullish(),
				upc: z.string().nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				pagination: z
					.looseObject({
						total: z.number().nullish(),
						start: z.number().nullish(),
						limit: z.number().nullish(),
					})
					.nullish(),
				warnings: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	location: z.looseObject({
		data: z
			.looseObject({
				address: z
					.looseObject({
						addressLine1: z.string().nullish(),
						addressLine2: z.string().nullish(),
						city: z.string().nullish(),
						county: z.string().nullish(),
						state: z.string().nullish(),
						zipCode: z.string().nullish(),
					})
					.nullish(),
				chain: z.string().nullish(),
				phone: z.string().nullish(),
				departments: z
					.array(
						z.looseObject({
							departmentId: z.string().nullish(),
							name: z.string().nullish(),
							phone: z.string().nullish(),
							hours: z
								.looseObject({
									Open24: z.boolean().nullish(),
									monday: z
										.looseObject({
											open: z.string().nullish(),
											close: z.string().nullish(),
											open24: z.boolean().nullish(),
										})
										.nullish(),
									tuesday: z
										.looseObject({
											open: z.string().nullish(),
											close: z.string().nullish(),
											open24: z.boolean().nullish(),
										})
										.nullish(),
									wednesday: z
										.looseObject({
											open: z.string().nullish(),
											close: z.string().nullish(),
											open24: z.boolean().nullish(),
										})
										.nullish(),
									thursday: z
										.looseObject({
											open: z.string().nullish(),
											close: z.string().nullish(),
											open24: z.boolean().nullish(),
										})
										.nullish(),
									friday: z
										.looseObject({
											open: z.string().nullish(),
											close: z.string().nullish(),
											open24: z.boolean().nullish(),
										})
										.nullish(),
									saturday: z
										.looseObject({
											open: z.string().nullish(),
											close: z.string().nullish(),
											open24: z.boolean().nullish(),
										})
										.nullish(),
									sunday: z
										.looseObject({
											open: z.string().nullish(),
											close: z.string().nullish(),
											open24: z.boolean().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				geolocation: z
					.looseObject({
						latLng: z.string().nullish(),
						latitude: z.number().nullish(),
						longitude: z.number().nullish(),
					})
					.nullish(),
				hours: z
					.looseObject({
						Open24: z.boolean().nullish(),
						gmtOffset: z.string().nullish(),
						timezone: z.string().nullish(),
						friday: z
							.looseObject({
								open: z.string().nullish(),
								close: z.string().nullish(),
								open24: z.boolean().nullish(),
							})
							.nullish(),
						monday: z
							.looseObject({
								open: z.string().nullish(),
								close: z.string().nullish(),
								open24: z.boolean().nullish(),
							})
							.nullish(),
						saturday: z
							.looseObject({
								open: z.string().nullish(),
								close: z.string().nullish(),
								open24: z.boolean().nullish(),
							})
							.nullish(),
						sunday: z
							.looseObject({
								open: z.string().nullish(),
								close: z.string().nullish(),
								open24: z.boolean().nullish(),
							})
							.nullish(),
						thursday: z
							.looseObject({
								open: z.string().nullish(),
								close: z.string().nullish(),
								open24: z.boolean().nullish(),
							})
							.nullish(),
						tuesday: z
							.looseObject({
								open: z.string().nullish(),
								close: z.string().nullish(),
								open24: z.boolean().nullish(),
							})
							.nullish(),
						wednesday: z
							.looseObject({
								open: z.string().nullish(),
								close: z.string().nullish(),
								open24: z.boolean().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				locationId: z.string().nullish(),
				storeNumber: z.string().nullish(),
				divisionNumber: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				pagination: z
					.looseObject({
						total: z.number().nullish(),
						start: z.number().nullish(),
						limit: z.number().nullish(),
					})
					.nullish(),
				warnings: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	locationList: z.looseObject({
		data: z
			.array(
				z.looseObject({
					address: z
						.looseObject({
							addressLine1: z.string().nullish(),
							addressLine2: z.string().nullish(),
							city: z.string().nullish(),
							county: z.string().nullish(),
							state: z.string().nullish(),
							zipCode: z.string().nullish(),
						})
						.nullish(),
					chain: z.string().nullish(),
					phone: z.string().nullish(),
					departments: z
						.array(
							z.looseObject({
								departmentId: z.string().nullish(),
								name: z.string().nullish(),
								phone: z.string().nullish(),
								hours: z
									.looseObject({
										Open24: z.boolean().nullish(),
										monday: z.looseObject({}).nullish(),
										tuesday: z.looseObject({}).nullish(),
										wednesday: z.looseObject({}).nullish(),
										thursday: z.looseObject({}).nullish(),
										friday: z.looseObject({}).nullish(),
										saturday: z.looseObject({}).nullish(),
										sunday: z.looseObject({}).nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					geolocation: z
						.looseObject({
							latLng: z.string().nullish(),
							latitude: z.number().nullish(),
							longitude: z.number().nullish(),
						})
						.nullish(),
					hours: z
						.looseObject({
							Open24: z.boolean().nullish(),
							gmtOffset: z.string().nullish(),
							timezone: z.string().nullish(),
							friday: z
								.looseObject({
									open: z.string().nullish(),
									close: z.string().nullish(),
									open24: z.boolean().nullish(),
								})
								.nullish(),
							monday: z
								.looseObject({
									open: z.string().nullish(),
									close: z.string().nullish(),
									open24: z.boolean().nullish(),
								})
								.nullish(),
							saturday: z
								.looseObject({
									open: z.string().nullish(),
									close: z.string().nullish(),
									open24: z.boolean().nullish(),
								})
								.nullish(),
							sunday: z
								.looseObject({
									open: z.string().nullish(),
									close: z.string().nullish(),
									open24: z.boolean().nullish(),
								})
								.nullish(),
							thursday: z
								.looseObject({
									open: z.string().nullish(),
									close: z.string().nullish(),
									open24: z.boolean().nullish(),
								})
								.nullish(),
							tuesday: z
								.looseObject({
									open: z.string().nullish(),
									close: z.string().nullish(),
									open24: z.boolean().nullish(),
								})
								.nullish(),
							wednesday: z
								.looseObject({
									open: z.string().nullish(),
									close: z.string().nullish(),
									open24: z.boolean().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					locationId: z.string().nullish(),
					storeNumber: z.string().nullish(),
					divisionNumber: z.string().nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
		meta: z
			.looseObject({
				pagination: z
					.looseObject({
						total: z.number().nullish(),
						start: z.number().nullish(),
						limit: z.number().nullish(),
					})
					.nullish(),
				warnings: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	chainList: z.looseObject({
		data: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					divisionNumbers: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		meta: z
			.looseObject({
				pagination: z
					.looseObject({
						total: z.number().nullish(),
						start: z.number().nullish(),
						limit: z.number().nullish(),
					})
					.nullish(),
				warnings: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	chain: z.looseObject({
		data: z
			.looseObject({
				name: z.string().nullish(),
				divisionNumbers: z.array(z.string()).nullish(),
			})
			.nullish(),
		meta: z.looseObject({}).nullish(),
	}),
	departmentList: z.looseObject({
		data: z
			.array(
				z.looseObject({
					departmentId: z.string().nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
		meta: z
			.looseObject({
				pagination: z
					.looseObject({
						total: z.number().nullish(),
						start: z.number().nullish(),
						limit: z.number().nullish(),
					})
					.nullish(),
				warnings: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	department: z.looseObject({
		data: z
			.looseObject({
				departmentId: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		meta: z.looseObject({}).nullish(),
	}),
} as const;
