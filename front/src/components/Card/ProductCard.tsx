import { ICardProps } from "./types"

export const ProductCard: React.FC<ICardProps> = ({name, price, image}) => {
  return (
    <div className="flex-col min-w-[300px] min-h-[300px] flex items-center justify-center p-2 rounded-2xl border-neutral-900">
        <h1>{name}</h1>
        <img className="h-auto w-full max-w-[160px]" src={image} alt="Img del producto" />
        <p>Price: ${price}</p>
    </div>
  )
}

export default ProductCard
