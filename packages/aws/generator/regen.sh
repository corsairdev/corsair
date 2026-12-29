#!/usr/bin/env bash
# Regenerates packages/aws/endpoints/{models,types}, catalog.ts, meta.ts, types.ts and
# services.ts from AWS's Smithy models (github.com/aws/api-models-aws at SOURCE_SHA).
#
#   packages/aws/generator/regen.sh            the 21 typed services
#   ALL=1 packages/aws/generator/regen.sh      also all-services.ts (fetches all ~455 models, ~180 MB)
#
# Models are cached under $TMPDIR. To move to newer models, put a newer commit in SOURCE_SHA.
# Runtime files (client.ts, convert.ts, schema.ts, operations.ts, generic.ts, signing.ts) and the
# tests are written by hand. After regenerating: biome, `pnpm generate:readmes --plugin=aws --force`,
# `pnpm generate:docs -- --plugin=aws`, and the package's tests.
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd)
PKG=$(cd "$HERE/.." && pwd)
SHA=$(cat "$HERE/SOURCE_SHA")
CACHE=${TMPDIR:-/tmp}/corsair-aws-models-$SHA
RAW="https://raw.githubusercontent.com/aws/api-models-aws/$SHA"
mkdir -p "$CACHE/services" "$CACHE/all"
PATHS="$CACHE/paths.txt"
[ -s "$PATHS" ] || gh api "repos/aws/api-models-aws/git/trees/$SHA?recursive=1" --jq '.tree[].path' \
  | grep -E '^models/[^/]+/service/[^/]+/[^/]+\.json$' | sort > "$PATHS"
newest() { grep "^models/$1/service/" "$PATHS" | tail -1; }
# Downloads land under a temporary name and are renamed only when curl succeeds.
fetch() { curl -fsSL "$RAW/$1" -o "$2.part" && mv "$2.part" "$2"; }
for s in cloudformation cloudfront cloudwatch-logs cloudwatch cost-explorer dynamodb ec2 ecr ecs iam kms \
         lambda rds route-53 s3 secrets-manager sesv2 sns sqs ssm sts; do
  [ -s "$CACHE/services/$s.json" ] || fetch "$(newest "$s")" "$CACHE/services/$s.json"
done
python3 -I "$HERE/gen.py" "$CACHE/services" "$PKG"
if [ "${ALL:-0}" = 1 ]; then
  for s in $(cut -d/ -f2 "$PATHS" | sort -u); do
    p=$(newest "$s"); f="$CACHE/all/$(basename "$p")"
    [ -s "$f" ] || fetch "$p" "$f"
  done
  python3 -I "$HERE/gen_all_services.py" "$CACHE/all" "$PKG"
fi
echo "regenerated packages/aws from api-models-aws@${SHA:0:12}"
