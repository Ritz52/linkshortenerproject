#!/bin/bash

# Format code with Prettier only for create and edit operations
if [[ "$TOOL_NAME" == "create" || "$TOOL_NAME" == "edit" ]]; then
  npx prettier --write .
fi
