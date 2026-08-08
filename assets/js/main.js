(function ($) {
  'use strict';

  var windowOn = $(window);

  if (typeof gsap !== 'undefined') {
    let tl = gsap.timeline();
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

    if ($('#smooth-wrapper').length && $('#smooth-content').length) {
      ScrollSmoother.create({
        smooth: 0.35,
        effects: true,
        smoothTouch: 0.15,
        ignoreMobileResize: true,
      });
    }
  }


  gsap.registerPlugin(SplitText)
  let split = SplitText.create(".split", {
    type: "words, chars"
  });

  gsap.from(split.chars, {
    duration: 1,
    y: 100, // animate from 100px below
    autoAlpha: 0, // fade in from opacity: 0 and visibility: hidden
    stagger: 0.05 // 0.05 seconds between each
  });



  if (typeof gsap !== 'undefined' && typeof SplitText !== 'undefined' && $('.at-char-animation').length > 0) {
    let char_come = gsap.utils.toArray('.at-char-animation');
    char_come.forEach((splitTextLine) => {
      if (!splitTextLine) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: splitTextLine,
          start: 'top 90%',
          end: 'bottom 60%',
          scrub: false,
          markers: false,
          toggleActions: 'play none none none',
        },
      });
      const itemSplitted = new SplitText(splitTextLine, {
        type: 'chars, words'
      });
      if (!itemSplitted || !itemSplitted.chars || itemSplitted.chars.length === 0) return;

      gsap.set(splitTextLine, {
        perspective: 300
      });
      itemSplitted.split({
        type: 'chars, words'
      });
      tl.from(itemSplitted.chars, {
        duration: 1,
        delay: 0.5,
        x: 100,
        autoAlpha: 0,
        stagger: 0.05,
      });
    });
  }

  if ($('.reveal-text').length) {
    var textheading = $('.reveal-text');

    if (textheading.length === 0) return;
    gsap.registerPlugin(SplitText);
    textheading.each(function (index, el) {
      el.split = new SplitText(el, {
        type: 'lines,words,chars',
        linesClass: 'split-line',
      });

      if (el.split && el.split.chars && el.split.chars.length > 0) {
        if ($(el).hasClass('reveal-text')) {
          gsap.set(el.split.chars, {
            opacity: 0.4,
            x: '-7',
          });
        }
        el.anim = gsap.to(el.split.chars, {
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'top 20%',
            markers: false,
            scrub: 1,
          },

          x: '0',
          y: '0',
          opacity: 1,
          duration: 0.7,
          stagger: 0.2,
        });
      }
    });
  }





  if (document.querySelectorAll(".moving-brand").length > 0) {
    gsap.matchMedia().add("(min-width: 1200px)", () => {
      gsap.utils.toArray('.moving-brand').forEach((section, index) => {
        const w = section.querySelector('.wrapper-brand');
        const [x, xEnd] = (index % 2) ? [(section.offsetWidth - w.scrollWidth), 0] : [0, section.offsetWidth - w.scrollWidth];
        gsap.fromTo(w, {
          x
        }, {
          x: xEnd,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            scrub: 0.5,
            start: "20% bottom",
            end: "80% 30%",
          }
        });
      });
    });
  }
  // service area animation 
  if (document.querySelectorAll(".service-area").length > 0) {
    gsap.matchMedia().add("(min-width: 1200px)", () => {
      const tl = gsap.timeline();

      tl.to(".services-wrapper-1 .service-box-1", {
        x: 0,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: ".services-wrapper-box",
          start: "top top",
          end: "+=50%",
          toggleActions: "play complete play reverse",
          pin: true,
          scrub: 0,
        }
      });

      tl.to(".add-shape-wrapper", {
        transform: "translate(0, 0)",
        ease: "none",
        scrollTrigger: {
          trigger: ".add",
          start: "top top",
          end: "center top",
          scrub: true,
          // markers: true,
        }
      });

      tl.to(".add-shape", {
        transform: "scale(900)",
        ease: "power2.in",
        scrollTrigger: {
          trigger: ".add",
          start: "center top",
          end: "bottom -=100%",
          pin: ".service-area",
          scrub: 0,
          // markers: true,
        }
      });
      tl.to(".text-shape", {
        autoAlpha: 1,
        scale: 1,
        ease: "none",
        duration: 5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".add",
          start: "center center",
          end: "+=200",
          pin: ".add-shape-wrapper",
          scrub: 2,
          // markers: true,
          onEnter: () => {
            document
              .querySelector(".add-shape-wrapper")
              .classList.add("bg-shade");
          },
          onLeaveBack: () => {
            document
              .querySelector(".add-shape-wrapper")
              .classList.remove("bg-shade");
          }
        }
      });
    });
  }



  if (typeof gsap !== 'undefined') {
    const aboutSvg = document.querySelectorAll('.at-about-svg-wrap');
    aboutSvg.forEach((svg) => {
      if (!svg) return;
      const svgLeft = svg.querySelector('svg:nth-child(1)');
      const svgCenter = svg.querySelector('svg:nth-child(2)');
      const svgRight = svg.querySelector('svg:nth-child(3)');

      if (svgLeft) {
        gsap.from(svgLeft, {
          transformOrigin: 'left center',
          duration: 1,
          ease: 'power2.out',
          x: '-100px',
          scrollTrigger: {
            trigger: svg,
            start: 'top 90%',
            end: 'bottom center',
            scrub: 1,
          },
        });
      }
      if (svgCenter) {
        gsap.from(svgCenter, {
          transformOrigin: 'center center',
          duration: 1,
          ease: 'power2.out',
          y: '-100px',
          scrollTrigger: {
            trigger: svg,
            start: 'top 90%',
            end: 'bottom center',
            scrub: 1,
          },
        });
      }
      if (svgRight) {
        gsap.from(svgRight, {
          transformOrigin: 'right center',
          duration: 1,
          ease: 'power2.out',
          x: '100px',
          scrollTrigger: {
            trigger: svg,
            start: 'top 90%',
            end: 'bottom center',
            scrub: 1,
          },
        });
      }
    });
  }


  if (document.querySelectorAll(".rr_title_anim").length > 0) {
    if ($('.rr_title_anim').length > 0) {
      let splitTitleLines = gsap.utils.toArray(".rr_title_anim");
      splitTitleLines.forEach(splitTextLine => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: splitTextLine,
            start: 'top 90%',
            end: 'bottom 60%',
            scrub: false,
            markers: false,
            toggleActions: 'play none none reverse'
          }
        });

        const itemSplitted = new SplitText(splitTextLine, {
          type: "words, lines"
        });
        gsap.set(splitTextLine, {
          perspective: 400
        });
        itemSplitted.split({
          type: "lines"
        })
        tl.from(itemSplitted.lines, {
          duration: 1,
          delay: 0.8,
          opacity: 0,
          rotationX: -80,
          force3D: true,
          transformOrigin: "top center -50",
          stagger: 0.2
        });
      });
    }
  }


// gsap.registerPlugin(ScrollTrigger);

const frameCount = 300;

const currentFrame = (index) =>
  `assets/img/frame/ezgif-frame-${String(index).padStart(3, "0")}.jpg`;

const canvas = document.querySelector("#matcha-canvas");
const ctx = canvas.getContext("2d");

const images = [];
const playhead = { frame: 0 };

// --------------------
// Resize Canvas
// --------------------
function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(dpr, dpr);

  render();
}

window.addEventListener("resize", resizeCanvas);

// --------------------
// Draw Image
// --------------------
function render() {

  const img = images[Math.round(playhead.frame)];

  if (!img || !img.complete) return;

  const cw = window.innerWidth;
  const ch = window.innerHeight;

  ctx.clearRect(0, 0, cw, ch);

  const imageRatio = img.width / img.height;
  const canvasRatio = cw / ch;

  let drawWidth;
  let drawHeight;
  let x = 0;
  let y = 0;

  if (imageRatio > canvasRatio) {

    drawHeight = ch;
    drawWidth = img.width * (ch / img.height);
    x = (cw - drawWidth) / 2;

  } else {

    drawWidth = cw;
    drawHeight = img.height * (cw / img.width);
    y = (ch - drawHeight) / 2;

  }

  ctx.drawImage(img, x, y, drawWidth, drawHeight);

}

// --------------------
// Preload Images
// --------------------

let loaded = 0;

for (let i = 1; i <= frameCount; i++) {

  const img = new Image();

  img.src = currentFrame(i);

  img.onload = () => {

    loaded++;

    if (loaded === 1) {
      resizeCanvas();
    }

    if (loaded === frameCount) {

      gsap.to(playhead, {

        frame: frameCount - 1,

        ease: "none",

        snap: "frame",

        onUpdate: render,

        scrollTrigger: {

          trigger: document.body,   // scroll container

          start: "top top",

          end: "+=5000",

          scrub: true,

          pin: ".canvas-container",

          anticipatePin: 1

        }

      });

    }

  };

  images.push(img);

}


})(jQuery);