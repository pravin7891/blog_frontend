import axios from "axios";

const logIn = async () => {
    try {
        const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
        return res.data;
    } catch (error) {
        console.log('error getBlogs', error.message); 
        return [];
    }
}

module.exports = {
    logIn
}