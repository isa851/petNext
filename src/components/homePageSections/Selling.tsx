"use client";

import { StaticImageData } from "next/image";
import product from '../../../public/images/product.png'
import { Card } from '@/app/card/page'


interface TopSelling {
  id: number
  name: string
  price: number
  oldPrice?: number
  image: StaticImageData  
  rating: number
}


const topSelling: TopSelling[] = [
  {
    id: 1,
    name: "T-SHIRT WITH TAPE DETAILS",
    price: 120,
    image: product,
    rating: 3.5,
  },
  {
    id: 2,
    name: "Skinny Fit Jeans",
    price: 240,
    oldPrice: 300,
    image: product,
    rating: 4.0,
  },
  {
    id: 3,
    name: "Checkered Shirt",
    price: 180,
    image: product,
    rating: 4.5,
  },
  {
    id: 4,
    name: "Sleeve Striped T-shirt",
    price: 130,
    oldPrice: 160,
    image: product,
    rating: 5.0,
  },
];

export const Selling = () => {
  return (
    <div className="container !mt-[108px]">
      <h1 className="text-[48px] font-[Integral CF] font-[700] text-[#000000] text-center mb-10">Top SELLING</h1>
      <div className='flex justify-between flex-wrap gap-4'>
         {topSelling.map((item) => (
                  <Card
                    key={item.id}
                    id={item.id.toString()}
                    title={item.name}
                    price={item.price}
                    oldPrice={item.oldPrice}
                    image={item.image.src}
                    rating={item.rating}
                  />
          ))}
      </div>
      <div className="flex justify-center mt-10">
        <button className="border border-[#0000001A] text-[#333333] px-[80px] py-[15px] rounded-[20px] font-medium transition-colors">
          View All
        </button>
      </div>
    </div>
  );
};
