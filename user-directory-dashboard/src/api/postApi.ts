import type { PostResponse } from "@/types/post";
import axios from "axios";

const BASE_URL = "https://dummyjson.com";

// export const fetchPosts = async() : Promise<PostResponse>=>{
//     const response = await fetch(`${BASE_URL}/posts`);
//     if(!response.ok){
//         throw new Error("Failed to fetch posts");
        
//     }

//     return response.json();
// }

export const fetchPosts = async() : Promise<PostResponse>=>{
    const response = await axios.get(`${BASE_URL}/posts`);
    return response.data;
}
    