import React from 'react';
import { Link } from 'react-router-dom'; 
import '../styles/global.css';

function Home() {
  return (
    <div className="home-main-wrapper">
      <div className="bg-circle one"></div>
      <div className="bg-circle two"></div>

      <div className="container-fluid position-relative" style={{ zIndex: 2, paddingLeft: 20, paddingRight: 20 }}>
        <div className="row g-0 justify-content-center align-items-center vh-100">

          <div className="col-lg-6 text-center text-lg-start mb-4 mb-lg-0 reveal-text">
            <h1 className="display-4 fw-bold text-white">
              Hi, I'm <span className="purple-text">Naufal Yafi Alifudin</span>
            </h1>

            <div className="mb-4">
              <span className="badge-design text-color-animate">
                Social Media Design
              </span>
            </div>

            <p className="text-profile-custom text-color-animate">
              Halo, saya Naufal Yafi Alifudin, mahasiswa semester 4 Program Studi D4 Teknik Informatika di Politeknik Negeri Jember. Saya adalah individu yang memiliki minat besar dalam dunia desain media sosial, dengan fokus pada penciptaan visual yang interaktif dan ramah pengguna. Melalui pengalaman aktif di HMJ Teknologi Informasi, saya terbiasa mengelola konten menggunakan Canva maupun Figma. Saya memiliki kemampuan komunikasi yang baik serta mampu bekerja secara mandiri maupun kolaborasi tim, terbukti melalui peran aktif di berbagai kepanitiaan seperti Art Of Manunggalan.
            </p>

            {/* Tambahan Button About Me */}
            <div className="mt-4">
              <Link to="/about" className="badge-design text-decoration-none text-color-animate">
                About Me <i className="fas fa-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>

          <div className="col-lg-5 d-flex justify-content-center reveal-card" style={{ animationDelay: '0.3s' }}>
            <div className="stack-container">
              <div className="card-stack shadow-1"></div>
              <div className="card-stack shadow-2"></div>

              <div className="profile-card">
                <div className="card-inner">
                  <div className="card-front">
                    <img src="/profile.jpg" alt="Profile" />
                  </div>

                  <div className="card-back">
                    <div className="profile-info-content">
                      <h3 className="fw-bold text-white mb-1">Naufal Yafi A.</h3>
                      <hr className="border-white opacity-50 mx-auto" />

                      <div className="text-white my-3">
                        <p className="m-0 mb-1 small">Usia: 20</p>
                        <p className="m-0 mb-1 small">Lokasi: Nganjuk, Jawa Timur</p>
                        <p className="m-0 small">Status: Mahasiswa</p>
                      </div>
                      
                      <div className="mt-4">
                        <p className="info-label mb-2">Social Media</p>
                        <div className="social-container d-flex justify-content-center flex-wrap gap-2">
                          <a href="https://www.instagram.com/upelll.0/" target="_blank" rel="noreferrer" className="social-box"><i className="fab fa-instagram"></i></a>
                          <a href="https://www.linkedin.com/in/naufal-yafi-alifudin-79a130376/" target="_blank" rel="noreferrer" className="social-box"><i className="fab fa-linkedin-in"></i></a>
                          <a href="https://www.tiktok.com/@gopelll17" target="_blank" rel="noreferrer" className="social-box"><i className="fab fa-tiktok"></i></a>
                          <a href="https://www.canva.com/design/DAG94kfH2So/..." target="_blank" rel="noreferrer" className="social-box portfolio-box"><i className="fas fa-briefcase"></i></a>
                          <a href="mailto:naufalyt8@gmail.com" className="social-box"><i className="fas fa-envelope"></i></a>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;