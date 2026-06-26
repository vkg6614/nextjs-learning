// async function getUsers() {
//   const res = await fetch(
//     "http://jsonplaceholder.typicode.com/users"
//   );
//   return res.status === 200 ? res.json() : [];
// }

// export default async function Users() {
//   const users = await getUsers();

//   if(!users || users?.length === 0) return <p>No users found.</p>

//   return (
//     <div>
//       {users?.map(user => (
//         <p key={user.id}>
//           {user.name}
//         </p>
//       ))}
//     </div>
//   );
// }

interface User {
  id: number;
  name: string;
}

async function getUsers(): Promise<User[]> {
  const res = await fetch(
    "http://jsonplaceholder.typicode.com/users"
  );
  return res.status === 200 ? res.json() : [];
}

export default async function Users() {
  const users: User[] = await getUsers();

  if(!users || users?.length === 0) return <p>No users found.</p>

  return (
    <div>
      {users?.map((user: User) => (
        <p key={user.id}>
          {user.name}
        </p>
      ))}
    </div>
  );
}