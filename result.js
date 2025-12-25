// 1. Define the JSON Data (Cleaned Summary Data)
const summaryData = [
    {
        "category": "Reaction",
        "score": 80,
        "icon": "./assets/images/icon-reaction.svg",
    },
    {
        "category": "Memory",
        "score": 92,
        "icon": "./assets/images/icon-memory.svg",
    },
    {
        "category": "Verbal",
        "score": 61,
        "icon": "./assets/images/icon-verbal.svg",
    },
    {
        "category": "Visual",
        "score": 72,
        "icon": "./assets/images/icon-visual.svg",
    }
];

// 2. Define the Mapping of Category to CSS Classes and Emojis
const categoryMap = {
    "Reaction": {
        emoji: '⚡',
        bgColorClass: 'item-red-bg',
        lightColorClass: 'text-red-light',
        darkColorClass: 'text-red-dark'
    },
    "Memory": {
        emoji: '🧠',
        bgColorClass: 'item-yellow-bg',
        lightColorClass: 'text-yellow-light',
        darkColorClass: 'text-yellow-dark'
    },
    "Verbal": {
        emoji: '💬',
        bgColorClass: 'item-green-bg',
        lightColorClass: 'text-green-light',
        darkColorClass: 'text-green-dark'
    },
    "Visual": {
        emoji: '👁️',
        bgColorClass: 'item-blue-bg',
        lightColorClass: 'text-blue-light',
        darkColorClass: 'text-blue-dark'
    }
};

// 3. Get the container element
const container = document.getElementById('summary-items-container');

// 4. Loop through the data and create the UI elements
summaryData.forEach(item => {
    // Get the specific styling and emoji based on the category
    const map = categoryMap[item.category];

    // Create the main item element
    const itemDiv = document.createElement('div');
    // Use the standard CSS class and the dynamically retrieved background color class
    itemDiv.className = `summary-item ${map.bgColorClass}`;

    // Use template literals to construct the HTML structure
    itemDiv.innerHTML = `
        <div class="item-catergory-group" >
            <span class="${map.lightColorClass}" >${map.emoji}</span>
            
            <span class="${map.darkColorClass}" >${item.category}</span>
        </div>

        <p class="item-score" >${item.score} <span class="item-score-out-of" > / 100</span> </p>
    `

    // Append the new element to the container
    container.appendChild(itemDiv);
});