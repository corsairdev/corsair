// What a link's mode does before anyone changes it. The mode a link starts in
// is DEFAULT_GRANT_MODE in the hub repo (apps/app/src/lib/grant-modes.ts), and
// docs/cloud/mcp.mdx says the same. link-modes.test.ts keeps the pages in step.

/** Goes with every sentence that says Corsair asks first: a new link doesn't. */
export const STARTS_OPEN =
	"A new account's first link starts in Open mode, which doesn't ask.";

/** Every change in these waits for the person, in every mode but Read. */
const ASKS_FOR_EVERY_CHANGE = new Set(['youtube']);

/** Plugins that set Cautious themselves, so Open doesn't skip their approvals. */
export const CAUTIOUS_PLUGINS = new Set([
	'apitemplate',
	'bikaai',
	'cloudpdf',
	'deepimage',
	'docamatic',
	'docupotion',
	'eledopdf',
	'hlrlookup',
	'joggai',
	'kanbantool',
	'layerre',
	'mailvalid',
	'martllm',
	'namsor',
	'pdfblocks',
	'pdfgen',
	'photoroom',
	'screenshotbase',
	'slazzer',
	'twitterdata',
	'verifiedemail',
]);

/** What waits for approval in an app even on an Open link. */
export function asksInOpen(appId: string): 'changes' | 'destructive' | null {
	if (ASKS_FOR_EVERY_CHANGE.has(appId)) return 'changes';
	return CAUTIOUS_PLUGINS.has(appId) ? 'destructive' : null;
}

/**
 * Plugins write "Needs approval: ..." on an operation, but Open doesn't ask.
 * CAUTIOUS_PLUGINS name their own default, which isn't the link's.
 */
export function nameApprovalMode(description: string) {
	return description
		.replace(/\bNeeds approval(?=[:.])/g, 'Needs approval in Cautious mode')
		.replace(' in the default cautious mode', '');
}
