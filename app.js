import React, { useState } from "react";

export default function BallGame() {
  const [initialValue, setInitialValue] = useState("");
  const [boxes, setBoxes] = useState({ A: 0, B: 0, C: 0, D: 0 });

  // Initialize with user input
  const initializeGame = () => {
    const x = parseInt(initialValue, 10);
    if (isNaN(x) || x <= 0) {
      alert("⚠️ Please enter a valid positive number");
      return;
    }
    setBoxes({ A: x, B: 2 * x, C: 4 * x, D: 8 * x });
  };

  // Choice 1: Double balls in each box
  const choice1 = () => {
    setBoxes((prev) => ({
      A: prev.A * 2,
      B: prev.B * 2,
      C: prev.C * 2,
      D: prev.D * 2,
    }));
  };

  // Choice 2: Empty consecutive boxes into last box (D)
  const choice2 = () => {
    setBoxes((prev) => ({
      A: 0,
      B: 0,
      C: 0,
      D: prev.D + prev.A + prev.B + prev.C,
    }));
  };

  // Choice 3: Odd -> Even
  const choice3 = () => {
    setBoxes((prev) => ({
      A: 0,
      B: prev.B + prev.A,
      C: 0,
      D: prev.D + prev.C,
    }));
  };

  return (
    <div className="p-6 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4">🎮 Ball Game Checker</h1>

      {/* Input for initial value */}
      <div className="mb-4 flex gap-2">
        <input
          type="number"
          placeholder="Enter initial value"
          value={initialValue}
          onChange={(e) => setInitialValue(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={initializeGame}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Start Game
        </button>
      </div>

      {/* Display Boxes */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-violet-300 rounded-lg shadow">Box A (Violet): {boxes.A}</div>
        <div className="p-4 bg-orange-300 rounded-lg shadow">Box B (Orange): {boxes.B}</div>
        <div className="p-4 bg-green-300 rounded-lg shadow">Box C (Green): {boxes.C}</div>
        <div className="p-4 bg-gray-300 rounded-lg shadow">Box D (White): {boxes.D}</div>
      </div>

      {/* Buttons for Choices */}
      <div className="flex gap-3">
        <button
          onClick={choice1}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Choice 1: Double
        </button>
        <button
          onClick={choice2}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Choice 2: Empty → D
        </button>
        <button
          onClick={choice3}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Choice 3: Odd → Even
        </button>
      </div>
    </div>
  );
}
