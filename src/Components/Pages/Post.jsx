import React, { useEffect, useState } from 'react'
import {useSelector} from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import service from '../../Appwrite/service'
import Container from '../Container/Container';
import Button from '../CustomForm/Button';
import parse from 'html-react-parser';
import storage from '../../Appwrite/storage';
import './Post.css';

function Post() {


    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userID === userData.$id : false;

    useEffect(() => {

        if (slug) {

            service.getPost(slug).then((post) => {

                if (post) setPost(post);

                else navigate("/");
            });

        } else navigate("/");

        
        
        

    }, [slug, navigate]);
   

    const deletePost = () => {

        service.deletePost(post.$id).then((status) => {

            if (status) {

                
                

                storage.deleteFile(post.featuredImage);

                navigate("/");

                
            }
        });
    };

   return post ? (
        <div className="py-8">
            <Container>
                <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
                    <img
                        src={storage.getFilePreview(post.featuredImage)}
                        alt={post.title}
                        className="w-full max-h-[600px] object-cover rounded-xl"
                    />

                    {isAuthor && (
                        <div className="absolute right-6 top-6">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button bgColor="bg-green-500" className="mr-3">
                                    Edit
                                </Button>
                            </Link>
                            <Button bgColor="bg-red-500" onClick={deletePost}>
                                Delete
                            </Button>
                        </div>
                    )}
                </div>
                <div className="w-full mb-6">
                    <h1 className="text-2xl font-bold">{post.title}</h1>
                </div>
                <article className="post-content">
                    {parse(post.content)}
                </article>
            </Container>
        </div>
    ) : null;
}
export default Post
