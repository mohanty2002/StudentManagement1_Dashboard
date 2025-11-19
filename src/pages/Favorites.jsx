import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFavorite, clearFavorites } from '../redux/favoriteSlice';
import StudentCard from '../components/StudentCard';
import './Favorites.css';

const Favorites = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.students);

  const handleRemoveFavorite = (studentId) => {
    dispatch(removeFavorite(studentId));
  };

  const handleClearFavorites = () => {
    if (window.confirm('Are you sure you want to clear all favorites?')) {
      dispatch(clearFavorites());
    }
  };

  return (
    <div className="favorites-page">
      <div className="page-header">
        <h1>Favorite Students</h1>
        <p>Your saved student profiles</p>
      </div>

      {favorites.length === 0 ? (
        <div className="no-favorites card">
          <h2>No Favorite Students</h2>
          <p>You haven't added any students to your favorites yet.</p>
          <p>Visit the Students page to start adding favorites!</p>
          <a href="/students" className="btn btn-primary">Browse Students</a>
        </div>
      ) : (
        <>
          <div className="favorites-actions">
            <button 
              onClick={handleClearFavorites}
              className="btn btn-danger"
            >
              Clear All Favorites
            </button>
            <span className="favorites-count">
              {favorites.length} {favorites.length === 1 ? 'student' : 'students'}
            </span>
          </div>

          <div className="favorites-grid grid">
            {favorites.map(student => (
              <div key={student.id} className="favorite-item">
                <StudentCard student={student} />
                <button
                  onClick={() => handleRemoveFavorite(student.id)}
                  className="btn btn-danger remove-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Favorites;