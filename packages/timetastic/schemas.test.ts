import type { z } from 'zod';
import {
	timetasticEndpointInputSchemas,
	timetasticEndpointOutputSchemas,
	timetasticEndpointSchemas,
} from './index';

it('retains operation-specific schema types for holidays.list', () => {
	type Input = z.input<
		(typeof timetasticEndpointInputSchemas)['holidays.list']
	>;
	const input: Input = { DepartmentId: 4, PageNumber: 2, Status: 'Approved' };
	const data = {
		holidays: [{ id: 11, userId: 7, leaveTypeId: 2 }],
		pageNumber: 2,
		totalRecords: 101,
	};
	expect(timetasticEndpointSchemas['holidays.list'].input.parse(input)).toEqual(
		input,
	);
	expect(timetasticEndpointInputSchemas['holidays.list'].parse(input)).toEqual(
		input,
	);
	expect(
		timetasticEndpointSchemas['holidays.list'].output.parse(data).holidays?.[0]
			?.id,
	).toBe(11);
	expect(
		timetasticEndpointOutputSchemas['holidays.list'].parse(data).holidays?.[0]
			?.id,
	).toBe(11);
});
