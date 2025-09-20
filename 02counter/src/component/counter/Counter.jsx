

import { useState } from 'react';


function MyCounter() {
  const [counter, setCounter] = useState(0);

  const addValue = () => {
    if (counter < 20) {
      setCounter(counter + 1);
    }
  };

  const decreaseValue = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  };

  return (
    <div className="flex justify-center mt-20">
      <div className="bg-blue-200 rounded-3xl h-80 w-[400px] m-4 shadow-lg">
        <div className="text-center">
          <h1 className="font-bold text-2xl m-4">Counter</h1>
          <h2 className="font-semibold text-xl m-4">Counter value: {counter}</h2>

          <div className="flex justify-center">
            <button
              className="m-2 border border-blue-300 rounded-3xl p-2 px-6 text-white bg-blue-400 hover:bg-blue-500"
              onClick={addValue}
            >
              Add Value
            </button>
            <button
              className="m-2 border border-red-300 rounded-3xl p-2 px-6 text-white bg-red-400 hover:bg-red-500"
              onClick={decreaseValue}
            >
              Decrease Value
            </button>
          </div>

          <h1 className="m-5 text-5xl">{counter}</h1>
        </div>
      </div>
    </div>
  );
}

export default MyCounter;
