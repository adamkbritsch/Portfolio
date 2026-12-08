/*
 * A slide deck, one slide at a time.
 *
 * The slides are an ordinary list of pictures in the markup, so without JavaScript they sit
 * one under another and nothing is lost. This turns that list into a deck: one slide showing,
 * a previous and a next button, a count that a screen reader hears change, and the arrow keys
 * while focus is anywhere in it.
 *
 * Only the slide in view and the one after it are fetched, so the deck costs one picture on
 * load rather than seven, and the next slide is already there by the time anyone asks for it.
 */
(function () {
    "use strict";

    Array.prototype.forEach.call(document.querySelectorAll("[data-deck]"), function (deck) {
        var slides = deck.querySelectorAll(".deck__slide");
        var controls = deck.querySelector(".deck__controls");
        var prev = deck.querySelector(".deck__prev");
        var next = deck.querySelector(".deck__next");
        var count = deck.querySelector(".deck__count");
        var at = 0;

        if (slides.length < 2 || !controls) {
            return;
        }

        function fetch(i) {
            var img = slides[i] && slides[i].querySelector("img");

            if (img) {
                img.loading = "eager";
            }
        }

        function show(i) {
            at = Math.max(0, Math.min(slides.length - 1, i));

            Array.prototype.forEach.call(slides, function (slide, n) {
                slide.hidden = n !== at;
            });

            fetch(at);
            fetch(at + 1);
            prev.disabled = at === 0;
            next.disabled = at === slides.length - 1;
            count.textContent = "Slide " + (at + 1) + " of " + slides.length;
        }

        prev.addEventListener("click", function () {
            show(at - 1);
        });

        next.addEventListener("click", function () {
            show(at + 1);
        });

        deck.addEventListener("keydown", function (event) {
            if (event.key === "ArrowLeft") {
                show(at - 1);
                event.preventDefault();
            } else if (event.key === "ArrowRight") {
                show(at + 1);
                event.preventDefault();
            }
        });

        controls.hidden = false;
        deck.classList.add("deck--ready");
        show(0);
    });
})();
