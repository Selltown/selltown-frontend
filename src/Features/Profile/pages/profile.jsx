import { Camera, Pencil, User2 } from "lucide-react"
import PageHeader from "../../../components/pageHeader";
import ProfileEditModal from "../components/profileEditModal";
import { useState } from "react";
import { useAuth } from "../../Auth/context/AuthContext";
import { toLocalPhone } from "../utils/formatPhoneLocal";


export default function ProfilePage(){
    const {user} = useAuth()
    const [showEdit, setShowEdit] = useState(false);


    return (
        <div>
            {/* Nav */}
            <PageHeader title="Profile" />

            <main className="pt-20">
                <div className="flex justify-center items-center border-b border-neutral-300">                    
                    <div className="text-center px-4 py-8">
                        <div className="flex justify-center mb-4">
                            <div className="relative bg-primary-light rounded py-6 flex justify-center items-center rounded-full w-24 h-24">
                                <User2 className="text-primary" size={25}/>
                                <button className="absolute z-20 bottom-2 right-0 bg-background w-8 h-8 rounded-full text-primary flex justify-center items-center">
                                    <Camera size={18} />
                                </button>
                            </div>                        
                        </div>
                        <h4  className="font-bold">{user.name}</h4>
                        <p className="text-primary">
                            {user.role}
                        </p>
                    </div>
                </div>

                <div className="px-4 py-5 space-y-5">
                    <div className="flex justify-end">
                        <button
                            onClick={() => setShowEdit(true)}
                            aria-label="Edit profile"
                            className="flex items-center px-4 py-1 rounded-lg gap-2 text-primary"
                        >
                            <p className="text-sm">Edit Profile</p>
                            <Pencil size={16} />
                        </button>                         
                    </div>

                    <div className="">
                        <p className="font-semibold">Name</p>
                        <p className="text-sm text-neutral-400">{user?.name}</p>
                    </div>
                    <div className="">
                        <p className="font-semibold">Phone Number</p>
                        <p className="text-sm text-neutral-400">{toLocalPhone(user?.phone_number)}</p>
                    </div>
                    <div className="">
                        <p className="font-semibold">Craft</p>
                        <p className="text-sm text-neutral-400">{user?.craft}</p>
                    </div>
                    <div className="">
                        <p className="font-semibold">Craft Description</p>
                        <p className="text-sm text-neutral-400">{user?.craft_description ?? "Describe your craft"}</p>
                    </div>
                    <div className="">
                        <p className="font-semibold">Location</p>
                        <p className="text-sm text-neutral-400">{user?.location?.full_address}</p>
                    </div>                                
                </div>                
            </main>

            {showEdit && <ProfileEditModal onClose={() => setShowEdit(false)} />}
        </div>            
    )
}