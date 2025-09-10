function addTech() {

    const techList = document.getElementById('tech-list');

    const newTech = prompt('Enter a new tech trend:');

    if (newTech) {

        const li = document.createElement('li');

        li.textContent = newTech;

        techList.appendChild(li);

    }

}