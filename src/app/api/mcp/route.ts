// app/api/mcp/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { tool, args } = await req.json();
    console.log("MCP API called with tool:", tool, "args:", args);
    const rpcBody = {
      jsonrpc: "2.0",
      id: String(Date.now()),
      method: "tools/call",
      params: {
        name: tool,
        arguments: args || {},
      },
    };

    const mcpServerUrl = process.env.MCP_SERVER_URL || "http://localhost:8000/mcp";

    const resp = await fetch(mcpServerUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(rpcBody),
    });
    if (!resp.ok) {
      throw new Error(`MCP server responded with status: ${resp.status}`);
    }

    const json = await resp.json();

    if (json.error) {
      return NextResponse.json(
        { error: json.error.message || "MCP server error" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: json.result,
    });
  } catch (error) {
    console.error("MCP API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
