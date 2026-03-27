import { GoBellFill, GoCloud, GoDatabase } from "react-icons/go";
import Button from "../components/Button";

function ButtonPage() {
  const handleClick = () => {
    console.log("Clicked!");
  };

  return (
    <div>
      <div>
        <Button secondary onClick={handleClick} className="mb-5">
          <GoBellFill />
          Plain Button
        </Button>
      </div>
      <div>
        <Button success rounded outline>
          <GoCloud />
          Click me!
        </Button>
      </div>
      <div>
        <Button danger outline>
          <GoDatabase />
          Buy Now!
        </Button>
      </div>
      <div>
        <Button warning>See Deal!</Button>
      </div>
      <div>
        <Button secondary outline>
          Hide Ads!
        </Button>
      </div>
      <div>
        <Button primary rounded>
          Cancel
        </Button>
      </div>
    </div>
  );
}

export default ButtonPage;
