import { addKeys, envFile, install, keepKek, terminal } from './first-steps';
import * as source from './guide-code';
import { icons } from './icons';
import { docs, GuidePage } from './index';

const find = {
	app: 'github',
	call: 'db.issues.findById',
	did: 'Find the row',
};
const title = 'Close #458';

export function Dashboard() {
	return (
		<GuidePage
			slug="dashboards"
			what={{
				title: 'Clear the review queue.',
				label: 'What GitHub says',
				intro: (
					<>
						<p>
							An engineer opens the queue, checks the fix for #458 and closes
							the issue without leaving your app.
						</p>
						<p>
							The queue changes only after GitHub agrees. Pick a case to see
							what the engineer gets.
						</p>
					</>
				),
				cases: [
					{
						name: 'GitHub closes it',
						app: 'github',
						title,
						calls: [
							find,
							{
								app: 'github',
								call: 'issues.update',
								did: 'Close the issue',
							},
							{
								app: 'github',
								call: 'db.issues.search',
								did: 'Read the queue again',
							},
						],
						rows: [
							['In GitHub', '#458 is closed.'],
							['In your app', 'CSV export drops a row leaves the queue.'],
						],
					},
					{
						name: 'No permission',
						app: 'github',
						title,
						calls: [find],
						rows: [
							['In GitHub', 'Nothing. Your server sends no request.'],
							[
								'In your app',
								'#458 stays, with the message “Cannot close this issue”.',
							],
						],
					},
					{
						name: 'No reply',
						app: 'github',
						title,
						calls: [find],
						rows: [
							[
								'In GitHub',
								'You don’t know yet. Read the issue before you offer a retry.',
							],
							['In your app', '#458 stays, with the error beside it.'],
						],
					},
				],
			}}
			setup={{
				title: 'Load the issues.',
				lead: 'You need Node.js, the sqlite3 command and a GitHub repository to test with.',
				link: ['Full quick start', docs + '/quick-start'],
				steps: [
					install(),
					addKeys(keepKek),
					{
						title: 'Configure GitHub',
						body: 'Each organization in your product is a tenant with its own GitHub account.',
						file: 2,
					},
					{
						title: 'Connect an account',
						body: (
							<>
								Mount one route and send yourself to sign in.{' '}
								<a href="/developers#connect">See the two files</a>. The account
								needs write access to issues.
							</>
						),
					},
					{
						title: 'Load every issue once',
						body: 'Call sync(orgId). It reads closed issues too, so an issue closed in GitHub leaves your queue.',
						file: 3,
					},
				],
				files: [
					terminal(source.installGithub),
					envFile(source.env),
					{
						name: 'corsair.ts',
						file: 'corsair.ts',
						line: 'One app and your own database.',
						code: source.configureGithub,
					},
					{
						name: 'sync.ts',
						file: 'sync.ts',
						line: 'Replace acme/app with your repository.',
						code: source.syncIssues,
					},
				],
			}}
			code={{
				id: 'example',
				title: 'Close an issue on the server.',
				lead: 'One file gives your page two functions: read the queue and close an issue.',
				link: ['Database docs', docs + '/concepts/database'],
				files: [
					{
						name: 'issues.ts',
						file: 'issues.ts',
						line: 'Replace acme/app at the top. Take orgId from the signed-in session.',
						code: source.queue,
						parts: [
							{
								title: 'Read the open issues',
								body: 'It reads your database, skips pull requests and stops at 50 issues. The page doesn’t wait for GitHub.',
								icon: icons.list,
								lit: ['async function openIssues()', 13],
							},
							{
								title: 'Check again on the server',
								body: 'The repository, the state and the person’s permission must all be right. You pass in canClose to check the person.',
								icon: icons.check,
								lit: ['const row = await issues.findById', 6],
							},
							{
								title: 'Ask GitHub first',
								body: 'Nothing changes in your copy until GitHub accepts the close.',
								icon: icons.send,
								lit: ['const closed = await', 3],
							},
							{
								title: 'Save, then read again',
								body: 'If the save fails, it repeats the save. It doesn’t close the issue twice.',
								icon: icons.save,
								lit: ['// GitHub confirmed', 4],
							},
						],
					},
				],
			}}
			test={{
				title: 'Test the queue and the button.',
				lead: 'Use one open test issue. In this guide it is #458.',
				steps: [
					{
						title: 'Print the queue',
						body: 'Expect your open issues with a row ID in front of each one, and no pull requests.',
						file: 0,
					},
					{
						title: 'Close one from your page',
						body: 'Call close(row.id) from the button. Disable it and show “Closing…” until the request ends. Expect the row to leave, and the issue to be closed in GitHub.',
					},
					{
						title: 'Try it without permission',
						body: 'Make canClose return false. Expect “Cannot close this issue” and no request to GitHub.',
					},
					{
						title: 'Try a row from another repository',
						body: 'Pass the row ID of an issue in acme/other. Expect the same error and no request.',
					},
				],
				files: [
					{
						name: 'try.mts',
						file: 'try.mts',
						line: 'It prints the queue. It changes nothing.',
						code: source.tryQueue,
					},
				],
				expect: {
					title: 'What a correct run gives',
					rows: [
						['The queue', '#458 CSV export drops a row'],
						['50 open pull requests before it', 'Still only #458'],
						['Another repository, or no permission', 'Cannot close this issue'],
					],
				},
			}}
			limits={{
				title: 'Know this before you ship it.',
				lead: 'Six things the sample leaves to you.',
				facts: [
					[
						'50 issues at most',
						'openIssues stops at 50. Add pages if your queue is longer.',
					],
					[
						'One repository',
						'The owner and the name are fixed at the top of issues.ts.',
					],
					[
						'Changes made in GitHub',
						'Someone can close an issue there. Subscribe to webhooks, and sync on a timer too.',
					],
					[
						'Pages can move',
						'An issue that changes while sync runs can land on another page. Test with a repository that is quiet.',
					],
					[
						'Only the save fails',
						'GitHub has already closed the issue. Repeat the save with the same response.',
					],
					[
						'GitHub doesn’t reply',
						'Keep the row and show the error. Read the issue from GitHub before you offer a retry.',
					],
				],
			}}
			next={{
				title: 'Build the next one.',
				lead: 'The setup stays the same. Only the code in the middle changes.',
				link: ['Dashboard docs', docs + '/use-cases/dashboards'],
			}}
		/>
	);
}
