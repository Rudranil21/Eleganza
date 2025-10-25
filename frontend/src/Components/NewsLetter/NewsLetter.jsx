import React from 'react'
import './NewsLetter.css'

const NewsLetter = () => {
  return (
    <div id="newsletter" className='newsletter'>
        <h1>Get Exclusive Offers & VIP Perks!</h1>
        <p>Unlock the best deals and be the first to know about new collections, sales, and special discounts.</p>
        <div>
            <input type="email" placeholder='Your Email id' />
            <button>Subscribe Now</button>
        </div>
    </div>
  )
}

export default NewsLetter