import { useReducer } from "react";
import { produce } from "immer";
import Button from "../components/Button";
import Panel from "../components/Panel2";

const INCREMENT = "INCREMENT";
const DECREMENT = "DECREMENT";
const VALUE_TO_ADD = "VALUE_TO_ADD";
const SET_COUNT = "SET_COUNT";
const RESET = "RESET";

const reducer = (state, action) => {
  switch (action.type) {
    case INCREMENT:
      // return { ...state, count: state.count + 1 };
      state.count = state.count + 1;
      return;
    case DECREMENT:
      // return { ...state, count: state.count - 1 };
      state.count = state.count - 1;
      return;
    case VALUE_TO_ADD:
      // return { ...state, valueToAdd: action.payload };
      state.valueToAdd = action.payload;
      return;
    case SET_COUNT:
      // return {
      //   ...state,
      //   count: state.count + (parseInt(state.valueToAdd) || 0),
      //   valueToAdd: 0,
      // };
      state.count = state.count + (parseInt(state.valueToAdd) || 0);
      state.valueToAdd = 0;
      return;
    case RESET:
      // return { ...state, count: 0, valueToAdd: 0 };
      state.count = 0;
      state.valueToAdd = 0;
      return;
    default:
      return;
  }
};

function CounterPage({ initialCount }) {
  const [state, dispatch] = useReducer(produce(reducer), {
    count: initialCount,
    valueToAdd: 0,
  });

  const { count, valueToAdd } = state;

  const increment = () => dispatch({ type: INCREMENT });

  const decrement = () => dispatch({ type: DECREMENT });

  const reset = () => dispatch({ type: RESET });

  const handleChange = (e) => {
    if (!/^[0-9]*$/.test(e.target.value)) {
      return;
    }

    dispatch({ type: VALUE_TO_ADD, payload: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: SET_COUNT, payload: valueToAdd });
  };

  return (
    <Panel className="m-3">
      <h1>Current count: {count}</h1>
      <div className="flex flex-row gap-3">
        <Button primary outline onClick={increment}>
          Increment
        </Button>
        <Button primary outline onClick={decrement}>
          Decrement
        </Button>
        <Button primary outline onClick={reset}>
          Reset
        </Button>
      </div>
      <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
        <label htmlFor="valueToAdd">Add a lot</label>
        <input
          name="valueToAdd"
          type="text"
          className="p-1 m-3 bg-gray-50 border border-gray-300"
          value={valueToAdd}
          onChange={handleChange}
          pattern="[0-9]*"
        />
        <Button primary outline>
          Add it!
        </Button>
      </form>
    </Panel>
  );
}

export default CounterPage;
