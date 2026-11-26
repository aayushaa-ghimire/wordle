import { useState, useEffect } from 'react';
import Board from './components/Board.jsx';
import Keyboard from './components/Keyboard.jsx';
import { WORDS, getRandomWord } from './words.js';

export default function App() {
  const [solution] = useState(() => getRandomWord());
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [message, setMessage] = useState('');
  const [shakeRow, setShakeRow] = useState(false);

  const letterStatuses = {};
  pastGuesses.forEach((guess) => {
    guess.split('').forEach((char, i) => {
      if (solution[i] === char) {
        letterStatuses[char] = 'correct';
      } else if (solution.includes(char) && letterStatuses[char] !== 'correct') {
        letterStatuses[char] = 'present';
      } else if (!solution.includes(char)) {
        letterStatuses[char] = 'absent';
      }
    });
  });

  function submitGuess() {
    if (currentGuess.length < 5) {
      setMessage('Not enough letters');
      setShakeRow(true);
      setTimeout(() => setShakeRow(false), 400);
      return;
    }

    if (!WORDS.includes(currentGuess)) {
      setMessage('This word is not in the word list');
      setShakeRow(true);
      setTimeout(() => setShakeRow(false), 400);
      return;
    }

    const newGuesses = [...pastGuesses, currentGuess];
    setPastGuesses(newGuesses);
    const submittedGuess = currentGuess;
    setCurrentGuess('');

    if (submittedGuess === solution) {
      setGameStatus('WON');
    } else if (newGuesses.length === 6) {
      setGameStatus('LOST');
    }
  }

  function handleKeyInput(key) {
    if (gameStatus !== 'IN_PROGRESS') return;

    if (key === 'BACKSPACE') {
      setCurrentGuess((prev) => prev.slice(0, -1));
      setMessage('');
    } else if (key === 'ENTER') {
      submitGuess();
    } else if (/^[A-Z]$/.test(key)) {
      if (currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + key);
        setMessage('');
      }
    }
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Enter') {
        handleKeyInput('ENTER');
      } else if (e.key === 'Backspace') {
        handleKeyInput('BACKSPACE');
      } else {
        const char = e.key.toUpperCase();
        if (/^[A-Z]$/.test(char)) {
          handleKeyInput(char);
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, gameStatus, pastGuesses]);

  function resetGame() {
    window.location.reload();
  }

  if (gameStatus !== 'IN_PROGRESS') {
    return (
      <div className="end-screen">
        <div className="end-card">
          <h2>{gameStatus === 'WON' ? 'Brilliant!' : 'Game Over'}</h2>
          <p>The secret word was: <strong>{solution}</strong></p>
          <button onClick={resetGame}>Play Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <header>
        <h1>WORDLE</h1>
      </header>

      <div className="message-container">
        {message && <div className="error-banner">{message}</div>}
      </div>

      <Board 
        pastGuesses={pastGuesses} 
        currentGuess={currentGuess} 
        solution={solution} 
        gameStatus={gameStatus}
        shakeRow={shakeRow}
      />

      <Keyboard 
        onKeyClick={handleKeyInput} 
        letterStatuses={letterStatuses} 
      />
    </div>
  );
}