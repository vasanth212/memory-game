import { Copy, Gamepad2 } from 'lucide-react'
import React from 'react'



function Header({score, moves, onReset}) {
  return (
    <div className='bg-purple-900 rounded-2xl w-md h-52 flex flex-col justify-center p-3 items-center m-5'>
        <h1 className='text-white flex items-center gap-2 text-2xl font-semibold '><Gamepad2/> Memory game</h1>
        <div className='flex gap-20 m-3'>
            <div className='text-white flex flex-col items-center gap-1'>Score
                <span className='text-purple-300 text-2xl font-bold'>{score}</span></div>
            <div className='text-white flex flex-col items-center gap-1'>Moves
                <span className='text-purple-300 text-2xl font-bold'>{moves}</span></div>
        </div>

        <button className='bg-white rounded-full text-purple-700 px-6 py-3 text-xl' onClick={onReset}>New Game</button>
 

    </div>

    
  )
}

export default Header