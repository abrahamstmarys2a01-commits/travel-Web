'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Calendar,
  MessageCircle,
  Phone,
  Search,
  Trash2,
  Users,
  Wallet,
  Save,
  AlertTriangle,
} from 'lucide-react';
import AdminShell from '../../../../components/admin/AdminShell';

const STATUS_OPTIONS = ['All', 'New', 'Contacted', 'Quoted', 'Confirmed', 'Closed'];
const EDITABLE_STATUSES = ['New', 'Contacted', 'Quoted', 'Confirmed', 'Closed'];

const STATUS_BADGE = {
  New: 'bg-amber-100 text-amber-900 border-amber-300',
  Contacted: 'bg-blue-100 text-blue-900 border-blue-300',
  Quoted: 'bg-purple-100 text-purple-900 border-purple-300',
  Confirmed: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  Closed: 'bg-slate-100 text-slate-700 border-slate-300',
};

function buildCustomerWhatsAppLink(mobile, name, destination) {
  const digits = String(mobile || '').replace(/[^0-9]/g, '');
  const formatted = digits.length === 10 ? `91${digits}` : digits;
  const text = `Hello ${name}, thank you for enquiring with SS Holidays regarding ${destination || 'your upcoming trip'}! How can we assist you further?`;
  return `https://wa.me/${formatted}?text=${encodeURIComponent(text)}`;
}

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notesDraft, setNotesDraft] = useState({});
  const [savingId, setSavingId] = useState('');

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'All') params.set('status', statusFilter);
      if (search.trim()) params.set('search', search.trim());

      const res = await fetch(`/api/admin/enquiries?${params.toString()}`, {
        credentials: 'include',
        cache: 'no-store',
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Failed to load enquiries.');
        setEnquiries([]);
      } else {
        setEnquiries(data.enquiries || []);
        const nextNotes = {};
        for (const item of data.enquiries || []) {
          nextNotes[item._id] = item.adminNotes || '';
        }
        setNotesDraft(nextNotes);
      }
    } catch {
      setError('Unable to fetch enquiries.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    const timer = setTimeout(fetchEnquiries, 200);
    return () => clearTimeout(timer);
  }, [fetchEnquiries]);

  const handleStatusChange = async (id, nextStatus) => {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setEnquiries((prev) => prev.map((e) => (e._id === id ? data.enquiry : e)));
      }
    } finally {
      setSavingId('');
    }
  };

  const handleSaveNotes = async (id) => {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminNotes: notesDraft[id] || '' }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setEnquiries((prev) => prev.map((e) => (e._id === id ? data.enquiry : e)));
      }
    } finally {
      setSavingId('');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e._id !== id));
    }
  };

  return (
    <AdminShell
      title="Customer Enquiries"
      subtitle="All enquiries submitted on the website are stored here in MongoDB alongside WhatsApp handoff."
    >
      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#E5B85B]/30 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {STATUS_OPTIONS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                statusFilter === st
                  ? 'bg-[#091B3A] text-[#F4CC75]'
                  : 'bg-[#FAF6EE] text-[#091B3A] hover:bg-[#F3ECDD]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B768B]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, mobile, destination..."
            className="w-full rounded-full border border-[#091B3A]/15 bg-[#FAF6EE]/60 py-2 pr-4 pl-10 text-sm text-[#091B3A] focus:border-[#C8993B] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-[#E5B85B]/25 bg-white p-10 text-center text-sm text-[#4B5870]">
          Loading enquiries...
        </div>
      ) : enquiries.length === 0 ? (
        <div className="rounded-2xl border border-[#E5B85B]/25 bg-white p-10 text-center text-sm text-[#4B5870]">
          No enquiries found matching your filter.
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((enq) => (
            <article
              key={enq._id}
              className="rounded-3xl border border-[#E5B85B]/30 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#E5B85B]/20 pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#C8993B]">
                      {enq.enquiryId}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                        STATUS_BADGE[enq.status] || STATUS_BADGE.New
                      }`}
                    >
                      {enq.status}
                    </span>
                    <span className="text-xs text-[#6B768B]">
                      {new Date(enq.createdAt).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <h2 className="font-display mt-1 text-xl font-bold text-[#091B3A]">
                    {enq.fullName}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`tel:${enq.mobileNumber}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#091B3A]/20 bg-[#FAF6EE] px-3.5 py-1.5 text-xs font-semibold text-[#091B3A] hover:border-[#C8993B]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{enq.mobileNumber}</span>
                  </a>
                  <a
                    href={buildCustomerWhatsAppLink(
                      enq.mobileNumber,
                      enq.fullName,
                      enq.destination
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-95"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Reply on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDelete(enq._id)}
                    className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 grid gap-3 text-xs text-[#4B5870] sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-[#FAF6EE] p-3">
                  <span className="font-semibold text-[#091B3A]">Category &amp; Destination</span>
                  <p className="mt-0.5 text-sm font-semibold text-[#C8993B]">
                    {enq.tourCategory}
                  </p>
                  <p>{enq.destination || 'Not specified'}</p>
                </div>
                <div className="rounded-xl bg-[#FAF6EE] p-3">
                  <span className="flex items-center gap-1 font-semibold text-[#091B3A]">
                    <Users className="h-3.5 w-3.5 text-[#C8993B]" /> Travellers
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#091B3A]">{enq.travellers}</p>
                </div>
                <div className="rounded-xl bg-[#FAF6EE] p-3">
                  <span className="flex items-center gap-1 font-semibold text-[#091B3A]">
                    <Calendar className="h-3.5 w-3.5 text-[#C8993B]" /> Preferred Date
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#091B3A]">
                    {enq.travelDate || 'Flexible'}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAF6EE] p-3">
                  <span className="flex items-center gap-1 font-semibold text-[#091B3A]">
                    <Wallet className="h-3.5 w-3.5 text-[#C8993B]" /> Budget
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#091B3A]">
                    {enq.budget || 'Flexible'}
                  </p>
                </div>
              </div>

              {enq.requirements && (
                <div className="mt-3 rounded-xl border border-[#E5B85B]/20 bg-[#FAF6EE]/60 px-4 py-2.5 text-xs text-[#3E4B63]">
                  <strong className="text-[#091B3A]">Requirements:</strong> {enq.requirements}
                </div>
              )}

              {/* Status & Notes Controls */}
              <div className="mt-4 flex flex-col gap-3 border-t border-[#E5B85B]/15 pt-4 md:flex-row md:items-center">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-[#091B3A]">Status:</label>
                  <select
                    value={enq.status}
                    disabled={savingId === enq._id}
                    onChange={(e) => handleStatusChange(enq._id, e.target.value)}
                    className="rounded-lg border border-[#091B3A]/20 bg-[#FAF6EE] px-3 py-1.5 text-xs font-semibold text-[#091B3A] focus:border-[#C8993B] focus:outline-none"
                  >
                    {EDITABLE_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-1 gap-2">
                  <input
                    type="text"
                    placeholder="Add internal follow-up notes (quote sent, callback date)..."
                    value={notesDraft[enq._id] ?? ''}
                    onChange={(e) =>
                      setNotesDraft((prev) => ({ ...prev, [enq._id]: e.target.value }))
                    }
                    className="flex-1 rounded-lg border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-3 py-1.5 text-xs text-[#091B3A] focus:border-[#C8993B] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={savingId === enq._id}
                    onClick={() => handleSaveNotes(enq._id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#091B3A] px-3.5 py-1.5 text-xs font-semibold text-[#F4CC75] hover:bg-[#133163] disabled:opacity-60"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
