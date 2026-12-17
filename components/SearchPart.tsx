import { Search } from "lucide-react"

type SearchPartType = {
  handleChange: (event: React.ChangeEvent<HTMLInputElement>)=> void;
  searchQuery: string;
  count: number;
}

export const SearchPart = ({searchQuery, handleChange, count}: SearchPartType) => {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:justify-between items-center py-5 w-full">
        <div className="flex w-full gap-3 items-baseline md:flex-1">
         <span className="text-4xl font-bold">Now showing</span>
         <span className="text-[#737373] text-sm">{count} movies</span>
        </div>
        <div className="relative text-[#737373] w-full md:flex-1 md:flex md:justify-end">
        <Search className="size-4 absolute top-1/2 -translate-y-1/2 left-3 "/>
        <input value={searchQuery} onChange={handleChange} placeholder='Find your next movie…' className="border border-[#D6D3D1] pl-10 md:pr-28 py-3 rounded-full text-sm w-full"/>
        </div>
    </div>
  )
}
