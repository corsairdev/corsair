import type { ZeroBounceEndpoints } from '..';
import { call, domainOf } from './call';
import {
	ZeroBounceEndpointInputSchemas as Inputs,
	ZeroBounceEndpointOutputSchemas as Outputs,
} from './types';
import { changed, warmup, warmupFile } from './warmup-request';

// The Warmup API (ZeroBounce ONE): sending accounts, engagement rules, seeds
// and statistics. Every call uses the Warmup key (see warmup-request.ts).
// Nine routes allow 100 requests a minute per IP. Addresses stay out of the
// log; a line carries the domain at most.
// Reference: https://www.zerobounce.net/docs/warmup-api

const fromDomain = ({ from_address }: { from_address: string }) => ({
	domain: domainOf(from_address),
});
const cFromDomain = ({ c_from }: { c_from: string }) => ({
	domain: domainOf(c_from),
});

// ── sending accounts ─────────────────────────────────────────────────────

export const listAccounts: ZeroBounceEndpoints['warmupAccountsList'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupAccounts.list',
			input: Inputs.listWarmupAccounts,
			output: Outputs.listWarmupAccounts,
		},
		input,
		() => warmup(ctx, { method: 'GET', path: '/sending-accounts' }),
		(_, result) => ({
			count: Array.isArray(result) ? result.length : result.accounts.length,
		}),
	);

export const getAccount: ZeroBounceEndpoints['warmupAccountsGet'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupAccounts.get',
			input: Inputs.getWarmupAccount,
			output: Outputs.getWarmupAccount,
		},
		input,
		({ from_address }) =>
			warmup(ctx, {
				method: 'GET',
				path: '/sending-account',
				query: { from_address },
			}),
		fromDomain,
	);

export const addAccount: ZeroBounceEndpoints['warmupAccountsAdd'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupAccounts.add',
			input: Inputs.addWarmupAccount,
			output: Outputs.addWarmupAccount,
		},
		input,
		(parsed) =>
			warmup(ctx, { method: 'POST', path: '/sending-accounts', body: parsed }),
		(parsed) => ({
			domain: domainOf(parsed.from_address),
			onboarding_model: parsed.onboarding_model,
		}),
	);

// The key is team-scoped, so the `team_id` the API lists is left out; ZeroBounce
// overwrites any value sent.
export const updateAccount: ZeroBounceEndpoints['warmupAccountsUpdate'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupAccounts.update',
			input: Inputs.updateWarmupAccount,
			output: Outputs.updateWarmupAccount,
		},
		input,
		(parsed) =>
			warmup(ctx, { method: 'PUT', path: '/sending-accounts', body: parsed }),
		(parsed) => ({
			domain: domainOf(parsed.from_address),
			status_id: parsed.status_id,
		}),
	);

export const deleteAccount: ZeroBounceEndpoints['warmupAccountsDelete'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupAccounts.delete',
			input: Inputs.deleteWarmupAccount,
			output: Outputs.deleteWarmupAccount,
		},
		input,
		async ({ from_address }) =>
			changed(
				await warmup(ctx, {
					method: 'DELETE',
					path: '/sending-accounts',
					query: { from_address },
					emptyOk: true,
				}),
				'DELETE',
			),
		fromDomain,
	);

// Moves an account's warmup history to a new address. It stores no SMTP
// credentials, whatever the route's name says, and answers an empty 200.
export const changeFromAddress: ZeroBounceEndpoints['warmupAccountsChangeFromAddress'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'warmupAccounts.changeFromAddress',
				input: Inputs.changeWarmupFromAddress,
				output: Outputs.changeWarmupFromAddress,
			},
			input,
			async (parsed) =>
				changed(
					await warmup(ctx, {
						method: 'PUT',
						path: '/smtp-credentials',
						body: parsed,
						emptyOk: true,
					}),
					'PUT',
				),
			(parsed) => ({ domain: domainOf(parsed.new_from_address) }),
		);

export const listFromAddresses: ZeroBounceEndpoints['warmupAccountsListFromAddresses'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'warmupAccounts.listFromAddresses',
				input: Inputs.listWarmupFromAddresses,
				output: Outputs.listWarmupFromAddresses,
			},
			input,
			(parsed) =>
				warmup(ctx, { method: 'GET', path: '/from-addresses', query: parsed }),
			(parsed, result) => ({
				offset: parsed.offset ?? 0,
				count: result.results.length,
			}),
		);

export const checkDmarc: ZeroBounceEndpoints['warmupAccountsCheckDmarc'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupAccounts.checkDmarc',
			input: Inputs.checkWarmupDmarc,
			output: Outputs.checkWarmupDmarc,
		},
		input,
		(parsed) =>
			warmup(ctx, {
				method: 'GET',
				path: '/check-domain-dmarc',
				query: parsed,
			}),
		(parsed, result) => ({
			domain: domainOf(parsed.from_address),
			spf: result.SPF_status ?? undefined,
			dkim: result.DKIM_status ?? undefined,
			dmarc: result.DMARC_status ?? undefined,
		}),
	);

// Sends one test email through the given SMTP server. The password goes to
// ZeroBounce in the body and nowhere else.
export const testSmtp: ZeroBounceEndpoints['warmupAccountsTestSmtp'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupAccounts.testSmtp',
			input: Inputs.testWarmupSmtp,
			output: Outputs.testWarmupSmtp,
		},
		input,
		(parsed) =>
			warmup(ctx, {
				method: 'POST',
				path: '/test-smtp-configuration',
				body: parsed,
			}),
		fromDomain,
	);

// ── engagement ───────────────────────────────────────────────────────────

export const listRules: ZeroBounceEndpoints['warmupEngagementListRules'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupEngagement.listRules',
			input: Inputs.listEngagementRules,
			output: Outputs.listEngagementRules,
		},
		input,
		() => warmup(ctx, { method: 'GET', path: '/engagement-rules' }),
		(_, result) => ({ count: result.length }),
	);

export const setRule: ZeroBounceEndpoints['warmupEngagementSetRule'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupEngagement.setRule',
			input: Inputs.setEngagementRule,
			output: Outputs.setEngagementRule,
		},
		input,
		async ({ c_from, rule_id }) =>
			changed(
				await warmup(ctx, {
					method: 'PUT',
					path: '/engagement-rule',
					query: { c_from },
					body: { rule_id },
					emptyOk: true,
				}),
				'PUT',
			),
		({ c_from, rule_id }) => ({ domain: domainOf(c_from), rule_id }),
	);

export const getCustom: ZeroBounceEndpoints['warmupEngagementGetCustom'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupEngagement.getCustom',
			input: Inputs.getCustomEngagement,
			output: Outputs.getCustomEngagement,
		},
		input,
		({ c_from }) =>
			warmup(ctx, {
				method: 'GET',
				path: `/custom-engagement/${encodeURIComponent(c_from)}`,
			}),
		cFromDomain,
	);

// Creating or changing a custom rule starts a 7-day cooldown; an update inside
// it answers 429.
export const createCustom: ZeroBounceEndpoints['warmupEngagementCreateCustom'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'warmupEngagement.createCustom',
				input: Inputs.createCustomEngagement,
				output: Outputs.createCustomEngagement,
			},
			input,
			(parsed) =>
				warmup(ctx, {
					method: 'POST',
					path: '/custom-engagement',
					body: parsed,
				}),
			cFromDomain,
		);

export const updateCustom: ZeroBounceEndpoints['warmupEngagementUpdateCustom'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'warmupEngagement.updateCustom',
				input: Inputs.updateCustomEngagement,
				output: Outputs.updateCustomEngagement,
			},
			input,
			(parsed) =>
				warmup(ctx, {
					method: 'PUT',
					path: '/custom-engagement',
					body: parsed,
				}),
			cFromDomain,
		);

export const deleteCustom: ZeroBounceEndpoints['warmupEngagementDeleteCustom'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'warmupEngagement.deleteCustom',
				input: Inputs.deleteCustomEngagement,
				output: Outputs.deleteCustomEngagement,
			},
			input,
			(parsed) =>
				warmup(ctx, {
					method: 'DELETE',
					path: '/custom-engagement',
					body: parsed,
				}),
			cFromDomain,
		);

// ── seeds ────────────────────────────────────────────────────────────────

export const listSeeds: ZeroBounceEndpoints['warmupSeedsList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'warmupSeeds.list',
			input: Inputs.listWarmupSeeds,
			output: Outputs.listWarmupSeeds,
		},
		input,
		() => warmup(ctx, { method: 'GET', path: '/seeds' }),
		(_, result) => ({ count: result.length }),
	);

export const downloadSeeds: ZeroBounceEndpoints['warmupSeedsDownload'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupSeeds.download',
			input: Inputs.downloadWarmupSeeds,
			output: Outputs.downloadWarmupSeeds,
		},
		input,
		() => warmupFile(ctx, '/seeds/download', {}, 'warmup_seeds.csv'),
	);

// ZeroBounce answers a bare integer, wrapped here as `{count}`.
export const countSeeds: ZeroBounceEndpoints['warmupSeedsCount'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupSeeds.count',
			input: Inputs.countWarmupSeeds,
			output: Outputs.countWarmupSeeds,
		},
		input,
		async () => {
			const body = await warmup(ctx, { method: 'GET', path: '/seed-count' });
			return typeof body === 'number' ? { count: body } : body;
		},
		(_, result) => ({ count: result.count }),
	);

// ── statistics ───────────────────────────────────────────────────────────

export const progressToday: ZeroBounceEndpoints['warmupStatsProgressToday'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupStats.progressToday',
			input: Inputs.getWarmupProgressToday,
			output: Outputs.getWarmupProgressToday,
		},
		input,
		() => warmup(ctx, { method: 'GET', path: '/progress-today' }),
	);

export const sentToday: ZeroBounceEndpoints['warmupStatsSentToday'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupStats.sentToday',
			input: Inputs.getWarmupSentToday,
			output: Outputs.getWarmupSentToday,
		},
		input,
		() => warmup(ctx, { method: 'GET', path: '/sent-today' }),
	);

export const emailsPerDay: ZeroBounceEndpoints['warmupStatsEmailsPerDay'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupStats.emailsPerDay',
			input: Inputs.getWarmupEmailsPerDay,
			output: Outputs.getWarmupEmailsPerDay,
		},
		input,
		() => warmup(ctx, { method: 'GET', path: '/emails-per-day' }),
	);

export const getStats: ZeroBounceEndpoints['warmupStatsGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'warmupStats.get',
			input: Inputs.getWarmupStatistics,
			output: Outputs.getWarmupStatistics,
		},
		input,
		({ from_address }) =>
			warmup(ctx, {
				method: 'GET',
				path: '/statistics',
				query: { from_address },
			}),
		fromDomain,
	);

export const statsPerDay: ZeroBounceEndpoints['warmupStatsPerDay'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupStats.perDay',
			input: Inputs.getWarmupStatisticsPerDay,
			output: Outputs.getWarmupStatisticsPerDay,
		},
		input,
		(parsed) =>
			warmup(ctx, {
				method: 'GET',
				path: '/statistics-per-day',
				query: parsed,
			}),
		fromDomain,
	);

export const statsDetailed: ZeroBounceEndpoints['warmupStatsDetailed'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupStats.detailed',
			input: Inputs.getWarmupStatisticsDetailed,
			output: Outputs.getWarmupStatisticsDetailed,
		},
		input,
		({ c_from }) =>
			warmup(ctx, {
				method: 'GET',
				path: '/statistics-detailed',
				query: { c_from },
			}),
		cFromDomain,
	);

export const downloadStats: ZeroBounceEndpoints['warmupStatsDownload'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupStats.download',
			input: Inputs.downloadWarmupStatistics,
			output: Outputs.downloadWarmupStatistics,
		},
		input,
		({ c_from }) =>
			warmupFile(
				ctx,
				'/statistics/download',
				{ c_from },
				'warmup_statistics.csv',
			),
		cFromDomain,
	);

export const fromAddressStats: ZeroBounceEndpoints['warmupStatsFromAddress'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupStats.fromAddress',
			input: Inputs.getWarmupFromAddressStatistics,
			output: Outputs.getWarmupFromAddressStatistics,
		},
		input,
		({ from_address }) =>
			warmup(ctx, {
				method: 'GET',
				path: '/from-address-statistics',
				query: { from_address },
			}),
		fromDomain,
	);
