import { useEffect, useState } from "react";
import { fetchPosts } from "@/api/postApi";
import type { Post } from "@/types/post";

const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const data = await fetchPosts();
      setPosts(data.posts);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(true);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return { posts, loading, error };
};

export default usePosts;
