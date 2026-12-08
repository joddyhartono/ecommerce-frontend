import { Link } from "react-router";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import { buttonVariants } from "../ui/button";
import { cn } from "@/lib/utils";
import ProductCard from "../product/ProductCard";
import useSellerProducts from "@/hooks/useSellerProducts";
import { Plus } from "lucide-react";
import ProductCardSkeleton from "../product/ProductCardSkeleton";

const DashboardSection = () => {
  const { products, handleDelete, isLoading } = useSellerProducts();

  return (
    <section className="flex flex-col p-8 gap-8">
      <div className="flex lg:flex-row flex-col justify-between gap-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>My Shop</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex justify-between items-center gap-2">
          <Link
            className={cn(
              buttonVariants({ variant: "default" }),
              "cursor-pointer",
            )}
            to="/seller/profile"
          >
            Edit Shop Profile
          </Link>
          <Link
            to={`/seller/products/create`}
            className={cn(buttonVariants(), "bg-green-500 cursor-pointer")}
          >
            <Plus />
          </Link>
        </div>
      </div>
      {products && !isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              image={product.image}
              name={product.name}
              price={product.price}
              onDelete={() => {
                handleDelete(product.id);
              }}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton showActions={true} key={i} />
          ))}
        </div>
      )}
    </section>
  );
};

export default DashboardSection;
