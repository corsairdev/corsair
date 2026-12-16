'use client';

import { useEffect, useRef } from 'react';

/** Brand colors (DESIGN.md): the rust face and the cream extrusion. */
const RUST = '#b4401c';
const CREAM = '#e9e2d2';

/**
 * The Corsair mark as an object: the Block (a rust face on its extrusion,
 * DESIGN.md "Logo") built in three.js as a glossy rounded block, turned so it
 * reads like the flat mark, drifting slowly and leaning toward the pointer.
 * three.js loads after the page, so the hero text never waits on it.
 */
export function Mark3D({ className }: { className?: string }) {
	const host = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = host.current;
		if (!el) return;
		let disposed = false;
		let cleanup = () => {};

		void (async () => {
			const THREE = await import('three');
			const { RoundedBoxGeometry } = await import(
				'three/examples/jsm/geometries/RoundedBoxGeometry.js'
			);
			const { RoomEnvironment } = await import(
				'three/examples/jsm/environments/RoomEnvironment.js'
			);
			if (disposed) return;

			const renderer = new THREE.WebGLRenderer({
				antialias: true,
				alpha: true,
			});
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
			renderer.setClearColor(0x000000, 0);
			renderer.toneMapping = THREE.ACESFilmicToneMapping;
			renderer.toneMappingExposure = 0.92;
			renderer.outputColorSpace = THREE.SRGBColorSpace;
			el.appendChild(renderer.domElement);

			const scene = new THREE.Scene();
			const pmrem = new THREE.PMREMGenerator(renderer);
			const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
			scene.environment = env;

			const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
			camera.position.set(0, 0, 6.2);

			const key = new THREE.DirectionalLight('#fff3e6', 1.6);
			key.position.set(3, 4, 5);
			scene.add(key);
			const rim = new THREE.DirectionalLight('#e3ad4a', 0.9);
			rim.position.set(-4, -2, -3);
			scene.add(rim);

			const glossy = (color: string, roughness: number) =>
				new THREE.MeshPhysicalMaterial({
					color,
					roughness,
					metalness: 0,
					clearcoat: 1,
					clearcoatRoughness: 0.06,
				});
			const face = glossy(RUST, 0.42);
			const body = glossy(CREAM, 0.3);
			// BoxGeometry groups: +x, -x, +y, -y, +z (the face), -z
			const geometry = new RoundedBoxGeometry(1.3, 1.3, 1.45, 8, 0.09);
			const block = new THREE.Mesh(geometry, [
				body,
				body,
				body,
				body,
				face,
				body,
			]);
			// Turned so the extrusion falls down and to the left, as in the flat mark.
			const base = { x: -0.36, y: 0.42 };
			block.rotation.set(base.x, base.y, 0);
			scene.add(block);

			const resize = () => {
				const { width, height } = el.getBoundingClientRect();
				if (!width || !height) return;
				renderer.setSize(width, height, false);
				camera.aspect = width / height;
				camera.updateProjectionMatrix();
			};
			resize();
			const ro = new ResizeObserver(resize);
			ro.observe(el);

			const still = window.matchMedia(
				'(prefers-reduced-motion: reduce)',
			).matches;
			const pointer = { x: 0, y: 0 };
			const lean = { x: 0, y: 0 };
			const onMove = (event: PointerEvent) => {
				pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
				pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
			};
			window.addEventListener('pointermove', onMove, { passive: true });

			let frame = 0;
			let visible = true;
			const begun = performance.now();
			const draw = (now: number) => {
				const t = (now - begun) / 1000;
				// enter: settle from a quarter turn and a smaller size over ~1.2 s
				const enter = still ? 1 : 1 - (1 - Math.min(t / 1.2, 1)) ** 3;
				lean.x += (pointer.y * 0.16 - lean.x) * 0.04;
				lean.y += (pointer.x * 0.22 - lean.y) * 0.04;
				const idle = still ? 0 : 1;
				block.rotation.x = base.x + lean.x + idle * Math.sin(t * 0.35) * 0.05;
				block.rotation.y =
					base.y + lean.y + idle * Math.sin(t * 0.27) * 0.1 - (1 - enter) * 0.9;
				block.position.y = idle * Math.sin(t * 0.6) * 0.04;
				block.scale.setScalar(0.88 + 0.12 * enter);
				renderer.render(scene, camera);
				if (!still && visible) frame = requestAnimationFrame(draw);
			};
			frame = requestAnimationFrame(draw);
			el.dataset.ready = 'true';

			const io = new IntersectionObserver(([entry]) => {
				const was = visible;
				visible = entry.isIntersecting;
				if (visible && !was && !still) frame = requestAnimationFrame(draw);
			});
			io.observe(el);

			cleanup = () => {
				cancelAnimationFrame(frame);
				io.disconnect();
				ro.disconnect();
				window.removeEventListener('pointermove', onMove);
				geometry.dispose();
				face.dispose();
				body.dispose();
				env.dispose();
				pmrem.dispose();
				renderer.dispose();
				renderer.domElement.remove();
			};
		})();

		return () => {
			disposed = true;
			cleanup();
		};
	}, []);

	return <div ref={host} className={className} aria-hidden />;
}
