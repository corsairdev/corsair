import { makeMXTechnologiesRequest } from './client';
import {
	executeMXOperation,
	MXTechnologiesOperationDefinitions,
} from './endpoints/runtime';
import {
	MXTechnologiesEndpointInputSchemas,
	MXTechnologiesEndpointOutputSchemas,
} from './endpoints/types';

jest.mock('./client', () => {
	const actual = jest.requireActual<typeof import('./client')>('./client');
	return { ...actual, makeMXTechnologiesRequest: jest.fn() };
});

const requestMock = jest.mocked(makeMXTechnologiesRequest);
const testKey = JSON.stringify({
	clientId: 'mx-client-test',
	apiKey: 'mx-api-key-test',
});

test('achReturns.readACHReturn maps GET /ach_returns/{ach_return_guid}', async () => {
	const input = {
		path: { ach_return_guid: 'ID-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		ach_return: {
			account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			account_number_last_4: '0000000000',
			account_type: 'CHECKING',
			ach_initiated_at: '2025-02-13T18:08:00+00:00',
			client_guid: 'CLT-abcd-1234',
			corrected_account_number: null,
			corrected_routing_number: null,
			created_at: '2025-02-13T18:08:00+00:00',
			customer_id: 'customer_123',
			guid: 'ACH-d74cb14f-fd0a-449f-991b-e0362a63d9c6',
			id: 'client_ach_return_id_1234',
			institution_guid: 'INS-34r4f44b-cfge-0f6e-3484-21f47e45tfv7',
			investigation_notes: null,
			member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			processing_errors: null,
			resolution_code: null,
			resolution_detail: null,
			resolved_status_at: null,
			return_account_number: null,
			return_code: 'R01',
			return_notes: null,
			return_routing_number: null,
			return_status: 'SUBMITTED',
			returned_at: '2025-02-13T18:09:00+00:00',
			sec_code: 'PPD',
			started_processing_at: null,
			submitted_at: null,
			transaction_amount: 225.84,
			updated_at: 'null',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'achReturnsReadACHReturn'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.achReturnsReadACHReturn,
		MXTechnologiesEndpointOutputSchemas.achReturnsReadACHReturn,
		MXTechnologiesOperationDefinitions.achReturnsReadACHReturn,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/ach_returns/{ach_return_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'achReturnsReadACHReturn'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.achReturnsReadACHReturn,
			MXTechnologiesEndpointOutputSchemas.achReturnsReadACHReturn,
			MXTechnologiesOperationDefinitions.achReturnsReadACHReturn,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('achReturns.listACHReturns maps GET /ach_returns', async () => {
	const input = {};
	const expectedOutput = {
		ach_returns: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				account_number_last_4: '0000000000',
				account_type: 'CHECKING',
				ach_initiated_at: '2025-02-13T18:08:00+00:00',
				client_guid: 'CLT-abcd-1234',
				corrected_account_number: null,
				corrected_routing_number: null,
				created_at: '2025-02-13T18:08:00+00:00',
				customer_id: 'customer_123',
				guid: 'ACH-d74cb14f-fd0a-449f-991b-e0362a63d9c6',
				id: 'client_ach_return_id_1234',
				institution_guid: 'INS-34r4f44b-cfge-0f6e-3484-21f47e45tfv7',
				investigation_notes: null,
				member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				processing_errors: null,
				resolution_code: null,
				resolution_detail: null,
				resolved_status_at: null,
				return_account_number: null,
				return_code: 'R01',
				return_notes: null,
				return_routing_number: null,
				return_status: 'SUBMITTED',
				returned_at: '2025-02-13T18:09:00+00:00',
				sec_code: 'PPD',
				started_processing_at: null,
				submitted_at: null,
				transaction_amount: 225.84,
				updated_at: 'null',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'achReturnsListACHReturns'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.achReturnsListACHReturns,
		MXTechnologiesEndpointOutputSchemas.achReturnsListACHReturns,
		MXTechnologiesOperationDefinitions.achReturnsListACHReturns,
	);
	expect(requestMock).toHaveBeenCalledWith('/ach_returns', testKey, {
		method: 'GET',
		environment: 'integration',
		query: undefined,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'achReturnsListACHReturns'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.achReturnsListACHReturns,
			MXTechnologiesEndpointOutputSchemas.achReturnsListACHReturns,
			MXTechnologiesOperationDefinitions.achReturnsListACHReturns,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('achReturns.createACHReturn maps POST /ach_returns', async () => {
	const input = {
		body: {
			ach_return: {
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				account_number_last_4: '0000000000',
				ach_initiated_at: '2025-02-13T18:08:00+00:00',
				id: 'client_ach_id_1234',
				member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				return_code: 'R01',
				returned_at: '2025-02-13T18:09:00+00:00',
				sec_code: 'PPD',
				transaction_amount: 225.84,
				transaction_amount_range: '0',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			},
		},
	};
	const expectedOutput = {
		ach_return: {
			account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			account_number_last_4: '0000000000',
			account_type: 'CHECKING',
			ach_initiated_at: '2025-02-13T18:08:00+00:00',
			client_guid: 'CLT-abcd-1234',
			corrected_account_number: null,
			corrected_routing_number: null,
			created_at: '2025-02-13T18:08:00+00:00',
			customer_id: 'customer_123',
			guid: 'ACH-d74cb14f-fd0a-449f-991b-e0362a63d9c6',
			id: 'client_ach_return_id_1234',
			institution_guid: 'INS-34r4f44b-cfge-0f6e-3484-21f47e45tfv7',
			investigation_notes: null,
			member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			processing_errors: null,
			resolution_code: null,
			resolution_detail: null,
			resolved_status_at: null,
			return_account_number: null,
			return_code: 'R01',
			return_notes: null,
			return_routing_number: null,
			return_status: 'SUBMITTED',
			returned_at: '2025-02-13T18:09:00+00:00',
			sec_code: 'PPD',
			started_processing_at: null,
			submitted_at: null,
			transaction_amount: 225.84,
			updated_at: 'null',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'achReturnsCreateACHReturn'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.achReturnsCreateACHReturn,
		MXTechnologiesEndpointOutputSchemas.achReturnsCreateACHReturn,
		MXTechnologiesOperationDefinitions.achReturnsCreateACHReturn,
	);
	expect(requestMock).toHaveBeenCalledWith('/ach_returns', testKey, {
		method: 'POST',
		environment: 'integration',
		body: input.body,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'achReturnsCreateACHReturn'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.achReturnsCreateACHReturn,
			MXTechnologiesEndpointOutputSchemas.achReturnsCreateACHReturn,
			MXTechnologiesOperationDefinitions.achReturnsCreateACHReturn,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('categories.listDefaultCategories maps GET /categories/default', async () => {
	const input = {};
	const expectedOutput = {
		categories: [
			{
				created_at: '2025-02-13T18:08:00+00:00',
				guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
				is_default: true,
				is_income: false,
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				parent_guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
				updated_at: '2025-02-13T18:09:00+00:00',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'categoriesListDefaultCategories'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.categoriesListDefaultCategories,
		MXTechnologiesEndpointOutputSchemas.categoriesListDefaultCategories,
		MXTechnologiesOperationDefinitions.categoriesListDefaultCategories,
	);
	expect(requestMock).toHaveBeenCalledWith('/categories/default', testKey, {
		method: 'GET',
		environment: 'integration',
		query: undefined,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'categoriesListDefaultCategories'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.categoriesListDefaultCategories,
			MXTechnologiesEndpointOutputSchemas.categoriesListDefaultCategories,
			MXTechnologiesOperationDefinitions.categoriesListDefaultCategories,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('categories.readDefaultCategory maps GET /categories/{category_guid}', async () => {
	const input = {
		path: { category_guid: 'ID-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		category: {
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
			is_default: true,
			is_income: false,
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			parent_guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
			updated_at: '2025-02-13T18:09:00+00:00',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'categoriesReadDefaultCategory'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.categoriesReadDefaultCategory,
		MXTechnologiesEndpointOutputSchemas.categoriesReadDefaultCategory,
		MXTechnologiesOperationDefinitions.categoriesReadDefaultCategory,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/categories/{category_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'categoriesReadDefaultCategory'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.categoriesReadDefaultCategory,
			MXTechnologiesEndpointOutputSchemas.categoriesReadDefaultCategory,
			MXTechnologiesOperationDefinitions.categoriesReadDefaultCategory,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.listUsers maps GET /data_exchange/users', async () => {
	const input = { headers: { 'MX-3DX-TOKEN': 'test-value' } };
	const expectedOutput = {
		users: [
			{
				guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
				id: 'unique_id',
				metadata: '{"source":"corsair-test"}',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeListUsers'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeListUsers,
		MXTechnologiesEndpointOutputSchemas.dataExchangeListUsers,
		MXTechnologiesOperationDefinitions.dataExchangeListUsers,
	);
	expect(requestMock).toHaveBeenCalledWith('/data_exchange/users', testKey, {
		method: 'GET',
		environment: 'integration',
		query: undefined,
		headers: input.headers,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeListUsers'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeListUsers,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListUsers,
			MXTechnologiesOperationDefinitions.dataExchangeListUsers,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.readUser maps GET /data_exchange/users/{user_identifier}', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
		headers: { 'MX-3DX-TOKEN': 'test-value' },
	};
	const expectedOutput = {
		user: {
			guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
			id: 'unique_id',
			metadata: '{"source":"corsair-test"}',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeReadUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeReadUser,
		MXTechnologiesEndpointOutputSchemas.dataExchangeReadUser,
		MXTechnologiesOperationDefinitions.dataExchangeReadUser,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/users/{user_identifier}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			headers: input.headers,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeReadUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeReadUser,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadUser,
			MXTechnologiesOperationDefinitions.dataExchangeReadUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.listAccounts maps GET /data_exchange/users/{user_identifier}/accounts', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
		headers: { 'MX-3DX-TOKEN': 'test-value' },
	};
	const expectedOutput = {
		accounts: [
			{
				account_number_display: '0000000000',
				current_balance: 1000,
				subtype: 'CHECKING',
				type: 'CHECKING',
				guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				id: '1040434698',
				name: 'MX Test',
				nickname: 'Swiss Account',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/accounts/ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				metadata: '{"source":"corsair-test"}',
				balances: {
					available_balance: 1000,
					balance: 1000,
					cash_balance: 1000,
					margin_balance: 1000,
					minimum_balance: 100,
					original_balance: 10,
					payoff_balance: 10,
					statement_balance: 1000.5,
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeListAccounts'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeListAccounts,
		MXTechnologiesEndpointOutputSchemas.dataExchangeListAccounts,
		MXTechnologiesOperationDefinitions.dataExchangeListAccounts,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/users/{user_identifier}/accounts',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
			headers: input.headers,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeListAccounts'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeListAccounts,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListAccounts,
			MXTechnologiesOperationDefinitions.dataExchangeListAccounts,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.readAccount maps GET /data_exchange/users/{user_identifier}/accounts/{account_guid}', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
		},
		headers: { 'MX-3DX-TOKEN': 'test-value' },
	};
	const expectedOutput = {
		account: {
			account_number_display: '0000000000',
			current_balance: 1000,
			subtype: 'CHECKING',
			type: 'CHECKING',
			guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			id: '1040434698',
			name: 'MX Test',
			nickname: 'Swiss Account',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/accounts/ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			metadata: '{"source":"corsair-test"}',
			balances: {
				available_balance: 1000,
				balance: 1000,
				cash_balance: 1000,
				margin_balance: 1000,
				minimum_balance: 100,
				original_balance: 10,
				payoff_balance: 10,
				statement_balance: 1000.5,
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeReadAccount'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeReadAccount,
		MXTechnologiesEndpointOutputSchemas.dataExchangeReadAccount,
		MXTechnologiesOperationDefinitions.dataExchangeReadAccount,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/users/{user_identifier}/accounts/{account_guid}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			headers: input.headers,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeReadAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeReadAccount,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadAccount,
			MXTechnologiesOperationDefinitions.dataExchangeReadAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.readAccountPerMember maps GET /data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
		},
		headers: { 'MX-3DX-TOKEN': 'test-value' },
	};
	const expectedOutput = {
		account: {
			account_number_display: '0000000000',
			current_balance: 1000,
			subtype: 'CHECKING',
			type: 'CHECKING',
			guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			id: '1040434698',
			name: 'MX Test',
			nickname: 'Swiss Account',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/accounts/ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			metadata: '{"source":"corsair-test"}',
			balances: {
				available_balance: 1000,
				balance: 1000,
				cash_balance: 1000,
				margin_balance: 1000,
				minimum_balance: 100,
				original_balance: 10,
				payoff_balance: 10,
				statement_balance: 1000.5,
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeReadAccountPerMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeReadAccountPerMember,
		MXTechnologiesEndpointOutputSchemas.dataExchangeReadAccountPerMember,
		MXTechnologiesOperationDefinitions.dataExchangeReadAccountPerMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			headers: input.headers,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeReadAccountPerMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeReadAccountPerMember,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadAccountPerMember,
			MXTechnologiesOperationDefinitions.dataExchangeReadAccountPerMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.listGrantsByIssuer maps GET /data_exchange/issuer/{issuer_client_guid}/grants', async () => {
	const input = {
		path: { issuer_client_guid: 'ID-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		grants: [
			{
				data_scope: 'HELD',
				expires_at: '2025-02-13T18:08:00+00:00',
				guid: 'CLG-7c6f361b-e582-15b6-60c0-358f12466b4b',
				revoked_at: '2025-02-13T18:08:00+00:00',
				status: 'GRANTED',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeListGrantsByIssuer'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeListGrantsByIssuer,
		MXTechnologiesEndpointOutputSchemas.dataExchangeListGrantsByIssuer,
		MXTechnologiesOperationDefinitions.dataExchangeListGrantsByIssuer,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/issuer/{issuer_client_guid}/grants',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeListGrantsByIssuer'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeListGrantsByIssuer,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListGrantsByIssuer,
			MXTechnologiesOperationDefinitions.dataExchangeListGrantsByIssuer,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.readGrant maps GET /data_exchange/grant', async () => {
	const input = {
		query: {
			issuer_guid: 'CLT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
			'grantee_guids[]': ['CLT-7829f71c-2e8c-afa5-2f55-2f55fa3634b8'],
		},
	};
	const expectedOutput = {
		grant: {
			data_scope: 'HELD',
			expires_at: '2025-02-13T18:08:00+00:00',
			guid: 'CLG-7c6f361b-e582-15b6-60c0-358f12466b4b',
			revoked_at: '2025-02-13T18:08:00+00:00',
			status: 'GRANTED',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeReadGrant'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeReadGrant,
		MXTechnologiesEndpointOutputSchemas.dataExchangeReadGrant,
		MXTechnologiesOperationDefinitions.dataExchangeReadGrant,
	);
	expect(requestMock).toHaveBeenCalledWith('/data_exchange/grant', testKey, {
		method: 'GET',
		environment: 'integration',
		query: input.query,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeReadGrant'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeReadGrant,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadGrant,
			MXTechnologiesOperationDefinitions.dataExchangeReadGrant,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.listGrantsByGrantee maps GET /data_exchange/grantee/{grantee_client_guid}/grants', async () => {
	const input = {
		path: { grantee_client_guid: 'ID-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		grants: [
			{
				data_scope: 'HELD',
				expires_at: '2025-02-13T18:08:00+00:00',
				guid: 'CLG-7c6f361b-e582-15b6-60c0-358f12466b4b',
				revoked_at: '2025-02-13T18:08:00+00:00',
				status: 'GRANTED',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeListGrantsByGrantee'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeListGrantsByGrantee,
		MXTechnologiesEndpointOutputSchemas.dataExchangeListGrantsByGrantee,
		MXTechnologiesOperationDefinitions.dataExchangeListGrantsByGrantee,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/grantee/{grantee_client_guid}/grants',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeListGrantsByGrantee'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeListGrantsByGrantee,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListGrantsByGrantee,
			MXTechnologiesOperationDefinitions.dataExchangeListGrantsByGrantee,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.createToken maps POST /data_exchange/grantee/{grantee_client_guid}/grants/{grant_guid}/token', async () => {
	const input = {
		path: {
			grantee_client_guid: 'ID-00000000-0000-0000-0000-000000000001',
			grant_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = { token: 'test-value' };
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeCreateToken'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeCreateToken,
		MXTechnologiesEndpointOutputSchemas.dataExchangeCreateToken,
		MXTechnologiesOperationDefinitions.dataExchangeCreateToken,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/grantee/{grantee_client_guid}/grants/{grant_guid}/token',
		testKey,
		{ method: 'POST', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeCreateToken'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeCreateToken,
			MXTechnologiesEndpointOutputSchemas.dataExchangeCreateToken,
			MXTechnologiesOperationDefinitions.dataExchangeCreateToken,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.listTransactionsByUser maps GET /data_exchange/users/{user_identifier}/transactions', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
		headers: { 'MX-3DX-TOKEN': 'test-value' },
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				currency_code: 'USD',
				date: '2024-12-20',
				description: 'MX Technologies Payroll',
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				status: 'POSTED',
				type: 'CREDIT',
				details: {
					check_number: '1001',
					extended_transaction_type: 'partner_transaction_type',
					has_been_split: false,
					has_been_viewed: true,
					is_direct_deposit: false,
					is_expense: true,
					is_fee: false,
					is_flagged: false,
					is_hidden: false,
					is_income: false,
					is_international: false,
					is_managed_by_user: false,
					is_manual: false,
					is_recurring: false,
					is_subscription: false,
					localized_description: 'Cookie Cat Sandwich',
					localized_memo: 'Lunch',
					memo: 'Lunch',
					posted_at: '2024-12-20T12:00:00Z',
					transacted_at: '2024-12-19T12:00:00Z',
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeListTransactionsByUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByUser,
		MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByUser,
		MXTechnologiesOperationDefinitions.dataExchangeListTransactionsByUser,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/users/{user_identifier}/transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
			headers: input.headers,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeListTransactionsByUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByUser,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByUser,
			MXTechnologiesOperationDefinitions.dataExchangeListTransactionsByUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.listTransactionsByAccount maps GET /data_exchange/users/{user_identifier}/accounts/{account_guid}/transactions', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
		},
		headers: { 'MX-3DX-TOKEN': 'test-value' },
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				currency_code: 'USD',
				date: '2024-12-20',
				description: 'MX Technologies Payroll',
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				status: 'POSTED',
				type: 'CREDIT',
				details: {
					check_number: '1001',
					extended_transaction_type: 'partner_transaction_type',
					has_been_split: false,
					has_been_viewed: true,
					is_direct_deposit: false,
					is_expense: true,
					is_fee: false,
					is_flagged: false,
					is_hidden: false,
					is_income: false,
					is_international: false,
					is_managed_by_user: false,
					is_manual: false,
					is_recurring: false,
					is_subscription: false,
					localized_description: 'Cookie Cat Sandwich',
					localized_memo: 'Lunch',
					memo: 'Lunch',
					posted_at: '2024-12-20T12:00:00Z',
					transacted_at: '2024-12-19T12:00:00Z',
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'dataExchangeListTransactionsByAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByAccount,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByAccount,
			MXTechnologiesOperationDefinitions.dataExchangeListTransactionsByAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/users/{user_identifier}/accounts/{account_guid}/transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
			headers: input.headers,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeListTransactionsByAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByAccount,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByAccount,
			MXTechnologiesOperationDefinitions.dataExchangeListTransactionsByAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.listTransactionsByAccountPerMember maps GET /data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
		},
		headers: { 'MX-3DX-TOKEN': 'test-value' },
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				currency_code: 'USD',
				date: '2024-12-20',
				description: 'MX Technologies Payroll',
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				status: 'POSTED',
				type: 'CREDIT',
				details: {
					check_number: '1001',
					extended_transaction_type: 'partner_transaction_type',
					has_been_split: false,
					has_been_viewed: true,
					is_direct_deposit: false,
					is_expense: true,
					is_fee: false,
					is_flagged: false,
					is_hidden: false,
					is_income: false,
					is_international: false,
					is_managed_by_user: false,
					is_manual: false,
					is_recurring: false,
					is_subscription: false,
					localized_description: 'Cookie Cat Sandwich',
					localized_memo: 'Lunch',
					memo: 'Lunch',
					posted_at: '2024-12-20T12:00:00Z',
					transacted_at: '2024-12-19T12:00:00Z',
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'dataExchangeListTransactionsByAccountPerMember'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByAccountPerMember,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByAccountPerMember,
			MXTechnologiesOperationDefinitions.dataExchangeListTransactionsByAccountPerMember,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
			headers: input.headers,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeListTransactionsByAccountPerMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByAccountPerMember,
			MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByAccountPerMember,
			MXTechnologiesOperationDefinitions.dataExchangeListTransactionsByAccountPerMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.readTransaction maps GET /data_exchange/users/{user_identifier}/transactions/{transaction_guid}', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			transaction_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
		headers: { 'MX-3DX-TOKEN': 'test-value' },
	};
	const expectedOutput = {
		transaction: {
			amount: 61.11,
			currency_code: 'USD',
			date: '2024-12-20',
			description: 'MX Technologies Payroll',
			guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			status: 'POSTED',
			type: 'CREDIT',
			details: {
				check_number: '1001',
				extended_transaction_type: 'partner_transaction_type',
				has_been_split: false,
				has_been_viewed: true,
				is_direct_deposit: false,
				is_expense: true,
				is_fee: false,
				is_flagged: false,
				is_hidden: false,
				is_income: false,
				is_international: false,
				is_managed_by_user: false,
				is_manual: false,
				is_recurring: false,
				is_subscription: false,
				localized_description: 'Cookie Cat Sandwich',
				localized_memo: 'Lunch',
				memo: 'Lunch',
				posted_at: '2024-12-20T12:00:00Z',
				transacted_at: '2024-12-19T12:00:00Z',
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'dataExchangeReadTransaction'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.dataExchangeReadTransaction,
		MXTechnologiesEndpointOutputSchemas.dataExchangeReadTransaction,
		MXTechnologiesOperationDefinitions.dataExchangeReadTransaction,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/users/{user_identifier}/transactions/{transaction_guid}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			headers: input.headers,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeReadTransaction'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeReadTransaction,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadTransaction,
			MXTechnologiesOperationDefinitions.dataExchangeReadTransaction,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('dataExchange.readTransactionByAccountPerMember maps GET /data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
			transaction_identifier: 'ID-00000000-0000-0000-0000-000000000001',
		},
		headers: { 'MX-3DX-TOKEN': 'test-value' },
	};
	const expectedOutput = {
		transaction: {
			amount: 61.11,
			currency_code: 'USD',
			date: '2024-12-20',
			description: 'MX Technologies Payroll',
			guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			status: 'POSTED',
			type: 'CREDIT',
			details: {
				check_number: '1001',
				extended_transaction_type: 'partner_transaction_type',
				has_been_split: false,
				has_been_viewed: true,
				is_direct_deposit: false,
				is_expense: true,
				is_fee: false,
				is_flagged: false,
				is_hidden: false,
				is_income: false,
				is_international: false,
				is_managed_by_user: false,
				is_manual: false,
				is_recurring: false,
				is_subscription: false,
				localized_description: 'Cookie Cat Sandwich',
				localized_memo: 'Lunch',
				memo: 'Lunch',
				posted_at: '2024-12-20T12:00:00Z',
				transacted_at: '2024-12-19T12:00:00Z',
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'dataExchangeReadTransactionByAccountPerMember'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.dataExchangeReadTransactionByAccountPerMember,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadTransactionByAccountPerMember,
			MXTechnologiesOperationDefinitions.dataExchangeReadTransactionByAccountPerMember,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			headers: input.headers,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'dataExchangeReadTransactionByAccountPerMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.dataExchangeReadTransactionByAccountPerMember,
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadTransactionByAccountPerMember,
			MXTechnologiesOperationDefinitions.dataExchangeReadTransactionByAccountPerMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('institutions.listInstitutions maps GET /institutions', async () => {
	const input = {};
	const expectedOutput = {
		institutions: [
			{
				code: 'mxbank',
				guid: 'INS-1572a04c-912b-59bf-5841-332c7dfafaef',
				iso_country_code: 'US',
				name: 'MX Test',
				products: [
					'account_verification',
					'identity_verification',
					'transactions',
					'transaction_history',
					'statements',
					'investments',
					'rewards',
				],
				self: '/institutions/INS-1572a04c-912b-59bf-5841-332c7dfafaef',
				status: 'OPERATIONAL',
				details: {
					is_disabled_by_client: false,
					is_hidden: false,
					supports_oauth: true,
					supports_tax_document: true,
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'institutionsListInstitutions'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.institutionsListInstitutions,
		MXTechnologiesEndpointOutputSchemas.institutionsListInstitutions,
		MXTechnologiesOperationDefinitions.institutionsListInstitutions,
	);
	expect(requestMock).toHaveBeenCalledWith('/institutions', testKey, {
		method: 'GET',
		environment: 'integration',
		query: undefined,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'institutionsListInstitutions'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.institutionsListInstitutions,
			MXTechnologiesEndpointOutputSchemas.institutionsListInstitutions,
			MXTechnologiesOperationDefinitions.institutionsListInstitutions,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('institutions.listFavoriteInstitutions maps GET /institutions/favorites', async () => {
	const input = {};
	const expectedOutput = {
		institutions: [
			{
				code: 'mxbank',
				guid: 'INS-1572a04c-912b-59bf-5841-332c7dfafaef',
				iso_country_code: 'US',
				name: 'MX Test',
				products: [
					'account_verification',
					'identity_verification',
					'transactions',
					'transaction_history',
					'statements',
					'investments',
					'rewards',
				],
				self: '/institutions/INS-1572a04c-912b-59bf-5841-332c7dfafaef',
				status: 'OPERATIONAL',
				details: {
					is_disabled_by_client: false,
					is_hidden: false,
					supports_oauth: true,
					supports_tax_document: true,
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'institutionsListFavoriteInstitutions'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.institutionsListFavoriteInstitutions,
			MXTechnologiesEndpointOutputSchemas.institutionsListFavoriteInstitutions,
			MXTechnologiesOperationDefinitions.institutionsListFavoriteInstitutions,
		);
	expect(requestMock).toHaveBeenCalledWith('/institutions/favorites', testKey, {
		method: 'GET',
		environment: 'integration',
		query: undefined,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'institutionsListFavoriteInstitutions'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.institutionsListFavoriteInstitutions,
			MXTechnologiesEndpointOutputSchemas.institutionsListFavoriteInstitutions,
			MXTechnologiesOperationDefinitions.institutionsListFavoriteInstitutions,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('institutions.readInstitution maps GET /institutions/{institution_identifier}', async () => {
	const input = { path: { institution_identifier: 'mxbank' } };
	const expectedOutput = {
		institution: {
			code: 'mxbank',
			guid: 'INS-1572a04c-912b-59bf-5841-332c7dfafaef',
			iso_country_code: 'US',
			name: 'MX Test',
			products: [
				'account_verification',
				'identity_verification',
				'transactions',
				'transaction_history',
				'statements',
				'investments',
				'rewards',
			],
			self: '/institutions/INS-1572a04c-912b-59bf-5841-332c7dfafaef',
			status: 'OPERATIONAL',
			details: {
				is_disabled_by_client: false,
				is_hidden: false,
				supports_oauth: true,
				supports_tax_document: true,
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'institutionsReadInstitution'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.institutionsReadInstitution,
		MXTechnologiesEndpointOutputSchemas.institutionsReadInstitution,
		MXTechnologiesOperationDefinitions.institutionsReadInstitution,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/institutions/{institution_identifier}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'institutionsReadInstitution'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.institutionsReadInstitution,
			MXTechnologiesEndpointOutputSchemas.institutionsReadInstitution,
			MXTechnologiesOperationDefinitions.institutionsReadInstitution,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('institutions.listInstitutionCredentials maps GET /institutions/{institution_identifier}/credentials', async () => {
	const input = { path: { institution_identifier: 'mxbank' } };
	const expectedOutput = {
		credentials: [
			{
				answer_field_type: '',
				created_at: '',
				display_name: '',
				display_order: 1,
				editable: false,
				escaped: false,
				field_name: 'LOGIN',
				field_type: 'TEXT',
				guid: 'CRD-1ec152cd-e628-e81a-e852-d1e7104624da',
				institution_guid: '',
				label: 'Username',
				max_length: 1,
				meta_data: '',
				mfa: false,
				optional: false,
				optional_mfa: false,
				size: 1,
				type: 'TEXT',
				updated_at: '',
				value_identifier: '',
				value_mask: '',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'institutionsListInstitutionCredentials'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.institutionsListInstitutionCredentials,
			MXTechnologiesEndpointOutputSchemas.institutionsListInstitutionCredentials,
			MXTechnologiesOperationDefinitions.institutionsListInstitutionCredentials,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/institutions/{institution_identifier}/credentials',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'institutionsListInstitutionCredentials'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.institutionsListInstitutionCredentials,
			MXTechnologiesEndpointOutputSchemas.institutionsListInstitutionCredentials,
			MXTechnologiesOperationDefinitions.institutionsListInstitutionCredentials,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('merchants.readMerchantLocation maps GET /merchant_locations/{merchant_location_guid}', async () => {
	const input = {
		path: { merchant_location_guid: 'ID-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		merchant_location: {
			city: 'Test City',
			country: 'US',
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'MCL-00024e59-18b5-4d79-b879-2a7896726fea',
			latitude: 1,
			longitude: -104.89158799999998,
			merchant_guid: 'MCH-09466f0a-fb58-9d1a-bae2-2af0afbea621',
			phone_number: '+15555550100',
			postal_code: '00000',
			state: 'UT',
			street_address: '8547 E Arapahoe Rd, Ste 1',
			updated_at: '2025-02-13T18:09:00+00:00',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'merchantsReadMerchantLocation'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.merchantsReadMerchantLocation,
		MXTechnologiesEndpointOutputSchemas.merchantsReadMerchantLocation,
		MXTechnologiesOperationDefinitions.merchantsReadMerchantLocation,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/merchant_locations/{merchant_location_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'merchantsReadMerchantLocation'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.merchantsReadMerchantLocation,
			MXTechnologiesEndpointOutputSchemas.merchantsReadMerchantLocation,
			MXTechnologiesOperationDefinitions.merchantsReadMerchantLocation,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('merchants.listMerchants maps GET /merchants', async () => {
	const input = {};
	const expectedOutput = {
		merchants: [
			{
				created_at: '2025-02-13T18:08:00+00:00',
				guid: 'MCH-7ed79542-884d-2b1b-dd74-501c5cc9d25b',
				logo_updated_at: '2016-10-07T06:00:00+00:00',
				logo_url:
					'https://s3.amazonaws.com/MD_Assets/merchant_logos/comcast.png',
				name: 'MX Test',
				updated_at: '2025-02-13T18:09:00+00:00',
				website_url: 'https://mx.test/',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'merchantsListMerchants'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.merchantsListMerchants,
		MXTechnologiesEndpointOutputSchemas.merchantsListMerchants,
		MXTechnologiesOperationDefinitions.merchantsListMerchants,
	);
	expect(requestMock).toHaveBeenCalledWith('/merchants', testKey, {
		method: 'GET',
		environment: 'integration',
		query: undefined,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'merchantsListMerchants'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.merchantsListMerchants,
			MXTechnologiesEndpointOutputSchemas.merchantsListMerchants,
			MXTechnologiesOperationDefinitions.merchantsListMerchants,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('merchants.readMerchant maps GET /merchants/{merchant_guid}', async () => {
	const input = {
		path: { merchant_guid: 'ID-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		merchant: {
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'MCH-7ed79542-884d-2b1b-dd74-501c5cc9d25b',
			logo_updated_at: '2016-10-07T06:00:00+00:00',
			logo_url: 'https://s3.amazonaws.com/MD_Assets/merchant_logos/comcast.png',
			name: 'MX Test',
			updated_at: '2025-02-13T18:09:00+00:00',
			website_url: 'https://mx.test/',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'merchantsReadMerchant'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.merchantsReadMerchant,
		MXTechnologiesEndpointOutputSchemas.merchantsReadMerchant,
		MXTechnologiesOperationDefinitions.merchantsReadMerchant,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/merchants/{merchant_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'merchantsReadMerchant'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.merchantsReadMerchant,
			MXTechnologiesEndpointOutputSchemas.merchantsReadMerchant,
			MXTechnologiesOperationDefinitions.merchantsReadMerchant,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.enhanceTransactions maps POST /transactions/enhance', async () => {
	const input = {
		body: {
			transactions: [
				{
					amount: 61.11,
					description: 'ubr* pending.uber.com',
					extended_transaction_type: 'partner_transaction_type',
					id: 'ID-123',
					memo: 'Additional-information*on_transaction',
					merchant_category_code: 4121,
					type: 'DEBIT',
				},
			],
		},
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				categorized_by: 13,
				category: 'Paycheck',
				category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
				described_by: 6,
				description: 'Uber',
				extended_transaction_type: 'partner_transaction_type',
				id: 'ID-123',
				is_bill_pay: false,
				is_direct_deposit: false,
				is_expense: false,
				is_fee: false,
				is_income: false,
				is_international: false,
				is_overdraft_fee: false,
				is_payroll_advance: false,
				is_subscription: false,
				memo: 'Additional-information*on_transaction',
				merchant_category_code: 4121,
				merchant_guid: 'MCH-14f25b63-ef47-a38e-b2b6-d02b280b6e4e',
				merchant_location_guid: 'MCL-00024e59-18b5-4d79-b879-2a7896726fea',
				original_description: 'ubr* pending.uber.com',
				top_level_category_guid: 'CAT-9588eaad-90a4-bb5c-66c8-1812503d0db8',
				type: 'DEBIT',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			},
		],
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'transactionsEnhanceTransactions'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.transactionsEnhanceTransactions,
		MXTechnologiesEndpointOutputSchemas.transactionsEnhanceTransactions,
		MXTechnologiesOperationDefinitions.transactionsEnhanceTransactions,
	);
	expect(requestMock).toHaveBeenCalledWith('/transactions/enhance', testKey, {
		method: 'POST',
		environment: 'integration',
		body: input.body,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsEnhanceTransactions'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsEnhanceTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsEnhanceTransactions,
			MXTechnologiesOperationDefinitions.transactionsEnhanceTransactions,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('users.listUsers maps GET /users', async () => {
	const input = {};
	const expectedOutput = {
		users: [
			{
				accepted_terms_and_conditions_at: '2024-01-15T12:00:00.000Z',
				born_on: 792417600,
				credit_score: 720,
				email: 'mx-user@mx.test',
				email_is_verified: true,
				failed_token_login_attempts_count: 0,
				first_name: 'MX',
				gender: 'FEMALE',
				guid: 'USR-d74cb14f-fd0a-449f-991b-e0362a63d9c6',
				has_accepted_terms_and_conditions: true,
				id: 'My-Unique-ID',
				is_disabled: false,
				is_restricted: false,
				last_name: 'User',
				logged_in_at: '2024-01-16T12:00:00.000Z',
				metadata: '{"source":"corsair-test"}',
				phone: '+15555550100',
				postal_code: '00000',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'usersListUsers'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.usersListUsers,
		MXTechnologiesEndpointOutputSchemas.usersListUsers,
		MXTechnologiesOperationDefinitions.usersListUsers,
	);
	expect(requestMock).toHaveBeenCalledWith('/users', testKey, {
		method: 'GET',
		environment: 'integration',
		query: undefined,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'usersListUsers'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.usersListUsers,
			MXTechnologiesEndpointOutputSchemas.usersListUsers,
			MXTechnologiesOperationDefinitions.usersListUsers,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('users.createUser maps POST /users', async () => {
	const input = {
		body: {
			user: {
				email: 'mx-user@mx.test',
				id: 'My-Unique-ID',
				is_disabled: false,
				metadata: '{"source":"corsair-test"}',
			},
		},
	};
	const expectedOutput = {
		user: {
			accepted_terms_and_conditions_at: '2024-01-15T12:00:00.000Z',
			born_on: 792417600,
			credit_score: 720,
			email: 'mx-user@mx.test',
			email_is_verified: true,
			failed_token_login_attempts_count: 0,
			first_name: 'MX',
			gender: 'FEMALE',
			guid: 'USR-d74cb14f-fd0a-449f-991b-e0362a63d9c6',
			has_accepted_terms_and_conditions: true,
			id: 'My-Unique-ID',
			is_disabled: false,
			is_restricted: false,
			last_name: 'User',
			logged_in_at: '2024-01-16T12:00:00.000Z',
			metadata: '{"source":"corsair-test"}',
			phone: '+15555550100',
			postal_code: '00000',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'usersCreateUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.usersCreateUser,
		MXTechnologiesEndpointOutputSchemas.usersCreateUser,
		MXTechnologiesOperationDefinitions.usersCreateUser,
	);
	expect(requestMock).toHaveBeenCalledWith('/users', testKey, {
		method: 'POST',
		environment: 'integration',
		body: input.body,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'usersCreateUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.usersCreateUser,
			MXTechnologiesEndpointOutputSchemas.usersCreateUser,
			MXTechnologiesOperationDefinitions.usersCreateUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('users.readUser maps GET /users/{user_identifier}', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		user: {
			accepted_terms_and_conditions_at: '2024-01-15T12:00:00.000Z',
			born_on: 792417600,
			credit_score: 720,
			email: 'mx-user@mx.test',
			email_is_verified: true,
			failed_token_login_attempts_count: 0,
			first_name: 'MX',
			gender: 'FEMALE',
			guid: 'USR-d74cb14f-fd0a-449f-991b-e0362a63d9c6',
			has_accepted_terms_and_conditions: true,
			id: 'My-Unique-ID',
			is_disabled: false,
			is_restricted: false,
			last_name: 'User',
			logged_in_at: '2024-01-16T12:00:00.000Z',
			metadata: '{"source":"corsair-test"}',
			phone: '+15555550100',
			postal_code: '00000',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'usersReadUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.usersReadUser,
		MXTechnologiesEndpointOutputSchemas.usersReadUser,
		MXTechnologiesOperationDefinitions.usersReadUser,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'usersReadUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.usersReadUser,
			MXTechnologiesEndpointOutputSchemas.usersReadUser,
			MXTechnologiesOperationDefinitions.usersReadUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('users.updateUser maps PUT /users/{user_identifier}', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			user: {
				email: 'mx-user@mx.test',
				id: 'My-Unique-ID',
				is_disabled: false,
				metadata: '{"source":"corsair-test"}',
			},
		},
	};
	const expectedOutput = {
		user: {
			accepted_terms_and_conditions_at: '2024-01-15T12:00:00.000Z',
			born_on: 792417600,
			credit_score: 720,
			email: 'mx-user@mx.test',
			email_is_verified: true,
			failed_token_login_attempts_count: 0,
			first_name: 'MX',
			gender: 'FEMALE',
			guid: 'USR-d74cb14f-fd0a-449f-991b-e0362a63d9c6',
			has_accepted_terms_and_conditions: true,
			id: 'My-Unique-ID',
			is_disabled: false,
			is_restricted: false,
			last_name: 'User',
			logged_in_at: '2024-01-16T12:00:00.000Z',
			metadata: '{"source":"corsair-test"}',
			phone: '+15555550100',
			postal_code: '00000',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'usersUpdateUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.usersUpdateUser,
		MXTechnologiesEndpointOutputSchemas.usersUpdateUser,
		MXTechnologiesOperationDefinitions.usersUpdateUser,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'usersUpdateUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.usersUpdateUser,
			MXTechnologiesEndpointOutputSchemas.usersUpdateUser,
			MXTechnologiesOperationDefinitions.usersUpdateUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('users.deleteUser maps DELETE /users/{user_identifier}', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'usersDeleteUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.usersDeleteUser,
		MXTechnologiesEndpointOutputSchemas.usersDeleteUser,
		MXTechnologiesOperationDefinitions.usersDeleteUser,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'usersDeleteUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.usersDeleteUser,
			MXTechnologiesEndpointOutputSchemas.usersDeleteUser,
			MXTechnologiesOperationDefinitions.usersDeleteUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.listUserAccounts maps GET /users/{user_identifier}/accounts', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		accounts: [
			{
				account_number_display: '0000000000',
				current_balance: 1000,
				subtype: 'CHECKING',
				type: 'CHECKING',
				guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				id: '1040434698',
				name: 'MX Test',
				nickname: 'Swiss Account',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/accounts/ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				metadata: '{"source":"corsair-test"}',
				balances: {
					available_balance: 1000,
					balance: 1000,
					cash_balance: 1000,
					margin_balance: 1000,
					minimum_balance: 100,
					original_balance: 10,
					payoff_balance: 10,
					statement_balance: 1000.5,
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsListUserAccounts'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsListUserAccounts,
		MXTechnologiesEndpointOutputSchemas.accountsListUserAccounts,
		MXTechnologiesOperationDefinitions.accountsListUserAccounts,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/accounts',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsListUserAccounts'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsListUserAccounts,
			MXTechnologiesEndpointOutputSchemas.accountsListUserAccounts,
			MXTechnologiesOperationDefinitions.accountsListUserAccounts,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.createManualAccount maps POST /users/{user_identifier}/accounts', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			account: {
				account_subtype: 'PERSONAL',
				account_type: 'CHECKING',
				apy: 2.35,
				available_balance: 1000,
				balance: 1000,
				currency_code: 'USD',
				interest_rate: 3.25,
				is_business: false,
				is_closed: false,
				is_hidden: false,
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				nickname: 'Swiss Account',
				skip_webhook: true,
			},
		},
	};
	const expectedOutput = {
		account: {
			account_number_display: '0000000000',
			current_balance: 1000,
			subtype: 'CHECKING',
			type: 'CHECKING',
			guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			id: '1040434698',
			name: 'MX Test',
			nickname: 'Swiss Account',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/accounts/ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			metadata: '{"source":"corsair-test"}',
			balances: {
				available_balance: 1000,
				balance: 1000,
				cash_balance: 1000,
				margin_balance: 1000,
				minimum_balance: 100,
				original_balance: 10,
				payoff_balance: 10,
				statement_balance: 1000.5,
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsCreateManualAccount'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsCreateManualAccount,
		MXTechnologiesEndpointOutputSchemas.accountsCreateManualAccount,
		MXTechnologiesOperationDefinitions.accountsCreateManualAccount,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/accounts',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsCreateManualAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsCreateManualAccount,
			MXTechnologiesEndpointOutputSchemas.accountsCreateManualAccount,
			MXTechnologiesOperationDefinitions.accountsCreateManualAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.readAccount maps GET /users/{user_guid}/accounts/{account_guid}', async () => {
	const input = {
		path: {
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		account: {
			account_number_display: '0000000000',
			current_balance: 1000,
			subtype: 'CHECKING',
			type: 'CHECKING',
			guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			id: '1040434698',
			name: 'MX Test',
			nickname: 'Swiss Account',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/accounts/ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			metadata: '{"source":"corsair-test"}',
			balances: {
				available_balance: 1000,
				balance: 1000,
				cash_balance: 1000,
				margin_balance: 1000,
				minimum_balance: 100,
				original_balance: 10,
				payoff_balance: 10,
				statement_balance: 1000.5,
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsReadAccount'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsReadAccount,
		MXTechnologiesEndpointOutputSchemas.accountsReadAccount,
		MXTechnologiesOperationDefinitions.accountsReadAccount,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/accounts/{account_guid}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsReadAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsReadAccount,
			MXTechnologiesEndpointOutputSchemas.accountsReadAccount,
			MXTechnologiesOperationDefinitions.accountsReadAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.deleteManualAccount maps DELETE /users/{user_guid}/accounts/{account_guid}', async () => {
	const input = {
		path: {
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsDeleteManualAccount'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsDeleteManualAccount,
		MXTechnologiesEndpointOutputSchemas.accountsDeleteManualAccount,
		MXTechnologiesOperationDefinitions.accountsDeleteManualAccount,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/accounts/{account_guid}',
		testKey,
		{
			method: 'DELETE',
			environment: 'integration',
			path: input.path,
			headers: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsDeleteManualAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsDeleteManualAccount,
			MXTechnologiesEndpointOutputSchemas.accountsDeleteManualAccount,
			MXTechnologiesOperationDefinitions.accountsDeleteManualAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.listAccountNumbersByAccount maps GET /users/{user_identifier}/accounts/{account_identifier}/account_numbers', async () => {
	const input = {
		path: {
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		account_numbers: [
			{
				guid: 'ACN-8899832e-e5b4-42cd-aa25-bbf1dc889a8f',
				ach: { account_number: '0000000000', routing_number: '000000000' },
				eft: {
					account_number: '0000000000',
					institution_number: '123',
					transit_number: '12345',
				},
				details: {
					loan_guarantor: 'U.S. DEPARTMENT OF EDUCATION (123456)',
					loan_reference_number: '123456789012345',
					passed_validation: true,
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'accountsListAccountNumbersByAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByAccount,
			MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByAccount,
			MXTechnologiesOperationDefinitions.accountsListAccountNumbersByAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/accounts/{account_identifier}/account_numbers',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsListAccountNumbersByAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByAccount,
			MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByAccount,
			MXTechnologiesOperationDefinitions.accountsListAccountNumbersByAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.listAccountNumbersByAccountPerMember maps GET /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/account_numbers', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		account_numbers: [
			{
				guid: 'ACN-8899832e-e5b4-42cd-aa25-bbf1dc889a8f',
				ach: { account_number: '0000000000', routing_number: '000000000' },
				eft: {
					account_number: '0000000000',
					institution_number: '123',
					transit_number: '12345',
				},
				details: {
					loan_guarantor: 'U.S. DEPARTMENT OF EDUCATION (123456)',
					loan_reference_number: '123456789012345',
					passed_validation: true,
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'accountsListAccountNumbersByAccountPerMember'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByAccountPerMember,
			MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByAccountPerMember,
			MXTechnologiesOperationDefinitions.accountsListAccountNumbersByAccountPerMember,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/account_numbers',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsListAccountNumbersByAccountPerMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByAccountPerMember,
			MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByAccountPerMember,
			MXTechnologiesOperationDefinitions.accountsListAccountNumbersByAccountPerMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('categories.listDateRangeCategoryTotalsByAccount maps GET /users/{user_guid}/accounts/{account_guid}/date_range_category_totals', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
		},
		query: { from_date: '', to_date: '' },
	};
	const expectedOutput = {
		date_range_category_totals: [
			{
				category_guid: 'CAT-bf9f3294-4c40-1677-d269-54fbc189faf3',
				end_date: 1466056800,
				start_date: 1459490400,
				total: 155.72,
				user_guid: 'USR-d8843e3e-7153-ce05-db54-fb3241c15d94',
			},
		],
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'categoriesListDateRangeCategoryTotalsByAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.categoriesListDateRangeCategoryTotalsByAccount,
			MXTechnologiesEndpointOutputSchemas.categoriesListDateRangeCategoryTotalsByAccount,
			MXTechnologiesOperationDefinitions.categoriesListDateRangeCategoryTotalsByAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/accounts/{account_guid}/date_range_category_totals',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: input.query,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'categoriesListDateRangeCategoryTotalsByAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.categoriesListDateRangeCategoryTotalsByAccount,
			MXTechnologiesEndpointOutputSchemas.categoriesListDateRangeCategoryTotalsByAccount,
			MXTechnologiesOperationDefinitions.categoriesListDateRangeCategoryTotalsByAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('categories.listCategoryTotalsByUser maps GET /users/{user_guid}/date_range_category_totals', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		query: { from_date: '', to_date: '' },
	};
	const expectedOutput = {
		date_range_category_totals: [
			{
				category_guid: 'CAT-bf9f3294-4c40-1677-d269-54fbc189faf3',
				end_date: 1466056800,
				start_date: 1459490400,
				total: 155.72,
				user_guid: 'USR-d8843e3e-7153-ce05-db54-fb3241c15d94',
			},
		],
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'categoriesListCategoryTotalsByUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.categoriesListCategoryTotalsByUser,
		MXTechnologiesEndpointOutputSchemas.categoriesListCategoryTotalsByUser,
		MXTechnologiesOperationDefinitions.categoriesListCategoryTotalsByUser,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/date_range_category_totals',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: input.query,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'categoriesListCategoryTotalsByUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.categoriesListCategoryTotalsByUser,
			MXTechnologiesEndpointOutputSchemas.categoriesListCategoryTotalsByUser,
			MXTechnologiesOperationDefinitions.categoriesListCategoryTotalsByUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.blockAccount maps PUT /users/{user_guid}/accounts/{account_guid}/block', async () => {
	const input = {
		path: {
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsBlockAccount'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsBlockAccount,
		MXTechnologiesEndpointOutputSchemas.accountsBlockAccount,
		MXTechnologiesOperationDefinitions.accountsBlockAccount,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/accounts/{account_guid}/block',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			headers: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsBlockAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsBlockAccount,
			MXTechnologiesEndpointOutputSchemas.accountsBlockAccount,
			MXTechnologiesOperationDefinitions.accountsBlockAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('insights.listInsightsByAccount maps GET /users/{user_guid}/accounts/{account_guid}/insights', async () => {
	const input = {
		path: {
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		insights: [
			{
				active_at: '2022-01-07T12:00:00Z',
				client_guid: 'CLT-abcd-1234',
				created_at: '2025-02-13T18:08:00+00:00',
				cta_clicked_at: '2022-01-13T18:13:51Z',
				description:
					"Gold's Gym charged you $36.71 more this month than normal. Did you upgrade your service?",
				guid: 'BET-abcd-1234',
				has_associated_accounts: false,
				has_associated_categories: false,
				has_associated_merchants: false,
				has_associated_repeating_transactions: false,
				has_associated_scheduled_payments: false,
				has_associated_transactions: true,
				has_been_displayed: true,
				is_dismissed: false,
				micro_call_to_action: 'Learn more',
				micro_description:
					'Netflix charged you $5.00 more this month than normal.',
				micro_title: 'Price Increase',
				template: 'SubscriptionPriceIncrease',
				title: 'Price increase',
				updated_at: '2025-02-13T18:09:00+00:00',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				user_id: 'u-1234',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'insightsListInsightsByAccount'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.insightsListInsightsByAccount,
		MXTechnologiesEndpointOutputSchemas.insightsListInsightsByAccount,
		MXTechnologiesOperationDefinitions.insightsListInsightsByAccount,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/accounts/{account_guid}/insights',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'insightsListInsightsByAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.insightsListInsightsByAccount,
			MXTechnologiesEndpointOutputSchemas.insightsListInsightsByAccount,
			MXTechnologiesOperationDefinitions.insightsListInsightsByAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.mergeAccounts maps POST /users/{user_guid}/accounts/merge', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			account_guids: [
				'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				'ACT-e1b1e9e7-9436-4720-a1b5-f02373433bd4',
			],
		},
	};
	const expectedOutput = {
		account: {
			account_number: '0000000000',
			account_number_set_by: 1,
			account_ownership: 'INDIVIDUAL',
			annuity_policy_to_date: '2025-12-31',
			annuity_provider: 'Metlife',
			annuity_term_year: 30,
			apr: 1,
			apr_set_by: 1,
			apy: 2.35,
			apy_set_by: 1,
			available_balance: 1000,
			available_balance_set_by: 1,
			available_credit: 4000,
			available_credit_set_by: 1,
			balance: 1000,
			balance_set_by: 1,
			calculated_apr: 19.99,
			cash_balance: 2500,
			cash_balance_set_by: 1,
			cash_surrender_value: 1000,
			cash_surrender_value_set_by: 1,
			created_at: '2025-02-13T18:08:00+00:00',
			credit_limit: 5000,
			credit_limit_set_by: 1,
			currency_code: 'USD',
			currency_code_set_by: 1,
			day_payment_is_due: 14,
			day_payment_is_due_set_by: 1,
			death_benefit: 1000,
			death_benefit_set_by: 1,
			federal_insurance_status: 'INSURED',
			feed_account_number: '0000000000',
			feed_account_subtype: 2,
			feed_account_type: 2,
			feed_apr: 19.99,
			feed_apy: 1.25,
			feed_available_balance: 1000.23,
			feed_balance: 1000.23,
			feed_cash_balance: 50.5,
			feed_cash_surrender_value: 1200,
			feed_credit_limit: 5000,
			feed_currency_code: 'USD',
			feed_day_payment_is_due: 15,
			feed_death_benefit: 100000,
			feed_holdings_value: 3000,
			feed_interest_rate: 3.5,
			feed_is_closed: false,
			feed_last_payment: 200,
			feed_last_payment_at: '2024-01-01T12:00:00.000Z',
			feed_loan_amount: 20000,
			feed_matures_on: '2034-01-15',
			feed_minimum_balance: 100,
			feed_minimum_payment: 35,
			feed_name: 'Savings',
			feed_nickname: 'Savings nickname',
			feed_original_balance: 25000,
			feed_payment_due_at: '2024-02-01T12:00:00.000Z',
			feed_payoff_balance: 18000,
			feed_routing_number: '000000000',
			feed_started_on: '2024-01-15',
			feed_statement_balance: 950,
			feed_total_account_value: 4000,
			guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			holdings_value: 3000,
			holdings_value_set_by: 1,
			id: '1040434698',
			imported_at: '2015-10-13T17:57:37.000Z',
			institution_code: '3af3685e-05d9-7060-359f-008d0755e993',
			institution_guid: 'INS-1572a04c-912b-59bf-5841-332c7dfafaef',
			insured_name: 'Tommy Shelby',
			interest_rate: 3.25,
			interest_rate_set_by: 1,
			is_closed: false,
			is_closed_set_by: 1,
			is_hidden: false,
			is_manual: false,
			last_payment: 100,
			last_payment_at: '2023-07-25T17:14:46Z',
			last_payment_at_set_by: 1,
			last_payment_set_by: 1,
			loan_amount: 1000,
			loan_amount_set_by: 1,
			margin_balance: 1000,
			matures_on: '2015-10-13T17:57:37.000Z',
			matures_on_set_by: 1,
			member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			member_id: 'member123',
			member_is_managed_by_user: false,
			metadata: '{"source":"corsair-test"}',
			minimum_balance: 100,
			minimum_balance_set_by: 1,
			minimum_payment: 10,
			minimum_payment_set_by: 1,
			name: 'MX Test',
			name_set_by: 1,
			nickname: 'My Checking',
			nickname_set_by: 1,
			original_balance: 10,
			original_balance_set_by: 1,
			pay_out_amount: 10,
			payment_due_at: '2015-10-13T17:57:37.000Z',
			payment_due_at_set_by: 1,
			payoff_balance: 10,
			payoff_balance_set_by: 1,
			premium_amount: 1,
			property_type: 'VEHICLE',
			routing_number: '000000000',
			started_on: '2025-10-13T17:57:37.000Z',
			started_on_set_by: 1,
			statement_balance: 1000.5,
			statement_balance_set_by: 1,
			subtype: 'MONEY_MARKET',
			subtype_set_by: 1,
			today_ugl_amount: 1000.5,
			today_ugl_percentage: 6.9,
			total_account_value: 1,
			total_account_value_set_by: 1,
			total_account_value_ugl: 1,
			type: 'CHECKING',
			type_set_by: 1,
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			user_id: 'u-1234',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsMergeAccounts'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsMergeAccounts,
		MXTechnologiesEndpointOutputSchemas.accountsMergeAccounts,
		MXTechnologiesOperationDefinitions.accountsMergeAccounts,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/accounts/merge',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsMergeAccounts'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsMergeAccounts,
			MXTechnologiesEndpointOutputSchemas.accountsMergeAccounts,
			MXTechnologiesOperationDefinitions.accountsMergeAccounts,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.listAccountBalancesByMonth maps GET /users/{user_guid}/accounts/{account_guid}/monthly_account_balances', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
		},
		query: { from_date: '', to_date: '' },
	};
	const expectedOutput = {
		monthly_account_balances: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				balance: 1000,
				month: 1,
				transaction_total: -250.5,
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				year: 2023,
			},
		],
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsListAccountBalancesByMonth'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsListAccountBalancesByMonth,
		MXTechnologiesEndpointOutputSchemas.accountsListAccountBalancesByMonth,
		MXTechnologiesOperationDefinitions.accountsListAccountBalancesByMonth,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/accounts/{account_guid}/monthly_account_balances',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: input.query,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsListAccountBalancesByMonth'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsListAccountBalancesByMonth,
			MXTechnologiesEndpointOutputSchemas.accountsListAccountBalancesByMonth,
			MXTechnologiesOperationDefinitions.accountsListAccountBalancesByMonth,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.listTransactions maps GET /users/{user_identifier}/transactions', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				currency_code: 'USD',
				date: '2024-12-20',
				description: 'MX Technologies Payroll',
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				status: 'POSTED',
				type: 'CREDIT',
				details: {
					check_number: '1001',
					extended_transaction_type: 'partner_transaction_type',
					has_been_split: false,
					has_been_viewed: true,
					is_direct_deposit: false,
					is_expense: true,
					is_fee: false,
					is_flagged: false,
					is_hidden: false,
					is_income: false,
					is_international: false,
					is_managed_by_user: false,
					is_manual: false,
					is_recurring: false,
					is_subscription: false,
					localized_description: 'Cookie Cat Sandwich',
					localized_memo: 'Lunch',
					memo: 'Lunch',
					posted_at: '2024-12-20T12:00:00Z',
					transacted_at: '2024-12-19T12:00:00Z',
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'transactionsListTransactions'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.transactionsListTransactions,
		MXTechnologiesEndpointOutputSchemas.transactionsListTransactions,
		MXTechnologiesOperationDefinitions.transactionsListTransactions,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsListTransactions'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsListTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactions,
			MXTechnologiesOperationDefinitions.transactionsListTransactions,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.listTransactionsByAccount maps GET /users/{user_identifier}/accounts/{account_guid}/transactions', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				currency_code: 'USD',
				date: '2024-12-20',
				description: 'MX Technologies Payroll',
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				status: 'POSTED',
				type: 'CREDIT',
				details: {
					check_number: '1001',
					extended_transaction_type: 'partner_transaction_type',
					has_been_split: false,
					has_been_viewed: true,
					is_direct_deposit: false,
					is_expense: true,
					is_fee: false,
					is_flagged: false,
					is_hidden: false,
					is_income: false,
					is_international: false,
					is_managed_by_user: false,
					is_manual: false,
					is_recurring: false,
					is_subscription: false,
					localized_description: 'Cookie Cat Sandwich',
					localized_memo: 'Lunch',
					memo: 'Lunch',
					posted_at: '2024-12-20T12:00:00Z',
					transacted_at: '2024-12-19T12:00:00Z',
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsListTransactionsByAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByAccount,
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByAccount,
			MXTechnologiesOperationDefinitions.transactionsListTransactionsByAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/accounts/{account_guid}/transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsListTransactionsByAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByAccount,
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByAccount,
			MXTechnologiesOperationDefinitions.transactionsListTransactionsByAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.createManualTransaction maps POST /users/{user_identifier}/accounts/{account_guid}/transactions', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
		},
		body: {
			transaction: {
				amount: 61.11,
				date: '2016-10-06',
				description: 'Whole foods',
				type: 'DEBIT',
				category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
				currency_code: 'USD',
				has_been_viewed: false,
				is_hidden: false,
				is_international: false,
				memo: 'This is a memo',
				metadata: '{"source":"corsair-test"}',
				skip_webhook: true,
			},
		},
	};
	const expectedOutput = {
		transaction: {
			amount: 61.11,
			currency_code: 'USD',
			date: '2024-12-20',
			description: 'MX Technologies Payroll',
			guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			status: 'POSTED',
			type: 'CREDIT',
			details: {
				check_number: '1001',
				extended_transaction_type: 'partner_transaction_type',
				has_been_split: false,
				has_been_viewed: true,
				is_direct_deposit: false,
				is_expense: true,
				is_fee: false,
				is_flagged: false,
				is_hidden: false,
				is_income: false,
				is_international: false,
				is_managed_by_user: false,
				is_manual: false,
				is_recurring: false,
				is_subscription: false,
				localized_description: 'Cookie Cat Sandwich',
				localized_memo: 'Lunch',
				memo: 'Lunch',
				posted_at: '2024-12-20T12:00:00Z',
				transacted_at: '2024-12-19T12:00:00Z',
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsCreateManualTransaction'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsCreateManualTransaction,
			MXTechnologiesEndpointOutputSchemas.transactionsCreateManualTransaction,
			MXTechnologiesOperationDefinitions.transactionsCreateManualTransaction,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/accounts/{account_guid}/transactions',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsCreateManualTransaction'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsCreateManualTransaction,
			MXTechnologiesEndpointOutputSchemas.transactionsCreateManualTransaction,
			MXTechnologiesOperationDefinitions.transactionsCreateManualTransaction,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.listTransactionsByAccountPerMember maps GET /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				currency_code: 'USD',
				date: '2024-12-20',
				description: 'MX Technologies Payroll',
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				status: 'POSTED',
				type: 'CREDIT',
				details: {
					check_number: '1001',
					extended_transaction_type: 'partner_transaction_type',
					has_been_split: false,
					has_been_viewed: true,
					is_direct_deposit: false,
					is_expense: true,
					is_fee: false,
					is_flagged: false,
					is_hidden: false,
					is_income: false,
					is_international: false,
					is_managed_by_user: false,
					is_manual: false,
					is_recurring: false,
					is_subscription: false,
					localized_description: 'Cookie Cat Sandwich',
					localized_memo: 'Lunch',
					memo: 'Lunch',
					posted_at: '2024-12-20T12:00:00Z',
					transacted_at: '2024-12-19T12:00:00Z',
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsListTransactionsByAccountPerMember'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByAccountPerMember,
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByAccountPerMember,
			MXTechnologiesOperationDefinitions.transactionsListTransactionsByAccountPerMember,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsListTransactionsByAccountPerMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByAccountPerMember,
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByAccountPerMember,
			MXTechnologiesOperationDefinitions.transactionsListTransactionsByAccountPerMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('categories.listCategories maps GET /users/{user_guid}/categories', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		categories: [
			{
				created_at: '2025-02-13T18:08:00+00:00',
				guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
				is_default: true,
				is_income: false,
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				parent_guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
				updated_at: '2025-02-13T18:09:00+00:00',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'categoriesListCategories'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.categoriesListCategories,
		MXTechnologiesEndpointOutputSchemas.categoriesListCategories,
		MXTechnologiesOperationDefinitions.categoriesListCategories,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/categories',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'categoriesListCategories'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.categoriesListCategories,
			MXTechnologiesEndpointOutputSchemas.categoriesListCategories,
			MXTechnologiesOperationDefinitions.categoriesListCategories,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('categories.createCategory maps POST /users/{user_guid}/categories', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			category: {
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				parent_guid: 'CAT-aad51b46-d6f7-3da5-fd6e-492328b3023f',
			},
		},
	};
	const expectedOutput = {
		category: {
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
			is_default: true,
			is_income: false,
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			parent_guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
			updated_at: '2025-02-13T18:09:00+00:00',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'categoriesCreateCategory'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.categoriesCreateCategory,
		MXTechnologiesEndpointOutputSchemas.categoriesCreateCategory,
		MXTechnologiesOperationDefinitions.categoriesCreateCategory,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/categories',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'categoriesCreateCategory'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.categoriesCreateCategory,
			MXTechnologiesEndpointOutputSchemas.categoriesCreateCategory,
			MXTechnologiesOperationDefinitions.categoriesCreateCategory,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('categories.listDefaultCategoriesByUser maps GET /users/{user_guid}/categories/default', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		categories: [
			{
				created_at: '2025-02-13T18:08:00+00:00',
				guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
				is_default: true,
				is_income: false,
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				parent_guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
				updated_at: '2025-02-13T18:09:00+00:00',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'categoriesListDefaultCategoriesByUser'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.categoriesListDefaultCategoriesByUser,
			MXTechnologiesEndpointOutputSchemas.categoriesListDefaultCategoriesByUser,
			MXTechnologiesOperationDefinitions.categoriesListDefaultCategoriesByUser,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/categories/default',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'categoriesListDefaultCategoriesByUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.categoriesListDefaultCategoriesByUser,
			MXTechnologiesEndpointOutputSchemas.categoriesListDefaultCategoriesByUser,
			MXTechnologiesOperationDefinitions.categoriesListDefaultCategoriesByUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('categories.readCategory maps GET /users/{user_guid}/categories/{category_guid}', async () => {
	const input = {
		path: {
			category_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		category: {
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
			is_default: true,
			is_income: false,
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			parent_guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
			updated_at: '2025-02-13T18:09:00+00:00',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'categoriesReadCategory'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.categoriesReadCategory,
		MXTechnologiesEndpointOutputSchemas.categoriesReadCategory,
		MXTechnologiesOperationDefinitions.categoriesReadCategory,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/categories/{category_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'categoriesReadCategory'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.categoriesReadCategory,
			MXTechnologiesEndpointOutputSchemas.categoriesReadCategory,
			MXTechnologiesOperationDefinitions.categoriesReadCategory,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('categories.updateCategory maps PUT /users/{user_guid}/categories/{category_guid}', async () => {
	const input = {
		path: {
			category_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
		body: {
			category: { metadata: '{"source":"corsair-test"}', name: 'MX Test' },
		},
	};
	const expectedOutput = {
		category: {
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
			is_default: true,
			is_income: false,
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			parent_guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
			updated_at: '2025-02-13T18:09:00+00:00',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'categoriesUpdateCategory'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.categoriesUpdateCategory,
		MXTechnologiesEndpointOutputSchemas.categoriesUpdateCategory,
		MXTechnologiesOperationDefinitions.categoriesUpdateCategory,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/categories/{category_guid}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'categoriesUpdateCategory'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.categoriesUpdateCategory,
			MXTechnologiesEndpointOutputSchemas.categoriesUpdateCategory,
			MXTechnologiesOperationDefinitions.categoriesUpdateCategory,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('categories.deleteCategory maps DELETE /users/{user_guid}/categories/{category_guid}', async () => {
	const input = {
		path: {
			category_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'categoriesDeleteCategory'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.categoriesDeleteCategory,
		MXTechnologiesEndpointOutputSchemas.categoriesDeleteCategory,
		MXTechnologiesOperationDefinitions.categoriesDeleteCategory,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/categories/{category_guid}',
		testKey,
		{
			method: 'DELETE',
			environment: 'integration',
			path: input.path,
			headers: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'categoriesDeleteCategory'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.categoriesDeleteCategory,
			MXTechnologiesEndpointOutputSchemas.categoriesDeleteCategory,
			MXTechnologiesOperationDefinitions.categoriesDeleteCategory,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('insights.listInsightsUser maps GET /users/{user_guid}/insights', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		insights: [
			{
				active_at: '2022-01-07T12:00:00Z',
				client_guid: 'CLT-abcd-1234',
				created_at: '2025-02-13T18:08:00+00:00',
				cta_clicked_at: '2022-01-13T18:13:51Z',
				description:
					"Gold's Gym charged you $36.71 more this month than normal. Did you upgrade your service?",
				guid: 'BET-abcd-1234',
				has_associated_accounts: false,
				has_associated_categories: false,
				has_associated_merchants: false,
				has_associated_repeating_transactions: false,
				has_associated_scheduled_payments: false,
				has_associated_transactions: true,
				has_been_displayed: true,
				is_dismissed: false,
				micro_call_to_action: 'Learn more',
				micro_description:
					'Netflix charged you $5.00 more this month than normal.',
				micro_title: 'Price Increase',
				template: 'SubscriptionPriceIncrease',
				title: 'Price increase',
				updated_at: '2025-02-13T18:09:00+00:00',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				user_id: 'u-1234',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'insightsListInsightsUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.insightsListInsightsUser,
		MXTechnologiesEndpointOutputSchemas.insightsListInsightsUser,
		MXTechnologiesOperationDefinitions.insightsListInsightsUser,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/insights',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'insightsListInsightsUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.insightsListInsightsUser,
			MXTechnologiesEndpointOutputSchemas.insightsListInsightsUser,
			MXTechnologiesOperationDefinitions.insightsListInsightsUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('insights.listCategoriesInsight maps GET /users/{user_guid}/insights/{insight_guid}/categories', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			insight_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		categories: [
			{
				created_at: '2025-02-13T18:08:00+00:00',
				guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
				is_default: true,
				is_income: false,
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				parent_guid: 'CAT-7829f71c-2e8c-afa5-2f55-fa3634b89874',
				updated_at: '2025-02-13T18:09:00+00:00',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'insightsListCategoriesInsight'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.insightsListCategoriesInsight,
		MXTechnologiesEndpointOutputSchemas.insightsListCategoriesInsight,
		MXTechnologiesOperationDefinitions.insightsListCategoriesInsight,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/insights/{insight_guid}/categories',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'insightsListCategoriesInsight'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.insightsListCategoriesInsight,
			MXTechnologiesEndpointOutputSchemas.insightsListCategoriesInsight,
			MXTechnologiesOperationDefinitions.insightsListCategoriesInsight,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('insights.listAccountsInsight maps GET /users/{user_guid}/insights/{insight_guid}/accounts', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			insight_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		accounts: [
			{
				account_number: '0000000000',
				account_number_set_by: 1,
				account_ownership: 'INDIVIDUAL',
				annuity_policy_to_date: '2025-12-31',
				annuity_provider: 'Metlife',
				annuity_term_year: 30,
				apr: 1,
				apr_set_by: 1,
				apy: 2.35,
				apy_set_by: 1,
				available_balance: 1000,
				available_balance_set_by: 1,
				available_credit: 4000,
				available_credit_set_by: 1,
				balance: 1000,
				balance_set_by: 1,
				calculated_apr: 19.99,
				cash_balance: 2500,
				cash_balance_set_by: 1,
				cash_surrender_value: 1000,
				cash_surrender_value_set_by: 1,
				created_at: '2025-02-13T18:08:00+00:00',
				credit_limit: 5000,
				credit_limit_set_by: 1,
				currency_code: 'USD',
				currency_code_set_by: 1,
				day_payment_is_due: 14,
				day_payment_is_due_set_by: 1,
				death_benefit: 1000,
				death_benefit_set_by: 1,
				federal_insurance_status: 'INSURED',
				feed_account_number: '0000000000',
				feed_account_subtype: 2,
				feed_account_type: 2,
				feed_apr: 19.99,
				feed_apy: 1.25,
				feed_available_balance: 1000.23,
				feed_balance: 1000.23,
				feed_cash_balance: 50.5,
				feed_cash_surrender_value: 1200,
				feed_credit_limit: 5000,
				feed_currency_code: 'USD',
				feed_day_payment_is_due: 15,
				feed_death_benefit: 100000,
				feed_holdings_value: 3000,
				feed_interest_rate: 3.5,
				feed_is_closed: false,
				feed_last_payment: 200,
				feed_last_payment_at: '2024-01-01T12:00:00.000Z',
				feed_loan_amount: 20000,
				feed_matures_on: '2034-01-15',
				feed_minimum_balance: 100,
				feed_minimum_payment: 35,
				feed_name: 'Savings',
				feed_nickname: 'Savings nickname',
				feed_original_balance: 25000,
				feed_payment_due_at: '2024-02-01T12:00:00.000Z',
				feed_payoff_balance: 18000,
				feed_routing_number: '000000000',
				feed_started_on: '2024-01-15',
				feed_statement_balance: 950,
				feed_total_account_value: 4000,
				guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				holdings_value: 3000,
				holdings_value_set_by: 1,
				id: '1040434698',
				imported_at: '2015-10-13T17:57:37.000Z',
				institution_code: '3af3685e-05d9-7060-359f-008d0755e993',
				institution_guid: 'INS-1572a04c-912b-59bf-5841-332c7dfafaef',
				insured_name: 'Tommy Shelby',
				interest_rate: 3.25,
				interest_rate_set_by: 1,
				is_closed: false,
				is_closed_set_by: 1,
				is_hidden: false,
				is_manual: false,
				last_payment: 100,
				last_payment_at: '2023-07-25T17:14:46Z',
				last_payment_at_set_by: 1,
				last_payment_set_by: 1,
				loan_amount: 1000,
				loan_amount_set_by: 1,
				margin_balance: 1000,
				matures_on: '2015-10-13T17:57:37.000Z',
				matures_on_set_by: 1,
				member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				member_id: 'member123',
				member_is_managed_by_user: false,
				metadata: '{"source":"corsair-test"}',
				minimum_balance: 100,
				minimum_balance_set_by: 1,
				minimum_payment: 10,
				minimum_payment_set_by: 1,
				name: 'MX Test',
				name_set_by: 1,
				nickname: 'My Checking',
				nickname_set_by: 1,
				original_balance: 10,
				original_balance_set_by: 1,
				pay_out_amount: 10,
				payment_due_at: '2015-10-13T17:57:37.000Z',
				payment_due_at_set_by: 1,
				payoff_balance: 10,
				payoff_balance_set_by: 1,
				premium_amount: 1,
				property_type: 'VEHICLE',
				routing_number: '000000000',
				started_on: '2025-10-13T17:57:37.000Z',
				started_on_set_by: 1,
				statement_balance: 1000.5,
				statement_balance_set_by: 1,
				subtype: 'MONEY_MARKET',
				subtype_set_by: 1,
				today_ugl_amount: 1000.5,
				today_ugl_percentage: 6.9,
				total_account_value: 1,
				total_account_value_set_by: 1,
				total_account_value_ugl: 1,
				type: 'CHECKING',
				type_set_by: 1,
				updated_at: '2025-02-13T18:09:00+00:00',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				user_id: 'u-1234',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'insightsListAccountsInsight'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.insightsListAccountsInsight,
		MXTechnologiesEndpointOutputSchemas.insightsListAccountsInsight,
		MXTechnologiesOperationDefinitions.insightsListAccountsInsight,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/insights/{insight_guid}/accounts',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'insightsListAccountsInsight'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.insightsListAccountsInsight,
			MXTechnologiesEndpointOutputSchemas.insightsListAccountsInsight,
			MXTechnologiesOperationDefinitions.insightsListAccountsInsight,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('insights.listMerchantsInsight maps GET /users/{user_guid}/insights/{insight_guid}/merchants', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			insight_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		merchants: [
			{
				created_at: '2025-02-13T18:08:00+00:00',
				guid: 'MCH-7ed79542-884d-2b1b-dd74-501c5cc9d25b',
				logo_updated_at: '2016-10-07T06:00:00+00:00',
				logo_url:
					'https://s3.amazonaws.com/MD_Assets/merchant_logos/comcast.png',
				name: 'MX Test',
				updated_at: '2025-02-13T18:09:00+00:00',
				website_url: 'https://mx.test/',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'insightsListMerchantsInsight'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.insightsListMerchantsInsight,
		MXTechnologiesEndpointOutputSchemas.insightsListMerchantsInsight,
		MXTechnologiesOperationDefinitions.insightsListMerchantsInsight,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/insights/{insight_guid}/merchants',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'insightsListMerchantsInsight'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.insightsListMerchantsInsight,
			MXTechnologiesEndpointOutputSchemas.insightsListMerchantsInsight,
			MXTechnologiesOperationDefinitions.insightsListMerchantsInsight,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('insights.listRepeatingTransactionsInsight maps GET /users/{user_identifier}/insights/{insight_guid}/repeating_transactions', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			insight_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		repeating_transactions: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				amount: 61.11,
				description: 'Dominion Energy',
				guid: 'RPT-a2264e1a-d2e6-41d9-88d2-2cfdf1143959',
				member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				merchant_guid: 'MCH-1b5d7e4d-fa29-95d1-fd0f-540b6f17d986',
				last_posted_date: '2024-12-09',
				predicted_occurs_on: '2025-01-09',
				recurrence_type: 'EVERY_MONTH',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				repeating_transaction_type: 'BILL',
				transaction_type: 'DEBIT',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'insightsListRepeatingTransactionsInsight'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.insightsListRepeatingTransactionsInsight,
			MXTechnologiesEndpointOutputSchemas.insightsListRepeatingTransactionsInsight,
			MXTechnologiesOperationDefinitions.insightsListRepeatingTransactionsInsight,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/insights/{insight_guid}/repeating_transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'insightsListRepeatingTransactionsInsight'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.insightsListRepeatingTransactionsInsight,
			MXTechnologiesEndpointOutputSchemas.insightsListRepeatingTransactionsInsight,
			MXTechnologiesOperationDefinitions.insightsListRepeatingTransactionsInsight,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('insights.listTransactionsInsight maps GET /users/{user_guid}/insights/{insight_guid}/transactions', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			insight_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		transactions: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				account_id: 'account123',
				amount: 61.11,
				amount_set_by: 1,
				category: 'Paycheck',
				category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
				category_set_by: 1,
				check_number_string: null,
				classification: { guid: '', parent_class: '' },
				created_at: '2025-02-13T18:08:00+00:00',
				currency_code: 'USD',
				currency_code_set_by: 1,
				date: '2024-12-20',
				date_set_by: 1,
				description: 'MX Technologies Payroll',
				description_set_by: 1,
				extended_transaction_type: null,
				feed_amount: 1,
				feed_currency_code: '',
				feed_description: '',
				feed_is_international: false,
				feed_latitude: 1,
				feed_longitude: 1,
				feed_memo: '',
				feed_posted_at: '',
				feed_status: 1,
				feed_transacted_at: '',
				feed_transaction_type: 1,
				geolocation: {
					city: 'Test City',
					country: '',
					postal_code: '00000',
					state: 'UT',
				},
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				has_been_split: false,
				has_been_viewed: false,
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				is_bill_pay: false,
				is_direct_deposit: false,
				is_expense: false,
				is_fee: false,
				is_flagged: false,
				is_hidden: false,
				is_income: true,
				is_international: false,
				is_international_set_by: 1,
				is_manual: false,
				is_overdraft_fee: false,
				is_payroll_advance: false,
				is_recurring: null,
				is_subscription: false,
				latitude: null,
				latitude_set_by: 1,
				localized_description: 'This is a localized_description',
				localized_memo: 'This is a localized_memo',
				longitude: null,
				longitude_set_by: 1,
				member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				member_is_managed_by_user: true,
				memo: 'Transactions',
				memo_set_by: 1,
				merchant: { guid: '', logo_url: '', name: 'MX Test', website_url: '' },
				merchant_category_code: null,
				merchant_guid: 'MCH-8cc3b01a-1c52-47d4-970d-30f8ee5566f1',
				merchant_location_guid: null,
				metadata: '{"source":"corsair-test"}',
				original_description: 'MX TECHNOLOGIES PAYMENT',
				parent_guid: '',
				posted_at: '2024-12-20T12:00:00Z',
				posted_at_set_by: 1,
				repeating_transaction: {
					guid: '',
					recurrence_type: '',
					repeating_transaction_type: '',
				},
				scheduled_payment_guid: '',
				status: 'POSTED',
				status_set_by: 1,
				top_level_category: 'Income',
				top_level_category_guid: '',
				transacted_at: '2024-12-20T12:00:00Z',
				transacted_at_set_by: 1,
				transaction_type: 1,
				transaction_type_set_by: 1,
				type: 'CREDIT',
				updated_at: '2025-02-13T18:09:00+00:00',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				user_id: 'u-1234',
				user_transaction_rule_guid: '',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'insightsListTransactionsInsight'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.insightsListTransactionsInsight,
		MXTechnologiesEndpointOutputSchemas.insightsListTransactionsInsight,
		MXTechnologiesOperationDefinitions.insightsListTransactionsInsight,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/insights/{insight_guid}/transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'insightsListTransactionsInsight'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.insightsListTransactionsInsight,
			MXTechnologiesEndpointOutputSchemas.insightsListTransactionsInsight,
			MXTechnologiesOperationDefinitions.insightsListTransactionsInsight,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('insights.readInsightUser maps GET /users/{user_guid}/insights/{insight_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			insight_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		insight: {
			active_at: '2022-01-07T12:00:00Z',
			client_guid: 'CLT-abcd-1234',
			created_at: '2025-02-13T18:08:00+00:00',
			cta_clicked_at: '2022-01-13T18:13:51Z',
			description:
				"Gold's Gym charged you $36.71 more this month than normal. Did you upgrade your service?",
			guid: 'BET-abcd-1234',
			has_associated_accounts: false,
			has_associated_categories: false,
			has_associated_merchants: false,
			has_associated_repeating_transactions: false,
			has_associated_scheduled_payments: false,
			has_associated_transactions: true,
			has_been_displayed: true,
			is_dismissed: false,
			micro_call_to_action: 'Learn more',
			micro_description:
				'Netflix charged you $5.00 more this month than normal.',
			micro_title: 'Price Increase',
			template: 'SubscriptionPriceIncrease',
			title: 'Price increase',
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			user_id: 'u-1234',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'insightsReadInsightUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.insightsReadInsightUser,
		MXTechnologiesEndpointOutputSchemas.insightsReadInsightUser,
		MXTechnologiesOperationDefinitions.insightsReadInsightUser,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/insights/{insight_guid}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'insightsReadInsightUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.insightsReadInsightUser,
			MXTechnologiesEndpointOutputSchemas.insightsReadInsightUser,
			MXTechnologiesOperationDefinitions.insightsReadInsightUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('insights.updateInsight maps PUT /users/{user_guid}/insights/{insight_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			insight_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
		body: {
			insight: {
				cta_clicked_at: '2022-01-13',
				has_been_displayed: false,
				is_dismissed: false,
			},
		},
	};
	const expectedOutput = {
		insight: {
			active_at: '2022-01-07T12:00:00Z',
			client_guid: 'CLT-abcd-1234',
			created_at: '2025-02-13T18:08:00+00:00',
			cta_clicked_at: '2022-01-13T18:13:51Z',
			description:
				"Gold's Gym charged you $36.71 more this month than normal. Did you upgrade your service?",
			guid: 'BET-abcd-1234',
			has_associated_accounts: false,
			has_associated_categories: false,
			has_associated_merchants: false,
			has_associated_repeating_transactions: false,
			has_associated_scheduled_payments: false,
			has_associated_transactions: true,
			has_been_displayed: true,
			is_dismissed: false,
			micro_call_to_action: 'Learn more',
			micro_description:
				'Netflix charged you $5.00 more this month than normal.',
			micro_title: 'Price Increase',
			template: 'SubscriptionPriceIncrease',
			title: 'Price increase',
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			user_id: 'u-1234',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'insightsUpdateInsight'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.insightsUpdateInsight,
		MXTechnologiesEndpointOutputSchemas.insightsUpdateInsight,
		MXTechnologiesOperationDefinitions.insightsUpdateInsight,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/insights/{insight_guid}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'insightsUpdateInsight'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.insightsUpdateInsight,
			MXTechnologiesEndpointOutputSchemas.insightsUpdateInsight,
			MXTechnologiesOperationDefinitions.insightsUpdateInsight,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.listMembers maps GET /users/{user_identifier}/members', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		members: [
			{
				guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				id: 'unique_id',
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersListMembers'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersListMembers,
		MXTechnologiesEndpointOutputSchemas.membersListMembers,
		MXTechnologiesOperationDefinitions.membersListMembers,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersListMembers'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersListMembers,
			MXTechnologiesEndpointOutputSchemas.membersListMembers,
			MXTechnologiesOperationDefinitions.membersListMembers,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.createMember maps POST /users/{user_identifier}/members', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			data_request: { products: ['transactions'] },
			member: {
				background_aggregation_is_disabled: false,
				credentials: [
					{
						guid: 'CRD-27d0edb8-1d50-5b90-bcbc-be270ca42b9f',
						value: 'test-credential',
					},
				],
				id: 'unique_id',
				institution_code: 'mxbank',
				is_oauth: false,
				metadata: '{"source":"corsair-test"}',
				use_cases: ['PFM'],
			},
		},
	};
	const expectedOutput = {
		member: {
			guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			id: 'unique_id',
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersCreateMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersCreateMember,
		MXTechnologiesEndpointOutputSchemas.membersCreateMember,
		MXTechnologiesOperationDefinitions.membersCreateMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersCreateMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersCreateMember,
			MXTechnologiesEndpointOutputSchemas.membersCreateMember,
			MXTechnologiesOperationDefinitions.membersCreateMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.readMember maps GET /users/{user_identifier}/members/{member_identifier}', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		member: {
			guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			id: 'unique_id',
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersReadMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersReadMember,
		MXTechnologiesEndpointOutputSchemas.membersReadMember,
		MXTechnologiesOperationDefinitions.membersReadMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			headers: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersReadMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersReadMember,
			MXTechnologiesEndpointOutputSchemas.membersReadMember,
			MXTechnologiesOperationDefinitions.membersReadMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.updateMember maps PUT /users/{user_identifier}/members/{member_identifier}', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
		body: {
			member: {
				background_aggregation_is_disabled: false,
				credentials: [
					{
						guid: 'CRD-27d0edb8-1d50-5b90-bcbc-be270ca42b9f',
						value: 'test-credential',
					},
				],
				id: 'unique_id',
				metadata: '{"source":"corsair-test"}',
				use_cases: ['PFM'],
			},
		},
	};
	const expectedOutput = {
		member: {
			guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			id: 'unique_id',
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersUpdateMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersUpdateMember,
		MXTechnologiesEndpointOutputSchemas.membersUpdateMember,
		MXTechnologiesOperationDefinitions.membersUpdateMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersUpdateMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersUpdateMember,
			MXTechnologiesEndpointOutputSchemas.membersUpdateMember,
			MXTechnologiesOperationDefinitions.membersUpdateMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.deleteMember maps DELETE /users/{user_identifier}/members/{member_identifier}', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersDeleteMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersDeleteMember,
		MXTechnologiesEndpointOutputSchemas.membersDeleteMember,
		MXTechnologiesOperationDefinitions.membersDeleteMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersDeleteMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersDeleteMember,
			MXTechnologiesEndpointOutputSchemas.membersDeleteMember,
			MXTechnologiesOperationDefinitions.membersDeleteMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.listAccountNumbersByMember maps GET /users/{user_guid}/members/{member_guid}/account_numbers', async () => {
	const input = {
		path: {
			member_guid: 'MBR-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		account_numbers: [
			{
				guid: 'ACN-8899832e-e5b4-42cd-aa25-bbf1dc889a8f',
				ach: { account_number: '0000000000', routing_number: '000000000' },
				eft: {
					account_number: '0000000000',
					institution_number: '123',
					transit_number: '12345',
				},
				details: {
					loan_guarantor: 'U.S. DEPARTMENT OF EDUCATION (123456)',
					loan_reference_number: '123456789012345',
					passed_validation: true,
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsListAccountNumbersByMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByMember,
		MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByMember,
		MXTechnologiesOperationDefinitions.accountsListAccountNumbersByMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/members/{member_guid}/account_numbers',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsListAccountNumbersByMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByMember,
			MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByMember,
			MXTechnologiesOperationDefinitions.accountsListAccountNumbersByMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.listAccountOwnersByMember maps GET /users/{user_identifier}/members/{member_identifier}/account_owners', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		account_owners: [
			{
				guid: 'ACO-63dc7714-6fc0-4aa2-a069-c06cdccd1af9',
				names: [{ name: 'MX Test', first_name: 'MX', last_name: 'User' }],
				addresses: [
					{
						street: '3541 Adrian Street',
						city: 'Test City',
						state: 'UT',
						postal_code: '00000',
					},
				],
				phone_numbers: [{ phone: '+15555550100' }],
				emails: [{ email: 'mx-user@mx.test' }],
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsListAccountOwnersByMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsListAccountOwnersByMember,
		MXTechnologiesEndpointOutputSchemas.accountsListAccountOwnersByMember,
		MXTechnologiesOperationDefinitions.accountsListAccountOwnersByMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/account_owners',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsListAccountOwnersByMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsListAccountOwnersByMember,
			MXTechnologiesEndpointOutputSchemas.accountsListAccountOwnersByMember,
			MXTechnologiesOperationDefinitions.accountsListAccountOwnersByMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.accountVerification maps POST /users/{user_identifier}/members/{member_identifier}/account_verification', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		member_status: {
			status: 'CONNECTED',
			error: {
				error_type: 'MEMBER',
				error_code: 'REQUEST_FAILED',
				error_message:
					'There was an error attempting to process your request. The Member was created but we were unable to fulfill the data request.',
				user_message:
					"We're having trouble connecting right now. Please try again later.",
				locale: 'en',
			},
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/status',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersAccountVerification'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersAccountVerification,
		MXTechnologiesEndpointOutputSchemas.membersAccountVerification,
		MXTechnologiesOperationDefinitions.membersAccountVerification,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/account_verification',
		testKey,
		{ method: 'POST', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersAccountVerification'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersAccountVerification,
			MXTechnologiesEndpointOutputSchemas.membersAccountVerification,
			MXTechnologiesOperationDefinitions.membersAccountVerification,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('identityMatch.createIdentityMatch maps POST /users/{user_identifier}/members/{member_identifier}/identity_match', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
		},
		body: {
			name: {
				first: 'MX',
				middle: 'T',
				last: 'User',
				company: 'Acme Corporation',
			},
			address: {
				line_1: '1 MX Test Way',
				line_2: 'Suite 1',
				line_3: 'Suite 1',
				city: 'Test City',
				region: 'UT',
				postal_code: '00000',
				country: 'US',
			},
			email: 'mx-user@mx.test',
			phone_number: '+15555550100',
		},
	};
	const expectedOutput = {
		identity_match: {
			composite_confidence_score: 0.92,
			individual_scores: {
				name_score: 0.95,
				address_score: 0.9,
				email_score: 0.98,
				phone_score: 0.85,
			},
			member: {
				guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				id: 'unique_id',
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			},
			user: {
				guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
				id: 'unique_id',
				metadata: '{"source":"corsair-test"}',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'identityMatchCreateIdentityMatch'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.identityMatchCreateIdentityMatch,
		MXTechnologiesEndpointOutputSchemas.identityMatchCreateIdentityMatch,
		MXTechnologiesOperationDefinitions.identityMatchCreateIdentityMatch,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/identity_match',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'identityMatchCreateIdentityMatch'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.identityMatchCreateIdentityMatch,
			MXTechnologiesEndpointOutputSchemas.identityMatchCreateIdentityMatch,
			MXTechnologiesOperationDefinitions.identityMatchCreateIdentityMatch,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.listMemberAccounts maps GET /users/{user_identifier}/members/{member_identifier}/accounts', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		accounts: [
			{
				account_number_display: '0000000000',
				current_balance: 1000,
				subtype: 'CHECKING',
				type: 'CHECKING',
				guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				id: '1040434698',
				name: 'MX Test',
				nickname: 'Swiss Account',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/accounts/ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				metadata: '{"source":"corsair-test"}',
				balances: {
					available_balance: 1000,
					balance: 1000,
					cash_balance: 1000,
					margin_balance: 1000,
					minimum_balance: 100,
					original_balance: 10,
					payoff_balance: 10,
					statement_balance: 1000.5,
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsListMemberAccounts'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsListMemberAccounts,
		MXTechnologiesEndpointOutputSchemas.accountsListMemberAccounts,
		MXTechnologiesOperationDefinitions.accountsListMemberAccounts,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/accounts',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsListMemberAccounts'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsListMemberAccounts,
			MXTechnologiesEndpointOutputSchemas.accountsListMemberAccounts,
			MXTechnologiesOperationDefinitions.accountsListMemberAccounts,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.readAccountByMember maps GET /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}', async () => {
	const input = {
		path: {
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		account: {
			account_number_display: '0000000000',
			current_balance: 1000,
			subtype: 'CHECKING',
			type: 'CHECKING',
			guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			id: '1040434698',
			name: 'MX Test',
			nickname: 'Swiss Account',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/accounts/ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			metadata: '{"source":"corsair-test"}',
			balances: {
				available_balance: 1000,
				balance: 1000,
				cash_balance: 1000,
				margin_balance: 1000,
				minimum_balance: 100,
				original_balance: 10,
				payoff_balance: 10,
				statement_balance: 1000.5,
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsReadAccountByMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsReadAccountByMember,
		MXTechnologiesEndpointOutputSchemas.accountsReadAccountByMember,
		MXTechnologiesOperationDefinitions.accountsReadAccountByMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsReadAccountByMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsReadAccountByMember,
			MXTechnologiesEndpointOutputSchemas.accountsReadAccountByMember,
			MXTechnologiesOperationDefinitions.accountsReadAccountByMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('accounts.updateAccountByMember maps PUT /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}', async () => {
	const input = {
		path: {
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
		body: {
			account: {
				account_subtype: 'PERSONAL',
				account_type: 'CHECKING',
				apy: 2.35,
				available_balance: 1000,
				balance: 1000,
				currency_code: 'USD',
				interest_rate: 1,
				is_business: false,
				is_closed: false,
				is_hidden: false,
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				nickname: 'Swiss Account',
				skip_webhook: true,
			},
		},
	};
	const expectedOutput = {
		account: {
			account_number_display: '0000000000',
			current_balance: 1000,
			subtype: 'CHECKING',
			type: 'CHECKING',
			guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			id: '1040434698',
			name: 'MX Test',
			nickname: 'Swiss Account',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/accounts/ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			metadata: '{"source":"corsair-test"}',
			balances: {
				available_balance: 1000,
				balance: 1000,
				cash_balance: 1000,
				margin_balance: 1000,
				minimum_balance: 100,
				original_balance: 10,
				payoff_balance: 10,
				statement_balance: 1000.5,
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'accountsUpdateAccountByMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.accountsUpdateAccountByMember,
		MXTechnologiesEndpointOutputSchemas.accountsUpdateAccountByMember,
		MXTechnologiesOperationDefinitions.accountsUpdateAccountByMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'accountsUpdateAccountByMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.accountsUpdateAccountByMember,
			MXTechnologiesEndpointOutputSchemas.accountsUpdateAccountByMember,
			MXTechnologiesOperationDefinitions.accountsUpdateAccountByMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.aggregateAccountBalances maps POST /users/{user_identifier}/members/{member_identifier}/balance', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		member_status: {
			status: 'CONNECTED',
			error: {
				error_type: 'MEMBER',
				error_code: 'REQUEST_FAILED',
				error_message:
					'There was an error attempting to process your request. The Member was created but we were unable to fulfill the data request.',
				user_message:
					"We're having trouble connecting right now. Please try again later.",
				locale: 'en',
			},
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/status',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersAggregateAccountBalances'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersAggregateAccountBalances,
		MXTechnologiesEndpointOutputSchemas.membersAggregateAccountBalances,
		MXTechnologiesOperationDefinitions.membersAggregateAccountBalances,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/balance',
		testKey,
		{ method: 'POST', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersAggregateAccountBalances'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersAggregateAccountBalances,
			MXTechnologiesEndpointOutputSchemas.membersAggregateAccountBalances,
			MXTechnologiesOperationDefinitions.membersAggregateAccountBalances,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.listMemberChallenges maps GET /users/{user_identifier}/members/{member_identifier}/challenges', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		challenges: [
			{
				field_name: 'Who is this guy?',
				guid: 'CRD-ce76d2e3-86bd-ec4a-ec52-eb53b5194bf5',
				label: 'Who is this guy?',
				type: 'IMAGE_DATA',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersListMemberChallenges'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersListMemberChallenges,
		MXTechnologiesEndpointOutputSchemas.membersListMemberChallenges,
		MXTechnologiesOperationDefinitions.membersListMemberChallenges,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/challenges',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersListMemberChallenges'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersListMemberChallenges,
			MXTechnologiesEndpointOutputSchemas.membersListMemberChallenges,
			MXTechnologiesOperationDefinitions.membersListMemberChallenges,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.listMemberCredentials maps GET /users/{user_identifier}/members/{member_identifier}/credentials', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		credentials: [
			{
				answer_field_type: '',
				created_at: '',
				display_name: '',
				display_order: 1,
				editable: false,
				escaped: false,
				field_name: 'LOGIN',
				field_type: 'TEXT',
				guid: 'CRD-1ec152cd-e628-e81a-e852-d1e7104624da',
				institution_guid: '',
				label: 'Username',
				max_length: 1,
				meta_data: '',
				mfa: false,
				optional: false,
				optional_mfa: false,
				size: 1,
				type: 'TEXT',
				updated_at: '',
				value_identifier: '',
				value_mask: '',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersListMemberCredentials'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersListMemberCredentials,
		MXTechnologiesEndpointOutputSchemas.membersListMemberCredentials,
		MXTechnologiesOperationDefinitions.membersListMemberCredentials,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/credentials',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersListMemberCredentials'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersListMemberCredentials,
			MXTechnologiesEndpointOutputSchemas.membersListMemberCredentials,
			MXTechnologiesOperationDefinitions.membersListMemberCredentials,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('investmentHoldings.listHoldingsByMember maps GET /users/{user_guid}/members/{member_guid}/investment_holdings', async () => {
	const input = {
		path: {
			member_guid: 'MBR-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		investment_holdings: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				cost_basis: 827,
				coupon_yield: 3.5,
				created_at: '2025-02-13T18:08:00+00:00',
				currency_code: 'USD',
				current_price: 15,
				current_price_as_of: '2023-11-06T00:00:00Z',
				daily_change: 2.5,
				description: 'Guggenheim Defensive Equity ETF',
				expiration: null,
				face_value: 1000,
				frequency: 'ANNUALLY',
				guid: 'HOL-d65683e8-9eab-26bb-bcfd-ced159c9abe2',
				holding_type: 'MUTUAL_FUND',
				issue_date: '2015-08-15',
				market_value: 989.5,
				maturity_date: null,
				member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				percentage_change: 0.2,
				purchase_price: 26.3,
				put_or_call: null,
				quantity: 2,
				rate: null,
				strike_price: null,
				symbol: 'DEF',
				term: 12,
				term_unit: null,
				today_ugl_amount: 200,
				today_ugl_percentage: 0.27,
				total_ugl_amount: 20000,
				total_ugl_percentage: 26.67,
				unvested_quantity: null,
				unvested_value: null,
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				vested_quantity: null,
				vested_value: null,
				vesting_end_date: null,
				vesting_start_date: null,
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'investmentHoldingsListHoldingsByMember'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldingsByMember,
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldingsByMember,
			MXTechnologiesOperationDefinitions.investmentHoldingsListHoldingsByMember,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/members/{member_guid}/investment_holdings',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'investmentHoldingsListHoldingsByMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldingsByMember,
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldingsByMember,
			MXTechnologiesOperationDefinitions.investmentHoldingsListHoldingsByMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('investmentHoldings.listHoldings maps GET /users/{user_guid}/investment_holdings', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		investment_holdings: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				cost_basis: 827,
				coupon_yield: 3.5,
				created_at: '2025-02-13T18:08:00+00:00',
				currency_code: 'USD',
				current_price: 15,
				current_price_as_of: '2023-11-06T00:00:00Z',
				daily_change: 2.5,
				description: 'Guggenheim Defensive Equity ETF',
				expiration: null,
				face_value: 1000,
				frequency: 'ANNUALLY',
				guid: 'HOL-d65683e8-9eab-26bb-bcfd-ced159c9abe2',
				holding_type: 'MUTUAL_FUND',
				issue_date: '2015-08-15',
				market_value: 989.5,
				maturity_date: null,
				member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				percentage_change: 0.2,
				purchase_price: 26.3,
				put_or_call: null,
				quantity: 2,
				rate: null,
				strike_price: null,
				symbol: 'DEF',
				term: 12,
				term_unit: null,
				today_ugl_amount: 200,
				today_ugl_percentage: 0.27,
				total_ugl_amount: 20000,
				total_ugl_percentage: 26.67,
				unvested_quantity: null,
				unvested_value: null,
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				vested_quantity: null,
				vested_value: null,
				vesting_end_date: null,
				vesting_start_date: null,
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'investmentHoldingsListHoldings'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldings,
		MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldings,
		MXTechnologiesOperationDefinitions.investmentHoldingsListHoldings,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/investment_holdings',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'investmentHoldingsListHoldings'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldings,
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldings,
			MXTechnologiesOperationDefinitions.investmentHoldingsListHoldings,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('investmentHoldings.readHolding maps GET /users/{user_guid}/investment_holdings/{holding_guid}', async () => {
	const input = {
		path: {
			holding_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		investment_holding: {
			account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			cost_basis: 827,
			coupon_yield: 3.5,
			created_at: '2025-02-13T18:08:00+00:00',
			currency_code: 'USD',
			current_price: 15,
			current_price_as_of: '2023-11-06T00:00:00Z',
			daily_change: 2.5,
			description: 'Guggenheim Defensive Equity ETF',
			expiration: null,
			face_value: 1000,
			frequency: 'ANNUALLY',
			guid: 'HOL-d65683e8-9eab-26bb-bcfd-ced159c9abe2',
			holding_type: 'MUTUAL_FUND',
			issue_date: '2015-08-15',
			market_value: 989.5,
			maturity_date: null,
			member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			percentage_change: 0.2,
			purchase_price: 26.3,
			put_or_call: null,
			quantity: 2,
			rate: null,
			strike_price: null,
			symbol: 'DEF',
			term: 12,
			term_unit: null,
			today_ugl_amount: 200,
			today_ugl_percentage: 0.27,
			total_ugl_amount: 20000,
			total_ugl_percentage: 26.67,
			unvested_quantity: null,
			unvested_value: null,
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			vested_quantity: null,
			vested_value: null,
			vesting_end_date: null,
			vesting_start_date: null,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'investmentHoldingsReadHolding'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.investmentHoldingsReadHolding,
		MXTechnologiesEndpointOutputSchemas.investmentHoldingsReadHolding,
		MXTechnologiesOperationDefinitions.investmentHoldingsReadHolding,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/investment_holdings/{holding_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'investmentHoldingsReadHolding'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.investmentHoldingsReadHolding,
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsReadHolding,
			MXTechnologiesOperationDefinitions.investmentHoldingsReadHolding,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('investmentHoldings.listHoldingsByAccount maps GET /users/{user_guid}/accounts/{account_guid}/investment_holdings', async () => {
	const input = {
		path: {
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		investment_holdings: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				cost_basis: 827,
				coupon_yield: 3.5,
				created_at: '2025-02-13T18:08:00+00:00',
				currency_code: 'USD',
				current_price: 15,
				current_price_as_of: '2023-11-06T00:00:00Z',
				daily_change: 2.5,
				description: 'Guggenheim Defensive Equity ETF',
				expiration: null,
				face_value: 1000,
				frequency: 'ANNUALLY',
				guid: 'HOL-d65683e8-9eab-26bb-bcfd-ced159c9abe2',
				holding_type: 'MUTUAL_FUND',
				issue_date: '2015-08-15',
				market_value: 989.5,
				maturity_date: null,
				member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				percentage_change: 0.2,
				purchase_price: 26.3,
				put_or_call: null,
				quantity: 2,
				rate: null,
				strike_price: null,
				symbol: 'DEF',
				term: 12,
				term_unit: null,
				today_ugl_amount: 200,
				today_ugl_percentage: 0.27,
				total_ugl_amount: 20000,
				total_ugl_percentage: 26.67,
				unvested_quantity: null,
				unvested_value: null,
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				vested_quantity: null,
				vested_value: null,
				vesting_end_date: null,
				vesting_start_date: null,
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'investmentHoldingsListHoldingsByAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldingsByAccount,
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldingsByAccount,
			MXTechnologiesOperationDefinitions.investmentHoldingsListHoldingsByAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/accounts/{account_guid}/investment_holdings',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'investmentHoldingsListHoldingsByAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldingsByAccount,
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldingsByAccount,
			MXTechnologiesOperationDefinitions.investmentHoldingsListHoldingsByAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('investmentHoldings.deactivateUser maps GET /users/{user_guid}/investment_holdings_deactivate', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		message: 'Successfully deactivated user from billing',
		status: 200,
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'investmentHoldingsDeactivateUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.investmentHoldingsDeactivateUser,
		MXTechnologiesEndpointOutputSchemas.investmentHoldingsDeactivateUser,
		MXTechnologiesOperationDefinitions.investmentHoldingsDeactivateUser,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/investment_holdings_deactivate',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'investmentHoldingsDeactivateUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.investmentHoldingsDeactivateUser,
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsDeactivateUser,
			MXTechnologiesOperationDefinitions.investmentHoldingsDeactivateUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.identityVerification maps POST /users/{user_identifier}/members/{member_identifier}/identity_verification', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		member_status: {
			status: 'CONNECTED',
			error: {
				error_type: 'MEMBER',
				error_code: 'REQUEST_FAILED',
				error_message:
					'There was an error attempting to process your request. The Member was created but we were unable to fulfill the data request.',
				user_message:
					"We're having trouble connecting right now. Please try again later.",
				locale: 'en',
			},
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/status',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersIdentityVerification'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersIdentityVerification,
		MXTechnologiesEndpointOutputSchemas.membersIdentityVerification,
		MXTechnologiesOperationDefinitions.membersIdentityVerification,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/identity_verification',
		testKey,
		{ method: 'POST', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersIdentityVerification'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersIdentityVerification,
			MXTechnologiesEndpointOutputSchemas.membersIdentityVerification,
			MXTechnologiesOperationDefinitions.membersIdentityVerification,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('widgets.createOauthAuthorizationUrl maps POST /users/{user_identifier}/members/{member_identifier}/oauth/authorization_url', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		oauth: {
			is_oauth: true,
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/oauth/authorization_url',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'widgetsCreateOauthAuthorizationUrl'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.widgetsCreateOauthAuthorizationUrl,
		MXTechnologiesEndpointOutputSchemas.widgetsCreateOauthAuthorizationUrl,
		MXTechnologiesOperationDefinitions.widgetsCreateOauthAuthorizationUrl,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/oauth/authorization_url',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'widgetsCreateOauthAuthorizationUrl'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.widgetsCreateOauthAuthorizationUrl,
			MXTechnologiesEndpointOutputSchemas.widgetsCreateOauthAuthorizationUrl,
			MXTechnologiesOperationDefinitions.widgetsCreateOauthAuthorizationUrl,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.resumeAggregation maps PUT /users/{user_identifier}/members/{member_identifier}/resume', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
		body: {
			member: {
				challenges: [
					{
						guid: 'CRD-27d0edb8-1d50-5b90-bcbc-be270ca42b9f',
						value: 'test-credential',
					},
				],
			},
		},
	};
	const expectedOutput = {
		member: {
			guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			id: 'unique_id',
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersResumeAggregation'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersResumeAggregation,
		MXTechnologiesEndpointOutputSchemas.membersResumeAggregation,
		MXTechnologiesOperationDefinitions.membersResumeAggregation,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/resume',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersResumeAggregation'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersResumeAggregation,
			MXTechnologiesEndpointOutputSchemas.membersResumeAggregation,
			MXTechnologiesOperationDefinitions.membersResumeAggregation,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('statements.listStatementsByMember maps GET /users/{user_identifier}/members/{member_identifier}/statements', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		statements: [
			{
				content_hash:
					'ca53785b812d00ef821c3d94bfd6e5bbc0020504410589b7ea8552169f021981',
				guid: 'STA-737a344b-caae-0f6e-1384-01f52e75dcb1',
				uri: 'uri/to/statement',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'statementsListStatementsByMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.statementsListStatementsByMember,
		MXTechnologiesEndpointOutputSchemas.statementsListStatementsByMember,
		MXTechnologiesOperationDefinitions.statementsListStatementsByMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/statements',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'statementsListStatementsByMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.statementsListStatementsByMember,
			MXTechnologiesEndpointOutputSchemas.statementsListStatementsByMember,
			MXTechnologiesOperationDefinitions.statementsListStatementsByMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('statements.aggregateStatements maps POST /users/{user_identifier}/members/{member_identifier}/statements', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		member_status: {
			status: 'CONNECTED',
			error: {
				error_type: 'MEMBER',
				error_code: 'REQUEST_FAILED',
				error_message:
					'There was an error attempting to process your request. The Member was created but we were unable to fulfill the data request.',
				user_message:
					"We're having trouble connecting right now. Please try again later.",
				locale: 'en',
			},
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/status',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'statementsAggregateStatements'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.statementsAggregateStatements,
		MXTechnologiesEndpointOutputSchemas.statementsAggregateStatements,
		MXTechnologiesOperationDefinitions.statementsAggregateStatements,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/statements',
		testKey,
		{ method: 'POST', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'statementsAggregateStatements'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.statementsAggregateStatements,
			MXTechnologiesEndpointOutputSchemas.statementsAggregateStatements,
			MXTechnologiesOperationDefinitions.statementsAggregateStatements,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('statements.readStatementByMember maps GET /users/{user_identifier}/members/{member_identifier}/statements/{statement_guid}', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			statement_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		statement: {
			content_hash:
				'ca53785b812d00ef821c3d94bfd6e5bbc0020504410589b7ea8552169f021981',
			guid: 'STA-737a344b-caae-0f6e-1384-01f52e75dcb1',
			uri: 'uri/to/statement',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'statementsReadStatementByMember'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.statementsReadStatementByMember,
		MXTechnologiesEndpointOutputSchemas.statementsReadStatementByMember,
		MXTechnologiesOperationDefinitions.statementsReadStatementByMember,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/statements/{statement_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'statementsReadStatementByMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.statementsReadStatementByMember,
			MXTechnologiesEndpointOutputSchemas.statementsReadStatementByMember,
			MXTechnologiesOperationDefinitions.statementsReadStatementByMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('statements.downloadStatementPDF maps GET /users/{user_identifier}/members/{member_identifier}/statements/{statement_guid}.pdf', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			statement_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		kind: 'binary',
		contentType: 'application/pdf',
		base64: '',
		byteLength: 0,
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'statementsDownloadStatementPDF'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.statementsDownloadStatementPDF,
		MXTechnologiesEndpointOutputSchemas.statementsDownloadStatementPDF,
		MXTechnologiesOperationDefinitions.statementsDownloadStatementPDF,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/statements/{statement_guid}.pdf',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			responseType: 'binary',
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'statementsDownloadStatementPDF'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.statementsDownloadStatementPDF,
			MXTechnologiesEndpointOutputSchemas.statementsDownloadStatementPDF,
			MXTechnologiesOperationDefinitions.statementsDownloadStatementPDF,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.readMemberStatus maps GET /users/{user_identifier}/members/{member_identifier}/status', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		member_status: {
			status: 'CONNECTED',
			error: {
				error_type: 'MEMBER',
				error_code: 'REQUEST_FAILED',
				error_message:
					'There was an error attempting to process your request. The Member was created but we were unable to fulfill the data request.',
				user_message:
					"We're having trouble connecting right now. Please try again later.",
				locale: 'en',
			},
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/status',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersReadMemberStatus'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersReadMemberStatus,
		MXTechnologiesEndpointOutputSchemas.membersReadMemberStatus,
		MXTechnologiesOperationDefinitions.membersReadMemberStatus,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/status',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			headers: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersReadMemberStatus'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersReadMemberStatus,
			MXTechnologiesEndpointOutputSchemas.membersReadMemberStatus,
			MXTechnologiesOperationDefinitions.membersReadMemberStatus,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.listTransactionsByMember maps GET /users/{user_identifier}/members/{member_identifier}/transactions', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				currency_code: 'USD',
				date: '2024-12-20',
				description: 'MX Technologies Payroll',
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				status: 'POSTED',
				type: 'CREDIT',
				details: {
					check_number: '1001',
					extended_transaction_type: 'partner_transaction_type',
					has_been_split: false,
					has_been_viewed: true,
					is_direct_deposit: false,
					is_expense: true,
					is_fee: false,
					is_flagged: false,
					is_hidden: false,
					is_income: false,
					is_international: false,
					is_managed_by_user: false,
					is_manual: false,
					is_recurring: false,
					is_subscription: false,
					localized_description: 'Cookie Cat Sandwich',
					localized_memo: 'Lunch',
					memo: 'Lunch',
					posted_at: '2024-12-20T12:00:00Z',
					transacted_at: '2024-12-19T12:00:00Z',
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsListTransactionsByMember'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByMember,
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByMember,
			MXTechnologiesOperationDefinitions.transactionsListTransactionsByMember,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsListTransactionsByMember'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByMember,
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByMember,
			MXTechnologiesOperationDefinitions.transactionsListTransactionsByMember,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.aggregateTransactions maps POST /users/{user_identifier}/members/{member_identifier}/transactions', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		member_status: {
			status: 'CONNECTED',
			error: {
				error_type: 'MEMBER',
				error_code: 'REQUEST_FAILED',
				error_message:
					'There was an error attempting to process your request. The Member was created but we were unable to fulfill the data request.',
				user_message:
					"We're having trouble connecting right now. Please try again later.",
				locale: 'en',
			},
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/status',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersAggregateTransactions'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersAggregateTransactions,
		MXTechnologiesEndpointOutputSchemas.membersAggregateTransactions,
		MXTechnologiesOperationDefinitions.membersAggregateTransactions,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/transactions',
		testKey,
		{ method: 'POST', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersAggregateTransactions'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersAggregateTransactions,
			MXTechnologiesEndpointOutputSchemas.membersAggregateTransactions,
			MXTechnologiesOperationDefinitions.membersAggregateTransactions,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('members.aggregateTransactionHistory maps POST /users/{user_identifier}/members/{member_identifier}/transaction_history', async () => {
	const input = {
		path: {
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		member_status: {
			status: 'CONNECTED',
			error: {
				error_type: 'MEMBER',
				error_code: 'REQUEST_FAILED',
				error_message:
					'There was an error attempting to process your request. The Member was created but we were unable to fulfill the data request.',
				user_message:
					"We're having trouble connecting right now. Please try again later.",
				locale: 'en',
			},
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/status',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'membersAggregateTransactionHistory'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.membersAggregateTransactionHistory,
		MXTechnologiesEndpointOutputSchemas.membersAggregateTransactionHistory,
		MXTechnologiesOperationDefinitions.membersAggregateTransactionHistory,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/transaction_history',
		testKey,
		{ method: 'POST', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'membersAggregateTransactionHistory'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.membersAggregateTransactionHistory,
			MXTechnologiesEndpointOutputSchemas.membersAggregateTransactionHistory,
			MXTechnologiesOperationDefinitions.membersAggregateTransactionHistory,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.listSpendingPlanIterationItems maps GET /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		iteration_items: [
			{
				actual_amount: 345,
				category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
				created_at: '2025-02-13T18:08:00+00:00',
				guid: 'SPL-e5f9a5bd-c5b3-4901-bdc0-62119b9db262',
				item_type: 1,
				planned_amount: 110,
				scheduled_payment_guid: 'SCP-c731988a-712f-4f83-9b3b-0aa5b3d5208b',
				spending_plan_iteration_guid:
					'SPI-848e6648-3fa3-4632-ac8f-e65f03167102',
				top_level_category_guid: 'CAT-9588eaad-90a4-bb5c-66c8-1812503d0db8',
				transaction_guids: ['TRN-265abee9-889b-af6a-c69b-25157db2bdd9'],
				updated_at: '2025-02-13T18:09:00+00:00',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansListSpendingPlanIterationItems'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanIterationItems,
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanIterationItems,
			MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlanIterationItems,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansListSpendingPlanIterationItems'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanIterationItems,
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanIterationItems,
			MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlanIterationItems,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.createSpendingPlanIterationItem maps POST /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items', async () => {
	const input = {
		path: {
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
		body: { iteration_item: { planned_amount: 61.11 } },
	};
	const expectedOutput = {
		iteration_item: {
			actual_amount: 345,
			category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'SPL-e5f9a5bd-c5b3-4901-bdc0-62119b9db262',
			item_type: 1,
			planned_amount: 110,
			scheduled_payment_guid: 'SCP-c731988a-712f-4f83-9b3b-0aa5b3d5208b',
			spending_plan_iteration_guid: 'SPI-848e6648-3fa3-4632-ac8f-e65f03167102',
			top_level_category_guid: 'CAT-9588eaad-90a4-bb5c-66c8-1812503d0db8',
			transaction_guids: ['TRN-265abee9-889b-af6a-c69b-25157db2bdd9'],
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansCreateSpendingPlanIterationItem'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansCreateSpendingPlanIterationItem,
			MXTechnologiesEndpointOutputSchemas.spendingPlansCreateSpendingPlanIterationItem,
			MXTechnologiesOperationDefinitions.spendingPlansCreateSpendingPlanIterationItem,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansCreateSpendingPlanIterationItem'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansCreateSpendingPlanIterationItem,
			MXTechnologiesEndpointOutputSchemas.spendingPlansCreateSpendingPlanIterationItem,
			MXTechnologiesOperationDefinitions.spendingPlansCreateSpendingPlanIterationItem,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.listSpendingPlans maps GET /users/{user_guid}/spending_plans', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		spending_plans: [
			{
				created_at: '2025-02-13T18:08:00+00:00',
				current_iteration_number: 1,
				guid: 'SPL-e5f9a5bd-c5b3-4901-bdc0-62119b9db262',
				updated_at: '2025-02-13T18:09:00+00:00',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'spendingPlansListSpendingPlans'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlans,
		MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlans,
		MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlans,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansListSpendingPlans'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlans,
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlans,
			MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlans,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.createSpendingPlan maps POST /users/{user_guid}/spending_plans', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		spending_plan: {
			created_at: '2025-02-13T18:08:00+00:00',
			current_iteration_number: 1,
			guid: 'SPL-e5f9a5bd-c5b3-4901-bdc0-62119b9db262',
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'spendingPlansCreateSpendingPlan'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.spendingPlansCreateSpendingPlan,
		MXTechnologiesEndpointOutputSchemas.spendingPlansCreateSpendingPlan,
		MXTechnologiesOperationDefinitions.spendingPlansCreateSpendingPlan,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansCreateSpendingPlan'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansCreateSpendingPlan,
			MXTechnologiesEndpointOutputSchemas.spendingPlansCreateSpendingPlan,
			MXTechnologiesOperationDefinitions.spendingPlansCreateSpendingPlan,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.readSpendingPlanAccount maps GET /users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts/{spending_plan_account_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
			spending_plan_account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		spending_plan_account: {
			account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'SPA-c76e4a85-b2c4-4335-82b7-8f8b8f28c35a',
			spending_plan_guid: 'SPL-dbfe201d-c341-4bff-93c0-62a918d0b600',
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansReadSpendingPlanAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanAccount,
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanAccount,
			MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts/{spending_plan_account_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansReadSpendingPlanAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanAccount,
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanAccount,
			MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.deleteSpendingPlanAccount maps DELETE /users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts/{spending_plan_account_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
			spending_plan_account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansDeleteSpendingPlanAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlanAccount,
			MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlanAccount,
			MXTechnologiesOperationDefinitions.spendingPlansDeleteSpendingPlanAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts/{spending_plan_account_guid}',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansDeleteSpendingPlanAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlanAccount,
			MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlanAccount,
			MXTechnologiesOperationDefinitions.spendingPlansDeleteSpendingPlanAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.readSpendingPlanIterationItem maps GET /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
			iteration_item_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		iteration_item: {
			actual_amount: 345,
			category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'SPL-e5f9a5bd-c5b3-4901-bdc0-62119b9db262',
			item_type: 1,
			planned_amount: 110,
			scheduled_payment_guid: 'SCP-c731988a-712f-4f83-9b3b-0aa5b3d5208b',
			spending_plan_iteration_guid: 'SPI-848e6648-3fa3-4632-ac8f-e65f03167102',
			top_level_category_guid: 'CAT-9588eaad-90a4-bb5c-66c8-1812503d0db8',
			transaction_guids: ['TRN-265abee9-889b-af6a-c69b-25157db2bdd9'],
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansReadSpendingPlanIterationItem'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanIterationItem,
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanIterationItem,
			MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanIterationItem,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansReadSpendingPlanIterationItem'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanIterationItem,
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanIterationItem,
			MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanIterationItem,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.updateSpendingPlanIterationItem maps PUT /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
			iteration_item_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
		body: { iteration_item: { planned_amount: 61.11 } },
	};
	const expectedOutput = {
		iteration_item: {
			actual_amount: 345,
			category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'SPL-e5f9a5bd-c5b3-4901-bdc0-62119b9db262',
			item_type: 1,
			planned_amount: 110,
			scheduled_payment_guid: 'SCP-c731988a-712f-4f83-9b3b-0aa5b3d5208b',
			spending_plan_iteration_guid: 'SPI-848e6648-3fa3-4632-ac8f-e65f03167102',
			top_level_category_guid: 'CAT-9588eaad-90a4-bb5c-66c8-1812503d0db8',
			transaction_guids: ['TRN-265abee9-889b-af6a-c69b-25157db2bdd9'],
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansUpdateSpendingPlanIterationItem'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansUpdateSpendingPlanIterationItem,
			MXTechnologiesEndpointOutputSchemas.spendingPlansUpdateSpendingPlanIterationItem,
			MXTechnologiesOperationDefinitions.spendingPlansUpdateSpendingPlanIterationItem,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansUpdateSpendingPlanIterationItem'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansUpdateSpendingPlanIterationItem,
			MXTechnologiesEndpointOutputSchemas.spendingPlansUpdateSpendingPlanIterationItem,
			MXTechnologiesOperationDefinitions.spendingPlansUpdateSpendingPlanIterationItem,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.deleteSpendingPlanIterationItem maps DELETE /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
			iteration_item_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansDeleteSpendingPlanIterationItem'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlanIterationItem,
			MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlanIterationItem,
			MXTechnologiesOperationDefinitions.spendingPlansDeleteSpendingPlanIterationItem,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansDeleteSpendingPlanIterationItem'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlanIterationItem,
			MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlanIterationItem,
			MXTechnologiesOperationDefinitions.spendingPlansDeleteSpendingPlanIterationItem,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.readSpendingPlanUser maps GET /users/{user_guid}/spending_plans/{spending_plan_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		spending_plan: {
			created_at: '2025-02-13T18:08:00+00:00',
			current_iteration_number: 1,
			guid: 'SPL-e5f9a5bd-c5b3-4901-bdc0-62119b9db262',
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'spendingPlansReadSpendingPlanUser'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanUser,
		MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanUser,
		MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanUser,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansReadSpendingPlanUser'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanUser,
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanUser,
			MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanUser,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.deleteSpendingPlan maps DELETE /users/{user_guid}/spending_plans/{spending_plan_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'spendingPlansDeleteSpendingPlan'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlan,
		MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlan,
		MXTechnologiesOperationDefinitions.spendingPlansDeleteSpendingPlan,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansDeleteSpendingPlan'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlan,
			MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlan,
			MXTechnologiesOperationDefinitions.spendingPlansDeleteSpendingPlan,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.listSpendingPlanAccounts maps GET /users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		spending_plan_accounts: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				created_at: '2025-02-13T18:08:00+00:00',
				guid: 'SPA-c76e4a85-b2c4-4335-82b7-8f8b8f28c35a',
				spending_plan_guid: 'SPL-dbfe201d-c341-4bff-93c0-62a918d0b600',
				updated_at: '2025-02-13T18:09:00+00:00',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansListSpendingPlanAccounts'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanAccounts,
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanAccounts,
			MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlanAccounts,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansListSpendingPlanAccounts'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanAccounts,
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanAccounts,
			MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlanAccounts,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.listSpendingPlanIterations maps GET /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		iterations: [
			{
				created_at: '2025-02-13T18:08:00+00:00',
				end_on: '2023-05-31',
				guid: 'SPI-848e6648-3fa3-4632-ac8f-e65f03167102',
				iteration_number: 1,
				spending_plan_guid: 'SPL-dbfe201d-c341-4bff-93c0-62a918d0b600',
				start_on: '2023-05-01',
				updated_at: '2025-02-13T18:09:00+00:00',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansListSpendingPlanIterations'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanIterations,
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanIterations,
			MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlanIterations,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansListSpendingPlanIterations'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanIterations,
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanIterations,
			MXTechnologiesOperationDefinitions.spendingPlansListSpendingPlanIterations,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.readCurrentSpendingPlanIteration maps GET /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		iteration: {
			created_at: '2025-02-13T18:08:00+00:00',
			end_on: '2023-05-31',
			guid: 'SPI-848e6648-3fa3-4632-ac8f-e65f03167102',
			iteration_number: 1,
			spending_plan_guid: 'SPL-dbfe201d-c341-4bff-93c0-62a918d0b600',
			start_on: '2023-05-01',
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansReadCurrentSpendingPlanIteration'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansReadCurrentSpendingPlanIteration,
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadCurrentSpendingPlanIteration,
			MXTechnologiesOperationDefinitions.spendingPlansReadCurrentSpendingPlanIteration,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansReadCurrentSpendingPlanIteration'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansReadCurrentSpendingPlanIteration,
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadCurrentSpendingPlanIteration,
			MXTechnologiesOperationDefinitions.spendingPlansReadCurrentSpendingPlanIteration,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('spendingPlans.readSpendingPlanIteration maps GET /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/{iteration_number}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			spending_plan_guid: 'ID-00000000-0000-0000-0000-000000000001',
			iteration_number: 1,
		},
	};
	const expectedOutput = {
		iteration: {
			created_at: '2025-02-13T18:08:00+00:00',
			end_on: '2023-05-31',
			guid: 'SPI-848e6648-3fa3-4632-ac8f-e65f03167102',
			iteration_number: 1,
			spending_plan_guid: 'SPL-dbfe201d-c341-4bff-93c0-62a918d0b600',
			start_on: '2023-05-01',
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'spendingPlansReadSpendingPlanIteration'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanIteration,
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanIteration,
			MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanIteration,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/{iteration_number}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'spendingPlansReadSpendingPlanIteration'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanIteration,
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanIteration,
			MXTechnologiesOperationDefinitions.spendingPlansReadSpendingPlanIteration,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('taggings.listTaggings maps GET /users/{user_guid}/taggings', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		taggings: [
			{
				guid: 'TGN-007f5486-17e1-45fc-8b87-8f03984430fe',
				member_is_managed_by_user: false,
				tag_guid: 'TAG-40faf068-abb4-405c-8f6a-e883ed541fff',
				transaction_guid: 'TRN-810828b0-5210-4878-9bd3-f4ce514f90c4',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'taggingsListTaggings'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.taggingsListTaggings,
		MXTechnologiesEndpointOutputSchemas.taggingsListTaggings,
		MXTechnologiesOperationDefinitions.taggingsListTaggings,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/taggings',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'taggingsListTaggings'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.taggingsListTaggings,
			MXTechnologiesEndpointOutputSchemas.taggingsListTaggings,
			MXTechnologiesOperationDefinitions.taggingsListTaggings,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('taggings.createTagging maps POST /users/{user_guid}/taggings', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			tagging: {
				tag_guid: 'TAG-40faf068-abb4-405c-8f6a-e883ed541fff',
				transaction_guid: 'TRN-810828b0-5210-4878-9bd3-f4ce514f90c4',
			},
		},
	};
	const expectedOutput = {
		tagging: {
			guid: 'TGN-007f5486-17e1-45fc-8b87-8f03984430fe',
			member_is_managed_by_user: false,
			tag_guid: 'TAG-40faf068-abb4-405c-8f6a-e883ed541fff',
			transaction_guid: 'TRN-810828b0-5210-4878-9bd3-f4ce514f90c4',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'taggingsCreateTagging'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.taggingsCreateTagging,
		MXTechnologiesEndpointOutputSchemas.taggingsCreateTagging,
		MXTechnologiesOperationDefinitions.taggingsCreateTagging,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/taggings',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'taggingsCreateTagging'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.taggingsCreateTagging,
			MXTechnologiesEndpointOutputSchemas.taggingsCreateTagging,
			MXTechnologiesOperationDefinitions.taggingsCreateTagging,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('taggings.readTagging maps GET /users/{user_guid}/taggings/{tagging_guid}', async () => {
	const input = {
		path: {
			tagging_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		tagging: {
			guid: 'TGN-007f5486-17e1-45fc-8b87-8f03984430fe',
			member_is_managed_by_user: false,
			tag_guid: 'TAG-40faf068-abb4-405c-8f6a-e883ed541fff',
			transaction_guid: 'TRN-810828b0-5210-4878-9bd3-f4ce514f90c4',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'taggingsReadTagging'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.taggingsReadTagging,
		MXTechnologiesEndpointOutputSchemas.taggingsReadTagging,
		MXTechnologiesOperationDefinitions.taggingsReadTagging,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/taggings/{tagging_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'taggingsReadTagging'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.taggingsReadTagging,
			MXTechnologiesEndpointOutputSchemas.taggingsReadTagging,
			MXTechnologiesOperationDefinitions.taggingsReadTagging,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('taggings.updateTagging maps PUT /users/{user_guid}/taggings/{tagging_guid}', async () => {
	const input = {
		path: {
			tagging_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
		body: { tagging: { tag_guid: 'TAG-40faf068-abb4-405c-8f6a-e883ed541fff' } },
	};
	const expectedOutput = {
		tagging: {
			guid: 'TGN-007f5486-17e1-45fc-8b87-8f03984430fe',
			member_is_managed_by_user: false,
			tag_guid: 'TAG-40faf068-abb4-405c-8f6a-e883ed541fff',
			transaction_guid: 'TRN-810828b0-5210-4878-9bd3-f4ce514f90c4',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'taggingsUpdateTagging'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.taggingsUpdateTagging,
		MXTechnologiesEndpointOutputSchemas.taggingsUpdateTagging,
		MXTechnologiesOperationDefinitions.taggingsUpdateTagging,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/taggings/{tagging_guid}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'taggingsUpdateTagging'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.taggingsUpdateTagging,
			MXTechnologiesEndpointOutputSchemas.taggingsUpdateTagging,
			MXTechnologiesOperationDefinitions.taggingsUpdateTagging,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('taggings.deleteTagging maps DELETE /users/{user_guid}/taggings/{tagging_guid}', async () => {
	const input = {
		path: {
			tagging_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'taggingsDeleteTagging'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.taggingsDeleteTagging,
		MXTechnologiesEndpointOutputSchemas.taggingsDeleteTagging,
		MXTechnologiesOperationDefinitions.taggingsDeleteTagging,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/taggings/{tagging_guid}',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'taggingsDeleteTagging'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.taggingsDeleteTagging,
			MXTechnologiesEndpointOutputSchemas.taggingsDeleteTagging,
			MXTechnologiesOperationDefinitions.taggingsDeleteTagging,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('tags.listTags maps GET /users/{user_guid}/tags', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		tags: [
			{
				guid: 'TAG-aef36e72-6294-4c38-844d-e573e80aed52',
				name: 'MX Test',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'tagsListTags'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.tagsListTags,
		MXTechnologiesEndpointOutputSchemas.tagsListTags,
		MXTechnologiesOperationDefinitions.tagsListTags,
	);
	expect(requestMock).toHaveBeenCalledWith('/users/{user_guid}/tags', testKey, {
		method: 'GET',
		environment: 'integration',
		path: input.path,
		query: undefined,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'tagsListTags'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.tagsListTags,
			MXTechnologiesEndpointOutputSchemas.tagsListTags,
			MXTechnologiesOperationDefinitions.tagsListTags,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('tags.createTag maps POST /users/{user_guid}/tags', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		body: { tag: { name: 'MX Test' } },
	};
	const expectedOutput = {
		tag: {
			guid: 'TAG-aef36e72-6294-4c38-844d-e573e80aed52',
			name: 'MX Test',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'tagsCreateTag'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.tagsCreateTag,
		MXTechnologiesEndpointOutputSchemas.tagsCreateTag,
		MXTechnologiesOperationDefinitions.tagsCreateTag,
	);
	expect(requestMock).toHaveBeenCalledWith('/users/{user_guid}/tags', testKey, {
		method: 'POST',
		environment: 'integration',
		path: input.path,
		body: input.body,
	});
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'tagsCreateTag'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.tagsCreateTag,
			MXTechnologiesEndpointOutputSchemas.tagsCreateTag,
			MXTechnologiesOperationDefinitions.tagsCreateTag,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('tags.readTag maps GET /users/{user_guid}/tags/{tag_guid}', async () => {
	const input = {
		path: {
			tag_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		tag: {
			guid: 'TAG-aef36e72-6294-4c38-844d-e573e80aed52',
			name: 'MX Test',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'tagsReadTag'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.tagsReadTag,
		MXTechnologiesEndpointOutputSchemas.tagsReadTag,
		MXTechnologiesOperationDefinitions.tagsReadTag,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/tags/{tag_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'tagsReadTag'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.tagsReadTag,
			MXTechnologiesEndpointOutputSchemas.tagsReadTag,
			MXTechnologiesOperationDefinitions.tagsReadTag,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('tags.updateTag maps PUT /users/{user_guid}/tags/{tag_guid}', async () => {
	const input = {
		path: {
			tag_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
		body: { tag: { name: 'MX Test' } },
	};
	const expectedOutput = {
		tag: {
			guid: 'TAG-aef36e72-6294-4c38-844d-e573e80aed52',
			name: 'MX Test',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'tagsUpdateTag'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.tagsUpdateTag,
		MXTechnologiesEndpointOutputSchemas.tagsUpdateTag,
		MXTechnologiesOperationDefinitions.tagsUpdateTag,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/tags/{tag_guid}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'tagsUpdateTag'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.tagsUpdateTag,
			MXTechnologiesEndpointOutputSchemas.tagsUpdateTag,
			MXTechnologiesOperationDefinitions.tagsUpdateTag,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('tags.deleteTag maps DELETE /users/{user_guid}/tags/{tag_guid}', async () => {
	const input = {
		path: {
			tag_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'tagsDeleteTag'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.tagsDeleteTag,
		MXTechnologiesEndpointOutputSchemas.tagsDeleteTag,
		MXTechnologiesOperationDefinitions.tagsDeleteTag,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/tags/{tag_guid}',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'tagsDeleteTag'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.tagsDeleteTag,
			MXTechnologiesEndpointOutputSchemas.tagsDeleteTag,
			MXTechnologiesOperationDefinitions.tagsDeleteTag,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.listTransactionsByTag maps GET /users/{user_identifier}/tags/{tag_guid}/transactions', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			tag_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				currency_code: 'USD',
				date: '2024-12-20',
				description: 'MX Technologies Payroll',
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				status: 'POSTED',
				type: 'CREDIT',
				details: {
					check_number: '1001',
					extended_transaction_type: 'partner_transaction_type',
					has_been_split: false,
					has_been_viewed: true,
					is_direct_deposit: false,
					is_expense: true,
					is_fee: false,
					is_flagged: false,
					is_hidden: false,
					is_income: false,
					is_international: false,
					is_managed_by_user: false,
					is_manual: false,
					is_recurring: false,
					is_subscription: false,
					localized_description: 'Cookie Cat Sandwich',
					localized_memo: 'Lunch',
					memo: 'Lunch',
					posted_at: '2024-12-20T12:00:00Z',
					transacted_at: '2024-12-19T12:00:00Z',
				},
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'transactionsListTransactionsByTag'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByTag,
		MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByTag,
		MXTechnologiesOperationDefinitions.transactionsListTransactionsByTag,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/tags/{tag_guid}/transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsListTransactionsByTag'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByTag,
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByTag,
			MXTechnologiesOperationDefinitions.transactionsListTransactionsByTag,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactionRules.listTransactionRules maps GET /users/{user_guid}/transaction_rules', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		transaction_rules: [
			{
				category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
				created_at: '2025-02-13T18:08:00+00:00',
				description: 'Wal-mart food storage',
				guid: 'TXR-a080e0f9-a2d4-4d6f-9e03-672cc357a4d3',
				match_description: 'Wal-mart',
				updated_at: '2025-02-13T18:09:00+00:00',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionRulesListTransactionRules'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionRulesListTransactionRules,
			MXTechnologiesEndpointOutputSchemas.transactionRulesListTransactionRules,
			MXTechnologiesOperationDefinitions.transactionRulesListTransactionRules,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transaction_rules',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionRulesListTransactionRules'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionRulesListTransactionRules,
			MXTechnologiesEndpointOutputSchemas.transactionRulesListTransactionRules,
			MXTechnologiesOperationDefinitions.transactionRulesListTransactionRules,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactionRules.createTransactionRule maps POST /users/{user_guid}/transaction_rules', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			transaction_rule: {
				category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
				description: 'Wal-mart food storage',
				match_description: 'Wal-mart',
			},
		},
	};
	const expectedOutput = {
		transaction_rule: {
			category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
			created_at: '2025-02-13T18:08:00+00:00',
			description: 'Wal-mart food storage',
			guid: 'TXR-a080e0f9-a2d4-4d6f-9e03-672cc357a4d3',
			match_description: 'Wal-mart',
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionRulesCreateTransactionRule'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionRulesCreateTransactionRule,
			MXTechnologiesEndpointOutputSchemas.transactionRulesCreateTransactionRule,
			MXTechnologiesOperationDefinitions.transactionRulesCreateTransactionRule,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transaction_rules',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionRulesCreateTransactionRule'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionRulesCreateTransactionRule,
			MXTechnologiesEndpointOutputSchemas.transactionRulesCreateTransactionRule,
			MXTechnologiesOperationDefinitions.transactionRulesCreateTransactionRule,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactionRules.readTransactionRule maps GET /users/{user_guid}/transaction_rules/{transaction_rule_guid}', async () => {
	const input = {
		path: {
			transaction_rule_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		transaction_rule: {
			category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
			created_at: '2025-02-13T18:08:00+00:00',
			description: 'Wal-mart food storage',
			guid: 'TXR-a080e0f9-a2d4-4d6f-9e03-672cc357a4d3',
			match_description: 'Wal-mart',
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionRulesReadTransactionRule'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionRulesReadTransactionRule,
			MXTechnologiesEndpointOutputSchemas.transactionRulesReadTransactionRule,
			MXTechnologiesOperationDefinitions.transactionRulesReadTransactionRule,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transaction_rules/{transaction_rule_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionRulesReadTransactionRule'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionRulesReadTransactionRule,
			MXTechnologiesEndpointOutputSchemas.transactionRulesReadTransactionRule,
			MXTechnologiesOperationDefinitions.transactionRulesReadTransactionRule,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactionRules.updateTransactionRule maps PUT /users/{user_guid}/transaction_rules/{transaction_rule_guid}', async () => {
	const input = {
		path: {
			transaction_rule_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
		body: {
			transaction_rule: {
				category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
				description: 'Wal-mart food storage',
				match_description: 'Wal-mart',
			},
		},
	};
	const expectedOutput = {
		transaction_rule: {
			category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
			created_at: '2025-02-13T18:08:00+00:00',
			description: 'Wal-mart food storage',
			guid: 'TXR-a080e0f9-a2d4-4d6f-9e03-672cc357a4d3',
			match_description: 'Wal-mart',
			updated_at: '2025-02-13T18:09:00+00:00',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionRulesUpdateTransactionRule'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionRulesUpdateTransactionRule,
			MXTechnologiesEndpointOutputSchemas.transactionRulesUpdateTransactionRule,
			MXTechnologiesOperationDefinitions.transactionRulesUpdateTransactionRule,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transaction_rules/{transaction_rule_guid}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionRulesUpdateTransactionRule'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionRulesUpdateTransactionRule,
			MXTechnologiesEndpointOutputSchemas.transactionRulesUpdateTransactionRule,
			MXTechnologiesOperationDefinitions.transactionRulesUpdateTransactionRule,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactionRules.deleteTransactionRule maps DELETE /users/{user_guid}/transaction_rules/{transaction_rule_guid}', async () => {
	const input = {
		path: {
			transaction_rule_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionRulesDeleteTransactionRule'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionRulesDeleteTransactionRule,
			MXTechnologiesEndpointOutputSchemas.transactionRulesDeleteTransactionRule,
			MXTechnologiesOperationDefinitions.transactionRulesDeleteTransactionRule,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transaction_rules/{transaction_rule_guid}',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionRulesDeleteTransactionRule'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionRulesDeleteTransactionRule,
			MXTechnologiesEndpointOutputSchemas.transactionRulesDeleteTransactionRule,
			MXTechnologiesOperationDefinitions.transactionRulesDeleteTransactionRule,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.readTransaction maps GET /users/{user_guid}/transactions/{transaction_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			transaction_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		transaction: {
			amount: 61.11,
			currency_code: 'USD',
			date: '2024-12-20',
			description: 'MX Technologies Payroll',
			guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			status: 'POSTED',
			type: 'CREDIT',
			details: {
				check_number: '1001',
				extended_transaction_type: 'partner_transaction_type',
				has_been_split: false,
				has_been_viewed: true,
				is_direct_deposit: false,
				is_expense: true,
				is_fee: false,
				is_flagged: false,
				is_hidden: false,
				is_income: false,
				is_international: false,
				is_managed_by_user: false,
				is_manual: false,
				is_recurring: false,
				is_subscription: false,
				localized_description: 'Cookie Cat Sandwich',
				localized_memo: 'Lunch',
				memo: 'Lunch',
				posted_at: '2024-12-20T12:00:00Z',
				transacted_at: '2024-12-19T12:00:00Z',
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'transactionsReadTransaction'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.transactionsReadTransaction,
		MXTechnologiesEndpointOutputSchemas.transactionsReadTransaction,
		MXTechnologiesOperationDefinitions.transactionsReadTransaction,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transactions/{transaction_guid}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsReadTransaction'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsReadTransaction,
			MXTechnologiesEndpointOutputSchemas.transactionsReadTransaction,
			MXTechnologiesOperationDefinitions.transactionsReadTransaction,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.updateTransaction maps PUT /users/{user_guid}/transactions/{transaction_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			transaction_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
		body: {
			transaction: {
				category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
				date: '2016-10-06',
				description: 'new description',
				memo: 'This is a memo',
			},
		},
	};
	const expectedOutput = {
		transaction: {
			amount: 61.11,
			currency_code: 'USD',
			date: '2024-12-20',
			description: 'MX Technologies Payroll',
			guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			status: 'POSTED',
			type: 'CREDIT',
			details: {
				check_number: '1001',
				extended_transaction_type: 'partner_transaction_type',
				has_been_split: false,
				has_been_viewed: true,
				is_direct_deposit: false,
				is_expense: true,
				is_fee: false,
				is_flagged: false,
				is_hidden: false,
				is_income: false,
				is_international: false,
				is_managed_by_user: false,
				is_manual: false,
				is_recurring: false,
				is_subscription: false,
				localized_description: 'Cookie Cat Sandwich',
				localized_memo: 'Lunch',
				memo: 'Lunch',
				posted_at: '2024-12-20T12:00:00Z',
				transacted_at: '2024-12-19T12:00:00Z',
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'transactionsUpdateTransaction'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.transactionsUpdateTransaction,
		MXTechnologiesEndpointOutputSchemas.transactionsUpdateTransaction,
		MXTechnologiesOperationDefinitions.transactionsUpdateTransaction,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transactions/{transaction_guid}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsUpdateTransaction'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsUpdateTransaction,
			MXTechnologiesEndpointOutputSchemas.transactionsUpdateTransaction,
			MXTechnologiesOperationDefinitions.transactionsUpdateTransaction,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.deleteManualTransactions maps DELETE /users/{user_guid}/transactions/{transaction_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			transaction_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsDeleteManualTransactions'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsDeleteManualTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsDeleteManualTransactions,
			MXTechnologiesOperationDefinitions.transactionsDeleteManualTransactions,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transactions/{transaction_guid}',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsDeleteManualTransactions'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsDeleteManualTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsDeleteManualTransactions,
			MXTechnologiesOperationDefinitions.transactionsDeleteManualTransactions,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.readTransactionByAccount maps GET /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
			transaction_identifier: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		transaction: {
			amount: 61.11,
			currency_code: 'USD',
			date: '2024-12-20',
			description: 'MX Technologies Payroll',
			guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			status: 'POSTED',
			type: 'CREDIT',
			details: {
				check_number: '1001',
				extended_transaction_type: 'partner_transaction_type',
				has_been_split: false,
				has_been_viewed: true,
				is_direct_deposit: false,
				is_expense: true,
				is_fee: false,
				is_flagged: false,
				is_hidden: false,
				is_income: false,
				is_international: false,
				is_managed_by_user: false,
				is_manual: false,
				is_recurring: false,
				is_subscription: false,
				localized_description: 'Cookie Cat Sandwich',
				localized_memo: 'Lunch',
				memo: 'Lunch',
				posted_at: '2024-12-20T12:00:00Z',
				transacted_at: '2024-12-19T12:00:00Z',
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsReadTransactionByAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsReadTransactionByAccount,
			MXTechnologiesEndpointOutputSchemas.transactionsReadTransactionByAccount,
			MXTechnologiesOperationDefinitions.transactionsReadTransactionByAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsReadTransactionByAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsReadTransactionByAccount,
			MXTechnologiesEndpointOutputSchemas.transactionsReadTransactionByAccount,
			MXTechnologiesOperationDefinitions.transactionsReadTransactionByAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.updateTransactionByAccount maps PUT /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
			transaction_identifier: 'ID-00000000-0000-0000-0000-000000000001',
		},
		body: {
			transaction: {
				category_guid: 'CAT-b6d61a19-30a7-e852-2703-bdfb4072289e',
				date: '2016-10-06',
				description: 'new description',
				memo: 'This is a memo',
			},
		},
	};
	const expectedOutput = {
		transaction: {
			amount: 61.11,
			currency_code: 'USD',
			date: '2024-12-20',
			description: 'MX Technologies Payroll',
			guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
			status: 'POSTED',
			type: 'CREDIT',
			details: {
				check_number: '1001',
				extended_transaction_type: 'partner_transaction_type',
				has_been_split: false,
				has_been_viewed: true,
				is_direct_deposit: false,
				is_expense: true,
				is_fee: false,
				is_flagged: false,
				is_hidden: false,
				is_income: false,
				is_international: false,
				is_managed_by_user: false,
				is_manual: false,
				is_recurring: false,
				is_subscription: false,
				localized_description: 'Cookie Cat Sandwich',
				localized_memo: 'Lunch',
				memo: 'Lunch',
				posted_at: '2024-12-20T12:00:00Z',
				transacted_at: '2024-12-19T12:00:00Z',
			},
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsUpdateTransactionByAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsUpdateTransactionByAccount,
			MXTechnologiesEndpointOutputSchemas.transactionsUpdateTransactionByAccount,
			MXTechnologiesOperationDefinitions.transactionsUpdateTransactionByAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsUpdateTransactionByAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsUpdateTransactionByAccount,
			MXTechnologiesEndpointOutputSchemas.transactionsUpdateTransactionByAccount,
			MXTechnologiesOperationDefinitions.transactionsUpdateTransactionByAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('widgets.requestWidgetURL maps POST /users/{user_identifier}/widget_urls', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			widget_url: {
				widget_type: 'connect_widget',
				color_scheme: 'light',
				current_institution_code: 'mxbank',
				data_request: { products: ['transactions'] },
				disable_background_agg: false,
				disable_institution_search: false,
				enable_app2app: false,
				iso_country_code: ['US', 'CA'],
				is_mobile_webview: false,
				oauth_referral_source: 'BROWSER',
				style: { font_name: 'Roboto' },
				target_origin_referrer: 'https://yoursite.com',
				use_cases: ['PFM'],
			},
		},
	};
	const expectedOutput = {
		widget_url: {
			type: 'connect_widget',
			url: 'https://int-widgets.moneydesktop.com/md/connect/yxcdk7f1nb99jwApp34lA24m0AZ8rzprgmw17gm8z8h2AzjyAnd1rj42qfv42r3xnn07Amfwlg3j09hwp8bkq8tc5z21j33xjggmp2qtlpkz2v4gywfhfn31l44tx2w91bfc2thc58j4syqp0hgxcyvA4g7754hk7gjc56kt7tc36s45mmkdz2jqqqydspytmtr3dAb9jh6fkb24f3zkfpdjj0v77f0vmrtzvzxkmxz7dklsq8gd0gstkbhlw5bgpgc3m9mAtpAcr2w15gwy5xc4blgxppl42Avnm63291z3cyp0wm3lqgmvgzdAddct423gAdqxdlfx5d4mvc0ck2gt7ktqgks4vxq1pAy5',
			user_id: 'u-1234',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'widgetsRequestWidgetURL'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.widgetsRequestWidgetURL,
		MXTechnologiesEndpointOutputSchemas.widgetsRequestWidgetURL,
		MXTechnologiesOperationDefinitions.widgetsRequestWidgetURL,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/widget_urls',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'widgetsRequestWidgetURL'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.widgetsRequestWidgetURL,
			MXTechnologiesEndpointOutputSchemas.widgetsRequestWidgetURL,
			MXTechnologiesOperationDefinitions.widgetsRequestWidgetURL,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('budgets.autoGenerateBudgets maps POST /users/{user_guid}/budgets/generate', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		budgets: [
			{
				amount: 153,
				category_guid: 'CAT-bd56d35a-a9a7-6e10-66c1-5b9cc1b6c81a',
				created_at: '2025-02-13T18:08:00+00:00',
				guid: 'BGT-6ca0e3ef-c65e-4655-8b5a-275a3c19c21d',
				is_exceeded: true,
				is_off_track: true,
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				parent_guid: '',
				percent_spent: 1276.34,
				projected_spending: 3562.4,
				revision: 561,
				transaction_total: 1952.8,
				updated_at: '2022-06-14T21:17:11+00:00',
				user_guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
			},
		],
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'budgetsAutoGenerateBudgets'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.budgetsAutoGenerateBudgets,
		MXTechnologiesEndpointOutputSchemas.budgetsAutoGenerateBudgets,
		MXTechnologiesOperationDefinitions.budgetsAutoGenerateBudgets,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/budgets/generate',
		testKey,
		{ method: 'POST', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'budgetsAutoGenerateBudgets'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.budgetsAutoGenerateBudgets,
			MXTechnologiesEndpointOutputSchemas.budgetsAutoGenerateBudgets,
			MXTechnologiesOperationDefinitions.budgetsAutoGenerateBudgets,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('budgets.listAllBudgets maps GET /users/{user_guid}/budgets', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		budgets: [
			{
				amount: 153,
				category_guid: 'CAT-bd56d35a-a9a7-6e10-66c1-5b9cc1b6c81a',
				created_at: '2025-02-13T18:08:00+00:00',
				guid: 'BGT-6ca0e3ef-c65e-4655-8b5a-275a3c19c21d',
				is_exceeded: true,
				is_off_track: true,
				metadata: '{"source":"corsair-test"}',
				name: 'MX Test',
				parent_guid: '',
				percent_spent: 1276.34,
				projected_spending: 3562.4,
				revision: 561,
				transaction_total: 1952.8,
				updated_at: '2022-06-14T21:17:11+00:00',
				user_guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'budgetsListAllBudgets'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.budgetsListAllBudgets,
		MXTechnologiesEndpointOutputSchemas.budgetsListAllBudgets,
		MXTechnologiesOperationDefinitions.budgetsListAllBudgets,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/budgets',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'budgetsListAllBudgets'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.budgetsListAllBudgets,
			MXTechnologiesEndpointOutputSchemas.budgetsListAllBudgets,
			MXTechnologiesOperationDefinitions.budgetsListAllBudgets,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('budgets.createBudget maps POST /users/{user_guid}/budgets', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			budget: {
				category_guid: 'CAT-de7c2dc7-90e6-85a2-6509-5ec10942e887',
				parent_guid: 'BGT-6be44a91-e105-f68a-4770-8c7c0a5c9778',
				amount: 1000,
				metadata: '{"source":"corsair-test"}',
				skip_webhook: true,
			},
		},
	};
	const expectedOutput = {
		budget: {
			amount: 153,
			category_guid: 'CAT-bd56d35a-a9a7-6e10-66c1-5b9cc1b6c81a',
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'BGT-6ca0e3ef-c65e-4655-8b5a-275a3c19c21d',
			is_exceeded: true,
			is_off_track: true,
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			parent_guid: '',
			percent_spent: 1276.34,
			projected_spending: 3562.4,
			revision: 561,
			transaction_total: 1952.8,
			updated_at: '2022-06-14T21:17:11+00:00',
			user_guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'budgetsCreateBudget'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.budgetsCreateBudget,
		MXTechnologiesEndpointOutputSchemas.budgetsCreateBudget,
		MXTechnologiesOperationDefinitions.budgetsCreateBudget,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/budgets',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'budgetsCreateBudget'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.budgetsCreateBudget,
			MXTechnologiesEndpointOutputSchemas.budgetsCreateBudget,
			MXTechnologiesOperationDefinitions.budgetsCreateBudget,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('budgets.readSpecificBudget maps GET /users/{user_guid}/budgets/{budget_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			budget_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		budget: {
			amount: 153,
			category_guid: 'CAT-bd56d35a-a9a7-6e10-66c1-5b9cc1b6c81a',
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'BGT-6ca0e3ef-c65e-4655-8b5a-275a3c19c21d',
			is_exceeded: true,
			is_off_track: true,
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			parent_guid: '',
			percent_spent: 1276.34,
			projected_spending: 3562.4,
			revision: 561,
			transaction_total: 1952.8,
			updated_at: '2022-06-14T21:17:11+00:00',
			user_guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'budgetsReadSpecificBudget'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.budgetsReadSpecificBudget,
		MXTechnologiesEndpointOutputSchemas.budgetsReadSpecificBudget,
		MXTechnologiesOperationDefinitions.budgetsReadSpecificBudget,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/budgets/{budget_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'budgetsReadSpecificBudget'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.budgetsReadSpecificBudget,
			MXTechnologiesEndpointOutputSchemas.budgetsReadSpecificBudget,
			MXTechnologiesOperationDefinitions.budgetsReadSpecificBudget,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('budgets.updateSpecificBudget maps PUT /users/{user_guid}/budgets/{budget_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			budget_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		budget: {
			amount: 153,
			category_guid: 'CAT-bd56d35a-a9a7-6e10-66c1-5b9cc1b6c81a',
			created_at: '2025-02-13T18:08:00+00:00',
			guid: 'BGT-6ca0e3ef-c65e-4655-8b5a-275a3c19c21d',
			is_exceeded: true,
			is_off_track: true,
			metadata: '{"source":"corsair-test"}',
			name: 'MX Test',
			parent_guid: '',
			percent_spent: 1276.34,
			projected_spending: 3562.4,
			revision: 561,
			transaction_total: 1952.8,
			updated_at: '2022-06-14T21:17:11+00:00',
			user_guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'budgetsUpdateSpecificBudget'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.budgetsUpdateSpecificBudget,
		MXTechnologiesEndpointOutputSchemas.budgetsUpdateSpecificBudget,
		MXTechnologiesOperationDefinitions.budgetsUpdateSpecificBudget,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/budgets/{budget_guid}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'budgetsUpdateSpecificBudget'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.budgetsUpdateSpecificBudget,
			MXTechnologiesEndpointOutputSchemas.budgetsUpdateSpecificBudget,
			MXTechnologiesOperationDefinitions.budgetsUpdateSpecificBudget,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('budgets.deleteBudget maps DELETE /users/{user_guid}/budgets/{budget_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			budget_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'budgetsDeleteBudget'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.budgetsDeleteBudget,
		MXTechnologiesEndpointOutputSchemas.budgetsDeleteBudget,
		MXTechnologiesOperationDefinitions.budgetsDeleteBudget,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/budgets/{budget_guid}',
		testKey,
		{
			method: 'DELETE',
			environment: 'integration',
			path: input.path,
			headers: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'budgetsDeleteBudget'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.budgetsDeleteBudget,
			MXTechnologiesEndpointOutputSchemas.budgetsDeleteBudget,
			MXTechnologiesOperationDefinitions.budgetsDeleteBudget,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('goals.listGoals maps GET /users/{user_guid}/goals', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		goals: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				amount: 4500,
				completed_at: '2025-08-15T10:30:00+00:00',
				current_amount: 1500,
				goal_type_name: 'SAVE_AMOUNT',
				guid: 'GOL-f223463-4355-48d0-rce7-fe2rb345617c',
				has_been_spent: false,
				is_complete: false,
				metadata: '{"source":"corsair-test"}',
				meta_type_name: 'VACATION',
				name: 'MX Test',
				position: 3,
				projected_to_complete_at: '2022-06-14T16:03:53-00:00',
				targeted_to_complete_at: '2026-12-08 00:00:00.000000',
				track_type_name: 'SAVINGS_TRACK',
				user_guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'goalsListGoals'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.goalsListGoals,
		MXTechnologiesEndpointOutputSchemas.goalsListGoals,
		MXTechnologiesOperationDefinitions.goalsListGoals,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/goals',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'goalsListGoals'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.goalsListGoals,
			MXTechnologiesEndpointOutputSchemas.goalsListGoals,
			MXTechnologiesOperationDefinitions.goalsListGoals,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('goals.createGoal maps POST /users/{user_guid}/goals', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			goal: {
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				amount: 4500,
				goal_type_name: 'SAVE_AMOUNT',
				meta_type_name: 'VACATION',
				name: 'MX Test',
				metadata: '{"source":"corsair-test"}',
				position: 3,
				targeted_to_complete_at: '2026-12-08 00:00:00.000000',
			},
		},
	};
	const expectedOutput = {
		goal: {
			account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			amount: 4500,
			completed_at: '2025-08-15T10:30:00+00:00',
			current_amount: 1500,
			goal_type_name: 'SAVE_AMOUNT',
			guid: 'GOL-f223463-4355-48d0-rce7-fe2rb345617c',
			has_been_spent: false,
			is_complete: false,
			metadata: '{"source":"corsair-test"}',
			meta_type_name: 'VACATION',
			name: 'MX Test',
			position: 3,
			projected_to_complete_at: '2022-06-14T16:03:53-00:00',
			targeted_to_complete_at: '2026-12-08 00:00:00.000000',
			track_type_name: 'SAVINGS_TRACK',
			user_guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'goalsCreateGoal'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.goalsCreateGoal,
		MXTechnologiesEndpointOutputSchemas.goalsCreateGoal,
		MXTechnologiesOperationDefinitions.goalsCreateGoal,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/goals',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'goalsCreateGoal'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.goalsCreateGoal,
			MXTechnologiesEndpointOutputSchemas.goalsCreateGoal,
			MXTechnologiesOperationDefinitions.goalsCreateGoal,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('goals.readGoal maps GET /users/{user_guid}/goals/{goal_guid}', async () => {
	const input = {
		path: {
			goal_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		goal: {
			account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			amount: 4500,
			completed_at: '2025-08-15T10:30:00+00:00',
			current_amount: 1500,
			goal_type_name: 'SAVE_AMOUNT',
			guid: 'GOL-f223463-4355-48d0-rce7-fe2rb345617c',
			has_been_spent: false,
			is_complete: false,
			metadata: '{"source":"corsair-test"}',
			meta_type_name: 'VACATION',
			name: 'MX Test',
			position: 3,
			projected_to_complete_at: '2022-06-14T16:03:53-00:00',
			targeted_to_complete_at: '2026-12-08 00:00:00.000000',
			track_type_name: 'SAVINGS_TRACK',
			user_guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'goalsReadGoal'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.goalsReadGoal,
		MXTechnologiesEndpointOutputSchemas.goalsReadGoal,
		MXTechnologiesOperationDefinitions.goalsReadGoal,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/goals/{goal_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'goalsReadGoal'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.goalsReadGoal,
			MXTechnologiesEndpointOutputSchemas.goalsReadGoal,
			MXTechnologiesOperationDefinitions.goalsReadGoal,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('goals.updateGoal maps PUT /users/{user_guid}/goals/{goal_guid}', async () => {
	const input = {
		path: {
			goal_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
		body: {
			goal: {
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				amount: 4500,
				goal_type_name: 'SAVE_AMOUNT',
				meta_type_name: 'VACATION',
				name: 'MX Test',
				has_been_spent: false,
				is_complete: false,
				metadata: '{"source":"corsair-test"}',
				position: 3,
				targeted_to_complete_at: '2026-12-08 00:00:00.000000',
			},
		},
	};
	const expectedOutput = {
		goal: {
			account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			amount: 4500,
			completed_at: '2025-08-15T10:30:00+00:00',
			current_amount: 1500,
			goal_type_name: 'SAVE_AMOUNT',
			guid: 'GOL-f223463-4355-48d0-rce7-fe2rb345617c',
			has_been_spent: false,
			is_complete: false,
			metadata: '{"source":"corsair-test"}',
			meta_type_name: 'VACATION',
			name: 'MX Test',
			position: 3,
			projected_to_complete_at: '2022-06-14T16:03:53-00:00',
			targeted_to_complete_at: '2026-12-08 00:00:00.000000',
			track_type_name: 'SAVINGS_TRACK',
			user_guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'goalsUpdateGoal'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.goalsUpdateGoal,
		MXTechnologiesEndpointOutputSchemas.goalsUpdateGoal,
		MXTechnologiesOperationDefinitions.goalsUpdateGoal,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/goals/{goal_guid}',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			headers: undefined,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'goalsUpdateGoal'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.goalsUpdateGoal,
			MXTechnologiesEndpointOutputSchemas.goalsUpdateGoal,
			MXTechnologiesOperationDefinitions.goalsUpdateGoal,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('goals.deleteGoal maps DELETE /users/{user_guid}/goals/{goal_guid}', async () => {
	const input = {
		path: {
			goal_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'goalsDeleteGoal'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.goalsDeleteGoal,
		MXTechnologiesEndpointOutputSchemas.goalsDeleteGoal,
		MXTechnologiesOperationDefinitions.goalsDeleteGoal,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/goals/{goal_guid}',
		testKey,
		{
			method: 'DELETE',
			environment: 'integration',
			path: input.path,
			headers: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'goalsDeleteGoal'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.goalsDeleteGoal,
			MXTechnologiesEndpointOutputSchemas.goalsDeleteGoal,
			MXTechnologiesOperationDefinitions.goalsDeleteGoal,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('goals.repositionGoals maps PUT /users/{user_guid}/goals/reposition', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			goals: [
				{ guid: 'GOL-97665947-235c-b213-ca25-8cf0174774f5', position: 1 },
			],
		},
	};
	const expectedOutput = {
		goals: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				amount: 4500,
				completed_at: '2025-08-15T10:30:00+00:00',
				current_amount: 1500,
				goal_type_name: 'SAVE_AMOUNT',
				guid: 'GOL-f223463-4355-48d0-rce7-fe2rb345617c',
				has_been_spent: false,
				is_complete: false,
				metadata: '{"source":"corsair-test"}',
				meta_type_name: 'VACATION',
				name: 'MX Test',
				position: 3,
				projected_to_complete_at: '2022-06-14T16:03:53-00:00',
				targeted_to_complete_at: '2026-12-08 00:00:00.000000',
				track_type_name: 'SAVINGS_TRACK',
				user_guid: 'USR-11141024-90b3-1bce-cac9-c06ced52ab4c',
			},
		],
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'goalsRepositionGoals'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.goalsRepositionGoals,
		MXTechnologiesEndpointOutputSchemas.goalsRepositionGoals,
		MXTechnologiesOperationDefinitions.goalsRepositionGoals,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/goals/reposition',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'goalsRepositionGoals'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.goalsRepositionGoals,
			MXTechnologiesEndpointOutputSchemas.goalsRepositionGoals,
			MXTechnologiesOperationDefinitions.goalsRepositionGoals,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('notifications.listNotifications maps GET /users/{user_guid}/notifications', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		notifications: [
			{
				channel: 'EMAIL',
				content:
					"You're projected to spend $1,920.07 more than you've budgeted for Fees & Charges. You've already spent $325.67 of $716.00.",
				created_at: '2025-02-13T18:08:00+00:00',
				deep_link_guid: 'BGT-e386a323-e452-47f2-b2fd-1ac3c18533de',
				delivered_at: null,
				entity_guid: 'BGT-e386a323-e452-47f2-b2fd-1ac3c18533de',
				guid: 'NTF-b53294f5-2356-4782-9f81-ae064c42b40a',
				has_been_delivered: true,
				has_been_viewed: false,
				notification_type: 'API_NOTIFICATION',
				subject: 'Your Fees & Charges budget projection',
				threshold: 325,
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'notificationsListNotifications'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.notificationsListNotifications,
		MXTechnologiesEndpointOutputSchemas.notificationsListNotifications,
		MXTechnologiesOperationDefinitions.notificationsListNotifications,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/notifications',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'notificationsListNotifications'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.notificationsListNotifications,
			MXTechnologiesEndpointOutputSchemas.notificationsListNotifications,
			MXTechnologiesOperationDefinitions.notificationsListNotifications,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('notifications.createNotification maps POST /users/{user_guid}/notifications', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			notification: {
				content:
					'You are projected to spend $1,920.07 more than you have budgeted for Fees & Charges. You have already spent $325.67 of $716.00.',
				subject: 'Monthly Budget Report',
			},
		},
	};
	const expectedOutput = {
		notification: {
			channel: 'EMAIL',
			content:
				"You're projected to spend $1,920.07 more than you've budgeted for Fees & Charges. You've already spent $325.67 of $716.00.",
			created_at: '2025-02-13T18:08:00+00:00',
			deep_link_guid: 'BGT-e386a323-e452-47f2-b2fd-1ac3c18533de',
			delivered_at: null,
			entity_guid: 'BGT-e386a323-e452-47f2-b2fd-1ac3c18533de',
			guid: 'NTF-b53294f5-2356-4782-9f81-ae064c42b40a',
			has_been_delivered: true,
			has_been_viewed: false,
			notification_type: 'API_NOTIFICATION',
			subject: 'Your Fees & Charges budget projection',
			threshold: 325,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'notificationsCreateNotification'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.notificationsCreateNotification,
		MXTechnologiesEndpointOutputSchemas.notificationsCreateNotification,
		MXTechnologiesOperationDefinitions.notificationsCreateNotification,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/notifications',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'notificationsCreateNotification'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.notificationsCreateNotification,
			MXTechnologiesEndpointOutputSchemas.notificationsCreateNotification,
			MXTechnologiesOperationDefinitions.notificationsCreateNotification,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('notifications.readNotifications maps GET /users/{user_guid}/notifications/{notification_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			notification_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		notification: {
			channel: 'EMAIL',
			content:
				"You're projected to spend $1,920.07 more than you've budgeted for Fees & Charges. You've already spent $325.67 of $716.00.",
			created_at: '2025-02-13T18:08:00+00:00',
			deep_link_guid: 'BGT-e386a323-e452-47f2-b2fd-1ac3c18533de',
			delivered_at: null,
			entity_guid: 'BGT-e386a323-e452-47f2-b2fd-1ac3c18533de',
			guid: 'NTF-b53294f5-2356-4782-9f81-ae064c42b40a',
			has_been_delivered: true,
			has_been_viewed: false,
			notification_type: 'API_NOTIFICATION',
			subject: 'Your Fees & Charges budget projection',
			threshold: 325,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'notificationsReadNotifications'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.notificationsReadNotifications,
		MXTechnologiesEndpointOutputSchemas.notificationsReadNotifications,
		MXTechnologiesOperationDefinitions.notificationsReadNotifications,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/notifications/{notification_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'notificationsReadNotifications'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.notificationsReadNotifications,
			MXTechnologiesEndpointOutputSchemas.notificationsReadNotifications,
			MXTechnologiesOperationDefinitions.notificationsReadNotifications,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.repeatingTransactions maps GET /users/{user_guid}/repeating_transactions', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		repeating_transactions: [
			{
				account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
				amount: 61.11,
				description: 'Dominion Energy',
				guid: 'RPT-a2264e1a-d2e6-41d9-88d2-2cfdf1143959',
				member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				merchant_guid: 'MCH-1b5d7e4d-fa29-95d1-fd0f-540b6f17d986',
				last_posted_date: '2024-12-09',
				predicted_occurs_on: '2025-01-09',
				recurrence_type: 'EVERY_MONTH',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				repeating_transaction_type: 'BILL',
				transaction_type: 'DEBIT',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'transactionsRepeatingTransactions'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.transactionsRepeatingTransactions,
		MXTechnologiesEndpointOutputSchemas.transactionsRepeatingTransactions,
		MXTechnologiesOperationDefinitions.transactionsRepeatingTransactions,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/repeating_transactions',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsRepeatingTransactions'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsRepeatingTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsRepeatingTransactions,
			MXTechnologiesOperationDefinitions.transactionsRepeatingTransactions,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.readRepeatingTransaction maps GET /users/{user_guid}/repeating_transactions/{repeating_transaction_guid}', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			repeating_transaction_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		repeating_transaction: {
			account_guid: 'ACT-06d7f44b-caae-0f6e-1384-01f52e75dcb1',
			amount: 61.11,
			description: 'Dominion Energy',
			guid: 'RPT-a2264e1a-d2e6-41d9-88d2-2cfdf1143959',
			member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
			merchant_guid: 'MCH-1b5d7e4d-fa29-95d1-fd0f-540b6f17d986',
			last_posted_date: '2024-12-09',
			predicted_occurs_on: '2025-01-09',
			recurrence_type: 'EVERY_MONTH',
			user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
			repeating_transaction_type: 'BILL',
			transaction_type: 'DEBIT',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsReadRepeatingTransaction'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsReadRepeatingTransaction,
			MXTechnologiesEndpointOutputSchemas.transactionsReadRepeatingTransaction,
			MXTechnologiesOperationDefinitions.transactionsReadRepeatingTransaction,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/repeating_transactions/{repeating_transaction_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsReadRepeatingTransaction'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsReadRepeatingTransaction,
			MXTechnologiesEndpointOutputSchemas.transactionsReadRepeatingTransaction,
			MXTechnologiesOperationDefinitions.transactionsReadRepeatingTransaction,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('insights.listInsightsByTransaction maps GET /users/{user_guid}/transactions/{transaction_guid}/insights', async () => {
	const input = {
		path: {
			transaction_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		insights: [
			{
				active_at: '2022-01-07T12:00:00Z',
				client_guid: 'CLT-abcd-1234',
				created_at: '2025-02-13T18:08:00+00:00',
				cta_clicked_at: '2022-01-13T18:13:51Z',
				description:
					"Gold's Gym charged you $36.71 more this month than normal. Did you upgrade your service?",
				guid: 'BET-abcd-1234',
				has_associated_accounts: false,
				has_associated_categories: false,
				has_associated_merchants: false,
				has_associated_repeating_transactions: false,
				has_associated_scheduled_payments: false,
				has_associated_transactions: true,
				has_been_displayed: true,
				is_dismissed: false,
				micro_call_to_action: 'Learn more',
				micro_description:
					'Netflix charged you $5.00 more this month than normal.',
				micro_title: 'Price Increase',
				template: 'SubscriptionPriceIncrease',
				title: 'Price increase',
				updated_at: '2025-02-13T18:09:00+00:00',
				user_guid: 'USR-fa7537f3-48aa-a683-a02a-b18940482f54',
				user_id: 'u-1234',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'insightsListInsightsByTransaction'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.insightsListInsightsByTransaction,
		MXTechnologiesEndpointOutputSchemas.insightsListInsightsByTransaction,
		MXTechnologiesOperationDefinitions.insightsListInsightsByTransaction,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transactions/{transaction_guid}/insights',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'insightsListInsightsByTransaction'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.insightsListInsightsByTransaction,
			MXTechnologiesEndpointOutputSchemas.insightsListInsightsByTransaction,
			MXTechnologiesOperationDefinitions.insightsListInsightsByTransaction,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.createSplitTransactions maps POST /users/{user_guid}/transactions/{transaction_guid}/split', async () => {
	const input = {
		path: {
			transaction_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				currency_code: 'USD',
				date: '2024-12-20',
				description: 'MX Technologies Payroll',
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				status: 'POSTED',
				type: 'CREDIT',
				details: {
					check_number: '1001',
					extended_transaction_type: 'partner_transaction_type',
					has_been_split: false,
					has_been_viewed: true,
					is_direct_deposit: false,
					is_expense: true,
					is_fee: false,
					is_flagged: false,
					is_hidden: false,
					is_income: false,
					is_international: false,
					is_managed_by_user: false,
					is_manual: false,
					is_recurring: false,
					is_subscription: false,
					localized_description: 'Cookie Cat Sandwich',
					localized_memo: 'Lunch',
					memo: 'Lunch',
					posted_at: '2024-12-20T12:00:00Z',
					transacted_at: '2024-12-19T12:00:00Z',
				},
			},
		],
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsCreateSplitTransactions'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsCreateSplitTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsCreateSplitTransactions,
			MXTechnologiesOperationDefinitions.transactionsCreateSplitTransactions,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transactions/{transaction_guid}/split',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsCreateSplitTransactions'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsCreateSplitTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsCreateSplitTransactions,
			MXTechnologiesOperationDefinitions.transactionsCreateSplitTransactions,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.deleteSplitTransactions maps DELETE /users/{user_guid}/transactions/{transaction_guid}/split', async () => {
	const input = {
		path: {
			transaction_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsDeleteSplitTransactions'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsDeleteSplitTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsDeleteSplitTransactions,
			MXTechnologiesOperationDefinitions.transactionsDeleteSplitTransactions,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/transactions/{transaction_guid}/split',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsDeleteSplitTransactions'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsDeleteSplitTransactions,
			MXTechnologiesEndpointOutputSchemas.transactionsDeleteSplitTransactions,
			MXTechnologiesOperationDefinitions.transactionsDeleteSplitTransactions,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.createSplitTransactionsbyAccount maps POST /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}/split', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
			transaction_identifier: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		transactions: [
			{
				amount: 61.11,
				currency_code: 'USD',
				date: '2024-12-20',
				description: 'MX Technologies Payroll',
				guid: 'TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				id: '1734681600000-178fa8095c154a55b9172f977b4c5f9a-0',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/transactions/TRN-429ad9fe-a1d2-4559-8590-885b2603f0e1',
				status: 'POSTED',
				type: 'CREDIT',
				details: {
					check_number: '1001',
					extended_transaction_type: 'partner_transaction_type',
					has_been_split: false,
					has_been_viewed: true,
					is_direct_deposit: false,
					is_expense: true,
					is_fee: false,
					is_flagged: false,
					is_hidden: false,
					is_income: false,
					is_international: false,
					is_managed_by_user: false,
					is_manual: false,
					is_recurring: false,
					is_subscription: false,
					localized_description: 'Cookie Cat Sandwich',
					localized_memo: 'Lunch',
					memo: 'Lunch',
					posted_at: '2024-12-20T12:00:00Z',
					transacted_at: '2024-12-19T12:00:00Z',
				},
			},
		],
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsCreateSplitTransactionsbyAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsCreateSplitTransactionsbyAccount,
			MXTechnologiesEndpointOutputSchemas.transactionsCreateSplitTransactionsbyAccount,
			MXTechnologiesOperationDefinitions.transactionsCreateSplitTransactionsbyAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}/split',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsCreateSplitTransactionsbyAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsCreateSplitTransactionsbyAccount,
			MXTechnologiesEndpointOutputSchemas.transactionsCreateSplitTransactionsbyAccount,
			MXTechnologiesOperationDefinitions.transactionsCreateSplitTransactionsbyAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('transactions.deleteSplitTransactionsbyAccount maps DELETE /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}/split', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			account_identifier: 'ACT-00000000-0000-0000-0000-000000000001',
			transaction_identifier: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'transactionsDeleteSplitTransactionsbyAccount'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.transactionsDeleteSplitTransactionsbyAccount,
			MXTechnologiesEndpointOutputSchemas.transactionsDeleteSplitTransactionsbyAccount,
			MXTechnologiesOperationDefinitions.transactionsDeleteSplitTransactionsbyAccount,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}/split',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'transactionsDeleteSplitTransactionsbyAccount'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.transactionsDeleteSplitTransactionsbyAccount,
			MXTechnologiesEndpointOutputSchemas.transactionsDeleteSplitTransactionsbyAccount,
			MXTechnologiesOperationDefinitions.transactionsDeleteSplitTransactionsbyAccount,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('monthlyCashFlowProfiles.readMonthlyCashFlowProfile maps GET /users/{user_identifier}/monthly_cash_flow_profile', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		monthly_cash_flow_profile: {
			guid: 'MCF-4e431124-4a29-abf9-f059-ab232ac14dbf',
			user_guid: 'USR-6c83f63c-efcc-0189-3f14-100f0bad378a',
			budgeted_income: 5000,
			budgeted_expenses: 3500,
			goals_contribution: 500,
			estimated_goals_contribution: null,
			uses_estimated_goals_contribution: false,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'monthlyCashFlowProfilesReadMonthlyCashFlowProfile'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
			MXTechnologiesEndpointOutputSchemas.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
			MXTechnologiesOperationDefinitions.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/monthly_cash_flow_profile',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'monthlyCashFlowProfilesReadMonthlyCashFlowProfile'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
			MXTechnologiesEndpointOutputSchemas.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
			MXTechnologiesOperationDefinitions.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('monthlyCashFlowProfiles.updateMonthlyCashFlowProfile maps PUT /users/{user_identifier}/monthly_cash_flow_profile', async () => {
	const input = {
		path: { user_identifier: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			monthly_cash_flow_profile: {
				goals_contribution: 500,
				uses_estimated_goals_contribution: false,
			},
		},
	};
	const expectedOutput = {
		monthly_cash_flow_profile: {
			guid: 'MCF-4e431124-4a29-abf9-f059-ab232ac14dbf',
			user_guid: 'USR-6c83f63c-efcc-0189-3f14-100f0bad378a',
			budgeted_income: 5000,
			budgeted_expenses: 3500,
			goals_contribution: 500,
			estimated_goals_contribution: null,
			uses_estimated_goals_contribution: false,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
			MXTechnologiesEndpointOutputSchemas.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
			MXTechnologiesOperationDefinitions.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/monthly_cash_flow_profile',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
			MXTechnologiesEndpointOutputSchemas.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
			MXTechnologiesOperationDefinitions.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('microdeposits.listUserMicrodeposits maps GET /users/{user_guid}/micro_deposits', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		micro_deposits: [
			{
				account_name: 'MX Test Account',
				account_number: '0000000000',
				account_type: 'CHECKING',
				email: 'mx-user@mx.test',
				first_name: 'MX',
				last_name: 'User',
				routing_number: '000000000',
				created_at: '2024-01-15T12:00:00+00:00',
				error_code: 'R03',
				error_message: null,
				guid: 'MIC-09ba578e-8448-4f7f-89e1-b62ff2517edb',
				institution_code: 'mxbank',
				institution_name: 'MX Bank',
				status: 'INITIATED',
				updated_at: '2025-02-13T18:09:00+00:00',
				verified_at: null,
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'microdepositsListUserMicrodeposits'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.microdepositsListUserMicrodeposits,
		MXTechnologiesEndpointOutputSchemas.microdepositsListUserMicrodeposits,
		MXTechnologiesOperationDefinitions.microdepositsListUserMicrodeposits,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/micro_deposits',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'microdepositsListUserMicrodeposits'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.microdepositsListUserMicrodeposits,
			MXTechnologiesEndpointOutputSchemas.microdepositsListUserMicrodeposits,
			MXTechnologiesOperationDefinitions.microdepositsListUserMicrodeposits,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('microdeposits.createMicrodeposit maps POST /users/{user_guid}/micro_deposits', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
		body: {
			micro_deposit: {
				email: 'mx-user@mx.test',
				first_name: 'MX',
				last_name: 'User',
			},
		},
	};
	const expectedOutput = {
		micro_deposit: {
			account_name: 'MX Test Account',
			account_number: '0000000000',
			account_type: 'CHECKING',
			email: 'mx-user@mx.test',
			first_name: 'MX',
			last_name: 'User',
			routing_number: '000000000',
			created_at: '2024-01-15T12:00:00+00:00',
			error_code: 'R03',
			error_message: null,
			guid: 'MIC-09ba578e-8448-4f7f-89e1-b62ff2517edb',
			institution_code: 'mxbank',
			institution_name: 'MX Bank',
			status: 'INITIATED',
			updated_at: '2025-02-13T18:09:00+00:00',
			verified_at: null,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'microdepositsCreateMicrodeposit'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.microdepositsCreateMicrodeposit,
		MXTechnologiesEndpointOutputSchemas.microdepositsCreateMicrodeposit,
		MXTechnologiesOperationDefinitions.microdepositsCreateMicrodeposit,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/micro_deposits',
		testKey,
		{
			method: 'POST',
			environment: 'integration',
			path: input.path,
			body: input.body,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'microdepositsCreateMicrodeposit'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.microdepositsCreateMicrodeposit,
			MXTechnologiesEndpointOutputSchemas.microdepositsCreateMicrodeposit,
			MXTechnologiesOperationDefinitions.microdepositsCreateMicrodeposit,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('microdeposits.readUserMicrodeposit maps GET /users/{user_guid}/micro_deposits/{micro_deposit_guid}', async () => {
	const input = {
		path: {
			micro_deposit_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		micro_deposit: {
			account_name: 'MX Test Account',
			account_number: '0000000000',
			account_type: 'CHECKING',
			email: 'mx-user@mx.test',
			first_name: 'MX',
			last_name: 'User',
			routing_number: '000000000',
			created_at: '2024-01-15T12:00:00+00:00',
			error_code: 'R03',
			error_message: null,
			guid: 'MIC-09ba578e-8448-4f7f-89e1-b62ff2517edb',
			institution_code: 'mxbank',
			institution_name: 'MX Bank',
			status: 'INITIATED',
			updated_at: '2025-02-13T18:09:00+00:00',
			verified_at: null,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'microdepositsReadUserMicrodeposit'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.microdepositsReadUserMicrodeposit,
		MXTechnologiesEndpointOutputSchemas.microdepositsReadUserMicrodeposit,
		MXTechnologiesOperationDefinitions.microdepositsReadUserMicrodeposit,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/micro_deposits/{micro_deposit_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'microdepositsReadUserMicrodeposit'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.microdepositsReadUserMicrodeposit,
			MXTechnologiesEndpointOutputSchemas.microdepositsReadUserMicrodeposit,
			MXTechnologiesOperationDefinitions.microdepositsReadUserMicrodeposit,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('microdeposits.deleteMicrodeposit maps DELETE /users/{user_guid}/micro_deposits/{micro_deposit_guid}', async () => {
	const input = {
		path: {
			micro_deposit_guid: 'ID-00000000-0000-0000-0000-000000000001',
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = undefined;
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'microdepositsDeleteMicrodeposit'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.microdepositsDeleteMicrodeposit,
		MXTechnologiesEndpointOutputSchemas.microdepositsDeleteMicrodeposit,
		MXTechnologiesOperationDefinitions.microdepositsDeleteMicrodeposit,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/micro_deposits/{micro_deposit_guid}',
		testKey,
		{ method: 'DELETE', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'microdepositsDeleteMicrodeposit'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.microdepositsDeleteMicrodeposit,
			MXTechnologiesEndpointOutputSchemas.microdepositsDeleteMicrodeposit,
			MXTechnologiesOperationDefinitions.microdepositsDeleteMicrodeposit,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('microdeposits.listUserVerifications maps GET /users/{user_guid}/account_verifications', async () => {
	const input = {
		path: { user_guid: 'USR-00000000-0000-0000-0000-000000000001' },
	};
	const expectedOutput = {
		account_verifications: [
			{
				account_name: 'MX Test Account',
				account_number: '0000000000',
				account_number_guid: '0000000000',
				account_type: 'SAVINGS',
				created_at: '2016-10-13T17:57:37.000Z',
				institution_code: 'chase',
				institution_name: 'Chase Bank',
				member_guid: 'MBR-7c6f361b-e582-15b6-60c0-358f12466b4b',
				micro_deposit_guid: 'MCD-7ed79542-884d-2b1b-dd74-501c5cc9d25b',
				routing_number: '000000000',
				updated_at: '2023-06-13T17:57:37.000Z',
				verification_method: 'MICRO_DEPOSIT',
				verified_at: '2023-06-13T17:57:37.000Z',
			},
		],
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'microdepositsListUserVerifications'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.microdepositsListUserVerifications,
		MXTechnologiesEndpointOutputSchemas.microdepositsListUserVerifications,
		MXTechnologiesOperationDefinitions.microdepositsListUserVerifications,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/account_verifications',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'microdepositsListUserVerifications'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.microdepositsListUserVerifications,
			MXTechnologiesEndpointOutputSchemas.microdepositsListUserVerifications,
			MXTechnologiesOperationDefinitions.microdepositsListUserVerifications,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('rewards.listRewards maps GET /users/{user_identifier}/members/{member_identifier}/rewards', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		rewards: [
			{
				balance: 1000,
				description: 'test rewards description here',
				guid: 'RWD-11341024-90b3-1bce-cac9-c06ced52ab4c',
				unit_type: 'POINTS',
				self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/rewards/RWD-11341024-90b3-1bce-cac9-c06ced52ab4c',
			},
		],
		pagination: {
			current_page: 1,
			per_page: 25,
			total_entries: 1,
			total_pages: 1,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'rewardsListRewards'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.rewardsListRewards,
		MXTechnologiesEndpointOutputSchemas.rewardsListRewards,
		MXTechnologiesOperationDefinitions.rewardsListRewards,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/rewards',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'rewardsListRewards'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.rewardsListRewards,
			MXTechnologiesEndpointOutputSchemas.rewardsListRewards,
			MXTechnologiesOperationDefinitions.rewardsListRewards,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('rewards.aggregateRewards maps POST /users/{user_identifier}/members/{member_identifier}/rewards', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		member_status: {
			status: 'CONNECTED',
			error: {
				error_type: 'MEMBER',
				error_code: 'REQUEST_FAILED',
				error_message:
					'There was an error attempting to process your request. The Member was created but we were unable to fulfill the data request.',
				user_message:
					"We're having trouble connecting right now. Please try again later.",
				locale: 'en',
			},
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/status',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'rewardsAggregateRewards'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.rewardsAggregateRewards,
		MXTechnologiesEndpointOutputSchemas.rewardsAggregateRewards,
		MXTechnologiesOperationDefinitions.rewardsAggregateRewards,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/rewards',
		testKey,
		{ method: 'POST', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'rewardsAggregateRewards'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.rewardsAggregateRewards,
			MXTechnologiesEndpointOutputSchemas.rewardsAggregateRewards,
			MXTechnologiesOperationDefinitions.rewardsAggregateRewards,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('rewards.readRewards maps GET /users/{user_identifier}/members/{member_identifier}/rewards/{reward_guid}', async () => {
	const input = {
		path: {
			user_identifier: 'USR-00000000-0000-0000-0000-000000000001',
			member_identifier: 'MBR-00000000-0000-0000-0000-000000000001',
			reward_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		reward: {
			balance: 1000,
			description: 'test rewards description here',
			guid: 'RWD-11341024-90b3-1bce-cac9-c06ced52ab4c',
			unit_type: 'POINTS',
			self: '/users/USR-11141024-90b3-1bce-cac9-c06ced52ab4c/members/MBR-7c6f361b-e582-15b6-60c0-358f12466b4b/rewards/RWD-11341024-90b3-1bce-cac9-c06ced52ab4c',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'rewardsReadRewards'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.rewardsReadRewards,
		MXTechnologiesEndpointOutputSchemas.rewardsReadRewards,
		MXTechnologiesOperationDefinitions.rewardsReadRewards,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_identifier}/members/{member_identifier}/rewards/{reward_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'rewardsReadRewards'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.rewardsReadRewards,
			MXTechnologiesEndpointOutputSchemas.rewardsReadRewards,
			MXTechnologiesOperationDefinitions.rewardsReadRewards,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('rewards.creditCard maps GET /credit_card_products/{credit_card_product_guid}', async () => {
	const input = {
		path: {
			credit_card_product_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		credit_card_product: {
			annual_fee: 45,
			duration_of_introductory_rate_on_balance_transfer: null,
			duration_of_introductory_rate_on_purchases: null,
			guid: 'CCA-b5bcd822-6d01-4e23-b8d6-846a225e714a',
			has_cashback_rewards: false,
			has_other_rewards: true,
			has_travel_rewards: true,
			has_zero_introductory_annual_fee: true,
			has_zero_percent_introductory_rate: false,
			has_zero_percent_introductory_rate_on_balance_transfer: true,
			is_accepting_applicants: true,
			is_active_credit_card_product: true,
			is_small_business_card: true,
			name: 'MX Test',
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'rewardsCreditCard'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.rewardsCreditCard,
		MXTechnologiesEndpointOutputSchemas.rewardsCreditCard,
		MXTechnologiesOperationDefinitions.rewardsCreditCard,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/credit_card_products/{credit_card_product_guid}',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'rewardsCreditCard'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.rewardsCreditCard,
			MXTechnologiesEndpointOutputSchemas.rewardsCreditCard,
			MXTechnologiesOperationDefinitions.rewardsCreditCard,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('verifiableCredentials.getIdentityData maps GET /vc/users/{user_guid}/members/{member_guid}/customers', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			member_guid: 'MBR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'verifiableCredentialsGetIdentityData'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetIdentityData,
			MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetIdentityData,
			MXTechnologiesOperationDefinitions.verifiableCredentialsGetIdentityData,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/vc/users/{user_guid}/members/{member_guid}/customers',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'verifiableCredentialsGetIdentityData'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetIdentityData,
			MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetIdentityData,
			MXTechnologiesOperationDefinitions.verifiableCredentialsGetIdentityData,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('verifiableCredentials.getAccountsData maps GET /vc/users/{user_guid}/members/{member_guid}/accounts', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			member_guid: 'MBR-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'verifiableCredentialsGetAccountsData'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetAccountsData,
			MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetAccountsData,
			MXTechnologiesOperationDefinitions.verifiableCredentialsGetAccountsData,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/vc/users/{user_guid}/members/{member_guid}/accounts',
		testKey,
		{ method: 'GET', environment: 'integration', path: input.path },
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'verifiableCredentialsGetAccountsData'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetAccountsData,
			MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetAccountsData,
			MXTechnologiesOperationDefinitions.verifiableCredentialsGetAccountsData,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('verifiableCredentials.getTransactionsData maps GET /vc/users/{user_guid}/accounts/{account_guid}/transactions', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			account_guid: 'ACT-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result =
		await executeMXOperation<'verifiableCredentialsGetTransactionsData'>(
			{ key: testKey, environment: 'integration' },
			input,
			MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetTransactionsData,
			MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetTransactionsData,
			MXTechnologiesOperationDefinitions.verifiableCredentialsGetTransactionsData,
		);
	expect(requestMock).toHaveBeenCalledWith(
		'/vc/users/{user_guid}/accounts/{account_guid}/transactions',
		testKey,
		{
			method: 'GET',
			environment: 'integration',
			path: input.path,
			query: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'verifiableCredentialsGetTransactionsData'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetTransactionsData,
			MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetTransactionsData,
			MXTechnologiesOperationDefinitions.verifiableCredentialsGetTransactionsData,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});

test('microdeposits.verifyMicrodeposit maps PUT /users/{user_guid}/micro_deposits/{micro_deposit_guid}/verify', async () => {
	const input = {
		path: {
			user_guid: 'USR-00000000-0000-0000-0000-000000000001',
			micro_deposit_guid: 'ID-00000000-0000-0000-0000-000000000001',
		},
	};
	const expectedOutput = {
		micro_deposit: {
			account_name: 'MX Test Account',
			account_number: '0000000000',
			account_type: 'CHECKING',
			email: 'mx-user@mx.test',
			first_name: 'MX',
			last_name: 'User',
			routing_number: '000000000',
			created_at: '2024-01-15T12:00:00+00:00',
			error_code: 'R03',
			error_message: null,
			guid: 'MIC-09ba578e-8448-4f7f-89e1-b62ff2517edb',
			institution_code: 'mxbank',
			institution_name: 'MX Bank',
			status: 'INITIATED',
			updated_at: '2025-02-13T18:09:00+00:00',
			verified_at: null,
		},
	};
	requestMock.mockReset();
	requestMock.mockResolvedValue(expectedOutput);
	const result = await executeMXOperation<'microdepositsVerifyMicrodeposit'>(
		{ key: testKey, environment: 'integration' },
		input,
		MXTechnologiesEndpointInputSchemas.microdepositsVerifyMicrodeposit,
		MXTechnologiesEndpointOutputSchemas.microdepositsVerifyMicrodeposit,
		MXTechnologiesOperationDefinitions.microdepositsVerifyMicrodeposit,
	);
	expect(requestMock).toHaveBeenCalledWith(
		'/users/{user_guid}/micro_deposits/{micro_deposit_guid}/verify',
		testKey,
		{
			method: 'PUT',
			environment: 'integration',
			path: input.path,
			body: undefined,
		},
	);
	expect(result).toEqual(expectedOutput);
	requestMock.mockClear();
	await expect(
		executeMXOperation<'microdepositsVerifyMicrodeposit'>(
			{ key: testKey, environment: 'integration' },
			{ ...input, undocumented_field: 'must be rejected' },
			MXTechnologiesEndpointInputSchemas.microdepositsVerifyMicrodeposit,
			MXTechnologiesEndpointOutputSchemas.microdepositsVerifyMicrodeposit,
			MXTechnologiesOperationDefinitions.microdepositsVerifyMicrodeposit,
		),
	).rejects.toThrow('Invalid MX Platform API input');
	expect(requestMock).not.toHaveBeenCalled();
});
