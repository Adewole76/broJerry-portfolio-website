const experienceContainer = document.querySelector('.experiences-container');
console.log(experienceContainer);
const arrayofRoles = [
    {
        image: '',
        CompanyName: 'Shanks media and software company limited',
        Role: 'Backend Developer',
        location: 'Lagos State Nigeria',
        RoleType: 'Hybrid-FullTime',
        Duration: 'Oct 2025-Present',
        Description:'Led  the backend  team , system  design and development of ShanksTix (An event and ticketing system),powering the ticketing ecosystem',
        Achievements: ['Security & Authentication', 'Api Development & Integration', 'Database Architecture & Optimization'],
        Technologies: ['javascript', 'Typescript', 'PostgreSQL', 'Docker',]
    },
    {
        image: '',
        CompanyName: 'DiverseLabs',
        Role: 'Intern',
        location: 'Nigeria',
        RoleType: 'Apprenticeship-Remote',
        Duration: 'Sep 2025-Dec 2025',
        Description:'At Diverse Labs, I worked on automation internships building AI-driven workflows using Zapier, Airtable, and Bubble. I connected AI agents to third-party tools, structured workflow data in Airtable, and built no-code interfaces in Bubble for client-facing tools. This experience sharpened my ability to design practical, reliable automation solutions in a fast-paced environment.',
        Achievements: ['built and launched Zapier/Bubble workflows that streamlined real client processes.'
    ,'automated repetitive tasks like lead management and CRM follow-ups, cutting down manual effort for client teams.',
    'organized and maintained data in Airtable to support reliable, scalable automation pipelines.'
    ],
        Technologies: ['Airtable', 'Zapier', 'Bubble' ]
    },
        {
        image: '',
        CompanyName: 'Side Quest',
        Role: 'Backend Developer',
        location: 'New York, United States',
        RoleType: 'Internship-Remoter',
        Duration: 'June 2025-Sep 2025',
        Description:`At Side Quest, I interned as a backend developer, contributing to systems powering quest tracking, completions, and the app's social feed. I worked on backend logic supporting features like streaks and location-based quest filtering, gaining hands-on experience building for a fast-growing consumer app.`,
        Achievements: ['contributed backend code for quest tracking, completions, and feed performance that reached real users.'
    , 'identified and resolved bugs/bottlenecks, improving API response times in high-traffic features.',
    'worked closely with frontend and product teams in an agile, fast-paced startup environment.'
        ],
        Technologies: ['Web Scraping', 'Software Documentation', 'Large Language Models', 'Postman Api']
    },
    {
        image: '',
        CompanyName: 'The Curve Africa',
        Role: 'Backend Development trainee',
        location: 'Lagos State Nigeria',
        RoleType: 'Apprenticeship',
        Duration: 'Sep 2023-Mar 2024',
        Description:'',
        Achievements: ['finished a 6-month, on-site software engineering program covering backend development fundamentals.',
    'applied backend concepts through hands-on projects and coding exercises as part of the curriculum.',
    ' worked alongside fellow trainees in a cohort-based, mentorship-driven learning environment.'
    ],
        Technologies: ['Software Documentation', 'Postman API', 'Web Development']
    }
]
const mappedArrayofRoles = arrayofRoles.map((role, index) => {
    return `<div class="experience">
    <header>
        <section>
          <img>
            <footer>
                <h1>${role.Role}</h1>
                <p>${role.CompanyName},${role.location}</p>
            </footer>
        </section>

        <div class="button-container">
        <button class="unhide-button">&darr;</button>
        <button class="hide-button hidden">&uarr;</button>
        </div>
    </header>
    <section class="experience-details hidden">
        <p>${role.Description}</p>

        <ul>
            ${role.Achievements.map(achievement =>{
                return `<li>${achievement}</li>`
            }).join("")}
        </ul>
        
        <footer>
            ${role.Technologies.map(tech => {
            return`<button class="technology">${tech}</button>`
            }).join("")}
        </footer>
    </section>
    </div>`;
  }).join('');
  experienceContainer.innerHTML = mappedArrayofRoles;
const hideButton = document.querySelectorAll('.hide-button')  
const unhideButton = document.querySelectorAll('.unhide-button');
const experienceDetails = document.querySelectorAll('.experience-details');

for(let i = 0; i < unhideButton.length; i++){
    unhideButton[i].addEventListener('click', function(){
      console.log(experienceDetails[i]);
      experienceDetails[i].classList.remove('hidden');
      hideButton[i].classList.remove('hidden');
      unhideButton[i].classList.add('hidden');

    })
}

for(let i = 0; i < hideButton.length; i++){
    hideButton[i].addEventListener('click', function(){
        experienceDetails[i].classList.add('hidden')
        hideButton[i].classList.add('hidden');
        unhideButton[i].classList.remove('hidden')
    })
}
  