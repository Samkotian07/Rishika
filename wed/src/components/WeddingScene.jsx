import { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, useGLTF } from '@react-three/drei'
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

function Couple({ scrollProgressRef, config }) {
  const bride = useRef(), angle = useRef(config.bride.rotationY)
  useFrame((_, delta) => { const t = THREE.MathUtils.clamp(scrollProgressRef.current * 2, 0, 1); angle.current = THREE.MathUtils.damp(angle.current, config.bride.rotationY + t * Math.PI * 4, 7, Math.min(delta,.05)); if (bride.current) bride.current.rotation.y = angle.current })
  const pivot = config.bride.handPivot
  const relative = config.bride.position.map((v, i) => v - pivot[i])
  return <><Model url={MODEL_URLS.groom} config={config.groom} /><group ref={bride} position={pivot}><group position={relative}><Model url={MODEL_URLS.bride} config={config.bride} bare /></group></group></>
}

function CameraRig({ scrollProgressRef }) {
  const position = useRef(new THREE.Vector3(...CAMERA_CHOREOGRAPHY.start.position)), target = useRef(new THREE.Vector3(...CAMERA_CHOREOGRAPHY.start.target))
  useFrame(({ camera }, delta) => { const t = THREE.MathUtils.smoothstep(THREE.MathUtils.clamp(scrollProgressRef.current / .4,0,1),0,1), a = CAMERA_CHOREOGRAPHY.start, b = CAMERA_CHOREOGRAPHY.coupleFrame, d = 1 - Math.exp(-7 * Math.min(delta,.05)); position.current.lerp(new THREE.Vector3().lerpVectors(new THREE.Vector3(...a.position),new THREE.Vector3(...b.position),t),d); target.current.lerp(new THREE.Vector3().lerpVectors(new THREE.Vector3(...a.target),new THREE.Vector3(...b.target),t),d); camera.position.copy(position.current); camera.lookAt(target.current) }); return null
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

export default function WeddingScene({ scrollProgressRef, isHeroVisible }) {
  const [config, setConfig] = useState(MODEL_CONFIG)
  return <div className="h-full w-full"><Canvas dpr={[1,1.5]} shadows={false} frameloop={isHeroVisible ? 'always' : 'never'} camera={{ fov:40, position:CAMERA_CHOREOGRAPHY.start.position }} gl={{ alpha:true, powerPreference:'high-performance' }}>
    <ambientLight intensity={1.05} color="#fff0f4" /><directionalLight position={[3,5,4]} intensity={2.1} color="#ffe4cc" /><directionalLight position={[-4,3,-2]} intensity={1.15} color="#f48fb1" />
    <Environment preset="sunset" /><CameraRig scrollProgressRef={scrollProgressRef} /><Suspense fallback={null}><Couple scrollProgressRef={scrollProgressRef} config={config} /></Suspense><ContactShadows position={[0,-.015,0]} frames={1} resolution={256} opacity={.34} scale={5} blur={2.4} far={3} color="#8e1b3a" />
  </Canvas><Debug config={config} setConfig={setConfig} /></div>
}
