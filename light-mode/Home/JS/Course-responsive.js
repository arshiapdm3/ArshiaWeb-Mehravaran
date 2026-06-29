var currentIndex = 1;

function displaySlide(n) {
    currentIndex = n;
    var slides = document.getElementsByClassName('slide');
    var dots = document.getElementsByClassName('dot');
    var slno = document.getElementsByClassName('slide-no');

    if (currentIndex > slides.length) {
        currentIndex = 1;
    }
    if (currentIndex < 1) {
        currentIndex = slides.length;
    }
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        dots[1].className = dots[i].className.replace(" active", "");
    }
    slides[currentIndex - 1].style.display = "block";
    dots[currentIndex - 1].className = "dot active";
    slno.innerHtml = currentIndex + "/" + slides.length;
}

displaySlide(currentIndex);

function changeSlide(n) {
    currentIndex += n;
    displaySlide(currentIndex)
}

function currentSlide(n) {
    displaySlide(n)
}
