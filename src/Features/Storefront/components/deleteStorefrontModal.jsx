
import { getFriendlyErrorMessage } from "../../../utils/getFriendlyErrorMessage";
import toast from "react-hot-toast";
import { deleteStorefront } from "../services/storefrontService";
import { useNavigate } from "react-router";
import { useState } from "react";
import { useAuth } from "../../Auth/context/AuthContext";

export default function DeleteStorefrontModal({setOpenModal, user}) {
    const {setUser} = useAuth();
    const [isDeleting, setIsDeleting] = useState();
    const navigate = useNavigate();
 
    async function handleDeleteStorefront() {
        setIsDeleting(true);

        try {
            await deleteStorefront(user.storefront_id);

            setUser((prev) => prev ? {
                ...prev,
                storefront_id: null,
                storefront_name: null,
                current_slug: null,                
            } : prev)

            toast.success("Storefront deleted")
            setOpenModal(false);
            navigate("/home", {replace : "true"})
        } catch (error) {
            console.log("delete failed:", error)
            if (error.response?.status === 404) {
                toast.error("This storefront no longer exists");
            } else {
                toast.error(getFriendlyErrorMessage(error));
            }                  
        } finally {
            setIsDeleting(false);
        }
    }    

    return (
        <div 
        onClick={() => setOpenModal(false)}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white shadow-xl overflow-hidden">

                {/* Content */}
                <div className="px-6 pt-6 pb-5">
                    <h1 className="text-lg font-semibold text-gray-900">
                        Delete?
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        Are you sure you want to delete your storefront? This will permanently delete your storefront and all its items. This can't be undone.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 px-6 pb-6">
                    <button
                        type="button"
                        onClick={() => setOpenModal(false)}
                        className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={handleDeleteStorefront}
                        className="flex-1 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-600"
                    >
                        Delete
                    </button>
                </div>

            </div>
        </div>        
    )
}