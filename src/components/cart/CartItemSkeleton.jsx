import { Skeleton } from "@/components/ui/skeleton";

const CartItemSkeleton = () => {
  return (
    <article className="flex lg:flex-row flex-col items-center justify-between gap-8 p-4">
      <Skeleton className="size-9 rounded-md" />

      <Skeleton className="w-30 h-30 rounded-md" />

      <Skeleton className="h-5 w-40" />

      <Skeleton className="h-5 w-24" />

      <div className="flex items-center justify-center gap-6">
        <Skeleton className="size-9 rounded-md" />
        <Skeleton className="h-5 w-4" />
        <Skeleton className="size-9 rounded-md" />
      </div>

      <Skeleton className="h-5 w-24" />
    </article>
  );
};

export default CartItemSkeleton;
