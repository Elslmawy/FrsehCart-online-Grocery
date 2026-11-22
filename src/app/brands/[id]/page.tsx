import BrandDetailsClient from "./BrandDetailsClient";

export async function generateStaticParams() {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands?limit=100");
    const json = await res.json();
    const brands = json.data || [];
    return brands.map((b: { _id: string }) => ({
      id: String(b._id),
    }));
  } catch {
    return [];
  }
}

export default async function BrandDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BrandDetailsClient id={id} />;
}
