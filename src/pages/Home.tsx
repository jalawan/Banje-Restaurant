import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HomePage from '../components/home/HomePage'
import Services from '../components/home/Services'
import OurTopChoiceMeal from '../components/home/OurTopChoiceMeal'

const Home: React.FC = () => {
    return (
        <div className="page-container">
            <Navbar />
            <main className="main-content">
                <Navbar/>
                <HomePage />
                <Services />
                <OurTopChoiceMeal />
                <Footer/>
            </main>
            <Footer />
        </div>
    )
}

export default Home