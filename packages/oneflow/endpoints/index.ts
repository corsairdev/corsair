import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { OneflowContext } from '../index';
import { routes } from './routes';
import {
	oneflowEndpointInputSchemas as inputs,
	oneflowEndpointOutputSchemas as outputs,
} from './types';

type Op = keyof typeof routes;
type Input<K extends Op> = z.input<(typeof inputs)[K]>;
type Output<K extends Op> = z.output<(typeof outputs)[K]>;
function operation<K extends Op>(
	id: K,
): CorsairEndpoint<OneflowContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const checked = inputs[id].safeParse(args);
		if (!checked.success) throw new Error('Invalid Oneflow input for ' + id);
		const raw = await send(ctx.key, routes[id], checked.data);
		const result = outputs[id].safeParse(raw);
		if (!result.success)
			throw new Error(
				'Invalid Oneflow response for ' +
					id +
					(routes[id].riskLevel === 'read'
						? '.'
						: '. Check the outcome before retrying.'),
			);
		// Indexing by the same operation selects its matching result type.
		return result.data as Output<K>;
	};
}
export const endpoints = {
	accounts: {
		getIntegrationExtensions: operation('accounts.getIntegrationExtensions'),
		getAccountRelatedInformation: operation(
			'accounts.getAccountRelatedInformation',
		),
	},
	contacts: {
		createContact: operation('contacts.createContact'),
		getContactsInWorkspace: operation('contacts.getContactsInWorkspace'),
		deleteContact: operation('contacts.deleteContact'),
		getContact: operation('contacts.getContact'),
		updateContact: operation('contacts.updateContact'),
	},
	contracts: {
		getContracts: operation('contracts.getContracts'),
		createContract: operation('contracts.createContract'),
		importContract: operation('contracts.importContract'),
		deleteContract: operation('contracts.deleteContract'),
		getContract: operation('contracts.getContract'),
		updateContract: operation('contracts.updateContract'),
		aiExtractInImportedContract: operation(
			'contracts.aiExtractInImportedContract',
		),
		createComment: operation('contracts.createComment'),
		listContractComments: operation('contracts.listContractComments'),
		getContractComment: operation('contracts.getContractComment'),
		copyContract: operation('contracts.copyContract'),
		createTemplateFromContract: operation(
			'contracts.createTemplateFromContract',
		),
		getContractDataFields: operation('contracts.getContractDataFields'),
		updateContractDataFieldValues: operation(
			'contracts.updateContractDataFieldValues',
		),
		getContractDataField: operation('contracts.getContractDataField'),
		updateContractDataFieldValue: operation(
			'contracts.updateContractDataFieldValue',
		),
		declineContract: operation('contracts.declineContract'),
		startDraftApprovalWorkflowOfContract: operation(
			'contracts.startDraftApprovalWorkflowOfContract',
		),
		getContractEvent: operation('contracts.getContractEvent'),
		getContractFiles: operation('contracts.getContractFiles'),
		getContractFile: operation('contracts.getContractFile'),
		getContractImageGroupsWithImages: operation(
			'contracts.getContractImageGroupsWithImages',
		),
		getContractImageGroup: operation('contracts.getContractImageGroup'),
		updateImageGroup: operation('contracts.updateImageGroup'),
		createLink: operation('contracts.createLink'),
		deleteContractLinkByLinkId: operation(
			'contracts.deleteContractLinkByLinkId',
		),
		markContractAsSigned: operation('contracts.markContractAsSigned'),
		moveContract: operation('contracts.moveContract'),
		createAccessLink: operation('contracts.createAccessLink'),
		createParty: operation('contracts.createParty'),
		getParties: operation('contracts.getParties'),
		deleteParty: operation('contracts.deleteParty'),
		getParty: operation('contracts.getParty'),
		updateParty: operation('contracts.updateParty'),
		createParticipant: operation('contracts.createParticipant'),
		deleteParticipant: operation('contracts.deleteParticipant'),
		getParticipant: operation('contracts.getParticipant'),
		updateParticipant: operation('contracts.updateParticipant'),
		getProductGroupsInContract: operation(
			'contracts.getProductGroupsInContract',
		),
		updateListOfProductGroups: operation('contracts.updateListOfProductGroups'),
		getProductGroup: operation('contracts.getProductGroup'),
		updateProductGroup: operation('contracts.updateProductGroup'),
		addProductToProductGroup: operation('contracts.addProductToProductGroup'),
		deleteProductInProductGroup: operation(
			'contracts.deleteProductInProductGroup',
		),
		getProductInProductGroup: operation('contracts.getProductInProductGroup'),
		updateProductInProductGroup: operation(
			'contracts.updateProductInProductGroup',
		),
		getProductsInContract: operation('contracts.getProductsInContract'),
		getProduct: operation('contracts.getProduct'),
		updateProduct: operation('contracts.updateProduct'),
		publishContract: operation('contracts.publishContract'),
		createReminder: operation('contracts.createReminder'),
		getReminders: operation('contracts.getReminders'),
		deleteReminder: operation('contracts.deleteReminder'),
		getReminder: operation('contracts.getReminder'),
		updateReminder: operation('contracts.updateReminder'),
	},
	folders: {
		createFolder: operation('folders.createFolder'),
		getFolders: operation('folders.getFolders'),
		deleteFolder: operation('folders.deleteFolder'),
		updateFolder: operation('folders.updateFolder'),
	},
	integrationBlueprints: {
		createIntegrationBlueprint: operation(
			'integrationBlueprints.createIntegrationBlueprint',
		),
		getIntegrationBlueprints: operation(
			'integrationBlueprints.getIntegrationBlueprints',
		),
		deleteIntegrationBlueprint: operation(
			'integrationBlueprints.deleteIntegrationBlueprint',
		),
		getIntegrationBlueprint: operation(
			'integrationBlueprints.getIntegrationBlueprint',
		),
		updateIntegrationBlueprint: operation(
			'integrationBlueprints.updateIntegrationBlueprint',
		),
		createIntegrationBlueprintField: operation(
			'integrationBlueprints.createIntegrationBlueprintField',
		),
		getIntegrationBlueprintFields: operation(
			'integrationBlueprints.getIntegrationBlueprintFields',
		),
		updateIntegrationBlueprintFields: operation(
			'integrationBlueprints.updateIntegrationBlueprintFields',
		),
		deleteIntegrationBlueprintField: operation(
			'integrationBlueprints.deleteIntegrationBlueprintField',
		),
		updateIntegrationBlueprintField: operation(
			'integrationBlueprints.updateIntegrationBlueprintField',
		),
	},
	logs: { getLogs: operation('logs.getLogs') },
	ping: { checkApiAvailability: operation('ping.checkApiAvailability') },
	playbooks: {
		getPlaybooks: operation('playbooks.getPlaybooks'),
		getPlaybook: operation('playbooks.getPlaybook'),
	},
	tags: {
		createTag: operation('tags.createTag'),
		getTags: operation('tags.getTags'),
		deleteTag: operation('tags.deleteTag'),
		getTag: operation('tags.getTag'),
		updateTag: operation('tags.updateTag'),
	},
	templateTypes: {
		createTemplateType: operation('templateTypes.createTemplateType'),
		getTemplateTypes: operation('templateTypes.getTemplateTypes'),
		getTemplateType: operation('templateTypes.getTemplateType'),
		updateTemplateTypeDataFields: operation(
			'templateTypes.updateTemplateTypeDataFields',
		),
		deleteTemplateTypeDataField: operation(
			'templateTypes.deleteTemplateTypeDataField',
		),
	},
	templates: {
		getTemplates: operation('templates.getTemplates'),
		getTemplate: operation('templates.getTemplate'),
		getTemplateFile: operation('templates.getTemplateFile'),
	},
	users: { getUsersInAccount: operation('users.getUsersInAccount') },
	webhooks: {
		createWebhook: operation('webhooks.createWebhook'),
		getWebhooks: operation('webhooks.getWebhooks'),
		deleteWebhook: operation('webhooks.deleteWebhook'),
		getWebhook: operation('webhooks.getWebhook'),
		updateWebhook: operation('webhooks.updateWebhook'),
	},
	workspaces: {
		getWorkspaces: operation('workspaces.getWorkspaces'),
		getWorkspace: operation('workspaces.getWorkspace'),
	},
};

// The operation keys are the same in all three static maps. Preserve each
// schema's concrete type when projecting those maps through Object.entries.
const names = Object.keys(routes) as Op[];
export const endpointMeta = Object.fromEntries(
	names.map((id) => [
		id,
		{ description: routes[id].description, riskLevel: routes[id].riskLevel },
	]),
) as { [K in Op]: Pick<(typeof routes)[K], 'riskLevel' | 'description'> };
export const endpointSchemas = Object.fromEntries(
	names.map((id) => [
		id,
		{
			input: inputs[id],
			output: outputs[id],
			description: routes[id].description,
		},
	]),
) as {
	[K in Op]: {
		input: (typeof inputs)[K];
		output: (typeof outputs)[K];
		description: string;
	};
};
