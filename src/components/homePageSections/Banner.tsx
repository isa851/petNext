"use client";


import banner from '../../../public/images/banner.jpg'
import vector1 from '../../../public/images/Vector(1).png'
import vector2 from '../../../public/images/Vector(2).png'
import Image from 'next/image'

export const Banner = () => {
  return (
    <div className="bg-[#F2F0F1] h-[663px]">
        <div className="container flex justify-between items-center">
            <div className='flex flex-col gap-8 justify-between'>
              <div className='flex flex-col gap-[32px] '>
                <h1 className="text-[64px] max-w-[600px] font-[Integral CF] font-[800] leading-[64px] text-[#000000] ">FIND CLOTHES THAT MATCHES YOUR STYLE</h1>
                <p className="text-[16px] text-[#00000099] max-w-[560px]">Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.</p>
                <button className="bg-[#000000] text-[#FFFFFF] px-[67px] py-[15px] rounded-[62px] w-[210px]">Shop Now</button>
              </div>
              <div className="flex gap-[32px]">
                  <div className='border-r border-[#00000033] h-full p-[20px]'>
                    <h1 className='text-[40px] font-[700] text-[#000000] font-[Satoshi] '>200+</h1>
                    <p className='text-[#00000099] text-[16px] font-[Satoshi] font-[400]'>International Brands</p>
                  </div>
                  <div className='border-r border-[#00000033] h-full p-[20px]'>
                    <h1 className='text-[40px] font-[700] text-[#000000] font-[Satoshi]'>2,000+</h1>
                    <p className='text-[#00000099] text-[16px] font-[Satoshi] font-[400]'>High-Quality Products</p>
                  </div>
                  <div className='p-[20px]'>
                    <h1 className='text-[40px] font-[700] text-[#000000] font-[Satoshi]'>30,000+</h1>
                    <p className='text-[#00000099] text-[16px] font-[Satoshi] font-[400]'>Happy Customers</p>
                  </div>
              </div>
            </div>
            <div className="relative">
              <Image className="absolute bottom-[500px] right-[-50px] w-[104px] h-[104px] object-cover" src={vector2} alt="vector2" />
              <Image className="w-full h-[663px] object-cover" src={banner} alt="banner" />
              <Image className="absolute top-[250px] left-[-50px] w-[56px] h-[56px] object-cover" src={vector1} alt="vector1" />
            </div>
        </div>
    </div>
  );
};
