// app/api/login/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const data = await request.json();
  // Process login logic here
  return NextResponse.json({ message: 'Login successful' });
}
