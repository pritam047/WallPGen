import React, {useRef, useEffect, useState} from 'react'

export default function Editor({imageUrl}){
  const canvasRef = useRef(null)
  const [blur, setBlur] = useState(0)
  const [overlay, setOverlay] = useState('#000000')
  const [opacity, setOpacity] = useState(0)
  const [text, setText] = useState('')
  const [fontSize, setFontSize] = useState(48)

  useEffect(()=> {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if(!ctx) return
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = ()=> {
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      draw(ctx, img)
    }
    img.src = imageUrl || ''
  }, [imageUrl, blur, overlay, opacity, text, fontSize])

  function draw(ctx, img){
    const maxW = 1920, maxH = 1080
    let w = img.naturalWidth, h = img.naturalHeight
    const ratio = Math.min(maxW/w, maxH/h, 1)
    w = Math.round(w*ratio); h = Math.round(h*ratio)
    ctx.clearRect(0,0,ctx.canvas.width, ctx.canvas.height)
    ctx.canvas.width = w; ctx.canvas.height = h
    ctx.drawImage(img, 0,0,w,h)
    if(opacity>0){
      ctx.fillStyle = overlay
      ctx.globalAlpha = opacity
      ctx.fillRect(0,0,w,h)
      ctx.globalAlpha = 1
    }
    if(text){
      ctx.fillStyle = '#ffffff'
      ctx.textAlign = 'center'
      ctx.font = `bold ${fontSize}px sans-serif`
      ctx.fillText(text, w/2, h - 80)
    }
  }

  function download(){
    const a = document.createElement('a')
    a.href = canvasRef.current.toDataURL('image/jpeg', 0.92)
    a.download = 'wallpaper_custom.jpg'
    document.body.appendChild(a); a.click(); a.remove()
  }

  return (
    <div className='mt-4'>
      <h3 className='font-semibold mb-2'>Editor</h3>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div>
          <div className='bg-gray-100 rounded overflow-hidden'>
            <canvas ref={canvasRef} className='w-full' />
            {!imageUrl && <div className='p-4 text-gray-500'>No image to edit</div>}
          </div>
        </div>
        <div className='space-y-3'>
          <div>
            <label className='block text-sm text-gray-600'>Overlay color</label>
            <input type='color' value={overlay} onChange={e=> setOverlay(e.target.value)} className='mt-1' />
            <div className='flex gap-2 items-center mt-2'>
              <label className='text-sm'>Opacity</label>
              <input type='range' min='0' max='1' step='0.01' value={opacity} onChange={e=> setOpacity(Number(e.target.value))} className='flex-1' />
            </div>
          </div>

          <div>
            <label className='block text-sm text-gray-600'>Text (optional)</label>
            <input type='text' value={text} onChange={e=> setText(e.target.value)} className='w-full border rounded p-1 mt-1' />
            <div className='flex gap-2 items-center mt-2'>
              <label className='text-sm'>Font size</label>
              <input type='range' min='12' max='120' value={fontSize} onChange={e=> setFontSize(Number(e.target.value))} className='flex-1' />
            </div>
          </div>

          <div className='flex gap-2'>
            <button onClick={download} className='px-3 py-1 rounded border'>Download Edited</button>
          </div>
        </div>
      </div>
    </div>
  )
}