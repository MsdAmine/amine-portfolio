import { Link, NavLink } from "react-router";

export default function Navigation() {
  return <header className="exhibition-header"><Link to="/" className="monogram" aria-label="Amine Moussaid, home">AM.</Link><span className="header-tick" aria-hidden="true" /><nav aria-label="Main navigation">{["Work", "About", "Toolkit", "Contact"].map((name) => <NavLink key={name} to={`/${name.toLowerCase()}`}>{name}</NavLink>)}</nav></header>;
}
