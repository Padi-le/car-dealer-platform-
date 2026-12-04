import { useState,useEffect } from 'react';
//call the api to fill the page 
// this age will contain everything from best deals on leasing cars and parts 
type PageId = 'home' | 'cars' | 'parts'

const navPages: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'cars', label: 'Cars' },
  { id: 'parts', label: 'Parts' },
]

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
    

    useEffect(() =>{
        const updateActivePage = () => {
            let currentPage: PageId = 'home'

            for (const page of navPages) {
            const section = document.getElementById(page.id)
            if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.35) {
                currentPage = page.id
            }
            }

            setActivePage(currentPage)
        }

        window.addEventListener('scroll', updateActivePage, { passive: true })
        updateActivePage()
        return () => window.removeEventListener('scroll', updateActivePage)
    },[])

    return (
        
        <main className="home">
            <nav className="main-nav" aria-label="Main navigation">
                {navPages.map((page) => (
                    <a
                    key={page.id}
                    href={`#${page.id}`}
                    className={activePage === page.id ? 'nav-link active' : 'nav-link'}
                    aria-current={activePage === page.id ? 'page' : undefined}
                    >
                    {page.label}
                    </a>
                ))}
                <button className="profile-button" type="button" disabled>
                    <span aria-hidden="true">👤</span> Profile
                </button>
            </nav>
        <header className="home-header">
            <h1>Company name ?</h1>
            <p>Browse vehicles and today’s best deals.</p>
        </header>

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