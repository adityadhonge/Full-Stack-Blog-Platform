import { Client, Storage, ID } from "appwrite";
import conf from "../Conf/conf";


class StorageService{

    client = new Client()

    storage ;

    constructor(){

        this.client
        .setEndpoint(conf.appwrite_url)
        .setProject(conf.appwrite_project_id)

        this.storage = new Storage(this.client)
    }


    async createFile(file){

        try{

            return await this.storage.createFile(
                conf.appwrite_bucket_id,
                ID.unique(),
                file
                
            )


        }catch(err){

            
            console.error("Appwrite storage error: createFile", err);
            throw err;
        }



    }

    
    getFilePreview(fileId){

        try{

            return this.storage.getFileView(


                conf.appwrite_bucket_id,

                fileId
                
                
                
            ).toString()

            


        }catch(err){

            
            console.error("Appwrite storage error: getFilePreview", err);
            throw err;
        }



    }

 async deleteFile(fileId){

        try{

            return await this.storage.deleteFile(


                conf.appwrite_bucket_id,
                
                fileId
                
                
                
            )


        }catch(err){

            
            console.error("Appwrite storage error: deleteFile", err);
            throw err;
        }



    }

}

const storage = new StorageService()

export default storage