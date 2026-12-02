const menuLabels = {
  Writing: {
    "writing-1.html": "Brexit and the Border",
    "writing-2.html": "Shell Disk with Resurrection of Christ",
    "writing-3.html": "Sports Betting and Personal Effects",
    "writing-4.html": "Meta Quits Fact-Checking",
    "writing-5.html": "UNESCO and Urban Memory",
    "writing-6.html": "Pluralistic Ignorance and Perceived Dissent",
    "writing-7.html": "Is Originality Useful?"
  },
  Design: {
    "design-1.html": "Sculpture Portfolio",
    "design-2.html": "Jewelry Design & Metalsmithing"
  },
  Photography: {
    "photo-1.html": "Some Film"
  },
  Editorial: {
    "editorial-1.html": "Ephemera Spring 2026"
  },
  "Museum work": {
    "museum-1.html": "Space for Dialogue Brochure",
    "museum-2.html": "Space for Dialogue Live Talk"
  }
};

function syncMenuLabels() {
  document.querySelectorAll(".pdf-menu details").forEach((detail) => {
    const heading = detail.querySelector("summary h2")?.textContent.trim();
    const labels = menuLabels[heading];
    if (!labels) return;

    const list = detail.querySelector("ol");
    if (!list) return;

    list.replaceChildren();

    Object.entries(labels).forEach(([target, label]) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = target;
      link.textContent = label;
      item.appendChild(link);
      list.appendChild(item);
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", syncMenuLabels);
} else {
  syncMenuLabels();
}
