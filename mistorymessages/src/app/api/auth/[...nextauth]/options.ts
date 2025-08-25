import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/user";
import { promises } from "dns";
import { error } from "console";
import { email } from "zod";



export const authOptions:NextAuthOptions ={

    providers:[
        CredentialsProvider({
            id:"credentials",
            name:"Credentials",
            credentials:{
                 email: { label: "Email", type: "text",  },
                 password: { label: "Password", type: "password" }
            },
            async authorize(credentials:any):Promise<any>{
                await dbConnect()
                try {
                    const user=await UserModel.findOne({
                        $or:[
                            {email:credentials.identifier},
                            {username:credentials.identifier}

                        ]
                       
                    })
                     if(!user){
                            throw new Error ("user not found this email")
                        }
                        if(!user.isVerified){
                            throw new Error ("please verify account before login")
                        }
                      const ifPasswordCorrect=  await bcrypt.compare(credentials.password,user.password)
                      if(ifPasswordCorrect){
                        return user
                      }else{
                        throw new Error ("incorrect password")
                      }
                    
                } catch (err:any) {
                    throw  new Error(err)
                }
            }

        })
    ],
    callbacks:{
         
    async jwt({ token, user,  }) {
        if(user){
            token._id=user._id?.toString();
            token.isVerified=user.isVerified;
            token.isAcceptingMessages=user.isAcceptingMessages;
            token.username=user.username;
        }



      return token
    },
    async session({ session, token }) {
            if(token){
                session.user.username=token.username;
                session.user.isAcceptingMessages=token.isAcceptingMessages;
                session.user.isVerified=token.isVerified;
                session.user.username=token.username
            }



      return session
    },

    },
    pages:{
        signIn:'/sign-in'
    },
    session:{
        strategy:'jwt'
    },
   

   secret:process.env.NEXTAUTH_SECRET,


}

