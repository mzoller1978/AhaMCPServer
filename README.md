# Aha! MCP Server

A [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server that wraps the [Aha! REST API](https://www.aha.io/api), enabling Claude to read and write product data directly from a conversation.

## Features

- **33 tools** covering the full Aha! product hierarchy
- Rate-limit handling with automatic retry and backoff
- Pagination support on all list endpoints
- Custom field read/write support
- Email notification suppression for bulk operations

## Covered Resources

| Resource | Operations |
|----------|-----------|
| Products | List, Get |
| Features | List, Get, Create, Update, Delete |
| Releases | List, Get, Create, Update |
| Epics | List, Get, Create, Update |
| Initiatives | List, Get, Create, Update |
| Goals | List, Get, Create, Update |
| Ideas | List, Get, Create, Update |
| Comments | List, Create, Delete |
| Users | List, Get |
| Custom Fields | List |
| Reports | Get (list & pivot views) |

## Prerequisites

- [Node.js](https://nodejs.org) v20 or later
- An Aha! account with API access
- An Aha! API key (generate at `https://secure.aha.io/settings/api_keys`)

## Installation

```bash
git clone https://github.com/<your-username>/AhaMCPServer.git
cd AhaMCPServer
npm install
npm run build
```

## Configuration

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

`.env`:
```
AHA_SUBDOMAIN=yourcompany
AHA_API_KEY=your_api_key_here
```

- `AHA_SUBDOMAIN` — the subdomain of your Aha! account (e.g. `barracuda` for `barracuda.aha.io`)
- `AHA_API_KEY` — your personal API key from Aha! settings

## Adding to Claude Code

```bash
claude mcp add aha -- node /absolute/path/to/AhaMCPServer/dist/index.js
```

Or add it manually to your MCP config (`~/.claude/mcp_servers.json`):

```json
{
  "aha": {
    "command": "node",
    "args": ["/absolute/path/to/AhaMCPServer/dist/index.js"],
    "env": {
      "AHA_SUBDOMAIN": "yourcompany",
      "AHA_API_KEY": "your_api_key_here"
    }
  }
}
```

## Example Usage in Claude

Once connected, you can ask Claude things like:

- *"List all products in my Aha! account"*
- *"Show me features in release PRJ1-R-3 that are still in development"*
- *"Create a feature called 'Dark mode' under release PRJ1-R-4 and assign it to jane@company.com"*
- *"Update feature PRJ1-42 status to Shipped"*
- *"List all ideas for product PRJ1 and summarize the top themes"*

## Project Structure

```
src/
├── index.ts      # MCP server entry point
├── client.ts     # HTTP client with rate-limit retry
├── tools.ts      # Tool definitions (schemas)
└── handlers.ts   # Tool dispatch and request building
```

## API Notes

- Features must belong to a release — always provide a `release_id` when creating
- Workflow status names are **case-sensitive** and must match your workspace config exactly
- Custom fields are only returned on single-record fetches (`aha_get_feature`, etc.)
- Rate limit is 300 requests/minute, shared across your entire Aha! account
- Use `disable_mailers: true` on create/update tools to suppress email notifications during bulk operations

## License

MIT
