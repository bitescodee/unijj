function toggleTilt(element) {
      element.classList.toggle('is-tilted')
    }
    function showNextSection() {
    const nextSec = document.getElementById('section-tiga');
    nextSec.classList.add('show-section');
    nextSec.scrollIntoView({ behavior: 'smooth' });
    }