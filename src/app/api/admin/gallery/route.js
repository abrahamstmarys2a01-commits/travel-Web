import { NextResponse } from 'next/server';
import { connectDB, isMongoConfigured } from '../../../../lib/mongodb';
import {
  deleteCloudinaryImage,
  isCloudinaryConfigured,
  uploadImageBuffer,
} from '../../../../lib/cloudinary';
import { GALLERY_CATEGORIES, GalleryItem } from '../../../../models/GalleryItem';
import { getAdminSession } from '../../../../lib/auth';

export const dynamic = 'force-dynamic';

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const IMAGE_EXTENSION_RE = /\.(jpe?g|png|webp|gif|avif)$/i;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: 'MONGODB_URI is not configured.' },
      { status: 503 }
    );
  }

  try {
    await connectDB();
    const items = await GalleryItem.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({
      ok: true,
      items: items.map((item) => ({ ...item, _id: item._id.toString() })),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Failed to load gallery items.' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: 'MONGODB_URI is not configured.' },
      { status: 503 }
    );
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { ok: false, error: 'Cloudinary environment variables are not configured.' },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const title = String(formData.get('title') || '').trim();
    const location = String(formData.get('location') || '').trim();
    const category = String(formData.get('category') || 'Group Tours').trim();
    const portraitInput = formData.get('portrait');

    if (!file || typeof file === 'string') {
      return NextResponse.json({ ok: false, error: 'Please select an image file.' }, { status: 400 });
    }

    if (!title || !location) {
      return NextResponse.json(
        { ok: false, error: 'Title and location are required.' },
        { status: 400 }
      );
    }

    if (!GALLERY_CATEGORIES.includes(category)) {
      return NextResponse.json({ ok: false, error: 'Invalid gallery category.' }, { status: 400 });
    }

    const hasImageMime = Boolean(file.type && file.type.startsWith('image/'));
    const hasImageExt = Boolean(file.name && IMAGE_EXTENSION_RE.test(file.name));
    if (!hasImageMime && !hasImageExt) {
      return NextResponse.json(
        { ok: false, error: 'Only image files (JPG, PNG, WebP) are supported.' },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'Image size must be 10 MB or smaller.' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploaded = await uploadImageBuffer(buffer, 'ss-holidays/gallery');
    const isPortrait =
      portraitInput === 'auto'
        ? uploaded.height > uploaded.width
        : portraitInput === 'true';

    try {
      await connectDB();
      const created = await GalleryItem.create({
        title,
        location,
        category,
        imageUrl: uploaded.secureUrl,
        publicId: uploaded.publicId,
        portrait: isPortrait,
        isPublished: true,
      });

      const plain = created.toObject();
      return NextResponse.json(
        {
          ok: true,
          item: { ...plain, _id: plain._id.toString() },
        },
        { status: 201 }
      );
    } catch (dbErr) {
      await deleteCloudinaryImage(uploaded.publicId).catch(() => {});
      throw dbErr;
    }
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Image upload failed.' },
      { status: 500 }
    );
  }
}
