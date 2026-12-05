import { useNavigate } from "react-router";
import { useAuth } from "../../Auth/context/AuthContext"



export default function StorefrontBanner({setShowCreateModal}) {
    const { user } = useAuth;
    const navigate = useNavigate();
    const isArtisan = user?.role === "artisan";    

    return (
        <div>
            {isArtisan && (
                <div className="flex justify-between items-center px-4 py-5 bg-primary-light rounded-xl">
                    <div className="">
                        <h4 className="text-sm text-primary mb-1">My storefront</h4>
                        <p className="font-bold">{user.storefront_name ?? "No storefront yet"}</p>
                    </div>
                    {user.storefront_id ?
                        (<button 
                            onClick={() => navigate(`/${user.current_slug}`)}
                            className="bg-white text-primary text-sm rounded-lg px-4 py-2"
                        >
                            View Storefront
                        </button>) : 
                        (<button
                        onClick={() => setShowCreateModal(true)}
                            className="bg-white text-primary text-sm rounded-lg px-4 py-2"
                        >
                            Create Storefront
                        </button>)
                    }
                </div>
                )}            
        </div>        
    )
} 