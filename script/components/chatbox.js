(function () {
  window.Components = window.Components || {};

  window.Components.chatbox = {
    render(container, section) {
      const div = document.createElement("div");
      div.className = "section section-chatbox";
      div.innerHTML = `
        <div class="text-box">
          <p class="hbd-chatbox"></p>
          <p class="fake-btn">${section.buttonText || "Send"}</p>
        </div>
      `;
      // Split message into individual character spans for typing animation
      const chatbox = div.querySelector(".hbd-chatbox");
      const msg = section.message || "Happy Birthday!";
      chatbox.innerHTML = msg
        .split("")
        .map((ch) => `<span>${ch}</span>`)
        .join("");

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const spans = el.querySelectorAll(".hbd-chatbox span");
      const btn = el.querySelector(".fake-btn");
      const textBox = el.querySelector(".text-box");

      // Reset button state when timeline reaches/restarts this section
      tl.call(() => {
        btn.classList.remove("sent");
        gsap.set(btn, { scale: 1, backgroundColor: "" });
      });

      tl.from(textBox, {
        duration: 0.7, scale: 0.2, opacity: 0,
      })
      .from(btn, {
        duration: 0.3, scale: 0.2, opacity: 0,
      })
      .to(spans, {
        duration: 1.5, visibility: "visible", stagger: 0.05,
      });

      // Pause the timeline to wait for user interaction
      tl.addPause();

      // Register click listener once
      if (!btn.dataset.listenerAdded) {
        btn.dataset.listenerAdded = "true";
        btn.addEventListener("click", () => {
          if (btn.classList.contains("sent")) return;
          btn.classList.add("sent");

          // Button click feedback animation
          gsap.to(btn, {
            duration: 0.1,
            scale: 0.95,
            yoyo: true,
            repeat: 1,
            onComplete: () => {
              tl.play();
            }
          });
        });
      }

      // Action sequence once play() is resumed
      tl.to(btn, {
        duration: 0.2, backgroundColor: "rgb(127, 206, 248)",
      })
      .to(textBox, {
        duration: 0.5, scale: 0.2, opacity: 0, y: -150,
      }, "+=0.2");
    },
  };
})();
