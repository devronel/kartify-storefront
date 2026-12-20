import ProductDetail from "@/components/shop/product-details";
import { apiServer } from "@/lib/api-server";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

type Props = {
  params: Promise<{ slug: string }>;
};

// 1. Wrap with React's cache() so Axios only runs ONCE per request
// 2. Catch errors here so generateMetadata doesn't crash on a 404
const getProductDetails = cache(async (slug: string) => {
  try {
    const response = await apiServer(`/api/products/${slug}`);
    return response.data;
  } catch (error) {
    return null;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductDetails(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: product.name,
    description: product.shortDescription
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductDetails(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <ProductDetail {...product} />
    </div>
  );
}
