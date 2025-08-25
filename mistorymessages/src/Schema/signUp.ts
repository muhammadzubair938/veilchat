import {z} from 'zod'

export const usernameValidation=z
.string()
.min(2,"uername must be atleast 2 character")
.max(20,"username must be morethen 20 character")
.regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"username must not contain special character")



export const signUpSchema=z.object({
    username:usernameValidation,
    email:z.string().email({message:"invalid email"}),
    password:z.string().min(6,{message:"password must be atleast 6 character"})

})