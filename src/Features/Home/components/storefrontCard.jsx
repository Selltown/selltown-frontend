import { ShoppingBag } from "lucide-react"
import { Link } from "react-router"

export default function StorefrontCard({storefront_id, slug, name, craft, region, location, coverImage}) {

    return (
        <Link
            to={`/${slug}`}
            className="border border-gray-300 rounded-xl max-w-sm"
        >
                <div className="aspect-[4/3] overflow-hidden border-b rounded-t-xl border-gray-400 bg-gray-200 flex justify-center items-center">
                    {coverImage ? <img
                    src={coverImage}
                    alt="storefront_image"
                    className="h-full w-full rounded-t-xl object-cover"
                    /> :  <ShoppingBag />}
                </div>
                <div className="px-2 py-3">
                    <h1 className="font-bold truncate tracking-tight">{name}</h1>
                    <p className="mb-3 text-xs truncate">{craft}, <span>{location}</span></p>
                    <p className="tracking-tight text-xs">{region}</p>
                </div>
        </Link>
        
    )
}