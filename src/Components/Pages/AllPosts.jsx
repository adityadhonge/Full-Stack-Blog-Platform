import React, { useEffect, useState } from 'react'
import service from '../../Appwrite/service'
import Container from '../Container/Container'
import Postcard from '../Cards/Postcard'

function AllPosts() {

const [posts, setPosts] = useState([])

    useEffect(() => {

        service.getAllPost().then((posts) => {
            if (posts) {
                setPosts(posts.rows)
            }
        })
    }, [])
  return (
    <div className='w-full py-8'>
        <Container>
            <div className='flex flex-wrap'>
                {posts.map((post) => (
                    <div key={post.$id} className='p-2 w-1/4'>
                        <Postcard {...post} />
                    </div>
                ))}
            </div>
            </Container>
    </div>
  )
}

export default AllPosts
