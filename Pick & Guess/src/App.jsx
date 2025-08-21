
import React, { useState } from "react";
import Confetti from "react-confetti";

export default function NumberGuessingGame() {
  const [number, setNumber] = useState(Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [winner, setWinner] = useState(false);

  const handleGuess = () => {
    const userGuess = parseInt(guess, 10);
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
      setMessage("⚠️ Please enter a number between 1 and 100.");
      return;
    }
    if (userGuess === number) {
      setMessage("🎉 Correct! You guessed the number!");
      setWinner(true);
    } else if (userGuess < number) {
      setMessage("📉 Too low! Try again.");
    } else {
      setMessage("📈 Too high! Try again.");
    }
  };

  const resetGame = () => {
    setNumber(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setMessage("");
    setWinner(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-teal-400 to-blue-600 p-4">
      {winner && <Confetti />}
      
      <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-gray-800">
          Pick & Guess 🎯
        </h1>
        <p className="mb-4 text-gray-600 text-sm sm:text-base md:text-lg">
          Guess a number between <span className="font-semibold">1</span> and{" "}
          <span className="font-semibold">100</span>
        </p>

        <input
          type="number"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border text-center text-base sm:text-lg shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter your guess..."
          min="1"
          max="100"
        />

        <button
          onClick={handleGuess}
          className="mt-4 w-full bg-indigo-600 text-white px-6 py-2 rounded-xl shadow-lg hover:bg-indigo-700 transition text-base sm:text-lg"
        >
          Guess
        </button>

        {message && (
          <p className="mt-4 text-base sm:text-lg font-medium text-gray-700">
            {message}
          </p>
        )}

        {winner && (
          <button
            onClick={resetGame}
            className="mt-6 w-full bg-teal-400 text-black px-6 py-2 rounded-xl shadow-lg hover:bg-teal-500 transition text-base sm:text-lg"
          >
            Play Again 🔄
          </button>
        )}
      </div>
    </div>
  );
}


// import React, { useState } from "react";
// import Confetti from "react-confetti";

// export default function NumberGuessingGame() {
//   const [number, setNumber] = useState(Math.floor(Math.random() * 100) + 1);
//   const [guess, setGuess] = useState("");
//   const [message, setMessage] = useState("");
//   const [winner, setWinner] = useState(false);

//   const handleGuess = () => {
//     const userGuess = parseInt(guess, 10);
//     if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
//       setMessage("⚠️ Please enter a number between 1 and 100.");
//       return;
//     }
//     if (userGuess === number) {
//       setMessage("🎉 Correct! You guessed the number!");
//       setWinner(true);
//     } else if (userGuess < number) {
//       setMessage("📉 Too low! Try again.");
//     } else {
//       setMessage("📈 Too high! Try again.");
//     }
//   };

//   const resetGame = () => {
//     setNumber(Math.floor(Math.random() * 100) + 1);
//     setGuess("");
//     setMessage("");
//     setWinner(false);
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-teal-400 to-blue-600 p-4">
//       {winner && <Confetti />}
      
//       <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center">
//         <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">
//           Pick & Guess 🎯
//         </h1>
//         <p className="mb-4 text-gray-600">
//           Guess a number between <span className="font-semibold">1</span> and{" "}
//           <span className="font-semibold">100</span>
//         </p>

//         <input
//           type="number"
//           value={guess}
//           onChange={(e) => setGuess(e.target.value)}
//           className="w-full px-4 py-2 rounded-lg border text-center text-lg shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
//           placeholder="Enter your guess..."
//           min="1"
//           max="100"
//         />

//         <button
//           onClick={handleGuess}
//           className="mt-4 w-full bg-indigo-600 text-white px-6 py-2 rounded-xl shadow-lg hover:bg-indigo-700 transition"
//         >
//           Guess
//         </button>

//         {message && (
//           <p className="mt-4 text-lg font-medium text-gray-700">{message}</p>
//         )}

//         {winner && (
//           <button
//             onClick={resetGame}
//             className="mt-6 w-full bg-teal-400 text-black px-6 py-2 rounded-xl shadow-lg hover:bg-teal-500 transition"
//           >
//             Play Again 🔄
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }
