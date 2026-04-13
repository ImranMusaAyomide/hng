import React from 'react';
import './Price.css';

const pricingData = [
  {
    title: 'Free',
    desc: 'Perfect for trying InkAI out',
    price: '$0',
    duration: 'Forever',
    features: ['5,000 word/month', '10+ templates', '1 brand voice', 'Basic SEO tools'],
    buttonText: 'Get Started',
    isPro: false,
  },
  {
    title: 'Pro',
    desc: 'For large audience content creator',
    price: '$50',
    duration: 'month',
    features: ['Unlimited words', '100+ templates', '5 brand voice', 'Ultimate SEO tools', 'Plagiarism Checkers', 'Prototype Support'],
    buttonText: 'Get Started',
    isPro: true,
  },
  {
    title: 'Team',
    desc: 'For marketing teams & agencies',
    price: '$100',
    duration: 'month',
    features: ['Everything Pro', 'Unlimited team members', 'Team Collaboration', 'API access', 'Custom template', 'Dedicated manager'],
    buttonText: 'Get Started',
    isPro: false,
  }
];

const Price = () => {
  return (
    <section className="pricing-section">
      <div className="pricing-header">
        <p className="pricing-label">Pricing</p>
        <h2>Simple, transparent pricing</h2>
      </div>
      
      <div className="pricing-grid">
        {pricingData.map((plan, index) => (
          <div key={index} className={`price-card ${plan.isPro ? 'featured' : ''}`}>
            <div className="card-top">
              <h3>{plan.title}</h3>
              <p className="plan-desc">{plan.desc}</p>
              <div className="price-value">
                <span className="amount">{plan.price}</span>
                <span className="duration">{plan.duration}</span>
              </div>
            </div>
            
            <ul className="feature-list">
              {plan.features.map((feature, i) => (
                <li key={i}>
                  <span className="check-icon">✔</span> {feature}
                </li>
              ))}
            </ul>
            
            <button className="cta-button">{plan.buttonText}</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Price;