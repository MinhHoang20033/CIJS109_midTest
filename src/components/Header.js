const Header = () => {
  return (
    <div className="header">
      <h1>Anonime</h1>

      <div className="menu">
        <span>Home</span>
        <span>List anime</span>
      </div>

      <input
        className="search"
        placeholder="Search anime or movie"
      />
    </div>
  );
};

export default Header;
