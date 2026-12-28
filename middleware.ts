import withAuth from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(){



        return NextResponse.next()
    },
    {
        callbacks:{
            authorized: ({token,req}) => {
                 const {pathname} = req.nextUrl

                if(
                    pathname.startsWith("/api/auth") || 
                    pathname === "/login" ||
                    pathname === "/register"
                ){
                    return true
                }

                if(
                    pathname === "/" ||
                    pathname === "/about" ||
                    pathname === "/contact" ||
                    pathname === "/services" ||
                    pathname === "/privacy" ||
                    pathname.startsWith("/team/") ||
                    pathname.startsWith("/hackathon/") ||
                    pathname.startsWith("/api/videos") ||
                    pathname.startsWith("/api/chatbot")
                ){
                    return true
                }
                
                return !!token
            }
        }
    }
)

export const config ={
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|public/|.*\\.(?:jpg|jpeg|png|gif|svg|webp|ico)$).*)",
    ]
}