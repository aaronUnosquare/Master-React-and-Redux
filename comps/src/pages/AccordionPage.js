import Accordion from "../components/Accordion";

const items = [
  {
    label: "Can I use React on a project?",
    content:
      "You can use React on any project you want!. You can use React on any project you want!. You can use React on any project you want!.",
  },
  {
    label: "Can I use React on a project?",
    content:
      "You can use React on any project you want!. You can use React on any project you want!. You can use React on any project you want!.",
  },
  {
    label: "Can I use React on a project?",
    content:
      "You can use React on any project you want!. You can use React on any project you want!. You can use React on any project you want!.",
  },
];

function AccordionPage() {
  return <Accordion items={items} />;
}

export default AccordionPage;
