"use client";

import { useState } from "react";
import type { ChipFeatureCollection } from "@/types";

interface Props {
  onResults: (chips: ChipFeatureCollection) => void;
}

export default function ChatBox({ onResults }: Props) {
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;


    // const res = await fetch("/api/mcp", {
    //   method: "POST",
    //   body: JSON.stringify({
    //     tool: "similar_by_osm_query",
    //     args: { query: message, limit: 20 },
    //   }),
    // });

    const res = await fetch("http://localhost:8000/search/osm_query", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: message,
        limit: 5
      }),
    });


    const json = await res.json();

    if (json.error) {
      alert("MCP error: " + json.error);
      return;
    }

    onResults(json);
    setMessage("");
  }

  return (
    <div className="p-4 border-t bg-white shadow-lg">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          className="flex-1 px-3 py-2 border rounded"
          placeholder="Ask e.g. 'marinas', 'airports', 'parking lots'..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">
          Send
        </button>
      </form>
    </div>
  );
}
