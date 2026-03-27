import Link from "./Link";
function Sidebar() {
  const links = [
    { label: "Dropdown", to: "/" },
    { label: "Accordion", to: "/accordion" },
    { label: "Button", to: "/button" },
    { label: "Modal", to: "/modal" },
    { label: "Table", to: "/table" },
    { label: "Counter", to: "/counter" },
  ];

  return (
    <div className="sticky top-0 overflow-y-scroll flex flex-col items-start">
      {links.map((link) => (
        <Link
          key={link.label}
          to={link.to}
          className="mb-3"
          activeClassName="font-bold border-l-4 border-blue-500 pl-2"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

export default Sidebar;
