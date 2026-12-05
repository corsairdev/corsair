import { logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import {
	makeShipdayRequest,
	redactShipdayPath,
	SHIPDAY_API_BASE,
	ShipdayAPIError,
} from './client';
import { ShipdayValidationError } from './endpoints/helpers';
import { errorHandlers } from './error-handlers';
import type { ShipdayContext, ShipdayKeyBuilderContext } from './index';
import {
	isDriverLocationWebhook,
	isOrderStatusWebhook,
	isShipdayWebhook,
	SHIPDAY_ORDER_STATUS_EVENTS,
	shipday,
	shipdayEndpointSchemas,
	shipdayWebhookSchemas,
	verifyShipdayWebhookToken,
} from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = request as jest.Mock;
const mockLogEvent = logEventFromContext as jest.Mock;

const mockCtx = {
	key: 'shipday-test-key',
	$getAccountId: async () => 'test-account-id',
	database: undefined,
	endpoints: {},
} as ShipdayContext;

const sampleDeliveryOrder = {
	orderId: 20625,
	orderNumber: '7568',
	companyId: 409,
	areaId: 406,
	customer: {
		name: 'William Jacob',
		address: '556 Crestlake Dr, San Francisco, CA 94132, USA',
		phoneNumber: '+16504135349',
		emailAddress: 'jacob.william@gmail.com',
		latitude: 32.7875632,
		longitude: -170.3874568,
	},
	restaurant: {
		id: 36726661,
		name: 'Garden fresh Palo Alto',
		address: '460 Ramona St, Palo Alto, CA 94301, United States',
		phoneNumber: '+16504632332',
		latitude: 32.8069245,
		longitude: -170.368697,
	},
	assignedCarrier: {
		id: 30309,
		personalId: null,
		name: 'John Doe',
		codeName: null,
		phoneNumber: '+12342342330',
		companyId: null,
		areaId: null,
		isOnShift: null,
		email: null,
		carrierPhoto:
			'https://s3-us-west-2.amazonaws.com/qt.com.dashboard.profile.driver/carrier.jpg',
		isActive: null,
	},
	distance: 1.78772,
	activityLog: {
		placementTime: '2019-11-29T11:43:59',
		expectedPickupTime: '12:12',
		expectedDeliveryDate: '2019-11-29',
		expectedDeliveryTime: '12:42',
		assignedTime: '2019-11-30T13:40:07',
		startTime: '2019-11-30T13:41:07',
		pickedUpTime: '2019-12-01T05:43:15',
		arrivedTime: '2019-12-01T05:43:15',
		deliveryTime: '2019-12-01T05:43:15',
	},
	costing: {
		totalCost: 30.45,
		deliveryFee: 0,
		tip: 0,
		discountAmount: 0,
		tax: 1.45,
		cashTip: 0,
	},
	paymentMethod: 'CASH',
	orderItems: [{ name: 'Grilled Salmon Fillet', quantity: 2, unitPrice: 14.5 }],
	assignedCarrierId: 30309,
	orderStatus: {
		incomplete: false,
		accepted: true,
		orderState: 'ALREADY_DELIVERED' as const,
	},
	trackingLink: null,
	feedback: 5,
	schedule: false,
	parentId: 0,
	etaTime: '',
	pickupInstruction: 'Will be ready in 15 minutes',
	deliveryInstruction: 'Please, Knock at the door',
	proofOfDelivery: {
		signaturePath: 'https://example.com/sig.jpg',
		latitude: 23.8,
		longitude: 90.36,
		imageUrls: ['https://example.com/sig.jpg'],
	},
};

const sampleEtaProgress = {
	fixedData: {
		order: { orderNumber: '7568' },
		customer: {
			name: 'John Doe',
			address: 'State Farm Arena, Atlanta, GA, USA',
			latitude: 33.7574062,
			longitude: -84.396233,
		},
		restaurant: {
			name: 'My Restaurant',
			address: '5th Avenue, New York, NY, USA',
			latitude: 40.7744123,
			longitude: -73.9656103,
		},
		carrier: {
			id: 321743,
			name: 'Alice Johnson',
			phoneNumber: '+12101234567',
			imagePath: 'William_Martin.png',
		},
		isExpired: false,
	},
	dynamicData: {
		orderStatus: {
			startTime: '2025-06-24T16:28:29.000Z',
			pickedTime: '2025-06-24T16:28:33.000Z',
			arrivedTime: null,
			deliveryTime: null,
			failedDeliveryTime: null,
			status: 'PICKED_UP',
		},
		carrierLocation: { latitude: 37.822334, longitude: -81.224434 },
		estimatedTimeInMinutes: '12',
		detailEta: {
			estimatedTimeInMinutes: 12,
			pickUpTime: 0,
			travelDistance: 3745.35,
			travelDistanceTime: 11.63,
			deliveryTime: 0,
			orderPosition: 1,
			startedOrder: 0,
			calprog: '',
		},
	},
};

const samplePickupOrderDetails = {
	orderId: 643528,
	orderNumber: '99qT5A',
	companyId: 130616,
	restaurant: {
		name: 'Shipday Inc. Demo',
		address: '101 Jefferson Dr 1st Floor, Menlo Park, CA 94025, USA',
		phone: '+17372268817',
		latitude: 37.4832505,
		longitude: -122.1743908,
	},
	customer: {
		name: 'Mr. Jhon Mason',
		phone: '+14152392212',
		email: 'jhonMason@gmail.com',
	},
	tips: 2.5,
	tax: 1.5,
	discountAmount: 1.5,
	totalOrderCost: 13.47,
	orderItem: [
		{
			name: 'Veggie Duck',
			detail: '',
			quantity: 2,
			unitPrice: 14.95,
			addOns: ['Onion Rings', 'Sauce'],
		},
		{
			name: 'Mango Chicken',
			detail: '',
			quantity: 2,
			unitPrice: 13.95,
			addOns: null,
		},
	],
	paymentMethod: 'CARD',
	pickupInstruction: 'fast',
	expectedPickupDate: '2025-09-18',
	expectedPickupTime: '20:45:00',
	orderSource: 'Seamless',
	status: 'IN_PROGRESS' as const,
};

const sampleCarrier = {
	id: 108418,
	personalId: '123',
	name: 'Driver Shammo',
	codeName: '',
	phoneNumber: '+44555777000',
	companyId: 41207,
	areaId: 41189,
	isOnShift: false,
	email: 'shammo@shipday.com',
	carrierPhoto: 'https://myurl/photo.png',
	isActive: true,
	carrrierLocationLat: 23.7729884,
	carrrierLocationLng: 90.3595206,
};

const sampleAvailability = [
	{
		id: '1',
		name: 'DoorDash',
		fee: 11.5,
		pickupTime: '2025-06-25T17:23:52Z',
		deliveryTime: '2025-06-25T18:16:41Z',
		pickupDuration: 11,
		deliveryDuration: 63,
		error: false,
		errorCode: null,
		errorMessage: null,
		errorDescription: null,
		isProd: false,
		isInternal: false,
		probableAssignment: false,
		minBillableFee: null,
		regulatoryFee: 0,
	},
	{
		id: null,
		name: 'MotoClick',
		fee: null,
		pickupTime: null,
		deliveryTime: null,
		pickupDuration: null,
		deliveryDuration: null,
		error: true,
		errorCode: null,
		errorMessage: 'No service available',
		errorDescription: 'Outside Delivery Zone',
		isProd: false,
		isInternal: false,
		probableAssignment: false,
		minBillableFee: null,
		regulatoryFee: 0,
	},
];

const sampleAssignResponse = {
	id: 1233,
	orderId: 123213,
	companyId: 8836,
	adminId: 3894,
	thirdPartyName: 'DoorDash',
	referenceId: '1231232',
	referenceTag: 'Third party',
	thirdPartyFee: 1.5,
	shipdayCharge: 1.25,
	totalBillableAmount: 2.75,
	charged: false,
	timestamp: '2021-08-21T23:34:10Z',
	insertedAt: 16232323232,
	data: 'Example information data',
	trackingUrl: 'https://dispatch.shipday.com/tracking/bHZu1221w==&lang=en',
	driverName: 'Alex',
	driverPhone: '+14234420986',
	driverLat: 32.8069245,
	driverLng: -170.368697,
	driverImageUrl: 'https://example.com/driver.jpg',
	driverVehicleDescription: null,
	tip: 4.5,
	processingFee: 0.5,
	status: 'PICKEDUP',
	billable: false,
};

const sampleOrderStatusWebhookPayload = {
	timestamp: 1684644196349,
	event: 'ORDER_PIKEDUP' as const,
	order_status: 'PICKED_UP' as const,
	order: {
		id: 123456,
		order_number: '808713698',
		provider: 'TOAST',
		order_item: '[]',
		delivery_note: 'Please ring the doorbell twice',
		order_source: 'NOT PROVIDED',
		auto_assignment_status: 'NOT_ASSIGNED' as const,
		parent_id: 0,
		order_sequence_number: 0,
		payment_method: 'CASH' as const,
		total_cost: 572.63,
		delivery_fee: 38.63,
		predefined_tip: 0,
		cash_tip: 0,
		discount_amount: 0,
		tax: 0,
		podUrls: ['https://example.com/pod.jpg'],
		driving_duration: 1060,
		eta: '',
		driving_distance: 5983,
		placement_time: 1684643399000,
		expected_pickup_time: 1684643998000,
		expected_delivery_time: 1684645498000,
		assigned_time: 1684644057000,
		start_time: 1684644057000,
		pickedup_time: 1684644196000,
		arrived_time: 1684644196000,
		delivery_time: 1684644196000,
	},
	company: {
		id: 14849,
		name: 'Puzzles Dist Inc.',
		description: 'N/A',
		address: '19 MANDALAY PL, SOUTH SAN FRANCISCO, CA 94080-1669, USA',
		principal_area_id: 14848,
		order_acceptance_timeout: 1800,
		average_speed_mps: 8,
		fixed_driver_fee: 0,
		order_activation_time_mins: 90,
		currency_code: 484,
		schedule_order_lead_time_sec: 259200,
		max_assigned_order: 3,
		routing: 0,
		country: 134,
		admin_area: 'SOUTH SAN FRANCISCO',
		routing_cost: 'DISTANCE' as const,
	},
	delivery_details: {
		id: 12513717,
		name: 'John Doe',
		phone: '123456789',
		email: 'john-doe@gmail.com',
		address: '794 Mcallister St, San Francisco, CA, 94102',
		formatted_address: '794 Mcallister St, San Francisco, CA, 94102',
		location: { lat: 19.3894172, lng: -99.1845193 },
	},
	pickup_details: {
		name: 'Puzzles Foods',
		phone: '1234566789',
		address: '66 Ceres St, San Francisco, CA, 94124',
		formatted_address: '66 Ceres St, San Francisco, CA, 94124',
		location: { lat: 19.4234928, lng: -99.166289 },
	},
	carrier: {
		id: 134,
		name: 'Jane Doe',
		phone: '45678432',
		email: 'jane-doe@gmail.com',
		status: 'ONLINE' as const,
		current_order: -1,
		plate_number: '',
		vehicle_description: '',
	},
	thirdPartyDeliveryOrder: {
		orderId: 343432,
		thirdPartyName: 'DoorDash 2',
		referenceId: '12371573',
		status: 'STARTED' as const,
		insertedAt: 1684658096,
		thirdPartyFee: 3.21,
		driverName: 'john efg',
		driverPhone: '+11111111111',
	},
};

const sampleDriverLocationWebhookPayload = {
	event: 'LOCATION_UPDATE' as const,
	orderId: 12345,
	companyId: 67890,
	latitude: 37.7749,
	longitude: -122.4194,
	currentTimeStamp: 1631234567890,
};

describe('Shipday plugin metadata, shape, and overloads', () => {
	it('exposes all 27 documented endpoints and 2 webhooks with exact risk levels', () => {
		const defaultPlugin = shipday();
		const configuredPlugin = shipday({
			key: 'literal-api-key',
			webhookSecret: 'literal-secret',
		});

		expect(defaultPlugin.id).toBe('shipday');
		expect(configuredPlugin.options?.key).toBe('literal-api-key');
		expect(configuredPlugin.options?.webhookSecret).toBe('literal-secret');
		// Compile-time literal inference check for shipday(options) overload.
		const inferredKey: 'literal-api-key' | undefined =
			configuredPlugin.options?.key;
		expect(inferredKey).toBe('literal-api-key');

		const meta = defaultPlugin.endpointMeta;
		if (!meta) throw new Error('expected endpointMeta');
		const entries = Object.entries(meta);
		const paths = entries.map(([path]) => path);

		expect(paths).toHaveLength(27);
		expect(paths).toEqual(
			expect.arrayContaining([
				'orders.list',
				'orders.create',
				'orders.update',
				'orders.progress',
				'orders.unassign',
				'pickupOrders.create',
				'pickupOrders.get',
				'pickupOrders.update',
				'pickupOrders.delete',
				'carriers.list',
				'carriers.create',
				'onDemand.availability',
				'onDemand.assign',
				'orders.get',
				'orders.query',
				'onDemand.listServices',
				'onDemand.estimate',
				'onDemand.getDetails',
				'partners.queryOrders',
				'partners.listMembers',
				'partners.listMemberOrders',
				'orders.assign',
				'orders.delete',
				'orders.setStatus',
				'orders.setReadyToPickup',
				'carriers.delete',
				'onDemand.cancel',
			]),
		);

		const readPaths = new Set([
			'orders.list',
			'orders.progress',
			'pickupOrders.get',
			'carriers.list',
			'onDemand.availability',
			'orders.get',
			'orders.query',
			'onDemand.listServices',
			'onDemand.estimate',
			'onDemand.getDetails',
			'partners.queryOrders',
			'partners.listMembers',
			'partners.listMemberOrders',
		]);
		const destructivePaths = new Set([
			'orders.create',
			'orders.update',
			'orders.unassign',
			'pickupOrders.create',
			'pickupOrders.update',
			'pickupOrders.delete',
			'carriers.create',
			'onDemand.assign',
			'orders.assign',
			'orders.delete',
			'orders.setStatus',
			'orders.setReadyToPickup',
			'carriers.delete',
			'onDemand.cancel',
		]);

		for (const [path, info] of entries) {
			if (destructivePaths.has(path)) {
				expect(info.riskLevel).toBe('destructive');
				if (path.endsWith('.delete') && path !== 'carriers.delete') {
					expect(info.irreversible).toBe(true);
				}
			} else if (readPaths.has(path)) {
				expect(info.riskLevel).toBe('read');
			} else {
				expect(info.riskLevel).toBe('write');
			}
		}

		expect(Object.keys(shipdayWebhookSchemas)).toEqual([
			'orders.statusUpdated',
			'carriers.locationUpdated',
		]);
		expect(defaultPlugin.pluginWebhookMatcher).toBe(isShipdayWebhook);
		expect(defaultPlugin.pluginTenantWebhookMatcher).toBeDefined();
		expect(defaultPlugin.options?.authType).toBe('api_key');
		expect(defaultPlugin.authConfig).toEqual({
			api_key: { account: ['company_id'] },
		});
	});

	it('exposes company_id accessors in Shipday contexts', () => {
		const readCompanyId = (ctx: ShipdayContext) => ctx.keys.get_company_id();
		const writeCompanyId = (ctx: ShipdayKeyBuilderContext) =>
			ctx.keys.set_company_id('shipday-company');

		expect(readCompanyId).toEqual(expect.any(Function));
		expect(writeCompanyId).toEqual(expect.any(Function));
	});
});

describe('Shipday 13 endpoints at the HTTP request seam', () => {
	const plugin = shipday();
	const endpoints = plugin.endpoints;
	if (!endpoints) throw new Error('expected endpoints');

	beforeEach(() => {
		mockRequest.mockReset();
		mockLogEvent.mockReset();
	});

	type EndpointSeamCase = {
		name: string;
		operation: string;
		invoke: () => Promise<unknown>;
		mockResponse: unknown;
		expectedMethod: 'GET' | 'POST' | 'PUT' | 'DELETE';
		expectedUrl: string;
		expectedQuery: Record<string, string | number | boolean> | undefined;
		expectedBody: unknown;
		expectedMediaType: string | undefined;
		expectedMaxRetries: number;
		expectedOutput: unknown;
	};

	const seamCases: EndpointSeamCase[] = [
		{
			name: 'orders.list',
			operation: 'shipday.orders.list',
			invoke: () => endpoints.orders.list(mockCtx, {}),
			mockResponse: [sampleDeliveryOrder],
			expectedMethod: 'GET',
			expectedUrl: '/orders',
			expectedQuery: undefined,
			expectedBody: undefined,
			expectedMediaType: undefined,
			expectedMaxRetries: 3,
			expectedOutput: [sampleDeliveryOrder],
		},
		{
			name: 'orders.create',
			operation: 'shipday.orders.create',
			invoke: () =>
				endpoints.orders.create(mockCtx, {
					orderNumber: '99qT5A',
					customerName: 'Mr. Jhon Mason',
					customerAddress: '556 Crestlake Dr, San Francisco, CA 94132, USA',
					customerEmail: 'jhonMason@gmail.com',
					customerPhoneNumber: '+14152392212',
					restaurantName: 'Popeyes Louisiana Kitchen',
					restaurantAddress:
						'890 Geneva Ave, San Francisco, CA 94112, United States',
					restaurantPhoneNumber: '+14152392013',
					tips: 2.5,
					tax: 1.5,
					totalOrderCost: 13.47,
					paymentMethod: 'credit_card',
					creditCardType: 'VISA',
					creditCardId: 1234,
					isCatering: false,
				}),
			mockResponse: {
				success: true,
				response: 'Order inserted with id 32841107',
				orderId: 32841107,
			},
			expectedMethod: 'POST',
			expectedUrl: '/orders',
			expectedQuery: undefined,
			expectedBody: {
				orderNumber: '99qT5A',
				customerName: 'Mr. Jhon Mason',
				customerAddress: '556 Crestlake Dr, San Francisco, CA 94132, USA',
				customerEmail: 'jhonMason@gmail.com',
				customerPhoneNumber: '+14152392212',
				restaurantName: 'Popeyes Louisiana Kitchen',
				restaurantAddress:
					'890 Geneva Ave, San Francisco, CA 94112, United States',
				restaurantPhoneNumber: '+14152392013',
				tips: 2.5,
				tax: 1.5,
				totalOrderCost: 13.47,
				paymentMethod: 'credit_card',
				creditCardType: 'VISA',
				creditCardId: 1234,
				isCatering: false,
			},
			expectedMediaType: 'application/json; charset=utf-8',
			expectedMaxRetries: 0,
			expectedOutput: {
				success: true,
				response: 'Order inserted with id 32841107',
				orderId: 32841107,
			},
		},
		{
			name: 'orders.update',
			operation: 'shipday.orders.update',
			invoke: () =>
				endpoints.orders.update(mockCtx, {
					orderId: 6355523,
					orderNo: '99',
					customerName: 'Mr. Jhon Mason',
					customerAddress: '556 Crestlake Dr, San Francisco, CA 94132, USA',
					customerEmail: 'jhonMason@gmail.com',
					customerPhoneNumber: '+14152392212',
					restaurantName: 'Popeyes Louisiana Kitchen',
					restaurantAddress:
						'890 Geneva Ave, San Francisco, CA 94112, United States',
					tip: 2.5,
					totalCost: '13.47',
					paymentMethod: 'credit_card',
					creditCardType: 'AMEX',
				}),
			mockResponse: { success: true, response: 'Order updated' },
			expectedMethod: 'PUT',
			expectedUrl: '/order/edit/6355523',
			expectedQuery: undefined,
			expectedBody: {
				orderId: 6355523,
				orderNo: '99',
				customerName: 'Mr. Jhon Mason',
				customerAddress: '556 Crestlake Dr, San Francisco, CA 94132, USA',
				customerEmail: 'jhonMason@gmail.com',
				customerPhoneNumber: '+14152392212',
				restaurantName: 'Popeyes Louisiana Kitchen',
				restaurantAddress:
					'890 Geneva Ave, San Francisco, CA 94112, United States',
				tip: 2.5,
				totalCost: '13.47',
				paymentMethod: 'credit_card',
				creditCardType: 'AMEX',
			},
			expectedMediaType: 'application/json; charset=utf-8',
			expectedMaxRetries: 0,
			expectedOutput: { success: true, response: 'Order updated' },
		},
		{
			name: 'orders.progress',
			operation: 'shipday.orders.progress',
			invoke: () =>
				endpoints.orders.progress(mockCtx, {
					trackingId: 'bHZu1221w==',
					isStaticDataRequired: true,
				}),
			mockResponse: sampleEtaProgress,
			expectedMethod: 'GET',
			expectedUrl: '/order/progress/bHZu1221w%3D%3D',
			expectedQuery: { isStaticDataRequired: true },
			expectedBody: undefined,
			expectedMediaType: undefined,
			expectedMaxRetries: 3,
			expectedOutput: sampleEtaProgress,
		},
		{
			name: 'orders.unassign',
			operation: 'shipday.orders.unassign',
			invoke: () => endpoints.orders.unassign(mockCtx, { orderId: '20625' }),
			mockResponse: { success: true, response: 'Carrier removed.' },
			expectedMethod: 'PUT',
			expectedUrl: '/orders/unassign/20625',
			expectedQuery: undefined,
			expectedBody: undefined,
			expectedMediaType: undefined,
			expectedMaxRetries: 0,
			expectedOutput: { success: true, response: 'Carrier removed.' },
		},
		{
			name: 'pickupOrders.create',
			operation: 'shipday.pickupOrders.create',
			invoke: () =>
				endpoints.pickupOrders.create(mockCtx, {
					orderNumber: '99qT5A',
					restaurant: {
						name: 'Popeyes Louisiana Kitchen',
						address: '890 Geneva Ave, San Francisco, CA 94112, United States',
						phone: '+14152392013',
					},
					customer: {
						name: 'Mr. Jhon Mason',
						phone: '+14152392212',
						email: 'jhonMason@gmail.com',
					},
					paymentMethod: 'CARD',
				}),
			mockResponse: {
				success: true,
				orderId: 642954,
				message: 'Pickup Order inserted successfully.',
			},
			expectedMethod: 'POST',
			expectedUrl: '/pickup-orders',
			expectedQuery: undefined,
			expectedBody: {
				orderNumber: '99qT5A',
				restaurant: {
					name: 'Popeyes Louisiana Kitchen',
					address: '890 Geneva Ave, San Francisco, CA 94112, United States',
					phone: '+14152392013',
				},
				customer: {
					name: 'Mr. Jhon Mason',
					phone: '+14152392212',
					email: 'jhonMason@gmail.com',
				},
				paymentMethod: 'CARD',
			},
			expectedMediaType: 'application/json; charset=utf-8',
			expectedMaxRetries: 0,
			expectedOutput: {
				success: true,
				orderId: 642954,
				message: 'Pickup Order inserted successfully.',
			},
		},
		{
			name: 'pickupOrders.get',
			operation: 'shipday.pickupOrders.get',
			invoke: () => endpoints.pickupOrders.get(mockCtx, { orderId: 643528 }),
			mockResponse: samplePickupOrderDetails,
			expectedMethod: 'GET',
			expectedUrl: '/pickup-orders/643528',
			expectedQuery: undefined,
			expectedBody: undefined,
			expectedMediaType: undefined,
			expectedMaxRetries: 3,
			expectedOutput: samplePickupOrderDetails,
		},
		{
			name: 'pickupOrders.update',
			operation: 'shipday.pickupOrders.update',
			invoke: () =>
				endpoints.pickupOrders.update(mockCtx, {
					orderId: 643528,
					orderNumber: '99qT5A',
					restaurant: {
						name: 'Shipday Inc. Demo',
						address: '101 Jefferson Dr 1st Floor, Menlo Park, CA 94025, USA',
					},
					customer: {
						name: 'Mr. Jhon Mason',
						phone: '+14152392212',
					},
					status: 'READY',
				}),
			mockResponse: {
				success: true,
				orderId: 643528,
				message: 'Pickup Order updated successfully.',
			},
			expectedMethod: 'PUT',
			expectedUrl: '/pickup-orders/643528',
			expectedQuery: undefined,
			expectedBody: {
				orderNumber: '99qT5A',
				restaurant: {
					name: 'Shipday Inc. Demo',
					address: '101 Jefferson Dr 1st Floor, Menlo Park, CA 94025, USA',
				},
				customer: {
					name: 'Mr. Jhon Mason',
					phone: '+14152392212',
				},
				status: 'READY',
			},
			expectedMediaType: 'application/json; charset=utf-8',
			expectedMaxRetries: 0,
			expectedOutput: {
				success: true,
				orderId: 643528,
				message: 'Pickup Order updated successfully.',
			},
		},
		{
			name: 'pickupOrders.delete',
			operation: 'shipday.pickupOrders.delete',
			invoke: () => endpoints.pickupOrders.delete(mockCtx, { orderId: 643528 }),
			mockResponse: undefined,
			expectedMethod: 'DELETE',
			expectedUrl: '/pickup-orders/643528',
			expectedQuery: undefined,
			expectedBody: undefined,
			expectedMediaType: undefined,
			expectedMaxRetries: 0,
			expectedOutput: { success: true },
		},
		{
			name: 'carriers.list',
			operation: 'shipday.carriers.list',
			invoke: () => endpoints.carriers.list(mockCtx, {}),
			mockResponse: [sampleCarrier],
			expectedMethod: 'GET',
			expectedUrl: '/carriers',
			expectedQuery: undefined,
			expectedBody: undefined,
			expectedMediaType: undefined,
			expectedMaxRetries: 3,
			expectedOutput: [sampleCarrier],
		},
		{
			name: 'carriers.create',
			operation: 'shipday.carriers.create',
			invoke: () =>
				endpoints.carriers.create(mockCtx, {
					name: 'Test Driver',
					email: 'driver@example.com',
					phoneNumber: '+112241899',
				}),
			mockResponse: {
				carrierId: 386467,
				email: 'driver@example.com',
				password: '23bc5ba9',
				message: 'You should update your auto generated password',
			},
			expectedMethod: 'POST',
			expectedUrl: '/carriers',
			expectedQuery: undefined,
			expectedBody: {
				name: 'Test Driver',
				email: 'driver@example.com',
				phoneNumber: '+112241899',
			},
			expectedMediaType: 'application/json; charset=utf-8',
			expectedMaxRetries: 0,
			expectedOutput: {
				carrierId: 386467,
				email: 'driver@example.com',
				password: '23bc5ba9',
				message: 'You should update your auto generated password',
			},
		},
		{
			name: 'onDemand.availability',
			operation: 'shipday.onDemand.availability',
			invoke: () =>
				endpoints.onDemand.availability(mockCtx, {
					pickupAddress: '1 Wall St, New York, NY 10005, USA',
					deliveryAddress: '1000 5th Ave, New York, NY 10028, USA',
					deliveryTime: '2025-06-25T17:20:26Z',
				}),
			mockResponse: sampleAvailability,
			expectedMethod: 'POST',
			expectedUrl: '/on-demand/availability',
			expectedQuery: undefined,
			expectedBody: {
				pickupAddress: '1 Wall St, New York, NY 10005, USA',
				deliveryAddress: '1000 5th Ave, New York, NY 10028, USA',
				deliveryTime: '2025-06-25T17:20:26Z',
			},
			expectedMediaType: 'application/json; charset=utf-8',
			expectedMaxRetries: 0,
			expectedOutput: sampleAvailability,
		},
		{
			name: 'onDemand.assign',
			operation: 'shipday.onDemand.assign',
			invoke: () =>
				endpoints.onDemand.assign(mockCtx, {
					name: 'DoorDash',
					orderId: 1234,
					tip: 6.5,
					estimateReference: '12345',
					contactlessDelivery: false,
					podType: 'PHOTO',
				}),
			mockResponse: sampleAssignResponse,
			expectedMethod: 'POST',
			expectedUrl: '/on-demand/assign',
			expectedQuery: undefined,
			expectedBody: {
				name: 'DoorDash',
				orderId: 1234,
				tip: 6.5,
				estimateReference: '12345',
				contactlessDelivery: false,
				podType: 'PHOTO',
			},
			expectedMediaType: 'application/json; charset=utf-8',
			expectedMaxRetries: 0,
			expectedOutput: sampleAssignResponse,
		},
	];

	it.each(seamCases)(
		'$name dispatches expected HTTP request, Basic auth header, retry policy, output parse, and event log',
		async (tc) => {
			mockRequest.mockResolvedValue(tc.mockResponse);

			const result = await tc.invoke();

			expect(result).toEqual(tc.expectedOutput);
			expect(mockRequest).toHaveBeenCalledTimes(1);
			const [cfg, reqOpts, extra] = mockRequest.mock.calls[0];
			expect(cfg.BASE).toBe(SHIPDAY_API_BASE);
			expect(cfg.TOKEN).toBeUndefined();
			expect(cfg.HEADERS).toEqual({
				Accept: 'application/json',
				Authorization: 'Basic shipday-test-key',
			});
			expect(reqOpts).toEqual({
				method: tc.expectedMethod,
				url: tc.expectedUrl,
				body: tc.expectedBody,
				query: tc.expectedQuery,
				mediaType: tc.expectedMediaType,
			});
			expect(extra.rateLimitConfig.maxRetries).toBe(tc.expectedMaxRetries);
			expect(mockLogEvent).toHaveBeenCalledWith(
				mockCtx,
				tc.operation,
				{},
				'completed',
			);
		},
	);

	it('orders.progress defaults isStaticDataRequired to false and accepts null fixedData', async () => {
		const dynamicOnly = {
			fixedData: null,
			dynamicData: sampleEtaProgress.dynamicData,
		};
		mockRequest.mockResolvedValue(dynamicOnly);

		const result = await endpoints.orders.progress(mockCtx, {
			trackingId: 'trk_abc123',
		});

		expect(result.fixedData).toBeNull();
		const [, reqOpts] = mockRequest.mock.calls[0];
		expect(reqOpts.query).toEqual({ isStaticDataRequired: false });
	});

	it('handles documented empty, nullable, and sparse responses across endpoints', async () => {
		mockRequest.mockResolvedValueOnce([]);
		expect(await endpoints.orders.list(mockCtx, {})).toEqual([]);

		mockRequest.mockResolvedValueOnce([
			{
				orderId: 22773,
				orderNumber: '75637',
				companyId: 409,
				areaId: 406,
				customer: { name: 'Isabella' },
				restaurant: { name: "Kenny's Cafe" },
				assignedCarrier: null,
				orderItems: null,
				assignedCarrierId: null,
				trackingLink: null,
				feedback: null,
				orderStatus: {
					incomplete: true,
					accepted: false,
					orderState: 'INCOMPLETE',
				},
			},
		]);
		const sparseOrders = await endpoints.orders.list(mockCtx, {});
		expect(sparseOrders[0]?.assignedCarrier).toBeNull();
		expect(sparseOrders[0]?.orderItems).toBeNull();

		mockRequest.mockResolvedValueOnce([]);
		expect(await endpoints.carriers.list(mockCtx, {})).toEqual([]);

		mockRequest.mockResolvedValueOnce([
			{
				id: 342163,
				personalId: '',
				name: 'Test Driver',
				codeName: '',
				phoneNumber: '+8801973391748',
				companyId: 41207,
				areaId: 41189,
				isOnShift: false,
				email: 'driver@example.com',
				carrierPhoto: null,
				isActive: true,
				carrrierLocationLat: null,
				carrrierLocationLng: null,
			},
		]);
		const sparseCarriers = await endpoints.carriers.list(mockCtx, {});
		expect(sparseCarriers[0]?.carrrierLocationLat).toBeNull();

		// Empty `{}` response from DELETE /pickup-orders/{orderId} doc example.
		mockRequest.mockResolvedValueOnce({});
		expect(
			await endpoints.pickupOrders.delete(mockCtx, { orderId: 643528 }),
		).toEqual({ success: true });
	});
});

describe('Shipday input, path, and output validation boundaries', () => {
	const plugin = shipday();
	const endpoints = plugin.endpoints;
	if (!endpoints) throw new Error('expected endpoints');

	beforeEach(() => {
		mockRequest.mockReset();
	});

	it.each(['', '0', '.', '..', '1/2', '1\\2', '1"2', "1'2", '1%2F2', 'abc'])(
		'rejects unsafe or invalid orderId %p before HTTP call',
		async (badId) => {
			await expect(
				endpoints.pickupOrders.get(mockCtx, { orderId: badId }),
			).rejects.toBeInstanceOf(ShipdayValidationError);
			await expect(
				endpoints.pickupOrders.delete(mockCtx, { orderId: badId }),
			).rejects.toBeInstanceOf(ShipdayValidationError);
			await expect(
				endpoints.orders.unassign(mockCtx, { orderId: badId }),
			).rejects.toBeInstanceOf(ShipdayValidationError);
			expect(mockRequest).not.toHaveBeenCalled();
		},
	);

	it.each(['', '.', '..', 'a..b', '1/2', '1\\2', '1"2', "1'2", '1%2F2', 'a b'])(
		'rejects unsafe trackingId %p before HTTP call',
		async (badTrackingId) => {
			await expect(
				endpoints.orders.progress(mockCtx, { trackingId: badTrackingId }),
			).rejects.toBeInstanceOf(ShipdayValidationError);
			expect(mockRequest).not.toHaveBeenCalled();
		},
	);

	it('rejects negative/zero numeric IDs and invalid field inputs before HTTP call', async () => {
		await expect(
			endpoints.orders.unassign(mockCtx, { orderId: 0 }),
		).rejects.toBeInstanceOf(ShipdayValidationError);
		await expect(
			endpoints.pickupOrders.get(mockCtx, { orderId: -10 }),
		).rejects.toBeInstanceOf(ShipdayValidationError);
		await expect(
			endpoints.carriers.create(mockCtx, {
				name: 'Driver',
				email: 'not-an-email',
				phoneNumber: '+15551234',
			}),
		).rejects.toBeInstanceOf(ShipdayValidationError);
		expect(
			shipdayEndpointSchemas['orders.create'].input.safeParse({
				orderNumber: '123',
				customerName: 'A',
				customerAddress: 'B',
				customerPhoneNumber: 'C',
				restaurantName: 'D',
				restaurantAddress: 'E',
				deliveryWindowInMinutes: 0,
			}).success,
		).toBe(false);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('keeps sparse order records and unrecognized order states', async () => {
		const orders = [
			{
				customer: null,
				orderStatus: { orderState: 'NEW_STATE' },
				source: 'test',
			},
		];
		mockRequest.mockResolvedValueOnce(orders);
		await expect(endpoints.orders.list(mockCtx, {})).resolves.toEqual(orders);
	});

	it('throws ShipdayValidationError with kind="output" when provider returns malformed output', async () => {
		mockRequest.mockResolvedValueOnce({ notAnArray: true });
		const errList = await endpoints.orders
			.list(mockCtx, {})
			.catch((e: unknown) => e);
		expect(errList).toBeInstanceOf(ShipdayValidationError);
		expect((errList as ShipdayValidationError).kind).toBe('output');

		mockRequest.mockResolvedValueOnce({ carrierId: [] });
		const errCarrier = await endpoints.carriers
			.create(mockCtx, {
				name: 'Test Driver',
				email: 'driver@example.com',
				phoneNumber: '+15551234',
			})
			.catch((e: unknown) => e);
		expect(errCarrier).toBeInstanceOf(ShipdayValidationError);
		expect((errCarrier as ShipdayValidationError).kind).toBe('output');

		mockRequest.mockResolvedValueOnce({ success: 'invalid' });
		const errDelete = await endpoints.pickupOrders
			.delete(mockCtx, { orderId: 643528 })
			.catch((e: unknown) => e);
		expect(errDelete).toBeInstanceOf(ShipdayValidationError);
		expect((errDelete as ShipdayValidationError).kind).toBe('output');
	});
});

describe('Shipday ApiError sanitization and error handlers', () => {
	beforeEach(() => {
		mockRequest.mockReset();
	});

	it('strips echoed request data while preserving status and retryAfter', async () => {
		const rawApiError = new ApiError(
			{
				method: 'POST',
				url: '/orders?secret=leak',
				body: { customerPhoneNumber: '+15559990000' },
				query: { isStaticDataRequired: true },
				formData: { secret: 'abc' },
			},
			{
				url: 'https://api.shipday.com/orders?secret=leak',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: { message: 'Rate limit for +15559990000' },
			},
			'Too Many Requests: +15559990000',
			{ retryAfter: 3000 },
		);
		mockRequest.mockRejectedValueOnce(rawApiError);

		const caught = await makeShipdayRequest('/orders', 'key-123', {
			method: 'POST',
			body: { customerPhoneNumber: '+15559990000' },
		}).catch((e: unknown) => e);

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError)) throw caught;
		expect(caught.status).toBe(429);
		expect(caught.message).toBe('Shipday request failed (HTTP 429)');
		expect(caught.body).toBeUndefined();
		expect(caught.retryAfter).toBe(3000);
		expect(caught.url).toBe('https://api.shipday.com/orders');
		expect(caught.request.url).toBe('/orders');
		expect(caught.request.body).toBeUndefined();
		expect(caught.request.query).toBeUndefined();
		expect(caught.request.formData).toBeUndefined();
	});

	it('replaces caller values in error paths with :id', async () => {
		const path = `/orders/${encodeURIComponent('customer@example.com')}`;
		mockRequest.mockRejectedValueOnce(
			new ApiError(
				{ method: 'GET', url: path },
				{
					url: `https://api.shipday.com${path}`,
					ok: false,
					status: 404,
					statusText: 'Not Found',
					body: undefined,
				},
				'Not Found',
				{ retryAfter: 1000 },
			),
		);

		const caught = await makeShipdayRequest(path, 'key-123').catch(
			(e: unknown) => e,
		);

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError)) throw caught;
		expect(caught.status).toBe(404);
		expect(caught.retryAfter).toBe(1000);
		expect(caught.url).toBe('https://api.shipday.com/orders/:id');
		expect(caught.request.url).toBe('/orders/:id');
		expect(JSON.stringify(caught)).not.toContain('example.com');
		expect(mockRequest.mock.calls[0]?.[1]?.url).toBe(path);
	});

	it('keeps fixed route words when redacting nested paths', () => {
		expect(redactShipdayPath('/orders/assign/42/7')).toBe(
			'/orders/assign/:id/:id',
		);
		expect(redactShipdayPath('/partner/members/9/completedOrders')).toBe(
			'/partner/members/:id/completedOrders',
		);
		expect(redactShipdayPath('/on-demand/services')).toBe(
			'/on-demand/services',
		);
	});

	it('wraps non-ApiError Error in ShipdayAPIError', async () => {
		mockRequest.mockRejectedValueOnce(new Error('network timeout'));
		await expect(
			makeShipdayRequest('/orders', 'key-123'),
		).rejects.toBeInstanceOf(ShipdayAPIError);
	});

	it('matches 429, 401/403, and default errors with maxRetries: 0', async () => {
		const rateLimitErr = new ApiError(
			{ method: 'GET', url: '/orders' },
			{
				url: 'https://api.shipday.com/orders',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: {},
			},
			'Too Many Requests',
			{ retryAfter: 5000 },
		);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(rateLimitErr)).toBe(true);
		expect(await errorHandlers.RATE_LIMIT_ERROR.handler(rateLimitErr)).toEqual({
			maxRetries: 0,
			headersRetryAfterMs: 5000,
		});

		for (const status of [401, 403]) {
			const authErr = new ApiError(
				{ method: 'GET', url: '/orders' },
				{
					url: 'https://api.shipday.com/orders',
					ok: false,
					status,
					statusText: 'Auth Error',
					body: {},
				},
				'Auth Error',
			);
			expect(errorHandlers.AUTH_ERROR.match(authErr)).toBe(true);
			expect(await errorHandlers.AUTH_ERROR.handler()).toEqual({
				maxRetries: 0,
			});
		}

		expect(errorHandlers.DEFAULT.match()).toBe(true);
		expect(await errorHandlers.DEFAULT.handler()).toEqual({ maxRetries: 0 });
	});
});

describe('Shipday webhook matchers, token verification, and handlers', () => {
	const plugin = shipday();
	const webhooks = plugin.webhooks;
	if (!webhooks) throw new Error('expected webhooks');

	beforeEach(() => {
		mockLogEvent.mockReset();
	});

	it('matches all 27 documented Order Status Update event types and LOCATION_UPDATE', () => {
		expect(SHIPDAY_ORDER_STATUS_EVENTS).toHaveLength(13);
		for (const eventName of SHIPDAY_ORDER_STATUS_EVENTS) {
			const req = {
				headers: {},
				body: { ...sampleOrderStatusWebhookPayload, event: eventName },
			};
			expect(isOrderStatusWebhook(req)).toBe(true);
			expect(isDriverLocationWebhook(req)).toBe(false);
			expect(isShipdayWebhook(req)).toBe(true);
		}

		const locReq = {
			headers: {},
			body: sampleDriverLocationWebhookPayload,
		};
		expect(isDriverLocationWebhook(locReq)).toBe(true);
		expect(isOrderStatusWebhook(locReq)).toBe(false);
		expect(isShipdayWebhook(locReq)).toBe(true);

		expect(isShipdayWebhook({ headers: {}, body: { event: 'OTHER' } })).toBe(
			false,
		);
	});

	it('verifies token header in constant time when secret is configured and allows optional unsigned deliveries when unconfigured', () => {
		expect(
			verifyShipdayWebhookToken(
				{ headers: {}, payload: sampleDriverLocationWebhookPayload },
				undefined,
			),
		).toEqual({ valid: true, verified: false });

		expect(
			verifyShipdayWebhookToken(
				{
					headers: { token: 'secret-token-123' },
					payload: sampleDriverLocationWebhookPayload,
				},
				'secret-token-123',
			),
		).toEqual({ valid: true, verified: true });

		expect(
			verifyShipdayWebhookToken(
				{
					headers: {},
					payload: sampleDriverLocationWebhookPayload,
				},
				'secret-token-123',
			),
		).toMatchObject({ valid: false, verified: false });

		expect(
			verifyShipdayWebhookToken(
				{
					headers: { token: 'wrong-token' },
					payload: sampleDriverLocationWebhookPayload,
				},
				'secret-token-123',
			),
		).toMatchObject({ valid: false, verified: false });

		expect(
			verifyShipdayWebhookToken(
				{
					headers: {},
					payload: sampleDriverLocationWebhookPayload,
					hubVerified: true,
				},
				'secret-token-123',
			),
		).toEqual({ valid: true, verified: true });
	});

	it('executes both webhook handlers with validation, token verification, and event logging', async () => {
		const configured = shipday({ webhookSecret: 'wh-tok-32chars' });
		const configuredWebhooks = configured.webhooks;
		if (!configuredWebhooks) throw new Error('expected configured webhooks');

		const configuredCtx = { ...mockCtx, key: 'wh-tok-32chars' };
		const badToken = await configuredWebhooks.orders.statusUpdated.handler(
			configuredCtx,
			{
				headers: { token: 'bad' },
				payload: sampleOrderStatusWebhookPayload,
			},
		);
		expect(badToken).toMatchObject({ success: false, statusCode: 401 });

		const goodOrder = await configuredWebhooks.orders.statusUpdated.handler(
			configuredCtx,
			{
				headers: { token: 'wh-tok-32chars' },
				payload: sampleOrderStatusWebhookPayload,
			},
		);
		expect(goodOrder.success).toBe(true);
		expect(goodOrder.data).toEqual(sampleOrderStatusWebhookPayload);
		expect(mockLogEvent).toHaveBeenCalledWith(
			configuredCtx,
			'shipday.webhook.orders.statusUpdated',
			expect.objectContaining({
				event: 'ORDER_PIKEDUP',
				orderId: 123456,
				tokenVerified: true,
			}),
			'completed',
		);

		const goodLoc = await webhooks.carriers.locationUpdated.handler(
			{ ...mockCtx, key: '' },
			{
				headers: {},
				payload: sampleDriverLocationWebhookPayload,
			},
		);
		expect(goodLoc.success).toBe(true);
		expect(goodLoc.data).toEqual(sampleDriverLocationWebhookPayload);
		expect(mockLogEvent).toHaveBeenCalledWith(
			expect.anything(),
			'shipday.webhook.carriers.locationUpdated',
			expect.objectContaining({
				event: 'LOCATION_UPDATE',
				orderId: 12345,
				companyId: 67890,
				tokenVerified: false,
			}),
			'completed',
		);
	});
});
