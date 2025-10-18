// src/components/Layout.jsx

// Layout MUST accept user and handleLogout props and pass them to Header
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children, user, handleLogout }) => {
  return (
    <div className="site-wrapper">
      <Header user={user} handleLogout={handleLogout} /> {/* Pass props here */}
      <main className="content">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;