
   
   
   
   document.getElementById("top-toggle").addEventListener("click", function() {
      document.getElementById("top-links").classList.toggle("active");
    });

    // Toggle main nav menu
    document.getElementById("main-toggle").addEventListener("click", function() {
      document.getElementById("main-links").classList.toggle("active");
    });

    // Dropdown toggle (Explore)
    const exploreToggle = document.getElementById("explore-toggle");
    const exploreMenu = document.getElementById("explore-menu");
    const closeDropdown = document.getElementById("close-dropdown");

    exploreToggle.addEventListener("click", function(e) {
      e.preventDefault();
      exploreMenu.classList.toggle("active");
    });

    closeDropdown.addEventListener("click", function() {
      exploreMenu.classList.remove("active");
    });

  function previewPhoto(event, previewId) {
    const reader = new FileReader();
    reader.onload = function(){
      const output = document.getElementById(previewId);
      output.src = reader.result;
    };
    reader.readAsDataURL(event.target.files[0]);
  }



const ctx = document.getElementById('myChart').getContext('2d');

    // Plugin to draw vertical color bars
    const verticalBands = {
      id: 'verticalBands',
      beforeDraw(chart) {
        const {ctx, chartArea: {top, bottom}, scales: {x}} = chart;

        // Define vertical color ranges
        const bands = [
          {from: 0, to: 2, color: "rgba(173, 216, 230, 0.3)"}, // light blue
          {from: 2, to: 4, color: "rgba(144, 238, 144, 0.3)"}, // light green
          {from: 4, to: 6, color: "rgba(255, 228, 181, 0.3)"}, // light orange
          {from: 6, to: 8, color: "rgba(255, 182, 193, 0.3)"}  // light pink
        ];

        bands.forEach(band => {
          const start = x.getPixelForValue(band.from);
          const end = x.getPixelForValue(band.to);
          ctx.save();
          ctx.fillStyle = band.color;
          ctx.fillRect(start, top, end - start, bottom - top);
          ctx.restore();
        });
      }
    };


// Open modal
document.getElementById("faq-btn").addEventListener("click", function(e) {
  e.stopPropagation(); // stop bubbling
  document.getElementById("faq-modal").style.display = "flex";
});

// Close modal when clicking X
document.querySelector(".close-btn").addEventListener("click", function() {
  document.getElementById("faq-modal").style.display = "none";
});

// ✅ Close only when clicking outside the faq-content
document.getElementById("faq-modal").addEventListener("click", function(e) {
  if (e.target === this) {
    this.style.display = "none";
  }
});

// FAQ accordion toggle
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", function() {
    let answer = this.nextElementSibling;
    if (answer.style.display === "block") {
      answer.style.display = "none";
      this.querySelector("span").textContent = "+";
    } else {
      answer.style.display = "block";
      this.querySelector("span").textContent = "-";
    }
  });
});