#!/bin/bash
# Build script for WebAssembly target
# The .cargo/config.toml handles getrandom configuration automatically

wasm-pack build --target web --out-dir www/pkg "$@"

