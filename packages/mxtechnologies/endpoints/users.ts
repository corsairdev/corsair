import { logEventFromContext } from 'corsair/core';
import type { MXTechnologiesEndpoints } from '..';
import {
	executeMXOperation,
	MXTechnologiesOperationDefinitions,
} from './runtime';
import {
	MXTechnologiesEndpointInputSchemas,
	MXTechnologiesEndpointOutputSchemas,
} from './types';

export const listUsers: MXTechnologiesEndpoints['usersListUsers'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'usersListUsers'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.usersListUsers,
		MXTechnologiesEndpointOutputSchemas.usersListUsers,
		MXTechnologiesOperationDefinitions.usersListUsers,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.users.listUsers',
		{ method: 'GET' },
		'completed',
	);
	return result;
};

export const createUser: MXTechnologiesEndpoints['usersCreateUser'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'usersCreateUser'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.usersCreateUser,
		MXTechnologiesEndpointOutputSchemas.usersCreateUser,
		MXTechnologiesOperationDefinitions.usersCreateUser,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.users.createUser',
		{ method: 'POST' },
		'completed',
	);
	return result;
};

export const readUser: MXTechnologiesEndpoints['usersReadUser'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'usersReadUser'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.usersReadUser,
		MXTechnologiesEndpointOutputSchemas.usersReadUser,
		MXTechnologiesOperationDefinitions.usersReadUser,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.users.readUser',
		{ method: 'GET' },
		'completed',
	);
	return result;
};

export const updateUser: MXTechnologiesEndpoints['usersUpdateUser'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'usersUpdateUser'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.usersUpdateUser,
		MXTechnologiesEndpointOutputSchemas.usersUpdateUser,
		MXTechnologiesOperationDefinitions.usersUpdateUser,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.users.updateUser',
		{ method: 'PUT' },
		'completed',
	);
	return result;
};

export const deleteUser: MXTechnologiesEndpoints['usersDeleteUser'] = async (
	ctx,
	input,
) => {
	const result = await executeMXOperation<'usersDeleteUser'>(
		{ key: ctx.key, environment: ctx.options.environment },
		input,
		MXTechnologiesEndpointInputSchemas.usersDeleteUser,
		MXTechnologiesEndpointOutputSchemas.usersDeleteUser,
		MXTechnologiesOperationDefinitions.usersDeleteUser,
	);
	await logEventFromContext(
		ctx,
		'mxtechnologies.users.deleteUser',
		{ method: 'DELETE' },
		'completed',
	);
	return result;
};
