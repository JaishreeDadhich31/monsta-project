import { NextResponse } from 'next/server'

export function proxy(request) {

    let cookies = request.cookies.get('user_login')?.value;

    var islogin 

    if(cookies == undefined){
        islogin = 0 ;
    }
    else
    {
        islogin = 1 ;
    }

    

    if (islogin == 1 && request.nextUrl.pathname.startsWith('/login-register')) {

        return NextResponse.redirect(new URL('/', request.url))

    }

    if (islogin == 0 && request.nextUrl.pathname.startsWith('/my-dashboard')) {

        return NextResponse.redirect(new URL('/login-register', request.url))

    }

    if (islogin == 0 && request.nextUrl.pathname.startsWith('/checkout')) {

    return NextResponse.redirect(new URL('/login-register', request.url))
    
    }

    return NextResponse.next();

}