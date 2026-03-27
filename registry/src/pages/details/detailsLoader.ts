import type { Params } from "react-router";
import type { PackageDetails } from "../../api/types/packageDetails";
import { getPackage } from "../../api/queries/getPackage";

interface LoaderArgs {
  params: Params;
}

export interface DetailsLoaderData {
  details: PackageDetails;
}

export default async function detailsLoader({
  params,
}: LoaderArgs): Promise<DetailsLoaderData> {
  const { name } = params;

  if (!name) {
    throw new Error("Package name must be provided");
  }

  const details = await getPackage(name);

  return {
    details,
  };
}
