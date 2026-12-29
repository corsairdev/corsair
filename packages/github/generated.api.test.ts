import 'dotenv/config';
import { RepositoriesEndpoints } from './endpoints';
import { githubGeneratedEndpointsNested as api } from './endpoints/generated/catalog';
import type { GithubContext } from './index';

/**
 * Live reads of the generated operations against public repositories. Writes
 * run only with GITHUB_LIVE_WRITES=1 and TEST_GITHUB_OWNER/TEST_GITHUB_REPO
 * naming a throwaway repository the token can push to.
 */
const token = process.env.GITHUB_TOKEN;
if (!token)
	console.warn('GitHub generated live tests skipped: GITHUB_TOKEN is missing.');
const live = token ? describe : describe.skip;
const owner = 'octocat';
const repo = 'Hello-World';

live('GitHub generated operations (live reads)', () => {
	const ctx = { key: token, db: {} } as GithubContext;

	it('lists a pull request’s files and commits, and checks the merge', async () => {
		const files = await api.pullRequests.listFiles(ctx, {
			owner,
			repo,
			pull_number: 1,
			per_page: 5,
		});
		expect(Array.isArray(files)).toBe(true);
		expect(typeof files[0]?.filename).toBe('string');
		const commits = await api.pullRequests.listCommits(ctx, {
			owner,
			repo,
			pull_number: '1',
		});
		expect(typeof commits[0]?.sha).toBe('string');
		const merged = await api.pullRequests.checkIfMerged(ctx, {
			owner,
			repo,
			pull_number: 1,
		});
		expect(merged).toEqual({ result: false });
	});

	it('reads a branch, a ref with a slash, a commit and a comparison', async () => {
		const branch = await api.repositories.getBranch(ctx, {
			owner,
			repo,
			branch: 'master',
		});
		expect(branch.name).toBe('master');
		const ref = await api.git.getRef(ctx, { owner, repo, ref: 'heads/master' });
		expect(ref.ref).toBe('refs/heads/master');
		const sha = ref.object?.sha ?? '';
		const commit = await api.repositories.getCommit(ctx, {
			owner,
			repo,
			ref: sha,
		});
		expect(commit.sha).toBe(sha);
		const compare = await api.repositories.compareCommits(ctx, {
			owner,
			repo,
			basehead: 'master...test',
		});
		expect(typeof compare.status).toBe('string');
	});

	it('lists labels and artifacts, and reads the rate limit', async () => {
		const labels = await api.issues.listLabelsForRepo(ctx, {
			owner,
			repo,
			per_page: 3,
		});
		expect(Array.isArray(labels)).toBe(true);
		const runs = await api.actions.listArtifactsForRepo(ctx, {
			owner: 'corsairdev',
			repo: 'corsair',
			per_page: 1,
		});
		expect(typeof runs.total_count).toBe('number');
		const limit = await api.rateLimit.get(ctx, {});
		expect(typeof limit.resources?.core?.remaining).toBe('number');
	});

	it('renders Markdown as text and returns the Zen line', async () => {
		const html = await api.markdown.render(ctx, { text: '**bold**' });
		expect(html.text).toContain('<strong>bold</strong>');
		const raw = await api.markdown.renderRaw(ctx, { text: '# Title' });
		expect(raw.text).toContain('Title');
		const zen = await api.meta.getZen(ctx, {});
		expect(zen.text?.length).toBeGreaterThan(0);
	});

	it('answers a 204/404 check with true or false', async () => {
		const follows = await api.users.checkFollowingForUser(ctx, {
			username: 'octocat',
			target_user: 'torvalds',
		});
		expect(typeof follows.result).toBe('boolean');
	});

	it('downloads an archive behind a redirect as a file', async () => {
		const archive = await api.repositories.downloadTarballArchive(ctx, {
			owner,
			repo,
			ref: 'master',
		});
		expect(archive.byteLength).toBeGreaterThan(0);
		expect(archive.contentType).toMatch(/gzip|tar|octet/);
	});

	it('refuses a path value that climbs out of its route', async () => {
		await expect(
			api.repositories.getBranch(ctx, { owner, repo: '..', branch: 'x' }),
		).rejects.toThrow('Invalid GitHub path value');
	});
});

const writes =
	token &&
	process.env.GITHUB_LIVE_WRITES === '1' &&
	process.env.TEST_GITHUB_OWNER &&
	process.env.TEST_GITHUB_REPO
		? describe
		: describe.skip;

writes('GitHub generated operations (live writes)', () => {
	const ctx = { key: token, db: {} } as GithubContext;
	const target = {
		owner: process.env.TEST_GITHUB_OWNER ?? '',
		repo: process.env.TEST_GITHUB_REPO ?? '',
	};

	it('branches, commits, opens, labels, comments, updates and merges a pull request', async () => {
		const stamp = Date.now().toString(36);
		const branch = `corsair-live-${stamp}`;
		const label = `corsair-live-${stamp}`;
		const path = `live/${stamp}.md`;
		// repositories.get is hand-written (camelCase): it gives the default branch.
		const repository = await RepositoriesEndpoints.get(ctx, target);
		const base = repository.defaultBranch ?? 'main';
		const main = await api.git.getRef(ctx, { ...target, ref: `heads/${base}` });
		await api.git.createRef(ctx, {
			...target,
			ref: `refs/heads/${branch}`,
			sha: main.object?.sha ?? '',
		});
		try {
			const file = await api.repositories.createOrUpdateFileContents(ctx, {
				...target,
				path,
				message: `Live test ${stamp}`,
				content: Buffer.from(`# Live test ${stamp}\n`).toString('base64'),
				branch,
			});
			const commitSha = file.commit?.sha ?? '';
			expect(commitSha).toMatch(/^[0-9a-f]{40}$/);

			const pr = await api.pullRequests.create(ctx, {
				...target,
				title: `Live test ${stamp}`,
				head: branch,
				base,
				body: 'Opened by the GitHub plugin live suite.',
			});
			const pull_number = pr.number ?? 0;
			expect(pull_number).toBeGreaterThan(0);

			const labels = await api.issues.addLabels(ctx, {
				...target,
				issue_number: pull_number,
				labels: [label],
			});
			expect(labels.map((entry) => entry?.name)).toContain(label);
			await api.issues.removeLabel(ctx, {
				...target,
				issue_number: pull_number,
				name: label,
			});

			const comment = await api.pullRequests.createReviewComment(ctx, {
				...target,
				pull_number,
				commit_id: commitSha,
				path,
				line: 1,
				side: 'RIGHT',
				body: 'Review comment from the live suite.',
			});
			expect(comment.path).toBe(path);

			// The author can't be asked to review: GitHub's reason comes back.
			await expect(
				api.pullRequests.requestReviewers(ctx, {
					...target,
					pull_number,
					reviewers: [pr.user?.login ?? ''],
				}),
			).rejects.toThrow(/GitHub 422/);
			await expect(
				api.pullRequests.requestReviewers(ctx, { ...target, pull_number }),
			).rejects.toThrow('Give reviewers or team_reviewers');

			const updated = await api.pullRequests.update(ctx, {
				...target,
				pull_number,
				title: `Live test ${stamp} (updated)`,
			});
			expect(updated.title).toContain('(updated)');

			const merged = await api.pullRequests.merge(ctx, {
				...target,
				pull_number,
				merge_method: 'squash',
			});
			expect(merged.merged).toBe(true);
			expect(
				await api.pullRequests.checkIfMerged(ctx, { ...target, pull_number }),
			).toEqual({ result: true });
		} finally {
			await api.git
				.deleteRef(ctx, { ...target, ref: `heads/${branch}` })
				.catch(() => undefined);
			await api.issues
				.deleteLabel(ctx, { ...target, name: label })
				.catch(() => undefined);
		}
	});
});
