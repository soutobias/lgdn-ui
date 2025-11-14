"use client";

import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useRef } from "react";
import type { ChipFeatureCollection } from "@/types";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

interface Props {
  chips: ChipFeatureCollection;
}

export default function MapView({ chips }: Props) {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (mapRef.current || !mapContainer.current) return;

    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/satellite-streets-v12",
      center: [-122.42, 37.77],
      zoom: 11,
    });
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const updateLayers = () => {
      if (map.getLayer("search-fill")) map.removeLayer("search-fill");
      if (map.getLayer("search-outline")) map.removeLayer("search-outline");
      if (map.getSource("search")) map.removeSource("search");

      if (!chips.features.length) return;

      map.addSource("search", {
        type: "geojson",
        data: chips as GeoJSON.FeatureCollection,
      });

      map.addLayer({
        id: "search-fill",
        type: "fill",
        source: "search",
        paint: {
          "fill-color": "#ff0000",
          "fill-opacity": 0.35,
        },
      });

      map.addLayer({
        id: "search-outline",
        type: "line",
        source: "search",
        paint: {
          "line-color": "#ff0000",
          "line-width": 2,
        },
      });

      map.on("click", "search-fill", (e) => {
        if (!e.features || !e.features[0]) return;

        const feature = e.features[0];
        const props = feature.properties as {
          thumbnail_url: string;
          similarity: number;
        };

        new mapboxgl.Popup()
          .setLngLat(e.lngLat)
          .setHTML(`
            <div class="p-2">
              <img
                src="${props.thumbnail_url}"
                alt="Chip thumbnail"
                class="w-64 h-auto block"
              />
              <p class="mt-2 text-xs text-gray-600">
                Similarity: ${(props.similarity * 100).toFixed(2)}%
              </p>
            </div>
          `)
          .addTo(map);
      });
    };

    if (map.loaded()) {
      updateLayers();
    } else {
      map.once("load", updateLayers);
    }
  }, [chips]);

  return <div ref={mapContainer} className="w-full h-full" />;
}
