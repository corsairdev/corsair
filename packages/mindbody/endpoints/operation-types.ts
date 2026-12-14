// Generated from Mindbody's OpenAPI spec (https://api.mindbodyonline.com/public/v6/swagger/doc, with the Webhooks API routes from developers.mindbodyonline.com/ui/documentation/webhooks-api,
// fetched 2026-12-09); mindbody-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MindbodyJsonValue =
	| null
	| boolean
	| number
	| string
	| MindbodyJsonValue[]
	| { [key: string]: MindbodyJsonValue | undefined };

export const MINDBODY_OPERATION_IDS = [
	'appointments.add',
	'appointments.addAddOn',
	'appointments.addAvailabilities',
	'appointments.deleteAddOn',
	'appointments.deleteAvailability',
	'appointments.getOptions',
	'appointments.list',
	'appointments.listActiveSessionTimes',
	'appointments.listAddOns',
	'appointments.listAvailableDates',
	'appointments.listBookableItems',
	'appointments.listScheduleItems',
	'appointments.listUnavailabilities',
	'appointments.removeFromWaitlist',
	'appointments.update',
	'appointments.updateAvailability',
	'classes.addClient',
	'classes.addSchedule',
	'classes.cancel',
	'classes.list',
	'classes.listCourses',
	'classes.listDescriptions',
	'classes.listSchedules',
	'classes.listSemesters',
	'classes.listVisits',
	'classes.listWaitlistEntries',
	'classes.removeClient',
	'classes.removeClients',
	'classes.removeFromWaitlist',
	'classes.substituteTeacher',
	'classes.update',
	'classes.updateSchedule',
	'classes.updateScheduleNotes',
	'clients.acceptLiabilityWaiver',
	'clients.add',
	'clients.addArrival',
	'clients.addContactLog',
	'clients.addDirectDebitInfo',
	'clients.addFormulaNote',
	'clients.copyCreditCard',
	'clients.deleteContactLog',
	'clients.deleteDirectDebitInfo',
	'clients.deleteFormulaNote',
	'clients.getCompleteInfo',
	'clients.getDirectDebitInfo',
	'clients.list',
	'clients.listAccountBalances',
	'clients.listActiveMemberships',
	'clients.listActiveMembershipsForClients',
	'clients.listContactLogTypes',
	'clients.listContactLogs',
	'clients.listContracts',
	'clients.listCrossRegionalAssociations',
	'clients.listCustomFields',
	'clients.listDuplicates',
	'clients.listFormulaNotes',
	'clients.listIndexes',
	'clients.listPurchases',
	'clients.listReferralTypes',
	'clients.listRequiredFields',
	'clients.listRewards',
	'clients.listSchedule',
	'clients.listServices',
	'clients.listVisits',
	'clients.merge',
	'clients.sendAutoEmail',
	'clients.sendPasswordResetEmail',
	'clients.suspendContract',
	'clients.terminateContract',
	'clients.update',
	'clients.updateContactLog',
	'clients.updateContractAutopays',
	'clients.updateRewards',
	'clients.updateService',
	'clients.updateVisit',
	'clients.uploadDocument',
	'clients.uploadPhoto',
	'enrollments.addClient',
	'enrollments.addSchedule',
	'enrollments.list',
	'enrollments.updateSchedule',
	'payroll.listCommissions',
	'payroll.listScheduledServiceEarnings',
	'payroll.listTimeCards',
	'payroll.listTips',
	'pickASpot.createReservation',
	'pickASpot.deleteReservation',
	'pickASpot.getClass',
	'pickASpot.getReservation',
	'pickASpot.listClasses',
	'sales.checkoutShoppingCart',
	'sales.completeCheckoutShoppingCart',
	'sales.getGiftCardBalance',
	'sales.getPurchaseContractStatus',
	'sales.initiateCheckoutShoppingCart',
	'sales.initiatePurchaseContract',
	'sales.list',
	'sales.listAcceptedCardTypes',
	'sales.listAlternativePaymentMethods',
	'sales.listContracts',
	'sales.listCustomPaymentMethods',
	'sales.listGiftCards',
	'sales.listPackages',
	'sales.listProducts',
	'sales.listProductsInventory',
	'sales.listServices',
	'sales.listTransactions',
	'sales.purchaseAccountCredit',
	'sales.purchaseContract',
	'sales.purchaseGiftCard',
	'sales.returnSale',
	'sales.updatePricingOption',
	'sales.updateProductPrice',
	'sales.updateProducts',
	'sales.updateSaleDate',
	'sales.updateServices',
	'sales.validatePromoCode',
	'sites.addClientIndex',
	'sites.addPromoCode',
	'sites.deactivatePromoCode',
	'sites.getActivationCode',
	'sites.getLiabilityWaiver',
	'sites.list',
	'sites.listCategories',
	'sites.listGenders',
	'sites.listLocations',
	'sites.listMemberships',
	'sites.listMobileProviders',
	'sites.listPaymentTypes',
	'sites.listPrograms',
	'sites.listPromoCodes',
	'sites.listProspectStages',
	'sites.listRelationships',
	'sites.listResourceAvailabilities',
	'sites.listResources',
	'sites.listSessionTypes',
	'sites.updateClientIndex',
	'staff.add',
	'staff.addAvailability',
	'staff.assignSessionType',
	'staff.getImageUrl',
	'staff.getPermissions',
	'staff.list',
	'staff.listSalesReps',
	'staff.listSessionTypes',
	'staff.update',
	'staff.updatePermissions',
	'webhookSubscriptions.create',
	'webhookSubscriptions.deactivate',
	'webhookSubscriptions.get',
	'webhookSubscriptions.getMetrics',
	'webhookSubscriptions.list',
	'webhookSubscriptions.update',
] as const;

export type MindbodyOperationId = (typeof MINDBODY_OPERATION_IDS)[number];

/** Defines what sort of subtypes we want to add to this contact log type */
export type MindbodyAddContactLogTypeInput = {
	/** The contact log type’s ID. */
	Id?: number;
	/** A list of the subtype IDs used to tag this contact log type. */
	SubTypes?: Array<number>;
};

/** Item that will be applied to a promo code */
export type MindbodyApplicableItemInput = {
	/** Type of a promo code The promotional item type. Possible values are: * ServiceCategory * RevenueCategory * Supplier * Item */
	Type?: string;
	/** The promotional item ID. */
	Id?: number;
	/** The promotional item name. */
	Name?: string;
};

/** Represents a resource (staff or room) for an appointment. */
export type MindbodyAppointmentResourceInfoInput = {
	/** The unique identifier of the resource. */
	Id?: number;
	/** The type of resource (Staff or Room). */
	Type?: 'Staff' | 'Room';
};

/** Represents a client index value assigned to a client */
export type MindbodyAssignedClientIndexInput = {
	/** The index ID assigned to the client. */
	Id?: number;
	/** The index’s value ID. */
	ValueId?: number;
};

/** Request object to capture Alternative Payment information. */
export type MindbodyCheckoutAlternativePaymentInfoInput = {
	/** The type of alternative payment. Possible values are: * 997 - Indicates that this payment item is iDEAL | Wero. * 801 - Indicates that this payment item is Apple Pay. * 996 - Indicates that this payment item is Bancontact. * 802 - Indicates that this payment item is Google Pay. */
	PaymentMethodId: number;
	/** The amount to be paid */
	Amount: number;
};

export type MindbodyCheckoutAppointmentBookingRequestInput = {
	/** The ID of the staff member who is to provide the service being booked. */
	StaffId?: number;
	/** The ID of the location where the appointment is to take place. */
	LocationId?: number;
	/** The ID of the session type of this appointment. */
	SessionTypeId?: number;
	/** Contains information about the resources to be used for the appointment. */
	Resources?: Array<MindbodyResourceSlimInput>;
	/** The date and time that the appointment is to start in the business’ timezone. This value must be passed in the format yyyy-mm-ddThh:mm:ss. */
	StartDateTime?: string;
	/** The date and time that the appointment is to end in the business’ timezone. This value must be passed in the format yyyy-mm-ddThh:mm:ss. */
	EndDateTime?: string;
	/** The National Provider Identifier (NPI) of the staff member who is to provide the service. For an explanation of Provider IDs, see [Provider IDs](https://support.mindbodyonline.com/s/article/204075743-Provider-IDs?language=en_US). */
	ProviderId?: string;
};

export type MindbodyCheckoutItemInput = {
	/** The type of item. Possible values are: * Service - Indicates that this item is a pricing option. * Product - Indicates that this item is a retail product. * Package - Indicates that this item is a package. * Tip - Indicates that this item is a tip. */
	Type?: string;
	/** Contains information about the item to be purchased. See [Cart Item Metadata](https://developers.mindbodyonline.com/PublicDocumentation/V6#cart-item-metadata) for more information. */
	Metadata?: Record<string, MindbodyJsonValue>;
};

export type MindbodyCheckoutItemWrapperInput = {
	Item?: MindbodyCheckoutItemInput;
	/** Sales Notes for the product */
	SalesNotes?: string;
	/** The amount the item is discounted. This parameter is ignored for packages. */
	DiscountAmount?: number;
	/** A list of appointments to be booked then paid for by this item. This parameter applies only to pricing option items. */
	AppointmentBookingRequests?: Array<MindbodyCheckoutAppointmentBookingRequestInput>;
	/** A list of enrollment IDs that this item is to pay for. This parameter applies only to pricing option items. */
	EnrollmentIds?: Array<number>;
	/** A list of class IDs that this item is to pay for. This parameter applies only to pricing option items. */
	ClassIds?: Array<number>;
	/** A list of course IDs that this item is to pay for. This parameter applies only to pricing option items. */
	CourseIds?: Array<number>;
	/** A list of visit IDs that this item is to pay for. This parameter applies only to pricing option items. */
	VisitIds?: Array<number>;
	/** A list of appointment IDs that this item is to reconcile. */
	AppointmentIds?: Array<number>;
	/** The item’s unique ID within the cart. */
	Id?: number;
	/** The number of this item to be purchased. */
	Quantity?: number;
};

export type MindbodyCheckoutPaymentInfoInput = {
	/** The type of payment. Possible values are: * CreditCard - Indicates that this payment item is a credit card. * StoredCard - Indicates that this payment item is a credit card stored on the client’s account. * DirectDebit - Indicates that this payment item is a direct debit. * EncryptedTrackData -… */
	Type?: string;
	/** Contains information about the cart’s payments. Possible values vary according to the Type property, as below: * CreditCard Keys - amount, creditCardNumber, expMonth, expYear, cvv, billingName, billingAddress, billingCity, billingState, billingPostalCode, saveInfo, cardId * StoredCard Keys -… */
	Metadata?: Record<string, MindbodyJsonValue>;
};

/** Class Client Detail Object */
export type MindbodyClassClientDetailInput = {
	/** The RSSID of the clients to remove from the specified classes. */
	ClientIds: Array<string>;
	/** The ID of the classes that you want to remove the clients from. */
	ClassId: number;
};

/** A client credit card. */
export type MindbodyClientCreditCardInput = {
	/** The billing address for the credit card. */
	Address?: string;
	/** The ID of a card that is already stored in Mindbody's payment vault, as returned when the card was collected. Supported on `UpdateClient` only (`AddClient` rejects a request that supplies it), and only when the feature is enabled for your business or integration. <br /> When `CardId` is… */
	CardId?: string;
	/** The name of the card holder. */
	CardHolder?: string;
	/** The credit card number. Sent when adding or updating a card; left out of every answer (LastFour stays). */
	CardNumber?: string;
	/** The type of credit card, for example Visa or MasterCard. */
	CardType?: string;
	/** The city in which the billing address is located. */
	City?: string;
	/** The month in which the credit card expires. */
	ExpMonth?: string;
	/** The year in which the credit card expires. */
	ExpYear?: string;
	/** The last four digits of the credit card number. */
	LastFour?: string;
	/** The postal code where the billing address is located. */
	PostalCode?: string;
	/** The state that the billing address is located in. */
	State?: string;
};

export type MindbodyClientDocumentInput = {
	/** The name of the file to be used on the client’s documents page when it is uploaded. */
	FileName: string;
	/** The type of file or file extension. Possible values are: * pdf * jpg * jpeg * tif * tiff * png * doc * docx * bmp * txt * rtf * xlsx * xls * gif * zip * ppt * pptx * mov */
	MediaType: string;
	/** A Base64-encoded string representation of the file’s byte array. */
	Buffer: string;
};

/** A relation between two clients. */
export type MindbodyClientRelationshipInput = {
	/** The RSSID of the related client. */
	RelatedClientId?: string;
	/** The UniqueId of the related client. */
	RelatedUniqueId?: number;
	Relationship?: MindbodyRelationshipInput;
	/** The name of the relationship of the related client. */
	RelationshipName?: string;
	/** When true, the associated relationship is removed from the client’s list of relationships. This property is ignored in all other use cases. Default: *false* */
	Delete?: boolean;
};

/** A Client DTO with Suspension Information */
export type MindbodyClientSuspensionInfoInput = {
	/** When 'true', indicates that the client is suspended from booking */
	BookingSuspended?: boolean;
	/** Indicates the Date that BookingSuspension starts 'YYYY-MM-DD' */
	SuspensionStartDate?: string;
	/** Indicates the Date that BookingSuspension ends 'YYYY-MM-DD' */
	SuspensionEndDate?: string;
};

/** Represents a client's type classification. */
export type MindbodyClientTypeInput = {
	/** The unique identifier for the client type. */
	Id?: number;
	/** The display name of the client type. */
	Name?: string;
};

/** A Client DTO with Suspension Information */
export type MindbodyClientWithSuspensionInfoInput = {
	SuspensionInfo?: MindbodyClientSuspensionInfoInput;
	/** The gender of staff member with whom the client prefers to book appointments. */
	AppointmentGenderPreference?: 'None' | 'Female' | 'Male';
	/** The client’s date of birth. */
	BirthDate?: string;
	/** The client’s country. */
	Country?: string;
	/** The date the client’s profile was created and added to the business, either by the client from the online store, or by a staff member. This value always returns in the format `yyyy-mm-ddThh:mm:ss:ms`. */
	CreationDate?: string;
	/** Contains information about the custom fields used for clients in the business. */
	CustomClientFields?: Array<MindbodyCustomClientFieldValueInput>;
	ClientCreditCard?: MindbodyClientCreditCardInput;
	/** Contains the IDs of the client’s assigned ClientIndexes and ClientIndexValues. If an index is already assigned to the client, it is overwritten with the passed index value. You cannot currently remove client indexes using the Public API. Only the indexes passed in the request are returned in the… */
	ClientIndexes?: Array<MindbodyAssignedClientIndexInput>;
	/** Contains information about the relationship between two clients. This parameter does not include all of the relationships assigned to the client, only the ones passed in the request. */
	ClientRelationships?: Array<MindbodyClientRelationshipInput>;
	/** The date of the client’s first booked appointment at the business. */
	FirstAppointmentDate?: string;
	/** The date of the clients first booked class at the business. */
	FirstClassDate?: string;
	/** The client’s first name. */
	FirstName?: string;
	/** The client’s ID, as configured by the business owner. This is the client’s barcode ID if the business owner assigns barcodes to clients. This ID is used throughout the Public API for client-related Public API calls. When used in a POST `UpdateClient` request, the `Id` is used to identify the… */
	Id?: string;
	/** When `true`, indicates that the client should be marked as a company at the business.<br /> When `false`, indicates the client is an individual and does not represent a company. */
	IsCompany?: boolean;
	/** This value is set only if the business owner allows individuals to be prospects.<br /> When `true`, indicates that the client should be marked as a prospect for the business.<br /> When `false`, indicates that the client should not be marked as a prospect for the business. */
	IsProspect?: boolean;
	/** The client’s last name. */
	LastName?: string;
	Liability?: MindbodyLiabilityInput;
	/** Passing `true` sets the client’s liability information as follows: * `IsReleased` is set to `true`. * `AgreementDate` is set to the time zone of the business when the call was processed. * `ReleasedBy` is set to `null` if the call is made by the client, `0` if the call was made by the business… */
	LiabilityRelease?: boolean;
	/** The ID of the [membership icon](https://support.mindbodyonline.com/s/article/203259703-Membership-Setup-screen?language=en_US) displayed next to the client’s name, if the client has a membership on their account. */
	MembershipIcon?: number;
	/** The client’s mobile provider. */
	MobileProvider?: number;
	/** Any notes entered on the client’s account by staff members. This value should never be shown to clients unless the business owner has a specific reason for showing them. */
	Notes?: string;
	/** The client’s state. */
	State?: string;
	/** The client’s system-generated ID at the business. This value cannot be changed by business owners and is always unique across all clients at the business. This ID is not widely used in the Public API, but can be used by your application to uniquely identify clients. */
	UniqueId?: number;
	/** The UTC date and time when the client’s information was last modified. */
	LastModifiedDateTime?: string;
	/** Contains any red alert information entered by the business owner for the client. */
	RedAlert?: string;
	/** Contains any yellow alert information entered by the business owner for the client. */
	YellowAlert?: string;
	/** The client’s middle name. */
	MiddleName?: string;
	ProspectStage?: MindbodyProspectStageInput;
	/** The client’s email address. */
	Email?: string;
	/** The client’s mobile phone number. */
	MobilePhone?: string;
	/** The client’s home phone number. */
	HomePhone?: string;
	/** The client’s work phone number. */
	WorkPhone?: string;
	/** The client’s current [account balance](https://mindbody-online-support.force.com/support/s/article/203262013-Adding-account-payments-video-tutorial?language=en_US). */
	AccountBalance?: number;
	/** The first line of the client’s street address. */
	AddressLine1?: string;
	/** The second line of the client’s street address, if needed. */
	AddressLine2?: string;
	/** The client’s city. */
	City?: string;
	/** The client’s postal code. */
	PostalCode?: string;
	/** The client’s work phone extension number. */
	WorkExtension?: string;
	/** Specifies how the client was referred to the business. You can get a list of possible strings using the `GetClientReferralTypes` endpoint. */
	ReferredBy?: string;
	/** The URL of the client’s photo for the client profile. */
	PhotoUrl?: string;
	/** The name of the client’s emergency contact. */
	EmergencyContactInfoName?: string;
	/** The email address of the client’s emergency contact. */
	EmergencyContactInfoEmail?: string;
	/** The phone number of the client’s emergency contact. */
	EmergencyContactInfoPhone?: string;
	/** The client’s relationship with the emergency contact. */
	EmergencyContactInfoRelationship?: string;
	/** The gender of the client. */
	Gender?: string;
	/** The last [formula note](https://support.mindbodyonline.com/s/article/203259903-Appointments-Formula-notes?language=en_US) entered for the client. */
	LastFormulaNotes?: string;
	/** When `true`, indicates that the client’s profile is marked as active on the site.<br /> When `false`, the client’s profile is inactive. Defaults to `true` based on the assumption that if a client is currently inactive OR is to be marked inactive, this property will explicitly be mapped/set to… */
	Active?: boolean;
	/** A list of sales representatives. */
	SalesReps?: Array<MindbodySalesRepInput>;
	/** The status of the client in the business. Possible values are: * Declined * Non-Member * Active * Expired * Suspended * Terminated */
	Status?: string;
	/** The action taken. */
	Action?: 'None' | 'Added' | 'Updated' | 'Failed' | 'Removed';
	/** When `true`, indicates that the client has opted to receive general account notifications by email. This property is editable. <br />Default: **false** */
	SendAccountEmails?: boolean;
	/** When `true`, indicates that the client has opted to receive general account notifications by text message. This parameter cannot be updated by developers. If included in a request, it is ignored. */
	SendAccountTexts?: boolean;
	/** When `true`, indicates that the client has opted to receive promotional notifications by email. This property is editable. <br />Default: **false** */
	SendPromotionalEmails?: boolean;
	/** When `true`, indicates that the client has opted to receive promotional notifications by text message. This parameter cannot be updated by developers. If included in a request, it is ignored. */
	SendPromotionalTexts?: boolean;
	/** When `true`, indicates that the client has opted to receive schedule notifications by email. This property is editable. <br />Default: **false** */
	SendScheduleEmails?: boolean;
	/** When `true`, indicates that the client has opted to receive schedule notifications by text message. This parameter cannot be updated by developers. If included in a request, it is ignored. */
	SendScheduleTexts?: boolean;
	HomeLocation?: MindbodyV6LocationInput;
	/** The clients locker number. */
	LockerNumber?: string;
	ClientType?: MindbodyClientTypeInput;
};

/** Information about an individual credit card */
export type MindbodyCreditCardInfoInput = {
	CreditCardNumber?: string;
	ExpMonth?: string;
	ExpYear?: string;
	BillingName?: string;
	BillingAddress?: string;
	BillingCity?: string;
	BillingState?: string;
	BillingPostalCode?: string;
	SaveInfo?: boolean;
	/** Card Id of a stored instruments card */
	CardId?: string;
	/** CVV of the card */
	CVV?: string;
};

/** The value of a custom client field */
export type MindbodyCustomClientFieldValueInput = {
	/** The value of a specific custom field for a client. */
	Value?: string;
	/** The ID of the custom client field. */
	Id?: number;
	/** The data type of the field. */
	DataType?: string;
	/** The name of the field. */
	Name?: string;
};

/** Discount for a promo code */
export type MindbodyDiscountInput = {
	/** Type of discount percentage/amount */
	Type?: string;
	/** Amount of discount */
	Amount?: number;
};

/** Represents an add-on service for an itinerary-based appointment booking. */
export type MindbodyItineraryAddOnInput = {
	/** The unique identifier for the add-on. */
	Id?: number;
	/** The session type associated with the add-on. */
	SessionTypeId?: number;
	/** The start date and time of this add-on. If not provided, the parent appointment's start time will be used. */
	StartTime?: string;
	/** The duration of the add-on in minutes. If not provided or 0, the parent appointment's duration will be used. */
	DurationOverrideInMinutes?: number;
	/** The resources (staff and/or rooms) assigned to this add-on. If no staff resource is provided, the parent appointment's staff will be used. */
	Resources?: Array<MindbodyAppointmentResourceInfoInput>;
	/** Notes for the add-on appointment. */
	Notes?: string;
};

/** Represents a single event (service) within an itinerary-based appointment booking. */
export type MindbodyItineraryEventRequestInput = {
	/** The session type (service) associated with this event. */
	SessionTypeId?: number;
	/** The start date and time of this event. */
	StartDateTime?: string;
	/** The duration of the event in minutes. If not provided or 0, the service's default duration is used. */
	Duration?: number;
	/** Any notes specific to this event. */
	Notes?: string;
	/** When `true`, indicates that the staff member was requested specifically by the client. */
	StaffRequested?: boolean;
	/** The ID of the staff member for this event. Optional if using waitlist or if staff assignment is flexible. */
	StaffId?: number;
	/** A list of resource IDs (rooms, equipment) to associate with this event. */
	ResourceIds?: Array<number>;
	/** A list of add-on services attached to this event. */
	AddOns?: Array<MindbodyItineraryAddOnInput>;
};

export type MindbodyLiabilityInput = {
	/** The date and time at which the client agreed to the liability waiver for the business. */
	AgreementDate?: string;
	/** The client’s liability release status.<br /> When `true`, indicates that the client has agreed to the liability release for the business.<br /> When `false`, indicates that the client has not agreed to the liability release for the business. */
	IsReleased?: boolean;
	/** An ID indicating who released liability for the client. If the client agreed to the liability waiver by signing into an account online, this value is `null`. If a staff member marked the waiver as signed on behalf of the client, it is the staff member’s ID. `0` indicates that the business owner… */
	ReleasedBy?: number;
};

export type MindbodyProspectStageInput = {
	/** When `true`, indicates that the client is a prospect at the business and has not yet purchased any of the business pricing options. When `false`, indicates that the client has already purchased at least one pricing option from the business. */
	Active?: boolean;
	/** A description of the prospect stage. */
	Description?: string;
	/** The ID of the prospect stage assigned to the client. */
	Id?: number;
};

/** Jim is a RelationshipName1 of John. John is a RelationshipName2 of Jim. */
export type MindbodyRelationshipInput = {
	/** The ID of the relationship. */
	Id?: number;
	/** The name of the first relationship. */
	RelationshipName1?: string;
	/** The name of the second relationship. */
	RelationshipName2?: string;
};

/** Contains information about resources, such as rooms. */
export type MindbodyResourceSlimInput = {
	/** The ID of the resource being used for this appointment. */
	Id?: number;
	/** The name of the resource being used for this appointment. */
	Name?: string;
};

export type MindbodySalesRepInput = {
	/** The first name of the sales representative. */
	FirstName?: string;
	/** The staff ID of the sales representative. */
	Id?: number;
	/** The last name of the sales representative. */
	LastName?: string;
	/** This value is the number that identifies the type of sales representative assigned to this client. One to six types of sales representatives can be assigned to a client at any given time, depending on site settings. */
	SalesRepNumber?: number;
	/** A list of the different types of sales representative functions assigned to this staff member. */
	SalesRepNumbers?: Array<number>;
};

export type MindbodyStoredCardInfoInput = {
	LastFour?: string;
};

export type MindbodyUpdateContactLogCommentInput = {
	/** The ID of the contact log comment to be updated. Pass a value of `0` to add a new comment to the contact log. */
	Id?: number;
	/** The new text for the comment. */
	Text?: string;
};

export type MindbodyUpdateContactLogTypeInput = {
	/** The ID of the contact log type to update the subtypes of. */
	Id?: number;
	/** The subtype IDs that are to be added to the contact log. */
	SubTypes?: Array<number>;
};

/** Update Product Request Model */
export type MindbodyUpdateProductRequestInput = {
	/** The unique ID of the product variant, for example, a particular size and color combination. */
	BarcodeId?: string;
	/** The price of the product. */
	Price?: number;
	/** The online price of the product. */
	OnlinePrice?: number;
};

/** This class represents the request parameters for the update service API */
export type MindbodyUpdateServiceRequestInput = {
	/** The barcode ID of the pricing option. */
	BarcodeId?: string;
	/** The cost of the pricing option when sold at a physical location. */
	Price?: number;
	/** The cost of the pricing option when sold online. */
	OnlinePrice?: number;
	/** When true, propagates the new Price to all preexisting contract templates that reference this pricing option and recalculates their autopay totals. Requires the EditPricingOptionPrice staff permission. */
	UpdateContractPrices?: boolean;
	/** When true (and UpdateContractPrices is also true), updates pending EFT schedule amounts for this product on or after AutopayUpdateFromDate. Month-to-month contract schedules are excluded from this update. */
	UpdateAutopayPrices?: boolean;
	/** The earliest schedule date from which EFT amounts should be updated. Required when UpdateAutopayPrices is true. Must be a present or future date. */
	AutopayUpdateFromDate?: string;
};

/** Definition of a location amenity */
export type MindbodyV6AmenityInput = {
	/** The ID number of the amenity. */
	Id?: number;
	/** The name of the amenity, for example, food or lockers. */
	Name?: string;
};

export type MindbodyV6LocationInput = {
	/** A list of URLs of any images associated with this location. */
	AdditionalImageURLs?: Array<string>;
	/** The first line of the location’s street address. */
	Address?: string;
	/** A second address line for the location’s street address, if needed. */
	Address2?: string;
	/** A list of strings representing amenities available at the location. */
	Amenities?: Array<MindbodyV6AmenityInput>;
	/** The business description for the location, as configured by the business owner. */
	BusinessDescription?: string;
	/** The location’s city. */
	City?: string;
	/** A description of the location. */
	Description?: string;
	/** When `true`, indicates that classes are held at this location.<br /> When `false`, Indicates that classes are not held at this location. */
	HasClasses?: boolean;
	/** The ID assigned to this location. */
	Id?: number;
	/** The location’s latitude. */
	Latitude?: number;
	/** The location’s longitude. */
	Longitude?: number;
	/** The name of this location. */
	Name?: string;
	/** The location’s phone number. */
	Phone?: string;
	/** The location’s phone extension. */
	PhoneExtension?: string;
	/** The location’s postal code. */
	PostalCode?: string;
	/** The ID number assigned to this location. */
	SiteID?: number;
	/** The location’s state or province code. */
	StateProvCode?: string;
	/** A decimal representation of the location’s first tax rate. Tax properties are provided to apply all taxes to the purchase price that the purchase is subject to. Use as many tax properties as needed to represent all the taxes that apply in the location. Enter a decimal number that represents the… */
	Tax1?: number;
	/** A decimal representation of the location’s second tax rate. See the example in the description of Tax1. */
	Tax2?: number;
	/** A decimal representation of the location’s third tax rate. See the example in the description of Tax1. */
	Tax3?: number;
	/** A decimal representation of the location’s fourth tax rate. See the example in the description of Tax1. */
	Tax4?: number;
	/** A decimal representation of the location’s fifth tax rate. See the example in the description of Tax1. */
	Tax5?: number;
	/** The number of reviews that clients have left for this location. */
	TotalNumberOfRatings?: number;
	/** The average rating for the location, out of five stars. */
	AverageRating?: number;
	/** The number of distinct introductory pricing options available for purchase at this location. */
	TotalNumberOfDeals?: number;
};

/** A product and quantity. */
export type MindbodyValidatePromoCodeRequestItemInput = {
	/** A service or product ID. Package IDs aren't accepted: send each service. */
	ProductId: number;
	/** Defaults to 1. */
	Quantity?: number;
};

export type MindbodyAcceptLiabilityWaiverResponse = {
	Client?: MindbodyLiabilityWaiverClient | null;
};

export type MindbodyAddAppointmentAddOnResponse = {
	/** This is the id of the main appointment we added on to */
	AppointmentId?: number | null;
	/** This is the id for the newly created add-on appointment */
	AddOnAppointmentId?: number | null;
};

export type MindbodyAddAppointmentResponse = {
	Appointment?: MindbodyV6Appointment | null;
	/** Contains information about the itinerary appointment. Only present if the request was made using the itinerary model. */
	Itinerary?: Array<MindbodyItineraryEvent> | null;
};

export type MindbodyAddArrivalResponse = {
	/** When `true`, indicates that the arrival was added to the database. */
	ArrivalAdded?: boolean | null;
	ClientService?: MindbodyClientService | null;
};

/** Add Availabilities Response Model */
export type MindbodyAddAvailabilitiesResponse = {
	/** Contains information about the staff. */
	StaffMembers?: Array<MindbodyStaff> | null;
	/** Contains information about the error. */
	Errors?: Array<MindbodyApiError> | null;
};

export type MindbodyAddClientDirectDebitInfoResponse = {
	/** The ID of the client being updated */
	ClientId?: string | null;
	/** The name on the bank account being added */
	NameOnAccount?: string | null;
	/** The routing number of the bank account being added */
	RoutingNumber?: string | null;
	/** The bank account number */
	AccountNumber?: string | null;
	/** The account type. Possible values: * Checking * Savings */
	AccountType?: string | null;
};

export type MindbodyAddClientResponse = {
	Client?: MindbodyClient | null;
	/** The overall status of the operation. "Success" indicates the client was created and all non-critical operations completed successfully. "PartialSuccess" indicates the client was created but one or more non-critical operations failed. When status is "PartialSuccess", retry only the failed… */
	Status?: string | null;
	/** List of errors from non-critical operations that failed. Only populated when Status is "PartialSuccess". Each error includes the operation name and a message suitable for logging or retry decisions. */
	Errors?: Array<MindbodyOperationErrorResponse> | null;
};

export type MindbodyAddClientToClassResponse = {
	Visit?: MindbodyAddClientToClassVisit | null;
};

export type MindbodyAddClientToClassVisit = {
	/** The appointment’s ID. */
	AppointmentId?: number | null;
	/** The gender of staff member with whom the client prefers to book appointments. */
	AppointmentGenderPreference?: string | null;
	/** The status of the appointment. */
	AppointmentStatus?: string | null;
	/** The class ID that was used to retrieve the visits. */
	ClassId?: number | null;
	/** The ID of the client associated with the visit. */
	ClientId?: string | null;
	/** The time this class is scheduled to start. */
	StartDateTime?: string | null;
	/** The date and time the visit ends. The Public API returns UTC dates and times. For example, a class that occurs on June 25th, 2018 at 2:15PM (EST) appears as “2018-06-25T19:15:00Z” because EST is five hours behind UTC. Date time pairs always return in the format YYYY-MM-DDTHH:mm:ssZ. */
	EndDateTime?: string | null;
	/** The ID of the visit. */
	Id?: number | null;
	/** When included in the request, only records modified on or after the specified `LastModifiedDate` are included in the response. The Public API returns UTC dates and times. For example, a class that occurs on June 25th, 2018 at 2:15PM (EST) appears as “2018-06-25T19:15:00Z” because EST is five… */
	LastModifiedDateTime?: string | null;
	/** When `true`, indicates that the class has been `LateCancelled`.<br /> When `false`, indicates that the class has not been `LateCancelled`. */
	LateCancelled?: boolean | null;
	/** The ID of the location where the visit took place or is to take place. */
	LocationId?: number | null;
	/** When `true`, the client can make up this session and a session is not deducted from the pricing option that was used to sign the client into the enrollment. When the client has the make-up session, a session is automatically removed from a pricing option that matches the service category of the… */
	MakeUp?: boolean | null;
	/** The name of the class. */
	Name?: string | null;
	/** The ID of the client's pricing option applied to the class visit. */
	ServiceId?: number | null;
	/** The name of the pricing option applied to the class visit. */
	ServiceName?: string | null;
	/** The business' ID of the type of pricing option used to pay for the class visit. */
	ProductId?: number | null;
	/** When `true`, indicates that the client has been signed in.<br /> When `false`, indicates that the client has not been signed in. */
	SignedIn?: boolean | null;
	/** The ID of the staff member who is teaching the class. */
	StaffId?: number | null;
	/** When `true`, indicates that the client signed up online.<br /> When `false`, indicates that the client was signed up by a staff member. */
	WebSignup?: boolean | null;
	/** The action taken. */
	Action?: string | null;
	/** When `true`, indicates that the client is paying for the visit using a pricing option from one of their associated cross-regional profiles. */
	CrossRegionalBookingPerformed?: boolean | null;
	/** The ID of the business from which cross-regional payment is applied. */
	SiteId?: number | null;
	/** When this value is not null, it indicates that the client is on the waiting list for the requested class. The only additional fields that are populated when this is not null are: * ClassId * ClientId You can call GET WaitlistEntries using `WaitlistEntryId` to obtain more data about this waiting… */
	WaitlistEntryId?: number | null;
};

export type MindbodyAddOnSmall = {
	/** The unique ID of the appointment add on. */
	Id?: number | null;
	/** The Name of the appointment add on. */
	Name?: string | null;
	/** The unique ID of the staff on appointment. */
	StaffId?: number | null;
	/** The ID of the session type of this appointment. */
	TypeId?: number | null;
};

export type MindbodyAddPromoCodeResponse = {
	PromoCode?: MindbodyPromoCode | null;
};

export type MindbodyAddSiteClientIndexResponse = {
	/** ID of the client index. */
	ClientIndexID?: number | null;
	/** The name of the client index. */
	ClientIndexName?: string | null;
	/** Indicates if Client Index is Active */
	Active?: boolean | null;
	/** Indicates if Client Index is shown on a new client profile */
	ShowOnNewClient?: boolean | null;
	/** Indicates if Client Index is shown on Enrollement Roster */
	ShowOnEnrollmentRoster?: boolean | null;
	/** Indicates if Client Index can be edited on Enrollement Roster */
	EditOnEnrollmentRoster?: boolean | null;
	/** Indicates sort order */
	SortOrder?: number | null;
	/** Indicates if Client Index is shown in consumer mode. */
	ShowInConsumerMode?: boolean | null;
	/** Indicates if the index is required when creating profiles in consumer mode. */
	RequiredConsumerMode?: boolean | null;
	/** Indicates if the index is required when creating profiles in business mode. */
	RequiredBizMode?: boolean | null;
};

export type MindbodyAddStaffResponse = {
	Staff?: MindbodyV6Staff | null;
};

/** DTO object for alternative payment methods. */
export type MindbodyAlternativePaymentMethod = {
	/** The ID of the alternative payment method. */
	Id?: number | null;
	/** The name of the alternative payment method. */
	Name?: string | null;
};

/** A specific amenity at a location */
export type MindbodyAmenity = {
	/** The identifying ID of the amenity. */
	Id?: number | null;
	/** The name of the amenity (e.g. "Lockers" or "Food/Drink"). */
	Name?: string | null;
};

export type MindbodyApiError = {
	/** The text of the message. Each message is specific to the error that caused it. For example, if the the error type is `InvalidFileFormat`, the message could say "The photo you attempted to upload is not a supported file type." */
	Message?: string | null;
	/** The type of error that occurred, for example, `ClientNotFound` or `InvalidClassId`. */
	Code?: string | null;
	/** An optional reason code that provides additional context for the error. For example, when Code is "ClassRequiresPayment", ReasonCode may be "UnpaidLimitExceeded" to indicate the booking failed because the client exceeded their unpaid booking limit. This field is only present for specific error… */
	ReasonCode?: string | null;
};

/** Item that will be applied to a promo code */
export type MindbodyApplicableItem = {
	/** Type of a promo code The promotional item type. Possible values are: * ServiceCategory * RevenueCategory * Supplier * Item */
	Type?: string | null;
	/** The promotional item ID. */
	Id?: number | null;
	/** The promotional item name. */
	Name?: string | null;
};

/** An appointment */
export type MindbodyAppointment = {
	/** Prefered gender of appointment. */
	GenderPreference?: string | null;
	/** Duration of appointment. */
	Duration?: number | null;
	/** If a user has Complementary and Alternative Medicine features enabled, this will allow a Provider ID to be assigned to an appointment. */
	ProviderId?: string | null;
	/** The unique ID of the appointment. */
	Id?: number | null;
	/** The status of this appointment. */
	Status?: string | null;
	/** The date and time the appointment will start. */
	StartDateTime?: string | null;
	/** The date and time the appointment will end. */
	EndDateTime?: string | null;
	/** The appointment notes. */
	Notes?: string | null;
	/** Optional external key for api partners. */
	PartnerExternalId?: string | null;
	/** Whether the staff member was requested specifically by the client. */
	StaffRequested?: boolean | null;
	/** The ID of the program this appointment belongs to. */
	ProgramId?: number | null;
	/** The ID of the appointment waitlist. */
	WaitlistEntryId?: number | null;
	/** The ID of the session type of this appointment. */
	SessionTypeId?: number | null;
	/** The ID of the location where this appointment will take place. */
	LocationId?: number | null;
	/** The ID of the staff member instructing this appointment. */
	StaffId?: number | null;
	/** The RSSID of the client booked for this appointment. */
	ClientId?: string | null;
	/** Whether this is the client's first appointment at the site. */
	FirstAppointment?: boolean | null;
	/** The ID of the pass on the client's account that is paying for this appointment. */
	ClientServiceId?: number | null;
	/** The resources this appointment is using. */
	Resources?: Array<MindbodyResource> | null;
	/** The Add-Ons Associated with this appointment */
	AddOns?: Array<MindbodyAddOnSmall> | null;
	/** Whether to add appointment to waitlist. */
	IsWaitlist?: boolean | null;
	/** Online Description associated with the appointment */
	OnlineDescription?: string | null;
};

export type MindbodyAppointmentAddOn = {
	/** The ID of this add-on. */
	Id?: number | null;
	/** The name of this add-on. */
	Name?: string | null;
	/** The number of sessions that this add-on deducts from the pricing option used to pay for this add-on. */
	NumDeducted?: number | null;
	/** This ID of this add-on’s category. */
	CategoryId?: number | null;
	/** The name of this add-on’s category. */
	Category?: string | null;
};

/** An appointment option name/value pair */
export type MindbodyAppointmentOption = {
	/** The name displayed for this appointment option. */
	DisplayName?: string | null;
	/** The name given to this option. */
	Name?: string | null;
	/** The value of the option. */
	Value?: string | null;
	/** The data type of the option value. */
	Type?: string | null;
};

export type MindbodyAppointmentStaff = {
	Id?: number | null;
	FirstName?: string | null;
	LastName?: string | null;
	DisplayName?: string | null;
};

export type MindbodyAssignStaffSessionTypeResponse = {
	/** Staff member assigned to the session type */
	StaffId?: number | null;
	/** The session type the staff member is assigned to */
	SessionTypeId?: number | null;
	/** The pay rate type name Can be: "Flat", "Percent", or "No Pay" */
	PayRateType?: string | null;
	/** The pay rate amount. It is interpreted based on the value of PayRateTypeId */
	PayRateAmount?: number | null;
	/** The staff specific amount of time that a session of this type typically lasts. */
	TimeLength?: number | null;
	/** Prep time in minutes */
	PrepTime?: number | null;
	/** Finish time in minutes */
	FinishTime?: number | null;
	/** Whether this association is active */
	Active?: boolean | null;
};

/** Represents a client index value assigned to a client */
export type MindbodyAssignedClientIndex = {
	/** The index ID assigned to the client. */
	Id?: number | null;
	/** The index’s value ID. */
	ValueId?: number | null;
};

export type MindbodyAutopaySchedule = {
	/** Defines how often clients are charged. Possible values are: * SetNumberOfAutopays * MonthToMonth */
	FrequencyType?: string | null;
	/** The interval of AutoPay frequency, combined with `FrequencyTimeUnit`. This value is null if `FrequencyType` is `MonthToMonth`. */
	FrequencyValue?: number | null;
	/** Defines the time unit that sets how often to run the AutoPay, combined with `FrequencyValue`. This value is null if `FrequencyType` is `MonthToMonth`. Possible values are: * Weekly * Monthly * Yearly */
	FrequencyTimeUnit?: string | null;
};

/** The availability of a specific staff */
export type MindbodyAvailability = {
	/** Id of the availability */
	Id?: number | null;
	Staff?: MindbodyStaff | null;
	SessionType?: MindbodySessionType | null;
	/** Availabilities program list. */
	Programs?: Array<MindbodyProgram> | null;
	/** Availabilities start date and time. */
	StartDateTime?: string | null;
	/** Availabilities end date and time. */
	EndDateTime?: string | null;
	/** Availabilities bookable end date and time. */
	BookableEndDateTime?: string | null;
	Location?: MindbodyLocation | null;
	/** Appointment prep time */
	PrepTime?: number | null;
	/** Appointment finish time */
	FinishTime?: number | null;
	IsMasked?: boolean | null;
	ShowPublic?: boolean | null;
	/** List of resource availabilities that can be booked with this session type. */
	ResourceAvailabilities?: Array<MindbodyResourceAvailability> | null;
};

/** The booking window for registration */
export type MindbodyBookingWindow = {
	/** Date and time that the booking window opens; that is, the first day of sales. */
	StartDateTime?: string | null;
	/** Date and time that the booking window closes; that is, the last day of sales. */
	EndDateTime?: string | null;
	/** The time that the booking window opens; that is, the time that the store opens. */
	DailyStartTime?: string | null;
	/** The time that the booking window closes; that is, the time that the store closes. */
	DailyEndTime?: string | null;
};

export type MindbodyCancelSingleClassResponse = {
	Class?: MindbodyClass | null;
};

export type MindbodyCartItem = {
	Item?: MindbodyItemBase | null;
	/** Sales Notes for the Product Purcahsed */
	SalesNotes?: string | null;
	/** The amount of the discount applied to the item. */
	DiscountAmount?: number | null;
	/** The IDs of the booked classes, enrollments, or courses that were reconciled by this cart item. This list is only returned if a valid visit ID was passed in the request’s `VisitIds` list. */
	VisitIds?: Array<number> | null;
	/** Gets or sets the item. */
	AppointmentIds?: Array<number> | null;
	/** The IDs of the appointments that were reconciled by this cart item. This list is only returned if a valid appointment ID was passed in the request’s `AppointmentIds` list. */
	Appointments?: Array<MindbodyV6Appointment> | null;
	/** The item’s ID in the current cart. */
	Id?: number | null;
	/** The quantity of the item being purchased. */
	Quantity?: number | null;
};

export type MindbodyCategory = {
	/** The category Id used for api calls. */
	Id?: number | null;
	/** Category Name */
	CategoryName?: string | null;
	/** Category Description */
	Description?: string | null;
	/** Category service */
	Service?: boolean | null;
	/** Check if Category is active. */
	Active?: boolean | null;
	/** Check if Category is of primary type. */
	IsPrimary?: boolean | null;
	/** Check if Category is of secondary type. */
	IsSecondary?: boolean | null;
	/** Category Created DateTime UTC */
	CreatedDateTimeUTC?: string | null;
	/** Category Modified DateTime UTC */
	ModifiedDateTimeUTC?: string | null;
	/** Contains the SubCategory objects, each of which describes the subcategories for a category. */
	SubCategories?: Array<MindbodySubCategory> | null;
	/** Get total number of rows */
	TotalCount?: number | null;
};

/** The API Response model for Checkout Shopping Cart APIs */
export type MindbodyCheckoutShoppingCartResponse = {
	ShoppingCart?: MindbodyShoppingCart | null;
	/** Contains information about the classes. */
	Classes?: Array<MindbodyClass> | null;
	/** Contains information about the appointments. */
	Appointments?: Array<MindbodyV6Appointment> | null;
	/** Contains information about enrollment class schedules. */
	Enrollments?: Array<MindbodyClassSchedule> | null;
};

/** Represents a single class instance. The class meets at the start time, goes until the end time. */
export type MindbodyClass = {
	/** The ID used to retrieve the class schedule for the desired class. */
	ClassScheduleId?: number | null;
	/** Contains information about visits. */
	Visits?: Array<MindbodyVisit> | null;
	/** Contains information about clients. */
	Clients?: Array<MindbodyClient> | null;
	Location?: MindbodyV6Location | null;
	Resource?: MindbodyResourceSlim | null;
	/** The maximum number of clients allowed in the class. */
	MaxCapacity?: number | null;
	/** The maximum number of clients allowed to sign up online for the class. */
	WebCapacity?: number | null;
	/** The total number of clients booked in the class. */
	TotalBooked?: number | null;
	/** The total number of clients signed into the class. */
	TotalSignedIn?: number | null;
	/** The total number of booked clients on the waiting list for the class. */
	TotalBookedWaitlist?: number | null;
	/** The total number of clients who signed up online for the class. */
	WebBooked?: number | null;
	/** The ID of the semester that the class is a part of, if any. */
	SemesterId?: number | null;
	/** When `true`, indicates that the class has been cancelled.<br /> When `false`, indicates that the class has not been cancelled. */
	IsCanceled?: boolean | null;
	/** When `true`, indicates that the class is being taught by a substitute teacher.<br /> When `false`, indicates that the class is being taught by its regular teacher. */
	Substitute?: boolean | null;
	/** When `true`, indicates that the class is shown to clients when in consumer mode.<br /> When `false`, indicates that the class is not shown to clients when in consumer mode. */
	Active?: boolean | null;
	/** When `true`, indicates that the clients can be placed on a waiting list for the class.<br /> When `false`, indicates that the clients cannot be placed on a waiting list for the class. */
	IsWaitlistAvailable?: boolean | null;
	/** When `true`, indicates that the client with the given `ClientId` is enrolled in this class.<br /> When `false`, indicates that the client with the given `ClientId` is not enrolled in this class. */
	IsEnrolled?: boolean | null;
	/** When `true`, indicates that this class is hidden when cancelled.<br /> When `false`, indicates that this class is not hidden when cancelled. */
	HideCancel?: boolean | null;
	/** The unique identifier for the class. */
	Id?: number | null;
	/** When `true`, indicates that the client with the given client ID can book this class.<br /> When `false`, indicates that the client with the given client ID cannot book this class. */
	IsAvailable?: boolean | null;
	/** The time this class is scheduled to start. */
	StartDateTime?: string | null;
	/** The time this class is scheduled to end. */
	EndDateTime?: string | null;
	/** The last time this class was modified. */
	LastModifiedDateTime?: string | null;
	ClassDescription?: MindbodyClassDescription | null;
	Staff?: MindbodyV6Staff | null;
	BookingWindow?: MindbodyBookingWindow | null;
	/** Contains the booking’s payment status. */
	BookingStatus?: string | null;
	/** The maximum number allowed on the waiting list for the class. */
	WaitListSize?: number | null;
	/** Notes for the class */
	ClassNotes?: string | null;
	/** The class instance theme name.<br /> The theme name is free optional custom name suffix which can be added to highlight the class instance. */
	ThemeName?: string | null;
};

/** Represents a class definition. The class meets at the start time, goes until the end time. */
export type MindbodyClassDescription = {
	/** When `true`, indicates that the business can assign this class description to new class schedules.<br /> When `false`, indicates that the business cannot assign this class description to new class schedules. */
	Active?: boolean | null;
	/** The long version of the class description. */
	Description?: string | null;
	/** The class description's ID. */
	Id?: number | null;
	/** The class description's image URL, if any. If it does not exist, nothing is returned. */
	ImageURL?: string | null;
	/** The date this class description was last modified. */
	LastUpdated?: string | null;
	Level?: MindbodyLevel | null;
	/** The name of this class description. */
	Name?: string | null;
	/** Any notes about the class description. */
	Notes?: string | null;
	/** Any prerequisites for the class. */
	Prereq?: string | null;
	Program?: MindbodyV6Program | null;
	SessionType?: MindbodyV6SessionType | null;
	/** The category of this class description. */
	Category?: string | null;
	/** The category ID of this class description. */
	CategoryId?: number | null;
	/** The subcategory of this class description. */
	Subcategory?: string | null;
	/** The subcategory ID of this class description. */
	SubcategoryId?: number | null;
};

/** Represents a single class instance. The class meets at the start time, goes until the end time. */
export type MindbodyClassSchedule = {
	/** Contains information about a class. */
	Classes?: Array<MindbodyClass> | null;
	/** Contains information about clients. */
	Clients?: Array<MindbodyClient> | null;
	Course?: MindbodyCourse | null;
	/** The semester ID for the enrollment (if any). */
	SemesterId?: number | null;
	/** When `true`, indicates that the class schedule or enrollment shows in consumer mode, has not started yet, and there is room in each of its classes. A class schedule or enrollment that allows open or date-forward enrollment is instead `true` while it still has classes remaining and an upcoming… */
	IsAvailable?: boolean | null;
	/** The unique ID of the class schedule. */
	Id?: number | null;
	ClassDescription?: MindbodyClassDescription | null;
	/** When `true`, indicates that this schedule occurs on Sundays. */
	DaySunday?: boolean | null;
	/** When `true`, indicates that this schedule occurs on Mondays. */
	DayMonday?: boolean | null;
	/** When `true`, indicates that this schedule occurs on Tuesdays. */
	DayTuesday?: boolean | null;
	/** When `true`, indicates that this schedule occurs on Wednesdays. */
	DayWednesday?: boolean | null;
	/** When `true`, indicates that this schedule occurs on Thursdays. */
	DayThursday?: boolean | null;
	/** When `true`, indicates that this schedule occurs on Fridays. */
	DayFriday?: boolean | null;
	/** When `true`, indicates that this schedule occurs on Saturdays. */
	DaySaturday?: boolean | null;
	/** When `true`, indicates that the enrollment allows booking after the enrollment has started. */
	AllowOpenEnrollment?: boolean | null;
	/** When `true`, indicates that this the enrollment shows in consumer mode, the enrollment has not started yet, and there is room in each class of the enrollment. */
	AllowDateForwardEnrollment?: boolean | null;
	/** The time this class schedule starts. */
	StartTime?: string | null;
	/** The time this class schedule ends. */
	EndTime?: string | null;
	/** The date this class schedule starts. */
	StartDate?: string | null;
	/** The date this class schedule ends. */
	EndDate?: string | null;
	Staff?: MindbodyV6Staff | null;
	Location?: MindbodyV6Location | null;
	/** The class schedule recurrence type. */
	FrequencyType?: string | null;
	/** The interval between class schedule occurencies. */
	FrequencyInterval?: number | null;
};

/** The Client. */
export type MindbodyClient = {
	/** The gender of staff member with whom the client prefers to book appointments. */
	AppointmentGenderPreference?: string | null;
	/** The client’s date of birth. */
	BirthDate?: string | null;
	/** The client’s country. */
	Country?: string | null;
	/** The date the client’s profile was created and added to the business, either by the client from the online store, or by a staff member. This value always returns in the format `yyyy-mm-ddThh:mm:ss:ms`. */
	CreationDate?: string | null;
	/** Contains information about the custom fields used for clients in the business. */
	CustomClientFields?: Array<MindbodyCustomClientFieldValue> | null;
	ClientCreditCard?: MindbodyClientCreditCard | null;
	/** Contains the IDs of the client’s assigned ClientIndexes and ClientIndexValues. If an index is already assigned to the client, it is overwritten with the passed index value. You cannot currently remove client indexes using the Public API. Only the indexes passed in the request are returned in the… */
	ClientIndexes?: Array<MindbodyAssignedClientIndex> | null;
	/** Contains information about the relationship between two clients. This parameter does not include all of the relationships assigned to the client, only the ones passed in the request. */
	ClientRelationships?: Array<MindbodyClientRelationship> | null;
	/** The date of the client’s first booked appointment at the business. */
	FirstAppointmentDate?: string | null;
	/** The date of the clients first booked class at the business. */
	FirstClassDate?: string | null;
	/** The client’s first name. */
	FirstName?: string | null;
	/** The client’s ID, as configured by the business owner. This is the client’s barcode ID if the business owner assigns barcodes to clients. This ID is used throughout the Public API for client-related Public API calls. When used in a POST `UpdateClient` request, the `Id` is used to identify the… */
	Id?: string | null;
	/** When `true`, indicates that the client should be marked as a company at the business.<br /> When `false`, indicates the client is an individual and does not represent a company. */
	IsCompany?: boolean | null;
	/** This value is set only if the business owner allows individuals to be prospects.<br /> When `true`, indicates that the client should be marked as a prospect for the business.<br /> When `false`, indicates that the client should not be marked as a prospect for the business. */
	IsProspect?: boolean | null;
	/** The client’s last name. */
	LastName?: string | null;
	Liability?: MindbodyLiability | null;
	/** Passing `true` sets the client’s liability information as follows: * `IsReleased` is set to `true`. * `AgreementDate` is set to the time zone of the business when the call was processed. * `ReleasedBy` is set to `null` if the call is made by the client, `0` if the call was made by the business… */
	LiabilityRelease?: boolean | null;
	/** The ID of the [membership icon](https://support.mindbodyonline.com/s/article/203259703-Membership-Setup-screen?language=en_US) displayed next to the client’s name, if the client has a membership on their account. */
	MembershipIcon?: number | null;
	/** The client’s mobile provider. */
	MobileProvider?: number | null;
	/** Any notes entered on the client’s account by staff members. This value should never be shown to clients unless the business owner has a specific reason for showing them. */
	Notes?: string | null;
	/** The client’s state. */
	State?: string | null;
	/** The client’s system-generated ID at the business. This value cannot be changed by business owners and is always unique across all clients at the business. This ID is not widely used in the Public API, but can be used by your application to uniquely identify clients. */
	UniqueId?: number | null;
	/** The UTC date and time when the client’s information was last modified. */
	LastModifiedDateTime?: string | null;
	/** Contains any red alert information entered by the business owner for the client. */
	RedAlert?: string | null;
	/** Contains any yellow alert information entered by the business owner for the client. */
	YellowAlert?: string | null;
	/** The client’s middle name. */
	MiddleName?: string | null;
	ProspectStage?: MindbodyProspectStage | null;
	/** The client’s email address. */
	Email?: string | null;
	/** The client’s mobile phone number. */
	MobilePhone?: string | null;
	/** The client’s home phone number. */
	HomePhone?: string | null;
	/** The client’s work phone number. */
	WorkPhone?: string | null;
	/** The client’s current [account balance](https://mindbody-online-support.force.com/support/s/article/203262013-Adding-account-payments-video-tutorial?language=en_US). */
	AccountBalance?: number | null;
	/** The first line of the client’s street address. */
	AddressLine1?: string | null;
	/** The second line of the client’s street address, if needed. */
	AddressLine2?: string | null;
	/** The client’s city. */
	City?: string | null;
	/** The client’s postal code. */
	PostalCode?: string | null;
	/** The client’s work phone extension number. */
	WorkExtension?: string | null;
	/** Specifies how the client was referred to the business. You can get a list of possible strings using the `GetClientReferralTypes` endpoint. */
	ReferredBy?: string | null;
	/** The URL of the client’s photo for the client profile. */
	PhotoUrl?: string | null;
	/** The name of the client’s emergency contact. */
	EmergencyContactInfoName?: string | null;
	/** The email address of the client’s emergency contact. */
	EmergencyContactInfoEmail?: string | null;
	/** The phone number of the client’s emergency contact. */
	EmergencyContactInfoPhone?: string | null;
	/** The client’s relationship with the emergency contact. */
	EmergencyContactInfoRelationship?: string | null;
	/** The gender of the client. */
	Gender?: string | null;
	/** The last [formula note](https://support.mindbodyonline.com/s/article/203259903-Appointments-Formula-notes?language=en_US) entered for the client. */
	LastFormulaNotes?: string | null;
	/** When `true`, indicates that the client’s profile is marked as active on the site.<br /> When `false`, the client’s profile is inactive. Defaults to `true` based on the assumption that if a client is currently inactive OR is to be marked inactive, this property will explicitly be mapped/set to… */
	Active?: boolean | null;
	/** A list of sales representatives. */
	SalesReps?: Array<MindbodySalesRep> | null;
	/** The status of the client in the business. Possible values are: * Declined * Non-Member * Active * Expired * Suspended * Terminated */
	Status?: string | null;
	/** The action taken. */
	Action?: string | null;
	/** When `true`, indicates that the client has opted to receive general account notifications by email. This property is editable. <br />Default: **false** */
	SendAccountEmails?: boolean | null;
	/** When `true`, indicates that the client has opted to receive general account notifications by text message. This parameter cannot be updated by developers. If included in a request, it is ignored. */
	SendAccountTexts?: boolean | null;
	/** When `true`, indicates that the client has opted to receive promotional notifications by email. This property is editable. <br />Default: **false** */
	SendPromotionalEmails?: boolean | null;
	/** When `true`, indicates that the client has opted to receive promotional notifications by text message. This parameter cannot be updated by developers. If included in a request, it is ignored. */
	SendPromotionalTexts?: boolean | null;
	/** When `true`, indicates that the client has opted to receive schedule notifications by email. This property is editable. <br />Default: **false** */
	SendScheduleEmails?: boolean | null;
	/** When `true`, indicates that the client has opted to receive schedule notifications by text message. This parameter cannot be updated by developers. If included in a request, it is ignored. */
	SendScheduleTexts?: boolean | null;
	HomeLocation?: MindbodyV6Location | null;
	/** The clients locker number. */
	LockerNumber?: string | null;
	ClientType?: MindbodyClientType | null;
};

export type MindbodyClientArrival = {
	/** Arrival program id */
	ArrivalProgramID?: number | null;
	/** Arrival program name */
	ArrivalProgramName?: string | null;
	/** Property to check client can access arrival service. */
	CanAccess?: boolean | null;
	/** List of locations where arrival service can availed */
	LocationsIDs?: Array<number> | null;
};

/** A client contract. */
export type MindbodyClientContract = {
	/** The ID of the client who holds the contract. */
	PayerClientId?: number | null;
	/** The date on which the contract was signed. */
	AgreementDate?: string | null;
	/** The status of the client’s autopay. */
	AutopayStatus?: string | null;
	/** Determines if the contract is auto-renewing. */
	AutoRenewing?: boolean | null;
	/** The amount of the first autopay transaction. */
	FirstAutoPay?: number | null;
	/** The amount of the last autopay transaction. */
	LastAutoPay?: number | null;
	/** The amount of the normal recurring autopay transaction. */
	NormalAutoPay?: number | null;
	/** Indicates if the contract renews on a month-to-month basis. */
	IsMonthToMonth?: boolean | null;
	/** The ID of the contract that this one auto-renews from. */
	AutoRenewClientContractID?: number | null;
	/** The full text of the contract. */
	ContractText?: string | null;
	/** Indicates whether the contract was auto-renewed from a previous one. */
	ContractAutoRenewed?: boolean | null;
	/** The name of the contract. */
	ContractName?: string | null;
	/** The date that the contract expires. */
	EndDate?: string | null;
	/** The unique ID of the sale of the contract. Each time a contract is sold, this ID increases sequentially. */
	Id?: number | null;
	/** The ID of the location where the contract was issued. */
	OriginationLocationId?: number | null;
	/** The date that the contract became active. */
	StartDate?: string | null;
	/** The ID of the site where the contract was issued. */
	SiteId?: number | null;
	/** Contains details of the autopay events. */
	UpcomingAutopayEvents?: Array<MindbodyUpcomingAutopayEvent> | null;
	/** The ID of the contract. */
	ContractID?: number | null;
	/** The date that the contract was terminated. */
	TerminationDate?: string | null;
	/** Minimum commitment value. */
	MinimumCommitmentValue?: number | null;
	/** Minimum commitment unit type. */
	MinimumCommitmentUnit?: string | null;
	/** The earliest date a contract termination can take effect if a minimum commitment applies. This represents the last day the client is obligated to remain on the contract. Returned even if the commitment has already been fulfilled. */
	MinimumCommitmentEndDate?: string | null;
};

/** A client credit card. */
export type MindbodyClientCreditCard = {
	/** The billing address for the credit card. */
	Address?: string | null;
	/** The ID of a card that is already stored in Mindbody's payment vault, as returned when the card was collected. Supported on `UpdateClient` only (`AddClient` rejects a request that supplies it), and only when the feature is enabled for your business or integration. <br /> When `CardId` is… */
	CardId?: string | null;
	/** The name of the card holder. */
	CardHolder?: string | null;
	/** The credit card number. Sent when adding or updating a card; left out of every answer (LastFour stays). */
	CardNumber?: string | null;
	/** The type of credit card, for example Visa or MasterCard. */
	CardType?: string | null;
	/** The city in which the billing address is located. */
	City?: string | null;
	/** The month in which the credit card expires. */
	ExpMonth?: string | null;
	/** The year in which the credit card expires. */
	ExpYear?: string | null;
	/** The last four digits of the credit card number. */
	LastFour?: string | null;
	/** The postal code where the billing address is located. */
	PostalCode?: string | null;
	/** The state that the billing address is located in. */
	State?: string | null;
};

/** A client record that is considered a duplicate based on matching of the client's first name, last name, AND email fields */
export type MindbodyClientDuplicate = {
	/** The client’s ID, as configured by the business owner. This is the client’s barcode ID if the business owner assigns barcodes to clients. This ID is used throughout the Public API for client-related Public API calls. When used in a POST `UpdateClient` request, the `Id` is used to identify the… */
	Id?: string | null;
	/** The client’s system-generated ID at the business. This value cannot be changed by business owners and is always unique across all clients at the business. This ID is not widely used in the Public API, but can be used by your application to uniquely identify clients. */
	UniqueId?: number | null;
	/** The client’s first name. */
	FirstName?: string | null;
	/** The client’s last name. */
	LastName?: string | null;
	/** The client’s email address. */
	Email?: string | null;
};

/** A client index. */
export type MindbodyClientIndex = {
	/** The unique ID of the client index. */
	Id?: number | null;
	/** The name of the client index. */
	Name?: string | null;
	/** When `true`, indicates that the index is required when creating profiles in business mode. */
	RequiredBusinessMode?: boolean | null;
	/** When `true`, indicates that the index is required when creating profiles in consumer mode. */
	RequiredConsumerMode?: boolean | null;
	/** Contains a list with a single object representing the index value assigned to the client index. */
	Values?: Array<MindbodyClientIndexValue> | null;
	/** The action performed on this object. */
	Action?: string | null;
};

/** A client index value. */
export type MindbodyClientIndexValue = {
	/** For this call, this value is always `false` and can be ignored. When `false`, indicates that the index value has been deactivated and cannot be assigned to its parent index. */
	Active?: boolean | null;
	/** The index value’s ID. */
	Id?: number | null;
	/** The name of the client index value. */
	Name?: string | null;
};

export type MindbodyClientMembership = {
	/** The locations that the membership is restricted to, if any. Please note that client memberships with location restrictions can only be used to pay for scheduled services at the site to which they belong. Memberships with location restrictions can not be used to pay for scheduled services at… */
	RestrictedLocations?: Array<MindbodyV6Location> | null;
	/** Text code that represents the `MembershipIcon`. */
	IconCode?: string | null;
	/** The membership's ID. */
	MembershipId?: number | null;
	/** The date that this pricing option became active and could be used to pay for services. */
	ActiveDate?: string | null;
	/** The number of service sessions this pricing option contained when first purchased. */
	Count?: number | null;
	/** When `true`, there are service sessions remaining on the pricing option that can be used pay for the current session.<br /> When `false`, the client cannot use this pricing option to pay for other services. */
	Current?: boolean | null;
	/** The date when the pricing option expires and can no longer be used to pay for services, even if unused service sessions remain on the option; expressed as UTC. */
	ExpirationDate?: string | null;
	/** The unique ID assigned to this pricing option, specific to when it was purchased by the client. */
	Id?: number | null;
	/** The unique ID of this pricing option, not specific to any client's purchase of it. */
	ProductId?: number | null;
	/** The name of this pricing option. */
	Name?: string | null;
	/** The date on which the client paid for this pricing option. */
	PaymentDate?: string | null;
	Program?: MindbodyV6Program | null;
	/** The number of service sessions remaining in the pricing option that can still be used. */
	Remaining?: number | null;
	/** The ID of the subscriber site associated with this pricing option. */
	SiteId?: number | null;
	/** The action taken. */
	Action?: string | null;
	/** The Client ID assigned to this pricing option, specific to when it was purchased by the client. */
	ClientID?: string | null;
	/** Identification for purchased service is returned or not. */
	Returned?: boolean | null;
};

export type MindbodyClientMemberships = {
	/** ID of the client. */
	ClientId?: string | null;
	/** Contains information about the Client Memberships details. */
	Memberships?: Array<MindbodyClientMembership> | null;
	ErrorMessage?: string | null;
};

/** A record of a specific client purchase */
export type MindbodyClientPurchaseRecord = {
	Sale?: MindbodySale | null;
	/** The item name and description. */
	Description?: string | null;
	/** If `true`, the item was a payment credited to an account. */
	AccountPayment?: boolean | null;
	/** The price paid for the item. */
	Price?: number | null;
	/** The amount paid for the item. */
	AmountPaid?: number | null;
	/** The discount amount that was applied to the item. */
	Discount?: number | null;
	/** The amount of tax that was applied to the item. */
	Tax?: number | null;
	/** The return status of the item. If `true`, this item was returned. */
	Returned?: boolean | null;
	/** The quantity of the item purchased. */
	Quantity?: number | null;
};

/** A relation between two clients. */
export type MindbodyClientRelationship = {
	/** The RSSID of the related client. */
	RelatedClientId?: string | null;
	/** The UniqueId of the related client. */
	RelatedUniqueId?: number | null;
	Relationship?: MindbodyRelationship | null;
	/** The name of the relationship of the related client. */
	RelationshipName?: string | null;
	/** When true, the associated relationship is removed from the client’s list of relationships. This property is ignored in all other use cases. Default: *false* */
	Delete?: boolean | null;
};

/** Contains information about the transaction details. */
export type MindbodyClientRewardTransaction = {
	/** The date and time when the points were earned or redeemed in the site local time zone. */
	ActionDateTime?: string | null;
	/** Indicates if rewards were earned or redeemed. */
	Action?: string | null;
	/** The source of the reward transaction. */
	Source?: string | null;
	/** The unique identifier in the MINDBODY system for the **Source**. */
	SourceID?: number | null;
	/** The date and time when earned points expire. This is calculated based on site and client rewards settings. This date will be in the site local time zone and may be **null**. */
	ExpirationDateTime?: string | null;
	/** The amount of points the client earned or redeemed. */
	Points?: number | null;
};

/** A service that is on a client's account. */
export type MindbodyClientService = {
	/** The date that this pricing option became active and could be used to pay for services. */
	ActiveDate?: string | null;
	/** The number of service sessions this pricing option contained when first purchased. */
	Count?: number | null;
	/** When `true`, there are service sessions remaining on the pricing option that can be used pay for the current session.<br /> When `false`, the client cannot use this pricing option to pay for other services. */
	Current?: boolean | null;
	/** The date when the pricing option expires and can no longer be used to pay for services, even if unused service sessions remain on the option; expressed as UTC. */
	ExpirationDate?: string | null;
	/** The unique ID assigned to this pricing option, specific to when it was purchased by the client. */
	Id?: number | null;
	/** The unique ID of this pricing option, not specific to any client's purchase of it. */
	ProductId?: number | null;
	/** The name of this pricing option. */
	Name?: string | null;
	/** The date on which the client paid for this pricing option. */
	PaymentDate?: string | null;
	Program?: MindbodyV6Program | null;
	/** The number of service sessions remaining in the pricing option that can still be used. */
	Remaining?: number | null;
	/** The ID of the subscriber site associated with this pricing option. */
	SiteId?: number | null;
	/** The action taken. */
	Action?: string | null;
	/** The Client ID assigned to this pricing option, specific to when it was purchased by the client. */
	ClientID?: string | null;
	/** Identification for purchased service is returned or not. */
	Returned?: boolean | null;
};

/** Represents a pricing option (service) on a client's account, including activation behavior details. This model extends ClientService to include additional fields that describe how and when the pricing option becomes active for use. For more information about pricing option activation, see the… */
export type MindbodyClientServiceWithActivationType = {
	/** Specifies how this pricing option is configured to activate. This value reflects the activation behavior defined in the Core system when the pricing option was created. Use this field to determine whether the ActiveDate represents the purchase date or a future date pending the client's first… */
	ActivationType?: string | null;
	/** Indicates whether the site enforces activation date restrictions for booking. This value reflects the site-level setting "EnforceActivationDates" (also known as "Check Activation Dates") for the subscriber identified by SiteId. When integrating with booking workflows, use this field in… */
	CannotPayForClassesBeforeActivation?: boolean | null;
	/** The date that this pricing option became active and could be used to pay for services. */
	ActiveDate?: string | null;
	/** The number of service sessions this pricing option contained when first purchased. */
	Count?: number | null;
	/** When `true`, there are service sessions remaining on the pricing option that can be used pay for the current session.<br /> When `false`, the client cannot use this pricing option to pay for other services. */
	Current?: boolean | null;
	/** The date when the pricing option expires and can no longer be used to pay for services, even if unused service sessions remain on the option; expressed as UTC. */
	ExpirationDate?: string | null;
	/** The unique ID assigned to this pricing option, specific to when it was purchased by the client. */
	Id?: number | null;
	/** The unique ID of this pricing option, not specific to any client's purchase of it. */
	ProductId?: number | null;
	/** The name of this pricing option. */
	Name?: string | null;
	/** The date on which the client paid for this pricing option. */
	PaymentDate?: string | null;
	Program?: MindbodyV6Program | null;
	/** The number of service sessions remaining in the pricing option that can still be used. */
	Remaining?: number | null;
	/** The ID of the subscriber site associated with this pricing option. */
	SiteId?: number | null;
	/** The action taken. */
	Action?: string | null;
	/** The Client ID assigned to this pricing option, specific to when it was purchased by the client. */
	ClientID?: string | null;
	/** Identification for purchased service is returned or not. */
	Returned?: boolean | null;
};

/** A Client DTO with Suspension Information */
export type MindbodyClientSuspensionInfo = {
	/** When 'true', indicates that the client is suspended from booking */
	BookingSuspended?: boolean | null;
	/** Indicates the Date that BookingSuspension starts 'YYYY-MM-DD' */
	SuspensionStartDate?: string | null;
	/** Indicates the Date that BookingSuspension ends 'YYYY-MM-DD' */
	SuspensionEndDate?: string | null;
};

/** Represents a client's type classification. */
export type MindbodyClientType = {
	/** The unique identifier for the client type. */
	Id?: number | null;
	/** The display name of the client type. */
	Name?: string | null;
};

/** A Client DTO with Suspension Information */
export type MindbodyClientWithSuspensionInfo = {
	SuspensionInfo?: MindbodyClientSuspensionInfo | null;
	/** The gender of staff member with whom the client prefers to book appointments. */
	AppointmentGenderPreference?: string | null;
	/** The client’s date of birth. */
	BirthDate?: string | null;
	/** The client’s country. */
	Country?: string | null;
	/** The date the client’s profile was created and added to the business, either by the client from the online store, or by a staff member. This value always returns in the format `yyyy-mm-ddThh:mm:ss:ms`. */
	CreationDate?: string | null;
	/** Contains information about the custom fields used for clients in the business. */
	CustomClientFields?: Array<MindbodyCustomClientFieldValue> | null;
	ClientCreditCard?: MindbodyClientCreditCard | null;
	/** Contains the IDs of the client’s assigned ClientIndexes and ClientIndexValues. If an index is already assigned to the client, it is overwritten with the passed index value. You cannot currently remove client indexes using the Public API. Only the indexes passed in the request are returned in the… */
	ClientIndexes?: Array<MindbodyAssignedClientIndex> | null;
	/** Contains information about the relationship between two clients. This parameter does not include all of the relationships assigned to the client, only the ones passed in the request. */
	ClientRelationships?: Array<MindbodyClientRelationship> | null;
	/** The date of the client’s first booked appointment at the business. */
	FirstAppointmentDate?: string | null;
	/** The date of the clients first booked class at the business. */
	FirstClassDate?: string | null;
	/** The client’s first name. */
	FirstName?: string | null;
	/** The client’s ID, as configured by the business owner. This is the client’s barcode ID if the business owner assigns barcodes to clients. This ID is used throughout the Public API for client-related Public API calls. When used in a POST `UpdateClient` request, the `Id` is used to identify the… */
	Id?: string | null;
	/** When `true`, indicates that the client should be marked as a company at the business.<br /> When `false`, indicates the client is an individual and does not represent a company. */
	IsCompany?: boolean | null;
	/** This value is set only if the business owner allows individuals to be prospects.<br /> When `true`, indicates that the client should be marked as a prospect for the business.<br /> When `false`, indicates that the client should not be marked as a prospect for the business. */
	IsProspect?: boolean | null;
	/** The client’s last name. */
	LastName?: string | null;
	Liability?: MindbodyLiability | null;
	/** Passing `true` sets the client’s liability information as follows: * `IsReleased` is set to `true`. * `AgreementDate` is set to the time zone of the business when the call was processed. * `ReleasedBy` is set to `null` if the call is made by the client, `0` if the call was made by the business… */
	LiabilityRelease?: boolean | null;
	/** The ID of the [membership icon](https://support.mindbodyonline.com/s/article/203259703-Membership-Setup-screen?language=en_US) displayed next to the client’s name, if the client has a membership on their account. */
	MembershipIcon?: number | null;
	/** The client’s mobile provider. */
	MobileProvider?: number | null;
	/** Any notes entered on the client’s account by staff members. This value should never be shown to clients unless the business owner has a specific reason for showing them. */
	Notes?: string | null;
	/** The client’s state. */
	State?: string | null;
	/** The client’s system-generated ID at the business. This value cannot be changed by business owners and is always unique across all clients at the business. This ID is not widely used in the Public API, but can be used by your application to uniquely identify clients. */
	UniqueId?: number | null;
	/** The UTC date and time when the client’s information was last modified. */
	LastModifiedDateTime?: string | null;
	/** Contains any red alert information entered by the business owner for the client. */
	RedAlert?: string | null;
	/** Contains any yellow alert information entered by the business owner for the client. */
	YellowAlert?: string | null;
	/** The client’s middle name. */
	MiddleName?: string | null;
	ProspectStage?: MindbodyProspectStage | null;
	/** The client’s email address. */
	Email?: string | null;
	/** The client’s mobile phone number. */
	MobilePhone?: string | null;
	/** The client’s home phone number. */
	HomePhone?: string | null;
	/** The client’s work phone number. */
	WorkPhone?: string | null;
	/** The client’s current [account balance](https://mindbody-online-support.force.com/support/s/article/203262013-Adding-account-payments-video-tutorial?language=en_US). */
	AccountBalance?: number | null;
	/** The first line of the client’s street address. */
	AddressLine1?: string | null;
	/** The second line of the client’s street address, if needed. */
	AddressLine2?: string | null;
	/** The client’s city. */
	City?: string | null;
	/** The client’s postal code. */
	PostalCode?: string | null;
	/** The client’s work phone extension number. */
	WorkExtension?: string | null;
	/** Specifies how the client was referred to the business. You can get a list of possible strings using the `GetClientReferralTypes` endpoint. */
	ReferredBy?: string | null;
	/** The URL of the client’s photo for the client profile. */
	PhotoUrl?: string | null;
	/** The name of the client’s emergency contact. */
	EmergencyContactInfoName?: string | null;
	/** The email address of the client’s emergency contact. */
	EmergencyContactInfoEmail?: string | null;
	/** The phone number of the client’s emergency contact. */
	EmergencyContactInfoPhone?: string | null;
	/** The client’s relationship with the emergency contact. */
	EmergencyContactInfoRelationship?: string | null;
	/** The gender of the client. */
	Gender?: string | null;
	/** The last [formula note](https://support.mindbodyonline.com/s/article/203259903-Appointments-Formula-notes?language=en_US) entered for the client. */
	LastFormulaNotes?: string | null;
	/** When `true`, indicates that the client’s profile is marked as active on the site.<br /> When `false`, the client’s profile is inactive. Defaults to `true` based on the assumption that if a client is currently inactive OR is to be marked inactive, this property will explicitly be mapped/set to… */
	Active?: boolean | null;
	/** A list of sales representatives. */
	SalesReps?: Array<MindbodySalesRep> | null;
	/** The status of the client in the business. Possible values are: * Declined * Non-Member * Active * Expired * Suspended * Terminated */
	Status?: string | null;
	/** The action taken. */
	Action?: string | null;
	/** When `true`, indicates that the client has opted to receive general account notifications by email. This property is editable. <br />Default: **false** */
	SendAccountEmails?: boolean | null;
	/** When `true`, indicates that the client has opted to receive general account notifications by text message. This parameter cannot be updated by developers. If included in a request, it is ignored. */
	SendAccountTexts?: boolean | null;
	/** When `true`, indicates that the client has opted to receive promotional notifications by email. This property is editable. <br />Default: **false** */
	SendPromotionalEmails?: boolean | null;
	/** When `true`, indicates that the client has opted to receive promotional notifications by text message. This parameter cannot be updated by developers. If included in a request, it is ignored. */
	SendPromotionalTexts?: boolean | null;
	/** When `true`, indicates that the client has opted to receive schedule notifications by email. This property is editable. <br />Default: **false** */
	SendScheduleEmails?: boolean | null;
	/** When `true`, indicates that the client has opted to receive schedule notifications by text message. This parameter cannot be updated by developers. If included in a request, it is ignored. */
	SendScheduleTexts?: boolean | null;
	HomeLocation?: MindbodyV6Location | null;
	/** The clients locker number. */
	LockerNumber?: string | null;
	ClientType?: MindbodyClientType | null;
};

/** A color used by products. */
export type MindbodyColor = {
	/** The unique ID of the product color. */
	Id?: number | null;
	/** The name of the color of product. */
	Name?: string | null;
};

export type MindbodyCommissionDetail = {
	/** The type of commission earned. Possible values are: * ItemStandardPercentageCommission * ItemStandardFlatCommission * ItemPromotionalPercentageCommission * ItemPromotionalFlatCommission * StaffStandardPercentageCommission * StaffStandardFlatCommission * StaffPromotionalPercentageCommission *… */
	CommissionType?: string | null;
	/** The portion of `Earnings` earned by this `CommissionType`. */
	CommissionEarnings?: number | null;
};

export type MindbodyCommissionPayrollPurchaseEvent = {
	/** The ID of the staff member who earned commissions. */
	StaffId?: number | null;
	/** The date and time when the sale occurred. */
	SaleDateTime?: string | null;
	/** The sale’s ID. */
	SaleId?: number | null;
	/** The Sales type. When this is "Purchase" indicates that this sale paid commission to a staff. When this is "Return" */
	SaleType?: string | null;
	/** The product ID of the item for which the staff earned commissions. */
	ProductId?: number | null;
	/** Contains information about which commissions the staff earned for this item. */
	EarningsDetails?: Array<MindbodyCommissionDetail> | null;
	/** The total commissions earned by the staff for this item. */
	Earnings?: number | null;
};

/** A contact log. */
export type MindbodyContactLog = {
	/** The contact log’s ID. */
	Id?: number | null;
	/** The contact log’s body text. */
	Text?: string | null;
	/** The local date and time when the contact log was created. */
	CreatedDateTime?: string | null;
	/** The date by which the assigned staff member should close or follow up on this contact log. */
	FollowupByDate?: string | null;
	/** The method by which the client wants to be contacted. */
	ContactMethod?: string | null;
	/** The name of the client to contact. */
	ContactName?: string | null;
	Client?: MindbodyClient | null;
	CreatedBy?: MindbodyV6Staff | null;
	AssignedTo?: MindbodyV6Staff | null;
	/** Information about the comment. */
	Comments?: Array<MindbodyContactLogComment> | null;
	/** Information about the type of contact log. */
	Types?: Array<MindbodyContactLogType> | null;
};

/** A contact log comment. */
export type MindbodyContactLogComment = {
	/** The comment’s ID. */
	Id?: number | null;
	/** The comment’s body text. */
	Text?: string | null;
	/** The local time when the comment was created. */
	CreatedDateTime?: string | null;
	CreatedBy?: MindbodyV6Staff | null;
};

/** A contact log subtype. */
export type MindbodyContactLogSubType = {
	/** The unique ID of the subtype */
	Id?: number | null;
	/** The name of the subcontactlog Type. */
	Name?: string | null;
};

/** A contact log type. */
export type MindbodyContactLogType = {
	/** The Id of the contactlog Type. */
	Id?: number | null;
	/** The name of the contactlog Type. */
	Name?: string | null;
	/** Contains the SubType objects, each of which describes the subtypes for a contactlog Type. */
	SubTypes?: Array<MindbodyContactLogSubType> | null;
};

export type MindbodyContract = {
	/** The contract’s ID at the subscriber’s business. */
	Id?: number | null;
	/** The name of the contract. */
	Name?: string | null;
	/** A description of the contract. */
	Description?: string | null;
	/** The ID of the membership that was assigned to the client when the client signed up for a contract. */
	AssignsMembershipId?: number | null;
	/** The name of the membership that was assigned to the client when the client signed up for this contract. */
	AssignsMembershipName?: string | null;
	/** When `true`, indicates that this membership is intended to be shown to clients in client experiences.<br /> When `false`, this contract should only be shown to staff members. */
	SoldOnline?: boolean | null;
	/** Contains information about the items in the contract. */
	ContractItems?: Array<MindbodyContractItem> | null;
	/** Defines whether this contract is treated as an introductory offer. If this is an introductory offer, then clients are always charged a set number of times rather than month to month, using their AutoPays. Possible values are: * None * NewConsumer * NewAndReturningConsumer */
	IntroOffer?: string | null;
	AutopaySchedule?: MindbodyAutopaySchedule | null;
	/** The number of times that the AutoPay is to be run. This value is null if `FrequencyType` is `MonthToMonth`. */
	NumberOfAutopays?: number | null;
	/** Defines whether the AutoPay, if applicable to this contract, runs on a set schedule or when the pricing option runs out or expires. Possible values are: * OnSetSchedule * PricingOptionRunsOutOrExpires */
	AutopayTriggerType?: string | null;
	/** The renewal action to be taken when this AutoPay is completed. Possible values are: * ContractExpires * ContractAutomaticallyRenews */
	ActionUponCompletionOfAutopays?: string | null;
	/** The value that indicates when clients are charged. Possible values are: * OnSaleDate * FirstOfTheMonth * FifteenthOfTheMonth * LastDayOfTheMonth * FirstOrFifteenthOfTheMonth * FirstOrSixteenthOfTheMonth * FifteenthOrEndOfTheMonth * SpecificDate */
	ClientsChargedOn?: string | null;
	/** If `ClientsChargedOn` is defined as a specific date, this property holds the value of that date. Otherwise, this property is null. */
	ClientsChargedOnSpecificDate?: string | null;
	/** The calculated discount applied to the items in this contract. */
	DiscountAmount?: number | null;
	/** The amount of the deposit required for this contract. */
	DepositAmount?: number | null;
	/** When `true`, indicates that the first payment for the AutoPay is free. */
	FirstAutopayFree?: boolean | null;
	/** When `true`, indicates that the last payment for the AutoPay is free. */
	LastAutopayFree?: boolean | null;
	/** When `true`, indicates that the client can terminate this contract on the Internet. */
	ClientTerminateOnline?: boolean | null;
	/** Contains information about the memberships that can purchase this contract. If null, then no membership restrictions exist, and anyone can purchase the contract. */
	MembershipTypeRestrictions?: Array<MindbodyMembershipTypeRestriction> | null;
	/** The IDs of the locations where this contract may be sold. If there are no restrictions, this value is null. */
	LocationPurchaseRestrictionIds?: Array<number> | null;
	/** Location names where the contract may be purchased. If this value is null, there are no restrictions. */
	LocationPurchaseRestrictionNames?: Array<string> | null;
	/** Business-defined terms and conditions for the contract. */
	AgreementTerms?: string | null;
	/** When `true`, clients who purchase the contract are prompted to agree to the terms of the contract the next time that they log in. */
	RequiresElectronicConfirmation?: boolean | null;
	/** When `true`, this contract establishes an AutoPay on the client’s account. */
	AutopayEnabled?: boolean | null;
	/** The subtotal of the amount that the client is to be charged when signing up for the contract. */
	FirstPaymentAmountSubtotal?: number | null;
	/** The amount of tax that the client is to be charged when signing up for the contract. */
	FirstPaymentAmountTax?: number | null;
	/** The total amount that the client is to be charged when signing up for the contract. */
	FirstPaymentAmountTotal?: number | null;
	/** The subtotal amount that the client is to be charged on an ongoing basis. */
	RecurringPaymentAmountSubtotal?: number | null;
	/** The amount of tax the client is to be charged on an ongoing basis. */
	RecurringPaymentAmountTax?: number | null;
	/** The total amount that the client is to be charged on an ongoing basis. */
	RecurringPaymentAmountTotal?: number | null;
	/** The subtotal amount that the client is to be charged over the lifespan of the contract. */
	TotalContractAmountSubtotal?: number | null;
	/** The total amount of tax the client is to be charged over the lifespan of the contract. */
	TotalContractAmountTax?: number | null;
	/** The total amount the client is to be charged over the lifespan of the contract. */
	TotalContractAmountTotal?: number | null;
	/** Subtotal promotional period */
	PromoPaymentAmountSubtotal?: number | null;
	/** Taxes of promotional period */
	PromoPaymentAmountTax?: number | null;
	/** Total of promotional period */
	PromoPaymentAmountTotal?: number | null;
	/** Number of times that the AutoPay runs under the promotional period */
	NumberOfPromoAutopays?: number | null;
};

export type MindbodyContractItem = {
	/** The ID of the item. */
	Id?: string | null;
	/** The name of the item. */
	Name?: string | null;
	/** A description of the item. */
	Description?: string | null;
	/** The type of the item. */
	Type?: string | null;
	/** The price of the item. */
	Price?: number | null;
	/** The quantity of the item. */
	Quantity?: number | null;
	/** When `true`, indicates that the item is charged only once.<br /> When `false`, indicates that the item is charged multiple times. */
	OneTimeItem?: boolean | null;
};

/** crosssite/copycreditcard */
export type MindbodyCopyCreditCardResponse = {
	CopiedFrom?: MindbodyCopyCreditCardResponseClient | null;
	CopiedTo?: MindbodyCopyCreditCardResponseClient | null;
};

export type MindbodyCopyCreditCardResponseClient = {
	/** ClientId */
	ClientId?: string | null;
	/** UniqeuId */
	UniqueId?: number | null;
	/** SiteId */
	SiteId?: number | null;
	/** First name of ClientId */
	FirstName?: string | null;
	/** Last name of ClientId */
	LastName?: string | null;
};

/** A course. */
export type MindbodyCourse = {
	/** The course ID. */
	Id?: number | null;
	/** The course name. */
	Name?: string | null;
	/** A description of the course. */
	Description?: string | null;
	/** Any notes that have been written about the course. */
	Notes?: string | null;
	/** Date and time that the course starts. */
	StartDate?: string | null;
	/** Date and time that the course ends. */
	EndDate?: string | null;
	Location?: MindbodyV6Location | null;
	Organizer?: MindbodyV6Staff | null;
	Program?: MindbodyV6Program | null;
	/** The URL of the image associated with this course, if one exists. */
	ImageUrl?: string | null;
};

/** Contains information about the create reservation response. */
export type MindbodyCreateReservationResponse = {
	Reservation?: MindbodyReservation | null;
	ResponseDetails?: MindbodyResponseDetails | null;
};

/** A client cross region association */
export type MindbodyCrossRegionalClientAssociation = {
	/** The ID of the site to which the client belongs. */
	SiteId?: number | null;
	/** The client’s RSSID. */
	ClientId?: string | null;
	/** The client’s unique ID. */
	UniqueId?: number | null;
	/** Indicates if site is active */
	SiteIsActive?: boolean | null;
};

/** A custom client field */
export type MindbodyCustomClientField = {
	/** The ID of the custom client field. */
	Id?: number | null;
	/** The data type of the field. */
	DataType?: string | null;
	/** The name of the field. */
	Name?: string | null;
};

/** The value of a custom client field */
export type MindbodyCustomClientFieldValue = {
	/** The value of a specific custom field for a client. */
	Value?: string | null;
	/** The ID of the custom client field. */
	Id?: number | null;
	/** The data type of the field. */
	DataType?: string | null;
	/** The name of the field. */
	Name?: string | null;
};

export type MindbodyCustomPaymentMethod = {
	/** The ID of the custom payment method. */
	Id?: number | null;
	/** The name of the custom payment method. */
	Name?: string | null;
};

export type MindbodyDirectDebitInfo = {
	/** The name on the bank account. */
	NameOnAccount?: string | null;
	/** The routing number for the bank. */
	RoutingNumber?: string | null;
	/** The last four of the bank account number. */
	AccountNumber?: string | null;
	/** The account type. Possible values: * Checking * Savings */
	AccountType?: string | null;
};

/** Discount for a promo code */
export type MindbodyDiscount = {
	/** Type of discount percentage/amount */
	Type?: string | null;
	/** Amount of discount */
	Amount?: number | null;
};

/** An individual Client Formula Note. */
export type MindbodyFormulaNoteResponse = {
	/** The formula note ID. */
	Id?: number | null;
	/** The unique Id of the client for the formula note. This is the unique ID for the client in the site where the formula note originated. This is different than the ClientId specified in the request, which is the id for the client assigned by the business. */
	ClientId?: string | null;
	/** The appointment ID that the formula note is related to. */
	AppointmentId?: number | null;
	/** The date formula note was created. */
	EntryDate?: string | null;
	/** The new formula note text. */
	Note?: string | null;
	/** The site Id. */
	SiteId?: number | null;
	/** The site name. */
	SiteName?: string | null;
	/** The first name of the staff for the optional associated appointment. If no appointment ID is provided, this will be null. */
	StaffFirstName?: string | null;
	/** The last name of the staff for the optional associated appointment. If no appointment ID is provided, this will be null. */
	StaffLastName?: string | null;
	/** The display name of the staff for the optional associated appointment. If no appointment ID is provided, or no display name is specified for the staff member, this will be null. */
	StaffDisplayName?: string | null;
};

/** A gender option available at a site */
export type MindbodyGenderOption = {
	/** The id of the gender option. */
	Id?: number | null;
	/** The value that describes this gender option. */
	Name?: string | null;
	/** When `true`, this indicates that the gender option is active and may be assigned to a client. */
	IsActive?: boolean | null;
	/** When true, this indicates that this is the default gender option at the site. */
	IsDefault?: boolean | null;
};

export type MindbodyGetActivationCodeResponse = {
	/** An activation code used to provide access to a site’s business data through MINDBODY. */
	ActivationCode?: string | null;
	/** A link to the Manage Credentials screen. */
	ActivationLink?: string | null;
};

export type MindbodyGetActiveClientMembershipsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Details about the requested memberships. */
	ClientMemberships?: Array<MindbodyClientMembership> | null;
};

export type MindbodyGetActiveClientsMembershipsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Details about the requested memberships. */
	ClientMemberships?: Array<MindbodyClientMemberships> | null;
};

export type MindbodyGetActiveSessionTimesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Distinct union of available start times. Note the following: * The times returned represent possibilities for scheduling a session, not necessarily currently scheduled sessions. * The response includes either all schedule types or those filtered by supplying `ScheduleType` or `SessionTypeIds`. *… */
	ActiveSessionTimes?: Array<string> | null;
	/** Start times for each requested session type. Omitted when `SessionTypeIds` is not supplied. Each group's times are the times that session type offers, including when those grids are not subsets of each other. Increments are configured per program, so session types in the same program share a… */
	SessionTypeActiveSessionTimes?: Array<MindbodySessionTypeActiveSessionTimes> | null;
};

/** Get AddOns Response Model */
export type MindbodyGetAddOnsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** A list of available add-ons. */
	AddOns?: Array<MindbodyAppointmentAddOn> | null;
};

/** Response for the GetAlternativePaymentMethods method. */
export type MindbodyGetAlternativePaymentMethodsResponse = {
	/** Contains information about the alternative payment methods. */
	PaymentMethods?: Array<MindbodyAlternativePaymentMethod> | null;
};

export type MindbodyGetAppointmentOptionsResponse = {
	/** Contains information about the appointment options. */
	Options?: Array<MindbodyAppointmentOption> | null;
};

export type MindbodyGetAvailableDatesResponse = {
	/** A list of dates where scheduled appointment availability was found after applying request filters. */
	AvailableDates?: Array<string> | null;
};

export type MindbodyGetBookableItemsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the availabilities for appointment booking. */
	Availabilities?: Array<MindbodyV6Availability> | null;
};

/** Get Categories Response Model */
export type MindbodyGetCategoriesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains the Category objects, each of which describes the categories for a site. */
	Categories?: Array<MindbodyCategory> | null;
};

export type MindbodyGetClassDescriptionsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the class descriptions. */
	ClassDescriptions?: Array<MindbodyClassDescription> | null;
};

export type MindbodyGetClassSchedulesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the class schedules. */
	ClassSchedules?: Array<MindbodyClassSchedule> | null;
};

export type MindbodyGetClassVisitsResponse = {
	Class?: MindbodyClass | null;
};

export type MindbodyGetClassesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** A list of the requested classes. */
	Classes?: Array<MindbodyClass> | null;
};

export type MindbodyGetClientAccountBalancesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** A list of clients. */
	Clients?: Array<MindbodyClient> | null;
};

/** Contains information about the requested client. */
export type MindbodyGetClientCompleteInfoResponse = {
	Client?: MindbodyClientWithSuspensionInfo | null;
	/** Contains information about client pricing options, including activation behavior details. Each item includes ActivationType and CannotPayForClassesBeforeActivation fields to help determine booking eligibility based on the pricing option's activation configuration. */
	ClientServices?: Array<MindbodyClientServiceWithActivationType> | null;
	/** Contains information about client contract. */
	ClientContracts?: Array<MindbodyClientContract> | null;
	/** Contains information about client Memberships. */
	ClientMemberships?: Array<MindbodyClientMembership> | null;
	/** Contains information about client arrival services. */
	ClientArrivals?: Array<MindbodyClientArrival> | null;
};

export type MindbodyGetClientContractsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains the details of the client’s contract. */
	Contracts?: Array<MindbodyClientContract> | null;
};

export type MindbodyGetClientDuplicatesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** The requested clients. */
	ClientDuplicates?: Array<MindbodyClientDuplicate> | null;
};

/** Enables to retrieve cross regional formula notes for a client, or for a specific appointment. The two parameters are optional, however at least one must be provided. This endpoint supports pagination. */
export type MindbodyGetClientFormulaNotesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains details about the client’s formula. */
	FormulaNotes?: Array<MindbodyFormulaNoteResponse> | null;
};

export type MindbodyGetClientIndexesResponse = {
	/** Contains information about the client indexes. */
	ClientIndexes?: Array<MindbodyClientIndex> | null;
};

export type MindbodyGetClientPurchasesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information that describes the item sold and the payment. */
	Purchases?: Array<MindbodyClientPurchaseRecord> | null;
};

export type MindbodyGetClientReferralTypesResponse = {
	/** The list of available referral types. */
	ReferralTypes?: Array<string> | null;
};

export type MindbodyGetClientRewardsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** The total rewards points available to the indicated client after the above transaction. */
	Balance?: number | null;
	/** Contains information about the reward transaction details. */
	Transactions?: Array<MindbodyClientRewardTransaction> | null;
};

export type MindbodyGetClientScheduleResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about client visits including waitlist entries info */
	Visits?: Array<MindbodyVisitWithWaitlistInfo> | null;
};

/** Contains the response for the GetClientServices endpoint. */
export type MindbodyGetClientServicesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about client pricing options, including activation behavior details. Each item includes ActivationType and CannotPayForClassesBeforeActivation fields to help determine booking eligibility based on the pricing option's activation configuration. */
	ClientServices?: Array<MindbodyClientServiceWithActivationType> | null;
};

export type MindbodyGetClientVisitsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about client visits. */
	Visits?: Array<MindbodyVisit> | null;
};

export type MindbodyGetClientsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** The requested clients. */
	Clients?: Array<MindbodyClientWithSuspensionInfo> | null;
};

export type MindbodyGetCommissionsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about commissions earned by staff for sales within the given date range. Results are ordered by `SaleId`, then by `StaffId`. */
	Commissions?: Array<MindbodyCommissionPayrollPurchaseEvent> | null;
};

export type MindbodyGetContactLogTypesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** The requested Active ContactLogTypes */
	ContactLogTypes?: Array<MindbodyContactLogType> | null;
};

export type MindbodyGetContactLogsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains the information about the contact logs. */
	ContactLogs?: Array<MindbodyContactLog> | null;
};

export type MindbodyGetContractsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about each contract. */
	Contracts?: Array<MindbodyContract> | null;
};

/** This is the response class for the get courses API */
export type MindbodyGetCoursesReponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** This is the list course data */
	Courses?: Array<MindbodyCourse> | null;
};

export type MindbodyGetCrossRegionalClientAssociationsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the client’s cross regional associations. */
	CrossRegionalClientAssociations?: Array<MindbodyCrossRegionalClientAssociation> | null;
	/** The number of distinct sites this client is associated with. */
	TotalAssociatedSites?: number | null;
};

export type MindbodyGetCustomClientFieldsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the available custom client fields. */
	CustomClientFields?: Array<MindbodyCustomClientField> | null;
};

export type MindbodyGetCustomPaymentMethodsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the custom payment methods. */
	PaymentMethods?: Array<MindbodyCustomPaymentMethod> | null;
};

export type MindbodyGetEnrollmentsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the enrollments. */
	Enrollments?: Array<MindbodyClassSchedule> | null;
};

export type MindbodyGetGendersResponse = {
	/** A list of the gender options and their properties at the site */
	GenderOptions?: Array<MindbodyGenderOption> | null;
};

export type MindbodyGetGiftCardBalanceResponse = {
	/** The gift card's barcode ID. */
	BarcodeId?: string | null;
	/** The gift card's remaining balance. */
	RemainingBalance?: number | null;
};

export type MindbodyGetGiftCardResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the gift cards. */
	GiftCards?: Array<MindbodyGiftCard> | null;
};

export type MindbodyGetLiabilityWaiverResponse = {
	/** Contains Liability Waiver text for a site */
	LiabilityWaiver?: string | null;
	/** When `true`, the site requires clients to accept the liability waiver. */
	ShowLiability?: boolean | null;
	/** The date and time, in UTC, when the liability waiver was last modified. Null when the site has no recorded modification date. */
	ModifiedDateTime?: string | null;
	/** The number of `ExpireAfterUnit` units after which a client's acceptance of the waiver expires. Null when acceptances never expire. */
	ExpireAfter?: number | null;
	/** The unit of `ExpireAfter`. Possible values are: * Day * Month * Year Null when acceptances never expire. */
	ExpireAfterUnit?: string | null;
};

export type MindbodyGetLocationsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the locations. */
	Locations?: Array<MindbodyV6Location> | null;
};

export type MindbodyGetMembershipsResponse = {
	/** Details about the memberships. */
	Memberships?: Array<MindbodyMembership> | null;
};

/** Get Mobile Providers Response Object */
export type MindbodyGetMobileProvidersResponse = {
	/** A list of mobile providers. */
	MobileProviders?: Array<MindbodyMobileProvider> | null;
};

export type MindbodyGetPackagesResponse = {
	/** Contains information about the resulting packages. */
	Packages?: Array<MindbodyPackage> | null;
	PaginationResponse?: MindbodyPaginationResponse | null;
};

/** Get Payment Types Response Model */
export type MindbodyGetPaymentTypesResponse = {
	/** The requested payment types. */
	PaymentTypes?: Array<MindbodyPaymentType> | null;
};

/** Contains information about the get PickASpot class response. */
export type MindbodyGetPickASpotClassResponse = {
	/** Contains information about the PickASpot classes. */
	classes?: Array<MindbodyPickASpotClass> | null;
	pagination?: MindbodyPagination | null;
	responseDetails?: MindbodyResponseDetails | null;
};

export type MindbodyGetProductsInventoryResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the products inventory. */
	ProductsInventory?: Array<MindbodyProductsInventory> | null;
};

/** Represents the response object for retrieving products. */
export type MindbodyGetProductsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the products. */
	Products?: Array<MindbodyProduct> | null;
};

export type MindbodyGetProgramsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the programs. */
	Programs?: Array<MindbodyV6Program> | null;
};

export type MindbodyGetPromoCodesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about Promocodes at a site */
	PromoCodes?: Array<MindbodyPromoCode> | null;
};

/** Get Prospect Stages Response Model */
export type MindbodyGetProspectStagesResponse = {
	/** List of Prospect Stages */
	ProspectStages?: Array<MindbodyProspectStage> | null;
};

/** Get Relationships Response Model */
export type MindbodyGetRelationshipsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** A list of relationships. */
	Relationships?: Array<MindbodyRelationship> | null;
};

export type MindbodyGetRequiredClientFieldsResponse = {
	/** A list of strings that maps to the client fields that are required by the site. */
	RequiredClientFields?: Array<string> | null;
};

/** Contains information about the get reservation response */
export type MindbodyGetReservationResponse = {
	/** Contains information about the reservation details. */
	Reservations?: Array<MindbodyReservation> | null;
	Pagination?: MindbodyPagination | null;
	ResponseDetails?: MindbodyResponseDetails | null;
};

export type MindbodyGetResourceAvailabilitiesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about resources as the business. */
	ResourceAvailabilities?: Array<MindbodyV6ResourceAvailability> | null;
};

/** This is the response class for the get sales reps API */
export type MindbodyGetSalesRepsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** This the list of sales reps and their details */
	SalesReps?: Array<MindbodySalesRepResponse> | null;
};

export type MindbodyGetSalesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains the Sale objects, each of which describes the sale and payment for a purchase event. */
	Sales?: Array<MindbodySale> | null;
};

export type MindbodyGetScheduleItemsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about staff members with schedule items. */
	StaffMembers?: Array<MindbodyV6Staff> | null;
};

export type MindbodyGetScheduledServiceEarningsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains the class payroll events. */
	ScheduledServiceEarnings?: Array<MindbodyScheduledServiceEarningsEvent> | null;
};

/** Get Semesters Response Model */
export type MindbodyGetSemestersResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains the Semester objects, each of which describes the semesters for a site. */
	Semesters?: Array<MindbodySemester> | null;
};

export type MindbodyGetServicesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the services. */
	Services?: Array<MindbodyService> | null;
};

export type MindbodyGetSessionTypesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about sessions. */
	SessionTypes?: Array<MindbodyV6SessionType> | null;
};

export type MindbodyGetSitesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the sites. */
	Sites?: Array<MindbodySite> | null;
};

/** Get Staff Appointments Response Model */
export type MindbodyGetStaffAppointmentsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about appointments and their details. */
	Appointments?: Array<MindbodyV6Appointment> | null;
};

/** A response object returned from the GetStaffImgURL API. */
export type MindbodyGetStaffImageURLResponse = {
	/** A staff member's image URL. */
	ImageURL?: string | null;
	/** A staff member's mobile image URL. */
	MobileImageURL?: string | null;
};

export type MindbodyGetStaffPermissionsResponse = {
	UserGroup?: MindbodyStaffPermissionGroup | null;
};

export type MindbodyGetStaffResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** A list of staff members. See Staff for a description of the 'Staff' information. */
	StaffMembers?: Array<MindbodyV6Staff> | null;
};

export type MindbodyGetStaffSessionTypesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about staff member session types. */
	StaffSessionTypes?: Array<MindbodyStaffSessionType> | null;
};

export type MindbodyGetTimeCardsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Information about time card entries, ordered by staff ID. */
	TimeCards?: Array<MindbodyTimeCardEvent> | null;
};

export type MindbodyGetTipsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about tips given to staff members within the given date range. Results are ordered by StaffId. */
	Tips?: Array<MindbodyTip> | null;
};

/** Get transactions response properties */
export type MindbodyGetTransactionsResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains the transaction objects, each of which describes the transaction details for a purchase event. */
	Transactions?: Array<MindbodyTransaction> | null;
};

export type MindbodyGetUnavailabilitiesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about unavailabilities */
	Unavailabilities?: Array<MindbodyUnavailabilityPlain> | null;
};

export type MindbodyGetWaitlistEntriesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the waiting list entries. */
	WaitlistEntries?: Array<MindbodyWaitlistEntry> | null;
};

export type MindbodyGiftCard = {
	/** The gift card's `ProductID`. */
	Id?: number | null;
	/** The IDs of the locations where the gift card is sold. */
	LocationIds?: Array<number> | null;
	/** A description of the gift card. */
	Description?: string | null;
	/** When `true`, indicates that the gift card can be edited by the client. */
	EditableByConsumer?: boolean | null;
	/** The value of the gift card. */
	CardValue?: number | null;
	/** The sale price of the gift card, if applicable. */
	SalePrice?: number | null;
	/** When `true`, indicates that the gift card is sold online. */
	SoldOnline?: boolean | null;
	/** A list of IDs for membership restrictions, if this card is restricted to members with certain types of memberships. */
	MembershipRestrictionIds?: Array<number> | null;
	/** The terms of the gift card. */
	GiftCardTerms?: string | null;
	/** Contact information for the gift card. */
	ContactInfo?: string | null;
	/** When `true`, indicates that the logo should be displayed on the gift card. */
	DisplayLogo?: boolean | null;
	/** A list of layouts available for the gift card. */
	Layouts?: Array<MindbodyGiftCardLayout> | null;
};

/** Gift card layout */
export type MindbodyGiftCardLayout = {
	/** The ID of the layout. */
	LayoutId?: number | null;
	/** The name of the layout. */
	LayoutName?: string | null;
	/** The URL of the layout. */
	LayoutUrl?: string | null;
};

export type MindbodyItemBase = Record<string, MindbodyJsonValue>;

/** Contains information about an itinerary appointment. */
export type MindbodyItineraryEvent = {
	/** The prefered gender of the appointment provider. */
	GenderPreference?: string | null;
	/** The duration of the appointment. */
	Duration?: number | null;
	/** If a user has Complementary and Alternative Medicine features enabled, this property indicates the provider assigned to the appointment. */
	ProviderId?: string | null;
	/** The unique ID of the appointment. */
	Id?: number | null;
	/** The status of this appointment. */
	Status?: string | null;
	/** The date and time the appointment is to start. */
	StartDateTime?: string | null;
	/** The date and time the appointment is to end. */
	EndDateTime?: string | null;
	/** Any notes associated with the appointment. */
	Notes?: string | null;
	/** When `true`, indicates that the staff member was requested specifically by the client. */
	StaffRequested?: boolean | null;
	/** The ID of the program to which this appointment belongs. */
	ProgramId?: number | null;
	/** The ID of the session type of this appointment. */
	SessionTypeId?: number | null;
	/** The ID of the location where this appointment is to take place. */
	LocationId?: number | null;
	/** The ID of the staff member providing the service for this appointment. */
	StaffId?: number | null;
	Staff?: MindbodyAppointmentStaff | null;
	/** The RSSID of the client who is booked for this appointment. */
	ClientId?: string | null;
	/** When `true`, indicates that this is the client's first appointment at this site. */
	FirstAppointment?: boolean | null;
	/** When `true`, indicates that the client should be added to a specific appointment waiting list. When `false`, the client should not be added to the waiting list. Default: *false* */
	IsWaitlist?: boolean | null;
	/** The unique ID of the appointment waitlist. */
	WaitlistEntryId?: number | null;
	/** The ID of the pass on the client's account that is to pay for this appointment. */
	ClientServiceId?: number | null;
	/** The resources this appointment is to use. */
	Resources?: Array<MindbodyResourceSlim> | null;
	/** Any AddOns associated with the appointment. */
	AddOns?: Array<MindbodyV6AddOnSmall> | null;
	/** Online Description associated with the appointment. */
	OnlineDescription?: string | null;
	/** The preparation time in minutes. */
	PreparationTime?: number | null;
	/** The finish time in minutes. */
	FinishTime?: number | null;
};

export type MindbodyLeadChannel = {
	Id?: number | null;
	Name?: string | null;
	SalespipelineId?: number | null;
	UniversalCustomerId?: string | null;
	StudioId?: number | null;
};

/** A session level. */
export type MindbodyLevel = {
	/** Contains the Id given to this level. */
	Id?: number | null;
	/** Contains the name given to this level. */
	Name?: string | null;
	/** Contains a description of this level. */
	Description?: string | null;
};

export type MindbodyLiability = {
	/** The date and time at which the client agreed to the liability waiver for the business. */
	AgreementDate?: string | null;
	/** The client’s liability release status.<br /> When `true`, indicates that the client has agreed to the liability release for the business.<br /> When `false`, indicates that the client has not agreed to the liability release for the business. */
	IsReleased?: boolean | null;
	/** An ID indicating who released liability for the client. If the client agreed to the liability waiver by signing into an account online, this value is `null`. If a staff member marked the waiver as signed on behalf of the client, it is the staff member’s ID. `0` indicates that the business owner… */
	ReleasedBy?: number | null;
};

export type MindbodyLiabilityWaiverClient = {
	/** The client's ID. */
	Id?: string | null;
	/** When `true`, the client has agreed to the business's liability waiver. */
	LiabilityRelease?: boolean | null;
	Liability?: MindbodyLiability | null;
};

export type MindbodyLocation = {
	BusinessId?: number | null;
	SiteId?: number | null;
	BusinessDescription?: string | null;
	AdditionalImageURLs?: Array<string> | null;
	FacilitySquareFeet?: number | null;
	ProSpaFinderSite?: boolean | null;
	HasClasses?: boolean | null;
	PhoneExtension?: string | null;
	Action?: string | null;
	Id?: number | null;
	Name?: string | null;
	Address?: string | null;
	Address2?: string | null;
	Tax1?: number | null;
	Tax2?: number | null;
	Tax3?: number | null;
	Tax4?: number | null;
	Tax5?: number | null;
	Phone?: string | null;
	City?: string | null;
	StateProvCode?: string | null;
	PostalCode?: string | null;
	Latitude?: number | null;
	Longitude?: number | null;
	DistanceInMiles?: number | null;
	ImageURL?: string | null;
	Description?: string | null;
	HasSite?: boolean | null;
	CanBook?: boolean | null;
	NumberTreatmentRooms?: number | null;
	Active?: boolean | null;
	InvActive?: boolean | null;
	WsShow?: boolean | null;
	Email?: string | null;
	ContactName?: string | null;
	ShipAddress?: string | null;
	ShipState?: string | null;
	ShipPostal?: string | null;
	ShipPhone?: string | null;
	ShipPOC?: string | null;
	TaxGrouping?: boolean | null;
	LabelTax1?: string | null;
	LabelTax2?: string | null;
	LabelTax3?: string | null;
	LabelTax4?: string | null;
	LabelTax5?: string | null;
	WAC?: boolean | null;
	ShipAddress2?: string | null;
	MasterLocId?: number | null;
	StreetAddress?: string | null;
	Country?: string | null;
	Ext?: string | null;
	Amenities?: Array<MindbodyAmenity> | null;
	TotalNumberOfDeals?: number | null;
	TotalNumberOfRatings?: number | null;
	AverageRating?: number | null;
};

export type MindbodyMembership = {
	/** The membership id. */
	MembershipId?: number | null;
	/** The membership name. */
	MembershipName?: string | null;
	/** The priority/sort order. */
	Priority?: number | null;
	/** The membership discount for retail as a percentage. */
	MemberRetailDiscount?: number | null;
	/** The membership discount for services as a percentage. */
	MemberServiceDiscount?: number | null;
	/** Allow clients in this membership to schedule unpaid. */
	AllowClientsToScheduleUnpaid?: boolean | null;
	/** List of programs that are restricted to clients in this membership only. */
	OnlineBookingRestrictedToMembersOnly?: Array<MindbodyProgramMembership> | null;
	/** Day of month scheduling opens for next month. Unrestricted is a null value. */
	DayOfMonthSchedulingOpensForNextMonth?: number | null;
	/** Restrict self sign in to members only. */
	RestrictSelfSignInToMembersOnly?: boolean | null;
	/** Allow members to book appointments without paying. */
	AllowMembersToBookAppointmentsWithoutPaying?: boolean | null;
	/** Allow members to purchase non-members services. */
	AllowMembersToPurchaseNonMembersServices?: boolean | null;
	/** Allow members to purchase non-members products. */
	AllowMembersToPurchaseNonMembersProducts?: boolean | null;
	/** Indicates if the membership is active. */
	IsActive?: boolean | null;
	/** Number of days before the scheduling window that members with this membership get early access. */
	EarlyAccessDaysBeforeSchedulingWindow?: number | null;
};

export type MindbodyMembershipTypeRestriction = {
	/** The ID of the membership that is allowed to purchase the contract. */
	Id?: number | null;
	/** The name of the membership type. */
	Name?: string | null;
};

export type MindbodyMobileProvider = {
	Id?: number | null;
	Active?: boolean | null;
	ProviderName?: string | null;
	ProviderAddress?: string | null;
};

/** Represents an error that occurred during a non-critical operation. */
export type MindbodyOperationErrorResponse = {
	/** The name of the operation that failed (e.g., "CreditCardStorage", "WelcomeEmail", "MailingList", "ContactManagement", "ClientIndexes", "ClientRelationships"). */
	Operation?: string | null;
	/** A description of the error that occurred. */
	Message?: string | null;
};

export type MindbodyPackage = {
	/** The ID of the package. */
	Id?: number | null;
	/** The name of the package. */
	Name?: string | null;
	/** The discount percentage applied to the package. */
	DiscountPercentage?: number | null;
	/** When `true`, only products that can be sold online are returned.<br /> When `false`, all products are returned. */
	SellOnline?: boolean | null;
	/** Information about the services in the packages. */
	Services?: Array<MindbodyService> | null;
	/** Information about the products in the packages. */
	Products?: Array<MindbodyProduct> | null;
};

/** Contains information about the pagination used. */
export type MindbodyPagination = {
	/** Page number of results in dataset. */
	PageNumber?: number | null;
	/** Number of results returned in this response. */
	PageSize?: number | null;
	/** Total number of results in dataset. */
	TotalResultCount?: number | null;
	/** Total number of page in dataset. */
	TotalPageCount?: number | null;
};

/** Contains information about the pagination to use. */
export type MindbodyPaginationResponse = {
	/** Limit from pagination request */
	RequestedLimit?: number | null;
	/** Offset from pagination request */
	RequestedOffset?: number | null;
	/** Number of results returned in this response */
	PageSize?: number | null;
	/** Total number of results in dataset */
	TotalResults?: number | null;
};

/** Contains information about any payment processing failure. Specifically for when an SCA challenge is */
export type MindbodyPaymentProcessingFailure = {
	/** Returned only if SCA challenge is indicated. */
	Type?: string | null;
	/** Returned only if SCA challenge is indicated. */
	Message?: string | null;
	/** Returned only if SCA challenge is indicated. */
	AuthenticationRedirectUrl?: string | null;
};

export type MindbodyPaymentType = {
	/** The Payment Type Id used for api calls. */
	Id?: number | null;
	/** Payment Type Name */
	PaymentTypeName?: string | null;
	/** Check if Payment type is active. */
	Active?: boolean | null;
	/** Payment type fee. */
	Fee?: number | null;
};

/** Contains information about the PickASpot classes. */
export type MindbodyPickASpotClass = {
	/** The unique ID of the Site. */
	SiteId?: number | null;
	/** The unique ID of the Location. */
	LocationId?: number | null;
	/** The unique ID of the Class. */
	ClassId?: string | null;
	/** The unique Class external ID. */
	ClassExternalId?: string | null;
	/** Contains the class name. */
	ClassName?: string | null;
	/** Class start time. */
	ClassStartTime?: string | null;
	/** Class end time. */
	ClassEndTime?: string | null;
	/** Contains information about the Class maximum capacity. */
	ClassMaximumCapacity?: number | null;
	/** The unique Room ID. */
	RoomId?: string | null;
	Spots?: MindbodySpot | null;
	/** Contains information about the reservation collection. */
	Reservations?: Array<MindbodyReservation> | null;
};

export type MindbodyPricingRelationships = {
	PaysFor?: Array<number> | null;
	PaidBy?: Array<number> | null;
};

/** Represents a product. */
export type MindbodyProduct = {
	/** The unique ID associated with product. */
	ProductId?: number | null;
	/** The barcode number of the product. This is the `PurchasedItems[].BarcodeId` returned from GET Sales. */
	Id?: string | null;
	/** The revenue category ID of the product. Use this ID when calling the GET Categories endpoint. */
	CategoryId?: number | null;
	/** The SubCategory ID of the product. Use this ID when calling the GET Categories endpoint. */
	SubCategoryId?: number | null;
	/** The SecondaryCategory ID of the product. Use this ID when calling the GET Categories endpoint. */
	SecondaryCategoryId?: number | null;
	/** The price of the product. */
	Price?: number | null;
	/** If tax inclusive-pricing is enabled, this field shows how much tax was added to the price. To fetch this value `LocationId` must be passed as a query parameter. */
	TaxIncluded?: number | null;
	/** The tax rate that was applied to this purchase. To fetch this value `LocationId` must be passed as a query parameter. */
	TaxRate?: number | null;
	/** The unique ID of the product group. */
	GroupId?: number | null;
	/** The name of the product. */
	Name?: string | null;
	/** The online price of the product. */
	OnlinePrice?: number | null;
	/** A short text description of the product. */
	ShortDescription?: string | null;
	/** A long, more detailed text description of the product. */
	LongDescription?: string | null;
	/** The Type group of the product. */
	TypeGroup?: number | null;
	/** The unique ID of the supplier of product. */
	SupplierId?: number | null;
	/** The Supplier Name of the product. */
	SupplierName?: string | null;
	/** The URL of the image associated with this product. */
	ImageURL?: string | null;
	Color?: MindbodyColor | null;
	Size?: MindbodySize | null;
	/** The ID number attributed to the product by the manufacturer. */
	ManufacturerId?: string | null;
};

export type MindbodyProductsInventory = {
	/** A ProductId of the product. */
	ProductId?: number | null;
	/** The Id is barcode Id of the product. */
	BarcodeId?: string | null;
	/** The LocationId of the product. */
	LocationId?: number | null;
	/** UnitsLogged of the product. */
	UnitsLogged?: number | null;
	/** UnitsSold of the product. */
	UnitsSold?: number | null;
	/** The units in stock of the product */
	UnitsInStock?: number | null;
	/** ReorderLevel of the product. */
	ReorderLevel?: number | null;
	/** MaxLevel of the product. */
	MaxLevel?: number | null;
	/** CreatedDateTimeUTC of the product. */
	CreatedDateTimeUTC?: string | null;
	/** ModifiedDateTimeUTC of the product. */
	ModifiedDateTimeUTC?: string | null;
};

export type MindbodyProgram = {
	CancelOffset?: number | null;
	Id?: number | null;
	Name?: string | null;
	ScheduleType?: string | null;
	ContentFormat?: string | null;
	OnlineBookingDisabled?: boolean | null;
	ScheduleOffset?: number | null;
	ScheduleOffsetEnd?: number | null;
	PricingRelationships?: MindbodyPricingRelationships | null;
};

export type MindbodyProgramMembership = {
	/** The service category’s ID. */
	Id?: number | null;
	/** The name of this service category. */
	Name?: string | null;
};

export type MindbodyPromoCode = {
	/** ID of the promo code */
	PromotionID?: number | null;
	/** Name of the promo code */
	Name?: string | null;
	/** The code of the promocode. */
	Code?: string | null;
	/** Indicates that promocode is active. */
	Active?: boolean | null;
	Discount?: MindbodyDiscount | null;
	/** The promocode activation date. */
	ActivationDate?: string | null;
	/** The promocode expiration date. */
	ExpirationDate?: string | null;
	/** The maximun number of uses. */
	MaxUses?: number | null;
	/** Number of Autopays */
	NumberOfAutopays?: number | null;
	/** The number of days a client has to use a promocode after they are no longer a prospect. */
	DaysAfterCloseDate?: number | null;
	/** Indicates if promocode to be redeemed online in consumer mode. */
	AllowOnline?: boolean | null;
	/** Promo code last modified date and time */
	LastModifiedDateTime?: string | null;
	/** What days the promo code can be used */
	DaysValid?: Array<string> | null;
	/** Contains information about a promocode applicable items. */
	ApplicableItems?: Array<MindbodyApplicableItem> | null;
};

export type MindbodyProspectStage = {
	/** When `true`, indicates that the client is a prospect at the business and has not yet purchased any of the business pricing options. When `false`, indicates that the client has already purchased at least one pricing option from the business. */
	Active?: boolean | null;
	/** A description of the prospect stage. */
	Description?: string | null;
	/** The ID of the prospect stage assigned to the client. */
	Id?: number | null;
};

export type MindbodyPurchaseAccountCreditResponse = {
	/** The amount paid for the gift card by the purchaser. */
	AmountPaid?: number | null;
	/** The consumer transaction fee that applies to the purchase. Only returned when a fee applies. This fee is already included in AmountPaid; do not add it again when displaying totals to the end user. */
	TransactionFee?: number | null;
	/** The client ID of the purchaser. */
	ClientId?: string | null;
	/** The sale ID of the gift card. */
	SaleId?: number | null;
	/** Whether or not an email receipt was sent to the purchaser. If true, a receipt was sent. */
	EmailReceipt?: boolean | null;
	/** Any cart processing failures, for example when SCA challenged, the cart is in PaymentAuthenticationRequired state and at least one of the failures listed will provide an authentication Url. */
	PaymentProcessingFailures?: Array<MindbodyPaymentProcessingFailure> | null;
};

/** Response model for POST PurchaseContract endpoint */
export type MindbodyPurchaseContractResponse = {
	/** The ID of the client who is purchasing the contract. */
	ClientId?: string | null;
	/** The Unique ID of the client who is purchasing the contract. */
	UniqueClientId?: number | null;
	/** The ID of the location where the contract is being purchased. */
	LocationId?: number | null;
	/** The ID of the general contract being purchased. */
	ContractId?: number | null;
	/** The ID of the specific contract being purchased by this specific client, not to be confused with the `ContractId`, which refers to a general contract that the business offers. */
	ClientContractId?: number | null;
	Totals?: MindbodyPurchaseContractResponseTotals | null;
	/** Contains information only if SCA challenge is indicated. */
	PaymentProcessingFailures?: Array<MindbodyPaymentProcessingFailure> | null;
};

/** Totals for the purchase */
export type MindbodyPurchaseContractResponseTotals = {
	/** Total payment amount */
	Total?: number | null;
	/** The consumer transaction fee that applies to the purchase. Only returned when a fee applies. This fee is already included in Total; do not add it again when displaying totals to the end user. */
	TransactionFee?: number | null;
	/** Sub total. For VAT, sum of asking prices (include taxes, excludes discounts). For non vat, excludes taxes and discounts. */
	SubTotal?: number | null;
	/** Discount */
	Discount?: number | null;
	/** Tax */
	Tax?: number | null;
};

export type MindbodyPurchaseGiftCardResponse = {
	/** The barcode ID assigned to the purchased gift card. */
	BarcodeId?: string | null;
	/** The monetary value of the gift card. */
	Value?: number | null;
	/** The amount paid for the gift card by the purchaser. */
	AmountPaid?: number | null;
	/** The consumer transaction fee that applies to the purchase. Only returned when a fee applies. This fee is already included in AmountPaid; do not add it again when displaying totals to the end user. */
	TransactionFee?: number | null;
	/** The name of the purchaser. */
	FromName?: string | null;
	/** The ID of the layout used for this gift card. */
	LayoutId?: number | null;
	/** Whether or not an email receipt was sent to the purchaser. If true, a receipt was sent. */
	EmailReceipt?: boolean | null;
	/** The client ID of the purchaser. */
	PurchaserClientId?: string | null;
	/** The purchaser’s email address. */
	PurchaserEmail?: string | null;
	/** The recipient’s email address. */
	RecipientEmail?: string | null;
	/** The sale ID of the gift card. */
	SaleId?: number | null;
	/** Any cart processing failures, for example when SCA challenged, the cart is in PaymentAuthenticationRequired state and at least one of the failures listed will provide an authentication Url. */
	PaymentProcessingFailures?: Array<MindbodyPaymentProcessingFailure> | null;
};

export type MindbodyPurchasedItem = {
	/** The ID which gets assigned to the item when item is added to the cart. */
	SaleDetailId?: number | null;
	/** The ID of the purchased item. Use this ID when calling the GET Services or GET Products endpoint. */
	Id?: number | null;
	/** When `true`, indicates that the purchased item was a pricing option for a service. */
	IsService?: boolean | null;
	/** The barcode number of the purchased item. Use this ID when calling the GET Products endpoint. */
	BarcodeId?: string | null;
	/** The description of the sale transaction/pricing option. */
	Description?: string | null;
	/** The contract purchased by the client. Use this ID when calling the GET Contract endpoint. */
	ContractId?: number | null;
	/** The revenue category ID used for sale. Use this ID when calling the GET Categories endpoint. */
	CategoryId?: number | null;
	/** The ID of revenue subcategory. */
	SubCategoryId?: number | null;
	/** er Unit Price of the item purchased. */
	UnitPrice?: number | null;
	/** Quantity of the purchased item, applicable for products only. Note: Negative numbers indicate returned items. */
	Quantity?: number | null;
	/** The percent discount that was applied to the items subtotal. */
	DiscountPercent?: number | null;
	/** The total discount amount that was applied to the items subtotal. */
	DiscountAmount?: number | null;
	/** A decimal representation of the first tax rate that was applied to the items subtotal. */
	Tax1?: number | null;
	/** A decimal representation of the second tax rate that was applied to the items subtotal. */
	Tax2?: number | null;
	/** A decimal representation of the third tax rate that was applied to the items subtotal. */
	Tax3?: number | null;
	/** A decimal representation of the fourth tax rate that was applied to the items subtotal. */
	Tax4?: number | null;
	/** A decimal representation of the fifth tax rate that was applied to the items subtotal. */
	Tax5?: number | null;
	/** Total tax amount that is summation of tax1, tax2, tax3, tax4 and tax5. */
	TaxAmount?: number | null;
	/** The items total, once discounts and/or tax was applied. */
	TotalAmount?: number | null;
	/** Note made by the customer while purchasing item. */
	Notes?: string | null;
	/** When `true`, indicates that the purchased item is returned, `false` otherwise. */
	Returned?: boolean | null;
	/** The payment reference ID generated during payment of sold item. */
	PaymentRefId?: number | null;
	/** The expiration date of the pricing option purchased. */
	ExpDate?: string | null;
	/** The activation date of pricing option purchased. */
	ActiveDate?: string | null;
	/** The ClientId of the recipient for this purchased item. This value may differ from the Sale’s ClientId when items are purchased for another client (e.g., gifting). Used to attribute the entitlement/ownership of the item to a client other than the purchaser. */
	RecipientClientId?: number | null;
};

/** The created subscription */
export type MindbodyPushCreateSubscriptionResponse = {
	/** The events that are to be sent to this subscription's `webhookUrl`. */
	eventIds?: Array<string> | null;
	/** The event schema version associated with the subscription. Currently, this is always `1`. */
	eventSchemaVersion?: number | null;
	/** An arbitrary ID that can be specified in the POST Subscription request body, and is saved for the requesting developer's use. */
	referenceId?: string | null;
	/** The subscription's current status. *Possible Values:* 1. `PendingActivation` - The subscription is created but not receiving event notifications. To start receiving event notifications, set the subscription’s status to `Active` using the PATCH Subscription endpoint. 2. `Active` - The… */
	status?: string | null;
	/** The UTC date and time when the subscription's status was last updated. */
	statusChangeDate?: string | null;
	/** A message generated by Mindbody that explains why a subscription's status changed. */
	statusChangeMessage?: string | null;
	/** The first name of the developer or Mindbody staff member who changed the subscription's status. */
	statusChangeUser?: string | null;
	/** The UTC date and time when the subscription was created. */
	subscriptionCreationDateTime?: string | null;
	/** The subscription's ID (a GUID). */
	subscriptionId?: string | null;
	/** The webhook to which the listed `eventIds` are sent. */
	webhookUrl?: string | null;
	/** Whether the subscription's signing key (messageSignatureKey, which Mindbody returns only here) was stored on this tenant as its webhook secret, where the event check reads it. When false, events to this subscription are refused: deactivate it and create it again once the tenant has a key store. */
	signatureKeyStored?: boolean | null;
};

/** Returned after a subscription is deactivated */
export type MindbodyPushDeactivateSubscriptionResponse = {
	/** The UTC date and time when the deactivation took place. */
	deactivationDateTime?: string | null;
	/** A message about the deactivation request. Unless an error occurs, this message always `"Subscription deactivated successfully."`. */
	message?: string | null;
	/** The subscription's reference ID, assigned when the subscription was created. */
	referenceId?: string | null;
	/** The subscription ID (a GUID). */
	subscriptionId?: string | null;
};

/** A wrapper for returning subscription metrics to API users */
export type MindbodyPushGetMetricsResponse = {
	/** Contains the metrics for the passed subscription */
	items?: Array<MindbodyPushMetric> | null;
};

/** A wrapper for a get subscriptions request */
export type MindbodyPushGetSubscriptionsResponse = {
	/** A list of subscriptions */
	items?: Array<MindbodyPushSubscription> | null;
};

/** Metrics for subscription */
export type MindbodyPushMetric = {
	/** The UTC date and time when the subscription was created. */
	creationDateTime?: string | null;
	/** The number of event notifications Mindbody attempted to deliver to the subscription `webhookUrl`, including retries. */
	messagesAttempted?: number | null;
	/** The number of event notifications Mindbody successfully delivered to the subscription `webhookUrl`. */
	messagesDelivered?: number | null;
	/** The number of event notifications that Mindbody stopped trying to send after 3 hours. */
	messagesFailed?: number | null;
	/** The number of event notifications where MINDBODY received a failure response from the subscription `webhookUrl`. */
	messagesUndelivered?: number | null;
	/** The subscription's current status. **Possible Values**:<br /> `PendingActivation` - The subscription is created but not receiving event notifications.To start receiving event notifications, set the subscription’s status to Active using the PATCH Subscription endpoint.<br /> `Active` - The… */
	status?: string | null;
	/** The UTC date and time when the subscription `status` was last updated. */
	statusChangeDate?: string | null;
	/** The subscription's ID (a GUID). */
	subscriptionId?: string | null;
};

/** A webhook subscription */
export type MindbodyPushSubscription = {
	/** The events that are to be sent to this subscription's `webhookUrl`. */
	eventIds?: Array<string> | null;
	/** The event schema version associated with the subscription. Currently, this is always `1`. */
	eventSchemaVersion?: number | null;
	/** An arbitrary ID that can be specified in the POST Subscription request body, and is saved for the requesting developer's use. */
	referenceId?: string | null;
	/** The subscription's current status. *Possible Values:* 1. `PendingActivation` - The subscription is created but not receiving event notifications. To start receiving event notifications, set the subscription’s status to `Active` using the PATCH Subscription endpoint. 2. `Active` - The… */
	status?: string | null;
	/** The UTC date and time when the subscription's status was last updated. */
	statusChangeDate?: string | null;
	/** A message generated by Mindbody that explains why a subscription's status changed. */
	statusChangeMessage?: string | null;
	/** The first name of the developer or Mindbody staff member who changed the subscription's status. */
	statusChangeUser?: string | null;
	/** The UTC date and time when the subscription was created. */
	subscriptionCreationDateTime?: string | null;
	/** The subscription's ID (a GUID). */
	subscriptionId?: string | null;
	/** The webhook to which the listed `eventIds` are sent. */
	webhookUrl?: string | null;
};

/** Jim is a RelationshipName1 of John. John is a RelationshipName2 of Jim. */
export type MindbodyRelationship = {
	/** The ID of the relationship. */
	Id?: number | null;
	/** The name of the first relationship. */
	RelationshipName1?: string | null;
	/** The name of the second relationship. */
	RelationshipName2?: string | null;
};

export type MindbodyRemoveClientFromClassResponse = {
	Class?: MindbodyClass | null;
};

/** Remove Clients From Classes Response */
export type MindbodyRemoveClientsFromClassesResponse = {
	PaginationResponse?: MindbodyPaginationResponse | null;
	/** Contains information about the classes from which the clients were removed. */
	Classes?: Array<MindbodyClass> | null;
	/** Contains information about the errors */
	Errors?: Array<MindbodyV6ApiError> | null;
};

export type MindbodyRemoveFromWaitlistResponse = Record<
	string,
	MindbodyJsonValue
>;

/** Contains information about the reservation. */
export type MindbodyReservation = {
	/** The unique reservation ID. */
	ReservationId?: string | null;
	/** The unique reservation external ID. */
	ReservationExternalId?: string | null;
	/** The unique class ID. */
	ClassId?: string | null;
	/** The unique class external ID. */
	ClassExternalId?: string | null;
	/** The unique member external ID. */
	MemberExternalId?: string | null;
	/** Contains information about the reservation type. */
	ReservationType?: string | null;
	Spots?: MindbodySpot | null;
	/** Boolean value whether it is confirmed. */
	IsConfirmed?: boolean | null;
	/** Contains information about the confirmation date. */
	ConfirmationDate?: string | null;
};

export type MindbodyResource = {
	Id?: number | null;
	Name?: string | null;
};

/** An availability of a resource */
export type MindbodyResourceAvailability = {
	/** Id */
	ResourceId?: number | null;
	/** Starts */
	StartDateTime?: string | null;
	/** Ends */
	EndDateTime?: string | null;
	/** List of SessionTypeIds that this availability is restricted to. If empty, no restrictions. */
	SessionTypeIds?: Array<number> | null;
	/** List of ProgramIds that this availability is restricted to. If empty, no restrictions. */
	ProgramIds?: Array<number> | null;
};

/** Contains information about resources, such as rooms. */
export type MindbodyResourceSlim = {
	/** The ID of the resource being used for this appointment. */
	Id?: number | null;
	/** The name of the resource being used for this appointment. */
	Name?: string | null;
};

/** Contains information about the response message detail. */
export type MindbodyResponseDetails = {
	/** Contains information about the response status. */
	Status?: string | null;
	/** The unique transaction ID. */
	TransactionId?: string | null;
	/** Contains information about the response message detail. */
	Message?: string | null;
};

/** ReturnSaleResponse */
export type MindbodyReturnSaleResponse = {
	/** The returned sale ID */
	ReturnSaleID?: number | null;
	/** The trainer ID who returned the sale */
	TrainerID?: number | null;
	/** The returned amount */
	Amount?: number | null;
};

/** Contains the Sale details. */
export type MindbodySale = {
	/** The sale ID. */
	Id?: number | null;
	/** The date the item was sold. */
	SaleDate?: string | null;
	/** The time the item was sold. */
	SaleTime?: string | null;
	/** The date and time the item was sold. */
	SaleDateTime?: string | null;
	/** The date and time the item was sold originally. */
	OriginalSaleDateTime?: string | null;
	/** The sales representative ID */
	SalesRepId?: number | null;
	/** The ID of the client who made the purchase. */
	ClientId?: string | null;
	/** Recipient Client Id. Note: This field will be deprecated in a future release. This information will live inside the `PurchasedItems` list instead, since items can be purchased to different recipients. */
	RecipientClientId?: number | null;
	/** Contains the `PurchasedItem` objects that describe the purchased items. */
	PurchasedItems?: Array<MindbodyPurchasedItem> | null;
	/** The ID of the location where the sale takes place. */
	LocationId?: number | null;
	/** Contains the `SalePayment` objects that describe the payments that contributed to this sale. */
	Payments?: Array<MindbodySalePayment> | null;
};

export type MindbodySalePayment = {
	/** A unique identifier for this payment. */
	Id?: number | null;
	/** The total amount of sales that were made on the sale date, including all payment methods that were used and taxes that were collected. */
	Amount?: number | null;
	/** The method used to make this payment. */
	Method?: number | null;
	/** The payment method type used for the client’s purchase. */
	Type?: string | null;
	/** Payment notes that are entered under the selected payment method in the Retail screen before completing the sale. */
	Notes?: string | null;
	/** The ID of transaction. Use this ID when calling the GET Transactions endpoint. */
	TransactionId?: number | null;
};

export type MindbodySalesRep = {
	/** The first name of the sales representative. */
	FirstName?: string | null;
	/** The staff ID of the sales representative. */
	Id?: number | null;
	/** The last name of the sales representative. */
	LastName?: string | null;
	/** This value is the number that identifies the type of sales representative assigned to this client. One to six types of sales representatives can be assigned to a client at any given time, depending on site settings. */
	SalesRepNumber?: number | null;
	/** A list of the different types of sales representative functions assigned to this staff member. */
	SalesRepNumbers?: Array<number> | null;
};

/** This is the sales rep DTO */
export type MindbodySalesRepResponse = {
	/** The unique Id of the sales rep */
	Id?: number | null;
	/** The firstname of the sales rep */
	FirstName?: string | null;
	/** The lastname of the sales rep */
	LastName?: string | null;
	/** The sales rep Ids that are assigned to the rep */
	SalesRepNumbers?: Array<number> | null;
};

export type MindbodyScheduledServiceEarningsEvent = {
	/** The ID of the staff member who taught the class. */
	StaffId?: number | null;
	/** The class' ID. */
	ScheduledServiceId?: number | null;
	/** The type of the scheduled service; i.e, a class, appointment, or enrollment. */
	ScheduledServiceType?: string | null;
	/** The total monetary amount the staff is to be paid for this class. */
	Earnings?: number | null;
	DateTime?: string | null;
};

/** Semesters help you quickly classify enrollments. */
export type MindbodySemester = {
	/** This semester’s unique ID. */
	Id?: number | null;
	/** Name of the semester. */
	Name?: string | null;
	/** The description of the semester. */
	Description?: string | null;
	/** Start date of the semester. */
	StartDate?: string | null;
	/** End date of the semester. */
	EndDate?: string | null;
	/** Discount for multiple registration in the semester. */
	MultiRegistrationDiscount?: number | null;
	/** Registration deadline of the semester. */
	MultiRegistrationDeadline?: string | null;
	/** When `true`, indicates that the semester is active. */
	Active?: boolean | null;
};

export type MindbodyService = {
	/** The cost of the pricing option when sold at a physical location. */
	Price?: number | null;
	/** The cost of the pricing option when sold online. */
	OnlinePrice?: number | null;
	/** The amount of tax included in the price, if inclusive pricing is enabled. */
	TaxIncluded?: number | null;
	/** The ID of the program that this pricing option applies to. */
	ProgramId?: number | null;
	/** The tax rate applied to the pricing option. This field is populated only when you include a `LocationID` in the request. */
	TaxRate?: number | null;
	/** The unique ID of this pricing option. This is the `PurchasedItems[].Id` returned from GET Sales. */
	ProductId?: number | null;
	/** The barcode ID of the pricing option. This is the `PurchasedItems[].BarcodeId` returned from GET Sales. */
	Id?: string | null;
	/** The name of the pricing option. */
	Name?: string | null;
	/** The initial count of usages available for the pricing option. */
	Count?: number | null;
	/** When true, filters to the pricing options that can be sold online. Default: *false* */
	SellOnline?: boolean | null;
	/** When `true`, indicates that the pricing option is allowed to be purchased in a contract or package. When `false`, indicates that the pricing option is not allowed to be purchased in a contract or package. */
	SaleInContractOnly?: boolean | null;
	/** The type of the pricing option, either Drop-in, Series, or Unlimited. */
	Type?: string | null;
	/** The date the pricing option begins its activation, either the date of sale or the date the client first used it for a visit. */
	ExpirationType?: string | null;
	/** The unit, either days or months, of `ExpirationLength`, indicating how long the pricing option is active for. */
	ExpirationUnit?: string | null;
	/** The number of days or months that the pricing option is active for. */
	ExpirationLength?: number | null;
	/** The revenue category of the pricing option. */
	RevenueCategory?: string | null;
	/** The ID that this pricing option grants membership to. */
	MembershipId?: number | null;
	/** The location IDs where this pricing option is sold. */
	SellAtLocationIds?: Array<number> | null;
	/** The location IDs where this pricing option may be used. */
	UseAtLocationIds?: Array<number> | null;
	/** The priority of the pricing option, either High, Medium, or Low. */
	Priority?: string | null;
	/** Indicates if this pricing option is an introductory offer. */
	IsIntroOffer?: boolean | null;
	/** When `IsIntroOffer` is true, this indicates if this introductory offer may be purchased by new clients or new and existing clients. */
	IntroOfferType?: string | null;
	/** Indicates whether this pricing option is sold at discounted rates by third-party services, such as ClassPass. */
	IsThirdPartyDiscountPricing?: boolean | null;
	/** The name of the service category the pricing option belongs to. */
	Program?: string | null;
	/** If the pricing option has been marked discontinued. */
	Discontinued?: boolean | null;
	/** Restricted to members of these membership ids. */
	RestrictToMembershipIds?: Array<number> | null;
	/** Discounts applied of these membership ids. */
	ApplyMemberDiscountsOfMembershipIds?: Array<number> | null;
};

/** ServiceTag refers to Category and Subcategory fields for classes and appointments */
export type MindbodyServiceTag = {
	Id?: number | null;
	Name?: string | null;
};

export type MindbodySessionType = {
	Type?: string | null;
	DefaultTimeLength?: number | null;
	StaffTimeLength?: number | null;
	ProgramId?: number | null;
	NumDeducted?: number | null;
	Id?: number | null;
	Name?: string | null;
	Active?: boolean | null;
	Capacity?: number | null;
	ResourceRequired?: boolean | null;
	Category?: MindbodyServiceTag | null;
	Subcategory?: MindbodyServiceTag | null;
	OnlineDescription?: string | null;
	AvailableForAddOn?: boolean | null;
};

export type MindbodySessionTypeActiveSessionTimes = {
	/** Session type whose start times are listed in {Mindbody.PublicApi.Dto.Models.V6.AppointmentController.SessionTypeActiveSessionTimes.ActiveSessionTimes}. */
	SessionTypeId?: number | null;
	/** Start times that this session type offers. Empty when the session type has no active times in the requested window. */
	ActiveSessionTimes?: Array<string> | null;
};

/** Represents a shopping cart. */
export type MindbodyShoppingCart = {
	/** The shopping cart ID. */
	Id?: string | null;
	/** Contains information about the items in the shopping cart. */
	CartItems?: Array<MindbodyCartItem> | null;
	/** The cart’s total cost before taxes and discounts were applied. */
	SubTotal?: number | null;
	/** The monetary amount removed from the cart’s total cost by applied discounts. */
	DiscountTotal?: number | null;
	/** The monetary amount paid in taxes, included in the cart’s `GrandTotal`. */
	TaxTotal?: number | null;
	/** The cart’s total cost, including taxes and discounts. */
	GrandTotal?: number | null;
	/** Contains information returned from the first call to CheckoutShoppingCart. */
	Transactions?: Array<MindbodyTransactionResponse> | null;
	/** The ID of the sale associated with the shopping cart. */
	SaleId?: number | null;
};

export type MindbodySite = {
	/** When `true`, indicates that this site accepts American Express cards.<br /> When `false`, indicates that this site does not accept American Express credit cards. */
	AcceptsAmericanExpress?: boolean | null;
	/** When `true`, indicates that this site accepts Discover cards.<br /> When `false`, indicates that this site does not accept Discover credit cards. */
	AcceptsDiscover?: boolean | null;
	/** When `true`, indicates that this site accepts MasterCard cards.<br /> When `false`, indicates that this site does not accept MasterCard credit cards. */
	AcceptsMasterCard?: boolean | null;
	/** When `true`, indicates that this site accepts Visa cards.<br /> When `false`, indicates that this site does not accept Visa credit cards. */
	AcceptsVisa?: boolean | null;
	/** When `true`, indicates that this site allows access to its dashboard.<br /> When `false`, indicates that this site does not allow access to its dashboard. */
	AllowsDashboardAccess?: boolean | null;
	/** The site’s email address. */
	ContactEmail?: string | null;
	/** A description of the site. */
	Description?: string | null;
	/** The site ID. */
	Id?: number | null;
	/** The URL to the site’s logo. */
	LogoUrl?: string | null;
	/** The name of the site. */
	Name?: string | null;
	/** A hex code for a color the business owner uses in marketing. This color can be used to set a theme for an integration so that it matches the configured color-scheme for the business. */
	PageColor1?: string | null;
	/** The hex code for a second color, to be used in the same manner as `pageColor1`. */
	PageColor2?: string | null;
	/** The hex code for a third color, to be used in the same manner as `pageColor1`. */
	PageColor3?: string | null;
	/** The hex code for a fourth color, to be used in the same manner as `pageColor1`. */
	PageColor4?: string | null;
	/** The MINDBODY pricing level for the business. Possible values are: Accelerate - The business is on MINDBODY’s Accelerate pricing tier. Grow - The business is on MINDBODY’s Essential pricing tier. Legacy - The business is on an older MINDBODY pricing tier that is no longer offered. Listing - The… */
	PricingLevel?: string | null;
	/** When `true`, indicates that the business uses SMS text messages to communicate with its clients.<br /> When `false`, indicates that the business does not use SMS text messages to communicate with its clients. */
	SmsPackageEnabled?: boolean | null;
	/** When `true`, indicates that the total includes tax.<br /> When `false`, indicates that the total does not include tax. */
	TaxInclusivePrices?: boolean | null;
	/** The currency ISO code for the site. */
	CurrencyIsoCode?: string | null;
	/** The country code for the site. */
	CountryCode?: string | null;
	/** The time zone the site is located in. */
	TimeZone?: string | null;
	/** When `true`, indicates that direct debit can be used by clients at this site.<br /> When `false`, indicates that direct debit can not by used by clients at this site. */
	AcceptsDirectDebit?: boolean | null;
	/** The list of lead channels available for a subscriber/studio. */
	LeadChannels?: Array<MindbodyLeadChannel> | null;
	/** When `true`, indicates that per-staff pricing is enabled at this site.<br /> When `false`, indicates that per-staff pricing is not enabled at this site. */
	PerStaffPricing?: boolean | null;
};

export type MindbodySize = {
	/** The unique ID of the product size. */
	Id?: number | null;
	/** The name of the size of product. */
	Name?: string | null;
};

/** Contains information about the spot details. */
export type MindbodySpot = {
	/** Contains information about the collection of reserved spot numbers. */
	ReservedSpotNumbers?: Array<number> | null;
	/** Contains information about the collection of available spot numbers. */
	AvailableSpotNumbers?: Array<number> | null;
	/** Contains information about the collection of Unavailable spot numbers. */
	UnavailableSpotNumbers?: Array<number> | null;
};

export type MindbodyStaff = {
	/** The ID assigned to the staff member. */
	Id?: number | null;
	/** The staff member’s first name. */
	FirstName?: string | null;
	/** The staff member’s last name. */
	LastName?: string | null;
	/** The display name of the staff member. */
	DisplayName?: string | null;
	/** The staff member’s email address. */
	Email?: string | null;
	/** The staff member’s biography. This string contains HTML. */
	Bio?: string | null;
	/** The address of the staff member who is teaching the class. */
	Address?: string | null;
	/** The address2 of the staff member who is teaching the class. */
	Address2?: string | null;
	/** The staff member’s city. */
	City?: string | null;
	/** The staff member’s state. */
	State?: string | null;
	/** The staff member’s postal code. */
	PostalCode?: string | null;
	/** The staff member’s Foreign Zip code. */
	ForeignZip?: string | null;
	/** The staff member’s country. */
	Country?: string | null;
	/** The staff member’s work phone number. */
	WorkPhone?: string | null;
	/** The staff member’s home phone number. */
	HomePhone?: string | null;
	/** The staff member’s mobile phone number. */
	CellPhone?: string | null;
	/** When `true`, indicates that the staff member is Active. When `false`, indicates that the staff member is not Active. */
	Active?: boolean | null;
	/** When `true`, indicates that the staff member is a system . When `false`, indicates that the staff member is not system. */
	IsSystem?: boolean | null;
	/** The Staff's Smode Id */
	SmodeId?: number | null;
	/** When `true`, indicates that the staff member offers appointments. When `false`, indicates that the staff member does not offer appointments. */
	AppointmentTrn?: boolean | null;
	/** When `true`, indicates that the staff member can be scheduled for overlapping services. When `false`, indicates that the staff can only be scheduled for one service at a time in any given time-frame. */
	AlwaysAllowDoubleBooking?: boolean | null;
	/** When `true`, indicates that the staff member is an independent contractor. When `false`, indicates that the staff member is not an independent contractor. */
	IndependentContractor?: boolean | null;
	/** The URL of the staff member’s image, if one has been uploaded. */
	ImageUrl?: string | null;
	/** When `true`, indicates that the staff member is male. When `false`, indicates that the staff member is female. */
	IsMale?: boolean | null;
	/** When `true`, indicates that the staff member offers Reservation. When `false`, indicates that the staff member does not offer Reservation. */
	ReservationTrn?: boolean | null;
	/** If configured by the business owner, this field determines a staff member’s weight when sorting. Use this field to sort staff members on your interface. */
	SortOrder?: number | null;
	/** When `true`, indicates that the staff member has Multi Location Permission. When `false`, indicates that the staff member does not has Multi Location Permission. */
	MultiLocationPermission?: boolean | null;
	/** The staff member’s name. */
	Name?: string | null;
	/** A list of ProviderIds for the staff. */
	ProviderIDs?: Array<string> | null;
	StaffSettings?: MindbodyStaffSetting | null;
	/** When `true`, indicates that the staff is sales Rep 1 else `false`. */
	Rep?: boolean | null;
	/** When `true`, indicates that the staff is sales Rep 2 else `false`. */
	Rep2?: boolean | null;
	/** When `true`, indicates that the staff is sales Rep 3 else `false`. */
	Rep3?: boolean | null;
	/** When `true`, indicates that the staff is sales Rep 4 else `false`. */
	Rep4?: boolean | null;
	/** When `true`, indicates that the staff is sales Rep 5 else `false`. */
	Rep5?: boolean | null;
	/** When `true`, indicates that the staff is sales Rep 6 else `false`. */
	Rep6?: boolean | null;
	/** When `true`, indicates that the staff is assistant. When `false`, indicates that the staff is not assistant. */
	Assistant?: boolean | null;
	/** When `true`, indicates that the staff is assistant2. When `false`, indicates that the staff is not assistant2. */
	Assistant2?: boolean | null;
	/** The start date of employment. */
	EmploymentStart?: string | null;
	/** The end date of employment. */
	EmploymentEnd?: string | null;
	/** The custom staff ID assigned to the staff member. */
	EmpID?: string | null;
	/** The staff member’s default class pay rate (payscale) ID from tblPayRates.InstructorDefault1Rate. */
	DefaultClassPayRate?: number | null;
	/** A list of appointments for the staff. */
	Appointments?: Array<MindbodyAppointment> | null;
	/** A list of unavailabilities for the staff. */
	Unavailabilities?: Array<MindbodyUnavailability> | null;
	/** A list of availabilities for the staff. */
	Availabilities?: Array<MindbodyAvailability> | null;
	/** A list of LoginLocations for the staff */
	LoginLocations?: Array<MindbodyLocation> | null;
};

export type MindbodyStaffPermissionGroup = {
	/** The name of the permission group. */
	PermissionGroupName?: string | null;
	/** When `true`, the staff member’s permissions are restricted to specific IP addresses.<br /> When `false`, the staff member’s permissions are not restricted to specific IP addresses. */
	IpRestricted?: boolean | null;
	/** A list of the permissions allowed to the staff member. See [Permission Values](https://developers.mindbodyonline.com/PublicDocumentation/V6#epermission-values) for descriptions of the possible permissions. */
	AllowedPermissions?: Array<string> | null;
	/** A list of the permissions that the staff member is not allowed to exercise. See [Permission Values](https://developers.mindbodyonline.com/PublicDocumentation/V6#epermission-values) for descriptions of the possible permissions. */
	DeniedPermissions?: Array<string> | null;
};

export type MindbodyStaffSessionType = {
	/** The staff member Id */
	StaffId?: number | null;
	/** Contains the class description session type. */
	Type?: string | null;
	/** This session type’s unique Id. */
	Id?: number | null;
	/** The name of this session type. */
	Name?: string | null;
	/** The number of sessions that this session type deducts from the pricing option used to pay for this type of session. */
	NumDeducted?: number | null;
	/** This session type’s service category Id. */
	ProgramId?: number | null;
	/** This session type’s category. */
	Category?: string | null;
	/** This session type’s category Id. */
	CategoryId?: number | null;
	/** This session type’s subcategory. */
	Subcategory?: string | null;
	/** This session type’s subcategory Id. */
	SubcategoryId?: number | null;
	TimeLength?: number | null;
	/** Prep time in minutes */
	PrepTime?: number | null;
	/** Finish time in minutes */
	FinishTime?: number | null;
	/** The pay rate type */
	PayRateType?: string | null;
	/** The pay rate amount */
	PayRateAmount?: number | null;
};

/** contains the information about the staff settings. */
export type MindbodyStaffSetting = {
	/** When `true`, `DisplayName` of the staff will be displayed. When `false`, `DisplayName` will be displayed as null. */
	UseStaffNicknames?: boolean | null;
	/** When `true`, indicates that the Name contains both the `FirstName` and `LastName` of the staff. When `false`, indicates that the Name contains only the `FirstName` of the staff. */
	ShowStaffLastNamesOnSchedules?: boolean | null;
};

export type MindbodySubCategory = {
	/** The Id of the subcategory. */
	Id?: number | null;
	/** The name of the subcategory. */
	SubCategoryName?: string | null;
	/** When `true`, indicates that the subcategory is active. */
	Active?: boolean | null;
};

export type MindbodySubstituteClassTeacherResponse = {
	Class?: MindbodySubstituteTeacherClass | null;
};

/** Represents a single class instance. Used in SubstituteClassTeacher endpoint. */
export type MindbodySubstituteTeacherClass = {
	/** The class schedule ID of the requested class. */
	ClassScheduleId?: number | null;
	Location?: MindbodyV6Location | null;
	/** The total number of bookings allowed in the class. */
	MaxCapacity?: number | null;
	/** The total number of online bookings allowed in the class. */
	WebCapacity?: number | null;
	/** The total number of clients who are booked into the class prior to this call being made. */
	TotalBooked?: number | null;
	/** The total number of booked clients who are on the waiting list for the class prior to this call being made. */
	TotalBookedWaitlist?: number | null;
	/** The total number of bookings in the class made by online users, prior to this call being made. This property is the current number of bookings counted toward the `WebCapacity` limit. */
	WebBooked?: number | null;
	/** Identifies the semester assigned to this class. */
	SemesterId?: number | null;
	/** When `true`, indicates that the class has been canceled.<br /> When `false`, indicates that the class has not been canceled and may still be bookable. */
	IsCanceled?: boolean | null;
	/** When `true`, indicates that the class is being taught by a substitute teacher. */
	Substitute?: boolean | null;
	/** When `true`, indicates that the class is being shown to clients in consumer mode. */
	Active?: boolean | null;
	/** When `true`, indicates that the class has a waiting list and there is space available on the waiting list for another client.<br /> When `false`, indicates either that the class does not have a waiting list or there is no space available on the class waiting list. */
	IsWaitlistAvailable?: boolean | null;
	/** When `true`, indicates that this class is should not be shown to clients when `IsCancelled` is `true`.<br /> When `false`, indicates that this class is should be shown to clients when `IsCancelled` is `true`.<br /> This property can be ignored when the `IsCancelled` property is `false`. */
	HideCancel?: boolean | null;
	/** The unique identifier of the class. */
	Id?: number | null;
	/** When `true`, indicates that the class can be booked.<br /> When `false`, that the class cannot be booked at this time. */
	IsAvailable?: boolean | null;
	/** The date and time that this class is scheduled to start. */
	StartDateTime?: string | null;
	/** The date and time when this class is scheduled to end. */
	EndDateTime?: string | null;
	/** The last time the class was modified. */
	LastModifiedDateTime?: string | null;
	ClassDescription?: MindbodyClassDescription | null;
	Staff?: MindbodyV6Staff | null;
};

export type MindbodySuspendContractResponse = {
	Contract?: MindbodyClientContract | null;
};

export type MindbodyTerminateContractResponse = {
	Contract?: MindbodyClientContract | null;
};

export type MindbodyTimeCardEvent = {
	/** The ID of the requested staff member. */
	StaffId?: number | null;
	/** The staff member’s job title. */
	Task?: string | null;
	/** The time that the staff member started the job task. */
	TimeIn?: string | null;
	/** The time that the staff member stopped doing the job task. */
	TimeOut?: string | null;
	/** The number of hours on this time card, rounded to the nearest fourth decimal place. */
	Hours?: number | null;
	/** The hourly rate the business pays this staff for this `Task`. */
	HourlyRate?: number | null;
	/** The total amount earned by the staff member for this time card entry. */
	Earnings?: number | null;
};

export type MindbodyTip = {
	/** The ID of the staff member the tip is for. */
	StaffId?: number | null;
	/** The sale’s ID associated with the tip. */
	SaleId?: number | null;
	/** The date and time when the tip was given. */
	SaleDateTime?: string | null;
	/** The amount tipped to the staff member. */
	Earnings?: number | null;
};

export type MindbodyTransaction = {
	/** The transaction ID. */
	TransactionId?: number | null;
	/** The sale ID. */
	SaleId?: number | null;
	/** The ID of the client who made the purchase. */
	ClientId?: number | null;
	/** The amount charged on the card */
	Amount?: number | null;
	/** Whether it is settled or not */
	Settled?: boolean | null;
	/** Status of the transaction */
	Status?: string | null;
	/** Time of card swiped */
	TransactionTime?: string | null;
	/** Time of card authorized */
	AuthTime?: string | null;
	/** The ID of the location where the sale takes place. */
	LocationId?: number | null;
	/** Merchant ID of the studio */
	MerchantId?: string | null;
	/** Terminal ID used for payment. Not applicable for CNP/Bank */
	TerminalId?: string | null;
	/** Expiry month of the card */
	CardExpirationMonth?: string | null;
	/** Expiry year of the card */
	CardExpirationYear?: string | null;
	/** Last 4 digits of CC */
	CCLastFour?: string | null;
	/** Type of the card */
	CardType?: string | null;
	/** Whether card is swiped or not */
	CCSwiped?: boolean | null;
	/** Customer’s ACH last 4 digits */
	ACHLastFour?: string | null;
};

export type MindbodyTransactionResponse = {
	/** The Transaction ID. */
	TransactionId?: number | null;
	/** The optional valid URL provided by the bank. */
	AuthenticationUrl?: string | null;
};

export type MindbodyUnavailability = {
	/** Unavailabiltity ID. */
	Id?: number | null;
	/** Start of the unavailability. */
	StartDateTime?: string | null;
	/** End of the unavailability. */
	EndDateTime?: string | null;
	/** Description of the unavailability. */
	Description?: string | null;
};

export type MindbodyUnavailabilityPlain = {
	/** The ID of the unavailability. */
	Id?: number | null;
	/** Id of the staff */
	StaffId?: number | null;
	/** The date and time the unavailability starts. */
	StartDateTime?: string | null;
	/** The date and time the unavailability ends. */
	EndDateTime?: string | null;
	/** A description of the unavailability. */
	Description?: string | null;
};

export type MindbodyUpcomingAutopayEvent = {
	/** The ID of the contract. */
	ClientContractId?: number | null;
	/** The amount charged. */
	ChargeAmount?: number | null;
	/** Subtotal before tax. */
	Subtotal?: number | null;
	/** Tax amount. */
	Tax?: number | null;
	/** The payment method. */
	PaymentMethod?: string | null;
	/** The date and time of the next payment. */
	ScheduleDate?: string | null;
	/** The product id. */
	ProductId?: number | null;
};

export type MindbodyUpdateAppointmentResponse = {
	Appointment?: MindbodyV6Appointment | null;
};

/** This is the update avaialability response */
export type MindbodyUpdateAvailabilityResponse = {
	/** This is the success list of the trainer availability */
	StaffMembers?: Array<MindbodyV6Staff> | null;
	Errors?: Array<MindbodyV6ApiError> | null;
};

export type MindbodyUpdateClientResponse = {
	Client?: MindbodyClientWithSuspensionInfo | null;
};

export type MindbodyUpdateClientServiceResponse = {
	ClientService?: MindbodyClientService | null;
};

export type MindbodyUpdateClientVisitResponse = {
	Visit?: MindbodyVisit | null;
};

/** Update Product Price Response Model */
export type MindbodyUpdateProductPriceResponse = {
	Product?: MindbodyProduct | null;
};

/** Update Sale Date Response Properties */
export type MindbodyUpdateSaleDateResponse = {
	Sale?: MindbodySale | null;
};

/** A response from the Update Services API method. */
export type MindbodyUpdateServiceResponse = {
	/** List of services as response */
	Services?: Array<MindbodyService> | null;
};

export type MindbodyUpdateSiteClientIndexResponse = {
	/** ID of the client index. */
	ClientIndexID?: number | null;
	/** The name of the client index. */
	ClientIndexName?: string | null;
	/** Indicates if Client Index is Active */
	Active?: boolean | null;
	/** Indicates if Client Index is shown on a new client profile */
	ShowOnNewClient?: boolean | null;
	/** Indicates if Client Index is shown on Enrollement Roster */
	ShowOnEnrollmentRoster?: boolean | null;
	/** Indicates if Client Index can be edited on Enrollement Roster */
	EditOnEnrollmentRoster?: boolean | null;
	/** Indicates sort order */
	SortOrder?: number | null;
	/** Indicates if Client Index is shown in consumer mode. */
	ShowInConsumerMode?: boolean | null;
	/** Indicates if the index is required when creating profiles in consumer mode. */
	RequiredConsumerMode?: boolean | null;
	/** Indicates if the index is required when creating profiles in business mode. */
	RequiredBizMode?: boolean | null;
};

export type MindbodyUpdateStaffPermissionsResponse = {
	UserGroup?: MindbodyStaffPermissionGroup | null;
};

export type MindbodyUpdateStaffResponse = {
	Staff?: MindbodyV6Staff | null;
};

export type MindbodyUploadClientDocumentResponse = {
	/** The size of the uploaded file. */
	FileSize?: number | null;
	/** The name of the uploaded file. */
	FileName?: string | null;
};

export type MindbodyUploadClientPhotoResponse = {
	/** The RSSID of the client for whom the photo was uploaded. */
	ClientId?: string | null;
	/** The URL of the uploaded photo. */
	PhotoUrl?: string | null;
};

export type MindbodyV6AddOnSmall = {
	/** The unique ID of the appointment add-on booking. */
	Id?: number | null;
	/** The name of the appointment add-on. */
	Name?: string | null;
	/** The ID of the staff member providing the service for this add-on. */
	StaffId?: number | null;
	/** The ID of the session type of this appointment. */
	TypeId?: number | null;
};

/** Definition of a location amenity */
export type MindbodyV6Amenity = {
	/** The ID number of the amenity. */
	Id?: number | null;
	/** The name of the amenity, for example, food or lockers. */
	Name?: string | null;
};

export type MindbodyV6ApiError = {
	Message?: string | null;
	Code?: string | null;
	/** An optional reason code that provides additional context for the error. For example, when Code is "ClassRequiresPayment", ReasonCode may be "UnpaidLimitExceeded" to indicate the booking failed because the client exceeded their unpaid booking limit. This field is only present for specific error… */
	ReasonCode?: string | null;
	/** The date and time, in UTC, when the business's liability waiver was last modified. Only present when Code is "WaiverVersionOutdated", and omitted from every other error. */
	ModifiedDateTime?: string | null;
};

/** Contains information about an appointment. */
export type MindbodyV6Appointment = {
	/** The prefered gender of the appointment provider. Possible values are: * None * Female * Male */
	GenderPreference?: string | null;
	/** The duration of the appointment. */
	Duration?: number | null;
	/** If a user has Complementary and Alternative Medicine features enabled, this property indicates the provider assigned to the appointment. */
	ProviderId?: string | null;
	/** The unique ID of the appointment. */
	Id?: number | null;
	/** The status of this appointment. Possible values are: * None * Requested * Booked * Completed * Confirmed * Arrived * NoShow * Cancelled * LateCancelled */
	Status?: string | null;
	/** The date and time the appointment is to start. */
	StartDateTime?: string | null;
	/** The date and time the appointment is to end. */
	EndDateTime?: string | null;
	/** Any notes associated with the appointment. */
	Notes?: string | null;
	/** Optional external key for api partners. */
	PartnerExternalId?: string | null;
	/** When `true`, indicates that the staff member was requested specifically by the client. */
	StaffRequested?: boolean | null;
	/** The ID of the program to which this appointment belongs. */
	ProgramId?: number | null;
	/** The ID of the session type of this appointment. */
	SessionTypeId?: number | null;
	/** The ID of the location where this appointment is to take place. */
	LocationId?: number | null;
	/** The ID of the staff member providing the service for this appointment. */
	StaffId?: number | null;
	Staff?: MindbodyAppointmentStaff | null;
	/** The RSSID of the client who is booked for this appointment. */
	ClientId?: string | null;
	/** When `true`, indicates that this is the client’s first appointment at this site. */
	FirstAppointment?: boolean | null;
	/** When `true`, indicates that the client should be added to a specific appointment waiting list. When `false`, the client should not be added to the waiting list. Default: *false* */
	IsWaitlist?: boolean | null;
	/** The unique ID of the appointment waitlist. */
	WaitlistEntryId?: number | null;
	/** The ID of the pass on the client’s account that is to pay for this appointment. */
	ClientServiceId?: number | null;
	/** The resources this appointment is to use. */
	Resources?: Array<MindbodyResourceSlim> | null;
	/** Any AddOns associated with the appointment */
	AddOns?: Array<MindbodyV6AddOnSmall> | null;
	/** Online Description associated with the appointment */
	OnlineDescription?: string | null;
};

/** A staff availability entry */
export type MindbodyV6Availability = {
	/** The ID of the availability. */
	Id?: number | null;
	Staff?: MindbodyV6Staff | null;
	SessionType?: MindbodyV6SessionType | null;
	/** Contains information about the programs. */
	Programs?: Array<MindbodyV6Program> | null;
	/** The date and time the availability starts in the site local time zone. */
	StartDateTime?: string | null;
	/** The date and time the availability ends in the site local time zone. */
	EndDateTime?: string | null;
	/** The time of day that the last appointment can start in the site local time zone. */
	BookableEndDateTime?: string | null;
	Location?: MindbodyV6Location | null;
	/** Prep time in minutes */
	PrepTime?: number | null;
	/** Finish time in minutes */
	FinishTime?: number | null;
	/** When `true`, indicates that the staff member's name for availabilty is masked. When `false`, indicates that the staff member's name for availabilty is not masked. */
	IsMasked?: boolean | null;
	/** When `true`, indicates that the schedule is shown to the clients. When `false`, indicates that the schedule is hidden from the clients. */
	ShowPublic?: boolean | null;
	/** Contains information about resources availability for the specified session type. */
	ResourceAvailabilities?: Array<MindbodyV6ResourceAvailability> | null;
};

export type MindbodyV6Location = {
	/** A list of URLs of any images associated with this location. */
	AdditionalImageURLs?: Array<string> | null;
	/** The first line of the location’s street address. */
	Address?: string | null;
	/** A second address line for the location’s street address, if needed. */
	Address2?: string | null;
	/** A list of strings representing amenities available at the location. */
	Amenities?: Array<MindbodyV6Amenity> | null;
	/** The business description for the location, as configured by the business owner. */
	BusinessDescription?: string | null;
	/** The location’s city. */
	City?: string | null;
	/** A description of the location. */
	Description?: string | null;
	/** When `true`, indicates that classes are held at this location.<br /> When `false`, Indicates that classes are not held at this location. */
	HasClasses?: boolean | null;
	/** The ID assigned to this location. */
	Id?: number | null;
	/** The location’s latitude. */
	Latitude?: number | null;
	/** The location’s longitude. */
	Longitude?: number | null;
	/** The name of this location. */
	Name?: string | null;
	/** The location’s phone number. */
	Phone?: string | null;
	/** The location’s phone extension. */
	PhoneExtension?: string | null;
	/** The location’s postal code. */
	PostalCode?: string | null;
	/** The ID number assigned to this location. */
	SiteID?: number | null;
	/** The location’s state or province code. */
	StateProvCode?: string | null;
	/** A decimal representation of the location’s first tax rate. Tax properties are provided to apply all taxes to the purchase price that the purchase is subject to. Use as many tax properties as needed to represent all the taxes that apply in the location. Enter a decimal number that represents the… */
	Tax1?: number | null;
	/** A decimal representation of the location’s second tax rate. See the example in the description of Tax1. */
	Tax2?: number | null;
	/** A decimal representation of the location’s third tax rate. See the example in the description of Tax1. */
	Tax3?: number | null;
	/** A decimal representation of the location’s fourth tax rate. See the example in the description of Tax1. */
	Tax4?: number | null;
	/** A decimal representation of the location’s fifth tax rate. See the example in the description of Tax1. */
	Tax5?: number | null;
	/** The number of reviews that clients have left for this location. */
	TotalNumberOfRatings?: number | null;
	/** The average rating for the location, out of five stars. */
	AverageRating?: number | null;
	/** The number of distinct introductory pricing options available for purchase at this location. */
	TotalNumberOfDeals?: number | null;
};

export type MindbodyV6PricingRelationships = {
	PaysFor?: Array<number> | null;
	PaidBy?: Array<number> | null;
};

export type MindbodyV6Program = {
	/** The service category’s ID. */
	Id?: number | null;
	/** The name of this service category. */
	Name?: string | null;
	/** The service category’s schedule type. Possible values are: * All * Class * Enrollment * Appointment * Resource * Arrival */
	ScheduleType?: string | null;
	/** The offset to use for the service category. */
	CancelOffset?: number | null;
	/** The content delivery platform(s) used by the service category. Possible values are: * InPerson * Livestream:Mindbody * Livestream:Other */
	ContentFormats?: Array<string> | null;
	PricingRelationships?: MindbodyV6PricingRelationships | null;
};

/** An availability of a resource */
export type MindbodyV6ResourceAvailability = {
	/** Id */
	ResourceId?: number | null;
	/** Starts */
	StartDateTime?: string | null;
	/** Ends */
	EndDateTime?: string | null;
};

/** SessionType contains information about the session types in a business. */
export type MindbodyV6SessionType = {
	/** Contains the class description session type. Possible values are: * All * Class * Enrollment * Appointment * Resource * Media * Arrival */
	Type?: string | null;
	/** The default amount of time that a session of this type typically lasts. */
	DefaultTimeLength?: number | null;
	/** The amount of time that a session of this type will last for a specific Staff (when applicable.) */
	StaffTimeLength?: number | null;
	/** This session type’s unique ID. */
	Id?: number | null;
	/** The name of this session type. */
	Name?: string | null;
	/** The online description associated with the appointment. */
	OnlineDescription?: string | null;
	/** The number of sessions that this session type deducts from the pricing option used to pay for this type of session. */
	NumDeducted?: number | null;
	/** This session type’s service category ID. */
	ProgramId?: number | null;
	/** This session type’s category. */
	Category?: string | null;
	/** This session type’s category ID. */
	CategoryId?: number | null;
	/** This session type’s subcategory. */
	Subcategory?: string | null;
	/** This session type’s subcategory ID. */
	SubcategoryId?: number | null;
	/** This session type’s Add On Flag. */
	AvailableForAddOn?: boolean | null;
	/** When true, this session type requires a resource to be booked. Only relevant when the site has resource booking enabled (see GET /appointment/appointmentoptions, UseResourcesForAppointments). */
	ResourceRequired?: boolean | null;
};

/** The Staff */
export type MindbodyV6Staff = {
	/** When `true`, indicates that the staff member is active.<br /> When `false`, indicates that the staff member is inactive. */
	Active?: boolean | null;
	/** The address of the staff member who is teaching the class. */
	Address?: string | null;
	/** When `true`, indicates that the staff member offers appointments.<br /> When `false`, indicates that the staff member does not offer appointments. */
	AppointmentInstructor?: boolean | null;
	/** When `true`, indicates that the staff member can be scheduled for overlapping services.<br /> When `false`, indicates that the staff can only be scheduled for one service at a time in any given time-frame. */
	AlwaysAllowDoubleBooking?: boolean | null;
	/** The staff member’s biography. This string contains HTML. */
	Bio?: string | null;
	/** The staff member’s city. */
	City?: string | null;
	/** The staff member’s country. */
	Country?: string | null;
	/** The staff member’s email address. */
	Email?: string | null;
	/** The staff member’s first name. */
	FirstName?: string | null;
	/** The staff member’s Nickname. */
	DisplayName?: string | null;
	/** The staff member’s home phone number. */
	HomePhone?: string | null;
	/** The ID assigned to the staff member. */
	Id?: number | null;
	/** When `true`, indicates that the staff member is an independent contractor. When `false`, indicates that the staff member is not an independent contractor. */
	IndependentContractor?: boolean | null;
	/** When `true`, indicates that the staff member is male. When `false`, indicates that the staff member is female. */
	IsMale?: boolean | null;
	/** The staff member’s last name. */
	LastName?: string | null;
	/** The staff member’s mobile phone number. */
	MobilePhone?: string | null;
	/** The staff member’s name. */
	Name?: string | null;
	/** The staff member’s postal code. */
	PostalCode?: string | null;
	/** When `true`, indicates that the staff member can teach classes. When `false`, indicates that the staff member cannot teach classes. */
	ClassTeacher?: boolean | null;
	/** If configured by the business owner, this field determines a staff member’s weight when sorting. Use this field to sort staff members on your interface. */
	SortOrder?: number | null;
	/** The staff member’s state. */
	State?: string | null;
	/** The staff member’s work phone number. */
	WorkPhone?: string | null;
	/** The URL of the staff member’s image, if one has been uploaded. */
	ImageUrl?: string | null;
	/** Is the staff an assistant */
	ClassAssistant?: boolean | null;
	/** Is the staff an assistant2 */
	ClassAssistant2?: boolean | null;
	/** The start date of employment */
	EmploymentStart?: string | null;
	/** The end date of employment */
	EmploymentEnd?: string | null;
	/** A list of ProviderIds for the staff. */
	ProviderIDs?: Array<string> | null;
	/** return true if staff is sales Rep 1 else false. */
	Rep?: boolean | null;
	/** return true if staff is sales Rep 2 else false. */
	Rep2?: boolean | null;
	/** return true if staff is sales Rep 3 else false. */
	Rep3?: boolean | null;
	/** return true if staff is sales Rep 4 else false. */
	Rep4?: boolean | null;
	/** return true if staff is sales Rep 5 else false. */
	Rep5?: boolean | null;
	/** return true if staff is sales Rep 6 else false. */
	Rep6?: boolean | null;
	StaffSettings?: MindbodyV6StaffSetting | null;
	/** A list of appointments for the staff. */
	Appointments?: Array<MindbodyV6Appointment> | null;
	/** A list of unavailabilities for the staff. */
	Unavailabilities?: Array<MindbodyV6Unavailability> | null;
	/** A list of availabilities for the staff. */
	Availabilities?: Array<MindbodyV6Availability> | null;
	/** The EmpID assigned to the staff member. */
	EmpID?: string | null;
	/** The staff member’s default class pay rate (payscale) ID. */
	DefaultClassPayRate?: number | null;
};

/** contains the information about the staff settings. */
export type MindbodyV6StaffSetting = {
	/** When `true`, `DisplayName` of the staff will be displayed. When `false`, `DisplayName` will be displayed as null. */
	UseStaffNicknames?: boolean | null;
	/** When `true`, indicates that the Name contains both the `FirstName` and `LastName` of the staff. When `false`, indicates that the Name contains only the `FirstName` of the staff. */
	ShowStaffLastNamesOnSchedules?: boolean | null;
};

export type MindbodyV6Unavailability = {
	/** The ID of the unavailability. */
	Id?: number | null;
	/** The date and time the unavailability starts. */
	StartDateTime?: string | null;
	/** The date and time the unavailability ends. */
	EndDateTime?: string | null;
	/** A description of the unavailability. */
	Description?: string | null;
};

/** The verdict on a promo code. */
export type MindbodyValidatePromoCodeResponse = {
	/** Whether the code can be used. */
	IsValid?: boolean | null;
	/** Rejection reason as in CheckoutShoppingCart, for example Expired. Null when valid. */
	ReasonCode?: string | null;
	/** Rejection message. Null when valid. */
	Message?: string | null;
	Discount?: MindbodyValidatePromoCodeResponseDiscount | null;
	/** Items the code discounts. Can be empty for a valid code. */
	EligibleItems?: Array<MindbodyValidatePromoCodeResponseItem> | null;
	/** Items a valid code doesn't discount. Empty when rejected. */
	IneligibleItems?: Array<MindbodyValidatePromoCodeResponseItem> | null;
};

/** A promo code's discount. */
export type MindbodyValidatePromoCodeResponseDiscount = {
	/** Percentage or Amount. */
	Type?: string | null;
	/** Percentage off, or amount off in the business's currency. */
	Value?: number | null;
};

/** A requested item. */
export type MindbodyValidatePromoCodeResponseItem = {
	/** The requested ProductId. */
	ProductId?: number | null;
	/** The requested quantity. */
	Quantity?: number | null;
};

/** Represents a specific visit to a class */
export type MindbodyVisit = {
	/** The appointment’s ID. */
	AppointmentId?: number | null;
	/** The gender of staff member with whom the client prefers to book appointments. Possible values are: * Female - Indicates that the client prefers to book appointments with female staff members. * Male - Indicates that the client prefers to book appointments with male staff members. * None -… */
	AppointmentGenderPreference?: string | null;
	/** The status of the appointment. */
	AppointmentStatus?: string | null;
	/** The class ID that was used to retrieve the visits. */
	ClassId?: number | null;
	/** The ID of the client associated with the visit. */
	ClientId?: string | null;
	/** PhotoUrl for the client */
	ClientPhotoUrl?: string | null;
	/** The unique ID of the client associated with the visit. */
	ClientUniqueId?: number | null;
	/** The time this class is scheduled to start. */
	StartDateTime?: string | null;
	/** The date and time the visit ends. The Public API returns UTC dates and times. For example, a class that occurs on June 25th, 2018 at 2:15PM (EST) appears as “2018-06-25T19:15:00Z” because EST is five hours behind UTC. Date time pairs always return in the format YYYY-MM-DDTHH:mm:ssZ. */
	EndDateTime?: string | null;
	/** The ID of the visit. */
	Id?: number | null;
	/** When included in the request, only records modified on or after the specified `LastModifiedDate` are included in the response. The Public API returns UTC dates and times. For example, a class that occurs on June 25th, 2018 at 2:15PM (EST) appears as “2018-06-25T19:15:00Z” because EST is five… */
	LastModifiedDateTime?: string | null;
	/** When `true`, indicates that the class has been `LateCancelled`.<br /> When `false`, indicates that the class has not been `LateCancelled`. */
	LateCancelled?: boolean | null;
	/** The ID of the business where the visit is booked. */
	SiteId?: number | null;
	/** The ID of the location where the visit took place or is to take place. */
	LocationId?: number | null;
	/** When `true`, the client can make up this session and a session is not deducted from the pricing option that was used to sign the client into the enrollment. When the client has the make-up session, a session is automatically removed from a pricing option that matches the service category of the… */
	MakeUp?: boolean | null;
	/** The name of the class. */
	Name?: string | null;
	/** The unique ID assigned to this pricing option when it was purchased by the client. */
	ServiceId?: number | null;
	/** The name of the pricing option at the site where it was purchased. */
	ServiceName?: string | null;
	Service?: MindbodyClientService | null;
	/** The ID of the pricing option at the site where it was purchased. */
	ProductId?: number | null;
	/** When `true`, indicates that the client has been signed in.<br /> When `false`, indicates that the client has not been signed in. */
	SignedIn?: boolean | null;
	/** The ID of the staff member who is teaching the class. */
	StaffId?: number | null;
	/** When `true`, indicates that the client signed up online.<br /> When `false`, indicates that the client was signed up by a staff member. */
	WebSignup?: boolean | null;
	/** The action taken. */
	Action?: string | null;
	/** When `true`, indicates that the class has been `Missed`.<br /> When `false`, indicates that the class has not been `Missed`. */
	Missed?: boolean | null;
	/** Indicates the Id of visit type. */
	VisitType?: number | null;
	/** Indicates the Id of type group. */
	TypeGroup?: number | null;
	/** Indicates the service type taken. */
	TypeTaken?: string | null;
};

/** A Visit DTO with Waitlist Information */
export type MindbodyVisitWaitlistInfo = {
	/** waitlist entry Id */
	WaitlistId?: number | null;
	/** order of the waitlist entry */
	WaitlistOrderNumber?: number | null;
};

/** A Visit DTO with Waitlist Information */
export type MindbodyVisitWithWaitlistInfo = {
	WaitlistInfo?: MindbodyVisitWaitlistInfo | null;
	/** The appointment’s ID. */
	AppointmentId?: number | null;
	/** The gender of staff member with whom the client prefers to book appointments. Possible values are: * Female - Indicates that the client prefers to book appointments with female staff members. * Male - Indicates that the client prefers to book appointments with male staff members. * None -… */
	AppointmentGenderPreference?: string | null;
	/** The status of the appointment. */
	AppointmentStatus?: string | null;
	/** The class ID that was used to retrieve the visits. */
	ClassId?: number | null;
	/** The ID of the client associated with the visit. */
	ClientId?: string | null;
	/** PhotoUrl for the client */
	ClientPhotoUrl?: string | null;
	/** The unique ID of the client associated with the visit. */
	ClientUniqueId?: number | null;
	/** The time this class is scheduled to start. */
	StartDateTime?: string | null;
	/** The date and time the visit ends. The Public API returns UTC dates and times. For example, a class that occurs on June 25th, 2018 at 2:15PM (EST) appears as “2018-06-25T19:15:00Z” because EST is five hours behind UTC. Date time pairs always return in the format YYYY-MM-DDTHH:mm:ssZ. */
	EndDateTime?: string | null;
	/** The ID of the visit. */
	Id?: number | null;
	/** When included in the request, only records modified on or after the specified `LastModifiedDate` are included in the response. The Public API returns UTC dates and times. For example, a class that occurs on June 25th, 2018 at 2:15PM (EST) appears as “2018-06-25T19:15:00Z” because EST is five… */
	LastModifiedDateTime?: string | null;
	/** When `true`, indicates that the class has been `LateCancelled`.<br /> When `false`, indicates that the class has not been `LateCancelled`. */
	LateCancelled?: boolean | null;
	/** The ID of the business where the visit is booked. */
	SiteId?: number | null;
	/** The ID of the location where the visit took place or is to take place. */
	LocationId?: number | null;
	/** When `true`, the client can make up this session and a session is not deducted from the pricing option that was used to sign the client into the enrollment. When the client has the make-up session, a session is automatically removed from a pricing option that matches the service category of the… */
	MakeUp?: boolean | null;
	/** The name of the class. */
	Name?: string | null;
	/** The unique ID assigned to this pricing option when it was purchased by the client. */
	ServiceId?: number | null;
	/** The name of the pricing option at the site where it was purchased. */
	ServiceName?: string | null;
	Service?: MindbodyClientService | null;
	/** The ID of the pricing option at the site where it was purchased. */
	ProductId?: number | null;
	/** When `true`, indicates that the client has been signed in.<br /> When `false`, indicates that the client has not been signed in. */
	SignedIn?: boolean | null;
	/** The ID of the staff member who is teaching the class. */
	StaffId?: number | null;
	/** When `true`, indicates that the client signed up online.<br /> When `false`, indicates that the client was signed up by a staff member. */
	WebSignup?: boolean | null;
	/** The action taken. */
	Action?: string | null;
	/** When `true`, indicates that the class has been `Missed`.<br /> When `false`, indicates that the class has not been `Missed`. */
	Missed?: boolean | null;
	/** Indicates the Id of visit type. */
	VisitType?: number | null;
	/** Indicates the Id of type group. */
	TypeGroup?: number | null;
	/** Indicates the service type taken. */
	TypeTaken?: string | null;
};

export type MindbodyWaitlistEntry = {
	/** The date of the class or enrollment. */
	ClassDate?: string | null;
	/** The ID of the class or enrollment. */
	ClassId?: number | null;
	ClassSchedule?: MindbodyClassSchedule | null;
	Client?: MindbodyClient | null;
	/** If the waiting list entry was created for an enrollment, this is the date on or after which the client can be added to the enrollment from the waitlist. */
	EnrollmentDateForward?: string | null;
	/** The ID of the waiting list entry. */
	Id?: number | null;
	/** The date and time that the request to be on the waiting list was made. */
	RequestDateTime?: string | null;
	/** The ID of the visit that is associated with the waiting list entry. */
	VisitRefNo?: number | null;
	/** If `true`, the entry on the waiting list was requested online.<br /> If `false`, the entry on the waiting list was requested off-line, for example in person or by phone. */
	Web?: boolean | null;
};

export type MindbodyWrittenClassSchedulesInfo = {
	/** The ClassScheduleId. */
	ClassId?: number | null;
	/** The individual ClassIds of the enrollment schedule. */
	ClassInstanceIds?: Array<number> | null;
};

export type MindbodyOperationInputs = {
	'appointments.add': {
		/** A list of events (services) to be booked as part of an itinerary. When provided, the legacy parameters (SessionTypeId, StaffId, StartDateTime) at the root level should not be used. Each event can have its own add-ons attached. */
		ItineraryEvents?: Array<MindbodyItineraryEventRequestInput>;
		/** When `true`, indicates that a payment should be applied to the appointment. <br />Default: **true** */
		ApplyPayment?: boolean;
		/** The RRSID of the client for whom the new appointment is being made. */
		ClientId: string;
		/** The duration of the appointment. This parameter is used to change the default duration of an appointment. */
		Duration?: number;
		/** The end date and time of the new appointment. <br /> Default: **StartDateTime**, offset by the staff member’s default appointment duration. */
		EndDateTime?: string;
		/** The client’s service provider gender preference. */
		GenderPreference?: string;
		/** The ID of the location where the new appointment is to take place. */
		LocationId: number;
		/** Any general notes about this appointment. */
		Notes?: string;
		/** If a user has Complementary and Alternative Medicine features enabled, this parameter assigns a provider ID to the appointment. */
		ProviderId?: string;
		/** A list of resource IDs to associate with the new appointment. */
		ResourceIds?: Array<number>;
		/** Whether to send client an email for cancellations. An email is sent only if the client has an email address and automatic emails have been set up. <br />Default: **false** */
		SendEmail?: boolean;
		/** The session type associated with the new appointment. Required when using the legacy model (without ItineraryEvents). */
		SessionTypeId?: number;
		/** The ID of the staff member who is adding the new appointment. Required when using the legacy model (without ItineraryEvents), unless IsWaitlist is true. */
		StaffId?: number;
		/** When `true`, indicates that the staff member was requested specifically by the client. */
		StaffRequested?: boolean;
		/** The start date and time of the new appointment. Required when using the legacy model (without ItineraryEvents). */
		StartDateTime?: string;
		/** When true, indicates that the method is to be validated, but no new appointment data is added. <br />Default: **false** */
		Test?: boolean;
		/** When `true`, indicates that the client should be added to a specific appointment waiting list. When `false`, the client should not be added to the waiting list. Default: **false** */
		IsWaitlist?: boolean;
		/** Optional external key for api partners. */
		PartnerExternalId?: string;
		/** A unique identifier for tracking the AddAppointmentRequest. This ID is not stored and is used to match each request with its corresponding response. The request object will also be returned in the response, with the same ID value. - For single requests, this value will be ignored. - For multiple… */
		AddAppointmentRequestId?: number;
	};
	'appointments.addAddOn': {
		/** When `true`, indicates that a payment should be applied to the appointment. Currently only ApplyPayment=false is implemented. Default: **true** */
		ApplyPayment?: boolean;
		/** The appointment ID the add-on is getting added to. */
		AppointmentId?: number;
		/** The session type associated with the new appointment add-on. */
		SessionTypeId?: number;
		/** The ID of the staff member who is adding the new appointment add-on. Default: staff member performing the appointment. */
		StaffId?: number;
		/** When `true`, indicates that the method is to be validated, but no new appointment add-on data is added. Default: **false** */
		Test?: boolean;
	};
	'appointments.addAvailabilities': {
		/** When `true`, the request ensures that its parameters are valid without affecting real data. When `false`, the request performs as intended and may affect live client data. (optional) Defaults to false. */
		Test?: boolean;
		/** Location of availability. <br />Not used when IsUnavailable is `true`. */
		LocationID?: number;
		/** A list of requested staff IDs.<br /> (optional) Defaults to staff ID of user credentials. Use 0 for all. */
		StaffIDs?: Array<number>;
		/** A list of program IDs.<br /> (optional) Defaults to all. <br />Not used when IsUnavailable is true. */
		ProgramIDs?: Array<number>;
		/** The start date and time of the new availabilities or unavailabilities. */
		StartDateTime?: string;
		/** The end date and time of the new availabilities or unavailabilities. */
		EndDateTime?: string;
		/** The days of the week to set.<br /> (optional) Defaults to all. */
		DaysOfWeek?: Array<
			| 'Sunday'
			| 'Monday'
			| 'Tuesday'
			| 'Wednesday'
			| 'Thursday'
			| 'Friday'
			| 'Saturday'
		>;
		/** Description of unavalability. <br />Only used when IsUnavailable is true. */
		UnavailableDescription?: string;
		/** When `true`, indicates that unavailability is getting added. When `false`, indicates that availability is getting added. Default: **false** */
		IsUnavailable?: boolean;
		/** Sets the public display of the availability.<br /><ul><li>Show</li><li>Mask</li><li>Hide</li></ul> (optional) Defaults to Show. */
		PublicDisplay?: 'Hide' | 'Show' | 'Mask';
	};
	'appointments.deleteAddOn': {
		id: number;
	};
	'appointments.deleteAvailability': {
		/** The ID of the availability or unavailability. */
		availabilityId?: number;
		/** When `true`, indicates that this is a test request and no data is deleted from the subscriber’s database. When `false`, the record will be deleted. Default: **false** */
		test?: boolean;
	};
	'appointments.getOptions': Record<string, never>;
	'appointments.list': {
		/** A list of the requested appointment IDs. */
		appointmentIds?: Array<number>;
		/** The client ID to be returned. */
		clientId?: string;
		/** The end date of the requested date range. <br />Default: **StartDate** */
		endDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** A list of the requested location IDs. */
		locationIds?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** List of staff IDs to be returned. Omit parameter to return staff appointments for all staff. */
		staffIds?: Array<number>;
		/** The start date of the requested date range. If omitted, the default is used. <br />Default: **today's date** */
		startDate?: string;
		/** When `true`, the staff DisplayName will be populated based on site-level settings. When `false` or omitted, the staff DisplayName will contain only the FirstName. */
		useSiteSettingsStaffName?: boolean;
	};
	'appointments.listActiveSessionTimes': {
		/** Filters results to times that end on or before this time on the current date. Any date provided is ignored.. <br />Default: **23:59:59** */
		endTime?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Filters on the provided the schedule type. Either `SessionTypeIds` or `ScheduleType` must be provided. */
		scheduleType?:
			| 'All'
			| 'Class'
			| 'Enrollment'
			| 'Appointment'
			| 'Resource'
			| 'Media'
			| 'Arrival';
		/** Filters on the provided session type IDs. Either `SessionTypeIds` or `ScheduleType` must be provided. */
		sessionTypeIds?: Array<number>;
		/** Filters results to times that start on or after this time on the current date. Any date provided is ignored. <br />Default: **00:00:00** */
		startTime?: string;
	};
	'appointments.listAddOns': {
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Filter to add-ons only performed by this staff member. */
		staffId?: number;
	};
	'appointments.listAvailableDates': {
		/** The end date of the requested date range. <br />Default: **StartDate** */
		endDate?: string;
		/** optional requested location ID. */
		locationId?: number;
		/** optional requested staff ID. */
		staffId?: number;
		/** The start date of the requested date range. If omitted, the default is used. <br />Default: **today’s date** */
		startDate?: string;
		/** required requested session type ID. */
		sessionTypeId: number;
	};
	'appointments.listBookableItems': {
		/** If provided, filters out the appointment with this ID. */
		appointmentId?: number;
		/** The end date of the requested date range. <br />Default: **StartDate** */
		endDate?: string;
		/** When `true`, availabilities that are non-default return, for example, a 30-minute availability with a 60-minute default session length.<br /> When `false`, only availabilities that have the default session length return. */
		ignoreDefaultSessionLength?: boolean;
		/** When `true`, resource availabilities for the session type are returned.<br /> When `false`, resource availabilities are not returned default. */
		includeResourceAvailability?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** A list of the requested location IDs. */
		locationIds?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** A list of the requested staff IDs. Omit parameter to return all staff availabilities. */
		staffIds?: Array<number>;
		/** The start date of the requested date range. <br />Default: **today’s date** */
		startDate?: string;
		/** A list of the requested session type IDs. */
		sessionTypeIds: Array<number>;
	};
	'appointments.listScheduleItems': {
		/** The end date of the requested date range. <br />Default: **today’s date** */
		endDate?: string;
		/** When `true`, appointment preparation and finish unavailabilities are not returned. <br />Default: **false** */
		ignorePrepFinishTimes?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** A list of requested location IDs. */
		locationIds?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** A list of requested staff IDs. */
		staffIds?: Array<number>;
		/** The start date of the requested date range. <br />Default: **today’s date** */
		startDate?: string;
	};
	'appointments.listUnavailabilities': {
		/** The end date of the requested date range. <br />Default: **today’s date** */
		endDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** A list of requested staff IDs. */
		staffIds?: Array<number>;
		/** The start date of the requested date range. <br />Default: **today’s date** */
		startDate?: string;
	};
	'appointments.removeFromWaitlist': {
		/** A list of `WaitlistEntryIds` to remove from the waiting list. */
		waitlistEntryIds: Array<number>;
	};
	'appointments.update': {
		/** A unique ID for the appointment. */
		AppointmentId: number;
		/** The end date and time of the new appointment. <br />Default: **StartDateTime**, offset by the staff member’s default appointment duration. */
		EndDateTime?: string;
		/** The action taken to add this appointment. Possible values are: confirm, unconfirm, arrive, unarrive, cancel, latecancel, complete. */
		Execute?: string;
		/** The client’s service provider gender preference. */
		GenderPreference?: string;
		/** Any general notes about this appointment. */
		Notes?: string;
		/** Optional external key for api partners. */
		PartnerExternalId?: string;
		/** If a user has Complementary and Alternative Medicine features enabled, this parameter assigns a provider ID to the appointment. */
		ProviderId?: string;
		/** A list of resource IDs to associate with the new appointment. */
		ResourceIds?: Array<number>;
		/** Whether to send client an email for cancellations. An email is sent only if the client has an email address and automatic emails have been set up. <br />Default: **false** */
		SendEmail?: boolean;
		/** The session type associated with the new appointment. */
		SessionTypeId?: number;
		/** The ID of the staff member who is adding the new appointment. */
		StaffId?: number;
		/** The start date and time of the new appointment. */
		StartDateTime?: string;
		/** When `true`, appointment will be updated with a current applicable client service from the clients account. <br />Default: **false** */
		ApplyPayment?: boolean;
		/** When `true`, indicates that the method is to be validated, but no new appointment data is added. <br />Default: **false** */
		Test?: boolean;
	};
	'appointments.updateAvailability': {
		/** Unique IDs for the availabilities or unavailabilities. */
		AvailabilityIds?: Array<number>;
		/** Choice that decides whether the availablity should be publicly visible, masked or hidden. */
		PublicDisplay?: 'Hide' | 'Show' | 'Mask';
		/** The days of week to update the availabilities or unavailabilities.<br /> Default: **All** */
		DaysOfWeek?: Array<
			| 'Sunday'
			| 'Monday'
			| 'Tuesday'
			| 'Wednesday'
			| 'Thursday'
			| 'Friday'
			| 'Saturday'
		>;
		/** The program Id to be set for the availabilities. Default: **All** */
		ProgramIds?: Array<number>;
		/** The start date and time for the availabilities or unavailabilities. */
		StartDateTime?: string;
		/** The end date and time for the availabilities or unavailabilities. */
		EndDateTime?: string;
		/** The location Id to be updated for the provided availability Ids. */
		LocationId?: number;
		/** The description for unavailability. */
		UnavailableDescription?: string;
		/** When `true`, the request ensures that its parameters are valid without affecting real data. When ``false`, the request performs as intended and may affect live client data. Default: **false** */
		Test?: boolean;
	};
	'classes.addClient': {
		/** The ID of the client who is being booked into the class */
		ClientId: string;
		/** The ID of the class into which the client is being booked */
		ClassId: number;
		/** When `true`, indicates that input information is validated, but not committed.<br /> When `false`, the information is committed and the database is affected.<br /> Default: **false** */
		Test?: boolean;
		/** When `true`, the client must have an active, usable pricing option on their account.<br /> When `false` or omitted, an active pricing option is not required to complete the client’s booking.<br /> **Note**: This parameter only applies when the booking is made with a client (consumer) user token.… */
		RequirePayment?: boolean;
		/** When `true`, indicates that the client should be added to a specific class waiting list.<br /> When `false`, the client should not be added to the waiting list. */
		Waitlist?: boolean;
		/** When `true`, the subscriber’s configured Booking Confirmation automatic email is sent to the client. Note that an email is sent only if the client has an email address and automatic emails have been set up.<br /> When `false`, indicates that the client does not receive emails.<br /> Default:… */
		SendEmail?: boolean;
		/** The ID of the waiting list entry from which you are moving a client into a class. */
		WaitlistEntryId?: number;
		/** The ID of the pricing option on the client’s account that you want to use to pay for this booking, if payment is required at the time of the update. */
		ClientServiceId?: number;
		/** When `true`, cross regional series are checked and used if applicable. */
		CrossRegionalBooking?: boolean;
		/** If the request is cross regional, use a purchased pricing option from this specified site. If omitted, an attempt is made to use an applicable pricing option from the local site. */
		CrossRegionalBookingClientServiceSiteId?: number;
		/** The UniqueID of the client who is being booked into the class */
		UniqueId?: number;
		/** When `true`, for a regular (non-course) class that uses Pick-a-Spot, a spot is automatically assigned for the client.<br /> When `false` or omitted, no automatic spot assignment is requested.<br /> Has no effect when `Test` is `true`, when `WaitlistEntryId` is set, or for course/enrollment… */
		AutoAssignSpot?: boolean;
		/** Applies only when `ClassId` belongs to a course/enrollment program.<br /> When `true`, the client is booked as a single-day **drop-in** on that course date (the booking is not marked as a course enrollment).<br /> When `false` or omitted, the existing behavior is preserved and the client is… */
		BookAsDropIn?: boolean;
	};
	'classes.addSchedule': {
		/** The Id of the class/enrollment description. This can be found in GetClassDescriptions. */
		ClassDescriptionId?: number;
		/** The Location Id of the enrollment schedule. */
		LocationId?: number;
		/** The start date of the enrollment schedule. */
		StartDate?: string;
		/** The end date of the enrollment schedule. */
		EndDate?: string;
		/** Enrollment start time (use null or omit for TBD). */
		StartTime?: string;
		/** Enrollment end time (ignored if StartTime is null or omitted). */
		EndTime?: string;
		/** If the enrollment occurs on Sunday(s). */
		DaySunday?: boolean;
		/** If the enrollment occurs on Monday(s). */
		DayMonday?: boolean;
		/** If the enrollment occurs on Tuesday(s). */
		DayTuesday?: boolean;
		/** If the enrollment occurs on Wednesday(s). */
		DayWednesday?: boolean;
		/** If the enrollment occurs on Thursday(s). */
		DayThursday?: boolean;
		/** If the enrollment occurs on Friday(s). */
		DayFriday?: boolean;
		/** If the enrollment occurs on Saturday(s). */
		DaySaturday?: boolean;
		/** The staff member teaching the enrollment. */
		StaffId?: number;
		/** The staff pay rate. Must be between 1-21. */
		StaffPayRate?: number;
		/** The room where the enrollment is taking place. */
		ResourceId?: number;
		/** How many people can attend. */
		MaxCapacity?: number;
		/** How many people can signup online. Default: **0** */
		WebCapacity?: number;
		/** How many people can waitlist. Default:**0** */
		WaitlistCapacity?: number;
		/** One of: PaymentRequired, BookAndPayLater, Free */
		BookingStatus?: string;
		/** Allow clients to choose which sessions they’d like to sign up for. Default: **false** */
		AllowOpenEnrollment?: boolean;
		/** Allow booking after the enrollment has started. Default: **false** */
		AllowDateForwardEnrollment?: boolean;
		/** Pricing Options for this schedule */
		PricingOptionsProductIds?: Array<number>;
		/** Allow clients to see this schedule Default: **true** */
		ShowToPublic?: boolean;
	};
	'classes.cancel': {
		/** Class ID to lookup. */
		ClassID?: number;
		/** When `true`, indicates that this class is hidden when cancelled. When `false`, indicates that this class is not hidden when cancelled. */
		HideCancel?: boolean;
		/** When `true`, sends the client an automatic email about the cancellation, if the client has opted to receive email. */
		SendClientEmail?: boolean;
		/** When `true`, sends the staff an automatic email about the cancellation, if the staff has opted to receive email. */
		SendStaffEmail?: boolean;
	};
	'classes.list': {
		/** The requested class description IDs. */
		classDescriptionIds?: Array<number>;
		/** The requested class IDs. */
		classIds?: Array<number>;
		/** The requested classSchedule Ids. */
		classScheduleIds?: Array<number>;
		/** The client ID of the client who is viewing this class list. Based on identity, the client may be able to see additional information, such as membership specials. */
		clientId?: string;
		/** The requested end date for filtering. NOTE: ClassDate does not take Class Time into consideration. <br />Default: **today’s date** */
		endDateTime?: string;
		/** When `true`, canceled classes are removed from the response.<br /> When `false`, canceled classes are included in the response.<br /> Default: **false** */
		hideCanceledClasses?: boolean;
		/** When included in the request, only records modified on or after the `LastModifiedDate` specified are included in the response. */
		lastModifiedDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** A list of location IDs on which to base the search. */
		locationIds?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** A list of program IDs on which to base the search. */
		programIds?: Array<number>;
		/** When `true`, classes outside scheduling window are removed from the response.<br /> When `false`, classes are included in the response, regardless of the scheduling window.<br /> Default: **false** */
		schedulingWindow?: boolean;
		/** A list of semester IDs on which to base the search. */
		semesterIds?: Array<number>;
		/** A list of session type IDs on which to base the search. */
		sessionTypeIds?: Array<number>;
		/** The requested IDs of the teaching staff members. */
		staffIds?: Array<number>;
		/** The requested start date for filtering. This also determines what you will see for the ‘BookingWindow’ StartDateTime in the response. For example, if you pass a StartDateTime that is on OR before the BookingWindow ‘Open’ days of the class, you will retrieve the actual ‘StartDateTime’ for the… */
		startDateTime?: string;
		/** The unique ID of the client who is viewing this class list. Based on identity, the client may be able to see additional information, such as membership specials. Note: you need to provide the 'UniqueClientId' OR the 'ClientId'. If both are provided, the 'UniqueClientId' takes precedence. */
		uniqueClientId?: number;
	};
	'classes.listCourses': {
		/** Return only courses that are available for the specified CourseIds. */
		courseIDs?: Array<number>;
		/** The end date range. Any active courses that are on or before this day. <br />(optional) Defaults to StartDate. */
		endDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Return only courses that are available for the specified LocationIds. */
		locationIDs?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Return only courses that are available for the specified ProgramIds. */
		programIDs?: Array<number>;
		/** Return only courses that are available for the specified SemesterIds. */
		semesterIDs?: Array<number>;
		/** Return only courses that are available for the specified StaffIds. */
		staffIDs?: Array<number>;
		/** The start date range. Any active courses that are on or after this day. <br />(optional) Defaults to today. */
		startDate?: string;
	};
	'classes.listDescriptions': {
		/** The ID of the requested client. */
		classDescriptionId?: number;
		/** Filters the results to class descriptions for scheduled classes that happen before the given date and time. */
		endClassDateTime?: string;
		/** Includes inactive class descriptions, defaulting to true. When set to false, it filters out inactive class descriptions. */
		includeInactive?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Filters results to classes descriptions for schedule classes as the given location. */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** A list of requested program IDs. */
		programIds?: Array<number>;
		/** Filters results to class descriptions for scheduled classes taught by the given staff member. */
		staffId?: number;
		/** Filters the results to class descriptions for scheduled classes that happen on or after the given date and time. */
		startClassDateTime?: string;
	};
	'classes.listSchedules': {
		/** The class schedule IDs. <br />Default: **all** */
		classScheduleIds?: Array<number>;
		/** The end date of the range. Return any active enrollments that occur on or before this day. <br />Default: **StartDate** */
		endDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** The location IDs. <br />Default: **all** */
		locationIds?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The program IDs. <br />Default: **all** */
		programIds?: Array<number>;
		/** The session type IDs. <br />Default: **all** */
		sessionTypeIds?: Array<number>;
		/** The staff IDs. <br />Default: **all** */
		staffIds?: Array<number>;
		/** The start date of the range. Return any active enrollments that occur on or after this day. <br />Default: **today’s date** */
		startDate?: string;
	};
	'classes.listSemesters': {
		/** When true, the response only contains semesters which are activated. When false, only deactivated semesters are returned. Default: **All semesters** */
		active?: boolean;
		/** The end date for the range. All semesters that are on or before this day. Default: **StartDate** */
		endDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The requested semester IDs. */
		semesterIDs?: Array<number>;
		/** The start date for the range. All semesters that are on or after this day. Default: **today’s date** */
		startDate?: string;
	};
	'classes.listVisits': {
		/** When included in the request, only records modified on or after the `LastModifiedDate` specified are included in the response. */
		lastModifiedDate?: string;
		/** When `true`, the staff DisplayName will be populated based on site-level settings. When `false` or omitted, the staff DisplayName will contain only the FirstName. */
		useSiteSettingsStaffName?: boolean;
		/** The class ID. */
		classID: number;
	};
	'classes.listWaitlistEntries': {
		/** The requested class IDs. If a class ID is present, the request automatically disregards any class schedule IDs in the request. <br /> Either `ClassScheduleIds`, `ClientIds`, `WaitlistEntryIds`, or `ClassIds` is required; the others become optional.<br /> Default: **all ClassIds** */
		classIds?: Array<number>;
		/** The requested class schedule IDs. If a class ID is present, the request automatically disregards any class schedule IDs in the request.<br /> Either `ClassScheduleIds`, `ClientIds`, `WaitlistEntryIds`, or `ClassIds` is required; the others become optional.<br /> Default: **all ClassScheduleIds** */
		classScheduleIds?: Array<number>;
		/** The requested client IDs.<br /> Either `ClassScheduleIds`, `ClientIds`, `WaitlistEntryIds`, or `ClassIds` is required; the others become optional.<br /> Default: **all ClientIds** */
		clientIds?: Array<string>;
		/** When `true`, indicates that past waiting list entries are hidden from clients.<br /> When `false`, indicates that past entries are not hidden from clients.<br /> Default: **false** */
		hidePastEntries?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The requested waiting list entry IDs.<br /> Either `ClassScheduleIds`, `ClientIds`, `WaitlistEntryIds`, or `ClassIds` is required; the others become optional.<br /> Default: **all WaitlistEntryIds** */
		waitlistEntryIds?: Array<number>;
	};
	'classes.removeClient': {
		/** The RSSID of the client to remove from the specified class. */
		ClientId?: string;
		/** The Unique Id of the client to remove from the specified class Note: you need to provide the 'UniqueClientId' OR the 'ClientId'. If both are provided, the 'UniqueClientId' takes precedence. */
		UniqueClientId?: number;
		/** The ID of the class that you want to remove the client from. */
		ClassId: number;
		/** When `true`, the request ensures that its parameters are valid without affecting real data.<br /> When `false`, the request performs as intended and may affect live client data.<br /> Default: **false** */
		Test?: boolean;
		/** When `true`, indicates that the client should be sent an email. Depending on the site and client settings, an email may or may not be sent.<br /> Default: **false** Note: When the Authorization header is passed and the SendEmail is set to `true`, then an email will be sent. When the… */
		SendEmail?: boolean;
		/** When `true`, indicates that the client is to be late cancelled from the class.<br /> When `false`, indicates that the client is to be early cancelled from the class.<br /> Default: **false** */
		LateCancel?: boolean;
		/** The ID of the client visit that you want to remove from the class. Default: **0** */
		VisitId?: number;
	};
	'classes.removeClients': {
		/** This object includes `ClientIds`: List of the RSSID(string) of the clients to remove from the specified class. `ClassId`: The ID(number) of the class that you want to remove the clients from. */
		Details?: Array<MindbodyClassClientDetailInput>;
		/** When `true`, the request ensures that its parameters are valid without affecting real data.<br /> When `false`, the request performs as intended and may affect live client data.<br /> Default: **false** */
		Test?: boolean;
		/** When `true`, indicates that the client should be sent an email. Depending on the site and client settings, an email may or may not be sent.<br /> Default: **false** **Note**: When the Authorization header is passed and the SendEmail is set to `true`, then an email will be sent. When the… */
		SendEmail?: boolean;
		/** When `true`, indicates that the client is to be late cancelled from the class.<br /> When `false`, indicates that the client is to be early cancelled from the class.<br /> Default: **false** */
		LateCancel?: boolean;
		/** Number of results to include, defaults to 100 */
		Limit?: number;
		/** Page offset, defaults to 0. */
		Offset?: number;
	};
	'classes.removeFromWaitlist': {
		/** A list of `WaitlistEntryIds` to remove from the waiting list. */
		waitlistEntryIds: Array<number>;
	};
	'classes.substituteTeacher': {
		/** The ID of the class to which a substitute teacher needs to be assigned. */
		ClassId: number;
		/** The staff ID of the teacher to substitute. */
		StaffId: number;
		/** When `true`, overrides any conflicts in the schedule. */
		OverrideConflicts?: boolean;
		/** When `true`, sends the client an automatic email about the substitution, if the client has opted to receive email. */
		SendClientEmail?: boolean;
		/** When `true`, sends the originally scheduled teacher an automatic email about the substitution. */
		SendOriginalTeacherEmail?: boolean;
		/** When `true`, sends the substituted teacher an automatic email about the substitution. */
		SendSubstituteTeacherEmail?: boolean;
	};
	'classes.update': {
		/** Gets the class identifier. */
		ClassId?: number;
		/** Gets the class theme. */
		ThemeName?: string;
	};
	'classes.updateSchedule': {
		/** The class id, a block of schedules */
		ClassId?: number;
		/** Used only internally, overridden if sent */
		ClassDescriptionId?: number;
		/** The location where the class is taking place */
		LocationId?: number;
		/** Class start time (use null for TBD) */
		StartDate?: string;
		/** Class end time (ignored if StartTime is null) */
		EndDate?: string;
		/** Class start time (use null for TBD) */
		StartTime?: string;
		/** Class end time (ignored if StartTime is null) */
		EndTime?: string;
		/** (optional) - If the class occurs on Sunday (ignored if EndDate is null) */
		DaySunday?: boolean;
		/** (optional) - If the class occurs on Monday (ignored if EndDate is null) */
		DayMonday?: boolean;
		/** (optional) - If the class occurs on Tuesday (ignored if EndDate is null) */
		DayTuesday?: boolean;
		/** (optional) - If the class occurs on Wednesday (ignored if EndDate is null) */
		DayWednesday?: boolean;
		/** (optional) - If the class occurs on Thursday (ignored if EndDate is null) */
		DayThursday?: boolean;
		/** (optional) - If the class occurs on Friday (ignored if EndDate is null) */
		DayFriday?: boolean;
		/** (optional) - If the class occurs on Saturday (ignored if EndDate is null */
		DaySaturday?: boolean;
		/** The staff member teaching the class */
		StaffId?: number;
		/** The staff pay rate */
		StaffPayRate?: number;
		/** (optional) - The room where the class is taking place */
		ResourceId?: number;
		/** How many people can attend */
		MaxCapacity?: number;
		/** How many people can signup online (if 0 clients cannot signup online) */
		WebCapacity?: number;
		/** One of: PaymentRequired, BookAndPayLater, Free */
		WaitlistCapacity?: number;
		/** One of: PaymentRequired, BookAndPayLater, Free */
		BookingStatus?: string;
		/** Allow clients to choose which sessions they'd like to sign up for */
		AllowOpenEnrollment?: boolean;
		/** Allow booking after the enrollment has started */
		AllowDateForwardEnrollment?: boolean;
		/** Whether or not to retain manual schedule changes within the date range */
		RetainScheduleChanges?: boolean;
	};
	'classes.updateScheduleNotes': {
		classScheduleId: number;
		/** Gets the class notes. */
		Notes?: string;
	};
	'clients.acceptLiabilityWaiver': {
		/** The ID of the client who accepted the liability waiver. */
		ClientId: string;
		/** The `ModifiedDateTime` (UTC) returned by `GET site/liabilitywaiver` for the waiver text the client accepted. When the waiver changed after this date, the request fails with `409 WaiverVersionOutdated` and the client is not released. When omitted, or when the business has no recorded modification… */
		WaiverVersionDateTime?: string;
	};
	'clients.add': {
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		AccountBalance?: number;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		Action?: 'None' | 'Added' | 'Updated' | 'Failed' | 'Removed';
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		Active?: boolean;
		/** The first line of the client’s street address. Used for the client’s primary address on file. */
		AddressLine1?: string;
		/** The second line of the client’s street address, if needed. */
		AddressLine2?: string;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		ApptGenderPrefMale?: boolean;
		/** The client’s date of birth. */
		BirthDate?: string;
		/** The client’s city for the primary address. */
		City?: string;
		ClientCreditCard?: MindbodyClientCreditCardInput;
		/** Contains a list of the indexes and client index values to be assigned to the client. If an index is already assigned to the client, it is overwritten with the passed index value. You cannot currently remove client indexes using the Public API. This operation is performed after the client is… */
		ClientIndexes?: Array<MindbodyAssignedClientIndexInput>;
		/** Contains information about client relationships that were added or updated for the client. This parameter does not include all of the relationships assigned to the client, only the ones passed in the request. This operation is performed after the client is created and may fail independently,… */
		ClientRelationships?: Array<MindbodyClientRelationshipInput>;
		/** The country for the client’s primary address. */
		Country?: string;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		CreationDate?: string;
		/** Contains information about the custom fields used for clients in the business. Only the fields passed in the request are set. */
		CustomClientFields?: Array<MindbodyCustomClientFieldValueInput>;
		/** The client’s email address. This value is used for communications and duplicate detection. */
		Email?: string;
		/** The email address of the client’s emergency contact.<br /> For more information, see [Children’s program features(emergency contact information)](https://support.mindbodyonline.com/s/article/203259283-Children-s-program-features-emergency-contact-information?language=en_US). */
		EmergencyContactInfoEmail?: string;
		/** The name of the client’s emergency contact. */
		EmergencyContactInfoName?: string;
		/** The phone number of the client’s emergency contact. */
		EmergencyContactInfoPhone?: string;
		/** The client’s relationship with the emergency contact, for example, mother or spouse. */
		EmergencyContactInfoRelationship?: string;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		FirstAppointmentDate?: string;
		/** The client’s first name. You must specify a first name when you add a client. */
		FirstName: string;
		/** The client’s gender. This value is matched against the site’s gender options and mapped to `GenderOptionId`. If the gender does not exist, a new option is created when the caller has the ManageClientGender permission; otherwise, an error is returned. If the gender exists but is inactive, an… */
		Gender?: string;
		HomeLocation?: MindbodyV6LocationInput;
		/** The client’s home phone number. */
		HomePhone?: string;
		/** When `true`, indicates that the client should be marked as a company at the business.<br /> When `false`, indicates the client is an individual and does not represent a company. */
		IsCompany?: boolean;
		/** This value is set only if the business owner allows individuals to be prospects.<br /> If the business owner has enabled the setting to default new client as a Prospect, the isProspect value will always be true. Otherwise,<br /> When `true`, indicates that the client should be marked as a… */
		IsProspect?: boolean;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		LastFormulaNotes?: string;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		LastModifiedDateTime?: string;
		/** The client’s last name. You must specify a last name when you add a client. */
		LastName: string;
		Liability?: MindbodyLiabilityInput;
		/** When `true`, sets the client’s liability information as follows: * `IsReleased` is set to true. * `AgreementDate` is set to the time zone of the business when the call was processed. * `ReleasedBy` is set to `null` if the call is made by the client, `0` if the call was made by the business… */
		LiabilityRelease?: boolean;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		MembershipIcon?: number;
		/** The client’s middle name. */
		MiddleName?: string;
		/** The client’s mobile phone number. */
		MobilePhone?: string;
		/** The client's mobile provider. */
		MobileProvider?: number;
		/** The new RSSID to be used for the client. Use `NewId` to assign a specific alphanumeric value to be a client’s ID. This RSSID must be unique within the subscriber’s site. If this is a cross-regional update, the RSSID must be unique across the region. If the requested value is already in use, the… */
		NewId?: string;
		/** Any notes entered on the client’s account by staff members. This value should never be shown to clients unless the business owner has a specific reason for showing them. */
		Notes?: string;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. If you need to set a client photo URL, you can update it later using the `UpdateClient` endpoint. */
		PhotoUrl?: string;
		/** The client’s postal code for the primary address. */
		PostalCode?: string;
		ProspectStage?: MindbodyProspectStageInput;
		/** Contains any red alert information entered by the business owner for the client. */
		RedAlert?: string;
		/** Specifies how the client was referred to the business. You can get a list of possible strings using the `GET ClientReferralTypes` endpoint.<br /> For more information, see [Referral types and referral… */
		ReferredBy?: string;
		/** Contains information about the sales representatives to be assigned to the new client. */
		SalesReps?: Array<MindbodySalesRepInput>;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		SiteId?: number;
		/** The client’s state or region for the primary address. */
		State?: string;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		Status?: string;
		/** Deprecated. This parameter is accepted for backward compatibility but will return an error for this endpoint. If passed as `true`, the request will fail to prevent unintended client creation. */
		Test?: boolean;
		/** Deprecated. This parameter is accepted for backward compatibility but is ignored by this endpoint and will be removed in a future API version. */
		UniqueId?: number;
		/** The client’s work phone extension number. */
		WorkExtension?: string;
		/** The client’s work phone number. */
		WorkPhone?: string;
		/** Contains any yellow alert information entered by the business owner for the client. */
		YellowAlert?: string;
		/** When `true`, indicates that the client opts to receive schedule emails. Default: **false** */
		SendScheduleEmails?: boolean;
		/** When `true`, indicates that the client opts to receive account emails. Default: **false** */
		SendAccountEmails?: boolean;
		/** When `true`, indicates that the client opts to receive promotional emails. Default: **false** */
		SendPromotionalEmails?: boolean;
		/** When `true`, indicates that the client opts to receive schedule texts. This value is applied only when the caller is permitted to set SMS preferences; otherwise it is ignored. */
		SendScheduleTexts?: boolean;
		/** When `true`, indicates that the client opts to receive account texts. This value is applied only when the caller is permitted to set SMS preferences; otherwise it is ignored. */
		SendAccountTexts?: boolean;
		/** When `true`, indicates that the client opts to receive promotional texts. This value is applied only when the caller is permitted to set SMS preferences; otherwise it is ignored. */
		SendPromotionalTexts?: boolean;
		/** The client’s locker number. */
		LockerNumber?: string;
		/** When `true`, indicates that the request should reactivate an existing inactive client if a duplicate is found. */
		ReactivateInactiveClient?: boolean;
		/** The ID of the LeadChannel from Lead Management. This parameter is required by Lead Management to track the lead source for the new client. If not supplied, Lead Management tracking is not applied. */
		LeadChannelId?: number;
	};
	'clients.addArrival': {
		/** The ID of the requested client. */
		ClientId: string;
		/** The ID of the location for the requested arrival. */
		LocationId: number;
		/** The ID of the arrival program (service category) under which this arrival is to be logged. If this is not provided, the program ID of the first arrival pricing option found will be used. OPTIONAL: will take first payment found if not provided Default: **null** */
		ArrivalTypeId?: number;
		/** The ID of the Lead Channel ID from lead management. If this is supplied then it will map lead channel on the lead management. If this is not supplied then it wont save anything. This parameters required to track the lead channel if new client added while adding arrival of client on non home… */
		LeadChannelId?: number;
		/** When `true`, indicates that the arrival log is to be validated, but no new arrival data is added. When `false`, the arrival is logged and the database is affected. Default: **false** */
		Test?: boolean;
	};
	'clients.addContactLog': {
		/** The ID of the client whose contact log is being added. */
		ClientId: string;
		/** The ID of the staff member to whom the contact log is assigned. */
		AssignedToStaffId?: number;
		/** The body of the contact log. */
		Text?: string;
		/** The date by which the assigned staff member should complete this contact log. */
		FollowupByDate?: string;
		/** How the client wants to be contacted. */
		ContactMethod: 'Email' | 'InPerson' | 'Mail' | 'Note' | 'Phone' | 'SMS';
		/** The name of the person to be contacted by the assigned staff member. */
		ContactName?: string;
		/** When `true`, indicates that the contact log is complete. When `false`, indicates the contact log isn’t complete. */
		IsComplete?: boolean;
		/** Any comments on the contact log. */
		Comments?: Array<string>;
		/** The contact log types used to tag this contact log. */
		Types?: Array<MindbodyAddContactLogTypeInput>;
		/** When `true`, indicates that this is a test request and no data is inserted into the subscriber’s database.<br /> When `false`, the database is updated. */
		Test?: boolean;
	};
	'clients.addDirectDebitInfo': {
		/** When `true`, indicates that test mode is enabled. The information is to be validated, but no data will be added or updated. Default: **false** */
		Test?: boolean;
		/** The ID of the client being updated */
		ClientId?: string;
		/** The name on the bank account being added */
		NameOnAccount?: string;
		/** The routing number of the bank account being added */
		RoutingNumber?: string;
		/** The bank account number */
		AccountNumber?: string;
		/** The account type. Possible values: * Checking * Savings */
		AccountType?: string;
	};
	'clients.addFormulaNote': {
		/** The ID of the client who needs to have a formula note added. */
		ClientId: string;
		/** The appointment ID that the formula note is related to. */
		AppointmentId?: number;
		/** The new formula note text. */
		Note: string;
	};
	'clients.copyCreditCard': {
		/** The siteId of the source clientId. */
		SourceSiteId?: number;
		/** The clientId at the source siteId. */
		SourceClientId?: string;
		/** The unique clidnetId at the source siteId. */
		SourceUniqueClientId?: number;
		/** The siteId of the target clientId. */
		TargetSiteId?: number;
		/** The clientId at the target siteId. */
		TargetClientId?: string;
		/** The unique clidnetId at the target siteId. */
		TargetUniqueClientId?: number;
	};
	'clients.deleteContactLog': {
		/** When `true`, indicates that this is a test request and no data is inserted into the subscriber’s database. When `false`, the database is updated. */
		test?: boolean;
		/** The client ID of the client whose Contact Log is being deleted. */
		clientId: string;
		/** The Contact Log ID. */
		contactLogId: number;
	};
	'clients.deleteDirectDebitInfo': {
		/** The ID of the client. */
		clientId?: string;
	};
	'clients.deleteFormulaNote': {
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The client ID of the client whose formula note needs to be deleted. */
		clientId: string;
		/** The formula note ID for the note to be deleted. */
		formulaNoteId: number;
	};
	'clients.getCompleteInfo': {
		/** Used to retrieve a client’s pricing options from multiple sites within an organization when the client is associated with more than ten sites. To change which ten sites are searched, change this offset value. A value of 0 means that no sites are skipped and the first ten sites are returned. You… */
		clientAssociatedSitesOffset?: number;
		/** Used to retrieve a clients pricing options from multiple sites within an organization.When included and set to `true`, it searches a maximum of ten sites with which this client is associated.When a client is associated with more than ten sites, use `ClientAssociatedSitesOffset` as many times as… */
		crossRegionalLookup?: boolean;
		/** Filters results to pricing options that are purchased on or before this date. Default: **today’s date**. */
		endDate?: string;
		/** When this flag is set to `true`, will exclude inactive sites from the response Default: **false** */
		excludeInactiveSites?: boolean;
		/** Used to retrieve list of purchased services, contract details, membership details and arrival programs for a specific client. Default `ClientServices`, `ClientContracts`, `ClientMemberships` and `ClientArrivals` will be returned when `RequiredClientDatais` not set. When `RequiredClientData` is… */
		requiredClientData?: Array<string>;
		/** When `true`, includes active services only. Set this field to `true` when trying to determine if a client has a service that can pay for a class or appointment. Default: **false** */
		showActiveOnly?: boolean;
		/** Filters results to pricing options that are purchased on or after this date. Default: **today’s date**. */
		startDate?: string;
		/** The unique ID of the client who is viewing this class list. */
		uniqueClientId?: number;
		/** When this flag is set to `true`, the date filtering will use activate date to filter the pricing options. When this flag is set to `false`, the date filtering will use purchase date to filter the pricing options. Default: **false** */
		useActivateDate?: boolean;
		/** Filters results to client with these ID. */
		clientId: string;
	};
	'clients.getDirectDebitInfo': {
		/** The ID of the client. */
		clientId?: string;
	};
	'clients.list': {
		/** The requested client IDs. Default: **all IDs** that the authenticated user’s access level allows.<br /> Note: You can fetch information for maximum 20 clients at once. */
		clientIDs?: Array<string>;
		/** When `true`, indicates the results to include active and inactive clients.<br /> When `false`, indicates that only those clients who are marked as active should be returned. Default: **false** */
		includeInactive?: boolean;
		/** When `true`, filters the results to include only those clients marked as prospects for the business.<br /> When `false`, indicates that only those clients who are not marked prospects should be returned. */
		isProspect?: boolean;
		/** Filters the results to include only the clients that have been modified on or after this date. */
		lastModifiedDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Text to use in the search. Can include FirstName, LastName, and Email. Note that user credentials must be provided. */
		searchText?: string;
		/** Filters results to clients with these `UniqueIDs`. This parameter cannot be used with `ClientIDs` or `SearchText`. Default: **all UniqueIDs** that the authenticated user’s access level allows. */
		uniqueIds?: Array<number>;
	};
	'clients.listAccountBalances': {
		/** The date you want a balance relative to. Default: **the current date** */
		balanceDate?: string;
		/** The class ID of the event for which you want a balance. */
		classId?: number;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The list of clients IDs for which you want account balances. */
		clientIds: Array<string>;
	};
	'clients.listActiveMemberships': {
		/** Used to retrieve a client’s memberships from multiple sites within an organization when the client is associated with more than ten sites. To change which ten sites are searched, change this offset value. A value of 0 means that no sites are skipped and the first ten sites are returned. You can… */
		clientAssociatedSitesOffset?: number;
		/** Used to retrieve a client’s memberships from multiple sites within an organization. When included and set to `true`, it searches a maximum of ten sites with which this client is associated. When a client is associated with more than ten sites, use `ClientAssociatedSitesOffset` as many times as… */
		crossRegionalLookup?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Filters results to memberships that can be used to pay for scheduled services at that location. This parameter can not be passed when `CrossRegionalLookup` is `true`. */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The Unique ID of the client for whom memberships are returned. Note that UniqueClientId takes precedence over ClientId if both are provided. */
		uniqueClientId?: number;
		/** The ID of the client for whom memberships are returned. */
		clientId: string;
	};
	'clients.listActiveMembershipsForClients': {
		/** Used to retrieve a client’s memberships from multiple sites within an organization when the client is associated with more than ten sites. To change which ten sites are searched, change this offset value. A value of 0 means that no sites are skipped and the first ten sites are returned. You can… */
		clientAssociatedSitesOffset?: number;
		/** Used to retrieve a client’s memberships from multiple sites within an organization. When included and set to `true`, it searches a maximum of ten sites with which this client is associated. When a client is associated with more than ten sites, use `ClientAssociatedSitesOffset` as many times as… */
		crossRegionalLookup?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Filters results to memberships that can be used to pay for scheduled services at that location. This parameter can not be passed when `CrossRegionalLookup` is `true`. */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The ID of the client for whom memberships are returned. Maximum allowed : 200. */
		clientIds: Array<string>;
	};
	'clients.listContactLogTypes': {
		/** The requested ContactLogType ID. Default: **all** IDs that the authenticated user’s access level allows. */
		contactLogTypeId?: number;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
	};
	'clients.listContactLogs': {
		/** Filters the results to contact logs created before this date.<br /> Default: **the start date** */
		endDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** When `true`, system-generated contact logs are returned in the results.<br /> Default: **false** */
		showSystemGenerated?: boolean;
		/** Filters the results to return contact logs assigned to one or more staff IDs. */
		staffIds?: Array<number>;
		/** Filters the results to contact logs created on or after this date.<br /> Default: **the current date** */
		startDate?: string;
		/** Filters the results to contact logs assigned one or more of these subtype IDs. */
		subtypeIds?: Array<number>;
		/** Filters the results to contact logs assigned one or more of these type IDs. */
		typeIds?: Array<number>;
		/** The ID of the client whose contact logs are being requested. */
		clientId: string;
	};
	'clients.listContracts': {
		/** Determines how many sites are skipped over when retrieving a client’s cross regional contracts. Used when a client ID is linked to more than ten sites in an organization. Only a maximum of ten site databases are queried when this call is made and `CrossRegionalLookup` is set to `true`. To change… */
		clientAssociatedSitesOffset?: number;
		/** When `true`, indicates that the requesting client’s cross regional contracts are returned, if any.<br /> When `false`, indicates that cross regional contracts are not returned. */
		crossRegionalLookup?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The unique ID of the requested client. */
		uniqueClientId?: number;
		/** The ID of the client (RssId). */
		clientId: string;
	};
	'clients.listCrossRegionalAssociations': {
		/** Looks up the cross regional associations by the client’s ID. */
		clientId?: string;
		/** Looks up the cross regional associations by the client’s email address. */
		email?: string;
		/** Used to exclude inactive and deleted sites from the results. When this flag is set to `true`, client profiles associated with inactive and deleted sites are not getting returned. When this flag is set to `false`,client profiles associated with inactive and deleted sites are getting returned.… */
		excludeInactiveSites?: boolean;
		/** First name (used for email queries) */
		firstName?: string;
		/** Last name (used for email queries) */
		lastName?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Looks up the cross regional associations by the unique client’s ID. Note: you need to provide the 'UniqueClientId' OR the 'ClientId' OR the 'Email'. 'UniqueClientId' takes precedence when provided. If not, but both 'ClientId' and 'Email' are provided, 'ClientId' is used by default. */
		uniqueClientId?: number;
		/** Use newer method */
		v2?: boolean;
	};
	'clients.listCustomFields': {
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
	};
	'clients.listDuplicates': {
		/** The client email to match on when searching for duplicates. */
		email: string;
		/** The client first name to match on when searching for duplicates. */
		firstName: string;
		/** The client last name to match on when searching for duplicates. */
		lastName: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
	};
	'clients.listFormulaNotes': {
		/** The appointment ID of an appointment in the studio specified in the header of the request. */
		appointmentId?: number;
		/** The client ID of the client whose formula notes are being requested. */
		clientId?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
	};
	'clients.listIndexes': {
		/** When `true`, filters the results to only indexes that are required on creation.<br /> When `false` or omitted, returns all of the client indexes. */
		requiredOnly?: boolean;
	};
	'clients.listPurchases': {
		/** Filters results to purchases made before this timestamp.<br /> Default: **end of today** */
		endDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Filters results to the single record associated with this ID. */
		saleId?: number;
		/** Filters results to purchases made on or after this timestamp.<br /> Default: **now** */
		startDate?: string;
		/** The unique ID of the requested client. */
		uniqueClientId?: number;
		/** The ID of the client you are querying for purchases. */
		clientId: string;
	};
	'clients.listReferralTypes': {
		/** When `true`, filters the results to include subtypes and inactive referral types.<br /> When `false`, includes no subtypes and only active types. Default:**false** */
		includeInactive?: boolean;
	};
	'clients.listRequiredFields': Record<string, never>;
	'clients.listRewards': {
		/** The end date of transaction. Default: **StartDate** */
		endDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The start date of transaction. Default: **today** */
		startDate?: string;
		/** The ID of the client. */
		clientId: string;
	};
	'clients.listSchedule': {
		/** The number of sites to skip when returning the site associated with a client. */
		clientAssociatedSitesOffset?: number;
		/** The ID of the requested client. */
		clientId?: string;
		/** When `true`, indicates that past and scheduled client visits across all sites in the region are returned. When `false`, indicates that only visits at the current site are returned. */
		crossRegionalLookup?: boolean;
		/** The date past which class visits are not returned. Default is today’s date */
		endDate?: string;
		/** When `true`, waitlist entries are included in the response. When `false`, waitlist entries are removed from the response. Default: **false** */
		includeWaitlistEntries?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The date before which class visits are not returned. Default is the end date */
		startDate?: string;
		/** The unique ID of the requested client. Note: you need to provide the 'UniqueClientId' OR the 'ClientId'. If both are provided, the 'UniqueClientId' takes precedence. */
		uniqueClientId?: number;
	};
	'clients.listServices': {
		/** Filters results to only those pricing options that can be used to pay for this class. */
		classId?: number;
		/** Filters results to pricing options which are associated with one of the ClassScheduleIDs */
		classScheduleID?: Array<number>;
		/** Used by scalar cross-regional requests when a client is associated with more than ten sites. To change which ten sites are searched, change this offset value. Collection cross-regional requests require a value of 0. A value of 0 means that no sites are skipped and the first ten sites are… */
		clientAssociatedSitesOffset?: number;
		/** The ID of the client to query. The results are a list of pricing options that the client has purchased. Note that “service” and “pricing option” are synonymous in this section of the documentation. */
		clientId?: string;
		/** The IDs of the clients to query. The results are a list of pricing options that the clients have purchased. ClientId parameter takes priority over ClientIds due to backward compatibility. So if you want to use ClientIds, then ClientId needs to be empty. Either of ClientId or ClientIds need to be… */
		clientIds?: Array<string>;
		/** Used to retrieve client pricing options from multiple sites within an organization. Scalar requests search a maximum of ten associated sites unless `IgnoreCrossRegionalSiteLimit` is `true`, and can use `ClientAssociatedSitesOffset` to search additional sites. Collection requests fail when they… */
		crossRegionalLookup?: boolean;
		/** Filters results to pricing options that are purchased on or before this date. Default: **today’s date** */
		endDate?: string;
		/** When this flag is set to `true`, will exclude inactive sites from the response. Default: **false** */
		excludeInactiveSites?: boolean;
		/** For scalar requests, specifies whether the cross-regional site limit should be ignored. Collection requests fail when they resolve to more than ten sites; this value never bypasses that cap. Callers that need more than ten resolved sites must retain or retry the scalar flow with this value set… */
		ignoreCrossRegionalSiteLimit?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Filters results to pricing options that can be used at the listed location IDs. */
		locationIds?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Filters results to pricing options that belong to one of the given program IDs. */
		programIds?: Array<number>;
		/** Filters results to pricing options that will pay for the given session type ID. Use this to find pricing options that will pay for a specific appointment type. */
		sessionTypeId?: number;
		/** When `true`, includes active services only. Default: **false** */
		showActiveOnly?: boolean;
		/** Filters results to pricing options that are purchased on or after this date. Default: **today’s date** */
		startDate?: string;
		/** The unique ID of the client to query. Note that UniqueClientId takes precedence over ClientId. */
		uniqueClientId?: number;
		/** The Unique IDs of the clients to query. Note that UniqueClientIds collection takes precedence over ClientIds collection. */
		uniqueClientIds?: Array<number>;
		/** When this flag is set to `true`, the date filtering will use activate date to filter the pricing options. When this flag is set to `false`, the date filtering will use purchase date to filter the pricing options. Default: **false** */
		useActivateDate?: boolean;
		/** A filter on the minimum number of visits a service can pay for. */
		visitCount?: number;
	};
	'clients.listVisits': {
		/** The number of sites to skip when returning the site associated with a client. */
		clientAssociatedSitesOffset?: number;
		/** The ID of the requested client. */
		clientId?: string;
		/** When `true`, indicates that past and scheduled client visits across all sites in the region are returned.<br /> When `false`, indicates that only visits at the current site are returned. */
		crossRegionalLookup?: boolean;
		/** The date past which class visits are not returned. Default: **today's date** */
		endDate?: string;
		/** A list of TypeTaken description values (case-insensitive) to exclude from the results.<br /> Visits whose TypeTaken matches any value in this list are omitted.<br /> When empty or not provided, no visits are excluded by TypeTaken.<br /> */
		excludeTypeTakenDescriptions?: Array<string>;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The sort order for the results.<br /> When `desc`, results are returned in descending order (newest first).<br /> When `asc`, results are returned in ascending order (oldest first). */
		order?: string;
		/** The date before which class visits are not returned. Default: **the end date** */
		startDate?: string;
		/** The unique ID of the requested client. Note: you need to provide the 'UniqueClientId' OR the 'ClientId'. If both are provided, the 'UniqueClientId' takes precedence. */
		uniqueClientId?: number;
		/** When `true`, indicates that only visits that have not been paid for are returned.<br /> When `false`, indicates that all visits are returned, regardless of whether they have been paid for.<br /> Default: **false** */
		unpaidsOnly?: boolean;
	};
	'clients.merge': {
		/** The client that will be merged into TargetClientId */
		SourceClientId?: number;
		/** The client that will remain */
		TargetClientId?: number;
	};
	'clients.sendAutoEmail': {
		/** The ID of the client email will be sent to. */
		ClientId: string;
		/** The type of the email that will be sent to a client. Possible values are: * BusinessWelcomeEmail * ConsumerWelcomeEmail */
		EmailType: string;
	};
	'clients.sendPasswordResetEmail': {
		/** The user’s email address. The software uses this parameter as the username. */
		UserEmail: string;
		/** The user’s first name. The software uses this parameter to verify the user. */
		UserFirstName: string;
		/** The user’s last name. The software uses this parameter to verify the user. */
		UserLastName: string;
	};
	'clients.suspendContract': {
		/** The ID of the client. */
		ClientId: string;
		/** The unique ID of the sale of the contract. */
		ClientContractId: number;
		/** ex. Illness, Injury, Vacation. (Note this can be customized by each studio). If provided, then Duration, DurationUnit, and SuspensionFee (if applicable) are automatically applied. Restrict Days are not supported. */
		SuspensionType?: string;
		/** The contract suspension start date. Default: *today’s date* */
		SuspensionStart?: string;
		/** The number of (DurationUnit) the suspension lasts. */
		Duration?: number;
		/** The unit applied to Duration. */
		DurationUnit?: number;
		/** When `true`, indicates that suspension is open ended. Also, when `true`, then Duration and DurationUnit are ignored. Default: *false* */
		OpenEnded?: boolean;
		/** The comments for suspending a contract. */
		SuspensionNotes?: string;
		/** An optional charge that clients who wish to pause a contract for a set period of time can be charged. */
		SuspensionFee?: number;
	};
	'clients.terminateContract': {
		/** The ID of the client. NOTE: this should be the PayerClientId (from GET ClientContracts and/or GET ClientCompleteInfo), which is the ID of the client who holds the contract. */
		ClientId: string;
		/** The unique ID of the sale of the contract */
		ClientContractId: number;
		/** The contract termination date. */
		TerminationDate: string;
		/** ex. Illness, Injury, Moving, BreakingContract (Note this can be customized by each studio). */
		TerminationCode?: string;
		/** The comments for terminating a contract. */
		TerminationComments?: string;
	};
	'clients.update': {
		Client: MindbodyClientWithSuspensionInfoInput;
		/** When `true`, indicates that test mode is enabled. The method is validated, but no client data is added or updated.<br /> Default: **false** */
		Test?: boolean;
		/** When `true`, the updated information is propagated to all of the region’s sites where the client has a profile, provided the subscriber's region is enabled for cross-regional client updates. If the subscriber belongs to a region that is not enabled for cross-regional client updates, the request… */
		CrossRegionalUpdate?: boolean;
		/** The new RSSID to be used for the client. Use `NewId` to assign a specific number to be a client’s ID. If that number is not available, the call returns an error. This RSSID must be unique within the subscriber’s site. If this is a cross-regional update, the RSSID must be unique across the… */
		NewId?: string;
		/** The ID of the Lead Channel ID from lead management. If this is supplied then it will map lead channel on the lead management. If this is not supplied then it will have Publicapi LeadChannelId. This parameters required to track the lead channel if new client added to the location. */
		LeadChannelId?: number;
	};
	'clients.updateContactLog': {
		/** The ID of the contact log being updated. */
		Id?: number;
		/** When `true`, indicates that this is a test request and no data is inserted into the subscriber’s database.<br /> When `false`, the database is updated. */
		Test?: boolean;
		/** The ID of the staff member to whom the contact log is now being assigned. */
		AssignedToStaffId?: number;
		/** The contact log’s new text. */
		Text?: string;
		/** The name of the new person to be contacted by the assigned staff member. */
		ContactName?: string;
		/** The new date by which the assigned staff member should complete this contact log. */
		FollowupByDate?: string;
		/** The new method by which the client wants to be contacted. */
		ContactMethod?: 'Email' | 'InPerson' | 'Mail' | 'Note' | 'Phone' | 'SMS';
		/** When `true`, indicates that the contact log is complete. When `false`, indicates the contact log isn’t complete. */
		IsComplete?: boolean;
		/** Contains information about the comments being updated or added to the contact log. Comments that have an ID of `0` are added to the contact log. */
		Comments?: Array<MindbodyUpdateContactLogCommentInput>;
		/** Contains information about the contact logs types being assigned to the contact log, in addition to the contact log types that are already assigned. */
		Types?: Array<MindbodyUpdateContactLogTypeInput>;
	};
	'clients.updateContractAutopays': {
		/** Client Contract Id */
		ClientContractId?: number;
		/** Autopay start date */
		AutopayStartDate?: string;
		/** (optional) - Indefinite if not provided */
		AutopayEndDate?: string;
		/** Product Id to update (optional if contract has only one product) */
		ProductId?: number;
		/** (optional) - Replaces the product with this product */
		ReplaceWithProductId?: number;
		/** Overrides autopay amount or amount that would come from ProductId */
		Amount?: number;
		/** (optional) - If true, will update autopays with any productID */
		OverwriteAllProductIDs?: boolean;
	};
	'clients.updateRewards': {
		/** The ID of the client that is getting rewards earned or redeemed. */
		ClientId: string;
		/** The amount of points the client is getting earned or redeemed, must be a positive number. */
		Points: number;
		/** If Action passed as **Earned**, possible values are: * Appointment Booking * Class Booking * Referral * Sale <br />Omit if Action passed as **Redeemed**. */
		Source?: string;
		/** The unique identifier in the MINDBODY system for the **Source**. If Action is **Earned**, and an optional SourceID is provided, it is validated as follows: * If Source is Appointment Booking, then a provided SourceID must be a valid Visit.AppointmentId for the indicated Client. * If Source is… */
		SourceId?: number;
		/** Indicates if rewards are getting earned or redeemed. Possible values are: *Earned *Redeemed */
		Action: string;
		/** The date and time when the points were earned or redeemed in UTC format. This date may be in the past, however it may not be in the future. Default: **current date/time** */
		ActionDateTime?: string;
	};
	'clients.updateService': {
		/** The ID of the service to update. */
		ServiceId: number;
		/** The date that the service became active. */
		ActiveDate?: string;
		/** The date that the service is to expire. */
		ExpirationDate?: string;
		/** The number of client service sessions to update. */
		Count?: number;
		/** When `true`, indicates that input information is to be validated, but not committed.<br /> When `false` or omitted, the database is affected.<br /> Default: **false** */
		Test?: boolean;
	};
	'clients.updateVisit': {
		/** The ID of the visit to be updated. */
		VisitId: number;
		/** When `true`, indicates that the visit is eligible to be made up. */
		Makeup?: boolean;
		/** When `true`, indicates that the client has signed in for the visit. */
		SignedIn?: boolean;
		/** The ID of the service to assign to the visit. */
		ClientServiceId?: number;
		/** The execute code used to update this visit. Possible values are: * Cancel * Latecancel * Unlatecancel */
		Execute?: string;
		/** When `true`, indicates that test mode is enabled. When test mode is enabled, input information is validated, but not committed.<br /> Default: **false** */
		Test?: boolean;
		/** When `true`, indicates that the client should be sent an email for cancellations. Note that email is not sent unless the client has an email address and automatic emails have been set up correctly.<br /> Default: **false** */
		SendEmail?: boolean;
	};
	'clients.uploadDocument': {
		/** The RSSID of the client for whom the document is to be uploaded. */
		ClientId: string;
		File: MindbodyClientDocumentInput;
	};
	'clients.uploadPhoto': {
		/** A Base64-encoded string representation of the image’s byte array. */
		Bytes: string;
		/** The RSSID of the client for whom the photo is to be uploaded. */
		ClientId: string;
	};
	'enrollments.addClient': {
		/** The client IDs of the clients to add to the specified enrollments. */
		ClientId: string;
		/** The class schedule IDs of the enrollments to add the clients to. The ClassScheduleId can be found in GetEnrollments as the EnrollmentId. */
		ClassScheduleId: number;
		/** Enroll the clients from this date forward. `EnrollDateForward` takes priority over open enrollment. Default: **null** */
		EnrollDateForward?: string;
		/** Enroll for selected dates. */
		EnrollOpen?: Array<string>;
		/** When `true`, input information is validated, but not committed.<br /> Default: **false** */
		Test?: boolean;
		/** When `true`, indicates that the client should be sent an email. An email is only sent if the client has an email address and automatic emails have been set up. <br /> Default: **false** */
		SendEmail?: boolean;
		/** When `true`, the client is added to a specific enrollments waiting list. Default: **false** */
		Waitlist?: boolean;
		/** The waiting list entry to add. Used to add a client to an enrollment from a waiting list entry. */
		WaitlistEntryId?: number;
	};
	'enrollments.addSchedule': {
		/** The Id of the class/enrollment description. This can be found in GetClassDescriptions. */
		ClassDescriptionId?: number;
		/** The Location Id of the enrollment schedule. */
		LocationId?: number;
		/** The start date of the enrollment schedule. */
		StartDate?: string;
		/** The end date of the enrollment schedule. */
		EndDate?: string;
		/** Enrollment start time (use null or omit for TBD). */
		StartTime?: string;
		/** Enrollment end time (ignored if StartTime is null or omitted). */
		EndTime?: string;
		/** If the enrollment occurs on Sunday(s). */
		DaySunday?: boolean;
		/** If the enrollment occurs on Monday(s). */
		DayMonday?: boolean;
		/** If the enrollment occurs on Tuesday(s). */
		DayTuesday?: boolean;
		/** If the enrollment occurs on Wednesday(s). */
		DayWednesday?: boolean;
		/** If the enrollment occurs on Thursday(s). */
		DayThursday?: boolean;
		/** If the enrollment occurs on Friday(s). */
		DayFriday?: boolean;
		/** If the enrollment occurs on Saturday(s). */
		DaySaturday?: boolean;
		/** The staff member teaching the enrollment. */
		StaffId?: number;
		/** The staff pay rate. Must be between 1-21. */
		StaffPayRate?: number;
		/** The room where the enrollment is taking place. */
		ResourceId?: number;
		/** How many people can attend. */
		MaxCapacity?: number;
		/** How many people can signup online. Default: **0** */
		WebCapacity?: number;
		/** How many people can waitlist. Default:**0** */
		WaitlistCapacity?: number;
		/** One of: PaymentRequired, BookAndPayLater, Free */
		BookingStatus?: string;
		/** Allow clients to choose which sessions they’d like to sign up for. Default: **false** */
		AllowOpenEnrollment?: boolean;
		/** Allow booking after the enrollment has started. Default: **false** */
		AllowDateForwardEnrollment?: boolean;
		/** Pricing Options for this schedule */
		PricingOptionsProductIds?: Array<number>;
		/** Allow clients to see this schedule Default: **true** */
		ShowToPublic?: boolean;
	};
	'enrollments.list': {
		/** A list of the requested class schedule IDs. If omitted, all class schedule IDs return. */
		classScheduleIds?: Array<number>;
		/** The end of the date range. The response returns any active enrollments that occur on or before this day.<br /> Default: **StartDate** */
		endDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** List of the IDs for the requested locations. If omitted, all location IDs return. */
		locationIds?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** List of the IDs for the requested programs. If omitted, all program IDs return. */
		programIds?: Array<number>;
		/** List of the IDs for the requested session types. If omitted, all session types IDs return. */
		sessionTypeIds?: Array<number>;
		/** List of the IDs for the requested staff IDs. If omitted, all staff IDs return. */
		staffIds?: Array<number>;
		/** The start of the date range. The response returns any active enrollments that occur on or after this day.<br /> Default: **today’s date** */
		startDate?: string;
	};
	'enrollments.updateSchedule': {
		/** The class id, a block of schedules */
		ClassId?: number;
		/** Used only internally, overridden if sent */
		ClassDescriptionId?: number;
		/** The location where the class is taking place */
		LocationId?: number;
		/** Class start time (use null for TBD) */
		StartDate?: string;
		/** Class end time (ignored if StartTime is null) */
		EndDate?: string;
		/** Class start time (use null for TBD) */
		StartTime?: string;
		/** Class end time (ignored if StartTime is null) */
		EndTime?: string;
		/** (optional) - If the class occurs on Sunday (ignored if EndDate is null) */
		DaySunday?: boolean;
		/** (optional) - If the class occurs on Monday (ignored if EndDate is null) */
		DayMonday?: boolean;
		/** (optional) - If the class occurs on Tuesday (ignored if EndDate is null) */
		DayTuesday?: boolean;
		/** (optional) - If the class occurs on Wednesday (ignored if EndDate is null) */
		DayWednesday?: boolean;
		/** (optional) - If the class occurs on Thursday (ignored if EndDate is null) */
		DayThursday?: boolean;
		/** (optional) - If the class occurs on Friday (ignored if EndDate is null) */
		DayFriday?: boolean;
		/** (optional) - If the class occurs on Saturday (ignored if EndDate is null */
		DaySaturday?: boolean;
		/** The staff member teaching the class */
		StaffId?: number;
		/** The staff pay rate */
		StaffPayRate?: number;
		/** (optional) - The room where the class is taking place */
		ResourceId?: number;
		/** How many people can attend */
		MaxCapacity?: number;
		/** How many people can signup online (if 0 clients cannot signup online) */
		WebCapacity?: number;
		/** One of: PaymentRequired, BookAndPayLater, Free */
		WaitlistCapacity?: number;
		/** One of: PaymentRequired, BookAndPayLater, Free */
		BookingStatus?: string;
		/** Allow clients to choose which sessions they'd like to sign up for */
		AllowOpenEnrollment?: boolean;
		/** Allow booking after the enrollment has started */
		AllowDateForwardEnrollment?: boolean;
		/** Whether or not to retain manual schedule changes within the date range */
		RetainScheduleChanges?: boolean;
	};
	'payroll.listCommissions': {
		/** The end of the date range for the payroll information to be returned. The maximum allowed date range is 14 days.<br /> Default: **Today’s date** * If you do not supply an `EndDateTime`, the data returns for the period from the `StartDateTime` that you supply to today’s date. * If you do not… */
		endDateTime?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** A LocationId that you want to retrieve payroll information for. If you do not supply a `LocationId`, data from all locations is returned. */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** A list of staff IDs that you want to retrieve payroll information for. If you do not supply a `StaffId`, all active staff members return, ordered by staff ID. */
		staffId?: number;
		/** The beginning of the date range for the payroll information to be returned. The maximum allowed date range is 14 days. * If you do not supply a `StartDateTime`, data returns for the seven days prior to the `EndDateTime` that you supply. * If you do not supply either a `StartDateTime` or an… */
		startDateTime?: string;
	};
	'payroll.listScheduledServiceEarnings': {
		/** The end of the date range for the payroll information to be returned. The maximum allowed date range is 14 days.<br /> Default: **Today’s date** * If you do not supply an `EndDateTime`, the data returns for the period from the `StartDateTime` that you supply to today’s date. * If you do not… */
		endDateTime?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** A LocationId that you want to retrieve payroll information for. If you do not supply a `LocationId`, data from all locations is returned. */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Filters the results to a single scheduled service. This parameter must be used with a single ScheduledServiceType. */
		scheduledServiceId?: number;
		/** Filters the results to schedule service earnings for specific types of services. Possible values: * Class * Appointment */
		scheduledServiceType?: string;
		/** A list of staff IDs that you want to retrieve payroll information for. If you do not supply a `StaffId`, all active staff members return, ordered by staff ID. */
		staffId?: number;
		/** The beginning of the date range for the payroll information to be returned. The maximum allowed date range is 14 days. * If you do not supply a `StartDateTime`, data returns for the seven days prior to the `EndDateTime` that you supply. * If you do not supply either a `StartDateTime` or an… */
		startDateTime?: string;
	};
	'payroll.listTimeCards': {
		/** The end of the date range for the payroll information to be returned. The maximum allowed date range is 14 days.<br /> Default: **Today’s date** * If you do not supply an `EndDateTime`, the data returns for the period from the `StartDateTime` that you supply to today’s date. * If you do not… */
		endDateTime?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** A LocationId that you want to retrieve payroll information for. If you do not supply a `LocationId`, data from all locations is returned. */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** A list of staff IDs that you want to retrieve payroll information for. If you do not supply a `StaffId`, all active staff members return, ordered by staff ID. */
		staffId?: number;
		/** The beginning of the date range for the payroll information to be returned. The maximum allowed date range is 14 days. * If you do not supply a `StartDateTime`, data returns for the seven days prior to the `EndDateTime` that you supply. * If you do not supply either a `StartDateTime` or an… */
		startDateTime?: string;
	};
	'payroll.listTips': {
		/** The end of the date range for the payroll information to be returned. The maximum allowed date range is 14 days.<br /> Default: **Today’s date** * If you do not supply an `EndDateTime`, the data returns for the period from the `StartDateTime` that you supply to today’s date. * If you do not… */
		endDateTime?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** A LocationId that you want to retrieve payroll information for. If you do not supply a `LocationId`, data from all locations is returned. */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** A list of staff IDs that you want to retrieve payroll information for. If you do not supply a `StaffId`, all active staff members return, ordered by staff ID. */
		staffId?: number;
		/** The beginning of the date range for the payroll information to be returned. The maximum allowed date range is 14 days. * If you do not supply a `StartDateTime`, data returns for the seven days prior to the `EndDateTime` that you supply. * If you do not supply either a `StartDateTime` or an… */
		startDateTime?: string;
	};
	'pickASpot.createReservation': {
		/** The site ID. */
		SiteId?: number;
		/** The location ID. */
		LocationId?: number;
		/** The pick-a-spot ClassId (from pickaspot.listClasses). */
		ClassId: string;
		/** The Visit.Id of the client's class visit; the visit must exist (book it with classes.addClient first). */
		ReservationExternalId: string;
		/** The client's UniqueId. */
		MemberExternalId: string;
		/** The spot to reserve. */
		SpotNumber?: string;
		/** Display name on the reservation. */
		ReservationDisplayName?: string;
		/** Who the spot is for. Default Member. */
		ReservationType?: 'Member' | 'Guest' | 'Instructor' | 'FamilyMember';
		/** Confirm the reservation at once. Default false. */
		AutoConfirm?: boolean;
		/** Pick a free spot, ignoring SpotNumber. Default false. */
		AutoAssignSpot?: boolean;
	};
	'pickASpot.deleteReservation': {
		/** The reservation's ReservationId. */
		reservationId: string;
	};
	'pickASpot.getClass': {
		classId: string;
	};
	'pickASpot.getReservation': {
		/** The reservation's ReservationId. */
		reservationId: string;
	};
	'pickASpot.listClasses': Record<string, never>;
	'sales.checkoutShoppingCart': {
		/** The unique ID of the shopping cart to be processed. You can use this value to maintain a persistent cart. If you do not specify a cart ID, the MINDBODY software generates one. */
		CartId?: string;
		/** The RSSID of the client making the purchase. A 'ClientId' OR 'UniqueClientId' must be specified to complete a sale. */
		ClientId?: string;
		/** The UniqueId of the client making the purchase. A 'ClientId' OR 'UniqueClientId' must be specified to complete a sale. Note: you need to provide the 'UniqueClientId' OR the 'ClientId'. If both are provided, the 'UniqueClientId' takes precedence. */
		UniqueClientId?: number;
		/** The RSSID of the client paying for the purchase. This client needs to have a relationship of type "Pays for" with the client specified in the 'ClientId' or 'UniqueClientId' fields. */
		PayerClientId?: string;
		/** The UniqueId of the client paying for the purchase. This client needs to have a relationship of type "Pays for" with the client specified in the 'ClientId' or 'UniqueClientId' field. Note: you need to provide the 'UniquePayerClientId' OR the 'PayerClientId'. If both are provided, the… */
		UniquePayerClientId?: number;
		/** When `true`, indicates that the contents of the cart are validated, but the transaction does not take place. You should use this parameter during testing and when checking the calculated totals of the items in the cart.<br /> When `false`, the transaction takes place and the database is… */
		Test?: boolean;
		/** A list of the items in the cart. */
		Items: Array<MindbodyCheckoutItemWrapperInput>;
		/** When `true`, indicates that the cart is to be completed by a staff member and is to take place at one of the business’ physical locations.<br /> When `false`, indicates that the cart is to be completed by a client from the business’ online store.<br /> Default: **false** */
		InStore?: boolean;
		/** When `true`, indicates that the tax should be calculated. When `false`, indicates that the tax should not be calculated. Default: **true** */
		CalculateTax?: boolean;
		/** Promotion code to be applied to the cart. */
		PromotionCode?: string;
		/** A list of payment information objects to be applied to payment against the items in the cart. */
		Payments: Array<MindbodyCheckoutPaymentInfoInput>;
		/** When `true`, sends a purchase receipt email to the client. Note that all appropriate permissions and settings must be enabled for the client to receive an email.<br /> Default: **false** */
		SendEmail?: boolean;
		/** The location ID to be used for pulling business mode prices and taxes. If no location ID is supplied, it defaults to the online store, represented by a null value. Default: **null** (the online store) */
		LocationId?: number;
		/** The byte array data of the signature image. */
		Image?: string;
		/** The name of the signature image being uploaded. */
		ImageFileName?: string;
		/** When `true`, indicates that the consumer is present or otherwise able to successfully negotiate an SCA challenge. It is not a good idea to have this always be `false` as that could very likely lead to a bank declining all transactions for the merchant. Defaults to `false`. */
		ConsumerPresent?: boolean;
		/** The URL consumer is redirected to if the bank requests SCA. This field is only needed if ConsumerPresent is `true` */
		PaymentAuthenticationCallbackUrl?: string;
		/** The list of TransactionIds provided with initial response containing SCA Challenge URLs for ConsumerPresent transactions */
		TransactionIds?: Array<number>;
		/** the flag to check billing post code is required or not. */
		IsBillingPostalCodeRequired?: boolean;
		/** When `true`, enforces "sell at" location restrictions on the cart items. When `false`, "sell at" location restrictions are not enforced. Default: **false** */
		EnforceLocationRestrictions?: boolean;
		/** When `true` and the cart is completed from the business’ online store (`InStore` is `false`), items that are not marked "Sold Online" are rejected with an error instead of being added to the cart. When `false`, the "Sold Online" setting is not enforced. Carts with `InStore` set to `true` are… */
		EnforceSoldOnline?: boolean;
	};
	'sales.completeCheckoutShoppingCart': {
		/** The Access Token generated during Pre-Payment step. */
		AccessToken: string;
		/** The RSSID of the client making the purchase. A cart can be validated without a client ID, but a client ID must be specified to complete a sale. */
		ClientId: string;
		/** When `true`, indicates that the contents of the cart are validated, but the transaction does not take place. You should use this parameter during testing and when checking the calculated totals of the items in the cart.<br /> When `false`, the transaction takes place and the database is… */
		Test?: boolean;
	};
	'sales.getGiftCardBalance': {
		/** The barcode ID of the gift card for which you want the balance. */
		barcodeId: string;
	};
	'sales.getPurchaseContractStatus': {
		accessToken: string;
	};
	'sales.initiateCheckoutShoppingCart': {
		/** The unique ID of the shopping cart to be processed. You can use this value to maintain a persistent cart. If you do not specify a cart ID, the MINDBODY software generates one. */
		CartId?: string;
		/** The RSSID of the client making the purchase. A cart can be validated without a client ID, but a client ID must be specified to complete a sale. */
		ClientId: string;
		/** The RSSID of the client paying for the purchase. This client needs to have a relationship of type "Pays for" with the client specified in the "ClientId" field. */
		PayerClientId?: string;
		/** When `true`, indicates that the contents of the cart are validated, but the transaction does not take place. You should use this parameter during testing and when checking the calculated totals of the items in the cart.<br /> When `false`, the transaction takes place and the database is… */
		Test?: boolean;
		/** A list of the items in the cart. */
		Items: Array<MindbodyCheckoutItemWrapperInput>;
		/** When `true`, indicates that the cart is to be completed by a staff member and is to take place at one of the business’ physical locations.<br /> When `false`, indicates that the cart is to be completed by a client from the business’ online store.<br /> Default: **false** */
		InStore?: boolean;
		/** When `true`, indicates that the tax should be calculated. When `false`, indicates that the tax should not be calculated. Default: **true** */
		CalculateTax?: boolean;
		/** Promotion code to be applied to the cart. */
		PromotionCode?: string;
		/** A list of payment information objects to be applied to payment against the items in the cart. */
		Payments: Array<MindbodyCheckoutAlternativePaymentInfoInput>;
		/** When `true`, sends a purchase receipt email to the client. Note that all appropriate permissions and settings must be enabled for the client to receive an email.<br /> Default: **false** */
		SendEmail?: boolean;
		/** The location ID to be used for pulling business mode prices and taxes. If no location ID is supplied, it defaults to the online store, represented by a null value. Default: **null** (the online store) */
		LocationId?: number;
		/** The URL consumer is redirected to after the payment. */
		PaymentAuthenticationCallbackUrl: string;
		/** The list of TransactionIds provided with initial response containing SCA Challenge URLs for ConsumerPresent transactions */
		TransactionIds?: Array<number>;
		/** the flag to check billing post code is required or not. */
		IsBillingPostalCodeRequired?: boolean;
		/** When `true`, enforces "sell at" location restrictions on the cart items. When `false`, "sell at" location restrictions are not enforced. Default: **false** */
		EnforceLocationRestrictions?: boolean;
		/** When `true` and the cart is completed from the business’ online store (`InStore` is `false`), items that are not marked "Sold Online" are rejected with an error instead of being added to the cart. When `false`, the "Sold Online" setting is not enforced. Carts with `InStore` set to `true` are… */
		EnforceSoldOnline?: boolean;
	};
	'sales.initiatePurchaseContract': {
		/** When `true`, the Public API validates input information, but does not commit it, so no client data is affected.<br /> When `false` or omitted, the transaction is committed, and client data is affected.<br /> This endpoint DOES NOT support the `Test` parameter.<br /> Default: **false** */
		Test?: boolean;
		/** The ID of the location where the client is purchasing the contract; used for AutoPays. If no location ID is supplied, it defaults to the online store, represented by a null value. Default: **null** (Online store location) */
		LocationId?: number;
		/** The ID of the client. Note that this is not the same as the client’s unique ID. */
		ClientId: string;
		/** The ID of the contract being purchased. */
		ContractId: number;
		/** A promotion code, if one applies. Promotion codes are applied to items that are both marked as pay now in a contract and are discounted by the promotion code. If a pay now item is an autopay item, its autopay price is the price at the time of checkout, so, if a promotion code was applied, all… */
		PromotionCode?: string;
		/** Promotion codes, if they apply. Promotion codes are applied to items that are both marked as pay now in a contract and are discounted by the promotion code. If a pay now item is an autopay item, its autopay price is the price at the time of checkout, so, if a promotion code was applied, all… */
		PromotionCodes?: Array<string>;
		/** When `true`, indicates that email and SMS notifications should be sent to the client after purchase.<br /> Default: **true** */
		SendNotifications?: boolean;
		/** The ID of the staff member to be marked as the sales rep for this contract sale. */
		SalesRepId?: number;
		/** The URL consumer is redirected to after the payment. */
		PaymentAuthenticationCallbackUrl?: string;
		/** The type of alternative payment. Possible values are: * 997 - Indicates that the payment method is iDEAL | Wero. * 801 - Indicates that the payment method is Apple Pay. * 996 - Indicates that the payment method is Bancontact. * 802 - Indicates that the payment method is Google Pay. */
		PaymentMethodId: number;
	};
	'sales.list': {
		/** Filters results to sales that happened before this date and time. */
		endSaleDateTime?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Filters results to sales paid for by the given payment method ID which indicates payment method(s) (i.e. cash, VISA, AMEX, Check, etc.). */
		paymentMethodId?: number;
		/** The sale ID associated with the particular item. It Filters results to the requested sale ID. */
		saleId?: number;
		/** Filters results to sales that happened after this date and time. */
		startSaleDateTime?: string;
	};
	'sales.listAcceptedCardTypes': Record<string, never>;
	'sales.listAlternativePaymentMethods': {
		/** The client ID */
		clientId: string;
		/** The location ID Default: **null** (Online store location) */
		locationId?: number;
	};
	'sales.listContracts': {
		/** When included, the response only contains details about the specified contract IDs. */
		contractIds?: Array<number>;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** PromoCode to apply */
		promoCode?: string;
		/** When `true`, the response only contains details about contracts and AutoPay options that can be sold online. When `false`, all contracts are returned. Default: **false** */
		soldOnline?: boolean;
		/** The ID of the client. */
		uniqueClientId?: number;
		/** The ID of the location that has the requested contracts and AutoPay options. */
		locationId: number;
	};
	'sales.listCustomPaymentMethods': {
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
	};
	'sales.listGiftCards': {
		/** Filters the results to the requested gift card IDs.<br /> Default: **all** gift cards. */
		ids?: Array<number>;
		/** When `true`, includes custom gift card layouts.<br /> When `false`, includes only system layouts. Default: **false** */
		includeCustomLayouts?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** When included, returns gift cards that are sold at the provided location ID. */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** When `true`, only returns gift cards that are sold online.<br /> Default: **false** */
		soldOnline?: boolean;
	};
	'sales.listPackages': {
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** The location ID to use to determine the tax for the products that this request returns.<br /> Default: **online store** */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** A list of the packages IDs to filter by. */
		packageIds?: Array<number>;
		/** When `true`, only returns products that can be sold online.<br /> When `false`, all products are returned.<br /> Default: **false** */
		sellOnline?: boolean;
	};
	'sales.listProducts': {
		/** A list of revenue category IDs to filter by. Use this ID when calling the GET Categories endpoint. */
		categoryIds?: Array<number>;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** The location ID to use to determine the tax for the products that this request returns.<br /> Default: **online store** */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** The barcode number of the product to be filter by. */
		productIds?: Array<string>;
		/** A search filter, used for searching by term. */
		searchText?: string;
		/** A list of secondary categories to filter by. Use this ID when calling the GET Categories endpoint. */
		secondaryCategoryIds?: Array<number>;
		/** When `true`, only products that can be sold online are returned.<br /> When `false`, all products are returned.<br /> Default: **false** */
		sellOnline?: boolean;
		/** A list of subcategory IDs to filter by. Use this ID when calling the GET Categories endpoint. */
		subCategoryIds?: Array<number>;
	};
	'sales.listProductsInventory': {
		/** When included, the response only contains details about the specified Barcode Ids. */
		barcodeIds?: Array<string>;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** When included, the response only contains details about the specified location Ids. */
		locationIds?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** When included, the response only contains details about the specified product Ids. */
		productIds?: Array<string>;
	};
	'sales.listServices': {
		/** Filters to the pricing options for the specified class ID. */
		classId?: number;
		/** Filters to the pricing options for the specified class schedule ID. */
		classScheduleId?: number;
		/** When `true`, indicates that pricing options of related programs are omitted from the response.<br /> Default: **false** */
		hideRelatedPrograms?: boolean;
		/** When `true`, indicates that the filtered pricing option list includes discontinued pricing options.<br /> Default: **false** */
		includeDiscontinued?: boolean;
		/** When `true`, indicates that the filtered pricing option list includes sale in contract only pricing options.<br /> Default: **false** */
		includeSaleInContractOnly?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** When specified, for each returned pricing option, `TaxRate` and `TaxIncluded` are calculated according to the specified location. Note that this does not filter results to only services provided at the given location, and for locations where Value-Added Tax (VAT) rules apply, the `TaxRate` is… */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Filters to pricing options with the specified program IDs. */
		programIds?: Array<number>;
		/** When `true`, filters the pricing options to display only those available for online purchase. This parameter is only applicable in Business Mode (when a staff authentication header is included) and ignored in Consumer Mode (when no authentication header is passed). <br />Default: `false` (for… */
		sellOnline?: boolean;
		/** Filters to the pricing options with the specified IDs. In this context, service and pricing option are used interchangeably. These are the `PurchasedItems[].Id` returned from GET Sales. */
		serviceIds?: Array<string>;
		/** Filters to the pricing options with the specified session types IDs. */
		sessionTypeIds?: Array<number>;
		/** Sets `Price` and `OnlinePrice` to the particular pricing of a specific staff member, if allowed by the business. */
		staffId?: number;
	};
	'sales.listTransactions': {
		/** Filters results to the requested client ID. */
		clientId?: number;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Filters the transaction results with the ID number associated with the location of the sale. */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Filters the transaction results with the ID number associated with the sale. */
		saleId?: number;
		/** Filters the transaction results by the estimated transaction status. */
		status?: string;
		/** Filters the transaction results that happpened before this date and time. Default: **today’s date** */
		transactionEndDateTime?: string;
		/** Filters the transaction results with the ID number generated when the sale is processed. */
		transactionId?: number;
		/** Filters the transaction results that happpened after this date and time. Default: **today’s date** */
		transactionStartDateTime?: string;
	};
	'sales.purchaseAccountCredit': {
		/** When `true`, allows you to test the request without affecting the database. When `false`, the request is carried out and the database is affected. */
		Test?: boolean;
		/** The ID of the location where the account credit is being sold. */
		LocationId?: number;
		/** The ID of the location where the account credit is being sold. */
		ClientId: string;
		/** When `true`, indicates that a purchase receipt email should be sent to the purchasing client, if all settings are correctly configured.<br /> When `false`, no email is sent to the purchaser. */
		SendEmailReceipt?: boolean;
		/** The ID of the staff member to be marked as the sales rep for this account credit sale. */
		SalesRepId?: number;
		/** When `true`, indicates that the consumer is present or otherwise able to successfully negotiate an SCA challenge. It is not a good idea to have this always be false as that could very likely lead to a bank declining all transactions for the merchant. Defaults to false. Default: **false** */
		ConsumerPresent?: boolean;
		/** The URL consumer is redirected to if the bank requests SCA. This field is only needed if ConsumerPresent is true. */
		PaymentAuthenticationCallbackUrl?: string;
		PaymentInfo?: MindbodyCheckoutPaymentInfoInput;
	};
	'sales.purchaseContract': {
		/** When `true`, the Public API validates input information, but does not commit it, so no client data is affected.<br /> When `false` or omitted, the transaction is committed, and client data is affected.<br /> Default: **false** */
		Test?: boolean;
		/** The ID of the location where the client is purchasing the contract; used for AutoPays. */
		LocationId?: number;
		/** The ID of the client. Note that this is not the same as the client’s unique ID. */
		ClientId?: string;
		/** The unique ID of the client. Note: you need to provide the 'UniqueClientId' OR the 'ClientId'. If both are provided, the 'UniqueClientId' takes precedence. */
		UniqueClientId?: number;
		/** The ID of the contract being purchased. */
		ContractId: number;
		/** The date that the contract starts.<br /> Default: **today’s date** */
		StartDate?: string;
		/** The date on which the first payment is to occur. Possible values: * Instant * `StartDate` */
		FirstPaymentOccurs?: string;
		/** A representation of the client’s signature. This value can take the form of Base64-encoded byte array. The file type should be PNG. The picture of the client’s signature is uploaded and viewable from the Client Documents page in the Core Business Mode software. The title of the document is:<br… */
		ClientSignature?: string;
		/** A promotion code, if one applies. Promotion codes are applied to items that are both marked as pay now in a contract and are discounted by the promotion code. If a pay now item is an autopay item, its autopay price is the price at the time of checkout, so, if a promotion code was applied, all… */
		PromotionCode?: string;
		/** Promotion codes, if they apply. Promotion codes are applied to items that are both marked as pay now in a contract and are discounted by the promotion code. If a pay now item is an autopay item, its autopay price is the price at the time of checkout, so, if a promotion code was applied, all… */
		PromotionCodes?: Array<string>;
		CreditCardInfo?: MindbodyCreditCardInfoInput;
		StoredCardInfo?: MindbodyStoredCardInfoInput;
		/** When `true`, indicates that email and SMS notifications should be sent to the client after purchase.<br /> Default: **true** */
		SendNotifications?: boolean;
		/** The ID of the staff member to be marked as the sales rep for this contract sale. */
		SalesRepId?: number;
		/** When `true`, indicates that the direct debit information stored on the client's account is to be used to pay for the contract.<br /> This is only required if both `CreditCardInfo` and `StoredCardInfo` are not passed and `UseAccountCredit` is false.<br /> Default: **false** */
		UseDirectDebit?: boolean;
		/** When `true`, indicates that the account credit of the client's account is to be used to pay for the contract.<br /> This is only required if both `CreditCardInfo` and `StoredCardInfo` are not passed and `UseDirectDebit` is false. <br /> Default: **false** */
		UseAccountCredit?: boolean;
		/** When `true`, indicates that the consumer is present or otherwise able to successfully negotiate an SCA challenge. It is not a good idea to have this always be false as that could very likely lead to a bank declining all transactions for the merchant. Defaults to **false**. */
		ConsumerPresent?: boolean;
		/** The URL consumer is redirected to if the bank requests SCA. This field is only needed if ConsumerPresent is true. */
		PaymentAuthenticationCallbackUrl?: string;
		/** Optional, date to prorate contract */
		ProrateDate?: string;
	};
	'sales.purchaseGiftCard': {
		/** When `true`, allows you to test the request without affecting the database.<br /> When `false`, the request is carried out and the database is affected. */
		Test?: boolean;
		/** The ID of the location where the gift card is being sold. */
		LocationId: number;
		/** The ID of the layout used for the gift card’s image. */
		LayoutId?: number;
		/** The RSSID of the client who is purchasing the gift card. */
		PurchaserClientId: string;
		/** The product ID of the gift card being purchased. */
		GiftCardId: number;
		/** When `true`, indicates that a purchase receipt email should be sent to the purchasing client, if all settings are correctly configured.<br /> When `false`, no email is sent to the purchaser. */
		SendEmailReceipt?: boolean;
		/** The email address to send the gift card image to. This parameter is required if the `LayoutId` is not 0.<br /> Maximum length: **100** */
		RecipientEmail?: string;
		/** The name of the person who is to receive the gift card. This parameter is required if the `LayoutId` is not 0.<br /> Maximum length: **50** */
		RecipientName?: string;
		/** The text to use as the title of the gift card, for example: Happy Birthday, Maria! This parameter is required if the `LayoutId` is not 0.<br /> Maximum length: **50** */
		Title?: string;
		/** A personal message to include in the gift card.<br /> Maximum length: **300** */
		GiftMessage?: string;
		/** The date that the gift card’s image is to be delivered to the recipient. This parameter cannot be set to a date in the past. This parameter is required if the `LayoutId` is not 0. Default: **today** Minimum: **today** */
		DeliveryDate?: string;
		PaymentInfo?: MindbodyCheckoutPaymentInfoInput;
		/** The ID of the staff member who is to be marked as the sales rep for this gift card purchase. */
		SalesRepId?: number;
		/** When `true`, indicates that the consumer is available to address any SCA challenge issued by the bank. EU Only.<br /> Default: **false** */
		ConsumerPresent?: boolean;
		/** This is the Url the consumer will be redirected back to after completion of the Banks SCA challenge. */
		PaymentAuthenticationCallbackUrl?: string;
		/** Sets the barcode ID of the giftcard. When not provided, a barcode ID is automatically generated.<br /> If a giftcard with the given barcode ID already exists and the site supports reloadable giftcards, the existing giftcard is reloaded<br /> Maximum length: **100** */
		BarcodeId?: string;
		/** Overrides the name that would otherwise be populated by specifying PurchaserClientId.<br /> Maximum length: **50** */
		SenderName?: string;
	};
	'sales.returnSale': {
		/** The Sale ID of the sale item to be returned. */
		SaleId?: number;
		/** The reason for the return. */
		ReturnReason?: string;
	};
	'sales.updatePricingOption': {
		/** The id of the pricing option (legacy Id in mongo db) */
		ProductId: number;
		/** Pricing option name. */
		Name?: string;
		/** Price of this Pricing option. */
		Price?: number;
		/** Online price of this Pricing option. */
		OnlinePrice?: number;
		/** Number of sessions for this pricing option */
		Count?: number;
		/** Whether this pricing option sell online or not */
		SellOnline?: boolean;
		/** Revenue Category of this pricing option */
		RevenueCategory?: string;
		/** Whether this pricing option active or inactive */
		Discontinued?: boolean;
		/** The ID of the membership required to purchase the pricing option Default is -1 and will not update Membership if it is not passed in body */
		MembershipId?: number;
		/** Is this pricing option sold at discounted rates by third-parties Once set to true it cannot be changed */
		IsThirdPartyDiscountPricing?: boolean;
		/** The priority of the pricing option Priority can be set to Low(-1), Medium (0), High(1) */
		Priority?: string;
		/** The location IDs where this pricing option is sold (default is null and will not update SellAtLocation if it is not passed in body) */
		SellAtLocationIds?: Array<number>;
		/** The location IDs where this pricing option is used (default is null and will not update UseAtLocation if it is not passed in body) */
		UseAtLocationIds?: Array<number>;
		/** The Expiration unit, either Days or Months */
		ExpirationUnit?: string;
		/** The number of days or months that the pricing option is active for. */
		ExpirationLength?: number;
		/** The date the pricing option begins its activation, either the SaleDate or DateOfClientFirstVisit */
		ExpirationType?: string;
		/** This pricing option can be used under these memberships only If null/empty then not restricted to any membership */
		RestrictedMembershipIds?: Array<number>;
	};
	'sales.updateProductPrice': {
		/** The barcode number of the product. This is the `Products[].Id` returned from GET Products. */
		BarcodeId?: string;
		/** The price you sell the product for. */
		Price?: number;
		/** The online price of the product. */
		OnlinePrice?: number;
	};
	'sales.updateProducts': {
		items: Array<MindbodyUpdateProductRequestInput>;
	};
	'sales.updateSaleDate': {
		/** The Sale ID for which saleDate needs to be updated. This is the `Sale[].Id` returned from GET Sales. */
		SaleID?: number;
		/** The sale date which needs to be modified. */
		SaleDate?: string;
	};
	'sales.updateServices': {
		items: Array<MindbodyUpdateServiceRequestInput>;
	};
	'sales.validatePromoCode': {
		/** The promo code. */
		PromotionCode: string;
		/** The products being bought. At least one. */
		Items: Array<MindbodyValidatePromoCodeRequestItemInput>;
		/** The buyer's ID (RSSID). Omit this and UniqueClientId for a walk-in. */
		ClientId?: string;
		/** The buyer's unique ID. Wins over ClientId. */
		UniqueClientId?: number;
		/** Your checkout CartId, so its own hold on a one-time code isn't reported. */
		CartId?: string;
		/** True for an in-store sale; otherwise online, as in CheckoutShoppingCart. */
		InStore?: boolean;
		/** The location of the sale. */
		LocationId?: number;
	};
	'sites.addClientIndex': {
		/** The name of the client index. */
		ClientIndexName: string;
		/** Indicates if Client Index is Active */
		Active?: boolean;
		/** Indicates if Client Index is shown on a new client profile */
		ShowOnNewClient?: boolean;
		/** Indicates if Client Index is shown on Enrollement Roster */
		ShowOnEnrollmentRoster?: boolean;
		/** Indicates if Client Index can be edited on Enrollement Roster */
		EditOnEnrollmentRoster?: boolean;
		/** Indicates sort order */
		SortOrder?: number;
		/** Indicates if Client Index is shown in consumer mode. */
		ShowInConsumerMode?: boolean;
		/** Indicates if the index is required when creating profiles in consumer mode. */
		RequiredConsumerMode?: boolean;
		/** Indicates if the index is required when creating profiles in business mode. */
		RequiredBizMode?: boolean;
	};
	'sites.addPromoCode': {
		/** The code of the promocode. */
		Code: string;
		/** The name of the promocode. */
		Name: string;
		/** Indicates that promocode is active. Default: **true** */
		Active?: boolean;
		Discount?: MindbodyDiscountInput;
		/** The date of the promocode activation. Default: **today’s date** */
		ActivationDate?: string;
		/** The date of the promocode expiration. Default: **a months from today’s date** */
		ExpirationDate?: string;
		/** The maximun number of uses. A use is considered a single sale. */
		MaxUses?: number;
		/** The number of days a client has to use a promocode after they are no longer a prospect. */
		DaysAfterCloseDate?: number;
		/** Indicates if promocode can be redeemed online in consumer mode. Default: **false** */
		AllowOnline?: boolean;
		/** Indicates what days of the week promocode is valid. Defaults to 7 days of the week. Possible values are: * Monday * Tuesday * Wednesday * Thursday * Friday * Saturday * Sunday */
		DaysValid?: Array<string>;
		/** Contains information about a promocode applicable items. See ApplicableItems for a details of the `ApplicableItems` object. */
		ApplicableItems?: Array<MindbodyApplicableItemInput>;
	};
	'sites.deactivatePromoCode': {
		/** The promocodeID */
		PromotionId: number;
	};
	'sites.getActivationCode': Record<string, never>;
	'sites.getLiabilityWaiver': Record<string, never>;
	'sites.list': {
		/** This is an optional parameter to get lead channels for a Site. */
		includeLeadChannels?: boolean;
		/** Include whether or not studios have per staff pricing enabled. */
		includePerStaffPricing?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** List of the requested site IDs. When omitted, returns all sites that the source has access to. */
		siteIds?: Array<number>;
	};
	'sites.listCategories': {
		/** When `true`, the response only contains categories which are activated. When `false`, only deactivated categories are returned. Default: **All Categories** */
		active?: boolean;
		/** When included, the response only contains details about the specified category Ids. */
		categoryIds?: Array<number>;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** When `true`, the response only contains details about Revenue Categories. When `false`, only Product Revenue Categories are returned. Default: **All Categories** */
		service?: boolean;
		/** When included, the response only contains details about the specified subcategory Ids. */
		subCategoryIds?: Array<number>;
	};
	'sites.listGenders': Record<string, never>;
	'sites.listLocations': {
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
	};
	'sites.listMemberships': {
		/** The requested membership IDs.<br /> Default: **all** IDs that the authenticated user’s access level allows. */
		membershipIds?: Array<number>;
	};
	'sites.listMobileProviders': {
		/** When `true`, the response only contains mobile providers which are activated. When `false`, only deactivated mobile providers are returned. Default: **All Mobile Providers** */
		active?: boolean;
	};
	'sites.listPaymentTypes': {
		/** When `true`, the response only contains payment types which are activated. When `false`, only deactivated payment types are returned. Default: **All Payment Types** */
		active?: boolean;
	};
	'sites.listPrograms': {
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** If `true`, filters results to show only those programs that are shown online.<br /> If `false`, all programs are returned.<br /> Default: **false** */
		onlineOnly?: boolean;
		/** Program Ids to filter for */
		programIds?: Array<number>;
		/** A schedule type used to filter the returned results. Possible values are: * All * Class * Enrollment * Appointment * Resource * Media * Arrival */
		scheduleType?:
			| 'All'
			| 'Class'
			| 'Enrollment'
			| 'Appointment'
			| 'Resource'
			| 'Media'
			| 'Arrival';
	};
	'sites.listPromoCodes': {
		/** If true, filters results to show only promocodes that are active. If **false**, all promocodes are returned. Default: **true** */
		activeOnly?: boolean;
		/** Filters results to promocodes that were activated before this date. */
		endDate?: string;
		/** Filters results to promocodes that were modified on or after this date. */
		lastModifiedDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** If `true`, filters results to show only promocodes that can be used for online sale. If `false`, all promocodes are returned. Default: **false** */
		onlineOnly?: boolean;
		/** Filters results to promocodes that were activated after this date. */
		startDate?: string;
	};
	'sites.listProspectStages': {
		/** When `true`, the response only contains prospect stages which are activated. When `false`, only deactivated prospect stages are returned. Default: **All Prospect Stages** */
		active?: boolean;
	};
	'sites.listRelationships': {
		/** When `true`, the response only contains relationships which are activated. When `false`, only deactivated relationships are returned. Default: **All Relationships** */
		active?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
	};
	'sites.listResourceAvailabilities': {
		/** End date. If default, StartDate is used. */
		endDate?: string;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Filter by location ids (optional) */
		locationIds?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Filter by program ids (optional) */
		programIds?: Array<number>;
		/** Filter on resourceIds */
		resourceIds?: Array<number>;
		/** Filter by schedule types (optional) */
		scheduleTypes?: Array<
			| 'All'
			| 'Class'
			| 'Enrollment'
			| 'Appointment'
			| 'Resource'
			| 'Media'
			| 'Arrival'
		>;
		/** Start time */
		startDate?: string;
	};
	'sites.listResources': {
		/** Enable to include inactive */
		includeInactive?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Filter by location ids (optional) */
		locationIds?: Array<number>;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Filter by program ids (optional) */
		programIds?: Array<number>;
		/** Filter on resourceIds */
		resourceIds?: Array<number>;
		/** Filter by schedule types (optional) */
		scheduleTypes?: Array<
			| 'All'
			| 'Class'
			| 'Enrollment'
			| 'Appointment'
			| 'Resource'
			| 'Media'
			| 'Arrival'
		>;
	};
	'sites.listSessionTypes': {
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** When `true`, indicates that only the session types that can be booked online should be returned.<br /> Default: **false** */
		onlineOnly?: boolean;
		/** Filters results to session types that belong to one of the given program IDs. If omitted, all program IDs return. */
		programIDs?: Array<number>;
	};
	'sites.updateClientIndex': {
		/** The ID of the client index. */
		ClientIndexID: number;
		/** The name of the client index. */
		ClientIndexName: string;
		/** Indicates if Client Index is Active */
		Active?: boolean;
		/** Indicates if Client Index is shown on a new client profile */
		ShowOnNewClient?: boolean;
		/** Indicates if Client Index is shown on Enrollement Roster */
		ShowOnEnrollmentRoster?: boolean;
		/** Indicates if Client Index can be edited on Enrollement Roster */
		EditOnEnrollmentRoster?: boolean;
		/** Indicates sort order */
		SortOrder?: number;
		/** Indicates if Client Index is shown in consumer mode. */
		ShowInConsumerMode?: boolean;
		/** Indicates if the index is required when creating profiles in consumer mode. */
		RequiredConsumerMode?: boolean;
		/** Indicates if the index is required when creating profiles in business mode. */
		RequiredBizMode?: boolean;
	};
	'staff.add': {
		/** The staff member first name. You must specify a first name when you add a staff member. */
		FirstName: string;
		/** The staff member last name. You must specify a last name when you add a staff member. */
		LastName: string;
		/** The staff member’s email address. */
		Email?: string;
		/** When `true`, indicates that the staff member is male. When `false`, indicates that the staff member is female. */
		IsMale?: boolean;
		/** The staff member’s home phone number. */
		HomePhone?: string;
		/** The staff member’s work phone number. */
		WorkPhone?: string;
		/** The staff member’s mobile phone number. */
		MobilePhone?: string;
		/** The staff member’s biography. This string contains HTML. */
		Bio?: string;
		/** The first line of the staff member street address. */
		Address?: string;
		/** The second line of the staff member street address, if needed. */
		Address2?: string;
		/** The staff member’s city. */
		City?: string;
		/** The staff member’s state. */
		State?: string;
		/** The staff member’s country. */
		Country?: string;
		/** The staff member’s postal code. */
		PostalCode?: string;
		/** Is the staff an assistant */
		ClassAssistant?: boolean;
		/** Is the staff an assistant2 */
		ClassAssistant2?: boolean;
		/** When `true`, indicates that the staff member is an independent contractor. When `false`, indicates that the staff member is not an independent contractor. */
		IndependentContractor?: boolean;
		/** When `true`, indicates that the staff member offers appointments.<br /> When `false`, indicates that the staff member does not offer appointments. */
		AppointmentInstructor?: boolean;
		/** When `true`, indicates that the staff member can be scheduled for overlapping services.<br /> When `false`, indicates that the staff can only be scheduled for one service at a time in any given time-frame. */
		AlwaysAllowDoubleBooking?: boolean;
		/** When `true`, indicates that the staff member can teach classes. When `false`, indicates that the staff member cannot teach classes. */
		ClassTeacher?: boolean;
		/** The start date of employment */
		EmploymentStart?: string;
		/** The end date of employment */
		EmploymentEnd?: string;
		/** If configured by the business owner, this field determines a staff member’s weight when sorting. Use this field to sort staff members on your interface. */
		SortOrder?: number;
		/** A list of providerIDs for the staff. In the US it is one per staff and is numeric, otherwise it can be a list and is alpha-numeric for more information see <a href=" https://support.mindbodyonline.com/s/article/204075743-Provider-IDs?language=en_US" target="blank">Provider IDs</a> */
		ProviderIDs?: Array<string>;
		/** The staff member private notes. */
		Notes?: string;
		/** The custom staff ID assigned to the staff member. */
		EmpID?: string;
		/** Default class pay rate (payscale) ID between 1 and 21. Omit or leave null to skip. */
		DefaultClassPayRate?: number | null;
	};
	'staff.addAvailability': {
		/** The ID of the staff member that availability or unavailability will be added. */
		StaffId: number;
		/** When `true`, indicates that availability will be added, <br /> When `false`, indicates that unavailability will be added. */
		IsAvailability: boolean;
		/** The description of the unavailability, ex. Lunch, Vacation. Required if IsAvailability passed as `false`. Omit if IsAvailability passed as `true`. */
		Description?: string;
		/** A list of program IDs. Must be a valid active schedulable Program ID. Required if IsAvailability passed as `true`. Omit if IsAvailability passed as `false`. */
		ProgramIds?: Array<number>;
		/** The ID of the location where the availability is added. Required if IsAvailability passed as `true`. Omit if IsAvailability passed as `false`. */
		LocationId?: number;
		/** The days of the week. Must contain at least one of the following Sunday, Monday, Tuesday etc. */
		DaysOfWeek: Array<string>;
		/** The start time of the schedule. Must be in HH:MM:SS format. */
		StartTime: string;
		/** The end time of the schedule. Must be in HH:MM:SS format. */
		EndTime: string;
		/** The start date of the schedule. Must be in YYYY-MM-DD format. */
		StartDate: string;
		/** The end date of the schedule. Must be in YYYY-MM-DD format. */
		EndDate: string;
		/** The status of availability or unavailability. Possible values are: * Masked * Hidden * Public Default: Public */
		Status?: string;
	};
	'staff.assignSessionType': {
		/** The ID of the staff member session type is getting assigned to. The staff member must be assignable to appointments or already be assigned to the session type in the request. */
		StaffId: number;
		/** The ID of the session type that is getting assigned to the staff member. The session type must be an appointment. */
		SessionTypeId: number;
		/** Indicates if assignment is active. Passing `false` is equivalent to deleting the assignment. */
		Active: boolean;
		/** The staff specific amount of time that a session of this type typically lasts. */
		TimeLength?: number;
		/** Prep time in minutes */
		PrepTime?: number;
		/** Finish time in minutes */
		FinishTime?: number;
		/** The pay rate type. Can be one of the following (case insensitive): Percent Flat No Pay If PayRateType is not provided in the request and the request is creating a completely new assignment (not editing an existing active or inactive assignment), then the staff member default pay rate and pay… */
		PayRateType?: string;
		/** The pay rate amount for the specific staff member. It is parsed according to the PayRateType. */
		PayRateAmount?: number;
	};
	'staff.getImageUrl': {
		/** The ID of the staff member whose image URL details you want to retrieve. */
		staffId: number;
	};
	'staff.getPermissions': {
		/** The ID of the staff member whose permissions you want to return. */
		staffId: number;
	};
	'staff.list': {
		/** Filters to apply to the search. Possible values are: * StaffViewable * AppointmentInstructor * ClassInstructor * Male * Female */
		filters?: Array<string>;
		/** When `true`, indicates that results include active and inactive staff members.<br /> When `false`, indicates that only active staff members should be returned. Default: **false** */
		includeInactive?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Return only staff members that are available at the specified location. You must supply a valid `SessionTypeID` and `StartDateTime` to use this parameter. */
		locationId?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** Return only staff members that are available for the specified session type. You must supply a valid `StartDateTime` and `LocationID` to use this parameter. */
		sessionTypeId?: number;
		/** A list of the requested staff IDs. */
		staffIds?: Array<number>;
		/** Return only staff members that are available at the specified date and time. You must supply a valid `SessionTypeID` and `LocationID` to use this parameter. */
		startDateTime?: string;
	};
	'staff.listSalesReps': {
		/** When `true`, will return only active reps data. Default : **false** */
		activeOnly?: boolean;
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** This is the list of the sales rep numbers for which the salesrep data will be fetched. */
		salesRepNumbers?: Array<number>;
	};
	'staff.listSessionTypes': {
		/** Number of results to include, defaults to 100 */
		limit?: number;
		/** Page offset, defaults to 0. */
		offset?: number;
		/** When `true`, indicates that only the session types that can be booked online should be returned. Default: **false** */
		onlineOnly?: boolean;
		/** Filters results to session types that belong to one of the given program IDs. If omitted, all program IDs return. */
		programIds?: Array<number>;
		/** The ID of the staff member whose session types you want to return. */
		staffId: number;
	};
	'staff.update': {
		/** The unique ID of the staff member. */
		ID: number;
		/** The staff member first name. You must specify a first name when you add a staff member. */
		FirstName?: string;
		/** The staff member last name. You must specify a last name when you add a staff member. */
		LastName?: string;
		/** The staff member’s email address. */
		Email?: string;
		/** When `true`, indicates that the staff member is male. When `false`, indicates that the staff member is female. */
		IsMale?: boolean;
		/** The staff member’s home phone number. */
		HomePhone?: string;
		/** The staff member’s work phone number. */
		WorkPhone?: string;
		/** The staff member’s mobile phone number. */
		MobilePhone?: string;
		/** The staff member’s biography. This string contains HTML. */
		Bio?: string;
		/** The first line of the staff member street address */
		Address?: string;
		/** The second line of the staff member street address, if needed. */
		Address2?: string;
		/** The staff member’s city. */
		City?: string;
		/** The staff member’s state. */
		State?: string;
		/** The staff member’s country. */
		Country?: string;
		/** The staff member’s postal code. */
		PostalCode?: string;
		/** When `true`, indicates that the staff member can be a class assistant. */
		ClassAssistant?: boolean;
		/** When `true`, indicates that the staff member can be a class assistant. */
		ClassAssistant2?: boolean;
		/** When `true`, indicates that the staff member is an independent contractor. When `false`, indicates that the staff member is not an independent contractor. */
		IndependentContractor?: boolean;
		/** When `true`, indicates that the staff member offers appointments.<br /> When `false`, indicates that the staff member does not offer appointments. */
		AppointmentInstructor?: boolean;
		/** When `true`, indicates that the staff member can be scheduled for overlapping services.<br /> When `false`, indicates that the staff member does not offer appointments. */
		AlwaysAllowDoubleBooking?: boolean;
		/** When `true`, indicates that the staff member can teach classes. When `false`, indicates that the staff member cannot teach classes. */
		ClassTeacher?: boolean;
		/** The start date of employment */
		EmploymentStart?: string;
		/** The end date of employment */
		EmploymentEnd?: string;
		/** If configured by the business owner, this field determines a staff member’s weight when sorting. Use this field to sort staff members on your interface. */
		SortOrder?: number;
		/** A list of providerIDs for the staff. In the US it is one per staff and is numeric, otherwise it can be a list and is alpha-numeric for more information see <a href=" https://support.mindbodyonline.com/s/article/204075743-Provider-IDs?language=en_US" target="blank">Provider IDs</a> */
		ProviderIDs?: Array<string>;
		/** Indicates if the staff member is active. Staff member cannot be deactivated if they have future classes or appointments. */
		Active?: boolean;
		/** Staff Member Private Notes */
		Notes?: string;
		/** The custom staff ID assigned to the staff member. */
		EmpID?: string;
		/** Default class pay rate (payscale) ID between 1 and 21. Omit or leave null to leave unchanged. */
		DefaultClassPayRate?: number | null;
	};
	'staff.updatePermissions': {
		/** The ID of the staff member whose permission you want to change. Staff member must have a login. */
		StaffId: number;
		/** The name of the permission group. */
		PermissionGroupName: string;
	};
	'webhookSubscriptions.create': {
		/** The events you want to be sent to the specified `webhookUrl`. */
		eventIds?: Array<string>;
		/** The event schema version for this subscription. `1` is currently the only accepted value. */
		eventSchemaVersion?: number;
		/** An arbitrary field that you can set to a value of your choice. Mindbody stores and returns this value for the subscription you are creating. Most commonly, this field stores a GUID that you can use in your application. */
		referenceId?: string;
		/** The URL that Mindbody posts the event notifications to. Webhook URL Requirements lists considerations and requirements for this URL. */
		webhookUrl?: string;
	};
	'webhookSubscriptions.deactivate': {
		/** The subscription ID (a GUID) that you are deactivating. */
		subscriptionId: string;
	};
	'webhookSubscriptions.get': {
		/** Returns the single location identified by this ID (a GUID). */
		subscriptionId: string;
	};
	'webhookSubscriptions.getMetrics': Record<string, never>;
	'webhookSubscriptions.list': Record<string, never>;
	'webhookSubscriptions.update': {
		/** The subscription’s ID (a GUID). */
		subscriptionId: string;
		/** A list of event IDs that you want to update or subscribe to. */
		eventIds?: Array<string>;
		/** The event schema version associated with the subscription. Currently, this is always `1`. */
		eventSchemaVersion?: number;
		/** An arbitrary field that you can set to a value of your choice. Mindbody stores and returns this value for the subscription you are activating. Most commonly, this field stores a GUID that you can use in your application. */
		referenceId?: string;
		/** The subscription’s current status, as of the last update. */
		status?: string;
		/** The URL registered as the target of the webhook deliveries. Mindbody posts the event notifications to this URL. Webhook URL Requirements lists considerations and requirements for this URL. */
		webhookUrl?: string;
	};
};

export type MindbodyOperationOutputs = {
	'appointments.add': MindbodyAddAppointmentResponse;
	'appointments.addAddOn': MindbodyAddAppointmentAddOnResponse;
	'appointments.addAvailabilities': MindbodyAddAvailabilitiesResponse;
	'appointments.deleteAddOn': {
		/** Mindbody accepted the call; it answered with no body. */
		success: true;
	};
	'appointments.deleteAvailability': {
		/** Mindbody accepted the call; it answered with no body. */
		success: true;
	};
	'appointments.getOptions': MindbodyGetAppointmentOptionsResponse;
	'appointments.list': MindbodyGetStaffAppointmentsResponse;
	'appointments.listActiveSessionTimes': MindbodyGetActiveSessionTimesResponse;
	'appointments.listAddOns': MindbodyGetAddOnsResponse;
	'appointments.listAvailableDates': MindbodyGetAvailableDatesResponse;
	'appointments.listBookableItems': MindbodyGetBookableItemsResponse;
	'appointments.listScheduleItems': MindbodyGetScheduleItemsResponse;
	'appointments.listUnavailabilities': MindbodyGetUnavailabilitiesResponse;
	'appointments.removeFromWaitlist': {
		/** Mindbody accepted the call; it answered with no body. */
		success: true;
	};
	'appointments.update': MindbodyUpdateAppointmentResponse;
	'appointments.updateAvailability': MindbodyUpdateAvailabilityResponse;
	'classes.addClient': MindbodyAddClientToClassResponse;
	'classes.addSchedule': MindbodyWrittenClassSchedulesInfo;
	'classes.cancel': MindbodyCancelSingleClassResponse;
	'classes.list': MindbodyGetClassesResponse;
	'classes.listCourses': MindbodyGetCoursesReponse;
	'classes.listDescriptions': MindbodyGetClassDescriptionsResponse;
	'classes.listSchedules': MindbodyGetClassSchedulesResponse;
	'classes.listSemesters': MindbodyGetSemestersResponse;
	'classes.listVisits': MindbodyGetClassVisitsResponse;
	'classes.listWaitlistEntries': MindbodyGetWaitlistEntriesResponse;
	'classes.removeClient': MindbodyRemoveClientFromClassResponse;
	'classes.removeClients': MindbodyRemoveClientsFromClassesResponse;
	'classes.removeFromWaitlist': MindbodyRemoveFromWaitlistResponse;
	'classes.substituteTeacher': MindbodySubstituteClassTeacherResponse;
	'classes.update': {
		/** Mindbody accepted the call; it answered with no body. */
		success: true;
	};
	'classes.updateSchedule': MindbodyWrittenClassSchedulesInfo;
	'classes.updateScheduleNotes': {
		/** Mindbody accepted the call; it answered with no body. */
		success: true;
	};
	'clients.acceptLiabilityWaiver': MindbodyAcceptLiabilityWaiverResponse;
	'clients.add': MindbodyAddClientResponse;
	'clients.addArrival': MindbodyAddArrivalResponse;
	'clients.addContactLog': MindbodyContactLog;
	'clients.addDirectDebitInfo': MindbodyAddClientDirectDebitInfoResponse;
	'clients.addFormulaNote': MindbodyFormulaNoteResponse;
	'clients.copyCreditCard': MindbodyCopyCreditCardResponse;
	'clients.deleteContactLog': {
		/** Mindbody accepted the call; it answered with no body. */
		success: true;
	};
	'clients.deleteDirectDebitInfo':
		| Record<string, MindbodyJsonValue>
		| {
				/** Mindbody accepted the call; it answered with no body. */ success: true;
		  };
	'clients.deleteFormulaNote': {
		/** Mindbody accepted the call; it answered with no body. */
		success: true;
	};
	'clients.getCompleteInfo': MindbodyGetClientCompleteInfoResponse;
	'clients.getDirectDebitInfo': MindbodyDirectDebitInfo | null;
	'clients.list': MindbodyGetClientsResponse;
	'clients.listAccountBalances': MindbodyGetClientAccountBalancesResponse;
	'clients.listActiveMemberships': MindbodyGetActiveClientMembershipsResponse;
	'clients.listActiveMembershipsForClients': MindbodyGetActiveClientsMembershipsResponse;
	'clients.listContactLogTypes': MindbodyGetContactLogTypesResponse;
	'clients.listContactLogs': MindbodyGetContactLogsResponse;
	'clients.listContracts': MindbodyGetClientContractsResponse;
	'clients.listCrossRegionalAssociations': MindbodyGetCrossRegionalClientAssociationsResponse;
	'clients.listCustomFields': MindbodyGetCustomClientFieldsResponse;
	'clients.listDuplicates': MindbodyGetClientDuplicatesResponse;
	'clients.listFormulaNotes': MindbodyGetClientFormulaNotesResponse;
	'clients.listIndexes': MindbodyGetClientIndexesResponse;
	'clients.listPurchases': MindbodyGetClientPurchasesResponse;
	'clients.listReferralTypes': MindbodyGetClientReferralTypesResponse;
	'clients.listRequiredFields': MindbodyGetRequiredClientFieldsResponse;
	'clients.listRewards': MindbodyGetClientRewardsResponse;
	'clients.listSchedule': MindbodyGetClientScheduleResponse;
	'clients.listServices': MindbodyGetClientServicesResponse;
	'clients.listVisits': MindbodyGetClientVisitsResponse;
	'clients.merge': Record<string, MindbodyJsonValue>;
	'clients.sendAutoEmail': Record<string, MindbodyJsonValue>;
	'clients.sendPasswordResetEmail': Record<string, MindbodyJsonValue>;
	'clients.suspendContract': MindbodySuspendContractResponse;
	'clients.terminateContract': MindbodyTerminateContractResponse;
	'clients.update': MindbodyUpdateClientResponse;
	'clients.updateContactLog': MindbodyContactLog;
	'clients.updateContractAutopays': MindbodyContract;
	'clients.updateRewards': MindbodyGetClientRewardsResponse;
	'clients.updateService': MindbodyUpdateClientServiceResponse;
	'clients.updateVisit': MindbodyUpdateClientVisitResponse;
	'clients.uploadDocument': MindbodyUploadClientDocumentResponse;
	'clients.uploadPhoto': MindbodyUploadClientPhotoResponse;
	'enrollments.addClient': MindbodyClassSchedule;
	'enrollments.addSchedule': MindbodyWrittenClassSchedulesInfo;
	'enrollments.list': MindbodyGetEnrollmentsResponse;
	'enrollments.updateSchedule': MindbodyWrittenClassSchedulesInfo;
	'payroll.listCommissions': MindbodyGetCommissionsResponse;
	'payroll.listScheduledServiceEarnings': MindbodyGetScheduledServiceEarningsResponse;
	'payroll.listTimeCards': MindbodyGetTimeCardsResponse;
	'payroll.listTips': MindbodyGetTipsResponse;
	'pickASpot.createReservation': MindbodyCreateReservationResponse;
	'pickASpot.deleteReservation': {
		/** Mindbody accepted the call; it answered with no body. */
		success: true;
	};
	'pickASpot.getClass': MindbodyGetPickASpotClassResponse;
	'pickASpot.getReservation': MindbodyGetReservationResponse;
	'pickASpot.listClasses': MindbodyGetPickASpotClassResponse;
	'sales.checkoutShoppingCart': MindbodyCheckoutShoppingCartResponse;
	'sales.completeCheckoutShoppingCart': MindbodyCheckoutShoppingCartResponse;
	'sales.getGiftCardBalance': MindbodyGetGiftCardBalanceResponse;
	'sales.getPurchaseContractStatus': MindbodyPurchaseContractResponse;
	'sales.initiateCheckoutShoppingCart': Record<string, MindbodyJsonValue>;
	'sales.initiatePurchaseContract': Record<string, MindbodyJsonValue>;
	'sales.list': MindbodyGetSalesResponse;
	'sales.listAcceptedCardTypes': Array<string>;
	'sales.listAlternativePaymentMethods': MindbodyGetAlternativePaymentMethodsResponse;
	'sales.listContracts': MindbodyGetContractsResponse;
	'sales.listCustomPaymentMethods': MindbodyGetCustomPaymentMethodsResponse;
	'sales.listGiftCards': MindbodyGetGiftCardResponse;
	'sales.listPackages': MindbodyGetPackagesResponse;
	'sales.listProducts': MindbodyGetProductsResponse;
	'sales.listProductsInventory': MindbodyGetProductsInventoryResponse;
	'sales.listServices': MindbodyGetServicesResponse;
	'sales.listTransactions': MindbodyGetTransactionsResponse;
	'sales.purchaseAccountCredit': MindbodyPurchaseAccountCreditResponse;
	'sales.purchaseContract': MindbodyPurchaseContractResponse;
	'sales.purchaseGiftCard': MindbodyPurchaseGiftCardResponse;
	'sales.returnSale': MindbodyReturnSaleResponse;
	'sales.updatePricingOption': Record<string, MindbodyJsonValue>;
	'sales.updateProductPrice': MindbodyUpdateProductPriceResponse;
	'sales.updateProducts': MindbodyGetProductsResponse;
	'sales.updateSaleDate': MindbodyUpdateSaleDateResponse;
	'sales.updateServices': MindbodyUpdateServiceResponse;
	'sales.validatePromoCode': MindbodyValidatePromoCodeResponse;
	'sites.addClientIndex': MindbodyAddSiteClientIndexResponse;
	'sites.addPromoCode': MindbodyAddPromoCodeResponse;
	'sites.deactivatePromoCode': Record<string, MindbodyJsonValue>;
	'sites.getActivationCode': MindbodyGetActivationCodeResponse;
	'sites.getLiabilityWaiver': MindbodyGetLiabilityWaiverResponse;
	'sites.list': MindbodyGetSitesResponse;
	'sites.listCategories': MindbodyGetCategoriesResponse;
	'sites.listGenders': MindbodyGetGendersResponse;
	'sites.listLocations': MindbodyGetLocationsResponse;
	'sites.listMemberships': MindbodyGetMembershipsResponse;
	'sites.listMobileProviders': MindbodyGetMobileProvidersResponse;
	'sites.listPaymentTypes': MindbodyGetPaymentTypesResponse;
	'sites.listPrograms': MindbodyGetProgramsResponse;
	'sites.listPromoCodes': MindbodyGetPromoCodesResponse;
	'sites.listProspectStages': MindbodyGetProspectStagesResponse;
	'sites.listRelationships': MindbodyGetRelationshipsResponse;
	'sites.listResourceAvailabilities': MindbodyGetResourceAvailabilitiesResponse;
	'sites.listResources': Record<string, MindbodyJsonValue>;
	'sites.listSessionTypes': MindbodyGetSessionTypesResponse;
	'sites.updateClientIndex': MindbodyUpdateSiteClientIndexResponse;
	'staff.add': MindbodyAddStaffResponse;
	'staff.addAvailability': {
		/** Mindbody accepted the call; it answered with no body. */
		success: true;
	};
	'staff.assignSessionType': MindbodyAssignStaffSessionTypeResponse;
	'staff.getImageUrl': MindbodyGetStaffImageURLResponse;
	'staff.getPermissions': MindbodyGetStaffPermissionsResponse;
	'staff.list': MindbodyGetStaffResponse;
	'staff.listSalesReps': MindbodyGetSalesRepsResponse;
	'staff.listSessionTypes': MindbodyGetStaffSessionTypesResponse;
	'staff.update': MindbodyUpdateStaffResponse;
	'staff.updatePermissions': MindbodyUpdateStaffPermissionsResponse;
	'webhookSubscriptions.create': MindbodyPushCreateSubscriptionResponse;
	'webhookSubscriptions.deactivate': MindbodyPushDeactivateSubscriptionResponse;
	'webhookSubscriptions.get': MindbodyPushSubscription;
	'webhookSubscriptions.getMetrics': MindbodyPushGetMetricsResponse;
	'webhookSubscriptions.list': MindbodyPushGetSubscriptionsResponse;
	'webhookSubscriptions.update': MindbodyPushSubscription;
};
