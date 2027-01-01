import type { IntegrationAuthType } from '@/lib/integrations-catalog.types';

export type IntegrationRiskLevel = 'read' | 'write' | 'destructive';

export type IntegrationCapabilityAction = {
	id: string;
	label: string;
	description?: string;
	popular?: boolean;
	riskLevel?: IntegrationRiskLevel;
	/** Set where a sign-in and a key run different tools: the one this tool needs. */
	needs?: 'sign_in' | 'key';
};

export type IntegrationCapabilityGroup = {
	resource: string;
	resourceLabel: string;
	actions: IntegrationCapabilityAction[];
};

export type IntegrationFaqItem = {
	id: string;
	question: string;
	answer: string;
};

export type IntegrationPageContent = {
	id: string;
	displayName: string;
	blurb: string;
	popularOperationIds: string[];
	faqs: IntegrationFaqItem[];
};

export type IntegrationPluginData = {
	id: string;
	displayName: string;
	description: string;
	authTypes: IntegrationAuthType[];
	counts: {
		api: number;
		webhooks: number;
		db: number;
	};
	operations: IntegrationCapabilityGroup[];
	triggers: IntegrationCapabilityGroup[];
};

export type IntegrationDetailData = IntegrationPageContent &
	IntegrationPluginData;
