import { Skeleton } from "../ui/skeleton";

const ProductCardSkeleton = ({ showSeller = false, showActions = false }) => {
  return (
    <article className="flex flex-col items-center justify-center gap-2">
      <Skeleton className="w-full aspect-3/4" />
      <Skeleton className="h-7 w-3/4 mt-2" />

      {showSeller && (
        <div className="flex flex-col lg:flex-row items-center justify-center gap-2">
          <Skeleton className="h-4 w-4" />
          <Skeleton className="size-8 rounded-full" />
        </div>
      )}

      <Skeleton className="h-5 w-1/3 mt-2" />

      {showActions && (
        <div className="flex flex-col lg:flex-row items-center justify-center gap-2 mt-2">
          <Skeleton className="size-9 rounded-md" />
          <Skeleton className="size-9 rounded-md" />
        </div>
      )}
    </article>
  );
};

export default ProductCardSkeleton;
