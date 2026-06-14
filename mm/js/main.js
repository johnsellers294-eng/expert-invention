const toggle = document.getElementById('menu-toggle');

if (toggle){
    toggle.addEventListener('change' , ()=>{
        document.body.classList.toggle('no-scroll' , toggle.checked);
    });
}

const words = [
    'Freelancer',
    'Review Expert',
    'Ads Manager',
    'SEO Expert',
    'Web Developer',
    'Graphic Design',
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingDelay = 100;
const erasingDelay = 100;
const nextWordDelay = 1000;

const type = () => {
    const typingText = document.getElementById('typing-span');
    if (!typingText) return;
    const currentWord = words[wordIndex];

    if(!isDeleting){
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if(charIndex === currentWord.length){
            isDeleting = true;
            setTimeout(type, nextWordDelay);
        }else{
            setTimeout(type, typingDelay);
        }
    }else{
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if(charIndex === 0){
            isDeleting = false;
            wordIndex = (wordIndex +1) % words.length;
            setTimeout(type, 500);
        }else{
            setTimeout(type, erasingDelay);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Typing Animation
    if (words && words.length > 0) type();

    // Navigation Logic
    const navLinks = document.querySelectorAll('.navlink');
    const tabs = document.querySelectorAll('.content');

    navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // 1. Remove active class from all links
            navLinks.forEach((l) => l.classList.remove('active'));
            // 2. Add active class to the clicked link
            link.classList.add('active');

            const tabName = link.dataset.tab;

            tabs.forEach((tab) => {
                if (tab.id === tabName) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });

            // Close mobile menu after navigation
            setTimeout(() => {
                if (toggle) {
                    toggle.checked = false;
                    document.body.classList.remove('no-scroll');
                }
            }, 100);
        });
    });
});


const serviceList = [
    { 
        id: 1, 
        icon: "ph ph-star", 
        text: "Reputation & Review Manager", 
        para: "Review Expert managing Google, Facebook, Yelp & Trustpilot reviews for business reputation and growth" 
    },
    { 
        id: 2, 
        icon: "ph ph-code", 
        text: "Full-Stack Developer", 
        para: "Transforming ideas into high-performing solutions through clean code & modern UI" 
    },
    { 
        id: 3, 
        icon: "ph ph-trend-up", 
        text: "SEO Expert", 
        para: "SEO Expert optimizing websites for higher rankings, traffic, and better online visibility" 
    },
    { 
        id: 4, 
        icon: "ph ph-facebook-logo", 
        text: "Social Media Growth Expert", 
        para: "Social Media Growth Expert increasing followers on Facebook, Instagram, TikTok, Twitter and YouTube" 
    },
    { 
        id: 5, 
        icon: "ph ph-trend-up", 
        text: "Ads Manager Expert", 
        para: "Strategic Ads Manager handling and optimizing Google Ads and online campaigns for better visibility" 
    },
    { 
        id: 6, 
        icon: "ph ph-youtube-logo", 
        text: "YouTube SEO Expert", 
        para: "Boosting YouTube video rankings, views, and channel growth with SEO‑driven optimization" 
    }
];

const renderServices = () => {
    const serviceGridElement = document.getElementById("service-grid");

    if (serviceGridElement) {
        const innerContent = serviceList.map((l) => {
            return `
            <div class="box" data-id="${l?.id}">
                <div class="head-icon">
                    <i class="${l?.icon}"></i>

                    <span><i class="ph ph-arrow-down-right"></i></span>
                </div>

                <h3>${l?.text}</h3>

                <span class="spacer"></span>

                <p>${l?.para}</p>

            </div>
           `;
        }).join("");

        serviceGridElement.innerHTML = innerContent;
    }
};

// This listener allows styl.js to work independently by detecting when the Service tab is clicked
document.addEventListener('click', (e) => {
    const navLink = e.target.closest('.navlink');
    if (navLink) {
        const tabName = navLink.dataset.tab;
        // We check for "service" to match the data-tab attribute in your HTML
        if (tabName === "service") {
            renderServices();
        }
    }
});