const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('#nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));document.querySelector('#year').textContent=new Date().getFullYear();

/* CONTACT FORM — opens the visitor's email application */
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    const subjectInput = document.getElementById("contactSubject");

    document.querySelectorAll(".topic-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
            document.querySelectorAll(".topic-chip").forEach((item) => item.classList.remove("active"));
            chip.classList.add("active");
            subjectInput.value = chip.dataset.subject || "";
        });
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);
        const name = formData.get("name").trim();
        const email = formData.get("email").trim();
        const subject = (formData.get("subject") || "Portfolio Contact Message").trim();
        const message = formData.get("message").trim();

        const body = `Name: ${name}\\nEmail: ${email}\\n\\nMessage:\\n${message}`;
        const mailto = `mailto:kalananethmina852@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
    });
}
