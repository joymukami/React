import './Footer.css';

export default function Footer() {
    return (
        <footer className="siteFooter">
            <div className="footerContent">
                <h3>Feel free to order any time.</h3>
                <p>&copy; {new Date().getFullYear()} Cake My Day. All rights reserved.</p>
                
               
            </div>
        </footer>
    );
}