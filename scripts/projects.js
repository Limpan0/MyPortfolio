function init() {

    loadProjects();
}

function loadProjects() {
    const projectList = document.getElementById('project-list');
    const projects = [
        {
            name: 'KonterStrajk',
            description: 'This is a description of project 1',
            skillsIcons: ['fab fa-html5 size', 'fab fa-css3-alt', 'fab fa-js', 'fab fa-node'],
            skills: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
            image: 'konterstrajk.png',
            link: '',
            backgroundImg: 'greenblob1.png',
        },
        {
            name: 'World IQ',
            description: 'Game built for electron, uses API and is available for web',
            skillsIcons: ['fab fa-html5 size', 'fab fa-css3-alt', 'fab fa-js', 'fab fa-node'],
            skills: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
            image: 'worldiq.png',
            link: '',
            backgroundImg: 'greenblob3.png',
        },
    ];
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.classList.add('project-layout', 'pad1');
        projectCard.innerHTML = `
            <div class="fl-align-center fl-justify-start margin1 fl-gap-1 fl-dir-col vertical-align margin-top10">
                <h2>${project.name}</h2>

                <p class="text-center text-underline margin-bot1">
                    <a href="${project.link}"><span class="word-highlight"> Click for more info</span></a>
                </p>
            
                <div class="skill-icons">
                    ${project.skillsIcons.map((icon, index) => 
                        `<i class="${icon}" title="${project.skills[index]}"></i>`).join('')}
                </div>
            
                <div>
                    <p class="font-size12">${project.skills.map((icon, index) => `${icon}`).join(', ')}</p>
                </div>
            </div>

            <div class="fl-align-center fl-justify-center">
                <img src="/assets/img/${project.image}">
            </div>
        `;
        projectCard.style.setProperty('--background-image', `url('/assets/img/${project.backgroundImg}')`);

        projectList.appendChild(projectCard);
    });
}



window.onload = init;
