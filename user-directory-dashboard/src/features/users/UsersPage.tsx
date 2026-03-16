import useUsers from "@/hooks/useUsers";
import SearchBar from "@/components/Searchbar";
import UsersTable from "./UsersTable";

const UsersPage = () => {
  const { users, loading, handleSearch } = useUsers();


  return (
    <div>
      
      <h1>User Directory Dashboard</h1>

      <SearchBar onSearch={handleSearch} />
      <UsersTable users={users} loading={loading}/>
    </div>
  );
};

export default UsersPage;