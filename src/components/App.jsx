// import { useState } from 'react'
// export default function App(){
//   const [userMove,setUserMove]=useState("Paper");
//   //setUserState("Rock")
//   let emojisData={"Rock":"🪨","Paper":"📃","Scissor" : "✄"}
//   function handleClick(){
//     setUserMove(move)
//   }
//   function handleClick (move){

//   }
//   return(<div>
//     <h1>Computer: You</h1>
//     {emojisData[userMove]}

//   <button onClick={() => handleClick("Rock")}>✊</button>
//   <button onClick={() => handleClick("Paper")}>✋</button>
//   <button onClick={() => handleClick("Scissors")}>✌️</button>
//     {/* <h1>Computer:You</h1>
//     {emojisData[userMove]}
//     <button onClick={()=>handleClick("Rock")}>🪨</button>
//     <button onClick={()=>handleClick("Paper")}>📃</button>
//     <button onClick={()=>handleClick("Scissors")}>✄</button> */}

//   </div>
//   )

// }
import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [score, setScore] = useState({ user: 0, computer: 0 });
  const [moves, setMoves] = useState({ user: "❔", computer: "❔" });
  const [message, setMessage] = useState("");

  const options = ["rock", "paper", "scissors"];

  const emojiMap = {
    rock: "🪨",
    paper: "📄",
    scissors: "✂️",
  };

  const getComputerMove = () => {
    const index = Math.floor(Math.random() * options.length);
    return options[index];
  };

  const decideWinner = (user, computer) => {
    if (user === computer) return "draw";

    if (
      (user === "rock" && computer === "scissors") ||
      (user === "paper" && computer === "rock") ||
      (user === "scissors" && computer === "paper")
    ) {
      return "user";
    }

    return "computer";
  };

  const handleClick = (userMove) => {
    const compMove = getComputerMove();

    setMoves({
      user: emojiMap[userMove],
      computer: emojiMap[compMove],
    });

    const result = decideWinner(userMove, compMove);

    if (result === "draw") {
      setMessage("It's a Draw");
    } else if (result === "user") {
      setScore({ ...score, user: score.user + 1 });
      setMessage("You Won 🎉");
    } else {
      setScore({ ...score, computer: score.computer + 1 });
      setMessage("Computer Won 🤖");
    }
  };

  return (
    <div className="container">
      <h1>Computer : You</h1>

      <div className="icons">
        <span>{moves.computer}</span>
        <span>{moves.user}</span>
      </div>

      <h2>
        {score.computer} : {score.user}
      </h2>

      <p>{message}</p>

      <div className="buttons">
        <button onClick={() => handleClick("rock")}>🪨</button>
        <button onClick={() => handleClick("paper")}>📄</button>
        <button onClick={() => handleClick("scissors")}>✂️</button>
      </div>
    </div>
  );
}
