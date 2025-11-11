import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchAnime } from '../store/animeSlice'
import AnimeCard from '../components/AnimeCard'
import Loader from '../components/Loader'

export default function Home(){
  const dispatch = useDispatch<AppDispatch>()
  const { data, loading } = useSelector((s: RootState) => s.anime)

  useEffect(()=>{ dispatch(fetchAnime('')) }, [dispatch])

  return (
    <div>
      <h2 className="text-2xl mb-4">Most Popular</h2>
      {loading ? <Loader /> : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {data.map(item => <AnimeCard key={item.mal_id} anime={item} />)}
        </div>
      )}
    </div>
  )
}
