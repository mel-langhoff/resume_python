export default function SodaBottle({ bottle, onSelect }) {
  return (
    <button
      type="button"
      className="soda-bottle"
      style={{
        left: `${bottle.x}%`,
        top: `${bottle.y}%`
      }}
      onClick={() => onSelect(bottle)}
      aria-label={`Select ${bottle.id}`}
    >
      <img
        src={bottle.image}
        alt={bottle.id}
        draggable={false}
      />

     
    </button>
  )
}