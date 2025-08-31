import { Suspense } from 'react';
import ProductListing from '../components/ProductListing';
import { ProductListingFallback } from '../components/ProductListingFallback';


export default function HomePage() {
  return (
    <div>
      <Suspense fallback={<ProductListingFallback />}>
        <ProductListing />
      </Suspense>
    </div>
  );
}
