let userNames = ['abdurahmon', 'umar', 'ali', 'usmon', 'zohirshox']
let students = []
let chujoy = []

let btn = document.querySelector('button')
let input = document.querySelector('input')

btn.addEventListener('click', () => {
  if (userNames.includes(input.value)) {
    alert('Yest v spiske')
    students.push(input.value)
  } else {
    alert('Net v spiske')
    chujoy.push(input.value)
  }

  input.value = ''
})
