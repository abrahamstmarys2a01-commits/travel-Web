'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  MapPin,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import AdminShell from '../../../../components/admin/AdminShell';

const CATEGORIES = [
  'International',
  'Cruise Tours',
  'Group Tours',
  'Local',
  'Domestic',
  'Our Office',
];

export default function AdminGalleryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Upload state
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('Group Tours');
  const [portraitMode, setPortraitMode] = useState('auto');
  const [uploading, setUploading] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState(null);

  const loadGallery = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/gallery', {
        credentials: 'include',
        cache: 'no-store',
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Failed to load gallery items.');
      } else {
        setItems(data.items || []);
      }
    } catch {
      setError('Unable to reach server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (!selected) {
      setFile(null);
      setPreviewUrl('');
      return;
    }
    setFile(selected);
    const objectUrl = URL.createObjectURL(selected);
    setPreviewUrl(objectUrl);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setUploadFeedback(null);

    if (!file) {
      setUploadFeedback({ type: 'error', text: 'Please select an image file to upload.' });
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('title', title);
      fd.append('location', location);
      fd.append('category', category);
      fd.append('portrait', portraitMode);

      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        credentials: 'include',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setUploadFeedback({ type: 'error', text: data.error || 'Upload failed.' });
      } else {
        setUploadFeedback({
          type: 'success',
          text: 'Photo uploaded to Cloudinary and published to the Gallery page!',
        });
        setItems((prev) => [data.item, ...prev]);
        setFile(null);
        setPreviewUrl('');
        setTitle('');
        setLocation('');
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    } catch {
      setUploadFeedback({ type: 'error', text: 'Network error during upload.' });
    } finally {
      setUploading(false);
    }
  };

  const handleTogglePublish = async (item) => {
    setError('');
    const res = await fetch(`/api/admin/gallery/${item._id}`, {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPublished: !item.isPublished }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setItems((prev) => prev.map((it) => (it._id === item._id ? data.item : it)));
    } else {
      setError(data.error || 'Failed to update photo visibility.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this photo from Gallery and Cloudinary?')) return;
    setError('');
    const res = await fetch(`/api/admin/gallery/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      setItems((prev) => prev.filter((it) => it._id !== id));
    } else {
      setError(data.error || 'Failed to delete gallery photo.');
    }
  };

  return (
    <AdminShell
      title="Gallery Manager"
      subtitle="Upload new tour photographs to Cloudinary and manage photos shown on the public /gallery page."
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Upload Form */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleUpload}
            className="rounded-3xl border border-[#E5B85B]/35 bg-white p-6 shadow-md"
          >
            <h2 className="font-display text-xl font-bold text-[#091B3A]">
              Upload New Gallery Photo
            </h2>
            <p className="mt-1 text-xs text-[#4B5870]">
              Uploaded images appear immediately on the public Gallery page.
            </p>

            {uploadFeedback && (
              <div
                className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs font-medium ${
                  uploadFeedback.type === 'success'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-red-300 bg-red-50 text-red-800'
                }`}
              >
                {uploadFeedback.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
                <span>{uploadFeedback.text}</span>
              </div>
            )}

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold tracking-wider text-[#091B3A] uppercase">
                  Photo File (JPG, PNG, WebP · Max 10 MB)
                </label>
                <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C8993B]/50 bg-[#FAF6EE]/60 p-5 text-center transition hover:border-[#091B3A] hover:bg-[#FAF6EE]">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Upload preview"
                      className="max-h-48 rounded-xl object-contain"
                    />
                  ) : (
                    <>
                      <UploadCloud className="h-8 w-8 text-[#C8993B]" />
                      <span className="mt-2 text-xs font-semibold text-[#091B3A]">
                        Click to choose a tour photo
                      </span>
                    </>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label htmlFor="galTitle" className="block text-xs font-bold text-[#091B3A] uppercase">
                  Title <span className="text-red-600">*</span>
                </label>
                <input
                  id="galTitle"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Dubai Desert Safari Group"
                  className="mt-1 w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-3.5 py-2.5 text-sm text-[#091B3A] focus:border-[#C8993B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="galLoc" className="block text-xs font-bold text-[#091B3A] uppercase">
                  Location <span className="text-red-600">*</span>
                </label>
                <input
                  id="galLoc"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Dubai, UAE"
                  className="mt-1 w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-3.5 py-2.5 text-sm text-[#091B3A] focus:border-[#C8993B] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="galCat" className="block text-xs font-bold text-[#091B3A] uppercase">
                    Category
                  </label>
                  <select
                    id="galCat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-3 py-2.5 text-sm text-[#091B3A] focus:border-[#C8993B] focus:bg-white focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="galFrame" className="block text-xs font-bold text-[#091B3A] uppercase">
                    Framing
                  </label>
                  <select
                    id="galFrame"
                    value={portraitMode}
                    onChange={(e) => setPortraitMode(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#091B3A]/20 bg-[#FAF6EE]/60 px-3 py-2.5 text-sm text-[#091B3A] focus:border-[#C8993B] focus:bg-white focus:outline-none"
                  >
                    <option value="auto">Auto Detect</option>
                    <option value="false">Landscape (Fill 4:3)</option>
                    <option value="true">Portrait (Full View)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={uploading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#091B3A] to-[#133163] py-3.5 text-sm font-semibold text-[#F4CC75] shadow-md transition hover:brightness-110 disabled:opacity-60"
              >
                <UploadCloud className="h-4 w-4" />
                <span>{uploading ? 'Uploading to Cloudinary...' : 'Upload & Publish Photo'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Uploaded Items List */}
        <div className="lg:col-span-7">
          {error && (
            <div className="mb-4 flex items-center gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs font-medium text-amber-950">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
              <span>{error}</span>
            </div>
          )}

          {loading ? (
            <div className="rounded-3xl border border-[#E5B85B]/25 bg-white p-10 text-center text-sm text-[#4B5870]">
              Loading uploaded gallery photos...
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-3xl border border-[#E5B85B]/25 bg-white p-10 text-center text-sm text-[#4B5870]">
              No dynamic photos uploaded to MongoDB yet. Your 14 built-in SS Holidays photos
              continue to display on /gallery, and any photo you upload here will appear right
              at the top!
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {items.map((item) => (
                <article
                  key={item._id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E5B85B]/30 bg-white shadow-sm"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#091B3A]">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className={`h-full w-full ${
                        item.portrait ? 'object-contain' : 'object-cover'
                      }`}
                    />
                    {!item.isPublished && (
                      <span className="absolute top-3 left-3 rounded-full bg-slate-900/85 px-2.5 py-1 text-[10px] font-bold text-white uppercase">
                        Hidden
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="inline-block rounded-full bg-[#FAF6EE] px-2.5 py-0.5 text-[10px] font-bold text-[#C8993B] uppercase">
                        {item.category}
                      </span>
                      <h3 className="font-display mt-1 text-base font-bold text-[#091B3A]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-[#4B5870]">
                        <MapPin className="h-3 w-3 text-[#C8993B]" />
                        <span>{item.location}</span>
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E5B85B]/20 pt-3">
                      <button
                        type="button"
                        onClick={() => handleTogglePublish(item)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#091B3A]/20 px-3 py-1 text-xs font-semibold text-[#091B3A] hover:bg-[#FAF6EE]"
                      >
                        {item.isPublished ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Hide</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Publish</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
