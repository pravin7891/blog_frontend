import Link from 'next/link';
import { getBlog } from '../../api/frontApi';
const BlogPost = ({blog}) => {

    return (
        <>
            <h2>Blog Page for {blog.title}</h2>
            <br />
            <Link href="/">Back to Home</Link>
        </>
    )
}

export async function getServerSideProps(ctx){
    console.log('CTX', ctx.params);
    const blog = await getBlog(ctx.params.blog_url);
    return {
        props: {
            blog
        }
    }
}
export default BlogPost;