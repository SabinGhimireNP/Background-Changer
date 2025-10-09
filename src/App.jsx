import { useState } from 'react'

function App() {
  const [Color, setColor] = useState("#EBE2E2")

  return (
    <div className='w-full h-screen duration-200'
    style={{backgroundColor:Color}}
    >
      <div className="fixed flex flex-wrap justify-center bottom-6 inset-x-20 px-2">
        <div className="flex flex-wrap justify-center gap-3 drop-shadow-lg bg-white px-5 py-3 rounded-3xl">
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg cursor-pointer border-black border-1'
           style={{backgroundColor:"red"}}
           onClick={()=>{setColor("Red")}}>Red</button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg cursor-pointer border-black border-1'
           style={{backgroundColor:"Green"}}
           onClick={()=>{setColor("Green")}}>Green</button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg cursor-pointer border-black border-1' 
          style={{backgroundColor:"Blue"}}
          onClick={()=>{setColor("Blue")}}>Blue</button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg cursor-pointer border-black border-1' 
          style={{backgroundColor:"Purple"}}
          onClick={()=>{setColor("Purple")}}>Purple</button>
          <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg cursor-pointer border-black border-1'
           style={{backgroundColor:"Yellow"}}
           onClick={()=>{setColor("Yellow")}}>Yellow</button>
          <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg cursor-pointer border-black border-1'
           style={{backgroundColor:"violet"}}
           onClick={()=>{setColor("Violet")}}>Violet</button>
          <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg cursor-pointer border-black border-1'
           style={{backgroundColor:"Cyan"}}
           onClick={()=>{setColor("Cyan")}}>Cyan</button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg cursor-pointer border-black border-1' 
          style={{backgroundColor:"Black"}}
          onClick={()=>{setColor("Black")}}>black</button>
          <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg cursor-pointer border-black border-1' 
          style={{backgroundColor:"White"}}
          onClick={()=>{setColor("White")}}>White</button>

        </div>
      </div>
    </div>
  )
}

export default App
