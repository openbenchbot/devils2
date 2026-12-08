#!/bin/sh
set -eu
base_url=${1:?Pass the base URL as the first argument}
exec curl --fail --silent --show-error --max-time 10 -- "${base_url%/}/health" >/dev/null
