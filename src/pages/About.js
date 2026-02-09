import React from 'react';
import '../styles/about.css';

function About() {
  return (
    <div className="about-main-wrapper">
      <div className="bg-circle one"></div>
      <div className="bg-circle two"></div>

      {/* Gunakan container murni tanpa padding-left tambahan */}
      <div className="container position-relative py-5" style={{ zIndex: 2 }}>
        
        {/* Header Section: Semuanya dipastikan text-center */}
        <div className="row justify-content-center mb-5 reveal-text">
          <div className="col-lg-10 text-center">
            {/* Menambahkan animasi ganti warna pada 'About' */}
            <h1 className="display-3 fw-bold text-white mb-3">
              <span className="text-color-animate">About</span> <span className="purple-text">Me</span>
            </h1>
            
            <div className="mb-4">
              <span className="badge-design text-color-animate">
                Informatics Student & Designer
              </span>
            </div>

            {/* Menambahkan animasi ganti warna pada deskripsi */}
            <p className="about-lead-center mx-auto text-color-animate">
              Berdiam di Jember, tumbuh sebagai desainer visual yang teliti dalam setiap detail.
            </p>
          </div>
        </div>

        {/* Card Section */}
        <div className="row justify-content-center reveal-card">
          <div className="col-lg-10">
            <div className="stack-container-wide mx-auto">
              <div className="card-stack shadow-up-1"></div>
              <div className="card-stack shadow-up-2"></div>

              <div className="profile-card">
                <div className="card-inner">
                  <div className="card-front d-flex align-items-center justify-content-center">
                    <h2 className="fw-bold text-white m-0">Background</h2>
                  </div>

                  <div className="card-back">
                    <div className="p-4 p-md-5 h-100 d-flex flex-column">
                      <p className="text-white text-about-detail mb-4">
                        Saat ini saya menempuh pendidikan <strong>D4 Teknik Informatika</strong> di <strong>Politeknik Negeri Jember</strong>.
                        Kombinasi antara logika pemrograman dan estetika desain adalah tempat saya bereksperimen.
                      </p>

                      <div className="row text-start mb-4">
                        <div className="col-md-7 mb-3 mb-md-0">
                          <label className="info-label">Pengalaman</label>
                          <ul className="list-unstyled text-white small m-0">
                            <li>• HMJ Teknologi Informasi - 2025/2026</li>
                            <li>• UKM Olahraga (MMA) - 2024/2026</li>
                            <li>• MBKM Tefa Batch 6 - 2026/2027</li>
                          </ul>
                        </div>
                        <div className="col-md-5">
                          <label className="info-label">Focus</label>
                          <p className="text-white small m-0">Social Media Design & UI/UX</p>
                        </div>
                      </div>

                      <div className="text-start mt-auto">
                        <label className="info-label">Tools</label>
                        <div className="d-flex flex-wrap gap-3 mt-2">
                          <div className="tool-box-icon"><i className="fab fa-figma"></i></div>
                          <div className="tool-box-icon"><i className="fas fa-palette"></i></div>
                          <div className="tool-box-icon"><i className="fas fa-video"></i></div>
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

export default About;