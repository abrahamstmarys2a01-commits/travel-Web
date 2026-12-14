import { NextResponse } from 'next/server';
import { connectDB, isMongoConfigured } from '../../../../../lib/mongodb';
import { deleteCloudinaryImage } from '../../../../../lib/cloudinary';
import { GALLERY_CATEGORIES, GalleryItem } from '../../../../../models/GalleryItem';
import { getAdminSession } from '../../../../../lib/auth';

export async function PATCH(request, context) {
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
    const { id } = await context.params;
    const body = await request.json();
    const update = {};

    if (body.title !== undefined) update.title = String(body.title).trim();
    if (body.location !== undefined) update.location = String(body.location).trim();
    if (body.category !== undefined) {
      if (!GALLERY_CATEGORIES.includes(body.category)) {
        return NextResponse.json({ ok: false, error: 'Invalid category.' }, { status: 400 });
      }
      update.category = body.category;
    }
    if (body.portrait !== undefined) update.portrait = Boolean(body.portrait);
    if (body.isPublished !== undefined) update.isPublished = Boolean(body.isPublished);

    await connectDB();
    const updated = await GalleryItem.findByIdAndUpdate(id, update, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ ok: false, error: 'Gallery item not found.' }, { status: 404 });
    }

    return NextResponse.json({
      ok: true,
      item: { ...updated, _id: updated._id.toString() },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Failed to update gallery item.' },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, context) {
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
    const { id } = await context.params;
    await connectDB();
    const deleted = await GalleryItem.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ ok: false, error: 'Gallery item not found.' }, { status: 404 });
    }

    if (deleted.publicId) {
      try {
        await deleteCloudinaryImage(deleted.publicId);
      } catch (cloudErr) {
        console.error('Cloudinary cleanup failed:', cloudErr);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Failed to delete gallery item.' },
      { status: 500 }
    );
  }
}
