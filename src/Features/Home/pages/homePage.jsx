import { LucideHammer, SlidersHorizontal, Search, CircleAlert } from "lucide-react";
import { useState } from "react";
import FilterModal from "../components/filterModal";
import MobileMenu from "../../../components/mobileMenu";
import { useAuth } from '../../Auth/context/AuthContext';
import CreateStorefrontModal from '../components/createStorefrontModal';
import WelcomeCard from '../components/welcomeCard';
import StorefrontBanner from '../components/storefrontBanner';
import StorefrontGrid from "../components/storefrontGrid";
import SearchFilterBar from "../components/searchFilterBar";


export default function HomePage() {
    const { user } = useAuth();
    const [openFilter, setOpenFilter] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);     
  
    
    return(
        <div className=" max-w-4xl mx-auto px-4 py-4">
            <div className="text-gray-600 space-y-5">
                {/* Nav */}
                <nav className="flex justify-between items-center">
                    <div className="flex justify-center items-center gap-1 px-2">
                        <div className="bg-primary-light text-primary rounded-lg flex justify-center items-center p-2">
                            <LucideHammer size={20}/>
                        </div>
                        <h1 className="font-semibold text-lg">Selltown</h1>

                    </div>

                    <MobileMenu />
                </nav>

                {/* Search */}
                <SearchFilterBar setOpenFilter={setOpenFilter}/>

                {/* Storefront Banner */}
                <StorefrontBanner user={user} setShowCreateModal={setShowCreateModal}/>

                {/* Welcome Card */}
                <WelcomeCard />
                
                {/* Storefront grid */}
                <StorefrontGrid refreshKey={refreshKey} />
                                
                {/* Filter sheet overlay */}
                <FilterModal openFilter={openFilter} setOpenFilter={setOpenFilter}/>
                
                {/* Create storefront modal */}
                {showCreateModal && <CreateStorefrontModal showCreateModal={showCreateModal} setShowCreateModal={setShowCreateModal} onStorefrontCreated={() => setRefreshKey((prev) => prev + 1)} />}
            </div>
        </div>
    )
} 


