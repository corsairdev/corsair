import { GithubIssue } from './database';

describe('github issue row', () => {
	const base = { id: 1, number: 1, state: 'open', title: 'T' };

	it('keeps pullRequest so PR mirrors can be told apart', () => {
		const pullRequest = { url: 'https://api.github.com/pulls/1' };
		expect(GithubIssue.parse({ ...base, pullRequest }).pullRequest).toEqual(
			pullRequest,
		);
	});

	it('has no pullRequest for a plain issue', () => {
		expect(GithubIssue.parse(base).pullRequest).toBeUndefined();
	});
});
