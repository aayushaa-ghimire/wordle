import Row from "./Row.jsx";

export default function Board({ pastGuesses, currentGuess, solution, gameStatus, shakeRow }) {
  const rows = [];
  
  for (let i = 0; i < 6; i++) {
    let guess = '';
    let isSubmitted = false;
    let isCurrent = false;

    if (i < pastGuesses.length) {
      guess = pastGuesses[i];
      isSubmitted = true;
    } else if (i === pastGuesses.length && gameStatus === 'IN_PROGRESS') {
      guess = currentGuess;
      isCurrent = true;
    }

    rows.push(
      <Row 
        key={i} 
        guess={guess} 
        solution={solution} 
        isSubmitted={isSubmitted} 
        isCurrentRow={isCurrent}
        shake={shakeRow && i === pastGuesses.length}
      />
    );
  }

  return (
    <div className="board">
      {rows}
    </div>
  );
}