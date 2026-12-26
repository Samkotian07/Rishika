import { Component, Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { CAMERA_CHOREOGRAPHY, MODEL_CONFIG, MODEL_URLS } from '../config/weddingData'

export const DEBUG_MODELS = false
useGLTF.preload(MODEL_URLS.groom, true)
useGLTF.preload(MODEL_URLS.bride, true)

function Model({ url, config, bare = false }) {
  const { scene } = useGLTF(url, true)
  const model = useMemo(() => scene.clone(true), [scene])
  const fit = useMemo(() => {
    const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3())
    const scale = config.targetHeight / Math.max(size.y, .001)
    return { scale, offset: [-center.x * scale, -box.min.y * scale, -center.z * scale] }
  }, [model, config.targetHeight])
  const inner = <primitive object={model} position={fit.offset} scale={fit.scale} />
  return bare ? inner : <group position={config.position} rotation={[0, config.rotationY, 0]}>{inner}</group>
}

function Couple({ scrollProgressRef, config, onReady }) {
  // This subtree mounts when both GLBs resolve. Allow one frame to paint.
  const frames = useRef(0)
  useFrame(() => {
    if (frames.current < 2 && ++frames.current === 2) onReady(true)
  })

  const bride = useRef(), angle = useRef(config.bride.rotationY)
  useFrame((_, delta) => { const t = THREE.MathUtils.clamp(scrollProgressRef.current * 2, 0, 1); angle.current = THREE.MathUtils.damp(angle.current, config.bride.rotationY + t * Math.PI * 4, 7, Math.min(delta,.05)); if (bride.current) bride.current.rotation.y = angle.current })
  const pivot = config.bride.handPivot
  const relative = config.bride.position.map((v, i) => v - pivot[i])
  return <><Model url={MODEL_URLS.groom} config={config.groom} /><group ref={bride} position={pivot}><group position={relative}><Model url={MODEL_URLS.bride} config={config.bride} bare /></group></group></>
}

function CameraRig({ scrollProgressRef }) {
  const position = useRef(new THREE.Vector3(...CAMERA_CHOREOGRAPHY.start.position)), target = useRef(new THREE.Vector3(...CAMERA_CHOREOGRAPHY.start.target))
  const desiredPos = useRef(new THREE.Vector3()), desiredTarget = useRef(new THREE.Vector3())
  useFrame(({ camera }, delta) => {
    const t = THREE.MathUtils.smoothstep(THREE.MathUtils.clamp(scrollProgressRef.current / .4, 0, 1), 0, 1)
    const a = CAMERA_CHOREOGRAPHY.start, b = CAMERA_CHOREOGRAPHY.coupleFrame
    const d = 1 - Math.exp(-7 * Math.min(delta, .05))
    desiredPos.current.set(THREE.MathUtils.lerp(a.position[0], b.position[0], t), THREE.MathUtils.lerp(a.position[1], b.position[1], t), THREE.MathUtils.lerp(a.position[2], b.position[2], t))
    desiredTarget.current.set(THREE.MathUtils.lerp(a.target[0], b.target[0], t), THREE.MathUtils.lerp(a.target[1], b.target[1], t), THREE.MathUtils.lerp(a.target[2], b.target[2], t))
    // Keep both models fully fitted by width on narrow mobile viewports while preserving ~75% height on desktop
    const halfFovRad = THREE.MathUtils.degToRad(camera.fov * 0.5)
    const minZForWidth = (1.68 / 0.88) / (2 * Math.tan(halfFovRad) * Math.max(camera.aspect, 0.35))
    desiredPos.current.z = Math.max(desiredPos.current.z, minZForWidth)
    position.current.lerp(desiredPos.current, d)
    target.current.lerp(desiredTarget.current, d)
    camera.position.copy(position.current)
    camera.lookAt(target.current)
  })
  return null
}

function StudioFallbackEnvironment() {
  return <Environment resolution={128} frames={1} environmentIntensity={0.35}>
    <Lightformer form="rect" intensity={2} color="#fff4ea" scale={[6, 6, 1]} position={[4, 4, 4]} />
    <Lightformer form="rect" intensity={1.4} color="#ffc2a1" scale={[6, 6, 1]} position={[-4, 3, -4]} />
    <Lightformer form="ring" intensity={1} color="#ffffff" scale={8} position={[0, 6, 0]} />
  </Environment>
}

class EnvironmentErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { hasError: false } }
  static getDerivedStateFromError() { return { hasError: true } }
  render() { return this.state.hasError ? <StudioFallbackEnvironment /> : this.props.children }
}

function Debug({ config, setConfig }) {
  if (!DEBUG_MODELS) return null
  const change = (who, field, index, value) => setConfig(old => {
    const next = structuredClone(old)
    if (field === 'position' || field === 'handPivot') next[who][field][index] = Number(value)
    else next[who][field] = Number(value)
    return next
  })
  return <aside className="fixed right-3 top-3 z-50 w-72 rounded-xl bg-white/95 p-3 text-xs shadow-xl">
    <button onClick={() => navigator.clipboard.writeText(JSON.stringify(config,null,2))} className="mb-2 rounded bg-crimson px-3 py-2 text-white">Copy JSON</button>
    {Object.entries(config).map(([who, item]) => <div className="mb-2 border-t pt-2" key={who}><b className="capitalize">{who}</b>{['position', ...(item.handPivot ? ['handPivot'] : [])].map(field => item[field].map((v,i) => <label className="flex gap-2" key={field+i}>{field[0].toUpperCase()}{i}<input className="flex-1" type="range" min="-3" max="3" step=".01" value={v} onChange={e=>change(who,field,i,e.target.value)}/></label>))}<label className="flex gap-2">scale<input className="flex-1" type="range" min=".5" max="3" step=".01" value={item.scale} onChange={e=>change(who,'scale',0,e.target.value)}/></label><label className="flex gap-2">rotation<input className="flex-1" type="range" min="-3.14" max="3.14" step=".01" value={item.rotationY} onChange={e=>change(who,'rotationY',0,e.target.value)}/></label></div>)}
  </aside>
}

export default function WeddingScene({ scrollProgressRef, isHeroVisible, onReady }) {
  const [config, setConfig] = useState(MODEL_CONFIG)
  return <div className="h-full w-full"><Canvas dpr={[1,1.5]} shadows={false} frameloop={isHeroVisible ? 'always' : 'never'} camera={{ fov:40, position:CAMERA_CHOREOGRAPHY.start.position }} gl={{ alpha:true, antialias:true, powerPreference:'high-performance', toneMapping:THREE.NeutralToneMapping, toneMappingExposure:1, outputColorSpace:THREE.SRGBColorSpace }} onCreated={({ gl }) => { gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1; gl.outputColorSpace = THREE.SRGBColorSpace }}>
    <ambientLight intensity={1.45} />
    <directionalLight position={[-1, 1.5, 5]} intensity={1.6} color="#fffaf5" />
   <directionalLight position={[3.5,4.5,4.5]} intensity={1.8} color="#fff4ea" /><directionalLight position={[-3.5,3,-4]} intensity={1.4} color="#ffc2a1" />
    <EnvironmentErrorBoundary><Suspense fallback={<StudioFallbackEnvironment />}><Environment preset="studio" environmentIntensity={0.35} /></Suspense></EnvironmentErrorBoundary>
    <CameraRig scrollProgressRef={scrollProgressRef} />
    <Suspense fallback={null}>
      <Couple onReady={onReady} scrollProgressRef={scrollProgressRef} config={config} />
      <ContactShadows position={[0,-0.002,0]} frames={2} resolution={256} opacity={0.78} scale={2.2} blur={1.05} far={0.85} color="#3a0d18" />
    </Suspense>
  </Canvas><Debug config={config} setConfig={setConfig} /></div>
}
