/* Runs before first paint: tells the CSS that JS is on, so reveal animations may hide content until they play.
   Without JS, or if home.js fails to start within 4 s, nothing stays hidden. */
(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('ready'))d.classList.remove('js');},4000);})();
