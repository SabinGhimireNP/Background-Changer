import { useState } from 'react'

function App() {
  const [Color, setColor] = useState("Grey")

  return (
    <div className='w-full h-screen duration-200'
    style={{backgroundColor:Color}}
    >
      <div className="fixed flex flex-wrap justify-center bottom-6 inset-x-20 px-2">
        <div className="flex flex-wrap justify-center gap-3 drop-shadow-lg bg-white px-5 py-3 rounded-3xl">
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg cursor-pointer border-black border-1' style={{backgroundColor:"red"}}>Red</button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg cursor-pointer border-black border-1' style={{backgroundColor:"Green"}}>Green</button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg cursor-pointer border-black border-1' style={{backgroundColor:"Blue"}}>Blue</button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg cursor-pointer border-black border-1' style={{backgroundColor:"Purple"}}>Purple</button>
          <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg cursor-pointer border-black border-1' style={{backgroundColor:"Yellow"}}>Yellow</button>
          <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg cursor-pointer border-black border-1' style={{backgroundColor:"violet"}}>Violet</button>
          <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg cursor-pointer border-black border-1' style={{backgroundColor:"Cyan"}}>Cyan</button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg cursor-pointer border-black border-1' style={{backgroundColor:"Black"}}>black</button>
          <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg cursor-pointer border-black border-1' style={{backgroundColor:"White"}}>White</button>

        </div>
      </div>
    </div>
  )
}

export default App
