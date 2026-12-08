import { SlidersHorizontal, Search } from "lucide-react";
import { useState } from "react";
export default function SearchFilterBar({setOpenFilter}) {
    const [search, setSearch] = useState("");      

    return (
        <div className="space-y-4">
            <div className="flex gap-3 items-center">
                <div className="bg-gray-200 flex items-center rounded-lg p-2 w-full">
                    <Search className="text-gray-400" size={20} />
                    <input 
                    className="text-sm px-2 py-1 focus:outline-none w-full" placeholder="Search artisan, storefront, item"
                    type="text"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }} 
                    />
                </div> 
                <button 
                onClick={() => setOpenFilter(true)}
                className="bg-gray-200 p-3 rounded-lg">
                    <SlidersHorizontal size={20}/>
                </button>                       
            </div>
        </div>        
    )
}