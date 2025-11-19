import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../redux/favoriteSlice';
import './StudentDetails.css';

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.students);
  
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isFavorite = favorites.some(fav => fav.id === parseInt(id));

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        
        if (!response.ok) {
          throw new Error('Student not found');
        }
        
        const user = await response.json();
        
        // Transform API data
        const studentData = {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          website: user.website,
          country: user.address?.city,
          city: user.address?.city,
          street: user.address?.street,
          zipcode: user.address?.zipcode,
          company: user.company?.name,
          catchPhrase: user.company?.catchPhrase,
          avatar: `https://i.pravatar.cc/300?img=${user.id}`
        };
        
        setStudent(studentData);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      dispatch(removeFavorite(parseInt(id)));
    } else {
      dispatch(addFavorite(student));
    }
  };

  if (loading) {
    return <div className="loading">Loading student details...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error">Error: {error}</div>
        <Link to="/students" className="btn btn-primary">Back to Students</Link>
      </div>
    );
  }

  return (
    <div className="student-details-page">
      <div className="back-nav">
        <button onClick={() => navigate(-1)} className="btn btn-secondary">
          ← Back
        </button>
        <Link to="/students" className="btn btn-primary">
          Back to Students
        </Link>
      </div>

      {student && (
        <div className="student-profile card">
          <div className="profile-header">
            <div className="profile-image">
              <img src={student.avatar} alt={student.name} />
            </div>
            <div className="profile-info">
              <h1>{student.name}</h1>
              <p className="profile-email">{student.email}</p>
              <p className="profile-location">{student.country}</p>
              <button 
                onClick={handleFavoriteToggle}
                className={`btn ${isFavorite ? 'btn-danger' : 'btn-primary'}`}
              >
                {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
              </button>
            </div>
          </div>

          <div className="profile-details grid">
            <div className="detail-section card">
              <h3>Contact Information</h3>
              <div className="detail-item">
                <strong>Phone:</strong> {student.phone}
              </div>
              <div className="detail-item">
                <strong>Website:</strong> 
                <a href={`http://${student.website}`} target="_blank" rel="noopener noreferrer">
                  {student.website}
                </a>
              </div>
            </div>

            <div className="detail-section card">
              <h3>Address</h3>
              <div className="detail-item">
                <strong>Street:</strong> {student.street}
              </div>
              <div className="detail-item">
                <strong>City:</strong> {student.city}
              </div>
              <div className="detail-item">
                <strong>Zipcode:</strong> {student.zipcode}
              </div>
            </div>

            <div className="detail-section card">
              <h3>Company</h3>
              <div className="detail-item">
                <strong>Name:</strong> {student.company}
              </div>
              <div className="detail-item">
                <strong>Catchphrase:</strong> "{student.catchPhrase}"
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDetails;