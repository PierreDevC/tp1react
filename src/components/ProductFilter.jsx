import { useState } from 'react';

function ProductFilter() {
    const products = [
        { id: 1, name: 'MacBook Pro', category: 'Ordinateur', price: 2499 },
        { id: 2, name: 'iPhone', category: 'Téléphone', price: 1199 },
        { id: 3, name: 'iPad', category: 'Tablette', price: 799 },
        { id: 4, name: 'AirPods', category: 'Audio', price: 329 },
        { id: 5, name: 'Mouse', category: 'Accessoire', price: 99 }
    ];

    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <h3>Recherche de Produits</h3>
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Chercher un produit..."
            />
            <div>
                <p>Résultats : {filteredProducts.length} produit(s)</p>
                {filteredProducts.map(product => (
                    <div key={product.id} style={{ margin: '10px 0', padding: '10px', border: '1px solid #ccc' }}>
                        <h4>{product.name}</h4>
                        <p>Catégorie : {product.category}</p>
                        <p>Prix : {product.price}$</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductFilter;