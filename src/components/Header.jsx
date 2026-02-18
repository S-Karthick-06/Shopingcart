import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/react.svg";
import "./Header.css";

export const Header = () => {
  return (
    <header>
      <Link to="/" className="logo">
        <img src={Logo} />
        <span>Shopping Cart</span>
      </Link>
      <nav className="navigation">
        <NavLink to="/" className="link" end>
          Home
        </NavLink>
        <NavLink to="/products" className="link">
          products
        </NavLink>
      </nav>
      <Link to="/products" className="items">
        <span>Cart : 2</span>
      </Link>
    </header>
  );
};
