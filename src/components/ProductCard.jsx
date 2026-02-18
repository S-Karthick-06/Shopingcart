import "./ProductCard.css";

export const ProductCard = ({ product }) => {
  const { name, image, price } = product;
  return (
    <div className="productCard">
      <img src={image}/>
      <p className="name">{name}</p>
      <div className="action">
        <p>${price}</p>
        <button>Add to cart</button>
      </div>
    </div>
  );
};
