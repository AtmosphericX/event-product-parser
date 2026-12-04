#!/usr/bin/env bash
set -e

OUTPUT_PATH=""

while [[ "$#" -gt 0 ]]; do
    case $1 in
        -OutputPath)
            if [ -z "$2" ]; then echo "Error: -OutputPath requires a value." >&2; exit 1; fi
            OUTPUT_PATH="$2"
            shift 2
            ;;
        *)
            echo "Unknown parameter passed: $1" >&2
            exit 1
            ;;
    esac
done

MESSAGE=$(cat)

if [ -z "$MESSAGE" ] || [ -z "$OUTPUT_PATH" ]; then
    echo "Error: Message (via stdin) and -OutputPath are required." >&2
    exit 1
fi

mkdir -p "$(dirname "$OUTPUT_PATH")"

if command -v espeak-ng &> /dev/null; then
    ESPEAK_BIN="espeak-ng"
elif command -v espeak &> /dev/null; then
    ESPEAK_BIN="espeak"
else
    echo "Error: Neither 'espeak' nor 'espeak-ng' is installed on this system." >&2
    exit 1
fi

"$ESPEAK_BIN" -w "$OUTPUT_PATH" -- "$MESSAGE"