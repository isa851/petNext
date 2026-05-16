"use client";

import product from '../../../public/images/product.png'
import { Card } from '@/app/card/page'
import { StaticImageData } from 'next/image'

interface Arrival {
  id: number
  name: string
  price: number
  oldPrice?: number
  image: StaticImageData  
  rating: number
}

const arrivals: Arrival[] = [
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

export const Arrivals = () => {
  return (
    <div className="container">
      <h1 className="text-[48px] font-[Integral CF] font-[700] text-[#000000] text-center mb-10">NEW ARRIVALS</h1>
      <div className='flex justify-between flex-wrap gap-4'>
        {arrivals.map((arrival) => (
          <Card
            key={arrival.id}
            id={arrival.id.toString()}
            title={arrival.name}
            price={arrival.price}
            oldPrice={arrival.oldPrice}
            image={arrival.image.src}
            rating={arrival.rating}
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
}