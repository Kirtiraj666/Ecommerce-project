import "./Footer.css";
const Footer = () => {
  return (
    <footer className="footer">
        <div className="footer-logo">
            <img src="https://cdn.worldvectorlogo.com/logos/shopify.svg" alt="" height="40px"/>
            <p>Shopify</p>
        </div>
        <ul className="footer-links">
            <li>About</li>
            <li>Products</li>
            <li>Offices</li>
            <li>Company</li>
            <li>Contact</li>
        </ul>
        <div className="footer-social-icons">
          <div className="foot-icon-container">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuH7c5cLpGehi0b4iQk90fXUzC9p7Ebla13w&s" height="30px"/>
          </div>
          <div className="foot-icon-container">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Facebook_logo_%28square%29.png" height="30px" />
          </div>
          <div className="foot-icon-container">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/500px-WhatsApp.svg.png" height="30px" />
          </div>
        </div>
        <div className="footer-copyright">
          <hr />
          <p>Copyright @2025 - All Rights Reserved</p>
        </div>
    </footer>
  )
}

export default Footer