export default function ItemDetailsSkeleton() {
    return (
        <main className="pt-15 flex-1 flex flex-col animate-pulse">
            {/* Image */}
            <div className="bg-gray-200 h-72" />

            {/* Item info */}
            <div className="p-4 mb-auto">
                <div className="mb-2 flex items-center justify-between">
                    <div className="h-7 w-24 bg-gray-200 rounded-full" />
                    <div className="h-5 w-5 bg-gray-200 rounded" />
                </div>

                <div className="h-6 w-2/3 bg-gray-200 rounded mb-3" />
                <div className="h-5 w-1/3 bg-gray-200 rounded mb-4" />

                <div className="h-5 w-24 bg-gray-200 rounded mb-2" />
                <div className="space-y-2">
                    <div className="h-4 w-full bg-gray-200 rounded" />
                    <div className="h-4 w-full bg-gray-200 rounded" />
                    <div className="h-4 w-3/4 bg-gray-200 rounded" />
                </div>
            </div>

            {/* Seller info */}
            <div className="p-4 space-y-4">
                <div className="h-5 w-20 bg-gray-200 rounded" />
                <div className="flex items-center gap-3 p-2">
                    <div className="h-11 w-11 bg-gray-200 rounded-full" />
                    <div className="h-4 w-1/2 bg-gray-200 rounded" />
                </div>

                <div className="pb-6">
                    <div className="h-14 w-full bg-gray-200 rounded-lg mt-3" />
                </div>
            </div>
        </main>
    )
}