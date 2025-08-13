import { NextResponse, NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get("userSession")?.value;

  const isLoggedIn = Boolean(sessionCookie);

  // Rutas que requieren login
  if (["/dashboard", "/cart"].includes(pathname) && !isLoggedIn) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Rutas que NO deberían verse si ya estás logueado
  if (["/login", "/register"].includes(pathname) && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}


// import { NextResponse, NextRequest } from "next/server";

// export function middleware(request: NextRequest) {
//     const {pathname} = request.nextUrl;

//     if((pathname === "/dashboard" || pathname === "/cart")  && !request.cookies.get("userSession")?.value) {
// return NextResponse.redirect(new URL('/', request.url))
//     }else if((pathname === "/login" || pathname === "/register")  && !request.cookies.get("userSession")?.value) {
// return NextResponse.redirect(new URL('/', request.url))
//     }else {
//         return NextResponse.next()
//     }
// }