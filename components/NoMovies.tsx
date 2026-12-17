

export const NoMovies = ({clearFilters}: {clearFilters: ()=> void}) => {
  return (
    <div className="w-full h-72 border border-dashed border-[#E5E5E5] flex flex-col gap-2 rounded-xl mt-6 mb-10 justify-center items-center">
            <span className="text-lg font-semibold">No movies found</span>
            <span className="text-sm text-[#737373]">Try a different title or hall.</span>
            <button type="button" onClick={clearFilters} className="text-sm font-semibold hover:border-b border-black">Clear filters</button>
       
    </div>
  )
}
