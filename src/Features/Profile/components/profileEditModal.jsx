import { X, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileEditModalSchema } from "../schema/profileEditModalSchema";
import LocationAutocomplete from "../../../components/LocationAutocomplete";
import { formatPhone } from "../../Auth/utils/utils";
import { updateUser, sendOtp } from "../services/profileService";
import { useEffect, useState } from "react";
import { fetchCrafts } from "../../Home/services/homeService";
import { useAuth } from "../../Auth/context/AuthContext";
import { toLocalPhone } from "../utils/formatPhoneLocal";
import toast from "react-hot-toast";

export default function ProfileEditModal({ onClose }) {
    const { user, setUser } = useAuth();
    const navigate = useNavigate()
    const [crafts, setCrafts] = useState([])

    const { register, handleSubmit, control, formState: { errors, isSubmitting }} = useForm({
        resolver: zodResolver(profileEditModalSchema),
        defaultValues: {
            name: user.name,
            phone_number: toLocalPhone(user.phone_number),
            craft: "",
            craft_description: user.craft_description ?? "",
            location: null,
        },
    });

    useEffect(() => {
        async function loadOptions() {
            try {
                const craftsResponse = await fetchCrafts();
                setCrafts(craftsResponse);
            } catch (error) {
                console.log(error);
            }
        }
        loadOptions();
    }, []);
    

    async function onSubmit(data) {
        const finalData = {
            ...data,
            phone_number: formatPhone(data.phone_number)
        }

        try {
          console.log("Data before api: ", finalData)
            const res = await updateUser(finalData);
            console.log(res)
            const phoneChanged = res.phone_number !== user.phone_number;

            if(!phoneChanged) {
              setUser((prev) => ({
                ...prev,
                name: res.name,
                craft: res.craft,
                craft_description: res.craft_description,
                location: res.location,
              }))
              toast.success("Updated Successfully!")
              onClose()
              return
            }

            setUser((prev) => ({
              ...prev,
              phone_number: res.phone_number,
              craft: res.craft,
              craft_description: res.craft_description,
              location: res.location,
            }))

            let response = null
            try {
              response = await sendOtp({ phone_number: res.phone_number })
              toast.success(response.detail || "OTP has been sent to your phone")
            } catch (error) {
              toast.error(error.response.data?.detail || "Couldn't send the code. Tap resend on the next screen.")
            }            
            onClose()
            navigate("/verify-otp", {
              state: {
                phone_number: res.phone_number,
                purpose: "update-user",
                ussdCode: response.ussd_code
              }
            })
            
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
            <p className="text-md font-medium">Edit Profile</p>
            <button onClick={onClose} aria-label="Close">
              <X size={18} className="text-neutral-600" />
            </button>          
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="max-h-[75vh] px-4 pt-4 space-y-4 overflow-y-auto pb-4">
          {/* Name */}
          <div className="">
            <label className="mb-1.5 block text-xs text-neutral-500">Name</label>
            <input
              type="text"
              placeholder="Your full name"
              {...register("name")}
              className="h-11 w-full rounded-md border border-neutral-300 px-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-[#1D9E75]"
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
          </div>

          {/* Phone */}
          <div className="">
            <label className="mb-1.5 block text-xs text-neutral-500">Phone number</label>
            <input
              type="tel"
              maxLength={10}
              placeholder="e.g. 0240000000"
              {...register("phone_number")}
              className="h-11 w-full rounded-md border border-neutral-300 px-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-[#1D9E75]"
            />
            {errors.phone_number && <p className="mt-1 text-xs text-red-500">{errors.phone_number.message}</p>}
          </div>

          {/* Craft */}
          <div className="">
            <label className="mb-1.5 block text-xs text-neutral-500">Craft</label>
            <div className="relative">
              <select
                {...register("craft")}
                placeholder="select your craft"
                className="h-11 w-full appearance-none rounded-md border border-neutral-300 bg-white px-2.5 pr-9 text-sm outline-none focus:border-[#1D9E75 placeholder:text-neutral-400]"
              >
                <option value="" disabled>Select your craft</option>                
                {crafts.map((craft) => (
                  <option key={craft.id} value={craft.id}>
                    {craft.craft_name}
                  </option>
                ))}
              </select>
              {errors.craft && <p className="mt-1 text-xs text-red-500">{errors.craft.message}</p>}
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
              />
            </div>

          </div>

            {/* Craft Description */}
            <div>
              <label className="mb-1.5 block text-xs text-neutral-500">Craft Description</label>
              <textarea {...register("craft_description")} className="w-full rounded-md border border-neutral-300 p-2 text-sm outline-none placeholder:text-neutral-400 focus:border-[#1D9E75]" rows={4} placeholder={user.craft_description ?? "Describe your craft"} />
              {errors.craft_description &&  <p className="text-red-400 mt-1 text-xs">{errors.craft_description.message}</p>}               
            </div>          

            {/* Location */}
            <div>
            <label className="mb-1.5 block text-xs text-neutral-500">
                Location
            </label>

            <Controller
            name="location"
            control={control}
            render={({ field }) => (
                <LocationAutocomplete
                value={field.value}
                onChange={field.onChange}
                />
            )}
            />

            {errors.location && (
                <p className="text-red-500 mt-1 text-xs">{errors.location.message}</p>
            )}
            </div>

          <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-white w-full py-2 rounded-lg"
          >
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
}