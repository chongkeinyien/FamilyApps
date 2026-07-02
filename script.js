class Family{
  constructor(name,age,gender){
    this.name=name;
    this.age=age;
    this.gender=gender
  }
}

let familyMembers = []


function Add_in(){
  const nameInput = document.getElementById("name")  
  const genderInput = document.getElementById("gender")
  const ageInput = document.getElementById("age")
  const age = parseInt(ageInput.value)
  const name = nameInput.value
  const gender = genderInput.value
  const newFamilyMember = new Family(name,age,gender)
  familyMembers.push(newFamilyMember)
  showFamilyMembers()
}

function showFamilyMembers(){
  const familyList = document.getElementById("familyMembers").tBodies[0]
  familyList.innerHTML = ''
  for (const familyMember of familyMembers){
    const row = document.createElement("tr")
    const index = familyMembers.indexOf(familyMember)
    row.innerHTML=`
    <td>${familyMember.name}</td>
    <td id="age">${familyMember.age}</td>
    <td>${familyMember.gender}</td>
    <td><button onclick="addAge(${index})">Add Age</button> <button onclick="changeName(${index})">Change Name</button></td>
    `
    familyList.append(row)
  }
}

function addAge(y){
  familyMembers[y].age+=1
  showFamilyMembers()
}

function changeName(x){
  const newName = prompt("Enter new name: ")
  familyMembers[x].name = newName
  showFamilyMembers()
}