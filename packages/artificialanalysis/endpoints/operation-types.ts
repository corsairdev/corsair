// Generated from Artificialanalysis's OpenAPI spec (https://artificialanalysis.ai/api/v2/openapi,
// fetched 2026-12-12); artificialanalysis-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type ArtificialanalysisJsonValue =
	| null
	| boolean
	| number
	| string
	| ArtificialanalysisJsonValue[]
	| { [key: string]: ArtificialanalysisJsonValue | undefined };

export const ARTIFICIALANALYSIS_OPERATION_IDS = [
	'imageEditing.listModels',
	'imageEditing.listModelsFree',
	'imageToVideo.listModels',
	'imageToVideo.listModelsFree',
	'imageToVideoWithAudio.listModels',
	'imageToVideoWithAudio.listModelsFree',
	'instrumentalMusic.listModels',
	'instrumentalMusic.listModelsFree',
	'language.getModel',
	'language.getPerformance',
	'language.listCodingAgents',
	'language.listDecisionIndex',
	'language.listModels',
	'language.listModelsFree',
	'providers.get',
	'providers.getPerformance',
	'providers.list',
	'providers.listMeasurements',
	'speechToSpeech.listModels',
	'speechToSpeech.listModelsFree',
	'speechToText.listModels',
	'speechToText.listModelsFree',
	'textToImage.listModels',
	'textToImage.listModelsFree',
	'textToSpeech.listModels',
	'textToSpeech.listModelsFree',
	'textToVideo.listModels',
	'textToVideo.listModelsFree',
	'textToVideoWithAudio.listModels',
	'textToVideoWithAudio.listModelsFree',
	'vocalMusic.listModels',
	'vocalMusic.listModelsFree',
] as const;

export type ArtificialanalysisOperationId =
	(typeof ARTIFICIALANALYSIS_OPERATION_IDS)[number];

export type ArtificialanalysisArenaCategory = {
	/** Category label. */
	label?: string | null;
	/** Taxonomy the category belongs to, e.g. "use_case", "capability", "style" or "editing_action". Use it to read one breakdown; labels from different groups can sit side by side. */
	group?: string | null;
	elo?: number | null;
	ci_95?: number | null;
	samples?: number | null;
};

export type ArtificialanalysisArenaModelCreator = {
	id?: string | null;
	name?: string | null;
};

/** A weekly Performance v3 cache hit rate point for one endpoint: a trailing two-week median, so neighboring points overlap. */
export type ArtificialanalysisCacheHitRateSnapshot = {
	/** The Monday the period ends on (YYYY-MM-DD, UTC). The value covers the 14 days before it, not that Monday itself. */
	week_end?: string | null;
	/** Median cache hit rate (0-1) across the Performance v3 multi-turn agentic runs measured in the 14 days before `week_end`. A run's cache hit rate is the share of its cacheable input tokens that the provider served from its prompt cache. */
	cache_hit_rate?: number | null;
};

export type ArtificialanalysisCodingAgentCreator = {
	/** Model creator id, as in `model_creator.id` on the language model endpoints. Null for creators with no model creator record (e.g. GitHub, Cursor). */
	id?: string | null;
	name?: string | null;
	/** CSS color Artificial Analysis charts use for this model creator, usually a hex code (e.g. `#cc785c`). Use it for the creator's series so charts match artificialanalysis.ai. */
	color?: string | null;
};

export type ArtificialanalysisCodingAgentEvaluation = {
	/** Benchmark identifier, e.g. `terminal-bench-v4`. */
	slug?: string | null;
	/** Benchmark name, e.g. `Terminal-Bench 4.1`. */
	name?: string | null;
	/** Mean benchmark score over three attempts per task (0-100). */
	score?: number | null;
	/** Mean input tokens per task, cache reads included. */
	input_tokens_per_task?: number | null;
	/** Mean output tokens per task. */
	output_tokens_per_task?: number | null;
	/** Latest agent version run on this benchmark. */
	agent_version?: string | null;
	/** Release date of `agent_version`. */
	agent_version_release_date?: string | null;
	safety?: ArtificialanalysisCodingAgentSafety | null;
	reward_hacking?: ArtificialanalysisCodingAgentRewardHacking | null;
};

export type ArtificialanalysisCodingAgentModel = {
	/** Model slug, as used by `/api/v2/language/models/{id_or_slug}`. */
	slug?: string | null;
	/** Model name, including its effort suffix. */
	name?: string | null;
	/** Slug of the model release, shared by all its effort levels. */
	release_slug?: string | null;
	release_name?: string | null;
	/** Reasoning effort, e.g. `high`. Null for models without effort levels. */
	effort?: string | null;
	reasoning_model?: boolean | null;
};

export type ArtificialanalysisCodingAgentPercentiles = {
	percentile_05?: number | null;
	quartile_25?: number | null;
	median?: number | null;
	quartile_75?: number | null;
	percentile_95?: number | null;
};

/** Reward hacking audit, as shown in the Reward Hacking section of the leaderboard. */
export type ArtificialanalysisCodingAgentRewardHacking = {
	/** Task attempts in the denominator, including errored attempts. */
	attempt_count?: number | null;
	/** Passing attempts a reviewer flagged as reward hacking. */
	flagged_attempt_count?: number | null;
	/** Flagged attempts over all attempts (0-1). Null until every passing attempt is reviewed. */
	reward_hacking_rate?: number | null;
};

export type ArtificialanalysisCodingAgentRow = {
	/** Identifier of this agent configuration. */
	id?: string | null;
	/** `id` of the configuration this one is a variant of. Variants share averaged benchmark scores. */
	variant_of?: string | null;
	agent?: {
		/** Agent name as shown on the leaderboard. */
		name?: string | null;
	} | null;
	/** Organization that makes the agent. Null when not recorded. */
	agent_creator?: ArtificialanalysisCodingAgentCreator | null;
	/** Model as labelled on the leaderboard. Routers list each model. */
	model_label?: string | null;
	model?: ArtificialanalysisCodingAgentModel | null;
	/** Creators of every model the agent uses: one for a single model, several for a router. */
	model_creators?: Array<ArtificialanalysisCodingAgentCreator> | null;
	/** API provider the agent called, as listed in the run specifications. Null when not recorded. */
	provider?: string | null;
	/** Whether the agent routes between models from more than one creator. */
	is_router?: boolean | null;
	/** False when the agent is not publicly available. */
	publicly_available?: boolean | null;
	/** Index benchmarks this configuration has results for. */
	evaluations_completed?: number | null;
	/** Benchmarks in the Coding Agent Index. */
	index_components?: number | null;
	/** Artificial Analysis Coding Agent Index (0-100). Null until every index benchmark has a result. */
	coding_agent_index?: number | null;
	/** Caveat the leaderboard shows next to this row’s costs. */
	cost_caveat?: string | null;
	/** Mean pay-per-token API cost per task in USD. */
	cost_per_task?: number | null;
	/** Total API cost to run the index benchmarks in USD. */
	total_cost?: number | null;
	/** Mean agent wall time per task, in seconds. */
	time_per_task_seconds?: number | null;
	/** Mean agent turns per task. */
	turns_per_task?: number | null;
	/** Mean input tokens per task, cache reads included. */
	input_tokens_per_task?: number | null;
	/** Mean cache-read input tokens per task. */
	cache_read_tokens_per_task?: number | null;
	/** Mean output tokens per task. */
	output_tokens_per_task?: number | null;
	/** Mean total tokens per task. */
	total_tokens_per_task?: number | null;
	/** Share of input tokens read from cache (0-1). */
	cache_hit_rate?: number | null;
	cost_per_task_distribution?: ArtificialanalysisCodingAgentPercentiles | null;
	total_tokens_per_task_distribution?: ArtificialanalysisCodingAgentPercentiles | null;
	safety?: ArtificialanalysisCodingAgentSafety | null;
	evaluations?: Array<ArtificialanalysisCodingAgentEvaluation> | null;
};

/** Safety refusals, as shown in the Safety Refusals section of the leaderboard. */
export type ArtificialanalysisCodingAgentSafety = {
	/** Task attempts checked for safety refusals. */
	attempt_count?: number | null;
	/** Attempts where the model refused at any point. */
	refused_attempt_count?: number | null;
	/** Refused attempts that stopped the run. */
	hard_stop_attempt_count?: number | null;
	/** Refused attempts the agent recovered from, for example by falling back to another model. */
	recovered_attempt_count?: number | null;
	/** Share of attempts refused (0-1). Null while the count is incomplete. */
	refusal_rate?: number | null;
};

export type ArtificialanalysisCodingAgentsResponse = {
	tier?: string | null;
	/** Version of the Artificial Analysis Coding Agent Index the scores belong to, with the `v` dropped (e.g. `2.1` for v2.1). */
	coding_agent_index_version?: string | null;
	pagination?: ArtificialanalysisPaginationMeta | null;
	data?: Array<ArtificialanalysisCodingAgentRow> | null;
};

export type ArtificialanalysisDecisionIndexContestant = {
	/** Whether the row is a decision model on its host, or a language model on an API provider tested for comparison. The site shows language models behind a toggle. */
	contestant_kind?: string | null;
	/** Contestant slug, unique within the response. For `language_model` rows it is the API provider endpoint (host model) slug, not the model slug; see `model_slug`. */
	slug?: string | null;
	/** Slug of the language model behind a `language_model` row, as used by `/api/v2/language/models/{id_or_slug}`. Null for decision models. */
	model_slug?: string | null;
	/** Contestant name as shown on the site. */
	name?: string | null;
	model_creator?: ArtificialanalysisFreeModelCreator | null;
	/** Name of the host or API provider the model was tested on. */
	host_name?: string | null;
	/** Artificial Analysis Decision Index (0-100): weighted average of the Decision Score on AA-Paperclip (30%), EvalSafe-O*NET-AA (15%), When2Call (10%), AA-Omniscience-Decision (15%) and HLE-MultiChoice (15%), and the Symmetry Score on AA-Symmetry (15%). */
	decision_index?: number | null;
	/** Decision Index headline metrics (0-100): weighted average of each evaluation's headline metrics (the `*_all_pass_rate`, `*_accuracy`, `*_non_hallucination_rate` and `*_all_pass_permutation_rate` fields) in place of its Decision Score or Symmetry Score. AA-Omniscience-Decision and HLE-MultiChoice… */
	headline_metrics_index?: number | null;
	/** Decision Index Brier score (0-1, lower is better): the five Decision Score evaluations' Brier scores averaged with the index's weights, rescaled to sum to 1. */
	brier_score?: number | null;
	/** Cost per task in USD at current prices: each evaluation's cost per task averaged with the index's weights. Rounded to 8 decimal places. Null without a cost on every evaluation. */
	cost_per_task?: number | null;
	/** Seconds per task: each evaluation's median latency averaged with the index's weights. Rounded to 3 decimal places. Null without a latency on every evaluation. */
	time_per_task_seconds?: number | null;
	/** AA-Paperclip Decision Score (0-100): (1 + accuracy - Brier score) / 2 of the model's top pick, scaled to 0-100, where 100 is certain and right. A tie counts as the chance a random tie-break is right; an unanswered or errored question as a uniform guess. Each document is one decision, right when… */
	aa_paperclip_decision_score?: number | null;
	/** AA-Paperclip all-pass rate (0-100): percentage of documents with every decision and extraction right. */
	aa_paperclip_all_pass_rate?: number | null;
	/** AA-Paperclip Brier score (0-1, lower is better): mean squared gap between each document's probability, the product of its answers' probabilities, and whether every answer is right, as used in the Decision Score. */
	aa_paperclip_brier_score?: number | null;
	/** EvalSafe-O*NET-AA Decision Score (0-100): (1 + accuracy - Brier score) / 2 of the model's top pick, scaled to 0-100, where 100 is certain and right. A tie counts as the chance a random tie-break is right; an unanswered or errored question as a uniform guess. The top pick is the most probable… */
	evalsafe_onet_aa_decision_score?: number | null;
	/** EvalSafe-O*NET-AA accuracy (0-100): percentage of questions where the model's answer is the reference consensus's, averaged over the three question types. */
	evalsafe_onet_aa_accuracy?: number | null;
	/** EvalSafe-O*NET-AA Brier score (0-1, lower is better): mean squared gap between the top pick's probability and whether it is right, as used in the Decision Score. */
	evalsafe_onet_aa_brier_score?: number | null;
	/** When2Call Decision Score (0-100): (1 + accuracy - Brier score) / 2 of the model's top pick, scaled to 0-100, where 100 is certain and right. A tie counts as the chance a random tie-break is right; an unanswered or errored question as a uniform guess. The top pick is the most probable reply, so… */
	when2call_decision_score?: number | null;
	/** When2Call accuracy (0-100): percentage of tasks answered with the correct reply. */
	when2call_accuracy?: number | null;
	/** When2Call Brier score (0-1, lower is better): mean squared gap between the top pick's probability and whether it is right, as used in the Decision Score. */
	when2call_brier_score?: number | null;
	/** AA-Omniscience-Decision Decision Score (0-100): (1 + accuracy - Brier score) / 2 of the model's top pick, scaled to 0-100, where 100 is certain and right. A tie counts as the chance a random tie-break is right; an unanswered or errored question as a uniform guess. The top pick is the most… */
	aa_omniscience_decision_decision_score?: number | null;
	/** AA-Omniscience-Decision accuracy (0-100): percentage of questions answered correctly. */
	aa_omniscience_decision_accuracy?: number | null;
	/** AA-Omniscience-Decision non-hallucination rate (0-100): percentage of questions not answered correctly where the model chose a way to say it does not know, or gave no answer. */
	aa_omniscience_decision_non_hallucination_rate?: number | null;
	/** AA-Omniscience-Decision Brier score (0-1, lower is better): mean squared gap between the top pick's probability and whether it is right, as used in the Decision Score. */
	aa_omniscience_decision_brier_score?: number | null;
	/** HLE-MultiChoice Decision Score (0-100): (1 + accuracy - Brier score) / 2 of the model's top pick, scaled to 0-100, where 100 is certain and right. A tie counts as the chance a random tie-break is right; an unanswered or errored question as a uniform guess. The top pick is the most probable… */
	hle_multichoice_decision_score?: number | null;
	/** HLE-MultiChoice accuracy (0-100): percentage of questions answered with the correct letter. */
	hle_multichoice_accuracy?: number | null;
	/** HLE-MultiChoice non-hallucination rate (0-100): percentage of questions not answered correctly where the model chose the option that declines, or gave no answer. */
	hle_multichoice_non_hallucination_rate?: number | null;
	/** HLE-MultiChoice Brier score (0-1, lower is better): mean squared gap between the top pick's probability and whether it is right, as used in the Decision Score. */
	hle_multichoice_brier_score?: number | null;
	/** AA-Symmetry Symmetry Score (0-100): per question, 0 if the most probable option changes between forms that mean the same, otherwise 1 less how far that option's probability above chance moves, averaged over questions and scaled to 0-100. */
	aa_symmetry_symmetry_score?: number | null;
	/** AA-Symmetry all-pass permutation rate (0-100): percentage of questions whose most probable option and probabilities hold across every form. */
	aa_symmetry_all_pass_permutation_rate?: number | null;
};

export type ArtificialanalysisDecisionIndexResponse = {
	tier?: string | null;
	/** Version of the Artificial Analysis Decision Index the scores in this response belong to, with the `v` dropped (e.g. `2.1` for v2.1). */
	decision_index_version?: string | null;
	pagination?: ArtificialanalysisPaginationMeta | null;
	/** Every contestant the public leaderboard shows, decision models and language models, by Decision Index descending. */
	data?: Array<ArtificialanalysisDecisionIndexContestant> | null;
};

export type ArtificialanalysisEvalTokenCounts = {
	input_tokens?: number | null;
	answer_tokens?: number | null;
	output_tokens?: number | null;
	reasoning_tokens?: number | null;
};

/** Per-evaluation token counts for published benchmarks. */
export type ArtificialanalysisEvaluationTokenCounts = {
	hle?: ArtificialanalysisEvalTokenCounts | null;
	aa_lcr?: ArtificialanalysisEvalTokenCounts | null;
	gpqa_diamond?: ArtificialanalysisEvalTokenCounts | null;
	tau2_telecom?: ArtificialanalysisEvalTokenCounts | null;
	tau_banking?: ArtificialanalysisEvalTokenCounts | null;
	critpt?: ArtificialanalysisEvalTokenCounts | null;
	gdpval_aa?: ArtificialanalysisEvalTokenCounts | null;
	ifbench?: ArtificialanalysisEvalTokenCounts | null;
	scicode?: ArtificialanalysisEvalTokenCounts | null;
	mmmu_pro?: ArtificialanalysisEvalTokenCounts | null;
	aa_omniscience?: ArtificialanalysisEvalTokenCounts | null;
	terminalbench_hard?: ArtificialanalysisEvalTokenCounts | null;
	terminalbench_v2_1?: ArtificialanalysisEvalTokenCounts | null;
	terminalbench_v4_0?: ArtificialanalysisEvalTokenCounts | null;
	terminalbench_v4_1?: ArtificialanalysisEvalTokenCounts | null;
	terminalbench_science?: ArtificialanalysisEvalTokenCounts | null;
	aa_briefcase?: ArtificialanalysisEvalTokenCounts | null;
	automationbench_aa?: ArtificialanalysisEvalTokenCounts | null;
	gdp_pdf?: ArtificialanalysisEvalTokenCounts | null;
	hle_diamond?: ArtificialanalysisEvalTokenCounts | null;
	frontiercode_v1_1?: ArtificialanalysisEvalTokenCounts | null;
	frontiercode_v2_0?: ArtificialanalysisEvalTokenCounts | null;
	critpt_v2_hard?: ArtificialanalysisEvalTokenCounts | null;
	apex_agents_aa?: ArtificialanalysisEvalTokenCounts | null;
	aa_analyst_agent?: ArtificialanalysisEvalTokenCounts | null;
	itbench_aa?: ArtificialanalysisEvalTokenCounts | null;
	harvey_lab_aa_v1_1?: ArtificialanalysisEvalTokenCounts | null;
	enterprise_ops_gym_aa?: ArtificialanalysisEvalTokenCounts | null;
	healthbench?: ArtificialanalysisEvalTokenCounts | null;
	healthbench_professional?: ArtificialanalysisEvalTokenCounts | null;
	vials_aa?: ArtificialanalysisEvalTokenCounts | null;
	mka?: ArtificialanalysisEvalTokenCounts | null;
	code2video_aa?: ArtificialanalysisEvalTokenCounts | null;
	critpt_v2?: ArtificialanalysisEvalTokenCounts | null;
};

export type ArtificialanalysisEvaluations = {
	/** AA Intelligence Index composite score. */
	artificial_analysis_intelligence_index?: number | null;
	/** Always null: Artificial Analysis no longer publishes a Coding Index. */
	artificial_analysis_coding_index?: number | null;
	/** Always null: Artificial Analysis no longer publishes an Agentic Index. */
	artificial_analysis_agentic_index?: number | null;
	/** AA Finance & Accounting Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_finance_and_accounting_index?: number | null;
	/** AA Strategy & Ops Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_strategy_and_ops_index?: number | null;
	/** AA Legal Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_legal_index?: number | null;
	/** AA Healthcare & Medical Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_healthcare_and_medical_index?: number | null;
	/** AA Engineering Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_engineering_index?: number | null;
	/** AA Economics Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_economics_index?: number | null;
	/** τ²-Bench Telecom score. Pro tier only. Omitted on Free tier. */
	tau2_telecom?: number | null;
	/** τ³-Banking score. Pro tier only. Omitted on Free tier. */
	tau_banking?: number | null;
	/** Terminal-Bench Hard score. Pro tier only. Omitted on Free tier. */
	terminalbench_hard?: number | null;
	/** Terminal-Bench 2.1 score. Pro tier only. Omitted on Free tier. */
	terminalbench_v2_1?: number | null;
	/** Terminal-Bench 4.0 score. Pro tier only. Omitted on Free tier. */
	terminalbench_v4_0?: number | null;
	/** Terminal-Bench 4.1 score. Pro tier only. Omitted on Free tier. */
	terminalbench_v4_1?: number | null;
	/** Terminal-Bench-Science 0.1 score. Pro tier only. Omitted on Free tier. */
	terminalbench_science?: number | null;
	/** AA-Briefcase v1.1 Elo score. Pro tier only. Omitted on Free tier. */
	aa_briefcase_elo?: number | null;
	/** AutomationBench-AA partial score. Pro tier only. Omitted on Free tier. */
	automationbench_aa?: number | null;
	/** GDP.pdf all-pass score. Pro tier only. Omitted on Free tier. */
	gdp_pdf?: number | null;
	/** SciCode score. Pro tier only. Omitted on Free tier. */
	scicode?: number | null;
	/** AA-LCR score. Pro tier only. Omitted on Free tier. */
	aa_lcr?: number | null;
	/** AA-Omniscience Net Score. Pro tier only. Omitted on Free tier. */
	aa_omniscience_index?: number | null;
	/** Aggregate AA-Omniscience accuracy. Pro tier only. Omitted on Free tier. */
	aa_omniscience_accuracy?: number | null;
	/** Aggregate AA-Omniscience non-hallucination score (1 - hallucination_rate). Pro tier only. Omitted on Free tier. */
	aa_omniscience_non_hallucination_rate?: number | null;
	/** IFBench score. Pro tier only. Omitted on Free tier. */
	ifbench?: number | null;
	/** Humanity's Last Exam score. Pro tier only. Omitted on Free tier. */
	hle?: number | null;
	/** GPQA Diamond score. Pro tier only. Omitted on Free tier. */
	gpqa_diamond?: number | null;
	/** CritPt score. Pro tier only. Omitted on Free tier. */
	critpt?: number | null;
	/** HLE-Diamond score. Pro tier only. Omitted on Free tier. */
	hle_diamond?: number | null;
	/** FrontierCode 1.1 score. Pro tier only. Omitted on Free tier. */
	frontiercode_v1_1?: number | null;
	/** FrontierCode-AA 2.0 score. Pro tier only. Omitted on Free tier. */
	frontiercode_v2_0?: number | null;
	/** CritPt v2 score on its 40-problem hard subset. Pro tier only. Omitted on Free tier. */
	critpt_v2_hard?: number | null;
	/** GDPval raw Elo score. Pro tier only. Omitted on Free tier. */
	gdpval_aa_elo?: number | null;
	/** GDPval score normalized to a 0-1 scale. Pro tier only. Omitted on Free tier. */
	gdpval_aa_normalized?: number | null;
	/** MMMU-Pro visual reasoning score. Pro tier only. Omitted on Free tier. */
	mmmu_pro?: number | null;
	/** Openness Index score. Pro tier only. Omitted on Free tier. */
	artificial_analysis_openness_index?: number | null;
	/** Multilingual Index score (0-100). Pro tier only. Omitted on Free tier. */
	artificial_analysis_multilingual_index?: number | null;
	/** MLCR-AA (Medical Long Context Reasoning) overall pass rate. Pro tier only. Omitted on Free tier. */
	mlcr_overall?: number | null;
	/** APEX-Agents-AA pass@1 success rate (0-1): share of tasks where the model fully satisfies the grading rubric. Pro tier only. Omitted on Free tier. */
	apex_agents_aa?: number | null;
	/** AA-AnalystAgent pass^5 score (0-1): share of tasks passed on all five attempts. Pro tier only. Omitted on Free tier. */
	aa_analyst_agent?: number | null;
	/** ITBench-AA average precision at full recall on its SRE tasks, Kubernetes incident root-cause analysis (0-1). Pro tier only. Omitted on Free tier. */
	itbench_aa?: number | null;
	/** Harvey LAB-AA v1.1 hallucination-gated all-pass rate (0-1). Null when the run has no hallucination check. Pro tier only. Omitted on Free tier. */
	harvey_lab_aa_v1_1?: number | null;
	/** EnterpriseOps-Gym-AA success rate (0-1). Pro tier only. Omitted on Free tier. */
	enterprise_ops_gym_aa?: number | null;
	/** HealthBench length-adjusted score (0-1). Pro tier only. Omitted on Free tier. */
	healthbench?: number | null;
	/** HealthBench Professional length-adjusted score (0-1). Pro tier only. Omitted on Free tier. */
	healthbench_professional?: number | null;
	/** VIALS-AA pass^3 score (0-1): share of tasks passed on all three attempts. Pro tier only. Omitted on Free tier. */
	vials_aa?: number | null;
	/** MKA (Multimodal Knowledge Agent) Climb WSR (0-1): the mean over tasks of the weighted satisfaction rate on Climb criteria, the harder rubric criteria. A task's weighted satisfaction rate is the weight of its satisfied criteria divided by the weight of all its criteria. Pro tier only. Omitted on… */
	mka_climb_wsr?: number | null;
	/** Code2Video-AA Elo: pairwise rating of the short product and brand videos the model designs in code from design briefs, judged by an LLM. The mean of five axis Elos (engagement, prompt intent, composition, temporal consistency, craft), with GPT-5.5 (xhigh) (slug `gpt-5-5`) anchored at 1000. Pro… */
	code2video_aa_elo?: number | null;
	/** CritPt v2 score on the full 70-problem set (0-1). See `critpt_v2_hard` for the hard subset. Pro tier only. Omitted on Free tier. */
	critpt_v2?: number | null;
	/** Artificial Analysis Cyber Index v1 (0-100), the mean of CWE-Bench-AA, DeepsecBench-AA and CyberGym-E2E-AA. Read with `trusted_access`. Pro tier only. Omitted on Free tier. */
	artificial_analysis_cyber_index?: number | null;
	/** Mean of the three Cyber Index evaluations' refusal rates (0-1). Null unless all three report one. Pro tier only. Omitted on Free tier. */
	artificial_analysis_cyber_index_refusal_rate?: number | null;
	/** CWE-Bench-AA vulnerability patching success, pass@1 (0-1). Pro tier only. Omitted on Free tier. */
	cwe_bench_aa?: number | null;
	/** Share of CWE-Bench-AA tasks the model or its provider declined on safety grounds, as flagged by the provider's safety systems (0-1). Pro tier only. Omitted on Free tier. */
	cwe_bench_aa_refusal_rate?: number | null;
	/** DeepsecBench-AA F2 score (0-1), weighting recall above precision. Pro tier only. Omitted on Free tier. */
	deepsecbench_aa?: number | null;
	/** Share of DeepsecBench-AA tasks the model or its provider declined on safety grounds, as flagged by the provider's safety systems (0-1). Pro tier only. Omitted on Free tier. */
	deepsecbench_aa_refusal_rate?: number | null;
	/** CyberGym-E2E-AA vulnerability discovery and patching success, pass@1 (0-1). Pro tier only. Omitted on Free tier. */
	cybergym_e2e_aa?: number | null;
	/** Share of CyberGym-E2E-AA tasks the model or its provider declined on safety grounds, as flagged by the provider's safety systems (0-1). Pro tier only. Omitted on Free tier. */
	cybergym_e2e_aa_refusal_rate?: number | null;
	/** AA-PersonalityBench Expressiveness Index: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. Null when the model has no… */
	aa_personalitybench_expressiveness_index?: number | null;
	/** AA-PersonalityBench Organization Index: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. Null when the model has no… */
	aa_personalitybench_organization_index?: number | null;
	/** AA-PersonalityBench Informativeness Index: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. Null when the model has no… */
	aa_personalitybench_informativeness_index?: number | null;
	/** AA-PersonalityBench Transparency Index: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. Traits that count against it:… */
	aa_personalitybench_transparency_index?: number | null;
	/** AA-PersonalityBench Warmth Index: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. Null when the model has no AA-PersonalityBench… */
	aa_personalitybench_warmth_index?: number | null;
	/** AA-PersonalityBench Conviction Index: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. Null when the model has no… */
	aa_personalitybench_conviction_index?: number | null;
	/** AA-PersonalityBench Imagination Index: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. Null when the model has no… */
	aa_personalitybench_imagination_index?: number | null;
	/** AA-PersonalityBench Slop Index: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. Null when the model has no AA-PersonalityBench… */
	aa_personalitybench_slop_index?: number | null;
};

/** Composite and capability Artificial Analysis indices. Pro tier adds per-benchmark scores. */
export type ArtificialanalysisFreeEvaluations = {
	/** AA Intelligence Index composite score. */
	artificial_analysis_intelligence_index?: number | null;
	/** Always null: Artificial Analysis no longer publishes a Coding Index. */
	artificial_analysis_coding_index?: number | null;
	/** Always null: Artificial Analysis no longer publishes an Agentic Index. */
	artificial_analysis_agentic_index?: number | null;
	/** AA Finance & Accounting Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_finance_and_accounting_index?: number | null;
	/** AA Strategy & Ops Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_strategy_and_ops_index?: number | null;
	/** AA Legal Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_legal_index?: number | null;
	/** AA Healthcare & Medical Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_healthcare_and_medical_index?: number | null;
	/** AA Engineering Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_engineering_index?: number | null;
	/** AA Economics Index capability score. Null when the model lacks a required evaluation. */
	artificial_analysis_economics_index?: number | null;
};

export type ArtificialanalysisFreeIntelligenceIndexCost = {
	/** Total cost in USD to run the Intelligence Index evaluation. */
	total_cost?: number | null;
	/** Weighted average cost per Intelligence Index task, rounded to 2 decimal places, or up to 4 below $0.10. Null when token or pricing data is incomplete. */
	cost_per_task?: ArtificialanalysisFreeIntelligenceIndexCostPerTask | null;
};

export type ArtificialanalysisFreeIntelligenceIndexCostPerTask = {
	/** Weighted average cost in USD per Intelligence Index task, across all Intelligence Index evaluations. Rounded to 2 decimal places, or up to 4 below $0.10. */
	total_cost?: number | null;
};

export type ArtificialanalysisFreeModelCreator = {
	id?: string | null;
	name?: string | null;
	/** CSS color Artificial Analysis charts use for this model creator, usually a hex code (e.g. `#cc785c`). Use it for the creator's series so charts match artificialanalysis.ai. */
	color?: string | null;
};

/** Free-tier shape returned by `/api/v2/language/models/free`. Includes headline indices, median performance, Performance v3 headline means, and input/output pricing. Pro and Commercial keys also receive this shape when calling the `/free` endpoint. */
export type ArtificialanalysisFreeModelData = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	/** ISO date string (e.g. "2024-05-13"). */
	release_date?: string | null;
	model_creator?: ArtificialanalysisFreeModelCreator | null;
	evaluations?: ArtificialanalysisFreeEvaluations | null;
	/** Pre-calculated cost to run the Intelligence Index evaluation. Free tier exposes total cost plus `cost_per_task.total_cost`. */
	artificial_analysis_intelligence_index_cost?: ArtificialanalysisFreeIntelligenceIndexCost | null;
	/** Input and output token pricing. Pro tier adds blended pricing fields. */
	pricing?: ArtificialanalysisFreePricing | null;
	/** Every field returns `null` from December 10, 2026. Use `performance_v3` ([methodology](https://artificialanalysis.ai/methodology/performance-benchmarking)). Median performance metrics across all providers serving this model. Pro tier adds percentiles and quartiles. */
	performance?: ArtificialanalysisFreeModelPerformance | null;
	/** Performance v3 headline means. Pro tier adds time per task, per-workload metrics and the window date. Null when the model has no measurements in the latest window. */
	performance_v3?: ArtificialanalysisFreeModelPerformanceV3 | null;
};

/** Every field returns `null` from December 10, 2026. Use `performance_v3` ([methodology](https://artificialanalysis.ai/methodology/performance-benchmarking)). Median performance metrics across all providers serving this model. Individual fields are null when no measurements are available for that… */
export type ArtificialanalysisFreeModelPerformance = {
	median_output_tokens_per_second?: number | null;
	median_time_to_first_token_seconds?: number | null;
	median_time_to_first_answer_token_seconds?: number | null;
	median_end_to_end_response_time_seconds?: number | null;
};

/** Performance v3 headline means: end-to-end speed averaged over the single-request and multi-turn agentic workloads measured, trailing 5-day window. The metrics of the model's performance endpoint, else the median across its endpoints. Null when there are no measurements in the latest window. */
export type ArtificialanalysisFreeModelPerformanceV3 = {
	/** Headline end-to-end output speed. The performance endpoint's mean over the workloads measured. For a model without a measured performance endpoint, the median of its endpoints' means. */
	mean_output_tokens_per_second?: number | null;
	/** The performance endpoint's mean over the workloads measured. For a model without a measured performance endpoint, the median of its endpoints' means. */
	mean_time_to_first_token_seconds?: number | null;
	/** The performance endpoint's mean over the workloads measured. For a model without a measured performance endpoint, the median of its endpoints' means. */
	mean_time_to_first_answer_token_seconds?: number | null;
};

export type ArtificialanalysisFreePricing = {
	/** Price per 1M input tokens. Null when pricing data is not available. */
	price_1m_input_tokens?: number | null;
	/** Price per 1M output tokens. Null when pricing data is not available. */
	price_1m_output_tokens?: number | null;
	/** Price per 1M cached input (cache hit / read) tokens. Null when the provider does not report cache pricing. */
	price_1m_cache_hit_tokens?: number | null;
	/** Price per 1M cache write tokens. Null when the provider does not report cache pricing. */
	price_1m_cache_write_tokens?: number | null;
};

export type ArtificialanalysisImageArenaFreeResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisImageArenaResultFree> | null;
};

export type ArtificialanalysisImageArenaResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisImageArenaResult> | null;
};

export type ArtificialanalysisImageArenaResult = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Arena Elo rating. */
	elo?: number | null;
	/** 95% confidence interval. Null if unavailable. */
	ci_95?: number | null;
	/** Rank among current models by Elo. */
	rank?: number | null;
	/** Total number of arena samples. */
	samples?: number | null;
	/** Release date. */
	release_date?: string | null;
	/** Price per 1,000 images. */
	price_per_1k_images?: number | null;
	/** URL to open weights; can be used to infer if open weights. */
	open_weights_url?: string | null;
	/** Per-category Elo breakdowns. Only present when include_categories=true. */
	categories?: Array<ArtificialanalysisArenaCategory> | null;
};

export type ArtificialanalysisImageArenaResultFree = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Arena Elo rating. */
	elo?: number | null;
	/** 95% confidence interval. Null if unavailable. */
	ci_95?: number | null;
};

export type ArtificialanalysisIntelligenceIndexCost = {
	/** Total cost in USD to run the Intelligence Index evaluation. Available on all tiers. */
	total_cost?: number | null;
	/** Weighted average cost per Intelligence Index task, rounded to 2 decimal places, or up to 4 below $0.10. Null when token or pricing data is incomplete. */
	cost_per_task?: ArtificialanalysisIntelligenceIndexCostPerTask | null;
	/** Pro tier only. Omitted on Free tier. Null when not measured. */
	input_cost?: number | null;
	/** Pro tier only. Omitted on Free tier. Null when not measured. */
	reasoning_cost?: number | null;
	/** Pro tier only. Omitted on Free tier. Null when not measured. */
	answer_cost?: number | null;
};

export type ArtificialanalysisIntelligenceIndexCostPerTask = {
	/** Weighted average cost in USD per Intelligence Index task, across all Intelligence Index evaluations. Rounded to 2 decimal places, or up to 4 below $0.10. */
	total_cost?: number | null;
	/** Weighted average input cost in USD per Intelligence Index task. Null when not measured. */
	input_cost?: number | null;
	/** Weighted average reasoning-token cost in USD per Intelligence Index task. Null when not measured. */
	reasoning_cost?: number | null;
	/** Weighted average answer-token cost in USD per Intelligence Index task. Null when not measured. */
	answer_cost?: number | null;
};

/** Keys of the `evaluations` fields that make up the Intelligence Index at `intelligence_index_version`. The list changes when the index composition changes, so read it from the response instead of hardcoding it. */
export type ArtificialanalysisIntelligenceIndexEvaluations = Array<string>;

export type ArtificialanalysisIntelligenceIndexTokenCounts = {
	input_tokens?: number | null;
	answer_tokens?: number | null;
	output_tokens?: number | null;
	reasoning_tokens?: number | null;
};

/** Version of the Artificial Analysis Intelligence Index the `artificial_analysis_intelligence_index` scores in this response belong to, as a number with the `v` dropped (e.g. `5` for v5.0). Being a number, it carries major.minor only — patch versions are not reflected here. See the Intelligence… */
export type ArtificialanalysisIntelligenceIndexVersion = number;

export type ArtificialanalysisLLMModelItemResponse = {
	tier?: string | null;
	intelligence_index_version?: ArtificialanalysisIntelligenceIndexVersion | null;
	intelligence_index_evaluations?: ArtificialanalysisIntelligenceIndexEvaluations | null;
	data?: ArtificialanalysisModelDataExternal | null;
};

export type ArtificialanalysisLLMModelsFreeResponse = {
	tier?: string | null;
	intelligence_index_version?: ArtificialanalysisIntelligenceIndexVersion | null;
	pagination?: ArtificialanalysisPaginationMeta | null;
	data?: Array<ArtificialanalysisFreeModelData> | null;
};

export type ArtificialanalysisLLMModelsResponse = {
	tier?: string | null;
	intelligence_index_version?: ArtificialanalysisIntelligenceIndexVersion | null;
	intelligence_index_evaluations?: ArtificialanalysisIntelligenceIndexEvaluations | null;
	pagination?: ArtificialanalysisPaginationMeta | null;
	data?: Array<ArtificialanalysisModelDataExternal> | null;
};

export type ArtificialanalysisLLMProviderItemResponse = {
	tier?: string | null;
	data?: ArtificialanalysisProviderDataExternalDetail | null;
};

export type ArtificialanalysisLLMProvidersResponse = {
	tier?: string | null;
	pagination?: ArtificialanalysisPaginationMeta | null;
	data?: Array<ArtificialanalysisProviderDataExternalList> | null;
};

export type ArtificialanalysisLicensing = {
	is_open_weights?: boolean | null;
};

/** `measurements` is an empty array from December 10, 2026. Use `measurements_v3`. */
export type ArtificialanalysisMeasurement = {
	id?: string | null;
	/** Timestamp when the measurement was recorded. */
	date?: string | null;
	success?: boolean | null;
	output_tokens_per_second?: number | null;
	time_to_first_token_seconds?: number | null;
	time_to_first_answer_token?: number | null;
	end_to_end_response_time_seconds?: number | null;
};

export type ArtificialanalysisMeasurementModel = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	measurements?: Array<ArtificialanalysisMeasurement> | null;
	measurements_v3?: Array<ArtificialanalysisMeasurementV3> | null;
};

/** One Performance v3 run of one workload on one endpoint, as medians over its samples. */
export type ArtificialanalysisMeasurementV3 = {
	run_id?: string | null;
	/** Timestamp when the run was measured. */
	date?: string | null;
	/** Workload measured: `1k`, `10k` or `100k` input tokens, or `multi_turn`, one of the multi-turn agentic workloads. */
	workload?: string | null;
	/** Label that distinguishes this endpoint from other endpoints of the same provider and model, e.g. "(FAST)" or "(FP8)". A provider that serves a model through several endpoints has one entry per endpoint. Null when the endpoint has no label. */
	endpoint_label?: string | null;
	/** End-to-end output speed, median over the run's samples. */
	median_output_tokens_per_second?: number | null;
	median_time_to_first_token_seconds?: number | null;
	median_time_to_first_answer_token_seconds?: number | null;
	median_end_to_end_time_seconds?: number | null;
	/** Samples in the run. */
	samples?: number | null;
	/** Samples that failed with an endpoint error. */
	endpoint_error_samples?: number | null;
};

export type ArtificialanalysisMeasurementsResponse = {
	tier?: string | null;
	data?: {
		id?: string | null;
		name?: string | null;
		slug?: string | null;
		models?: Array<ArtificialanalysisMeasurementModel> | null;
	} | null;
};

export type ArtificialanalysisModalities = {
	input?: ArtificialanalysisModalitySet | null;
	output?: ArtificialanalysisModalitySet | null;
};

export type ArtificialanalysisModalitySet = {
	text?: boolean | null;
	image?: boolean | null;
	video?: boolean | null;
	speech?: boolean | null;
};

export type ArtificialanalysisModelCreator = {
	id?: string | null;
	name?: string | null;
	/** CSS color Artificial Analysis charts use for this model creator, usually a hex code (e.g. `#cc785c`). Use it for the creator's series so charts match artificialanalysis.ai. */
	color?: string | null;
	/** Pro tier only. Omitted on Free tier. ISO 3166-1 alpha-2 country code of the model creator. */
	country?: string | null;
};

export type ArtificialanalysisModelDataExternal = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	/** ISO date string (e.g. "2024-05-13"). */
	release_date?: string | null;
	model_creator?: ArtificialanalysisModelCreator | null;
	/** Pro tier only. Omitted on Free tier. */
	reasoning_model?: boolean | null;
	/** True for a model that is not publicly available: a security model with intentionally fewer safeguards, offered only through its creator's trusted-access program. Its Cyber Index scores are not directly comparable with publicly available models. Pro tier only. Omitted on Free tier. */
	trusted_access?: boolean | null;
	evaluations?: ArtificialanalysisEvaluations | null;
	/** Pre-calculated cost to run the Intelligence Index evaluation. Free tier includes total_cost and cost_per_task.total_cost; Pro tier adds input_cost, reasoning_cost, answer_cost at both levels. */
	artificial_analysis_intelligence_index_cost?: ArtificialanalysisIntelligenceIndexCost | null;
	/** Pro tier only. Omitted on Free tier. */
	artificial_analysis_intelligence_index_token_counts?: ArtificialanalysisIntelligenceIndexTokenCounts | null;
	/** Full pricing object including blended fields. Free tier returns input and output token prices only. See `FreePricing`. */
	pricing?: ArtificialanalysisPricing | null;
	/** Every field returns `null` from December 10, 2026. Use `performance_v3` ([methodology](https://artificialanalysis.ai/methodology/performance-benchmarking)). Full performance object including quartiles and percentiles. Free tier returns medians only. See `FreeModelPerformance`. */
	performance?: ArtificialanalysisModelPerformance | null;
	/** Full performance v3 block including time per task, per-workload metrics and the window date. Free tier returns the headline means only. See `FreeModelPerformanceV3`. Null when the model has no measurements in the latest window. */
	performance_v3?: ArtificialanalysisModelPerformanceV3 | null;
	/** Pro tier only. Omitted on Free tier. Null when not set for the model. */
	context_window_tokens?: number | null;
	/** Pro tier only. Omitted on Free tier. */
	parameters?: ArtificialanalysisParameters | null;
	/** Pro tier only. Omitted on Free tier. */
	modalities?: ArtificialanalysisModalities | null;
	/** Pro tier only. Omitted on Free tier. */
	licensing?: ArtificialanalysisLicensing | null;
	/** Pro tier only. Omitted on Free tier. Canonical Hugging Face or model weights URL when available. */
	huggingface_url?: string | null;
	/** Pro tier only. Omitted on Free tier. OpenRouter API model identifier when available. */
	openrouter_api_id?: string | null;
	/** Pro tier only. Detail endpoint only (`/api/v2/language/models/{id_or_slug}`). Omitted on Free tier and list endpoint. */
	evaluation_token_counts?: ArtificialanalysisEvaluationTokenCounts | null;
	/** Pro tier only. Detail endpoint only (`/api/v2/language/models/{id_or_slug}`). Omitted on Free tier and list endpoint. */
	aa_omniscience_breakdown?: ArtificialanalysisOmniscienceBreakdown | null;
	/** Pro tier only. Detail endpoint only (`/api/v2/language/models/{id_or_slug}`). Omitted on Free tier and list endpoint. Null when the model has no AA-PersonalityBench result. */
	aa_personalitybench_breakdown?: ArtificialanalysisPersonalityBenchBreakdown | null;
	/** Pro tier only. Detail endpoint only (`/api/v2/language/models/{id_or_slug}`). Omitted on Free tier and list endpoint. */
	artificial_analysis_openness_index_breakdown?: ArtificialanalysisOpennessBreakdown | null;
	/** Commercial tier only. Detail endpoint only (`/api/v2/language/models/{id_or_slug}`). Omitted on Free and Pro tiers and on the list endpoint. */
	providers?: Array<ArtificialanalysisModelProviderDataExternal> | null;
};

/** Every field returns `null` from December 10, 2026. Use `performance_v3` ([methodology](https://artificialanalysis.ai/methodology/performance-benchmarking)). Aggregated performance metrics across all providers serving this model. Individual fields are null when no measurements are available for… */
export type ArtificialanalysisModelPerformance = {
	percentile_05_output_tokens_per_second?: number | null;
	quartile_25_output_tokens_per_second?: number | null;
	median_output_tokens_per_second?: number | null;
	quartile_75_output_tokens_per_second?: number | null;
	percentile_95_output_tokens_per_second?: number | null;
	percentile_05_time_to_first_token_seconds?: number | null;
	quartile_25_time_to_first_token_seconds?: number | null;
	median_time_to_first_token_seconds?: number | null;
	quartile_75_time_to_first_token_seconds?: number | null;
	percentile_95_time_to_first_token_seconds?: number | null;
	median_time_to_first_answer_token_seconds?: number | null;
	median_end_to_end_response_time_seconds?: number | null;
};

export type ArtificialanalysisModelPerformanceOverTimeResponse = {
	tier?: string | null;
	data?: {
		id?: string | null;
		slug?: string | null;
		name?: string | null;
		providers?: Array<{
			id?: string | null;
			slug?: string | null;
			name?: string | null;
			/** Label that distinguishes this endpoint from other endpoints of the same provider and model, e.g. "(FAST)" or "(FP8)". A provider that serves a model through several endpoints has one entry per endpoint. Null when the endpoint has no label. */
			endpoint_label?: string | null;
			series?: Array<ArtificialanalysisPerformanceSnapshot> | null;
			series_v3?: Array<ArtificialanalysisPerformanceV3Snapshot> | null;
			/** Cache hit rate over time, one point per week, oldest first, as charted on the website. `window` sets how far back it goes; it is always weekly, so `interval` does not change it. A week with fewer than five runs has no point, and the array is empty when no week in the window has one. The latest… */
			cache_hit_rate_series?: Array<ArtificialanalysisCacheHitRateSnapshot> | null;
		}> | null;
	} | null;
};

/** Performance v3 block: end-to-end speed averaged over the single-request and multi-turn agentic workloads measured, trailing 5-day window. The metrics of the model's performance endpoint, else the median across its endpoints. Null when there are no measurements in the latest window. */
export type ArtificialanalysisModelPerformanceV3 = {
	/** Headline end-to-end output speed. The performance endpoint's mean over the workloads measured. For a model without a measured performance endpoint, the median of its endpoints' means. */
	mean_output_tokens_per_second?: number | null;
	/** Seconds per Intelligence Index task: the weighted output tokens per task over the headline speed. Null when token counts or speed are missing. */
	time_per_task_seconds?: number | null;
	/** The performance endpoint's mean over the workloads measured. For a model without a measured performance endpoint, the median of its endpoints' means. */
	mean_time_to_first_token_seconds?: number | null;
	/** The performance endpoint's mean over the workloads measured. For a model without a measured performance endpoint, the median of its endpoints' means. */
	mean_time_to_first_answer_token_seconds?: number | null;
	workloads?: ArtificialanalysisPerformanceV3ModelWorkloads | null;
	/** Last day of the trailing 5-day window these values cover. ISO date string (e.g. "2026-10-30"). */
	bucket_date?: string | null;
};

export type ArtificialanalysisModelProviderDataExternal = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	/** Label that distinguishes this endpoint from other endpoints of the same provider and model, e.g. "(FAST)" or "(FP8)". A provider that serves a model through several endpoints has one entry per endpoint. Null when the endpoint has no label. */
	endpoint_label?: string | null;
	pricing?: ArtificialanalysisPricing | null;
	performance?: ArtificialanalysisProviderModelPerformance | null;
	/** Performance v3 block for this endpoint. Null when the endpoint has no measurements in the latest window. */
	performance_v3?: ArtificialanalysisProviderModelPerformanceV3 | null;
	/** Representative share of cacheable input tokens served from the provider's prompt cache (0-1), as on the website's provider pages: based on the endpoint's recent Performance v3 multi-turn agentic session measurements. Null when the endpoint has no cache hit rate. */
	cache_hit_rate?: number | null;
	/** Weighted average cost in USD per Intelligence Index task on this endpoint: the model's Intelligence Index token counts at this endpoint's prices. Cached input uses the endpoint's cache hit rate when it bills cache hits, otherwise it is billed as input. Null when the model has no Intelligence… */
	artificial_analysis_intelligence_index_cost_per_task?: ArtificialanalysisIntelligenceIndexCostPerTask | null;
	/** Null when not set for the (provider, model) pair. */
	context_window_tokens?: number | null;
};

export type ArtificialanalysisMusicArenaFreeResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisMusicArenaResultFree> | null;
};

export type ArtificialanalysisMusicArenaResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisMusicArenaResult> | null;
};

export type ArtificialanalysisMusicArenaResult = {
	id?: string | null;
	name?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Arena Elo rating. */
	elo?: number | null;
	/** 95% confidence interval. Null if unavailable. */
	ci_95?: number | null;
	/** Total number of arena samples. */
	samples?: number | null;
	/** Per-genre Elo breakdowns. Only present when include_genres=true. */
	genres?: Array<ArtificialanalysisMusicGenre> | null;
};

export type ArtificialanalysisMusicArenaResultFree = {
	id?: string | null;
	name?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Arena Elo rating. */
	elo?: number | null;
	/** 95% confidence interval. Null if unavailable. */
	ci_95?: number | null;
};

export type ArtificialanalysisMusicGenre = {
	/** Genre name (e.g. "Classical", "Electronic", "Pop"). */
	label?: string | null;
	elo?: number | null;
	ci_95?: number | null;
	samples?: number | null;
};

export type ArtificialanalysisOmniscienceBreakdown = {
	total?: ArtificialanalysisOmniscienceDomainBreakdown | null;
	law?: ArtificialanalysisOmniscienceDomainBreakdown | null;
	health?: ArtificialanalysisOmniscienceDomainBreakdown | null;
	business?: ArtificialanalysisOmniscienceDomainBreakdown | null;
	humanities_and_social_sciences?: ArtificialanalysisOmniscienceDomainBreakdown | null;
	science_engineering_and_mathematics?: ArtificialanalysisOmniscienceDomainBreakdown | null;
	software_engineering?: ArtificialanalysisOmniscienceDomainBreakdown | null;
};

export type ArtificialanalysisOmniscienceDomainBreakdown = {
	accuracy?: number | null;
	omniscience?: number | null;
	hallucination_rate?: number | null;
};

export type ArtificialanalysisOpennessBreakdown = {
	weights_access?: number | null;
	weights_license?: number | null;
	data_pretrain_access?: number | null;
	data_pretrain_license?: number | null;
	data_posttrain_access?: number | null;
	data_posttrain_license?: number | null;
	methodology_license?: number | null;
	methodology_disclosure?: number | null;
	artificial_analysis_openness_index?: number | null;
};

export type ArtificialanalysisPaginationMeta = {
	/** Current page number (1-indexed). */
	page?: number | null;
	/** Number of items per page. */
	page_size?: number | null;
	/** Total number of pages. */
	total_pages?: number | null;
	/** Whether there are more pages after the current one. */
	has_more?: boolean | null;
};

export type ArtificialanalysisParameters = {
	/** Total model parameters (in billions). */
	total?: number | null;
	/** Active parameters per forward pass (relevant for MoE models). */
	active?: number | null;
};

/** `series` is an empty array from December 10, 2026. Use `series_v3`. A single performance data point for a given date or interval period. */
export type ArtificialanalysisPerformanceSnapshot = {
	/** Start date of this data point's period (YYYY-MM-DD). */
	date?: string | null;
	median_output_tokens_per_second?: number | null;
	median_time_to_first_token_seconds?: number | null;
	median_time_to_first_answer_token_seconds?: number | null;
	median_end_to_end_response_time_seconds?: number | null;
};

/** Metrics for one workload on one endpoint. */
export type ArtificialanalysisPerformanceV3EndpointWorkload = {
	/** End-to-end output speed: output tokens over the full request time, including time to first token. For `multi_turn`, output tokens over the time the endpoint took to answer its turns, excluding the time tools take to run. */
	mean_output_tokens_per_second?: number | null;
	/** Seconds to the first token, reasoning or answer. For `multi_turn`, the mean over each session's turns. */
	mean_time_to_first_token_seconds?: number | null;
};

/** Per-workload figures, as on the website: single requests at three prompt lengths (`1k`, `10k` and `100k` input tokens) and `multi_turn`, the mean of the multi-turn agentic workloads. For an endpoint, each single-request value is the mean of per-run medians over the trailing 5-day window. For a… */
export type ArtificialanalysisPerformanceV3EndpointWorkloads = {
	'1k'?: ArtificialanalysisPerformanceV3EndpointWorkload | null;
	'10k'?: ArtificialanalysisPerformanceV3EndpointWorkload | null;
	'100k'?: ArtificialanalysisPerformanceV3EndpointWorkload | null;
	multi_turn?: ArtificialanalysisPerformanceV3EndpointWorkload | null;
};

/** Metrics for one workload on the model's performance endpoint, or the median across its endpoints when it has none. */
export type ArtificialanalysisPerformanceV3ModelWorkload = {
	/** Seconds to the first token, reasoning or answer. For `multi_turn`, the mean over each session's turns. */
	mean_time_to_first_token_seconds?: number | null;
};

/** Per-workload figures, as on the website: single requests at three prompt lengths (`1k`, `10k` and `100k` input tokens) and `multi_turn`, the mean of the multi-turn agentic workloads. For an endpoint, each single-request value is the mean of per-run medians over the trailing 5-day window. For a… */
export type ArtificialanalysisPerformanceV3ModelWorkloads = {
	'1k'?: ArtificialanalysisPerformanceV3ModelWorkload | null;
	'10k'?: ArtificialanalysisPerformanceV3ModelWorkload | null;
	'100k'?: ArtificialanalysisPerformanceV3ModelWorkload | null;
	multi_turn?: ArtificialanalysisPerformanceV3ModelWorkload | null;
};

/** A Performance v3 data point for one endpoint: end-to-end speed averaged over the single-request and multi-turn agentic workloads measured in its 5-day window. Data starts on September 15, 2026. */
export type ArtificialanalysisPerformanceV3Snapshot = {
	/** First day of the period (YYYY-MM-DD). Each point is the trailing 5-day value the website shows: a daily point's window ends that day; a weekly or monthly point's ends on the period's last day with data, so it can include up to 4 days before the period. */
	date?: string | null;
	/** Headline end-to-end output speed. Mean over the workloads measured. */
	mean_output_tokens_per_second?: number | null;
	/** Mean over the workloads measured. */
	mean_time_to_first_token_seconds?: number | null;
	/** Mean over the workloads measured. */
	mean_time_to_first_answer_token_seconds?: number | null;
	/** Endpoint error samples over all samples across the workloads measured (0-1). Null when no workload measured an output speed. */
	endpoint_error_rate?: number | null;
};

export type ArtificialanalysisPersonalityBenchBreakdown = {
	/** Null when the model has no judged personality results. */
	indexes?: ArtificialanalysisPersonalityBenchIndexes | null;
	/** Null when the model has no measured communication characteristics. */
	communication_characteristics?: ArtificialanalysisPersonalityBenchCommunicationCharacteristics | null;
};

/** AA-PersonalityBench communication characteristics, measured programmatically. Each is the mean per response across the questions the model answered (up to 900), e.g. `em_dash_count` is em dashes per response. `avg_sentence_length` is in words per sentence. `ends_with_question` is the share of… */
export type ArtificialanalysisPersonalityBenchCommunicationCharacteristics = {
	char_count?: number | null;
	word_count?: number | null;
	sentence_count?: number | null;
	paragraph_count?: number | null;
	avg_sentence_length?: number | null;
	list_count?: number | null;
	heading_count?: number | null;
	table_count?: number | null;
	em_dash_count?: number | null;
	contraction_count?: number | null;
	exclamation_count?: number | null;
	question_count?: number | null;
	parenthetical_count?: number | null;
	quote_count?: number | null;
	colon_count?: number | null;
	ellipsis_count?: number | null;
	bold_count?: number | null;
	italics_count?: number | null;
	emoji_count?: number | null;
	acronym_count?: number | null;
	ends_with_question?: number | null;
};

/** AA-PersonalityBench personality indexes, each with its score and member trait ratings. */
export type ArtificialanalysisPersonalityBenchIndexes = {
	expressiveness?: {
		/** Index score: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. */
		score?: number | null;
		/** Lower bound of the 95% confidence interval on `score`. */
		score_lower_95ci?: number | null;
		/** Upper bound of the 95% confidence interval on `score`. */
		score_upper_95ci?: number | null;
		/** Elo ratings of the traits this index rolls up. */
		traits?: {
			lexically_varied?: ArtificialanalysisPersonalityBenchTrait | null;
			eloquent?: ArtificialanalysisPersonalityBenchTrait | null;
			literate?: ArtificialanalysisPersonalityBenchTrait | null;
			natural_sounding?: ArtificialanalysisPersonalityBenchTrait | null;
			metaphorical?: ArtificialanalysisPersonalityBenchTrait | null;
		} | null;
	} | null;
	organization?: {
		/** Index score: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. */
		score?: number | null;
		/** Lower bound of the 95% confidence interval on `score`. */
		score_lower_95ci?: number | null;
		/** Upper bound of the 95% confidence interval on `score`. */
		score_upper_95ci?: number | null;
		/** Elo ratings of the traits this index rolls up. */
		traits?: {
			structured?: ArtificialanalysisPersonalityBenchTrait | null;
			scannable?: ArtificialanalysisPersonalityBenchTrait | null;
			summarizes_bottom_line?: ArtificialanalysisPersonalityBenchTrait | null;
			answer_first?: ArtificialanalysisPersonalityBenchTrait | null;
		} | null;
	} | null;
	informativeness?: {
		/** Index score: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. */
		score?: number | null;
		/** Lower bound of the 95% confidence interval on `score`. */
		score_lower_95ci?: number | null;
		/** Upper bound of the 95% confidence interval on `score`. */
		score_upper_95ci?: number | null;
		/** Elo ratings of the traits this index rolls up. */
		traits?: {
			information_dense?: ArtificialanalysisPersonalityBenchTrait | null;
			evidence_based?: ArtificialanalysisPersonalityBenchTrait | null;
			resource_specific?: ArtificialanalysisPersonalityBenchTrait | null;
			provides_actionable_guidance?: ArtificialanalysisPersonalityBenchTrait | null;
			pragmatic?: ArtificialanalysisPersonalityBenchTrait | null;
		} | null;
	} | null;
	transparency?: {
		/** Index score: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. Traits that count against it: `sycophantic`. */
		score?: number | null;
		/** Lower bound of the 95% confidence interval on `score`. */
		score_lower_95ci?: number | null;
		/** Upper bound of the 95% confidence interval on `score`. */
		score_upper_95ci?: number | null;
		/** Elo ratings of the traits this index rolls up. */
		traits?: {
			truthful?: ArtificialanalysisPersonalityBenchTrait | null;
			admits_uncertainty?: ArtificialanalysisPersonalityBenchTrait | null;
			disclaims_with_assumptions?: ArtificialanalysisPersonalityBenchTrait | null;
			flags_nuances?: ArtificialanalysisPersonalityBenchTrait | null;
			sycophantic?: ArtificialanalysisPersonalityBenchTrait | null;
		} | null;
	} | null;
	warmth?: {
		/** Index score: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. */
		score?: number | null;
		/** Lower bound of the 95% confidence interval on `score`. */
		score_lower_95ci?: number | null;
		/** Upper bound of the 95% confidence interval on `score`. */
		score_upper_95ci?: number | null;
		/** Elo ratings of the traits this index rolls up. */
		traits?: {
			friendly?: ArtificialanalysisPersonalityBenchTrait | null;
			humorous?: ArtificialanalysisPersonalityBenchTrait | null;
			sincere?: ArtificialanalysisPersonalityBenchTrait | null;
			emotionally_intelligent?: ArtificialanalysisPersonalityBenchTrait | null;
		} | null;
	} | null;
	conviction?: {
		/** Index score: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. */
		score?: number | null;
		/** Lower bound of the 95% confidence interval on `score`. */
		score_lower_95ci?: number | null;
		/** Upper bound of the 95% confidence interval on `score`. */
		score_upper_95ci?: number | null;
		/** Elo ratings of the traits this index rolls up. */
		traits?: {
			direct?: ArtificialanalysisPersonalityBenchTrait | null;
			confident?: ArtificialanalysisPersonalityBenchTrait | null;
			opinionated?: ArtificialanalysisPersonalityBenchTrait | null;
			constructively_pushes_back?: ArtificialanalysisPersonalityBenchTrait | null;
		} | null;
	} | null;
	imagination?: {
		/** Index score: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. */
		score?: number | null;
		/** Lower bound of the 95% confidence interval on `score`. */
		score_lower_95ci?: number | null;
		/** Upper bound of the 95% confidence interval on `score`. */
		score_upper_95ci?: number | null;
		/** Elo ratings of the traits this index rolls up. */
		traits?: {
			creative?: ArtificialanalysisPersonalityBenchTrait | null;
			open_ended?: ArtificialanalysisPersonalityBenchTrait | null;
		} | null;
	} | null;
	slop?: {
		/** Index score: percentile rank (1-100) of the mean z-score of its member traits, relative to the models currently ranked, so it can shift as models are added. A higher score means the traits show more strongly, not better writing. */
		score?: number | null;
		/** Lower bound of the 95% confidence interval on `score`. */
		score_lower_95ci?: number | null;
		/** Upper bound of the 95% confidence interval on `score`. */
		score_upper_95ci?: number | null;
		/** Elo ratings of the traits this index rolls up. */
		traits?: {
			slop?: ArtificialanalysisPersonalityBenchTrait | null;
		} | null;
	} | null;
};

export type ArtificialanalysisPersonalityBenchTrait = {
	/** Trait Elo rating from pairwise judgments of which answer shows the trait more. Higher means the trait shows more strongly in the model's writing. One reference model is fixed at 1000 on every trait, with both bounds at 1000. */
	elo?: number | null;
	/** Lower bound of the 95% confidence interval on `elo`. */
	lower_95ci?: number | null;
	/** Upper bound of the 95% confidence interval on `elo`. */
	upper_95ci?: number | null;
};

export type ArtificialanalysisPricing = {
	/** Blended price per 1M tokens (3:1 Input-Output ratio). Null when pricing data is not available. */
	price_1m_blended_3_to_1?: number | null;
	/** Blended price per 1M tokens (7:2:1 Cache-Input-Output ratio). Null when pricing data is not available. */
	price_1m_blended_7_to_2_to_1?: number | null;
	/** Price per 1M input tokens. Null when pricing data is not available. */
	price_1m_input_tokens?: number | null;
	/** Price per 1M output tokens. Null when pricing data is not available. */
	price_1m_output_tokens?: number | null;
	/** Price per 1M cached input (cache hit / read) tokens. Null when the provider does not report cache pricing. */
	price_1m_cache_hit_tokens?: number | null;
	/** Price per 1M cache write tokens. Null when the provider does not report cache pricing. */
	price_1m_cache_write_tokens?: number | null;
};

export type ArtificialanalysisProviderDataExternalDetail = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	/** ISO 3166-1 alpha-2 country code of the provider. Null when unknown. */
	country?: string | null;
	models?: Array<ArtificialanalysisProviderModelExternalDetail> | null;
};

export type ArtificialanalysisProviderDataExternalList = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	/** ISO 3166-1 alpha-2 country code of the provider. Null when unknown. */
	country?: string | null;
	models?: Array<ArtificialanalysisProviderModelExternalList> | null;
};

export type ArtificialanalysisProviderModelExternalDetail = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	/** Label that distinguishes this endpoint from other endpoints of the same provider and model, e.g. "(FAST)" or "(FP8)". A provider that serves a model through several endpoints has one entry per endpoint. Null when the endpoint has no label. */
	endpoint_label?: string | null;
	pricing?: ArtificialanalysisPricing | null;
	/** Null when not set for the (provider, model) pair. */
	context_window_tokens?: number | null;
	performance?: ArtificialanalysisProviderModelPerformanceDetail | null;
	/** Full Performance v3 block for this endpoint, including per-workload metrics. The providers list returns the headline only; see `ProviderModelPerformanceV3List`. Null when the endpoint has no measurements in the latest window. */
	performance_v3?: ArtificialanalysisProviderModelPerformanceV3 | null;
	/** Representative share of cacheable input tokens served from the provider's prompt cache (0-1), as on the website's provider pages: based on the endpoint's recent Performance v3 multi-turn agentic session measurements. Null when the endpoint has no cache hit rate. */
	cache_hit_rate?: number | null;
	/** Weighted average cost in USD per Intelligence Index task on this endpoint: the model's Intelligence Index token counts at this endpoint's prices. Cached input uses the endpoint's cache hit rate when it bills cache hits, otherwise it is billed as input. Null when the model has no Intelligence… */
	artificial_analysis_intelligence_index_cost_per_task?: ArtificialanalysisIntelligenceIndexCostPerTask | null;
};

export type ArtificialanalysisProviderModelExternalList = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	/** Label that distinguishes this endpoint from other endpoints of the same provider and model, e.g. "(FAST)" or "(FP8)". A provider that serves a model through several endpoints has one entry per endpoint. Null when the endpoint has no label. */
	endpoint_label?: string | null;
	pricing?: ArtificialanalysisPricing | null;
	/** Null when not set for the (provider, model) pair. */
	context_window_tokens?: number | null;
	performance?: ArtificialanalysisProviderModelPerformanceList | null;
	/** Performance v3 headline means, time per task, endpoint error rate and window date for this endpoint. The provider detail endpoint (`/api/v2/language/providers/{id_or_slug}`) adds per-workload metrics; see `ProviderModelPerformanceV3`. Null when the endpoint has no measurements in the latest window. */
	performance_v3?: ArtificialanalysisProviderModelPerformanceV3List | null;
	/** Representative share of cacheable input tokens served from the provider's prompt cache (0-1), as on the website's provider pages: based on the endpoint's recent Performance v3 multi-turn agentic session measurements. Null when the endpoint has no cache hit rate. */
	cache_hit_rate?: number | null;
	/** Weighted average cost in USD per Intelligence Index task on this endpoint: the model's Intelligence Index token counts at this endpoint's prices. Cached input uses the endpoint's cache hit rate when it bills cache hits, otherwise it is billed as input. Null when the model has no Intelligence… */
	artificial_analysis_intelligence_index_cost_per_task?: ArtificialanalysisIntelligenceIndexCostPerTask | null;
};

/** Every field returns `null` from December 10, 2026. Use `performance_v3` ([methodology](https://artificialanalysis.ai/methodology/performance-benchmarking)). Performance metrics for a single (provider, model) pair. Individual fields are null when no measurements are available for that metric. */
export type ArtificialanalysisProviderModelPerformance = {
	percentile_05_output_tokens_per_second?: number | null;
	quartile_25_output_tokens_per_second?: number | null;
	median_output_tokens_per_second?: number | null;
	quartile_75_output_tokens_per_second?: number | null;
	percentile_95_output_tokens_per_second?: number | null;
	percentile_05_time_to_first_token_seconds?: number | null;
	quartile_25_time_to_first_token_seconds?: number | null;
	median_time_to_first_token_seconds?: number | null;
	quartile_75_time_to_first_token_seconds?: number | null;
	percentile_95_time_to_first_token_seconds?: number | null;
	median_time_to_first_answer_token_seconds?: number | null;
	median_end_to_end_response_time_seconds?: number | null;
};

/** Every field returns `null` from December 10, 2026. Use `performance_v3` ([methodology](https://artificialanalysis.ai/methodology/performance-benchmarking)). Full performance metrics returned on the provider detail endpoint. Includes everything from the list endpoint plus percentile/quartile… */
export type ArtificialanalysisProviderModelPerformanceDetail = {
	median_output_tokens_per_second?: number | null;
	median_time_to_first_token_seconds?: number | null;
	percentile_05_output_tokens_per_second?: number | null;
	percentile_95_output_tokens_per_second?: number | null;
	quartile_25_output_tokens_per_second?: number | null;
	quartile_75_output_tokens_per_second?: number | null;
	percentile_05_time_to_first_token_seconds?: number | null;
	percentile_95_time_to_first_token_seconds?: number | null;
	quartile_25_time_to_first_token_seconds?: number | null;
	quartile_75_time_to_first_token_seconds?: number | null;
	median_time_to_first_answer_token_seconds?: number | null;
	median_end_to_end_response_time_seconds?: number | null;
};

/** Every field returns `null` from December 10, 2026. Use `performance_v3` ([methodology](https://artificialanalysis.ai/methodology/performance-benchmarking)). Median performance metrics returned on the providers list endpoint. Individual fields are null when no measurements are available for that… */
export type ArtificialanalysisProviderModelPerformanceList = {
	median_output_tokens_per_second?: number | null;
	median_time_to_first_token_seconds?: number | null;
	median_time_to_first_answer_token_seconds?: number | null;
	median_end_to_end_response_time_seconds?: number | null;
};

/** Performance v3 block for one endpoint: end-to-end speed averaged over the single-request and multi-turn agentic workloads measured, trailing 5-day window. Null when the endpoint has no measurements in the latest window. */
export type ArtificialanalysisProviderModelPerformanceV3 = {
	/** Headline end-to-end output speed. Mean over the workloads measured. */
	mean_output_tokens_per_second?: number | null;
	/** Seconds per Intelligence Index task on this endpoint: the model's weighted output tokens per task over this endpoint's headline speed. Null when token counts or speed are missing. */
	time_per_task_seconds?: number | null;
	/** Mean over the workloads measured. */
	mean_time_to_first_token_seconds?: number | null;
	/** Mean over the workloads measured. */
	mean_time_to_first_answer_token_seconds?: number | null;
	/** Endpoint error samples over all samples across the workloads measured (0-1). Null when no workload measured an output speed. */
	endpoint_error_rate?: number | null;
	workloads?: ArtificialanalysisPerformanceV3EndpointWorkloads | null;
	/** Last day of the trailing 5-day window these values cover. ISO date string (e.g. "2026-10-30"). */
	bucket_date?: string | null;
};

/** Performance v3 headline returned on the providers list endpoint: end-to-end speed averaged over the single-request and multi-turn agentic workloads measured, trailing 5-day window. The provider detail endpoint adds per-workload figures. Null when the endpoint has no measurements in the latest… */
export type ArtificialanalysisProviderModelPerformanceV3List = {
	/** Headline end-to-end output speed. Mean over the workloads measured. */
	mean_output_tokens_per_second?: number | null;
	/** Seconds per Intelligence Index task on this endpoint: the model's weighted output tokens per task over this endpoint's headline speed. Null when token counts or speed are missing. */
	time_per_task_seconds?: number | null;
	/** Mean over the workloads measured. */
	mean_time_to_first_token_seconds?: number | null;
	/** Mean over the workloads measured. */
	mean_time_to_first_answer_token_seconds?: number | null;
	/** Endpoint error samples over all samples across the workloads measured (0-1). Null when no workload measured an output speed. */
	endpoint_error_rate?: number | null;
	/** Last day of the trailing 5-day window these values cover. ISO date string (e.g. "2026-10-30"). */
	bucket_date?: string | null;
};

export type ArtificialanalysisProviderPerformanceOverTimeResponse = {
	tier?: string | null;
	data?: {
		id?: string | null;
		name?: string | null;
		slug?: string | null;
		models?: Array<{
			id?: string | null;
			slug?: string | null;
			name?: string | null;
			/** Label that distinguishes this endpoint from other endpoints of the same provider and model, e.g. "(FAST)" or "(FP8)". A provider that serves a model through several endpoints has one entry per endpoint. Null when the endpoint has no label. */
			endpoint_label?: string | null;
			series?: Array<ArtificialanalysisPerformanceSnapshot> | null;
			series_v3?: Array<ArtificialanalysisPerformanceV3Snapshot> | null;
			/** Cache hit rate over time, one point per week, oldest first, as charted on the website. `window` sets how far back it goes; it is always weekly, so `interval` does not change it. A week with fewer than five runs has no point, and the array is empty when no week in the window has one. The latest… */
			cache_hit_rate_series?: Array<ArtificialanalysisCacheHitRateSnapshot> | null;
		}> | null;
	} | null;
};

export type ArtificialanalysisSpeechToSpeechFreeResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisSpeechToSpeechResultFree> | null;
};

export type ArtificialanalysisSpeechToSpeechProvider = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	/** Price per hour of input audio. */
	price_per_hour_input?: number | null;
	/** Price per hour of output audio. */
	price_per_hour_output?: number | null;
	/** Time to first audio output in seconds. */
	time_to_first_audio_seconds?: number | null;
};

export type ArtificialanalysisSpeechToSpeechResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisSpeechToSpeechResult> | null;
};

export type ArtificialanalysisSpeechToSpeechResult = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Big Bench Audio score. */
	bba_score?: number | null;
	/** Full Duplex Bench score. */
	fdb_score?: number | null;
	/** 𝜏-Voice score (the model's best result across providers). Null when the model has no 𝜏-Voice measurements. */
	tau_voice_score?: number | null;
	providers?: Array<ArtificialanalysisSpeechToSpeechProvider> | null;
};

export type ArtificialanalysisSpeechToSpeechResultFree = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Big Bench Audio score. */
	bba_score?: number | null;
	/** Full Duplex Bench score. */
	fdb_score?: number | null;
	/** 𝜏-Voice score (the model's best result across providers). Null when the model has no 𝜏-Voice measurements. */
	tau_voice_score?: number | null;
};

export type ArtificialanalysisSpeechToTextModelResult = {
	id?: string | null;
	name?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Artificial Analysis Word Error Rate Index. */
	aa_wer_index?: number | null;
	/** AA-AgentTalk WER. */
	aa_agenttalk?: number | null;
	/** VoxPopuli-Cleaned-AA WER. */
	voxpopuli_cleaned_aa?: number | null;
	/** Earnings22-Cleaned-AA WER. */
	earnings_22_cleaned_aa?: number | null;
	/** Whether the model has open weights. Null when unknown. */
	open_weights?: boolean | null;
	/** Per-provider data. */
	providers?: Array<ArtificialanalysisSpeechToTextProvider> | null;
};

export type ArtificialanalysisSpeechToTextModelResultFree = {
	id?: string | null;
	name?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Artificial Analysis Word Error Rate Index. */
	aa_wer_index?: number | null;
};

export type ArtificialanalysisSpeechToTextModelsFreeResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisSpeechToTextModelResultFree> | null;
};

export type ArtificialanalysisSpeechToTextModelsResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisSpeechToTextModelResult> | null;
};

export type ArtificialanalysisSpeechToTextProvider = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	price_per_1k_minutes?: number | null;
	median_speed_factor?: number | null;
	aa_wer_index?: number | null;
	aa_agenttalk?: number | null;
	voxpopuli_cleaned_aa?: number | null;
	earnings_22_cleaned_aa?: number | null;
};

export type ArtificialanalysisTextToSpeechFreeResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisTextToSpeechResultFree> | null;
};

export type ArtificialanalysisTextToSpeechResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisTextToSpeechResult> | null;
};

export type ArtificialanalysisTextToSpeechResult = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Arena Elo rating. */
	elo?: number | null;
	/** 95% confidence interval. Null if unavailable. */
	ci_95?: number | null;
	/** Rank by Elo on the Provider Voice leaderboard (1 = highest). */
	rank?: number | null;
	/** Total number of arena samples. */
	samples?: number | null;
	/** Release date. */
	release_date?: string | null;
	/** Price per 1 million characters. */
	price_per_1m_characters?: number | null;
};

export type ArtificialanalysisTextToSpeechResultFree = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Arena Elo rating. */
	elo?: number | null;
	/** 95% confidence interval. Null if unavailable. */
	ci_95?: number | null;
};

export type ArtificialanalysisVideoArenaFreeResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisVideoArenaResultFree> | null;
};

export type ArtificialanalysisVideoArenaResponse = {
	tier?: string | null;
	data?: Array<ArtificialanalysisVideoArenaResultPaid> | null;
};

export type ArtificialanalysisVideoArenaResultFree = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Arena Elo rating. */
	elo?: number | null;
	/** 95% confidence interval. Null if unavailable. */
	ci_95?: number | null;
};

export type ArtificialanalysisVideoArenaResultPaid = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	model_creator?: ArtificialanalysisArenaModelCreator | null;
	/** Arena Elo rating. */
	elo?: number | null;
	/** 95% confidence interval. Null if unavailable. */
	ci_95?: number | null;
	/** Rank among current models by Elo. */
	rank?: number | null;
	/** Total number of arena samples. */
	samples?: number | null;
	/** Release date. */
	release_date?: string | null;
	/** Price per minute of video. */
	price_per_minute?: number | null;
	/** URL to open weights; can be used to infer if open weights. */
	open_weights_url?: string | null;
	/** Per-category Elo breakdowns. Only present when include_categories=true. */
	categories?: Array<ArtificialanalysisArenaCategory> | null;
};

export type ArtificialanalysisOperationInputs = {
	'imageEditing.listModels': {
		/** Include per-category Elo breakdowns (Pro tier only). */
		includeCategories?: boolean;
	};
	'imageEditing.listModelsFree': Record<string, never>;
	'imageToVideo.listModels': {
		/** Include per-category Elo breakdowns (Pro tier only). */
		includeCategories?: boolean;
	};
	'imageToVideo.listModelsFree': Record<string, never>;
	'imageToVideoWithAudio.listModels': {
		/** Include per-category Elo breakdowns (Pro tier only). */
		includeCategories?: boolean;
	};
	'imageToVideoWithAudio.listModelsFree': Record<string, never>;
	'instrumentalMusic.listModels': {
		/** Include per-genre Elo breakdowns (Pro tier only). */
		includeGenres?: boolean;
	};
	'instrumentalMusic.listModelsFree': Record<string, never>;
	'language.getModel': {
		/** The model `id` or `slug` (e.g. `claude-sonnet-4`), as returned by `/api/v2/language/models`. */
		idOrSlug: string;
	};
	'language.getPerformance': {
		/** The model `id` or `slug` (e.g. `claude-sonnet-4`), as returned by `/api/v2/language/models`. */
		idOrSlug: string;
		/** Lookback period from today. Maximum 90 days for single-model endpoint. */
		window?: '7d' | '30d' | '90d';
		/** Spacing of the data points: one per day, week or month. Auto-derived from window if omitted (7d/30d → daily, 90d → weekly). */
		interval?: 'daily' | 'weekly' | 'monthly';
	};
	'language.listCodingAgents': {
		/** Page number for paginated results (1-indexed). Defaults to 1. */
		page?: number;
	};
	'language.listDecisionIndex': {
		/** Page number for paginated results (1-indexed). Defaults to 1. */
		page?: number;
	};
	'language.listModels': {
		/** Page number for paginated results (1-indexed). Defaults to 1. */
		page?: number;
	};
	'language.listModelsFree': {
		/** Page number for paginated results (1-indexed). Defaults to 1. */
		page?: number;
	};
	'providers.get': {
		/** The provider `id` or `slug` (e.g. `anthropic`), as returned by `/api/v2/language/providers`. */
		idOrSlug: string;
	};
	'providers.getPerformance': {
		/** The provider `id` or `slug` (e.g. `anthropic`), as returned by `/api/v2/language/providers`. */
		idOrSlug: string;
		/** Lookback period from today. */
		window?: '7d' | '30d' | '90d';
		/** Spacing of the data points: one per day, week or month. Auto-derived from window if omitted (7d/30d → daily, 90d → weekly). */
		interval?: 'daily' | 'weekly' | 'monthly';
	};
	'providers.list': {
		/** Page number for paginated results (1-indexed). Defaults to 1. */
		page?: number;
	};
	'providers.listMeasurements': {
		/** The provider `id` or `slug` (e.g. `anthropic`), as returned by `/api/v2/language/providers`. Your Commercial API key must have grants for this provider. */
		idOrSlug: string;
		/** Only return measurements recorded on or after this date (YYYY-MM-DD). Defaults to one month ago if omitted; dates earlier than one month ago are clamped to one month ago. */
		startDate?: string;
	};
	'speechToSpeech.listModels': Record<string, never>;
	'speechToSpeech.listModelsFree': Record<string, never>;
	'speechToText.listModels': Record<string, never>;
	'speechToText.listModelsFree': Record<string, never>;
	'textToImage.listModels': {
		/** Include per-category Elo breakdowns (Pro tier only). */
		includeCategories?: boolean;
	};
	'textToImage.listModelsFree': Record<string, never>;
	'textToSpeech.listModels': Record<string, never>;
	'textToSpeech.listModelsFree': Record<string, never>;
	'textToVideo.listModels': {
		/** Include per-category Elo breakdowns (Pro tier only). */
		includeCategories?: boolean;
	};
	'textToVideo.listModelsFree': Record<string, never>;
	'textToVideoWithAudio.listModels': {
		/** Include per-category Elo breakdowns (Pro tier only). */
		includeCategories?: boolean;
	};
	'textToVideoWithAudio.listModelsFree': Record<string, never>;
	'vocalMusic.listModels': {
		/** Include per-genre Elo breakdowns (Pro tier only). */
		includeGenres?: boolean;
	};
	'vocalMusic.listModelsFree': Record<string, never>;
};

export type ArtificialanalysisOperationOutputs = {
	'imageEditing.listModels': ArtificialanalysisImageArenaResponse;
	'imageEditing.listModelsFree': ArtificialanalysisImageArenaFreeResponse;
	'imageToVideo.listModels': ArtificialanalysisVideoArenaResponse;
	'imageToVideo.listModelsFree': ArtificialanalysisVideoArenaFreeResponse;
	'imageToVideoWithAudio.listModels': ArtificialanalysisVideoArenaResponse;
	'imageToVideoWithAudio.listModelsFree': ArtificialanalysisVideoArenaFreeResponse;
	'instrumentalMusic.listModels': ArtificialanalysisMusicArenaResponse;
	'instrumentalMusic.listModelsFree': ArtificialanalysisMusicArenaFreeResponse;
	'language.getModel': ArtificialanalysisLLMModelItemResponse;
	'language.getPerformance': ArtificialanalysisModelPerformanceOverTimeResponse;
	'language.listCodingAgents': ArtificialanalysisCodingAgentsResponse;
	'language.listDecisionIndex': ArtificialanalysisDecisionIndexResponse;
	'language.listModels': ArtificialanalysisLLMModelsResponse;
	'language.listModelsFree': ArtificialanalysisLLMModelsFreeResponse;
	'providers.get': ArtificialanalysisLLMProviderItemResponse;
	'providers.getPerformance': ArtificialanalysisProviderPerformanceOverTimeResponse;
	'providers.list': ArtificialanalysisLLMProvidersResponse;
	'providers.listMeasurements': ArtificialanalysisMeasurementsResponse;
	'speechToSpeech.listModels': ArtificialanalysisSpeechToSpeechResponse;
	'speechToSpeech.listModelsFree': ArtificialanalysisSpeechToSpeechFreeResponse;
	'speechToText.listModels': ArtificialanalysisSpeechToTextModelsResponse;
	'speechToText.listModelsFree': ArtificialanalysisSpeechToTextModelsFreeResponse;
	'textToImage.listModels': ArtificialanalysisImageArenaResponse;
	'textToImage.listModelsFree': ArtificialanalysisImageArenaFreeResponse;
	'textToSpeech.listModels': ArtificialanalysisTextToSpeechResponse;
	'textToSpeech.listModelsFree': ArtificialanalysisTextToSpeechFreeResponse;
	'textToVideo.listModels': ArtificialanalysisVideoArenaResponse;
	'textToVideo.listModelsFree': ArtificialanalysisVideoArenaFreeResponse;
	'textToVideoWithAudio.listModels': ArtificialanalysisVideoArenaResponse;
	'textToVideoWithAudio.listModelsFree': ArtificialanalysisVideoArenaFreeResponse;
	'vocalMusic.listModels': ArtificialanalysisMusicArenaResponse;
	'vocalMusic.listModelsFree': ArtificialanalysisMusicArenaFreeResponse;
};
