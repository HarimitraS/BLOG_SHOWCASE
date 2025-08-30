import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-center py-4 mt-8">
      <p className="text-gray-600 text-sm">
        &copy; {new Date().getFullYear()} BlogShowcase. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
