# Webnovel MCP

A Vercel-hosted Model Context Protocol server scaffold for preparing chapters for Webnovel/Inkstone.

## Current capabilities

- `connector_status`: reports server and integration status.
- `prepare_chapter`: formats a chapter for review.

## Important limitation

This initial version does **not** log in to Inkstone, save drafts to an account, or publish chapters. No official publishing API or supported account integration has been verified. Never submit Webnovel passwords or one-time codes to this server.

## Endpoint

After deployment, the MCP endpoint will be:

`https://YOUR-VERCEL-DOMAIN/api/mcp`

The server uses Streamable HTTP through `mcp-handler`.
