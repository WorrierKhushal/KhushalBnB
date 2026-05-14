import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ListingsIndex = () => {
  const [showTaxes, setShowTaxes] = useState(false);
  // Directly set mock data for now (Phase 3 will connect to real API)
  const listings = [
    {
      _id: '1',
      title: 'Cozy Mountain Cabin',
      price: 5000,
      image: { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800' },
      location: 'Manali',
      country: 'India'
    },
    {
      _id: '2',
      title: 'Beachfront Villa',
      price: 12000,
      image: { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800' },
      location: 'Goa',
      country: 'India'
    },
    {
      _id: '3',
      title: 'Modern City Apartment',
      price: 8000,
      image: { url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800' },
      location: 'Delhi',
      country: 'India'
    }
  ];

  const filters = [
    { icon: 'fa-fire', label: 'Trending' },
    { icon: 'fa-bed', label: 'Rooms' },
    { icon: 'fa-mountain-city', label: 'Iconic cities' },
    { icon: 'fa-mountain', label: 'Mountains' },
    { icon: 'fa-fort-awesome', label: 'Castles' },
    { icon: 'fa-person-swimming', label: 'Amazing pools' },
    { icon: 'fa-campground', label: 'Camping' },
    { icon: 'fa-cow', label: 'Farms' },
    { icon: 'fa-person-snowboarding', label: 'Arctic' },
    { icon: 'fa-igloo', label: 'Domes' },
    { icon: 'fa-ship', label: 'Boats' }
  ];

  return (
    <div className="container py-4">
      {/* Filters Section */}
      <div id="filters" className="mb-5">
        {filters.map((filter, index) => (
          <div key={index} className="filter">
            <div><i className={`fa-solid ${filter.icon}`} style={{ fontSize: '1.5rem', color: 'var(--color-text-secondary)' }}></i></div>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>{filter.label}</p>
          </div>
        ))}
        <div className="tax-toggle mt-3">
          <div className="form-check-reverse form-switch">
            <input 
              className="form-check-input" 
              type="checkbox" 
              role="switch" 
              id="switchCheckDefault"
              checked={showTaxes}
              onChange={() => setShowTaxes(!showTaxes)}
            />
            <label className="form-check-label" htmlFor="switchCheckDefault" style={{ color: 'var(--color-text-primary)' }}>
              Display total after taxes
            </label>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="row row-cols-lg-3 row-cols-md-2 row-cols-sm-1 g-4">
        {listings.map((listing) => (
          <div key={listing._id} className="col">
            <Link 
              to={`/listings/${listing._id}`} 
              className="listing-link"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="card listing-card" style={{ height: '100%' }}>
                <img 
                  src={listing.image.url}
                  className="card-img-top"
                  alt={listing.title}
                  style={{ height: '28rem', objectFit: 'cover' }}
                />
                <div className="card-img-overlay"></div>
                <div className="card-body">
                  <p className="card-text">
                    <b>{listing.title}</b> <br />
                    ₹ {listing.price ? listing.price.toLocaleString("en-IN") : "N/A"}
                    {showTaxes && <span style={{ color: 'var(--color-text-secondary)' }}>&nbsp; +18% GST</span>}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListingsIndex;
