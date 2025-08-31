import ProductForm from '../../components/ProductForm';
import { addProductAction } from '../../actions/productActions';

export const metadata = {
  title: 'Add Product - Product Manager',
  description: 'Add a new product to the catalog',
};

export default function AddProductPage() {
  return (
    <ProductForm
      action={addProductAction}
      title="Add New Product"
      buttonText="Add Product"
    />
  );
}
