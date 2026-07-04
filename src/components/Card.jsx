import React from 'react'

function Card({card, onClick}) {
  return (
    <div onClick={()=>(onClick(card))}>
       {card.isFlipped ? 
       
        <div className={`text-5xl ${card.isMatched ? "bg-yellow-300" : "bg-purple-300"}   w-25 h-25 rounded-xl flex items-center justify-center`}>
            {card.value}
        </div>
       
       :

       <div className='text-5xl bg-purple-700 cursor-pointer  w-25 h-25 rounded-xl flex items-center justify-center'>
            ?
        </div>
        }
    </div>
  )
}

export default Card