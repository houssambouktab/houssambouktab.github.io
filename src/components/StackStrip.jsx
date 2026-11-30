const items = [
  'React', 'Node.js', 'Laravel', 'REST APIs', 'MySQL', 'PHP', 'Blade', 'JavaScript',
]

export default function StackStrip() {
  return (
    <div className="stack-strip" aria-hidden="true">
      <div className="stack-strip__track">
        {[0, 1].map((group) => (
          <div className="stack-strip__group" key={group}>
            {items.map((item) => (
              <span key={`${group}-${item}`}>
                <i />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
