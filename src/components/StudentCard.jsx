// src/components/StudentCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../redux/favoriteSlice';
import './StudentCard.css';

const StudentCard = ({ student }) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.students);
  
  const isFavorite = favorites.some(fav => fav.id === student.id);

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      dispatch(removeFavorite(student.id));
    } else {
      dispatch(addFavorite(student));
    }
  };

  return (
    <div className="student-card card">
      <div className="student-image">
        <img 
          src={student.avatar || `https://ui-avatars.com/api/?name=${student.name}&background=3b82f6&color=fff`} 
          alt={student.name}
        />
      </div>
      
      <div className="student-info">
        <h3 className="student-name">{student.name}</h3>
        <p className="student-email">{student.email}</p>
        <p className="student-country">{student.country || student.role || 'Student'}</p>
      </div>
      
      <div className="student-actions">
        <Link to={`/students/${student.id}`} className="btn btn-primary">
          View Profile
        </Link>
        <button 
          onClick={handleFavoriteToggle}
          className={`btn ${isFavorite ? 'btn-danger' : 'btn-secondary'}`}
        >
          {isFavorite ? 'Remove Favorite' : 'Add to Favorites'}
        </button>
      </div>
    </div>
  );
};

export default StudentCard;