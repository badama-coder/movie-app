import React from 'react'

export const SearchPart = () => {
  return (
    <div className='flex justify-between items-center'>
        <div className='flex gap-2'>
        <span>Now showing</span>
        <span>20 movies</span>
        </div>
        <input type="text" placeholder='Search for movies' />
    </div>
  )
}
