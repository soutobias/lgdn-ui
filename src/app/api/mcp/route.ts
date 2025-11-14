import { NextRequest, NextResponse } from "next/server";

let mcpSessionId: string | null = null;

async function initializeMcpSession(mcpServerUrl: string): Promise<string> {
  const initBody = {
    jsonrpc: "2.0",
    id: "init",
    method: "initialize",
    params: {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: {
        name: "nextjs-client",
        version: "1.0.0"
      }
    }
  };

  const resp = await fetch(mcpServerUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(initBody),
  });

  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`Failed to initialize session: ${resp.status} - ${text}`);
  }

  const sessionId = resp.headers.get("mcp-session-id");

  if (!sessionId) {
    throw new Error("No mcp-session-id header in initialize response");
  }

  return sessionId;
}

export async function POST(req: NextRequest) {
  try {
    const { tool, args } = await req.json();

    const mcpServerUrl = process.env.MCP_SERVER_URL || "http://localhost:8000/mcp";

    if (!mcpSessionId) {
      mcpSessionId = await initializeMcpSession(mcpServerUrl);
    }

    const rpcBody = {
      jsonrpc: "2.0",
      id: String(Date.now()),
      method: "tools/call",
      params: {
        name: tool,
        arguments: args || {},
      },
    };

    const resp = await fetch(mcpServerUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "mcp-session-id": mcpSessionId,
      },
      body: JSON.stringify(rpcBody),
    });

    const responseText = await resp.text();

    if (!resp.ok) {
      if (resp.status === 400 && responseText.includes("session")) {
        mcpSessionId = null;
        return POST(req);
      }

      return NextResponse.json(
        {
          error: `MCP server responded with status: ${resp.status}`,
          response: responseText
        },
        { status: resp.status }
      );
    }

    let json = JSON.parse(responseText);

    if (json.error) {
      return NextResponse.json(
        { error: json.error.message || "MCP server error", code: json.error.code },
        { status: 500 }
      );
    }
    json = json.result["content"][0]["text"]
    json = JSON.parse(json);
    return NextResponse.json({
      success: true,
      data: json,
    });
  } catch (error) {
    console.error("MCP API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
