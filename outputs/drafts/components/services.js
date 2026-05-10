const services = [
    {
        title: "Tree Removal",
        desc: "Safe and efficient removal of hazardous or unwanted trees by our certified team.",
        img: "../../tree_removal_service_1778378625389.png"
    },
    {
        title: "Professional Pruning",
        desc: "Precision cutting to enhance the health, safety, and beauty of your valuable trees.",
        img: "../../hero_tree_service_1778378610842.png"
    },
    {
        title: "Stump Grinding",
        desc: "Complete removal of unsightly stumps to restore your landscape and prevent pests.",
        img: "../../stump_grinding_service_1778378642721.png"
    }
];

document.getElementById('services-root').innerHTML = `
<div class="services-grid">
    ${services.map(s => `
        <div class="service-card">
            <img src="${s.img}" alt="${s.title}" class="service-img">
            <div class="service-info">
                <h3>${s.title}</h3>
                <p>${s.desc}</p>
                <a href="tel:2292352263" style="color: var(--primary); text-decoration: none; font-weight: 600; margin-top: 15px; display: inline-block;">Learn More →</a>
            </div>
        </div>
    `).join('')}
</div>
`;
