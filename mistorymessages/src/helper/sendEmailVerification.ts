import { resend } from "../lib/resend";
import VerificationEmail from "../../email/VerificationEmail";
import { ApiResponse } from "../types/apiResponse";
import { success } from "zod";


export async function sendVerificationEmail(
    email:string,
    username:string,
    verifyCode:string,


):Promise<ApiResponse>{
    try{
        await resend.emails.send({
  from: 'onboarding@resend.dev',
  to: email,
  subject: ' veil chat verification email',
  react: VerificationEmail({username,otp:verifyCode}) ,
});
        return{success:true,message:' verification email send successfully'}


    }catch(emailError){
        console.error("error sending email verification",emailError)
        return{success:false,message:'failed to send verification email'}

    }
}