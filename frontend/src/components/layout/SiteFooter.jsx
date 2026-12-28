import Clock from "./Clock";
import { SOCIALS } from "../../data/data";

function SiteFooter() {
  return (
    <footer className="frame site-footer">
      <p className="footer-copy">
        © {new Date().getFullYear()} Justine Cua · Cagayan de Oro, PH
      </p>
     
      <Clock />
    </footer>
  );
}

export default SiteFooter;
