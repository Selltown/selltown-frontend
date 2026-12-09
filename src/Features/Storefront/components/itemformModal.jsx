import { X, Camera, Plus, ChevronDown, Lock, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { itemSchema } from "../schema/itemFormModalSchema";
import { createItem, updateItem } from "../services/storefrontService";
import toast from "react-hot-toast";
import { useEffect, useRef, useState } from "react";
import DeleteModal from "./deleteModal";

  const STATUS = ["Available", "Made to order", "Sold Out"];
  const STATUS_IDS = {
    "Available": 1,
    "Made to order": 2,
    "Sold Out": 3
  }
  const STATUS_NAMES = Object.fromEntries(
    Object.entries(STATUS_IDS).map(([name, id]) => [id, name])
  );

export default function ItemFormModal({ mode = "create", onClose, storefrontId, onSuccess, item }) {
  const [openModal, setOpenModal] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);
    const isEdit = mode === "edit";

    const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm({
      resolver: zodResolver(itemSchema),
      defaultValues: isEdit && item ? {
        name: item.item_name,
        price: item.price,
        description: item.description ?? "",
        status: STATUS_NAMES[item.status_id] ?? "",
      } : { name: "", price: "", image: null, description: "", status: "" }
    });
    const status = watch("status");

    // frees the preview URL when it changes or the modal closes
    useEffect(() => {
      return () => {
        if (preview) URL.revokeObjectURL(preview);
      };
    }, [preview]);

    const handleImageChange = (e) => {
      const file = e.target.files[0];
      if(!file) return;

      if(!file.type.startsWith("image/")) {
        toast.error("Please choose an image file");
      }

      // if(file.size > 5 * 1024 * 1024) {
      //   toast.error("Image must be under 5MB");
      //   return;
      // }

      setImageFile(file);
      setPreview(URL.createObjectURL(file));
      e.target.value = ""; // lets the user pick the same file again after removing it
    }

    const removeImage = () => {
      setImageFile(null);
      setPreview(null)
    };

    const onSubmit = async (formData) => {
      const payload = {
        name: formData.name,
        price: formData.price,
        description: formData.description,
        status: STATUS_IDS[formData.status],
      };
      

      try {
        if(isEdit) {
          await updateItem(item.item_id, payload);
          onSuccess?.()
        } else {
          const res = await createItem({
            ...payload,
            image: imageFile,
            storefront: storefrontId,
          });
          console.log("Item response: ", res);
          toast.success("Item created Successfully!");
          onSuccess?.()        
        }
        onClose();
      } catch (error) {
        console.log("Edit failed:", error);
        console.log(error.message, error.response?.status);
      }
    }

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm overflow-hidden rounded-2xl bg-white"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
            <p className="text-md font-medium">{isEdit ? "Edit item" : "Create item"}</p>
            <button onClick={onClose} aria-label="Close">
              <X size={18} className="text-neutral-600" />
            </button>          
        </div>        

        <form onSubmit={handleSubmit(onSubmit, (errors) => console.log("Validation errors:", errors))} className="max-h-[75vh] overflow-y-auto px-4 py-4 space-y-4">
          {/* Media */}
          {/* <div className="">
            <p className="mb-2 text-sm text-neutral-500">Media</p>
            <div className="flex gap-2">
              {isEdit ? (
                <>
                  <div className="relative h-16 w-16 rounded-lg bg-neutral-100">
                    <button className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-red-500">
                      <X size={10} className="text-white" />
                    </button>
                  </div>
                  <div className="relative h-16 w-16 rounded-lg bg-neutral-100">
                    <button className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-red-500">
                      <X size={10} className="text-white" />
                    </button>
                  </div>
                </>
              ) : null}
              <button className="grid h-16 w-16 place-items-center rounded-lg border border-dashed border-neutral-300">
                <Plus size={18} className="text-neutral-400" />
              </button>
            </div>
            {!isEdit && (
              <p className="mt-1.5 text-xs text-neutral-400">Photos or GIFs, up to 5 files</p>
            )}
          </div> */}

          {/* Media */}
          <div className="">
            <p className="mb-2 text-sm text-neutral-500">Media</p>
            <div className="flex gap-2">
              {isEdit ? (
                <>
                  <div className="relative h-16 w-16 rounded-lg bg-neutral-100">
                    <button className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-red-500">
                      <X size={10} className="text-white" />
                    </button>
                  </div>
                  <div className="relative h-16 w-16 rounded-lg bg-neutral-100">
                    <button className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-red-500">
                      <X size={10} className="text-white" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {preview ? (
                    <div className="relative h-16 w-16 rounded-lg bg-neutral-100">
                      <img
                        src={preview}
                        alt="Selected item"
                        className="h-full w-full rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        aria-label="Remove image"
                        className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-red-500"
                      >
                        <X size={10} className="text-white" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="grid h-16 w-16 place-items-center rounded-lg border border-dashed border-neutral-300"
                    >
                      <Plus size={18} className="text-neutral-400" />
                    </button>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </>
              )}
            </div>
            {!isEdit && (
              <p className="mt-1.5 text-xs text-neutral-400">One photo, up to 5MB</p>
            )}
          </div>          

          {/* Item name */}
          <div className="">
            <label className="mb-1.5 block text-xs text-neutral-500">Item name</label>
            <input
              type="text"
              {...register("name")}
              placeholder="e.g. Kente wrap dress"
              className="h-11 w-full rounded-md border border-neutral-300 px-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-[#1D9E75]"
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
          </div>

          {/* Price */}
          <div className="">
            <label className="mb-1.5 block text-xs text-neutral-500">Price (GH₵)</label>
            <input
              type="number"
              {...register("price")}
              placeholder="0.00"
              className="h-11 w-full rounded-md border border-neutral-300 px-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-[#1D9E75]"
            />
            {errors.price && <p className="mt-1 text-xs text-red-500">{errors.price.message}</p>}            
          </div>

          {/* Description */}
          <div className="">
            <label className="mb-1.5 block text-xs text-neutral-500">Full description</label>
            <textarea
              rows={3}
              {...register("description")}
              placeholder="Describe the item — materials, size, how it's made..."
              className="w-full resize-none rounded-md border border-neutral-300 px-2.5 py-2 text-sm leading-relaxed outline-none placeholder:text-neutral-400 focus:border-[#1D9E75]"
            />
            {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>}            
          </div>

          {/* Status */}
          <div className="">
            <p className="mb-2 text-xs text-neutral-500">Status</p>
            <div className="flex gap-2">
                {STATUS.map((stat) => (
                    <button
                    type="button"
                    onClick={() => setValue("status", stat, {shouldValidate: true})} 
                    key={stat}
                    className={`flex-1 rounded-md border py-2 text-[12px] text-neutral-400 font-medium ${status === stat ? "border-primary text-primary bg-primary-light" : "border"}`}>
                        {stat}
                    </button>                    
                ))}
            </div>
            {errors.status && <p className="mt-1 text-xs text-red-500">{errors.status.message}</p>}                       
          </div>

          <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-white w-full py-2 rounded-lg disabled:bg-neutral-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Saving..." : "Save"}
          </button> 
          

          {/* Delete — edit mode only */}
          {isEdit && (
            <div className="border-t border-neutral-200 py-3">
              <button 
              type="button"
              onClick={() => setOpenModal(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-md border border-red-600 py-2.5 text-sm font-medium text-red-600">
                <Trash2 size={15} />
                Delete Item
              </button>
            </div>
          )}
        </form>
        
          {openModal && <DeleteModal item={item} onClose={onClose} setOpenModal={setOpenModal}/>}        
      </div>
    </div>
  );
}