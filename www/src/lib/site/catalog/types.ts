// Shapes of the integration catalog, as corsair.dev's www defines them
// (lib/integration-page.types.ts, lib/integrations-catalog.types.ts, lib/combo-types.ts).

export type IntegrationAuthType = 'oauth_2' | 'api_key' | 'bot_token';
export type IntegrationRiskLevel = 'read' | 'write' | 'destructive';

export type IntegrationCounts = { api: number; webhooks: number; db: number };

export type IntegrationCatalogEntry = {
	id: string;
	displayName: string;
	description: string;
	npmPackageName: string;
	authTypes: IntegrationAuthType[];
	defaultAuthType: IntegrationAuthType;
	counts: IntegrationCounts;
	totalOperations: number;
};

export type IntegrationCapabilityAction = {
	id: string;
	label: string;
	description?: string;
	popular?: boolean;
	riskLevel?: IntegrationRiskLevel;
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

export type IntegrationDetailData = {
	id: string;
	displayName: string;
	blurb: string;
	description: string;
	authTypes: IntegrationAuthType[];
	popularOperationIds: string[];
	faqs: IntegrationFaqItem[];
	counts: IntegrationCounts;
	operations: IntegrationCapabilityGroup[];
	triggers: IntegrationCapabilityGroup[];
};

export type ComboItem = {
	id: string;
	app: string;
	appLabel: string;
	label: string;
	description: string;
};
export type ComboWorkflow = {
	id: string;
	title: string;
	description: string;
	trigger: ComboItem;
	action: ComboItem;
};
export type ComboKbTool = {
	apps: { appId: string; appLabel: string }[];
	op: string;
	label: string;
	result: string;
};

export type ComboData = {
	slugA: string;
	slugB: string;
	displayA: string;
	displayB: string;
	title: string;
	description: string;
	counts: { id: string; ops: number; triggers: number }[];
	triggers: ComboItem[];
	actions: ComboItem[];
	workflows: ComboWorkflow[];
	worksWith: { a: string; b: string };
	kb: {
		query: string;
		answer: string;
		tools: ComboKbTool[];
		sources: { label: string; href: string; appId: string; appLabel: string }[];
	};
	faqs: IntegrationFaqItem[];
};

export type ComboWorksWithItem = {
	id: string;
	displayName: string;
	href: string;
	blurb: string;
};
