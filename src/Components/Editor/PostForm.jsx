import React, { useCallback, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import {useForm} from 'react-hook-form'
import service from '../../Appwrite/service'
import storage from '../../Appwrite/storage'
import Input from '../CustomForm/Input'
import RTE from './RTE'
import Select from '../CustomForm/Select'
import Button from '../CustomForm/Button'

function PostForm({post}) {

  const [loading , setLoading ] = useState(false)


  const navigate=useNavigate()

  const userData = useSelector((state)=>state.auth.userData)

  const {slug} = useParams()

  const {register,handleSubmit,watch,setValue,getValues
    ,control} = useForm( {defaultValues:{

      title:post?.title || '',

      status:post?.status || 'active',

      content:post?.content || '',

      slug:post?.$id || ''


    }})

  const  submitHandler = async(data)=>{

    setLoading(true)


    if(post){
      let featuredImage = post.featuredImage

      const selectedFile = data?.image?.[0]

      if(selectedFile){

        const file = await storage.createFile(selectedFile)

        if(!file) return

        featuredImage = file.$id
      }

      const { image: _image, ...postData } = data

      const dbPost = await service.updatePost(slug,{
        ...postData,
        featuredImage,
        userId:post.userID
      })

      if(dbPost){
        if(selectedFile) storage.deleteFile(post.featuredImage)
        navigate(`/post/${dbPost.$id}`)
      }



    }else{

      setLoading(true)
      const file = await storage.createFile(data?.image?.[0])

      if(file){
        const {image: _image, ...postData} = data
        const dbPost=await service.createPost({
          ...postData,
          featuredImage:file.$id,
          userId:userData.$id
        })

        if(dbPost) navigate(`/post/${dbPost.$id}`)
      }

     
     
    }

    setLoading(false)
    }

    const slugTransform = useCallback((value)=>{

      if(typeof value === 'string')
        
        return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s/g, "-");



    },[])


  React.useEffect(() => {

        const subscription = watch((value, { name }) => {

            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);



  
  return (
    <form onSubmit={handleSubmit(submitHandler)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={storage.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button    type="submit"  bgColor={post ? "bg-green-500" : undefined}  disabled={loading} className="w-full cursor-pointer ">
                    { loading ? 'Processing....' : post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
  )
}

export default PostForm
