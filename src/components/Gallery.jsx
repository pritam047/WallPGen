import React from 'react'

export default function Gallery({images=[], onDownload, onUse, emptyText='No items'}){
  if(!images || images.length===0) return <div className='text-gray-400'>{emptyText}</div>
  return (
    <div className='grid grid-cols-3 gap-2'>
      {images.map((u, i)=> (
        <div key={i} className='relative rounded overflow-hidden border'>
          <img src={u} alt='thumb' className='w-full h-20 object-cover' />
          <div className='absolute inset-0 flex items-center justify-center gap-2 opacity-0 hover:opacity-100 bg-black/30 transition'>
            <button onClick={()=> onUse(u)} className='px-2 py-1 bg-white/80 rounded'>Use</button>
            <button onClick={()=> onDownload(u)} className='px-2 py-1 bg-white/80 rounded'>DL</button>
          </div>
        </div>
      ))}
    </div>
  )
}