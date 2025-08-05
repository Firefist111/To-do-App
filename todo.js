let container = document.querySelector('.container')
let addBtn = document.querySelector('.addBtn')
let enterTask = document.querySelector('#enterTask')
let content = document.querySelector('.content')

let api = 'https://688790b0071f195ca981495c.mockapi.io/api/v1/Task'

async function fetchdata() {
  let response = await fetch(api)
  let data = await response.json()
  content.innerHTML = ''

  data.forEach((obj) => {
    let elem = document.createElement('div')
    elem.className = 'task'
    elem.innerHTML = `
      <h3 class="text">${obj.text}</h3>
      <input id="editInput" type="text" placeholder="Enter a new task">
      <div class="btn">
        <button class="cancelBtn">X</button>
        <button class="editBtn">Edit</button>
        <button class="saveBtn">Save</button>
      </div>
    `

    let text = elem.querySelector('.text')
    let editBtn = elem.querySelector('.editBtn')
    let saveBtn = elem.querySelector('.saveBtn')
    let cancelBtn = elem.querySelector('.cancelBtn')
    let editInput = elem.querySelector('#editInput')

    // Hide edit input initially
    editInput.style.display = 'none'
    saveBtn.style.display = 'none'

    saveBtn.addEventListener('click',async () => {
      let response = await putData(obj.id, editInput.value)
      if(response.status===200){
        fetchdata()
      }
      editInput.style.display = 'none'
      editBtn.style.display = 'inline'
      saveBtn.style.display = 'none'
      text.style.display = 'inline'
      
    })

    editBtn.addEventListener('click', () => {
      editInput.style.display = 'flex'
      editInput.value = obj.text
      editBtn.style.display = 'none'
      saveBtn.style.display = 'inline'
      text.style.display = 'none'
    })

    cancelBtn.addEventListener('click', () => {
      deleteData(obj.id)
    })

    content.prepend(elem)
  })
}

fetchdata()

addBtn.addEventListener('click', () => {
  if (enterTask.value === '') return
  postData()
  enterTask.value = ''
})

async function postData() {
  let objData = { text: enterTask.value }

  let response = await fetch(api, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(objData),
  })
  if (response.status === 201) {
    fetchdata()
  }
}

async function deleteData(id) {
  let response = await fetch(`${api}/${id}`, { method: 'DELETE' })
  if (response.status === 200) {
    fetchdata()
  }
}

async function putData(id, value) {
  let response = await fetch(`${api}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: value }),
  })
  return response
}

