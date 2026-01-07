import CartWidget from "./CartWidget";
import Logo from "../fotos/Logo.png";

const NavBar = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-light">
            <div className="container-fluid">

                <a className="navbar-brand" href="#">
                    <img src={Logo} height="100" />
                </a>

                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav mx-auto justify-content-center mb-2 mb-lg-0">
                        <li className="nav-item mx-4">
                            <a className="nav-link" href="#">Celulares</a>
                        </li>
                        <li className="nav-item mx-4">
                            <a className="nav-link" href="#">Laptops</a>
                        </li>
                        <li className="nav-item mx-4">
                            <a className="nav-link" href="#">Monitores</a>
                        </li>
                        <li className="nav-item mx-4">
                            <a className="nav-link" href="#">Televisores</a>
                        </li>
                        <li className="nav-item mx-4">
                            <a className="nav-link" href="#">Equipos de Audio</a>
                        </li>
                    </ul>
                </div>
                <CartWidget />
            </div>
        </nav>
    );
};

export default NavBar;