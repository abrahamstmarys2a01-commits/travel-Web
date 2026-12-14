import GalleryView from '../../views/GalleryView';
import { getPublishedGalleryItems } from '../../lib/galleryService';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Photo Gallery',
  description:
    'Browse real travel memories from SS Holidays cruise tours, international vacations, family group tours, and our Tiruchirappalli office.',
};

export default async function GalleryPage() {
  const items = await getPublishedGalleryItems();
  return <GalleryView items={items} />;
}
