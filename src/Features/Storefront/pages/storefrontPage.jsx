import { useParams } from "react-router"
import { Image, Trash2 } from "lucide-react"
import { useEffect, useState } from "react"
import ItemFormModal from "../components/itemformModal"
import PageHeader from "../../../components/pageHeader"
import { fetchStorefrontItems, fetchStorefrontData } from "../services/storefrontService"
import { useAuth } from "../../Auth/context/AuthContext"
import EditModal from "../components/editModal"
import DeleteStorefrontModal from "../components/deleteStorefrontModal"
import StorefrontData from "../components/storefrontData"
import StorefrontItemsWrapper from "../components/storefrontItemsWrapper"


export default function StorefrontPage(){
    const { user, setUser } = useAuth();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(""); 
    const [page, setPage] = useState(1);
    const [count, setCount] = useState(0);
    const { slug } = useParams();
    const [storefrontData, setStorefrontData] = useState();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editModal, setEditModal] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    
    useEffect(() => {
        async function loadStorefrontData() {
            setLoading(true);
            setError("");

            try {
                const response = await fetchStorefrontData(slug);
                setStorefrontData(response);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false)
            }
            
        } if(slug) {
            loadStorefrontData();
        }
    }, [])    

    async function loadItems() {
        setLoading(true);
        setError("");

        try {
            const response = await fetchStorefrontItems(slug, page);
            setItems(response.results)
            setCount(response.count)
        } catch (error) {
            setError("Failed to load storefront items.")
            console.log(error.response?.data?.detail)
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
         if(slug) {
            loadItems();
        }
    }, [slug, page]);

    function handleStorefrontUpdated(updated){
        setUser((prev) => ({
                ...prev,
                storefront_name: updated.name,
                current_slug: updated.current_slug
            }))
        setStorefrontData((prev) => ({
            ...prev,
            current_slug: updated.current_slug,
            storefront: {
                ...prev.storefront,
                name: updated.name,
            }
        }))
    }
    const coverImg = storefrontData?.storefront?.image
    
    return(
        <div className="">
            {/* nav */}
            <PageHeader title="storefront" />

            <main className="min-h-dvh pt-15 flex flex-col">
                {/* Image container */}
                {
                    loading ? (
                        <div className="bg-gray-200 h-72 animate-pulse">
                        </div>
                    ) : (
                    <div className="border border-gray-200">
                        {
                            coverImg ? 
                            <img 
                            className="object-cover"
                            src={coverImg}
                            alt="storefront_image"
                            /> :
                            <div className="flex justify-center items-center bg-gray-200 h-full">
                                <Image className="text-gray-400" size={30} />
                            </div>                        
                        }
                    </div>
                    )
                }



                {/* Storefront Data */}
                <StorefrontData slug={slug} setEditModal={setEditModal} storefrontData={storefrontData} />

                {/* Storefront Items */}
                <StorefrontItemsWrapper setShowCreateModal={setShowCreateModal} slug={slug} storefrontData={storefrontData} items={items} loading={loading} error={error} count={count}/>

                {items.length > 0 && (
                <div className="mt-auto w-full border-neutral-200 px-4 py-3">
                    <button 
                    type="button"
                    onClick={() => setOpenModal(true)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-md border border-red-600 py-2.5 text-sm font-medium text-red-600">
                        <Trash2 size={15} />
                        Delete Storefront
                    </button>
                </div>                    
                )}
            </main>


            {showCreateModal && 
                <ItemFormModal 
                mode="create" 
                onClose={() => {
                    setShowCreateModal(false);
                }} 
                storefrontId={storefrontData?.storefront.id}
                onSuccess={() => {
                if (page === 1) {
                    loadItems();
                } else {
                    setPage(1);
                }
                }}                
            />}
            {editModal && 
                <EditModal 
                onClose={() => setEditModal(false)} 
                id={storefrontData?.storefront.id}
                onUpdated={handleStorefrontUpdated} 
            />}
            {openModal && <DeleteStorefrontModal user={user} setOpenModal={setOpenModal} />}
        </div>
    )
}