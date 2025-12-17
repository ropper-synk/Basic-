import React from 'react';
import './LocaleInfo.css';

const LocaleInfo = () => {
  return (
    <div className="widget locale-info">
      <h3 className="widget-title">
        <i className="widget-ico">📍</i>
        Locale Info
      </h3>
      <div className="widget-content">
        <ul>
          <li>
            <div className="row-title">
              <h4>Local Time</h4>
            </div>
            <div className="row-value">
              <div className="local-time">3:00 pm</div>
            </div>
          </li>
          
          <li className="loading">
            <i className="fa fa-spinner fa-spin">⏳</i>
            <div className="row-title">
              <h4>Today</h4>
              <small>October 22, 2025</small>
            </div>
            <div className="row-value">
              <div className="local-weather-holder">
                <i className="local-icon">☀️</i>
                <div className="local-temperature" title="Temperature">28°C</div>
                <small className="local-wind-speed" title="Wind speed">5 km/h</small>
              </div>
            </div>
          </li>
          
          <li className="loading">
            <i className="fa fa-spinner fa-spin">⏳</i>
            <div className="row-title">
              <h4>Thursday</h4>
              <small>October 23, 2025</small>
            </div>
            <div className="row-value">
              <div className="local-weather-holder">
                <i className="local-icon">⛅</i>
                <div className="local-temperature" title="Temperature">26°C</div>
                <small className="local-wind-speed" title="Wind speed">3 km/h</small>
              </div>
            </div>
          </li>
          
          <li>
            <div className="row-title">
              <h4>Latitude</h4>
            </div>
            <div className="row-value">19.8174269</div>
          </li>
          
          <li>
            <div className="row-title">
              <h4>Longitude</h4>
            </div>
            <div className="row-value">75.2448922</div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default LocaleInfo;

