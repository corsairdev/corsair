import { facebook } from './index';

describe('facebook OAuth scopes', () => {
	// Meta refuses the whole sign-in when one scope isn't a permission of the
	// app's use cases ("Invalid Scopes: publish_video", seen on Corsair's app on
	// 2026-12-15). Page videos post with pages_manage_posts.
	it('asks only for permissions Meta offers to Page apps', () => {
		expect(facebook().oauthConfig?.scopes).toEqual([
			'email',
			'pages_show_list',
			'pages_read_engagement',
			'pages_manage_posts',
			'pages_manage_metadata',
			'pages_manage_engagement',
			'pages_messaging',
			'pages_read_user_content',
			'business_management',
			'read_insights',
		]);
		expect(facebook().oauthConfig?.scopes).not.toContain('publish_video');
	});
});
