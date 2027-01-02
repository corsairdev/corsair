import { eq } from 'drizzle-orm';

import type { DB } from '@/db';
import {
	getLatestStatusesForIntegrations,
	isIntegrationActivelyClaimed,
} from '@/db/integration-status';
import type { IntegrationPhase } from '@/db/schema';
import { integrations } from '@/db/schema';

type ContributorIntegration = {
	id: string;
	name: string;
	slug: string;
	points: number;
	phase: IntegrationPhase;
};

export async function getContributorSummary(db: DB, userId: string) {
	const visibleRows = await db
		.select({
			id: integrations.id,
			name: integrations.name,
			slug: integrations.slug,
			points: integrations.points,
		})
		.from(integrations)
		.where(eq(integrations.show, true));

	const latestStatuses = await getLatestStatusesForIntegrations(
		db,
		visibleRows.map((row) => row.id),
	);

	const integrationsById = new Map(visibleRows.map((row) => [row.id, row]));

	const claims: ContributorIntegration[] = [];
	let completedPoints = 0;
	let pendingPoints = 0;

	for (const status of latestStatuses.values()) {
		if (
			status.userId !== userId ||
			!isIntegrationActivelyClaimed(status.phase)
		) {
			continue;
		}
		const integration = integrationsById.get(status.integrationId);
		if (!integration) continue;

		claims.push({ ...integration, phase: status.phase });
		if (status.phase === 'finished') completedPoints += integration.points;
		else pendingPoints += integration.points;
	}

	return {
		completedPoints,
		pendingPoints,
		totalPoints: completedPoints + pendingPoints,
		integrations: claims.sort((left, right) =>
			left.name.localeCompare(right.name),
		),
	};
}
