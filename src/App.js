import { useState } from "react";
import "./App.css";

// How many places each arrow key moves a digit. A row holds five.
const KEY_STEPS = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -5, ArrowDown: 5 };

function App() {
  const [digits, setDigits] = useState([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [message, setMessage] = useState("");

  // Takes the digit out and puts it back in at its new place,
  // so the digits in between shift by one instead of swapping
  const moveDigit = (from, to) => {
    if (from === to) return;

    const newDigits = [...digits];
    const [digit] = newDigits.splice(from, 1);
    newDigits.splice(to, 0, digit);
    setDigits(newDigits);
    setMessage(`Digit ${digit} moved to place ${to + 1} of ${digits.length}.`);
  };

  const handleDragStart = (event, index) => {
    event.dataTransfer.effectAllowed = "move";
    // Some browsers only start a drag that carries data
    event.dataTransfer.setData("text/plain", String(digits[index]));
    setDraggedIndex(index);
  };

  const handleDragOver = (event, index) => {
    // Ignores anything that isn't one of our boxes, such as a file
    if (draggedIndex === null) return;

    // Browsers refuse a drop unless this event is cancelled
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setDragOverIndex(index);
  };

  const handleDragLeave = (index) => {
    setDragOverIndex((current) => (current === index ? null : current));
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDrop = (event, index) => {
    if (draggedIndex === null) return;

    event.preventDefault();
    moveDigit(draggedIndex, index);
    handleDragEnd();
  };

  const handleKeyDown = (event, index) => {
    const step = KEY_STEPS[event.key];
    if (!step) return;

    // Stops the arrow keys from scrolling the page as well
    event.preventDefault();
    const target = index + step;
    if (target >= 0 && target < digits.length) moveDigit(index, target);
  };

  const getClassName = (index) => {
    if (index === draggedIndex) return "box dragging";
    if (index === dragOverIndex) return "box drag-over";
    return "box";
  };

  return (
    <main className="card">
      <h1>Drag & Drop Digits</h1>
      <p className="subtitle">Drag the boxes to reorder the digits 0-9.</p>
      <ol className="grid">
        {digits.map((digit, index) => (
          <li
            key={digit}
            className={getClassName(index)}
            draggable={true}
            tabIndex={0}
            aria-describedby="keyboard-help"
            onDragStart={(event) => handleDragStart(event, index)}
            onDragOver={(event) => handleDragOver(event, index)}
            onDragLeave={() => handleDragLeave(index)}
            onDrop={(event) => handleDrop(event, index)}
            onDragEnd={handleDragEnd}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {digit}
          </li>
        ))}
      </ol>
      <p className="tip">
        Tip: Try reordering to make <code>0123456789</code> or reverse it!
      </p>
      <p id="keyboard-help" className="visually-hidden">
        Use the arrow keys to move this digit.
      </p>
      <p className="visually-hidden" role="status">
        {message}
      </p>
    </main>
  );
}

export default App;
