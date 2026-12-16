
const classes = [
  { id: 1, name: "Morning HIIT", trainer: "Wanjiru", day: "Monday", time: "06:30", slots: 12, booked: 10 },
  { id: 2, name: "Yoga", trainer: "Otieno", day: "Tuesday", time: "18:00", slots: 15, booked: 15 },
  { id: 3, name: "Spin", trainer: "Akinyi", day: "Wednesday", time: "07:00", slots: 10, booked: 4 },
  { id: 4, name: "Boxing", trainer: "Kiptoo", day: "Thursday", time: "17:30", slots: 8, booked: 7 },
  { id: 5, name: "Zumba", trainer: "Njeri", day: "Friday", time: "18:30", slots: 20, booked: 12 },
  { id: 6, name: "Strength", trainer: "Mutua", day: "Saturday", time: "09:00", slots: 10, booked: 10 },
];

console.log("initial classes:", classes);

const classesEl = document.getElementById("classes");
const summaryEl = document.getElementById("summary");

console.log("html elements selected:", classesEl, summaryEl);


function render() {

    console.log("rendering classes...");

    const day = document.getElementById("container1").value;
    console.log("selected day:", day);

    const visible = day === "all"
        ? classes
        : classes.filter(c => c.day.toLowerCase() === day);

    console.log("visible classes:", visible);

    classesEl.textContent = "";
}
    for (const c of visible) {

        console.log("displaying class:", c.name);

        const remaining = c.slots - c.booked;
        const isFull = remaining === 0;

        console.log("remaining slots:", remaining, "is full:", isFull);

        const card = document.createElement("div");
        card.className = "card";

        if (isFull) {
            card.classList.add("full");
            console.log(c.name, "is fully booked.");
        }

        const title = document.createElement("h3");
        title.textContent = `${c.name} - ${c.day} ${c.time} (${c.trainer})`;

        const slotsText = document.createElement("p");
        slotsText.textContent = isFull
            ? "Fully booked"
            : `${remaining} slots left`;

        const track = document.createElement("div");
        track.className = "progress-track";

        const fill = document.createElement("div");
        fill.className = "progress-fill";
        fill.style.width = (c.booked / c.slots) * 100 + "%";

        track.append(fill);

        console.log("Booking progress:", fill.style.width);

        const btn = document.createElement("button");
        btn.textContent = "Book";
        btn.disabled = isFull;

        btn.addEventListener("click", () => {

            console.log("Booking clicked:", c.name);

            if (c.booked >= c.slots) {
                console.log("Booking failed: class is full.");
                return;
            }

            c.booked += 1;

            console.log("Updated bookings:", c.booked);
            console.log("Remaining slots:", c.slots - c.booked);

            render();
        });

        card.append(title, slotsText, track, btn);
        classesEl.append(card);
    }

    const totalFree = visible.reduce(
        (sum, c) => sum + (c.slots - c.booked),
        0
    );

    summaryEl.textContent =
        `Showing ${visible.length} classes - free slots: ${totalFree}`;

    console.log("summary Updated:", totalFree);