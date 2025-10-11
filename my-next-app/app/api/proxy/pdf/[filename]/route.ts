// app/api/proxy/pdf/[filename]/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  req: NextRequest,
  { params }: { params: { filename: string } }
) {
  const filename = params.filename;

  // 🔑 گرفتن توکن از هدر Authorization (فرانت خودش ست کرده)
  const authHeader = req.headers.get('authorization');
  const token = authHeader?.replace('Bearer ', '') || '';

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized: Token not found' }, { status: 401 });
  }
  
  // 📡 ارسال درخواست به بک‌اند
  const backendUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/pdf/view/${filename}`;

  const backendRes = await fetch(backendUrl, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!backendRes.ok) {
    const text = await backendRes.text();
    return new NextResponse(text, { status: backendRes.status });
  }

  // 📑 برگردوندن فایل PDF
  const contentType = backendRes.headers.get('content-type') || 'application/pdf';
  const arrayBuffer = await backendRes.arrayBuffer();

  return new NextResponse(arrayBuffer, {
    headers: {
      'content-type': contentType,
      'content-disposition': backendRes.headers.get('content-disposition') || '',
    },
  });
}