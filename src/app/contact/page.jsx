import { Suspense } from 'react';
import ContactView from '../../views/ContactView';

export const metadata = {
  title: 'Contact & Tour Enquiry',
  description:
    'Contact SS Holidays in Crawford Colony, Tiruchirappalli or submit your tour, passport, visa, cab, or train enquiry directly via WhatsApp.',
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#FAF6EE]" />}>
      <ContactView />
    </Suspense>
  );
}
