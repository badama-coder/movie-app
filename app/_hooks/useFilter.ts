"use client"
import { useState } from "react";

type UseFilterParams ={
    movies: Movie[];
}

export const useFilter = ({movies}:UseFilterParams) => {
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery]= useState("");

    const handleFilter = (hall:string) => {
        setFilter(hall);
    };

    const handleChange = (event:React.ChangeEvent<HTMLInputElement>) => setSearchQuery(event.target.value);

    const clearFilters = () => {
        setSearchQuery("");
        setFilter("all");
    };
    const filtered = movies.filter((movie) => {
        const searchTitle = searchQuery.toLowerCase().trim();
        const matchQuery = movie.title.toLowerCase().trim().includes(searchTitle)
        return (filter === "all" || filter === movie.hall ) && matchQuery
    });

  return {handleChange, searchQuery, filter, handleFilter, filtered, clearFilters}
}
