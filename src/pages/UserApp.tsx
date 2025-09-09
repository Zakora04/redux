import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setName, setAge, setEmail } from "./userSlice";
import type { RootState } from "./store";

const UserApp: React.FC = () => {
  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const [nameInput, setNameInput] = useState(user.name);
  const [ageInput, setAgeInput] = useState(user.age.toString());
  const [emailInput, setEmailInput] = useState(user.email);

  const handleUpdate = () => {
    dispatch(setName(nameInput));
    dispatch(setAge(parseInt(ageInput) || 0));
    dispatch(setEmail(emailInput));
  };

  return (
    <div className="p-4 bg-yellow-700 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">User Profile</h2>
      <div className="mb-4">
        <label className="block mb-2">Name:</label>
        <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          className="border p-2 w-full"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-2">Age:</label>
        <input
          type="number"
          value={ageInput}
          onChange={(e) => setAgeInput(e.target.value)}
          className="border p-2 w-full"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-2">Email:</label>
        <input
          type="email"
          value={emailInput}
          onChange={(e) => setEmailInput(e.target.value)}
          className="border p-2 w-full"
        />
      </div>
      <button
        onClick={handleUpdate}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Update Profile
      </button>
      <div className="mt-4">
        <h3 className="text-lg font-semibold">Current Profile:</h3>
        <p>Name: {user.name}</p>
        <p>Age: {user.age}</p>
        <p>Email: {user.email}</p>
      </div>
    </div>
  );
};

export default UserApp;
