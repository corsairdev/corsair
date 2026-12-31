import { loadRates } from '@/components/site/pricing/load-rates';
import { meta } from '@/components/site/shell/edition';
import { Guide, guides } from '../guide';
import { toolPrices } from '../prices';

export const metadata = meta(
	'/paid-tools/people',
	'Corsair People · Find employees and work emails',
	guides.people.lead,
);
export default async function People() {
	const { cost, did, stamp } = toolPrices(await loadRates(), 'Corsair People');
	const one = cost('people.enrich');
	return (
		<Guide
			tool="people"
			price={
				one
					? one + ' for each person or email it finds. A miss is free.'
					: 'You pay for each person or email it finds. A miss is free.'
			}
			result={{
				title: 'Who leads engineering?',
				lead: 'Finding a person and finding their email are two lookups. Check the names first, then pay for the emails you need.',
				stamp,
				examples: [
					{
						name: 'Names and roles',
						calls: [
							{
								call: 'companies.listEmployees',
								did: did(
									'Find two engineering leads',
									cost('companies.listEmployees', { records: 2 }),
								),
							},
						],
						rows: [
							['Mira Chen', 'Head of Engineering at Northpine'],
							['Jules Park', 'Engineering Director at Northpine'],
						],
					},
					{
						name: 'Work emails too',
						calls: [
							{
								call: 'companies.listEmployees',
								did: did(
									'Find five people',
									cost('companies.listEmployees', { records: 5 }),
								),
							},
							{
								call: 'people.findWorkEmail',
								did: did(
									'Look up five emails, find three',
									cost('people.findWorkEmail', { calls: 3 }),
								),
							},
						],
						rows: [
							[
								'Three emails found',
								'mira@northpine.example, jules@northpine.example and theo@northpine.example',
							],
							['Two not found', 'No work email on record. These cost nothing.'],
						],
					},
					{
						name: 'Who is this?',
						calls: [
							{
								call: 'people.findByEmail',
								did: did('Look up one email', cost('people.findByEmail')),
							},
						],
						rows: [
							['Name', 'Mira Chen'],
							['Role', 'Head of Engineering at Northpine since 2024'],
							['Before that', 'Staff engineer at Desk Notes'],
						],
					},
				],
			}}
			prompts={[
				{
					title: 'Start with a company',
					text: 'Use Corsair People to find up to two engineering leads at [company LinkedIn URL]. Return names, job titles and profile links. Stop before looking up emails.',
					note: 'Check that the profiles belong to the right company. You can add a country or a job level.',
				},
				{
					title: 'From profile to work email',
					text: 'Use Corsair People to look up the work email for [person’s LinkedIn URL]. If there’s no match, leave it blank. Don’t guess the address.',
					note: 'Check the employer before you use the address.',
				},
				{
					title: 'From email to profile',
					text: 'Use Corsair People to identify the person behind [work email]. Show their name and company if available. Flag any missing details.',
					note: 'Check the match before you update a contact.',
				},
			]}
			facts={[
				[
					'It finds people at a company',
					'Give it the company’s LinkedIn page. Filter by job level, job function and country.',
				],
				[
					'It finds a work email',
					'Give it a LinkedIn profile. Some people have no work email on record.',
				],
				[
					'It can’t search by name alone',
					'Start from a company page, a LinkedIn profile or a full email address.',
				],
				[
					'You choose how many',
					'One page has 50 people at most. Say how many you want, because you pay for each one.',
				],
			]}
			questions={[
				[
					'Why did a company search return no one?',
					'Open the LinkedIn URL and check the company name. A wrong URL can return an empty list without an error. Try removing the location or seniority filter next.',
				],
				[
					'Do I need an API key?',
					'No. Use Corsair People from your connected agent. The lookups use your Corsair balance.',
				],
				[
					'Can I always get a work email?',
					'No. A profile can match even when no work email is available. Keep the profile link and leave the email blank.',
				],
			]}
		/>
	);
}
