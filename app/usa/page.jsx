import { markets } from '@/lib/global';
import MarketPage from '@/components/global/MarketPage';

const m = markets.usa;
export const metadata = {
  title: m.title,
  description: m.description,
  alternates: { canonical: '/usa' },
  openGraph: { title: m.title, description: m.description, url: '/usa' },
};
export const revalidate = 3600;

export default function Page() {
  return <MarketPage m={m} />;
}
