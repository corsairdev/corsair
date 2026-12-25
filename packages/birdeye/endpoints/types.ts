import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// An ID in a reply can be empty.
const replyId = z.union([z.string(), z.number()]);
// Birdeye writes most dates month first, and a few year first. Days that do not exist are refused.
const real = (y: number, m: number, d: number) => {
	const t = new Date(Date.UTC(y, m - 1, d));
	return t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
};
const usDate = z
	.string()
	.regex(/^\d{1,2}\/\d{1,2}\/\d{4}$/, 'Use MM/DD/YYYY')
	.refine((v) => {
		const [m, d, y] = v.split('/').map(Number);
		return real(y!, m!, d!);
	}, 'Not a date on the calendar');
const isoDay = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/, 'Use YYYY-MM-DD')
	.refine((v) => {
		const [y, m, d] = v.split('-').map(Number);
		return real(y!, m!, d!);
	}, 'Not a date on the calendar');
const money = z.strictObject({
	amount: z
		.string()
		.regex(/^\d+(\.\d+)?$/)
		.describe('Decimal text, such as 1500.00.'),
	currencyCode: z.string().length(3),
});
// Replies hide keys in an address with ***. Saved back, that would replace the working address.
const masked = (value: string) => {
	try {
		const url = new URL(value);
		return [url.password, ...url.searchParams.values()].some(
			(part) => decodeURIComponent(part) === '***',
		);
	} catch {
		return false;
	}
};
const hiddenPart = 'A reply hid part of this. Send the full value';
const unmasked = z
	.string()
	.min(1)
	.refine((v) => v !== '***', hiddenPart);
// Comes with a read and can not be changed here. It is accepted, so a record can be sent back whole, and left out of the request.
const fromRead = z
	.json()
	.optional()
	.describe("From the read. It can't be changed here, so it is not sent.");
export const birdeyeEndpointInputSchemas = {
	'business.create': z.strictObject({
		resellerId: identifier.describe('Id of the Reseller.'),
		email: z.string().describe('Business Email id.'),
		body: z.strictObject({
			businessName: z
				.string()
				.describe('Name of the Business that needs to be added'),
			zip: z
				.union([z.string(), z.number()])
				.describe('Postal code of the business location'),
			type: z.string().optional().describe('Type of the Business.'),
			phone: z
				.union([z.string(), z.number()])
				.describe('Phone number of the Business.'),
			entityCategory: z
				.string()
				.optional()
				.describe(
					'Specifies the category of the business entity being created or updated.',
				),
			countryCode: z
				.string()
				.optional()
				.describe('This field is mandatory for non US locations.'),
			aggrOptions: z
				.number()
				.optional()
				.describe(
					'Aggregation Options to enable/disable aggregations. Possible values are [0,1]',
				),
		}),
	}),
	'business.search': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			searchStr: z
				.string()
				.optional()
				.describe(
					'Search criteria for business. This could be business name or number.',
				),
			sortBy: z
				.string()
				.optional()
				.describe(
					'Results can be sorted by name, createdAt, and createdBy. By default is createdAt.',
				),
			sortOrder: z
				.string()
				.optional()
				.describe(
					'The SORT order, Possible values "ASC" or "DESC". By default is "DESC".',
				),
			startIndex: z
				.number()
				.optional()
				.describe(
					'Once sorted, it defines starting from which index a page (number of specified search results) is to be created.',
				),
			pageSize: z
				.number()
				.optional()
				.describe(
					'Determines the number of search results in the response. Users can set a desired value to limit results, e.g., pageSize=25 shows the top 25 business listings. The Default value is 25.',
				),
		}),
	}),
	'business.get': z.strictObject({
		businessId: segment.describe('Id of the Business.'),
	}),
	'business.update': z.strictObject({
		businessId: segment.describe(
			'The ID from business.getTree. Birdeye calls it the business number here, but its example is the short ID. If it is refused as not found, try the long number.',
		),
		body: z.strictObject({
			name: z
				.string()
				.nullable()
				.optional()
				.describe('Name of the Business/Product (Max 250 character long).'),
			alias: z
				.string()
				.nullable()
				.optional()
				.describe('Alias, Your internal way of identifying this location.'),
			isAddressHidden: z
				.number()
				.optional()
				.describe(
					'If your business doesn’t have a place for your customers to visit, then you can hide your street address. 1 -> hide, 0 -> unhide (Note that this isn’t supported by all sites).',
				),
			location: z
				.strictObject({
					address1: z
						.string()
						.nullable()
						.optional()
						.describe('Address of the business/location.'),
					address2: z
						.string()
						.nullable()
						.optional()
						.describe('Address of the business/location.'),
					subLocality: z
						.string()
						.nullable()
						.optional()
						.describe(
							'(Char 4-80) Mandatory for: New Zealand (Enter the Suburb) Other Countries: This field is not required. Any data entered here for countries outside of New Zealand will be ignored by the system.',
						),
					city: z
						.string()
						.nullable()
						.optional()
						.describe('City (Max 1000 character long).'),
					state: z
						.string()
						.nullable()
						.optional()
						.describe('State (2 character state code).'),
					countryCode: z
						.string()
						.nullable()
						.optional()
						.describe('Country Code (2 character country code).'),
					zip: z.string().nullable().describe('Zip Code.'),
					countryName: fromRead,
				})
				.nullable()
				.optional()
				.describe('Business address'),
			emailId: z.string().nullable().describe('Business Email ID.'),
			phone: z
				.string()
				.nullable()
				.describe('Business Phone (Required) Format is (xxx) xxx-xxxx.'),
			fax: z
				.string()
				.nullable()
				.optional()
				.describe('Fax number Format is (xxx) xxx-xxxx.'),
			websiteUrl: z
				.string()
				.nullable()
				.optional()
				.describe('Business website url.'),
			establishedYear: z.number().optional().describe('Year established'),
			timezone: z
				.string()
				.nullable()
				.optional()
				.describe('Timezone of the business.'),
			languages: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('Language.'),
			isServiceAreaProvider: z
				.string()
				.nullable()
				.optional()
				.describe(
					'To select whether the business is Service Area Business Type. Default value is : No.',
				),
			serviceAreas: z
				.array(
					z.strictObject({
						description: z
							.string()
							.nullable()
							.optional()
							.describe('For supported service areas,.'),
						placeId: fromRead,
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Service Area information. You can enter upto 10 service area addresses in one request',
				),
			working24x7: z
				.number()
				.nullable()
				.optional()
				.describe('Whether business is 24x7 open or not (0-false, 1-true).'),
			hoursOfOperations: z
				.array(
					z.strictObject({
						day: z
							.number()
							.nullable()
							.optional()
							.describe('0(Monday), 1(Tuesday), 2(Wednesday) and so on.'),
						workingHours: z
							.array(
								z.strictObject({
									startHour: z
										.string()
										.nullable()
										.optional()
										.describe('Start hour 9:00 (9 AM), 18:00 (6 PM)'),
									endHour: z
										.string()
										.nullable()
										.optional()
										.describe('End hour 9:00 (9 AM), 18:00 (6 PM)'),
								}),
							)
							.nullable()
							.optional()
							.describe('Working hours of the business'),
						isOpen: z
							.number()
							.nullable()
							.optional()
							.describe('0 (Business closed today), 1 (open)'),
						comment: z
							.string()
							.nullable()
							.optional()
							.describe('Add the special instruction.'),
					}),
				)
				.nullable()
				.optional()
				.describe('Working hours of business for each day.'),
			specialHours: z
				.array(
					z.strictObject({
						specialDate: usDate
							.optional()
							.describe('It should be "MM/DD/YYYY".'),
						startHour: z
							.string()
							.optional()
							.describe('Start hour 9:00 (9 AM), 18:00 (6 PM)'),
						endHour: z
							.string()
							.optional()
							.describe('End hour 9:00 (9 AM), 18:00 (6 PM)'),
						isOpen: z
							.number()
							.optional()
							.describe('0(Business closed today), 1 (open)'),
					}),
				)
				.optional()
				.describe('Special hours of business.'),
			businessStatus: z
				.string()
				.optional()
				.describe(
					"The business status on the listing page can be set to Open, Temporarily Closed, Permanently Closed, or Opening Soon. A Reopen Date is mandatory for 'Temporarily Closed' and 'Opening Soon' statuses, while optional for 'Open'.",
				),
			reopenDate: usDate
				.optional()
				.describe(
					"Reopen Date is required for the 'Temporarily Closed' and 'Opening Soon' statuses, and optional for 'Open.' The date must be in the 'MM/dd/yyyy' format.",
				),
			services: z
				.string()
				.nullable()
				.describe(
					'Services (Comma separated list of services offered; used for SEO).',
				),
			keywords: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Keywords about the business. Useful in SEO. Business keyword cannot be more than 1000 characters.',
				),
			products: z.string().optional(),
			appointmentLink: z
				.string()
				.optional()
				.describe(
					'Let customers book appointments by redirecting them to your appointments page.',
				),
			reservationLink: z
				.string()
				.optional()
				.describe(
					'Let customers reserve tables by linking them to your reservations page.',
				),
			menuLink: z
				.string()
				.optional()
				.describe(
					'Show customers what you serve by linking them to your menu.',
				),
			orderAheadLink: z
				.string()
				.optional()
				.describe(
					'Let customers place delivery and pick-up orders by linking them to your ordering page.',
				),
			impressum: z
				.string()
				.optional()
				.describe(
					'In certain countries (like Austria, Germany and Switzerland), businesses may be required by law to include a statement of ownership on their web presence.',
				),
			payment: z
				.string()
				.nullable()
				.optional()
				.describe('Payment Type (Max 250 character long).'),
			localPhoneNumber: z.string().optional().describe('Local phone number.'),
			tollFreePhoneNumber: z.string().optional().describe('Tollfree number.'),
			androidAppURL: z.string().optional().describe('Android app url.'),
			iosAppURL: z.string().optional().describe('IOS app url.'),
			logoUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Logo Image. Minimum 250 x 250px. Recommended: 720 X 720 px. 10 KB min.',
				),
			gmbLogoOptOut: z
				.number()
				.optional()
				.describe(
					'Update profile photo on your google my business page. (1-false,0-true).',
				),
			fbLogoOptOut: z
				.number()
				.optional()
				.describe(
					'Update profile photo on your facebook profile. (1-false,0-true).',
				),
			gmbCoverOptOut: z
				.number()
				.optional()
				.describe(
					'Update cover photo on your google my business page. (1-false,0-true).',
				),
			fbCoverOptOut: z
				.number()
				.optional()
				.describe(
					'Update cover photo on your facebook profile. (1-false,0-true).',
				),
			coverImageUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Cover image URL for business displayed on custom review site. Format: JPG, JPEG, PNG. Minimum 1296 x 367px.',
				),
			gmbCover: z
				.string()
				.nullable()
				.optional()
				.describe('Google Cover Image Url.'),
			facebookCover: z
				.string()
				.nullable()
				.optional()
				.describe('Facebook Cover Image Url.'),
			coverBusinessInfoLayout: z
				.string()
				.optional()
				.describe('Show on your Birdeye profile. Possible value will be'),
			covidInfo: z
				.strictObject({
					postDescription: z
						.string()
						.optional()
						.describe('Post will be update on gmb & FB'),
					covid19SupportLink: z
						.string()
						.optional()
						.describe('Should be a valid covid19 support url'),
					virtualCareLink: z
						.string()
						.optional()
						.describe('Should be a valid url virtual care link'),
				})
				.optional()
				.describe('Provide covid related update in.'),
			bingListing: z
				.strictObject({
					primaryCategoryBing: z
						.string()
						.optional()
						.describe('Primary category of bing.'),
					bingPhoneNumber: z
						.string()
						.optional()
						.describe(
							'You can provide a phone number which will be pushed only to your Bing listing site and will override the primary phone number set.',
						),
					categories: z
						.string()
						.optional()
						.describe('You can add up to 3 categories.'),
					bingDescription: z
						.string()
						.optional()
						.describe('Bing description cannot be more than 4096 characters.'),
				})
				.optional()
				.describe('Provide bing data for listing purpose.'),
			internalListing: z
				.strictObject({
					description: z
						.string()
						.optional()
						.describe(
							'Business description cannot be more than 5000 characters.',
						),
					category: z.string().describe('Primary category of business.'),
					subcategory: z
						.string()
						.describe('You can add up to 3 subcategories.'),
					displayCategory: z
						.string()
						.optional()
						.describe(
							'Choose one of the category either from primary category or from sub categories.',
						),
				})
				.optional()
				.describe('Provide data for microsite listing purpose.'),
			facebookListing: z
				.strictObject({
					category: z
						.string()
						.optional()
						.describe('You can add up to 3 categories.'),
					facebookDescription: z
						.string()
						.optional()
						.describe(
							'About/Bio description for your business page. Facebook description cannot be more than 255 characters.',
						),
					facebookPrivacyAndLegalDescription: z
						.string()
						.optional()
						.describe(
							'This will update the description under the Privacy and Legal information of your page and cannot be more than 32000 characters.',
						),
					facebookPhoneNumber: z
						.string()
						.optional()
						.describe(
							'Phone number for facebook profile. This phone number will override the main phone number on your Facebook business page',
						),
				})
				.optional()
				.describe('Provide data for facebook listing purpose.'),
			gmbListing: z
				.strictObject({
					googleWebsiteUrl: z
						.string()
						.optional()
						.describe('Website url will update on google listing.'),
					googlePhoneNumber: z
						.string()
						.optional()
						.describe(
							'You can provide a phone number which will be pushed only to your google listing site and will override the primary phone number set.',
						),
					googleStoreId: identifier.optional().describe('Store id for google.'),
					primaryCategoryGmb: z
						.string()
						.optional()
						.describe('Primary category of google.'),
					additionalCategory: z
						.string()
						.optional()
						.describe('You can add up to 9 subcategories.'),
					googleDescription: z
						.string()
						.optional()
						.describe('Google description cannot be more than 750 characters.'),
					attributes: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Google my business attributes are highly visible statements about your business that appear on your Google My Business listing. Supported attributes are',
						),
					foodDelivery: z
						.string()
						.optional()
						.describe(
							'Enter the redirect URL where customers can place delivery orders.This field is applicable for hospitality business and is category dependent.Example http://www.ubereats.com',
						),
					foodTakeout: z
						.string()
						.optional()
						.describe(
							"Enter the redirect URL where customers can place 'takeout' food orders. This field is applicable for hospitality business and is category dependent.Example : http://www.ubereats.com",
						),
				})
				.optional()
				.describe('Provide data for gmb listing purpose.'),
			socialProfileURLs: z
				.strictObject({
					facebookUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Facebook URL.'),
					twitterUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business Twitter URL.'),
					linkedInUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business LinkedId URL.'),
					googleUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business Google URL.'),
					youTubeUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business Youtube URL.'),
					linkedinUrl: fromRead,
				})
				.nullable()
				.optional()
				.describe('Profile URLs for business on top rated social sites'),
			isSEOEnabled: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Enable/Disbale search engine indexing of business profile. Valid values are "true","false". Default is "true".',
				),
			externalReferenceId: identifier
				.optional()
				.describe('It should be a unique value for location identifier.'),
			customFields: z
				.strictObject({
					type: z.string().optional().describe('Type of field.'),
					fieldValue: z.string().optional().describe('Custom field value.'),
					fieldName: z
						.string()
						.describe(
							'Name of custom field (Make sure to enter the same fieldName or else the new field will be created).',
						),
					id: identifier.describe(
						'fieldId of the custom field created earlier.',
					),
				})
				.optional()
				.describe('Custom Field To be Updated'),
			entityCategory: z
				.string()
				.optional()
				.describe(
					'Specifies the category of the business entity being created or updated.',
				),
			businessId: fromRead,
			description: fromRead,
			reviewCount: fromRead,
			avgRating: fromRead,
			status: fromRead,
			type: fromRead,
			category: fromRead,
			websiteURL: fromRead,
			logoURL: fromRead,
			coverImageURL: fromRead,
			baseUrl: fromRead,
		}),
	}),
	'business.remove': z.strictObject({
		businessId: segment.describe('Id of the Business.'),
	}),
	'business.setStatus': z.strictObject({
		businessId: segment.describe(
			'Business id whose status has to be changed. Returned by create business API',
		),
		status: z.enum(['active', 'inactive']),
	}),
	'business.listChildren': z.strictObject({
		businessId: identifier.describe('Reseller/Sub-reseller/Enterprise Id.'),
	}),
	'business.setProfileTabs': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		body: z.strictObject({
			profileTabs: z
				.array(
					z.strictObject({
						tabType: z
							.string()
							.describe(
								'Valid values are "Reviews", "Feedback", "FAQ", "Aboutus", "Map", "Appointment" or "BusinessOwner".',
							),
						label: z
							.string()
							.optional()
							.describe('Name on the tab. Max length 30 character.'),
						showOnProfile: z
							.number()
							.describe('Show on profile Valid values "0" or "1".'),
						showOnWebsite: z
							.number()
							.describe('Show on website Valid values "0" or "1".'),
						showOnFacebook: z
							.number()
							.describe('Show on Facebook Valid values "0" or "1".'),
						url: z.string().optional().describe('Valid url for tab.'),
					}),
				)
				.min(1)
				.optional(),
		}),
	}),
	'business.getHierarchy': z.strictObject({
		businessId: segment.describe('Id of the Business.'),
	}),
	'business.getTree': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
	}),
	'business.setHierarchyLevel': z.strictObject({
		businessId: segment.describe('Id of the Business.'),
		body: z
			.record(z.string().min(1), z.string())
			.refine((v) => Object.keys(v).length > 0)
			.describe('Level names and values, such as {"Region":"West"}.'),
	}),
	'business.listTimezones': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
	}),
	'reports.getProfileViews': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe(
					'list of the unique business ids associated with a business eg: [123456789, 987656789]',
				),
			startDate: isoDay.describe('yyyy-MM-dd eg: "2020-11-10"'),
			endDate: isoDay.describe('yyyy-MM-dd eg: "2020-11-10"'),
			limit: z.number().optional().describe('page size. default: 25'),
			startIndex: z.number().optional().describe('default: 0'),
			sortby: z
				.string()
				.optional()
				.describe('"location" or "total" default: total.'),
			order: z.string().optional().describe('"asc" or "desc" default: desc'),
		}),
	}),
	'profileCards.list': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
	}),
	'profileCards.create': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			title: z.string().describe('Title shown on the custom card.'),
			description: z
				.string()
				.optional()
				.describe('Description/content shown on the custom card.'),
			imageURL: z
				.string()
				.optional()
				.describe('Public image URL displayed on the card.'),
			imagePosition: z
				.number()
				.optional()
				.describe('Position of the image on the card.'),
			isVisible: z
				.number()
				.optional()
				.describe('Visibility status of card on the microsite.'),
			isPinOnTop: z
				.number()
				.optional()
				.describe('Pin status of card on the microsite.'),
			clickURL: z
				.string()
				.optional()
				.describe('Redirect URL for card click action.'),
		}),
	}),
	'profileCards.update': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		cardId: segment.describe('Id of the custom card to update.'),
		body: z.strictObject({
			cardId: identifier.describe('Id of the custom card to update.'),
			title: z.string().describe('Title shown on the custom card.'),
			description: z
				.string()
				.optional()
				.describe('Description/content shown on the custom card.'),
			imageURL: z
				.string()
				.optional()
				.describe('Public image URL displayed on the card.'),
			imagePosition: z.string().optional().describe('Image position value.'),
			isVisible: z
				.number()
				.optional()
				.describe('Visibility status of card on the microsite.'),
			isPinOnTop: z
				.number()
				.optional()
				.describe('Pin status of card on the microsite.'),
			clickURL: z
				.string()
				.optional()
				.describe('Redirect URL for card click action.'),
			linkText: z.string().optional().describe('Text displayed for the link.'),
			type: z.string().optional().describe('Type/category of the custom card.'),
		}),
	}),
	'profileCards.remove': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		cardId: segment.describe('Id of the custom card to delete.'),
	}),
	'customFields.list': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		locationBizNumber: z
			.number()
			.optional()
			.describe('Long Location number of the Location.'),
		body: z.strictObject({
			page: z.number().describe('Page number depending upon the size entered.'),
			size: z
				.number()
				.describe('Maximum number of custom fields required in a result.'),
			searchStr: z
				.string()
				.optional()
				.describe('To Search for a particular field via custom field Name.'),
			sortBy: z
				.string()
				.optional()
				.describe('To sort the resultsFor eg via fieldName,id, etc.'),
			orderBy: z
				.string()
				.optional()
				.describe('Order of the list and it can be only asc or desc.'),
		}),
	}),
	'customFields.get': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		fieldId: segment.describe('fieldId of the custom field created earlier.'),
		locationBizNumber: z
			.number()
			.optional()
			.describe('Long Location number of the Location'),
	}),
	'customFields.create': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			defaultValue: z
				.string()
				.optional()
				.describe('Default Value of custom field.'),
			dropDownOptions: z
				.array(z.string())
				.optional()
				.describe('The list of options in custom field.'),
			fieldDescription: z
				.string()
				.optional()
				.describe('Description of custom field.'),
			fieldName: z.string().describe('Name of custom field.'),
			filterable: z
				.boolean()
				.optional()
				.describe(
					'Whether the custom field will be filterable or not. Default: false',
				),
			type: z.string().describe('Type of custom field.'),
		}),
	}),
	'customFields.update': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		fieldId: segment.describe('fieldId of the custom field created earlier.'),
		body: z
			.strictObject({
				defaultValue: z
					.string()
					.optional()
					.describe('Default Value of custom field.'),
				dropDownOptions: z
					.array(z.string())
					.optional()
					.describe(
						'The list of options in custom field.The list of options in custom field',
					),
				fieldDescription: z
					.string()
					.optional()
					.describe('Description of custom field.'),
				filterable: z
					.boolean()
					.optional()
					.describe('Whether the custom field will be filterable or not.'),
				isHidden: z
					.boolean()
					.optional()
					.describe('Whether the custom field will be hidden or not.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'customFields.setValue': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			fieldId: identifier.describe('fieldId of the custom field.'),
			fieldValue: z
				.string()
				.describe(
					'Field Value of custom field and will only be visible if value is present.',
				),
			businessNumber: identifier.describe('Long Business Number.'),
		}),
	}),
	'customFields.remove': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		fieldId: segment.describe('fieldId of the custom field created earlier.'),
	}),
	'employees.list': z.strictObject({
		businessId: segment.describe('Id of the Business.'),
	}),
	'users.get': z.strictObject({
		email: z
			.string()
			.describe('Email Id of the user whose details to be retrieved'),
	}),
	'users.create': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			firstName: z.string().optional().describe('First name of the user.'),
			lastName: z.string().optional().describe('Last name of the user.'),
			userEmailId: z
				.string()
				.describe('Email Id of the user that’s being added to this business.'),
			phone: z.string().optional().describe('Mobile number of the user.'),
			userRole: z
				.string()
				.describe(
					'User role. Valid values are "owner","admin". Default is "owner".',
				),
			sendInvite: z
				.boolean()
				.optional()
				.describe('Whether to send invite email to the user. Default is true.'),
		}),
	}),
	'users.update': z
		.strictObject({
			businessNumber: identifier
				.optional()
				.describe(
					'Long business number. Leave it out to use the one saved with the connection.',
				),
			userEmailId: z.string().describe('Email id of the user to be updated'),
			entUser: z
				.boolean()
				.describe(
					'true if the user needs to provide enterprise level access in case of all locations. entUser needs to be passed as true if user needs to be provided access to all locations otherwise by default its false.',
				),
			body: z.strictObject({
				locationsNumberAccess: z
					.array(identifier)
					.optional()
					.describe(
						'Location Numbers list of which the user has access. Each item must be a long business number represented as a string. Must provide the full list each time; an empty list grants access to all locations.',
					),
				user: z
					.strictObject({
						firstName: z
							.string()
							.optional()
							.describe('First name of the user.'),
						lastName: z
							.string()
							.optional()
							.describe('The last name of the user.'),
					})
					.optional()
					.describe('user details'),
				userRole: z
					.string()
					.optional()
					.describe('Role to assign within the application.'),
				notification: z
					.strictObject({
						sendReviewEmailAlert: z
							.number()
							.optional()
							.describe('Flag to enable sending of review email alerts.'),
						sendDailyReviewDigest: z
							.number()
							.optional()
							.describe(
								'Flag to enable sending of daily review summary emails.',
							),
						dailyDigestAbsoluteTime: z
							.string()
							.optional()
							.describe('Daily digest delivery time in HH:MM format.'),
						dailyDigestRunHour: z
							.number()
							.optional()
							.describe('Hour component when daily digest is executed.'),
						dailyDigestRunMinute: z
							.number()
							.optional()
							.describe('Minute component when daily digest is executed.'),
						sendWeeklyReviewDigest: z
							.number()
							.optional()
							.describe(
								'Flag to enable sending of weekly review summary emails.',
							),
						weeklyDigestAbsoluteTime: z
							.string()
							.optional()
							.describe('Weekly digest delivery time in HH:MM format.'),
						weeklyDigestRunDay: z
							.number()
							.optional()
							.describe(
								'Day of the week for executing the weekly digest (0=Sunday).',
							),
						weeklyDigestRunHour: z
							.number()
							.optional()
							.describe('Hour component when weekly digest is executed.'),
						weeklyDigestRunMinute: z
							.number()
							.optional()
							.describe('Minute component when weekly digest is executed.'),
						sendReviewSmsAlert: z
							.number()
							.optional()
							.describe('Flag to enable sending of review SMS alerts.'),
						sendDailySocialDigest: z
							.number()
							.optional()
							.describe(
								'Flag to enable sending of daily social media digests.',
							),
						sendTicketAlert: z
							.number()
							.optional()
							.describe(
								'Flag to enable sending of alerts when a new ticket is created.',
							),
						sendTicketStatusAlert: z
							.number()
							.optional()
							.describe(
								'Flag to enable sending of alerts when a ticket status changes.',
							),
						sendTicketAssigneeChangeAlert: z
							.number()
							.optional()
							.describe(
								'Flag to enable sending of alerts when ticket assignee changes.',
							),
						sendTicketCommentAlert: z
							.number()
							.optional()
							.describe(
								'Flag to enable sending of alerts when comments are added to tickets.',
							),
						sendTicketStartOrStoppedWatchingAlert: z
							.number()
							.optional()
							.describe(
								'Flag to enable sending of alerts when watching status changes for tickets.',
							),
						sendSurveyAlert: z
							.number()
							.optional()
							.describe('Flag to enable sending of survey invitation alerts.'),
						sendReferralAlert: z
							.number()
							.optional()
							.describe('Flag to enable sending of referral alerts.'),
						sendScanToolSignUpAlert: z
							.number()
							.optional()
							.describe('Flag to enable sending of scan tool signup alerts.'),
						webChatEmailInterval: z
							.string()
							.optional()
							.describe(
								'Interval for web chat email notifications (e.g., "15,M").',
							),
						webChatEmailAbsoluteTime: z
							.string()
							.optional()
							.describe(
								'Absolute time for web chat email notifications in HH:MM format.',
							),
						enableWebchat: z
							.number()
							.optional()
							.describe('Flag to enable web chat notifications.'),
						enableTeamAlert: z
							.number()
							.optional()
							.describe('Flag to enable team-wide alerts.'),
						reviewAlertRatings: z
							.array(z.number().int())
							.optional()
							.describe('Array of review ratings that trigger alerts.'),
						messengerEmailConversationType: z
							.string()
							.optional()
							.describe(
								'Comma-separated conversation types for messenger email notifications.',
							),
						assignedToMeAlert: z
							.number()
							.optional()
							.describe(
								'Flag to enable alerts for items assigned to the current user.',
							),
						enableBrowserNotification: z
							.number()
							.optional()
							.describe('Flag to enable browser push notifications.'),
						messengerReportEnable: z
							.number()
							.optional()
							.describe('Flag to enable messenger report feature.'),
						appointmentBooking: z
							.number()
							.optional()
							.describe('Flag to enable in-app appointment booking feature.'),
						appointmentFormsEnabled: z
							.number()
							.optional()
							.describe('Flag to enable appointment forms.'),
						enableAIPostSuggestions: z
							.number()
							.optional()
							.describe('Flag to enable AI-driven post suggestions.'),
						enablePostFailureEmail: z
							.number()
							.optional()
							.describe('Flag to enable email alerts for post failures.'),
						enableDirectMessageEmail: z
							.number()
							.optional()
							.describe('Flag to enable email alerts for direct messages.'),
						enablePostCommentsEmail: z
							.number()
							.optional()
							.describe('Flag to enable email alerts for post comments.'),
						enableMentionsEmail: z
							.number()
							.optional()
							.describe(
								'Flag to enable email alerts when the user is mentioned.',
							),
						enableStoryMentionsEmail: z
							.number()
							.optional()
							.describe('Flag to enable email alerts for story mentions.'),
						enableNewFollowersEmail: z
							.number()
							.optional()
							.describe('Flag to enable email alerts for new followers.'),
						enableRetweetEmail: z
							.number()
							.optional()
							.describe(
								'Flag to enable email alerts when a post is retweeted.',
							),
						enableQuoteTweetEmail: z
							.number()
							.optional()
							.describe('Flag to enable email alerts for quote tweets.'),
						enablePostFailureBrowserNotification: z
							.number()
							.optional()
							.describe(
								'Flag to enable browser notifications for post failures.',
							),
						paymentAlert: z
							.number()
							.optional()
							.describe('Flag to enable payment-related alerts.'),
						sendBrokenIntegrationAlert: z
							.number()
							.optional()
							.describe(
								'Flag to enable in-app alerts for broken integrations.',
							),
						sendBrokenIntegrationEmail: z
							.number()
							.optional()
							.describe('Flag to enable email alerts for broken integrations.'),
					})
					.optional()
					.describe('user details'),
			}),
		})
		.refine((v) => v.entUser || Boolean(v.body.locationsNumberAccess?.length), {
			path: ['body', 'locationsNumberAccess'],
		}),
	'users.remove': z.strictObject({
		businessId: identifier.describe(
			'Business Id from which user access has to be revoked',
		),
		email: z
			.string()
			.describe('Email id of the user whose access has to be revoked'),
	}),
	'users.sendPasswordReset': z.strictObject({
		email: z.string().describe('Email address of the user who gets the link.'),
	}),
	'reviews.list': z.strictObject({
		businessId: segment.describe('Id of the Business.'),
		startIndex: z
			.number()
			.int()
			.describe(
				'Start index of the reviews. Refer API note for max permissible value.',
			),
		count: z
			.number()
			.int()
			.describe(
				'Number of reviews to query. Refer API note for max permissible value.',
			),
		includeNonAggregatedReviews: z
			.boolean()
			.optional()
			.describe(
				'Include Reviews whose auto-crawling is blocked e.g. PressGaney',
			),
		body: z.strictObject({
			fromDate: usDate.optional().describe('Review date start in UTC format.'),
			toDate: usDate
				.optional()
				.describe(
					'Review date end in UTC format, eg if toDate is 04/01/2013, reviews of date 04/01/2013 is excluded.',
				),
			fromTimestamp: z
				.number()
				.optional()
				.describe(
					'Review start date in milliseconds, pass either fromDate or fromTimestamp.',
				),
			toTimestamp: z
				.number()
				.optional()
				.describe(
					'Review end date in milliseconds, pass either endDate or toTimestamp.',
				),
			updateFromDate: usDate
				.optional()
				.describe('Review updated date start in UTC format.'),
			updateToDate: usDate
				.optional()
				.describe('Review updated date end in UTC format.'),
			sources: z
				.array(z.string())
				.optional()
				.describe(
					'Aggregation source name Note: use "our_website" to filter reviews posted on Birdeye platform or use "direct_feedback" for direct feedback.',
				),
			ratings: z
				.array(z.number().int())
				.optional()
				.describe('Review rating Possible values 0,1,2,3,4,5.'),
			searchStr: z
				.string()
				.optional()
				.describe('String that is contained by review.'),
			subBusinessIds: z
				.array(identifier)
				.optional()
				.describe('BusinessIds under enterprise account.'),
			statuses: z
				.array(z.string())
				.optional()
				.describe(
					'Review status filter. Valid values are "published", "parked", and "all". If omitted, default is "published" only (featured reviews). "published" refers to featured reviews and "parked" refers to non-featured reviews.',
				),
			allChild: z
				.boolean()
				.optional()
				.describe(
					'Get review from all child ignoring merge reviews flag configured at parent/child relationship level.',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Reviews with assigned tags'),
			fetchAssitedByDetails: z
				.boolean()
				.optional()
				.describe(
					'To retrieve employees associated with the review [if mapped].',
				),
			messageOptions: z
				.strictObject({
					reviewFilterOptions: z
						.array(z.enum(['Updated-Reviews', 'Non-Updated-Reviews']))
						.optional()
						.describe(
							'Filter reviews by operational status. Accepted values: "Updated-Reviews" (reviews that have been updated after being posted) and "Non-Updated-Reviews" (reviews that have never been updated). Values are case-insensitive. If both values are provided together, no filter is applied.',
						),
				})
				.optional()
				.describe('Optional filtering options for reviews.'),
		}),
	}),
	'reviews.listResponses': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		startIndex: z
			.number()
			.int()
			.describe(
				'Start index of the reviews. Refer API note for max permissible value.',
			),
		count: z
			.number()
			.int()
			.describe(
				'Number of reviews to query. Refer API note for max permissible value.',
			),
		includeNonAggregatedReviews: z
			.boolean()
			.optional()
			.describe(
				'Include Reviews whose auto-crawling is blocked e.g. PressGaney',
			),
		body: z.strictObject({
			fromTimestamp: z
				.number()
				.optional()
				.describe(
					'Review start date in milliseconds, pass either fromDate or fromTimestamp.',
				),
			toTimestamp: z
				.number()
				.optional()
				.describe(
					'Review end date in milliseconds, pass either endDate or toTimestamp.',
				),
			sources: z
				.array(z.string())
				.optional()
				.describe(
					'Aggregation source name Note: use "our_website" to filter reviews posted on Birdeye platform or use "direct_feedback" for direct feedback.',
				),
			ratings: z
				.array(z.number().int())
				.optional()
				.describe('Review rating Possible values 0,1,2,3,4,5.'),
			searchStr: z
				.string()
				.optional()
				.describe('String that is contained by review.'),
			subBusinessIds: z
				.array(identifier)
				.optional()
				.describe('BusinessIds under enterprise account.'),
			statuses: z
				.array(z.string())
				.optional()
				.describe(
					'Review status filter. Valid values are "published", "parked", and "all". If omitted, default is "published" only (featured reviews). "published" refers to featured reviews and "parked" refers to non-featured reviews.',
				),
			allChild: z
				.boolean()
				.optional()
				.describe(
					'Get review from all child ignoring merge reviews flag configured at parent/child relationship level.',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Reviews with assigned tags'),
			messageOptions: z
				.strictObject({
					reviewFilterOptions: z
						.array(z.string())
						.optional()
						.describe(
							'Message option values to filter responses by. Valid values are "responded" and "non-responded".',
						),
				})
				.optional()
				.describe('Filter reviews by their response message options.'),
		}),
	}),
	'reviews.listArchived': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		includeNonAggregatedReviews: z
			.boolean()
			.optional()
			.describe(
				'Include reviews whose auto-crawling is blocked. Default is false.',
			),
		startIndex: z
			.number()
			.int()
			.optional()
			.describe('Start index of the reviews. Default is 0.'),
		count: z
			.number()
			.int()
			.optional()
			.describe('Number of reviews to fetch. Default is 10000.'),
		sortBy: z
			.number()
			.int()
			.optional()
			.describe('Sort field identifier. Default is 7.'),
		sortOrder: z
			.number()
			.int()
			.optional()
			.describe('Sort order identifier. Default is 1.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'List of business numbers to filter the report. If empty, all accessible business numbers are considered.',
				),
			startDate: z
				.number()
				.optional()
				.describe('Review Start date in milliseconds, pass epoch timestamp.'),
			endDate: z
				.number()
				.optional()
				.describe('Review End date in milliseconds, pass epoch timestamp.'),
			sourceAlias: z
				.array(z.string())
				.optional()
				.describe('List of review source aliases to include.'),
			deleteStartDate: z
				.number()
				.optional()
				.describe(
					'Review deletion start date in milliseconds, pass epoch timestamp.',
				),
			deleteEndDate: z
				.number()
				.optional()
				.describe(
					'Review deletion end date in milliseconds, pass epoch timestamp.',
				),
			ratings: z
				.array(z.number().int())
				.optional()
				.describe('Review ratings to filter. Possible values are 0,1,2,3,4,5.'),
			statuses: z
				.array(z.string())
				.optional()
				.describe(
					'Review status filter. Valid values are "published", "parked". If omitted, default is "published" only (featured reviews). "published" refers to featured reviews and "parked" refers to non-featured reviews.',
				),
			searchStr: z
				.string()
				.optional()
				.describe('Free-text search term for review content.'),
		}),
	}),
	'reviews.getSummary': z.strictObject({
		businessId: segment.describe('Id of the business.'),
		statuses: z
			.array(z.string())
			.optional()
			.describe(
				'List of review status. Status “published” refers to featured reviews, while “parked” refers to non-featured reviews.',
			),
	}),
	'reviews.reply': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		reviewId: segment.describe('Review Id.'),
		body: z.strictObject({
			response: z.string().min(1),
			isPrivateResponse: z
				.boolean()
				.optional()
				.describe(
					'Send it privately where the source allows that. On Google every reply is public.',
				),
		}),
	}),
	'reviewTags.list': z.strictObject({
		businessId: identifier.describe('Business Number.'),
	}),
	'reviewTags.create': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		body: z.strictObject({
			tags: z.array(z.string()).min(1).optional().describe('List of tag name.'),
		}),
	}),
	'reviewTags.remove': z.strictObject({
		businessId: identifier.describe('Business Number.'),
		tag: segment.describe('Tag name to be deleted.'),
	}),
	'reviewTags.assign': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		tag: z.string().describe('List of tags.'),
		body: z
			.strictObject({
				reviewIds: z
					.array(identifier)
					.min(1)
					.optional()
					.describe('Exact reviews. Leave the filters out when you use it.'),
				fromDate: usDate.optional(),
				toDate: usDate.optional(),
				updateFromDate: usDate.optional(),
				updateToDate: usDate.optional(),
				sources: z.array(z.string()).min(1).optional(),
				ratings: z.array(z.number().int().min(0).max(5)).min(1).optional(),
				keywords: z.array(z.string()).min(1).optional(),
				searchStr: z.string().min(1).optional(),
				subBusinessIds: z
					.array(identifier)
					.min(1)
					.optional()
					.describe('Long numbers of the locations.'),
			})
			.refine(
				(v) =>
					v.reviewIds
						? Object.keys(v).length === 1
						: Object.keys(v).some((k) => k !== 'subBusinessIds'),
				'Send reviewIds alone, or at least one filter besides the locations',
			),
	}),
	'reviewTags.unassign': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		tag: z.string().describe('List of tags to be removed from reviews.'),
		body: z
			.strictObject({
				reviewIds: z
					.array(identifier)
					.min(1)
					.optional()
					.describe('Exact reviews. Leave the filters out when you use it.'),
				fromDate: usDate.optional(),
				toDate: usDate.optional(),
				updateFromDate: usDate.optional(),
				updateToDate: usDate.optional(),
				sources: z.array(z.string()).min(1).optional(),
				ratings: z.array(z.number().int().min(0).max(5)).min(1).optional(),
				keywords: z.array(z.string()).min(1).optional(),
				searchStr: z.string().min(1).optional(),
				subBusinessIds: z
					.array(identifier)
					.min(1)
					.optional()
					.describe('Long numbers of the locations.'),
			})
			.refine(
				(v) =>
					v.reviewIds
						? Object.keys(v).length === 1
						: Object.keys(v).some((k) => k !== 'subBusinessIds'),
				'Send reviewIds alone, or at least one filter besides the locations',
			),
	}),
	'reviewTags.unassignAll': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		body: z.strictObject({ tags: z.array(z.string().min(1)).min(1) }),
	}),
	'reviewSources.list': z.strictObject({
		businessId: segment.describe('Id of the Business.'),
	}),
	'reviewSources.listAliases': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
	}),
	'reviewSources.add': z.strictObject({
		businessId: segment.describe('Id of the business.'),
		body: z.strictObject({
			sourceAlias: z
				.string()
				.min(1)
				.describe('Short name of the source, such as google.'),
			url: z.string().min(1).describe('Address of the review page.'),
		}),
	}),
	'reviewSources.remove': z.strictObject({
		businessId: segment.describe('Id of the business.'),
		aggregationId: segment.describe('Id of the aggregation to be deleted.'),
	}),
	'reviewSources.setDefaults': z.strictObject({
		body: z.strictObject({
			businessId: identifier.describe('Id of reseller (Long).'),
			customerId: z
				.array(identifier)
				.min(1)
				.describe('List of business ids under a reseller.'),
		}),
	}),
	'contacts.getActivity': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		startDate: z
			.string()
			.optional()
			.describe(
				'The start date format should be MM/dd/yyyy. if start date is not set, then we will use the date customer was created.',
			),
		endDate: z
			.string()
			.optional()
			.describe(
				'The end date format should be MM/dd/yyyy. if end date is not set, then we will use the current date.',
			),
		customerId: segment.describe('Id of the customer.'),
	}),
	'contacts.save': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			id: identifier.optional().describe('Id of enterprise customer.'),
			firstName: z.string().optional().describe('First name of the customer.'),
			lastName: z.string().optional().describe('Last name of the customer.'),
			email: z
				.string()
				.optional()
				.describe('Email of customer, optional (if phone is provided).'),
			phone: z
				.string()
				.optional()
				.describe('Phone of customer optional (if email is provided).'),
			countryCode: z
				.string()
				.optional()
				.describe(
					'Country code of the phone number. Default value=US, Other Possible values=AU,CA,MX,PR,VI',
				),
			businessIds: z
				.array(identifier)
				.min(1)
				.optional()
				.describe(
					'Business Ids under enterprise account. The Business Ids field is mandatory while creating a new contact. While updating, if no business Ids are provided, the same location mappings are retained. Long business numbers.',
				),
			tags: z.array(z.string()).min(1).optional().describe('List of tags'),
			customFields: z
				.array(
					z.strictObject({
						fieldName: z.string().optional().describe('Field name.'),
						type: z.string().optional().describe('Field type.'),
						fieldValue: z.string().optional().describe('Value of field.'),
					}),
				)
				.optional()
				.describe(
					'List of Custom fields. We currently support 4 types of customfields - text, number, currency, date (in formats - “MM/dd/yyyy” and "MM-dd-yyyy" only), and yes or no (1:"yes", 0:"no").',
				),
			externalId: identifier
				.optional()
				.describe(
					'Unique external identifier of the contact which could be from the CRM or any external system storing your contacts.',
				),
		}),
	}),
	'contacts.saveWithConsent': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			id: identifier.optional().describe('Id of enterprise customer.'),
			firstName: z.string().optional().describe('First name of the customer.'),
			lastName: z.string().optional().describe('Last name of the customer.'),
			email: z
				.string()
				.optional()
				.describe('Email of customer, optional (if phone is provided).'),
			phone: z
				.string()
				.optional()
				.describe('Phone of customer optional (if email is provided).'),
			countryCode: z
				.string()
				.optional()
				.describe(
					'Country code of the phone number. Default value=US, Other Possible values=AU,CA,MX,PR,VI',
				),
			smsOptin: z.boolean().optional().describe('SMS Opt flag.'),
			blocked: z.boolean().optional().describe('Contact block flag.'),
			businessIds: z
				.array(identifier)
				.min(1)
				.optional()
				.describe(
					'Business Ids under enterprise account. The Business Ids field is mandatory while creating a new contact. While updating, if no business Ids are provided, the same location mappings are retained. Long business numbers. Long business numbers.',
				),
			tags: z.array(z.string()).min(1).optional().describe('List of tags'),
			customFields: z
				.array(
					z.strictObject({
						fieldName: z.string().optional().describe('Field name.'),
						type: z.string().optional().describe('Field type.'),
						fieldValue: z.string().optional().describe('Value of field.'),
					}),
				)
				.optional()
				.describe(
					'List of Custom fields. We currently support 4 types of customfields - text, number, currency, date (in formats - “MM/dd/yyyy” and "MM-dd-yyyy" only), and yes or no (1:"yes", 0:"no").',
				),
			externalId: identifier
				.optional()
				.describe(
					'Unique external identifier of the contact which could be from the CRM or any external system storing your contacts.',
				),
			emailPreferences: z
				.strictObject({
					marketingOptin: z
						.boolean()
						.optional()
						.describe('Marketing communication.'),
					feedbackOptin: z
						.boolean()
						.optional()
						.describe('Feedback communication.'),
					serviceOptin: z
						.boolean()
						.optional()
						.describe('Service communication.'),
				})
				.optional()
				.describe('Email communication preference flags.'),
			smsPreferences: z
				.strictObject({
					marketingOptin: z
						.boolean()
						.optional()
						.describe('Marketing communication.'),
					feedbackOptin: z
						.boolean()
						.optional()
						.describe('Feedback communication.'),
					serviceOptin: z
						.boolean()
						.optional()
						.describe('Service communication.'),
				})
				.optional()
				.describe('SMS communication preference flags.'),
		}),
	}),
	'contacts.checkIn': z.strictObject({
		businessNumber: identifier.describe(
			'Long business number of the location the customer visited, not of the account.',
		),
		body: z
			.strictObject({
				name: z.string().optional().describe('Name of the customer.'),
				emailId: z
					.string()
					.optional()
					.describe(
						'Email ID of the customer (optional If business has enabled for sms, then either email or phone will be required).',
					),
				phone: z
					.string()
					.optional()
					.describe(
						'Phone number of the customer (optional If business has enabled for sms, then either email or phone will be required).',
					),
				smsEnabled: z
					.number()
					.optional()
					.describe(
						'Whether customer has opted to receive SMS request or not. Valid values are 0(false), 1(true). Default is 1.',
					),
				additionalParams: z
					.record(z.string(), z.json())
					.optional()
					.describe('Custom tags can be added as key value pair.'),
				employees: z
					.array(
						z.strictObject({
							emailId: z
								.string()
								.optional()
								.describe('Email Id of assisted Employee.'),
						}),
					)
					.optional(),
				externalId: identifier
					.optional()
					.describe(
						'Unique external identifier of the contact which could be from the CRM or any external system storing your contacts.',
					),
				emailPreferences: z
					.strictObject({
						marketingOptin: z
							.boolean()
							.optional()
							.describe('Marketing communication.'),
						feedbackOptin: z
							.boolean()
							.optional()
							.describe('Feedback communication.'),
						serviceOptin: z
							.boolean()
							.optional()
							.describe('Service communication.'),
					})
					.optional()
					.describe('Email communication preference flags.'),
				smsPreferences: z
					.strictObject({
						marketingOptin: z
							.boolean()
							.optional()
							.describe('Marketing communication.'),
						feedbackOptin: z
							.boolean()
							.optional()
							.describe('Feedback communication.'),
						serviceOptin: z
							.boolean()
							.optional()
							.describe('Service communication.'),
					})
					.optional()
					.describe('SMS communication preference flags.'),
			})
			.refine((v) => Boolean(v.emailId || v.phone), { path: ['phone'] }),
	}),
	'contacts.setPreferences': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z
			.strictObject({
				emailPreferences: z
					.strictObject({
						marketingOptin: z
							.boolean()
							.optional()
							.describe('Marketing communication.'),
						feedbackOptin: z
							.boolean()
							.optional()
							.describe('Feedback communication.'),
						serviceOptin: z
							.boolean()
							.optional()
							.describe('Service communication.'),
					})
					.optional()
					.describe('Email communication preference flags.'),
				smsPreferences: z
					.strictObject({
						marketingOptin: z
							.boolean()
							.optional()
							.describe('Marketing communication.'),
						feedbackOptin: z
							.boolean()
							.optional()
							.describe('Feedback communication.'),
						serviceOptin: z
							.boolean()
							.optional()
							.describe('Service communication.'),
					})
					.optional()
					.describe('SMS communication preference flags.'),
				smsOptin: z.boolean().optional().describe('SMS communication.'),
				email: z
					.array(z.string())
					.min(1)
					.optional()
					.describe('Customer email ids.'),
				phone: z
					.array(z.string())
					.min(1)
					.optional()
					.describe('Customer phone numbers.'),
				accountNumber: identifier.describe('Location id.'),
			})
			.refine((v) => Boolean(v.email?.length || v.phone?.length), {
				path: ['email'],
			}),
	}),
	'contacts.listOptedOut': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			start: z.number().int().describe('Start, in milliseconds.'),
			end: z.number().int().describe('End, in milliseconds.'),
			subscriptionStatus: z
				.array(z.enum(['blocked', 'opted-out']))
				.min(1)
				.optional(),
		}),
	}),
	'contacts.remove': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		body: z.strictObject({
			id: identifier.describe('Id of enterprise customer.'),
			businessIds: z
				.array(identifier)
				.min(1)
				.optional()
				.describe(
					'List of business Ids. If businessIds are provided, mappings would be deleted from those locations only. If no businessIds are provided, the customer would be deleted from all the locations.',
				),
		}),
	}),
	'contacts.submitForm': z.strictObject({
		businessId: segment.describe('Id of the business.'),
		body: z.strictObject({
			customerComment: z
				.string()
				.optional()
				.describe('Comment or query by the customer'),
			customer: z
				.strictObject({
					name: z.string().describe('Name of the customer.'),
					emailId: z
						.string()
						.optional()
						.describe(
							'Email Id of the Customer. Mandatory if phone not provided.',
						),
					phone: z
						.string()
						.optional()
						.describe(
							'Phone No of the Customer. Mandatory if email not provided.',
						),
				})
				.describe('Customer details.'),
			additionalParams: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Additional Params contains (key,value) pair which can be used to track the customers.',
				),
		}),
	}),
	'campaigns.getRequestUrl': z.strictObject({
		body: z.strictObject({
			businessId: identifier.describe('Id of a business (Long).'),
			customerId: identifier.describe('Id of the Customer.'),
			surveyId: identifier
				.optional()
				.describe('Survey Id, required only for survey requests.'),
			templateId: identifier
				.optional()
				.describe('Id of Text template, required except for survey requests.'),
			checkinId: identifier.optional().describe('Checkin id of customer.'),
		}),
	}),
	'tickets.list': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		detail: z
			.number()
			.describe(
				'Possible values are: [1] will display ticket count only, [3] will display all the data of the ticket. Default value - 3.',
			),
		startIndex: z
			.number()
			.describe('Start index of the response. Default value - 0'),
		count: z
			.number()
			.describe(
				'Number of tickets want to get in the response. Default value - 25',
			),
		sortBy: z
			.number()
			.describe(
				'Sort options, Possible values [2] will sort on the basis of ticket creation date. [3] will sort on the basis of characters of business aliases. Default value 2.',
			),
		sortOrder: z
			.number()
			.describe(
				'Sort Order [0] will sort the data in ascending order. [1] this will sort the data in descending order. Default value - 1',
			),
		totalCount: z
			.boolean()
			.describe(
				'false, total count would not be displayed. true, total count would be displayed along with the data of all the tickets. Default Value - false',
			),
		body: z.strictObject({
			assignees: z
				.array(z.string())
				.optional()
				.describe('List of assignee email id.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('List of Location Business Numbers.'),
			fromDate: z.number().optional().describe('Epoc start date.'),
			toDate: z.number().optional().describe('Epoc end date.'),
			sourceAliases: z.array(z.string()).optional().describe('Source alias.'),
			sourceTypes: z.array(z.string()).optional().describe('Source Type.'),
			tagNames: z
				.array(z.string())
				.optional()
				.describe('Tag assigned to any review ticket.'),
			ticketStatuses: z
				.array(z.string())
				.optional()
				.describe('Filter tickets with status.'),
			ticketTypes: z
				.array(z.string())
				.optional()
				.describe('List of ticket type,.'),
		}),
	}),
	'tickets.create': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			ticketType: z.enum(['untagged', 'review', 'survey']),
			assignedTo: z.string().min(1).describe('Email of the Birdeye user.'),
			externalId: identifier
				.optional()
				.describe('The review ID. Needed for a review ticket.'),
			customer: z
				.strictObject({
					firstName: z.string().optional(),
					lastName: z.string().optional(),
					emailId: z.string().optional(),
					phone: z.union([z.string(), z.number()]).optional(),
					location: z
						.strictObject({
							city: z.string().optional(),
							state: z.string().optional(),
						})
						.optional(),
				})
				.optional()
				.describe('Needed for an untagged ticket.'),
			description: z.string().optional(),
			sourceType: z
				.enum(['phone', 'socialmedia', 'chat', 'internal'])
				.optional()
				.describe('Needed for an untagged ticket.'),
			surveyId: identifier.optional(),
			surveyResponseId: identifier
				.optional()
				.describe('Needed for a survey ticket.'),
			additionalParams: z
				.array(
					z.strictObject({
						questionId: identifier.optional(),
						answerId: identifier.optional(),
					}),
				)
				.optional()
				.describe('Questions and answers of the survey response.'),
		}),
	}),
	'tickets.addComment': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			comment: z.string().describe('Comment to be added on ticket.'),
			ticketId: identifier.describe('Id of the ticket.'),
			userEmail: z
				.string()
				.describe('EmailId of the user who is adding the comment.'),
		}),
	}),
	'tickets.update': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			ticketUpdateMessages: z
				.array(
					z
						.strictObject({
							ticketId: identifier,
							assignedTo: z
								.string()
								.min(1)
								.optional()
								.describe('Email of the new assignee.'),
							ticketStatus: z
								.enum(['open', 'assigned', 'resolved', 'closed'])
								.optional(),
						})
						.refine((v) => Boolean(v.assignedTo || v.ticketStatus)),
				)
				.min(1),
			userEmail: z
				.string()
				.min(1)
				.optional()
				.describe('Birdeye user who makes the change.'),
		}),
	}),
	'surveys.list': z.strictObject({
		sortBy: z
			.string()
			.optional()
			.describe(
				'Sort results by lastModified[modified], Created[created], Response Count[response].',
			),
		sortOrder: z
			.string()
			.optional()
			.describe('Sort order ascending (0) and descending (1).'),
		searchStr: z
			.string()
			.optional()
			.describe('Search survey by name or business location.'),
		businessId: segment.describe('Business ID.'),
	}),
	'surveys.get': z.strictObject({
		surveyId: segment.describe('Id of the Survey.'),
		businessId: identifier.describe('Id of the Business.'),
		lang: z
			.string()
			.optional()
			.describe('The survey locale, default is english'),
	}),
	'surveys.listResponses': z.strictObject({
		surveyId: segment.describe('Id of the Survey.'),
		businessNumber: identifier.describe('The Business Number of Enterprise'),
		page: z
			.number()
			.int()
			.optional()
			.describe('The page number, starts with 0.'),
		size: z.number().int().optional().describe('The size of the page.'),
		sortBy: z.string().optional().describe('The sort by parameter.'),
		sortOrder: z.string().optional().describe('The sort order parameter.'),
		includeTicketId: z
			.boolean()
			.optional()
			.describe('The field to fetch ticketIds associated with the response.'),
		body: z.strictObject({
			startDate: z.string().optional().describe('Start date.'),
			endDate: z.string().optional().describe('End date.'),
			deepPagination: z
				.boolean()
				.optional()
				.describe(
					'When set to true, enables deep pagination to reliably fetch results beyond the default pagination limit for large result sets. Defaults to false.',
				),
		}),
	}),
	'surveys.getUsageByLocation': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		surveyId: segment.describe('Id of the Survey.'),
		page: z
			.number()
			.int()
			.optional()
			.describe('The page number, starts with 0.'),
		size: z
			.number()
			.int()
			.optional()
			.describe('The number of records per page.'),
		sortOrder: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Sort order for results. Results are always sorted by response count.',
			),
		body: z.strictObject({
			startDate: z
				.string()
				.optional()
				.describe('Start date for filtering in ISO 8601 format.'),
			endDate: z
				.string()
				.optional()
				.describe('End date for filtering in ISO 8601 format.'),
		}),
		timeZone: z
			.string()
			.optional()
			.describe(
				'Time zone of the dates, such as America/Chicago. UTC if you leave it out.',
			),
	}),
	'surveys.getUsageByChannel': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			surveyIds: z
				.array(identifier)
				.min(1)
				.max(50)
				.describe(
					'List of Survey Ids for which usage data is required. Accepts 1 to 50 survey ids. Duplicate ids are ignored.',
				),
			startDate: isoDay.describe(
				'Start date for filtering in yyyy-MM-dd format (inclusive), interpreted in the time zone given by the time-zone-id header.',
			),
			endDate: isoDay.describe(
				'End date for filtering in yyyy-MM-dd format (inclusive). The date range can span up to 731 days (about 2 years).',
			),
			channel: z
				.enum(['email', 'sms', 'text'])
				.optional()
				.describe(
					'Channel to return usage data for. Use text as an alias of sms. If omitted, usage data for both channels (email and sms) is returned.',
				),
			contactId: identifier
				.optional()
				.describe(
					'Id of the Customer. When provided, the report is limited to that contact.',
				),
		}),
		timeZone: z
			.string()
			.optional()
			.describe(
				'Time zone of the dates, such as America/Chicago. UTC if you leave it out.',
			),
	}),
	'surveys.create': z.strictObject({
		businessId: segment.describe('Id of the Business.'),
		body: z.strictObject({
			surveyName: z.string().optional(),
			thankYouMessage: z.string().optional(),
			surveyType: z.string().optional(),
			ownerEmailId: z.string().optional(),
			pages: z
				.array(
					z.strictObject({
						questions: z.array(
							z.strictObject({
								title: z.string(),
								type: z.string(),
								required: z.boolean().optional(),
								choices: z.array(z.string()).optional(),
								minLabel: z.string().optional(),
								maxLabel: z.string().optional(),
								maxValue: z.union([z.number(), z.string()]).optional(),
								showTime: z.boolean().optional(),
								showDate: z.boolean().optional(),
								interval: z.number().optional(),
								minValue: z.string().optional(),
								contactRows: z
									.array(
										z.strictObject({
											required: z.boolean(),
											title: z.string(),
											type: z.string(),
										}),
									)
									.optional(),
								rows: z.array(z.string()).optional(),
								contactUsMessage: z.string().optional(),
								reviewSources: z.array(z.string()).optional(),
							}),
						),
						title: z.string().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'surveys.updateAppearance': z.strictObject({
		surveyId: segment.describe('Survey ID'),
		businessId: identifier.describe('Id of the Business.'),
		body: z.strictObject({
			surveySettings: z
				.strictObject({
					showSurveyTitle: z.boolean().optional(),
					showQuestionNumber: z.boolean().optional(),
					showProgressBar: z.boolean().optional(),
					progressbarPosition: z.enum(['Top', 'Bottom']).optional(),
					showLogo: z.enum(['ON', 'OFF']).optional(),
					showTitle: z.string().optional(),
					customTitle: z.string().optional(),
					themeColor: z.string().optional(),
					themeTextColor: z.string().optional(),
				})
				.refine((v) => Object.keys(v).length > 0),
		}),
	}),
	'surveys.updateSettings': z.strictObject({
		surveyId: segment.describe('Survey ID'),
		businessId: identifier.describe('Id of the Business.'),
		body: z
			.strictObject({
				surveySettings: z
					.strictObject({
						showSurveyTitle: z
							.boolean()
							.optional()
							.describe('Pass true if want to show survey title.'),
						showQuestionNumber: z
							.boolean()
							.optional()
							.describe('Pass true if want to show question number.'),
						showProgressBar: z
							.boolean()
							.optional()
							.describe('Pass true if want to show progress bar.'),
						progressbarPosition: z
							.string()
							.optional()
							.describe('Position of progress bar.'),
						showLogo: z
							.string()
							.optional()
							.describe('Pass ON if want to show logo.'),
						showTitle: z.string().optional().describe('Show title.'),
						customTitle: z.string().optional().describe('Custom title value.'),
						themeColor: z.string().optional().describe('Theme color value.'),
						themeTextColor: z
							.string()
							.optional()
							.describe('Theme color text value.'),
						subject: z
							.string()
							.optional()
							.describe('Subject of the survey email.'),
						message: z.string().optional().describe('Thank you message.'),
						signature: z.string().optional().describe('Signature.'),
						enableThankyouEmail: z
							.boolean()
							.optional()
							.describe('Pass true if want to enable Thank you email.'),
					})
					.optional()
					.describe('Survey settings'),
				accessControl: z
					.strictObject({
						userAccessList: z
							.array(
								z.strictObject({
									userEmail: z
										.string()
										.optional()
										.describe('Email of the user.'),
									role: z.string().optional().describe('User role.'),
									delete: z
										.boolean()
										.optional()
										.describe('Delete status of the user.'),
								}),
							)
							.optional(),
						surveyAccess: z
							.strictObject({
								role: z.string().optional().describe("User's survey access."),
							})
							.optional(),
					})
					.optional()
					.describe('Access control data.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'surveys.submitResponse': z.strictObject({
		surveyId: segment.describe('Id of the Survey.'),
		businessId: identifier.describe('Id of the Business.'),
		body: z
			.record(z.string(), z.json())
			.refine((v) => Object.keys(v).length > 0)
			.describe(
				'The survey as surveys.get returns it, with the answers filled in.',
			),
	}),
	'media.list': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
	}),
	'media.add': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			media: z
				.array(
					z.strictObject({
						url: z.string().min(1).describe('Public address of the file.'),
						mediaCategory: z
							.string()
							.min(1)
							.describe(
								'EXTERIOR, INTERIOR, TEAMS or ADDITIONAL. Google also takes COVER, PROFILE, PRODUCT and MENU.',
							),
						description: z.string(),
						mediaFormat: z.enum(['PHOTO', 'VIDEO']),
					}),
				)
				.min(1),
		}),
	}),
	'media.setCategory': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		mediaId: segment.describe('Id of the media item.'),
		body: z.strictObject({
			mediaCategory: z
				.string()
				.min(1)
				.describe(
					'EXTERIOR, INTERIOR, TEAMS or ADDITIONAL. Google also takes COVER, PROFILE, PRODUCT and MENU.',
				),
		}),
	}),
	'media.remove': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({ mediaIds: z.array(identifier).min(1) }),
	}),
	'social.createPost': z.strictObject({
		accountNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			text: z.string().min(1),
			socialSite: z.enum([
				'GOOGLEMYBUSINESS',
				'FACEBOOK',
				'INSTAGRAM',
				'LINKEDIN',
				'TWITTER',
			]),
			subBusinessNumbers: z
				.array(identifier)
				.min(1)
				.optional()
				.describe(
					'Locations to post for. An account with one location can leave it out.',
				),
			scheduleTimestamp: z
				.number()
				.int()
				.optional()
				.describe(
					'When to publish, in milliseconds. Leave it out to publish in about 5 minutes.',
				),
			media: z
				.array(
					z.strictObject({
						type: z.enum(['IMAGE', 'VIDEO', 'REEL']),
						mediaUrl: z
							.string()
							.min(1)
							.describe(
								'Public address, or the asset from social.getMediaUpload.',
							),
					}),
				)
				.optional(),
			additionalMetaData: z
				.strictObject({
					callToActionType: z
						.enum(['LEARN_MORE', 'BOOK', 'ORDER', 'SHOP', 'SIGN_UP', 'CALL'])
						.optional(),
					callToActionUrl: z.string().optional(),
				})
				.optional()
				.describe('Button on a Google post.'),
		}),
	}),
	'social.updateScheduledPost': z.strictObject({
		accountNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			trackingId: z.string().min(1),
			text: z.string().min(1),
			socialSite: z.enum([
				'GOOGLEMYBUSINESS',
				'FACEBOOK',
				'INSTAGRAM',
				'LINKEDIN',
			]),
			subBusinessNumbers: z.array(identifier).min(1),
			scheduleTimestamp: z
				.number()
				.int()
				.optional()
				.describe(
					'When to publish, in milliseconds. Send the planned time again to keep it.',
				),
			media: z
				.array(
					z.strictObject({
						type: z.enum(['IMAGE', 'VIDEO', 'REEL']),
						mediaUrl: z
							.string()
							.min(1)
							.describe(
								'Public address, or the asset from social.getMediaUpload.',
							),
					}),
				)
				.optional(),
			additionalMetaData: z
				.strictObject({
					callToActionType: z
						.enum(['LEARN_MORE', 'BOOK', 'ORDER', 'SHOP', 'SIGN_UP', 'CALL'])
						.optional(),
					callToActionUrl: z.string().optional(),
				})
				.optional()
				.describe('Button on a Google post.'),
		}),
	}),
	'social.updatePublishedPost': z.strictObject({
		accountNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			trackingId: z.string().min(1),
			text: z.string().min(1),
			socialSite: z.enum(['GOOGLEMYBUSINESS', 'FACEBOOK', 'LINKEDIN']),
			subBusinessNumbers: z.array(identifier).min(1),
		}),
	}),
	'social.removePost': z.strictObject({
		accountNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			trackingId: z.string().min(1),
			subBusinessNumbers: z.array(identifier).min(1),
		}),
	}),
	'social.getPost': z.strictObject({
		accountNumber: segment.describe('Long business number.'),
		trackingId: segment.describe(
			'The tracking ID to track the status of the post. + Error message: Tracking Id not present in System',
		),
	}),
	'social.uploadMedia': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			media_urls: z
				.array(z.string())
				.min(1)
				.max(50)
				.describe(
					'List of publicly accessible image or video URLs. Maximum 50 items. Supported image extensions —.jpg,.jpeg,.png,.gif,.webp. Supported video extensions —.mp4,.mov,.avi,.mkv,.webm,.wmv.',
				),
			folder_id: identifier
				.optional()
				.describe(
					'Optional media library folder ID to organize uploaded assets. If omitted, assets are placed in the default media library location.',
				),
		}),
	}),
	'social.getMediaUpload': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		batchId: segment.describe(
			'The batch ID returned from the Upload Social Media endpoint.',
		),
	}),
	'social.getPerformance': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			startDate: usDate.describe('Start date in MM/dd/YYYY format.'),
			endDate: usDate.describe('End date in MM/dd/YYYY format.'),
			sourceNames: z
				.array(z.string())
				.optional()
				.describe('List of social channels to include in the report.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'List of business numbers to filter the report. If empty, all accessible business numbers are considered.',
				),
			comparisonFilter: z
				.strictObject({
					startDate: usDate
						.optional()
						.describe('Comparison start date in MM/dd/YYYY format.'),
					endDate: usDate
						.optional()
						.describe('Comparison end date in MM/dd/YYYY format.'),
				})
				.optional()
				.describe('Comparison date range.'),
			page: z
				.number()
				.optional()
				.describe('Page number for location-level data points.'),
			size: z.number().optional().describe('Number of records per page.'),
		}),
	}),
	'subscriptions.list': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
	}),
	'subscriptions.create': z.strictObject({
		businessId: identifier.describe('Account business number.'),
		body: z.strictObject({
			webhookUrl: z
				.string()
				.regex(/^https:\/\//)
				.refine((value) => !masked(value), hiddenPart),
			eventName: z
				.string()
				.min(1)
				.describe(
					'Such as REVIEW_CREATED, TICKET_CREATED or APPOINTMENT_BOOKED.',
				),
			emails: z.array(z.string()).optional(),
			auth: z
				.strictObject({ username: z.string(), password: unmasked })
				.optional()
				.describe('Basic sign-in Birdeye sends.'),
			customHeaders: z.record(z.string(), unmasked).optional(),
			retryConfig: z
				.strictObject({
					maxRetries: z.number().int().min(1).max(5).optional(),
					initialBackoffMs: z.number().int().min(1).max(30000).optional(),
				})
				.optional(),
		}),
	}),
	'subscriptions.remove': z.strictObject({
		subscriptionId: segment,
		businessId: identifier.describe('Account business number.'),
	}),
	'competitors.listBrands': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
	}),
	'competitors.listLocations': z.strictObject({ businessId: segment }),
	'competitors.listByLocation': z.strictObject({
		businessId: segment.describe('Account Business Number.'),
	}),
	'competitors.addBrand': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			businessName: z.string().optional().describe('Location competitor name.'),
			userEmailId: z.string().optional().describe('Location user email.'),
			countryCode: z.string().optional().describe('Location country code.'),
			phone: z.string().optional().describe('Location phone number.'),
			zip: z.string().optional().describe('Zip code.'),
			competitorId: identifier.optional().describe('Competitor Id.'),
			type: z.string().optional().describe('Business type.'),
		}),
	}),
	'competitors.addLocation': z.strictObject({
		businessId: segment.describe('Account Business Number.'),
	}),
	'competitors.addReviewSource': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		compAccountId: segment.describe('Competitor Account Id.'),
		body: z.strictObject({
			sourceAlias: z.string().min(1),
			url: z.string().min(1),
		}),
	}),
	'competitors.listBrandReviews': z.strictObject({
		startIndex: z.number().int().describe('Start index of the reviews.'),
		count: z.number().int().describe('Number of reviews to query.'),
		businessId: segment,
		body: z.strictObject({
			fromDate: usDate
				.optional()
				.describe('Review date (start) in UTC format.'),
			toDate: usDate.optional().describe('Review date (end) in UTC format.'),
			updateFromDate: usDate
				.optional()
				.describe('Review updated date (start) in UTC format.'),
			updateToDate: usDate
				.optional()
				.describe('Review updated date (end) in UTC format.'),
			sources: z
				.array(z.string())
				.optional()
				.describe(
					'Aggregation source name Note: use "our_website" to filter reviews posted on Birdeye platform or use "direct_feedback" for direct feedback.',
				),
			ratings: z
				.array(z.number().int())
				.optional()
				.describe('Review rating Possible values 0,1,2,3,4,5.'),
			searchStr: z
				.string()
				.optional()
				.describe('String that is contained by review.'),
			subBusinessIds: z
				.array(identifier)
				.optional()
				.describe('BusinessIds under enterprise account.'),
			statuses: z
				.array(z.string())
				.optional()
				.describe(
					'Review status. Valid values are "published","parked","all". Default is "published" only. Status “published” refers to featured reviews, while “parked” refers to non-featured reviews.',
				),
		}),
	}),
	'competitors.listReviews': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		startIndex: z
			.number()
			.optional()
			.describe('The starting index for pagination (0-based). Default is 0.'),
		pageSize: z
			.number()
			.optional()
			.describe(
				'Number of records to return per page (max recommended: 100). Default is 25.',
			),
		sortOrder: z
			.number()
			.optional()
			.describe(
				'Sort order: 0 = Ascending, 1 = Descending order of review date. Default is 1.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Location numbers of enterprise locations. If empty all valid enterprise locations will be selected.',
				),
			fromDate: z
				.string()
				.optional()
				.describe('Start date for the analysis period.'),
			toDate: z
				.string()
				.optional()
				.describe('End date for the analysis period.'),
			sources: z.array(z.string()).optional().describe('Aggregation sources.'),
			brandIds: z
				.array(identifier)
				.optional()
				.describe('Filter by specific competitor brand id.'),
			competitorLocationIds: z
				.array(identifier)
				.optional()
				.describe('Filter by specific competitor location IDs.'),
		}),
	}),
	'competitors.getReviewMetrics': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		startIndex: z
			.number()
			.optional()
			.describe('The starting index for pagination (0-based). Default is 0.'),
		pageSize: z
			.number()
			.optional()
			.describe(
				'Number of records to return per page (max recommended: 100). Default is 25.',
			),
		sortOrder: z
			.number()
			.optional()
			.describe(
				'Sort order: 0 = Ascending, 1 = Descending order of review date. Default is 0.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Location numbers of enterprise locations. If empty all valid enterprise locations will be selected.',
				),
			fromDate: z
				.string()
				.optional()
				.describe('Start date for the analysis period.'),
			toDate: z
				.string()
				.optional()
				.describe('End date for the analysis period.'),
			sources: z.array(z.string()).optional().describe('Aggregation sources.'),
			brandIds: z
				.array(identifier)
				.optional()
				.describe(
					'Filter by specific competitor brand IDs. Maximum 5 brand IDs are allowed.',
				),
			competitorLocationIds: z
				.array(identifier)
				.optional()
				.describe('Filter by specific competitor location IDs.'),
		}),
	}),
	'competitors.getCategoryScores': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			sourceType: z
				.string()
				.optional()
				.describe('Type of source e.g. review [by default] or social.'),
			sources: z.array(z.string()).optional().describe('Aggregation sources.'),
			timePeriodSelected: z.string().optional().describe('For all time : all.'),
			startDate: usDate
				.optional()
				.describe('Date from which data has to be fetched[MM/DD/YYYY].'),
			endDate: usDate
				.optional()
				.describe('Date until which data has to be fetched[MM/DD/YYYY].'),
			competitors: z
				.array(
					z.strictObject({
						competitorId: identifier
							.optional()
							.describe(
								'Enterprise Competitor Ids [competitorId in Competitor of Enterprise Business API].',
							),
						compAccountIds: z
							.array(identifier)
							.optional()
							.describe(
								'Locations Ids of competitor account [compAccountIds in Child Business of Competitor API].',
							),
					}),
				)
				.optional()
				.describe('List of competitors'),
		}),
	}),
	'competitors.getThemes': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			sourceType: z
				.string()
				.optional()
				.describe('Type of source e.g. review [by default] or social.'),
			sources: z.array(z.string()).optional().describe('Aggregation sources.'),
			timePeriodSelected: z.string().optional().describe('For all time : all.'),
			startDate: usDate
				.optional()
				.describe('Date from which data has to be fetched[MM/DD/YYYY].'),
			endDate: usDate
				.optional()
				.describe('Date until which data has to be fetched[MM/DD/YYYY].'),
			competitors: z
				.array(
					z.strictObject({
						competitorId: identifier
							.optional()
							.describe(
								'Enterprise Competitor Ids [competitorId in Competitor of Enterprise Business API].',
							),
						compAccountIds: z
							.array(identifier)
							.optional()
							.describe(
								'Locations Ids of competitor account [compAccountIds in Child Business of Competitor API].',
							),
					}),
				)
				.optional()
				.describe('List of competitors'),
			topThm: z
				.number()
				.optional()
				.describe('Count of top Themes to be fetched.'),
			orderBy: z
				.string()
				.optional()
				.describe(
					'Order of the result e.g.: "occurrence"[default] or "ztoa" or "atoz"',
				),
			sentiment: z.number().optional().describe('-1 = negative sentiment,'),
		}),
	}),
	'competitors.getKeywords': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			sourceType: z
				.string()
				.optional()
				.describe('Type of source e.g. review [by default] or social.'),
			sources: z.array(z.string()).optional().describe('Aggregation sources.'),
			timePeriodSelected: z.string().optional().describe('For all time : all.'),
			startDate: usDate
				.optional()
				.describe('Date from which data has to be fetched[MM/DD/YYYY].'),
			endDate: usDate
				.optional()
				.describe('Date until which data has to be fetched[MM/DD/YYYY].'),
			competitors: z
				.array(
					z.strictObject({
						competitorId: identifier
							.optional()
							.describe(
								'Enterprise Competitor Ids [competitorId in Competitor of Enterprise Business API].',
							),
						compAccountIds: z
							.array(identifier)
							.optional()
							.describe(
								'Locations Ids of competitor account [compAccountIds in Child Business of Competitor API].',
							),
					}),
				)
				.optional()
				.describe('List of competitors'),
			topKW: z
				.number()
				.optional()
				.describe('Count of top Keywords to be fetched.'),
			topAd: z
				.number()
				.optional()
				.describe('Count of top Adjectives to be fetched.'),
			orderBy: z
				.string()
				.optional()
				.describe(
					'Order of the result e.g.: "occurrence"[default] or "ztoa" or "atoz"',
				),
			sentiment: z.number().optional().describe('-1 = negative sentiment,'),
		}),
	}),
	'competitors.getRanking': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		body: z.strictObject({
			startDate: z.string().optional().describe('MM/DD/YYYY.'),
			endDate: z.string().optional().describe('MM/DD/YYYY.'),
			reviewSites: z
				.array(z.string())
				.optional()
				.describe('IDs of review sources.'),
		}),
	}),
	'reports.getDashboard': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
	}),
	'reports.getRequestConversion': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		fromDate: z
			.string()
			.optional()
			.describe('Date from result is expected. Format MM/DD/YYYY.'),
		toDate: z
			.string()
			.optional()
			.describe('Date up to result is expected. Format MM/DD/YYYY.'),
		days: z
			.number()
			.optional()
			.describe('Use to get results for last some days.'),
		months: z
			.number()
			.optional()
			.describe('Use to get results for last some months.'),
	}),
	'reports.getRatingOverTime': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		sortBy: z
			.string()
			.optional()
			.describe("Values can be 'count' or 'rating'."),
		sortOrder: z
			.number()
			.optional()
			.describe("'0' for ascending and '1' for descending order."),
		body: z.strictObject({
			sourceAliases: z
				.array(z.string())
				.optional()
				.describe('List of source aliases.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('List of business number.'),
			days: z
				.number()
				.optional()
				.describe('Use to get results for last some days.'),
		}),
	}),
	'reports.getRatingByLocation': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		sortBy: z
			.string()
			.optional()
			.describe("Values can be 'count' or 'rating'."),
		sortOrder: z
			.number()
			.optional()
			.describe("'0' for ascending and '1' for descending order."),
		body: z.strictObject({
			sourceAliases: z
				.array(z.string())
				.optional()
				.describe(
					'Names of review sources, such as google, from reviewSources.listAliases.',
				),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Long business numbers of the locations.'),
			months: z.number().optional().describe('Look back this many months.'),
		}),
	}),
	'reports.getCountByRating': z.strictObject({
		businessId: segment.describe('Id of the business.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Business Numbers under enterprise account.'),
			sourceAlias: z
				.array(z.string())
				.optional()
				.describe('Alias of the source.'),
			fromDate: z.string().optional().describe('Review date (start).'),
			toDate: z.string().optional().describe('Review date (end).'),
		}),
	}),
	'reports.getCountByEmployee': z.strictObject({
		businessId: segment.describe('Id of the business.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Business Numbers under enterprise account.'),
			sourceAlias: z
				.array(z.string())
				.optional()
				.describe('Alias of the source.'),
			fromDate: z.string().optional().describe('Review date (start).'),
			toDate: z.string().optional().describe('Review date (end).'),
			employees: z
				.array(
					z.strictObject({
						firstName: z.string().optional().describe("Employee's first name."),
						lastName: z.string().optional().describe("Employee's last name."),
						phone: z.string().optional().describe("Employee's phone number."),
					}),
				)
				.optional()
				.describe('Employee details for which review count will be fetched.'),
		}),
	}),
	'reports.getCategoriesByLocation': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		body: z.strictObject({
			startDate: usDate.optional().describe('Start Date format MM/dd/YYYY.'),
			endDate: usDate.optional().describe('End Date format MM/dd/YYYY.'),
			reviewSites: z
				.array(z.string())
				.optional()
				.describe('List of Souce Ids.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('List of business numbers.'),
		}),
	}),
	'reports.getNpsOverTime': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		body: z.strictObject({
			startDate: z.string().optional().describe('MM/DD/YYYY.'),
			endDate: z.string().optional().describe('MM/DD/YYYY.'),
			reviewSites: z
				.array(z.string())
				.optional()
				.describe('IDs of review sources.'),
		}),
	}),
	'reports.getNpsByLocation': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		body: z.strictObject({
			startDate: usDate.optional().describe('Start Date format MM/dd/YYYY.'),
			endDate: usDate.optional().describe('End Date format MM/dd/YYYY.'),
			reviewSites: z
				.array(z.string())
				.optional()
				.describe('List of Souce Ids.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('List of business numbers.'),
		}),
	}),
	'reports.getReviewsBySource': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		body: z.strictObject({
			sourceAliases: z
				.array(z.string())
				.optional()
				.describe(
					'Names of review sources, such as google, from reviewSources.listAliases.',
				),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Long business numbers of the locations.'),
			months: z.number().optional().describe('Look back this many months.'),
		}),
	}),
	'reports.getVisitors': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		body: z.strictObject({
			sourceAliases: z
				.array(z.string())
				.optional()
				.describe(
					'Names of review sources, such as google, from reviewSources.listAliases.',
				),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Long business numbers of the locations.'),
			months: z.number().optional().describe('Look back this many months.'),
		}),
	}),
	'reports.getUsage': z.strictObject({
		businessId: identifier.describe('Id of the Business.'),
		reportType: z.string().describe('The type of Report - Summary or Tabular.'),
		startIndex: z.number().describe('The starting index of the reviews'),
		count: z.string().describe('The number of reviews to query'),
		body: z.strictObject({
			startDate: z.string().optional().describe('Start date.'),
			endDate: z.string().optional().describe('End date.'),
			reviewSites: z
				.array(z.number().int())
				.optional()
				.describe('List of review sites.'),
			ratings: z
				.array(z.number().int())
				.optional()
				.describe('List of ratings.'),
			days: z
				.number()
				.optional()
				.describe('Use to get results for last some days.'),
			groupByDays: z.number().optional().describe('Group by days.'),
			reviewSiteAllFlag: z
				.boolean()
				.optional()
				.describe('Pass true if you want to get data from all sources.'),
		}),
	}),
	'reports.getResponseRateOverTime': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			reviewSites: z
				.array(z.number())
				.optional()
				.describe('IDs of review sources.'),
			ratings: z.array(z.string()).optional().describe('Star ratings, 0 to 5.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Long business numbers of the locations.'),
			startDate: z.string().optional().describe('MM/DD/YYYY.'),
			endDate: z.string().optional().describe('MM/DD/YYYY.'),
			comparisonFilter: z
				.strictObject({
					startDate: z.string().optional(),
					endDate: z.string().optional(),
				})
				.optional()
				.describe('An earlier period to compare with.'),
		}),
	}),
	'reports.getResponseRateByLocation': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		order: z
			.number()
			.optional()
			.describe('Sort order. 1 for descending, 0 for ascending.'),
		sortBy: z
			.string()
			.optional()
			.describe('Field used for sorting, for example rate.'),
		startIndex: z
			.number()
			.optional()
			.describe('Starting index for pagination.'),
		size: z.number().optional().describe('Number of records to return.'),
		body: z.strictObject({
			reviewSites: z
				.array(z.number())
				.optional()
				.describe('IDs of review sources.'),
			ratings: z.array(z.string()).optional().describe('Star ratings, 0 to 5.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Long business numbers of the locations.'),
			startDate: z.string().optional().describe('MM/DD/YYYY.'),
			endDate: z.string().optional().describe('MM/DD/YYYY.'),
			comparisonFilter: z
				.strictObject({
					startDate: z.string().optional(),
					endDate: z.string().optional(),
				})
				.optional()
				.describe('An earlier period to compare with.'),
		}),
	}),
	'reports.getResponseTimeByLocation': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		order: z
			.number()
			.optional()
			.describe('Sort order. 1 for descending, 0 for ascending.'),
		sortBy: z.string().optional().describe('Field used for sorting.'),
		startIndex: z
			.number()
			.optional()
			.describe('Starting index for pagination.'),
		size: z.number().optional().describe('Number of records to return.'),
		body: z.strictObject({
			reviewSites: z
				.array(z.number())
				.optional()
				.describe('IDs of review sources.'),
			ratings: z.array(z.string()).optional().describe('Star ratings, 0 to 5.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Long business numbers of the locations.'),
			startDate: z.string().optional().describe('MM/DD/YYYY.'),
			endDate: z.string().optional().describe('MM/DD/YYYY.'),
			comparisonFilter: z
				.strictObject({
					startDate: z.string().optional(),
					endDate: z.string().optional(),
				})
				.optional()
				.describe('An earlier period to compare with.'),
		}),
	}),
	'reports.getResponseTimeOverTime': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			reviewSites: z
				.array(z.number())
				.optional()
				.describe('IDs of review sources.'),
			ratings: z.array(z.string()).optional().describe('Star ratings, 0 to 5.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Long business numbers of the locations.'),
			startDate: z.string().optional().describe('MM/DD/YYYY.'),
			endDate: z.string().optional().describe('MM/DD/YYYY.'),
			comparisonFilter: z
				.strictObject({
					startDate: z.string().optional(),
					endDate: z.string().optional(),
				})
				.optional()
				.describe('An earlier period to compare with.'),
		}),
	}),
	'reports.getQrScans': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			startDate: usDate.optional().describe('Start date in MM/dd/YYYY format.'),
			endDate: usDate.optional().describe('End date in MM/dd/YYYY format.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Business Numbers under enterprise account.'),
		}),
	}),
	'reports.getListingCompleteness': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			startDate: usDate.optional().describe('Start date in MM/dd/YYYY format.'),
			endDate: usDate.optional().describe('End date in MM/dd/YYYY format.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Business Numbers under enterprise account.'),
		}),
	}),
	'reports.getAudienceGrowth': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			startDate: usDate.optional().describe('Start date in MM/dd/YYYY format.'),
			endDate: usDate.optional().describe('End date in MM/dd/YYYY format.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Business Numbers under enterprise account.'),
			socialChannels: z
				.array(z.string())
				.optional()
				.describe(
					'List of social channels. Allowed values are facebook, instagram, linkedin and tiktok.',
				),
		}),
	}),
	'reports.getActiveConversations': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			startDate: usDate.optional().describe('Start date in MM/dd/YYYY format.'),
			endDate: usDate.optional().describe('End date in MM/dd/YYYY format.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe('Business Numbers under enterprise account.'),
		}),
	}),
	'insights.getExperienceBenchmark': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
		}),
	}),
	'insights.getExperienceOverTime': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
			groupBy: z
				.string()
				.optional()
				.describe(
					'Time interval to group results by (e.g. day, week, month, quarter, year).',
				),
		}),
	}),
	'insights.getExperienceByLocation': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
			groupByLevel: z
				.string()
				.optional()
				.describe('The level to group results by (e.g. Region).'),
			userEmail: z
				.string()
				.describe('Email of the user performing the request.'),
		}),
	}),
	'insights.rankByExperience': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		type: z
			.enum(['top', 'bottom'])
			.optional()
			.describe(
				'Ranking type. top returns the highest experience-score locations first; bottom returns the lowest experience-score locations first.',
			),
		startIndex: z
			.number()
			.int()
			.optional()
			.describe('Zero-based index of the first record to return.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of records to return. Must be between 1 and 100 (default 10).',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
			groupByLevel: z
				.string()
				.optional()
				.describe('The level to group results by (e.g. Region).'),
			userEmail: z
				.string()
				.describe('Email of the user performing the request.'),
		}),
	}),
	'insights.getSentimentBenchmark': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
		}),
	}),
	'insights.getSentimentByLocation': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		startIndex: z
			.number()
			.int()
			.optional()
			.describe('Zero-based index of the first record to return.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of records to return. Must be between 1 and 100 (default 10).',
			),
		sortBy: z
			.enum(['name', 'sentiment-score'])
			.optional()
			.describe('Field to sort results by.'),
		sortOrder: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('Sort order. 0 = ascending, 1 = descending.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
			groupByLevel: z
				.string()
				.optional()
				.describe('The level to group results by (e.g. Region).'),
			userEmail: z
				.string()
				.describe('Email of the user performing the request.'),
		}),
	}),
	'insights.rankBySentiment': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		type: z
			.enum(['top', 'bottom'])
			.optional()
			.describe(
				'Ranking type. top returns the highest sentiment-score locations first; bottom returns the lowest sentiment-score locations first.',
			),
		startIndex: z
			.number()
			.int()
			.optional()
			.describe('Zero-based index of the first record to return.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of records to return. Must be between 1 and 100 (default 10).',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
			groupByLevel: z
				.string()
				.optional()
				.describe('The level to group results by (e.g. Region).'),
			userEmail: z
				.string()
				.describe('Email of the user performing the request.'),
		}),
	}),
	'insights.getSentiment': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			reviewSources: z
				.array(z.string())
				.optional()
				.describe(
					'Filter mentions by review source (e.g. Google, Facebook). Omit to include all sources.',
				),
			ratings: z
				.array(z.number().int())
				.optional()
				.describe(
					'Filter mentions by star rating. Omit to include all ratings.',
				),
			startDate: z
				.string()
				.optional()
				.describe(
					'Start of the date range. Defaults to last 90 days if omitted.',
				),
			endDate: z
				.string()
				.optional()
				.describe(
					'End of the date range. Defaults to last 90 days if omitted.',
				),
			userEmail: z
				.string()
				.describe(
					'Email of a valid user on the account, required to authorize the request.',
				),
		}),
	}),
	'insights.getSentimentOverTime': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
			groupBy: z
				.enum(['day', 'week', 'month', 'quarter', 'year'])
				.optional()
				.describe('Time interval to group results by.'),
		}),
	}),
	'insights.getSentimentByCategory': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		startIndex: z
			.number()
			.int()
			.optional()
			.describe('Zero-based index of the first record to return.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of records to return. Must be between 1 and 100 (default 10).',
			),
		sortBy: z
			.enum(['name', 'sentiment-score'])
			.optional()
			.describe('Field to sort results by.'),
		sortOrder: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('Sort order. 0 = ascending, 1 = descending.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
			userEmail: z
				.string()
				.describe('Email of the user performing the request.'),
		}),
	}),
	'insights.getReputationBenchmark': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
		}),
	}),
	'insights.getReputationOverTime': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
			groupBy: z
				.enum(['day', 'week', 'month', 'quarter', 'year'])
				.optional()
				.describe('Time interval to group results by.'),
		}),
	}),
	'insights.getReputationByLocation': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		startIndex: z
			.number()
			.int()
			.optional()
			.describe('Zero-based index of the first record to return.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of records to return. Must be between 1 and 100 (default 10).',
			),
		sortBy: z
			.enum(['name', 'reputation-score'])
			.optional()
			.describe('Field to sort results by.'),
		sortOrder: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('Sort order. 0 = ascending, 1 = descending.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
			groupByLevel: z
				.string()
				.optional()
				.describe('The level to group results by (e.g. Region).'),
			userEmail: z
				.string()
				.describe('Email of the user performing the request.'),
		}),
	}),
	'insights.rankByReputation': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		type: z
			.enum(['top', 'bottom'])
			.optional()
			.describe(
				'Ranking type. top returns the highest reputation-score locations first; bottom returns the lowest reputation-score locations first.',
			),
		startIndex: z
			.number()
			.int()
			.optional()
			.describe('Zero-based index of the first record to return.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of records to return. Must be between 1 and 100 (default 10).',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
			groupByLevel: z
				.string()
				.optional()
				.describe('The level to group results by (e.g. Region).'),
			userEmail: z
				.string()
				.describe('Email of the user performing the request.'),
		}),
	}),
	'insights.getReputationBySource': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		startIndex: z
			.number()
			.int()
			.optional()
			.describe('Zero-based index of the first record to return.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of records to return. Must be between 1 and 100 (default 10).',
			),
		sortBy: z
			.enum(['name', 'reputation-score'])
			.optional()
			.describe('Field to sort results by.'),
		sortOrder: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('Sort order. 0 = ascending, 1 = descending.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.describe('List of business numbers (max 100).'),
			startDate: usDate.describe('Start date in MM/DD/YYYY format.'),
			endDate: usDate.describe('End date in MM/DD/YYYY format.'),
			reviewSources: z
				.array(z.string())
				.optional()
				.describe('Review sources to include (e.g. Google, Facebook).'),
			ratings: z
				.array(z.string())
				.optional()
				.describe('Rating values to filter (e.g. "1", "2", "3", "4", "5").'),
			hierarchyNodeData: z
				.array(
					z.strictObject({
						levelId: identifier
							.optional()
							.describe('The hierarchy level identifier (e.g. Region).'),
						levelNames: z
							.array(z.string())
							.optional()
							.describe('List of level names to filter.'),
					}),
				)
				.optional()
				.describe('List of hierarchy nodes to filter by level.'),
		}),
	}),
	'googleQuestions.list': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		body: z.strictObject({
			startIndex: z.number().optional(),
			pageSize: z.number().optional(),
		}),
	}),
	'googleQuestions.listUnanswered': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		body: z.strictObject({
			startIndex: z.number().optional(),
			pageSize: z.number().optional(),
		}),
	}),
	'googleQuestions.listAll': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		startIndex: z
			.number()
			.optional()
			.describe(
				'The starting index for the records to fetch. Default is 0 if not specified.',
			),
		count: z
			.number()
			.optional()
			.describe(
				'The number of QnA records to return.Default is 25 if not specified.',
			),
		order: z
			.number()
			.optional()
			.describe(
				'The ordering in which records should be returned by last updated date (0 for ascending, 1 for descending).Default is 1 if not specified.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'[OPTIONAL] Business numbers of locations under enterprise. If not assigned, all valid QnA assigned in the enterprise will be selected.',
				),
		}),
	}),
	'googleQuestions.create': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		body: z.strictObject({
			question: z
				.string()
				.describe(
					'text of the question to be posted on Google Q&A profile ; minimum 3 word and 10 characters ; maximum 4096 characters',
				),
			answer: z
				.string()
				.describe(
					'text of the answer to be posted on Google Q&A profile ; minimum 1 one non-space character ; maximum 4096 characters',
				),
		}),
	}),
	'googleQuestions.answer': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		body: z.strictObject({
			questionId: identifier.describe('unique question identifier'),
			answer: z
				.string()
				.describe(
					'text of the question to be posted on Google Q&A profile ; minimum 1 one non-space character ; maximum 4096 characters',
				),
		}),
	}),
	'googleQuestions.update': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		body: z.strictObject({
			questionId: identifier.describe('unique question identifier'),
			question: z
				.string()
				.describe(
					'text of the question to be posted on Google Q&A profile ; minimum 3 word and 10 characters ; maximum 4096 characters',
				),
		}),
	}),
	'googleQuestions.updateAnswer': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		body: z.strictObject({
			questionId: identifier,
			answerId: identifier,
			answer: z.string().min(1),
		}),
	}),
	'googleQuestions.remove': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		body: z.strictObject({
			questionId: identifier.describe('unique question identifier'),
		}),
	}),
	'googleQuestions.removeAnswer': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		body: z.strictObject({ questionId: identifier, answerId: identifier }),
	}),
	'googleServices.list': z.strictObject({
		businessId: identifier.describe(
			'Long business number. Birdeye calls it businessId here, but its examples show the long one.',
		),
		startIndex: z.number().describe('start index; default 0'),
		pageSize: z.number().describe('page size; default 25'),
		sortBy: z
			.string()
			.describe('"updated", "name" or "price"; default : updated'),
		sortOrder: z.string().describe('"asc" or "desc"; default: desc'),
		body: z.strictObject({
			search: z
				.string()
				.optional()
				.describe(
					'search phrase for the service. This could be service Id or name phrase, e.g. "1002", "Customer".',
				),
		}),
	}),
	'googleServices.listMapping': z.strictObject({
		businessId: identifier.describe(
			'Long business number. Birdeye calls it businessId here, but its examples show the long one.',
		),
	}),
	'googleServices.create': z.strictObject({
		businessId: identifier.describe(
			'Long business number. Birdeye calls it businessId here, but its examples show the long one.',
		),
		body: z.strictObject({
			name: z.string().describe('Service name (1–140 characters)'),
			currencyCode: z
				.string()
				.optional()
				.describe('currency code of the paid service'),
			price: z.number().optional().describe('price of the paid service'),
			description: z.string().optional().describe('Max 300 characters'),
			group: z
				.string()
				.optional()
				.describe(
					'A logical grouping label for related services ; Used internally to categorize services under a common group name ; if not provided ; the service will remain uncategorized ; Note: This field is not synced to Google ; minimum 3 character ; maximum 64 characters',
				),
			duration: z
				.number()
				.optional()
				.describe(
					'The expected length of time for the service ; expressed in minutes ; Used internally ; Optional ; if not provided ; no default duration will be set. Note: This field is not synced to Google; minimum 1 ; maximum 9999 minutes',
				),
		}),
	}),
	'googleServices.update': z.strictObject({
		businessId: identifier.describe(
			'Long business number. Birdeye calls it businessId here, but its examples show the long one.',
		),
		body: z.strictObject({
			serviceId: identifier.describe('unique service identifier'),
			name: z
				.string()
				.describe(
					'text of the service name posted on Google Services profile; name cannot be altered.',
				),
			currencyCode: z
				.string()
				.optional()
				.describe(
					"text of the paid service currency code to be posted on Google Services profile; This is a mandatory field in case of paid service ; 'USD', 'GBP', 'CAD', 'AUD', 'NZD', 'EUR', 'MXN', 'INR', 'AED', 'CHF', 'CNY', 'CZK', 'EGP', 'HKD', 'HUF', 'IDR', 'ILS', 'JPY', 'KES', 'KRW', 'LKR', 'MAD', 'MOP', 'MYR', 'PHP', 'PLN', 'RON', 'RUB', 'ZAR', 'SEK', 'SGD', 'THB', 'TRY', 'TWD', 'VND', 'SAR', 'KHR', 'MNT',",
				),
			price: z
				.number()
				.optional()
				.describe(
					'amount of the paid service price to be posted on Google Services profile; This is a mandatory field in case of paid service ; minimum amount 0.10 ; maximum amount 2147483647',
				),
			description: z
				.string()
				.optional()
				.describe(
					'text of the service description to be posted on Google Services profile ; minimum 0 character ; maximum 300 characters',
				),
			group: z
				.string()
				.optional()
				.describe(
					'A logical grouping label for related services ; Used internally to categorize services under a common group name ; if not provided ; the service will remain uncategorized ; Note: This field is not synced to Google ; minimum 3 character ; maximum 64 characters',
				),
			duration: z
				.number()
				.optional()
				.describe(
					'The expected length of time for the service ; expressed in minutes ; Used internally ; Optional ; if not provided ; no default duration will be set. Note: This field is not synced to Google ; minimum 1 ; maximum 9999 minutes',
				),
		}),
	}),
	'googleServices.remove': z.strictObject({
		businessId: identifier.describe(
			'Long business number. Birdeye calls it businessId here, but its examples show the long one.',
		),
		body: z.strictObject({ serviceIds: z.array(z.string().min(1)).min(1) }),
	}),
	'googleServices.setMapping': z.strictObject({
		businessId: identifier.describe(
			'Long business number. Birdeye calls it businessId here, but its examples show the long one.',
		),
		body: z
			.record(
				z.string().min(1).describe('Google category name.'),
				z.array(z.string().min(1)).min(1),
			)
			.refine((v) => Object.keys(v).length > 0)
			.describe('Category names, each with its service IDs.'),
	}),
	'listings.get': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
	}),
	'listings.getStatus': z.strictObject({
		businessNumber: identifier.describe('Id of the business.'),
	}),
	'listings.create': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			businessInfo: z
				.strictObject({
					name: z
						.string()
						.describe('Name of the Business/Product (Max 250 character long).'),
					phone: z
						.string()
						.describe(
							'Your official Business Phone number. Format is (xxx) xxx-xxxx.',
						),
					websiteUrl: z.string().optional().describe('Business website url.'),
					emailId: z.string().optional().describe('Business Email ID.'),
					isAddressHidden: z
						.union([z.string(), z.boolean()])
						.optional()
						.describe(
							'If your business doesn’t have a place for your customers to visit, then you can hide your street address.',
						),
					isServiceAreaProvider: z
						.union([z.string(), z.boolean()])
						.optional()
						.describe(
							'If you deliver or provide service at customer locations.',
						),
					mainBusinessDescription: z
						.string()
						.optional()
						.describe(
							'Business Description is optional. If this field is included with an empty value in the API request, the existing Business Description will be cleared for the location. If a value is provided, it must contain at least 200 characters. Avoid sending URLs, phone numbers, addresses, or promotional content in this field. Facebook supports up to 255 characters for your description.',
						),
					serviceAreas: z
						.array(
							z.strictObject({
								description: z
									.string()
									.optional()
									.describe(
										'Area, City, State, Zip, Country. e.g. "1735 Berryessa Rd, San Jose, CA 95133, USA", “Onalaska, WI, USA”.',
									),
							}),
						)
						.optional()
						.describe(
							"Locations where you deliver or provide service (applicable if isServiceAreaProvider is 'Yes').NOTE: Maximum service areas that can be provided are 10.",
						),
					location: z
						.strictObject({
							address1: z
								.string()
								.optional()
								.describe('Address of the business/location.'),
							address2: z
								.string()
								.optional()
								.describe('Address of the business/location.'),
							city: z
								.string()
								.optional()
								.describe('City (Max 1000 character long).'),
							state: z
								.string()
								.optional()
								.describe('State (2 character state code).'),
							countryCode: z
								.string()
								.optional()
								.describe('Country Code (2 character country code).'),
							zip: z.union([z.string(), z.number()]).describe('Zip Code.'),
							subLocality: z
								.string()
								.optional()
								.describe(
									'(Char 4-80) Mandatory for: New Zealand (Enter the Suburb) Other Countries: This field is not required. Any data entered here for countries outside of New Zealand will be ignored by the system.',
								),
						})
						.optional()
						.describe('Business address'),
				})
				.optional()
				.describe('Business Information'),
			additionalInfo: z
				.strictObject({
					establishedYear: z.number().optional().describe('Year established'),
					timezone: z.string().optional().describe('Timezone of the business.'),
					languages: z.array(z.string()).optional().describe('Languages.'),
					moreHours: z
						.record(
							z.string(),
							z.array(
								z.strictObject({
									day: z.number().optional(),
									isOpen: z.number().optional(),
									workingHours: z
										.array(
											z.strictObject({
												startHour: z.json().optional(),
												endHour: z.json().optional(),
											}),
										)
										.optional(),
								}),
							),
						)
						.optional()
						.describe(
							'Google more hours for specific services you offer such as delivery, takeout, drive-through, and pickup (see: Supported More Hours). Google more hours can only be added if google primary category is added. To get specific types of more hours, please refer to Get supported more hours type api. NOTE: In more hours, day 0 denotes Monday, day 1 denotes Tuesday, …, day 6 denotes Sunday.',
						),
					appleMoreHours: z
						.record(
							z.string(),
							z.array(
								z.strictObject({
									day: z.number().optional(),
									isOpen: z.number().optional(),
									workingHours: z
										.array(
											z.strictObject({
												startHour: z.json().optional(),
												endHour: z.json().optional(),
											}),
										)
										.optional(),
								}),
							),
						)
						.optional()
						.describe(
							'Apple more hours for specific services you offer such as Dining, Bar and Delivery. Apple more hours can only be added if apple primary category is added. To get specific types of apple more hours, please refer to Get supported more hours type api. NOTE: In apple more hours, day 0 denotes Monday, day 1 denotes Tuesday, …, day 6 denotes Sunday.',
						),
					wholeWeekOperating: z
						.number()
						.optional()
						.describe(
							'Whether your business is open 24/7, Possible Values - 0 or 1.',
						),
					hoursOfOperations: z
						.array(
							z.strictObject({
								day: z
									.number()
									.optional()
									.describe('0(Monday), 1(Tuesday), 2(Wednesday) and so on.'),
								workingHours: z
									.array(
										z.strictObject({
											startHour: z
												.union([z.string(), z.number()])
												.optional()
												.describe('Start hour 9:00 (9 AM), 18:00 (6 PM)'),
											endHour: z
												.union([z.string(), z.number()])
												.optional()
												.describe('End hour 9:00 (9 AM), 18:00 (6 PM)'),
										}),
									)
									.optional()
									.describe('Working hours of the business'),
								isOpen: z
									.number()
									.optional()
									.describe('0 (Business closed today), 1 (open)'),
								comment: z
									.string()
									.optional()
									.describe('Add the special instruction.'),
							}),
						)
						.describe(
							'Regular hours: Regular working hours of the business for each day from Monday to Sunday.',
						),
					specialHours: z
						.array(
							z.strictObject({
								specialDate: usDate
									.optional()
									.describe('It should be "MM/DD/YYYY".'),
								startHour: z
									.union([z.string(), z.number()])
									.optional()
									.describe('Start hour 9:00 (9 AM), 18:00 (6 PM)'),
								endHour: z
									.union([z.string(), z.number()])
									.optional()
									.describe('End hour 9:00 (9 AM), 18:00 (6 PM)'),
								isOpen: z
									.number()
									.optional()
									.describe('0(Business closed today), 1 (open)'),
							}),
						)
						.optional()
						.describe(
							'For special holiday days, where you may have limited hours of operation and don’t want to change your preset regular hours. These would only be applicable only for the dates they are set for.',
						),
					businessStatus: z
						.string()
						.optional()
						.describe(
							"The business status on the listing page can be set to Open, Temporarily Closed, Permanently Closed, or Opening Soon. A Reopen Date is mandatory for 'Temporarily Closed' and 'Opening Soon' statuses, while optional for 'Open'.",
						),
					reopenDate: usDate
						.optional()
						.describe(
							"Reopen Date is required for the 'Temporarily Closed' and 'Opening Soon' statuses, and optional for 'Open.' The date must be in the 'MM/dd/yyyy' format.",
						),
					services: z
						.string()
						.describe(
							'Services offered by the business. Useful in SEO. (Comma separated list of services offered) Business services cannot be more than 1000 characters.',
						),
					keywords: z
						.string()
						.optional()
						.describe(
							'Important keywords related to the business. Useful in SEO. (Comma separated list of important keywords) Business keywords cannot be more than 1000 characters.',
						),
					products: z
						.string()
						.optional()
						.describe(
							'Products about the business. Useful in SEO and Business products cannot be more than 1000 characters.',
						),
					appointmentLink: z
						.string()
						.optional()
						.describe(
							'Let customers book appointments by redirecting them to your appointments page.',
						),
					reservationLink: z
						.string()
						.optional()
						.describe(
							'Let customers reserve tables by linking them to your reservations page.',
						),
					menuLink: z
						.string()
						.optional()
						.describe(
							'Show customers what you serve by linking them to your menu.',
						),
					orderAheadLink: z
						.string()
						.optional()
						.describe(
							'Let customers place delivery and pick-up orders by linking them to your ordering page.',
						),
					impressum: z
						.string()
						.optional()
						.describe(
							'In certain countries (like Austria, Germany and Switzerland), businesses may be required by law to include a statement of ownership on their web presence.',
						),
					paymentTypes: z
						.array(z.string())
						.optional()
						.describe(
							'List of payment types accepted by the business. + (Members) + China Union Pay + Bitcoin + Cash Accepted + MasterCard + PayPal + Check / Cheque + Contactless Payment + Debit Card + Diners Club + JCB + Financing + Visa + American Express + Cash Only + Rupay + Credit Card + Discover',
						),
					additionalPaymentTypes: z
						.string()
						.optional()
						.describe('Additional Payment Type (Max 250 character long).'),
					localPhoneNumber: z
						.string()
						.optional()
						.describe('Local phone number.'),
					tollFreePhoneNumber: z
						.string()
						.optional()
						.describe('Tollfree number.'),
					androidAppURL: z.string().optional().describe('Android app url.'),
					iosAppURL: z.string().optional().describe('IOS app url.'),
				})
				.optional()
				.describe('Business Additional Information'),
			media: z
				.strictObject({
					logoUrl: z
						.string()
						.optional()
						.describe(
							'This logo will pushed to your listings sites such as Google, Facebook, Bing, Birdeye and all the other secondary listings sites. Format: JPG, JPEG, PNG. Minimum 250 x 250px. Recommended: 720 X 720 px. 10 KB min.',
						),
					coverImageUrl: z
						.string()
						.optional()
						.describe(
							'This cover photo will pushed to your listings sites such as Birdeye and all the other secondary listings sites. Cover image URL for business will be displayed on custom review site. Format: JPG, JPEG, PNG. Minimum 1110 x 374px. 10 KB min.',
						),
					gmbCover: z.string().optional().describe('Google Cover Image Url.'),
					facebookCover: z
						.string()
						.optional()
						.describe('Facebook Cover Image Url.'),
				})
				.optional()
				.describe('Media details.'),
			optOut: z
				.strictObject({
					gmbLogoOptOut: z
						.boolean()
						.optional()
						.describe('Update profile photo on your google my business page.'),
					fbLogoOptOut: z
						.boolean()
						.optional()
						.describe('Update profile photo on your facebook profile.'),
					gmbCoverOptOut: z
						.boolean()
						.optional()
						.describe('Update cover photo on your google my business page.'),
					fbCoverOptOut: z
						.boolean()
						.optional()
						.describe('Update cover photo on your facebook profile.'),
					gmbProfileOptOut: z
						.boolean()
						.optional()
						.describe(
							'Sync categories and related fields. Changes to your categories, attributes, action links, and Google More Hours sync to your Google Business Profile. Set to false to sync these changes, or true to opt out and stop syncing them.',
						),
					businessProfileOptOut: z
						.boolean()
						.optional()
						.describe(
							'Sync name and address. Changes to your name and address sync to your Google Business Profile. Set to false to sync these changes, or true to opt out and stop syncing them.',
						),
				})
				.optional()
				.describe('Opt out section'),
			covidInfo: z
				.strictObject({
					postDescription: z
						.string()
						.optional()
						.describe(
							'This information is posted and updated on your Google business profile page and your FB business page.',
						),
					covid19SupportLink: z
						.string()
						.optional()
						.describe('Should be a valid covid19 support url'),
					virtualCareLink: z
						.string()
						.optional()
						.describe('Should be a valid url virtual care link'),
				})
				.optional()
				.describe(
					'Provide this data for updating any COVID specific information you want to share with your customers.',
				),
			bingListing: z
				.strictObject({
					primaryCategoryBing: z
						.string()
						.optional()
						.describe('Primary category of bing.'),
					bingCategories: z
						.array(z.string())
						.optional()
						.describe('You can add a maximum of up to 3 categories.'),
					bingPhoneNumber: z
						.string()
						.optional()
						.describe(
							'You can provide a phone number which will be pushed only to your Bing listing site and will override the primary phone number set.',
						),
					bingDescription: z
						.string()
						.optional()
						.describe(
							'An ‘About the business description’. Bing description cannot be more than 4096 characters.',
						),
					bingWebsiteUrl: z
						.string()
						.optional()
						.describe(
							'Website url will update on bing listing. This website URL will override your existing website URL on your Bing listing.',
						),
				})
				.optional()
				.describe('This data will be used to update your Bing listing.'),
			internalListing: z
				.strictObject({
					description: z
						.string()
						.optional()
						.describe(
							'Microsite Override Business Description is optional. If this field is included with an empty value in the API request, the existing Microsite Override Business Description will be cleared for the location. Avoid sending URLs, phone numbers, addresses, or promotional content in this field.',
						),
					category: z.string().describe('Primary category of business.'),
					subCategories: z
						.array(z.string())
						.describe('You can add up to 3 subcategories.'),
					displayCategory: z
						.string()
						.optional()
						.describe(
							'Choose one of the category either from primary category or from sub categories.',
						),
				})
				.optional()
				.describe('Provide data for microsite listing purpose.'),
			facebookListing: z
				.strictObject({
					facebookPhoneNumber: z
						.string()
						.optional()
						.describe(
							'Phone number for facebook profile. This phone number will override the main phone number on your Facebook business page',
						),
					categories: z
						.array(z.string())
						.optional()
						.describe('You can add up to 3 categories.'),
					facebookDescription: z
						.string()
						.optional()
						.describe(
							'About/Bio description for your business page. Facebook description cannot be more than 255 characters.',
						),
					facebookPrivacyAndLegalDescription: z
						.string()
						.optional()
						.describe(
							'This will update the description under the Privacy and Legal information of your page and cannot be more than 32000 characters.',
						),
				})
				.optional()
				.describe(
					'This data will be used to update your Facebook business page/ listing.',
				),
			gmbListing: z
				.strictObject({
					googleWebsiteUrl: z
						.string()
						.optional()
						.describe(
							'Website url will update on google listing. This website URL will override your existing website URL on your Google business profile.',
						),
					googlePhoneNumber: z
						.string()
						.optional()
						.describe(
							'You can provide a phone number which will be pushed only to your google listing site and will override the primary phone number set.',
						),
					googleStoreId: identifier.optional().describe('Store id for google.'),
					primaryCategoryGmb: z
						.string()
						.optional()
						.describe('Primary category of google.'),
					additionalCategories: z
						.array(z.string())
						.optional()
						.describe('You can add up to 9 subcategories.'),
					googleDescription: z
						.string()
						.optional()
						.describe(
							'An ‘about your business’ description. Google description cannot be more than 750 characters.',
						),
					attributes: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Google my business attributes are highly visible statements about your business that appear on your Google My Business listing. Supported attributes are',
						),
					hotelAttributes: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							"Hotel attributes are key characteristics and amenities of your property that help guests discover and understand what your hotel offers. These attributes enhance your hotel's visibility and searchability across booking platforms and travel sites. Supported attribute categories are Services, Policies, FoodAndDrink, Pools, Wellness, Activities, Transportation, Families, Connectivity, Business, Accessibility, Pets, Parking, Housekeeping, HealthAndSafety, Sustainability, Property.",
						),
					foodDelivery: z
						.string()
						.optional()
						.describe(
							'Enter the redirect URL where customers can place delivery orders.This field is applicable for hospitality business and is category dependent.Example http://www.ubereats.com',
						),
					foodTakeout: z
						.string()
						.optional()
						.describe(
							"Enter the redirect URL where customers can place 'takeout' food orders. This field is applicable for hospitality business and is category dependent.Example : http://www.ubereats.com",
						),
					whatsappBusinessLink: z
						.string()
						.optional()
						.describe(
							'Enter your WhatsApp Business link to display a direct chat option on your live Google Business Profile. This allows customers to easily message you. Example https://wa.me/',
						),
					textMessageNumber: z
						.string()
						.optional()
						.describe(
							'Enter a valid phone number to enable a text message chat option on your live Google Business Profile, allowing customers to easily reach you via SMS.',
						),
				})
				.optional()
				.describe(
					'This data will be used to update your Google Business Profile/ listing.',
				),
			appleListing: z
				.strictObject({
					phoneNumber: z
						.string()
						.optional()
						.describe(
							'This will be shown as the primary phoneNumber on your Apple maps place card and will replace/ override your business info phone number.',
						),
					appleWebsiteUrl: z
						.string()
						.optional()
						.describe(
							'Website url will update on apple listing. This website URL will override your existing website URL on your Apple Business Connect.',
						),
					primaryCategory: z
						.string()
						.optional()
						.describe(
							'Primary category of apple ,This is a mandatory field. Please pass an acceptable category name/ id by first getting the approved list using the Get category API.',
						),
					additionalCategories: z
						.array(z.string())
						.optional()
						.describe(
							'You can add upto 5 additional categories most suitable for your business. Please pass an acceptable category name/ id by first getting the approved list using the Get category API.',
						),
					appleLocationAttributes: z
						.record(z.string(), z.json())
						.optional()
						.describe(
							'Apple connect attributes are highly visible statements about your business that appear on your Apple Business listing. Few Apple Supported attributes are:',
						),
					appleActionLinks: z
						.array(
							z.strictObject({
								id: identifier.optional(),
								deepLinkUrl: z.string().optional(),
								appStoreUrl: z.string().optional(),
							}),
						)
						.optional()
						.describe(
							'Apple actionLinks are shown on the Apple maps place card which helps users to access or redirect to some website or app store. These are typical CTA’s that you would like to expose to your potential customers. Apple action links can only be selected from pre-defined set of action links which you can get using the GET Action links API.',
						),
					appleBusinessName: z
						.string()
						.optional()
						.describe(
							'Business name shown on your Apple Business listing. Must be between 3 and 250 characters.',
						),
					appleBusinessDescription: z
						.string()
						.optional()
						.describe(
							'Business description shown on your Apple Business listing. Must be between 20 and 500 characters.',
						),
				})
				.optional()
				.describe(
					'This data will be used to update your Google Business Profile/ listing.',
				),
			thirdPartyListing: z
				.strictObject({
					thirdPartyCategory: z
						.string()
						.optional()
						.describe(
							'Primary business category for third party listings. Note: This is a Mandatory field if vendor is applicable.',
						),
					thirdPartySubCategories: z
						.array(z.string())
						.optional()
						.describe(
							'Additional sub categories. You can set a maximum of 3 sub categories. Note: This is a Mandatory field if thirdPartyCategory is available.',
						),
				})
				.optional()
				.describe(
					'This data will be used to update your secondary listings sites.',
				),
			socialProfileURLs: z
				.strictObject({
					facebookUrl: z.string().optional().describe('Facebook URL.'),
					twitterUrl: z.string().optional().describe('Business Twitter URL.'),
					linkedInUrl: z.string().optional().describe('Business LinkedId URL.'),
					googleUrl: z.string().optional().describe('Business Google URL.'),
					youTubeUrl: z.string().optional().describe('Business Youtube URL.'),
					instagramUrl: z
						.string()
						.optional()
						.describe('Business Instagram URL.'),
					pintrestUrl: z
						.string()
						.optional()
						.describe('Business Pinterest URL.'),
					bbbUrl: z.string().optional().describe('Business BB URL.'),
					lendingtreeUrl: z
						.string()
						.optional()
						.describe('Business Lending Tree URL.'),
					linkedinUrl: z.string().optional(),
				})
				.optional()
				.describe('Profile URLs for business on top rated social sites'),
			healthcare: z
				.strictObject({
					doctorCategories: z
						.array(z.string())
						.optional()
						.describe(
							'This is the doctor specific category your business belongs to. Please refer to the sheet "Doctor Specific Categories" to get the possible values.',
						),
					isProvider: z
						.boolean()
						.optional()
						.describe(
							'If provider then select value true. If practice then select value false. This is a true/false toggle for determining if the location is a provider or not.',
						),
					practiceName: z
						.string()
						.optional()
						.describe('Name of the practice.Must be less than 191 characters.'),
					firstName: z
						.string()
						.optional()
						.describe('First name of the provider.'),
					middleName: z
						.string()
						.optional()
						.describe('Middle name of the provider.'),
					surName: z.string().optional().describe('Surname of the provider'),
					npi: z
						.number()
						.optional()
						.describe('National Provider Identifier - NPI. Must be 10 digits'),
					credentials: z
						.string()
						.optional()
						.describe(
							'Credentials of the provider/practice. Must be less than 25 characters.',
						),
					educationDetails: z
						.array(
							z.strictObject({
								courseName: z
									.string()
									.optional()
									.describe(
										'Course/qualification name. Must be exactly one of: Medical School, Internship, Residency, or Fellowship.',
									),
								university: z
									.string()
									.optional()
									.describe(
										'University of the provider/practice. Must not exceed 250 characters.',
									),
								year: z
									.number()
									.int()
									.optional()
									.describe(
										'Year the course was completed. Must be a valid number between 1964 and the current year.',
									),
							}),
						)
						.optional()
						.describe(
							'Education details of the provider/practice. Maximum of 5 entries allowed. Each entry must include courseName, university and year.',
						),
					hospitalAffiliationsDetails: z
						.array(
							z.strictObject({
								organizationName: z
									.string()
									.optional()
									.describe(
										'Name of the hospital/organization. Must not exceed 150 characters.',
									),
								state: z
									.string()
									.optional()
									.describe(
										'State of the hospital/organization. Must not exceed 50 characters.',
									),
								city: z
									.string()
									.optional()
									.describe(
										'City of the hospital/organization. Must not exceed 50 characters.',
									),
							}),
						)
						.optional()
						.describe(
							'Hospital affiliation details of the provider/practice. Maximum of 10 entries allowed. Each entry must include organizationName, state and city.',
						),
					insuranceDetails: z
						.array(
							z.strictObject({
								companyName: z
									.string()
									.optional()
									.describe(
										'Name of the insurance company. Must not exceed 100 characters.',
									),
								plan: z
									.string()
									.optional()
									.describe(
										'Insurance plan name. Must not exceed 150 characters.',
									),
							}),
						)
						.optional()
						.describe(
							'Insurance details accepted by the provider/practice. Maximum of 20 entries allowed. Each entry must include companyName and plan.',
						),
					conditions: z
						.string()
						.optional()
						.describe(
							'Conditions treated by the provider/practice. Must not exceed 1000 characters.',
						),
					procedures: z
						.string()
						.optional()
						.describe(
							'Procedures performed by the provider/practice. Must not exceed 1000 characters.',
						),
				})
				.optional()
				.describe(
					'This section is only applicable if you have purchased the health care listings plan and have been onboarded on the same.',
				),
		}),
	}),
	'listings.update': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			businessInfo: z
				.strictObject({
					name: z
						.string()
						.nullable()
						.describe('Name of the Business/Product (Max 250 character long).'),
					phone: z
						.string()
						.nullable()
						.describe(
							'Your official Business Phone number. Format is (xxx) xxx-xxxx.',
						),
					websiteUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business website url.'),
					emailId: z
						.string()
						.nullable()
						.optional()
						.describe('Business Email ID.'),
					isAddressHidden: z
						.union([z.string(), z.boolean()])
						.nullable()
						.optional()
						.describe(
							'If your business doesn’t have a place for your customers to visit, then you can hide your street address.',
						),
					isServiceAreaProvider: z
						.union([z.string(), z.boolean()])
						.nullable()
						.optional()
						.describe(
							'If you deliver or provide service at customer locations.',
						),
					mainBusinessDescription: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Business Description is optional. If this field is included with an empty value in the API request, the existing Business Description will be cleared for the location. If a value is provided, it must contain at least 200 characters. Avoid sending URLs, phone numbers, addresses, or promotional content in this field. Facebook supports up to 255 characters for your description.',
						),
					serviceAreas: z
						.array(
							z.strictObject({
								description: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Area, City, State, Zip, Country. e.g. "1735 Berryessa Rd, San Jose, CA 95133, USA", “Onalaska, WI, USA”.',
									),
								placeId: fromRead,
							}),
						)
						.nullable()
						.optional()
						.describe(
							"Locations where you deliver or provide service (applicable if isServiceAreaProvider is 'Yes').NOTE: Maximum service areas that can be provided are 10.",
						),
					location: z
						.strictObject({
							address1: z
								.string()
								.nullable()
								.optional()
								.describe('Address of the business/location.'),
							address2: z
								.string()
								.nullable()
								.optional()
								.describe('Address of the business/location.'),
							city: z
								.string()
								.nullable()
								.optional()
								.describe('City (Max 1000 character long).'),
							state: z
								.string()
								.nullable()
								.optional()
								.describe('State (2 character state code).'),
							countryCode: z
								.string()
								.nullable()
								.optional()
								.describe('Country Code (2 character country code).'),
							zip: z
								.union([z.string(), z.number()])
								.nullable()
								.describe('Zip Code.'),
							subLocality: z
								.string()
								.nullable()
								.optional()
								.describe(
									'(Char 4-80) Mandatory for: New Zealand (Enter the Suburb) Other Countries: This field is not required. Any data entered here for countries outside of New Zealand will be ignored by the system.',
								),
						})
						.nullable()
						.optional()
						.describe('Business address'),
				})
				.nullable()
				.optional()
				.describe('Business Information'),
			additionalInfo: z
				.strictObject({
					establishedYear: z
						.number()
						.nullable()
						.optional()
						.describe('Year established'),
					timezone: z
						.string()
						.nullable()
						.optional()
						.describe('Timezone of the business.'),
					languages: z
						.array(z.string())
						.nullable()
						.optional()
						.describe('Languages.'),
					moreHours: z
						.record(
							z.string(),
							z.array(
								z.strictObject({
									day: z.number().optional(),
									isOpen: z.number().optional(),
									workingHours: z
										.array(
											z.strictObject({
												startHour: z.json().optional(),
												endHour: z.json().optional(),
											}),
										)
										.optional(),
								}),
							),
						)
						.nullable()
						.optional()
						.describe(
							'Google more hours for specific services you offer such as delivery, takeout, drive-through, and pickup (see: Supported More Hours). Google more hours can only be added if google primary category is added. To get specific types of more hours, please refer to Get supported more hours type api. NOTE: In more hours, day 0 denotes Monday, day 1 denotes Tuesday, …, day 6 denotes Sunday.',
						),
					appleMoreHours: z
						.record(
							z.string(),
							z.array(
								z.strictObject({
									day: z.number().optional(),
									isOpen: z.number().optional(),
									workingHours: z
										.array(
											z.strictObject({
												startHour: z.json().optional(),
												endHour: z.json().optional(),
											}),
										)
										.optional(),
								}),
							),
						)
						.nullable()
						.optional()
						.describe(
							'Apple more hours for specific services you offer such as Dining, Bar and Delivery. Apple more hours can only be added if apple primary category is added. To get specific types of apple more hours, please refer to Get supported more hours type api. NOTE: In apple more hours, day 0 denotes Monday, day 1 denotes Tuesday, …, day 6 denotes Sunday.',
						),
					wholeWeekOperating: z
						.number()
						.nullable()
						.optional()
						.describe(
							'Whether your business is open 24/7, Possible Values - 0 or 1.',
						),
					hoursOfOperations: z
						.array(
							z.strictObject({
								day: z
									.number()
									.nullable()
									.optional()
									.describe('0(Monday), 1(Tuesday), 2(Wednesday) and so on.'),
								workingHours: z
									.array(
										z.strictObject({
											startHour: z
												.union([z.string(), z.number()])
												.nullable()
												.optional()
												.describe('Start hour 9:00 (9 AM), 18:00 (6 PM)'),
											endHour: z
												.union([z.string(), z.number()])
												.nullable()
												.optional()
												.describe('End hour 9:00 (9 AM), 18:00 (6 PM)'),
										}),
									)
									.nullable()
									.optional()
									.describe('Working hours of the business'),
								isOpen: z
									.number()
									.nullable()
									.optional()
									.describe('0 (Business closed today), 1 (open)'),
								comment: z
									.string()
									.nullable()
									.optional()
									.describe('Add the special instruction.'),
							}),
						)
						.nullable()
						.describe(
							'Regular hours: Regular working hours of the business for each day from Monday to Sunday.',
						),
					specialHours: z
						.array(
							z.strictObject({
								specialDate: usDate
									.nullable()
									.optional()
									.describe('It should be "MM/DD/YYYY".'),
								startHour: z
									.union([z.string(), z.number()])
									.nullable()
									.optional()
									.describe('Start hour 9:00 (9 AM), 18:00 (6 PM)'),
								endHour: z
									.union([z.string(), z.number()])
									.nullable()
									.optional()
									.describe('End hour 9:00 (9 AM), 18:00 (6 PM)'),
								isOpen: z
									.number()
									.nullable()
									.optional()
									.describe('0(Business closed today), 1 (open)'),
							}),
						)
						.nullable()
						.optional()
						.describe(
							'For special holiday days, where you may have limited hours of operation and don’t want to change your preset regular hours. These would only be applicable only for the dates they are set for.',
						),
					businessStatus: z
						.string()
						.nullable()
						.optional()
						.describe(
							"The business status on the listing page can be set to Open, Temporarily Closed, Permanently Closed, or Opening Soon. A Reopen Date is mandatory for 'Temporarily Closed' and 'Opening Soon' statuses, while optional for 'Open'.",
						),
					reopenDate: usDate
						.nullable()
						.optional()
						.describe(
							"Reopen Date is required for the 'Temporarily Closed' and 'Opening Soon' statuses, and optional for 'Open.' The date must be in the 'MM/dd/yyyy' format.",
						),
					services: z
						.string()
						.nullable()
						.describe(
							'Services offered by the business. Useful in SEO. (Comma separated list of services offered) Business services cannot be more than 1000 characters.',
						),
					keywords: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Important keywords related to the business. Useful in SEO. (Comma separated list of important keywords) Business keywords cannot be more than 1000 characters.',
						),
					products: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Products about the business. Useful in SEO and Business products cannot be more than 1000 characters.',
						),
					appointmentLink: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Let customers book appointments by redirecting them to your appointments page.',
						),
					reservationLink: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Let customers reserve tables by linking them to your reservations page.',
						),
					menuLink: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Show customers what you serve by linking them to your menu.',
						),
					orderAheadLink: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Let customers place delivery and pick-up orders by linking them to your ordering page.',
						),
					impressum: z
						.string()
						.nullable()
						.optional()
						.describe(
							'In certain countries (like Austria, Germany and Switzerland), businesses may be required by law to include a statement of ownership on their web presence.',
						),
					paymentTypes: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'List of payment types accepted by the business. + (Members) + China Union Pay + Bitcoin + Cash Accepted + MasterCard + PayPal + Check / Cheque + Contactless Payment + Debit Card + Diners Club + JCB + Financing + Visa + American Express + Cash Only + Rupay + Credit Card + Discover',
						),
					additionalPaymentTypes: z
						.string()
						.nullable()
						.optional()
						.describe('Additional Payment Type (Max 250 character long).'),
					localPhoneNumber: z
						.string()
						.nullable()
						.optional()
						.describe('Local phone number.'),
					tollFreePhoneNumber: z
						.string()
						.nullable()
						.optional()
						.describe('Tollfree number.'),
					androidAppURL: z
						.string()
						.nullable()
						.optional()
						.describe('Android app url.'),
					iosAppURL: z.string().nullable().optional().describe('IOS app url.'),
				})
				.nullable()
				.optional()
				.describe('Business Additional Information'),
			media: z
				.strictObject({
					logoUrl: z
						.string()
						.nullable()
						.optional()
						.describe(
							'This logo will pushed to your listings sites such as Google, Facebook, Bing, Birdeye and all the other secondary listings sites. Format: JPG, JPEG, PNG. Minimum 250 x 250px. Recommended: 720 X 720 px. 10 KB min.',
						),
					coverImageUrl: z
						.string()
						.nullable()
						.optional()
						.describe(
							'This cover photo will pushed to your listings sites such as Birdeye and all the other secondary listings sites. Cover image URL for business will be displayed on custom review site. Format: JPG, JPEG, PNG. Minimum 1110 x 374px. 10 KB min.',
						),
					gmbCover: z
						.string()
						.nullable()
						.optional()
						.describe('Google Cover Image Url.'),
					facebookCover: z
						.string()
						.nullable()
						.optional()
						.describe('Facebook Cover Image Url.'),
				})
				.nullable()
				.optional()
				.describe('Media details.'),
			optOut: z
				.strictObject({
					gmbLogoOptOut: z
						.boolean()
						.nullable()
						.optional()
						.describe('Update profile photo on your google my business page.'),
					fbLogoOptOut: z
						.boolean()
						.nullable()
						.optional()
						.describe('Update profile photo on your facebook profile.'),
					gmbCoverOptOut: z
						.boolean()
						.nullable()
						.optional()
						.describe('Update cover photo on your google my business page.'),
					fbCoverOptOut: z
						.boolean()
						.nullable()
						.optional()
						.describe('Update cover photo on your facebook profile.'),
					gmbProfileOptOut: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Sync categories and related fields. Changes to your categories, attributes, action links, and Google More Hours sync to your Google Business Profile. Set to false to sync these changes, or true to opt out and stop syncing them.',
						),
					businessProfileOptOut: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Sync name and address. Changes to your name and address sync to your Google Business Profile. Set to false to sync these changes, or true to opt out and stop syncing them.',
						),
				})
				.nullable()
				.optional()
				.describe('Opt out section'),
			covidInfo: z
				.strictObject({
					postDescription: z
						.string()
						.nullable()
						.optional()
						.describe(
							'This information is posted and updated on your Google business profile page and your FB business page.',
						),
					covid19SupportLink: z
						.string()
						.nullable()
						.optional()
						.describe('Should be a valid covid19 support url'),
					virtualCareLink: z
						.string()
						.nullable()
						.optional()
						.describe('Should be a valid url virtual care link'),
				})
				.nullable()
				.optional()
				.describe(
					'Provide this data for updating any COVID specific information you want to share with your customers.',
				),
			bingListing: z
				.strictObject({
					primaryCategoryBing: z
						.string()
						.nullable()
						.optional()
						.describe('Primary category of bing.'),
					bingCategories: z
						.array(z.string())
						.nullable()
						.optional()
						.describe('You can add a maximum of up to 3 categories.'),
					bingPhoneNumber: z
						.string()
						.nullable()
						.optional()
						.describe(
							'You can provide a phone number which will be pushed only to your Bing listing site and will override the primary phone number set.',
						),
					bingDescription: z
						.string()
						.nullable()
						.optional()
						.describe(
							'An ‘About the business description’. Bing description cannot be more than 4096 characters.',
						),
					bingWebsiteUrl: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Website url will update on bing listing. This website URL will override your existing website URL on your Bing listing.',
						),
				})
				.nullable()
				.optional()
				.describe('This data will be used to update your Bing listing.'),
			internalListing: z
				.strictObject({
					description: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Microsite Override Business Description is optional. If this field is included with an empty value in the API request, the existing Microsite Override Business Description will be cleared for the location. Avoid sending URLs, phone numbers, addresses, or promotional content in this field.',
						),
					category: z
						.string()
						.nullable()
						.describe('Primary category of business.'),
					subCategories: z
						.array(z.string())
						.nullable()
						.describe('You can add up to 3 subcategories.'),
					displayCategory: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Choose one of the category either from primary category or from sub categories.',
						),
				})
				.nullable()
				.optional()
				.describe('Provide data for microsite listing purpose.'),
			facebookListing: z
				.strictObject({
					facebookPhoneNumber: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Phone number for facebook profile. This phone number will override the main phone number on your Facebook business page',
						),
					categories: z
						.array(z.string())
						.nullable()
						.optional()
						.describe('You can add up to 3 categories.'),
					facebookDescription: z
						.string()
						.nullable()
						.optional()
						.describe(
							'About/Bio description for your business page. Facebook description cannot be more than 255 characters.',
						),
					facebookPrivacyAndLegalDescription: z
						.string()
						.nullable()
						.optional()
						.describe(
							'This will update the description under the Privacy and Legal information of your page and cannot be more than 32000 characters.',
						),
				})
				.nullable()
				.optional()
				.describe(
					'This data will be used to update your Facebook business page/ listing.',
				),
			gmbListing: z
				.strictObject({
					googleWebsiteUrl: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Website url will update on google listing. This website URL will override your existing website URL on your Google business profile.',
						),
					googlePhoneNumber: z
						.string()
						.nullable()
						.optional()
						.describe(
							'You can provide a phone number which will be pushed only to your google listing site and will override the primary phone number set.',
						),
					googleStoreId: identifier
						.nullable()
						.optional()
						.describe('Store id for google.'),
					primaryCategoryGmb: z
						.string()
						.nullable()
						.optional()
						.describe('Primary category of google.'),
					additionalCategories: z
						.array(z.string())
						.nullable()
						.optional()
						.describe('You can add up to 9 subcategories.'),
					googleDescription: z
						.string()
						.nullable()
						.optional()
						.describe(
							'An ‘about your business’ description. Google description cannot be more than 750 characters.',
						),
					attributes: z
						.record(z.string(), z.json())
						.nullable()
						.optional()
						.describe(
							'Google my business attributes are highly visible statements about your business that appear on your Google My Business listing. Supported attributes are',
						),
					hotelAttributes: z
						.record(z.string(), z.json())
						.nullable()
						.optional()
						.describe(
							"Hotel attributes are key characteristics and amenities of your property that help guests discover and understand what your hotel offers. These attributes enhance your hotel's visibility and searchability across booking platforms and travel sites. Supported attribute categories are Services, Policies, FoodAndDrink, Pools, Wellness, Activities, Transportation, Families, Connectivity, Business, Accessibility, Pets, Parking, Housekeeping, HealthAndSafety, Sustainability, Property.",
						),
					foodDelivery: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Enter the redirect URL where customers can place delivery orders.This field is applicable for hospitality business and is category dependent.Example http://www.ubereats.com',
						),
					foodTakeout: z
						.string()
						.nullable()
						.optional()
						.describe(
							"Enter the redirect URL where customers can place 'takeout' food orders. This field is applicable for hospitality business and is category dependent.Example : http://www.ubereats.com",
						),
					whatsappBusinessLink: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Enter your WhatsApp Business link to display a direct chat option on your live Google Business Profile. This allows customers to easily message you. Example https://wa.me/',
						),
					textMessageNumber: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Enter a valid phone number to enable a text message chat option on your live Google Business Profile, allowing customers to easily reach you via SMS.',
						),
				})
				.nullable()
				.optional()
				.describe(
					'This data will be used to update your Google Business Profile/ listing.',
				),
			appleListing: z
				.strictObject({
					phoneNumber: z
						.string()
						.nullable()
						.optional()
						.describe(
							'This will be shown as the primary phoneNumber on your Apple maps place card and will replace/ override your business info phone number.',
						),
					appleWebsiteUrl: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Website url will update on apple listing. This website URL will override your existing website URL on your Apple Business Connect.',
						),
					primaryCategory: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Primary category of apple ,This is a mandatory field. Please pass an acceptable category name/ id by first getting the approved list using the Get category API.',
						),
					additionalCategories: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'You can add upto 5 additional categories most suitable for your business. Please pass an acceptable category name/ id by first getting the approved list using the Get category API.',
						),
					appleLocationAttributes: z
						.record(z.string(), z.json())
						.nullable()
						.optional()
						.describe(
							'Apple connect attributes are highly visible statements about your business that appear on your Apple Business listing. Few Apple Supported attributes are:',
						),
					appleActionLinks: z
						.array(
							z.strictObject({
								id: identifier.nullable().optional(),
								deepLinkUrl: z.string().nullable().optional(),
								appStoreUrl: z.string().nullable().optional(),
							}),
						)
						.nullable()
						.optional()
						.describe(
							'Apple actionLinks are shown on the Apple maps place card which helps users to access or redirect to some website or app store. These are typical CTA’s that you would like to expose to your potential customers. Apple action links can only be selected from pre-defined set of action links which you can get using the GET Action links API.',
						),
					appleBusinessName: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Business name shown on your Apple Business listing. Must be between 3 and 250 characters.',
						),
					appleBusinessDescription: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Business description shown on your Apple Business listing. Must be between 20 and 500 characters.',
						),
					primaryCategoryName: fromRead,
					additionalCategoriesNames: fromRead,
				})
				.nullable()
				.optional()
				.describe(
					'This data will be used to update your Google Business Profile/ listing.',
				),
			thirdPartyListing: z
				.strictObject({
					thirdPartyCategory: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Primary business category for third party listings. Note: This is a Mandatory field if vendor is applicable.',
						),
					thirdPartySubCategories: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'Additional sub categories. You can set a maximum of 3 sub categories. Note: This is a Mandatory field if thirdPartyCategory is available.',
						),
				})
				.nullable()
				.optional()
				.describe(
					'This data will be used to update your secondary listings sites.',
				),
			socialProfileURLs: z
				.strictObject({
					facebookUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Facebook URL.'),
					twitterUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business Twitter URL.'),
					linkedInUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business LinkedId URL.'),
					googleUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business Google URL.'),
					youTubeUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business Youtube URL.'),
					instagramUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business Instagram URL.'),
					pintrestUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business Pinterest URL.'),
					bbbUrl: z.string().nullable().optional().describe('Business BB URL.'),
					lendingtreeUrl: z
						.string()
						.nullable()
						.optional()
						.describe('Business Lending Tree URL.'),
					linkedinUrl: z.string().nullable().optional(),
				})
				.nullable()
				.optional()
				.describe('Profile URLs for business on top rated social sites'),
			healthcare: z
				.strictObject({
					doctorCategories: z
						.array(z.string())
						.nullable()
						.optional()
						.describe(
							'This is the doctor specific category your business belongs to. Please refer to the sheet "Doctor Specific Categories" to get the possible values.',
						),
					isProvider: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'If provider then select value true. If practice then select value false. This is a true/false toggle for determining if the location is a provider or not.',
						),
					practiceName: z
						.string()
						.nullable()
						.optional()
						.describe('Name of the practice.Must be less than 191 characters.'),
					firstName: z
						.string()
						.nullable()
						.optional()
						.describe('First name of the provider.'),
					middleName: z
						.string()
						.nullable()
						.optional()
						.describe('Middle name of the provider.'),
					surName: z
						.string()
						.nullable()
						.optional()
						.describe('Surname of the provider'),
					npi: z
						.number()
						.nullable()
						.optional()
						.describe('National Provider Identifier - NPI. Must be 10 digits'),
					credentials: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Credentials of the provider/practice. Must be less than 25 characters.',
						),
					educationDetails: z
						.array(
							z.strictObject({
								courseName: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Course/qualification name. Must be exactly one of: Medical School, Internship, Residency, or Fellowship.',
									),
								university: z
									.string()
									.nullable()
									.optional()
									.describe(
										'University of the provider/practice. Must not exceed 250 characters.',
									),
								year: z
									.number()
									.int()
									.nullable()
									.optional()
									.describe(
										'Year the course was completed. Must be a valid number between 1964 and the current year.',
									),
							}),
						)
						.nullable()
						.optional()
						.describe(
							'Education details of the provider/practice. Maximum of 5 entries allowed. Each entry must include courseName, university and year.',
						),
					hospitalAffiliationsDetails: z
						.array(
							z.strictObject({
								organizationName: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Name of the hospital/organization. Must not exceed 150 characters.',
									),
								state: z
									.string()
									.nullable()
									.optional()
									.describe(
										'State of the hospital/organization. Must not exceed 50 characters.',
									),
								city: z
									.string()
									.nullable()
									.optional()
									.describe(
										'City of the hospital/organization. Must not exceed 50 characters.',
									),
							}),
						)
						.nullable()
						.optional()
						.describe(
							'Hospital affiliation details of the provider/practice. Maximum of 10 entries allowed. Each entry must include organizationName, state and city.',
						),
					insuranceDetails: z
						.array(
							z.strictObject({
								companyName: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Name of the insurance company. Must not exceed 100 characters.',
									),
								plan: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Insurance plan name. Must not exceed 150 characters.',
									),
							}),
						)
						.nullable()
						.optional()
						.describe(
							'Insurance details accepted by the provider/practice. Maximum of 20 entries allowed. Each entry must include companyName and plan.',
						),
					conditions: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Conditions treated by the provider/practice. Must not exceed 1000 characters.',
						),
					procedures: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Procedures performed by the provider/practice. Must not exceed 1000 characters.',
						),
				})
				.nullable()
				.optional()
				.describe(
					'This section is only applicable if you have purchased the health care listings plan and have been onboarded on the same.',
				),
		}),
	}),
	'listings.publish': z.strictObject({
		businessId: identifier.describe('Id of the business.'),
		body: z.strictObject({}).optional(),
	}),
	'listings.deactivate': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
	}),
	'listings.getInsights': z.strictObject({
		businessId: identifier.describe('Id of the account.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Location numbers of enterprise locations. If empty all valid enterprise locations will be selected.',
				),
			startDate: isoDay.optional().describe('Start Date, Format: yyyy-MM-dd.'),
			endDate: isoDay
				.optional()
				.describe(
					'End Date, Format: yyyy-MM-dd. If startDate and endDate are not provided, then the last 3 months date range will be chosen.',
				),
			viewMode: z
				.array(z.string())
				.describe(
					'for mobile or desktop or both (if none is provided then data for both will be displayed) Example “Desktop”, ”Mobile”',
				),
		}),
	}),
	'listings.getChart': z.strictObject({
		reportType: segment.describe(
			'Report type, Possible values [google_view_search_map, gmb_customer_actions_map, fb_users_reached,fb_users_engaged, bing_impression_count,bing_customer_actions]',
		),
		businessId: identifier.describe('Id of the account.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Location numbers of enterprise locations. If empty all valid enterprise locations will be selected.',
				),
			startDate: isoDay.optional().describe('Start Date, Format: yyyy-MM-dd.'),
			endDate: isoDay
				.optional()
				.describe(
					'End Date, Format: yyyy-MM-dd. If startDate and endDate are not provided, then the last 3 months date range will be chosen with groupByType as the day.',
				),
			viewMode: z
				.array(z.string())
				.optional()
				.describe(
					'is data required for mobile or desktop or both (if none is provided then data for both will be displayed)',
				),
			groupByType: z
				.string()
				.optional()
				.describe(
					'Group the data accordingly. The default value will be the week.',
				),
		}),
	}),
	'listings.getGoogleKeywords': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		body: z.strictObject({
			selectedMonth: z
				.array(z.string())
				.describe('Filter months for which keyword data is required'),
			selectedkeywords: z
				.array(z.string())
				.optional()
				.describe(
					'Gives you keyword count for the selected keywords. keywordsSearch: To search by keywords that may also exist in search phrases, including the keyword itself.',
				),
			keywordsSearch: z
				.string()
				.optional()
				.describe(
					'To search by keywords that may also exist in search phrases, including the keyword itself.',
				),
			limit: z
				.number()
				.optional()
				.describe('Specify number of records to return.'),
			startIndex: z
				.number()
				.optional()
				.describe('Index to start search from. Default value 0.'),
			sortby: z
				.string()
				.optional()
				.describe('Possible values “frequency” or “keyword”.'),
			order: z.string().optional().describe('Possible values “asc” or “desc”.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'list of the unique business ids associated with a business.',
				),
		}),
	}),
	'listings.listCategories': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		sourceName: z
			.string()
			.describe(
				'Source name for which category data needs to be fetched. Possible values are BING, HEALTHCARE, GMB, VENDOR, FACEBOOK, APPLE.',
			),
		countryCode: z
			.string()
			.describe(
				'Code of the country, Possible values are US,CA,AU,PR,NZ,MX,IN,UK,FR,IT.',
			),
	}),
	'listings.listGoogleAttributes': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		categoryId: identifier.describe('Category id.'),
		countryCode: z
			.string()
			.describe(
				'Code of the country, Possible values are US,CA,AU,PR,NZ,MX,IN,UK,FR,IT.',
			),
	}),
	'listings.listAppleAttributes': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
	}),
	'listings.listAppleActionLinks': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
	}),
	'listings.listMoreHoursTypes': z.strictObject({
		businessNumber: segment.describe('Long business number.'),
		channel: z
			.string()
			.describe(
				'Source name for which more hours type needs to be fetched. Possible values are gmb, apple. Default value will be gmb if not passed',
			),
	}),
	'listings.listHotelAttributes': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
	}),
	'listings.getMenus': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Location numbers of enterprise locations. If empty all valid enterprise locations will be selected.',
				),
		}),
	}),
	'products.list': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		pageSize: z
			.number()
			.optional()
			.describe('Number of records per page. Default 50.'),
		pageNumber: z
			.number()
			.optional()
			.describe('0-based page index. Default 0.'),
		body: z.strictObject({
			search: z.string().optional().describe('Regex/contains on title.'),
			status: z.array(z.string()).optional().describe('Filter by status.'),
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Location numbers of enterprise locations. If empty all valid enterprise locations will be selected.',
				),
		}),
	}),
	'products.get': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		productIdentifier: segment.describe('Product identifier.'),
	}),
	'products.createDraft': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.min(1)
				.describe(
					'Locations to show it on. Birdeye takes a missing list as all of them, so name each one.',
				),
			title: z.string().min(1),
			description: z.string().optional(),
			imageLink: z
				.string()
				.min(1)
				.describe('Public address of the main image.'),
			additionalImageLinks: z.array(z.string()).optional(),
			brandName: z.string().optional(),
			googleProductCategoryId: identifier.describe(
				'Google product category ID.',
			),
			price: money,
			salePrice: money.optional(),
			productSku: z.string().optional(),
			productTypes: z.array(z.string()).optional(),
			productUrl: z.string().optional(),
		}),
	}),
	'products.create': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.min(1)
				.describe(
					'Locations to show it on. Birdeye takes a missing list as all of them, so name each one.',
				),
			title: z.string().min(1),
			description: z.string().optional(),
			imageLink: z
				.string()
				.min(1)
				.describe('Public address of the main image.'),
			additionalImageLinks: z.array(z.string()).optional(),
			brandName: z.string().optional(),
			googleProductCategoryId: identifier.describe(
				'Google product category ID.',
			),
			price: money,
			salePrice: money.optional(),
			productSku: z.string().optional(),
			productTypes: z.array(z.string()).optional(),
			productUrl: z.string().optional(),
		}),
	}),
	'products.update': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		productId: segment.describe('Unique identifier of the product to update.'),
		body: z.strictObject({
			productId: fromRead,
			productSku: fromRead,
			locationCount: fromRead,
			videoUrl: fromRead,
			updatedOn: fromRead,
			updatedBy: fromRead,
			code: fromRead,
			message: fromRead,
			businessNumbers: z
				.array(identifier)
				.min(1)
				.describe(
					'Locations to show it on. Birdeye takes a missing list as all of them, so name each one.',
				),
			title: z.string().min(1),
			description: z.string().optional(),
			imageLink: z
				.string()
				.min(1)
				.describe('Public address of the main image.'),
			additionalImageLinks: z.array(z.string()).optional(),
			brandName: z.string().optional(),
			googleProductCategoryId: identifier.describe(
				'Google product category ID.',
			),
			price: money,
			salePrice: money.optional(),
			productTypes: z.array(z.string()).optional(),
			productUrl: z.string().optional(),
			status: z.enum(['PUBLISH', 'DRAFT']),
		}),
	}),
	'products.addToListing': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({ productIds: z.array(z.string().min(1)).min(1) }),
	}),
	'products.removeFromListing': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({ productIds: z.array(z.string().min(1)).min(1) }),
	}),
	'products.remove': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({ productIds: z.array(z.string().min(1)).min(1) }),
	}),
	'products.connectMerchant': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		merchantId: identifier.describe('Google Merchant Center account ID.'),
		body: z.strictObject({}).optional(),
	}),
	'aiSearch.getSetup': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
	}),
	'aiSearch.listRuns': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
	}),
	'aiSearch.listBrands': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
	}),
	'aiSearch.listCitations': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Comma-separated list of business numbers to retrieve the report for.',
				),
			aiModel: z
				.string()
				.optional()
				.describe(
					'Possible values are [ CHATGPT , GEMINI , PERPLEXITY , GOOGLE_AI_MODE , GOOGLE_AI_OVERVIEW , META ]',
				),
			theme: z
				.string()
				.optional()
				.describe(
					'Specifies the theme or category used to filter the report data.',
				),
			pageNo: z
				.union([z.string(), z.number()])
				.optional()
				.describe(
					'Specifies the page number for paginated results. Defaults to 1.',
				),
			pageSize: z
				.union([z.string(), z.number()])
				.optional()
				.describe(
					'Defines the number of records to be returned per page. Defaults to 25.',
				),
			startDate: usDate
				.optional()
				.describe('Start date for the report range (format: mm/dd/yyyy ).'),
			endDate: usDate
				.optional()
				.describe('End date for the report range (format: mm/dd/yyyy ).'),
			viewReportType: z
				.string()
				.optional()
				.describe(
					'Defines the level at which the report is generated. Allowed values: LOCATION_LEVEL , ACCOUNT_LEVEL',
				),
		}),
	}),
	'aiSearch.listBusinesses': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Comma-separated list of business numbers to retrieve the report for.',
				),
			aiModel: z
				.string()
				.optional()
				.describe(
					'Possible values are [ CHATGPT , GEMINI , PERPLEXITY , GOOGLE_AI_MODE , GOOGLE_AI_OVERVIEW , META ]',
				),
			theme: z
				.string()
				.optional()
				.describe(
					'Specifies the theme or category used to filter the report data.',
				),
			pageNo: z
				.union([z.string(), z.number()])
				.optional()
				.describe(
					'Specifies the page number for paginated results. Defaults to 1.',
				),
			pageSize: z
				.union([z.string(), z.number()])
				.optional()
				.describe(
					'Defines the number of records to be returned per page. Defaults to 25.',
				),
			startDate: usDate
				.optional()
				.describe('Start date for the report range (format: mm/dd/yyyy ).'),
			endDate: usDate
				.optional()
				.describe('End date for the report range (format: mm/dd/yyyy ).'),
			viewReportType: z
				.string()
				.optional()
				.describe(
					'Defines the level at which the report is generated. Allowed values: LOCATION_LEVEL , ACCOUNT_LEVEL',
				),
		}),
	}),
	'aiSearch.getAccuracy': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Records to return, up to 100.'),
		startIndex: z.number().int().min(0).describe('Records to skip.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Comma-separated list of business numbers to retrieve the report for.',
				),
			aiModels: z
				.array(z.string())
				.optional()
				.describe(
					'Comma-separated list of AI models to include in the report. Possible values are [ CHATGPT , GEMINI , PERPLEXITY , GOOGLE_AI_MODE , GOOGLE_AI_OVERVIEW , META ]',
				),
			startDate: isoDay
				.optional()
				.describe('Start date for the report range (format: yyyy-MM-dd ).'),
			endDate: isoDay
				.optional()
				.describe('End date for the report range (format: yyyy-MM-dd ).'),
		}),
	}),
	'aiSearch.getSentiment': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('Records to return, up to 100.'),
		startIndex: z.number().int().min(0).describe('Records to skip.'),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Comma-separated list of business numbers to retrieve the report for.',
				),
			aiModels: z
				.array(z.string())
				.optional()
				.describe(
					'Comma-separated list of AI models to include in the report. Possible values are [ CHATGPT , GEMINI , PERPLEXITY , GOOGLE_AI_MODE , GOOGLE_AI_OVERVIEW , META ]',
				),
			startDate: isoDay
				.optional()
				.describe('Start date for the report range (format: yyyy-MM-dd ).'),
			endDate: isoDay
				.optional()
				.describe('End date for the report range (format: yyyy-MM-dd ).'),
			viewReportType: z
				.string()
				.optional()
				.describe(
					'Defines the level at which the report is generated. Allowed values: LOCATION_LEVEL , ACCOUNT_LEVEL',
				),
		}),
	}),
	'aiSearch.getVisibility': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Business numbers to get data for. Use this or brands, not both.',
				),
			startDate: usDate.describe(
				'Start of the date range in mm/dd/yyyy format.',
			),
			endDate: usDate.describe('End of the date range in mm/dd/yyyy format.'),
			brands: z
				.array(z.string())
				.optional()
				.describe(
					'Brand names to get data for. Use this or businessNumbers, not both.',
				),
		}),
	}),
	'aiSearch.getVisibilityOverTime': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Business numbers to get data for. Use this or brands, not both.',
				),
			startDate: usDate.describe(
				'Start of the date range in mm/dd/yyyy format.',
			),
			endDate: usDate.describe('End of the date range in mm/dd/yyyy format.'),
			brands: z
				.array(z.string())
				.optional()
				.describe(
					'Brand names to get data for. Use this or businessNumbers, not both.',
				),
			themes: z
				.array(z.string())
				.optional()
				.describe(
					'Theme names to filter by. Pass an empty array to include all themes.',
				),
		}),
	}),
	'aiSearch.getVisibilityByCompetitor': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Business numbers to get data for. Use this or brands, not both.',
				),
			startDate: usDate.describe(
				'Start of the date range in mm/dd/yyyy format.',
			),
			endDate: usDate.describe('End of the date range in mm/dd/yyyy format.'),
			brands: z
				.array(z.string())
				.optional()
				.describe(
					'Brand names to get data for. Use this or businessNumbers, not both.',
				),
			aiSites: z
				.array(z.string())
				.optional()
				.describe(
					'AI platforms to filter by. Pass an empty array to include all platforms.',
				),
			themes: z
				.array(z.string())
				.optional()
				.describe(
					'Theme names to filter by. Pass an empty array to include all themes.',
				),
		}),
	}),
	'aiSearch.getShareOfVoice': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Business numbers to get data for. Use this or brands, not both.',
				),
			startDate: usDate.describe(
				'Start of the date range in mm/dd/yyyy format.',
			),
			endDate: usDate.describe('End of the date range in mm/dd/yyyy format.'),
			brands: z
				.array(z.string())
				.optional()
				.describe(
					'Brand names to get data for. Use this or businessNumbers, not both.',
				),
			aiSites: z
				.array(z.string())
				.optional()
				.describe(
					'AI platforms to filter by. Pass an empty array to include all platforms.',
				),
		}),
	}),
	'aiSearch.getCitationShare': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Business numbers to get data for. Use this or brands, not both.',
				),
			startDate: usDate.describe(
				'Start of the date range in mm/dd/yyyy format.',
			),
			endDate: usDate.describe('End of the date range in mm/dd/yyyy format.'),
			brands: z
				.array(z.string())
				.optional()
				.describe(
					'Brand names to get data for. Use this or businessNumbers, not both.',
				),
		}),
	}),
	'aiSearch.getCitationShareOverTime': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Business numbers to get data for. Use this or brands, not both.',
				),
			startDate: usDate.describe(
				'Start of the date range in mm/dd/yyyy format.',
			),
			endDate: usDate.describe('End of the date range in mm/dd/yyyy format.'),
			brands: z
				.array(z.string())
				.optional()
				.describe(
					'Brand names to get data for. Use this or businessNumbers, not both.',
				),
			themes: z
				.array(z.string())
				.optional()
				.describe(
					'Theme names to filter by. Pass an empty array to include all themes.',
				),
		}),
	}),
	'aiSearch.getCitationShareByCompetitor': z.strictObject({
		businessNumber: identifier
			.optional()
			.describe(
				'Long business number. Leave it out to use the one saved with the connection.',
			),
		body: z.strictObject({
			businessNumbers: z
				.array(identifier)
				.optional()
				.describe(
					'Business numbers to get data for. Use this or brands, not both.',
				),
			startDate: usDate.describe(
				'Start of the date range in mm/dd/yyyy format.',
			),
			endDate: usDate.describe('End of the date range in mm/dd/yyyy format.'),
			brands: z
				.array(z.string())
				.optional()
				.describe(
					'Brand names to get data for. Use this or businessNumbers, not both.',
				),
			aiSites: z
				.array(z.string())
				.optional()
				.describe(
					'AI platforms to filter by. Pass an empty array to include all platforms.',
				),
			themes: z
				.array(z.string())
				.optional()
				.describe(
					'Theme names to filter by. Pass an empty array to include all themes.',
				),
		}),
	}),
	'integrations.addLocation': z.strictObject({
		body: z.strictObject({
			businessNumber: identifier.describe('Business number.'),
			integrationGroupId: identifier.describe('Integration Group Id.'),
			active: z.boolean().describe('Active state.'),
			integrationProperties: z
				.array(
					z.strictObject({
						propertyKey: z.string().optional(),
						propertyValue: z.string().optional(),
					}),
				)
				.optional()
				.describe('Add properties in key value pair.'),
		}),
	}),
};
export const birdeyeEndpointOutputSchemas = {
	'business.create': z.looseObject({ businessId: replyId.nullish() }),
	'business.search': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		accounts: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					status: z.string().nullish(),
					createdAt: z.string().nullish(),
					createdBy: z.string().nullish(),
					businessNumber: replyId.nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'business.get': z.looseObject({
		businessId: replyId.nullish(),
		name: z.string().nullish(),
		alias: z.string().nullish(),
		emailId: z.string().nullish(),
		phone: z.string().nullish(),
		fax: z.string().nullish(),
		websiteUrl: z.string().nullish(),
		description: z.string().nullish(),
		services: z.string().nullish(),
		keywords: z.string().nullish(),
		logoUrl: z.string().nullish(),
		coverImageUrl: z.string().nullish(),
		gmbCover: z.string().nullish(),
		facebookCover: z.string().nullish(),
		timezone: z.string().nullish(),
		languages: z.array(z.string().nullable()).nullish(),
		isServiceAreaProvider: z.string().nullish(),
		serviceAreas: z
			.array(
				z.looseObject({
					description: z.string().nullish(),
					placeId: replyId.nullish(),
				}),
			)
			.nullish(),
		payment: z.string().nullish(),
		hoursOfOperations: z
			.array(
				z.looseObject({
					day: z.union([z.number(), z.string()]).nullish(),
					workingHours: z
						.array(
							z.looseObject({
								startHour: z.string().nullish(),
								endHour: z.string().nullish(),
							}),
						)
						.nullish(),
					isOpen: z.union([z.number(), z.string()]).nullish(),
					comment: z.string().nullish(),
				}),
			)
			.nullish(),
		working24x7: z.union([z.number(), z.string()]).nullish(),
		location: z
			.looseObject({
				address1: z.string().nullish(),
				address2: z.string().nullish(),
				subLocality: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				countryCode: z.string().nullish(),
				zip: z.string().nullish(),
				countryName: z.string().nullish(),
			})
			.nullish(),
		reviewCount: z.union([z.number(), z.string()]).nullish(),
		avgRating: z.union([z.number(), z.string()]).nullish(),
		status: z.string().nullish(),
		type: z.string().nullish(),
		category: z.string().nullish(),
		socialProfileURLs: z
			.looseObject({
				facebookUrl: z.string().nullish(),
				twitterUrl: z.string().nullish(),
				linkedInUrl: z.string().nullish(),
				googleUrl: z.string().nullish(),
				youTubeUrl: z.string().nullish(),
				linkedinUrl: z.json().nullish(),
			})
			.nullish(),
		isSEOEnabled: z.union([z.boolean(), z.string()]).nullish(),
		websiteURL: z.string().nullish(),
		logoURL: z.string().nullish(),
		coverImageURL: z.string().nullish(),
		baseUrl: z.string().nullish(),
	}),
	'business.update': z.looseObject({
		name: z.string().nullish(),
		alias: z.string().nullish(),
		emailId: z.string().nullish(),
		phone: z.string().nullish(),
		fax: z.string().nullish(),
		websiteUrl: z.string().nullish(),
		description: z.string().nullish(),
		keywords: z.string().nullish(),
		services: z.string().nullish(),
		logoUrl: z.string().nullish(),
		coverImageUrl: z.string().nullish(),
		gmbCover: z.string().nullish(),
		facebookCover: z.string().nullish(),
		timezone: z.string().nullish(),
		languages: z.array(z.string().nullable()).nullish(),
		isServiceAreaProvider: z.string().nullish(),
		serviceAreas: z
			.array(
				z.looseObject({
					description: z.string().nullish(),
					placeId: replyId.nullish(),
				}),
			)
			.nullish(),
		payment: z.string().nullish(),
		hoursOfOperations: z
			.array(
				z.looseObject({
					day: z.string().nullish(),
					isOpen: z.union([z.number(), z.string()]).nullish(),
					workingHours: z
						.array(
							z.looseObject({
								startHour: z.string().nullish(),
								endHour: z.string().nullish(),
							}),
						)
						.nullish(),
					comment: z.string().nullish(),
				}),
			)
			.nullish(),
		working24x7: z.union([z.number(), z.string()]).nullish(),
		location: z
			.looseObject({
				address1: z.string().nullish(),
				address2: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				zip: z.string().nullish(),
				countryCode: z.string().nullish(),
				countryName: z.string().nullish(),
			})
			.nullish(),
		categoryList: z.array(z.string().nullable()).nullish(),
		socialProfileURLs: z
			.looseObject({
				googleUrl: z.string().nullish(),
				facebookUrl: z.json().nullish(),
				twitterUrl: z.json().nullish(),
				linkedinUrl: z.json().nullish(),
				youTubeUrl: z.json().nullish(),
			})
			.nullish(),
	}),
	'business.remove': z.null(),
	'business.setStatus': z.null(),
	'business.listChildren': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			alias: z.string().nullish(),
			phone: z.string().nullish(),
			address: z
				.looseObject({
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					subLocality: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					countryCode: z.string().nullish(),
					zip: z.string().nullish(),
					countryName: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			createdOn: z.string().nullish(),
			createdBy: z.string().nullish(),
			childCount: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'business.setProfileTabs': z.null(),
	'business.getHierarchy': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		alias: z.json().nullish(),
		address: z.json().nullish(),
		phone: z.json().nullish(),
		status: z.string().nullish(),
		createdOn: z.string().nullish(),
		type: z.string().nullish(),
		websiteUrl: z.json().nullish(),
		child: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					alias: z.json().nullish(),
					address: z.json().nullish(),
					phone: z.json().nullish(),
					status: z.string().nullish(),
					createdOn: z.string().nullish(),
					type: z.string().nullish(),
					websiteUrl: z.json().nullish(),
					child: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								name: z.string().nullish(),
								alias: z.json().nullish(),
								address: z.json().nullish(),
								phone: z.json().nullish(),
								status: z.string().nullish(),
								createdOn: z.string().nullish(),
								type: z.string().nullish(),
								websiteUrl: z.json().nullish(),
								child: z
									.array(
										z.looseObject({
											id: replyId.nullish(),
											name: z.string().nullish(),
											alias: z.string().nullish(),
											address: z
												.looseObject({
													address1: z.json().nullish(),
													address2: z.json().nullish(),
													subLocality: z.json().nullish(),
													city: z.json().nullish(),
													state: z.json().nullish(),
													zip: z.json().nullish(),
													countryCode: z.json().nullish(),
													countryName: z.json().nullish(),
												})
												.nullish(),
											phone: z.string().nullish(),
											status: z.string().nullish(),
											createdOn: z.string().nullish(),
											type: z.string().nullish(),
											websiteUrl: z.string().nullish(),
											child: z.array(z.json()).nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		parents: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					alias: z.json().nullish(),
					address: z.json().nullish(),
					phone: z.json().nullish(),
					status: z.string().nullish(),
					createdOn: z.string().nullish(),
					type: z.string().nullish(),
					websiteUrl: z.json().nullish(),
					tags: z.json().nullish(),
					child: z.array(z.record(z.string(), z.json())).nullish(),
					parents: z.array(z.record(z.string(), z.json())).nullish(),
				}),
			)
			.nullish(),
	}),
	'business.getTree': z.looseObject({
		businessId: replyId.nullish(),
		businessNumber: replyId,
		name: z.string().nullish(),
		type: z.string().nullish(),
		hierarchy: z
			.array(
				z.looseObject({
					levelId: replyId.nullish(),
					levelName: z.string().nullish(),
					depth: z.union([z.number(), z.string()]).nullish(),
					levelValueId: replyId.nullish(),
					levelValueName: z.string().nullish(),
					children: z.array(z.record(z.string(), z.json())).nullish(),
					businessIds: z.array(replyId.nullable()).nullish(),
					businessNumbers: z.array(replyId.nullable()).nullish(),
				}),
			)
			.nullish(),
	}),
	'business.setHierarchyLevel': z.null(),
	'business.listTimezones': z.looseObject({
		timezones: z
			.array(
				z.looseObject({
					value: z.union([z.number(), z.string()]).nullish(),
					label: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'reports.getProfileViews': z.looseObject({
		total: z.union([z.number(), z.string()]).nullish(),
		locations: z
			.array(
				z.looseObject({
					locationName: z.string().nullish(),
					count: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'profileCards.list': z.looseObject({
		customCardDetails: z
			.array(
				z.looseObject({
					cardId: replyId.nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					imageURL: z.string().nullish(),
					imagePosition: z.string().nullish(),
					isVisible: z.union([z.number(), z.string()]).nullish(),
					clickURL: z.string().nullish(),
					linkText: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'profileCards.create': z.looseObject({
		cardId: replyId.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		imageURL: z.string().nullish(),
		imagePosition: z.string().nullish(),
		isVisible: z.union([z.number(), z.string()]).nullish(),
		isPinOnTop: z.union([z.number(), z.string()]).nullish(),
		clickURL: z.string().nullish(),
	}),
	'profileCards.update': z.null(),
	'profileCards.remove': z.null(),
	'customFields.list': z.looseObject({
		id: identifier,
		fieldValue: z.string().nullish(),
		fieldName: z.string().nullish(),
		type: z.string().nullish(),
		defaultValue: z.string().nullish(),
		fieldDescription: z.string().nullish(),
		filterable: z.boolean().nullish(),
		dropDownOptions: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'customFields.get': z.looseObject({
		id: identifier,
		fieldValue: z.string().nullish(),
		fieldName: z.string().nullish(),
		type: z.string().nullish(),
		defaultValue: z.string().nullish(),
		fieldDescription: z.string().nullish(),
		filterable: z.boolean().nullish(),
	}),
	'customFields.create': z.looseObject({
		id: identifier,
		fieldName: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		updated: z.union([z.number(), z.string()]).nullish(),
	}),
	'customFields.update': z.null(),
	'customFields.setValue': z.looseObject({
		id: identifier,
		fieldName: z.string().nullish(),
		type: z.string().nullish(),
		fieldValue: z.string().nullish(),
		defaultValue: z.string().nullish(),
		isHidden: z.boolean().nullish(),
		allBusinesses: z.boolean().nullish(),
		filterable: z.boolean().nullish(),
	}),
	'customFields.remove': z.null(),
	'employees.list': z.array(
		z.looseObject({
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			emailId: z.string().nullish(),
			phone: z.string().nullish(),
			imageUrl: z.string().nullish(),
		}),
	),
	'users.get': z.looseObject({
		emailId: z.string().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		phone: z.string().nullish(),
		userRole: z.string().nullish(),
		businessList: z
			.array(
				z.looseObject({
					businessId: replyId.nullish(),
					businessName: z.string().nullish(),
					businessAlias: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'users.create': z.looseObject({ id: replyId.nullish() }).nullable(),
	'users.update': z.null(),
	'users.remove': z.null(),
	'users.sendPasswordReset': z.null(),
	'reviews.list': z.array(
		z.looseObject({
			reviewId: replyId.nullish(),
			rating: z.union([z.number(), z.string()]).nullish(),
			comments: z.string().nullish(),
			reviewer: z
				.looseObject({
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					nickName: z.string().nullish(),
					thumbnailUrl: z.string().nullish(),
					facebookId: replyId.nullish(),
					emailId: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			sourceType: z.string().nullish(),
			reviewURL: z.string().nullish(),
			reviewDate: z.string().nullish(),
			response: z.string().nullish(),
			responseDate: z.string().nullish(),
			inlineReplyEnabled: z.boolean().nullish(),
			enableReply: z.boolean().nullish(),
			customerId: replyId.nullish(),
			extraParams: z.record(z.string(), z.json()).nullish(),
			assitedByUser: z
				.array(
					z.looseObject({
						firstName: z.string().nullish(),
						lastName: z.string().nullish(),
						emailId: z.string().nullish(),
						phoneNum: z.string().nullish(),
					}),
				)
				.nullish(),
			extReferenceId: replyId.nullish(),
			reviewOperationalStatus: z.string().nullish(),
			title: z.json().nullish(),
			recommended: z.union([z.number(), z.string()]).nullish(),
			reviewUrl: z.string().nullish(),
			featured: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'reviews.listResponses': z.array(
		z.looseObject({
			reviewId: replyId.nullish(),
			response: z.string().nullish(),
			responseDate: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'reviews.listArchived': z.array(
		z.looseObject({
			reviewId: replyId.nullish(),
			rating: z.union([z.number(), z.string()]).nullish(),
			comments: z.string().nullish(),
			recommended: z.union([z.number(), z.string()]).nullish(),
			status: z.string().nullish(),
			reviewer: z
				.looseObject({
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					nickName: z.string().nullish(),
					thumbnailUrl: z.string().nullish(),
				})
				.nullish(),
			sourceType: z.string().nullish(),
			reviewDate: z.string().nullish(),
			rDate: z.union([z.number(), z.string()]).nullish(),
			archiveDate: z.string().nullish(),
			deleteDate: z.string().nullish(),
			response: z.string().nullish(),
			responseDate: z.string().nullish(),
			businessId: replyId.nullish(),
			businessName: z.string().nullish(),
			businessType: z.string().nullish(),
			customerId: replyId.nullish(),
			medias: z
				.array(
					z.looseObject({
						url: z.string().nullish(),
						thumbnailUrl: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'reviews.getSummary': z.looseObject({
		sources: z
			.array(
				z.looseObject({
					sourceName: z.string().nullish(),
					sourceAlias: z.string().nullish(),
					avgRating: z.union([z.number(), z.string()]).nullish(),
					reviewCount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		ratings: z
			.array(
				z.looseObject({
					rating: z.union([z.number(), z.string()]).nullish(),
					reviewCount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'reviews.reply': z.looseObject({
		response: z.string().nullish(),
		responseBy: z.string().nullish(),
		responseDate: z.union([z.number(), z.string()]).nullish(),
	}),
	'reviewTags.list': z.array(z.string().nullable()),
	'reviewTags.create': z.looseObject({ id: replyId.nullish() }).nullable(),
	'reviewTags.remove': z.null(),
	'reviewTags.assign': z.null(),
	'reviewTags.unassign': z.null(),
	'reviewTags.unassignAll': z.null(),
	'reviewSources.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			sourceAlias: z.string().nullish(),
			sourceUrl: z.string().nullish(),
			sourceName: z.string().nullish(),
			status: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'reviewSources.listAliases': z.looseObject({
		aliases: z.array(z.string().nullable()).nullish(),
	}),
	'reviewSources.add': z.looseObject({
		id: identifier,
		sourceAlias: z.string().nullish(),
		sourceName: z.string().nullish(),
		sourceUrl: z.string().nullish(),
		Body: z.string().nullish(),
	}),
	'reviewSources.remove': z.null(),
	'reviewSources.setDefaults': z.null(),
	'contacts.getActivity': z.array(
		z.looseObject({
			type: z.string().nullish(),
			activityDate: z.string().nullish(),
			action: z.string().nullish(),
			activityTimestamp: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'contacts.save': z.looseObject({ id: identifier }),
	'contacts.saveWithConsent': z.looseObject({ id: identifier }),
	'contacts.checkIn': z.looseObject({ customerId: replyId.nullish() }),
	'contacts.setPreferences': z.null(),
	'contacts.listOptedOut': z.looseObject({
		emailOptOut: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					emailId: z.string().nullish(),
					phone: z.string().nullish(),
					optOutFrom: z.array(z.string().nullable()).nullish(),
				}),
			)
			.nullish(),
		textOptOut: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					emailId: z.string().nullish(),
					phone: z.string().nullish(),
					optOutFrom: z.array(z.string().nullable()).nullish(),
				}),
			)
			.nullish(),
		blocked: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					emailId: z.string().nullish(),
					phone: z.string().nullish(),
					optOutFrom: z.array(z.string().nullable()).nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.remove': z.null(),
	'contacts.submitForm': z.looseObject({ customerId: replyId.nullish() }),
	'campaigns.getRequestUrl': z.looseObject({
		externalUId: replyId.nullish(),
		url: z.union([z.number(), z.string()]).nullish(),
	}),
	'tickets.list': z.looseObject({
		ticketDetails: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					status: z.string().nullish(),
					rating: z.union([z.number(), z.string()]).nullish(),
					externalId: replyId.nullish(),
					description: z.string().nullish(),
					activityCount: z.union([z.number(), z.string()]).nullish(),
					assignedTo: z
						.looseObject({
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							name: z.string().nullish(),
							emailId: z.string().nullish(),
						})
						.nullish(),
					source: z.looseObject({ name: z.string().nullish() }).nullish(),
					ticketType: z.string().nullish(),
					tags: z.array(z.string().nullable()).nullish(),
					reporter: z
						.looseObject({
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							emailId: z.string().nullish(),
							phone: z.string().nullish(),
						})
						.nullish(),
					date: z.string().nullish(),
					postedOn: z.string().nullish(),
					updateDate: z.string().nullish(),
					created: z.string().nullish(),
					business: z
						.looseObject({
							name: z.string().nullish(),
							alias: z.string().nullish(),
							number: z.union([z.number(), z.string()]).nullish(),
							phone: z.string().nullish(),
						})
						.nullish(),
					surveyId: replyId.nullish(),
				}),
			)
			.nullish(),
		count: z.union([z.number(), z.string()]).nullish(),
		totalcount: z.union([z.number(), z.string()]).nullish(),
	}),
	'tickets.create': z.looseObject({ ticketId: replyId.nullish() }),
	'tickets.addComment': z.looseObject({ ticketId: replyId.nullish() }),
	'tickets.update': z.null(),
	'surveys.list': z.array(
		z.looseObject({
			surveyId: replyId.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			created: z.union([z.number(), z.string()]).nullish(),
			lastModified: z.union([z.number(), z.string()]).nullish(),
			responses: z.union([z.number(), z.string()]).nullish(),
			questionCount: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'surveys.get': z.looseObject({
		surveyId: replyId.nullish(),
		logoUrl: z.string().nullish(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		created: z.union([z.number(), z.string()]).nullish(),
		lastModified: z.union([z.number(), z.string()]).nullish(),
		responses: z.union([z.number(), z.string()]).nullish(),
		questionCount: z.union([z.number(), z.string()]).nullish(),
		pages: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					id: replyId.nullish(),
					order: z.union([z.number(), z.string()]).nullish(),
					showQuestionNumbers: z.union([z.number(), z.string()]).nullish(),
					visible: z.boolean().nullish(),
					questions: z
						.array(
							z.looseObject({
								title: z.string().nullish(),
								name: z.string().nullish(),
								showQuestionNumbers: z
									.union([z.number(), z.string()])
									.nullish(),
								id: replyId.nullish(),
								skipQuestion: z.boolean().nullish(),
								displayQuestion: z.boolean().nullish(),
								minimumValue: z.union([z.number(), z.string()]).nullish(),
								maximumValue: z.union([z.number(), z.string()]).nullish(),
								order: z.union([z.number(), z.string()]).nullish(),
								visible: z.boolean().nullish(),
								isRequired: z.boolean().nullish(),
								type: z.string().nullish(),
								reactElementId: replyId.nullish(),
								value: z.array(z.json()).nullish(),
								choices: z
									.array(
										z.looseObject({
											id: replyId.nullish(),
											title: z.string().nullish(),
											order: z.union([z.number(), z.string()]).nullish(),
										}),
									)
									.nullish(),
								rows: z.array(z.json()).nullish(),
								skipLogic: z.array(z.json()).nullish(),
								displayLogic: z.array(z.json()).nullish(),
								maximumRateDescription: z.string().nullish(),
								minimumRateDescription: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		supportedLocales: z.array(z.json()).nullish(),
		buttonTexts: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					locale: z.string().nullish(),
					textKey: z.string().nullish(),
					localeText: z.string().nullish(),
				}),
			)
			.nullish(),
		businessId: replyId.nullish(),
	}),
	'surveys.listResponses': z.looseObject({
		responseList: z
			.array(
				z.looseObject({
					responseId: replyId.nullish(),
					requestDate: z.string().nullish(),
					responseDate: z.string().nullish(),
					completed: z.boolean().nullish(),
					questionCount: z.union([z.number(), z.string()]).nullish(),
					locale: z.string().nullish(),
					surveyId: replyId.nullish(),
					surveyName: z.string().nullish(),
					locationName: z.string().nullish(),
					customerId: replyId.nullish(),
					customerName: z.string().nullish(),
					ticketed: z.boolean().nullish(),
					source: z.string().nullish(),
					ticketIds: z.array(replyId.nullable()).nullish(),
					answers: z
						.array(
							z.looseObject({
								questionTitle: z.string().nullish(),
								questionId: replyId.nullish(),
								questionType: z.string().nullish(),
								visible: z.boolean().nullish(),
								conditional: z.boolean().nullish(),
								shownToCustomer: z.boolean().nullish(),
								hidden: z.boolean().nullish(),
								maxValue: z.union([z.number(), z.string()]).nullish(),
								minValue: z.union([z.number(), z.string()]).nullish(),
								showTime: z.boolean().nullish(),
								showDate: z.boolean().nullish(),
								answer: z.string().nullish(),
								childAnswers: z
									.array(
										z.looseObject({
											questionTitle: z.string().nullish(),
											questionId: replyId.nullish(),
											questionType: z.string().nullish(),
											visible: z.boolean().nullish(),
											conditional: z.boolean().nullish(),
											shownToCustomer: z.boolean().nullish(),
											hidden: z.boolean().nullish(),
											maxValue: z.union([z.number(), z.string()]).nullish(),
											minValue: z.union([z.number(), z.string()]).nullish(),
											showTime: z.boolean().nullish(),
											showDate: z.boolean().nullish(),
											answer: z.string().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					overallScore: z.string().nullish(),
					customParam: z
						.looseObject({
							'order Date': z.string().nullish(),
							orderId: replyId.nullish(),
						})
						.nullish(),
					extraParams: z
						.looseObject({
							facilityId: replyId.nullish(),
							'Integration Trigger': z.string().nullish(),
							'Current balance due': z.string().nullish(),
							'Move In date': z.string().nullish(),
						})
						.nullish(),
					tags: z.array(z.string().nullable()).nullish(),
				}),
			)
			.nullish(),
		totalResponses: z.union([z.number(), z.string()]).nullish(),
		pageNo: z.union([z.number(), z.string()]).nullish(),
		pageSize: z.union([z.number(), z.string()]).nullish(),
		hasNext: z.boolean().nullish(),
	}),
	'surveys.getUsageByLocation': z.looseObject({
		surveyName: z.string().nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					count: z.union([z.number(), z.string()]).nullish(),
					partial: z.union([z.number(), z.string()]).nullish(),
					complete: z.union([z.number(), z.string()]).nullish(),
					audience: z.union([z.number(), z.string()]).nullish(),
					opened: z.union([z.number(), z.string()]).nullish(),
					clicked: z.union([z.number(), z.string()]).nullish(),
					responseRate: z.union([z.number(), z.string()]).nullish(),
					businessId: replyId.nullish(),
					locationName: z.string().nullish(),
				}),
			)
			.nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
		partial: z.union([z.number(), z.string()]).nullish(),
		complete: z.union([z.number(), z.string()]).nullish(),
		page: z.union([z.number(), z.string()]).nullish(),
		size: z.union([z.number(), z.string()]).nullish(),
		totalPages: z.union([z.number(), z.string()]).nullish(),
		partialPercent: z.union([z.number(), z.string()]).nullish(),
		completePercent: z.union([z.number(), z.string()]).nullish(),
		surveyId: replyId.nullish(),
	}),
	'surveys.getUsageByChannel': z.looseObject({
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		channel: z.string().nullish(),
		contactId: replyId.nullish(),
		surveys: z
			.array(
				z.looseObject({
					surveyId: replyId.nullish(),
					total: z
						.looseObject({
							requestSent: z.union([z.number(), z.string()]).nullish(),
							opened: z.union([z.number(), z.string()]).nullish(),
							linkClicked: z.union([z.number(), z.string()]).nullish(),
							partiallyCompleted: z.union([z.number(), z.string()]).nullish(),
							fullyCompleted: z.union([z.number(), z.string()]).nullish(),
							totalResponses: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					channels: z
						.array(
							z.looseObject({
								channel: z.string().nullish(),
								metrics: z
									.looseObject({
										requestSent: z.union([z.number(), z.string()]).nullish(),
										opened: z.union([z.number(), z.string()]).nullish(),
										linkClicked: z.union([z.number(), z.string()]).nullish(),
										partiallyCompleted: z
											.union([z.number(), z.string()])
											.nullish(),
										fullyCompleted: z.union([z.number(), z.string()]).nullish(),
										totalResponses: z.union([z.number(), z.string()]).nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'surveys.create': z.looseObject({ surveyId: replyId.nullish() }),
	'surveys.updateAppearance': z.looseObject({
		surveyId: replyId.nullish(),
		suveySettingId: replyId.nullish(),
	}),
	'surveys.updateSettings': z.looseObject({
		surveyId: replyId.nullish(),
		suveySettingId: replyId.nullish(),
	}),
	'surveys.submitResponse': z.looseObject({ id: replyId.nullish() }).nullable(),
	'media.list': z.looseObject({
		media: z
			.array(
				z.looseObject({
					mediaId: replyId.nullish(),
					url: z.string().nullish(),
					mediaCategory: z.string().nullish(),
					description: z.string().nullish(),
					mediaFormat: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'media.add': z.looseObject({
		media: z
			.array(
				z.looseObject({
					mediaId: replyId.nullish(),
					url: z.string().nullish(),
					mediaCategory: z.string().nullish(),
					description: z.string().nullish(),
					mediaFormat: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'media.setCategory': z.null(),
	'media.remove': z.null(),
	'social.createPost': z
		.looseObject({ trackingId: z.string().nullish() })
		.nullable(),
	'social.updateScheduledPost': z.null(),
	'social.updatePublishedPost': z.null(),
	'social.removePost': z.null(),
	'social.getPost': z.looseObject({
		trackingId: replyId.nullish(),
		accountNumber: replyId.nullish(),
		socialSite: z.string().nullish(),
		subBusinessNumbers: z.array(replyId.nullable()).nullish(),
		socialPostDetails: z
			.array(
				z.looseObject({
					locationName: z.string().nullish(),
					locationNumber: z.string().nullish(),
					status: z
						.looseObject({
							status: z.string().nullish(),
							failureReason: z.string().nullish(),
						})
						.nullish(),
					publishedTimestamp: z.union([z.number(), z.string()]).nullish(),
					socialSitePostId: replyId.nullish(),
					socialSitePostUrl: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'social.uploadMedia': z.looseObject({
		batch_id: replyId.nullish(),
		accepted_count: z.union([z.number(), z.string()]).nullish(),
	}),
	'social.getMediaUpload': z.looseObject({
		batch_id: replyId.nullish(),
		status: z.string().nullish(),
		accepted_count: z.union([z.number(), z.string()]).nullish(),
		success_count: z.union([z.number(), z.string()]).nullish(),
		failed_count: z.union([z.number(), z.string()]).nullish(),
		pending_count: z.union([z.number(), z.string()]).nullish(),
		items: z.array(
			z.looseObject({
				source_url: z.string().nullish(),
				status: z.string().nullish(),
				asset_id: replyId.nullish(),
				cdn_url: z.string().nullish(),
				failure_reason: z.string().nullish(),
			}),
		),
	}),
	'social.getPerformance': z.looseObject({
		summary: z
			.looseObject({
				actual: z
					.looseObject({
						impressions: z.union([z.number(), z.string()]).nullish(),
						engagements: z.union([z.number(), z.string()]).nullish(),
						engRate: z.union([z.number(), z.string()]).nullish(),
						postCount: z.union([z.number(), z.string()]).nullish(),
						channelWiseData: z.record(z.string(), z.json()).nullish(),
						totalRecords: z.union([z.number(), z.string()]).nullish(),
						postCountGrowthPercent: z.union([z.number(), z.string()]).nullish(),
						engRateGrowthPercent: z.union([z.number(), z.string()]).nullish(),
						engagementGrowthPercent: z
							.union([z.number(), z.string()])
							.nullish(),
					})
					.nullish(),
				compare: z
					.looseObject({
						impressions: z.union([z.number(), z.string()]).nullish(),
						engagements: z.union([z.number(), z.string()]).nullish(),
						engRate: z.union([z.number(), z.string()]).nullish(),
						postCount: z.union([z.number(), z.string()]).nullish(),
						channelWiseData: z.record(z.string(), z.json()).nullish(),
						totalRecords: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					actual: z
						.looseObject({
							label: z.string().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							locationId: replyId.nullish(),
							businessNumber: replyId.nullish(),
							externalReferenceId: replyId.nullish(),
							channelWiseData: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					compare: z
						.looseObject({
							label: z.string().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							locationId: replyId.nullish(),
							businessNumber: replyId.nullish(),
							externalReferenceId: replyId.nullish(),
							channelWiseData: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'subscriptions.list': z.array(
		z.looseObject({
			id: z.string(),
			webhookUrl: z
				.string()
				.nullish()
				.describe('A password or query value in it is hidden.'),
			eventName: z.string().nullish(),
			createdDate: z.string().nullish(),
			customHeaders: z
				.record(z.string(), z.string())
				.nullish()
				.describe('Names only. Values are hidden.'),
		}),
	),
	'subscriptions.create': z.looseObject({
		id: identifier,
		message: z.string().nullish(),
	}),
	'subscriptions.remove': z.looseObject({ message: z.string().nullish() }),
	'competitors.listBrands': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			competitorId: replyId.nullish(),
			alias: z.string().nullish(),
		}),
	),
	'competitors.listLocations': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			alias: z.union([z.number(), z.string()]).nullish(),
			address: z
				.looseObject({
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					countryCode: z.string().nullish(),
					zip: z.string().nullish(),
					countryName: z.string().nullish(),
				})
				.nullish(),
			phone: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			createdOn: z.string().nullish(),
			compAccountId: replyId.nullish(),
			childCount: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'competitors.listByLocation': z.array(
		z.looseObject({
			enterpriseId: replyId.nullish(),
			enterpriseName: z.string().nullish(),
			businessCompetitors: z
				.array(
					z.looseObject({
						businessId: replyId.nullish(),
						name: z.string().nullish(),
						location: z
							.looseObject({
								address1: z.string().nullish(),
								address2: z.string().nullish(),
								city: z.string().nullish(),
								state: z.string().nullish(),
								countryCode: z.string().nullish(),
								zip: z.string().nullish(),
								countryName: z.string().nullish(),
								lat: z.string().nullish(),
								lng: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'competitors.addBrand': z.looseObject({
		competitorId: replyId.nullish(),
		templateid: replyId.nullish(),
		isAggregationRequired: z.union([z.number(), z.string()]).nullish(),
		type: z.string().nullish(),
		businessNumber: replyId.nullish(),
		businessAlreadyPresent: z.boolean().nullish(),
	}),
	'competitors.addLocation': z.looseObject({
		competitorId: replyId.nullish(),
		templateid: replyId.nullish(),
		isAggregationRequired: z.union([z.number(), z.string()]).nullish(),
		type: z.string().nullish(),
		businessNumber: replyId.nullish(),
		businessAlreadyPresent: z.boolean().nullish(),
		compAccountId: replyId.nullish(),
	}),
	'competitors.addReviewSource': z.looseObject({
		id: identifier,
		sourceAlias: z.string().nullish(),
		sourceName: z.string().nullish(),
		sourceUrl: z.string().nullish(),
		sourceId: replyId.nullish(),
		compAccountId: replyId.nullish(),
		Body: z.string().nullish(),
	}),
	'competitors.listBrandReviews': z.array(
		z.looseObject({
			reviewId: replyId.nullish(),
			rating: z.union([z.number(), z.string()]).nullish(),
			comments: z.string().nullish(),
			reviewer: z
				.looseObject({
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					nickName: z.string().nullish(),
					thumbnailUrl: z.string().nullish(),
					emailId: z.json().nullish(),
					facebookId: z.json().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
			sourceType: z.string().nullish(),
			reviewURL: z.string().nullish(),
			reviewDate: z.string().nullish(),
			response: z.string().nullish(),
			responseDate: z.string().nullish(),
			enableReply: z.boolean().nullish(),
			customerId: replyId.nullish(),
			extraParams: z.record(z.string(), z.json()).nullish(),
			title: z.json().nullish(),
			reviewUrl: z.string().nullish(),
			featured: z.union([z.number(), z.string()]).nullish(),
			businessId: replyId.nullish(),
			uniqueReviewUrl: z.string().nullish(),
			businessName: z.string().nullish(),
			businessType: z.string().nullish(),
		}),
	),
	'competitors.listReviews': z.array(
		z.looseObject({
			businessLocations: z
				.array(
					z.looseObject({
						businessId: replyId.nullish(),
						name: z.string().nullish(),
						alias: z.string().nullish(),
						businessNumber: replyId.nullish(),
						phone: z.string().nullish(),
						address: z.string().nullish(),
					}),
				)
				.nullish(),
			competitorLocation: z.string().nullish(),
			competitorBrand: z.string().nullish(),
			source: z.string().nullish(),
			rating: z.union([z.number(), z.string()]).nullish(),
			reviewComment: z.string().nullish(),
			reviewerName: z.string().nullish(),
			reviewDate: z.string().nullish(),
			reply: z.string().nullish(),
		}),
	),
	'competitors.getReviewMetrics': z.array(
		z.looseObject({
			businessLocations: z
				.array(
					z.looseObject({
						businessId: replyId.nullish(),
						name: z.string().nullish(),
						alias: z.string().nullish(),
						businessNumber: replyId.nullish(),
						phone: z.string().nullish(),
						address: z.string().nullish(),
					}),
				)
				.nullish(),
			competitorLocation: z.string().nullish(),
			competitorBrand: z.string().nullish(),
			source: z.string().nullish(),
			overallRating: z.union([z.number(), z.string()]).nullish(),
			reviewCount: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'competitors.getCategoryScores': z.looseObject({
		cats: z
			.array(
				z.looseObject({
					catId: replyId.nullish(),
					catName: z.string().nullish(),
					catStats: z
						.array(
							z.looseObject({
								entId: replyId.nullish(),
								entName: z.string().nullish(),
								competitor: z.boolean().nullish(),
								grade: z.string().nullish(),
								colorCode: z.string().nullish(),
								avgScr: z.union([z.number(), z.string()]).nullish(),
								ct: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					subCats: z
						.array(
							z.looseObject({
								catId: replyId.nullish(),
								catName: z.string().nullish(),
								catStats: z
									.array(
										z.looseObject({
											entId: replyId.nullish(),
											entName: z.string().nullish(),
											competitor: z.boolean().nullish(),
											grade: z.string().nullish(),
											colorCode: z.string().nullish(),
											avgScr: z.union([z.number(), z.string()]).nullish(),
											ct: z.union([z.number(), z.string()]).nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'competitors.getThemes': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		themes: z.array(z.string().nullable()).nullish(),
		occr: z.union([z.number(), z.string()]).nullish(),
		avgScore: z.union([z.number(), z.string()]).nullish(),
		pPrct: z.union([z.number(), z.string()]).nullish(),
		nPrct: z.union([z.number(), z.string()]).nullish(),
		prct: z.union([z.number(), z.string()]).nullish(),
		pCt: z.union([z.number(), z.string()]).nullish(),
		nCt: z.union([z.number(), z.string()]).nullish(),
		ct: z.union([z.number(), z.string()]).nullish(),
		themeStats: z
			.array(
				z.looseObject({
					theme: z.string().nullish(),
					adj: z.string().nullish(),
					kw: z.string().nullish(),
					pCt: z.union([z.number(), z.string()]).nullish(),
					nCt: z.union([z.number(), z.string()]).nullish(),
					ct: z.union([z.number(), z.string()]).nullish(),
					score: z.union([z.number(), z.string()]).nullish(),
					scr: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		competitors: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					themes: z.array(z.string().nullable()).nullish(),
					occr: z.union([z.number(), z.string()]).nullish(),
					avgScore: z.union([z.number(), z.string()]).nullish(),
					pPrct: z.union([z.number(), z.string()]).nullish(),
					nPrct: z.union([z.number(), z.string()]).nullish(),
					prct: z.union([z.number(), z.string()]).nullish(),
					pCt: z.union([z.number(), z.string()]).nullish(),
					nCt: z.union([z.number(), z.string()]).nullish(),
					ct: z.union([z.number(), z.string()]).nullish(),
					themeStats: z
						.array(
							z.looseObject({
								theme: z.string().nullish(),
								adj: z.string().nullish(),
								kw: z.string().nullish(),
								pCt: z.union([z.number(), z.string()]).nullish(),
								nCt: z.union([z.number(), z.string()]).nullish(),
								ct: z.union([z.number(), z.string()]).nullish(),
								score: z.union([z.number(), z.string()]).nullish(),
								scr: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'competitors.getKeywords': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		keywords: z.array(z.string().nullable()).nullish(),
		ct: z.union([z.number(), z.string()]).nullish(),
		avgScr: z.union([z.number(), z.string()]).nullish(),
		keywordStats: z
			.array(
				z.looseObject({
					keyword: z.string().nullish(),
					occurences: z.union([z.number(), z.string()]).nullish(),
					score: z.union([z.number(), z.string()]).nullish(),
					scr: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		negKWAdjectives: z
			.array(
				z.looseObject({
					adjective: z.string().nullish(),
					occurences: z.union([z.number(), z.string()]).nullish(),
					prcnt: z.union([z.number(), z.string()]).nullish(),
					avgScore: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		competitors: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					keywords: z.array(z.string().nullable()).nullish(),
					ct: z.union([z.number(), z.string()]).nullish(),
					avgScr: z.union([z.number(), z.string()]).nullish(),
					keywordStats: z
						.array(
							z.looseObject({
								keyword: z.string().nullish(),
								occurences: z.union([z.number(), z.string()]).nullish(),
								score: z.union([z.number(), z.string()]).nullish(),
								scr: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					negKWAdjectives: z
						.array(
							z.looseObject({
								adjective: z.string().nullish(),
								occurences: z.union([z.number(), z.string()]).nullish(),
								prcnt: z.union([z.number(), z.string()]).nullish(),
								avgScore: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'competitors.getRanking': z.looseObject({
		positiveCount: z.union([z.number(), z.string()]).nullish(),
		neutralCount: z.union([z.number(), z.string()]).nullish(),
		negativeCount: z.union([z.number(), z.string()]).nullish(),
		positivePercent: z.union([z.number(), z.string()]).nullish(),
		neutralPercent: z.union([z.number(), z.string()]).nullish(),
		negativePercent: z.union([z.number(), z.string()]).nullish(),
		name: z.string().nullish(),
		count: z.union([z.number(), z.string()]).nullish(),
		rating: z.union([z.number(), z.string()]).nullish(),
		competitors: z
			.array(
				z.looseObject({
					positiveCount: z.union([z.number(), z.string()]).nullish(),
					neutralCount: z.union([z.number(), z.string()]).nullish(),
					negativeCount: z.union([z.number(), z.string()]).nullish(),
					positivePercent: z.union([z.number(), z.string()]).nullish(),
					neutralPercent: z.union([z.number(), z.string()]).nullish(),
					negativePercent: z.union([z.number(), z.string()]).nullish(),
					name: z.string().nullish(),
					count: z.union([z.number(), z.string()]).nullish(),
					rating: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'reports.getDashboard': z.looseObject({
		allTime: z
			.looseObject({
				avgRating: z
					.looseObject({
						percentChange: z.union([z.number(), z.string()]).nullish(),
						rating: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				benchmark: z
					.looseObject({
						industryRating: z.union([z.number(), z.string()]).nullish(),
						industryReviewCount: z.union([z.number(), z.string()]).nullish(),
						percentChange: z.union([z.number(), z.string()]).nullish(),
						rating: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				custCommn: z.record(z.string(), z.json()).nullish(),
				reviewCount: z
					.looseObject({
						count: z.union([z.number(), z.string()]).nullish(),
						percentChange: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				sentiments: z
					.looseObject({
						negative: z.union([z.number(), z.string()]).nullish(),
						neutral: z.union([z.number(), z.string()]).nullish(),
						positive: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				visitors: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		last30Days: z
			.looseObject({
				avgRating: z
					.looseObject({ rating: z.union([z.number(), z.string()]).nullish() })
					.nullish(),
				benchmark: z
					.looseObject({
						industryRating: z.union([z.number(), z.string()]).nullish(),
						industryReviewCount: z.union([z.number(), z.string()]).nullish(),
						percentChange: z.union([z.number(), z.string()]).nullish(),
						rating: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				custCommn: z
					.looseObject({
						reviewRequest: z.union([z.number(), z.string()]).nullish(),
						reviewRequestSms: z.union([z.number(), z.string()]).nullish(),
						shareReview: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				reviewCount: z
					.looseObject({
						count: z.union([z.number(), z.string()]).nullish(),
						percentChange: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				sentiments: z
					.looseObject({
						negative: z.union([z.number(), z.string()]).nullish(),
						neutral: z.union([z.number(), z.string()]).nullish(),
						positive: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				visitors: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		negativeReviews: z
			.array(
				z.looseObject({
					comments: z.string().nullish(),
					rating: z.union([z.number(), z.string()]).nullish(),
					response: z.string().nullish(),
					reviewDate: z.string().nullish(),
					reviewId: replyId.nullish(),
					reviewUrl: z.string().nullish(),
					reviewer: z
						.looseObject({
							city: z.string().nullish(),
							nickName: z.string().nullish(),
							state: z.string().nullish(),
							thumbnailUrl: z.string().nullish(),
						})
						.nullish(),
					sourceType: z.string().nullish(),
				}),
			)
			.nullish(),
		positiveReviews: z
			.array(
				z.looseObject({
					comments: z.string().nullish(),
					rating: z.union([z.number(), z.string()]).nullish(),
					response: z.string().nullish(),
					reviewDate: z.string().nullish(),
					reviewId: replyId.nullish(),
					reviewUrl: z.string().nullish(),
					reviewer: z
						.looseObject({
							city: z.string().nullish(),
							nickName: z.string().nullish(),
							state: z.string().nullish(),
							thumbnailUrl: z.string().nullish(),
						})
						.nullish(),
					sourceType: z.string().nullish(),
				}),
			)
			.nullish(),
		syndication: z
			.looseObject({
				presenceCount: z.union([z.number(), z.string()]).nullish(),
				reviewDistribution: z
					.array(
						z.looseObject({
							count: z.union([z.number(), z.string()]).nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				reviewListings: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							name: z.string().nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'reports.getRequestConversion': z.looseObject({
		emailSentInfo: z
			.looseObject({
				total: z.union([z.number(), z.string()]).nullish(),
				emailDetails: z
					.array(
						z.looseObject({
							reqType: z.string().nullish(),
							count: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		emailOpenInfo: z
			.looseObject({
				total: z.union([z.number(), z.string()]).nullish(),
				pc: z.union([z.number(), z.string()]).nullish(),
				mobile: z
					.looseObject({
						ios: z.union([z.number(), z.string()]).nullish(),
						android: replyId.nullish(),
						other: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				tablet: z
					.looseObject({
						ios: z.union([z.number(), z.string()]).nullish(),
						android: replyId.nullish(),
						other: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		emailClickInfo: z
			.looseObject({
				total: z.union([z.number(), z.string()]).nullish(),
				pc: z
					.looseObject({
						citysearch: z.union([z.number(), z.string()]).nullish(),
						google: z.union([z.number(), z.string()]).nullish(),
						birdeye: z.union([z.number(), z.string()]).nullish(),
						otherSites: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				mobile: z
					.looseObject({
						citysearch: z.union([z.number(), z.string()]).nullish(),
						google: z.union([z.number(), z.string()]).nullish(),
						birdeye: z.union([z.number(), z.string()]).nullish(),
						otherSites: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		reviews: z
			.array(
				z.looseObject({
					sourceName: z.string().nullish(),
					sourceAlias: z.string().nullish(),
					avgRating: z.union([z.number(), z.string()]).nullish(),
					reviewCount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		smsDetail: z
			.looseObject({
				msgSent: z.union([z.number(), z.string()]).nullish(),
				msgClick: z.union([z.number(), z.string()]).nullish(),
				destination: z
					.looseObject({
						citysearch: z.union([z.number(), z.string()]).nullish(),
						google: z.union([z.number(), z.string()]).nullish(),
						birdeye: z.union([z.number(), z.string()]).nullish(),
						otherSites: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'reports.getRatingOverTime': z.array(
		z.looseObject({
			rating: z.union([z.number(), z.string()]).nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			milestone: z.string().nullish(),
		}),
	),
	'reports.getRatingByLocation': z.array(
		z.looseObject({
			rating: z.union([z.number(), z.string()]).nullish(),
			count: z.union([z.number(), z.string()]).nullish(),
			milestone: z.string().nullish(),
			businessId: replyId.nullish(),
			state: z.string().nullish(),
		}),
	),
	'reports.getCountByRating': z.looseObject({
		reviewCount: z.union([z.number(), z.string()]).nullish(),
		countByRating: z
			.array(
				z.looseObject({
					rating: z.union([z.number(), z.string()]).nullish(),
					count: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'reports.getCountByEmployee': z.looseObject({
		employees: z
			.array(
				z.looseObject({
					employee: z
						.looseObject({
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							phone: z.string().nullish(),
						})
						.nullish(),
					countByRating: z
						.array(
							z.looseObject({
								rating: z.union([z.number(), z.string()]).nullish(),
								count: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					phone: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'reports.getCategoriesByLocation': z.array(
		z.looseObject({
			alias: z.string().nullish(),
			avgScore: z.union([z.number(), z.string()]).nullish(),
			grade: z.string().nullish(),
			totalCount: z.union([z.number(), z.string()]).nullish(),
			metricForLocn: z
				.looseObject({
					Category_Name: z
						.looseObject({
							category: z.string().nullish(),
							avgScore: z.union([z.number(), z.string()]).nullish(),
							count: z.union([z.number(), z.string()]).nullish(),
							grade: z.string().nullish(),
							parentCategory: z.string().nullish(),
						})
						.nullish(),
					Beverages: z
						.looseObject({
							category: z.string().nullish(),
							avgScore: z.union([z.number(), z.string()]).nullish(),
							count: z.union([z.number(), z.string()]).nullish(),
							grade: z.string().nullish(),
						})
						.nullish(),
					'Assortment (Beverages)': z
						.looseObject({
							category: z.string().nullish(),
							parentCategory: z.string().nullish(),
							avgScore: z.union([z.number(), z.string()]).nullish(),
							count: z.union([z.number(), z.string()]).nullish(),
							grade: z.string().nullish(),
						})
						.nullish(),
					Utensils: z
						.looseObject({
							category: z.string().nullish(),
							avgScore: z.union([z.number(), z.string()]).nullish(),
							count: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	'reports.getNpsOverTime': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		avgNpsScore: z.union([z.number(), z.string()]).nullish(),
		promoters: z.union([z.number(), z.string()]).nullish(),
		passives: z.union([z.number(), z.string()]).nullish(),
		detractors: z.union([z.number(), z.string()]).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					nodeId: replyId.nullish(),
					label: z.string().nullish(),
					shortLabel: z.string().nullish(),
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
					totalCount: z.union([z.number(), z.string()]).nullish(),
					detractorPercentile: z.union([z.number(), z.string()]).nullish(),
					passivePercentile: z.union([z.number(), z.string()]).nullish(),
					npsScore: z.union([z.number(), z.string()]).nullish(),
					positiveCount: z.union([z.number(), z.string()]).nullish(),
					negativeCount: z.union([z.number(), z.string()]).nullish(),
					neutralCount: z.union([z.number(), z.string()]).nullish(),
					dynamicLabel: z
						.looseObject({
							header: z.string().nullish(),
							value: z.string().nullish(),
							order: z.union([z.number(), z.string()]).nullish(),
							cellType: z.string().nullish(),
						})
						.nullish(),
					promoterPercentile: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		groupByType: z.string().nullish(),
		dateDiff: z.union([z.number(), z.string()]).nullish(),
	}),
	'reports.getNpsByLocation': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		avgNpsScore: z.union([z.number(), z.string()]).nullish(),
		promoters: z.union([z.number(), z.string()]).nullish(),
		passives: z.union([z.number(), z.string()]).nullish(),
		detractors: z.union([z.number(), z.string()]).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					nodeId: replyId.nullish(),
					label: z.string().nullish(),
					detractorPercentile: z.union([z.number(), z.string()]).nullish(),
					passivePercentile: z.union([z.number(), z.string()]).nullish(),
					promoterPercentile: z.union([z.number(), z.string()]).nullish(),
					npsScore: z.union([z.number(), z.string()]).nullish(),
					positiveCount: z.union([z.number(), z.string()]).nullish(),
					negativeCount: z.union([z.number(), z.string()]).nullish(),
					neutralCount: z.union([z.number(), z.string()]).nullish(),
					totalCount: z.union([z.number(), z.string()]).nullish(),
					businessNumber: replyId.nullish(),
					dynamicLabel: z
						.looseObject({
							header: z.string().nullish(),
							value: z.string().nullish(),
							order: z.union([z.number(), z.string()]).nullish(),
							cellType: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		groupByType: z.string().nullish(),
		dateDiff: z.union([z.number(), z.string()]).nullish(),
		totalPages: z.union([z.number(), z.string()]).nullish(),
		page: z.union([z.number(), z.string()]).nullish(),
		size: z.union([z.number(), z.string()]).nullish(),
	}),
	'reports.getReviewsBySource': z.array(
		z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			milestone: z.string().nullish(),
			businessId: replyId.nullish(),
			reviewSites: z
				.array(
					z.looseObject({
						sourceAlias: z.string().nullish(),
						count: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'reports.getVisitors': z.array(
		z.looseObject({
			count: z.union([z.number(), z.string()]).nullish(),
			milestone: z.string().nullish(),
			businessId: replyId.nullish(),
			visitors: z
				.array(
					z.looseObject({
						sourceAlias: z.string().nullish(),
						count: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'reports.getUsage': z.array(
		z.looseObject({
			name: z.string().nullish(),
			alias1: z.string().nullish(),
			emailSentInfo: z
				.looseObject({
					total: z.union([z.number(), z.string()]).nullish(),
					percent: z.union([z.number(), z.string()]).nullish(),
					reqCount: z.union([z.number(), z.string()]).nullish(),
					reqReminderCount: z.union([z.number(), z.string()]).nullish(),
					shareReqCount: z.union([z.number(), z.string()]).nullish(),
					shareReqReminderCount: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			emailOpenInfo: z
				.looseObject({
					total: z.union([z.number(), z.string()]).nullish(),
					percent: z.union([z.number(), z.string()]).nullish(),
					reqCount: z.union([z.number(), z.string()]).nullish(),
					reqReminderCount: z.union([z.number(), z.string()]).nullish(),
					shareReqCount: z.union([z.number(), z.string()]).nullish(),
					shareReqReminderCount: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			emailClickInfo: z
				.looseObject({
					total: z.union([z.number(), z.string()]).nullish(),
					percent: z.union([z.number(), z.string()]).nullish(),
					rcmdCount: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								count: z.union([z.number(), z.string()]).nullish(),
								percent: z.union([z.number(), z.string()]).nullish(),
								sourceId: replyId.nullish(),
							}),
						)
						.nullish(),
					nonRcmdCount: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								count: z.union([z.number(), z.string()]).nullish(),
								percent: z.union([z.number(), z.string()]).nullish(),
								sourceId: replyId.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			rcmdReviewsCount: z
				.array(
					z.looseObject({
						sourceId: replyId.nullish(),
						sourceName: z.string().nullish(),
						sourceAlias: z.string().nullish(),
						avgRating: z.json().nullish(),
						reviewCount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			nonRcmdReviewsCount: z
				.array(
					z.looseObject({
						sourceId: replyId.nullish(),
						sourceName: z.string().nullish(),
						sourceAlias: z.string().nullish(),
						avgRating: z.json().nullish(),
						reviewCount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			smsSentInfo: z
				.looseObject({
					total: z.union([z.number(), z.string()]).nullish(),
					percent: z.union([z.number(), z.string()]).nullish(),
					reqCount: z.union([z.number(), z.string()]).nullish(),
					reqReminderCount: z.union([z.number(), z.string()]).nullish(),
					shareReqCount: z.union([z.number(), z.string()]).nullish(),
					shareReqReminderCount: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			smsOpenInfo: z
				.looseObject({
					total: z.union([z.number(), z.string()]).nullish(),
					percent: z.union([z.number(), z.string()]).nullish(),
					reqCount: z.union([z.number(), z.string()]).nullish(),
					reqReminderCount: z.union([z.number(), z.string()]).nullish(),
					shareReqCount: z.union([z.number(), z.string()]).nullish(),
					shareReqReminderCount: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			smsClickInfo: z
				.looseObject({
					total: z.union([z.number(), z.string()]).nullish(),
					percent: z.union([z.number(), z.string()]).nullish(),
					rcmdCount: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								count: z.union([z.number(), z.string()]).nullish(),
								percent: z.union([z.number(), z.string()]).nullish(),
								sourceId: replyId.nullish(),
							}),
						)
						.nullish(),
					nonRcmdCount: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								count: z.union([z.number(), z.string()]).nullish(),
								percent: z.union([z.number(), z.string()]).nullish(),
								sourceId: replyId.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			totalReviewsCount: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'reports.getResponseRateOverTime': z.looseObject({
		summary: z
			.looseObject({
				actual: z
					.looseObject({
						totalCount: z.union([z.number(), z.string()]).nullish(),
						avgRating: z.union([z.number(), z.string()]).nullish(),
						responseRate: z.union([z.number(), z.string()]).nullish(),
						unrespondedRate: z.union([z.number(), z.string()]).nullish(),
						unrespondedCount: z.union([z.number(), z.string()]).nullish(),
						respondedCount: z.union([z.number(), z.string()]).nullish(),
						unrespondedCountGrowth: z.union([z.number(), z.string()]).nullish(),
						respondedCountGrowth: z.union([z.number(), z.string()]).nullish(),
						totalCountGrowth: z.union([z.number(), z.string()]).nullish(),
						responseRateGrowth: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				compare: z
					.looseObject({
						totalCount: z.union([z.number(), z.string()]).nullish(),
						avgRating: z.union([z.number(), z.string()]).nullish(),
						responseRate: z.union([z.number(), z.string()]).nullish(),
						unrespondedRate: z.union([z.number(), z.string()]).nullish(),
						unrespondedCount: z.union([z.number(), z.string()]).nullish(),
						respondedCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					actual: z
						.looseObject({
							label: z.string().nullish(),
							shortLabel: z.string().nullish(),
							totalCount: z.union([z.number(), z.string()]).nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							responseRate: z.union([z.number(), z.string()]).nullish(),
							unrespondedCount: z.union([z.number(), z.string()]).nullish(),
							respondedCount: z.union([z.number(), z.string()]).nullish(),
							respondedCountGrowth: z.union([z.number(), z.string()]).nullish(),
							totalCountGrowth: z.union([z.number(), z.string()]).nullish(),
							responseRateGrowth: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					compare: z
						.looseObject({
							label: z.string().nullish(),
							shortLabel: z.string().nullish(),
							totalCount: z.union([z.number(), z.string()]).nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							responseRate: z.union([z.number(), z.string()]).nullish(),
							unrespondedCount: z.union([z.number(), z.string()]).nullish(),
							respondedCount: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		dateDiff: z.union([z.number(), z.string()]).nullish(),
		groupByType: z.string().nullish(),
		dataPresent: z.boolean().nullish(),
	}),
	'reports.getResponseRateByLocation': z.looseObject({
		summary: z
			.looseObject({
				actual: z
					.looseObject({
						totalCount: z.union([z.number(), z.string()]).nullish(),
						responseRate: z.union([z.number(), z.string()]).nullish(),
						unrespondedRate: z.union([z.number(), z.string()]).nullish(),
						unrespondedCount: z.union([z.number(), z.string()]).nullish(),
						respondedCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				compare: z
					.looseObject({
						totalCount: z.union([z.number(), z.string()]).nullish(),
						responseRate: z.union([z.number(), z.string()]).nullish(),
						unrespondedRate: z.union([z.number(), z.string()]).nullish(),
						unrespondedCount: z.union([z.number(), z.string()]).nullish(),
						respondedCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					actual: z
						.looseObject({
							label: z.string().nullish(),
							totalCount: z.union([z.number(), z.string()]).nullish(),
							responseRate: z.union([z.number(), z.string()]).nullish(),
							unrespondedRate: z.union([z.number(), z.string()]).nullish(),
							unrespondedCount: z.union([z.number(), z.string()]).nullish(),
							respondedCount: z.union([z.number(), z.string()]).nullish(),
							businessNumber: replyId.nullish(),
						})
						.nullish(),
					compare: z
						.looseObject({
							label: z.string().nullish(),
							totalCount: z.union([z.number(), z.string()]).nullish(),
							responseRate: z.union([z.number(), z.string()]).nullish(),
							unrespondedRate: z.union([z.number(), z.string()]).nullish(),
							unrespondedCount: z.union([z.number(), z.string()]).nullish(),
							respondedCount: z.union([z.number(), z.string()]).nullish(),
							businessNumber: replyId.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		dataPresent: z.boolean().nullish(),
	}),
	'reports.getResponseTimeByLocation': z.looseObject({
		summary: z
			.looseObject({
				actual: z
					.looseObject({
						avgResponseTime: z
							.looseObject({
								days: z.union([z.number(), z.string()]).nullish(),
								hours: z.union([z.number(), z.string()]).nullish(),
								minutes: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						respondedCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				compare: z
					.looseObject({
						avgResponseTime: z
							.looseObject({
								days: z.union([z.number(), z.string()]).nullish(),
								hours: z.union([z.number(), z.string()]).nullish(),
								minutes: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						respondedCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					actual: z
						.looseObject({
							label: z.string().nullish(),
							avgResponseTime: z
								.looseObject({
									days: z.union([z.number(), z.string()]).nullish(),
									hours: z.union([z.number(), z.string()]).nullish(),
									minutes: z.union([z.number(), z.string()]).nullish(),
								})
								.nullish(),
							respondedCount: z.union([z.number(), z.string()]).nullish(),
							businessNumber: replyId.nullish(),
						})
						.nullish(),
					compare: z
						.looseObject({
							label: z.string().nullish(),
							avgResponseTime: z
								.looseObject({
									days: z.union([z.number(), z.string()]).nullish(),
									hours: z.union([z.number(), z.string()]).nullish(),
									minutes: z.union([z.number(), z.string()]).nullish(),
								})
								.nullish(),
							respondedCount: z.union([z.number(), z.string()]).nullish(),
							businessNumber: replyId.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		dateDiff: z.union([z.number(), z.string()]).nullish(),
		groupByType: z.string().nullish(),
		dataPresent: z.boolean().nullish(),
	}),
	'reports.getResponseTimeOverTime': z.looseObject({
		summary: z
			.looseObject({
				actual: z
					.looseObject({
						avgResponseTime: z
							.looseObject({
								days: z.union([z.number(), z.string()]).nullish(),
								hours: z.union([z.number(), z.string()]).nullish(),
								minutes: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						respondedCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				compare: z
					.looseObject({
						avgResponseTime: z
							.looseObject({
								days: z.union([z.number(), z.string()]).nullish(),
								hours: z.union([z.number(), z.string()]).nullish(),
								minutes: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						respondedCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					actual: z
						.looseObject({
							label: z.string().nullish(),
							shortLabel: z.string().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							avgResponseTime: z
								.looseObject({
									days: z.union([z.number(), z.string()]).nullish(),
									hours: z.union([z.number(), z.string()]).nullish(),
									minutes: z.union([z.number(), z.string()]).nullish(),
								})
								.nullish(),
							respondedCount: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					compare: z
						.looseObject({
							label: z.string().nullish(),
							shortLabel: z.string().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							avgResponseTime: z
								.looseObject({
									days: z.union([z.number(), z.string()]).nullish(),
									hours: z.union([z.number(), z.string()]).nullish(),
									minutes: z.union([z.number(), z.string()]).nullish(),
								})
								.nullish(),
							respondedCount: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		dateDiff: z.union([z.number(), z.string()]).nullish(),
		groupByType: z.string().nullish(),
		dataPresent: z.boolean().nullish(),
	}),
	'reports.getQrScans': z.looseObject({
		summary: z
			.looseObject({
				actual: z
					.looseObject({
						scanCount: z.union([z.number(), z.string()]).nullish(),
						clickCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					actual: z
						.looseObject({
							label: z.string().nullish(),
							shortLabel: z.string().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							scanCount: z.union([z.number(), z.string()]).nullish(),
							clickCount: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		dateDiff: z.union([z.number(), z.string()]).nullish(),
		groupByType: z.string().nullish(),
	}),
	'reports.getListingCompleteness': z.looseObject({
		summary: z.record(z.string(), z.json()).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					actual: z
						.looseObject({
							label: z.string().nullish(),
							sourceId: replyId.nullish(),
							subDataPoints: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										value: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							localizedLabel: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		dateDiff: z.union([z.number(), z.string()]).nullish(),
		groupByType: z.string().nullish(),
	}),
	'reports.getAudienceGrowth': z.looseObject({
		summary: z
			.looseObject({
				actual: z
					.looseObject({
						followerGain: z.union([z.number(), z.string()]).nullish(),
						followerLost: z.union([z.number(), z.string()]).nullish(),
						likeGain: z.union([z.number(), z.string()]).nullish(),
						likeLost: z.union([z.number(), z.string()]).nullish(),
						net: z.union([z.number(), z.string()]).nullish(),
						totalAudience: z.union([z.number(), z.string()]).nullish(),
						channelWiseData: z
							.record(z.string(), z.record(z.string(), z.json()))
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					actual: z
						.looseObject({
							label: z.string().nullish(),
							shortLabel: z.string().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							totalFollowers: z.union([z.number(), z.string()]).nullish(),
							totalLikes: z.union([z.number(), z.string()]).nullish(),
							total: z.union([z.number(), z.string()]).nullish(),
							fbNetGrowth: z.union([z.number(), z.string()]).nullish(),
							igNetGrowth: z.union([z.number(), z.string()]).nullish(),
							lnNetGrowth: z.union([z.number(), z.string()]).nullish(),
							ttNetGrowth: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		dateDiff: z.union([z.number(), z.string()]).nullish(),
		groupByType: z.string().nullish(),
	}),
	'reports.getActiveConversations': z.looseObject({
		summary: z
			.looseObject({
				actual: z
					.looseObject({
						totalCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					actual: z
						.looseObject({
							label: z.string().nullish(),
							shortLabel: z.string().nullish(),
							startDate: z.string().nullish(),
							endDate: z.string().nullish(),
							activeConversationCount: z
								.union([z.number(), z.string()])
								.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		dateDiff: z.union([z.number(), z.string()]).nullish(),
		groupByType: z.string().nullish(),
	}),
	'insights.getExperienceBenchmark': z.looseObject({
		actual: z
			.looseObject({
				sentimentScore: z.union([z.number(), z.string()]).nullish(),
				reputationScore: z.union([z.number(), z.string()]).nullish(),
				experienceScore: z.union([z.number(), z.string()]).nullish(),
				listingScore: z.union([z.number(), z.string()]).nullish(),
				industrySentimentScore: z.union([z.number(), z.string()]).nullish(),
				industryReputationScore: z.union([z.number(), z.string()]).nullish(),
				industryExperienceScore: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		compare: z
			.looseObject({
				sentimentScore: z.union([z.number(), z.string()]).nullish(),
				reputationScore: z.union([z.number(), z.string()]).nullish(),
				experienceScore: z.union([z.number(), z.string()]).nullish(),
				listingScore: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'insights.getExperienceOverTime': z.looseObject({
		groupByType: z.string().nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
					label: z.string().nullish(),
					shortLabel: z.string().nullish(),
					experienceScore: z.union([z.number(), z.string()]).nullish(),
					sentiment: z
						.looseObject({ score: z.union([z.number(), z.string()]).nullish() })
						.nullish(),
					reputation: z
						.looseObject({ score: z.union([z.number(), z.string()]).nullish() })
						.nullish(),
					listing: z
						.looseObject({ score: z.union([z.number(), z.string()]).nullish() })
						.nullish(),
					call: z
						.looseObject({ score: z.union([z.number(), z.string()]).nullish() })
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'insights.getExperienceByLocation': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					experienceScore: z.union([z.number(), z.string()]).nullish(),
					listingScore: z.union([z.number(), z.string()]).nullish(),
					sentimentScore: z.union([z.number(), z.string()]).nullish(),
					reputationScore: z.union([z.number(), z.string()]).nullish(),
					experienceDeltaScore: z.union([z.number(), z.string()]).nullish(),
					listingDeltaScore: z.union([z.number(), z.string()]).nullish(),
					sentimentDeltaScore: z.union([z.number(), z.string()]).nullish(),
					reputationDeltaScore: z.union([z.number(), z.string()]).nullish(),
					experienceDelta: z.union([z.number(), z.string()]).nullish(),
					listingDelta: z.union([z.number(), z.string()]).nullish(),
					reputationDelta: z.union([z.number(), z.string()]).nullish(),
					sentimentDelta: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'insights.rankByExperience': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					experienceScore: z.union([z.number(), z.string()]).nullish(),
					listingScore: z.union([z.number(), z.string()]).nullish(),
					sentimentScore: z.union([z.number(), z.string()]).nullish(),
					reputationScore: z.union([z.number(), z.string()]).nullish(),
					experienceDeltaScore: z.union([z.number(), z.string()]).nullish(),
					listingDeltaScore: z.union([z.number(), z.string()]).nullish(),
					sentimentDeltaScore: z.union([z.number(), z.string()]).nullish(),
					reputationDeltaScore: z.union([z.number(), z.string()]).nullish(),
					experienceDelta: z.union([z.number(), z.string()]).nullish(),
					listingDelta: z.union([z.number(), z.string()]).nullish(),
					reputationDelta: z.union([z.number(), z.string()]).nullish(),
					sentimentDelta: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'insights.getSentimentBenchmark': z.looseObject({
		actual: z
			.looseObject({
				score: z.union([z.number(), z.string()]).nullish(),
				industryScore: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'insights.getSentimentByLocation': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					score: z.union([z.number(), z.string()]).nullish(),
					mentions: z.union([z.number(), z.string()]).nullish(),
					mentionBreakdown: z
						.looseObject({
							positive: z.union([z.number(), z.string()]).nullish(),
							negative: z.union([z.number(), z.string()]).nullish(),
							neutral: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'insights.rankBySentiment': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					score: z.union([z.number(), z.string()]).nullish(),
					mentions: z.union([z.number(), z.string()]).nullish(),
					mentionBreakdown: z
						.looseObject({
							positive: z.union([z.number(), z.string()]).nullish(),
							negative: z.union([z.number(), z.string()]).nullish(),
							neutral: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'insights.getSentiment': z.looseObject({
		score: z.union([z.number(), z.string()]).nullish(),
		mentions: z.union([z.number(), z.string()]).nullish(),
		mentionBreakdown: z
			.looseObject({
				positive: z.union([z.number(), z.string()]).nullish(),
				negative: z.union([z.number(), z.string()]).nullish(),
				neutral: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'insights.getSentimentOverTime': z.looseObject({
		groupByType: z.string().nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
					label: z.string().nullish(),
					shortLabel: z.string().nullish(),
					mentions: z.union([z.number(), z.string()]).nullish(),
					score: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'insights.getSentimentByCategory': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					score: z.union([z.number(), z.string()]).nullish(),
					mentions: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'insights.getReputationBenchmark': z.looseObject({
		actual: z
			.looseObject({
				score: z.union([z.number(), z.string()]).nullish(),
				industryScore: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'insights.getReputationOverTime': z.looseObject({
		groupByType: z.string().nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
					label: z.string().nullish(),
					shortLabel: z.string().nullish(),
					score: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'insights.getReputationByLocation': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					score: z.union([z.number(), z.string()]).nullish(),
					averageRating: z.union([z.number(), z.string()]).nullish(),
					reviewCount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'insights.rankByReputation': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					score: z.union([z.number(), z.string()]).nullish(),
					averageRating: z.union([z.number(), z.string()]).nullish(),
					reviewCount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'insights.getReputationBySource': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		dataPoints: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					score: z.union([z.number(), z.string()]).nullish(),
					averageRating: z.union([z.number(), z.string()]).nullish(),
					reviewCount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'googleQuestions.list': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		questionsAndAnswers: z
			.array(
				z.looseObject({
					questionId: replyId.nullish(),
					answeredByOwner: z.boolean().nullish(),
					askedByOwner: z.boolean().nullish(),
					question: z.string().nullish(),
					updatedBy: z.string().nullish(),
					time: z.string().nullish(),
					updatedOn: z.string().nullish(),
					userProfileLogoUrl: z.string().nullish(),
					userCategory: z.string().nullish(),
					locationName: z.string().nullish(),
					noOfAnswers: z.union([z.number(), z.string()]).nullish(),
					answers: z
						.array(
							z.looseObject({
								answerId: replyId.nullish(),
								answer: z.string().nullish(),
								updatedBy: z.string().nullish(),
								updatedOn: z.string().nullish(),
								answeredByOwner: z.boolean().nullish(),
								userCategory: z.string().nullish(),
								time: z.string().nullish(),
								userProfileLogoUrl: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'googleQuestions.listUnanswered': z.looseObject({
		totalCount: z.union([z.number(), z.string()]).nullish(),
		questionsAndAnswers: z
			.array(
				z.looseObject({
					questionId: replyId.nullish(),
					answeredByOwner: z.boolean().nullish(),
					askedByOwner: z.boolean().nullish(),
					question: z.string().nullish(),
					updatedBy: z.string().nullish(),
					time: z.string().nullish(),
					updatedOn: z.string().nullish(),
					userProfileLogoUrl: z.string().nullish(),
					userCategory: z.string().nullish(),
					locationName: z.string().nullish(),
					noOfAnswers: z.union([z.number(), z.string()]).nullish(),
					answers: z
						.array(
							z.looseObject({
								answerId: replyId.nullish(),
								answer: z.string().nullish(),
								updatedBy: z.string().nullish(),
								updatedOn: z.string().nullish(),
								answeredByOwner: z.boolean().nullish(),
								userCategory: z.string().nullish(),
								time: z.string().nullish(),
								userProfileLogoUrl: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'googleQuestions.listAll': z.looseObject({
		qnAs: z
			.array(
				z.looseObject({
					question: z
						.looseObject({
							text: z.string().nullish(),
							updatedDate: z.string().nullish(),
							answers: z
								.array(z.looseObject({ text: z.string().nullish() }))
								.nullish(),
						})
						.nullish(),
					allLocations: z.boolean().nullish(),
					source: z.string().nullish(),
					sourceType: z.string().nullish(),
					sourceValue: z.string().nullish(),
					businessNumbers: z.array(replyId.nullable()).nullish(),
				}),
			)
			.nullish(),
	}),
	'googleQuestions.create': z.looseObject({ question_id: replyId.nullish() }),
	'googleQuestions.answer': z.looseObject({ answer_id: replyId.nullish() }),
	'googleQuestions.update': z.null(),
	'googleQuestions.updateAnswer': z.null(),
	'googleQuestions.remove': z.null(),
	'googleQuestions.removeAnswer': z.null(),
	'googleServices.list': z.looseObject({
		services: z
			.array(
				z.looseObject({
					serviceId: replyId.nullish(),
					name: z.string().nullish(),
					currencyCode: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					description: z.string().nullish(),
					group: z.string().nullish(),
					duration: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'googleServices.listMapping': z.looseObject({
		category_name: z.string().nullish(),
		services: z
			.array(
				z.looseObject({
					serviceId: replyId.nullish(),
					name: z.string().nullish(),
					currencyCode: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					description: z.string().nullish(),
					group: z.string().nullish(),
					duration: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		Marketing: z
			.array(
				z.looseObject({
					serviceId: replyId.nullish(),
					name: z.string().nullish(),
					currencyCode: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					description: z.string().nullish(),
					group: z.string().nullish(),
					duration: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		Advertisement: z
			.array(
				z.looseObject({
					serviceId: replyId.nullish(),
					name: z.string().nullish(),
					currencyCode: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					description: z.string().nullish(),
					group: z.string().nullish(),
					duration: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'googleServices.create': z.looseObject({ serviceId: replyId.nullish() }),
	'googleServices.update': z.null(),
	'googleServices.remove': z.null(),
	'googleServices.setMapping': z.null(),
	'listings.get': z.looseObject({
		businessInfo: z
			.looseObject({
				name: z.string().nullish(),
				phone: z.string().nullish(),
				websiteUrl: z.string().nullish(),
				emailId: z.string().nullish(),
				isAddressHidden: z.string().nullish(),
				isServiceAreaProvider: z.string().nullish(),
				mainBusinessDescription: z.string().nullish(),
				serviceAreas: z
					.array(
						z.looseObject({
							description: z.string().nullish(),
							placeId: replyId.nullish(),
						}),
					)
					.nullish(),
				location: z
					.looseObject({
						address1: z.string().nullish(),
						address2: z.string().nullish(),
						city: z.string().nullish(),
						state: z.string().nullish(),
						countryCode: z.string().nullish(),
						zip: z.string().nullish(),
						subLocality: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		additionalInfo: z
			.looseObject({
				establishedYear: z.union([z.number(), z.string()]).nullish(),
				timezone: z.string().nullish(),
				languages: z.array(z.string().nullable()).nullish(),
				moreHours: z
					.record(
						z.string(),
						z.array(
							z.looseObject({
								day: z.union([z.number(), z.string()]).nullish(),
								isOpen: z.union([z.number(), z.string()]).nullish(),
								workingHours: z
									.array(
										z.looseObject({
											startHour: z.json().nullish(),
											endHour: z.union([z.number(), z.string()]).nullish(),
										}),
									)
									.nullish(),
							}),
						),
					)
					.nullish(),
				appleMoreHours: z
					.record(
						z.string(),
						z.array(
							z.looseObject({
								day: z.union([z.number(), z.string()]).nullish(),
								isOpen: z.union([z.number(), z.string()]).nullish(),
								workingHours: z
									.array(
										z.looseObject({
											startHour: z.string().nullish(),
											endHour: z.string().nullish(),
										}),
									)
									.nullish(),
							}),
						),
					)
					.nullish(),
				wholeWeekOperating: z.union([z.number(), z.string()]).nullish(),
				hoursOfOperations: z
					.array(
						z.looseObject({
							day: z.union([z.number(), z.string()]).nullish(),
							workingHours: z
								.array(
									z.looseObject({
										startHour: z.union([z.number(), z.string()]).nullish(),
										endHour: z.string().nullish(),
									}),
								)
								.nullish(),
							isOpen: z.union([z.number(), z.string()]).nullish(),
							comment: z.string().nullish(),
						}),
					)
					.nullish(),
				specialHours: z
					.array(
						z.looseObject({
							specialDate: z.string().nullish(),
							startHour: z.union([z.number(), z.string()]).nullish(),
							endHour: z.string().nullish(),
							isOpen: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				businessStatus: z.string().nullish(),
				reopenDate: z.string().nullish(),
				services: z.string().nullish(),
				keywords: z.string().nullish(),
				products: z.string().nullish(),
				appointmentLink: z.string().nullish(),
				reservationLink: z.string().nullish(),
				menuLink: z.string().nullish(),
				orderAheadLink: z.string().nullish(),
				impressum: z.string().nullish(),
				paymentTypes: z.array(z.string().nullable()).nullish(),
				additionalPaymentTypes: z.string().nullish(),
				localPhoneNumber: z.string().nullish(),
				tollFreePhoneNumber: z.string().nullish(),
				androidAppURL: z.string().nullish(),
				iosAppURL: z.string().nullish(),
			})
			.nullish(),
		media: z
			.looseObject({
				logoUrl: z.string().nullish(),
				coverImageUrl: z.string().nullish(),
				gmbCover: z.string().nullish(),
				facebookCover: z.string().nullish(),
			})
			.nullish(),
		optOut: z
			.looseObject({
				gmbLogoOptOut: z.boolean().nullish(),
				fbLogoOptOut: z.boolean().nullish(),
				gmbCoverOptOut: z.boolean().nullish(),
				fbCoverOptOut: z.boolean().nullish(),
				gmbProfileOptOut: z.boolean().nullish(),
				businessProfileOptOut: z.boolean().nullish(),
			})
			.nullish(),
		covidInfo: z
			.looseObject({
				postDescription: z.string().nullish(),
				covid19SupportLink: z.string().nullish(),
				virtualCareLink: z.string().nullish(),
			})
			.nullish(),
		bingListing: z
			.looseObject({
				primaryCategoryBing: z.string().nullish(),
				bingCategories: z.array(z.string().nullable()).nullish(),
				bingPhoneNumber: z.string().nullish(),
				bingDescription: z.string().nullish(),
				bingWebsiteUrl: z.string().nullish(),
			})
			.nullish(),
		internalListing: z
			.looseObject({
				description: z.string().nullish(),
				category: z.string().nullish(),
				subCategories: z.array(z.string().nullable()).nullish(),
				displayCategory: z.string().nullish(),
			})
			.nullish(),
		facebookListing: z
			.looseObject({
				facebookPhoneNumber: z.string().nullish(),
				categories: z.array(z.string().nullable()).nullish(),
				facebookDescription: z.string().nullish(),
				facebookPrivacyAndLegalDescription: z.string().nullish(),
			})
			.nullish(),
		gmbListing: z
			.looseObject({
				googleWebsiteUrl: z.string().nullish(),
				googlePhoneNumber: z.string().nullish(),
				googleStoreId: replyId.nullish(),
				primaryCategoryGmb: z.string().nullish(),
				additionalCategories: z.array(z.string().nullable()).nullish(),
				googleDescription: z.string().nullish(),
				attributes: z.record(z.string(), z.json()).nullish(),
				hotelAttributes: z.record(z.string(), z.json()).nullish(),
				foodDelivery: z.string().nullish(),
				foodTakeout: z.string().nullish(),
				whatsappBusinessLink: z.string().nullish(),
				textMessageNumber: z.string().nullish(),
			})
			.nullish(),
		appleListing: z
			.looseObject({
				phoneNumber: z.string().nullish(),
				appleWebsiteUrl: z.string().nullish(),
				primaryCategory: z.string().nullish(),
				additionalCategories: z.array(z.string().nullable()).nullish(),
				primaryCategoryName: z.string().nullish(),
				additionalCategoriesNames: z.array(z.string().nullable()).nullish(),
				appleLocationAttributes: z.record(z.string(), z.json()).nullish(),
				appleActionLinks: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							deepLinkUrl: z.string().nullish(),
							appStoreUrl: z.string().nullish(),
						}),
					)
					.nullish(),
				appleBusinessName: z.string().nullish(),
				appleBusinessDescription: z.string().nullish(),
			})
			.nullish(),
		thirdPartyListing: z
			.looseObject({
				thirdPartyCategory: z.string().nullish(),
				thirdPartySubCategories: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		socialProfileURLs: z
			.looseObject({
				facebookUrl: z.string().nullish(),
				twitterUrl: z.string().nullish(),
				linkedInUrl: z.string().nullish(),
				googleUrl: z.string().nullish(),
				youTubeUrl: z.string().nullish(),
				pintrestUrl: z.string().nullish(),
				bbbUrl: z.string().nullish(),
				lendingtreeUrl: z.string().nullish(),
				linkedinUrl: z.string().nullish(),
				instagramUrl: z.string().nullish(),
			})
			.nullish(),
		healthcare: z
			.looseObject({
				doctorCategories: z.array(z.string().nullable()).nullish(),
				isProvider: z.boolean().nullish(),
				practiceName: z.string().nullish(),
				firstName: z.string().nullish(),
				middleName: z.string().nullish(),
				surName: z.string().nullish(),
				npi: z.union([z.number(), z.string()]).nullish(),
				credentials: z.string().nullish(),
				educationDetails: z
					.array(
						z.looseObject({
							courseName: z.string().nullish(),
							university: z.string().nullish(),
							year: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				hospitalAffiliationsDetails: z
					.array(
						z.looseObject({
							organizationName: z.string().nullish(),
							state: z.string().nullish(),
							city: z.string().nullish(),
						}),
					)
					.nullish(),
				insuranceDetails: z
					.array(
						z.looseObject({
							companyName: z.string().nullish(),
							plan: z.string().nullish(),
						}),
					)
					.nullish(),
				conditions: z.string().nullish(),
				procedures: z.string().nullish(),
			})
			.nullish(),
	}),
	'listings.getStatus': z.looseObject({
		businessName: z.string().nullish(),
		activationStatus: z.string().nullish(),
		lastUpdated: z.string().nullish(),
		locationStatus: z.string().nullish(),
		totalSites: z.union([z.number(), z.string()]).nullish(),
		syncedCount: z.union([z.number(), z.string()]).nullish(),
		submittedCount: z.union([z.number(), z.string()]).nullish(),
		needUpdatesCount: z.union([z.number(), z.string()]).nullish(),
		optedOutCount: z.union([z.number(), z.string()]).nullish(),
		notConnectedCount: z.union([z.number(), z.string()]).nullish(),
		syncedPercentage: z.string().nullish(),
		submittedPercentage: z.string().nullish(),
		needUpdatesPercentage: z.string().nullish(),
		optedOutPercentage: z.string().nullish(),
		notConnectedPercentage: z.string().nullish(),
		publishListings: z.string().nullish(),
		errors: z.array(z.string().nullable()).nullish(),
		sites: z
			.array(
				z.looseObject({
					siteName: z.string().nullish(),
					status: z.string().nullish(),
					url: z.string().nullish(),
					errors: z.array(z.string().nullable()).nullish(),
					siteId: replyId.nullish(),
				}),
			)
			.nullish(),
	}),
	'listings.create': z.looseObject({ id: replyId.nullish() }).nullable(),
	'listings.update': z.null(),
	'listings.publish': z.null(),
	'listings.deactivate': z.null(),
	'listings.getInsights': z.looseObject({
		mapViewTotalCount: z.union([z.number(), z.string()]).nullish(),
		searchViewTotalCount: z.union([z.number(), z.string()]).nullish(),
		websiteVisitsTotalCount: z.union([z.number(), z.string()]).nullish(),
		getDirectionsTotalCount: z.union([z.number(), z.string()]).nullish(),
		callsTotalCount: z.union([z.number(), z.string()]).nullish(),
		usersReachedTotalCount: z.union([z.number(), z.string()]).nullish(),
		usersEngagedTotalCount: z.union([z.number(), z.string()]).nullish(),
		impressionCountTotalCount: z.union([z.number(), z.string()]).nullish(),
		bingWebsiteVisitsTotalCount: z.union([z.number(), z.string()]).nullish(),
		bingDirectionsTotalCount: z.union([z.number(), z.string()]).nullish(),
		bingCallsTotalCount: z.union([z.number(), z.string()]).nullish(),
		liveCount: z.union([z.number(), z.string()]).nullish(),
		entityCount: z.union([z.number(), z.string()]).nullish(),
	}),
	'listings.getChart': z.array(
		z.looseObject({
			label: z.string().nullish(),
			wsiteVisitsCount: z.union([z.number(), z.string()]).nullish(),
			directionsCount: z.union([z.number(), z.string()]).nullish(),
			callsCount: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'listings.getGoogleKeywords': z.looseObject({
		data: z.array(
			z.looseObject({
				label: z.string().nullish(),
				frequency: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		totalKeywordCount: z.union([z.number(), z.string()]).nullish(),
	}),
	'listings.listCategories': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			primary: z.boolean().nullish(),
		}),
	),
	'listings.listGoogleAttributes': z.looseObject({
		Accessibility: z
			.array(
				z.looseObject({
					attributeId: replyId.nullish(),
					valueType: z.string().nullish(),
					displayName: z.string().nullish(),
					groupDisplayName: z.string().nullish(),
					valueMetadata: z
						.array(
							z.looseObject({
								value: z.string().nullish(),
								displayName: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		Crowd: z
			.array(
				z.looseObject({
					attributeId: replyId.nullish(),
					valueType: z.string().nullish(),
					displayName: z.string().nullish(),
					groupDisplayName: z.string().nullish(),
					valueMetadata: z
						.array(
							z.looseObject({
								value: z.string().nullish(),
								displayName: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		Planning: z
			.array(
				z.looseObject({
					attributeId: replyId.nullish(),
					valueType: z.string().nullish(),
					displayName: z.string().nullish(),
					groupDisplayName: z.string().nullish(),
					valueMetadata: z
						.array(
							z.looseObject({
								value: z.string().nullish(),
								displayName: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'listings.listAppleAttributes': z.looseObject({
		Accessibility: z.array(z.record(z.string(), z.json())).nullish(),
		'crossbusiness.family_kids': z
			.array(
				z.looseObject({
					attributeId: replyId.nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
		'crossbusiness.goodfor': z
			.array(
				z.looseObject({
					attributeId: replyId.nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
		'crossbusiness.barservice': z
			.array(
				z.looseObject({
					attributeId: replyId.nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
		'crossbusiness.cellphone_rental': z.array(z.json()).nullish(),
	}),
	'listings.listAppleActionLinks': z.array(
		z.looseObject({ id: replyId.nullish(), name: z.string().nullish() }),
	),
	'listings.listMoreHoursTypes': z.array(z.string().nullable()),
	'listings.listHotelAttributes': z.looseObject({
		hotelAttributes: z
			.looseObject({
				services: z
					.looseObject({
						services: z
							.looseObject({
								frontDesk: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										columnId: replyId.nullish(),
										possibleValues: z
											.array(
												z.looseObject({
													value: z.boolean().nullish(),
													name: z.string().nullish(),
												}),
											)
											.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
								twentyFourHourFrontDesk: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z
											.array(
												z.looseObject({
													value: z.boolean().nullish(),
													name: z.string().nullish(),
												}),
											)
											.nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
								giftShop: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z
											.array(
												z.looseObject({
													value: z.boolean().nullish(),
													name: z.string().nullish(),
												}),
											)
											.nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
								languagesSpoken: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z
											.array(
												z.looseObject({
													value: z.string().nullish(),
													name: z.string().nullish(),
												}),
											)
											.nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				policies: z
					.looseObject({
						policies: z
							.looseObject({
								checkinTime: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z.array(z.json()).nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
								checkoutTime: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z.array(z.json()).nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				parking: z
					.looseObject({
						parking: z
							.looseObject({
								parkingAvailable: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z
											.array(
												z.looseObject({
													value: z.boolean().nullish(),
													name: z.string().nullish(),
												}),
											)
											.nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
								freeParking: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z
											.array(
												z.looseObject({
													value: z.boolean().nullish(),
													name: z.string().nullish(),
												}),
											)
											.nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				business: z
					.looseObject({
						business: z
							.looseObject({
								meetingRooms: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z
											.array(
												z.looseObject({
													value: z.boolean().nullish(),
													name: z.string().nullish(),
												}),
											)
											.nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
								meetingRoomsCount: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z.array(z.json()).nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				sustainability: z
					.looseObject({
						energyEfficiency: z
							.looseObject({
								energyConservationProgram: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z
											.array(
												z.looseObject({
													value: z.boolean().nullish(),
													name: z.string().nullish(),
												}),
											)
											.nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				property: z
					.looseObject({
						property: z
							.looseObject({
								builtYear: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z.array(z.json()).nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
								lastRenovatedYear: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z.array(z.json()).nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
								roomsCount: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z.array(z.json()).nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
								floorsCount: z
									.looseObject({
										attributeId: replyId.nullish(),
										attributeName: z.string().nullish(),
										possibleValues: z.array(z.json()).nullish(),
										columnId: replyId.nullish(),
										attributeValueType: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'listings.getMenus': z.array(
		z.looseObject({
			id: replyId.nullish(),
			businessNumber: replyId.nullish(),
			accountNumber: replyId.nullish(),
			menuDetails: z
				.looseObject({
					name: z.string().nullish(),
					error: z.string().nullish(),
					menus: z
						.array(
							z.looseObject({
								cuisines: z.array(z.string().nullable()).nullish(),
								labels: z
									.array(
										z.looseObject({
											displayName: z.string().nullish(),
											description: z.string().nullish(),
											languageCode: z.string().nullish(),
										}),
									)
									.nullish(),
								sections: z
									.array(
										z.looseObject({
											labels: z.array(z.json()).nullish(),
											items: z.array(z.json()).nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					businessNumber: replyId.nullish(),
					correlationId: replyId.nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			crmName: z.string().nullish(),
		}),
	),
	'products.list': z.looseObject({
		response: z
			.array(
				z.looseObject({
					productId: replyId.nullish(),
					productSku: z.string().nullish(),
					locationCount: z.union([z.number(), z.string()]).nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					productUrl: z.string().nullish(),
					imageLink: z.string().nullish(),
					additionalImageLinks: z.array(z.string().nullable()).nullish(),
					videoUrl: z.string().nullish(),
					brandName: z.string().nullish(),
					googleProductCategoryId: replyId.nullish(),
					price: z
						.looseObject({
							amount: z.string().nullish(),
							currencyCode: z.string().nullish(),
						})
						.nullish(),
					productTypes: z.array(z.string().nullable()).nullish(),
					salePrice: z
						.looseObject({
							amount: z.string().nullish(),
							currencyCode: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					updatedOn: z.union([z.number(), z.string()]).nullish(),
					updatedBy: z.string().nullish(),
				}),
			)
			.nullish(),
		totalCount: z.union([z.number(), z.string()]).nullish(),
	}),
	'products.get': z.looseObject({
		productId: replyId.nullish(),
		productSku: z.string().nullish(),
		locationCount: z.union([z.number(), z.string()]).nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		productUrl: z.string().nullish(),
		imageLink: z.string().nullish(),
		additionalImageLinks: z.array(z.string().nullable()).nullish(),
		videoUrl: z.string().nullish(),
		brandName: z.string().nullish(),
		googleProductCategoryId: replyId.nullish(),
		price: z
			.looseObject({
				amount: z.string().nullish(),
				currencyCode: z.string().nullish(),
			})
			.nullish(),
		productTypes: z.array(z.string().nullable()).nullish(),
		salePrice: z
			.looseObject({
				amount: z.string().nullish(),
				currencyCode: z.string().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		updatedOn: z.string().nullish(),
		updatedBy: z.string().nullish(),
		code: z.union([z.number(), z.string()]).nullish(),
		message: z.string().nullish(),
	}),
	'products.createDraft': z.looseObject({
		productId: replyId.nullish(),
		code: z.union([z.number(), z.string()]).nullish(),
		message: z.string().nullish(),
		data: z
			.looseObject({
				errorAttributes: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							message: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'products.create': z.looseObject({
		productId: replyId.nullish(),
		code: z.union([z.number(), z.string()]).nullish(),
		message: z.string().nullish(),
		data: z
			.looseObject({
				errorAttributes: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							message: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'products.update': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		message: z.string().nullish(),
	}),
	'products.addToListing': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		message: z.string().nullish(),
	}),
	'products.removeFromListing': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		message: z.string().nullish(),
	}),
	'products.remove': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		message: z.string().nullish(),
	}),
	'products.connectMerchant': z.looseObject({
		code: z.union([z.number(), z.string()]).nullish(),
		message: z.string().nullish(),
	}),
	'aiSearch.getSetup': z.looseObject({
		frequency: z.string().nullish(),
		quota: z.union([z.number(), z.string()]).nullish(),
		billingType: z.string().nullish(),
		themes: z
			.array(
				z.looseObject({
					theme: z.string().nullish(),
					prompts: z.array(z.string().nullable()).nullish(),
				}),
			)
			.nullish(),
	}),
	'aiSearch.listRuns': z.looseObject({
		availableRuns: z
			.array(
				z.looseObject({
					runDate: z.string().nullish(),
					themes: z.array(z.string().nullable()).nullish(),
				}),
			)
			.nullish(),
	}),
	'aiSearch.listBrands': z.looseObject({
		brands: z.array(z.string().nullable()).nullish(),
	}),
	'aiSearch.listCitations': z.looseObject({
		citations: z
			.array(
				z.looseObject({
					theme: z.string().nullish(),
					prompt: z.string().nullish(),
					aiModel: z.string().nullish(),
					businessNumber: replyId.nullish(),
					processedDate: z.string().nullish(),
					citations: z
						.array(
							z.looseObject({
								url: z.string().nullish(),
								title: z.string().nullish(),
								description: z.string().nullish(),
								brandPresent: z.boolean().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		total: z.union([z.number(), z.string()]).nullish(),
	}),
	'aiSearch.listBusinesses': z.looseObject({
		data: z.array(
			z.looseObject({
				theme: z.string().nullish(),
				prompt: z.string().nullish(),
				aiModel: z.string().nullish(),
				businessNumber: replyId.nullish(),
				processedDate: z.string().nullish(),
				businesses: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							phone: z.string().nullish(),
							postalCode: z.string().nullish(),
							address: z.string().nullish(),
							city: z.string().nullish(),
							websiteUrl: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), z.string()]).nullish(),
	}),
	'aiSearch.getAccuracy': z.looseObject({
		total: z.union([z.number(), z.string()]).nullish(),
		hasNext: z.boolean().nullish(),
		data: z
			.record(
				z.string(),
				z.record(
					z.string(),
					z.looseObject({
						CHATGPT: z
							.looseObject({
								businessName: z.string().nullish(),
								fullAddress: z.string().nullish(),
								phone: z.string().nullish(),
								hoursOfOperation: z.string().nullish(),
								website: z.string().nullish(),
							})
							.nullish(),
						GEMINI: z
							.looseObject({
								businessName: z.string().nullish(),
								fullAddress: z.string().nullish(),
								phone: z.string().nullish(),
								hoursOfOperation: z.string().nullish(),
							})
							.nullish(),
						PERPLEXITY: z
							.looseObject({
								businessName: z.string().nullish(),
								fullAddress: z.string().nullish(),
								phone: z.string().nullish(),
								hoursOfOperation: z.string().nullish(),
								website: z.string().nullish(),
							})
							.nullish(),
						GOOGLE_AI_MODE: z
							.looseObject({
								businessName: z.string().nullish(),
								fullAddress: z.string().nullish(),
								phone: z.string().nullish(),
								hoursOfOperation: z.string().nullish(),
								website: z.string().nullish(),
							})
							.nullish(),
						GOOGLE_AI_OVERVIEW: z
							.looseObject({
								businessName: z.string().nullish(),
								fullAddress: z.string().nullish(),
								phone: z.string().nullish(),
								hoursOfOperation: z.string().nullish(),
								website: z.string().nullish(),
							})
							.nullish(),
						META: z
							.looseObject({
								businessName: z.string().nullish(),
								fullAddress: z.string().nullish(),
								phone: z.string().nullish(),
								hoursOfOperation: z.string().nullish(),
								website: z.string().nullish(),
							})
							.nullish(),
						GROK: z
							.looseObject({
								businessName: z.string().nullish(),
								fullAddress: z.string().nullish(),
								phone: z.string().nullish(),
								hoursOfOperation: z.string().nullish(),
								website: z.string().nullish(),
							})
							.nullish(),
						CLAUDE: z
							.looseObject({
								businessName: z.string().nullish(),
								fullAddress: z.string().nullish(),
								phone: z.string().nullish(),
								hoursOfOperation: z.string().nullish(),
								website: z.string().nullish(),
							})
							.nullish(),
					}),
				),
			)
			.nullish(),
	}),
	'aiSearch.getSentiment': z.looseObject({
		total: z.union([z.number(), z.string()]).nullish(),
		hasNext: z.boolean().nullish(),
		overallSentimentScore: z.union([z.number(), z.string()]).nullish(),
		sentimentScoreByAiModel: z
			.looseObject({
				CHATGPT: z.union([z.number(), z.string()]).nullish(),
				GEMINI: z.union([z.number(), z.string()]).nullish(),
				PERPLEXITY: z.union([z.number(), z.string()]).nullish(),
				CLAUDE: z.union([z.number(), z.string()]).nullish(),
				GROK: z.union([z.number(), z.string()]).nullish(),
				GOOGLE_AI_MODE: z.union([z.number(), z.string()]).nullish(),
				GOOGLE_AI_OVERVIEW: z.union([z.number(), z.string()]).nullish(),
				META: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		data: z
			.record(
				z.string(),
				z.record(
					z.string(),
					z.looseObject({
						PERPLEXITY: z
							.looseObject({
								strengths: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								weaknesses: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								oppurtunities: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								threats: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								sentimentScore: z.union([z.number(), z.string()]).nullish(),
								sentimentScoreReason: z.string().nullish(),
							})
							.nullish(),
						CHATGPT: z
							.looseObject({
								strengths: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								weaknesses: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								oppurtunities: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								threats: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								sentimentScore: z.union([z.number(), z.string()]).nullish(),
								sentimentScoreReason: z.string().nullish(),
							})
							.nullish(),
						GOOGLE_AI_MODE: z
							.looseObject({
								strengths: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								weaknesses: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								oppurtunities: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								threats: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								sentimentScore: z.union([z.number(), z.string()]).nullish(),
								sentimentScoreReason: z.string().nullish(),
							})
							.nullish(),
						GOOGLE_AI_OVERVIEW: z
							.looseObject({
								strengths: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								weaknesses: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								oppurtunities: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								threats: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								sentimentScore: z.union([z.number(), z.string()]).nullish(),
								sentimentScoreReason: z.string().nullish(),
							})
							.nullish(),
						META: z
							.looseObject({
								strengths: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								weaknesses: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								oppurtunities: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								threats: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								sentimentScore: z.union([z.number(), z.string()]).nullish(),
								sentimentScoreReason: z.string().nullish(),
							})
							.nullish(),
						GEMINI: z
							.looseObject({
								strengths: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								weaknesses: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								oppurtunities: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								threats: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								sentimentScore: z.union([z.number(), z.string()]).nullish(),
								sentimentScoreReason: z.string().nullish(),
							})
							.nullish(),
						GROK: z
							.looseObject({
								strengths: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								weaknesses: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								oppurtunities: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								threats: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								sentimentScore: z.union([z.number(), z.string()]).nullish(),
								sentimentScoreReason: z.string().nullish(),
							})
							.nullish(),
						CLAUDE: z
							.looseObject({
								strengths: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								weaknesses: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								oppurtunities: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								threats: z
									.array(
										z.looseObject({
											title: z.string().nullish(),
											description: z.string().nullish(),
										}),
									)
									.nullish(),
								sentimentScore: z.union([z.number(), z.string()]).nullish(),
								sentimentScoreReason: z.string().nullish(),
							})
							.nullish(),
					}),
				),
			)
			.nullish(),
	}),
	'aiSearch.getVisibility': z.looseObject({
		ChatGPT: z
			.looseObject({
				visibilityScore: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		Gemini: z
			.looseObject({
				visibilityScore: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		Perplexity: z
			.looseObject({
				visibilityScore: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		Claude: z
			.looseObject({
				visibilityScore: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		Grok: z
			.looseObject({
				visibilityScore: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		Meta: z
			.looseObject({
				visibilityScore: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'aiSearch.getVisibilityOverTime': z.looseObject({
		'04/03/2026': z
			.looseObject({
				Overall: z
					.looseObject({
						visibilityShare: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				ChatGPT: z
					.looseObject({
						visibilityShare: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Gemini: z
					.looseObject({
						visibilityShare: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Perplexity: z
					.looseObject({
						visibilityShare: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Claude: z
					.looseObject({
						visibilityShare: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Grok: z
					.looseObject({
						visibilityShare: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Meta: z
					.looseObject({
						visibilityShare: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'aiSearch.getVisibilityByCompetitor': z.looseObject({
		'04/03/2026': z
			.looseObject({
				competitorName1: z
					.looseObject({
						averageVisibility: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				competitorName2: z
					.looseObject({
						averageVisibility: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'Competitor A': z
					.looseObject({
						averageVisibility: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'Competitor B': z
					.looseObject({
						averageVisibility: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'My Business': z
					.looseObject({
						averageVisibility: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		'05/03/2026': z
			.looseObject({
				'Competitor A': z
					.looseObject({
						averageVisibility: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'Competitor B': z
					.looseObject({
						averageVisibility: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'My Business': z
					.looseObject({
						averageVisibility: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'aiSearch.getShareOfVoice': z.looseObject({
		'04/03/2026': z
			.looseObject({
				competitorName1: z
					.looseObject({
						rank: z.union([z.number(), z.string()]).nullish(),
						shareOfVoice: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				competitorName2: z
					.looseObject({
						rank: z.union([z.number(), z.string()]).nullish(),
						shareOfVoice: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'My Business': z
					.looseObject({
						rank: z.union([z.number(), z.string()]).nullish(),
						shareOfVoice: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'Competitor A': z
					.looseObject({
						rank: z.union([z.number(), z.string()]).nullish(),
						shareOfVoice: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'Competitor B': z
					.looseObject({
						rank: z.union([z.number(), z.string()]).nullish(),
						shareOfVoice: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		'05/03/2026': z
			.looseObject({
				'My Business': z
					.looseObject({
						rank: z.union([z.number(), z.string()]).nullish(),
						shareOfVoice: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'Competitor A': z
					.looseObject({
						rank: z.union([z.number(), z.string()]).nullish(),
						shareOfVoice: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'Competitor B': z
					.looseObject({
						rank: z.union([z.number(), z.string()]).nullish(),
						shareOfVoice: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'aiSearch.getCitationShare': z.looseObject({
		ChatGPT: z
			.looseObject({
				citationShare: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		Gemini: z
			.looseObject({
				citationShare: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		Perplexity: z
			.looseObject({
				citationShare: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		Claude: z
			.looseObject({
				citationShare: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		Grok: z
			.looseObject({
				citationShare: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		Meta: z
			.looseObject({
				citationShare: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'aiSearch.getCitationShareOverTime': z.looseObject({
		'04/03/2026': z
			.looseObject({
				ChatGPT: z
					.looseObject({
						citationShare: z.union([z.number(), z.string()]).nullish(),
						citationCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Gemini: z
					.looseObject({
						citationShare: z.union([z.number(), z.string()]).nullish(),
						citationCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Perplexity: z
					.looseObject({
						citationShare: z.union([z.number(), z.string()]).nullish(),
						citationCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Claude: z
					.looseObject({
						citationShare: z.union([z.number(), z.string()]).nullish(),
						citationCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Grok: z
					.looseObject({
						citationShare: z.union([z.number(), z.string()]).nullish(),
						citationCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Meta: z
					.looseObject({
						citationShare: z.union([z.number(), z.string()]).nullish(),
						citationCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		'05/03/2026': z
			.looseObject({
				ChatGPT: z
					.looseObject({
						citationShare: z.union([z.number(), z.string()]).nullish(),
						citationCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Gemini: z
					.looseObject({
						citationShare: z.union([z.number(), z.string()]).nullish(),
						citationCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				Perplexity: z
					.looseObject({
						citationShare: z.union([z.number(), z.string()]).nullish(),
						citationCount: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'aiSearch.getCitationShareByCompetitor': z.looseObject({
		'04/03/2026': z
			.looseObject({
				'domain1.com': z
					.looseObject({
						averageCitationShare: z.union([z.number(), z.string()]).nullish(),
						citationRank: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'domain2.com': z
					.looseObject({
						averageCitationShare: z.union([z.number(), z.string()]).nullish(),
						citationRank: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'competitor-a.com': z
					.looseObject({
						averageCitationShare: z.union([z.number(), z.string()]).nullish(),
						citationRank: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'competitor-b.com': z
					.looseObject({
						averageCitationShare: z.union([z.number(), z.string()]).nullish(),
						citationRank: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'mysite.com': z
					.looseObject({
						averageCitationShare: z.union([z.number(), z.string()]).nullish(),
						citationRank: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		'05/03/2026': z
			.looseObject({
				'competitor-a.com': z
					.looseObject({
						averageCitationShare: z.union([z.number(), z.string()]).nullish(),
						citationRank: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'competitor-b.com': z
					.looseObject({
						averageCitationShare: z.union([z.number(), z.string()]).nullish(),
						citationRank: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				'mysite.com': z
					.looseObject({
						averageCitationShare: z.union([z.number(), z.string()]).nullish(),
						citationRank: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'integrations.addLocation': z.null(),
};
