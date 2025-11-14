"use client";

import { useState } from "react";
import ChatBox from "@/components/chat-box";
import MapView from "@/components/map-view";
import type { ChipFeatureCollection } from "@/types";

export function MainComponent() {
  const [chips, setChips] = useState<ChipFeatureCollection>({
    type: "FeatureCollection",
    features: [],
  });

  return (
    <div className="flex flex-col h-screen">
      <div className="flex-1 relative">
        <MapView chips={chips} />
      </div>

      <ChatBox onResults={setChips} />
    </div>
  );
}
