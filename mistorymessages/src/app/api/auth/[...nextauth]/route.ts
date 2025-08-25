/*import NextAuth from "next-auth";
import { authOptions } from "./options";

const handler = NextAuth(authOptions)

export{handler as GET ,handler as POST}*/
//import { authOptions as nextAuthOptions } from "./options";

//export async function GET() {
 //return Response.json({
    //secret: nextAuthOptions.secret,
 // });
//}
import NextAuth from "next-auth/next";
import { authOptions } from "./options";

const handler = NextAuth(authOptions)

export {handler as GET, handler as POST}