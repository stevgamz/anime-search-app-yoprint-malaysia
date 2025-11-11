import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Detail from './pages/Detail'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/anime/:id' element={<Detail/>} />
        </Routes>
      </main>
    </div>
  )
}
