import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export function mount(canvas){
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!gl)return
  const renderer=new THREE.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
  const scene=new THREE.Scene()
  const camera=new THREE.OrthographicCamera(-2.55,2.55,2.55,-2.55,.1,30)
  camera.position.z=10
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const key=new THREE.DirectionalLight(0xfff9ed,2.35)
  key.position.set(-4,6,7)
  const rim=new THREE.DirectionalLight(0xffffff,1.5)
  rim.position.set(5,4,-3)
  scene.add(key,rim,new THREE.HemisphereLight(0xfffbf5,0xdac4b4,1.32))
  const cap=[]
  let disposed=false, frame, model, start=-1000
  let x=0,y=0,tx=0,ty=0
  function draw(now){
    if(disposed||!model)return
    const age=now-start
    const depth=age<230?Math.sin(age*Math.PI/230):0
    x+=(tx-x)*.12
    y+=(ty-y)*.12
    model.rotation.set(-.64+y,.29+x,-.36)
    for(const part of cap)part.position.z=part.userData.origin-depth*.22
    renderer.render(scene,camera)
    canvas.style.opacity=1
    if(depth>0||age===0||Math.abs(tx-x)+Math.abs(ty-y)>.0001)frame=requestAnimationFrame(draw)
  }
  function refresh(){
    cancelAnimationFrame(frame)
    frame=requestAnimationFrame(draw)
  }
  const resize=new ResizeObserver(()=>{
    renderer.setPixelRatio(Math.min(devicePixelRatio,2))
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
    refresh()
  })
  resize.observe(canvas)
  canvas.onpointermove=e=>{
    if(motion.matches||e.pointerType!=='mouse')return
    tx=(e.offsetX/canvas.clientWidth-.5)*.48
    ty=(e.offsetY/canvas.clientHeight-.5)*.48
    refresh()
  }
  canvas.onpointerleave=()=>{tx=ty=0;refresh()}
  function press(){
    if(motion.matches)return
    start=performance.now()
    refresh()
  }
  canvas.addEventListener('press',press)
  new GLTFLoader().load('/return.glb',({scene:object})=>{
    model=object
    if(disposed){release();return}
    model.traverse(part=>{
      if(part.name.startsWith('Key')){
        part.userData.origin=part.position.z
        cap.push(part)
      }
    })
    scene.add(model)
    refresh()
  })
  function release(){
    model?.traverse(o=>{
      o.geometry?.dispose()
      o.material?.dispose()
    })
  }
  return ()=>{
    disposed=true
    cancelAnimationFrame(frame)
    resize.disconnect()
    canvas.removeEventListener('press',press)
    canvas.onpointermove=canvas.onpointerleave=null
    release()
    renderer.dispose()
  }
}
