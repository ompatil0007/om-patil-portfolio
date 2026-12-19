import { certificates } from '../../../lib/data';
import CertDetail from '../../../components/CertDetail';

export function generateStaticParams() { return certificates.map((c) => ({ slug: c.slug })); }
export function generateMetadata({ params }) {
  const c = certificates.find((x) => x.slug === params.slug);
  return { title: c ? c.title : 'Certificate', description: c?.description };
}
export default function Page() { return <CertDetail />; }
