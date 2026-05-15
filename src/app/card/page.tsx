import Image from 'next/image'
import Link from 'next/link'

interface CardProps {
  title: string
  price: string | number
  image: string
  id: string
}

export const Card = ({ title, price, image, id }: CardProps) => {
  return (
    <Link href={`/card/${id}`}>
      <div className="w-[295px] cursor-pointer mt-[55px]">
        <div className="w-[295px] h-[298px] bg-[#F0EEED] rounded-[20px] flex items-center justify-center">
          <Image src={image} alt={title} width={220} height={220} className="object-contain" />
        </div>

        <div className="mt-3 px-1">
          <h2 className="font-[Satoshi] font-[700] text-[20px] text-[#000000]">{title}</h2>
          <p className="font-[Satoshi] font-[700] text-[24px] text-[#000000] mt-1">{price}</p>
        </div>
      </div>
    </Link>
  )
}