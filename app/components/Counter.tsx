"use client";

import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
};

export default function Counter() {
  const [count, setCount] = useState<number>(0);
  const [users, setUsers] = useState<User[]>([]);

  const getUsers = async (): Promise<void> => {
    const res = await fetch("http://jsonplaceholder.typicode.com/users");
    const data: User[] = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    // getUsers();
  }, []);

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
  );
}