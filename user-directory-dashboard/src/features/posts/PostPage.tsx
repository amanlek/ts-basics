import usePosts from "@/hooks/usePosts";
import PostTable from "./postTable";
import { Button, Empty } from "antd";
import ErrorState from "@/components/ErrorState";

const PostPage = () => {
  const { posts, loading, error, retry, limit, page, total, loadPosts } =
    usePosts();

  if (error) {
    return (
      <ErrorState
        message="Problem while fetching data"
        description={error}
        onRetry={retry}
      />
    );
  }
  if (!loading && posts.length === 0) {
    return (
      <div style={{ marginTop: 50 }}>
        <Empty description="No posts found">
          <Button type="primary" onClick={retry}>
            Reload
          </Button>
        </Empty>
      </div>
    );
  }

  return (
    <PostTable
      limit={limit}
      page={page}
      posts={posts}
      loading={loading}
      total={total}
      onPageChange={loadPosts}
    />
  );
};

export default PostPage;
