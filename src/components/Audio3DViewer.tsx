import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  RoundedBox,
} from '@react-three/drei';
import type { Group, Mesh } from 'three';
import { Box, Check, RotateCw, ShoppingBag, Sparkles, Volume2 } from 'lucide-react';
import {
  acousticModes,
  accentFinishOptions,
  audioCatalog,
  shellFinishOptions,
  type AcousticMode,
  type AudioProduct,
} from '../data/audioProducts';

// ঘূর্ণায়মান হ্যালো ও ভিজ্যুয়ালাইজার রিং (সব মডেলের পেছনে আলাদা টেক লুক)
function AcousticHalo({
  accentHex,
  pulseSpeed,
}: {
  accentHex: string;
  pulseSpeed: number;
}) {
  const haloRef = useRef<Group>(null);
  const barsRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.35;
      haloRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
    if (barsRef.current) {
      barsRef.current.children.forEach((child, idx) => {
        const scaleY = 0.5 + Math.abs(Math.sin(t * pulseSpeed + idx * 0.7)) * 1.4;
        child.scale.y = scaleY;
      });
    }
  });

  return (
    <group position={[0, 0.35, -0.85]}>
      <group ref={haloRef}>
        <mesh>
          <torusGeometry args={[1.45, 0.025, 16, 64]} />
          <meshStandardMaterial
            color={accentHex}
            emissive={accentHex}
            emissiveIntensity={0.85}
            roughness={0.2}
          />
        </mesh>
      </group>
      <group ref={barsRef} position={[0, -0.35, -0.1]}>
        {[-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9].map((x, i) => (
          <mesh key={i} position={[x, 0.35, 0]}>
            <boxGeometry args={[0.09, 0.45, 0.08]} />
            <meshStandardMaterial
              color={accentHex}
              emissive={accentHex}
              emissiveIntensity={0.45}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function HeadphonesMesh({
  shellHex,
  shellRoughness,
  shellMetalness,
  accentHex,
  accentMetalness,
  pulseSpeed,
}: {
  shellHex: string;
  shellRoughness: number;
  shellMetalness: number;
  accentHex: string;
  accentMetalness: number;
  pulseSpeed: number;
}) {
  const ringRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const s = 1 + Math.sin(clock.getElapsedTime() * pulseSpeed) * 0.04;
    ringRef.current.scale.set(s, s, 1);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.25}>
      <group position={[0, -0.15, 0]}>
        <mesh position={[0, 1.05, 0]} rotation={[0, 0, Math.PI]} castShadow>
          <torusGeometry args={[0.78, 0.085, 20, 48, Math.PI]} />
          <meshStandardMaterial
            color={shellHex}
            roughness={shellRoughness}
            metalness={shellMetalness}
          />
        </mesh>
        {[-0.78, 0.78].map((xPos, idx) => (
          <group key={idx} position={[xPos, 0.35, 0]}>
            <RoundedBox args={[0.32, 0.86, 0.78]} radius={0.14} smoothness={4} castShadow>
              <meshStandardMaterial
                color={shellHex}
                roughness={shellRoughness}
                metalness={shellMetalness}
              />
            </RoundedBox>
            <mesh
              ref={idx === 0 ? ringRef : undefined}
              position={[xPos < 0 ? -0.17 : 0.17, 0, 0]}
              rotation={[0, Math.PI / 2, 0]}
            >
              <torusGeometry args={[0.26, 0.032, 16, 36]} />
              <meshStandardMaterial
                color={accentHex}
                emissive={accentHex}
                emissiveIntensity={0.65}
                metalness={accentMetalness}
                roughness={0.2}
              />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  );
}

function PillarSpeakerMesh({
  shellHex,
  shellRoughness,
  shellMetalness,
  accentHex,
  accentMetalness,
}: {
  shellHex: string;
  shellRoughness: number;
  shellMetalness: number;
  accentHex: string;
  accentMetalness: number;
}) {
  return (
    <group position={[0, -0.45, 0]}>
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.58, 0.64, 1.7, 40]} />
        <meshStandardMaterial
          color={shellHex}
          roughness={shellRoughness}
          metalness={shellMetalness}
        />
      </mesh>
      <mesh position={[0, 1.66, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.56, 0.045, 16, 40]} />
        <meshStandardMaterial
          color={accentHex}
          emissive={accentHex}
          emissiveIntensity={0.5}
          metalness={accentMetalness}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 0.06, 0]} castShadow>
        <cylinderGeometry args={[0.72, 0.76, 0.12, 40]} />
        <meshStandardMaterial color="#09090b" roughness={0.5} metalness={0.4} />
      </mesh>
    </group>
  );
}

function DacHubMesh({
  shellHex,
  shellRoughness,
  shellMetalness,
  accentHex,
  accentMetalness,
}: {
  shellHex: string;
  shellRoughness: number;
  shellMetalness: number;
  accentHex: string;
  accentMetalness: number;
}) {
  return (
    <group position={[0, -0.35, 0]}>
      <RoundedBox args={[1.9, 0.48, 1.35]} radius={0.08} smoothness={4} position={[0, 0.28, 0]} castShadow>
        <meshStandardMaterial
          color={shellHex}
          roughness={shellRoughness}
          metalness={shellMetalness}
        />
      </RoundedBox>
      <mesh position={[0.45, 0.62, 0.05]} castShadow>
        <cylinderGeometry args={[0.32, 0.34, 0.24, 36]} />
        <meshStandardMaterial color="#18181b" roughness={0.25} metalness={0.85} />
      </mesh>
      <mesh position={[0.45, 0.54, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.35, 0.025, 16, 36]} />
        <meshStandardMaterial
          color={accentHex}
          emissive={accentHex}
          emissiveIntensity={0.85}
          metalness={accentMetalness}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

interface Audio3DViewerProps {
  onSelectConfig?: (product: AudioProduct, finishSummary: string) => void;
}

export default function Audio3DViewer({ onSelectConfig }: Audio3DViewerProps) {
  const studioModels = audioCatalog.slice(0, 3);
  const [selectedProduct, setSelectedProduct] = useState<AudioProduct>(studioModels[0]);
  const [shellFinish, setShellFinish] = useState(shellFinishOptions[0]);
  const [accentFinish, setAccentFinish] = useState(accentFinishOptions[0]);
  const [activeMode, setActiveMode] = useState<AcousticMode>(acousticModes[0]);
  const [autoRotate, setAutoRotate] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveBuild = () => {
    setSavedNotice(true);
    onSelectConfig?.(
      selectedProduct,
      `${shellFinish.name} + ${accentFinish.name} (${activeMode.label})`
    );
    setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <section
      id="studio-3d"
      className="py-20 bg-gradient-to-br from-rose-950/55 via-slate-950 to-indigo-950/65 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-fuchsia-500/15 border border-fuchsia-400/35 text-fuchsia-300 text-xs font-semibold uppercase tracking-wider">
              <Box className="w-3.5 h-3.5" />
              <span>3D Halo Lab &amp; DSP Configurator</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Tune chassis &amp; halo in{' '}
              <span className="bg-gradient-to-r from-rose-400 via-fuchsia-400 to-sky-400 bg-clip-text text-transparent">
                real-time 3D
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {studioModels.map((prod) => {
              const active = selectedProduct.id === prod.id;
              return (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => setSelectedProduct(prod)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-rose-500 via-fuchsia-500 to-sky-500 text-white shadow-lg'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20 border border-white/10'
                  }`}
                >
                  {prod.name.split(' ').slice(0, 2).join(' ')}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-gradient-to-b from-indigo-950/70 to-slate-950 border border-fuchsia-500/20 shadow-2xl min-h-[410px] sm:min-h-[490px]">
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
              <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-black/55 backdrop-blur-md border border-white/15 text-slate-200">
                Drag 360° • Scroll to zoom
              </span>
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className={`pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  autoRotate
                    ? 'bg-fuchsia-500/25 border-fuchsia-400/50 text-fuchsia-200'
                    : 'bg-black/55 border-white/15 text-slate-300 hover:bg-white/10'
                }`}
              >
                <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
                <span>{autoRotate ? 'Auto-Spin On' : 'Auto-Spin Off'}</span>
              </button>
            </div>

            <Canvas shadows camera={{ position: [2.7, 1.5, 3.3], fov: 42 }}>
              <ambientLight intensity={0.6} />
              <directionalLight position={[4, 6, 4]} intensity={1.4} castShadow />
              <pointLight position={[-3.5, 2.5, -2]} intensity={1.1} color="#f43f5e" />
              <pointLight position={[3, -1, 2]} intensity={0.9} color="#38bdf8" />
              <Environment preset="city" />

              <AcousticHalo accentHex={accentFinish.hex} pulseSpeed={activeMode.pulseSpeed} />

              {selectedProduct.modelType === 'headphones' && (
                <HeadphonesMesh
                  shellHex={shellFinish.hex}
                  shellRoughness={shellFinish.roughness}
                  shellMetalness={shellFinish.metalness}
                  accentHex={accentFinish.hex}
                  accentMetalness={accentFinish.metalness}
                  pulseSpeed={activeMode.pulseSpeed}
                />
              )}
              {selectedProduct.modelType === 'pillar-speaker' && (
                <PillarSpeakerMesh
                  shellHex={shellFinish.hex}
                  shellRoughness={shellFinish.roughness}
                  shellMetalness={shellFinish.metalness}
                  accentHex={accentFinish.hex}
                  accentMetalness={accentFinish.metalness}
                />
              )}
              {selectedProduct.modelType === 'dac-hub' && (
                <DacHubMesh
                  shellHex={shellFinish.hex}
                  shellRoughness={shellFinish.roughness}
                  shellMetalness={shellFinish.metalness}
                  accentHex={accentFinish.hex}
                  accentMetalness={accentFinish.metalness}
                />
              )}

              <ContactShadows position={[0, -0.55, 0]} opacity={0.65} scale={7} blur={2.2} far={3} />
              <OrbitControls
                enablePan={false}
                minDistance={2.2}
                maxDistance={5.8}
                maxPolarAngle={Math.PI / 2}
                autoRotate={autoRotate}
                autoRotateSpeed={1.6}
              />
            </Canvas>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-white/8 backdrop-blur-md border border-white/15 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-rose-300">
                    {selectedProduct.category}
                  </span>
                  <span className="text-slate-300">{selectedProduct.driverSpec}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mt-1">{selectedProduct.name}</h3>
                <p className="text-2xl font-extrabold text-sky-300 mt-1">
                  ${selectedProduct.price}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  {selectedProduct.description}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-slate-300">
                    Chassis Alloy
                  </span>
                  <span className="font-bold text-rose-300">{shellFinish.name}</span>
                </div>
                <div className="flex gap-2.5">
                  {shellFinishOptions.map((opt) => {
                    const active = shellFinish.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setShellFinish(opt)}
                        title={opt.name}
                        className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition cursor-pointer ${
                          active ? 'border-sky-300 scale-110' : 'border-white/25'
                        }`}
                        style={{ backgroundColor: opt.hex }}
                      >
                        {active && <Check className="w-4 h-4 text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-slate-300">
                    Halo &amp; Ring Accent
                  </span>
                  <span className="font-bold text-fuchsia-300">{accentFinish.name}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {accentFinishOptions.map((opt) => {
                    const active = accentFinish.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAccentFinish(opt)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition cursor-pointer ${
                          active
                            ? 'bg-white text-slate-950 border-white'
                            : 'bg-black/35 text-slate-200 border-white/15 hover:border-fuchsia-400/50'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: opt.hex }}
                        />
                        <span className="truncate">{opt.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-slate-300">
                    <Volume2 className="w-3.5 h-3.5 text-sky-300" />
                    <span>DSP Profile</span>
                  </span>
                  <span className="text-fuchsia-300 font-semibold">{activeMode.badge}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {acousticModes.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveMode(mode)}
                      className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        activeMode.id === mode.id
                          ? 'bg-fuchsia-500/25 border-fuchsia-400 text-fuchsia-200'
                          : 'bg-black/30 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400">{activeMode.freqNote}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveBuild}
              className="w-full py-3.5 px-5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-rose-500 via-fuchsia-500 to-sky-500 hover:brightness-110 transition flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              {savedNotice ? (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Build Attached to Pre-Order!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Lock 3D Spec for Pre-Order</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}