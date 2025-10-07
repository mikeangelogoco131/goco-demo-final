import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import ContactManager from './pages/ContactManager';

export default function App() {
    return (
        <Router>
            <Navbar />
            <main className="app-container">
                <Switch>
                    <Route exact path="/" component={Home} />
                    <Route exact path="/about" component={About} />
                    <Route exact path="/contact" component={Contact} />
                    <Route exact path="/contact-manager" component={ContactManager} />
                </Switch>
            </main>
            <Footer />
        </Router>
    );
}
