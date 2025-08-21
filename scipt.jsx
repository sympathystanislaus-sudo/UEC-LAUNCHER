import React from 'react';
import './MembershipPlans.css'; // Style separately

const plans = [
  {
    name: 'VIP',
    price: 4,
    fileLimit: '10MB',
    perks: ['No Chat Cooldown', 'No Chat Color', 'Profile Avatar'],
    buttonText: 'Purchase VIP',
    color: 'green',
  },
  {
    name: 'VIP+',
    price: 8,
    fileLimit: '15MB',
    perks: ['No Chat Cooldown', 'Custom Chat Color', 'Profile Avatar'],
    buttonText: 'Purchase VIP+',
    color: 'limegreen',
    popular: true,
  },
  {
    name: 'Diamond',
    price: 12,
    fileLimit: '20MB',
    perks: ['No Chat Cooldown', 'Custom Chat Color', 'Profile Avatar', 'Precial Badge', 'Early Access'],
    buttonText: 'Purchase Diamond',
    color: 'blue',
  },
];

const MembershipPlans = () => {
  return (
    <div className="membership-container">
      {plans.map((plan) => (
        <div className={`plan-card ${plan.popular ? 'popular' : ''}`} style={{ borderColor: plan.color }} key={plan.name}>
          <h2>{plan.name}</h2>
          <p className="price">${plan.price}/month</p>
          <p>{plan.fileLimit} File Upload</p>
          <ul>
            {plan.perks.map((perk, index) => (
              <li key={index}>{perk}</li>
            ))}
          </ul>
          <button className="purchase-btn">{plan.buttonText}</button>
        </div>
      ))}
      <div className="payment-methods">
        <h3>Payment Methods</h3>
        <p>💳 Credit/Debit Cards &nbsp; | &nbsp; 🅿️ PayPal &nbsp; | &nbsp; ₿ Crypto</p>
      </div>
    </div>
  );
};

export default MembershipPlans;
