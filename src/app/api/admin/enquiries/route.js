import { NextResponse } from 'next/server';
import { connectDB, isMongoConfigured } from '../../../../lib/mongodb';
import { Enquiry, ENQUIRY_STATUSES } from '../../../../models/Enquiry';
import { getAdminSession } from '../../../../lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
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
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get('status') || 'All';
    const search = (searchParams.get('search') || '').trim();

    const query = {};
    if (statusFilter !== 'All' && ENQUIRY_STATUSES.includes(statusFilter)) {
      query.status = statusFilter;
    }
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      query.$or = [
        { fullName: regex },
        { mobileNumber: regex },
        { destination: regex },
        { tourCategory: regex },
        { enquiryId: regex },
      ];
    }

    const [enquiries, totalCount, newCount, confirmedCount] = await Promise.all([
      Enquiry.find(query).sort({ createdAt: -1 }).lean(),
      Enquiry.countDocuments({}),
      Enquiry.countDocuments({ status: 'New' }),
      Enquiry.countDocuments({ status: 'Confirmed' }),
    ]);

    return NextResponse.json({
      ok: true,
      enquiries: enquiries.map((item) => ({
        ...item,
        _id: item._id.toString(),
      })),
      stats: {
        total: totalCount,
        new: newCount,
        confirmed: confirmedCount,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Failed to fetch enquiries.' },
      { status: 500 }
    );
  }
}
