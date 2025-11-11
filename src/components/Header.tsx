import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '../store/store'
import { setQuery, fetchAnime } from '../store/animeSlice'
import { useDebounce } from '../hooks/useDebounce'

export default function Header(){
  const dispatch = useDispatch<AppDispatch>()
  const [q, setQ] = useState('')
  const debounced = useDebounce(q, 250)

  useEffect(() => {
    dispatch(setQuery(debounced))
    dispatch(fetchAnime(debounced))
  }, [debounced, dispatch])

  return (
    <header className="bg-gradient-to-r from-purple-600 to-pink-500 p-4 shadow">
      <div className="max-w-6xl mx-auto flex items-center gap-6">
        <h1 className="text-3xl font-bold">STEVE'S ANIME LIST</h1>
        <input
          value={q}
          onChange={(e)=>setQ(e.target.value)}
          placeholder="Search Anime..."
          className="ml-auto rounded-lg px-4 py-2 w-72 text-black"
        />
      </div>
    </header>
  )
}
