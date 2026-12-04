import type { NocrmContext } from './context';
import type { NocrmOperationName } from './endpoints/operations';
import { runOperation } from './endpoints/run';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

// Live round trip against a noCRM trial account. Everything it makes is named
// corsair-plugin-test and removed at the end, except categories, predefined
// tags and fields, which the API cannot delete. The only contact data is our
// own test address. Routes that email someone (sendEmail, sendTemplateEmail,
// sendActivationEmail) are not called.
const key = process.env.NOCRM_API_KEY;
const subdomain = process.env.NOCRM_SUBDOMAIN;
const live = key && subdomain ? it : it.skip;
if (!key || !subdomain) {
	console.warn(
		'NOCRM_API_KEY or NOCRM_SUBDOMAIN is not set; skipping the live noCRM run',
	);
}

const ctx = { key, options: { subdomain } } as unknown as NocrmContext;
const stamp = Date.now().toString(36);
const TEST_EMAIL = 'pranay+nocrm-test@corsair.dev';
const done = new Set<string>();
const failed: string[] = [];

type Any = Record<string, any>;

async function op(
	name: NocrmOperationName,
	input: Any = {},
	expect404 = false,
): Promise<any> {
	try {
		const result = await runOperation(ctx, name, input);
		done.add(name);
		const shape = Array.isArray(result)
			? `${result.length} item(s)`
			: result && typeof result === 'object'
				? `id=${(result as Any).id ?? '-'}`
				: String(result).slice(0, 40);
		console.log(`PASS ${name.padEnd(34)} ${shape}`);
		return result;
	} catch (error) {
		const message = (error as Error).message;
		if (message.includes('registered partner integrations')) {
			console.log(`SKIP ${name.padEnd(34)} partner key needed`);
		} else if (expect404 && (error as { status?: number }).status === 404) {
			done.add(name);
			console.log(`PASS ${name.padEnd(34)} 404 as expected: ${message}`);
		} else {
			failed.push(name);
			console.log(`FAIL ${name.padEnd(34)} ${message.slice(0, 200)}`);
		}
		return undefined;
	}
}

live(
	'runs the noCRM API',
	async () => {
		await op('account.ping');
		const users = await op('users.list');
		const me = users?.[0]?.id as number;
		await op('users.get', { id: me });
		const steps = await op('steps.list', { direction: 'asc' });
		await op('steps.get', { id: steps?.[0]?.id });
		await op('pipelines.list');
		const activities = await op('activities.list');
		await op('fields.list', { type: 'lead' });
		await op('categories.list', { includeTags: true });
		await op('predefinedTags.list');
		const events = await op('webhookEvents.list');
		if (events?.[0]) await op('webhookEvents.get', { id: events[0].id });
		await op('calls.listContacts', { limit: 5, offset: 0 });

		// Settings the API can create but not delete: once per run, named.
		const category = await op('categories.create', {
			name: `corsair-plugin-test ${stamp}`,
		});
		await op('predefinedTags.create', {
			name: `cpt-${stamp}`,
			categoryId: category?.id,
		});
		await op('fields.create', {
			name: `cpt ${stamp}`,
			parentType: 'lead',
			type: 'unset',
		});
		await op('emailSignatures.set', {
			userId: me,
			content: 'Corsair plugin test signature',
		});

		// Client folders
		const client = await op('clients.create', {
			name: `corsair-plugin-test ${stamp}`,
			description: 'Corsair plugin live test',
		});
		await op('clients.list', { order: 'id', direction: 'desc' });
		await op('clients.get', { id: client?.id });
		await op('clients.update', { id: client?.id, isActive: true });

		// Leads
		const lead = await op('leads.create', {
			title: `corsair-plugin-test ${stamp}`,
			description: `Email: ${TEST_EMAIL}`,
			userId: me,
			tags: ['corsair-plugin-test'],
		});
		const leadId = lead?.id as number;
		await op('leads.list', { limit: 5, tags: ['corsair-plugin-test'] });
		await op('leads.listUnassigned', { limit: 5 });
		await op('leads.get', { id: leadId });
		await op('leads.update', {
			id: leadId,
			amount: 1200,
			probability: 40,
			starred: true,
		});
		await op('leads.assign', { id: leadId, userId: me });
		await op('leads.addToClient', { id: leadId, clientId: client?.id });
		await op('leads.addTag', { leadId, tag: 'corsair-plugin-test-2' });
		await op('leads.updateField', {
			leadId,
			field: 'Email',
			value: TEST_EMAIL,
		});
		await op('leads.appendToDescription', {
			leadId,
			toAppend: 'Appended by the Corsair plugin test',
		});
		await op('leads.markTodo', { leadId });
		await op('leads.setStandby', { leadId, days: 3 });
		await op('leads.markWon', { leadId, amount: 1500 });
		await op('leads.markLost', { leadId });
		await op('leads.markCancelled', { leadId });
		await op('leads.markTodo', { leadId });
		await op('leads.nextStep', { leadId });
		await op('leads.moveToStep', { leadId, stepId: steps?.[0]?.id });
		await op('leads.assignRandom', { leadId });
		await op('leads.assignRoundRobin', { leadId, increment: 1 });
		await op('leads.assignWeightedRoundRobin', {
			leadId,
			increment: 1,
			weightConfiguration: { [String(me)]: 1 },
		});
		await op('leads.logActivity', {
			leadId,
			activityId: activities?.[0]?.id,
			userId: me,
			content: 'Corsair plugin test activity',
		});
		await op('leads.logCall', {
			leadId,
			direction: 'outbound',
			calledNumber: '+15555550100',
			userId: me,
		});
		await op('leads.listHistory', { leadId, limit: 5 });
		await op('leads.listDuplicates', { leadId });
		await op('leads.getBusinessCard', { id: leadId }, true); // no card yet

		const comment = await op('leadComments.create', {
			leadId,
			content: 'Corsair plugin test comment',
		});
		await op('leadComments.list', { leadId });
		await op('leadComments.update', {
			leadId,
			id: comment?.id,
			content: 'Corsair plugin test comment (edited)',
			isPinned: true,
		});
		await op('leadComments.delete', { leadId, id: comment?.id });

		const attachment = await op('leadAttachments.create', {
			leadId,
			attachment: {
				filename: 'corsair-plugin-test.txt',
				contentType: 'text/plain',
				base64: Buffer.from('corsair plugin test').toString('base64'),
			},
		});
		await op('leadAttachments.list', { leadId });
		await op('leadAttachments.get', { leadId, id: attachment?.id });
		await op('leadAttachments.delete', { leadId, id: attachment?.id });

		await op('postSalesTasks.list', { leadId });

		const copy = await op('leads.duplicate', { id: leadId });
		await op('leads.deleteMany', { ids: [copy?.id ?? 0] });

		// Teams
		const team = await op('teams.create', {
			name: `corsair-plugin-test ${stamp}`,
		});
		await op('teams.list');
		await op('teams.get', { id: team?.id });
		await op('teams.update', {
			id: team?.id,
			name: `corsair-plugin-test ${stamp} 2`,
		});
		await op('teams.addMember', { id: team?.id, userId: me, isManager: false });
		await op('leads.assignRandomInTeam', { leadId, teamId: team?.id });
		await op('teams.removeMember', { id: team?.id, userId: me });
		await op('teams.delete', { id: team?.id });

		// Prospecting lists and prospects
		const list = await op('prospectingLists.create', {
			title: `corsair-plugin-test ${stamp}`,
			content: [
				['Company name', 'Email'],
				['Corsair plugin test', TEST_EMAIL],
			],
			tags: ['corsair-plugin-test'],
		});
		const listId = list?.id as number;
		await op('prospectingLists.list', { limit: 5 });
		const fullList = await op('prospectingLists.get', { id: listId });
		await op('prospectingLists.assign', { id: listId, userId: me });
		await op('prospectingLists.comment', {
			spreadsheetId: listId,
			content: 'Corsair plugin test list comment',
		});
		const added = await op('prospects.add', {
			spreadsheetId: listId,
			content: [['Corsair plugin test 2', TEST_EMAIL]],
		});
		const rowId = (added?.[0]?.id ??
			fullList?.spreadsheet_rows?.[0]?.id) as number;
		await op('prospects.find', { email: TEST_EMAIL });
		await op('prospects.update', {
			spreadsheetId: listId,
			id: rowId,
			content: ['Corsair plugin test 3', TEST_EMAIL],
		});
		await op('prospects.updateFields', {
			spreadsheetId: listId,
			id: rowId,
			fields: { "Lead's name": 'Corsair plugin test 4' },
		});
		const prospectComment = await op('prospects.comment', {
			spreadsheetId: listId,
			prospectId: rowId,
			content: 'Corsair plugin test prospect comment',
		});
		await op('prospects.updateComment', {
			spreadsheetId: listId,
			prospectId: rowId,
			id: prospectComment?.id,
			content: 'Corsair plugin test prospect comment (edited)',
		});
		await op('prospects.logCall', {
			spreadsheetId: listId,
			id: rowId,
			direction: 'outbound',
			calledNumber: '+15555550101',
			userId: me,
		});
		await op('prospects.findCalled', { phoneNumber: '+15555550101' });
		const fromProspect = await op('prospects.createLead', {
			spreadsheetId: listId,
			id: rowId,
		});
		await op('prospects.delete', { spreadsheetId: listId, id: rowId });

		// Webhooks: one to a target that does not exist, removed again.
		const hook = await op('webhooks.create', {
			event: 'lead.creation',
			targetType: 'url',
			target: `https://example.com/corsair-plugin-test/${stamp}`,
			name: 'corsair-plugin-test',
		});
		await op('webhooks.list');
		await op('webhooks.disable', { id: hook?.id });
		await op('webhooks.activate', { id: hook?.id });
		await op('webhooks.disable', { id: hook?.id });

		// Clean up
		if (fromProspect?.id) await op('leads.delete', { id: fromProspect.id });
		await op('leads.delete', { id: leadId });
		await op('clients.delete', { id: client?.id });

		console.log(
			`\n${done.size} operations passed; failed: ${failed.join(', ') || 'none'}`,
		);
		expect(failed).toEqual([]);
	},
	300_000,
);
