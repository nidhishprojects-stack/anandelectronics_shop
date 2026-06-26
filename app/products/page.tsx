import { Suspense } from "react";
import ProductsPage from "./ProductsPage";

export default function Page() {
  return (
    <Suspense fallback={<div className="container-main py-10">Loading products...</div>}>
      <ProductsPage />
    </Suspense>
  );
}
