import React from 'react';
import { MapPin, Building2, Clock } from 'lucide-react';

export default function job_Details() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Main Content */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        {/* First Card - Job Title and Meta Info */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '8px', 
          border: '1px solid #e0e0e0',
          padding: '24px',
          marginBottom: '12px',
          maxWidth: '762px'
        }}>
          {/* Netflix Logo */}
          <h1 style={{ color: '#E50914', fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1rem 0' }}>
            NETFLIX
          </h1>

          {/* Job Title */}
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#000' }}>
            AI/ML Engineer
          </h2>

          {/* Job Meta Info and Button Container */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={20} color="#666" />
                <span style={{ color: '#333', fontSize: '1rem' }}>Bengaluru</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Building2 size={20} color="#666" />
                <span style={{ color: '#333', fontSize: '1rem' }}>Onsite</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={20} color="#666" />
                <span style={{ color: '#333', fontSize: '1rem' }}>Full-Time</span>
              </div>
            </div>

            {/* Interested Button */}
            <button 
              style={{ 
                backgroundColor: '#0B1E3D', 
                color: 'white', 
                padding: '0.75rem 2.5rem', 
                borderRadius: '8px', 
                border: 'none',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'background-color 0.3s',
                whiteSpace: 'nowrap'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#162d52'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0B1E3D'}
            >
              Interested
            </button>
          </div>
        </div>

        {/* Second Card - Job Details */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '8px', 
          border: '1px solid #e0e0e0',
          padding: '24px',
          maxWidth: '762px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          {/* About Section */}
          <section>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#000' }}>
              About
            </h3>
            <div style={{ color: '#333', lineHeight: '1.6', fontSize: '0.95rem' }}>
              <p style={{ marginBottom: '1rem' }}>
                Lorem ipsum dolor sit amet consectetur. Sit dui sollicitudin volutpat tincidunt ullamcorper leo dui augue porttitor. Cras elementum amet aliquet ut vitae et aliquet. Egestas purus egestas laoreet nullam elit sit. Viverra justo augue varius arcu dictum tellus quis sollicitudin. Libero nibh facilisis est sed hendrerit mi nulla. Sit eu ultrices hendrerit posuere sagittis venenatis. Potenti fermentum malesuada augue non non orci.
              </p>
              <p>
                Libero nibh facilisis est sed hendrerit mi nulla. Sit eu ultrices hendrerit posuere sagittis venenatis. Potenti fermentum malesuada augue non non orci.
              </p>
            </div>
          </section>

          {/* Job Description Section */}
          <section>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#000' }}>
              Job Description
            </h3>
            <ul style={{ color: '#333', lineHeight: '1.6', fontSize: '0.95rem', paddingLeft: '1.5rem', margin: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}>
                Lorem ipsum dolor sit amet consectetur. Sit dui sollicitudin volutpat tincidunt ullamcorper leo dui augue porttitor. Cras elementum amet aliquet ut vitae et aliquet.
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                Egestas purus egestas laoreet nullam elit sit. Viverra justo augue varius arcu dictum tellus quis sollicitudin.
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                Libero nibh facilisis est sed hendrerit mi nulla. Sit eu ultrices hendrerit posuere sagittis venenatis. Potenti fermentum malesuada augue non non orci.
              </li>
            </ul>
          </section>

          {/* Preferred Experience Section */}
          <section>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: '#000' }}>
              Preferred Technical And Professional Experience
            </h3>
            <ul style={{ color: '#333', lineHeight: '1.6', fontSize: '0.95rem', paddingLeft: '1.5rem', margin: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}>
                Lorem ipsum dolor sit amet consectetur. Sit dui sollicitudin volutpat tincidunt ullamcorper leo dui augue porttitor. Cras elementum amet aliquet ut vitae et aliquet.
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                Egestas purus egestas laoreet nullam elit sit. Viverra justo augue varius arcu dictum tellus quis sollicitudin.
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                Libero nibh facilisis est sed hendrerit mi nulla. Sit eu ultrices hendrerit posuere sagittis venenatis. Potenti fermentum malesuada augue non non orci.
              </li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}