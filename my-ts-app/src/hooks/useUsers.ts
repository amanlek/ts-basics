import { useEffect, useState } from "react";
import type { User } from "../components/user.type";

const userInitialData=[];
const loadingVal =true;
const errorVal = null;

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>(userInitialData);
  const [loading, setLoading] = useState<boolean>(loadingVal);
  const [error, setError] = useState<string | null>(errorVal);

  useEffect(() => {
    console.log("useUsers hook executed");

    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data: User[] = await response.json();
        setUsers(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
  };
};