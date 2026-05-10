const faqs = [
    {
        q: "Are you available for emergency tree services?",
        a: "Yes, Quality Tree Experts provides 24/7 emergency response for fallen trees and storm damage across Valdosta."
    },
    {
        q: "Do you offer free estimates for tree removal?",
        a: "We offer professional on-site evaluations and free estimates for all our tree care services."
    },
    {
        q: "Is your team background checked?",
        a: "Every member of our crew undergoes thorough background checks to ensure your safety and peace of mind."
    },
    {
        q: "How much experience does Quality Tree Experts have?",
        a: "We have served the Valdosta community for over 7 years with a commitment to excellence and safety."
    },
    {
        q: "What areas do you serve besides Valdosta?",
        a: "We serve several surrounding counties including Lowndes, Colquitt, Thomas, Cook, and Tift."
    }
];

document.getElementById('faq-root').innerHTML = `
<div class="faq-container">
    ${faqs.map(f => `
        <div class="faq-item">
            <h4>${f.q}</h4>
            <p>${f.a}</p>
        </div>
    `).join('')}
</div>
`;
