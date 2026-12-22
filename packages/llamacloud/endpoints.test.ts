// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { operations } from './endpoints';
import { llamacloud, llamacloudEndpointSchemas } from './index';

const key = 'fixture-key';
const plugin = llamacloud({ key, region: 'eu' });
const {
	llamacloud: { api },
} = createCorsair({ plugins: [plugin] });
const base = 'https://api.cloud.eu.llamaindex.ai/api/';
const wire = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('Unexpected request');
	});
afterEach(() => jest.restoreAllMocks());
type Case = {
	id: keyof typeof operations;
	call: () => Promise<unknown>;
	path: string;
	method: string;
	response: unknown;
	expected?: unknown;
	risk: string;
	body?: object;
	status?: number;
	binary?: boolean;
	form?: boolean;
};
// Includes published response examples from the provider reference.
const cases: Case[] = [
	{
		id: 'projects.list',
		call: () => api.projects.list({ page_size: 5, page_token: 'next+' }),
		response: {
			items: [
				{
					id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					organization_id: '149744dd-9002-4411-a6c7-9635da372caa',
					name: 'Research',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
		path: 'v2/projects?page_size=5&page_token=next%2B',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			items: [
				{
					id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					organization_id: '149744dd-9002-4411-a6c7-9635da372caa',
					name: 'Research',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
	},
	{
		id: 'projects.get',
		call: () =>
			api.projects.get({ project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a' }),
		response: {
			id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			organization_id: '149744dd-9002-4411-a6c7-9635da372caa',
			name: 'Research',
		},
		path: 'v2/projects/a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			organization_id: '149744dd-9002-4411-a6c7-9635da372caa',
			name: 'Research',
		},
	},
	{
		id: 'organizations.list',
		call: () => api.organizations.list({ page_size: 5, page_token: 'next+' }),
		response: {
			items: [{ id: '149744dd-9002-4411-a6c7-9635da372caa', name: 'Acme' }],
			next_page_token: null,
			total_size: 1,
		},
		path: 'v2/organizations?page_size=5&page_token=next%2B',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			items: [{ id: '149744dd-9002-4411-a6c7-9635da372caa', name: 'Acme' }],
			next_page_token: null,
			total_size: 1,
		},
	},
	{
		id: 'organizations.get',
		call: () =>
			api.organizations.get({
				organization_id: '149744dd-9002-4411-a6c7-9635da372caa',
			}),
		response: { id: '149744dd-9002-4411-a6c7-9635da372caa', name: 'Acme' },
		path: 'v2/organizations/149744dd-9002-4411-a6c7-9635da372caa',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: { id: '149744dd-9002-4411-a6c7-9635da372caa', name: 'Acme' },
	},
	{
		id: 'files.list',
		call: () => api.files.list({ page_size: 5, page_token: 'next+' }),
		response: {
			items: [
				{
					id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					name: 'report.txt',
					file_size: 6,
					purpose: 'parse',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
		path: 'v1/beta/files?page_size=5&page_token=next%2B',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			items: [
				{
					id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					name: 'report.txt',
					file_size: 6,
					purpose: 'parse',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
	},
	{
		id: 'files.get',
		call: () =>
			api.files.get({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				file_id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
			}),
		response: {
			id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			name: 'report.txt',
			file_size: 6,
			purpose: 'parse',
			download_url: { url: 'private' },
		},
		path: 'v1/beta/files/119362a8-842a-4325-b1c7-7f6d4574cd21?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			name: 'report.txt',
			file_size: 6,
			purpose: 'parse',
		},
	},
	{
		id: 'files.upload',
		call: () =>
			api.files.upload({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				filename: 'report.txt',
				base64: 'UmVwb3J0',
				purpose: 'parse',
			}),
		response: {
			id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			name: 'report.txt',
			file_size: 6,
			purpose: 'parse',
		},
		path: 'v1/beta/files?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'POST',
		risk: 'write',
		form: true,
		expected: {
			id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			name: 'report.txt',
			file_size: 6,
			purpose: 'parse',
		},
	},
	{
		id: 'directories.list',
		call: () => api.directories.list({ page_size: 5, page_token: 'next+' }),
		response: {
			items: [
				{
					id: 'dir-123',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					name: 'Reports',
					type: 'user',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
		path: 'v1/beta/directories?page_size=5&page_token=next%2B',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			items: [
				{
					id: 'dir-123',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					name: 'Reports',
					type: 'user',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
	},
	{
		id: 'directories.get',
		call: () =>
			api.directories.get({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				directory_id: 'dir-123',
			}),
		response: {
			id: 'dir-123',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			name: 'Reports',
			type: 'user',
		},
		path: 'v1/beta/directories/dir-123?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			id: 'dir-123',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			name: 'Reports',
			type: 'user',
		},
	},
	{
		id: 'directories.create',
		call: () =>
			api.directories.create({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				name: 'Reports',
			}),
		response: {
			id: 'dir-123',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			name: 'Reports',
			type: 'user',
		},
		path: 'v1/beta/directories?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'POST',
		risk: 'write',
		body: { name: 'Reports' },
		form: false,
		expected: {
			id: 'dir-123',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			name: 'Reports',
			type: 'user',
		},
	},
	{
		id: 'directories.rename',
		call: () =>
			api.directories.rename({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				directory_id: 'dir-123',
				name: 'Reports',
			}),
		response: {
			id: 'dir-123',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			name: 'Reports',
			type: 'user',
		},
		path: 'v1/beta/directories/dir-123?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'PATCH',
		risk: 'write',
		body: { name: 'Reports' },
		form: false,
		expected: {
			id: 'dir-123',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			name: 'Reports',
			type: 'user',
		},
	},
	{
		id: 'directories.listFiles',
		call: () =>
			api.directories.listFiles({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				directory_id: 'dir-123',
				page_size: 5,
			}),
		response: {
			items: [
				{
					id: 'df-3',
					directory_id: 'dir-123',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					unique_id: '2025',
					display_name: 'report.txt',
					file_id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
				},
			],
			next_page_token: null,
		},
		path: 'v1/beta/directories/dir-123/files?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a&page_size=5',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			items: [
				{
					id: 'df-3',
					directory_id: 'dir-123',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					unique_id: '2025',
					display_name: 'report.txt',
					file_id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
				},
			],
			next_page_token: null,
		},
	},
	{
		id: 'directories.getFile',
		call: () =>
			api.directories.getFile({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				directory_id: 'dir-123',
				directory_file_id: 'df-3',
			}),
		response: {
			id: 'df-3',
			directory_id: 'dir-123',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			unique_id: '2025',
			display_name: 'report.txt',
			file_id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
			download_url: { url: 'private' },
		},
		path: 'v1/beta/directories/dir-123/files/df-3?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			id: 'df-3',
			directory_id: 'dir-123',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			unique_id: '2025',
			display_name: 'report.txt',
			file_id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
		},
	},
	{
		id: 'parse.list',
		call: () => api.parse.list({ page_size: 5, page_token: 'next+' }),
		response: {
			items: [
				{
					id: 'task-12',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					status: 'COMPLETED',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
		path: 'v2/parse?page_size=5&page_token=next%2B',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			items: [
				{
					id: 'task-12',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					status: 'COMPLETED',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
	},
	{
		id: 'parse.get',
		call: () =>
			api.parse.get({
				job_id: 'task-12',
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				expand: ['markdown'],
			}),
		response: {
			job: {
				id: 'task-12',
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				status: 'COMPLETED',
			},
			markdown: {
				pages: [{ page_number: 1, success: true, markdown: 'Report' }],
			},
			raw_parameters: { private: true },
		},
		path: 'v2/parse/task-12?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a&expand=markdown',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			job: {
				id: 'task-12',
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				status: 'COMPLETED',
			},
			markdown: {
				pages: [{ page_number: 1, success: true, markdown: 'Report' }],
			},
		},
	},
	{
		id: 'parse.create',
		call: () =>
			api.parse.create({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				file_id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
				tier: 'fast',
				version: 'latest',
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'PENDING',
		},
		path: 'v2/parse?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'POST',
		risk: 'destructive',
		body: {
			file_id: '119362a8-842a-4325-b1c7-7f6d4574cd21',
			tier: 'fast',
			version: 'latest',
		},
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'PENDING',
		},
	},
	{
		id: 'parse.cancel',
		call: () =>
			api.parse.cancel({
				job_id: 'task-12',
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'CANCELLED',
		},
		path: 'v2/parse/task-12/cancel?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'POST',
		risk: 'destructive',
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'CANCELLED',
		},
	},
	{
		id: 'extract.list',
		call: () => api.extract.list({ page_size: 5, page_token: 'next+' }),
		response: {
			items: [
				{
					id: 'task-12',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					status: 'COMPLETED',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
		path: 'v2/extract?page_size=5&page_token=next%2B',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			items: [
				{
					id: 'task-12',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					status: 'COMPLETED',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
	},
	{
		id: 'extract.get',
		call: () =>
			api.extract.get({
				job_id: 'task-12',
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'COMPLETED',
			extract_result: { invoice_number: 'INV-123' },
		},
		path: 'v2/extract/task-12?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'COMPLETED',
			extract_result: { invoice_number: 'INV-123' },
		},
	},
	{
		id: 'extract.create',
		call: () =>
			api.extract.create({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				file_input: '119362a8-842a-4325-b1c7-7f6d4574cd21',
				configuration_id: 'cfg-1',
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'PENDING',
		},
		path: 'v2/extract?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'POST',
		risk: 'destructive',
		body: {
			file_input: '119362a8-842a-4325-b1c7-7f6d4574cd21',
			configuration_id: 'cfg-1',
		},
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'PENDING',
		},
	},
	{
		id: 'extract.cancel',
		call: () =>
			api.extract.cancel({
				job_id: 'task-12',
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'CANCELLED',
		},
		path: 'v2/extract/task-12/cancel?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'POST',
		risk: 'destructive',
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'CANCELLED',
		},
	},
	{
		id: 'classify.list',
		call: () => api.classify.list({ page_size: 5, page_token: 'next+' }),
		response: {
			items: [
				{
					id: 'task-12',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					status: 'COMPLETED',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
		path: 'v2/classify?page_size=5&page_token=next%2B',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			items: [
				{
					id: 'task-12',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					status: 'COMPLETED',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
	},
	{
		id: 'classify.get',
		call: () =>
			api.classify.get({
				job_id: 'task-12',
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'COMPLETED',
			result: {
				confidence: 0.95,
				type: 'invoice',
				reasoning: 'Invoice number',
			},
		},
		path: 'v2/classify/task-12?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'COMPLETED',
			result: {
				confidence: 0.95,
				type: 'invoice',
				reasoning: 'Invoice number',
			},
		},
	},
	{
		id: 'classify.create',
		call: () =>
			api.classify.create({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				file_input: '119362a8-842a-4325-b1c7-7f6d4574cd21',
				configuration_id: 'cfg-1',
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'PENDING',
		},
		path: 'v2/classify?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'POST',
		risk: 'destructive',
		body: {
			file_input: '119362a8-842a-4325-b1c7-7f6d4574cd21',
			configuration_id: 'cfg-1',
		},
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'PENDING',
		},
	},
	{
		id: 'classify.cancel',
		call: () =>
			api.classify.cancel({
				job_id: 'task-12',
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'CANCELLED',
		},
		path: 'v2/classify/task-12/cancel?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'POST',
		risk: 'destructive',
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'CANCELLED',
		},
	},
	{
		id: 'batches.list',
		call: () => api.batches.list({ page_size: 5, page_token: 'next+' }),
		response: {
			items: [
				{
					id: 'task-12',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					status: 'COMPLETED',
					source_directory_id: 'dir-123',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
		path: 'v2/batches?page_size=5&page_token=next%2B',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			items: [
				{
					id: 'task-12',
					project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					status: 'COMPLETED',
					source_directory_id: 'dir-123',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
	},
	{
		id: 'batches.get',
		call: () =>
			api.batches.get({
				batch_id: 'task-12',
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				expand: ['results'],
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'COMPLETED',
			source_directory_id: 'dir-123',
			results: [
				{
					source_directory_file_id: 'df-3',
					job_reference: { type: 'parse', id: 'job-1' },
				},
			],
		},
		path: 'v2/batches/task-12?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a&expand=results',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'COMPLETED',
			source_directory_id: 'dir-123',
			results: [
				{
					source_directory_file_id: 'df-3',
					job_reference: { type: 'parse', id: 'job-1' },
				},
			],
		},
	},
	{
		id: 'batches.cancel',
		call: () =>
			api.batches.cancel({
				batch_id: 'task-12',
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'CANCELLED',
			source_directory_id: 'dir-123',
		},
		path: 'v2/batches/task-12/cancel?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'POST',
		risk: 'destructive',
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			status: 'CANCELLED',
			source_directory_id: 'dir-123',
		},
	},
	{
		id: 'parse.delete',
		call: () =>
			api.parse.delete({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				job_id: 'task-12',
			}),
		response: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		},
		path: 'v2/parse/task-12?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'DELETE',
		risk: 'destructive',
		form: false,
		expected: {
			id: 'task-12',
			project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		},
	},
	{
		id: 'webhookConfigs.list',
		call: () => api.webhookConfigs.list({ page_size: 5, page_token: 'next+' }),
		response: {
			items: [
				{
					id: 'whc-123',
					tenant_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					tenant_type: 'project',
					has_secret: true,
					webhook_events: ['parse.success', 'parse.error'],
					webhook_output_format: 'json',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
		path: 'v2/webhook-configs?page_size=5&page_token=next%2B',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			items: [
				{
					id: 'whc-123',
					tenant_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
					tenant_type: 'project',
					has_secret: true,
					webhook_events: ['parse.success', 'parse.error'],
					webhook_output_format: 'json',
				},
			],
			next_page_token: null,
			total_size: 1,
		},
	},
	{
		id: 'webhookConfigs.get',
		call: () =>
			api.webhookConfigs.get({
				project_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
				config_id: 'whc-123',
			}),
		response: {
			id: 'whc-123',
			tenant_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			tenant_type: 'project',
			has_secret: true,
			webhook_events: ['parse.success', 'parse.error'],
			webhook_output_format: 'json',
			webhook_url: 'private',
			webhook_headers: { Authorization: 'private' },
			webhook_signing_secret: 'private',
		},
		path: 'v1/beta/webhook-configs/whc-123?project_id=a9a57884-921e-4ec2-b555-f4e5a97ec02a',
		method: 'GET',
		risk: 'read',
		form: false,
		expected: {
			id: 'whc-123',
			tenant_id: 'a9a57884-921e-4ec2-b555-f4e5a97ec02a',
			tenant_type: 'project',
			has_secret: true,
			webhook_events: ['parse.success', 'parse.error'],
			webhook_output_format: 'json',
		},
	},
];
it.each(cases)(
	'$id sends authenticated requests and validates results',
	async (c) => {
		const mock = wire().mockResolvedValueOnce(Response.json(c.response));
		const value = await c.call();
		expect(value).toEqual(c.expected ?? c.response);
		expect(mock).toHaveBeenCalledTimes(1);
		const [address, init] = mock.mock.calls[0]!;
		expect(String(address)).toBe(base + c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe('Bearer ' + key);
		if (c.form) {
			const form = init?.body as FormData;
			expect(form.get('purpose')).toBe('parse');
			const file = form.get('file') as File;
			expect(file.name).toBe('report.txt');
			expect(await file.text()).toBe('Report');
		} else if (c.body) expect(JSON.parse(String(init?.body))).toEqual(c.body);
		else expect(init?.body).toBeUndefined();
		expect(operations[c.id].riskLevel).toBe(c.risk);
	},
);
it('covers the complete endpoint map', () => {
	expect([...cases.map((c) => c.id), ...[]].sort()).toEqual(
		Object.keys(llamacloudEndpointSchemas).sort(),
	);
});
it.each([307, 401, 403, 404, 429, 500])(
	'preserves HTTP %i and retry delay without leaks or replay',
	async (status) => {
		const mock = wire().mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '3' } }),
		);
		const failure: unknown = await cases[15]!.call().catch((e: unknown) => e);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 3000 });
		expect(JSON.stringify(failure)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects malformed successes without echoing the payload', async () => {
	wire()
		.mockResolvedValueOnce(Response.json({ error: key }))
		.mockResolvedValueOnce(new Response(key));
	await expect(api.projects.list({})).rejects.toThrow('Unexpected');
	await expect(api.projects.list({})).rejects.toThrow('Expected JSON');
});
it('rejects invalid arguments before sending', async () => {
	const mock = wire();
	await expect(api.parse.get({ job_id: '..' })).rejects.toThrow();
	await expect(api.classify.list({ page_size: 101 })).rejects.toThrow();
	await expect(api.files.get({ file_id: 'invalid' })).rejects.toThrow();
	await expect(
		api.files.upload({
			filename: '../report.txt',
			purpose: 'parse',
			base64: 'YQ==',
		}),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
const build = plugin.keyBuilder!;
function resolveKey(
	tenantId: string,
	hasExplicitAccount?: boolean,
	saved?: string,
) {
	// The builder only reads these getters. Other key-manager methods require
	// a configured database and would make this isolation test depend on storage.
	return build(
		{
			authType: 'api_key',
			options: plugin.options,
			tenantId,
			hasExplicitAccount,
			keys: { get_api_key: async () => saved, get_region: async () => null },
		} as Parameters<typeof build>[0],
		'endpoint',
	);
}
it('isolates account and tenant credentials and uses per-field defaults', async () => {
	expect(JSON.parse(await resolveKey('default', false, 'stored'))).toEqual({
		key: 'stored',
		region: 'eu',
	});
	await expect(resolveKey('other', false)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default', true)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default')).rejects.toBeInstanceOf(AuthMissingError);
});
