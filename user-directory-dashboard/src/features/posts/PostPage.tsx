import usePosts from "@/hooks/usePosts"
import PostTable from "./postTable";


 const PostPage = ()=>{
    const {posts, loading} = usePosts();

    return (
        <>
        <PostTable posts = {posts} loading={loading}/>
        </>
    )
}

export default PostPage;