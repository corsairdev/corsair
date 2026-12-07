import type { RawWebhookRequest, WebhookTenantMatch } from 'corsair/core';
import { asRecord, firstString, readBodyRecord } from 'corsair/core';

export function matchShipdayTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = readBodyRecord(request);
	if (!body) return null;

	const companyId = firstString([asRecord(body.company)?.id, body.companyId]);
	if (!companyId) return null;

	return { linkType: 'company_id', externalId: companyId };
}
