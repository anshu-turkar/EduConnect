
function Card({ titel, title }) {
  return (
    <div className="card">
      <h2>{title ?? titel}</h2>
    </div>
  )
}

export default Card


