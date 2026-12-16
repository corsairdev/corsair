import { logEventFromContext } from 'corsair/core';
import type { ZohoBiginEndpoints } from '..';
import { makeZohoBiginRequest } from '../client';
import type { ZohoBiginEndpointOutputs } from './types';

export const deleteAttachment: ZohoBiginEndpoints['deleteAttachment'] = async (
	ctx,
	input,
) => {
	const { module, recordId, attachmentId } = input;
	const response = await makeZohoBiginRequest<
		ZohoBiginEndpointOutputs['deleteAttachment']
	>(`${module}/${recordId}/Attachments/${attachmentId}`, ctx, {
		method: 'DELETE',
	});

	await logEventFromContext(
		ctx,
		'zohobigin.attachments.delete',
		{ module, recordId, attachmentId },
		'completed',
	);
	return response;
};

export const downloadAttachment: ZohoBiginEndpoints['downloadAttachment'] =
	async (ctx, input) => {
		const { module, recordId, attachmentId } = input;
		const response = await makeZohoBiginRequest<
			ZohoBiginEndpointOutputs['downloadAttachment']
		>(`${module}/${recordId}/Attachments/${attachmentId}`, ctx, {
			method: 'GET',
		});

		await logEventFromContext(
			ctx,
			'zohobigin.attachments.download',
			{ module, recordId, attachmentId },
			'completed',
		);
		return response;
	};

export const getAttachments: ZohoBiginEndpoints['getAttachments'] = async (
	ctx,
	input,
) => {
	const { module, recordId, page, per_page, fields } = input;
	const response = await makeZohoBiginRequest<
		ZohoBiginEndpointOutputs['getAttachments']
	>(`${module}/${recordId}/Attachments`, ctx, {
		method: 'GET',
		query: { page, per_page, fields },
	});

	await logEventFromContext(
		ctx,
		'zohobigin.attachments.get',
		{ module, recordId },
		'completed',
	);
	return response;
};

export const uploadAttachment: ZohoBiginEndpoints['uploadAttachment'] = async (
	ctx,
	input,
) => {
	const { module, recordId, file, attachmentUrl, attachment_url } = input;
	const resolvedAttachmentUrl = attachmentUrl ?? attachment_url;
	const response = await makeZohoBiginRequest<
		ZohoBiginEndpointOutputs['uploadAttachment']
	>(`${module}/${recordId}/Attachments`, ctx, {
		method: 'POST',
		formData: file
			? { file }
			: resolvedAttachmentUrl
				? { attachmentUrl: resolvedAttachmentUrl }
				: undefined,
	});

	await logEventFromContext(
		ctx,
		'zohobigin.attachments.upload',
		{ module, recordId },
		'completed',
	);
	return response;
};
