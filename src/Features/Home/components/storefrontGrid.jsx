import { useEffect, useState } from 'react';
import HomepageCardsSkeleton from '../components/Skeletons/homepageCardsSkeleton';
import Pagination from '../../../components/pagination';
import StorefrontCard from '../components/storefrontCard';
import { fetchStorefronts } from '../services/homeService';

export default function StorefrontGrid() {
    const [storefronts, setStorefronts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [count, setCount] = useState(0);
    const [page, setPage] = useState(1);
    const [refreshKey, setRefreshKey] = useState(0);  
    const [error, setError] = useState("");  
    const PAGE_SIZE = 10;
    const goToPage = (number) => {
        setPage(number);
        window.scrollTo({top: 0, behavior: "smooth"})
    }
    const totalPages = Math.ceil(count/ PAGE_SIZE);  
    
    useEffect(() => {
        async function fetchStores() {
            setLoading(true);

            try {
                const response = await fetchStorefronts(page);
                setStorefronts(response.results);
                setCount(response.count);
            } catch (error) {
                setError("Failed to load Storefronts")
                console.log(error)
            } finally {
                setLoading(false);
            }            
        }

        fetchStores();
    }, [page, refreshKey])    

    return (
        <div>
            <p className="mb-3">Browse storefronts</p>

            {loading ? (
                <HomepageCardsSkeleton />
            ) : error ? (
                <div className='flex flex-col items-center mt-[30%] text-xl font-semibold text-red-400'>
                    <CircleAlert size={30}/>
                    <p className='mt-3'>{error}</p>                           
                </div>
            ) : storefronts.length === 0 ? (
                <p className='text-center mt-[30%] text-xl font-semibold text-gray-400'>No storefronts found</p>  
            ) : (
                <div className="grid grid-cols-2 sm:gap-4 sm:grid-cols-3 gap-3">
                    {storefronts.map((store) => (
                        <StorefrontCard 
                            key={store.storefront_id}
                            storefront_id={store.storefront_id}
                            slug={store.current_slug}
                            name={store.storefront_name}
                            craft={store.craft_name}
                            region={store.location.region}
                            location={store.location.name}
                            coverImage={store.storefront_image ?? ""}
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