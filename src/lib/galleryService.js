import { connectDB, isMongoConfigured } from './mongodb';
import { GalleryItem } from '../models/GalleryItem';
import { GALLERY_ITEMS as STATIC_GALLERY_ITEMS } from '../data/toursData';

function serializeStaticGallery() {
  return STATIC_GALLERY_ITEMS.map((item) => ({
    id: `static-${item.id}`,
    title: item.title,
    location: item.location,
    category: item.category,
    image: typeof item.image === 'string' ? item.image : item.image.src,
    portrait: Boolean(item.portrait),
    source: 'static',
  }));
}

export async function getPublishedGalleryItems() {
  const staticItems = serializeStaticGallery();

  if (!isMongoConfigured()) {
    return staticItems;
  }

  try {
    await connectDB();
    const dbDocs = await GalleryItem.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .lean();

    const dbItems = dbDocs.map((doc) => ({
      id: doc._id.toString(),
      title: doc.title,
      location: doc.location,
      category: doc.category,
      image: doc.imageUrl,
      portrait: Boolean(doc.portrait),
      source: 'db',
    }));

    return [...dbItems, ...staticItems];
  } catch (err) {
    console.error('Failed to load MongoDB gallery items:', err);
    return staticItems;
  }
}
