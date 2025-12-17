import React from 'react';
import LocaleInfo from '../components/LocaleInfo';
import Documents from '../components/Documents';
import ImageWidget from '../components/ImageWidget';
import Events from '../components/Events';
import './Home.css';

const Home = () => {
  return (
    <div className="core">
      <div className="container">
        <div className="row">
          {/* Left Sidebar */}
          <div className="col-md-3 left-column">
            <div className="side-menu">
              <nav className="main-menu">
                <ul className="menu-items">
                  <li><a href="/">Home</a></li>
                  <li><a href="/our-story">Our Story ( यशोगाथा )</a></li>
                  <li><a href="/village-info">Village Info ( गांवाची माहिती )</a></li>
                  <li><a href="/phone-numbers">Imp Phone No. ( दूरध्वनी क्रमांक )</a></li>
                  <li><a href="/awards">Awards ( गावाला प्राप्त पुरस्कार )</a></li>
                  <li><a href="/innovative">Innovative (नाविन्यपूर्ण उपक्रम)</a></li>
                  <li><a href="/gallery">Gallery ( संग्रहित छायाचित्रे )</a></li>
                </ul>
              </nav>
            </div>

            <aside className="sidebar">
              <LocaleInfo />
              <ImageWidget 
                title="Paryavarn Vikasratna Puraskar"
                imageSrc="/images/8-x-12-copy.jpg"
                link="/awards"
              />
              <ImageWidget 
                title="Village Map ( गावाचा नकाशा )"
                imageSrc="/images/New-Doc-1_1.jpg"
                link="/images/New-Doc-1_1.jpg"
              />
            </aside>
          </div>

          {/* Main Content */}
          <div className="col-md-6 middle-column">
            {/* Page Header */}
            <div className="page-header">
              <div className="page-title">
                <h1>
                  ग्रामपंचायत कार्यालय - पाटोदा/गंगापूर ,<br />
                  <em>an ISO Certified Grampanchayat..</em>
                </h1>
              </div>
            </div>

            {/* Page Content */}
            <div className="page-content">
              <div className="content-box">
                <h2>पाटोदा गावाची यशोगाथा</h2>
                <hr />
                <p style={{ textAlign: 'center' }}>
                  <strong><u>माझं गावचं मंदिर शोभलं !</u></strong>
                </p>
                <p>
                  "जिवा भावानं जव मी पाहीलं,माझ गावचं मंदिर शोभलं"या  राष्ट्रसंत तुकडोजी महाराजांच्या ग्रामविकासाची गोडवी गाणाऱ्या भजनातील प्रत्येक ओळीचे दर्शन पाटोदा ता.जि.औरंगाबादने घडविले आहे.औद्योगिकरणामुळे मेगासिटीची चाहुल लागलेल्या औरंगाबाद शहारापासुन अवघ्या १३ कि.मी.अंतरावर खामनदीच्या तिरावरील पाटोदा-गंगापुर नेहरी या जुळ्या गावांनी ग्रामविकासात उत्तुंग झेप घेतली आहे.संत गाडगेबाबा ग्रामस्वच्छता अभियानाव्दारे २ ऑक्टोंबर २००५ रोजी गावात ग्रामोन्नतीची मुहुर्तमेढ घट्ट रोवण्यात आली,अन् अवघ्या ७ वर्षात गावाचे संपुर्ण स्वरुपच पालटले .निर्मलग्राम,पर्यावरण संतुलीत सम्रुध्द ग्राम या मानांकित पुरस्काराने महामहिम राष्ट्रपतीच्या हस्ते सन्मानीत होण्याचे भाग्य गावाला दोन वेळा प्राप्त झाले आहे.नुकताच आदर्शगाव पाटोदाला पंचायतीराज अभियान अंतर्गत यशवंतराव चव्हाण गौरव ग्रामसभा पुरस्कार (२०११-१२)मिळाल्याने गावकिर्तीच्या शिरपेचात आणखी एक मानाचा तुरा रोवला गेला आहे.सन २०११-१२ मध्ये संत गाडगेबाबा ग्रामस्वच्छता अभियानात राज्यात प्रथम येण्याचा बहुमान मिळाला आहे.
                </p>
                <p>
                  <a href="/our-story" className="button" target="_blank">
                    अधिक माहिती साठी
                  </a>
                </p>
              </div>

              <div className="video-section">
                <h2>PATODA NIRMAL GRAM VIDEO</h2>
                <div className="video-wrapper">
                  <iframe
                    title="PATODA NIRMAL GRAM PART 1"
                    width="500"
                    height="375"
                    src="https://www.youtube.com/embed/3TREyyk1nI8?feature=oembed"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-md-3 right-column">
            <aside className="sidebar">
              <Documents />
              <ImageWidget 
                title="Shri.Bhasker Pere with Makrand Anaspure"
                imageSrc="/images/d.png"
                link="/gallery/actor-makrand-anaspure-at-patoda"
              />
              <Events />
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

