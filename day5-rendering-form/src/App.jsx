import React, { useState } from "react";
import Register from "./componets/Register";
import Usercard from "./componets/Usercard";

const App = () => {
  const [users, setUsers] = useState([]);

  const deleteUser = (email) => {
    setUsers((prev) => prev.filter((user) => user.email !== email));
  };

  return (
    <div className="bg-gray-400 min-h-screen p-6">
      <Register setUsers={setUsers} />

      <div className="flex flex-wrap gap-6 mt-6">
        {users.map((elem) => (
          <Usercard
            key={elem.email}
            user={elem}
            deleteUser={deleteUser}
          />
        ))}
      </div>
    </div>
  );
};

export default App;