import React from 'react';
import './Events.css';

const Events = () => {
  return (
    <div className="widget events">
      <h3 className="widget-title">
        <i className="widget-ico">📅</i>
        Upcoming Events
      </h3>
      <div className="widget-content">
        <p>There are no events at this time.</p>
      </div>
    </div>
  );
};

export default Events;

