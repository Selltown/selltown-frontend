import { useEffect, useState } from "react";
import StorefrontItemsSkeleton from "./skeletons/storefrontItemsSkeleton";
import StorefrontItemCard from "./storefrontItemCard";
import { CircleAlert } from "lucide-react";
import { slugify } from "../../Home/utils/slugify";
import { useAuth } from "../../Auth/context/AuthContext";
import Pagination from "../../../components/pagination";

export default function StorefrontItemsWrapper({slug, items, storefrontData, loading, error, count, setShowCreateModal}) {
    const { user } = useAuth();    
    const [page, setPage] = useState(1);        
    const isOwner = user?.storefront_id === storefrontData?.storefront.id;   
    const PAGE_SIZE = 10;
    const goToPage = (number) => {
        setPage(number);
        window.scrollTo({top: 0, behavior: "smooth"})
    }
    const totalPages = Math.ceil(count/ PAGE_SIZE);
   
    
    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <p>Items</p>
                {isOwner && (
                    <button 
                    onClick={() => setShowCreateModal(true)}
                    className="bg-primary-light text-primary px-4 py-2 font-semibold rounded-lg">
                        + Create Item
                    </button>                            
                )}

            </div>

            {/* Item grid */}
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
        </div>        
    )
}