import { NextResponse } from 'next/server';
import { getFolderImages } from '@/lib/googleDrive';

export async function GET() {
  try {
    const images = await getFolderImages();
    return NextResponse.json({ success: true, images });
  } catch (error) {
    console.error('Drive API Error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch images' }, { status: 500 });
  }
}
