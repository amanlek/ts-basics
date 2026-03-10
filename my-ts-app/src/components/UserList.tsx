import { useUsers } from "../hooks/useUsers";

const UsersList = () => {
  const { users, loading, error } = useUsers();

  console.log("UsersList re-rendered");

  if (loading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>Error: {error}</p>;
  }

  return (
    <div>
      <h3>Users List</h3>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UsersList;