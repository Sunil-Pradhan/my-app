//Import nextjs components
import Image from 'next/image';

//Import utils
import { PricingOption } from '../utils/constants';

const ContentCard = ({ item }) => {
  const getPricingText = () => {
    switch (item.pricingOption) {
      case PricingOption.PAID:
        return `$${item.price}`;
      case PricingOption.FREE:
        return 'FREE';
      case PricingOption.VIEW_ONLY:
        return 'View Only';
      default:
        return '';
    }
  };


  return (
    <div className="bg-[#1a191f] rounded-lg shadow-sm border border-[#1a191f] overflow-hidden hover:shadow-md transition-shadow duration-200 w-full h-full flex flex-col">
      {/* Image Container */}
      <div className="relative w-full aspect-3/4 bg-gray-100 shrink-0">
        <Image
          src={item.imagePath}
          alt={item.title}
          fill
          sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaUMk9jkHL0wtwXOMUw"
        />
      </div>

      {/* Content */}
      <div className="py-3 flex-1 flex flex-col justify-center">
        {/* Title */}
        <h3 className="font-bold text-[#96969f] text-base mb-1 line-clamp-2 leading-tight first-letter:capitalize">
          {item.title}
        </h3>

        {/* Creator and Price on same line */}
        <div className="flex justify-between items-center mt-1">
          {/* Creator */}
          <p className="text-[#ffffff] text-base font-normal truncate flex-1 mr-2">
            {item.creator}
          </p>

          {/* Pricing  */}
          <span className="text-white text-base lg:text-xl font-medium shrink-0">
            {getPricingText()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ContentCard;
