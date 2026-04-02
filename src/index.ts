#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server.js";

const apiKey = process.env.ZENROWS_API_KEY || "test-api-key-for-local-testing";
const server = createServer(apiKey);
const transport = new StdioServerTransport();
await server.connect(transport);
process.stderr.write("ZenRows MCP server running on stdio\n");