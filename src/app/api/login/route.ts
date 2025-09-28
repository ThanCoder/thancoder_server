import { NextRequest, NextResponse } from 'next/server';
import { signJwt } from '@/libs/auth';

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();
  console.log(username,password);
  

  if (username === 'than' && password === 'than') {
    const token = signJwt({ username });

    const res = NextResponse.json({ success: true });
    res.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60,
      path: '/',
    });
    return res;
  }

  return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
}
