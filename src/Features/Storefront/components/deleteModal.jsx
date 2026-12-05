import { slugify } from "../../Home/utils/slugify";
import { getFriendlyErrorMessage } from "../../../utils/getFriendlyErrorMessage";
import toast from "react-hot-toast";
import { deleteItem } from "../services/storefrontService";
import { useNavigate } from "react-router";
import { useState } from "react";

export default function DeleteModal({setOpenModal, item, onClose}) {
      const [isDeleting, setIsDeleting] = useState();
      const navigate = useNavigate();
 
    async function handleDelete() {
      setIsDeleting(true);
      try {
        await deleteItem(item.item_id);
        toast.success("Item Deleted");
        onClose();
        navigate(`/${slugify(item.storefront_name)}`, {replace: true});
      } catch (error) {
        if (error.response?.status === 404) {
          toast.error("This item no longer exists")
        } else {
          toast.error(getFriendlyErrorMessage(error))
        }
        setIsDeleting(false);
      }
    }    

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white shadow-xl overflow-hidden">

                {/* Content */}
                <div className="px-6 pt-6 pb-5">
                    <h1 className="text-lg font-semibold text-gray-900">
                        Delete?
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        Are you sure you want to delete this item?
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
                        onClick={handleDelete}
                        className="flex-1 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-600"
                    >
                        Delete
                    </button>
                </div>

            </div>
        </div>        
    )
}