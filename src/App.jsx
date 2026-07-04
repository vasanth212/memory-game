import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Card from './components/Card';
import Winmessage from './components/Winmessage';
import { useGameLogic } from './Hooks/useGameLogic';

const cardValues = [
  '🍎', '🍎', 
  '🍌', '🍌', 
  '🍇', '🍇', 
  '🍓', '🍓', 
  '🍒', '🍒', 
  '🍍', '🍍', 
  '🥝', '🥝', 
  '🍉', '🍉'
];

function App() {

 const {cards, score, moves, isGameComplete, initializeGame, handleCardClick} = useGameLogic(cardValues)


  return (
    <div className='bg-black h-screen flex flex-col items-center justify-center'>
      <Header score={score} moves={moves} onReset={initializeGame}/>

      {isGameComplete && <Winmessage moves={moves} />}

      <div className='grid grid-cols-4 gap-4'>
        {cards.map((card)=> (

          <Card card={card} onClick={handleCardClick}/>

        ))}
      </div>

    </div>
  )
}

export default App