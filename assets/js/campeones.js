// los campeones son los personajes que van a peliar
class Champions {
constructor(name, damage, criticalLuck, criticalMultiplier, hp) {
this.name = name
this.damage = damage
this.criticalLuck = criticalLuck
this.criticalMultiplier = criticalMultiplier
this.hp = hp
this.isAlive = true
}

attack(target) {
if (!this.isAlive || !target.isAlive) return false;

let finalDamage = this.damage
const isCritical = Math.random() < this.criticalLuck;

if (isCritical) {
finalDamage = Math.round(this.damage * this.criticalMultiplier)
}

target.recieveDamage(finalDamage)

return { finalDamage, isCritical } // {finalDamage: 10, isCritical: true}
}

recieveDamage(damage) {
if (!this.isAlive) return false

this.hp -= damage

if (this.hp <= 0) {
this.hp = 0
this.isAlive = false
}

console.log(damage, this.hp, this.name)
}
}
//elementos del DOM(el arbolito)
const btnAttack1 = document.getElementById('btn1')
const btnAttack2 = document.getElementById('btn2')
const champ1Name = document.getElementById("nombre1")
const champ2Name = document.getElementById("nombre2")
const vida2 = document.getElementById("vida2")
const vida1 = document.getElementById("vida1")

const barra1= document.getElementById("barra1")
const barra2 = document.getElementById("barra2")

const champ1 = new Champions("Pancho", 20, 0.1, 1.5, 10000)
const champ2 = new Champions("Huachimingo", 21, 0.2, 1.6, 9000)

vida1.textContent = champ1.hp
vida2.textContent = champ2.hp

barra1.value = champ1.hp
barra2.value = champ2.hp

champ1Name.textContent = champ1.name
champ2Name.textContent = champ2.name

btnAttack1.addEventListener('click', () => {
champ1.attack(champ2)

vida2.textContent = champ2.hp

barra2.value = champ2.hp



})

btnAttack2.addEventListener('click', () => {
champ2.attack(champ1)
vida1.textContent = champ1.hp
barra1.value = champ1.hp
})




