import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ContactManager from "./pages/ContactManager"; // <-- NEW PAGE

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import "../sass/app.scss";

function App() {
    return (
        <div className="app-layout">
            <Router>
                <Navbar />
                <main className="page-content">
                    <Switch>
                        <Route exact path="/" component={Home} />
                        <Route path="/about" component={About} />
                        <Route path="/contact" component={Contact} />
                        <Route path="/contact-manager" component={ContactManager} />
                    </Switch>
                </main>
                <Footer />
            </Router>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById("app"));
