
import Navbar from "../componets/navbar_main";
//call the api to fill the page 

const parts = [
    { name: 'Brake Pads', detail: 'Toyota · Front Brake Pads', price: '$85', category: "Parts & accessories" },
    { name: 'Air Filter', detail: 'Honda · Engine Air Filter', price: '$35', category: "Parts & accessories" },
    { name: 'Alternator', detail: 'Ford · Replacement Alternator', price: '$210', category: "Parts & accessories" },
]
export default function Parts(){
    return (
        <main className="home">
        <header className="home-header">
            <h1>Uncle T's dealership</h1>
        </header>

        <Navbar />

      <section>
        <h2>Available parts</h2>
        <p>Browse our current selection.</p>

        <div className="product-grid">
          {parts.map((part) => (
            <article className="product-card" key={part.name}>
              <div className="product-image" aria-hidden="true">🚘</div>
              <h3>{part.name}</h3>
              <p>{part.detail}</p>
              <strong>{part.price}</strong>
            </article>
          ))}
        </div>
      </section>
      {/* this will add the other sections for the different parts */}
    </main>
  )
}