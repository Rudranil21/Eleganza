import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">
                Description
            </div>
            <div className="descriptionbox-nav-box-fade">
                Reviews(120)
            </div>
        </div>
        <div className="descriptionbox-description">
            <p>Welcome to Eleganza, your premier online destination for curated style and sophisticated apparel for the entire family. At Eleganza, we believe in enduring quality and modern elegance, offering a hand-selected collection of the latest trends and timeless classics across men's, women's, and kids' categories. Discover clothing designed to elevate your everyday look with confidence and grace. Shop smart, dress with Eleganza.</p>
            <p>Eleganza is where style meets value. Our mission is to provide premium, curated fashion for everyone—from the timeless essentials to the statement pieces of the season. We streamline your style search, bringing you quality apparel for men, women, and children with unparalleled customer service and commitment to excellence. Shop confidently, live elegantly.</p>
        </div>
    </div>
  )
}

export default DescriptionBox