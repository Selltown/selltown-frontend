import { useParams } from "react-router"
import { FaWhatsapp  } from 'react-icons/fa'
import { FilePen, Store, Image, Pencil, CheckCircle2, Clock3, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import ItemFormModal from "../components/itemformModal";
import PageHeader from "../../../components/pageHeader";
import { useAuth } from "../../Auth/context/AuthContext";
import { getItem } from "../services/storefrontService";
import ItemDetailsSkeleton from "../components/skeletons/itemDetailsSkeleton";

export default function ItemDetailsPage() {
    const { user } = useAuth()
    const [showEdit, setShowEdit] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { itemId } = useParams();
    const [item, setItem] = useState(null);
    const isOwner = user?.storefront_id === item?.storefront_id;

    async function loadItem(itemId) {
        setIsLoading(true)
        try {
            const res = await getItem(itemId);
            setItem(res)
        } catch (error) {
            console.log(error.response?.data?.detail)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        if(itemId)
            loadItem(itemId);
        return;
    }, [itemId])

    const statusConfig = {
        1: {
            label: item?.status_name,
            style: "border border-green-600 text-green-600",
            icon: CheckCircle2
        },
        2: {
            label: item?.status_name,
            style: "border border-orange-400 text-orange-400",
            icon: Clock3
        },
        3: {
            label: item?.status_name,
            style: "border border-red-600 text-red-600",
            icon: XCircle
        },
    }

    const status = statusConfig[item?.status_id];
    const StatusIcon = status?.icon;
    const coverImg = item?.image
    const phone = item?.artisan_phone_number?.replace(/\D/g, "").replace(/^233/, "0");
    const message = `Hello, I'd like to order "${item?.item_name}" (GH₵ ${item?.price}). ${window.location.href}`;
    const whatsappLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    return (
        <div className="min-h-dvh flex flex-col">
            {/* Nav */}
            <PageHeader title={item?.item_name} />

            {isLoading ? (
                <ItemDetailsSkeleton />
            ) : (
                <main className="pt-15 flex-1 flex flex-col">
                    { isLoading ? (
                            <div className="bg-gray-200 h-72 animate-pulse">
                            </div>
                        ) : (
                        <div className="border border-gray-200">
                            {
                                coverImg ? 
                                <img 
                                className="h-full w-full object-cover"
                                src={coverImg}
                                alt="storefront_image"
                                /> :
                                <div className="flex justify-center items-center bg-gray-200 h-64">
                                    <Image className="text-gray-400" size={40} />
                                </div>                        
                            }
                        </div>
                        )
                    }                    

                    {/* Item info */}
                    <div className="p-4 mb-auto">
                        <div className="mb-2 flex items-center justify-between">
                            <div>
                                {status && (
                                    <div className={`inline-flex items-center gap-1.5 text-xs font-bold rounded-xl px-3 py-1.5 ${status.style}`}>
                                        <StatusIcon className="font-bold" size={14} />
                                        <span>{status.label}</span>
                                    </div>

                                )}                            
                            </div>
                            {isOwner && (
                                <button onClick={() => setShowEdit(true)}>
                                    <Pencil className="text-primary" size={20}/>                        
                                </button>                          
                            )}                        
                        </div>

                        <div className="flex justify-between item-center">
                            <p className="font-semibold text-lg mb-2">{item?.item_name}</p>
                        </div>
                        <p className="text-primary font-semibold mb-[10px]">{`Price: GH₵ ${item?.price}`}</p>

                        <div className="">
                            <h4 className="font-bold">Description</h4>
                            <p className="text-neutral-400">{item?.description}</p>
                            <p></p>
                        </div>
                    </div>

                    {/* Seller info */}
                    <div className="p-4 space-y-4">
                        <p className="text-md font-bold">Sold by</p>
                        <div className="flex items-center gap-3 shadow-sm p-2">
                            <div className="bg-primary-light text-primary p-3 rounded-full font-semibold">
                                <Store className="text-primary" size={20} />
                            </div>
                            <div>
                                <p className="text-md text-neutral-500 font-semibold">{item?.storefront_name}</p>
                                <p className="text-sm text-neutral-400">{phone}</p>
                            </div>
                        </div>

                        <div className="mt-auto pb-6">
                            {phone && (
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex justify-center items-center gap-2 mt-3 px-4 py-4 w-full rounded-lg bg-green-600 text-white font-semibold"
                                >
                                    <FaWhatsapp size={20} />
                                    <span>Send order on WhatsApp</span>
                                </a>
                            )}                       
                        </div>
                    </div> 
                </main>
            )}

            {showEdit && item && <ItemFormModal mode="edit" item={item} onSuccess={() => loadItem(itemId)} onClose={() => setShowEdit(false)} />}
            
        </div>
    )
}