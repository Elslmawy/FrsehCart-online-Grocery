import ProductDetailsClient from "./ProductDetailsClient";

export async function generateStaticParams() {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/products?limit=100"
    );
    const json = await res.json();
    const products = json.data || [];
    return products.map((prod: { _id?: string; id?: string }) => ({
      id: String(prod._id || prod.id),
    }));
  } catch {
    return [];
  }
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProductDetailsClient id={id} />;
}
