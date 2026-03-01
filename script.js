function toggleAcc(header) {
    var body = header.nextElementSibling;
    var toggle = header.querySelector('.acc-toggle');
    var isOpen = body.classList.contains('open');


    document.querySelectorAll('.accordion-body').forEach(function (b) {
        b.classList.remove('open');
    });
    document.querySelectorAll('.accordion-header').forEach(function (h) {
        h.classList.remove('active-acc');
        h.querySelector('.acc-toggle').textContent = '+';
    });

    if (!isOpen) {
        body.classList.add('open');
        header.classList.add('active-acc');
        toggle.textContent = '−';
    }
}

var hamburger = document.getElementById('hamburger');
var navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
});