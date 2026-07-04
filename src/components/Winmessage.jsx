import React from 'react'

function Winmessage({moves}) {
  return (
    <div className='bg-purple-900 rounded-full w-md flex flex-col justify-center items-center mb-5 p-3 text-white'>
        <h2 className='text-2xl font-bold'>Congratulations!</h2>
        <p>You completed the game in <span className='text-yellow-300 '>{moves}</span> moves!</p>
    </div>
  )
}

export default Winmessage