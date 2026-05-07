import { NavLink, Link } from "react-router";
import "./header.css";

const menuItems = [
  { label: "Image list", to: "/imagelist" },
  { label: "show name", to: "/showname" },
  { label: "update name", to: "updatename" },
  { label: "reader", to: "/reader" },
  { label: "login", to: "/login" },
];

function Header({ user }) {
  return (
    <header className="top-menu" role="banner">
      <nav aria-label="Main navigation" className="top-menu__nav">
        <ul className="top-menu__list">
          {menuItems.map((item) => (
            <li className="top-menu__item" key={item.to}>
              <NavLink
                className={({ isActive }) =>
                  `top-menu__link${isActive ? " top-menu__link--active" : ""}`
                }
                to={item.to}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>{user.username}</li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
