// template_ylbwlyi  TEMP ID
// service_xtc77n9  SERV ID
// xVfuTcdlTdjZT-euo USER ID
let isModalOpen = false
let contrastToggle = false
const scaleFactor = 1 / 20

function toggleContrast(){
  contrastToggle = !contrastToggle
  if (contrastToggle) {
    document.body.classList += " dark-theme"
  }

  else {
    document.body.classList.remove ('dark-theme')
  }
}

function contact(event) {
  event.preventDefault();
   const loading = document.querySelector('.modal__overlay--loading')
  const success = document.querySelector('.modal__overlay--success')
  loading.classList += " modal__overlay--visible"

  emailjs
    .sendForm("service_xtc77n9", "template_ylbwlyi", event.target)
    .then(() => {
      
       loading.classList.remove('modal__overlay--visible')
    success.classList += " modal__overlay--visible"
    })
    .catch((error) => {
       loading.classList.remove('modal__overlay--visible')
       alert(
        "The email service is temporarily unavailable. Please contact me directly at tore.howe@outlook.com"
       )
    });
}

function toggleModal() {
  
  if (isModalOpen) {
    isModalOpen = false
    return document.body.classList.remove('modal--open')
  }
  isModalOpen = true
  document.body.classList.add('modal--open')
}

function moveBackground(event) {
  const shapes = document.querySelectorAll('.shape')
  const x = event.clientX  * scaleFactor
  const y = event.clientY  * scaleFactor

  for (let i = 0; i < shapes.length; ++i) {
    const isOdd = i % 2 !== 0;
    const boolInt = isOdd ? -1 : 1
    shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px)`
  }
}


