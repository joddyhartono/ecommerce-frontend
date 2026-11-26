import ProductsSection from "@/components/seller/ProductsSection";
import useSellerStore from "@/hooks/useSellerStore";
import { useParams } from "react-router";

const SellerStorePage = () => {
  const { id } = useParams();
  const { products } = useSellerStore(id);
  return (
    <>
      <ProductsSection products={products} />
    </>
  );
};

export default SellerStorePage;
