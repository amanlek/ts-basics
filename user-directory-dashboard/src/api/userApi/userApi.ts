import axios from "axios";
import type { UsersResponse } from "@/types/user";
import type { User } from "@/types/user";


const api = axios.create({
  baseURL: "https://dummyjson.com",
});

export const fetchUsers = async (): Promise<UsersResponse> => {
  const response = await api.get("/users");
  return response.data;
};

export const searchUsers = async (query: string): Promise<UsersResponse> => {
  const response = await api.get(`/users/search?q=${query}`);
  return response.data;
};

export const addUser = async (user: Partial<User>) => {

    const response  = await api.post("/users/add",user);
    return response.data
    
  
}
