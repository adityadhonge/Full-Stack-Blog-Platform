import { Client, ID, TablesDB , Storage ,Query} from "appwrite";
import conf from "../Conf/conf";

class Service{

    client = new Client();

    database ;

    storage;

    constructor(){


        this.client
        .setEndpoint(conf.appwrite_url)
        .setProject(conf.appwrite_project_id)

        this.database = new TablesDB(this.client)

        this.storage = new Storage(this.client);
    }


    async createPost({title,slug,content,status,featuredImage,userId}){

        try{
            
            return await this.database.createRow(

                conf.appwrite_database_id,
                conf.appwrite_collection_id,
                slug.length <= 36 ? slug : ID.unique(),
                {
                    title,
                    content,
                    status,
                    featuredImage,
                    userID: userId
                }
                
            )
        }catch(err){

            console.error("Appwrite service error: createPost", err);
            throw err;

        }


    }
    async getAllPost(queries=[Query.equal('status', 'active')]){

        try{

            return await this.database.listRows(

                conf.appwrite_database_id,
                conf.appwrite_collection_id,
                queries
                

            )
        }catch(err){

              console.error("Appwrite service error: getAllPost", err);
              throw err;
        }


    }

    async getPost(slug){

        try{

            return await this.database.getRow(

                conf.appwrite_database_id,
                conf.appwrite_collection_id,
                slug
                


            )

        }catch(err){

              console.error("Appwrite service error: getPost", err);
              throw err;
        }


    }

    async updatePost(slug,{title,featuredImage,content,status,userId}){

        try{

            return await this.database.updateRow(

                conf.appwrite_database_id,
                conf.appwrite_collection_id,
                slug,
                {
                    title,
                    content,
                    status,
                    featuredImage,
                    userID: userId

                }

            )

        }catch(err){

              console.error("Appwrite service error: updatePost", err);
              throw err;
        }


    }

    



    async deletePost(slug){

        try{

            return await this.database.deleteRow(
                
                conf.appwrite_database_id,
                conf.appwrite_collection_id,
                
                slug)

        }catch(err){

              console.error("Appwrite service error: deletePost", err);
              throw err;
        }


    }

    



}
const service = new Service()

export default service