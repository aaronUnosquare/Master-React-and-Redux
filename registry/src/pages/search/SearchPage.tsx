import { useLoaderData } from "react-router";
import type { SearchLoaderData } from "./searchLoader";
import PackageListItem from "../../components/PackageListItem";

function SearchPage() {
  const { searchResults } = useLoaderData<SearchLoaderData>();

  const renderedResults = searchResults.map((result) => (
    <PackageListItem key={result.name} pack={result} />
  ));

  return (
    <div className="w-full">
      <h1 className="text-2xl font-bold my-6">Search Results</h1>
      <div className="space-y-4 mt-4">{renderedResults}</div>
    </div>
  );
}

export default SearchPage;
