#!/usr/bin/env bash
# Builds the ES and EN CVs and copies them to public/, where the site links them.
# Needs a TeX engine: `tectonic` (preferred, self-contained) or `xelatex`.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build

for lang in es en; do
  if command -v tectonic >/dev/null; then
    tectonic -X compile --outdir build "cv-$lang.tex"
  else
    xelatex -interaction=nonstopmode -output-directory build "cv-$lang.tex"
  fi
  out="CV-Josep-Fernandez-Ortega-$(echo "$lang" | tr a-z A-Z).pdf"
  cp "build/cv-$lang.pdf" "../public/$out"
  echo "-> public/$out"
done
