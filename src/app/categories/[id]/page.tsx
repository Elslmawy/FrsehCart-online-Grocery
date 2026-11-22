import CategoryDetailsClient from "./CategoryDetailsClient";

export async function generateStaticParams() {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
    const json = await res.json();
    const categories = json.data || [];
    return categories.map((cat: { _id: string }) => ({
      id: String(cat._id),
    }));
  } catch {
    return [];
  }
}

export default async function CategoryDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CategoryDetailsClient id={id} />;
}
