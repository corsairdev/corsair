# @corsair-dev/companieshouse

Search the UK company register and retrieve company profiles, officers, filing histories, charges, and people with significant control.

## Install

```bash
pnpm add @corsair-dev/companieshouse
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `charges.get` | `companieshouse.api.charges.get` | `read` | Read one registered charge against a company. |
| `charges.list` | `companieshouse.api.charges.list` | `read` | List the charges registered against a company. |
| `companies.exemptions` | `companieshouse.api.companies.exemptions` | `read` | Read the exemptions recorded against a company. |
| `companies.get` | `companieshouse.api.companies.get` | `read` | Get the company profile for a registration number. |
| `companies.insolvency` | `companieshouse.api.companies.insolvency` | `read` | Read insolvency cases recorded against a company. |
| `companies.registeredOffice` | `companieshouse.api.companies.registeredOffice` | `read` | Get the current registered office address. |
| `companies.registers` | `companieshouse.api.companies.registers` | `read` | Find out where a company keeps its statutory registers. |
| `companies.ukEstablishments` | `companieshouse.api.companies.ukEstablishments` | `read` | List the UK establishments of an overseas company. |
| `controllers.corporate` | `companieshouse.api.controllers.corporate` | `read` | Get details of a corporate entity with significant control notification. |
| `controllers.corporateBeneficialOwner` | `companieshouse.api.controllers.corporateBeneficialOwner` | `read` | Get details of the corporate entity beneficial owner notification. |
| `controllers.getStatement` | `companieshouse.api.controllers.getStatement` | `read` | Get details of a person with significant control statement. |
| `controllers.individual` | `companieshouse.api.controllers.individual` | `read` | Get details of the individual person with significant control notification. |
| `controllers.individualBeneficialOwner` | `companieshouse.api.controllers.individualBeneficialOwner` | `read` | Get details of an individual beneficial owner notification. |
| `controllers.legalPerson` | `companieshouse.api.controllers.legalPerson` | `read` | Get details of the legal person with significant control notification. |
| `controllers.legalPersonBeneficialOwner` | `companieshouse.api.controllers.legalPersonBeneficialOwner` | `read` | Get details of the legal person beneficial owner notification. |
| `controllers.list` | `companieshouse.api.controllers.list` | `read` | List of all persons with significant control (not statements). |
| `controllers.notifications` | `companieshouse.api.controllers.notifications` | `read` | List of all notifications of a specific person with significant control. |
| `controllers.protected` | `companieshouse.api.controllers.protected` | `read` | Get details of a super secure person with significant control. |
| `controllers.protectedBeneficialOwner` | `companieshouse.api.controllers.protectedBeneficialOwner` | `read` | Get details of a super secure beneficial owner. |
| `controllers.statements` | `companieshouse.api.controllers.statements` | `read` | List of all persons with significant control statements. |
| `disqualifications.corporate` | `companieshouse.api.disqualifications.corporate` | `read` | Get a corporate officer's disqualifications. |
| `disqualifications.individual` | `companieshouse.api.disqualifications.individual` | `read` | Get a natural officer's disqualifications. |
| `filings.get` | `companieshouse.api.filings.get` | `read` | Get the filing history entry for a transaction. |
| `filings.list` | `companieshouse.api.filings.list` | `read` | List filings for a company in register order. |
| `officers.appointments` | `companieshouse.api.officers.appointments` | `read` | List the company appointments held by an officer. |
| `officers.get` | `companieshouse.api.officers.get` | `read` | Read one officer appointment at a company. |
| `officers.list` | `companieshouse.api.officers.list` | `read` | List a company’s registered officers. |
| `search.advancedCompanies` | `companieshouse.api.search.advancedCompanies` | `read` | Find companies by name, status, location and incorporation dates. |
| `search.all` | `companieshouse.api.search.all` | `read` | Search companies, officers and disqualified officers together. |
| `search.alphabeticalCompanies` | `companieshouse.api.search.alphabeticalCompanies` | `read` | Browse company names in alphabetical order around a search term. |
| `search.companies` | `companieshouse.api.search.companies` | `read` | Search the register by company name or number. |
| `search.disqualifiedOfficers` | `companieshouse.api.search.disqualifiedOfficers` | `read` | Find officers on the disqualified officers register. |
| `search.dissolvedCompanies` | `companieshouse.api.search.dissolvedCompanies` | `read` | Search the dissolved companies register. |
| `search.officers` | `companieshouse.api.search.officers` | `read` | Search for registered company officers by name. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/companieshouse

## License

Apache-2.0
