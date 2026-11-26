export default function Tile({ letter, status, position }) {
  const animationDelay = status ? `${position * 0.25}s` : '0s';
  const className = `tile ${status ? 'flip ' + status : letter ? 'filled' : ''}`;
  
  return (
    <div className={className} style={{ animationDelay }}>
      {letter}
    </div>
  );
}