import Tile from "./Tile.jsx";

export default function Row({ guess, solution, isSubmitted, shake }) {
  const tiles = [];
  
  const letterStatuses = Array(5).fill('');
  if (isSubmitted) {
    const solutionChars = solution.split('');
    const guessChars = guess.split('');

    guessChars.forEach((char, i) => {
      if (solutionChars[i] === char) {
        letterStatuses[i] = 'correct';
        solutionChars[i] = null;
        guessChars[i] = null;
      }
    });

    guessChars.forEach((char, i) => {
      if (char && solutionChars.includes(char)) {
        letterStatuses[i] = 'present';
        solutionChars[solutionChars.indexOf(char)] = null;
      } else if (char) {
        letterStatuses[i] = 'absent';
      }
    });
  }

  for (let i = 0; i < 5; i++) {
    const letter = guess[i] || '';
    const status = isSubmitted ? letterStatuses[i] : '';
    tiles.push(<Tile key={i} letter={letter} status={status} position={i} />);
  }

  return (
    <div className={`row ${shake ? 'shake' : ''}`}>
      {tiles}
    </div>
  );
}