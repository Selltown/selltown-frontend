import { useEffect, useState } from "react";
import StorefrontDetailsSkeleton from "./skeletons/storefrontDetailsSkeleton"
import { useAuth } from "../../Auth/context/AuthContext";
import { Store, Pencil, LinkIcon, Copy, MapPin, Check } from "lucide-react";

export default function StorefrontData({slug, setEditModal, storefrontData}) {
    const { user } = useAuth() 
    const [copied, setCopied] = useState(false);
    const isOwner = user?.storefront_id === storefrontData?.storefront.id;           

    async function handleCopyClick() {
        const url = `${window.location.origin}/${storefrontData?.current_slug}`;

        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);

            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error("Failed to copy storefront link:", error);
        }
    }     

    return (
        <div className="px-4 py-4 border-b border-gray-300">
            {!storefrontData ? (
                <StorefrontDetailsSkeleton />
            ) : (
                <div className="space-y-1">
                    <div className="flex gap-2 items-center">
                        <Store className="text-gray-500" size={16} />
                        <h4 className="text-sm font-semibold">{storefrontData?.storefront.name}</h4> 

                        {isOwner && (
                        <button
                        onClick={() => setEditModal(true)}
                        className="text-gray-500 hover:text-primary transition-colors"
                        >
                            <Pencil size={15} />
                        </button>
                        )}                          
                    </div>

                    <div className="flex gap-2 items-center">
                        <LinkIcon className="text-gray-500" size={16} />

                        <span className="text-primary text-sm">
                            {`selltown.gh/${storefrontData?.current_slug}`}
                        </span>

                        <button
                            onClick={() => handleCopyClick()}
                            className="text-gray-500 hover:text-primary transition-colors"
                            title="Copy storefront link"
                            aria-label="Copy storefront link"
                        >
                            {copied ? <Check size={16} /> : <Copy size={16} />}
                        </button>

                        {copied && (
                            <span className="text-xs text-green-600">Copied!</span>
                        )}
                    </div>                        


                    <div className="flex gap-2 items-center">
                        <MapPin className="text-gray-500" size={16} />
                        <p className="text-sm text-neutral-500">{storefrontData?.storefront.location.full_address}</p>
                    </div>
                </div>
            )}
        </div>        
    )
}