import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, RoundedBox, Sparkles } from '@react-three/drei';

function ObjectCluster(){
  const root=useRef(); const inner=useRef(); const satellite=useRef();
  useFrame((state,dt)=>{
    if(!root.current)return;
    root.current.rotation.y+=(state.pointer.x*.2-root.current.rotation.y)*dt*.75;
    root.current.rotation.x+=(-state.pointer.y*.14-root.current.rotation.x)*dt*.75;
    if(inner.current){inner.current.rotation.x+=dt*.2;inner.current.rotation.y-=dt*.31}
    if(satellite.current)satellite.current.rotation.z+=dt*.32;
  });
  return <group ref={root}>
    <Float speed={1.1} rotationIntensity={.14} floatIntensity={.35}>
      <RoundedBox args={[2.15,2.15,2.15]} radius={.24} smoothness={5} rotation={[.32,.42,.13]}>
        <meshPhysicalMaterial color="#566cfc" metalness={.55} roughness={.18} clearcoat={1} clearcoatRoughness={.09} emissive="#202f9c" emissiveIntensity={.35}/>
      </RoundedBox>
    </Float>
    <group ref={inner}>
      <mesh scale={.94}>
        <icosahedronGeometry args={[1,3]}/>
        <MeshDistortMaterial color="#ffa274" roughness={.24} metalness={.38} distort={.28} speed={1.8}/>
      </mesh>
      <mesh rotation={[Math.PI/2.5,.3,-.2]} scale={1.18}>
        <torusGeometry args={[1,.013,8,128]}/><meshBasicMaterial color="#fff0d9" transparent opacity={.7}/>
      </mesh>
    </group>
    <group ref={satellite}>
      <mesh position={[1.58,.88,.3]}><octahedronGeometry args={[.19,0]}/><meshStandardMaterial color="#d5f77b" emissive="#9fcb3d" emissiveIntensity={.7} metalness={.4} roughness={.2}/></mesh>
    </group>
    <mesh position={[-1.46,-.9,.7]}><sphereGeometry args={[.085,20,20]}/><meshBasicMaterial color="#fbf1db"/></mesh>
    <Sparkles count={60} scale={4.6} size={2.1} speed={.28} color="#f2c4a5" opacity={.8}/>
  </group>;
}

export default function Scene(){return <Canvas camera={{position:[0,0,6.5],fov:38}} dpr={[1,1.5]} gl={{alpha:true,antialias:true}}>
  <ambientLight intensity={1.3}/><directionalLight position={[3,4,5]} intensity={3.2} color="#fff0df"/><pointLight position={[-3,-2,2]} intensity={24} color="#6675ff"/><pointLight position={[1,3,-1]} intensity={16} color="#ff734e"/><ObjectCluster/>
</Canvas>}
