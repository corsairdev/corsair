import {
	countActions,
	orderCapabilityGroups,
	triggerLabel,
} from '@/lib/integration-capabilities';
import type { IntegrationCapabilityGroup } from '@/lib/integration-page.types';

// All but the largest APIs fit. Those link to the SDK reference for the rest,
// so a page never sends thousands of rows to someone who came for the setup.
export const MAX_OPERATIONS = 300;

// The groups take turns, so one huge resource can't push the others out.
function share(groups: IntegrationCapabilityGroup[], limit: number) {
	const rows = groups.map(() => 0);
	let left = Math.min(limit, countActions(groups));
	for (let turn = 1; left > 0; turn++)
		groups.forEach(({ actions }, i) => {
			if (left === 0 || actions.length < turn) return;
			rows[i] = turn;
			left -= 1;
		});
	return groups.flatMap((group, i) =>
		rows[i]
			? {
					...group,
					actions: group.actions.slice(0, rows[i]),
					size: group.actions.length,
				}
			: [],
	);
}

/** The operations and events an app page lists, the featured ones first. */
export function opIndex(
	operations: IntegrationCapabilityGroup[],
	triggers: IntegrationCapabilityGroup[],
	featured: readonly string[] = [],
) {
	const listed = share(
		orderCapabilityGroups(operations, featured),
		MAX_OPERATIONS,
	);
	const events = orderCapabilityGroups(triggers).map((group) => ({
		...group,
		resourceLabel: triggerLabel(group.resourceLabel, 'events'),
		actions: group.actions.map((event) => ({
			...event,
			label: triggerLabel(group.resourceLabel, event.label),
		})),
		size: group.actions.length,
	}));
	return { operations: listed, events };
}
