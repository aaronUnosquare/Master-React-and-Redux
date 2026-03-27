import { useState, useEffect } from "react";
function useCounter(initialCount) {
  const [count, setCount] = useState(initialCount || 0);

  useEffect(() => {
    document.title = `Clicked ${count} times`;
  }, [count]);

  const increment = () => setCount(count + 1);

  return [count, increment];
}

export default useCounter;
