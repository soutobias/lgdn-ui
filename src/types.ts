export interface ChipFeatureCollection {
  type: "FeatureCollection";
  features: ChipFeature[];
}

export interface ChipFeature {
  type: "Feature";
  geometry: {
    type: "Point" | string;
    coordinates: [number, number];
  };
  properties: {
    chips_id: string;
    similarity: number;
    thumbnail_url: string;
    thumbnail_native: string;
  };
}
