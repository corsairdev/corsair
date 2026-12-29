# @corsair-dev/anymailfinder

Find verified work emails from a name and company, a company domain, a role or a LinkedIn URL, verify emails, look up the person behind an email, and run bulk and GeoLead searches through the Anymail Finder API.

## Install

```bash
pnpm add @corsair-dev/anymailfinder
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCredits` | `anymailfinder.api.account.getCredits` | `read` | Read the credits left on the account and the email of the account that owns the key. Free. |
| `bulkSearches.create` | `anymailfinder.api.bulkSearches.create` | `read` | Start a bulk search over a table of up to 100,000 rows. The columns mapped decide the search: names with a company (or a LinkedIn URL) find people, a domain or company with decision_maker_category finds decision makers, a domain or company alone finds company emails, and an email column alone verifies emails. Free to start; credits are charged when the results are first downloaded, up to 2 a row: at worst 200,000 credits for 100,000 decision-maker rows. bulkSearches.get shows the amount first. Follow it with bulkSearches.get. Anymail Finder keeps the search and its results in the account for good. |
| `bulkSearches.download` | `anymailfinder.api.bulkSearches.download` | `read` | Download the results of a completed bulk search as JSON rows. The first full download charges per row with a valid email (1 credit for person, company and LinkedIn searches, 2 for decision makers); later downloads are free, and preview_only "true" is a free preview without the paid data. |
| `bulkSearches.get` | `anymailfinder.api.bulkSearches.get` | `read` | Read a bulk search's status (queued, running, paused, completed, failed), row counts (valid, not found, failed) and the credits its download will need. Free. |
| `emails.findCompany` | `anymailfinder.api.emails.findCompany` | `read` | Find up to 20 verified emails at a company from its domain or name, all emails or only generic or personal ones. Costs 1 credit for the whole search only when a verified email is returned; a repeat within 30 days is free. |
| `emails.findDecisionMaker` | `anymailfinder.api.emails.findDecisionMaker` | `read` | Find the decision maker in a role (ceo, sales, marketing, hr and more) at a company and their verified email, name, job title and LinkedIn URL. Costs 2 credits only when a verified email is returned; a repeat finding the same person within 30 days is free. |
| `emails.findPerson` | `anymailfinder.api.emails.findPerson` | `read` | Find one person's verified work email from their name and company (domain or company name), or from their LinkedIn profile URL. Costs 1 credit only when a verified email is returned; a miss, a blacklisted result and a repeat within 30 days are free. Answers in 5-15 seconds, longer when the company's mail server is slow. |
| `emails.reportBad` | `anymailfinder.api.emails.reportBad` | `write` | Report an email Anymail Finder returned as valid that bounced, with the reason and the bounce message. Anymail Finder reviews it and may refund the credit. Free. |
| `emails.reverseLookup` | `anymailfinder.api.emails.reverseLookup` | `read` | Find the person behind an email: LinkedIn profile URL, name, job title and company. Costs 2 credits when the person is found; a repeat within 30 days is free. |
| `emails.verify` | `anymailfinder.api.emails.verify` | `read` | Verify one email address: valid (deliverable), risky (inconclusive, may bounce) or invalid, catch-all domains included. Costs 0.2 credits whatever the result; a repeat within 30 days is free. |
| `geoLeads.create` | `anymailfinder.api.geoLeads.create` | `read` | Start a GeoLead search: find businesses matching a query (e.g. "restaurants") within 1-25 km of a point, then their company and decision-maker emails. Free to start; credits are charged when the results are first downloaded. Follow it with geoLeads.get. Anymail Finder keeps the search and its results in the account for good. |
| `geoLeads.download` | `anymailfinder.api.geoLeads.download` | `read` | Download the results of a completed GeoLead search as JSON rows. The first full download charges per row: 1 credit with only company emails, 2 with decision-maker emails; rows without an email are free, and preview_only "true" is a free preview. |
| `geoLeads.get` | `anymailfinder.api.geoLeads.get` | `read` | Read a GeoLead search's status (extraction_queued, extraction_running, queued, running, paused, completed, failed), row counts and the credits its download will need. Free. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/anymailfinder

## License

Apache-2.0
