// Navbar scroll
window.addEventListener('scroll',function(){document.getElementById('nav').classList.toggle('scrolled',window.scrollY>50);});

// Mobile menu
function openMobMenu(){document.getElementById('mobMenu').classList.add('open');document.getElementById('mobOverlay').classList.add('open');document.body.style.overflow='hidden';}
function closeMobMenu(){document.getElementById('mobMenu').classList.remove('open');document.getElementById('mobOverlay').classList.remove('open');document.body.style.overflow='';}
function toggleMobItem(el){var item=el.parentElement;var isOpen=item.classList.contains('open');document.querySelectorAll('.mob-item').forEach(function(i){i.classList.remove('open');});if(!isOpen)item.classList.add('open');}

// Tabs
document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('.tab-item').forEach(function(tab){
        tab.addEventListener('click',function(){
            var targetTab=tab.getAttribute('data-tab');
            document.querySelectorAll('.tab-item').forEach(function(t){t.classList.remove('active');});
            document.querySelectorAll('.content-panel').forEach(function(p){p.classList.remove('active');});
            tab.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
});

// Team
function activateCard(card){document.querySelectorAll('.tcd').forEach(function(c){c.classList.remove('act');});card.classList.add('act');}

// Testimonials
var currentTestiSlide=0;
var testiSlides=document.querySelectorAll('.testimonial-slide');
function changeTestiSlide(direction){testiSlides[currentTestiSlide].classList.remove('active');currentTestiSlide=(currentTestiSlide+direction+testiSlides.length)%testiSlides.length;testiSlides[currentTestiSlide].classList.add('active');}
setInterval(function(){changeTestiSlide(1);},5000);