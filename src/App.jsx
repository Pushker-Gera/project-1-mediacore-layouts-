import React, { useState } from 'react';

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div>
      <header className={`background-img ${isOpen ? "activeNavBar" : ""} bg-blue`}>
        <div className="container">
          <div className="nav-container">
            <div className="logo-box">
              <h2 className='logo-h'>chat <span className='app'>app</span></h2>
            </div>
            <div className="menu-icon" onClick={toggleNavbar}>
              <span className="menu-icon-span"></span>
              <span className="menu-icon-span"></span>
              <span className="menu-icon-span"></span>
            </div>
            <div className={`button-nav-box ${isOpen ? 'show' : ''}`}>
              <div className="navbar">
                <div className="flex-box-1">
                  <a href="#" className='nav-links'>Product</a>
                  <a href="#" className='nav-links'>Services</a>
                  <a href="#" className='nav-links'>Contact</a>
                  <a href="#" className='nav-links'>Log In</a>
                </div>
              </div>
              <button className='nav-button'>Try It Free</button>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row-1">
            <div className="col-6 col-12">
              <div className="box-1">
              <h1 className='heading-1'>Have your best chat</h1>
              <p className='para-1'>Fast, easy & unlimited team chat.</p>
                <div className="button-box">
                  <button className='B-1'>Try it Free</button>
                  <button className='B-2'>Get a Demo</button>
                </div>
              </div>
            </div>
            <div className="col-6 col-12">
              <img className='w-100 img-1' src="./assets/images/hero.png" alt="hero png" />
            </div>
          </div>
        </div>
      </header>
      <div className="section-1">
        <div className="container">
          <div className="box-2">
            <h3 className='heading-2'>Instant Team Chats</h3>
            <p className='para-2'>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa.</p>
            <img className='w-100 img-2' src="./assets/images/mockup.png" alt="mockup png" />
          </div>
        </div>
      </div>
      <div className="section-2">
        <div className="container overflow">
          <div className="row-2">
            <div className="card-1">
              <img className=' img-3' src="./assets/images/Group 16.png" alt="group png" />
            </div>
            <div className="card-2">
              <h2 className='heading-3'>Perfect Solution for Small Businesses</h2>
              <p className='para-3'>Pricing plans that fit like a glove.</p>
              <div className="button-box">
                <button className='B-1 bg-1'>Try it Free</button>
                <button className='B-2 bg-2'>Get a Demo</button>
              </div>
              <svg className='line-svg' width="167" height="1" viewBox="0 0 167 1" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line y1="0.5" x2="167" y2="0.5" stroke="#2B353E" stroke-opacity="0.15" />
              </svg>
              <div className="box-3">
                <svg className='star-svg' width="132" height="20" viewBox="0 0 132 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.9101 0.597228L13.1545 5.14351C13.3105 5.45971 13.6123 5.67881 13.9614 5.72943L18.9801 6.45851C19.8593 6.58632 20.21 7.66604 19.5741 8.28557L15.9426 11.8243C15.6902 12.0704 15.5748 12.4252 15.6346 12.7725L16.4917 17.7694C16.642 18.6446 15.723 19.3118 14.9368 18.899L10.4482 16.5399C10.136 16.376 9.76285 16.376 9.45071 16.5399L4.96203 18.899C4.17587 19.3123 3.25688 18.6446 3.40714 17.7694L4.26428 12.7725C4.32406 12.4252 4.20866 12.0704 3.95629 11.8243L0.324755 8.28557C-0.311148 7.66563 0.0395948 6.5859 0.918735 6.45851L5.93747 5.72943C6.28656 5.67881 6.58832 5.45971 6.74439 5.14351L8.98873 0.597228C9.3814 -0.199076 10.5171 -0.199076 10.9101 0.597228Z" fill="#FBA229" />
                  <path d="M38.8086 0.597228L41.0529 5.14351C41.209 5.45971 41.5107 5.67881 41.8598 5.72943L46.8786 6.45851C47.7577 6.58632 48.1084 7.66604 47.4725 8.28557L43.841 11.8243C43.5886 12.0704 43.4732 12.4252 43.533 12.7725L44.3902 17.7694C44.5404 18.6446 43.6214 19.3118 42.8353 18.899L38.3466 16.5399C38.0344 16.376 37.6613 16.376 37.3492 16.5399L32.8605 18.899C32.0743 19.3123 31.1553 18.6446 31.3056 17.7694L32.1627 12.7725C32.2225 12.4252 32.1071 12.0704 31.8547 11.8243L28.2232 8.28557C27.5873 7.66563 27.938 6.5859 28.8172 6.45851L33.8359 5.72943C34.185 5.67881 34.4868 5.45971 34.6428 5.14351L36.8872 0.597228C37.2798 -0.199076 38.4155 -0.199076 38.8086 0.597228Z" fill="#FBA229" />
                  <path d="M66.707 0.597228L68.9514 5.14351C69.1074 5.45971 69.4092 5.67881 69.7583 5.72943L74.777 6.45851C75.6561 6.58632 76.0069 7.66604 75.371 8.28557L71.7394 11.8243C71.4871 12.0704 71.3717 12.4252 71.4315 12.7725L72.2886 17.7694C72.4389 18.6446 71.5199 19.3118 70.7337 18.899L66.245 16.5399C65.9329 16.376 65.5597 16.376 65.2476 16.5399L60.7589 18.899C59.9727 19.3123 59.0538 18.6446 59.204 17.7694L60.0612 12.7725C60.1209 12.4252 60.0055 12.0704 59.7532 11.8243L56.1216 8.28557C55.4857 7.66563 55.8365 6.5859 56.7156 6.45851L61.7343 5.72943C62.0834 5.67881 62.3852 5.45971 62.5413 5.14351L64.7856 0.597228C65.1783 -0.199076 66.3139 -0.199076 66.707 0.597228Z" fill="#FBA229" />
                  <path d="M94.6074 0.597228L96.8517 5.14351C97.0078 5.45971 97.3096 5.67881 97.6587 5.72943L102.677 6.45851C103.557 6.58632 103.907 7.66604 103.271 8.28557L99.6398 11.8243C99.3875 12.0704 99.2721 12.4252 99.3318 12.7725L100.189 17.7694C100.339 18.6446 99.4203 19.3118 98.6341 18.899L94.1454 16.5399C93.8333 16.376 93.4601 16.376 93.148 16.5399L88.6593 18.899C87.8731 19.3123 86.9541 18.6446 87.1044 17.7694L87.9615 12.7725C88.0213 12.4252 87.9059 12.0704 87.6536 11.8243L84.022 8.28557C83.3861 7.66563 83.7369 6.5859 84.616 6.45851L89.6347 5.72943C89.9838 5.67881 90.2856 5.45971 90.4417 5.14351L92.686 0.597228C93.0787 -0.199076 94.2143 -0.199076 94.6074 0.597228Z" fill="#FBA229" />
                  <path d="M122.506 0.597228L124.75 5.14351C124.906 5.45971 125.208 5.67881 125.557 5.72943L130.576 6.45851C131.455 6.58632 131.806 7.66604 131.17 8.28557L127.538 11.8243C127.286 12.0704 127.171 12.4252 127.23 12.7725L128.087 17.7694C128.238 18.6446 127.319 19.3118 126.533 18.899L122.044 16.5399C121.732 16.376 121.359 16.376 121.046 16.5399L116.558 18.899C115.772 19.3123 114.853 18.6446 115.003 17.7694L115.86 12.7725C115.92 12.4252 115.804 12.0704 115.552 11.8243L111.92 8.28557C111.285 7.66563 111.635 6.5859 112.514 6.45851L117.533 5.72943C117.882 5.67881 118.184 5.45971 118.34 5.14351L120.584 0.597228C120.977 -0.199076 122.113 -0.199076 122.506 0.597228Z" fill="#FBA229" />
                </svg>
                <p className='para-4'><span>5,200</span> businesses use ChatApp and they rate it as <span>5-stars.</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer>
        <div className="container">
          <div className="row-3">
            <div className="logo-box-2">
              <h2 className='logo-h blue'>chat <span className='app blue'>app</span></h2>
              <p className='para-5'>The last team chat you will ever need.</p>
              <p className='para-6 pd-t'>© Copyright ChatApp Inc.</p>
            </div>
            <div className="full-box">
              <div className="box">
                <h4 className='heading-4'>Help</h4>
                <p className='para-6'>Support</p>
                <p className='para-6'>Knowledgebase</p>
                <p className='para-6'>Tutorials</p>
              </div>
              <div className="box">
                <h4 className='heading-4'>Features</h4>
                <p className='para-6'>Screen Sharing</p>
                <p className='para-6'>iOS & Android Apps</p>
                <p className='para-6'>File Sharing</p>
                <p className='para-6'>User Management</p>
              </div>
              <div className="box">
                <h4 className='heading-4'>Company</h4>
                <p className='para-6'>About Us</p>
                <p className='para-6'>Careers</p>
                <p className='para-6'>Contact Us</p>
              </div>
              <div className="box">
                <h4 className='heading-4'>Contact Us</h4>
                <p className='para-6'>info@chatapp.com</p>
                <p className='para-6'>1-800-200-300</p>
                <p className='para-6'>3500 Deer Creek Rd
                  Palo Alto, CA</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App