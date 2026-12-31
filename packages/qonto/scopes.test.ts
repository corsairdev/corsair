import { qonto } from './index';

it('asks for scopes that move money only when they are named', () => {
	const scopes = (extraScopes?: string[]) =>
		qonto({ extraScopes }).oauthConfig?.scopes ?? [];
	expect(scopes()).toContain('organization.read');
	expect(scopes()).not.toContain('payment.write');
	expect(scopes(['payment.write', 'webhook'])).toEqual([
		...scopes(),
		'payment.write',
	]);
});
