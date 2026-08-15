import { NextResponse } from 'next/server';
import { handleLogin } from '@/app/api/v1/login/route';

export async function POST(request) {
  return handleLogin(request);
}
