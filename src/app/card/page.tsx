'use client'

import Image from 'next/image'
import Link from 'next/link'
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';
import * as React from 'react';

interface CardProps {
  title: string
  price: number
  oldPrice?: number
  image: string
  id: string
  rating: number
}

export const Card = ({ title, price, oldPrice, image, id, rating }: CardProps) => {
  const discountPercentage = (oldPrice && price && oldPrice > price)
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
    : null;

  return (
    <Link href={`/card/${id}`}>
      <div className="w-[295px] cursor-pointer mt-[55px] group">
        <div className="w-[295px] h-[298px] bg-[#F0EEED] rounded-[20px] flex items-center justify-center overflow-hidden">
          <Image 
            src={image} 
            alt={title} 
            width={220} 
            height={220} 
            className="object-contain group-hover:scale-110 transition-transform duration-300" 
          />
        </div>

        <div className="mt-4 px-1">
          <h2 className="font-bold text-[20px] text-[#000000] uppercase truncate">{title}</h2>
          
          <Box sx={{ display: 'flex', alignItems: 'center', my: 1 }}>
            <Rating
              name="read-only"
              value={rating}
              readOnly
              precision={0.5}
              sx={{ color: '#FFC107', fontSize: '20px' }}
              emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
            />
            <Box sx={{ ml: 1, fontSize: '14px', color: '#000000' }}>
              <span className="font-bold">{rating}</span>/5
            </Box>
          </Box>
          
          <div className="flex items-center gap-3">
            <span className="font-bold text-[24px] text-[#000000]">
              ${price}
            </span>
            
            {oldPrice && oldPrice > price && (
              <>
                <span className="font-bold text-[24px] text-[#000000] opacity-40 line-through">
                  ${oldPrice}
                </span>
                <span className="bg-[#FF3333] bg-opacity-10 text-[#FF3333] px-3 py-1 rounded-full text-[12px] font-bold">
                  -{discountPercentage}%
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}