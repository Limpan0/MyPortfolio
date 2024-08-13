function init() {
    loadProjects();
    stickyNav();
    marquee();
    // Add event listener on my call to action image to my linked in page
    linkedInCallToAction();
}

function linkedInCallToAction() {
    const linkedInCallToAction = document.getElementById('linkedInCallToAction');
    linkedInCallToAction.addEventListener('click', () => {
        window.open('HTTPS://www.linkedin.com/in/davidlindbergdev/', '_blank');
    });
}

function stickyNav() {
    const mySkills = document.getElementById('my-skills');
    const nav = document.querySelector('nav');
    const stopPosition = mySkills.offsetTop - 365; // Change this value to the pixel position where you want the nav to stop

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
    
    // Project data
    const projectList = document.getElementById('project-list');
    const projects = [
        {
            name: 'Burde',
            descriptionShort: "E-commerce website for Burde.com (German version)",
            description: 'I did my internship at Burde for 8 weeks and the main thing i was responsible for was to remake their e-commerce website for german customers. I remade the whole website and adjusted it for a higher convertion right. this included: Search enginge optimization, full responsive layout, call to action buttons and easy navigation. I worked with WordPress, HTML, CSS, and JavaScript. I also worked with the popular e-commerce plugin: WooCommerce.',
            skillsIcons: ['fab fa-html5 size', 'fab fa-css3-alt', 'fab fa-js', 'fab fa-wordpress'],
            skills: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
            image: 'portfolio-burde.jpg',
            link: 'https://burde.com/de',
            backgroundImg: 'greenblob5.png',
        },
        {
            name: 'Fastum',
            descriptionShort: 'Informational website for Fastum.se',
            description: 'For this project i helped Fastum to rebuild their whole website. I worked with WordPress, HTML, and CSS. The website is fully responsive and has a clean and modern design. I also helped Fastum with search engine optimization and made sure the website was fast and easy to navigate. Alot of their clients are older people so I made sure to make the most commonly used features extra available, such as "customer service" and "log in". The readability of all text is also very high.',
            skillsIcons: ['fab fa-html5 size', 'fab fa-css3-alt', 'fab fa-wordpress'],
            skills: ['HTML', 'CSS', 'WordPress'],
            image: 'portfolio-fastum.jpg',
            link: 'https://fastum.se/',
            backgroundImg: 'greenblob2.png',
        },
        {
            name: 'KonterStrajk',
            descriptionShort: '1vs1 arcade, shooter, multiplayer game',
            description: 'KonterStrajk was a project I created for a class called "Project course 2" at the Linnaeus University in Växjö Sweden. It is a 1vs1 arcade, shooter, multiplayer game. The game was built using HTML, CSS, JavaScript, Node.js, and Electron. The game is made for the Electron platform but can be played on the web aswell. The game is also built on top of "Rune SDK" which is a JavaScript game engine.',
            skillsIcons: ['fab fa-html5 size', 'fab fa-css3-alt', 'fab fa-js', 'fab fa-node', 'fa-solid fa-atom'],
            skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Electron'],
            image: 'konterstrajk.png',
            link: 'https://github.com/Limpan0/Konter-Strajk-Web/tree/main',
            backgroundImg: 'greenblob1.png',
        },
        {
            name: 'World IQ',
            descriptionShort: 'Quiz game where you can test your flag knowledge',
            description: 'World IQ is an electron application/game. You can choose a continent and then guess which country diffrent flags belong to. It uses "REST Countries" API and is also available for web (but its a little bit buggy on the web version). This was the first time i used electron and i learned a lot from this project.',
            skillsIcons: ['fab fa-html5 size', 'fab fa-css3-alt', 'fab fa-js', 'fab fa-node', 'fa-solid fa-atom'],
            skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Electron'],
            image: 'worldiq.png',
            link: 'https://worldiq.netlify.app/index.html',
            backgroundImg: 'greenblob3.png',
        },
    ];

    // Generate project cards
    projects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.classList.add('project-layout', 'pad1');
        projectCard.innerHTML = `
            <div class="fl-align-center fl-justify-start margin1 fl-gap-1 fl-dir-col vertical-align margin-top5">
                <h2>${project.name}</h2>

                <p>${project.descriptionShort}</p>
                <div class="skill-icons margin-bot-15px">
                    ${project.skillsIcons.map((icon, index) =>
                    `<i class="${icon}" title="${project.skills[index]}"></i>`).join('')}
                </div>

                
                
                <div>
                <p class="font-size12 ">${project.skills.map((icon, index) => `${icon}`).join(', ')}</p>
                </div>
                <div class="customCheckBoxHolder">
                    <input type="checkbox" id="cCB${index}" class="customCheckBoxInput">

                    <label for="cCB${index}" class="customCheckBoxWrapper">
                        <div class="customCheckBox">
                            <div class="inner">More Info</div>
                        </div>
                    </label>
    
                </div>
            </div>

            <div class="fl-align-center fl-justify-center">
                <img src="/assets/img/${project.image}">
            </div>
        `;
        projectCard.style.setProperty('--background-image', `url('/assets/img/${project.backgroundImg}')`);

        projectList.appendChild(projectCard);
        
        // add event listener to project image to open project link
        const projectImage = projectCard.querySelector('img');
        projectImage.addEventListener('click', () => {
            window.open(project.link, '_blank');
        });

        // Add event listener to checkbox for more info section
        const customCheckBoxInput = projectCard.querySelector('.customCheckBoxInput');
        customCheckBoxInput.addEventListener('change', (event) => {
            const isChecked = event.target.checked;
            let moreInfoDiv = projectCard.querySelector('.dynamic-moreInfoDiv');

            if (isChecked) {
                if (!moreInfoDiv) {
                    moreInfoDiv = document.createElement('div');
                    moreInfoDiv.classList.add('dynamic-moreInfoDiv');
                    let textElem = document.createElement('p');
                    textElem.innerHTML = project.description + `<br><br><a href="${project.link}" class="font-size20  text-underline" target="_blank">Link to project</a>`;
                    moreInfoDiv.appendChild(textElem);
                    projectCard.appendChild(moreInfoDiv);
                }
            } else {
                if (moreInfoDiv) {
                    projectCard.removeChild(moreInfoDiv);
                }
            }
        });
    });
};



function marquee() {
    const root = document.documentElement;
    const marqueeElementsDisplayed = getComputedStyle(root).getPropertyValue("--marquee-elements-displayed");
    const marqueeContent = document.querySelector("ul.marquee-content");

    root.style.setProperty("--marquee-elements", marqueeContent.children.length);

    for (let i = 0; i < marqueeElementsDisplayed; i++) {
        marqueeContent.appendChild(marqueeContent.children[i].cloneNode(true));
    };
}


window.onload = init;
