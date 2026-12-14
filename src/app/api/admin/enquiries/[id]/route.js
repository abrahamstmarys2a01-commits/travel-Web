import { NextResponse } from 'next/server';
import { connectDB, isMongoConfigured } from '../../../../../lib/mongodb';
import { Enquiry, ENQUIRY_STATUSES } from '../../../../../models/Enquiry';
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

    if (body.status !== undefined) {
      if (!ENQUIRY_STATUSES.includes(body.status)) {
        return NextResponse.json({ ok: false, error: 'Invalid status value.' }, { status: 400 });
      }
      update.status = body.status;
    }

    if (body.adminNotes !== undefined) {
      update.adminNotes = String(body.adminNotes || '').trim();
    }

    await connectDB();
    const updated = await Enquiry.findByIdAndUpdate(id, update, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ ok: false, error: 'Enquiry not found.' }, { status: 404 });
    }

    return NextResponse.json({
      ok: true,
      enquiry: { ...updated, _id: updated._id.toString() },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Failed to update enquiry.' },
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
    const deleted = await Enquiry.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ ok: false, error: 'Enquiry not found.' }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Failed to delete enquiry.' },
      { status: 500 }
    );
  }
}
