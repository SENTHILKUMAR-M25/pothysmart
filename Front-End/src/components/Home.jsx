import React from 'react'
import Hero from '../pages/Hero'
import Categorypage from '../pages/Categorypage'
import ProductList from '../pages/ProductList'

const Home = () => {
  return (
    <div>
        <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='400' height='400' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 Q 15 5, 20 10 T 30 10' fill='none' stroke='%23008a3d' stroke-width='0.5'/%3E%3Ccircle cx='50' cy='50' r='10' fill='none' stroke='%23008a3d' stroke-width='0.5'/%3E%3Cpath d='M80 20 L 90 30' stroke='%23008a3d' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '400px 400px',
          backgroundRepeat: 'repeat',
        }}
      /> 
        <Hero />
        <Categorypage />
        <ProductList />
    </div>
  )
}

export default Home