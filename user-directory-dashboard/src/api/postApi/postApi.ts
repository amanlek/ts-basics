import type { PostResponse } from "@/types/post";
import api from "@/api/postApi/baseApiInstance";

export const fetchPosts = async (
  limit: number,
  skip: number,
): Promise<PostResponse> => {
  const response = await api.get(`/posts?limit=${limit}&skip=${skip}`);
  return response.data;
};

// export const fetchPosts = async() : Promise<PostResponse>=>{
//     const response = await fetch(`${BASE_URL}/posts`);
//     if(!response.ok){
//         throw new Error("Failed to fetch posts");

//     }

//     return response.json();
// }
