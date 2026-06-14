const abouttabs = document.querySelectorAll(".tab");
const aboutContent = document.querySelectorAll(".tab-content");

const experienceList = [
    {
        id: 1,
        date: "2020 – Present",
        position: "Social Media Growth Expert",
        company: "Independent Professional",
        details: "Specialized in accelerating social presence on Facebook and Instagram through organic growth and risk-free solutions"
    },
    {
        id: 2,
        date: "2021 – Present",
        position: "Reputation Management Specialist",
        company: "Independent Professional",
        details: "Specialized in building business trust across Google and Trustpilot by managing reviews and enhancing credibility"
    },
    {
        id: 3,
        date: "2022 – Present",
        position: "Business Ranking Specialist",
        company: "Independent Professional",
        details: "Specialized in improving Google Business rankings and visibility to ensure local businesses reach more customers"
    }
    ,
    {
        id: 4,
        date: "2023 – Present",
        position: "Platform Review Manager",
        company: "Independent Professional",
        details: "Specialized in managing authentic reviews on Yelp and TripAdvisor to boost business authority and rankings"
    },
    {
        id: 5,
        date: "2023 – Present",
        position: "Digital Growth Consultant",
        company: "Independent Professional",
        details: "Specialized in scaling YouTube and TikTok presence through high-retention strategies and organic subscriber growth"
    },
    {
        id: 6,
        date: "2024 – Present",
        position: "Digital Ads Manager",
        company: "Independent Professional",
        details: "Specialized in managing high-converting Google and Facebook Ads to drive traffic and maximize business ROI effectively"
    }
];

const educationList = [
    {
        id: 1,
        date: "2017 – 2020",
        degree: "Master of Social Science (MSS)",
        institution: "Dhaka University College",
        details: "This advanced degree helped me develop professional analytical thinking and problem-solving skills, which I apply to my digital career"
    },
    {
        id: 2,
        date: "2018 - 2019",
        degree: "Digital Growth & Reputation Management",
        institution: "Digi Learner",
        details: "Completed professional training in digital marketing strategies, business growth, and reputation management to deliver expert results to global clients"
    }
];

const renderExperience = () => {
    const experienceContainer = document.querySelector('.experience-list');
    if (!experienceContainer) return;

    experienceContainer.style.display = "flex";
    experienceContainer.style.flexDirection = "column";
    experienceContainer.style.gap = "25px";
    experienceContainer.style.maxHeight = "400px";
    experienceContainer.style.overflowY = "auto";
    experienceContainer.style.paddingRight = "15px";

    const experienceContent = experienceList.map((ele) => {
        return `
        <div class="experience-box" style="width: 100%; box-sizing: border-box;">
            <h4 style="margin: 0 0 10px 0; display: block;">${ele?.date}</h4>
            <h2 style="margin: 0 0 12px 0; display: block;">${ele?.position}</h2>
            <div class="company-name">
                <span></span>
                <p>${ele?.company}</p>
            </div>
            <p>${ele?.details}</p>
        </div>
        `;
    }).join("");

    experienceContainer.innerHTML = experienceContent;
};

const renderEducation = () => {
    const educationContainer = document.querySelector('.education-list');
    if (!educationContainer) return;

    educationContainer.style.display = "flex";
    educationContainer.style.flexDirection = "column";
    educationContainer.style.gap = "25px";
    educationContainer.style.maxHeight = "400px";
    educationContainer.style.overflowY = "auto";
    educationContainer.style.paddingRight = "15px";

    const educationContent = educationList.map((ele) => {
        return `
        <div class="experience-box" style="width: 100%; box-sizing: border-box;">
            <h4 style="margin: 0 0 10px 0; display: block;">${ele?.date}</h4>
            <h2 style="margin: 0 0 12px 0; display: block;">${ele?.degree}</h2>
            <div class="company-name">
                <span></span>
                <p>${ele?.institution}</p>
            </div>
            <p>${ele?.details}</p>
        </div>
        `;
    }).join("");

    educationContainer.innerHTML = educationContent;
};

document.addEventListener('DOMContentLoaded', () => {
    renderExperience();

    abouttabs.forEach((tab) => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();

            abouttabs.forEach((a) => {
                a.classList.remove('active');
            });

            tab.classList.add('active');

            const activeTab = tab.dataset.section;

            aboutContent.forEach((section) => {
                if (section.id === activeTab) {
                    section.classList.add('active');
                } else {
                    section.classList.remove('active');
                }
            });

            if (activeTab === "experience") renderExperience();
            else if (activeTab === "education") renderEducation();
            else if (activeTab === "skills") renderSkills();
            else if (activeTab === "about-me") renderAboutMe();
            else if (activeTab === "faq") renderFAQ();
        });
    });

    renderFAQ();
});

/* Helper functions to populate data */
function renderSkills() {
    const skills = document.querySelector(".skills-list");
    if (!skills) return;
    const skillsList = [
        { id: 1, name: "Google Maps", icon: "assets/img/google maps.png" },
        { id: 2, name: "Trip Advisor", icon: "assets/img/trip.png" },
        { id: 3, name: "Facebook Ads", icon: "assets/img/facebook.png" },
        { id: 4, name: "SEO Expert", icon: "assets/img/SEO.png" },
        { id: 5, name: "Google Ads", icon: "assets/img/ads.png" }
    ];
    skills.innerHTML = skillsList.map((ele) => `<div class="skills-box"><img src="${ele?.icon}" alt="${ele?.name}" loading="lazy" /></div>`).join("");
}

function renderAboutMe() {
    const myInfo = document.querySelector(".my-info");
    if (!myInfo) return;
    const myInfolist = [{ id: 1, key: "Name :", value: "Rokon" }, { id: 2, key: "Country :", value: "Bangladesh" }, { id: 3, key: "Industry :", value: "Review Expert" }, { id: 4, key: "Experience :", value: "5+ Years" }];
    myInfo.innerHTML = myInfolist.map((ele) => `<div class="info-box"><span>${ele.key}</span><span>${ele.value}</span></div>`).join("");
}

function renderFAQ() {
    const faqContainer = document.querySelector("#faq .faq-list");
    if (!faqContainer) return;

    const faqs = [
        { q: "Is your review management strategy safe?", a: "Absolutely. I use 100% organic and risk-free methods to build business trust." },
        { q: "What is your Review Management service?", a: "I help businesses strengthen their online reputation through strategic review management and customer engagement." },
        { q: "What is Bad Review & Comment Management?", a: "I help identify and report policy-violating reviews or comments through the appropriate platform procedures." },
        { q: "Which businesses can use this service?", a: "This service is ideal for local businesses, brands, agencies, and growing companies." },
        { q: "What does this Social Growth package include?", a: "Includes Facebook followers growth, Instagram followers growth, and YouTube video SEO optimization for better reach." },
        { q: "How will this package help my business?", a: "It increases Facebook and Instagram followers, improves YouTube video ranking, and boosts overall online visibility." },
        { q: "What is SEO and why is it important?", a: "SEO improves your website's visibility on search engines, helping potential customers find your business more easily." },
        { q: "What are the benefits of SEO services?", a: "SEO can increase organic traffic, improve search rankings, and generate more business opportunities online." },
        { q: "What advertising services do you offer?", a: "I provide Google Ads, Facebook Ads, social media advertising, and Google Business Profile promotion services." },
        { q: "How can paid advertising help my business?", a: "Paid ads increase visibility, attract targeted customers, and help generate more leads and sales." }
    ];

    faqContainer.innerHTML = faqs.map((faq) => `
        <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
                <span class="faq-question-text">${faq.q}</span>
                <i class="ph ph-caret-down" aria-hidden="true"></i>
            </button>
            <div class="faq-answer" role="region" aria-hidden="true">
                <p>${faq.a}</p>
            </div>
        </div>`).join("");

    if (!faqContainer.dataset.bound) {
        faqContainer.dataset.bound = "true";
        faqContainer.addEventListener("click", (e) => {
            const questionBtn = e.target.closest(".faq-question");
            if (!questionBtn) return;

            const item = questionBtn.closest(".faq-item");
            if (!item) return;

            const answer = item.querySelector(".faq-answer");
            const isActive = item.classList.contains("active");

            faqContainer.querySelectorAll(".faq-item").forEach((i) => {
                i.classList.remove("active");
                i.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
                i.querySelector(".faq-answer")?.setAttribute("aria-hidden", "true");
            });

            if (!isActive) {
                item.classList.add("active");
                questionBtn.setAttribute("aria-expanded", "true");
                answer?.setAttribute("aria-hidden", "false");
            }
        });
    }
}
