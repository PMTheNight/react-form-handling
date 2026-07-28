import { useState, useEffect } from "react";

export default function EffectExample() {
  const initItems = [
    {
      name: "Mouse",
      amount: 10,
    },
    {
      name: "Keyboard",
      amount: 20,
    },
  ];

  const availableHobbies = ["Music", "Movies", "Travel"];

  const [name, setName] = useState("");
  const [amount, setAmount] = useState(0);
  // const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [hobbies, setHobbies] = useState([]);

  useEffect(() => {
    setItems(initItems);
    setHobbies([false, false, false]);
  }, []);

  const test = () => {
    setName("TEST 2...");
  };

  const onChangeName = (event) => {
    setName(event.target.value);
  };

  const onChangeAmount = (event) => {
    setAmount(event.target.value);
  };

  const onButtonClick = () => {
    const newItem = {
      name: name,
      amount: amount,
    };

    // const newItems = [...items, newItem];
    // setItems(newItems);

    setItems((prev) => {
      return [...prev, newItem];
    });
  };

  const onHobbiesChange = (event, index) => {
    setHobbies((prev) => {
      return prev.map((value, index2) => {
        if (index2 == index) return event.target.checked;
        else return value;
      });
    });
  };

  return (
    <div>
      {/* {isLoading ? (
        <div>Loading...</div>
      ) : name === "TEST" ? (
        <div>TEST TERNARY</div>
      ) : (
        <div>Completed</div>
      )} */}
      {/* {isLoading && <div>Loading...</div>}
      {name} */}
      <br />
      <label>Name</label>
      <input
        type="text"
        id="name"
        name="name"
        value={name}
        onChange={onChangeName}
      />
      <label>Amount</label>
      <input
        type="text"
        id="amount"
        name="amount"
        value={amount}
        onChange={onChangeAmount}
      />
      <div>
        <button onClick={onButtonClick}>Click me!!</button>
      </div>
      <hr />
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => {
            return (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.amount}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <hr />
      {availableHobbies.map((h, index) => {
        return (
          <div key={index}>
            {h}
            <input
              type="checkbox"
              value={hobbies[index]}
              onChange={() => {
                onHobbiesChange(event, index);
              }}
            />
          </div>
        );
      })}
      <hr />
      {availableHobbies.map((h, index) => {
        if (hobbies[index]) return <div key={index}>{h}</div>;
      })}
    </div>
  );
}
