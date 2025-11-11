import React from 'react'
import { Link } from 'react-router-dom'
import { Anime } from '../types/anime'

export default function AnimeCard({ anime }: { anime: Anime }){
  return (
    <div className="bg-white text-black rounded-xl overflow-hidden shadow-md">
      <img src={anime.images.jpg.image_url} alt={anime.title} className="w-full h-56 object-cover" />
      <div className="p-3">
        <h3 className="font-semibold truncate">{anime.title}</h3>
        <p className="text-sm text-gray-600">Score: {anime.score ?? 'N/A'}</p>
        <Link to={`/anime/${anime.mal_id}`} className="text-sm text-primary font-medium">Details →</Link>
      </div>
    </div>
  )
}
