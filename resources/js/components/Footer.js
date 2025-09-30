import React from "react";
import "../../sass/components/Footer.scss";

export default function Footer() {
    return (
        <footer className="footer">
            <p>&copy; {new Date().getFullYear()} My Demo App</p>
        </footer>
    );
}
