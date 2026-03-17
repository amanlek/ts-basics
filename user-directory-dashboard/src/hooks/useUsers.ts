import { useEffect, useState } from "react";
import { fetchUsers, searchUsers } from "@/api/userApi/userApi";
import type { User } from "@/types/user";

const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadUsers = async () => {
    setLoading(true);
    const data = await fetchUsers();
    setUsers(data.users);
    setLoading(false);
  };

  const handleSearch = async (query: string) => {
    if (!query) {
      await loadUsers();
      return;
    }

    setLoading(true);
    const data = await searchUsers(query);
    setUsers(data.users);
    setLoading(false);
  };

  useEffect(() => {
    const init = async () => {
      await loadUsers();
    };

    init();
  }, []);

  return { users, loading, handleSearch };
};

export default useUsers;
