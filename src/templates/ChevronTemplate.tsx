import type { ReactNode } from 'react';
// import SearchButton from '../components/SearchButton';
// import HamburgerMenu from '../components/Hamburger';
import NavBar from '../components/NavBar';
import Header from '../components/Header';
import Footer from '../components/Footer';

interface TemplateProps {
    children: ReactNode
}

export default function ChevronTemplate({ children }: TemplateProps) {
    return (<div >
        <Header />
        <NavBar />
        <main className="container pt-5">
           {children}
        </main>
        <Footer/>
    </div >)
}