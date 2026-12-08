import { useEffect, useState } from "react"
import StorefrontItemCard from "./storefrontItemCard";
import { slugify } from "../../Home/utils/slugify";
import { CircleAlert } from "lucide-react";
import StorefrontItemsSkeleton from "./skeletons/storefrontItemsSkeleton";
import Pagination from "../../../components/pagination";
import { fetchStorefrontItems } from "../services/storefrontService";

export default function StorefrontItemsGrid({slug, items, setItems}) {
    const [count, setCount] = useState(0);      
    const [page, setPage] = useState(1);  
    const [error, setError] = useState("");        
    const [loading, setLoading] = useState(true);
    const PAGE_SIZE = 10;
    const goToPage = (number) => {
        setPage(number);
        window.scrollTo({top: 0, behavior: "smooth"})
    }
    const totalPages = Math.ceil(count/ PAGE_SIZE); 
    
    async function loadItems() {
        setLoading(true);
        setError("");

        try {
            const response = await fetchStorefrontItems(slug, page);
            setItems(response.results)
            setCount(response.count)
        } catch (error) {
            setError("Failed to load storefront items.")
            console.log(error)
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
         if(slug) {
            loadItems();
        }
    }, [slug, page])    

    return (
        <div className="">
            {loading ? (
                <StorefrontItemsSkeleton />
            ) : error ? (
                <div className='flex flex-col items-center mt-[30%] text-xl font-semibold text-red-400'>
                    <CircleAlert size={30}/>
                    <p className='mt-3'>{error}</p>                           
                </div>
            ) : items.length === 0 ? (
                <p className='text-center mt-[30%] text-xl font-semibold text-gray-400'>No storefronts items yet</p>
            ) : (
                <div className="grid grid-cols-2 sm:gap-4 sm:grid-cols-3 gap-3">
                    {items.map((card) => (
                        <StorefrontItemCard 
                        key={card.item_id}
                        itemId={card.item_id}
                        slug={slugify(card.item_name)}
                        name={card.item_name}
                        description={card.description}
                        status={card.status_name}
                        image={card.image}
                        price={card.price}
                        storefrontSlug={slug}
                        />
                    ))}
                </div>                       
            )}

            <Pagination
                page={page} 
                totalPages={totalPages}
                onPageChange={goToPage}
                loading={loading}
            />
        </div>      
    )
}