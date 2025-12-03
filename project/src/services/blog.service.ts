import axios from "axios";
import { BlogPost } from "../types/blog";

const API_URL = 'https://localhost:7187/api/Blog'

export const BlogService = {

    getAllPosts: async (): Promise<BlogPost[]> => {
        try {
            const response = await axios.get(`${API_URL}`)
            const data = response.data.map((post: any) => ({
                ...post,
                id: post.id.toString(),
                tags: post.tags ? post.tags.split(',') : []
            }))

            return data

        } catch (error) {
            console.error('Lỗi gọi API', error)
            return []
        }
    },
    getPostById: async (id: string): Promise<BlogPost | undefined> => {
        try {
            const response = await axios.get(`${API_URL}/${id}`)
            const post = response.data
            return {
                ...post,
                id: post.id.toString(),
                tags: post.tags ? post.tags.split(',') : []
            }
        } catch (error) {
            console.error('Lỗi gọi API', error)
            return undefined
        }
    }
}