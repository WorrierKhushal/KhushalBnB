import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // TODO: In Phase 3, we'll add auth context to replace currUser
  const isLoggedIn = false;

  return (
    <nav className="navbar navbar-expand-md bg-body-light border-bottom sticky-top" style={{ boxShadow: 'var(--shadow-sm)' }}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/listings">
          <i className="fa-regular fa-compass" style={{ color: 'var(--color-primary)', fontSize: '2rem' }}></i>
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNavAltMarkup"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <Link className="nav-link" to="/listings">Explore</Link>
          </div>
          
          <div className="navbar-nav ms-auto">
            <form className="d-flex" role="search">
              <input 
                className="form-control me-2 search-inp" 
                type="search"
                placeholder="Search destination"
                style={{ 
                  border: '1px solid var(--color-border)',
                  borderRadius: '25px',
                  padding: '0.5rem 3rem'
                }}
              />
              <button 
                className="btn" 
                type="submit"
                style={{ 
                  backgroundColor: 'var(--color-primary)',
                  color: 'white',
                  borderRadius: '25px',
                  padding: '0 1rem'
                }}
              >
                <i className="fa-solid fa-magnifying-glass"></i> Search
              </button>
            </form>
          </div>
          
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/listings/new">List your stay</Link>
            {!isLoggedIn ? (
              <>
                <Link className="nav-link" to="/signup"><b>Sign Up</b></Link>
                <Link className="nav-link" to="/login"><b>Log in</b></Link>
              </>
            ) : (
              <Link className="nav-link" to="/logout"><b>Log Out</b></Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
