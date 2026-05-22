import React, {  useState } from 'react';
import './home.css'

export default function Home() {
  const [score,setscore] = useState(0);
  const [wicket,setwicket] = useState(0);
  const [state,setstate] = useState(0);
  const [overs,setovers] = useState(0);
  const [mainover,setmainover] = useState(0);

  function scores(){
      setscore(score+1)
      setstate(state +1)
      setovers(overs +1)
      
  }
  
  function scores2(){
    setscore(score + 2)
      setstate(state +1)
      setovers(overs +1)
  
  }
  function scores3(){
    setscore(score + 3)
      setstate(state +1)
      setovers(overs +1)
  }
    function scores4(){
    setscore(score + 4)
      setstate(state +1)
      setovers(overs +1)
  }
  function scores6(){
    setscore(score + 6)
      setstate(state +1)
      setovers(overs +1)
  }
  function scores0(){
    setovers(overs +1)
    setstate(state +1)
  }
  function wickets(){
    setwicket(wicket +1)
    setovers(overs +1)
    if(wicket === 10){
      setwicket(0)
    }
      setstate(state +1)
  }
  if(overs === 6){
    setovers(0)
    setmainover(mainover +1)
  }
 
  return (
    
  <div className="container">

      <h1 className="title">🏏 Cricket Score Board</h1>

      <div className="score-box">
          <h2>Score : {score}</h2>
          <h2>Wicket : {wicket}</h2>
          <h2>Balls : {state}</h2>
          <h2>Overs : {mainover}.{overs}</h2>
      </div>

      <div className="buttons">
          <button onClick={scores}>1</button>
          <button onClick={scores2}>2</button>
          <button onClick={scores3}>3</button>
          <button onClick={scores4}>4</button>
          <button onClick={scores6}>6</button>
          <button onClick={wickets}>Wicket</button>
          <button  onClick={scores0}>0</button>
      </div>

  </div>
)
          
}
