import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ListingShow = () => {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch REAL listing from Express API!
  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await fetch(`http://localhost:8080/listings/${id}`, {
          headers: { 'Accept': 'application/json' }
        });
        if (!response.ok) {
          throw new Error('Failed to fetch listing');
        }
        const data = await response.json();
        setListing(data);
      } catch (error) {
        console.error('Error fetching listing:', error);
        // Fallback to sample data if API fails
        const fallbackListing = {
          _id: id,
          title: 'Sample Listing',
          price: 10000,
          location: 'Sample Location',
          country: 'India',
          description: 'This is a placeholder for the listing show page. We will fetch real data from your MongoDB database!',
          image: { url: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800' }
        };
        setListing(fallbackListing);
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [id]);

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
    <div className="container mt-4">
      <div className="row">
        <div className="col-8">
          <img 
            src={listing.image.url} 
            alt={listing.title} 
            className="img-fluid rounded"
            style={{ maxHeight: '60vh', objectFit: 'cover' }}
          />
        </div>
        <div className="col-4">
          <div className="card p-4" style={{ border: '1px solid var(--color-border)', borderRadius: '1rem' }}>
            <h3><b>{listing.title}</b></h3>
            <p className="text-muted">{listing.location}, {listing.country}</p>
            <hr />
            <p className="fs-4"><b>₹ {listing.price ? listing.price.toLocaleString("en-IN") : "N/A"}</b> / night</p>
            <hr />
            <p>{listing.description}</p>
            <hr />
            <div className="d-flex gap-2">
              <Link to="/listings" className="btn btn-outline-secondary w-50">
                Back to Listings
              </Link>
              <button className="btn" style={{ backgroundColor: 'var(--color-primary)', color: 'white', width: '50%' }}>
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingShow;
