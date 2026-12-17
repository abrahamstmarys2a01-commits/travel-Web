'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Image as ImageIcon,
  Inbox,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import AdminShell from '../../../components/admin/AdminShell';

export default function AdminDashboardPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, confirmed: 0 });
  const [galleryCount, setGalleryCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [configError, setConfigError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadDashboard() {
      try {
        const [enqRes, galRes] = await Promise.all([
          fetch('/api/admin/enquiries', { credentials: 'include', cache: 'no-store' }),
          fetch('/api/admin/gallery', { credentials: 'include', cache: 'no-store' }),
        ]);
        const enqData = await enqRes.json();
        const galData = await galRes.json();

        if (!active) return;

        if (!enqRes.ok) {
          setConfigError(enqData.error || 'Database configuration needed.');
        } else {
          setEnquiries((enqData.enquiries || []).slice(0, 5));
          setStats(enqData.stats || { total: 0, new: 0, confirmed: 0 });
        }

        if (galRes.ok) {
          setGalleryCount((galData.items || []).length);
        }
      } catch {
        if (active) setConfigError('Unable to load dashboard data.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadDashboard();
    return () => {
      active = false;
    };
  }, []);

  return (
    <AdminShell
      title="Dashboard Overview"
      subtitle="Manage incoming customer enquiries and upload new photos to the public Gallery."
    >
      {configError && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-semibold">MongoDB / Environment Setup Required</p>
            <p className="mt-0.5 text-xs text-amber-900">{configError}</p>
          </div>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Enquiries', value: stats.total, icon: Inbox, accent: 'bg-[#091B3A] text-[#F4CC75]' },
          { label: 'New Enquiries', value: stats.new, icon: Sparkles, accent: 'bg-[#E5B85B] text-[#091B3A]' },
          { label: 'Confirmed Trips', value: stats.confirmed, icon: CheckCircle2, accent: 'bg-emerald-600 text-white' },
          { label: 'Uploaded Gallery Photos', value: galleryCount, icon: ImageIcon, accent: 'bg-[#183B70] text-[#F4CC75]' },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="flex items-center justify-between rounded-2xl border border-[#E5B85B]/30 bg-white p-6 shadow-sm"
            >
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#4B5870] uppercase">
                  {card.label}
                </p>
                <p className="font-display mt-2 text-3xl font-bold text-[#091B3A]">
                  {loading ? '—' : card.value}
                </p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.accent}`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Link
          href="/admin/enquiries"
          className="group flex items-center justify-between rounded-3xl border border-[#E5B85B]/30 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C8993B] hover:shadow-md"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#091B3A] text-[#F4CC75]">
              <Inbox className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#091B3A]">
                View &amp; Manage Enquiries
              </h2>
              <p className="text-xs text-[#4B5870]">
                Update lead status, add follow-up notes, or reply on WhatsApp.
              </p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 text-[#C8993B] transition group-hover:translate-x-1" />
        </Link>

        <Link
          href="/admin/gallery"
          className="group flex items-center justify-between rounded-3xl border border-[#E5B85B]/30 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C8993B] hover:shadow-md"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5B85B] text-[#091B3A]">
              <UploadCloud className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#091B3A]">
                Upload Gallery Photos
              </h2>
              <p className="text-xs text-[#4B5870]">
                Upload tour photos via Cloudinary &amp; publish instantly to /gallery.
              </p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 text-[#C8993B] transition group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Recent Enquiries Preview */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-[#E5B85B]/30 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E5B85B]/20 px-6 py-4">
          <h2 className="font-display text-xl font-bold text-[#091B3A]">Recent Enquiries</h2>
          <Link
            href="/admin/enquiries"
            className="text-xs font-semibold text-[#C8993B] hover:underline"
          >
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-[#4B5870]">Loading recent enquiries...</div>
        ) : enquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#4B5870]">
            No enquiries stored in MongoDB yet. Enquiries submitted on /contact will appear here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF6EE] text-xs font-bold tracking-wider text-[#091B3A] uppercase">
                <tr>
                  <th className="px-6 py-3">Ref</th>
                  <th className="px-6 py-3">Customer</th>
                  <th className="px-6 py-3">Tour / Destination</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5B85B]/15">
                {enquiries.map((enq) => (
                  <tr key={enq._id} className="hover:bg-[#FAF6EE]/60">
                    <td className="px-6 py-3.5 font-mono text-xs font-semibold text-[#C8993B]">
                      {enq.enquiryId}
                    </td>
                    <td className="px-6 py-3.5">
                      <p className="font-semibold text-[#091B3A]">{enq.fullName}</p>
                      <p className="text-xs text-[#4B5870]">{enq.mobileNumber}</p>
                    </td>
                    <td className="px-6 py-3.5">
                      <p className="font-medium text-[#091B3A]">{enq.tourCategory}</p>
                      <p className="text-xs text-[#4B5870]">{enq.destination || '—'}</p>
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="inline-block rounded-full bg-[#FAF6EE] px-3 py-1 text-xs font-semibold text-[#091B3A] ring-1 ring-[#E5B85B]/40">
                        {enq.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#4B5870]">
                      {new Date(enq.createdAt).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
