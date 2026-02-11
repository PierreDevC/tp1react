function Product({ title, price }) {
    return (
        <div>
            <p>Produit : {title}</p>
            <p>Prix : {price}$</p>
        </div>
    );
}

export default Product;