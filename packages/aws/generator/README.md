# Generator

`endpoints/models/`, `endpoints/types/`, `endpoints/catalog.ts`, `endpoints/meta.ts`,
`endpoints/types.ts`, `endpoints/services.ts` and `endpoints/all-services.ts` are generated
from AWS's Smithy models ([aws/api-models-aws](https://github.com/aws/api-models-aws), pinned in
`SOURCE_SHA`). Don't edit them by hand: change `gen.py` and run `regen.sh` (see its header).

- **Risk levels** come from the operation's verb (`READ_VERBS`, `WRITE_VERBS`,
  `DESTRUCTIVE_VERBS`), then `RISK_OVERRIDES` for the operations decided one by one, then the
  rule that setting a policy is destructive. The generator stops on a verb it doesn't know.
- **Required members** are those AWS marks required, also where the model says
  `clientOptional`. A required member with a default is optional here and sent with its default.
- **Left out:** deprecated operations and those that answer with an event stream.
- **A new service:** a row in `SERVICES`, its loader and client name in `client.ts`, its model
  import in `endpoints/model.ts`, the `@aws-sdk/client-*` dependency in `package.json`.
