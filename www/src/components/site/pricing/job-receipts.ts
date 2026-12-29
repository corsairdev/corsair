import { costExamples, peopleExample } from './examples';
import type { Receipt } from './jobs';
import type { Rates } from './rates';
import { usd } from './rates';

// Three jobs that mix paid calls with calls to your own apps, which are free.
export function jobReceipts(data: Rates): Receipt[] {
	if (data.snapshot) return [];
	const price = (credits: number) => usd(credits, data.creditsPerUsd);
	const cost = (name: string) =>
		costExamples(data).find((job) => job.name === name)?.total;
	const search = cost('Brave Search');
	const pages = cost('Reducto');
	const audio = cost('Deepgram');
	const people = peopleExample(data);
	const jobs: Receipt[] = [];
	if (search && pages)
		jobs.push({
			name: 'Read a report',
			calls: [
				{
					app: 'bravesearch',
					call: 'web.search',
					did: 'Find the report · ' + price(search),
				},
				{
					app: 'reducto',
					call: 'parse.parse',
					did: 'Read its 12 pages · ' + price(pages),
				},
				{
					app: 'slack',
					call: 'messages.post',
					did: 'Post the summary · Free',
				},
			],
			total: price(search + pages),
		});
	if (people)
		jobs.push({
			name: 'Find five contacts',
			calls: [
				{
					app: 'corsairpeople',
					call: 'companies.listEmployees',
					did: 'Find 5 people · ' + price(people.list),
				},
				{
					app: 'corsairpeople',
					call: 'people.findWorkEmail',
					did: 'Find 3 work emails, miss 2 · ' + price(people.emails),
				},
				{
					app: 'hubspot',
					call: 'contacts.create',
					did: 'Save the contacts · Free',
				},
			],
			total: price(people.total),
		});
	if (audio)
		jobs.push({
			name: 'Write up a call',
			calls: [
				{
					app: 'deepgram',
					call: 'media.transcribe',
					did: 'Write down 30 minutes · ' + price(audio),
				},
				{
					app: 'linear',
					call: 'issues.create',
					did: 'File the next steps · Free',
				},
			],
			total: price(audio),
		});
	return jobs;
}
