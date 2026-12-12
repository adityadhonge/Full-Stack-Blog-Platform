import { Client, Account, ID } from "appwrite";
import conf from "../Conf/conf";

class AuthService {

    client = new Client()
    account 

    constructor(){

        this.client
        .setEndpoint(conf.appwrite_url)
        .setProject(conf.appwrite_project_id)

        this.account=new Account(this.client)


    }

    // async createAccount({email,password,name}){
    //     try{
    //         await this.account.create({
    //             userId: ID.unique(),
    //             email,
    //             password,
    //             name
    //         })

    //         return await this.login({email,password})
    //     }catch(err){
    //         console.log("Auth service :: createAccount",err);
    //         throw err
    //     }
    // }

    async signUp({email, password , name}){

        try{

           await this.account.create(
            
            {
                userId:ID.unique(),
                email,
                password,
                name
           })

           return await this.login({email,password})


        }catch(err){

            console.error("Appwrite auth error: signUp", err);
            throw err;

        }

    } 


    async login({email,password}){

    try{

        return await this.account.createEmailPasswordSession(

            {email,
            password
            }


        )


    }catch(err){

        console.error("Appwrite auth error: login", err);
        throw err;

        }




    }



    async logout(){

    try{

        return await this.account.deleteSessions()


    }catch(err){

        console.error("Appwrite auth error: logout", err);
        throw err;

        }


    }

    

    async getUser(){


    try{

        return await this.account.get();


    }catch(err){

        console.error("Appwrite auth error: getUser", err);
        throw err;

        }



    }

    
}

const authService = new AuthService()

export default authService;