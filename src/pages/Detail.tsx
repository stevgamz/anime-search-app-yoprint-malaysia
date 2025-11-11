import React, { useEffect, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function Detail(){
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(()=>{
    if(!id) return
    setLoading(true)
    if(abortRef.current) abortRef.current.abort()
    const controller = new AbortController()
    abortRef.current = controller
    axios.get(`https://api.jikan.moe/v4/anime/${id}`, { signal: controller.signal })
      .then(res => setData(res.data.data))
      .catch(()=>{})
      .finally(()=>setLoading(false))
  }, [id])

  if(loading) return <div>Loading...</div>
  if(!data) return <div>No data</div>

  return (
    <div className="flex gap-6">
      <img src={data.images.jpg.image_url} alt={data.title} className="w-64 rounded-lg" />
      <div>
        <h1 className="text-3xl font-bold">{data.title}</h1>
        <p className="mt-2 text-gray-300" dangerouslySetInnerHTML={{ __html: data.synopsis || '' }} />
        <p className="mt-3">Episodes: {data.episodes}</p>
        <p>Score: {data.score}</p>
      </div>
    </div>
  )
}
