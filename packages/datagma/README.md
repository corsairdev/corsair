# @corsair-dev/datagma

Enrich companies and contacts, look up emails and phones, and check job changes with Datagma.

## Install

```bash
pnpm add @corsair-dev/datagma
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.findSiren` | `datagma.api.companies.findSiren` | `read` | Find the French SIREN company identifier using its domain, name or LinkedIn identifier. Datagma does not document a fixed price for this lookup. |
| `companies.getFunding` | `datagma.api.companies.getFunding` | `read` | Look up funding data for one company domain. Datagma does not document a fixed price for this lookup. |
| `companies.getTechStack` | `datagma.api.companies.getTechStack` | `read` | Look up the technologies used by one domain. Datagma does not document a fixed price for this lookup. |
| `companies.getTraffic` | `datagma.api.companies.getTraffic` | `read` | Look up website traffic data for one domain. Datagma does not document a fixed price for this lookup. |
| `credits.get` | `datagma.api.credits.get` | `read` | Read the account’s credit balance and plan. This lookup is free. The API credential returned by the provider is removed. |
| `emails.findWork` | `datagma.api.emails.findWork` | `read` | Find a professional email from the person’s name and company name, domain, or LinkedIn company URL. A verified email costs 1 credit. Unverified catch-all addresses are free. |
| `emails.resolve` | `datagma.api.emails.resolve` | `read` | Resolve a personal email address outside the EU. For a work email, use profiles.enrich. The price of this reverse lookup is not documented. |
| `people.checkJobChange` | `datagma.api.people.checkJobChange` | `read` | Check whether one person still works at the last known company. This beta works mainly in France, Spain, Italy, and Germany. Job title can disambiguate people with the same name. Datagma returns the credits charged in creditBurn. |
| `people.search` | `datagma.api.people.search` | `read` | Find up to 10 people at one company and filter by role. A matching page costs 10 credits. A page without matches costs 1 credit. |
| `phones.find` | `datagma.api.phones.find` | `read` | Find a verified mobile phone by profile URL or email. Each verified phone found costs 30 credits. No match is free. Datagma can also check whether the number is on WhatsApp. |
| `phones.findByName` | `datagma.api.phones.findByName` | `read` | Find a verified mobile by full name and company name. A verified match costs 30 credits at the advertised rate. No match is free. The vendor does not provide mobile numbers for people based in France. The public guide does not specify the response fields. |
| `phones.resolve` | `datagma.api.phones.resolve` | `read` | Look up one phone number using its country calling code and national number. The price of this reverse lookup is not documented. |
| `profiles.enrich` | `datagma.api.profiles.enrich` | `read` | Enrich one person or company from a profile URL, work email, company website, company name, or SIREN. For a name-based person lookup, put the company name or domain in data and send fullName or both firstName and lastName. A successful person match costs 2 credits, or 32 with one verified phone via phoneFull. Datagma does not publish charges for personFull, companyFull, companyPremium, or deepTraffic. |
| `social.resolveByEmail` | `datagma.api.social.resolveByEmail` | `read` | Find a social profile on X or Twitter from an email address. Datagma does not document a fixed price for this lookup. |
| `social.resolveByUsername` | `datagma.api.social.resolveByUsername` | `read` | Look up one X or Twitter profile by its case-sensitive user name. Datagma does not publish a fixed price for this lookup. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/datagma

## License

Apache-2.0
