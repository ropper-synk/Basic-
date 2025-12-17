import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-bg">
        <div className="footer-inner">
          {/* Footer Top */}
          <div className="footer-top">
            <div className="container">
              <div className="bottom-panel">
                <div className="bottom-panel-inner">
                  <div className="row">
                    {/* Column 1 */}
                    <div className="widget-col col-md-3">
                      <div className="widget">
                        <h3 className="widget-title">ग्रामपंचायत पाटोदा</h3>
                        <div className="widget-content">
                          <p>
                            पाटोदा आणि गंगापुर ची एकुण लोकसंख्या ३३५३ आहे.गावात एकुण पुरुष १६४९ व स्रिया १६०४ आहेत.
                          </p>
                          <p>
                            गावाचे क्षेत्रफळ १५० चौरस कि.मी.आहे. गावाच्या सभोवताली जवळपास १५०० एकर शेत जमिन असुन त्यातील बहुतांशी जमिन बागायती आहे.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Column 2 */}
                    <div className="widget-col col-md-3">
                      <div className="widget">
                        <h3 className="widget-title">
                          <i className="widget-ico">📞</i>
                          दूरध्वनी क्रमांक
                        </h3>
                        <div className="widget-content">
                          <dl className="phone-list">
                            <dt>सरपंच</dt>
                            <dd>+91 8975211416</dd>
                            <dt>ऊपसरपंच</dt>
                            <dd>+91 9767375006</dd>
                            <dt>ग्रा.वि.अधिकारी</dt>
                            <dd>+91 9422343211</dd>
                          </dl>
                          <p className="show-all-btn">
                            <a href="/phone-numbers/">See All Phone Numbers</a>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Column 3 */}
                    <div className="widget-col col-md-3">
                      <div className="widget">
                        <h3 className="widget-title">
                          <i className="widget-ico">📋</i>
                          Privacy Policy
                        </h3>
                        <div className="widget-content">
                          <ul className="policy-menu">
                            <li><a href="/privacy_policy/">Privacy Policy</a></li>
                            <li><a href="/terms-conditions/">Terms & Conditions</a></li>
                            <li><a href="/return-policy/">Return Policy</a></li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Column 4 */}
                    <div className="widget-col col-md-3">
                      <div className="widget">
                        <h3 className="widget-title">
                          <i className="widget-ico">✉️</i>
                          ग्रा.पं.कार्यालय
                        </h3>
                        <div className="widget-content">
                          <p>
                            निर्मल ग्राम पाटोदा /गंगापुर नेहरी<br />
                            ता. जि. औरंगाबाद.
                          </p>
                          <p>
                            फोन : 0240 - 2553711<br />
                            Email: <a href="mailto:patoda2001@gmail.com">patoda2001@gmail.com</a><br />
                            Website : www.gskpatoda.in
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <div className="footer-bottom-inner">
              <div className="container">
                {/* Footer Social */}
                <div className="footer-social">
                  <ul className="social-icons">
                    <li><a href="#" aria-label="Twitter"><i>🐦</i></a></li>
                    <li><a href="#" aria-label="Facebook"><i>📘</i></a></li>
                    <li><a href="#" aria-label="Google Plus"><i>🔗</i></a></li>
                    <li><a href="#" aria-label="Instagram"><i>📷</i></a></li>
                  </ul>
                </div>

                {/* Footer Text */}
                <div className="footer-text">
                  <p>
                    © GSK Patoda/Gangapur - 2016 | Designed and Developed by{' '}
                    <a href="http://www.codingvisions.com/" target="_blank" rel="noopener noreferrer">
                      Coding Visions Infotech Pvt.Ltd
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

