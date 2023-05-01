import axios from "axios";

/**
 * 
 * @returns BlogPost[]
 */
const getBlogs = async () => {
    try {
        const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
        return res.data;
    } catch (error) {
        console.log('error getBlogs', error.message); 
        return [];
    }
}

/**
 * 
 * @returns BlogPost
 */
const getBlog = async (id) => {
    try {
        const res = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
        return res.data;
    } catch (error) {
        console.log('error getBlog', error.message); 
        return {};
    }
}

module.exports = {
    getBlogs,
    getBlog
}