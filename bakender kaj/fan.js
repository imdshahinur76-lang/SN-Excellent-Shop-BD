// ছোট ইমেজের ওপর মাউস রাখলে বড় ইমেজ পাল্টাবে
function setView(el) {

    const mainView = document.getElementById('current-view');

    mainView.src = el.src;

    // active border
    document.querySelectorAll('.thumb-list img')
    .forEach(i => i.classList.remove('active'));

    el.classList.add('active');
}



// ====== DARAZ STYLE ZOOM ======

const zoomBox = document.getElementById('zoom-box');

const viewImg = document.getElementById('current-view');

zoomBox.addEventListener('mousemove', function(e){

    const rect = zoomBox.getBoundingClientRect();

    // mouse position
    const x = e.clientX - rect.left;

    const y = e.clientY - rect.top;

    // percentage বের করা
    const xPercent = (x / rect.width) * 100;

    const yPercent = (y / rect.height) * 100;

    // zoom area
    viewImg.style.transformOrigin = `${xPercent}% ${yPercent}%`;

    viewImg.style.transform = "scale(2.5)";
    
});


// mouse বের হলে normal
zoomBox.addEventListener('mouseleave', function(){

    viewImg.style.transform = "scale(1)";

    viewImg.style.transformOrigin = "center center";

});




// ===== THUMB SLIDER =====

function slideThumbs(amount) {

    document.getElementById('thumb-container')
    .scrollLeft += amount;

}



// ===== QUANTITY =====

function updateQty(n) {

    let q = document.getElementById('quantity');

    let val = parseInt(q.value) + n;

    if(val >= 1){

        q.value = val;

    }

}