import { markets } from '@/lib/global';
import MarketPage from '@/components/global/MarketPage';

const m = markets.uae;
export const metadata = {
  title: m.title,
  description: m.description,
  alternates: { canonical: '/uae' },
  openGraph: { title: m.title, description: m.description, url: '/uae' },
};
export const revalidate = 3600;

export default function Page() {
  return <MarketPage m={m} />;
}
