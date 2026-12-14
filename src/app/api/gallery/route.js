import { NextResponse } from 'next/server';
import { getPublishedGalleryItems } from '../../../lib/galleryService';

export const dynamic = 'force-dynamic';

export async function GET() {
  const items = await getPublishedGalleryItems();
  return NextResponse.json({ ok: true, items });
}
