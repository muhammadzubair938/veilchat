import { NextRequest,NextResponse } from "next/server"
//import type { NextRequest } from "next/server"
export { default } from "next-auth/middleware"
import { getToken } from "next-auth/jwt"
//import { get } from "http"



//import { config } from "node:process"
export async function middleware(request:NextRequest){
    const token= await getToken({req: request})
    const url = request.nextUrl
    if(token &&
        (
            url.pathname.startsWith('/sign-in')||
            url.pathname.startsWith('/sign-up')||
            url.pathname.startsWith('/')||
            url.pathname.startsWith('/verify')
        )
    )


    {
    return NextResponse.redirect(new URL('/home',request.url))
  }

    if(!token && url.pathname.startsWith('/dashboard')){
  return NextResponse.redirect(new URL('/sign-in',request.url));    
 }
 


}

export  const config ={
    matcher:[
        '/sign-in',
        '/sign-up',
        '/dashboard/:path*',
        '/',
        '/verify/:path*'

    ]
}
    
   /*import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

// Ye line optional hai agar tum NextAuth ka default middleware use kar rahe ho
export { default } from "next-auth/middleware";

export async function middleware(request: NextRequest) {
  // ✅ Yahan SECRET pass karni zaroori hai
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const url = request.nextUrl;

  if (
    token &&
    (
      url.pathname.startsWith('/sign-in') ||
      url.pathname.startsWith('/sign-up') ||
      url.pathname === '/' ||
      url.pathname.startsWith('/verify')
    )
  ) {
    // ✅ Agar user logged in hai aur woh sign-in ya sign-up pe ja raha hai to usko /home bhej do
    return NextResponse.redirect(new URL('/home', request.url));
  }

  // Baqi requests ko allow karo
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/sign-in',
    '/sign-up',
    '/dashboard/:path*',
    '/',
    '/verify/:path*',
  ],









};*/
/*import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

// 👇 Main middleware function
export async function middleware(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET, // ✅ Fix: pass the secret here
  });

  const url = request.nextUrl;

  if (
    token &&
    (
      url.pathname.startsWith('/sign-in') ||
      url.pathname.startsWith('/sign-up') ||
      url.pathname.startsWith('/') ||
      url.pathname.startsWith('/verify')
    )
  ) {
    // ✅ Fix: add curly braces around return block
    return NextResponse.redirect(new URL('/home', request.url));
  }

  // ✅ If no redirection needed, return next
  return NextResponse.next();
}

// ✅ Config matcher
export const config = {
  matcher: [
    '/sign-in',
    '/sign-up',
    '/dashboard/:path*',
    '/',
    '/verify/:path*'
  ]
};*/
