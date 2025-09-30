import React, { useEffect, useState } from 'react';

const FourthPage = () => {
  

  

  return (
    <div className="fourth-page">
      <h2>Know Your Ancestry</h2>
      <div className="iframe-container">
  <iframe 
    src="/sample.html" 
    title="Long HTML"
    style={{ width: '70%', height: '70vh', border: 'none' }}
  />
</div>
    </div>
  );
};

export default FourthPage;
