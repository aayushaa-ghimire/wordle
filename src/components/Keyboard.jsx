const keys1 = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'];
const keys2 = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'];
const keys3 = ['Z', 'X', 'C', 'V', 'B', 'N', 'M'];

export default function Keyboard({ onKeyClick, letterStatuses }) {
  
  function renderKey(char) {
    const status = letterStatuses[char] || '';
    return (
      <button 
        key={char} 
        className={`key ${status}`} 
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => onKeyClick(char)}
      >
        {char}
      </button>
    );
  }

  return (
    <div className="keyboard">
      <div className="keyboard-row">
        {keys1.map(renderKey)}
      </div>
      <div className="keyboard-row">
        {keys2.map(renderKey)}
      </div>
      <div className="keyboard-row">
        <button 
          className="key wide" 
          onMouseDown={(e) => e.preventDefault()} 
          onClick={() => onKeyClick('ENTER')}
        >
          Enter
        </button>
        {keys3.map(renderKey)}
        <button 
          className="key wide" 
          onMouseDown={(e) => e.preventDefault()} 
          onClick={() => onKeyClick('BACKSPACE')}
        >
          Delete
        </button>
      </div>
    </div>
  );
}