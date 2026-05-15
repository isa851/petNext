import product from '../../../public/images/product.png'
import { Card } from '@/app/card/page'
import { StaticImageData } from 'next/image'

interface Arrival {
  id: number
  name: string
  price: string | number
  image: StaticImageData  
}

const arrivals: Arrival[] = [
  {
    id: 1,
    name: "T-SHIRT WITH TAPE DETAILS",
    price: "$120",
    image: product,
  },
  {
    id: 2,
    name: "Product 2",
    price: 200,
    image: product,
  },
  {
    id: 3,
    name: "Product 3",
    price: 300,
    image: product,
  },
  {
    id: 4,
    name: "Product 4",
    price: 400,
    image: product,
  },
];

export const Arrivals = () => {
  return (
    <div>
      <h1>Arrivals</h1>
      <div className='flex justify-between flex-row'>
        {arrivals.slice(0, 4).map((arrival) => (
          <Card
            key={arrival.id}
            id={arrival.id.toString()}
            title={arrival.name}
            price={arrival.price}
            image={arrival.image.src}
          />
        ))}
      </div>
    </div>
  );
}