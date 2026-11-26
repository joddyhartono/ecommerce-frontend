import { getProductsBySellerId } from "@/services/sellerService";
import axios from "axios";
import { useEffect, useState } from "react";

const useSellerStore = (sellerId) => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProductsBySellerId(sellerId);
        if (data) {
          setProducts(data);
        }
      } catch (error) {
        if (axios.isAxiosError(error)) {
        }
      }
    };
    fetchProducts();
  }, [sellerId]);
  return {
    products,
  };
};

export default useSellerStore;
