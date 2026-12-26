import { useState,useEffect } from 'react';
import Navbar from '../componets/navbar_main';
//call the api to fill the page 
// this age will contain everything from best deals on leasing cars and parts 
type PageId = 'home' | 'cars' | 'parts'



const products = [
    { name: '2022 Toyota Camry', detail: 'Used · 32,000 miles', price: '$24,500', category:"Cars" },
    { name: '2021 Honda CR-V', detail: 'Used · 28,000 miles', price: '$26,900', category:"Cars" },
    { name: '2023 Ford F-150', detail: 'Used · 19,000 miles', price: '$38,200', category:"Cars" },

]
const products_parts = [
    { name: 'Brake Pads', detail: 'Toyota · Front Brake Pads', price: '$85', category: "Parts & accessories" },
    { name: 'Air Filter', detail: 'Honda · Engine Air Filter', price: '$35', category: "Parts & accessories" },
    { name: 'Alternator', detail: 'Ford · Replacement Alternator', price: '$210', category: "Parts & accessories" },
]
type Category = 'All categories' | 'Cars' | 'Leasing' | 'Parts & accessories'

const categories: Category[] = [
  'All categories',
  'Cars',
  'Leasing',
  'Parts & accessories',
]


export default function Home() {
    const [activePage, setActivePage] = useState<PageId>('home')
    const [isCategoryOpen, setIsCategoryOpen] = useState(false)
    const [selectedCategory, setSelectedCategory] =
        useState<Category>('All categories')

    const filteredProducts =
        selectedCategory === 'All categories'
        ? products
        : products.filter((product) => product.category === selectedCategory)
    

    return (
        
        <main className="home">
            <header className="home-header">
                <h1>Uncle T's dealership</h1>
                
            </header>
           <Navbar />
            <p>Browse vehicles and today’s best deals.</p>

        <div className="category-filter">
            <button
                className="filter-button"
                type="button"
                aria-expanded={isCategoryOpen}
                aria-controls="category-options"
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            >
                Shop by category <span aria-hidden="true"></span>
            </button>

            {isCategoryOpen && (
                <div className="filter-dropdown" id="category-options">
                {categories.map((category) => (
                    <button
                    key={category}
                    type="button"
                    className="filter-option"
                    onClick={() => {
                        setSelectedCategory(category)
                        setIsCategoryOpen(false)
                    }}
                    >
                    {category}
                    </button>
                ))}
                </div>
            )}
        </div>
        
        <section>
            <h2>Best deals</h2>
            <div className="product-grid">
                {products.map((product) => (
                    <article className="product-card" key={product.name}>
                    <div className="product-image" aria-hidden="true">🚘</div>
                    <h3>{product.name}</h3>
                    <p>{product.detail}</p>
                    <strong>{product.price}</strong>
                    </article>
                ))}
            </div>
        </section>
        
        <section>
            <h2>Best selling parts</h2>
            <div className='product-gird'>
                {products_parts.map((product) => (
                    <article className="product-card" key={product.name}>
                    <div className="product-image" aria-hidden="true">ppp</div>
                    <h3>{product.name}</h3>
                    <p>{product.detail}</p>
                    <strong>{product.price}</strong>
                    </article>
                ))}
            </div>
        </section>

        
        </main>
    )
}