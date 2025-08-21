let rtnTxr = document.querySelector('.xkdky4iikid');
let txtArray = [
  'I am a web developer',
  'Am a fullStack developer',
  'I code with HTML and SQL',
  'I code with CSS, Bootstrap',
  'JavaScript, Django, Python '
];

let startIndex = 0; //write text index
let writeArray = 0; //array index

setInterval(function(){
  let txtInside = rtnTxr.innerHTML;
  if(startIndex >= txtArray[writeArray].length && rtnTxr.getAttribute('typing') == 'true'){
      rtnTxr.innerHTML = txtInside.toString().slice(0, -1);
      let textInsideLenght = txtInside.length;

      if(textInsideLenght <= 0){
          writeArray++;
          startIndex = 0;
          rtnTxr.setAttribute('typing', false);

      }
  }
//<a href="mailto:manfulcit@gmail.com">kdkdkdk</a>
  if(writeArray >= txtArray.length){
    writeArray = 0;
  }


  rtnTxr.innerHTML += txtArray[writeArray].charAt(startIndex);
  rtnTxr.setAttribute('typing', true);
  // startTyping();
  startIndex++;
}, 100)


window.addEventListener('scroll', function(){
// paint header to show activeness
let header = document.querySelector('.xmlsk4sdd__');
    header.classList.toggle('scroll-active', window.scrollY > 100);
//header paint end here

  let section = document.querySelectorAll('.sec');
  // let navlinkA = document.querySelectorAll('.kdedddvolio ul a');
  let navlinkA = document.querySelectorAll('.portyport');
      section.forEach((sec, i) => {
        let top = window.scrollY;
        let offset = sec.offsetTop;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        // let lkna
      // alert(height)
        if(top > offset && top < offset + height){
          navlinkA.forEach((singleLink, index) => {
            singleLink.classList.remove('active');
            document.querySelector('.portyport[href*=' +id + ']').classList.add('active');
            // id.classList.add('active')
            // navlinkA[index];
          })
        }

      });

  // alert(navlinkA.length);
  // alert(this.scrollY)
})

// simulate mouseenter effect
// let element = document.querySelectorAll('.n-sect-skills');
// element.forEach((ele) =>{
//   ele.addEventListener('mouseenter', function(){

//       let elementInside = this.querySelector('.animate');
//           attribute = elementInside.getAttribute('data-value');

//           elementInside.style.setProperty('height', 0 + '%');
//           // elementInside.style.setProperty('height', attribute + '%');
//   })

//   ele.onmouseleave = function(){

//           let elementInside = this.querySelector('.animate');
//               attribute = elementInside.getAttribute('data-value');

//               // elementInside.style.setProperty('height', 0 + '%');
//               elementInside.style.setProperty('height', attribute + '%');
//   }
// })


//
// window.onload = function(){
//
//
// }


// SLIDER start here
let nextBtn = document.querySelectorAll('.right');
let prevBtn = document.querySelectorAll('.left');
    nextBtn.forEach((btn, i) => {
      btn.addEventListener('click', function(){
        //all images inside parentElement
        let parentEle = this.parentElement.parentElement.parentElement;
        let imgId = parentEle.getAttribute('img-id');

        let start = 0;
        let allImg = parentEle.getElementsByClassName(imgId);
        let idName = this.getAttribute('d-id');

        nextImage(idName);  //next slider

      });
    });

    prevBtn.forEach((btn, i) => {
      btn.addEventListener('click', function(){
        //all images inside parentElement
        let parentEle = this.parentElement.parentElement.parentElement;
        let imgId = parentEle.getAttribute('img-id');

        let start = 0;
        let allImg = parentEle.getElementsByClassName(imgId);
        let idName = this.getAttribute('d-id');

        prevImage(idName);  //prev slider

      });
    });




//slidder ID
    function nextImage(sliderId) {
      const slider = document.getElementById(sliderId);
      const images = slider.getElementsByTagName('img');
      const count = slider.parentNode.querySelector('.oneOff');
      let currentIndex;
      // let starter = 1;
      // if(starter > images.length){
      //   starter = 0;
      // }
      let myIndex;
      // Find the currently active image
      for (let i = 0; i < images.length; i++) {
          if (images[i].classList.contains('active-img')) {
              // images[i].onclick = popImage;
              currentIndex = i;
              let incr = currentIndex + 1;
              count.innerHTML = incr + '/' + images.length;
              images[i].classList.remove('active-img');
              break;
          }
      }


      // Show the next image, or loop back to the first image
      const nextIndex = (currentIndex + 1) % images.length;
      images[nextIndex].classList.add('active-img');
      images[nextIndex].addEventListener('click', popImage);


      // ++starter;
  }

  // Function to show the previous image
  function prevImage(sliderId) {
      const slider = document.getElementById(sliderId);
      const images = slider.getElementsByTagName('img');
      const count = slider.parentNode.querySelector('.oneOff');

      let currentIndex;

      // Find the currently active image
      for (let i = 0; i < images.length; i++) {
          if (images[i].classList.contains('active-img')) {
              currentIndex = i;
              images[i].classList.remove('active-img');
              break;
          }
      }

      // Show the previous image, or loop back to the last image
      const prevIndex = (currentIndex - 1 + images.length) % images.length;
      images[prevIndex].classList.add('active-img');
      images[prevIndex].addEventListener('click', popImage);
      count.innerHTML = prevIndex+1 + '/' + images.length;
  }

  //let do this peopleeee
  function popImage(ev){
    let timer;
    let timerX;
    let parent = this.parentNode
    // alert(parent.className)
    let eleWrapper = document.createElement('DIV');
        eleWrapper.className = 'PPOPoverWrapper __ckkkes';
          let subWrapper = document.createElement('DIV');
              subWrapper.className = 'd-flex ww-width hh-height';
                let close = document.createElement('span');
                    close.className = 'donWilliamsComecloser';
                    close.innerHTML = '<i class="fas fa-xmark fa-3x fa-shake"></i>';
              subWrapper.appendChild(close);
                let wth = document.createElement('div');
                    wth.className = '__kdltdd__ __tkk__';
                      let img = document.createElement('IMG');
                          img.src= this.src;
                          img.style.width = '5px';
                          img.style.height = '5px';
                    timer = setTimeout(() =>{
                      img.className = 'that_img';
                    }, 100)
                    wth.appendChild(img);
              subWrapper.appendChild(wth);
        eleWrapper.appendChild(subWrapper);

        close.onclick = function(){
          img.style.setProperty('width', '5px', 'important');
          img.style.setProperty('height', '5px', 'important');
          timerX = setTimeout(function(){
            eleWrapper.remove(); //remove this element
            clearTimeout(timerX);
          }, 800)
          document.body.classList.remove('relative');
        }

let ctn = document.querySelector('#project');
let wdth = ctn.getBoundingClientRect();
let t = wdth.top.toString().replace('-', '');
let winW = currentHeight() - Number(t).toFixed();
// console.log(wdth)
// console.log(winW);
ctn.insertAdjacentElement('afterbegin', eleWrapper);
  window.scrollTo(0, winW);
  document.body.classList.add('relative');


  }

function currentHeight(){
  return window.scrollY;
}

let decre;
let incre
let testing = document.querySelectorAll('.__setting_section__');

//loop each element container
    testing.forEach((each, ind, arr) => {
//execute mouseenter event
            each.addEventListener('mouseenter', function(){
          let down = this.querySelector('.__selecting__');
              down.style.setProperty('height', '0%');

              let vikings = this.querySelector('.count');
                  attVal = Number(down.getAttribute('data-value'));
           
                clearInterval(incre);
               decre = setInterval(() =>{
                  if(--attVal != 0){
                    vikings.innerHTML = attVal;
                  }

                  if(attVal <=0){
                    clearInterval(decre);
                  }

              },10)

        })

//execute mouse leave event
        
        each.onmouseleave = function(){
      let down = this.querySelector('.__selecting__');

        clearInterval(decre);
        // console.log(decre);
        let vikings = this.querySelector('.count');
              attVal = Number(down.getAttribute('data-value'));
              down.style.height = attVal + '%';
              let starter = 0;
          incre = setInterval(() =>{
            if(starter >= attVal){
              clearInterval(incre);
            }
            vikings.innerHTML = starter;
              // console.log(starter);
              starter++;
          },10)
    }

    })
    
      document.getElementById("contactForm").addEventListener("submit", function (e) {
          e.preventDefault();

    emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
      .then(function () {
        document.getElementById("formMsg").innerText = "Message sent successfully!";
        document.getElementById("contactForm").reset();
      }, function (error) {
        document.getElementById("formMsg").innerText = "Failed to send message: " + error.text;
      });
  });


  // Initialize the first image as active in each slider
  window.onload = function() {
      let imgLen = document.querySelectorAll('.oneOff');
      const sliders = document.getElementsByClassName('slidder');
      for (let i = 0; i < sliders.length; i++) {
          sliders[i].getElementsByTagName('img')[0].classList.add('active-img');
          let echImg = sliders[i].getElementsByTagName('img');
          let slidImg = sliders[i].querySelector('img');
          // sliders[i][0].onclick = popImage;
          slidImg.onclick = popImage;
          imgLen[i].innerHTML = `1/${echImg.length}`;
          // console.log(slidImg)
      }

      let winX = this.innerWidth;
      let winY = this.innerWidth;

      // this.addEventListener('scroll', function(){
      //   alert(this.scrollY);
      // })

      // Create fireworks on click
      document.addEventListener('click', function(event) {
          const x = event.clientX;
          const y = event.clientY;
          new Firework(x, y);
      });

      //SKILLS PROGRESS SSTART here

      //instantiating object from class
      const Update = new Skill (['html', 100], ['css', 83], ['bootstrap', 65], ['javascript', 76], ['Python', 80], ['mysql', 55], ['django', 60], ['solving', 84, 'problems solving']);

            Update.html(); //HTML
            Update.css(); //css
            Update.boots(); //bootstrap
            Update.javascript(); //Javascript
            Update.python(); //php
            Update.mysql(); //MySQl
            Update.solving(); //solving
            Update.django(); //graphice
  }
