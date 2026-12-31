
// Automatically update the copyright year.

document.getElementById("year").textContent =
  new Date().getFullYear();


// Smooth scrolling for navigation.

document.querySelectorAll('nav a').forEach(link => {

  link.addEventListener('click', function() {

    document.activeElement.blur();

  });

});
