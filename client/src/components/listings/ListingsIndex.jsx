import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ListingsIndex = () => {
  const [listings, setListings] = useState([]);
  const [showTaxes, setShowTaxes] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch listings from our existing Express API
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch('/listings');
        if (!response.ok) {
          throw new Error('Failed to fetch listings');
        }
        // Note: For now, we'll use mock data since our Express route renders EJS
        // We'll update the Express route to return JSON in Phase 3!
        const mockListings = [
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
          }
        ];
        setListings(mockListings);
      } catch (error) {
        console.error('Error fetching listings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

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

  if (loading) {
    return (
      <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="spinner-border" style={{ color: 'var(--color-primary)' }} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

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
            <label className="form-check-label" for="switchCheckDefault" style={{ color: 'var(--color-text-primary)' }}>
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
