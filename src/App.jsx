import { useState } from 'react'

function App() {
  const [showPrivacy, setShowPrivacy] = useState(false)

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo">ITZ IT</div>
        <div className="nav-links">
          <button onClick={() => scrollToSection('home')}>홈</button>
          <button onClick={() => scrollToSection('contact')}>문의하기</button>
        </div>
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1>ITZ IT</h1>
          <p className="tagline">프리미엄 디지털 경험</p>
          <p className="description">
            우리는 디지털 상호작용의 경계를 넓히는 혁신적인 솔루션을 만듭니다.
          </p>
          <button className="cta-button" onClick={() => scrollToSection('privacy')}>
            개인정보처리방침 보기
          </button>
        </div>
        <div className="hero-glow"></div>
      </section>

      <section id="privacy" className="section privacy-section">
        <div className="container">
          <h2>개인정보처리방침</h2>
          <div className="privacy-content">
            <p className="last-updated">최종 수정일: 2026년 1월 14일</p>

            <h3>1. 총칙</h3>
            <p>
              ITZ IT('회사')는 이용자의 개인정보를 중요시하며, "정보통신망 이용촉진 및 정보보호 등에 관한 법률"을 준수하고 있습니다.
              본 방침은 회사가 어떤 개인정보를 수집하고, 어떻게 이용하며, 누구에게 제공하는지 알려드립니다.
            </p>

            <h3>2. 수집하는 개인정보 항목</h3>
            <p>
              회사는 별도의 회원가입 없이 서비스를 제공하며, 서비스 이용 과정에서 이용자로부터 직접적인 개인정보를 수집하지 않습니다.
              단, 구글 플레이 서비스(Google Play Services) 등 타사 서비스에 의해 기기 정보, 로그 데이터 등이 수집될 수 있습니다.
            </p>

            <h3>3. 개인정보의 수집 및 이용 목적</h3>
            <p>
              수집된 정보는 서비스 제공, 유지 보수, 서비스 개선, 보안 및 오류 해결을 위한 목적으로만 사용됩니다.
            </p>

            <h3>4. 문의하기</h3>
            <p>
              개인정보 보호정책과 관련하여 문의사항이 있으시면 아래 연락처로 문의해 주시기 바랍니다.<br />
              <strong>이메일:</strong> itzit.dev@gmail.com
            </p>

            <p className="full-policy-note">
              * 본 방침은 법령 및 방침에 따른 변경내용의 추가, 삭제 및 정정이 있는 경우 변경사항의 시행 7일 전부터 공지사항을 통하여 고지할 것입니다.
            </p>
          </div>
        </div>
      </section>

      <footer id="contact" className="footer">
        <div className="footer-content">
          <div className="footer-info">
            <h3>ITZ IT (잇츠IT)</h3>
            <p><strong>대표자:</strong> 조원근 (CHO WONGEUN)</p>
            <p><strong>주소:</strong> 경기도 남양주시 화도읍 비룡로 186, 101동 703호</p>
            <p><strong>이메일:</strong> itzit.dev@gmail.com</p>
          </div>
          <p className="copyright">&copy; 2026 ITZ IT. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
