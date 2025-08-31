import { notFound } from 'next/navigation';
import ProductForm from '../../../components/ProductForm';
import { editProductAction } from '../../../actions/productActions';

async function fetchProduct(id) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/product?id=${id}`, {
      cache: 'no-store'
    });
    
    if (!res.ok) {
      return null;
    }
    
    const data = await res.json();
    return data.product;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const {id} = await params;
  const product = await fetchProduct(id);
  
  return {
    title: product ? `Edit ${product.name} - Product Manager` : 'Product Not Found',
    description: product ? `Edit product: ${product.name}` : 'Product not found',
  };
}

export default async function EditProductPage({ params }) {
  const {id} = await params;
  const product = await fetchProduct(id);
  if (!product) {
    notFound();
  }

  return (
    <ProductForm
      action={editProductAction}
      initialData={product}
      title={`Edit Product: ${product.name}`}
      buttonText="Update Product"
    />
  );
}
