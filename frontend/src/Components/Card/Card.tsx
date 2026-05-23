
interface Props{
    product: string;
    price: number;
    description: string;
}

export default function Card({product = "Sneakers", price = 22, description = "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatum, architecto? Esse sapiente explicabo repudiandae tempore placeat, libero porro recusandae harum."}: Props) {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-xl shadow-md overflow-hidden border border-slate-100 transition-all hover:shadow-lg">
      
      <div className="relative h-48 bg-slate-200">
        <img
          src="https://i.pinimg.com/474x/8d/55/97/8d5597e5d90b6d4e9e53855dc3c3926f.jpg"
          alt="Trending Sneaker"
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
          New
        </span>
      </div>

      <div className="p-5">
        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide block">
          {product}
        </span>
        
        <h2 className="mt-1 text-xl font-bold text-slate-900">
          {price}
        </h2>
        
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {description}
        </p>

        <div className="mt-5">
          <button className="w-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors">
            Buy Now
          </button>
        </div>
      </div>

    </div>
  );
}