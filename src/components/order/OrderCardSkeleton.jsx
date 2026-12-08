import { Skeleton } from "@/components/ui/skeleton";

const OrderCardSkeleton = () => {
  return (
    <div className="flex lg:flex-row flex-col items-center justify-between gap-8 p-4 border rounded-md">
      <div className="flex flex-col lg:items-start items-center justify-between gap-4">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-4 w-28" />
      </div>
      <Skeleton className="h-7 w-20 rounded-md" />
    </div>
  );
};

export default OrderCardSkeleton;
