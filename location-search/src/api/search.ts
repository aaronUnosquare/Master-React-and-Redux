import type { Place } from "./Place";
import { BASE_URL } from "../utils/constants";

interface Feature {
  geometry: {
    coordinates: number[];
  };
  properties: {
    place_id: number;
    display_name: string;
  };
}

interface SearchResponse {
  features: Feature[];
}

export const search = async (term: string) => {
  const result = await fetch(`${BASE_URL}${term}`);
  // const data = (await result.json()) as SearchResponse;
  const data: SearchResponse = await result.json();

  const places: Place[] = data.features.map((feature: Feature) => ({
    id: feature.properties.place_id,
    name: feature.properties.display_name,
    longitude: feature.geometry.coordinates[0],
    latitude: feature.geometry.coordinates[1],
  }));

  console.log(data);

  return places;
};
