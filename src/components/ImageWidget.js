import React from 'react';
import './ImageWidget.css';

const ImageWidget = ({ title, imageSrc, link, icon }) => {
  return (
    <div className="widget image-widget">
      <h3 className="widget-title">
        {icon && <i className="widget-ico">{icon}</i>}
        {title}
      </h3>
      <div className="widget-content">
        <a href={link} target="_blank" rel="noopener noreferrer">
          <img src={imageSrc} alt={title} />
        </a>
      </div>
    </div>
  );
};

export default ImageWidget;

