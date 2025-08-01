window.onload = function() {
  alert("Welcome to Oromo Christian Church of Philadelphia!");
};

document.querySelectorAll('.Icons a').forEach(function(link) {
  link.addEventListener('mouseenter', function() {
    this.querySelector('i').style.color = '#FFD700';
  });
  link.addEventListener('mouseleave', function() {
    this.querySelector('i').style.color = '';
  });
});