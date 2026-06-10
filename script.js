const events = [
    {
        name: "Web Development Workshop",
        date: "2026-06-25",
        description: "Learn modern web development."
    },
    {
        name: "Tech Conference",
        date: "2026-07-10",
        description: "Annual technology conference."
    },
    {
        name: "Past Seminar",
        date: "2025-01-15",
        description: "An old seminar event."
    }
];

const eventsContainer = document.getElementById("eventsContainer");
const eventForm = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

function renderEvents(eventList = events) {

    eventsContainer.innerHTML = "";

    eventList.forEach((event, index) => {

        const card = document.createElement("div");

        const today = new Date();
        const eventDate = new Date(event.date);

        card.classList.add("event-card");

        if(eventDate < today){
            card.classList.add("past-event");
        }
        else{
            card.classList.add("upcoming-event");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button class="delete-btn" onclick="deleteEvent(${index})">
                Delete
            </button>
        `;

        eventsContainer.appendChild(card);
    });
}

function deleteEvent(index){
    events.splice(index,1);
    renderEvents();
}

eventForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value.trim();

    if(!name || !date || !description){
        warning.textContent = "All fields are required!";
        return;
    }

    warning.textContent = "";

    events.push({
        name,
        date,
        description
    });

    events.sort((a,b) => new Date(a.date) - new Date(b.date));

    renderEvents();

    eventForm.reset();
});

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    const filteredEvents = events.filter(event =>
        event.name.toLowerCase().includes(value) ||
        event.date.includes(value)
    );

    renderEvents(filteredEvents);
});

events.sort((a,b) => new Date(a.date) - new Date(b.date));

renderEvents();