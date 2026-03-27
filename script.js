document.addEventListener('DOMContentLoaded', () =>{
 const events = document.querySelectorAll('.timeline-event');
 const prevBtn = document.getElementById('prevBtn');
 const nextBtn = document.getElementById('nextBtn');
 let currentIndex = 0 ;

 function updateTimeLine() {
    events.forEach((event, index) =>{
        if(index === currentIndex){
            event.classList.add('active');
        }else{
            event.classList.remove('active');
        }
    });

     prevBtn.disabled = currentIndex === 0;
     nextBtn.disabled = currentIndex === events.lengthm - 1;

 }

 prevBtn.addEventListener('click' , () => {
    if(currentIndex> 0){
        currentIndex--;
        updateTimeLine();
    }
 });

 nextBtn.addEventListener('click', () =>{
    if ( currentIndex < events.length - 1) {
        currentIndex++;
        updateTimeLine();
    }
 });

 updateTimeLine();

});



