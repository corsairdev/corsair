---
name: people
description: Use when reading or writing people and companies in a Corsair repo's people/ and people/companies/ folders.
---

# People and companies

One file per person in `people/`, named for who it is: `people/jane-doe.md`. Companies live in
`people/companies/`, one file each, and a person points at theirs with `company: /people/companies/acme`.

Search first and update the person you find. Link their records in connected apps with `entities`
and read the details from the app; never copy what an app returns into these files. Write what
the person told you or decided: context, history, next steps.

Fields, values and which are required: `schema.yaml` in the same folder as its `skill.md`. `corsair commit` adds `type` and `id`.

## Companies

One file per company, named for it: `people/companies/acme.md`. People point here with `company`.

Fields, values and which are required: `schema.yaml` in the same folder as its `skill.md`. `corsair commit` adds `type` and `id`.

## References

`/path` is a file in this repo (`/people/jane-doe`); `@plugin:id` is a record in a connected app (`@gmail:1849248`).
