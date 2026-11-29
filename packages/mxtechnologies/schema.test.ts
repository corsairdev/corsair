import {
	MXTechnologiesEndpointInputSchemas,
	MXTechnologiesEndpointOutputSchemas,
} from './endpoints/types';
import {
	mxtechnologiesEndpointMeta,
	mxtechnologiesEndpointsNested,
} from './index';

function registeredEndpointPaths(): string[] {
	const paths: string[] = [];
	for (const [group, operations] of Object.entries(
		mxtechnologiesEndpointsNested,
	)) {
		for (const operation of Object.keys(operations)) {
			paths.push(`${group}.${operation}`);
		}
	}
	return paths.sort();
}

function schemaKeyForPath(path: string): string {
	const [group, operation] = path.split('.');
	return `${group}${operation?.[0]?.toUpperCase() ?? ''}${operation?.slice(1) ?? ''}`;
}

describe('MX Technologies endpoint schema registry', () => {
	test('registers input, output, and risk schemas for all 167 operations', () => {
		const paths = registeredEndpointPaths();
		expect(paths).toHaveLength(167);
		const schemaKeys = paths.map(schemaKeyForPath).sort();
		expect(Object.keys(MXTechnologiesEndpointInputSchemas).sort()).toEqual(
			schemaKeys,
		);
		expect(Object.keys(MXTechnologiesEndpointOutputSchemas).sort()).toEqual(
			schemaKeys,
		);
		expect(Object.keys(mxtechnologiesEndpointMeta).sort()).toEqual(paths);
	});

	test('uses only supported risk levels and marks irreversible operations', () => {
		const levels = Object.values(mxtechnologiesEndpointMeta).map(
			(metadata) => metadata.riskLevel,
		);
		expect(levels).toContain('read');
		expect(levels).toContain('write');
		expect(levels).toContain('destructive');
		expect(mxtechnologiesEndpointMeta['users.deleteUser']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
		expect(mxtechnologiesEndpointMeta['accounts.blockAccount']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
		for (const path of [
			'achReturns.createACHReturn',
			'microdeposits.createMicrodeposit',
			'notifications.createNotification',
		] as const) {
			expect(mxtechnologiesEndpointMeta[path]).toMatchObject({
				riskLevel: 'destructive',
				irreversible: true,
			});
		}
		for (const path of [
			'investmentHoldings.listHoldingsByMember',
			'investmentHoldings.listHoldings',
			'investmentHoldings.readHolding',
			'investmentHoldings.listHoldingsByAccount',
			'investmentHoldings.deactivateUser',
		] as const) {
			expect(mxtechnologiesEndpointMeta[path].riskLevel).toBe('write');
		}
		expect(
			mxtechnologiesEndpointMeta['microdeposits.readUserMicrodeposit']
				.riskLevel,
		).toBe('write');
	});

	test('rejects undocumented request properties at the root and inside bodies', () => {
		expect(
			MXTechnologiesEndpointInputSchemas.institutionsListInstitutions.safeParse(
				{
					unexpected: 'not documented',
				},
			).success,
		).toBe(false);
		expect(
			MXTechnologiesEndpointInputSchemas.usersCreateUser.safeParse({
				body: { user: { email: 'mx-user@mx.test', undocumented: true } },
			}).success,
		).toBe(false);
	});

	test('checks documented enum values and parameter shapes', () => {
		const createMember = MXTechnologiesEndpointInputSchemas.membersCreateMember;
		const valid = {
			path: { user_identifier: 'USR-test' },
			body: {
				member: {
					institution_code: 'mxbank',
					credentials: [{ guid: 'CRD-test', value: 'test-credential' }],
				},
				data_request: { products: ['transactions'] },
			},
		};
		expect(createMember.safeParse(valid).success).toBe(true);
		expect(
			createMember.safeParse({
				...valid,
				body: {
					member: {
						institution_code: 'mxbank',
						credentials: [{ guid: 'CRD-test', value: 'test-credential' }],
					},
					data_request: { products: ['not_a_product'] },
				},
			}).success,
		).toBe(false);
	});

	test('requires product data and credentials unless member creation uses OAuth', () => {
		const createMember = MXTechnologiesEndpointInputSchemas.membersCreateMember;
		const base = {
			path: { user_identifier: 'USR-test' },
			body: {
				member: { institution_code: 'mxbank' },
				data_request: { products: ['transactions'] },
			},
		};
		expect(createMember.safeParse(base).success).toBe(false);
		expect(
			createMember.safeParse({
				...base,
				body: {
					member: { institution_code: 'mxbank', is_oauth: true },
					data_request: { products: ['transactions'] },
				},
			}).success,
		).toBe(true);
		expect(
			createMember.safeParse({
				...base,
				body: { member: { institution_code: 'mxbank', is_oauth: true } },
			}).success,
		).toBe(false);
	});

	test('validates pre-initiation and full microdeposit request requirements', () => {
		const createMicrodeposit =
			MXTechnologiesEndpointInputSchemas.microdepositsCreateMicrodeposit;
		const preInitiated = {
			path: { user_guid: 'USR-test' },
			body: {
				micro_deposit: {
					email: 'mx-user@mx.test',
					first_name: 'MX',
					last_name: 'User',
				},
			},
		};
		expect(createMicrodeposit.safeParse(preInitiated).success).toBe(true);
		expect(
			createMicrodeposit.safeParse({
				...preInitiated,
				body: { micro_deposit: { account_number: '3331261' } },
			}).success,
		).toBe(false);
		expect(
			createMicrodeposit.safeParse({
				...preInitiated,
				body: {
					micro_deposit: {
						account_number: '3331261',
						account_type: 'CHECKING',
						routing_number: '091000019',
						email: 'mx-user@mx.test',
						first_name: 'MX',
						last_name: 'User',
					},
				},
			}).success,
		).toBe(true);
	});

	test('rejects malformed provider output instead of inventing a response', () => {
		expect(
			MXTechnologiesEndpointOutputSchemas.institutionsListInstitutions.safeParse(
				{
					institutions: 'not an array',
					pagination: {
						current_page: 1,
						per_page: 25,
						total_entries: 0,
						total_pages: 0,
					},
				},
			).success,
		).toBe(false);
		expect(
			MXTechnologiesEndpointOutputSchemas.usersDeleteUser.safeParse({}).success,
		).toBe(false);
	});
});
