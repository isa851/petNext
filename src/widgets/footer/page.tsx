import NavLink from "next/dist/client/link";


export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
      <NavLink href="/">home</NavLink>
        <NavLink href="/category">Category</NavLink>
        <NavLink href="/cart">cart</NavLink>
      </div>
    </footer>
  );
}
