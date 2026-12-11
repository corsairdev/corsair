import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { MXTechnologiesEnvironment } from './client';
import * as EndpointGroups from './endpoints';
import type {
	MXTechnologiesEndpointInputs,
	MXTechnologiesEndpointOutputs,
} from './endpoints/types';
import {
	MXTechnologiesEndpointInputSchemas,
	MXTechnologiesEndpointOutputSchemas,
} from './endpoints/types';
import {
	errorHandlers,
	mergeMXTechnologiesErrorHandlers,
} from './error-handlers';
import { MXTechnologiesSchema } from './schema';

export type MXTechnologiesPluginOptions = {
	authType?: PickAuth<'api_key'>;
	environment?: MXTechnologiesEnvironment;
	hooks?: InternalMXTechnologiesPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mxtechnologiesEndpointsNested>;
};

export const mxtechnologiesAuthConfig = {
	api_key: { account: ['client_id'] as const },
} as const satisfies PluginAuthConfig;

export type MXTechnologiesContext = CorsairPluginContext<
	typeof MXTechnologiesSchema,
	MXTechnologiesPluginOptions,
	undefined,
	typeof mxtechnologiesAuthConfig
>;
export type MXTechnologiesKeyBuilderContext = KeyBuilderContext<
	MXTechnologiesPluginOptions,
	typeof mxtechnologiesAuthConfig
>;
export type MXTechnologiesBoundEndpoints = BindEndpoints<
	typeof mxtechnologiesEndpointsNested
>;

type MXTechnologiesEndpoint<K extends keyof MXTechnologiesEndpointOutputs> =
	CorsairEndpoint<
		MXTechnologiesContext,
		MXTechnologiesEndpointInputs[K],
		MXTechnologiesEndpointOutputs[K]
	>;

export type MXTechnologiesEndpoints = {
	achReturnsReadACHReturn: MXTechnologiesEndpoint<'achReturnsReadACHReturn'>;
	achReturnsListACHReturns: MXTechnologiesEndpoint<'achReturnsListACHReturns'>;
	achReturnsCreateACHReturn: MXTechnologiesEndpoint<'achReturnsCreateACHReturn'>;
	categoriesListDefaultCategories: MXTechnologiesEndpoint<'categoriesListDefaultCategories'>;
	categoriesReadDefaultCategory: MXTechnologiesEndpoint<'categoriesReadDefaultCategory'>;
	dataExchangeListUsers: MXTechnologiesEndpoint<'dataExchangeListUsers'>;
	dataExchangeReadUser: MXTechnologiesEndpoint<'dataExchangeReadUser'>;
	dataExchangeListAccounts: MXTechnologiesEndpoint<'dataExchangeListAccounts'>;
	dataExchangeReadAccount: MXTechnologiesEndpoint<'dataExchangeReadAccount'>;
	dataExchangeReadAccountPerMember: MXTechnologiesEndpoint<'dataExchangeReadAccountPerMember'>;
	dataExchangeListGrantsByIssuer: MXTechnologiesEndpoint<'dataExchangeListGrantsByIssuer'>;
	dataExchangeReadGrant: MXTechnologiesEndpoint<'dataExchangeReadGrant'>;
	dataExchangeListGrantsByGrantee: MXTechnologiesEndpoint<'dataExchangeListGrantsByGrantee'>;
	dataExchangeCreateToken: MXTechnologiesEndpoint<'dataExchangeCreateToken'>;
	dataExchangeListTransactionsByUser: MXTechnologiesEndpoint<'dataExchangeListTransactionsByUser'>;
	dataExchangeListTransactionsByAccount: MXTechnologiesEndpoint<'dataExchangeListTransactionsByAccount'>;
	dataExchangeListTransactionsByAccountPerMember: MXTechnologiesEndpoint<'dataExchangeListTransactionsByAccountPerMember'>;
	dataExchangeReadTransaction: MXTechnologiesEndpoint<'dataExchangeReadTransaction'>;
	dataExchangeReadTransactionByAccountPerMember: MXTechnologiesEndpoint<'dataExchangeReadTransactionByAccountPerMember'>;
	institutionsListInstitutions: MXTechnologiesEndpoint<'institutionsListInstitutions'>;
	institutionsListFavoriteInstitutions: MXTechnologiesEndpoint<'institutionsListFavoriteInstitutions'>;
	institutionsReadInstitution: MXTechnologiesEndpoint<'institutionsReadInstitution'>;
	institutionsListInstitutionCredentials: MXTechnologiesEndpoint<'institutionsListInstitutionCredentials'>;
	merchantsReadMerchantLocation: MXTechnologiesEndpoint<'merchantsReadMerchantLocation'>;
	merchantsListMerchants: MXTechnologiesEndpoint<'merchantsListMerchants'>;
	merchantsReadMerchant: MXTechnologiesEndpoint<'merchantsReadMerchant'>;
	transactionsEnhanceTransactions: MXTechnologiesEndpoint<'transactionsEnhanceTransactions'>;
	usersListUsers: MXTechnologiesEndpoint<'usersListUsers'>;
	usersCreateUser: MXTechnologiesEndpoint<'usersCreateUser'>;
	usersReadUser: MXTechnologiesEndpoint<'usersReadUser'>;
	usersUpdateUser: MXTechnologiesEndpoint<'usersUpdateUser'>;
	usersDeleteUser: MXTechnologiesEndpoint<'usersDeleteUser'>;
	accountsListUserAccounts: MXTechnologiesEndpoint<'accountsListUserAccounts'>;
	accountsCreateManualAccount: MXTechnologiesEndpoint<'accountsCreateManualAccount'>;
	accountsReadAccount: MXTechnologiesEndpoint<'accountsReadAccount'>;
	accountsDeleteManualAccount: MXTechnologiesEndpoint<'accountsDeleteManualAccount'>;
	accountsListAccountNumbersByAccount: MXTechnologiesEndpoint<'accountsListAccountNumbersByAccount'>;
	accountsListAccountNumbersByAccountPerMember: MXTechnologiesEndpoint<'accountsListAccountNumbersByAccountPerMember'>;
	categoriesListDateRangeCategoryTotalsByAccount: MXTechnologiesEndpoint<'categoriesListDateRangeCategoryTotalsByAccount'>;
	categoriesListCategoryTotalsByUser: MXTechnologiesEndpoint<'categoriesListCategoryTotalsByUser'>;
	accountsBlockAccount: MXTechnologiesEndpoint<'accountsBlockAccount'>;
	insightsListInsightsByAccount: MXTechnologiesEndpoint<'insightsListInsightsByAccount'>;
	accountsMergeAccounts: MXTechnologiesEndpoint<'accountsMergeAccounts'>;
	accountsListAccountBalancesByMonth: MXTechnologiesEndpoint<'accountsListAccountBalancesByMonth'>;
	transactionsListTransactions: MXTechnologiesEndpoint<'transactionsListTransactions'>;
	transactionsListTransactionsByAccount: MXTechnologiesEndpoint<'transactionsListTransactionsByAccount'>;
	transactionsCreateManualTransaction: MXTechnologiesEndpoint<'transactionsCreateManualTransaction'>;
	transactionsListTransactionsByAccountPerMember: MXTechnologiesEndpoint<'transactionsListTransactionsByAccountPerMember'>;
	categoriesListCategories: MXTechnologiesEndpoint<'categoriesListCategories'>;
	categoriesCreateCategory: MXTechnologiesEndpoint<'categoriesCreateCategory'>;
	categoriesListDefaultCategoriesByUser: MXTechnologiesEndpoint<'categoriesListDefaultCategoriesByUser'>;
	categoriesReadCategory: MXTechnologiesEndpoint<'categoriesReadCategory'>;
	categoriesUpdateCategory: MXTechnologiesEndpoint<'categoriesUpdateCategory'>;
	categoriesDeleteCategory: MXTechnologiesEndpoint<'categoriesDeleteCategory'>;
	insightsListInsightsUser: MXTechnologiesEndpoint<'insightsListInsightsUser'>;
	insightsListCategoriesInsight: MXTechnologiesEndpoint<'insightsListCategoriesInsight'>;
	insightsListAccountsInsight: MXTechnologiesEndpoint<'insightsListAccountsInsight'>;
	insightsListMerchantsInsight: MXTechnologiesEndpoint<'insightsListMerchantsInsight'>;
	insightsListRepeatingTransactionsInsight: MXTechnologiesEndpoint<'insightsListRepeatingTransactionsInsight'>;
	insightsListTransactionsInsight: MXTechnologiesEndpoint<'insightsListTransactionsInsight'>;
	insightsReadInsightUser: MXTechnologiesEndpoint<'insightsReadInsightUser'>;
	insightsUpdateInsight: MXTechnologiesEndpoint<'insightsUpdateInsight'>;
	membersListMembers: MXTechnologiesEndpoint<'membersListMembers'>;
	membersCreateMember: MXTechnologiesEndpoint<'membersCreateMember'>;
	membersReadMember: MXTechnologiesEndpoint<'membersReadMember'>;
	membersUpdateMember: MXTechnologiesEndpoint<'membersUpdateMember'>;
	membersDeleteMember: MXTechnologiesEndpoint<'membersDeleteMember'>;
	accountsListAccountNumbersByMember: MXTechnologiesEndpoint<'accountsListAccountNumbersByMember'>;
	accountsListAccountOwnersByMember: MXTechnologiesEndpoint<'accountsListAccountOwnersByMember'>;
	membersAccountVerification: MXTechnologiesEndpoint<'membersAccountVerification'>;
	identityMatchCreateIdentityMatch: MXTechnologiesEndpoint<'identityMatchCreateIdentityMatch'>;
	accountsListMemberAccounts: MXTechnologiesEndpoint<'accountsListMemberAccounts'>;
	accountsReadAccountByMember: MXTechnologiesEndpoint<'accountsReadAccountByMember'>;
	accountsUpdateAccountByMember: MXTechnologiesEndpoint<'accountsUpdateAccountByMember'>;
	membersAggregateAccountBalances: MXTechnologiesEndpoint<'membersAggregateAccountBalances'>;
	membersListMemberChallenges: MXTechnologiesEndpoint<'membersListMemberChallenges'>;
	membersListMemberCredentials: MXTechnologiesEndpoint<'membersListMemberCredentials'>;
	investmentHoldingsListHoldingsByMember: MXTechnologiesEndpoint<'investmentHoldingsListHoldingsByMember'>;
	investmentHoldingsListHoldings: MXTechnologiesEndpoint<'investmentHoldingsListHoldings'>;
	investmentHoldingsReadHolding: MXTechnologiesEndpoint<'investmentHoldingsReadHolding'>;
	investmentHoldingsListHoldingsByAccount: MXTechnologiesEndpoint<'investmentHoldingsListHoldingsByAccount'>;
	investmentHoldingsDeactivateUser: MXTechnologiesEndpoint<'investmentHoldingsDeactivateUser'>;
	membersIdentityVerification: MXTechnologiesEndpoint<'membersIdentityVerification'>;
	widgetsCreateOauthAuthorizationUrl: MXTechnologiesEndpoint<'widgetsCreateOauthAuthorizationUrl'>;
	membersResumeAggregation: MXTechnologiesEndpoint<'membersResumeAggregation'>;
	statementsListStatementsByMember: MXTechnologiesEndpoint<'statementsListStatementsByMember'>;
	statementsAggregateStatements: MXTechnologiesEndpoint<'statementsAggregateStatements'>;
	statementsReadStatementByMember: MXTechnologiesEndpoint<'statementsReadStatementByMember'>;
	statementsDownloadStatementPDF: MXTechnologiesEndpoint<'statementsDownloadStatementPDF'>;
	membersReadMemberStatus: MXTechnologiesEndpoint<'membersReadMemberStatus'>;
	transactionsListTransactionsByMember: MXTechnologiesEndpoint<'transactionsListTransactionsByMember'>;
	membersAggregateTransactions: MXTechnologiesEndpoint<'membersAggregateTransactions'>;
	membersAggregateTransactionHistory: MXTechnologiesEndpoint<'membersAggregateTransactionHistory'>;
	spendingPlansListSpendingPlanIterationItems: MXTechnologiesEndpoint<'spendingPlansListSpendingPlanIterationItems'>;
	spendingPlansCreateSpendingPlanIterationItem: MXTechnologiesEndpoint<'spendingPlansCreateSpendingPlanIterationItem'>;
	spendingPlansListSpendingPlans: MXTechnologiesEndpoint<'spendingPlansListSpendingPlans'>;
	spendingPlansCreateSpendingPlan: MXTechnologiesEndpoint<'spendingPlansCreateSpendingPlan'>;
	spendingPlansReadSpendingPlanAccount: MXTechnologiesEndpoint<'spendingPlansReadSpendingPlanAccount'>;
	spendingPlansDeleteSpendingPlanAccount: MXTechnologiesEndpoint<'spendingPlansDeleteSpendingPlanAccount'>;
	spendingPlansReadSpendingPlanIterationItem: MXTechnologiesEndpoint<'spendingPlansReadSpendingPlanIterationItem'>;
	spendingPlansUpdateSpendingPlanIterationItem: MXTechnologiesEndpoint<'spendingPlansUpdateSpendingPlanIterationItem'>;
	spendingPlansDeleteSpendingPlanIterationItem: MXTechnologiesEndpoint<'spendingPlansDeleteSpendingPlanIterationItem'>;
	spendingPlansReadSpendingPlanUser: MXTechnologiesEndpoint<'spendingPlansReadSpendingPlanUser'>;
	spendingPlansDeleteSpendingPlan: MXTechnologiesEndpoint<'spendingPlansDeleteSpendingPlan'>;
	spendingPlansListSpendingPlanAccounts: MXTechnologiesEndpoint<'spendingPlansListSpendingPlanAccounts'>;
	spendingPlansListSpendingPlanIterations: MXTechnologiesEndpoint<'spendingPlansListSpendingPlanIterations'>;
	spendingPlansReadCurrentSpendingPlanIteration: MXTechnologiesEndpoint<'spendingPlansReadCurrentSpendingPlanIteration'>;
	spendingPlansReadSpendingPlanIteration: MXTechnologiesEndpoint<'spendingPlansReadSpendingPlanIteration'>;
	taggingsListTaggings: MXTechnologiesEndpoint<'taggingsListTaggings'>;
	taggingsCreateTagging: MXTechnologiesEndpoint<'taggingsCreateTagging'>;
	taggingsReadTagging: MXTechnologiesEndpoint<'taggingsReadTagging'>;
	taggingsUpdateTagging: MXTechnologiesEndpoint<'taggingsUpdateTagging'>;
	taggingsDeleteTagging: MXTechnologiesEndpoint<'taggingsDeleteTagging'>;
	tagsListTags: MXTechnologiesEndpoint<'tagsListTags'>;
	tagsCreateTag: MXTechnologiesEndpoint<'tagsCreateTag'>;
	tagsReadTag: MXTechnologiesEndpoint<'tagsReadTag'>;
	tagsUpdateTag: MXTechnologiesEndpoint<'tagsUpdateTag'>;
	tagsDeleteTag: MXTechnologiesEndpoint<'tagsDeleteTag'>;
	transactionsListTransactionsByTag: MXTechnologiesEndpoint<'transactionsListTransactionsByTag'>;
	transactionRulesListTransactionRules: MXTechnologiesEndpoint<'transactionRulesListTransactionRules'>;
	transactionRulesCreateTransactionRule: MXTechnologiesEndpoint<'transactionRulesCreateTransactionRule'>;
	transactionRulesReadTransactionRule: MXTechnologiesEndpoint<'transactionRulesReadTransactionRule'>;
	transactionRulesUpdateTransactionRule: MXTechnologiesEndpoint<'transactionRulesUpdateTransactionRule'>;
	transactionRulesDeleteTransactionRule: MXTechnologiesEndpoint<'transactionRulesDeleteTransactionRule'>;
	transactionsReadTransaction: MXTechnologiesEndpoint<'transactionsReadTransaction'>;
	transactionsUpdateTransaction: MXTechnologiesEndpoint<'transactionsUpdateTransaction'>;
	transactionsDeleteManualTransactions: MXTechnologiesEndpoint<'transactionsDeleteManualTransactions'>;
	transactionsReadTransactionByAccount: MXTechnologiesEndpoint<'transactionsReadTransactionByAccount'>;
	transactionsUpdateTransactionByAccount: MXTechnologiesEndpoint<'transactionsUpdateTransactionByAccount'>;
	widgetsRequestWidgetURL: MXTechnologiesEndpoint<'widgetsRequestWidgetURL'>;
	budgetsAutoGenerateBudgets: MXTechnologiesEndpoint<'budgetsAutoGenerateBudgets'>;
	budgetsListAllBudgets: MXTechnologiesEndpoint<'budgetsListAllBudgets'>;
	budgetsCreateBudget: MXTechnologiesEndpoint<'budgetsCreateBudget'>;
	budgetsReadSpecificBudget: MXTechnologiesEndpoint<'budgetsReadSpecificBudget'>;
	budgetsUpdateSpecificBudget: MXTechnologiesEndpoint<'budgetsUpdateSpecificBudget'>;
	budgetsDeleteBudget: MXTechnologiesEndpoint<'budgetsDeleteBudget'>;
	goalsListGoals: MXTechnologiesEndpoint<'goalsListGoals'>;
	goalsCreateGoal: MXTechnologiesEndpoint<'goalsCreateGoal'>;
	goalsReadGoal: MXTechnologiesEndpoint<'goalsReadGoal'>;
	goalsUpdateGoal: MXTechnologiesEndpoint<'goalsUpdateGoal'>;
	goalsDeleteGoal: MXTechnologiesEndpoint<'goalsDeleteGoal'>;
	goalsRepositionGoals: MXTechnologiesEndpoint<'goalsRepositionGoals'>;
	notificationsListNotifications: MXTechnologiesEndpoint<'notificationsListNotifications'>;
	notificationsCreateNotification: MXTechnologiesEndpoint<'notificationsCreateNotification'>;
	notificationsReadNotifications: MXTechnologiesEndpoint<'notificationsReadNotifications'>;
	transactionsRepeatingTransactions: MXTechnologiesEndpoint<'transactionsRepeatingTransactions'>;
	transactionsReadRepeatingTransaction: MXTechnologiesEndpoint<'transactionsReadRepeatingTransaction'>;
	insightsListInsightsByTransaction: MXTechnologiesEndpoint<'insightsListInsightsByTransaction'>;
	transactionsCreateSplitTransactions: MXTechnologiesEndpoint<'transactionsCreateSplitTransactions'>;
	transactionsDeleteSplitTransactions: MXTechnologiesEndpoint<'transactionsDeleteSplitTransactions'>;
	transactionsCreateSplitTransactionsbyAccount: MXTechnologiesEndpoint<'transactionsCreateSplitTransactionsbyAccount'>;
	transactionsDeleteSplitTransactionsbyAccount: MXTechnologiesEndpoint<'transactionsDeleteSplitTransactionsbyAccount'>;
	monthlyCashFlowProfilesReadMonthlyCashFlowProfile: MXTechnologiesEndpoint<'monthlyCashFlowProfilesReadMonthlyCashFlowProfile'>;
	monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile: MXTechnologiesEndpoint<'monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile'>;
	microdepositsListUserMicrodeposits: MXTechnologiesEndpoint<'microdepositsListUserMicrodeposits'>;
	microdepositsCreateMicrodeposit: MXTechnologiesEndpoint<'microdepositsCreateMicrodeposit'>;
	microdepositsReadUserMicrodeposit: MXTechnologiesEndpoint<'microdepositsReadUserMicrodeposit'>;
	microdepositsDeleteMicrodeposit: MXTechnologiesEndpoint<'microdepositsDeleteMicrodeposit'>;
	microdepositsListUserVerifications: MXTechnologiesEndpoint<'microdepositsListUserVerifications'>;
	rewardsListRewards: MXTechnologiesEndpoint<'rewardsListRewards'>;
	rewardsAggregateRewards: MXTechnologiesEndpoint<'rewardsAggregateRewards'>;
	rewardsReadRewards: MXTechnologiesEndpoint<'rewardsReadRewards'>;
	rewardsCreditCard: MXTechnologiesEndpoint<'rewardsCreditCard'>;
	verifiableCredentialsGetIdentityData: MXTechnologiesEndpoint<'verifiableCredentialsGetIdentityData'>;
	verifiableCredentialsGetAccountsData: MXTechnologiesEndpoint<'verifiableCredentialsGetAccountsData'>;
	verifiableCredentialsGetTransactionsData: MXTechnologiesEndpoint<'verifiableCredentialsGetTransactionsData'>;
	microdepositsVerifyMicrodeposit: MXTechnologiesEndpoint<'microdepositsVerifyMicrodeposit'>;
};

export const mxtechnologiesEndpointsNested = {
	achReturns: {
		readACHReturn: EndpointGroups.AchReturns.readACHReturn,
		listACHReturns: EndpointGroups.AchReturns.listACHReturns,
		createACHReturn: EndpointGroups.AchReturns.createACHReturn,
	},
	categories: {
		listDefaultCategories: EndpointGroups.Categories.listDefaultCategories,
		readDefaultCategory: EndpointGroups.Categories.readDefaultCategory,
		listDateRangeCategoryTotalsByAccount:
			EndpointGroups.Categories.listDateRangeCategoryTotalsByAccount,
		listCategoryTotalsByUser:
			EndpointGroups.Categories.listCategoryTotalsByUser,
		listCategories: EndpointGroups.Categories.listCategories,
		createCategory: EndpointGroups.Categories.createCategory,
		listDefaultCategoriesByUser:
			EndpointGroups.Categories.listDefaultCategoriesByUser,
		readCategory: EndpointGroups.Categories.readCategory,
		updateCategory: EndpointGroups.Categories.updateCategory,
		deleteCategory: EndpointGroups.Categories.deleteCategory,
	},
	dataExchange: {
		listUsers: EndpointGroups.DataExchange.listUsers,
		readUser: EndpointGroups.DataExchange.readUser,
		listAccounts: EndpointGroups.DataExchange.listAccounts,
		readAccount: EndpointGroups.DataExchange.readAccount,
		readAccountPerMember: EndpointGroups.DataExchange.readAccountPerMember,
		listGrantsByIssuer: EndpointGroups.DataExchange.listGrantsByIssuer,
		readGrant: EndpointGroups.DataExchange.readGrant,
		listGrantsByGrantee: EndpointGroups.DataExchange.listGrantsByGrantee,
		createToken: EndpointGroups.DataExchange.createToken,
		listTransactionsByUser: EndpointGroups.DataExchange.listTransactionsByUser,
		listTransactionsByAccount:
			EndpointGroups.DataExchange.listTransactionsByAccount,
		listTransactionsByAccountPerMember:
			EndpointGroups.DataExchange.listTransactionsByAccountPerMember,
		readTransaction: EndpointGroups.DataExchange.readTransaction,
		readTransactionByAccountPerMember:
			EndpointGroups.DataExchange.readTransactionByAccountPerMember,
	},
	institutions: {
		listInstitutions: EndpointGroups.Institutions.listInstitutions,
		listFavoriteInstitutions:
			EndpointGroups.Institutions.listFavoriteInstitutions,
		readInstitution: EndpointGroups.Institutions.readInstitution,
		listInstitutionCredentials:
			EndpointGroups.Institutions.listInstitutionCredentials,
	},
	merchants: {
		readMerchantLocation: EndpointGroups.Merchants.readMerchantLocation,
		listMerchants: EndpointGroups.Merchants.listMerchants,
		readMerchant: EndpointGroups.Merchants.readMerchant,
	},
	transactions: {
		enhanceTransactions: EndpointGroups.Transactions.enhanceTransactions,
		listTransactions: EndpointGroups.Transactions.listTransactions,
		listTransactionsByAccount:
			EndpointGroups.Transactions.listTransactionsByAccount,
		createManualTransaction:
			EndpointGroups.Transactions.createManualTransaction,
		listTransactionsByAccountPerMember:
			EndpointGroups.Transactions.listTransactionsByAccountPerMember,
		listTransactionsByMember:
			EndpointGroups.Transactions.listTransactionsByMember,
		listTransactionsByTag: EndpointGroups.Transactions.listTransactionsByTag,
		readTransaction: EndpointGroups.Transactions.readTransaction,
		updateTransaction: EndpointGroups.Transactions.updateTransaction,
		deleteManualTransactions:
			EndpointGroups.Transactions.deleteManualTransactions,
		readTransactionByAccount:
			EndpointGroups.Transactions.readTransactionByAccount,
		updateTransactionByAccount:
			EndpointGroups.Transactions.updateTransactionByAccount,
		repeatingTransactions: EndpointGroups.Transactions.repeatingTransactions,
		readRepeatingTransaction:
			EndpointGroups.Transactions.readRepeatingTransaction,
		createSplitTransactions:
			EndpointGroups.Transactions.createSplitTransactions,
		deleteSplitTransactions:
			EndpointGroups.Transactions.deleteSplitTransactions,
		createSplitTransactionsbyAccount:
			EndpointGroups.Transactions.createSplitTransactionsbyAccount,
		deleteSplitTransactionsbyAccount:
			EndpointGroups.Transactions.deleteSplitTransactionsbyAccount,
	},
	users: {
		listUsers: EndpointGroups.Users.listUsers,
		createUser: EndpointGroups.Users.createUser,
		readUser: EndpointGroups.Users.readUser,
		updateUser: EndpointGroups.Users.updateUser,
		deleteUser: EndpointGroups.Users.deleteUser,
	},
	accounts: {
		listUserAccounts: EndpointGroups.Accounts.listUserAccounts,
		createManualAccount: EndpointGroups.Accounts.createManualAccount,
		readAccount: EndpointGroups.Accounts.readAccount,
		deleteManualAccount: EndpointGroups.Accounts.deleteManualAccount,
		listAccountNumbersByAccount:
			EndpointGroups.Accounts.listAccountNumbersByAccount,
		listAccountNumbersByAccountPerMember:
			EndpointGroups.Accounts.listAccountNumbersByAccountPerMember,
		blockAccount: EndpointGroups.Accounts.blockAccount,
		mergeAccounts: EndpointGroups.Accounts.mergeAccounts,
		listAccountBalancesByMonth:
			EndpointGroups.Accounts.listAccountBalancesByMonth,
		listAccountNumbersByMember:
			EndpointGroups.Accounts.listAccountNumbersByMember,
		listAccountOwnersByMember:
			EndpointGroups.Accounts.listAccountOwnersByMember,
		listMemberAccounts: EndpointGroups.Accounts.listMemberAccounts,
		readAccountByMember: EndpointGroups.Accounts.readAccountByMember,
		updateAccountByMember: EndpointGroups.Accounts.updateAccountByMember,
	},
	insights: {
		listInsightsByAccount: EndpointGroups.Insights.listInsightsByAccount,
		listInsightsUser: EndpointGroups.Insights.listInsightsUser,
		listCategoriesInsight: EndpointGroups.Insights.listCategoriesInsight,
		listAccountsInsight: EndpointGroups.Insights.listAccountsInsight,
		listMerchantsInsight: EndpointGroups.Insights.listMerchantsInsight,
		listRepeatingTransactionsInsight:
			EndpointGroups.Insights.listRepeatingTransactionsInsight,
		listTransactionsInsight: EndpointGroups.Insights.listTransactionsInsight,
		readInsightUser: EndpointGroups.Insights.readInsightUser,
		updateInsight: EndpointGroups.Insights.updateInsight,
		listInsightsByTransaction:
			EndpointGroups.Insights.listInsightsByTransaction,
	},
	members: {
		listMembers: EndpointGroups.Members.listMembers,
		createMember: EndpointGroups.Members.createMember,
		readMember: EndpointGroups.Members.readMember,
		updateMember: EndpointGroups.Members.updateMember,
		deleteMember: EndpointGroups.Members.deleteMember,
		accountVerification: EndpointGroups.Members.accountVerification,
		aggregateAccountBalances: EndpointGroups.Members.aggregateAccountBalances,
		listMemberChallenges: EndpointGroups.Members.listMemberChallenges,
		listMemberCredentials: EndpointGroups.Members.listMemberCredentials,
		identityVerification: EndpointGroups.Members.identityVerification,
		resumeAggregation: EndpointGroups.Members.resumeAggregation,
		readMemberStatus: EndpointGroups.Members.readMemberStatus,
		aggregateTransactions: EndpointGroups.Members.aggregateTransactions,
		aggregateTransactionHistory:
			EndpointGroups.Members.aggregateTransactionHistory,
	},
	identityMatch: {
		createIdentityMatch: EndpointGroups.IdentityMatch.createIdentityMatch,
	},
	investmentHoldings: {
		listHoldingsByMember:
			EndpointGroups.InvestmentHoldings.listHoldingsByMember,
		listHoldings: EndpointGroups.InvestmentHoldings.listHoldings,
		readHolding: EndpointGroups.InvestmentHoldings.readHolding,
		listHoldingsByAccount:
			EndpointGroups.InvestmentHoldings.listHoldingsByAccount,
		deactivateUser: EndpointGroups.InvestmentHoldings.deactivateUser,
	},
	widgets: {
		createOauthAuthorizationUrl:
			EndpointGroups.Widgets.createOauthAuthorizationUrl,
		requestWidgetURL: EndpointGroups.Widgets.requestWidgetURL,
	},
	statements: {
		listStatementsByMember: EndpointGroups.Statements.listStatementsByMember,
		aggregateStatements: EndpointGroups.Statements.aggregateStatements,
		readStatementByMember: EndpointGroups.Statements.readStatementByMember,
		downloadStatementPDF: EndpointGroups.Statements.downloadStatementPDF,
	},
	spendingPlans: {
		listSpendingPlanIterationItems:
			EndpointGroups.SpendingPlans.listSpendingPlanIterationItems,
		createSpendingPlanIterationItem:
			EndpointGroups.SpendingPlans.createSpendingPlanIterationItem,
		listSpendingPlans: EndpointGroups.SpendingPlans.listSpendingPlans,
		createSpendingPlan: EndpointGroups.SpendingPlans.createSpendingPlan,
		readSpendingPlanAccount:
			EndpointGroups.SpendingPlans.readSpendingPlanAccount,
		deleteSpendingPlanAccount:
			EndpointGroups.SpendingPlans.deleteSpendingPlanAccount,
		readSpendingPlanIterationItem:
			EndpointGroups.SpendingPlans.readSpendingPlanIterationItem,
		updateSpendingPlanIterationItem:
			EndpointGroups.SpendingPlans.updateSpendingPlanIterationItem,
		deleteSpendingPlanIterationItem:
			EndpointGroups.SpendingPlans.deleteSpendingPlanIterationItem,
		readSpendingPlanUser: EndpointGroups.SpendingPlans.readSpendingPlanUser,
		deleteSpendingPlan: EndpointGroups.SpendingPlans.deleteSpendingPlan,
		listSpendingPlanAccounts:
			EndpointGroups.SpendingPlans.listSpendingPlanAccounts,
		listSpendingPlanIterations:
			EndpointGroups.SpendingPlans.listSpendingPlanIterations,
		readCurrentSpendingPlanIteration:
			EndpointGroups.SpendingPlans.readCurrentSpendingPlanIteration,
		readSpendingPlanIteration:
			EndpointGroups.SpendingPlans.readSpendingPlanIteration,
	},
	taggings: {
		listTaggings: EndpointGroups.Taggings.listTaggings,
		createTagging: EndpointGroups.Taggings.createTagging,
		readTagging: EndpointGroups.Taggings.readTagging,
		updateTagging: EndpointGroups.Taggings.updateTagging,
		deleteTagging: EndpointGroups.Taggings.deleteTagging,
	},
	tags: {
		listTags: EndpointGroups.Tags.listTags,
		createTag: EndpointGroups.Tags.createTag,
		readTag: EndpointGroups.Tags.readTag,
		updateTag: EndpointGroups.Tags.updateTag,
		deleteTag: EndpointGroups.Tags.deleteTag,
	},
	transactionRules: {
		listTransactionRules: EndpointGroups.TransactionRules.listTransactionRules,
		createTransactionRule:
			EndpointGroups.TransactionRules.createTransactionRule,
		readTransactionRule: EndpointGroups.TransactionRules.readTransactionRule,
		updateTransactionRule:
			EndpointGroups.TransactionRules.updateTransactionRule,
		deleteTransactionRule:
			EndpointGroups.TransactionRules.deleteTransactionRule,
	},
	budgets: {
		autoGenerateBudgets: EndpointGroups.Budgets.autoGenerateBudgets,
		listAllBudgets: EndpointGroups.Budgets.listAllBudgets,
		createBudget: EndpointGroups.Budgets.createBudget,
		readSpecificBudget: EndpointGroups.Budgets.readSpecificBudget,
		updateSpecificBudget: EndpointGroups.Budgets.updateSpecificBudget,
		deleteBudget: EndpointGroups.Budgets.deleteBudget,
	},
	goals: {
		listGoals: EndpointGroups.Goals.listGoals,
		createGoal: EndpointGroups.Goals.createGoal,
		readGoal: EndpointGroups.Goals.readGoal,
		updateGoal: EndpointGroups.Goals.updateGoal,
		deleteGoal: EndpointGroups.Goals.deleteGoal,
		repositionGoals: EndpointGroups.Goals.repositionGoals,
	},
	notifications: {
		listNotifications: EndpointGroups.Notifications.listNotifications,
		createNotification: EndpointGroups.Notifications.createNotification,
		readNotifications: EndpointGroups.Notifications.readNotifications,
	},
	monthlyCashFlowProfiles: {
		readMonthlyCashFlowProfile:
			EndpointGroups.MonthlyCashFlowProfiles.readMonthlyCashFlowProfile,
		updateMonthlyCashFlowProfile:
			EndpointGroups.MonthlyCashFlowProfiles.updateMonthlyCashFlowProfile,
	},
	microdeposits: {
		listUserMicrodeposits: EndpointGroups.Microdeposits.listUserMicrodeposits,
		createMicrodeposit: EndpointGroups.Microdeposits.createMicrodeposit,
		readUserMicrodeposit: EndpointGroups.Microdeposits.readUserMicrodeposit,
		deleteMicrodeposit: EndpointGroups.Microdeposits.deleteMicrodeposit,
		listUserVerifications: EndpointGroups.Microdeposits.listUserVerifications,
		verifyMicrodeposit: EndpointGroups.Microdeposits.verifyMicrodeposit,
	},
	rewards: {
		listRewards: EndpointGroups.Rewards.listRewards,
		aggregateRewards: EndpointGroups.Rewards.aggregateRewards,
		readRewards: EndpointGroups.Rewards.readRewards,
		creditCard: EndpointGroups.Rewards.creditCard,
	},
	verifiableCredentials: {
		getIdentityData: EndpointGroups.VerifiableCredentials.getIdentityData,
		getAccountsData: EndpointGroups.VerifiableCredentials.getAccountsData,
		getTransactionsData:
			EndpointGroups.VerifiableCredentials.getTransactionsData,
	},
} as const;

export const mxtechnologiesEndpointSchemas = {
	'achReturns.readACHReturn': {
		input: MXTechnologiesEndpointInputSchemas.achReturnsReadACHReturn,
		output: MXTechnologiesEndpointOutputSchemas.achReturnsReadACHReturn,
	},
	'achReturns.listACHReturns': {
		input: MXTechnologiesEndpointInputSchemas.achReturnsListACHReturns,
		output: MXTechnologiesEndpointOutputSchemas.achReturnsListACHReturns,
	},
	'achReturns.createACHReturn': {
		input: MXTechnologiesEndpointInputSchemas.achReturnsCreateACHReturn,
		output: MXTechnologiesEndpointOutputSchemas.achReturnsCreateACHReturn,
	},
	'categories.listDefaultCategories': {
		input: MXTechnologiesEndpointInputSchemas.categoriesListDefaultCategories,
		output: MXTechnologiesEndpointOutputSchemas.categoriesListDefaultCategories,
	},
	'categories.readDefaultCategory': {
		input: MXTechnologiesEndpointInputSchemas.categoriesReadDefaultCategory,
		output: MXTechnologiesEndpointOutputSchemas.categoriesReadDefaultCategory,
	},
	'dataExchange.listUsers': {
		input: MXTechnologiesEndpointInputSchemas.dataExchangeListUsers,
		output: MXTechnologiesEndpointOutputSchemas.dataExchangeListUsers,
	},
	'dataExchange.readUser': {
		input: MXTechnologiesEndpointInputSchemas.dataExchangeReadUser,
		output: MXTechnologiesEndpointOutputSchemas.dataExchangeReadUser,
	},
	'dataExchange.listAccounts': {
		input: MXTechnologiesEndpointInputSchemas.dataExchangeListAccounts,
		output: MXTechnologiesEndpointOutputSchemas.dataExchangeListAccounts,
	},
	'dataExchange.readAccount': {
		input: MXTechnologiesEndpointInputSchemas.dataExchangeReadAccount,
		output: MXTechnologiesEndpointOutputSchemas.dataExchangeReadAccount,
	},
	'dataExchange.readAccountPerMember': {
		input: MXTechnologiesEndpointInputSchemas.dataExchangeReadAccountPerMember,
		output:
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadAccountPerMember,
	},
	'dataExchange.listGrantsByIssuer': {
		input: MXTechnologiesEndpointInputSchemas.dataExchangeListGrantsByIssuer,
		output: MXTechnologiesEndpointOutputSchemas.dataExchangeListGrantsByIssuer,
	},
	'dataExchange.readGrant': {
		input: MXTechnologiesEndpointInputSchemas.dataExchangeReadGrant,
		output: MXTechnologiesEndpointOutputSchemas.dataExchangeReadGrant,
	},
	'dataExchange.listGrantsByGrantee': {
		input: MXTechnologiesEndpointInputSchemas.dataExchangeListGrantsByGrantee,
		output: MXTechnologiesEndpointOutputSchemas.dataExchangeListGrantsByGrantee,
	},
	'dataExchange.createToken': {
		input: MXTechnologiesEndpointInputSchemas.dataExchangeCreateToken,
		output: MXTechnologiesEndpointOutputSchemas.dataExchangeCreateToken,
	},
	'dataExchange.listTransactionsByUser': {
		input:
			MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByUser,
		output:
			MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByUser,
	},
	'dataExchange.listTransactionsByAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByAccount,
	},
	'dataExchange.listTransactionsByAccountPerMember': {
		input:
			MXTechnologiesEndpointInputSchemas.dataExchangeListTransactionsByAccountPerMember,
		output:
			MXTechnologiesEndpointOutputSchemas.dataExchangeListTransactionsByAccountPerMember,
	},
	'dataExchange.readTransaction': {
		input: MXTechnologiesEndpointInputSchemas.dataExchangeReadTransaction,
		output: MXTechnologiesEndpointOutputSchemas.dataExchangeReadTransaction,
	},
	'dataExchange.readTransactionByAccountPerMember': {
		input:
			MXTechnologiesEndpointInputSchemas.dataExchangeReadTransactionByAccountPerMember,
		output:
			MXTechnologiesEndpointOutputSchemas.dataExchangeReadTransactionByAccountPerMember,
	},
	'institutions.listInstitutions': {
		input: MXTechnologiesEndpointInputSchemas.institutionsListInstitutions,
		output: MXTechnologiesEndpointOutputSchemas.institutionsListInstitutions,
	},
	'institutions.listFavoriteInstitutions': {
		input:
			MXTechnologiesEndpointInputSchemas.institutionsListFavoriteInstitutions,
		output:
			MXTechnologiesEndpointOutputSchemas.institutionsListFavoriteInstitutions,
	},
	'institutions.readInstitution': {
		input: MXTechnologiesEndpointInputSchemas.institutionsReadInstitution,
		output: MXTechnologiesEndpointOutputSchemas.institutionsReadInstitution,
	},
	'institutions.listInstitutionCredentials': {
		input:
			MXTechnologiesEndpointInputSchemas.institutionsListInstitutionCredentials,
		output:
			MXTechnologiesEndpointOutputSchemas.institutionsListInstitutionCredentials,
	},
	'merchants.readMerchantLocation': {
		input: MXTechnologiesEndpointInputSchemas.merchantsReadMerchantLocation,
		output: MXTechnologiesEndpointOutputSchemas.merchantsReadMerchantLocation,
	},
	'merchants.listMerchants': {
		input: MXTechnologiesEndpointInputSchemas.merchantsListMerchants,
		output: MXTechnologiesEndpointOutputSchemas.merchantsListMerchants,
	},
	'merchants.readMerchant': {
		input: MXTechnologiesEndpointInputSchemas.merchantsReadMerchant,
		output: MXTechnologiesEndpointOutputSchemas.merchantsReadMerchant,
	},
	'transactions.enhanceTransactions': {
		input: MXTechnologiesEndpointInputSchemas.transactionsEnhanceTransactions,
		output: MXTechnologiesEndpointOutputSchemas.transactionsEnhanceTransactions,
	},
	'users.listUsers': {
		input: MXTechnologiesEndpointInputSchemas.usersListUsers,
		output: MXTechnologiesEndpointOutputSchemas.usersListUsers,
	},
	'users.createUser': {
		input: MXTechnologiesEndpointInputSchemas.usersCreateUser,
		output: MXTechnologiesEndpointOutputSchemas.usersCreateUser,
	},
	'users.readUser': {
		input: MXTechnologiesEndpointInputSchemas.usersReadUser,
		output: MXTechnologiesEndpointOutputSchemas.usersReadUser,
	},
	'users.updateUser': {
		input: MXTechnologiesEndpointInputSchemas.usersUpdateUser,
		output: MXTechnologiesEndpointOutputSchemas.usersUpdateUser,
	},
	'users.deleteUser': {
		input: MXTechnologiesEndpointInputSchemas.usersDeleteUser,
		output: MXTechnologiesEndpointOutputSchemas.usersDeleteUser,
	},
	'accounts.listUserAccounts': {
		input: MXTechnologiesEndpointInputSchemas.accountsListUserAccounts,
		output: MXTechnologiesEndpointOutputSchemas.accountsListUserAccounts,
	},
	'accounts.createManualAccount': {
		input: MXTechnologiesEndpointInputSchemas.accountsCreateManualAccount,
		output: MXTechnologiesEndpointOutputSchemas.accountsCreateManualAccount,
	},
	'accounts.readAccount': {
		input: MXTechnologiesEndpointInputSchemas.accountsReadAccount,
		output: MXTechnologiesEndpointOutputSchemas.accountsReadAccount,
	},
	'accounts.deleteManualAccount': {
		input: MXTechnologiesEndpointInputSchemas.accountsDeleteManualAccount,
		output: MXTechnologiesEndpointOutputSchemas.accountsDeleteManualAccount,
	},
	'accounts.listAccountNumbersByAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByAccount,
	},
	'accounts.listAccountNumbersByAccountPerMember': {
		input:
			MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByAccountPerMember,
		output:
			MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByAccountPerMember,
	},
	'categories.listDateRangeCategoryTotalsByAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.categoriesListDateRangeCategoryTotalsByAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.categoriesListDateRangeCategoryTotalsByAccount,
	},
	'categories.listCategoryTotalsByUser': {
		input:
			MXTechnologiesEndpointInputSchemas.categoriesListCategoryTotalsByUser,
		output:
			MXTechnologiesEndpointOutputSchemas.categoriesListCategoryTotalsByUser,
	},
	'accounts.blockAccount': {
		input: MXTechnologiesEndpointInputSchemas.accountsBlockAccount,
		output: MXTechnologiesEndpointOutputSchemas.accountsBlockAccount,
	},
	'insights.listInsightsByAccount': {
		input: MXTechnologiesEndpointInputSchemas.insightsListInsightsByAccount,
		output: MXTechnologiesEndpointOutputSchemas.insightsListInsightsByAccount,
	},
	'accounts.mergeAccounts': {
		input: MXTechnologiesEndpointInputSchemas.accountsMergeAccounts,
		output: MXTechnologiesEndpointOutputSchemas.accountsMergeAccounts,
	},
	'accounts.listAccountBalancesByMonth': {
		input:
			MXTechnologiesEndpointInputSchemas.accountsListAccountBalancesByMonth,
		output:
			MXTechnologiesEndpointOutputSchemas.accountsListAccountBalancesByMonth,
	},
	'transactions.listTransactions': {
		input: MXTechnologiesEndpointInputSchemas.transactionsListTransactions,
		output: MXTechnologiesEndpointOutputSchemas.transactionsListTransactions,
	},
	'transactions.listTransactionsByAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByAccount,
	},
	'transactions.createManualTransaction': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsCreateManualTransaction,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsCreateManualTransaction,
	},
	'transactions.listTransactionsByAccountPerMember': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByAccountPerMember,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByAccountPerMember,
	},
	'categories.listCategories': {
		input: MXTechnologiesEndpointInputSchemas.categoriesListCategories,
		output: MXTechnologiesEndpointOutputSchemas.categoriesListCategories,
	},
	'categories.createCategory': {
		input: MXTechnologiesEndpointInputSchemas.categoriesCreateCategory,
		output: MXTechnologiesEndpointOutputSchemas.categoriesCreateCategory,
	},
	'categories.listDefaultCategoriesByUser': {
		input:
			MXTechnologiesEndpointInputSchemas.categoriesListDefaultCategoriesByUser,
		output:
			MXTechnologiesEndpointOutputSchemas.categoriesListDefaultCategoriesByUser,
	},
	'categories.readCategory': {
		input: MXTechnologiesEndpointInputSchemas.categoriesReadCategory,
		output: MXTechnologiesEndpointOutputSchemas.categoriesReadCategory,
	},
	'categories.updateCategory': {
		input: MXTechnologiesEndpointInputSchemas.categoriesUpdateCategory,
		output: MXTechnologiesEndpointOutputSchemas.categoriesUpdateCategory,
	},
	'categories.deleteCategory': {
		input: MXTechnologiesEndpointInputSchemas.categoriesDeleteCategory,
		output: MXTechnologiesEndpointOutputSchemas.categoriesDeleteCategory,
	},
	'insights.listInsightsUser': {
		input: MXTechnologiesEndpointInputSchemas.insightsListInsightsUser,
		output: MXTechnologiesEndpointOutputSchemas.insightsListInsightsUser,
	},
	'insights.listCategoriesInsight': {
		input: MXTechnologiesEndpointInputSchemas.insightsListCategoriesInsight,
		output: MXTechnologiesEndpointOutputSchemas.insightsListCategoriesInsight,
	},
	'insights.listAccountsInsight': {
		input: MXTechnologiesEndpointInputSchemas.insightsListAccountsInsight,
		output: MXTechnologiesEndpointOutputSchemas.insightsListAccountsInsight,
	},
	'insights.listMerchantsInsight': {
		input: MXTechnologiesEndpointInputSchemas.insightsListMerchantsInsight,
		output: MXTechnologiesEndpointOutputSchemas.insightsListMerchantsInsight,
	},
	'insights.listRepeatingTransactionsInsight': {
		input:
			MXTechnologiesEndpointInputSchemas.insightsListRepeatingTransactionsInsight,
		output:
			MXTechnologiesEndpointOutputSchemas.insightsListRepeatingTransactionsInsight,
	},
	'insights.listTransactionsInsight': {
		input: MXTechnologiesEndpointInputSchemas.insightsListTransactionsInsight,
		output: MXTechnologiesEndpointOutputSchemas.insightsListTransactionsInsight,
	},
	'insights.readInsightUser': {
		input: MXTechnologiesEndpointInputSchemas.insightsReadInsightUser,
		output: MXTechnologiesEndpointOutputSchemas.insightsReadInsightUser,
	},
	'insights.updateInsight': {
		input: MXTechnologiesEndpointInputSchemas.insightsUpdateInsight,
		output: MXTechnologiesEndpointOutputSchemas.insightsUpdateInsight,
	},
	'members.listMembers': {
		input: MXTechnologiesEndpointInputSchemas.membersListMembers,
		output: MXTechnologiesEndpointOutputSchemas.membersListMembers,
	},
	'members.createMember': {
		input: MXTechnologiesEndpointInputSchemas.membersCreateMember,
		output: MXTechnologiesEndpointOutputSchemas.membersCreateMember,
	},
	'members.readMember': {
		input: MXTechnologiesEndpointInputSchemas.membersReadMember,
		output: MXTechnologiesEndpointOutputSchemas.membersReadMember,
	},
	'members.updateMember': {
		input: MXTechnologiesEndpointInputSchemas.membersUpdateMember,
		output: MXTechnologiesEndpointOutputSchemas.membersUpdateMember,
	},
	'members.deleteMember': {
		input: MXTechnologiesEndpointInputSchemas.membersDeleteMember,
		output: MXTechnologiesEndpointOutputSchemas.membersDeleteMember,
	},
	'accounts.listAccountNumbersByMember': {
		input:
			MXTechnologiesEndpointInputSchemas.accountsListAccountNumbersByMember,
		output:
			MXTechnologiesEndpointOutputSchemas.accountsListAccountNumbersByMember,
	},
	'accounts.listAccountOwnersByMember': {
		input: MXTechnologiesEndpointInputSchemas.accountsListAccountOwnersByMember,
		output:
			MXTechnologiesEndpointOutputSchemas.accountsListAccountOwnersByMember,
	},
	'members.accountVerification': {
		input: MXTechnologiesEndpointInputSchemas.membersAccountVerification,
		output: MXTechnologiesEndpointOutputSchemas.membersAccountVerification,
	},
	'identityMatch.createIdentityMatch': {
		input: MXTechnologiesEndpointInputSchemas.identityMatchCreateIdentityMatch,
		output:
			MXTechnologiesEndpointOutputSchemas.identityMatchCreateIdentityMatch,
	},
	'accounts.listMemberAccounts': {
		input: MXTechnologiesEndpointInputSchemas.accountsListMemberAccounts,
		output: MXTechnologiesEndpointOutputSchemas.accountsListMemberAccounts,
	},
	'accounts.readAccountByMember': {
		input: MXTechnologiesEndpointInputSchemas.accountsReadAccountByMember,
		output: MXTechnologiesEndpointOutputSchemas.accountsReadAccountByMember,
	},
	'accounts.updateAccountByMember': {
		input: MXTechnologiesEndpointInputSchemas.accountsUpdateAccountByMember,
		output: MXTechnologiesEndpointOutputSchemas.accountsUpdateAccountByMember,
	},
	'members.aggregateAccountBalances': {
		input: MXTechnologiesEndpointInputSchemas.membersAggregateAccountBalances,
		output: MXTechnologiesEndpointOutputSchemas.membersAggregateAccountBalances,
	},
	'members.listMemberChallenges': {
		input: MXTechnologiesEndpointInputSchemas.membersListMemberChallenges,
		output: MXTechnologiesEndpointOutputSchemas.membersListMemberChallenges,
	},
	'members.listMemberCredentials': {
		input: MXTechnologiesEndpointInputSchemas.membersListMemberCredentials,
		output: MXTechnologiesEndpointOutputSchemas.membersListMemberCredentials,
	},
	'investmentHoldings.listHoldingsByMember': {
		input:
			MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldingsByMember,
		output:
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldingsByMember,
	},
	'investmentHoldings.listHoldings': {
		input: MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldings,
		output: MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldings,
	},
	'investmentHoldings.readHolding': {
		input: MXTechnologiesEndpointInputSchemas.investmentHoldingsReadHolding,
		output: MXTechnologiesEndpointOutputSchemas.investmentHoldingsReadHolding,
	},
	'investmentHoldings.listHoldingsByAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.investmentHoldingsListHoldingsByAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsListHoldingsByAccount,
	},
	'investmentHoldings.deactivateUser': {
		input: MXTechnologiesEndpointInputSchemas.investmentHoldingsDeactivateUser,
		output:
			MXTechnologiesEndpointOutputSchemas.investmentHoldingsDeactivateUser,
	},
	'members.identityVerification': {
		input: MXTechnologiesEndpointInputSchemas.membersIdentityVerification,
		output: MXTechnologiesEndpointOutputSchemas.membersIdentityVerification,
	},
	'widgets.createOauthAuthorizationUrl': {
		input:
			MXTechnologiesEndpointInputSchemas.widgetsCreateOauthAuthorizationUrl,
		output:
			MXTechnologiesEndpointOutputSchemas.widgetsCreateOauthAuthorizationUrl,
	},
	'members.resumeAggregation': {
		input: MXTechnologiesEndpointInputSchemas.membersResumeAggregation,
		output: MXTechnologiesEndpointOutputSchemas.membersResumeAggregation,
	},
	'statements.listStatementsByMember': {
		input: MXTechnologiesEndpointInputSchemas.statementsListStatementsByMember,
		output:
			MXTechnologiesEndpointOutputSchemas.statementsListStatementsByMember,
	},
	'statements.aggregateStatements': {
		input: MXTechnologiesEndpointInputSchemas.statementsAggregateStatements,
		output: MXTechnologiesEndpointOutputSchemas.statementsAggregateStatements,
	},
	'statements.readStatementByMember': {
		input: MXTechnologiesEndpointInputSchemas.statementsReadStatementByMember,
		output: MXTechnologiesEndpointOutputSchemas.statementsReadStatementByMember,
	},
	'statements.downloadStatementPDF': {
		input: MXTechnologiesEndpointInputSchemas.statementsDownloadStatementPDF,
		output: MXTechnologiesEndpointOutputSchemas.statementsDownloadStatementPDF,
	},
	'members.readMemberStatus': {
		input: MXTechnologiesEndpointInputSchemas.membersReadMemberStatus,
		output: MXTechnologiesEndpointOutputSchemas.membersReadMemberStatus,
	},
	'transactions.listTransactionsByMember': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByMember,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByMember,
	},
	'members.aggregateTransactions': {
		input: MXTechnologiesEndpointInputSchemas.membersAggregateTransactions,
		output: MXTechnologiesEndpointOutputSchemas.membersAggregateTransactions,
	},
	'members.aggregateTransactionHistory': {
		input:
			MXTechnologiesEndpointInputSchemas.membersAggregateTransactionHistory,
		output:
			MXTechnologiesEndpointOutputSchemas.membersAggregateTransactionHistory,
	},
	'spendingPlans.listSpendingPlanIterationItems': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanIterationItems,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanIterationItems,
	},
	'spendingPlans.createSpendingPlanIterationItem': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansCreateSpendingPlanIterationItem,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansCreateSpendingPlanIterationItem,
	},
	'spendingPlans.listSpendingPlans': {
		input: MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlans,
		output: MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlans,
	},
	'spendingPlans.createSpendingPlan': {
		input: MXTechnologiesEndpointInputSchemas.spendingPlansCreateSpendingPlan,
		output: MXTechnologiesEndpointOutputSchemas.spendingPlansCreateSpendingPlan,
	},
	'spendingPlans.readSpendingPlanAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanAccount,
	},
	'spendingPlans.deleteSpendingPlanAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlanAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlanAccount,
	},
	'spendingPlans.readSpendingPlanIterationItem': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanIterationItem,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanIterationItem,
	},
	'spendingPlans.updateSpendingPlanIterationItem': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansUpdateSpendingPlanIterationItem,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansUpdateSpendingPlanIterationItem,
	},
	'spendingPlans.deleteSpendingPlanIterationItem': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlanIterationItem,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlanIterationItem,
	},
	'spendingPlans.readSpendingPlanUser': {
		input: MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanUser,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanUser,
	},
	'spendingPlans.deleteSpendingPlan': {
		input: MXTechnologiesEndpointInputSchemas.spendingPlansDeleteSpendingPlan,
		output: MXTechnologiesEndpointOutputSchemas.spendingPlansDeleteSpendingPlan,
	},
	'spendingPlans.listSpendingPlanAccounts': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanAccounts,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanAccounts,
	},
	'spendingPlans.listSpendingPlanIterations': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansListSpendingPlanIterations,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansListSpendingPlanIterations,
	},
	'spendingPlans.readCurrentSpendingPlanIteration': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansReadCurrentSpendingPlanIteration,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadCurrentSpendingPlanIteration,
	},
	'spendingPlans.readSpendingPlanIteration': {
		input:
			MXTechnologiesEndpointInputSchemas.spendingPlansReadSpendingPlanIteration,
		output:
			MXTechnologiesEndpointOutputSchemas.spendingPlansReadSpendingPlanIteration,
	},
	'taggings.listTaggings': {
		input: MXTechnologiesEndpointInputSchemas.taggingsListTaggings,
		output: MXTechnologiesEndpointOutputSchemas.taggingsListTaggings,
	},
	'taggings.createTagging': {
		input: MXTechnologiesEndpointInputSchemas.taggingsCreateTagging,
		output: MXTechnologiesEndpointOutputSchemas.taggingsCreateTagging,
	},
	'taggings.readTagging': {
		input: MXTechnologiesEndpointInputSchemas.taggingsReadTagging,
		output: MXTechnologiesEndpointOutputSchemas.taggingsReadTagging,
	},
	'taggings.updateTagging': {
		input: MXTechnologiesEndpointInputSchemas.taggingsUpdateTagging,
		output: MXTechnologiesEndpointOutputSchemas.taggingsUpdateTagging,
	},
	'taggings.deleteTagging': {
		input: MXTechnologiesEndpointInputSchemas.taggingsDeleteTagging,
		output: MXTechnologiesEndpointOutputSchemas.taggingsDeleteTagging,
	},
	'tags.listTags': {
		input: MXTechnologiesEndpointInputSchemas.tagsListTags,
		output: MXTechnologiesEndpointOutputSchemas.tagsListTags,
	},
	'tags.createTag': {
		input: MXTechnologiesEndpointInputSchemas.tagsCreateTag,
		output: MXTechnologiesEndpointOutputSchemas.tagsCreateTag,
	},
	'tags.readTag': {
		input: MXTechnologiesEndpointInputSchemas.tagsReadTag,
		output: MXTechnologiesEndpointOutputSchemas.tagsReadTag,
	},
	'tags.updateTag': {
		input: MXTechnologiesEndpointInputSchemas.tagsUpdateTag,
		output: MXTechnologiesEndpointOutputSchemas.tagsUpdateTag,
	},
	'tags.deleteTag': {
		input: MXTechnologiesEndpointInputSchemas.tagsDeleteTag,
		output: MXTechnologiesEndpointOutputSchemas.tagsDeleteTag,
	},
	'transactions.listTransactionsByTag': {
		input: MXTechnologiesEndpointInputSchemas.transactionsListTransactionsByTag,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsListTransactionsByTag,
	},
	'transactionRules.listTransactionRules': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionRulesListTransactionRules,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionRulesListTransactionRules,
	},
	'transactionRules.createTransactionRule': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionRulesCreateTransactionRule,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionRulesCreateTransactionRule,
	},
	'transactionRules.readTransactionRule': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionRulesReadTransactionRule,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionRulesReadTransactionRule,
	},
	'transactionRules.updateTransactionRule': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionRulesUpdateTransactionRule,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionRulesUpdateTransactionRule,
	},
	'transactionRules.deleteTransactionRule': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionRulesDeleteTransactionRule,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionRulesDeleteTransactionRule,
	},
	'transactions.readTransaction': {
		input: MXTechnologiesEndpointInputSchemas.transactionsReadTransaction,
		output: MXTechnologiesEndpointOutputSchemas.transactionsReadTransaction,
	},
	'transactions.updateTransaction': {
		input: MXTechnologiesEndpointInputSchemas.transactionsUpdateTransaction,
		output: MXTechnologiesEndpointOutputSchemas.transactionsUpdateTransaction,
	},
	'transactions.deleteManualTransactions': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsDeleteManualTransactions,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsDeleteManualTransactions,
	},
	'transactions.readTransactionByAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsReadTransactionByAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsReadTransactionByAccount,
	},
	'transactions.updateTransactionByAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsUpdateTransactionByAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsUpdateTransactionByAccount,
	},
	'widgets.requestWidgetURL': {
		input: MXTechnologiesEndpointInputSchemas.widgetsRequestWidgetURL,
		output: MXTechnologiesEndpointOutputSchemas.widgetsRequestWidgetURL,
	},
	'budgets.autoGenerateBudgets': {
		input: MXTechnologiesEndpointInputSchemas.budgetsAutoGenerateBudgets,
		output: MXTechnologiesEndpointOutputSchemas.budgetsAutoGenerateBudgets,
	},
	'budgets.listAllBudgets': {
		input: MXTechnologiesEndpointInputSchemas.budgetsListAllBudgets,
		output: MXTechnologiesEndpointOutputSchemas.budgetsListAllBudgets,
	},
	'budgets.createBudget': {
		input: MXTechnologiesEndpointInputSchemas.budgetsCreateBudget,
		output: MXTechnologiesEndpointOutputSchemas.budgetsCreateBudget,
	},
	'budgets.readSpecificBudget': {
		input: MXTechnologiesEndpointInputSchemas.budgetsReadSpecificBudget,
		output: MXTechnologiesEndpointOutputSchemas.budgetsReadSpecificBudget,
	},
	'budgets.updateSpecificBudget': {
		input: MXTechnologiesEndpointInputSchemas.budgetsUpdateSpecificBudget,
		output: MXTechnologiesEndpointOutputSchemas.budgetsUpdateSpecificBudget,
	},
	'budgets.deleteBudget': {
		input: MXTechnologiesEndpointInputSchemas.budgetsDeleteBudget,
		output: MXTechnologiesEndpointOutputSchemas.budgetsDeleteBudget,
	},
	'goals.listGoals': {
		input: MXTechnologiesEndpointInputSchemas.goalsListGoals,
		output: MXTechnologiesEndpointOutputSchemas.goalsListGoals,
	},
	'goals.createGoal': {
		input: MXTechnologiesEndpointInputSchemas.goalsCreateGoal,
		output: MXTechnologiesEndpointOutputSchemas.goalsCreateGoal,
	},
	'goals.readGoal': {
		input: MXTechnologiesEndpointInputSchemas.goalsReadGoal,
		output: MXTechnologiesEndpointOutputSchemas.goalsReadGoal,
	},
	'goals.updateGoal': {
		input: MXTechnologiesEndpointInputSchemas.goalsUpdateGoal,
		output: MXTechnologiesEndpointOutputSchemas.goalsUpdateGoal,
	},
	'goals.deleteGoal': {
		input: MXTechnologiesEndpointInputSchemas.goalsDeleteGoal,
		output: MXTechnologiesEndpointOutputSchemas.goalsDeleteGoal,
	},
	'goals.repositionGoals': {
		input: MXTechnologiesEndpointInputSchemas.goalsRepositionGoals,
		output: MXTechnologiesEndpointOutputSchemas.goalsRepositionGoals,
	},
	'notifications.listNotifications': {
		input: MXTechnologiesEndpointInputSchemas.notificationsListNotifications,
		output: MXTechnologiesEndpointOutputSchemas.notificationsListNotifications,
	},
	'notifications.createNotification': {
		input: MXTechnologiesEndpointInputSchemas.notificationsCreateNotification,
		output: MXTechnologiesEndpointOutputSchemas.notificationsCreateNotification,
	},
	'notifications.readNotifications': {
		input: MXTechnologiesEndpointInputSchemas.notificationsReadNotifications,
		output: MXTechnologiesEndpointOutputSchemas.notificationsReadNotifications,
	},
	'transactions.repeatingTransactions': {
		input: MXTechnologiesEndpointInputSchemas.transactionsRepeatingTransactions,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsRepeatingTransactions,
	},
	'transactions.readRepeatingTransaction': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsReadRepeatingTransaction,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsReadRepeatingTransaction,
	},
	'insights.listInsightsByTransaction': {
		input: MXTechnologiesEndpointInputSchemas.insightsListInsightsByTransaction,
		output:
			MXTechnologiesEndpointOutputSchemas.insightsListInsightsByTransaction,
	},
	'transactions.createSplitTransactions': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsCreateSplitTransactions,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsCreateSplitTransactions,
	},
	'transactions.deleteSplitTransactions': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsDeleteSplitTransactions,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsDeleteSplitTransactions,
	},
	'transactions.createSplitTransactionsbyAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsCreateSplitTransactionsbyAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsCreateSplitTransactionsbyAccount,
	},
	'transactions.deleteSplitTransactionsbyAccount': {
		input:
			MXTechnologiesEndpointInputSchemas.transactionsDeleteSplitTransactionsbyAccount,
		output:
			MXTechnologiesEndpointOutputSchemas.transactionsDeleteSplitTransactionsbyAccount,
	},
	'monthlyCashFlowProfiles.readMonthlyCashFlowProfile': {
		input:
			MXTechnologiesEndpointInputSchemas.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
		output:
			MXTechnologiesEndpointOutputSchemas.monthlyCashFlowProfilesReadMonthlyCashFlowProfile,
	},
	'monthlyCashFlowProfiles.updateMonthlyCashFlowProfile': {
		input:
			MXTechnologiesEndpointInputSchemas.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
		output:
			MXTechnologiesEndpointOutputSchemas.monthlyCashFlowProfilesUpdateMonthlyCashFlowProfile,
	},
	'microdeposits.listUserMicrodeposits': {
		input:
			MXTechnologiesEndpointInputSchemas.microdepositsListUserMicrodeposits,
		output:
			MXTechnologiesEndpointOutputSchemas.microdepositsListUserMicrodeposits,
	},
	'microdeposits.createMicrodeposit': {
		input: MXTechnologiesEndpointInputSchemas.microdepositsCreateMicrodeposit,
		output: MXTechnologiesEndpointOutputSchemas.microdepositsCreateMicrodeposit,
	},
	'microdeposits.readUserMicrodeposit': {
		input: MXTechnologiesEndpointInputSchemas.microdepositsReadUserMicrodeposit,
		output:
			MXTechnologiesEndpointOutputSchemas.microdepositsReadUserMicrodeposit,
	},
	'microdeposits.deleteMicrodeposit': {
		input: MXTechnologiesEndpointInputSchemas.microdepositsDeleteMicrodeposit,
		output: MXTechnologiesEndpointOutputSchemas.microdepositsDeleteMicrodeposit,
	},
	'microdeposits.listUserVerifications': {
		input:
			MXTechnologiesEndpointInputSchemas.microdepositsListUserVerifications,
		output:
			MXTechnologiesEndpointOutputSchemas.microdepositsListUserVerifications,
	},
	'rewards.listRewards': {
		input: MXTechnologiesEndpointInputSchemas.rewardsListRewards,
		output: MXTechnologiesEndpointOutputSchemas.rewardsListRewards,
	},
	'rewards.aggregateRewards': {
		input: MXTechnologiesEndpointInputSchemas.rewardsAggregateRewards,
		output: MXTechnologiesEndpointOutputSchemas.rewardsAggregateRewards,
	},
	'rewards.readRewards': {
		input: MXTechnologiesEndpointInputSchemas.rewardsReadRewards,
		output: MXTechnologiesEndpointOutputSchemas.rewardsReadRewards,
	},
	'rewards.creditCard': {
		input: MXTechnologiesEndpointInputSchemas.rewardsCreditCard,
		output: MXTechnologiesEndpointOutputSchemas.rewardsCreditCard,
	},
	'verifiableCredentials.getIdentityData': {
		input:
			MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetIdentityData,
		output:
			MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetIdentityData,
	},
	'verifiableCredentials.getAccountsData': {
		input:
			MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetAccountsData,
		output:
			MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetAccountsData,
	},
	'verifiableCredentials.getTransactionsData': {
		input:
			MXTechnologiesEndpointInputSchemas.verifiableCredentialsGetTransactionsData,
		output:
			MXTechnologiesEndpointOutputSchemas.verifiableCredentialsGetTransactionsData,
	},
	'microdeposits.verifyMicrodeposit': {
		input: MXTechnologiesEndpointInputSchemas.microdepositsVerifyMicrodeposit,
		output: MXTechnologiesEndpointOutputSchemas.microdepositsVerifyMicrodeposit,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof mxtechnologiesEndpointsNested
>;

export const mxtechnologiesEndpointMeta = {
	'achReturns.readACHReturn': {
		riskLevel: 'read',
		description: 'Read ACH Return: GET /ach_returns/{ach_return_guid}',
	},
	'achReturns.listACHReturns': {
		riskLevel: 'read',
		description: 'List ACH Returns: GET /ach_returns',
	},
	'achReturns.createACHReturn': {
		riskLevel: 'destructive',
		description: 'Create ACH Return: POST /ach_returns',
		irreversible: true,
	},
	'categories.listDefaultCategories': {
		riskLevel: 'read',
		description: 'List default categories: GET /categories/default',
	},
	'categories.readDefaultCategory': {
		riskLevel: 'read',
		description: 'Read a default category: GET /categories/{category_guid}',
	},
	'dataExchange.listUsers': {
		riskLevel: 'read',
		description: 'List data exchange users: GET /data_exchange/users',
	},
	'dataExchange.readUser': {
		riskLevel: 'read',
		description:
			'Read data exchange user: GET /data_exchange/users/{user_identifier}',
	},
	'dataExchange.listAccounts': {
		riskLevel: 'read',
		description:
			'List data exchange accounts: GET /data_exchange/users/{user_identifier}/accounts',
	},
	'dataExchange.readAccount': {
		riskLevel: 'read',
		description:
			'Read data exchange account: GET /data_exchange/users/{user_identifier}/accounts/{account_guid}',
	},
	'dataExchange.readAccountPerMember': {
		riskLevel: 'read',
		description:
			'Read data exchange account per member: GET /data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}',
	},
	'dataExchange.listGrantsByIssuer': {
		riskLevel: 'read',
		description:
			'List data exchange grants by issuer: GET /data_exchange/issuer/{issuer_client_guid}/grants',
	},
	'dataExchange.readGrant': {
		riskLevel: 'read',
		description: 'Read data exchange grant: GET /data_exchange/grant',
	},
	'dataExchange.listGrantsByGrantee': {
		riskLevel: 'read',
		description:
			'List data exchange grants by grantee: GET /data_exchange/grantee/{grantee_client_guid}/grants',
	},
	'dataExchange.createToken': {
		riskLevel: 'write',
		description:
			'Create data exchange token: POST /data_exchange/grantee/{grantee_client_guid}/grants/{grant_guid}/token',
	},
	'dataExchange.listTransactionsByUser': {
		riskLevel: 'read',
		description:
			'List data exchange transactions by user: GET /data_exchange/users/{user_identifier}/transactions',
	},
	'dataExchange.listTransactionsByAccount': {
		riskLevel: 'read',
		description:
			'List data exchange transactions by account: GET /data_exchange/users/{user_identifier}/accounts/{account_guid}/transactions',
	},
	'dataExchange.listTransactionsByAccountPerMember': {
		riskLevel: 'read',
		description:
			'List data exchange transactions by account per member: GET /data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions',
	},
	'dataExchange.readTransaction': {
		riskLevel: 'read',
		description:
			'Read data exchange transaction: GET /data_exchange/users/{user_identifier}/transactions/{transaction_guid}',
	},
	'dataExchange.readTransactionByAccountPerMember': {
		riskLevel: 'read',
		description:
			'Read data exchange transaction by account per member: GET /data_exchange/users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}',
	},
	'institutions.listInstitutions': {
		riskLevel: 'read',
		description: 'List institutions: GET /institutions',
	},
	'institutions.listFavoriteInstitutions': {
		riskLevel: 'read',
		description: 'List favorite institutions: GET /institutions/favorites',
	},
	'institutions.readInstitution': {
		riskLevel: 'read',
		description: 'Read institution: GET /institutions/{institution_identifier}',
	},
	'institutions.listInstitutionCredentials': {
		riskLevel: 'read',
		description:
			'List institution credentials: GET /institutions/{institution_identifier}/credentials',
	},
	'merchants.readMerchantLocation': {
		riskLevel: 'read',
		description:
			'Read merchant location: GET /merchant_locations/{merchant_location_guid}',
	},
	'merchants.listMerchants': {
		riskLevel: 'read',
		description: 'List merchants: GET /merchants',
	},
	'merchants.readMerchant': {
		riskLevel: 'read',
		description: 'Read merchant: GET /merchants/{merchant_guid}',
	},
	'transactions.enhanceTransactions': {
		riskLevel: 'read',
		description: 'Enhance transactions: POST /transactions/enhance',
	},
	'users.listUsers': {
		riskLevel: 'read',
		description: 'List users: GET /users',
	},
	'users.createUser': {
		riskLevel: 'write',
		description: 'Create user: POST /users',
	},
	'users.readUser': {
		riskLevel: 'read',
		description: 'Read user: GET /users/{user_identifier}',
	},
	'users.updateUser': {
		riskLevel: 'write',
		description: 'Update user: PUT /users/{user_identifier}',
	},
	'users.deleteUser': {
		riskLevel: 'destructive',
		description: 'Delete user: DELETE /users/{user_identifier}',
		irreversible: true,
	},
	'accounts.listUserAccounts': {
		riskLevel: 'read',
		description: 'List accounts: GET /users/{user_identifier}/accounts',
	},
	'accounts.createManualAccount': {
		riskLevel: 'write',
		description:
			'Create manual account: POST /users/{user_identifier}/accounts',
	},
	'accounts.readAccount': {
		riskLevel: 'read',
		description: 'Read account: GET /users/{user_guid}/accounts/{account_guid}',
	},
	'accounts.deleteManualAccount': {
		riskLevel: 'destructive',
		description:
			'Delete manual account: DELETE /users/{user_guid}/accounts/{account_guid}',
		irreversible: true,
	},
	'accounts.listAccountNumbersByAccount': {
		riskLevel: 'read',
		description:
			'List account numbers by account: GET /users/{user_identifier}/accounts/{account_identifier}/account_numbers',
	},
	'accounts.listAccountNumbersByAccountPerMember': {
		riskLevel: 'read',
		description:
			'List account numbers by account per member: GET /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/account_numbers',
	},
	'categories.listDateRangeCategoryTotalsByAccount': {
		riskLevel: 'read',
		description:
			'List category totals by account: GET /users/{user_guid}/accounts/{account_guid}/date_range_category_totals',
	},
	'categories.listCategoryTotalsByUser': {
		riskLevel: 'read',
		description:
			'List category totals by user: GET /users/{user_guid}/date_range_category_totals',
	},
	'accounts.blockAccount': {
		riskLevel: 'destructive',
		description:
			'Block an account: PUT /users/{user_guid}/accounts/{account_guid}/block',
		irreversible: true,
	},
	'insights.listInsightsByAccount': {
		riskLevel: 'read',
		description:
			'List insights by account: GET /users/{user_guid}/accounts/{account_guid}/insights',
	},
	'accounts.mergeAccounts': {
		riskLevel: 'destructive',
		description: 'Merge accounts: POST /users/{user_guid}/accounts/merge',
		irreversible: true,
	},
	'accounts.listAccountBalancesByMonth': {
		riskLevel: 'read',
		description:
			'List account balances by month: GET /users/{user_guid}/accounts/{account_guid}/monthly_account_balances',
	},
	'transactions.listTransactions': {
		riskLevel: 'read',
		description: 'List transactions: GET /users/{user_identifier}/transactions',
	},
	'transactions.listTransactionsByAccount': {
		riskLevel: 'read',
		description:
			'List transactions by account: GET /users/{user_identifier}/accounts/{account_guid}/transactions',
	},
	'transactions.createManualTransaction': {
		riskLevel: 'write',
		description:
			'Create manual transaction: POST /users/{user_identifier}/accounts/{account_guid}/transactions',
	},
	'transactions.listTransactionsByAccountPerMember': {
		riskLevel: 'read',
		description:
			'List transactions by account per member: GET /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions',
	},
	'categories.listCategories': {
		riskLevel: 'read',
		description: 'List categories: GET /users/{user_guid}/categories',
	},
	'categories.createCategory': {
		riskLevel: 'write',
		description: 'Create category: POST /users/{user_guid}/categories',
	},
	'categories.listDefaultCategoriesByUser': {
		riskLevel: 'read',
		description:
			'List default categories by user: GET /users/{user_guid}/categories/default',
	},
	'categories.readCategory': {
		riskLevel: 'read',
		description:
			'Read a custom category: GET /users/{user_guid}/categories/{category_guid}',
	},
	'categories.updateCategory': {
		riskLevel: 'write',
		description:
			'Update category: PUT /users/{user_guid}/categories/{category_guid}',
	},
	'categories.deleteCategory': {
		riskLevel: 'destructive',
		description:
			'Delete category: DELETE /users/{user_guid}/categories/{category_guid}',
		irreversible: true,
	},
	'insights.listInsightsUser': {
		riskLevel: 'read',
		description:
			'List all insights for a user: GET /users/{user_guid}/insights',
	},
	'insights.listCategoriesInsight': {
		riskLevel: 'read',
		description:
			'List all categories associated with an insight: GET /users/{user_guid}/insights/{insight_guid}/categories',
	},
	'insights.listAccountsInsight': {
		riskLevel: 'read',
		description:
			'List all accounts associated with an insight: GET /users/{user_guid}/insights/{insight_guid}/accounts',
	},
	'insights.listMerchantsInsight': {
		riskLevel: 'read',
		description:
			'List all merchants associated with an insight: GET /users/{user_guid}/insights/{insight_guid}/merchants',
	},
	'insights.listRepeatingTransactionsInsight': {
		riskLevel: 'read',
		description:
			'List all repeating transactions associated with an insight: GET /users/{user_identifier}/insights/{insight_guid}/repeating_transactions',
	},
	'insights.listTransactionsInsight': {
		riskLevel: 'read',
		description:
			'List all transactions associated with an insight: GET /users/{user_guid}/insights/{insight_guid}/transactions',
	},
	'insights.readInsightUser': {
		riskLevel: 'read',
		description: 'Read insight: GET /users/{user_guid}/insights/{insight_guid}',
	},
	'insights.updateInsight': {
		riskLevel: 'write',
		description:
			'Update insight: PUT /users/{user_guid}/insights/{insight_guid}',
	},
	'members.listMembers': {
		riskLevel: 'read',
		description: 'List members: GET /users/{user_identifier}/members',
	},
	'members.createMember': {
		riskLevel: 'write',
		description: 'Create member: POST /users/{user_identifier}/members',
	},
	'members.readMember': {
		riskLevel: 'read',
		description:
			'Read member: GET /users/{user_identifier}/members/{member_identifier}',
	},
	'members.updateMember': {
		riskLevel: 'write',
		description:
			'Update member: PUT /users/{user_identifier}/members/{member_identifier}',
	},
	'members.deleteMember': {
		riskLevel: 'destructive',
		description:
			'Delete member: DELETE /users/{user_identifier}/members/{member_identifier}',
		irreversible: true,
	},
	'accounts.listAccountNumbersByMember': {
		riskLevel: 'read',
		description:
			'List account numbers by member: GET /users/{user_guid}/members/{member_guid}/account_numbers',
	},
	'accounts.listAccountOwnersByMember': {
		riskLevel: 'read',
		description:
			'List account owners by member: GET /users/{user_identifier}/members/{member_identifier}/account_owners',
	},
	'members.accountVerification': {
		riskLevel: 'write',
		description:
			'Account Verification: POST /users/{user_identifier}/members/{member_identifier}/account_verification',
	},
	'identityMatch.createIdentityMatch': {
		riskLevel: 'write',
		description:
			'Identity match: POST /users/{user_identifier}/members/{member_identifier}/identity_match',
	},
	'accounts.listMemberAccounts': {
		riskLevel: 'read',
		description:
			'List member accounts: GET /users/{user_identifier}/members/{member_identifier}/accounts',
	},
	'accounts.readAccountByMember': {
		riskLevel: 'read',
		description:
			'Read member account: GET /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}',
	},
	'accounts.updateAccountByMember': {
		riskLevel: 'write',
		description:
			'Update account by member: PUT /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}',
	},
	'members.aggregateAccountBalances': {
		riskLevel: 'write',
		description:
			'Aggregate Account Balances: POST /users/{user_identifier}/members/{member_identifier}/balance',
	},
	'members.listMemberChallenges': {
		riskLevel: 'read',
		description:
			'List member challenges: GET /users/{user_identifier}/members/{member_identifier}/challenges',
	},
	'members.listMemberCredentials': {
		riskLevel: 'read',
		description:
			'List member credentials: GET /users/{user_identifier}/members/{member_identifier}/credentials',
	},
	'investmentHoldings.listHoldingsByMember': {
		riskLevel: 'write',
		description:
			'List holdings by member: GET /users/{user_guid}/members/{member_guid}/investment_holdings',
	},
	'investmentHoldings.listHoldings': {
		riskLevel: 'write',
		description:
			'List holdings by user: GET /users/{user_guid}/investment_holdings',
	},
	'investmentHoldings.readHolding': {
		riskLevel: 'write',
		description:
			'Read holding: GET /users/{user_guid}/investment_holdings/{holding_guid}',
	},
	'investmentHoldings.listHoldingsByAccount': {
		riskLevel: 'write',
		description:
			'List holdings by account: GET /users/{user_guid}/accounts/{account_guid}/investment_holdings',
	},
	'investmentHoldings.deactivateUser': {
		riskLevel: 'write',
		description:
			'Deactivate user from Investment Holdings: GET /users/{user_guid}/investment_holdings_deactivate',
	},
	'members.identityVerification': {
		riskLevel: 'write',
		description:
			'Identity Verification: POST /users/{user_identifier}/members/{member_identifier}/identity_verification',
	},
	'widgets.createOauthAuthorizationUrl': {
		riskLevel: 'write',
		description:
			'Create OAuth Authorization URL: POST /users/{user_identifier}/members/{member_identifier}/oauth/authorization_url',
	},
	'members.resumeAggregation': {
		riskLevel: 'write',
		description:
			'Resume aggregation: PUT /users/{user_identifier}/members/{member_identifier}/resume',
	},
	'statements.listStatementsByMember': {
		riskLevel: 'read',
		description:
			'List statements by member: GET /users/{user_identifier}/members/{member_identifier}/statements',
	},
	'statements.aggregateStatements': {
		riskLevel: 'write',
		description:
			'Aggregate Statements: POST /users/{user_identifier}/members/{member_identifier}/statements',
	},
	'statements.readStatementByMember': {
		riskLevel: 'read',
		description:
			'Read statement by member: GET /users/{user_identifier}/members/{member_identifier}/statements/{statement_guid}',
	},
	'statements.downloadStatementPDF': {
		riskLevel: 'read',
		description:
			'Download statement pdf: GET /users/{user_identifier}/members/{member_identifier}/statements/{statement_guid}.pdf',
	},
	'members.readMemberStatus': {
		riskLevel: 'read',
		description:
			'Read member status: GET /users/{user_identifier}/members/{member_identifier}/status',
	},
	'transactions.listTransactionsByMember': {
		riskLevel: 'read',
		description:
			'List transactions by member: GET /users/{user_identifier}/members/{member_identifier}/transactions',
	},
	'members.aggregateTransactions': {
		riskLevel: 'write',
		description:
			'Aggregate Transactions: POST /users/{user_identifier}/members/{member_identifier}/transactions',
	},
	'members.aggregateTransactionHistory': {
		riskLevel: 'write',
		description:
			'Aggregate Transaction History: POST /users/{user_identifier}/members/{member_identifier}/transaction_history',
	},
	'spendingPlans.listSpendingPlanIterationItems': {
		riskLevel: 'read',
		description:
			'List spending plan iteration items: GET /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items',
	},
	'spendingPlans.createSpendingPlanIterationItem': {
		riskLevel: 'write',
		description:
			'Create spending plan iteration item: POST /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items',
	},
	'spendingPlans.listSpendingPlans': {
		riskLevel: 'read',
		description: 'List spending plans: GET /users/{user_guid}/spending_plans',
	},
	'spendingPlans.createSpendingPlan': {
		riskLevel: 'write',
		description: 'Create spending plan: POST /users/{user_guid}/spending_plans',
	},
	'spendingPlans.readSpendingPlanAccount': {
		riskLevel: 'read',
		description:
			'Read spending plan account: GET /users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts/{spending_plan_account_guid}',
	},
	'spendingPlans.deleteSpendingPlanAccount': {
		riskLevel: 'destructive',
		description:
			'Delete spending plan account: DELETE /users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts/{spending_plan_account_guid}',
		irreversible: true,
	},
	'spendingPlans.readSpendingPlanIterationItem': {
		riskLevel: 'read',
		description:
			'Read a spending plan iteration item: GET /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}',
	},
	'spendingPlans.updateSpendingPlanIterationItem': {
		riskLevel: 'write',
		description:
			'Update a spending plan iteration item: PUT /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}',
	},
	'spendingPlans.deleteSpendingPlanIterationItem': {
		riskLevel: 'destructive',
		description:
			'Delete spending plan iteration item: DELETE /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current/iteration_items/{iteration_item_guid}',
		irreversible: true,
	},
	'spendingPlans.readSpendingPlanUser': {
		riskLevel: 'read',
		description:
			'Read a spending plan for a user: GET /users/{user_guid}/spending_plans/{spending_plan_guid}',
	},
	'spendingPlans.deleteSpendingPlan': {
		riskLevel: 'destructive',
		description:
			'Delete spending plan: DELETE /users/{user_guid}/spending_plans/{spending_plan_guid}',
		irreversible: true,
	},
	'spendingPlans.listSpendingPlanAccounts': {
		riskLevel: 'read',
		description:
			'List spending plan accounts: GET /users/{user_guid}/spending_plans/{spending_plan_guid}/spending_plan_accounts',
	},
	'spendingPlans.listSpendingPlanIterations': {
		riskLevel: 'read',
		description:
			'List spending plan iterations: GET /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations',
	},
	'spendingPlans.readCurrentSpendingPlanIteration': {
		riskLevel: 'read',
		description:
			'Read current spending plan iteration: GET /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/current',
	},
	'spendingPlans.readSpendingPlanIteration': {
		riskLevel: 'read',
		description:
			'Read a spending plan iteration: GET /users/{user_guid}/spending_plans/{spending_plan_guid}/iterations/{iteration_number}',
	},
	'taggings.listTaggings': {
		riskLevel: 'read',
		description: 'List taggings: GET /users/{user_guid}/taggings',
	},
	'taggings.createTagging': {
		riskLevel: 'write',
		description: 'Create tagging: POST /users/{user_guid}/taggings',
	},
	'taggings.readTagging': {
		riskLevel: 'read',
		description: 'Read tagging: GET /users/{user_guid}/taggings/{tagging_guid}',
	},
	'taggings.updateTagging': {
		riskLevel: 'write',
		description:
			'Update tagging: PUT /users/{user_guid}/taggings/{tagging_guid}',
	},
	'taggings.deleteTagging': {
		riskLevel: 'destructive',
		description:
			'Delete tagging: DELETE /users/{user_guid}/taggings/{tagging_guid}',
		irreversible: true,
	},
	'tags.listTags': {
		riskLevel: 'read',
		description: 'List tags: GET /users/{user_guid}/tags',
	},
	'tags.createTag': {
		riskLevel: 'write',
		description: 'Create tag: POST /users/{user_guid}/tags',
	},
	'tags.readTag': {
		riskLevel: 'read',
		description: 'Read tag: GET /users/{user_guid}/tags/{tag_guid}',
	},
	'tags.updateTag': {
		riskLevel: 'write',
		description: 'Update tag: PUT /users/{user_guid}/tags/{tag_guid}',
	},
	'tags.deleteTag': {
		riskLevel: 'destructive',
		description: 'Delete tag: DELETE /users/{user_guid}/tags/{tag_guid}',
		irreversible: true,
	},
	'transactions.listTransactionsByTag': {
		riskLevel: 'read',
		description:
			'List transactions by tag: GET /users/{user_identifier}/tags/{tag_guid}/transactions',
	},
	'transactionRules.listTransactionRules': {
		riskLevel: 'read',
		description:
			'List transaction rules: GET /users/{user_guid}/transaction_rules',
	},
	'transactionRules.createTransactionRule': {
		riskLevel: 'write',
		description:
			'Create transaction rule: POST /users/{user_guid}/transaction_rules',
	},
	'transactionRules.readTransactionRule': {
		riskLevel: 'read',
		description:
			'Read transaction rule: GET /users/{user_guid}/transaction_rules/{transaction_rule_guid}',
	},
	'transactionRules.updateTransactionRule': {
		riskLevel: 'write',
		description:
			'Update transaction rule: PUT /users/{user_guid}/transaction_rules/{transaction_rule_guid}',
	},
	'transactionRules.deleteTransactionRule': {
		riskLevel: 'destructive',
		description:
			'Delete transaction rule: DELETE /users/{user_guid}/transaction_rules/{transaction_rule_guid}',
		irreversible: true,
	},
	'transactions.readTransaction': {
		riskLevel: 'read',
		description:
			'Read transaction: GET /users/{user_guid}/transactions/{transaction_guid}',
	},
	'transactions.updateTransaction': {
		riskLevel: 'write',
		description:
			'Update transaction: PUT /users/{user_guid}/transactions/{transaction_guid}',
	},
	'transactions.deleteManualTransactions': {
		riskLevel: 'destructive',
		description:
			'Delete manual transactions: DELETE /users/{user_guid}/transactions/{transaction_guid}',
		irreversible: true,
	},
	'transactions.readTransactionByAccount': {
		riskLevel: 'read',
		description:
			'Read transaction by account: GET /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}',
	},
	'transactions.updateTransactionByAccount': {
		riskLevel: 'write',
		description:
			'Update transaction by account: PUT /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}',
	},
	'widgets.requestWidgetURL': {
		riskLevel: 'write',
		description:
			'Request widget URL: POST /users/{user_identifier}/widget_urls',
	},
	'budgets.autoGenerateBudgets': {
		riskLevel: 'write',
		description:
			'Auto-generate budgets: POST /users/{user_guid}/budgets/generate',
	},
	'budgets.listAllBudgets': {
		riskLevel: 'read',
		description: 'List all budgets: GET /users/{user_guid}/budgets',
	},
	'budgets.createBudget': {
		riskLevel: 'write',
		description: 'Create a budget: POST /users/{user_guid}/budgets',
	},
	'budgets.readSpecificBudget': {
		riskLevel: 'read',
		description:
			'Read a specific budget: GET /users/{user_guid}/budgets/{budget_guid}',
	},
	'budgets.updateSpecificBudget': {
		riskLevel: 'write',
		description:
			'Update a specific budget: PUT /users/{user_guid}/budgets/{budget_guid}',
	},
	'budgets.deleteBudget': {
		riskLevel: 'destructive',
		description:
			'Delete a budget: DELETE /users/{user_guid}/budgets/{budget_guid}',
		irreversible: true,
	},
	'goals.listGoals': {
		riskLevel: 'read',
		description: 'List goals: GET /users/{user_guid}/goals',
	},
	'goals.createGoal': {
		riskLevel: 'write',
		description: 'Create a goal: POST /users/{user_guid}/goals',
	},
	'goals.readGoal': {
		riskLevel: 'read',
		description: 'Read a goal: GET /users/{user_guid}/goals/{goal_guid}',
	},
	'goals.updateGoal': {
		riskLevel: 'write',
		description: 'Update a goal: PUT /users/{user_guid}/goals/{goal_guid}',
	},
	'goals.deleteGoal': {
		riskLevel: 'destructive',
		description: 'Delete a goal: DELETE /users/{user_guid}/goals/{goal_guid}',
		irreversible: true,
	},
	'goals.repositionGoals': {
		riskLevel: 'write',
		description: 'Reposition goals: PUT /users/{user_guid}/goals/reposition',
	},
	'notifications.listNotifications': {
		riskLevel: 'read',
		description: 'List notifications: GET /users/{user_guid}/notifications',
	},
	'notifications.createNotification': {
		riskLevel: 'destructive',
		description: 'Create a notification: POST /users/{user_guid}/notifications',
		irreversible: true,
	},
	'notifications.readNotifications': {
		riskLevel: 'read',
		description:
			'Read notifications: GET /users/{user_guid}/notifications/{notification_guid}',
	},
	'transactions.repeatingTransactions': {
		riskLevel: 'read',
		description:
			'List Repeating Transactions: GET /users/{user_guid}/repeating_transactions',
	},
	'transactions.readRepeatingTransaction': {
		riskLevel: 'read',
		description:
			'Read Repeating Transaction: GET /users/{user_guid}/repeating_transactions/{repeating_transaction_guid}',
	},
	'insights.listInsightsByTransaction': {
		riskLevel: 'read',
		description:
			'List insights by transaction: GET /users/{user_guid}/transactions/{transaction_guid}/insights',
	},
	'transactions.createSplitTransactions': {
		riskLevel: 'write',
		description:
			'Create split transactions: POST /users/{user_guid}/transactions/{transaction_guid}/split',
	},
	'transactions.deleteSplitTransactions': {
		riskLevel: 'destructive',
		description:
			'Delete split transactions: DELETE /users/{user_guid}/transactions/{transaction_guid}/split',
		irreversible: true,
	},
	'transactions.createSplitTransactionsbyAccount': {
		riskLevel: 'write',
		description:
			'Create split transactions by account: POST /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}/split',
	},
	'transactions.deleteSplitTransactionsbyAccount': {
		riskLevel: 'destructive',
		description:
			'Delete split transactions by account: DELETE /users/{user_identifier}/members/{member_identifier}/accounts/{account_identifier}/transactions/{transaction_identifier}/split',
		irreversible: true,
	},
	'monthlyCashFlowProfiles.readMonthlyCashFlowProfile': {
		riskLevel: 'read',
		description:
			'Read monthly cash flow profile: GET /users/{user_identifier}/monthly_cash_flow_profile',
	},
	'monthlyCashFlowProfiles.updateMonthlyCashFlowProfile': {
		riskLevel: 'write',
		description:
			'Update monthly cash flow profile: PUT /users/{user_identifier}/monthly_cash_flow_profile',
	},
	'microdeposits.listUserMicrodeposits': {
		riskLevel: 'read',
		description:
			'List all microdeposits for a user: GET /users/{user_guid}/micro_deposits',
	},
	'microdeposits.createMicrodeposit': {
		riskLevel: 'destructive',
		description:
			'Create or pre-initiate a microdeposit: POST /users/{user_guid}/micro_deposits',
		irreversible: true,
	},
	'microdeposits.readUserMicrodeposit': {
		riskLevel: 'write',
		description:
			'Read a microdeposit for a user: GET /users/{user_guid}/micro_deposits/{micro_deposit_guid}',
	},
	'microdeposits.deleteMicrodeposit': {
		riskLevel: 'destructive',
		description:
			'Delete a microdeposit: DELETE /users/{user_guid}/micro_deposits/{micro_deposit_guid}',
		irreversible: true,
	},
	'microdeposits.listUserVerifications': {
		riskLevel: 'read',
		description:
			'List all verifications for a user: GET /users/{user_guid}/account_verifications',
	},
	'rewards.listRewards': {
		riskLevel: 'read',
		description:
			'List Rewards: GET /users/{user_identifier}/members/{member_identifier}/rewards',
	},
	'rewards.aggregateRewards': {
		riskLevel: 'write',
		description:
			'Aggregate Rewards: POST /users/{user_identifier}/members/{member_identifier}/rewards',
	},
	'rewards.readRewards': {
		riskLevel: 'read',
		description:
			'Read Reward: GET /users/{user_identifier}/members/{member_identifier}/rewards/{reward_guid}',
	},
	'rewards.creditCard': {
		riskLevel: 'read',
		description:
			'Read a Credit Card Product: GET /credit_card_products/{credit_card_product_guid}',
	},
	'verifiableCredentials.getIdentityData': {
		riskLevel: 'read',
		description:
			'Get Identity Data: GET /vc/users/{user_guid}/members/{member_guid}/customers',
	},
	'verifiableCredentials.getAccountsData': {
		riskLevel: 'read',
		description:
			'Get Accounts Data: GET /vc/users/{user_guid}/members/{member_guid}/accounts',
	},
	'verifiableCredentials.getTransactionsData': {
		riskLevel: 'read',
		description:
			'Get Transactions Data: GET /vc/users/{user_guid}/accounts/{account_guid}/transactions',
	},
	'microdeposits.verifyMicrodeposit': {
		riskLevel: 'write',
		description:
			'Verify a Microdeposit: PUT /users/{user_guid}/micro_deposits/{micro_deposit_guid}/verify',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof mxtechnologiesEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

export type BaseMXTechnologiesPlugin<T extends MXTechnologiesPluginOptions> =
	CorsairPlugin<
		'mxtechnologies',
		typeof MXTechnologiesSchema,
		typeof mxtechnologiesEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof mxtechnologiesAuthConfig
	>;

export type InternalMXTechnologiesPlugin =
	BaseMXTechnologiesPlugin<MXTechnologiesPluginOptions>;
export type ExternalMXTechnologiesPlugin<
	T extends MXTechnologiesPluginOptions,
> = BaseMXTechnologiesPlugin<T>;

export function mxtechnologies<const T extends MXTechnologiesPluginOptions>(
	incomingOptions: MXTechnologiesPluginOptions &
		T = {} as MXTechnologiesPluginOptions & T,
): ExternalMXTechnologiesPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
		environment: incomingOptions.environment ?? 'integration',
	};
	return {
		id: 'mxtechnologies',
		authConfig: mxtechnologiesAuthConfig,
		schema: MXTechnologiesSchema,
		options,
		hooks: options.hooks,
		endpoints: mxtechnologiesEndpointsNested,
		webhooks: {},
		endpointMeta: mxtechnologiesEndpointMeta,
		endpointSchemas: mxtechnologiesEndpointSchemas,
		webhookSchemas: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: mergeMXTechnologiesErrorHandlers(
			errorHandlers,
			options.errorHandlers,
		),
		keyBuilder: async (ctx: MXTechnologiesKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const [clientId, apiKey] = await Promise.all([
				ctx.keys.get_client_id(),
				ctx.keys.get_api_key(),
			]);
			if (!clientId) throw new AuthMissingError('mxtechnologies', 'client_id');
			if (!apiKey) throw new AuthMissingError('mxtechnologies', 'api_key');
			return JSON.stringify({ clientId, apiKey });
		},
	} satisfies InternalMXTechnologiesPlugin;
}

export type { MXTechnologiesEnvironment } from './client';
export {
	MXTechnologiesAPIError,
	makeMXTechnologiesRequest,
	mxTechnologiesApiBase,
} from './client';
export type {
	MXTechnologiesEndpointInputs,
	MXTechnologiesEndpointOutputs,
} from './endpoints/types';
