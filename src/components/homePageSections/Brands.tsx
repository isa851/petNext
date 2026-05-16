"use client";

import Image from "next/image";
import brand1 from "../../../public/images/Group(1).png";
import brand2 from "../../../public/images/zara-logo-1 1.png";
import brand3 from "../../../public/images/gucci-logo-1 1.png";
import brand4 from "../../../public/images/prada-logo-1 1.png";
import brand5 from "../../../public/images/Group(2).png";


const brands = [
  {
    id: 1,
    title: "Brand 1",
    image: brand1,
  },
  {
    id: 2,
    title: "Brand 2",
    image: brand2,
  },
  {
    id: 3,
    title: "Brand 3",
    image: brand3,
  },
  {
    id: 4,
    title: "Brand 4",
    image: brand4,
  },
  {
    id: 5,
    title: "Brand 5",
    image: brand5,
  },
]

export const Brands = () => {
  return (
    <div className="bg-[#000000] h-[122px] flex items-center mb-[72px]">
      <div className="container flex justify-between gap-[10px]">
        {brands.map((brand) => (
          <Image className="w-[166px] h-[33px] object-contain" key={brand.id} src={brand.image} alt={brand.title} />
        ))}
      </div>
    </div>
  );
}