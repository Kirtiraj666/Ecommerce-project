import "./Hero.css";
const Hero = () => {

  return (
    <section className="hero">
        <div className="hero-left">
            <h2>Best Deals!  Best Prices!</h2>
        <div className="hero-hand-icon">
            <p>New</p>
            <img src="https://www.svgrepo.com/show/433961/waving-hand.svg" alt="hand-icon" height= "60px" />
        </div>
        <p>Collections</p>
        <p>For everyone</p>
        <div className="hero-latest-btn">
            <div>Latest Collection</div>
            <img src="https://static.thenounproject.com/png/1053750-200.png" alt="arrow-icon" height="30px"/>
        </div>
        </div>
        
        <div className="hero-right">
            <img src="https://img.freepik.com/free-photo/studio-close-up-portrait-young-fresh-blonde-woman-brown-straw-poncho-wool-black-trendy-hat-round-glasses-looking-camera-green-leather-had-bag_273443-1121.jpg" height="400px" />
        </div>
    </section>
  )
}

export default Hero;