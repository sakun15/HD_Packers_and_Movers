// ============================
// QUOTE MODAL
// ============================

const quoteBtn = document.getElementById("quoteBtn");
const quoteModal = document.getElementById("quoteModal");
const closeModal = document.querySelector(".close-modal");

if (quoteBtn && quoteModal && closeModal) {

    quoteBtn.addEventListener("click", () => {
        quoteModal.style.display = "flex";
    });

    closeModal.addEventListener("click", () => {
        quoteModal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === quoteModal) {
            quoteModal.style.display = "none";
        }
    });

}

// ============================
// QUOTE FORM SUBMISSION
// ============================

const form = document.querySelector(".quote-content form");

if (form) {

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const name = form.querySelectorAll("input")[0].value;
        const phone = form.querySelectorAll("input")[1].value;

        if (!/^\d{10}$/.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        const service = form.querySelector("select").value;
        const from = form.querySelectorAll("input")[2].value;
        const to = form.querySelectorAll("input")[3].value;
        const date = form.querySelectorAll("input")[4].value;
        const requirement = form.querySelector("textarea").value;

        const whatsappMessage =
`Hello HD Packers & Movers,

Name: ${name}
Phone: ${phone}
Service: ${service}
Moving From: ${from}
Moving To: ${to}
Move Date: ${date}
Other Requirement: ${requirement}

Please provide a quotation.`;

        const encodedMessage = encodeURIComponent(whatsappMessage);

        window.open(
            `https://wa.me/919301761199?text=${encodedMessage}`,
            "_blank"
        );

    });

}

// ============================
// TESTIMONIALS
// ============================

const reviews = [
{
name: "Brijesh Kashyap",
text: "They ensured proper packing and shifting of household goods without any issues. Well coordinated during transportation."
},
{
name: "Royal Brats",
text: "I love the punctuality and responsiveness of the HD Packers team. They handled every item with great care."
},
{
name: "Shivam Dixit",
text: "Overall good team. Response is very good. I have booked them 2 times for the best service."
},
{
name: "Hemant Shukla",
text: "Very professional team. Time bound service and excellent coordination throughout the move."
},
{
name: "Moteelal Barange",
text: "Excellent and prompt services. Happy to have their extended support."
},
{
name: "Tejaswini Ghuse",
text: "Very good service and they truly care about your belongings."
},
{
name: "Mahesh Mandwal",
text: "Best packing and moving service provider in Indore."
},
{
name: "Pramila Sharma",
text: "Very good services with experienced workers."
},
{
name: "Nazeeb Chishty",
text: "Good work and fast delivery."
},
{
name: "Sushil Ahuja",
text: "Excellent services."
}
];

const track = document.getElementById("testimonialTrack");

if (track) {

    reviews.forEach(review => {

        track.innerHTML += `
            <div class="testimonial-card">
                <div class="stars">★★★★★</div>
                <h3>${review.name}</h3>
                <p>${review.text}</p>
            </div>
        `;

    });

    /* duplicate reviews for infinite effect */

    reviews.forEach(review => {

        track.innerHTML += `
            <div class="testimonial-card">
                <div class="stars">★★★★★</div>
                <h3>${review.name}</h3>
                <p>${review.text}</p>
            </div>
        `;

    });

    let currentSlide = 0;

    setInterval(() => {

        currentSlide++;

        const card = document.querySelector(".testimonial-card");
        if (!card) return;

        const cardWidth = card.offsetWidth + 30;

        track.style.transform =
        `translateX(-${currentSlide * cardWidth}px)`;

        if(currentSlide >= reviews.length){

            setTimeout(() => {

                track.style.transition = "none";

                currentSlide = 0;

                track.style.transform = "translateX(0)";

                setTimeout(() => {
                    track.style.transition =
                    "transform .8s ease";
                },50);

            },800);

        }

    },4000);

}

// ============================
// WORK CAROUSEL
// ============================

const workCarousel =
document.querySelector(".work-carousel");

if (workCarousel) {

    setInterval(() => {

        workCarousel.scrollBy({
            left:420,
            behavior:"smooth"
        });

        if(
            workCarousel.scrollLeft +
            workCarousel.clientWidth >=
            workCarousel.scrollWidth - 10
        ){

            setTimeout(() => {

                workCarousel.scrollTo({
                    left:0,
                    behavior:"smooth"
                });

            },800);

        }

    },3000);

}