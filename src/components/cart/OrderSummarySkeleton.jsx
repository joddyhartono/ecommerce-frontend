import { Skeleton } from "@/components/ui/skeleton";

const OrderSummarySkeleton = () => {
  return (
    <div className="flex flex-col gap-4 border rounded-md p-4">
      {Array.from({ length: 3 }, (_, i) => (
        <div className="flex flex-row justify-between items-center" key={i}>
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-8" />
        </div>
      ))}

      <div className="flex flex-row justify-between items-center">
        <Skeleton className="h-5 w-12" />
        <Skeleton className="h-5 w-24" />
      </div>

      <Skeleton className="h-9 w-full rounded-md" />
    </div>
  );
};

export default OrderSummarySkeleton;
