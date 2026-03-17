import { useCallback, useEffect, useState } from "react";
import { fetchPosts } from "@/api/postApi/postApi";
import type { Post } from "@/types/post";

const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const [total, setTotal] = useState(0);

  const loadPosts = useCallback(async (pageNumber :number) => {
    try {
      setLoading(true);
      setError(null);
      const skip = (pageNumber - 1) * limit;
      const data = await fetchPosts(limit, skip);
      setPosts(data.posts);
      setTotal(data.total);
      setPage(pageNumber);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  },[limit]);

  const retry = () => {
    loadPosts(page);
  };

  useEffect(() => {
    loadPosts(1);
  }, [loadPosts]);

  return { posts, loading, retry, error, page, limit, total, loadPosts };
};

export default usePosts;
