function init() {
    loadProjects();
    stickyNav();
    marquee();
}

function stickyNav() {
    const mySkills = document.getElementById('my-skills');
    const nav = document.querySelector('nav');
    const stopPosition = mySkills.offsetTop - 317; // Change this value to the pixel position where you want the nav to stop

    window.addEventListener('scroll', () => {
        if (window.scrollY >= stopPosition - 80) {
            nav.style.position = 'absolute';
            nav.style.top = `${stopPosition}px`;
        } else {
            nav.style.position = 'sticky';
            nav.style.top = '10vh';
        }
    });
}

function loadProjects() {
    const projectList = document.getElementById('project-list');
    const projects = [
        {
            name: 'KonterStrajk',
            descriptionShort: '1vs1 arcade, shooter, multiplayer game',
            description: 'This is a description of project 1 ',
            skillsIcons: ['fab fa-html5 size', 'fab fa-css3-alt', 'fab fa-js', 'fab fa-node', 'fa-solid fa-atom'],
            skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Electron'],
            image: 'konterstrajk.png',
            link: '',
            backgroundImg: 'greenblob1.png',
        },
        {
            name: 'World IQ',
            descriptionShort: 'Quiz game where you can test your knowledge about countries flags',
            description: 'Game built for electron, uses API and is available for web',
            skillsIcons: ['fab fa-html5 size', 'fab fa-css3-alt', 'fab fa-js', 'fab fa-node', 'fa-solid fa-atom'],
            skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Electron'],
            image: 'worldiq.png',
            link: '',
            backgroundImg: 'greenblob3.png',
        },
        {
            name: 'Burde',
            descriptionShort: "E-commerce website for Burde.com (German version)",
            description: 'Game built for electron, uses API and is available for web',
            skillsIcons: ['fab fa-html5 size', 'fab fa-css3-alt', 'fab fa-js', 'fab fa-wordpress'],
            skills: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
            image: 'portfolio-burde.jpg',
            link: '',
            backgroundImg: 'greenblob5.png',
        },
        {
            name: 'Fastum',
            descriptionShort: 'Informational website for Fastum.se',
            description: 'Game built for electron, uses API and is available for web',
            skillsIcons: ['fab fa-html5 size', 'fab fa-css3-alt', 'fab fa-wordpress'],
            skills: ['HTML', 'CSS', 'WordPress'],
            image: 'portfolio-fastum.jpg',
            link: '',
            backgroundImg: 'greenblob2.png',
        },
    ];
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.classList.add('project-layout', 'pad1');
        projectCard.innerHTML = `
            <div class="fl-align-center fl-justify-start margin1 fl-gap-1 fl-dir-col vertical-align margin-top10">
                <h2>${project.name}</h2>
                <p>${project.descriptionShort}</p>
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
};

function marquee() {
    const root = document.documentElement;
    const marqueeElementsDisplayed = getComputedStyle(root).getPropertyValue("--marquee-elements-displayed");
    const marqueeContent = document.querySelector("ul.marquee-content");

    root.style.setProperty("--marquee-elements", marqueeContent.children.length);
    console.log(marqueeContent.children.length);

    for (let i = 0; i < marqueeElementsDisplayed; i++) {
        marqueeContent.appendChild(marqueeContent.children[i].cloneNode(true));
    };
}


window.onload = init;
