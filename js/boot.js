/* Runs before first paint: tells the CSS that JS is on, so reveal animations may hide content until they play.
   Without JS (or if home.js fails), nothing is ever hidden. */
document.documentElement.classList.add('js');
