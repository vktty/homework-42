import { useEffect, useState } from 'react'

interface Post {
    id: number,
    userId: number,
    title: string,
    completed: boolean
}

export const DataFetcher = () => {
    const [data, setData] = useState<Post[]>([])
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const getData = async () => {
            setLoading(true);
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/todos/`)
                if (!response.ok) throw new Error('Failed to fetch')
                const result = await response.json()
                setData(result)
            } catch (error: any) {
                setError('Something went wrong while fetching');
            } finally {
                setLoading(false);
            }
        }
        getData()
    }, [])
    const posts = data?.slice(0, 27).map(post => (
        <div className='post' key={post.id}>
            <h3>Title: {post.title}</h3>
            <div>UserId: {post.userId}</div>
            <div>Status: {post.completed ? 'Completed' : 'Not completed'}</div>
        </div>
    ))

    return (
        <>
        {!loading && data?.length === 0 && <div>{error}</div>}

            {loading ? (<div>Loading...</div>) : (
                <div className='container'>
                    {posts}
                </div>
            )}

        </>
    )
}