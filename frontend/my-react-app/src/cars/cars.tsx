
import Navbar from "../componets/navbar_main";
//call the api to fill the page 

const cars = [
  { name: '2022 Toyota Camry', detail: 'Used · 32,000 miles', price: '$24,500' },
  { name: '2021 Honda CR-V', detail: 'Used · 28,000 miles', price: '$26,900' },
  { name: '2023 Ford F-150', detail: 'Used · 19,000 miles', price: '$38,200' },
]
export default function Cars(){
    return (
        <main className="home">
        <header className="home-header">
            <h1>Uncle T's dealership</h1>
        </header>

        <Navbar />

      <section>
        <h2>Available cars</h2>
        <p>Browse our current selection.</p>

        <div className="product-grid">
          {cars.map((car) => (
            <article className="product-card" key={car.name}>
              <div className="product-image" aria-hidden="true">🚘</div>
              <h3>{car.name}</h3>
              <p>{car.detail}</p>
              <strong>{car.price}</strong>
            </article>
          ))}
        </div>
      </section>
      {/* this will add the other sections for the different cars shapes/models */}
    </main>
  )
}