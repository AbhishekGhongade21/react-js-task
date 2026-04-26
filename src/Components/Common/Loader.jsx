import React from 'react';
import './Loader.css';

const Loader = ({ size = 'md', fullPage = false }) => {
  const loaderMarkup = (
    <div className={`loader-container ${fullPage ? 'full-page' : ''}`}>
      <div className={`loader spinner-${size}`}></div>
    </div>
  );

  return loaderMarkup;
};

export default Loader;
