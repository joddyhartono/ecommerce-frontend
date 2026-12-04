import useProducts from "@/hooks/useProducts";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import ProductCard from "./ProductCard";
import { useSelector } from "react-redux";
import ProductCardSkeleton from "./ProductCardSkeleton";

const ProductsSection = () => {
  const { products, categoryId, isLoading } = useProducts();
  const categories = useSelector((state) => state.categories.data);
  const category = categories.find(
    (category) => category.id === Number(categoryId),
  );

  return (
    <section className="flex flex-col p-8 gap-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{category?.name ?? "All Products"}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {!isLoading ? (
        <>
          <span className="text-sm text-muted-foreground">
            {products.length} products
          </span>
          {products && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  seller={product.seller}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg: grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton showSeller={true} key={i} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductsSection;
