import React from 'react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from '../Common/WhatsAppButton';
import ContactButtons from '../Common/ContactButtons';

const Layout = ({ children }) => {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
      <ContactButtons />
    </>
  );
};

export default Layout;