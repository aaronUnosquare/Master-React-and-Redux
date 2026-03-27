import { Link } from "react-router";
import SearchInput from "./SearchInput";

function Header() {
  return (
    <header className="w-full flex justify-between items-center px-4 border-b h-14">
      <div className="flex items-center space-x-2 text-sm">
        <Link to="/" className="text-lg font-bold">
          NPM Registry
        </Link>
      </div>
      <div className="w-full max-w-xl ml-5">
        <SearchInput />
      </div>
    </header>
  );
}

export default Header;
