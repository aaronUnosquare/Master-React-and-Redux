import type { PackageSummary } from "../types/packageSummary";

interface SearchResponse {
  objects: {
    package: PackageSummary;
  }[];
}

export async function searchPackages(term: string): Promise<PackageSummary[]> {
  const res = await fetch(
    `https:/registry.npmjs.org/-/v1/search?text=${term}&size=20`
  );

  if (!res.ok) {
    throw new Error("Failed to search packages");
  }

  const data: SearchResponse = await res.json();

  const packages: PackageSummary[] = data.objects.map(
    ({ package: { name, description, version, keywords } }) => ({
      name,
      version,
      description,
      keywords,
    })
  );

  return packages;
}
