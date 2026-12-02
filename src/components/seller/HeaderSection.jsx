import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials, toImageSrc } from "@/lib/utils";

const HeaderSection = ({ seller }) => {
  if (!seller) return null;

  return (
    <header className="flex items-center gap-4 p-4 border-b">
      <Avatar className="w-32 h-32 cursor-pointer">
        <AvatarImage src={toImageSrc(seller.image)} alt={seller.name} />
        <AvatarFallback>{getInitials(seller.name)}</AvatarFallback>
      </Avatar>
      <div>
        <h1 className="text-xl font-bold">{seller.name}</h1>
        <p className="text-sm text-gray-500">{seller.description}</p>
      </div>
    </header>
  );
};

export default HeaderSection;
