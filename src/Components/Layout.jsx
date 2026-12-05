import { Outlet } from "react-router-dom";
import Nav from "./Nav";
import Logo from "../assets/marquee-logo.svg"
import { useState } from "react";

const Layout = () => {

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);


  return (
    <>
      <Nav setMovies={setMovies} setLoading={setLoading} />
      <main>
        <Outlet context={{ movies, loading }} />
      </main>
      <footer className="footer">
        <div className="footer__logo">
          <img src={Logo} alt="Marquee Logo" />
        </div>
        <div className="footer__links">
          <div>
          <a href="https://beautifulyouwebstudio.com" target="_blank" className="footer__link-studio" rel="noopener noreferrer">Web Studio</a>
          </div>
          <div>
          <a href="https://youtube-clone-ten-psi-37.vercel.app/" target="_blank" className="footer__link-tube" rel="noopener noreferrer">ChristiTube</a>
          </div>
          <div>
          <a href="https://christi-flix.vercel.app" target="_blank" className="footer__link-flix" rel="noopener noreferrer">ChristiFlix</a>
          </div>
          <div>
           <a href="https://christi-plus.vercel.app" target="_blank" className="footer__link-plus" rel="noopener noreferrer">Christi+</a>
          </div>
        </div>
        <p className="footer__rights" >© 2026 BeautifulYouWebStudio 🦋 All rights reserved.</p>
      </footer>
    </>
  );
};

export default Layout;