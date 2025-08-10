import React, {useEffect, useState, useRef} from 'react'
import Gallery from './components/Gallery'
import Editor from './components/Editor'

const CATEGORIES = ['nature','minimalism','abstract','city','space','technology','animals','food','pop-culture','landscape']

export default function App(){
  const [category, setCategory] = useState('nature')
  const [imageUrl, setImageUrl] = useState(null)
  const [favorites, setFavorites] = useState(()=> JSON.parse(localStorage.getItem('favorites')||'[]'))
  const [playlist, setPlaylist] = useState(()=> JSON.parse(localStorage.getItem('playlist')||'[]'))
  const [intervalMs, setIntervalMs] = useState(0)
  const intervalRef = useRef(null)

  useEffect(()=>{
    localStorage.setItem('favorites', JSON.stringify(favorites))
  },[favorites])

  useEffect(()=>{
    localStorage.setItem('playlist', JSON.stringify(playlist))
  },[playlist])

  useEffect(()=>{
    if(intervalRef.current) clearInterval(intervalRef.current)
    if(intervalMs>0){
      intervalRef.current = setInterval(()=> fetchRandom(category), intervalMs)
    }
    return ()=> clearInterval(intervalRef.current)
  },[intervalMs, category])

  function fetchRandom(cat){
    const src = `https://source.unsplash.com/featured/1920x1080/?${encodeURIComponent(cat)}`
    setImageUrl(src + '&t=' + Date.now())
  }

  function addFavorite(){
    if(!imageUrl) return
    setFavorites(prev => {
      if(prev.includes(imageUrl)) return prev
      return [imageUrl, ...prev]
    })
  }

  function addToPlaylist(){
    if(!imageUrl) return
    setPlaylist(prev => [imageUrl, ...prev])
  }

  function downloadImage(url){
    const a = document.createElement('a')
    a.href = url
    a.download = 'wallpaper.jpg'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  return (
    <div className='min-h-screen p-4 md:p-8 bg-slate-50'>
      <header className='max-w-5xl mx-auto flex items-center justify-between mb-6'>
        <h1 className='text-2xl md:text-3xl font-semibold'>Wallpaper Generator</h1>
        <div className='flex gap-2 items-center'>
          <select value={category} onChange={(e)=>setCategory(e.target.value)} className='rounded border px-3 py-1'>
            {CATEGORIES.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
          <button onClick={()=>fetchRandom(category)} className='px-3 py-1 rounded border'>Fetch</button>
        </div>
      </header>

      <main className='max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6'>
        <section className='lg:col-span-2 bg-white p-4 rounded shadow'>
          <div className='w-full aspect-video bg-gray-200 rounded overflow-hidden flex items-center justify-center'>
            {imageUrl ? <img src={imageUrl} alt='wallpaper' className='w-full h-full object-cover'/> : <div className='text-gray-500'>No image — click Fetch</div>}
          </div>
          <div className='mt-3 flex flex-wrap gap-3'>
            <button onClick={addFavorite} className='px-3 py-1 rounded border'>Favorite</button>
            <button onClick={addToPlaylist} className='px-3 py-1 rounded border'>Add to Playlist</button>
            <button onClick={()=>downloadImage(imageUrl)} className='px-3 py-1 rounded border'>Download</button>
            <button onClick={()=> setImageUrl(null)} className='px-3 py-1 rounded border'>Clear</button>
          </div>

          <div className='mt-6'>
            <Editor imageUrl={imageUrl} />
          </div>
        </section>

        <aside className='bg-white p-4 rounded shadow'>
          <h2 className='font-semibold mb-2'>Favorites</h2>
          <Gallery images={favorites} onDownload={downloadImage} onUse={(u)=> setImageUrl(u)} emptyText='No favorites yet' />

          <h2 className='font-semibold mt-4 mb-2'>Playlist</h2>
          <div className='flex gap-2 mb-3 items-center'>
            <input type='number' min={0} placeholder='ms interval (e.g. 3600000)' className='border rounded p-1 flex-1' value={intervalMs} onChange={e=> setIntervalMs(Number(e.target.value))} />
            <button onClick={()=>{ if(intervalRef.current){ clearInterval(intervalRef.current); intervalRef.current = null; setIntervalMs(0)} }} className='px-2 py-1 rounded border'>Stop</button>
          </div>
          <Gallery images={playlist} onDownload={downloadImage} onUse={(u)=> setImageUrl(u)} emptyText='Playlist empty' />
        </aside>
      </main>

      <footer className='max-w-5xl mx-auto text-sm text-gray-500 mt-6'>
        Built quick with Unsplash Source (no API key). Move to official Unsplash API or backend proxy for production usage.
      </footer>
    </div>
  )
}