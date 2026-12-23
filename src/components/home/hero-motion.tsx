"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

// The photo lives in the bio slot. On load it's pulled back to the hero slot, and
// scrolling flies it home with a 3D tilt. Reduced motion: CSS just shows it in place.
export default function HeroMotion() {
	useEffect(() => {
		const timeline = document.querySelector<HTMLElement>(".timeline");
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
			if (timeline) timeline.dataset.drawn = "true";
			return;
		}
		gsap.registerPlugin(ScrollTrigger);

		// Experience road draws itself in the first time it scrolls into view.
		const road = timeline
			? ScrollTrigger.create({ once: true, onEnter: () => (timeline.dataset.drawn = "true"), start: "top 75%", trigger: timeline })
			: null;

		const photo = document.querySelector<HTMLElement>(".bio-photo");
		const from = document.querySelector<HTMLElement>(".hero-photo-slot");
		const slot = photo?.parentElement;
		if (!photo || !from || !slot) return () => road?.kill();

		// Measure the untransformed slot, not the photo, so the delta is stable mid-tween.
		const delta = () => {
			const a = from.getBoundingClientRect();
			const b = slot.getBoundingClientRect();
			return { s: a.width / b.width, x: a.left + a.width / 2 - (b.left + b.width / 2), y: a.top + a.height / 2 - (b.top + b.height / 2) };
		};

		// Native scroll timelines move the photo on the compositor, in the same frame as the scroll.
		// GSAP scrub moves it a frame late on the main thread, so the photo visibly lags the page.
		const Scroll = (window as unknown as { ScrollTimeline?: new (o: { source: Element }) => AnimationTimeline }).ScrollTimeline;
		let fly: Animation | undefined;
		const flyNative = () => {
			if (!Scroll) return;
			const d = delta();
			const hero = document.querySelector(".hero")!.getBoundingClientRect();
			const end = slot.getBoundingClientRect();
			// Same path as the GSAP fallback below: linear flight, tilt eased in and out (sin² = sine.inOut there and back).
			const keyframes = Array.from({ length: 21 }, (_, i) => {
				const p = i / 20;
				const tilt = Math.sin(Math.PI * p) ** 2;
				return { transform: `perspective(1000px) translate(${d.x * (1 - p)}px, ${d.y * (1 - p)}px) rotateY(${-22 * tilt}deg) rotateX(${6 * tilt}deg) scale(${d.s + (1 - d.s) * p})` };
			});
			fly?.cancel();
			fly = photo.animate(keyframes, {
				fill: "both",
				rangeEnd: `${end.top + end.height / 2 - innerHeight / 2 + scrollY}px`,
				rangeStart: `${hero.top + scrollY}px`,
				timeline: new Scroll({ source: document.documentElement }),
			} as KeyframeAnimationOptions);
		};
		flyNative();
		ScrollTrigger.addEventListener("refresh", flyNative);

		const ctx = gsap.context(() => {
			gsap.set(photo, { autoAlpha: 1 });
			// Hand over from the static hero copy (same spot, same size) to the animated photo.
			gsap.set(from, { autoAlpha: 0 });
			if (!Scroll) {
				gsap.set(photo, { transformPerspective: 1000 });
				gsap
					.timeline({ scrollTrigger: { end: "center center", endTrigger: slot, invalidateOnRefresh: true, scrub: true, start: "top top", trigger: ".hero" } })
					.fromTo(photo, { scale: () => delta().s, x: () => delta().x, y: () => delta().y }, { duration: 1, ease: "none", scale: 1, x: 0, y: 0 }, 0)
					.to(photo, { duration: 0.5, ease: "sine.inOut", rotateX: 6, rotateY: -22 }, 0)
					.to(photo, { duration: 0.5, ease: "sine.inOut", rotateX: 0, rotateY: 0 }, 0.5);
			}

			gsap.to(".hero-fade", {
				autoAlpha: 0,
				ease: "none",
				scrollTrigger: { end: "55% top", scrub: true, start: "top top", trigger: ".hero" },
				yPercent: -25,
			});
		});
		return () => {
			ScrollTrigger.removeEventListener("refresh", flyNative);
			fly?.cancel();
			ctx.revert();
			road?.kill();
		};
	}, []);

	return null;
}
