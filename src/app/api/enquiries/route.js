import { NextResponse } from 'next/server';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../../../config/company';
import { connectDB, isMongoConfigured } from '../../../lib/mongodb';
import { Enquiry } from '../../../models/Enquiry';

export async function POST(request) {
  try {
    const body = await request.json();
    const fullName = String(body.fullName || '').trim();
    const mobileNumber = String(body.mobileNumber || '').trim();
    const tourCategory = String(body.tourCategory || 'Local Tour').trim();
    const destination = String(body.destination || '').trim();
    const travellers = String(body.travellers || 'Not specified').trim();
    const travelDate = String(body.travelDate || 'Flexible').trim();
    const budget = String(body.budget || 'Flexible').trim();
    const requirements = String(body.requirements || '').trim();

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your full name (at least 2 characters).' },
        { status: 400 }
      );
    }

    const digitsOnly = mobileNumber.replace(/[^0-9]/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid 10 to 15 digit mobile / WhatsApp number.' },
        { status: 400 }
      );
    }

    const enquiryId = `SS-${Date.now().toString(36).toUpperCase()}`;
    let savedToDb = false;

    if (isMongoConfigured()) {
      try {
        await connectDB();
        await Enquiry.create({
          enquiryId,
          fullName,
          mobileNumber,
          tourCategory,
          destination,
          travellers,
          travelDate,
          budget,
          requirements,
          status: 'New',
        });
        savedToDb = true;
      } catch (dbErr) {
        console.error('MongoDB enquiry save failed:', dbErr);
      }
    }

    const lines = [
      `*New Tour Enquiry — ${COMPANY_CONFIG.fullName}*`,
      `----------------------------------`,
      `*Enquiry Ref:* ${enquiryId}`,
      `*Full Name:* ${fullName}`,
      `*Mobile Number:* ${mobileNumber}`,
      `*Tour Category:* ${tourCategory}`,
      `*Preferred Destination:* ${destination || 'Not specified'}`,
      `*Number of Travellers:* ${travellers}`,
      `*Preferred Travel Date:* ${travelDate}`,
      `*Expected Budget:* ${budget}`,
      `*Additional Requirements:* ${requirements || 'None'}`,
      `----------------------------------`,
      `Sent from ${COMPANY_CONFIG.fullName} Website`,
    ];

    const message = lines.join('\n');
    const whatsappUrl = buildWhatsAppUrl(message);

    return NextResponse.json({
      ok: true,
      enquiryId,
      savedToDb,
      message,
      whatsappUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
