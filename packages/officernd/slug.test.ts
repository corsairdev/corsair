import { slug } from './slug';

test.each([
	['my-space', 'my-space'],
	['  my-space ', 'my-space'],
	['https://app.officernd.com/my-space/dashboard?tab=1#a', 'my-space'],
	['app.officernd.com/my-space', 'my-space'],
	[
		'https://app.officernd.com/api/v2/organizations/my-space/members',
		'my-space',
	],
	['https://my-space.officernd.com/home', 'my-space'],
])('reads %s', (value, name) => {
	expect(slug(value)).toBe(name);
});

test.each([
	'',
	'..',
	'a/b',
	'a b',
	'https://app.officernd.com',
	'https://example.com/my-space',
	'https://officernd.com.example.com/a',
])('refuses %s', (value) => {
	expect(slug(value)).toBeUndefined();
});
