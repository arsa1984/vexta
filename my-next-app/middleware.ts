import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // 👈 اینو از access_token به token تغییر بده
  const token = request.cookies.get('token')?.value;

  const url = request.nextUrl.clone();
  const protectedPaths = ['/dashboard'];
  const isProtected = protectedPaths.some((path) => url.pathname.startsWith(path));

  if (isProtected && !token) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'], // فقط مسیرهای داشبورد
};



// import { NextRequest, NextResponse } from 'next/server';

// export function middleware(request: NextRequest) {
//   const token = request.cookies.get('access_token')?.value;

//   const url = request.nextUrl.clone();
//   const protectedPaths = ['/dashboard'];
//   const isProtected = protectedPaths.some(path => url.pathname.startsWith(path));

//   if (isProtected && !token) {
//     url.pathname = '/login';
//     return NextResponse.redirect(url);
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ['/dashboard/:path*'],
// };
