import React from 'react'
import './HomePage.css'
import homepage from '../../assets/food.jpg';
import backgroundimg from '../../assets/background.jpg';

const HomePage: React.FC = () => {
    return (
        <div
  className="hero min-h-screen"
  style={{
    background:`url(${backgroundimg})center/cover no-repeat`
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Welcome to Banje Dishes</h1>
      <p className="mb-5">
        Experience authentic flavors and fresh ingredients crafted with love
      </p>
      <button className="btn btn-primary">Explore more</button>
    </div>
  </div>
</div>
       
    )
}

export default HomePage