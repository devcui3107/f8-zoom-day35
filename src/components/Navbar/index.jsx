import styles from "./Navbar.module.scss";
import { NavLink } from "react-router";

const navBarList = [
  {
    to: "/",
    title: "Home",
  },
  {
    to: "/counter",
    title: "Counter",
  },
  {
    to: "/todo",
    title: "Todo",
  },
  {
    to: "/profile",
    title: "Profile",
  },
  {
    to: "/products",
    title: "Products",
  },
  {
    to: "/comments",
    title: "Comments",
  },
  {
    to: "/weather",
    title: "Weather",
  },
  {
    to: "/buttons",
    title: "Buttons",
  },
];

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <ul className={styles.navbarList}>
          {navBarList &&
            navBarList.map((navItem) => (
              <li key={navItem.title} className={styles.navbarItem}>
                <NavLink
                  to={navItem.to}
                  className={({ isActive }) => (isActive ? styles.active : "")}
                >
                  {navItem.title}
                </NavLink>
              </li>
            ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
