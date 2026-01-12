// Please don't change the pre-written code
// Import the necessary modules here

import path from 'path';

export const getProducts = (req, res) => {
  // Wite your code here
  //Your route does res.sendFile('src/views/index.html') — that sends the HTML to the browser.
  /**
   * The browser then independently requests CDN resources (CSS/JS) referenced in the HTML, 
   * so your server doesn't need to serve those, thatswhy we don't really require express.static in index.js
   */
   return res.sendFile(path.resolve('src/views/index.html'));
};
