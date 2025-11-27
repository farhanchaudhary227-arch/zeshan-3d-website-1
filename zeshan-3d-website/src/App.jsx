import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Html, Environment, ContactShadows } from "@react-three/drei";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-slate-900 to-indigo-900 text-white">
      <header className="max-w-7xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-lg font-bold">ZA</div>
          <div>
            <h1 className="text-xl font-semibold">Zeshan Ahmed</h1>
            <p className="text-sm opacity-70">Professional Development & 3D Web Experiences</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm opacity-85">
          <a href="#" className="hover:opacity-100">Home</a>
          <a href="#work" className="hover:opacity-100">Portfolio</a>
          <a href="#services" className="hover:opacity-100">Services</a>
          <a href="#contact" className="hover:opacity-100">Contact</a>
        </nav>

        <div className="hidden md:flex flex-col items-end text-right">
          <span className="text-sm opacity-80">Call / WhatsApp</span>
          <a href="tel:03010087774" className="font-medium">0301-0087774</a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <section>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">Modern 3D websites that convert — built for businesses & agencies</h2>
          <p className="mt-4 text-lg opacity-80">High-end interactive hero, fast performance, and a polished responsive UI. Showcase projects with immersive 3D visuals and clear CTAs.</p>

          <ul className="mt-6 space-y-3 text-sm opacity-85">
            <li>• Interactive 3D hero (WebGL) with smooth animations</li>
            <li>• Fast, responsive, SEO-friendly pages</li>
            <li>• Contact & lead capture integrated (WhatsApp / Phone)</li>
          </ul>

          <div className="mt-6 flex gap-4">
            <a className="px-5 py-3 bg-indigo-600 rounded-xl shadow hover:bg-indigo-500" href="#contact">Contact Zeshan</a>
            <a className="px-5 py-3 border border-white/20 rounded-xl" href="#work">View Work</a>
          </div>
        </section>

        <section className="h-96 md:h-[560px] rounded-3xl overflow-hidden bg-black/40 shadow-lg">
          <Canvas camera={{ position: [0, 1.5, 3], fov: 45 }}>
            <Suspense fallback={<Html center>Loading 3D experience...</Html>}>
              <HeroScene />
            </Suspense>
          </Canvas>
        </section>
      </main>

      <section id="work" className="max-w-7xl mx-auto p-6 mt-12">
        <h3 className="text-2xl font-semibold">Selected Projects</h3>
        <p className="mt-2 opacity-80">A curated selection of recent sites and 3D integrations — optimized for performance and conversions.</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-2xl bg-white/5">Project 1 — Modern 3D showcase</div>
          <div className="p-4 rounded-2xl bg-white/5">Project 2 — Corporate landing + interactions</div>
          <div className="p-4 rounded-2xl bg-white/5">Project 3 — E‑commerce product viewer (3D)</div>
        </div>
      </section>

      <section id="contact" className="max-w-7xl mx-auto p-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <h3 className="text-2xl font-semibold">Get in touch</h3>
            <p className="mt-2 opacity-80">Ready to upgrade your online presence? Call or WhatsApp me directly.</p>

            <div className="mt-6 space-y-3">
              <div>
                <div className="text-sm opacity-70">Name</div>
                <div className="font-medium">Zeshan Ahmed</div>
              </div>

              <div>
                <div className="text-sm opacity-70">Phone</div>
                <a href="tel:03010087774" className="font-medium">0301-0087774</a>
              </div>

              <div className="mt-4">
                <a href="https://wa.me/923010087774" className="inline-block px-4 py-2 rounded-lg bg-green-600">Message on WhatsApp</a>
              </div>
            </div>
          </div>

          <form className="p-6 rounded-2xl bg-white/5">
            <label className="block text-sm opacity-80">Your name</label>
            <input className="mt-2 w-full p-3 rounded-lg bg-transparent border border-white/10" placeholder="Client name" />

            <label className="block mt-4 text-sm opacity-80">Phone or Email</label>
            <input className="mt-2 w-full p-3 rounded-lg bg-transparent border border-white/10" placeholder="Phone or email" />

            <label className="block mt-4 text-sm opacity-80">Message</label>
            <textarea className="mt-2 w-full p-3 rounded-lg bg-transparent border border-white/10" rows={4} placeholder="How can I help?" />

            <div className="mt-4">
              <button className="px-4 py-2 rounded-lg bg-indigo-600">Send message</button>
            </div>
          </form>
        </div>
      </section>

      <footer className="max-w-7xl mx-auto p-6 text-center opacity-70 mt-12">
        © {new Date().getFullYear()} Zeshan Ahmed — Call: <a href="tel:03010087774">0301-0087774</a>
      </footer>
    </div>
  );
}

function HeroScene() {
  const ref = useRef();
  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.25;
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <Float rotationIntensity={0.6} floatIntensity={0.8}>
        <group ref={ref} position={[0, 0.2, 0]}>
          <mesh position={[0, 0.7, 0]}>
            <icosahedronBufferGeometry args={[0.9, 2]} />
            <meshStandardMaterial metalness={0.9} roughness={0.12} envMapIntensity={1.6} />
          </mesh>

          <mesh position={[0, -0.25, 0]} scale={[1.6, 0.18, 1.6]}>
            <cylinderBufferGeometry args={[0.95, 0.95, 0.36, 48]} />
            <meshStandardMaterial roughness={0.55} metalness={0.15} />
          </mesh>
        </group>
      </Float>

      <Environment preset="dawn" />
      <ContactShadows position={[0, -0.8, 0]} opacity={0.6} blur={2} far={1} />
      <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2} autoRotate autoRotateSpeed={0.35} />
    </>
  );
}
