function Navbar({ onToggle, darkMode }) {
  return (
    <nav className="navbar">
      <h1>My Website</h1>
      <button onClick={onToggle}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </nav>
  );
}

export default Navbar;
